import pool from "../db/index.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

/* =========================
   REGISTER
========================= */
export const register = async (req, res) => {
    try {
        const { username, password, name, tel } = req.body;

        if (!username || !password || !name || !tel) {
            return res.status(400).json({
                message: "Username, password, name, and tel are required"
            });
        }

        // check duplicate username
        const checkUser = await pool.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        );

        if (checkUser.rowCount > 0) {
            return res.status(400).json({
                message: "This username is already taken"
            });
        }

        // hash password (ใช้ async ให้เหมือนกัน)
        const hashedPassword = await bcrypt.hash(password, 10);

        // insert user
        const newUser = await pool.query(
            `INSERT INTO users (username, password, name, tel)
             VALUES ($1, $2, $3, $4)
             RETURNING id, username, name, tel`,
            [username, hashedPassword, name, tel]
        );

        return res.status(201).json({
            message: "Register successful",
            user: newUser.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
};


/* =========================
   LOGIN
========================= */
export const login = async (req, res) => {

    const { username, password } = req.body ?? {};

    if (!username || !password) {
        return res.status(400).json({
            message: "username & password are required"
        });
    }

    try {
        const { rows } = await pool.query(
            "SELECT * FROM users WHERE username = $1 LIMIT 1",
            [username]
        );

        const user = rows[0];

        if (!user) {
            return res.status(400).json({
                message: "Invalid username or password"
            });
        }

        const checkPass = await bcrypt.compare(password, user.password);

        if (!checkPass) {
            return res.status(400).json({
                message: "Wrong password"
            });
        }

        const payload = {
            userid: user.id,
            username: user.username,
            tel: user.tel
        };

        const accessToken = jwt.sign(
            payload,
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "5m" }
        );

        const refreshToken = jwt.sign(
            payload,
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            payload,
            accessToken,
            refreshToken
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
};


/* =========================
   REFRESH TOKEN
========================= */
export const refresh = async (req, res) => {

    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(401).json({
            message: "Refresh token required"
        });
    }

    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        (err, user) => {

            if (err) {
                return res.status(403).json({
                    message: "Invalid refresh token"
                });
            }

            const newAccessToken = jwt.sign(
                {
                    userid: user.userid,
                    username: user.username,
                    tel: user.tel
                },
                process.env.ACCESS_TOKEN_SECRET,
                { expiresIn: "15m" }
            );

            return res.status(200).json({
                accessToken: newAccessToken
            });
        }
    );
};

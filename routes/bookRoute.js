import express from "express";
const router = express.Router();

import { addBooks, deletebook, editbook, showbooks } 
from "../controllers/book_Controller.js";
import authenticateToken from "../middleware/auth.js";

router.post('/',authenticateToken, addBooks);
router.get('/', authenticateToken, showbooks);
router.get('/',authenticateToken, showbooks);
router.put('/:id',authenticateToken, editbook);
router.delete('/:id',authenticateToken, deletebook);

export default router;

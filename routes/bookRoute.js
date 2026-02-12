import express from "express";
const router = express.Router();

import { addBooks, deletebook, editbook, showbooks } from "../controllers/book_controller.js";


router.post('/', addBooks);
router.get('/', showbooks);
router.put('/:id', editbook);
router.delete('/:id', deletebook);

export default router;

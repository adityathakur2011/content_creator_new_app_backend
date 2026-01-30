import express from 'express';
import {
    createThought,
    getThoughts,
    getThoughtById,
    updateThought,
    deleteThought
} from '../controllers/thought.controller.js';

const router = express.Router();

router.post('/', createThought);
router.get('/', getThoughts);
router.get('/:id', getThoughtById);
router.put('/:id', updateThought);
router.delete('/:id', deleteThought);

export default router;

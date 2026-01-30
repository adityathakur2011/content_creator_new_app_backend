import Thought from '../models/Thought.model.js'; // note the .js extension

export const createThought = async (req, res) => {
    try {
        const thought = await Thought.create(req.body);
        res.status(201).json(thought);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create thought' });
    }
};

export const getThoughts = async (req, res) => {
    try {
        const thoughts = await Thought.findAll({
            order: [['updatedAt', 'DESC']],
        });
        res.json(thoughts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch thoughts' });
    }
};

export const getThoughtById = async (req, res) => {
    try {
        const thought = await Thought.findByPk(req.params.id);
        if (!thought) return res.status(404).json({ error: 'Thought not found' });
        res.json(thought);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch thought' });
    }
};

export const updateThought = async (req, res) => {
    try {
        const [updated] = await Thought.update(req.body, {
            where: { id: req.params.id },
        });
        if (!updated) return res.status(404).json({ error: 'Thought not found' });
        res.json({ message: 'Updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update thought' });
    }
};

export const deleteThought = async (req, res) => {
    try {
        const deleted = await Thought.destroy({
            where: { id: req.params.id },
        });
        if (!deleted) return res.status(404).json({ error: 'Thought not found' });
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete thought' });
    }
};

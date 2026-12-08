const db = require('../persistence');

const PRIORITIES = ['low', 'normal', 'high'];
const DEFAULT_PRIORITY = 'normal';

module.exports = async (req, res) => {
    const existing = await db.getItem(req.params.id);
    const priority = req.body.priority === undefined
        ? (existing && existing.priority) || DEFAULT_PRIORITY
        : req.body.priority;
    if (!PRIORITIES.includes(priority)) {
        return res.status(400).send({ error: `priority must be one of: ${PRIORITIES.join(', ')}` });
    }

    await db.updateItem(req.params.id, {
        name: req.body.name,
        completed: req.body.completed,
        priority,
    });
    const item = await db.getItem(req.params.id);
    res.send(item);
};

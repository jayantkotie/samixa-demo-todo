const db = require('../persistence');
const {PRIORITIES, DEFAULT_PRIORITY} = require('../priorities');

module.exports = async (req, res) => {
    const existing = await db.getItem(req.params.id);
    const priority = req.body.priority || (existing && existing.priority) || DEFAULT_PRIORITY;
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

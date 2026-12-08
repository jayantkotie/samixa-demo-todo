const db = require('../persistence');

const PRIORITIES = ['low', 'normal', 'high'];
const DEFAULT_PRIORITY = 'normal';

module.exports = async (req, res) => {
    if (req.body.priority !== undefined && !PRIORITIES.includes(req.body.priority)) {
        return res.status(400).send({ error: `priority must be one of: ${PRIORITIES.join(', ')}` });
    }

    // Keep the stored priority when none is sent; older rows may have none, so fall back to the default
    const current = await db.getItem(req.params.id);
    const priority = req.body.priority !== undefined
        ? req.body.priority
        : (current && current.priority) || DEFAULT_PRIORITY;

    await db.updateItem(req.params.id, {
        name: req.body.name,
        completed: req.body.completed,
        priority,
    });
    const item = await db.getItem(req.params.id);
    res.send(item);
};

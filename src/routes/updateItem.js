const db = require('../persistence');

const PRIORITIES = ['low', 'normal', 'high'];

module.exports = async (req, res) => {
    // priority is optional on update: when not sent, the stored value is kept
    if (req.body.priority != null && !PRIORITIES.includes(req.body.priority)) {
        return res.status(400).send({ error: `priority must be one of: ${PRIORITIES.join(', ')}` });
    }

    await db.updateItem(req.params.id, {
        name: req.body.name,
        completed: req.body.completed,
        priority: req.body.priority,
    });
    const item = await db.getItem(req.params.id);
    res.send(item);
};

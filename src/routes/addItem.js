const db = require('../persistence');
const {v4 : uuid} = require('uuid');
const {PRIORITIES, DEFAULT_PRIORITY} = require('../priorities');

module.exports = async (req, res) => {
    const priority = req.body.priority || DEFAULT_PRIORITY;
    if (!PRIORITIES.includes(priority)) {
        return res.status(400).send({ error: `priority must be one of: ${PRIORITIES.join(', ')}` });
    }

    const item = {
        id: uuid(),
        name: req.body.name,
        completed: false,
        priority,
    };

    await db.storeItem(item);
    res.send(item);
};

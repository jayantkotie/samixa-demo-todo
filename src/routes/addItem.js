const db = require('../persistence');
const {v4 : uuid} = require('uuid');

const PRIORITIES = ['low', 'normal', 'high'];
const DEFAULT_PRIORITY = 'normal';

module.exports = async (req, res) => {
    const priority = req.body.priority === undefined ? DEFAULT_PRIORITY : req.body.priority;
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

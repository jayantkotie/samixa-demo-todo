const db = require('../persistence');

// Deletes every completed todo item and reports how many were removed.
module.exports = async function clearCompleted(req, res) {
    const items = await db.getItems();
    const done = items.filter((item) => item.completed);
    for (const item of done) {
        await db.removeItem(item.id);
    }
    res.send({ removed: done.length });
};

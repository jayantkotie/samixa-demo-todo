const db = require('../persistence');

// Returns the todo items whose name contains the ?q= text, ignoring case.
module.exports = async function searchItems(req, res) {
    const q = String(req.query.q || '').toLowerCase();
    const items = await db.getItems();
    res.send(items.filter((item) => item.name.toLowerCase().includes(q)));
};

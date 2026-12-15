// Goose push/PR test
const db = require('../persistence');

// Returns how many todo items exist and how many are completed.
module.exports = async function countItems(req, res) {
    const items = await db.getItems();
    const completed = items.filter((item) => item.completed).length;
    res.send({ total: items.length, completed });
};

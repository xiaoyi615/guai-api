const fs = require('fs');
const path = require('path');
const DATA_FILE = path.join('/tmp', 'data.json');

function readData() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
  catch { return { screen_time: 0, sleep: '', note: '' }; }
}
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data));
}

module.exports = async (req, res) => {
  if (req.method === '

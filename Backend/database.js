const sqlite3 = require("sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "../Database/bookshelf.sqlite");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("connected to sqlite database");
  }
});

module.exports = db;

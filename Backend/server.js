const express = require("express");
const app = express();
const db = require("./database");
const path = require("path");

app.use(express.json());
app.use(express.static(path.join(__dirname, "../Frontend")));
const PORT = process.env.PORT || 3000;

app.get("/books", (req, res) => {
  const sql = "select * from books";
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }
    return res.status(200).json({
      message: "Successfully retrieved all the books",
      rows: rows,
    });
  });
});

app.get("/books/:id", (req, res) => {
  const params = req.params.id;
  const sql = "select * from books where id = ?";
  db.get(sql, [params], (err, row) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }
    if (row === undefined) {
      return res.status(404).json({
        message: "Book not found",
      });
    }
    return res.status(200).json({
      message: "Successfully retrieved the book",
      row: row,
    });
  });
});

app.post("/books", (req, res) => {
  const params = req.body;
  if (
    !params.title ||
    !params.author ||
    params.year === null ||
    params.year === undefined ||
    params.year === ""
  ) {
    return res.status(400).json({
      message: "all the fields are required",
    });
  }
  const sql = "insert into books(title, author, year) values (?,?,?)";
  db.run(sql, [params.title, params.author, params.year], (err) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to add book",
        error: err.message,
      });
    }
    return res.status(201).json({
      message: "Data added successfully",
      data: params,
    });
  });
});

app.put("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const updateData = req.body;
  const sql = "update books set title = ?, author = ?, year =? where id = ?";
  db.run(
    sql,
    [updateData.title, updateData.author, updateData.year, bookId],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Cannot update the book",
        });
      }
      if (this.changes === 0) {
        return res.status(404).json({
          message: "Book not found",
        });
      }
      return res.status(200).json({
        message: "Updated book successfully",
        data: updateData,
      });
    },
  );
});

app.delete("/books/:id", (req, res) => {
  const delId = req.params.id;
  const sql = "delete from books where id = ?";
  db.run(sql, [delId], function (err) {
    if (err) {
      return res.status(500).json({
        message: "Book cannot be deleted",
      });
    }
    if (this.changes === 0) {
      return res.status(404).json({
        message: "Book not found",
      });
    }
    return res.status(200).json({
      message: "Book deleted",
    });
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

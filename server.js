const express = require("express");
const app = express();
require("./db");
const Book = require("./bookModel");

app.use(express.json());

// CREATE (POST)
app.post("/books", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.status(201).json(book);
});

// READ ALL (GET)
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// READ ONE BY ID (GET)
app.get("/books/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

// UPDATE (PUT)
app.put("/books/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(book);
});

// DELETE
app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted successfully" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

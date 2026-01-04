require("./db");
const Book = require("./bookModel");

Book.deleteOne({ availableCopies: 0 })
  .then(() => console.log("Book deleted"))
  .catch(err => console.error(err));

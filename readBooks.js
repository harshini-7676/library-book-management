require("./db");
const Book = require("./bookModel");

// Read all books
Book.find()
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Books by category
Book.find({ category: "Technology" })
  .then(data => console.log("Technology Books:", data));

// Books after 2015
Book.find({ publishedYear: { $gt: 2015 } })
  .then(data => console.log("After 2015:", data));

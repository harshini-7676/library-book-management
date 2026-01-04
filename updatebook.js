require("./db");
const Book = require("./bookModel");

// Increase copies
Book.updateOne(
  { title: "Beyond the Algorithm" },
  { $inc: { availableCopies: 2 } }
)
.then(res => console.log("Updated copies"))
.catch(err => console.error(err));

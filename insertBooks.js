require("./db");
const Book = require("./bookModel");

const books = [
  { title: "Beyond the Algorithm", author: "Ritika Malhotra", category: "Technology", publishedYear: 2017, availableCopies: 6 },
  { title: "Mind Over Matter", author: "Siddharth Jain", category: "Self-Help", publishedYear: 2019, availableCopies: 9 },
  { title: "Echoes of the Past", author: "Anjali Deshmukh", category: "Fiction", publishedYear: 2014, availableCopies: 4 },
  { title: "The Digital Frontier", author: "Kunal Arora", category: "Technology", publishedYear: 2021, availableCopies: 8 },
  { title: "Blueprint to Business", author: "Meera Nair", category: "Business", publishedYear: 2016, availableCopies: 3 },
  { title: "Stars and Beyond", author: "Rohit Sengupta", category: "Science", publishedYear: 2018, availableCopies: 5 },
  { title: "The Final Chapter", author: "Neel Kapoor", category: "Fiction", publishedYear: 2020, availableCopies: 0 }
];

Book.insertMany(books)
  .then(() => console.log("Books inserted"))
  .catch(err => console.error(err));

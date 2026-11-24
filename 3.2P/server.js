const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const bookList = [
  { id: 1, title: 'Title 1', author: 'Author 1', genre: 'Category 1', image: 'images/book-1.svg', description: 'Demo desciption about book 1' },
  { id: 2, title: 'Title 2', author: 'Author 2', genre: 'Category 2', image: 'images/book-2.svg', description: 'Demo desciption about book 2' },
  { id: 3, title: 'Title 3', author: 'Author 3', genre: 'Category 3', image: 'images/book-3.svg', description: 'Demo desciption about book 3' },
  { id: 4, title: 'Title 4', author: 'Author 4', genre: 'Category 4', image: 'images/book-4.svg', description: 'Demo desciption about book 4' },
  { id: 5, title: 'Title 5', author: 'Author 5', genre: 'Category 5', image: 'images/book-5.svg', description: 'Demo desciption about book 5' }
];

app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/books', (req, res) => {
  res.status(200).json({ statusCode: 200, data: bookList, message: 'Success' });
});
app.listen(port, () => console.log(`App running at http://localhost:${port}`));

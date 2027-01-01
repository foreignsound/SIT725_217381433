const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    id: Number,
    title: String,
    author: String,
    genre: String,
    image: String,
    description: String
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
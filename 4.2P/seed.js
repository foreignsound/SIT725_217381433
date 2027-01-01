const mongoose = require('mongoose');
const Book = require('./models/book');

const books = [
    {
        id: 1,
        title: 'Title 1',
        author: 'Author 1',
        genre: 'Category 1',
        image: 'images/book-1.svg',
        description: 'Demo desciption about book 1'
    },
    {
        id: 2,
        title: 'Title 2',
        author: 'Author 2',
        genre: 'Category 2',
        image: 'images/book-2.svg',
        description: 'Demo desciption about book 2'
    },
    {
        id: 3,
        title: 'Title 3',
        author: 'Author 3',
        genre: 'Category 3',
        image: 'images/book-3.svg',
        description: 'Demo desciption about book 3'
    },
    {
        id: 4,
        title: 'Title 4',
        author: 'Author 4',
        genre: 'Category 4',
        image: 'images/book-4.svg',
        description: 'Demo desciption about book 4'
    },
    {
        id: 5,
        title: 'Title 5',
        author: 'Author 5',
        genre: 'Category 5',
        image: 'images/book-5.svg',
        description: 'Demo desciption about book 5'
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/bookshelfDB'
        );

        for (const book of books) {
            await Book.updateOne(
                { id: book.id },
                { $set: book, $unset: { publishedYear: "" } },
                { upsert: true, strict: false }
            );
        }

        console.log('Database populated successfully');
    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();
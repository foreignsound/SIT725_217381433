
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const Book = require('./models/book');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// REST API
app.get('/api/books', async (req, res) => {
    try {
        const search = String(req.query.search || '').trim();

        // Treat search input as literal text
        const escaped = search.replace(
            /[.*+?^${}()|[\]\\]/g, '\\$&'
        );

        const filter = search ? {
            $or: [
                { title: { $regex: escaped, $options: 'i' } },
                { author: { $regex: escaped, $options: 'i' } },
                { genre: { $regex: escaped, $options: 'i' } }
            ]
        } : {};

        const books = await Book.find(filter).sort({ id: 1 });

        res.status(200).json({
            statusCode: 200,
            data: books,
            message: 'Success'
        });
    } catch (error) {
        res.status(500).json({
            statusCode: 500,
            message: 'Failed to retrieve books'
        });
    }
});

// Connect to MongoDB and start server
mongoose.connect('mongodb://127.0.0.1:27017/bookshelfDB')
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(port, () => {
            console.log(`App running at http://localhost:${port}`);
        });
    })
    .catch(error => {
        console.error('Database connection failed:', error);
        process.exitCode = 1;
    });

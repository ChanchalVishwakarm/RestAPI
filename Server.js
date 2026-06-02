const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
let books = [
    { id: 1, title: "The Guide", author: "R.K Narayan" },
    { id: 2, title: "Gitanjali", author: "Rabindranath Tagore" }
];
const findBookById = (id) => books.find(b => b.id === parseInt(id));

// 1. GET /books - Retrieve all books
app.get('/books', (req, res) => {
    res.status(200).json({
        success: true,
        count: books.length,
        data: books
    });
});

// 2. GET /books/:id - Retrieve a specific book by ID (Bonus standard practice)
app.get('/books/:id', (req, res) => {
    const book = findBookById(req.params.id);
    
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book with ID ${req.params.id} not found.`
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
});

// 3. POST /books - Add a new book (With robust validation)
app.post('/books', (req, res) => {
    const { title, author } = req.body;
    if (!title || !title.trim() || !author || !author.trim()) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: Both 'title' and 'author' are required fields."
        });
    }
    const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;
    const newBook = {
        id: newId,
        title: title.trim(),
        author: author.trim()
    };

    books.push(newBook);
    res.status(201).json({
        success: true,
        message: "Book added successfully.",
        data: newBook
    });
});
// 4. PUT /books/:id - Update an existing book completely or partially
app.put('/books/:id', (req, res) => {
    const book = findBookById(req.params.id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Cannot update. Book with ID ${req.params.id} not found.`
        });
    }

    const { title, author } = req.body;
    if (!title && !author) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: Please provide a 'title' or 'author' to update."
        });
    }
    if (title && title.trim()) book.title = title.trim();
    if (author && author.trim()) book.author = author.trim();

    res.status(200).json({
        success: true,
        message: `Book with ID ${req.params.id} updated successfully.`,
        data: book
    });
});

// 5. DELETE /books/:id - Remove a book from memory
app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Cannot delete. Book with ID ${req.params.id} not found.`
        });
    }
    const deletedBook = books.splice(bookIndex, 1);

    res.status(200).json({
        success: true,
        message: `Book with ID ${req.params.id} deleted successfully.`,
        deletedData: deletedBook[0]
    });
});

// Global 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found. Please check your URL and HTTP method."
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running flawlessly on http://localhost:${PORT}`);
});

const Book = require("../models/Books");

// CREATE
exports.createBook = async (req, res) => {
    try {
        const book = new Book(req.body);
        const result = await book.save();
        res.json(result);
    } catch (err) {
        res.status(500).send(err);
    }
};

// READ ALL
exports.getBooks = async (req, res) => {
    try {
        const filter = {};
        if (req.query.genre) filter.genre = req.query.genre;

        const books = await Book.find(filter);
        res.json(books);
    } catch (err) {
        res.status(500).send(err);
    }
};

// READ BY ID
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.json(book);
    } catch (err) {
        res.status(500).send(err);
    }
};

// UPDATE
exports.updateBook = async (req, res) => {
    try {
        const updated = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json({ message: "Book Updated", updated });
    } catch (err) {
        res.status(500).send(err);
    }
};

// DELETE
exports.deleteBook = async (req, res) => {
    try {
        const deleted = await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book Deleted", deleted });
    } catch (err) {
        res.status(500).send(err);
    }
};

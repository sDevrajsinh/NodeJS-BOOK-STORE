const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const booksRoutes = require("./routes/booksRoutes");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'views')));

// Connect Database
connectDB();

// Root Route
app.get("/", (req, res) => {
    res.send("Welcome to the Book Store API!");
});

// Routes
app.use("/books", booksRoutes);

// Start Server
app.listen(5000, () => {
    console.log("Server is Running on port 5000...");
});

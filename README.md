# Book Store API

A simple REST API for managing a book store built with Node.js, Express, and MongoDB.

## Project Structure

```
BOOK STORE/
├── config/
│   └── db.js              # Database connection configuration
├── controllers/
│   └── booksController.js # Business logic for book operations
├── models/
│   └── Books.js           # Book schema/model
├── routes/
│   └── booksRoutes.js     # API route definitions
├── server.js              # Main application entry point
├── package.json           # Project dependencies
├── .gitignore            # Git ignore file
└── README.md             # This file
```

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4 or higher) - [Download here](https://www.mongodb.com/try/download/community)

## Installation Steps

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages:
- express
- mongoose
- cors
- nodemon (dev dependency)

### 2. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
mongod
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
```

Or if you installed MongoDB manually:
```bash
mongod --dbpath /path/to/your/data/directory
```

### 3. Run the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000
```

### Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome message |
| POST | `/books` | Create a new book |
| GET | `/books` | Get all books |
| GET | `/books?genre=Fiction` | Get books by genre |
| GET | `/books/:id` | Get a specific book by ID |
| PUT | `/books/:id` | Update a book by ID |
| DELETE | `/books/:id` | Delete a book by ID |

## API Usage Examples

### 1. Create a Book (POST)

```bash
POST http://localhost:5000/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "price": 299,
  "genre": "Fiction"
}
```

### 2. Get All Books (GET)

```bash
GET http://localhost:5000/books
```

### 3. Get Books by Genre (GET)

```bash
GET http://localhost:5000/books?genre=Fiction
```

### 4. Get Book by ID (GET)

```bash
GET http://localhost:5000/books/6478a1b2c3d4e5f6g7h8i9j0
```

### 5. Update a Book (PUT)

```bash
PUT http://localhost:5000/books/6478a1b2c3d4e5f6g7h8i9j0
Content-Type: application/json

{
  "title": "The Great Gatsby - Updated",
  "price": 349
}
```

### 6. Delete a Book (DELETE)

```bash
DELETE http://localhost:5000/books/6478a1b2c3d4e5f6g7h8i9j0
```

## Testing the API

You can test the API using:

1. **Postman** - [Download here](https://www.postman.com/downloads/)
2. **Thunder Client** (VS Code Extension)
3. **cURL** commands in terminal
4. **Browser** (for GET requests only)

### Example with cURL:

```bash
# Create a book
curl -X POST http://localhost:5000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","price":399,"genre":"Fiction"}'

# Get all books
curl http://localhost:5000/books
```

## Database

- **Database Name:** BookStore
- **Collection:** books
- **Connection String:** mongodb://localhost:27017/BookStore

## Book Schema

```javascript
{
  title: String (required),
  author: String,
  price: Number,
  genre: String,
  createdAt: Date (auto-generated)
}
```

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check if the connection string is correct
- Verify MongoDB is running on port 27017

### Port Already in Use
- Change the port in `server.js` from 5000 to another port
- Or kill the process using port 5000

### Module Not Found Error
- Run `npm install` again
- Delete `node_modules` folder and `package-lock.json`, then run `npm install`

## License

ISC

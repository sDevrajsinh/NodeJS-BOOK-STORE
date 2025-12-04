# 🚀 QUICK START GUIDE - Book Store API

## ✅ What's Already Done

All files have been created and dependencies are installed!

## 📁 Project Structure Created

```
BOOK STORE/
├── config/
│   └── db.js                    ✅ Database connection
├── controllers/
│   └── booksController.js       ✅ CRUD operations
├── models/
│   └── Books.js                 ✅ Book schema
├── routes/
│   └── booksRoutes.js           ✅ API routes
├── server.js                    ✅ Main server file
├── package.json                 ✅ Dependencies
└── README.md                    ✅ Full documentation
```

## 🎯 How to Run (3 Simple Steps)

### Step 1: Start MongoDB
Make sure MongoDB is running on your computer.

**Open a NEW terminal and run:**
```bash
mongod
```

Keep this terminal open!

### Step 2: Start the Server
**In THIS terminal, run:**
```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

### Step 3: Test the API
Open your browser and go to:
```
http://localhost:5000
```

You should see: "Welcome to the Book Store API!"

## 🧪 Test the API

### Using Browser (Simple GET request)
```
http://localhost:5000/books
```

### Using Postman or Thunder Client

**1. Create a Book (POST)**
```
URL: http://localhost:5000/books
Method: POST
Body (JSON):
{
  "title": "Harry Potter",
  "author": "J.K. Rowling",
  "price": 499,
  "genre": "Fantasy"
}
```

**2. Get All Books (GET)**
```
URL: http://localhost:5000/books
Method: GET
```

**3. Get Books by Genre (GET)**
```
URL: http://localhost:5000/books?genre=Fantasy
Method: GET
```

**4. Update a Book (PUT)**
```
URL: http://localhost:5000/books/{book_id}
Method: PUT
Body (JSON):
{
  "price": 599
}
```

**5. Delete a Book (DELETE)**
```
URL: http://localhost:5000/books/{book_id}
Method: DELETE
```

## 📝 API Endpoints Summary

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/` | Welcome message |
| POST | `/books` | Create new book |
| GET | `/books` | Get all books |
| GET | `/books?genre=Fiction` | Filter by genre |
| GET | `/books/:id` | Get one book |
| PUT | `/books/:id` | Update book |
| DELETE | `/books/:id` | Delete book |

## ⚠️ Troubleshooting

**Problem: "Cannot connect to MongoDB"**
- Solution: Make sure MongoDB is running (`mongod` command)

**Problem: "Port 5000 already in use"**
- Solution: Stop other apps using port 5000, or change port in server.js

**Problem: "Module not found"**
- Solution: Run `npm install` again

## 🎉 You're All Set!

Your Book Store API is ready to use. Check the README.md file for more detailed documentation.

Happy Coding! 🚀

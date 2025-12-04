const API_URL = 'http://localhost:5000/books';

// Load books when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
});

// Handle form submission
document.getElementById('book-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const bookId = document.getElementById('book-id').value;
    const bookData = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        price: document.getElementById('price').value,
        genre: document.getElementById('genre').value
    };

    if (bookId) {
        // Update existing book
        await updateBook(bookId, bookData);
    } else {
        // Create new book
        await createBook(bookData);
    }
});

// Cancel edit
document.getElementById('cancel-btn').addEventListener('click', () => {
    resetForm();
});

// Create new book
async function createBook(bookData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookData)
        });

        if (response.ok) {
            alert('Book added successfully!');
            resetForm();
            loadBooks();
        } else {
            alert('Failed to add book');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error adding book');
    }
}

// Load all books
async function loadBooks() {
    try {
        const response = await fetch(API_URL);
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('books-list').innerHTML = '<p class="empty-state">Error loading books</p>';
    }
}

// Filter books by genre
async function filterBooks() {
    const genre = document.getElementById('search-genre').value;

    if (!genre) {
        loadBooks();
        return;
    }

    try {
        const response = await fetch(`${API_URL}?genre=${genre}`);
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Display books
function displayBooks(books) {
    const booksList = document.getElementById('books-list');

    if (books.length === 0) {
        booksList.innerHTML = '<div class="empty-state"><p>No books found. Add your first book!</p></div>';
        return;
    }

    booksList.innerHTML = books.map(book => `
        <div class="book-card">
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author || 'N/A'}</p>
            <p><strong>Price:</strong> ${book.price ? '₹' + book.price : 'N/A'}</p>
            <p><strong>Genre:</strong> ${book.genre || 'N/A'}</p>
            <p><strong>Added:</strong> ${new Date(book.createdAt).toLocaleDateString()}</p>
            <div class="book-actions">
                <button class="btn btn-edit" onclick="editBook('${book._id}')">Edit</button>
                <button class="btn btn-delete" onclick="deleteBook('${book._id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

// Edit book
async function editBook(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const book = await response.json();

        document.getElementById('book-id').value = book._id;
        document.getElementById('title').value = book.title;
        document.getElementById('author').value = book.author || '';
        document.getElementById('price').value = book.price || '';
        document.getElementById('genre').value = book.genre || '';

        document.getElementById('form-title').textContent = 'Edit Book';
        document.getElementById('submit-btn').textContent = 'Update Book';
        document.getElementById('cancel-btn').style.display = 'block';

        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading book details');
    }
}

// Update book
async function updateBook(id, bookData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookData)
        });

        if (response.ok) {
            alert('Book updated successfully!');
            resetForm();
            loadBooks();
        } else {
            alert('Failed to update book');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error updating book');
    }
}

// Delete book
async function deleteBook(id) {
    if (!confirm('Are you sure you want to delete this book?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('Book deleted successfully!');
            loadBooks();
        } else {
            alert('Failed to delete book');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting book');
    }
}

// Reset form
function resetForm() {
    document.getElementById('book-form').reset();
    document.getElementById('book-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Book';
    document.getElementById('submit-btn').textContent = 'Add Book';
    document.getElementById('cancel-btn').style.display = 'none';
}

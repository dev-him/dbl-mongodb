import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:3001/api/books';

function BookList() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchBooks();
      }
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  };

  return (
    <div className="list-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h2 style={{ borderBottom: 'none', padding: 0, margin: 0 }}>Collection</h2>
        <button onClick={() => navigate('/add')} className="submit-btn" style={{ margin: 0 }}>
          + Add Book
        </button>
      </div>

      {books.length === 0 ? (
        <p>No books available yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="books-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book._id}>
                  <td data-label="Title">{book.title}</td>
                  <td data-label="Author">{book.author}</td>
                  <td data-label="Year">{book.year || '-'}</td>
                  <td data-label="Actions" className="action-cell">
                    <button onClick={() => navigate(`/edit/${book._id}`)} className="edit-btn">Edit</button>
                    <button onClick={() => handleDelete(book._id)} className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BookList;

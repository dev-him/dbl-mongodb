import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:3001/api/books';

function BookForm() {
  const [formData, setFormData] = useState({ title: '', author: '', year: '' });
  const [isEditing, setIsEditing] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      fetchBookDetails();
    }

  }, [id]);

  const fetchBookDetails = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      const bookToEdit = data.find(b => b._id === id);
      if (bookToEdit) {
        setFormData({
          title: bookToEdit.title,
          author: bookToEdit.author,
          year: bookToEdit.year || ''
        });
      }
    } catch (error) {
      console.error('Error fetching book details:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) return;

    try {
      let response;
      if (isEditing) {
        response = await fetch(`${API_URL}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }

      if (response.ok) {
        navigate('/');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ borderBottom: 'none', padding: 0 }}>{isEditing ? 'Edit Book' : 'Add New Book'}</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="year"
          placeholder="Publication Year"
          value={formData.year}
          onChange={handleChange}
        />
        <div className="form-actions">
          <button type="submit" className="submit-btn" style={{ flex: 1 }}>
            {isEditing ? 'Update Book' : 'Submit'}
          </button>
          <button
            type="button"
            className="cancel-btn"
            style={{ flex: 1 }}
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookForm;

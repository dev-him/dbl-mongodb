import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

import BookList from './pages/BookList';
import BookForm from './pages/BookForm';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="header" style={{ borderBottom: 'none', marginBottom: '10px' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1>Library</h1>
          </Link>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/add" element={<BookForm />} />
            <Route path="/edit/:id" element={<BookForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

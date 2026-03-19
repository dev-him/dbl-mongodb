const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/crud_app')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('Connection Error:', err));

const Book = mongoose.model('Book', new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number }
}));

app.get('/api/books', async (req, res) => {
  try { res.json(await Book.find()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/books', async (req, res) => {
  try { res.status(201).json(await new Book(req.body).save()); }
  catch (e) { res.status(400).json({ error: e.message }); }
});

app.put('/api/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    book ? res.json(book) : res.status(404).json({ error: 'Not found' });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.delete('/api/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    book ? res.json({ message: 'Deleted' }) : res.status(404).json({ error: 'Not found' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.listen(3001, () => console.log('Running on port 3001'));
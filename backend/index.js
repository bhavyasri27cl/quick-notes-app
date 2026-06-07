const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
let notes = [];
let nextId = 1;
app.get('/api/notes', (req, res) => {
  res.json(notes);
});
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required.' });
  }

  const newNote = { id: nextId++, title, content };
  notes.push(newNote);
  res.status(201).json(newNote);
});
app.delete('/api/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = notes.findIndex(n => n.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found.' });
  }

  notes.splice(index, 1);
  res.json({ message: 'Note deleted successfully.' });
});
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
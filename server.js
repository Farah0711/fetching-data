const express = require('express');
const { getBooks, addBook } = require('./library');

const app = express();
app.use(express.json());

app.get('/books', async (req, res) => {
  const books = await getBooks();
  res.json(books);
});

app.post('/books', async (req, res) => {
  const result = await addBook(req.body);
  res.json(result);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));

require('dotenv').config(); 

const uri = process.env.MONGO_URI; 

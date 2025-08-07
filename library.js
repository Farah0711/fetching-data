
const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

async function connectToDB() {
  if (!client.isConnected?.()) {
    await client.connect();
  }
  const db = client.db('mydatabase'); // change this to your DB name
  return db;
}

async function getBooks() {
  const db = await connectToDB();
  return db.collection('books').find().toArray();
}

async function addBook(book) {
  const db = await connectToDB();
  return db.collection('books').insertOne(book);
}

module.exports = { getBooks, addBook };

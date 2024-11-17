const express = require('express')
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')


// or as an es module:
// import { MongoClient } from 'mongodb'

dotenv.config()

// Connection URL

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const app = express()
const port = 3000

await client.connect();
const db = client.db(dbName);

app.get('/', async(req, res) => {
    const collection = db.collection('documents');
  const findResult = await collection.find({}).toArray();
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`)
})
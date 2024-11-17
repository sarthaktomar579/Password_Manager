const express = require('express')
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const app = express()




// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
dotenv.config()
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`)
})
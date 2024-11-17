const express = require('express')
const app = express()
require('dotenv').config()
// console.log(process.env.MONGO_URI) // remove this after you've confirmed it is working

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
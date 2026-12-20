require('dotenv').config();

const express = require("express")
const app = express()
//CORS is a Node.js middleware
const cors = require('cors')
// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())
app.use(express.json());

app.post('/form', (req, res) => {
  const data = req.body
  console.log(data)
  res.status(200).json({
    success: true,
    message: 'Form submitted successfully',
    data: data
  })
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
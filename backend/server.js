
const express = require('express')
const helmet = require('helmet')

const app = express()

app.use(helmet())
app.use(express.json())

app.get('/', (req, res) => {
  res.send("Welcome to Questify Backend!")
})

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

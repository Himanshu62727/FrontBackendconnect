const express = require('express')
const server = express()
const cors = require('cors')

server.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))

server.get('/', (req, res) => {
  res.send("Hello from Backend 🚀")
})

server.listen(3000, () => {
  console.log('Server running on port 3000')
})
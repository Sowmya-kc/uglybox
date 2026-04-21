const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Ugly Box server running!' })
})

// Routes (you'll add these next)
app.use('/api/farmers', require('./routes/farmers'))
app.use('/api/orders', require('./routes/orders'))

app.listen(4000, () => {
  console.log('Server running on port 4000')
})
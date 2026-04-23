const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'ngrok-skip-browser-warning']
}))

app.use(express.json())

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Content-Type, ngrok-skip-browser-warning')
  res.header('ngrok-skip-browser-warning', 'true')
  next()
})

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Ugly Box server running!' })
})

app.use('/api/farmers', require('./routes/farmers'))
app.use('/api/orders', require('./routes/orders'))

app.listen(process.env.PORT || 4000, () => {
  console.log('Server running on port', process.env.PORT || 4000)
})
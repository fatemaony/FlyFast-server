const express = require('express')
const connectDB = require("./config/connectDB")
const dotenv = require('dotenv')
const cors = require('cors') 

const RiderRoutes = require('./Routes/RiderRoute')
const app = express()

app.use(express.json())
const port = process.env.PORT


connectDB();

app.use(cors({
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))



app.get('/', (req, res) => {
  res.send('Welcome to Fly-Fast')
})
// ----> /api/riders
app.use('/api', RiderRoutes);

app.listen(port, () => {
  console.log(`Fly-Fast is running on port ${port}`)
})
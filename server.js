// server.js
const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))
const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const Fruit = require('./models/fruit.js')



//mongoose/mongodb/connection
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})



app.get('/', (req, res) => {
  res.render('home.ejs')
})

app.get('/fruits/new', (req, res) => {
  console.log(req.body)
  res.render('fruits/new.ejs')
})

app.post('/fruits', async (req, res) => {
  if (req.body.isReadyToEat === 'on') {
    req.body.isReadyToEat = true
  } else {
    req.body.isReadyToEat = false
  }

  const createdFruit = await Fruit.create(req.body)
  console.log(createdFruit)
  res.redirect('/fruits')
})


app.get('/fruits', async (req, res) => {
  const allFruits = await Fruit.find({})
  console.log(allFruits)
  res.render('fruits/index.ejs', { fruits: allFruits })
})

app.get('/fruits/:fruitId', async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId)
    console.log('req.params', req.params.fruitId)
    console.log('foundFruit', foundFruit)
res.render('fruits/show.ejs', { 
foundFruit: foundFruit

})
})


app.listen(3000, () => {
  console.log('Listening on port 3000')
})


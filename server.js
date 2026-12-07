// server.js
const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))


const fruits = []

app.get('/', (req, res) => {
  res.render('home.ejs')
})

app.get('/fruits/new', (req, res) => {
  console.log(req.body)
  res.render('fruits/new.ejs')
})

app.post('/fruits', (req, res) => {
  fruits.push(req.body)
    console.log(fruits)
    res.render('fruits/new.ejs')

})

app.get('/fruits', (req, res) => {
  res.render('fruits/index.ejs', { fruits: fruits })
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})

// const express = require('express')
// const app = express()

// app.use(express.urlencoded({extended:false}))

// app.get('/', (req, res) => {
//   res.render('home.ejs')
// })

// app.get('/contact', (req, res) => {
//   res.render('contact.ejs')
// })
// app.get('/form-submits-here', (req, res) => {
//   console.log(req.body)
//   res.send('Form submitted')
// })



// app.post('/appointments', (req, res) => {
//   console.log(req.body)
//   res.send('Sent')
// })

// app.post('/form-submits-here', (req, res) => {
//   console.log(req.body)
//   res.send('Form submitted2')
// })


// app.listen(3000, () => {
//   console.log('Listening on port 3000')
// })

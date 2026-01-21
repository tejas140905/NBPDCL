const express = require('express')
const morgan = require('morgan')
const app = express()
const dbConnection = require('./config/db')
const userModel = require('./models/user')


app.use(morgan('dev'))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('Public'))

app.set('view engine', 'ejs');

app.get('/' , (req, res ,next) => {
   res.render('index')
})

app.get('/about', (req, res) => {
    res.send('About Page')

})

app.get('/Profile', (req, res) => {
    res.send('Profile Page')  
})

app.get('/register', (req, res) => {
    res.render('register')

})

app.post('/register',async(req,res) =>
{
    const { username, email, password } = req.body

    const newUser = await userModel.create({
        username:username,
        email:email,
        password:password
    })
        
    res.send('New User')
})

app.get('/get-user',(req,res) =>{
    userModel.findOne({
        username:'c'
}).then((user) => {
    console.log(user)
})
})

app.get('/update-user',async (req, res) => {
    await userModel.findOneAndUpdate({
        username:'a'
    },{
        email:"c@c.com"
    })
    res.send('User Updated')
})

app.get('/delete-user',async (req, res) => {
    await userModel.findOneAndDelete({
        username:'a'
    })
    res.send("User Deleted ")
})


app.post('/get-form-data',(req, res) => {
    console.log(req.body)
    res.send('data received ')
})
app.listen(3000)
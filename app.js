//node app.js


const express = require('express');
const app = express();
const { engine } = require('express-handlebars')
const path = require('path')

const userRoutes = require('./routes/user');


app.engine('hbs', engine({extname: 'hbs', defaultLayout: false}))
app.set('view engine', 'hbs');    

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded())   

app.use(userRoutes);    // Note : This userRoute should be here only don't change to any where ...

app.listen(8000, function() {
    console.log('Server is running on Port 8000')
})
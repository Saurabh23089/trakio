// app.js
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const {config} = require('./paraenv');
const {configureRoutes} = require('./routes/configureRoute');
const {dbConnect} = require('./config/dbConfig')
require('dotenv').config();
require('./config/passport')

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({extended: true, limit: '50mb'}))
app.use(session({
  secret: 'cats',
  resave: false,
  saveUninitialized: false,
}));

app.use(passport.initialize());
app.use(passport.session());
configureRoutes(app);

// Health check
app.get('/', (req, res) => {
  res.send('trakio-backend is up and running');
});



app.listen(config.PORT,() => {
    console.log(`Server listening on port ${config.PORT}...`);
    
})

dbConnect();

module.exports = app;

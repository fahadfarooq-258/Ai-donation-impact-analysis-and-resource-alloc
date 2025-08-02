const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash');
const dotenv = require('dotenv');
const methodOverride = require('method-override');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');


const jwt = require('jsonwebtoken');

// Load config
dotenv.config();
require('./config/passport');

const app = express(); // ✅ define app
require('./config/db')(); // ✅ DB connection

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method'));
app.use(express.static('public'));

// EJS
app.set('view engine', 'ejs');

// Session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// Passport
app.use(passport.initialize());
app.use(passport.session());

const donationRoutes = require('./routes/donation');

// Flash
app.use(flash());

// Global Vars
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    res.locals.error = req.flash('error');
    res.locals.success = req.flash('success');
    next();
});

// Routes
app.use('/', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/donation', donationRoutes); // ✅ added

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

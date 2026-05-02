const path = require('path');

require('dotenv').config();

const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');

const connectDB = require('./config/db');
const Shoe = require('./models/Shoe');
const authRoutes = require('./routes/auth');
const cartRoutes = require('./routes/cart');
const shoeRoutes = require('./routes/shoes');
const { getDemoShoes } = require('./data/demoShoes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'shoe-store-session-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);
app.use(flash());

app.use((req, res, next) => {
  const cart = req.session.cart || [];
  res.locals.currentUser = req.session.user || null;
  res.locals.cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

app.get('/', async (req, res, next) => {
  try {
    const shoes = await Shoe.find().sort({ createdAt: -1 });
    res.render('shoes/index', {
      title: 'Home',
      shoes: shoes.length ? shoes : getDemoShoes(),
      currentAudience: null,
      showingDemo: shoes.length === 0,
    });
  } catch (error) {
    next(error);
  }
});

app.use('/', authRoutes);
app.use('/cart', cartRoutes);
app.use('/shoes', shoeRoutes);

app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).render('error', {
    title: 'Something went wrong',
    message: err.message || 'Unexpected server error',
  });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Shoe store running at http://localhost:${PORT}`);
  });
});

module.exports = app;

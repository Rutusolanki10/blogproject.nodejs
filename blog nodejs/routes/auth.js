const express = require('express');
const bcrypt = require('bcryptjs');

const { guestOnly } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/signup', guestOnly, (req, res) => {
  res.render('auth/signup', { title: 'Create Account' });
});

router.post('/signup', guestOnly, async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });

    if (existingUser) {
      req.flash('error', 'Email is already registered.');
      res.redirect('/signup');
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    req.session.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    };
    req.flash('success', 'Account created successfully.');
    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

router.get('/login', guestOnly, (req, res) => {
  res.render('auth/login', { title: 'Login' });
});

router.post('/login', guestOnly, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      req.flash('error', 'Invalid email or password.');
      res.redirect('/login');
      return;
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      req.flash('error', 'Invalid email or password.');
      res.redirect('/login');
      return;
    }

    req.session.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    };
    req.flash('success', `Welcome back, ${user.name}.`);
    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

router.post('/logout', (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      next(error);
      return;
    }

    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;

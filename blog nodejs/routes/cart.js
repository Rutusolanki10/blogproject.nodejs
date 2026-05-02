const express = require('express');

const Shoe = require('../models/Shoe');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function getCart(req) {
  if (!req.session.cart) {
    req.session.cart = [];
  }

  return req.session.cart;
}

router.get('/', requireAuth, (req, res) => {
  const cart = getCart(req);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.render('cart/index', { title: 'Cart', cart, total });
});

router.post('/add', requireAuth, async (req, res, next) => {
  try {
    const shoe = await Shoe.findById(req.body.shoeId);
    if (!shoe) {
      req.flash('error', 'Product not found.');
      res.redirect('/shoes');
      return;
    }

    const cart = getCart(req);
    const existingItem = cart.find((item) => item.id === shoe._id.toString());

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: shoe._id.toString(),
        name: shoe.name,
        brand: shoe.brand,
        audience: shoe.audience,
        category: shoe.category,
        price: shoe.price,
        image: shoe.image,
        quantity: 1,
      });
    }

    req.session.cart = cart;
    req.flash('success', `${shoe.name} added to cart.`);
    res.redirect(req.get('referer') || '/cart');
  } catch (error) {
    next(error);
  }
});

router.post('/:id/update', requireAuth, (req, res) => {
  const quantity = Math.max(1, Number(req.body.quantity) || 1);
  const cart = getCart(req);
  const item = cart.find((cartItem) => cartItem.id === req.params.id);

  if (item) {
    item.quantity = quantity;
    req.flash('success', 'Cart updated.');
  }

  req.session.cart = cart;
  res.redirect('/cart');
});

router.post('/:id/remove', requireAuth, (req, res) => {
  req.session.cart = getCart(req).filter((item) => item.id !== req.params.id);
  req.flash('success', 'Product removed from cart.');
  res.redirect('/cart');
});

module.exports = router;

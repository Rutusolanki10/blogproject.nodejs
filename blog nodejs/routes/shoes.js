const fs = require('fs');
const path = require('path');

const express = require('express');

const upload = require('../middleware/upload');
const { getDemoShoes } = require('../data/demoShoes');
const Shoe = require('../models/Shoe');

const router = express.Router();
const categories = ['Running', 'Sneakers', 'Formal', 'Sports', 'Casual', 'Boots'];
const audiences = ['Men', 'Women', 'Kids'];
const audienceRoutes = {
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
};

function deleteUploadedImage(filename) {
  if (!filename) return;

  const imagePath = path.join(__dirname, '..', 'public', 'uploads', filename);
  fs.unlink(imagePath, (error) => {
    if (error && error.code !== 'ENOENT') {
      console.error('Could not delete image:', error.message);
    }
  });
}

router.get('/', async (req, res, next) => {
  try {
    const shoes = await Shoe.find().sort({ createdAt: -1 });
    res.render('shoes/index', {
      title: 'Shoe Collection',
      shoes: shoes.length ? shoes : getDemoShoes(),
      currentAudience: null,
      showingDemo: shoes.length === 0,
    });
  } catch (error) {
    next(error);
  }
});

router.get(['/men', '/women', '/kids'], async (req, res, next) => {
  try {
    const currentAudience = audienceRoutes[req.path.slice(1)];
    const shoes = await Shoe.find({ audience: currentAudience }).sort({ createdAt: -1 });

    res.render('shoes/index', {
      title: `${currentAudience} Shoes`,
      shoes: shoes.length ? shoes : getDemoShoes(currentAudience),
      currentAudience,
      showingDemo: shoes.length === 0,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/new', (req, res) => {
  res.render('shoes/new', { title: 'Add Shoe', shoe: {}, categories, audiences });
});

router.post('/', upload.single('image'), async (req, res, next) => {
  try {
    await Shoe.create({
      name: req.body.name,
      brand: req.body.brand,
      category: req.body.category,
      audience: req.body.audience,
      price: req.body.price,
      color: req.body.color,
      sizeRange: req.body.sizeRange,
      description: req.body.description,
      image: req.file ? req.file.filename : null,
    });

    res.redirect('/shoes');
  } catch (error) {
    if (req.file) deleteUploadedImage(req.file.filename);
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const shoe = await Shoe.findById(req.params.id);
    if (!shoe) {
      res.status(404).render('404', { title: 'Shoe Not Found' });
      return;
    }

    res.render('shoes/show', { title: shoe.name, shoe });
  } catch (error) {
    next(error);
  }
});

router.get('/:id/edit', async (req, res, next) => {
  try {
    const shoe = await Shoe.findById(req.params.id);
    if (!shoe) {
      res.status(404).render('404', { title: 'Shoe Not Found' });
      return;
    }

    res.render('shoes/edit', { title: 'Edit Shoe', shoe, categories, audiences });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', upload.single('image'), async (req, res, next) => {
  try {
    const shoe = await Shoe.findById(req.params.id);
    if (!shoe) {
      if (req.file) deleteUploadedImage(req.file.filename);
      res.status(404).render('404', { title: 'Shoe Not Found' });
      return;
    }

    const oldImage = shoe.image;
    shoe.name = req.body.name;
    shoe.brand = req.body.brand;
    shoe.category = req.body.category;
    shoe.audience = req.body.audience;
    shoe.price = req.body.price;
    shoe.color = req.body.color;
    shoe.sizeRange = req.body.sizeRange;
    shoe.description = req.body.description;

    if (req.file) {
      shoe.image = req.file.filename;
    }

    await shoe.save();

    if (req.file && oldImage) {
      deleteUploadedImage(oldImage);
    }

    res.redirect(`/shoes/${shoe._id}`);
  } catch (error) {
    if (req.file) deleteUploadedImage(req.file.filename);
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const shoe = await Shoe.findByIdAndDelete(req.params.id);
    if (shoe && shoe.image) {
      deleteUploadedImage(shoe.image);
    }

    res.redirect('/shoes');
  } catch (error) {
    next(error);
  }
});

module.exports = router;

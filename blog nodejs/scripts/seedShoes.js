const mongoose = require('mongoose');
require('dotenv').config();

const Shoe = require('../models/Shoe');
const { demoShoes } = require('../data/demoShoes');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shoe_store';

function toSeedShoe(shoe) {
  const { _id, isDemo, ...seedShoe } = shoe;
  return seedShoe;
}

async function seedShoes() {
  await mongoose.connect(mongoUri);

  let inserted = 0;
  let skipped = 0;

  for (const shoe of demoShoes.map(toSeedShoe)) {
    const exists = await Shoe.exists({ name: shoe.name, brand: shoe.brand });

    if (exists) {
      skipped += 1;
      continue;
    }

    await Shoe.create(shoe);
    inserted += 1;
  }

  console.log(`Seed complete. Inserted: ${inserted}. Skipped: ${skipped}. Database: ${mongoose.connection.name}`);
  await mongoose.disconnect();
}

seedShoes().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});

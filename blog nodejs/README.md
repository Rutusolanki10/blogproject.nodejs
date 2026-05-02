# Shoe Store CRUD App

A Node.js shoe product card website using Express, EJS, Multer, and MongoDB.

## Features

- Create, read, update, and delete shoe products
- Display shoes as product cards
- Upload a product image with Multer
- Store shoe catalog data in MongoDB with Mongoose
- EJS server-rendered pages
- Method override for PUT and DELETE form actions

## Setup

1. Copy `.env.example` to `.env`.
2. Update `MONGO_URI` if your MongoDB connection is different.
3. Start MongoDB locally or use a MongoDB Atlas URI.
4. Run the app:

```bash
npm start
```

Development mode with Node watch:

```bash
npm run dev
```

Open `http://localhost:3000`.

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import data from './data.js';
import userRouter from './routes/userRoutes.js';

dotenv.config();

const app = express();

// برای خواندن req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// مسیر کاربران
app.use('/api/users', userRouter);

// مسیر محصولات
app.get('/api/products', (req, res) => {
  res.send(data.products);
});

app.get('/api/products/slug/:slug', (req, res) => {
  const product = data.products.find((x) => x.slug === req.params.slug);
  if (product) {
    res.send(product);
  } else {
    res.status(404).send({ message: 'Product Not Found' });
  }
});

// اتصال به دیتابیس
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mezone')
  .then(() => {
    console.log('MongoDB Connected');
  })
  .catch((err) => {
    console.log(err.message);
  });

// بالا آوردن سرور
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`serve is http://localhost:${port}`);
});

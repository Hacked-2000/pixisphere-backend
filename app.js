require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const partnerRoutes = require('./routes/partner');
const inquiryRoutes = require('./routes/inquiry');
const adminRoutes = require('./routes/admin');

const { initPostgres } = require('./utils/pg');

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/partner', partnerRoutes);
app.use('/api/inquiry', inquiryRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 4000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pixisphere', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=> {
  console.log('Connected to MongoDB');
  initPostgres().then(()=> {
    app.listen(PORT, ()=> console.log('Server running on port', PORT));
  }).catch(err=> {
    console.error('Postgres init error', err);
    app.listen(PORT, ()=> console.log('Server running (without pg) on port', PORT));
  });
}).catch(err=> {
  console.error('Mongo connection error', err);
  process.exit(1);
});

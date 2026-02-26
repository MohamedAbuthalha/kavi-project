const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config();
const Car = require('./models/car');

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/customers';

async function run() {
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    const raw = fs.readFileSync('CarData.json', 'utf8');
    const data = JSON.parse(raw);

    if (!Array.isArray(data)) {
      console.error('CarData.json must contain a JSON array');
      process.exit(1);
    }

    await Car.deleteMany({});
    const res = await Car.insertMany(data);
    console.log(`Imported ${res.length} car documents.`);
    process.exit(0);
  } catch (err) {
    console.error('Import failed:', err);
    process.exit(1);
  }
}

run();

// Run: node sample/loadSample.js (ensure MONGO_URI in env or default)
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const Tour = require('../../models/Tour');
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/traveldb';
mongoose.connect(MONGO).then(async ()=>{
  console.log('Connected, loading sample...');
  await Tour.deleteMany({});
  await Tour.insertMany([
    { title: 'Desert Safari', description: '4x4 adventure', price: 120, durationDays: 1, seatsAvailable: 20 },
    { title: 'Beach Relax', description: '3-day beach package', price: 350, durationDays: 3, seatsAvailable: 15 },
    { title: 'Mountain Trek', description: 'Guided trekking', price: 220, durationDays: 4, seatsAvailable: 10 }
  ]);
  console.log('Sample tours created'); process.exit(0);
}).catch(err=>{ console.error(err); process.exit(1); });

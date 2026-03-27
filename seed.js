const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const MONGO_URI = 'mongodb://127.0.0.1:27017/insiderShield';

const users = [
  { email: 'admin@shield.com', password: 'admin123', role: 'Admin', department: 'IT Security' },
  { email: 'md@shield.com', password: 'md123', role: 'MD', department: 'Executive' },
  { email: 'manager@shield.com', password: 'manager123', role: 'Manager', department: 'Operations' },
  { email: 'employee@shield.com', password: 'employee123', role: 'Employee', department: 'Sales' },
  { email: 'analyst@shield.com', password: 'analyst123', role: 'Analyst', department: 'SOC' },
];

const seedDB = async () => {
  await mongoose.connect(MONGO_URI);
  await User.deleteMany({});
  
  // Hash passwords manually because insertMany doesn't trigger pre-save hooks
  const hashedUsers = await Promise.all(users.map(async (u) => ({
    ...u,
    password: await bcrypt.hash(u.password, 10)
  })));

  await User.insertMany(hashedUsers);
  console.log('Database Seeded with Hashed Credentials! 🚀');
  process.exit();
};

seedDB();

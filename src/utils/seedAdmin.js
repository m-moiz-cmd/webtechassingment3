const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load env vars
dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🔄 Connected to database for seeding...');

    // Check if an admin user already exists
    const adminExists = await User.findOne({ role: 'Admin' });
    if (adminExists) {
      console.log('💡 Admin user already exists. Seeding skipped.');
      process.exit(0);
    }

    // Create default admin user
    const adminUser = {
      name: 'Genius Administrator',
      email: 'admin@aigenius.com',
      password: 'SuperSecureAdminPassword123!',
      role: 'Admin',
    };

    await User.create(adminUser);
    console.log('✅ Admin user successfully seeded!');
    console.log(`📧 Email: ${adminUser.email}`);
    console.log(`🔑 Password: ${adminUser.password}`);

    process.exit(0);
  } catch (error) {
    console.error(`❌ Error during seeding: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();

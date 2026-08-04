import http from 'http';
import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { initializeSocket } from './socket/io.js';
import User from './models/User.js';
import CustomerProfile from './models/CustomerProfile.js';

const seedDevCustomer = async () => {
  if (env.NODE_ENV === 'production') return;

  const email = 'customer@example.com';
  const phone = '+911234567890';
  const password = 'Password123';
  const role = 'customer';

  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({
      name: 'Test Customer',
      email,
      phone,
      password,
      role,
      profileCompleted: true,
    });
    console.log('Created dev customer account.');
  }

  if (!user.profileCompleted) {
    user.profileCompleted = true;
    await user.save();
  }

  const profile = await CustomerProfile.findOne({ user: user._id });
  if (!profile) {
    await CustomerProfile.create({
      user: user._id,
      address: '123 Main St',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      preferredServices: ['Plumbing', 'Electrical'],
    });
  }

  console.log(`Dev login ready: email=${email} password=${password}`);
};

const startServer = async () => {
  try {
    await connectDB();
    await seedDevCustomer();

    const server = http.createServer(app);
    initializeSocket(server);

    server.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

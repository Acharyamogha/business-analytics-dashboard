const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/auth');
const inquiryRoutes = require('./src/routes/inquiries');
const analyticsRoutes = require('./src/routes/analytics');
const insightsRoutes = require('./src/routes/insights');
const Admin = require('./src/models/Admin');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/insights', insightsRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Business Analytics API is running' });
});

const PORT = process.env.PORT || 5000;

async function createDefaultAdmin() {
  try {
    const existing = await Admin.findOne({ email: 'admin@example.com' });
    if (!existing) {
      const password = await bcrypt.hash('admin123', 10);
      await Admin.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password,
      });
      console.log('Default admin created: admin@example.com / admin123');
    }
  } catch (error) {
    console.error('Error creating default admin:', error.message);
  }
}

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  await createDefaultAdmin();
});

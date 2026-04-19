const express = require('express');
const Inquiry = require('../models/Inquiry');
const auth = require('../middleware/auth');

const router = express.Router();

// Get analytics data (protected)
router.get('/', auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find();

    // Total count
    const totalCount = inquiries.length;

    // Count by category
    const categoryCount = {};
    inquiries.forEach((inquiry) => {
      categoryCount[inquiry.category] = (categoryCount[inquiry.category] || 0) + 1;
    });

    // Trends by date (last 30 days)
    const dateCount = {};
    inquiries.forEach((inquiry) => {
      const date = new Date(inquiry.createdAt).toISOString().split('T')[0];
      dateCount[date] = (dateCount[date] || 0) + 1;
    });

    // Format for charts
    const categoryData = Object.entries(categoryCount).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));

    const trendData = Object.entries(dateCount)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .map(([date, count]) => ({
        date: new Date(date).toLocaleDateString(),
        count,
      }));

    res.json({
      totalCount,
      categoryData,
      trendData,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to fetch analytics' });
  }
});

module.exports = router;

const express = require('express');
const Inquiry = require('../models/Inquiry');
const auth = require('../middleware/auth');

const router = express.Router();

// Get business insights (protected)
router.get('/', auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find();

    if (inquiries.length === 0) {
      return res.json({
        insights: ['No inquiries yet. Start collecting data to generate insights.'],
      });
    }

    const insights = [];

    // Category distribution insights
    const categoryCount = {};
    inquiries.forEach((inquiry) => {
      categoryCount[inquiry.category] = (categoryCount[inquiry.category] || 0) + 1;
    });

    const totalInquiries = inquiries.length;
    const topCategory = Object.entries(categoryCount).sort(([, a], [, b]) => b - a)[0];

    if (topCategory) {
      const percentage = ((topCategory[1] / totalInquiries) * 100).toFixed(1);
      insights.push(`Most inquiries (${percentage}%) are about ${topCategory[0]}. Consider focusing resources there.`);
    }

    // ML prediction insights
    const mlPredictions = inquiries.filter((inquiry) => inquiry.predictedByML).length;
    if (mlPredictions > 0) {
      const mlPercentage = ((mlPredictions / totalInquiries) * 100).toFixed(1);
      insights.push(`AI classified ${mlPredictions} inquiries (${mlPercentage}%). Manual categorization may be needed for accuracy.`);
    }

    // Time-based insights
    const now = new Date();
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentInquiries = inquiries.filter((inquiry) => new Date(inquiry.createdAt) > lastWeek);

    if (recentInquiries.length > 0) {
      insights.push(`Received ${recentInquiries.length} inquiries in the last week. Business is growing!`);
    }

    // Response time insights (simulated)
    const avgResponseTime = 24; // hours
    insights.push(`Average response time is ${avgResponseTime} hours. Consider automating responses for common questions.`);

    // Recommendations
    if (totalInquiries > 10) {
      insights.push('Consider creating FAQ pages for frequently asked questions.');
    }

    if (Object.keys(categoryCount).length > 3) {
      insights.push('Your inquiry categories are diverse. Consider segmenting your services.');
    }

    res.json({ insights });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to generate insights' });
  }
});

module.exports = router;

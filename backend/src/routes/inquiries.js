const express = require('express');
const { execFile } = require('child_process');
const path = require('path');
const Inquiry = require('../models/Inquiry');
const auth = require('../middleware/auth');

const classifierScript = path.join(__dirname, '..', 'ml', 'classify.py');

function classifyInquiry(subject, message) {
  return new Promise((resolve) => {
    const pythonCommand = process.env.PYTHON || 'python';
    execFile(
      pythonCommand,
      [classifierScript, '--subject', subject, '--message', message],
      { encoding: 'utf8' },
      (error, stdout, stderr) => {
        if (error) {
          console.error('Classifier failed:', error, stderr);
          return resolve('general');
        }

        try {
          const result = JSON.parse(stdout);
          return resolve(result.category || 'general');
        } catch (parseError) {
          console.error('Classifier output parse error:', parseError, stdout);
          return resolve('general');
        }
      }
    );
  });
}

const router = express.Router();

// Public endpoint for customers to submit inquiries
router.post('/', async (req, res) => {
  const { name, email, subject, message, category } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Name, email, subject, and message are required' });
  }

  try {
    const predictedCategory = category || (await classifyInquiry(subject, message));
    const inquiry = await Inquiry.create({
      name,
      email,
      subject,
      message,
      category: predictedCategory,
      predictedByML: !category,
    });
    res.status(201).json(inquiry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to save inquiry' });
  }
});

// Admin endpoint to fetch inquiries
router.get('/', auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to fetch inquiries' });
  }
});

module.exports = router;

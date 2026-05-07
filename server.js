const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// قراءة الكورسات من ملف JSON
const coursesPath = path.join(__dirname, 'courses.json');
const courses = JSON.parse(fs.readFileSync(coursesPath, 'utf8'));

// API: جلب جميع الكورسات
app.get('/api/courses', (req, res) => {
  res.json(courses);
});

// API: جلب كورس واحد بواسطة ID
app.get('/api/courses/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const course = courses.find(c => c.id === id);
  if (course) {
    res.json(course);
  } else {
    res.status(404).json({ error: 'Course not found' });
  }
});

// تصدير التطبيق لـ Vercel
module.exports = app;
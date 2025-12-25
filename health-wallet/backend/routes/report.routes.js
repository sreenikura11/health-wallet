const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');
const reportController = require('../controllers/report.controller');

router.post(
  '/upload',
  authMiddleware,
  upload.single('report'),
  reportController.uploadReport
);

router.get(
  '/my',
  authMiddleware,
  reportController.getMyReports
);

module.exports = router;

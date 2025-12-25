const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const shareController = require('../controllers/share.controller');

router.post(
  '/',
  authMiddleware,
  shareController.shareReport
);

router.get(
  '/',
  authMiddleware,
  shareController.getSharedReports
);

module.exports = router;

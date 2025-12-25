const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const vitalsController = require('../controllers/vitals.controller');

router.post(
  '/',
  authMiddleware,
  vitalsController.addVital
);

router.get(
  '/',
  authMiddleware,
  vitalsController.getVitals
);

module.exports = router;

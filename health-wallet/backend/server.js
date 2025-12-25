const express = require('express');
const cors = require('cors');
require('dotenv').config();

require('./db/database');

const authRoutes = require('./routes/auth.routes');
const reportRoutes = require('./routes/report.routes');
const vitalsRoutes = require('./routes/vitals.routes');
const shareRoutes = require('./routes/share.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/vitals', vitalsRoutes);
app.use('/api/share', shareRoutes);

app.get('/', (req, res) => {
  res.send('Health Wallet API Running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

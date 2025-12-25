const db = require('../db/database');

exports.addVital = (req, res) => {
  const { vital_type, value, recorded_date } = req.body;
  const userId = req.user.id;

  if (!vital_type || !value || !recorded_date) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const query = `
    INSERT INTO vitals (user_id, vital_type, value, recorded_date)
    VALUES (?, ?, ?, ?)
  `;

  db.run(query, [userId, vital_type, value, recorded_date], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Failed to add vital' });
    }

    res.status(201).json({
      message: 'Vital added successfully',
      vitalId: this.lastID
    });
  });
};

exports.getVitals = (req, res) => {
  const userId = req.user.id;
  const { vital_type, from, to } = req.query;

  let query = `
    SELECT vital_type, value, recorded_date
    FROM vitals
    WHERE user_id = ?
  `;

  const params = [userId];

  if (vital_type) {
    query += ' AND vital_type = ?';
    params.push(vital_type);
  }

  if (from && to) {
    query += ' AND recorded_date BETWEEN ? AND ?';
    params.push(from, to);
  }

  query += ' ORDER BY recorded_date ASC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch vitals' });
    }
    res.json(rows);
  });
};

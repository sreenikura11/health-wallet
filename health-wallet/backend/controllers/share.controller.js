const db = require('../db/database');

exports.shareReport = (req, res) => {
  const ownerId = req.user.id;
  const { report_id, shared_with_email } = req.body;

  if (!report_id || !shared_with_email) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const reportQuery = `
    SELECT * FROM reports WHERE id = ? AND user_id = ?
  `;

  db.get(reportQuery, [report_id, ownerId], (err, report) => {
    if (err || !report) {
      return res.status(403).json({ message: 'Unauthorized to share this report' });
    }

    const userQuery = `SELECT id FROM users WHERE email = ?`;
    db.get(userQuery, [shared_with_email], (err, user) => {
      if (err || !user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const insertQuery = `
        INSERT INTO report_access (report_id, shared_with, access_type)
        VALUES (?, ?, 'READ')
      `;

      db.run(insertQuery, [report_id, user.id], function (err) {
        if (err) {
          return res.status(400).json({ message: 'Already shared or error occurred' });
        }

        res.json({ message: 'Report shared successfully' });
      });
    });
  });
};

exports.getSharedReports = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT r.id, r.report_type, r.report_date, r.file_path, u.name AS owner_name
    FROM report_access ra
    JOIN reports r ON ra.report_id = r.id
    JOIN users u ON r.user_id = u.id
    WHERE ra.shared_with = ?
  `;

  db.all(query, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch shared reports' });
    }

    res.json(rows);
  });
};

const db = require('../db/database');

exports.uploadReport = (req, res) => {
  const { report_type, report_date } = req.body;
  const userId = req.user.id;

  if (!req.file) {
    return res.status(400).json({ message: 'File is required' });
  }

  const query = `
    INSERT INTO reports (user_id, report_type, report_date, file_path)
    VALUES (?, ?, ?, ?)
  `;

  db.run(
    query,
    [userId, report_type, report_date, req.file.path],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Upload failed' });
      }

      res.status(201).json({
        message: 'Report uploaded successfully',
        reportId: this.lastID
      });
    }
  );
};

exports.getMyReports = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT id, report_type, report_date, file_path, created_at
    FROM reports
    WHERE user_id = ?
    ORDER BY report_date DESC
  `;

  db.all(query, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch reports' });
    }
    res.json(rows);
  });
};

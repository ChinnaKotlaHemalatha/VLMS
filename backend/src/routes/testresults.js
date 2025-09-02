const express = require('express');
const router = express.Router();
const pool = require('../utils/db');
const { authenticate, authorize } = require('../middlewares/auth');

// Submit test result (student only)
router.post('/', authenticate, authorize('student'), async (req, res) => {
  const { test_case_id, actual_output } = req.body;
  const student_id = req.user.id;

  try {
    // Get expected output
    const [testcaseRows] = await pool.query('SELECT expected_output FROM TestCases WHERE id = ?', [test_case_id]);
    if (testcaseRows.length === 0) {
      return res.status(404).json({ message: 'Test case not found' });
    }
    const expected_output = testcaseRows[0].expected_output;

    // Compare outputs (simple string comparison, can be enhanced)
    const status = actual_output.trim() === expected_output.trim() ? 'pass' : 'fail';

    // Insert or update test result
    const [existing] = await pool.query(
      'SELECT * FROM TestResults WHERE test_case_id = ? AND student_id = ?',
      [test_case_id, student_id]
    );

    if (existing.length > 0) {
      await pool.query(
        'UPDATE TestResults SET actual_output = ?, status = ?, submitted_at = NOW() WHERE id = ?',
        [actual_output, status, existing[0].id]
      );
    } else {
      await pool.query(
        'INSERT INTO TestResults (test_case_id, student_id, actual_output, status) VALUES (?, ?, ?, ?)',
        [test_case_id, student_id, actual_output, status]
      );
    }

    res.json({ message: 'Test result submitted', status });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get test results for a student in a session
router.get('/student/:studentId/session/:sessionId', authenticate, async (req, res) => {
  const { studentId, sessionId } = req.params;

  try {
    const [results] = await pool.query(
      `SELECT tr.*, tc.title, tc.description
       FROM TestResults tr
       JOIN TestCases tc ON tr.test_case_id = tc.id
       WHERE tr.student_id = ? AND tc.session_id = ?`,
      [studentId, sessionId]
    );
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
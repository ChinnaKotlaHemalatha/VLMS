const express = require('express');
const router = express.Router();
const pool = require('../utils/db');
const { authenticate, authorize } = require('../middlewares/auth');

// Helper function to validate required fields for creating/updating test cases
function validateTestCaseFields(body) {
  const { session_id, title, description, input_data, expected_output } = body;
  if (!session_id) return 'session_id is required';
  if (!title) return 'title is required';
  if (!description) return 'description is required';
  if (!input_data) return 'input_data is required';
  if (!expected_output) return 'expected_output is required';
  return null;
}

// Create test case (instructor only)
router.post('/', authenticate, authorize('instructor'), async (req, res) => {
  const error = validateTestCaseFields(req.body);
  if (error) {
    return res.status(400).json({ message: 'Validation error', error });
  }

  const { session_id, title, description, input_data, expected_output } = req.body;
  try {
    await pool.query(
      'INSERT INTO TestCases (session_id, title, description, input_data, expected_output) VALUES (?, ?, ?, ?, ?)',
      [session_id, title, description, input_data, expected_output]
    );
    res.status(201).json({ message: 'Test case created' });
  } catch (err) {
    console.error('Error creating test case:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update test case
router.put('/:id', authenticate, authorize('instructor'), async (req, res) => {
  const { id } = req.params;
  const error = validateTestCaseFields(req.body);
  if (error) {
    return res.status(400).json({ message: 'Validation error', error });
  }

  const { title, description, input_data, expected_output } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE TestCases SET title = ?, description = ?, input_data = ?, expected_output = ? WHERE id = ?',
      [title, description, input_data, expected_output, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Test case not found' });
    }

    res.json({ message: 'Test case updated' });
  } catch (err) {
    console.error('Error updating test case:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete test case
router.delete('/:id', authenticate, authorize('instructor'), async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM TestCases WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Test case not found' });
    }

    res.json({ message: 'Test case deleted' });
  } catch (err) {
    console.error('Error deleting test case:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get test cases for a session (students & instructors)
router.get('/session/:sessionId', authenticate, async (req, res) => {
  const { sessionId } = req.params;
  try {
    const [testcases] = await pool.query('SELECT * FROM TestCases WHERE session_id = ?', [sessionId]);
    res.json(testcases);
  } catch (err) {
    console.error('Error fetching test cases:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
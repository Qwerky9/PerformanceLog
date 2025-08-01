const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /log - Add new performance log
router.post('/log', async (req, res) => {
  const { work_type, work_name, time_start, time_end, status } = req.body;
  try {
    const [result] = await db.execute(
      `INSERT INTO performance_logs (work_type, work_name, time_start, time_end, status) 
       VALUES (?, ?, ?, ?, ?)`,
      [work_type, work_name, time_start, time_end, status]
    );
    res.status(201).json({ message: 'Log added', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /logs - Optional: get all logs
router.get('/logs', async (req, res) => {
  try {
    const [rows] = await db.execute(`SELECT * FROM performance_logs ORDER BY created_at DESC`);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/log/:id', async (req, res) => {
  const logId = req.params.id;

  try {
    const [result] = await db.execute(
      `DELETE FROM performance_logs WHERE id = ?`,
      [logId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Log not found' });
    }

    res.json({ message: 'Log deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/log/:id', async (req, res) => {
  const { id } = req.params;
  const { work_type, work_name, time_start, time_end, status } = req.body;
  try {
    const [result] = await db.execute(
      `UPDATE performance_logs 
       SET work_type = ?, work_name = ?, time_start = ?, time_end = ?, status = ?, updated_at = NOW() 
       WHERE id = ?`,
      [work_type, work_name, time_start, time_end, status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Log not found' });
    }

    res.json({ message: 'Log updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.get('/logs', async (req, res) => {
  const { date } = req.query;

  try {
    let query = "SELECT * FROM performance_logs";
    let params = [];

    if (date) {
      // MySQL DATE() extracts the date (ignores time)
      query += " WHERE DATE(time_start) = ?";
      params.push(date);
    }

    query += " ORDER BY created_at DESC";

    const [rows] = await db.execute(query, params);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching logs:", error);
    res.status(500).json({ error: error.message });
  }
});



module.exports = router;
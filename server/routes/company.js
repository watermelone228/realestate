// server/routes/company.js
import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Получить инфо о компании
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM company_info LIMIT 1');
    res.json(rows[0] || {});
  } catch (err) {
    console.error('GET /api/company error', err);
    res.status(500).json({ error: 'db error' });
  }
});

// Обновить инфо о компании
router.put('/', async (req, res) => {
  const { name, description, years_on_market } = req.body;
  try {
    await pool.query(
      'UPDATE company_info SET name = ?, description = ?, years_on_market = ? WHERE id = 1',
      [name, description, years_on_market]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/company error', err);
    res.status(500).json({ error: 'db error' });
  }
});

export default router;

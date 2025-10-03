// server/routes/comments.js
import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Получить все комментарии
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM comments ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/comments error', err);
    res.status(500).json({ error: 'db error' });
  }
});

// Добавить комментарий
router.post('/', async (req, res) => {
  const { author, text } = req.body;
  try {
    await pool.query(
      'INSERT INTO comments (author, text, created_at) VALUES (?, ?, NOW())',
      [author, text]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error('POST /api/comments error', err);
    res.status(500).json({ error: 'db error' });
  }
});

// Удалить комментарий
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM comments WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/comments/:id error', err);
    res.status(500).json({ error: 'db error' });
  }
});

export default router;

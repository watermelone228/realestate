// server/routes/auth.js
import express from 'express';

const router = express.Router();

// Фейковая авторизация
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === 'admin') {
    res.json({ ok: true, token: 'fake-jwt-token' });
  } else {
    res.status(401).json({ ok: false, message: 'Неверный логин или пароль' });
  }
});

router.post('/logout', (req, res) => {
  res.json({ ok: true, message: 'Вы вышли из системы' });
});

export default router;
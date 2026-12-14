import express from "express";
import jwt from "jsonwebtoken";
import authenticateToken from './auth.mjs';
import { token, decoded, user } from './data.mjs';
const app = express();
const PORT = 3000;

app.get('/public', (req, res) => {
  res.send('This is a public endpoint accessible to everyone.');
});

app.get('/profile', authenticateToken, (req, res) => {
  res.send('This is a protected endpoint accessible only to authenticated users.');
  res.json({ message: 'Welcome to your profile!', user: req.user });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

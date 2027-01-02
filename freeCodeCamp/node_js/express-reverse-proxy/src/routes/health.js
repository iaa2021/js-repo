import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    application: 'Express reverse proxy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    status: 'online'
  });
});

export default router;
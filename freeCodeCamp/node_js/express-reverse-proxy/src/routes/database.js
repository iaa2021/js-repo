import { Router } from 'express';
import pool from '../config/database.js';

const router = Router();

router.get('/', async (req, res, next) => {
    try {
        const [rows] = await pool.execute(`
            SELECT 
              VERSION() AS mysql_version,
              DATABASE() AS database_name,
              CURRENT_USER() AS authenticated_account`
            );
            res.status(200).json({
                success: true,
                database: 'connected',
                details: rows[0]
            });
    } catch (error) {
        next(error);
    }
});

export default router;
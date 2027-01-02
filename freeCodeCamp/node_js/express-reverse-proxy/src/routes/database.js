import { Router } from 'express';
import pool from '../config/database.js';

const router = Router();

router.get('/', async (req, res, next) => {
    try {
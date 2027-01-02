import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

import healthRouter from './routes/health.js';
import databaseRouter from './routes/database.js';
import { notFoundHandler, errorHandler } from './middleware/error-handler.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api/health', healthRouter);
app.use('/api/database', databaseRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
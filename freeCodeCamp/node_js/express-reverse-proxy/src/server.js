import 'dotenv/config';
import http from 'http';
import app from './app.js';
import pool from './config/database.js';

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const server = http.createServer(app);
async function startServer() {
  try {
    //verify database connection
    const connection = await pool.getConnection();
    console.log('Database connected successfully');
    connection.release();
    server.listen(PORT, HOST, () => {
      console.log(`Server is running on http://${HOST}:${PORT}`);
      console.log('MySQL connection pool created successfully');
    });
  } catch (error) {
    console.error('Error starting server:', error.message);
        await pool.end();
        process.exitCode = 1;
  }
}
async function shutdown(signal) {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
        await pool.end();
        process.exit(0);
    });
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
startServer();
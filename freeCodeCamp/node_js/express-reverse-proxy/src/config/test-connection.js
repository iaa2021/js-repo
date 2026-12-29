import pool from './database.js';

async function testConnection() {
    let connection;
  try {
    connection = await pool.getConnection();
    console.log('MySQL connection successful!');
    const [rows] = await connection.execute( `SELECT 
        VERSION() AS mysql_version,
        DATABASE() AS database_name,
        CURRENT_USER() AS authenticated_account
    `);
    console.table(rows);
    
  } catch (error) {
    console.error('Error connecting to MySQL:', error.message);
    process.exitCode = 1;
  } finally {
    connection?.release();
    await pool.end();
  }
}

testConnection();
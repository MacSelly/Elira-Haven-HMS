const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function initDB() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        console.log('Connected to MySQL server');

        // Read schema file
        const schema = await fs.readFile(path.join(__dirname, '../database/schema.sql'), 'utf8');
        const seed = await fs.readFile(path.join(__dirname, '../database/seed.sql'), 'utf8');

        // Split by semicolon to execute multiple statements
        // Note: This is a simple split and might break if semicolons are in strings, but sufficient for this schema
        const schemaStatements = schema.split(';').filter(stmt => stmt.trim());
        const seedStatements = seed.split(';').filter(stmt => stmt.trim());

        console.log('Creating database and tables...');
        for (const statement of schemaStatements) {
            await connection.query(statement);
        }

        console.log('Seeding data...');
        for (const statement of seedStatements) {
            await connection.query(statement);
        }

        console.log('Database initialized successfully');
        await connection.end();
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initDB();

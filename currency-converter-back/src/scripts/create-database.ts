import { Client } from 'pg';
import { config } from 'dotenv';
config();

async function createDatabaseIfNotExists() {
    const client = new Client({
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: 'postgres'
    });

    await client.connect();

    const res = await client.query(`
        SELECT 1 FROM pg_database WHERE datname = '${process.env.POSTGRES_DB}'
    `);

    if(res.rowCount === 0){
        await client.query(`
            CREATE DATABASE ${process.env.POSTGRES_DB}
        `);
        console.log(`Database "${process.env.DB_NAME}" created...`);
    }
    else {
        console.log(`Database "${process.env.DB_NAME}" already exists...`);
    }

    await client.end();
}

createDatabaseIfNotExists();
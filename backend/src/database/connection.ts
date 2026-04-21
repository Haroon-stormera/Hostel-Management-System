import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

// For now, we'll use SQLite instead of PostgreSQL for easier setup
// You can switch back to PostgreSQL later by installing it

let db: Database<sqlite3.Database, sqlite3.Statement> | null = null;

export const initDatabase = async () => {
  db = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database,
  });

  // Enable foreign keys
  await db!.exec('PRAGMA foreign_keys = ON;');

  console.log('✅ SQLite database connected');
  return db;
};

export const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
};

export default getDatabase;

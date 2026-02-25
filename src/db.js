// SQLite database setup for Astro API routes
// This file sets up the SQLite database and exports helper functions for CRUD operations.

import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'links.db');
const db = new Database(dbPath);

// Create tables if they don't exist
const createTables = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      panel TEXT NOT NULL DEFAULT 'Work'
    );
    CREATE TABLE IF NOT EXISTS links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      url TEXT NOT NULL,
      category_id INTEGER,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    );
  `);

  // Try adding panel column to existing table to migrate old DB without losing data
  try {
    db.exec("ALTER TABLE categories ADD COLUMN panel TEXT NOT NULL DEFAULT 'Work';");
  } catch (err) {
    // Ignore error if column already exists
  }
};

createTables();

export default db;

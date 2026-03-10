const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'news.db');

let db;

function getDb() {
    if (!db) {
        db = new Database(dbPath);
        db.pragma('journal_mode = WAL');
        db.pragma('foreign_keys = ON');

        db.exec(`
      CREATE TABLE IF NOT EXISTS news (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        image_url TEXT NOT NULL,
        category TEXT NOT NULL CHECK(category IN ('earliest', 'sport', 'world', 'video')),
        is_breaking INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    }
    return db;
}

function getAllNews(category = null, limit = 50) {
    const db = getDb();
    if (category) {
        return db.prepare('SELECT * FROM news WHERE category = ? ORDER BY created_at DESC LIMIT ?').all(category, limit);
    }
    return db.prepare('SELECT * FROM news ORDER BY created_at DESC LIMIT ?').all(limit);
}

function getNewsById(id) {
    const db = getDb();
    return db.prepare('SELECT * FROM news WHERE id = ?').get(id);
}

function createNews({ title, content, image_url, category, is_breaking = 0 }) {
    const db = getDb();
    const stmt = db.prepare(
        'INSERT INTO news (title, content, image_url, category, is_breaking) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(title, content, image_url, category, is_breaking ? 1 : 0);
    return getNewsById(result.lastInsertRowid);
}

function updateNews(id, { title, content, image_url, category, is_breaking }) {
    const db = getDb();
    const stmt = db.prepare(
        'UPDATE news SET title = ?, content = ?, image_url = ?, category = ?, is_breaking = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    );
    stmt.run(title, content, image_url, category, is_breaking ? 1 : 0, id);
    return getNewsById(id);
}

function deleteNews(id) {
    const db = getDb();
    const stmt = db.prepare('DELETE FROM news WHERE id = ?');
    return stmt.run(id);
}

function getBreakingNews() {
    const db = getDb();
    return db.prepare('SELECT * FROM news WHERE is_breaking = 1 ORDER BY created_at DESC LIMIT 5').all();
}

function getNewsByCategories() {
    const db = getDb();
    const categories = ['earliest', 'sport', 'world', 'video'];
    const result = {};
    for (const cat of categories) {
        result[cat] = db.prepare('SELECT * FROM news WHERE category = ? ORDER BY created_at DESC LIMIT 10').all(cat);
    }
    return result;
}

module.exports = {
    getDb,
    getAllNews,
    getNewsById,
    createNews,
    updateNews,
    deleteNews,
    getBreakingNews,
    getNewsByCategories,
};

 const express = require("express");
const router = express.Router();
const mysql = require("mysql2/promise");

// database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_port,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// GET all books
// URL: /api/books
router.get("/books", async (req, res) => {
    try {
        const [rows] = await pool.execute(
            "SELECT id, book_number, amharic_title, total_chapters FROM books ORDER BY book_number"
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch books" });
    }
});

// GET all chapters for a specific book
// URL: /api/chapters/:bookId
router.get("/chapters/:bookId", async (req, res) => {
    try {
        const [rows] = await pool.execute(
            "SELECT id, chapter_number FROM chapters WHERE book_id = ? ORDER BY chapter_number",
            [req.params.bookId]
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch chapters" });
    }
});

// GET all verses for a specific chapter
// URL: /api/verses/:chapterId
router.get("/verses/:chapterId", async (req, res) => {
    try {
        const [rows] = await pool.execute(
            "SELECT verse_number, verse_text FROM verses WHERE chapter_id = ? ORDER BY verse_number",
            [req.params.chapterId]
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch verses" });
    }
});

module.exports = router;


const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Get all journal entries
app.get('/entries', (req, res) => {
    const sql = 'SELECT * FROM entries ORDER BY created_at DESC';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

// Add journal entry
app.post('/entries', (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: 'Title and content are required'
        });
    }

    const sql = 'INSERT INTO entries (title, content) VALUES (?, ?)';

    db.query(sql, [title, content], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: 'Entry saved successfully!',
            id: result.insertId
        });
    });
});

// Edit journal entry
app.put('/entries/:id', (req, res) => {
    const { title, content } = req.body;
    const id = req.params.id;

    if (!title || !content) {
        return res.status(400).json({
            message: 'Title and content are required'
        });
    }

    const sql = 'UPDATE entries SET title = ?, content = ? WHERE id = ?';

    db.query(sql, [title, content, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Entry not found'
            });
        }

        res.json({
            message: 'Entry updated successfully!'
        });
    });
});

// Delete journal entry
app.delete('/entries/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'DELETE FROM entries WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Entry not found'
            });
        }

        res.json({
            message: 'Entry deleted successfully!'
        });
    });
});

// Start server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});

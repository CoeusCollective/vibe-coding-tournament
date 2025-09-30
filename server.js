const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Initialize SQLite database
const db = new sqlite3.Database('./waitlist.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initDatabase();
  }
});

// Create table if it doesn't exist
function initDatabase() {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS participants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      nickname TEXT NOT NULL,
      city TEXT NOT NULL,
      github TEXT,
      experience TEXT NOT NULL,
      track TEXT NOT NULL,
      timezone TEXT,
      consent INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  db.run(createTableSQL, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Participants table ready');
    }
  });
}

// API Routes

// POST - Add new participant to waitlist
app.post('/api/participants', (req, res) => {
  const { name, email, nickname, city, github, experience, track, timezone, consent } = req.body;
  
  // Validation
  if (!name || !email || !nickname || !city || !experience || !track || !consent) {
    return res.status(400).json({ 
      error: 'Missing required fields',
      required: ['name', 'email', 'nickname', 'city', 'experience', 'track', 'consent']
    });
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  const insertSQL = `
    INSERT INTO participants (name, email, nickname, city, github, experience, track, timezone, consent)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(insertSQL, [name, email, nickname, city, github || '', experience, track, timezone || '', consent ? 1 : 0], function(err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({ error: 'Email already registered' });
      }
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to save participant' });
    }
    
    res.status(201).json({ 
      success: true, 
      id: this.lastID,
      message: 'Successfully added to waitlist'
    });
  });
});

// GET - Retrieve all participants
app.get('/api/participants', (req, res) => {
  const selectSQL = `
    SELECT id, name, email, nickname, city, github, experience, track, timezone, created_at
    FROM participants
    ORDER BY created_at DESC
  `;

  db.all(selectSQL, [], (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to retrieve participants' });
    }
    res.json({ participants: rows, count: rows.length });
  });
});

// GET - Get participant count
app.get('/api/participants/count', (req, res) => {
  db.get('SELECT COUNT(*) as count FROM participants', [], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to get count' });
    }
    res.json({ count: row.count });
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve HTML files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/participants.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'participants.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});

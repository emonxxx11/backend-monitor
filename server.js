const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { nanoid } = require('nanoid');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy for Render.com
app.set('trust proxy', 1);

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('shortlinks.db');

// Initialize database tables
db.serialize(() => {
  // Links table
  db.run(`CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    short_code TEXT UNIQUE NOT NULL,
    original_url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    total_clicks INTEGER DEFAULT 0
  )`);

  // Clicks table for tracking individual clicks
  db.run(`CREATE TABLE IF NOT EXISTS clicks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    link_id INTEGER,
    user_ip TEXT,
    user_agent TEXT,
    clicked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (link_id) REFERENCES links (id)
  )`);

  // Create index for faster lookups
  db.run(`CREATE INDEX IF NOT EXISTS idx_short_code ON links (short_code)`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_link_user ON clicks (link_id, user_ip)`);
});

// Generate unique short code
function generateShortCode() {
  return nanoid(8);
}

// Get user fingerprint (IP + User Agent)
function getUserFingerprint(req) {
  // Handle Render.com proxy headers
  const ip = req.headers['x-forwarded-for']?.split(',')[0] || 
             req.headers['x-real-ip'] || 
             req.connection.remoteAddress || 
             req.ip;
  const userAgent = req.headers['user-agent'] || '';
  return `${ip}-${userAgent}`;
}

// API Routes

// Create short link
app.post('/api/links', (req, res) => {
  const { originalUrl } = req.body;
  
  if (!originalUrl) {
    return res.status(400).json({ error: 'Original URL is required' });
  }

  const shortCode = generateShortCode();
  
  db.run(
    'INSERT INTO links (short_code, original_url) VALUES (?, ?)',
    [shortCode, originalUrl],
    function(err) {
      if (err) {
        if (err.code === 'SQLITE_CONSTRAINT') {
          // Duplicate short code, try again
          return res.redirect(307, '/api/links');
        }
        return res.status(500).json({ error: 'Failed to create short link' });
      }
      
      res.json({
        shortCode,
        originalUrl,
        shortUrl: `${req.protocol}://${req.get('host')}/${shortCode}`,
        id: this.lastID
      });
    }
  );
});

// Redirect short link
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  
  db.get('SELECT * FROM links WHERE short_code = ?', [shortCode], (err, link) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    const userFingerprint = getUserFingerprint(req);
    
    // Check if this user has already clicked this link recently (within 1 hour)
    db.get(
      `SELECT * FROM clicks 
       WHERE link_id = ? AND user_ip = ? 
       AND clicked_at > datetime('now', '-1 hour')`,
      [link.id, userFingerprint],
      (err, existingClick) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }

        // Only record click if user hasn't clicked recently
        if (!existingClick) {
          db.run(
            'INSERT INTO clicks (link_id, user_ip, user_agent) VALUES (?, ?, ?)',
            [link.id, userFingerprint, req.headers['user-agent'] || ''],
            function(err) {
              if (!err) {
                // Update total clicks count
                db.run('UPDATE links SET total_clicks = total_clicks + 1 WHERE id = ?', [link.id]);
              }
            }
          );
        }
        
        // Redirect to original URL
        res.redirect(link.original_url);
      }
    );
  });
});

// Get all links with analytics
app.get('/api/links', (req, res) => {
  db.all(`
    SELECT 
      l.*,
      COUNT(DISTINCT c.user_ip) as unique_clicks,
      COUNT(c.id) as total_clicks_recorded
    FROM links l
    LEFT JOIN clicks c ON l.id = c.link_id
    GROUP BY l.id
    ORDER BY l.created_at DESC
  `, (err, links) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch links' });
    }
    
    res.json(links.map(link => ({
      ...link,
      shortUrl: `${req.protocol}://${req.get('host')}/${link.short_code}`
    })));
  });
});

// Get detailed analytics for a specific link
app.get('/api/links/:shortCode/analytics', (req, res) => {
  const { shortCode } = req.params;
  
  db.get('SELECT * FROM links WHERE short_code = ?', [shortCode], (err, link) => {
    if (err || !link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    db.all(`
      SELECT 
        DATE(clicked_at) as date,
        COUNT(*) as clicks,
        COUNT(DISTINCT user_ip) as unique_clicks
      FROM clicks 
      WHERE link_id = ?
      GROUP BY DATE(clicked_at)
      ORDER BY date DESC
      LIMIT 30
    `, [link.id], (err, dailyStats) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch analytics' });
      }

      res.json({
        link,
        dailyStats,
        shortUrl: `${req.protocol}://${req.get('host')}/${link.short_code}`
      });
    });
  });
});

// Delete a link
app.delete('/api/links/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  
  db.run('DELETE FROM links WHERE short_code = ?', [shortCode], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete link' });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Link not found' });
    }
    
    res.json({ message: 'Link deleted successfully' });
  });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🥇 Short Link Monitor running on http://localhost:${PORT}`);
}); 
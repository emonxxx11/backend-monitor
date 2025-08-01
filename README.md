# 🥇 Short Link Monitor

A modern web application for creating short links with advanced click monitoring and duplicate click filtering capabilities.

## ✨ Features

- **Short Link Generation**: Create short, memorable URLs from long links
- **Click Monitoring**: Track every click with detailed analytics
- **Duplicate Filtering**: Automatically filter multiple clicks from the same user within 1 hour
- **Real-time Analytics**: View detailed statistics and charts
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Copy to Clipboard**: One-click copying of short URLs
- **Link Management**: Delete links and view comprehensive analytics

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Development Mode

For development with auto-restart on file changes:
```bash
npm run dev
```

## 📊 How It Works

### Duplicate Click Filtering

The application uses a sophisticated filtering system to prevent duplicate clicks:

- **User Fingerprinting**: Combines IP address and User Agent for unique user identification
- **Time-based Filtering**: Ignores clicks from the same user within 1 hour
- **Accurate Analytics**: Provides both total clicks and filtered unique clicks

### Analytics Features

- **Total Clicks**: All clicks including duplicates
- **Unique Clicks**: Filtered clicks (one per user per hour)
- **Filtered Count**: Number of duplicate clicks removed
- **Daily Statistics**: Click trends over time
- **Visual Charts**: Interactive charts showing click patterns

## 🛠️ Technical Details

### Backend (Node.js + Express)

- **Database**: SQLite for data persistence
- **API Endpoints**:
  - `POST /api/links` - Create new short link
  - `GET /api/links` - Get all links with analytics
  - `GET /api/links/:shortCode/analytics` - Get detailed analytics
  - `DELETE /api/links/:shortCode` - Delete a link
  - `GET /:shortCode` - Redirect short link (with filtering)

### Frontend (Vanilla JavaScript)

- **Modern UI**: Responsive design with CSS Grid and Flexbox
- **Real-time Updates**: Automatic refresh of statistics
- **Interactive Charts**: Custom chart implementation
- **Copy Functionality**: Modern clipboard API with fallback

### Database Schema

```sql
-- Links table
CREATE TABLE links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    short_code TEXT UNIQUE NOT NULL,
    original_url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    total_clicks INTEGER DEFAULT 0
);

-- Clicks table for tracking
CREATE TABLE clicks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    link_id INTEGER,
    user_ip TEXT,
    user_agent TEXT,
    clicked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (link_id) REFERENCES links (id)
);
```

## 🎯 Usage Guide

### Creating Short Links

1. Enter a long URL in the input field
2. Click "Generate Short Link"
3. Copy the generated short URL
4. Share with your audience

### Viewing Analytics

1. Click "Analytics" on any link
2. View detailed statistics including:
   - Total vs unique clicks
   - Daily click trends
   - Filtered duplicate count
   - Link creation date

### Managing Links

- **Copy**: One-click copying of short URLs
- **Analytics**: Detailed click statistics and charts
- **Delete**: Remove links permanently

## 🔧 Configuration

### Environment Variables

- `PORT`: Server port (default: 3000)

### Customization

You can modify the duplicate filtering time by changing the SQL query in `server.js`:

```javascript
// Change from 1 hour to any duration
AND clicked_at > datetime('now', '-1 hour')
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🛡️ Security Features

- **Input Validation**: URL format validation
- **SQL Injection Protection**: Parameterized queries
- **XSS Protection**: Proper HTML escaping
- **Rate Limiting**: Built-in duplicate filtering

## 🚀 Deployment

### Local Development
```bash
npm install
npm start
```

### Production Deployment

1. Set up a production server
2. Install Node.js and npm
3. Upload project files
4. Run `npm install --production`
5. Start with `npm start`
6. Set up reverse proxy (nginx/Apache) if needed

### Environment Variables for Production
```bash
PORT=3000
NODE_ENV=production
```

## 📈 Performance

- **Fast Response**: Optimized database queries with indexes
- **Efficient Filtering**: Smart duplicate detection algorithm
- **Minimal Dependencies**: Lightweight package requirements
- **Caching Ready**: Easy to add Redis caching layer

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure the database file is writable
4. Check the server logs for backend errors

## 🎉 Features in Action

- **Create**: Generate short links instantly
- **Track**: Monitor clicks in real-time
- **Filter**: Automatically remove duplicate clicks
- **Analyze**: View detailed statistics and trends
- **Share**: Easy copying and sharing of short URLs

---

**Built with ❤️ and 🥇 for efficient link management!** 
# Vibe Coding Tournament — Registration & Waitlist

A full-stack web application for the Vibe Coding Tournament with event information, waitlist registration, and participant management. Features a Node.js/Express backend with SQLite database and modern responsive UI.

## ✨ Features

### Event Information
- Comprehensive tournament explanation
- Four tracks: Algorithms, Web, Data, Creative
- FAQ section
- Modern, responsive design

### Waitlist Registration Form
- **Required fields**: Name, Email, Nickname, City, Experience Level, Track
- **Optional fields**: GitHub/Portfolio, Timezone
- Real-time validation
- Duplicate email prevention
- Database integration with localStorage fallback

### Participants Page
- Dynamic table displaying all registered participants
- Real-time search/filter functionality
- Auto-refresh every 30 seconds
- Responsive design with mobile support

### Backend & Database
- Express.js REST API
- SQLite database for persistent storage
- CORS enabled
- Input validation and sanitization
- Error handling

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ installed
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Open in browser**:
   ```
   http://localhost:3000
   ```

### Development Mode
For auto-restart on file changes:
```bash
npm run dev
```

## 📁 Project Structure

```
vibe-coding-tournament/
├── index.html              # Main landing page with waitlist form
├── participants.html       # Participants display page
├── server.js              # Express backend server
├── package.json           # Dependencies and scripts
├── waitlist.db            # SQLite database (auto-created)
├── assets/
│   ├── styles.css         # Global styles
│   ├── app.js             # Main page JavaScript
│   ├── participants.js    # Participants page JavaScript
│   └── favicon.svg        # Site icon
├── vercel.json            # Vercel deployment config
├── netlify.toml           # Netlify deployment config
└── README.md              # This file
```

## 🌐 API Endpoints

### POST `/api/participants`
Add a new participant to the waitlist.

**Request Body**:
```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "nickname": "CodeQueen",
  "city": "London",
  "github": "https://github.com/ada",
  "experience": "Advanced",
  "track": "Algorithms",
  "timezone": "UTC+0",
  "consent": true
}
```

**Response**: `201 Created` or `409 Conflict` (duplicate email)

### GET `/api/participants`
Retrieve all participants.

**Response**:
```json
{
  "participants": [...],
  "count": 42
}
```

### GET `/api/participants/count`
Get total participant count.

**Response**:
```json
{
  "count": 42
}
```

### GET `/api/health`
Health check endpoint.

## 🚢 Deployment

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

Or connect your GitHub repo to Vercel dashboard.

### Deploy to Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy`
3. Follow prompts

Or connect your GitHub repo to Netlify dashboard.

### Environment Variables
No environment variables required for basic setup. The SQLite database is created automatically.

## 🔒 Security Notes
- Input validation on both client and server
- SQL injection protection via parameterized queries
- CORS configured for production
- Email uniqueness enforced at database level

## 📊 Database Schema

```sql
CREATE TABLE participants (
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
);
```

## 🛠️ Technologies Used
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Styling**: Custom CSS with CSS Grid & Flexbox
- **Fonts**: Google Fonts (Inter)

## 📝 License
MIT License - feel free to use this project for your own events!

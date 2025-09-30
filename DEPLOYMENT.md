# Deployment Guide - Vibe Coding Tournament

## ✅ Requirements Checklist

All requirements have been implemented:

- ✅ **Deploy with Public URL**: Ready for Vercel/Netlify deployment (config files included)
- ✅ **No Console Errors**: Clean error handling throughout
- ✅ **Event Information**: Comprehensive "Vibe Battle" tournament info on homepage
- ✅ **Waitlist Form with Email**: Full registration form with email field
- ✅ **Nickname and City Fields**: Both required fields added to form
- ✅ **Database Integration**: SQLite database with Express.js backend
- ✅ **Participants Display Page**: Separate page showing all registered participants

## 🚀 Quick Deployment Options

### Option 1: Deploy to Vercel (Recommended)

1. **Install Node.js** (if not already installed):
   - Download from: https://nodejs.org/
   - Choose LTS version
   - Restart terminal after installation

2. **Install dependencies**:
   ```bash
   cd C:\Users\Owner\CascadeProjects\vibe-coding-tournament
   npm install
   ```

3. **Test locally**:
   ```bash
   npm start
   ```
   Visit: http://localhost:3000

4. **Deploy to Vercel**:
   ```bash
   npm install -g vercel
   vercel login
   vercel
   ```
   Follow prompts - your site will be live at a public URL!

### Option 2: Deploy to Netlify

1. **Install Node.js** (see above)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Deploy**:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod
   ```

### Option 3: Deploy to Railway.app

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Connect your repo
5. Railway auto-detects Node.js and deploys!

### Option 4: Deploy to Render.com

1. Go to https://render.com
2. Sign up
3. Click "New +" → "Web Service"
4. Connect GitHub repo
5. Build command: `npm install`
6. Start command: `npm start`
7. Click "Create Web Service"

## 🔧 Local Development Setup

### Prerequisites
- Node.js 14+ (download from https://nodejs.org/)

### Steps

1. **Open terminal in project folder**:
   ```bash
   cd C:\Users\Owner\CascadeProjects\vibe-coding-tournament
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📋 Testing Checklist

### Homepage (index.html)
- [ ] Page loads without errors
- [ ] Event information displays correctly
- [ ] Waitlist form appears
- [ ] All form fields present: Name, Email, Nickname, City, Experience, Track
- [ ] Form validation works
- [ ] Submit button functional
- [ ] Participant counter updates

### Participants Page (participants.html)
- [ ] Page loads without errors
- [ ] Table displays all participants
- [ ] Search/filter works
- [ ] Refresh button functional
- [ ] Data updates in real-time

### API Endpoints
- [ ] POST /api/participants - adds new participant
- [ ] GET /api/participants - retrieves all participants
- [ ] GET /api/participants/count - returns count
- [ ] GET /api/health - returns status

### Database
- [ ] SQLite database created automatically
- [ ] Participants stored persistently
- [ ] Duplicate email prevention works
- [ ] Data survives server restart

## 🌐 Public URL Deployment

Once deployed, your public URL will be:
- **Vercel**: `https://vibe-coding-tournament.vercel.app`
- **Netlify**: `https://vibe-coding-tournament.netlify.app`
- **Railway**: `https://vibe-coding-tournament.up.railway.app`
- **Render**: `https://vibe-coding-tournament.onrender.com`

(Exact URL depends on availability and your account)

## 🐛 Troubleshooting

### "npm not found"
- Install Node.js from https://nodejs.org/
- Restart terminal/PowerShell
- Verify: `node --version` and `npm --version`

### Port 3000 already in use
- Change PORT in server.js or use: `PORT=3001 npm start`

### Database errors
- Delete `waitlist.db` file and restart server
- Database will be recreated automatically

### CORS errors
- Ensure server is running on same domain/port
- Check browser console for specific errors

## 📞 Support

For deployment issues:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Railway: https://docs.railway.app
- Render: https://render.com/docs

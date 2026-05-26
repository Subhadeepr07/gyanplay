# 🎓 GyanPlay — खेल-खेल में सीखो!

**A Production-Ready Gamified Learning Platform for Rural Children in India**

> Science • Maths • English • Social Science | Classes 1–8 | Hindi + English | Offline-Capable

---

## 📸 Features at a Glance

| Feature | Details |
|---|---|
| 🎮 Mini-Games | Drag-drop, MCQ, Fill-blank, Match, True/False |
| ⭐ Stars & XP | Earn 1–3 stars per level, XP points system |
| 🏆 Badges | First Star, 10 Correct, Week Streak, Perfect Score, and more |
| 🔥 Streak | Daily login streak tracker with flame animations |
| 📊 Leaderboard | Class-level rankings with podium display |
| 👩‍🏫 Teacher Portal | Student progress, question management |
| 📱 Mobile-First | 320px+ minimum, optimized for 3G/slow internet |
| 🔌 Offline | Service Worker caching + Background Sync |
| 🌐 Bilingual | Hindi + English throughout |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + TailwindCSS v3 |
| Backend | Node.js 20 + Express 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| State/Cache | SWR (client), gzip (server) |
| Animation | Framer Motion + custom CSS keyframes |
| Drag & Drop | @dnd-kit/core |
| PWA | Service Worker + Web App Manifest |

---

## 📋 Prerequisites — Install These First

### 1. Install Node.js (Version 20+)

1. Go to: https://nodejs.org/en/download/
2. Download the **LTS** version for Windows
3. Run the installer (keep all defaults)
4. Verify: Open PowerShell and type:
   ```powershell
   node --version   # Should show v20.x.x
   npm --version    # Should show 10.x.x
   ```

### 2. Install MongoDB

**Option A: MongoDB Community Server (Recommended)**
1. Go to: https://www.mongodb.com/try/download/community
2. Select: Windows → Version 7.0 → MSI
3. Run the installer → Select "Complete" setup
4. Check ✅ "Install MongoDB as a Service"
5. MongoDB will auto-start on Windows boot

**Option B: MongoDB Atlas (Free Cloud)**
1. Sign up at: https://cloud.mongodb.com
2. Create a free M0 cluster
3. Get your connection string (looks like: `mongodb+srv://user:password@cluster.mongodb.net/gyanplay`)
4. Use this as your `MONGO_URI` in the `.env` file

Verify MongoDB is running:
```powershell
mongosh   # Should connect successfully
```

---

## 🚀 Setup Instructions

### Step 1: Get the Project

If you cloned from GitHub:
```powershell
git clone https://github.com/yourrepo/gyanplay.git
cd gyanplay
```

If the project is already on your computer, navigate to the `gyanplay` folder:
```powershell
cd "d:\Gamified Platform\gyanplay"
```

### Step 2: Install All Dependencies

```powershell
# Install root tools
npm install

# Install server dependencies
cd server
npm install
cd ..

# Install client dependencies
cd client
npm install
cd ..
```

Or use the shortcut (from the gyanplay root):
```powershell
npm run install:all
```

### Step 3: Configure Environment Variables

The server `.env` file is already created for you at `server/.env`. Open it and verify:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/gyanplay
JWT_SECRET=gyanplay_super_secret_jwt_key_2024_change_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
BCRYPT_ROUNDS=10
```

> **If using MongoDB Atlas**, replace `MONGO_URI` with your Atlas connection string.

> ⚠️ **For production**: Change `JWT_SECRET` to a long random string!

### Step 4: Seed the Database

This creates sample subjects, levels, questions, and demo accounts:

```powershell
cd "d:\Gamified Platform\gyanplay"
npm run seed
```

You should see output like:
```
✅ MongoDB connected for seeding
🗑️  Cleared existing data
✅ Created 4 subjects
✅ Created 96 levels with 480 questions
✅ Created teacher: teacher@gyanplay.in / password: teacher123
✅ Created 8 demo students

📌 Demo Login Credentials:
   Student: Name="Demo Student", Class=3, PIN=0000
   Teacher: teacher@gyanplay.in / teacher123

🎉 Database seeded successfully!
```

### Step 5: Run the Project

Open **two PowerShell windows** (or use the combined command):

**Terminal 1 — Backend:**
```powershell
cd "d:\Gamified Platform\gyanplay\server"
npm run dev
```
✅ You should see: `🚀 GyanPlay Server running on http://localhost:5000`

**Terminal 2 — Frontend:**
```powershell
cd "d:\Gamified Platform\gyanplay\client"
npm run dev
```
✅ You should see: `Local: http://localhost:5173/`

**Or run both together from root:**
```powershell
cd "d:\Gamified Platform\gyanplay"
npm run dev
```

### Step 6: Open the App

Open Chrome and go to: **http://localhost:5173**

**Demo Logins:**
- 🧒 Student: Name = `Demo Student`, Class = `3`, PIN = `0000`
- 👩‍🏫 Teacher: `teacher@gyanplay.in` / `teacher123`

---

## 🗂️ Full Project Structure

```
gyanplay/
├── package.json              ← Root scripts (run both client + server)
├── README.md
│
├── server/                   ← Node.js + Express API
│   ├── index.js              ← Entry point (middleware, routes, DB)
│   ├── .env                  ← Environment variables
│   ├── .env.example          ← Template for .env
│   ├── package.json
│   │
│   ├── controllers/
│   │   ├── authController.js       ← Student/teacher login + register
│   │   ├── studentController.js    ← Profile, XP, badges, leaderboard
│   │   ├── subjectController.js    ← Subjects, levels, questions
│   │   ├── progressController.js   ← Save & fetch progress
│   │   └── teacherController.js    ← Class management, question CRUD
│   │
│   ├── models/
│   │   ├── Student.js     ← name, pin(hashed), classLevel, xp, badges, streak
│   │   ├── Teacher.js     ← name, email, password(hashed), assignedClasses
│   │   ├── Subject.js     ← name, nameHindi, icon, color, slug
│   │   ├── Level.js       ← subject, classLevel, levelNumber, unlockCondition
│   │   ├── Question.js    ← type, content, options, correctAnswer, imageUrl
│   │   └── Progress.js    ← studentId, levelId, starsEarned, xpEarned, timeSpent
│   │
│   ├── routes/
│   │   ├── auth.js        ← POST /api/auth/student/login, /register, /teacher/login
│   │   ├── students.js    ← GET /api/students/profile, /leaderboard/:class
│   │   ├── subjects.js    ← GET /api/subjects, /levels, /levels/:levelId
│   │   ├── progress.js    ← POST /api/progress, GET /api/progress/student/:id
│   │   └── teacher.js     ← Teacher-only CRUD routes
│   │
│   ├── middleware/
│   │   ├── auth.js          ← JWT verification (student + teacher roles)
│   │   ├── errorHandler.js  ← Global error handler
│   │   └── rateLimiter.js   ← Login + API rate limiting
│   │
│   └── utils/
│       └── seeder.js        ← Database seeder (96 levels, 480 questions)
│
└── client/                  ← React 18 + Vite frontend
    ├── index.html           ← HTML entry (PWA meta tags)
    ├── vite.config.js       ← Code splitting, compression
    ├── tailwind.config.js   ← Child-friendly color palette, animations
    ├── postcss.config.js
    ├── package.json
    │
    ├── public/
    │   ├── manifest.json    ← PWA installability
    │   └── sw.js            ← Service Worker (offline caching)
    │
    └── src/
        ├── main.jsx         ← React 18 root, SW registration
        ├── App.jsx          ← Lazy-loaded routes, SWR config
        ├── index.css        ← TailwindCSS + custom animations
        │
        ├── context/
        │   ├── AuthContext.jsx   ← Auth state, login/logout
        │   └── GameContext.jsx   ← Game session, XP tracking
        │
        ├── pages/
        │   ├── LandingPage.jsx       ← Hero + subject preview
        │   ├── StudentLogin.jsx      ← PIN numpad login/register
        │   ├── TeacherLogin.jsx      ← Email/password login
        │   ├── StudentDashboard.jsx  ← XP bar, subjects, stats
        │   ├── SubjectPage.jsx       ← Level map (zigzag)
        │   ├── LevelPage.jsx         ← Game engine dispatcher
        │   ├── LeaderboardPage.jsx   ← Podium + class ranking
        │   └── TeacherDashboard.jsx  ← Student mgmt + Q editor
        │
        ├── components/
        │   ├── ProtectedRoute.jsx     ← Auth guard
        │   ├── StarReward.jsx         ← Animated star overlay
        │   ├── Confetti.jsx           ← Celebration particles
        │   ├── XPBar.jsx              ← XP progress bar
        │   ├── BadgeNotification.jsx  ← Toast-style badge alert
        │   ├── StreakBadge.jsx        ← 🔥 Streak flame badge
        │   ├── LoadingSkeleton.jsx    ← Skeleton loaders
        │   └── games/
        │       ├── MathsPuzzle.jsx       ← Drag-drop + fill-blank
        │       ├── ScienceQuiz.jsx       ← Picture MCQ with animations
        │       ├── EnglishGame.jsx       ← Word match + letter game
        │       └── SocialScienceQuiz.jsx ← True/False + MCQ
        │
        ├── hooks/
        │   ├── useStudent.js      ← SWR: student profile
        │   ├── useProgress.js     ← SWR: level progress map
        │   └── useLeaderboard.js  ← SWR: class leaderboard
        │
        └── utils/
            ├── api.js             ← Axios client + SWR fetcher
            └── gameHelpers.js     ← Stars, XP, encouragements, badges
```

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/student/register` | Register student (name + PIN) |
| POST | `/api/auth/student/login` | Login student |
| POST | `/api/auth/teacher/login` | Login teacher |
| POST | `/api/auth/teacher/register` | Register teacher |

### Students
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/students/profile` | Student |
| GET | `/api/students/leaderboard/:classLevel` | Any |
| PATCH | `/api/students/xp` | Student |

### Subjects & Levels
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/subjects` | Public |
| GET | `/api/subjects/:id/levels?class=3` | Student |
| GET | `/api/subjects/levels/:levelId` | Student |

### Progress
| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/progress` | Student |
| GET | `/api/progress/student/:studentId` | Student/Teacher |

### Teacher
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/teacher/class/:class/students` | Teacher |
| GET | `/api/teacher/student/:id/progress` | Teacher |
| POST | `/api/teacher/questions` | Teacher |
| PUT | `/api/teacher/questions/:id` | Teacher |
| DELETE | `/api/teacher/questions/:id` | Teacher |

---

## 🏗️ Production Build

```powershell
# Build frontend
cd "d:\Gamified Platform\gyanplay\client"
npm run build

# Files will be in: client/dist/
# Set NODE_ENV=production in server .env
# Serve with: node server/index.js
```

For deployment, serve the `client/dist` folder from Express or a CDN (Vercel, Netlify for frontend; Railway/Render for backend).

---

## 🐛 Common Errors & Fixes

### ❌ `MongoDB connection failed`
- **Fix**: Make sure MongoDB is running
  ```powershell
  # Windows — Start MongoDB service
  net start MongoDB
  ```
- Or check if it's installed: search "Services" in Windows → find MongoDB

### ❌ `Cannot find module 'express'`
- **Fix**: You forgot to install server dependencies
  ```powershell
  cd server && npm install
  ```

### ❌ `EADDRINUSE: address already in use :::5000`
- **Fix**: Something else is using port 5000
  ```powershell
  # Find the process
  netstat -ano | findstr :5000
  # Kill it (replace XXXX with PID)
  taskkill /PID XXXX /F
  ```
  Or change `PORT` in `.env` to `5001`

### ❌ `Vite: Failed to resolve import`
- **Fix**: Install client dependencies
  ```powershell
  cd client && npm install
  ```

### ❌ Student login says "Student not found"
- **Fix**: Make sure you seeded the database: `npm run seed` from the `gyanplay` root
- Check you typed the name exactly as registered (case-insensitive should work)

### ❌ Service Worker not working / offline mode broken
- **Fix**: Service Workers only work in production build or HTTPS
- Run `npm run build` then preview with `npm run preview`

### ❌ Drag and drop not working on touch devices
- **Fix**: Make sure you're using Chrome on Android. DnD-kit supports touch events. Check that `touch-action: none` is set (it is in our CSS).

---

## 🎯 Performance Notes

- **Code splitting**: Each page is lazy-loaded — only downloads what the user needs
- **SWR caching**: API data cached in memory, reduces repeated requests
- **Gzip**: Express compresses all API responses (compression middleware)
- **MongoDB indexes**: All critical queries use indexes (studentId, classLevel, levelId)
- **Service Worker**: Static assets and API GET responses cached for offline use
- **Image optimization**: Use WebP format for any images you add to questions

---

## 🛡️ Security

- Student PINs are hashed with bcrypt (10 rounds)
- Teacher passwords are hashed with bcrypt
- JWT tokens expire in 7 days
- Helmet.js sets security headers
- Rate limiting: 10 login attempts per 15 minutes
- CORS restricted to `CLIENT_URL`
- Protected routes on both frontend and backend

---

## 📱 Adding to Home Screen (Android)

1. Open Chrome on Android
2. Go to the GyanPlay URL
3. Tap menu (⋮) → "Add to Home screen"
4. App installs with icon and splash screen!

---

Made with ❤️ for rural children of India 🇮🇳

*ज्ञान से खेलो, आगे बढ़ो!*

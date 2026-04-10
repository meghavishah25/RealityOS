# 🔮 RealityOS – Verifiable Human Profile & Decision Transparency System

## Project Structure
```
RealityOS/
├── backend/          # Node.js + Express + MongoDB
│   ├── config/       # Database configuration
│   ├── controllers/  # Auth & Decision controllers
│   ├── middleware/    # JWT auth middleware
│   ├── models/       # Mongoose models (User, Decision)
│   ├── routes/       # API routes
│   ├── seed.js       # Database seeder
│   ├── server.js     # Main server file
│   └── .env          # Environment variables
├── frontend/         # React.js frontend
│   ├── public/       # Static files
│   └── src/
│       ├── components/  # Navbar, ProtectedRoute
│       ├── pages/       # All page components
│       ├── services/    # API service (axios)
│       └── styles/      # Cyberpunk CSS
└── README.md
```

## 🚀 Setup Instructions (Step by Step)

### Prerequisites
1. Install **Node.js** (v18+): https://nodejs.org
2. Install **MongoDB Community**: https://www.mongodb.com/try/download/community
3. Install **MongoDB Compass** (GUI): https://www.mongodb.com/products/compass
4. Install **Postman**: https://www.postman.com/downloads
5. Install **VS Code**: https://code.visualstudio.com

### Step 1: Extract & Open
1. Extract the RealityOS.zip to your Desktop
2. Open a terminal/command prompt

### Step 2: Start MongoDB
```bash
# Windows: MongoDB should be running as a service automatically
# If not, open a new terminal and run:
mongod

# Mac/Linux:
sudo systemctl start mongod
# OR
mongod --dbpath /data/db
```

### Step 3: Setup & Run Backend
```bash
cd Desktop/RealityOS/backend
npm install
node seed.js
npm run dev
```
You should see:
- `MongoDB Connected: localhost`
- `Server running on port 5000`

### Step 4: Setup & Run Frontend (New Terminal)
```bash
cd Desktop/RealityOS/frontend
npm install
npm start
```
This opens http://localhost:3000 in your browser.

### Step 5: Login Credentials
- **Admin**: admin@realityos.com / admin123
- **User**: meg@gmail.com / user123
- **User**: alex@gmail.com / user123

## 📮 Postman API Testing

### Setup Postman
1. Open Postman
2. Create a new Collection called "RealityOS"

### API Endpoints

#### Auth APIs
| Method | URL | Body | Description |
|--------|-----|------|-------------|
| POST | `http://localhost:5000/api/auth/register` | `{"name":"Test","email":"test@test.com","password":"test123"}` | Register user |
| POST | `http://localhost:5000/api/auth/login` | `{"email":"admin@realityos.com","password":"admin123"}` | Login (returns token) |
| GET | `http://localhost:5000/api/auth/profile` | - | Get profile (needs token) |
| PUT | `http://localhost:5000/api/auth/profile` | `{"name":"Updated","bio":"New bio","skills":["React","Node"]}` | Update profile |
| GET | `http://localhost:5000/api/auth/users` | - | Get all users (admin only) |
| PUT | `http://localhost:5000/api/auth/users/:id/verify` | `{"isVerified": true}` | Verify user (admin) |
| DELETE | `http://localhost:5000/api/auth/users/:id` | - | Delete user (admin) |

#### Decision APIs
| Method | URL | Body | Description |
|--------|-----|------|-------------|
| POST | `http://localhost:5000/api/decisions` | `{"title":"My Decision","reason":"Testing","expectedOutcome":"Success"}` | Create decision |
| GET | `http://localhost:5000/api/decisions/my` | - | My decisions |
| GET | `http://localhost:5000/api/decisions/all` | - | All decisions (admin) |
| PUT | `http://localhost:5000/api/decisions/:id` | `{"actualOutcome":"It worked","status":"completed","accuracy":85}` | Update decision |

### How to use Token in Postman:
1. Login via POST `/api/auth/login`
2. Copy the `token` from response
3. Go to Authorization tab → Type: Bearer Token
4. Paste the token
5. Now all protected routes will work!

## 📊 MongoDB Compass
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select database: `realityos`
4. You'll see collections: `users`, `decisions`
5. Click on each to view/edit data
6. Take screenshots of collections for submission!

## 🔐 Security Features
- JWT Authentication (token-based)
- bcrypt password hashing (passwords stored encrypted)
- Role-based access control (admin/user)
- Protected API routes with middleware

## 🧩 6 Modules
1. **User Management** - Registration, Login, Profile CRUD, JWT Auth
2. **Verification Module** - Admin verification, email verification status
3. **Trust Score System** - Dynamic scoring based on profile, verification, activity
4. **Decision Transparency** - Record, track, update decisions with accuracy
5. **Public Verification Portal** - Search & verify any user's trust status
6. **Admin Panel** - Full user management, decision monitoring, trust analytics

## 📸 Screenshots for Submission
Take screenshots of:
1. Login page
2. User Dashboard
3. Admin Dashboard with stats
4. Decision Transparency page
5. Profile page with trust score
6. Insights page with charts
7. Trust Monitor with bar charts
8. Leaderboard with rankings
9. MongoDB Compass showing collections
10. Postman showing API responses

# Backend-Frontend Integration Guide

## Overview

This document describes how the Traject AI Career Guidance System frontend is integrated with the backend API.

## Architecture

### Frontend Stack

- **React 19** with Vite
- **Tailwind CSS** for styling
- **Axios** for HTTP requests
- **Lucide React** for icons
- **Recharts** for data visualization

### Backend Stack

- **Node.js/Express** server
- **MongoDB** database
- **JWT** authentication
- **OpenAI API** for AI features
- **Cloudinary** for file uploads

## Project Structure

```
Ai-Guidance-app/
├── backend/
│   ├── server/
│   │   ├── controllers/      # API route handlers
│   │   ├── models/            # MongoDB schemas
│   │   ├── services/          # Business logic & AI services
│   │   ├── middleware/        # Auth, validation, error handling
│   │   └── routes/            # API routes
│   └── server.js              # Backend entry point (port 5000)
├── src/
│   ├── components/
│   │   ├── AuthModal.jsx      # Login/Register modal
│   │   └── AssessmentModal.jsx # Career assessment modal
│   ├── context/
│   │   └── AuthContext.jsx    # Authentication state management
│   ├── hooks/
│   │   └── useApi.js          # Custom hook for API calls
│   ├── services/
│   │   ├── api.js             # Axios instance with interceptors
│   │   ├── authService.js     # Authentication API calls
│   │   ├── careerService.js   # Career prediction API calls
│   │   ├── assessmentService.js # Assessment API calls
│   │   ├── dashboardService.js # Dashboard data API calls
│   │   └── profileService.js   # Profile management API calls
│   ├── App.jsx                # App wrapper with AuthProvider
│   └── TrajectNew.jsx         # Main UI component
└── .env                       # Environment variables
```

## API Integration

### 1. Authentication Flow

#### Registration

```javascript
// Frontend: src/services/authService.js
register(name, email, password) → POST /api/auth/register
// Backend: backend/server/controllers/auth.controller.js
// Returns: { user: { id, name, email }, accessToken, refreshToken }
```

#### Login

```javascript
login(email, password) → POST /api/auth/login
// Returns: { user: { id, name, email }, accessToken, refreshToken }
```

#### Logout

```javascript
logout() → POST /api/auth/logout
// Clears tokens and cookies
```

#### Token Refresh

```javascript
// Automatic via axios interceptor in src/services/api.js
// POST /api/auth/refresh with refreshToken
// Returns: { accessToken, refreshToken }
```

### 2. Assessment Flow

#### Submit Assessment

```javascript
// User answers 8 questions about education, skills, and interests
submit(answers) → POST /api/assessment
// Backend processes with OpenAI
// Returns: {
//   answers: [...],
//   aiSummary: string,
//   suggestedRoles: string[],
//   strengths: string[],
//   weaknesses: string[]
// }
```

#### Get Assessment History

```javascript
getHistory() → GET /api/assessment/history
// Returns: Assessment[] (sorted by date)
```

### 3. Career Prediction Flow

#### Predict Career

```javascript
// After assessment, predict career based on inputs
predict({
  studyHours: number,
  projects: number,
  internships: number,
  dsaScore: number,
  certifications: number,
  assessmentId: string
}) → POST /api/career/predict

// Backend uses AI to analyze
// Returns: {
//   inputs: {...},
//   results: {
//     placementProbability: number,
//     salaryRangeMin: number,
//     salaryRangeMax: number,
//     readinessScore: number
//   },
//   aiInsights: string[]
// }
```

#### Get Career History

```javascript
getHistory() → GET /api/career/history
// Returns: CareerPrediction[] (sorted by date)
```

### 4. Dashboard Data

#### Get Dashboard

```javascript
getDashboard() → GET /api/dashboard
// Returns: {
//   profile: Profile,
//   careerReadiness: number,
//   placementProbability: number,
//   salaryRange: { min, max },
//   resumeScore: number,
//   activeInternships: Internship[],
//   latestInterviewScore: { technical, communication, confidence },
//   aiInsights: string[],
//   notifications: Notification[]
// }
```

### 5. Profile Management

#### Get Profile

```javascript
get() → GET /api/profile
// Returns: Profile with user details, skills, interests, resume
```

#### Update Profile

```javascript
update(profileData) → PUT /api/profile
// Update college, degree, skills, interests, etc.
```

#### Upload Resume

```javascript
uploadResume(file) → POST /api/profile/resume
// Uses multer middleware for file upload
// Uploads to Cloudinary
// Returns: { resumeUrl, resumeText }
```

## Frontend Components

### 1. AuthContext (src/context/AuthContext.jsx)

- Manages authentication state globally
- Provides: `{ user, loading, login, register, logout, isAuthenticated }`
- Stores tokens in localStorage
- Wraps entire app in App.jsx

### 2. AuthModal (src/components/AuthModal.jsx)

- Toggle between Login/Register
- Email + password authentication
- Shows loading state and error messages
- Closes on successful auth

### 3. AssessmentModal (src/components/AssessmentModal.jsx)

- 8-step questionnaire
- Progress bar
- Collects: education, study hours, projects, internships, DSA score, certifications, skills, interests
- Submits to both `/api/assessment` and `/api/career/predict`
- Returns results via `onComplete` callback

### 4. TrajectNew.jsx (Main UI)

**Integrated Features:**

- **Sidebar**: Shows login/logout button, user icon when authenticated
- **Hero Section**: "START ASSESSMENT" button
    - If not logged in → opens AuthModal
    - If logged in → opens AssessmentModal
- **Career Operators**: Static career cards (future: update from backend predictions)
- **Dashboard Section**: Will display real data from `/api/dashboard`
- **Assessment Section**: Links to AssessmentModal
- **Learning Section**: Will integrate with learning resources API
- **Intel Section**: Job market insights

## Environment Variables

### Frontend (.env)

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

### Backend (backend/.env) - **You need to create this**

```bash
# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database
MONGODB_URI=mongodb://localhost:27017/ai-guidance
# or MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/ai-guidance

# JWT
JWT_ACCESS_SECRET=your_access_token_secret_here
JWT_REFRESH_SECRET=your_refresh_token_secret_here
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key-here

# Cloudinary (for resume uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Running the Application

### 1. Start Backend

```bash
cd backend
npm install
# Create .env file with above variables
node server.js
# Backend runs on http://localhost:5000
```

### 2. Start Frontend

```bash
cd Ai-Guidance-app
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

## Testing the Integration

### Manual Test Flow

1. **Frontend loads**: http://localhost:5173
2. **Click "START ASSESSMENT"** → AuthModal opens (not logged in)
3. **Register**: Name, email, password → Creates account
4. **AssessmentModal opens automatically** → Fill 8 questions
5. **Submit Assessment** → Backend processes with AI
6. **View Results** → Dashboard section shows career readiness, predictions
7. **Logout** → Click user icon in sidebar
8. **Login again** → Email, password → Previous data persists

### API Testing with curl

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  -c cookies.txt

# Get Dashboard (requires auth)
curl -X GET http://localhost:5000/api/dashboard \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -b cookies.txt
```

## Data Flow Example

### Complete User Journey

```
1. User Registration
   Frontend → POST /api/auth/register
   Backend → Creates User + Profile in MongoDB
   Backend → Returns accessToken + refreshToken
   Frontend → Stores tokens in localStorage

2. Start Assessment
   Frontend → Opens AssessmentModal
   User → Answers 8 questions
   Frontend → POST /api/assessment with answers
   Backend → Calls OpenAI API for analysis
   Backend → Saves Assessment in MongoDB
   Backend → Returns { aiSummary, suggestedRoles, strengths, weaknesses }

3. Career Prediction
   Frontend → POST /api/career/predict with inputs + assessmentId
   Backend → Runs AI prediction algorithm
   Backend → Saves CareerPrediction in MongoDB
   Backend → Returns { readinessScore, placementProbability, salaryRange, aiInsights }

4. View Dashboard
   Frontend → GET /api/dashboard
   Backend → Aggregates data from Profile, CareerPrediction, Assessment, etc.
   Backend → Returns comprehensive dashboard data
   Frontend → Displays in Dashboard section
```

## Current Limitations & Future Work

### ✅ Completed

- API service layer with axios
- Authentication (register, login, logout, token refresh)
- Assessment modal with 8 questions
- Career prediction integration
- Dashboard data fetching
- Auth context for global state
- Error handling and loading states

### 🚧 To Be Implemented

1. **Display real dashboard data**: Currently shows static data, need to map backend response to UI
2. **Update career cards**: Fetch from `/api/career/history` instead of static CAREER_OPERATORS
3. **Resume upload**: Add UI for uploading resume in profile section
4. **Skill gap analysis**: Integrate `/api/skills/gap-analysis`
5. **Learning resources**: Fetch courses from backend instead of static data
6. **Internship tracker**: Integrate `/api/internship/*` endpoints
7. **Interview prep**: Integrate `/api/interview/*` endpoints
8. **Roadmap generation**: Integrate `/api/roadmap/*` endpoints
9. **Notifications**: Real-time notifications from `/api/notifications`
10. **Admin panel**: Separate admin dashboard for `/api/admin/*` endpoints

### ⚠️ Known Issues

- Backend .env file not provided (you need to create it)
- MongoDB connection required (local or Atlas)
- OpenAI API key required for AI features
- Cloudinary account required for resume uploads
- CORS may need configuration if frontend/backend on different domains

## Security Considerations

### Implemented

- JWT tokens with refresh mechanism
- HttpOnly cookies for tokens
- Password hashing with bcrypt
- Request validation with express-validator
- Error handling middleware
- Rate limiting middleware

### Recommended

- Add HTTPS in production
- Implement CSRF protection
- Add input sanitization
- Implement file upload size limits
- Add rate limiting per user
- Implement proper CORS policy
- Add request logging
- Implement API versioning

## Deployment

### Frontend (Vercel/Netlify)

1. Build: `npm run build`
2. Set environment variable: `VITE_API_BASE_URL=https://your-backend-api.com/api`
3. Deploy `dist/` folder

### Backend (Heroku/Railway/Render)

1. Set all environment variables
2. Ensure MongoDB Atlas connection string
3. Set `NODE_ENV=production`
4. Deploy with `node server.js`

## Troubleshooting

### "Network Error" in frontend

- Check if backend is running on port 5000
- Check VITE_API_BASE_URL in .env
- Check CORS settings in backend

### "401 Unauthorized"

- Token expired → Refresh mechanism should handle automatically
- Check if token is being sent in Authorization header
- Verify JWT secrets match in backend .env

### "500 Internal Server Error"

- Check backend console for errors
- Verify MongoDB connection
- Check OpenAI API key validity
- Verify all required .env variables are set

### "CORS Error"

- Add frontend URL to CORS whitelist in backend
- Check if `withCredentials: true` is set in axios

## Contact

For issues or questions about the integration, check:

- Frontend code: `src/services/`, `src/components/`, `src/context/`
- Backend code: `backend/server/controllers/`, `backend/server/routes/`
- API documentation: Check controller files for endpoint details

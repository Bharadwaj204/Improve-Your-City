# Improve My City

A civic complaint management system that allows citizens to report issues in their community, track their status, and see resolved issues publicly.

## Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- React Router
- Axios
- React Hook Form
- React Toastify
- Lucide React Icons
- Recharts

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Cloudinary for image storage
- Nodemailer for email notifications
- Google Maps API

## Features

1. **Authentication System**
   - User registration with name, email, password
   - Login with JWT tokens
   - Two roles: 'user' and 'admin'
   - Protected routes

2. **Complaint Submission (User)**
   - Form with: title, description, category dropdown
   - Category options: pothole, garbage, streetlight, drainage, road, other
   - Multi-image upload (max 5) to Cloudinary
   - Location picker using Google Maps (click to select)
   - Reverse geocoding to get address from coordinates
   - Auto-generate complaint ID: CMP-YYYY-NNNNN format
   - Status tracking: pending → in_progress → resolved

3. **User Dashboard**
   - View own complaints list with filters
   - See complaint status with color badges
   - Track status history timeline
   - Upvote other complaints

4. **Admin Dashboard**
   - View all complaints in a table
   - Filter by status and category
   - Update complaint status with comments
   - Upload resolution photos
   - Statistics cards: total, pending, in-progress, resolved
   - Bar chart showing complaints by category

5. **Public Dashboard (No login required)**
   - Display only resolved complaints
   - Grid view with before/after photos
   - Map view with green markers for resolved issues
   - Filter by category and location
   - Click complaint for detailed view

6. **Notification System**
   - Send email when complaint is submitted
   - Send email when status is updated
   - In-app notification bell with unread count
   - Mark notifications as read

7. **Chatbot (Simple Rule-Based)**
   - Floating chat widget on all pages
   - User can ask: "Status of CMP-2025-00001"
   - Bot responds with current status and last update
   - Quick action buttons for common queries

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   GOOGLE_MAPS_API_KEY=your_google_key
   EMAIL_USER=your_gmail
   EMAIL_PASSWORD=your_gmail_app_password
   CLIENT_URL=http://localhost:5173
   ```

4. Start the backend server:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the frontend directory with the following variables:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_GOOGLE_MAPS_API_KEY=your_google_key
   ```

4. Start the frontend development server:
   ```
   npm start
   ```

## Deployment

### Backend Deployment (Render)
1. Push code to GitHub
2. Connect GitHub repo to Render
3. Add environment variables
4. Auto-deploy on push

### Frontend Deployment (Vercel)
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Add REACT_APP_API_URL with Render backend URL
4. Auto-deploy on push

## Folder Structure

```
backend/
├── src/
│   ├── models/ (User.js, Complaint.js, Notification.js)
│   ├── controllers/ (auth, complaint, upload, chatbot)
│   ├── routes/ (auth.routes.js, complaint.routes.js, etc)
│   ├── middleware/ (auth.middleware.js, admin.middleware.js)
│   ├── services/ (emailService.js, chatbotService.js)
│   ├── utils/ (generateComplaintId.js)
│   ├── config/ (database.js, cloudinary.js)
│   └── app.js
├── server.js
└── package.json

frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── context/ (AuthContext.jsx)
│   ├── services/ (api.js, authService.js)
│   ├── hooks/
│   └── styles/
├── index.html
└── package.json
```
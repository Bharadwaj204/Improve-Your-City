# How to Run "Improve My City"

## Prerequisites

Before running the application, ensure you have the following installed:
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB Atlas account
- Cloudinary account
- Google Maps API key
- Gmail account with app password for email notifications

## Setup Instructions

### 1. Backend Setup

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

### 2. Frontend Setup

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

## Environment Variables Explanation

### Backend (.env)
- `NODE_ENV`: Set to "development" for development, "production" for production
- `PORT`: Port number for the backend server (default: 5000)
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Your Cloudinary API key
- `CLOUDINARY_API_SECRET`: Your Cloudinary API secret
- `GOOGLE_MAPS_API_KEY`: Your Google Maps API key
- `EMAIL_USER`: Gmail address for sending notifications
- `EMAIL_PASSWORD`: Gmail app password for authentication
- `CLIENT_URL`: URL of the frontend application

### Frontend (.env)
- `REACT_APP_API_URL`: URL of the backend API (default: http://localhost:5000/api)
- `REACT_APP_GOOGLE_MAPS_API_KEY`: Your Google Maps API key

## Running the Application

### Development Mode

1. Start the backend server:
   ```
   cd backend
   npm run dev
   ```

2. In a separate terminal, start the frontend:
   ```
   cd frontend
   npm start
   ```

### Production Mode

1. Build the frontend:
   ```
   cd frontend
   npm run build
   ```

2. Start the backend server:
   ```
   cd backend
   npm start
   ```

## Testing the Application

1. Open your browser and navigate to `http://localhost:5173`
2. Register a new user account
3. Log in with your credentials
4. Report a new complaint using the "Report Issue" button
5. View your complaints in the "My Complaints" section
6. If you have admin privileges, access the Admin Panel to manage complaints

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

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the PORT variable in the backend .env file
2. **MongoDB connection error**: Verify your MONGODB_URI and network connectivity
3. **Google Maps not loading**: Check your GOOGLE_MAPS_API_KEY and enabled APIs
4. **Email notifications not working**: Verify EMAIL_USER and EMAIL_PASSWORD
5. **Cloudinary uploads failing**: Check your Cloudinary credentials

### Logs and Debugging

- Check the terminal output for error messages
- Enable detailed logging by setting NODE_ENV to "development"
- Use browser developer tools to inspect network requests
- Check MongoDB Atlas dashboard for connection issues

## API Documentation

The backend API is accessible at `http://localhost:5000/api` in development mode.

### Authentication Endpoints
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login with email and password
- GET `/api/auth/me` - Get current user profile

### Complaint Endpoints
- POST `/api/complaints` - Create a new complaint
- GET `/api/complaints` - Get complaints (with filters and pagination)
- GET `/api/complaints/:id` - Get a specific complaint
- PATCH `/api/complaints/:id/status` - Update complaint status (admin only)
- GET `/api/complaints/user/:userId` - Get user's complaints
- POST `/api/complaints/:id/upvote` - Upvote a complaint
- GET `/api/complaints/resolved` - Get resolved complaints (public)

### Upload Endpoints
- POST `/api/upload` - Upload images to Cloudinary

### Notification Endpoints
- GET `/api/notifications` - Get user notifications
- PATCH `/api/notifications/:id/read` - Mark notification as read
- GET `/api/notifications/unread` - Get unread notifications count

### Analytics Endpoints
- GET `/api/analytics/stats` - Get system statistics (admin only)

### Chatbot Endpoints
- POST `/api/chatbot/query` - Process chatbot queries
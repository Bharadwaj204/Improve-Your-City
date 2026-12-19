# 🏙️ Improve Your City: Civic Issue Reporter

**Improve Your City** is a modern, full-stack web application built to empower citizens to report, track, and resolve civic issues within their community. From potholes to broken streetlights, this platform provides a seamless connection between residents and city administrators, fostering transparency and collaborative improvement.

This project was built with Next.js, Firebase, and Google AI to create a robust, scalable, and intelligent solution for civic engagement.

[![Deploy to Firebase](https://github.com/firebase/firebase-tools/actions/workflows/deployment.yml/badge.svg)](https://github.com/firebase/firebase-tools/actions/workflows/deployment.yml)

## ✨ Key Features

*   **👨‍👩‍👧 User Authentication**: Secure and easy sign-up/login for citizens using Firebase Authentication (Email/Password and Google Sign-In).
*   **📝 Report Submission**: An intuitive, multi-step form allows users to submit detailed issue reports, complete with:
    *   A descriptive title.
    *   A detailed description of the issue.
    *   Photo uploads via Firebase Storage.
    *   Precise location pinning using the Google Maps API.
*   **📊 User Dashboard**: A personalized dashboard where users can view and track the real-time status (`Pending`, `In Progress`, `Resolved`) of their submitted reports.
*   **👑 Admin Dashboard**: A secure, role-protected dashboard for city administrators to view all submitted complaints, update their status, and add resolution notes.
*   **🤖 AI-Powered Chatbot**: A helpful chatbot, powered by Google's Gemini AI, that allows users to instantly check the status of a complaint using its ID.
*   **🎉 Public Success Stories**: A dynamic carousel on the homepage showcases recently resolved issues, highlighting the positive impact of community action.
*   **🎨 Modern & Responsive UI**: A sleek, professional, and fully responsive user interface built with **ShadCN UI**, **Tailwind CSS**, and **Lucide Icons**.

## 🛠️ Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
*   **Backend & Database**: [Firebase](https://firebase.google.com/)
    *   **Authentication**: Secure user management.
    *   **Firestore**: NoSQL database for storing all application data.
    *   **Storage**: For user-uploaded images.
    *   **Hosting**: For seamless deployment.
*   **Maps & Geolocation**: [Google Maps Platform](https://mapsplatform.google.com/)
*   **Generative AI**: [Google AI (Gemini)](https://ai.google/) via Genkit
*   **Deployment**: Firebase App Hosting

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v18 or later)
*   A Google Cloud project with Firebase enabled.

### 1. Clone the Repository

```bash
git clone https://github.com/Bharadwaj204/Improve-Your-City.git
cd Improve-Your-City
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

You will need to configure your Firebase and Google Maps API keys.

1.  Create a `.env.local` file in the root of your project.
2.  Add your Firebase project configuration and Google Maps API key to it. You can get these from your Firebase project settings and Google Cloud Console.

```.env.local
# Firebase Public Config
NEXT_PUBLIC_FIREBASE_API_KEY="AIza..."
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project-id.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project-id.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
NEXT_PUBLIC_FIREBASE_APP_ID="1:..."

# Google Maps API Key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="AIza..."

# Google AI API Key (for Genkit)
GEMINI_API_KEY="AIza..."
```

**Important**: In your Google Cloud project, ensure you have enabled the **Maps JavaScript API** and the **Places API** for the map and location search to work.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

### 5. Run the Genkit AI Flow Server

To use the AI chatbot, you need to run the Genkit server in a separate terminal.

```bash
npm run genkit:dev
```

This will start the local server for your Genkit flows, allowing the frontend to communicate with the Gemini model.

---

This updated `README.md` is now ready for your GitHub repository!

## Full-stack edition

The separately developed full-stack implementation is available under [`fullstack/`](fullstack/). It includes the backend and frontend source, dependency manifests, and project setup documentation. Configure environment variables privately before running or deploying that edition. Existing root-level application instructions remain valid.

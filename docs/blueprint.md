# **App Name**: CivicReporter

## Core Features:

- User Authentication: Secure sign-up and login using Firebase Authentication (email/password and Google Sign-In).
- Issue Reporting: Report civic issues with photo uploads (Firebase Storage), descriptions, and location data (Google Maps API).
- Status Tracking: Users can track the status of their submitted issues (Pending, In Progress, Resolved).
- Notifications: Receive push notifications (FCM) and email updates (SendGrid) when issue status changes.
- Admin Dashboard: Secure admin interface to view, update issue status, and add resolution notes.
- Public Dashboard: Display resolved issues on a public map with photos and locations.
- Status Chatbot: AI-powered chatbot tool to answer questions such as “What’s the status of my complaint?” using Firestore data.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to convey trust and civic responsibility.
- Background color: Very light gray (#F5F5F5), near white, for a clean, modern feel.
- Accent color: Soft orange (#FFAB40) to highlight calls to action and important information, providing a warm contrast.
- Body and headline font: 'PT Sans', a humanist sans-serif offering both modernity and readability.
- Use clear, recognizable icons from Material Design for issue types and status indicators.
- Prioritize a clean, responsive layout that is easy to navigate on both desktop and mobile devices.
- Subtle animations on status changes and data loading to provide user feedback without being distracting.
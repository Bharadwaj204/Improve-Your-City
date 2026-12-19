# Project Structure

```mermaid
graph TB
    A[Improve My City] --> B[Frontend]
    A --> C[Backend]
    
    B --> B1[React + Vite]
    B --> B2[Tailwind CSS]
    B --> B3[Pages]
    B --> B4[Components]
    B --> B5[Context]
    B --> B6[Services]
    
    B3 --> B3A[Home]
    B3 --> B3B[Login]
    B3 --> B3C[Register]
    B3 --> B3D[CreateComplaint]
    B3 --> B3E[MyComplaints]
    B3 --> B3F[ComplaintDetails]
    B3 --> B3G[AdminPanel]
    B3 --> B3H[PublicView]
    
    B4 --> B4A[Navbar]
    B4 --> B4B[ComplaintForm]
    B4 --> B4C[LocationPicker]
    B4 --> B4D[ComplaintCard]
    B4 --> B4E[StatusBadge]
    B4 --> B4F[ComplaintTable]
    B4 --> B4G[ChatbotWidget]
    B4 --> B4H[NotificationBell]
    
    C --> C1[Node.js + Express]
    C --> C2[MongoDB]
    C --> C3[Controllers]
    C --> C4[Models]
    C --> C5[Routes]
    C --> C6[Middleware]
    C --> C7[Services]
    C --> C8[Utils]
    C --> C9[Config]
    
    C3 --> C3A[Auth Controller]
    C3 --> C3B[Complaint Controller]
    C3 --> C3C[Upload Controller]
    C3 --> C3D[Notification Controller]
    C3 --> C3E[Analytics Controller]
    C3 --> C3F[Chatbot Controller]
    
    C4 --> C4A[User Model]
    C4 --> C4B[Complaint Model]
    C4 --> C4C[Notification Model]
    
    C5 --> C5A[Auth Routes]
    C5 --> C5B[Complaint Routes]
    C5 --> C5C[Upload Routes]
    C5 --> C5D[Notification Routes]
    C5 --> C5E[Analytics Routes]
    C5 --> C5F[Chatbot Routes]
    
    C6 --> C6A[Auth Middleware]
    C6 --> C6B[Admin Middleware]
    
    C7 --> C7A[Email Service]
    C7 --> C7B[Chatbot Service]
    
    C9 --> C9A[Database Config]
    C9 --> C9B[Cloudinary Config]
```
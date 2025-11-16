Todo List Application – Full Stack (React + Node.js + TypeScript)

This project is a full-stack Todo application built using React + TypeScript on the frontend and Node.js + TypeScript on the backend.
It includes user authentication and complete todo management.

Features
User Management

User Signup
User Login
Forgot/Reset Password UI page
JWT-based authentication (login & protected routes working)

Note: Only the UI for “forgot/reset password” is made. Backend logic (email sending, token, reset validation) is not implemented.

Todo Features
Add a new todo
Edit todo
Delete todo
Mark todo as completed or not completed
View all todos of logged-in user

Tech Stack Used
Frontend

React + TypeScript
React Router
Zustand for state
React Query for API calls
React Hook Form
Zod for validation

Backend

Node.js + TypeScript
Express.js
MongoDB Atlas
Mongoose
JWT for authentication
Bcrypt for password hashing
Error Handling & Logs
All backend routes have basic error handling.
Errors are saved into a separate logs collection in MongoDB.
Each log includes the message, route, and timestamp.

Setup Instructions
1. Clone the repo
git clone <repository-link>
cd project-folder

Backend Setup
cd backend
npm install

Environment variables (.env)
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=your_jwt_secret
PORT=5000

Run backend
npm run dev

Frontend Setup
cd frontend
npm install
npm run dev

Project Structure
Backend
backend/
 ├─ src/
 │   ├─ controllers/
 │   ├─ middlewares/
 │   ├─ models/
 │   ├─ routes/
 │   └─ index.ts

Frontend
frontend/
 ├─ src/
 │   ├─ api/
 │   ├─ components/
 │   ├─ context/
 │   ├─ pages/
 │   ├─ schemas/
 │   └─ main.tsx

Notes
Only UI is built for the password reset feature.
Other core features work fully.
The design is kept simple and clean.
Entire project uses TypeScript only.
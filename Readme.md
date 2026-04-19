# AI-Powered Business Analytics Dashboard

A full-stack web application with an admin dashboard and machine learning integration to classify and analyze customer inquiries.

--------------------------------------------------

FEATURES

- Admin Authentication (JWT-based)
- Customer Inquiry Submission (Public Form)
- Admin Dashboard to View Inquiries
- Machine Learning-Based Inquiry Classification
- Analytics-ready structure

--------------------------------------------------

TECH STACK

Frontend:
- React (Vite)

Backend:
- Node.js
- Express.js

Database:
- MongoDB

Machine Learning:
- Python (scikit-learn, pandas)

--------------------------------------------------

PROJECT STRUCTURE

project-root/

backend/
  src/
    config/
    middleware/
    ml/
      classify.py
      train_classifier.py
      model.pkl (generated)
      requirements.txt
    models/
    routes/
  server.js
  package.json
  .env.example

frontend/
  src/
    pages/
      LoginPage.jsx
      InquiryForm.jsx
      Dashboard.jsx
    App.jsx
    main.jsx
  package.json
  vite.config.js

README.md

--------------------------------------------------

PREREQUISITES

Install the following:

- Node.js (v16+)
- Python (v3.8+)
- MongoDB

--------------------------------------------------

MONGODB SETUP

Option 1: Local MongoDB

1. Download MongoDB Community Server from:
   https://www.mongodb.com/try/download/community

2. Install and open MongoDB Compass (optional GUI)

3. Start MongoDB server:

   On Windows:
   Open Command Prompt and run:
   net start MongoDB

   OR if installed manually:
   mongod

--------------------------------------------------

ENVIRONMENT SETUP

Inside backend folder, create a file named .env

Add the following:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/business_db
JWT_SECRET=your_secret_key

--------------------------------------------------

MACHINE LEARNING SETUP

Open terminal:

cd backend/src/ml

Install dependencies:
pip install -r requirements.txt

Train the model:
python train_classifier.py

This will create:
model.pkl

--------------------------------------------------

RUN THE PROJECT

STEP 1: Start Backend

cd backend
npm install
npm run dev

Backend runs on:
http://localhost:5000

--------------------------------------------------

STEP 2: Start Frontend (open new terminal)

cd frontend
npm install
npm run dev

Frontend runs on:
http://localhost:3000

--------------------------------------------------

DEFAULT ADMIN LOGIN

Email: admin@example.com
Password: admin123

--------------------------------------------------

HOW THE SYSTEM WORKS

1. User submits inquiry from frontend
2. Backend stores data in MongoDB
3. ML model classifies inquiry
4. Admin views data in dashboard

--------------------------------------------------

TESTING STEPS

1. Open http://localhost:3000
2. Submit an inquiry
3. Login as admin
4. Check dashboard
5. Refresh to test session persistence
6. Logout and verify redirect

--------------------------------------------------

API ENDPOINTS

POST /api/auth/login
POST /api/inquiries
GET /api/inquiries (Protected)

--------------------------------------------------

TROUBLESHOOTING

MongoDB not working:
- Ensure MongoDB service is running

Port already in use:
- Change PORT in .env

Model not found:
- Run:
  python train_classifier.py

Python errors:
- Reinstall:
  pip install -r requirements.txt

--------------------------------------------------

IMPORTANT NOTES

- Start backend before frontend
- Do NOT share .env file
- Do NOT include node_modules when sharing
- Ensure MongoDB is running before backend

--------------------------------------------------

FUTURE IMPROVEMENTS

- Deploy to cloud (AWS / Render)
- Improve ML model
- Add real-time analytics
- Add user roles

--------------------------------------------------

AUTHOR

Your Name

--------------------------------------------------
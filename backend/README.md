# Business Analytics Backend - Phase 1

## What was built
- Express backend with MongoDB integration
- `Inquiry` API for storing customer inquiries
- Basic admin authentication with JWT
- Default admin user seeded on startup

## Setup
1. Copy `.env.example` to `.env`
2. Install dependencies
   ```bash
   cd "e:\Vijith Internship\backend"
   npm install
   ```
3. Install Python dependencies and train the classifier
   ```bash
   cd "e:\Vijith Internship\backend\src\ml"
   python -m pip install -r requirements.txt
   python train_classifier.py
   ```
4. Update `.env` with your MongoDB URI and JWT secret
5. Start server
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /api/auth/login` — login admin
- `POST /api/inquiries` — submit inquiry
- `GET /api/inquiries` — list inquiries (requires `Authorization: Bearer <token>`)

## Default admin credentials
- email: `admin@example.com`
- password: `admin123`

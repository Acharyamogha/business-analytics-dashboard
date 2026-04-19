# Phase 2 - Frontend Setup

## What was built
- React frontend with Vite
- `LoginPage` for admin authentication
- `InquiryForm` for customer submissions (public)
- `Dashboard` to view and manage inquiries (protected)
- Navigation bar for routing
- API client for backend communication

## File structure
```
frontend/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── api.js
│   ├── App.css
│   ├── index.css
│   └── pages/
│       ├── LoginPage.jsx
│       ├── LoginPage.css
│       ├── InquiryForm.jsx
│       ├── InquiryForm.css
│       ├── Dashboard.jsx
│       └── Dashboard.css
```

## Setup
1. Navigate to frontend folder
   ```bash
   cd "e:\Vijith Internship\frontend"
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Start development server
   ```bash
   npm run dev
   ```

## Run instructions
- Frontend runs on `http://localhost:3000`
- Backend proxy is configured to forward `/api` calls to `http://localhost:5000`

## Features
1. **Contact Us page** - Anyone can submit inquiries
2. **Admin Login** - Secured with JWT token
3. **Dashboard** - View all submitted inquiries with category badges
4. **Auto-navigation** - Routes based on authentication state

## Default credentials
- Email: `admin@example.com`
- Password: `admin123`

## What to test
1. Navigate to `http://localhost:3000`
2. Submit an inquiry via Contact Us
3. Click "Admin Login" and log in
4. Verify inquiry appears in dashboard
5. Refresh page - you stay logged in (token saved)
6. Logout and verify you're back at contact form

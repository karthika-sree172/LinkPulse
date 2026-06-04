# LinkPulse – Smart URL Shortener with Analytics Dashboard

## Project Overview

LinkPulse is a full-stack URL Shortener application built using the MERN stack. The application allows users to create shortened URLs, manage their links through a secure dashboard, and analyze link performance using real-time analytics.

The project was developed as part of a hackathon to demonstrate practical full-stack engineering skills including authentication, URL shortening, analytics tracking, database design, REST API development, and responsive frontend development.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* User-specific URL Management

### URL Shortening

* Create Short URLs from Long URLs
* Unique Short Code Generation
* Redirect to Original URL
* URL Validation

### Dashboard

* View All Created URLs
* Original URL Display
* Short URL Display
* Created Date Tracking
* Total Click Count
* Delete URL Functionality
* Copy URL Functionality

### Analytics

* Click Count Tracking
* Last Visit Tracking
* Recent Visit History
* Analytics Dashboard
* Daily Click Trend Visualization using Charts

### Additional Features

* QR Code Generation
* Profile Page
* Settings Page
* Responsive User Interface
* Secure API Access using JWT

---

## Tech Stack

### Frontend

* React
* React Router DOM
* Axios
* Recharts
* React QR Code
* Date-FNS
* CSS

### Backend

* Node.js
* Express.js
* JWT Authentication
* BcryptJS

### Database

* MongoDB Atlas
* Mongoose

---

## Project Structure

```text
LinkPulse
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── hooks
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   └── services
│   │
│   └── package.json
│
└── README.md
```

---

## Setup Instructions

### Clone Repository

```bash
git clone <repository-url>
cd LinkPulse
```

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Run Backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Backend runs on:

```text
http://localhost:5000
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

### URL Management

```http
POST   /api/url/create
GET    /api/url/my-urls
GET    /api/url/dashboard
GET    /api/url/analytics/:shortCode
DELETE /api/url/delete/:id
```

### Redirect

```http
GET /:shortCode
```

---

## AI Planning Summary

The project was developed using an AI-assisted planning and implementation workflow.

### Planning Steps

1. Requirement Analysis
2. Database Schema Design
3. Authentication System Planning
4. URL Shortening Logic Design
5. Analytics Tracking Design
6. Dashboard UI Planning
7. QR Code Integration
8. Testing and Validation
9. Deployment Preparation

The application follows a modular architecture separating frontend, backend, controllers, routes, middleware, services, and database models.

---

## Architecture Overview

```text
User
 │
 ▼
React Frontend
 │
 ▼
Express REST API
 │
 ├── Authentication Module
 ├── URL Management Module
 ├── Analytics Module
 │
 ▼
MongoDB Atlas
```

---

## Assumptions

* Each user can only access and manage their own URLs.
* JWT tokens are used for authentication and authorization.
* Analytics are recorded whenever a shortened URL is accessed.
* MongoDB Atlas is used as the cloud database.
* QR Codes are generated for each shortened URL.
* Internet access is required for database connectivity.

---

## Sample Features Demonstrated

* User Registration
* User Login
* URL Creation
* URL Redirection
* Click Tracking
* Analytics Dashboard
* QR Code Generation
* URL Deletion
* Profile Management
* Settings Management

---

## Demo Video

Watch the complete project demonstration:

https://www.loom.com/share/e984e7aa7ee74dc7a80468768892e1c8

---

## Screenshots

The project includes the following UI screens:

* Login Page
* Register Page
* Dashboard
* Create URL Page
* Analytics Dashboard
* QR Center
* Profile Page
* Settings Page
* MongoDB Collections

---

## Future Enhancements

* Custom Alias Support
* Link Expiry Dates
* Device Analytics
* Browser Analytics
* Geolocation Tracking
* Public Statistics Page
* Bulk URL Upload via CSV
* Edit Existing URLs
* Live Deployment Monitoring

---

## Author

**Karthika Sree**

---

This project is a part of a hackathon run by https://katomaran.com

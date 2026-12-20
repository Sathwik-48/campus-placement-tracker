# Campus Placement Tracker

A MERN stack web application that helps students organize and track their campus placement applications in one place.

## Project Overview

Campus Placement Tracker allows students to manage job applications, monitor recruitment progress, and keep track of their placement journey through a centralized dashboard.

## Features

- Student registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Add, view, update and delete placement applications
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Selected
  - Rejected
- Search applications by company or job role
- Filter applications by status
- Dashboard statistics
- Interview date and notes management
- Protected application APIs

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Requests | Axios |
| Icons | Lucide React |

## Architecture

The application follows a client-server architecture.

1. React frontend handles the user interface and user interactions.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. JWT middleware protects application management endpoints.
5. Mongoose communicates with MongoDB Atlas.
6. The backend returns JSON responses to the frontend.

## Project Structure

```text
campus-placement-tracker/
│
├── client/
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Application.js
│   │   └── Student.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Sathwik-48/campus-placement-tracker.git
cd campus-placement-tracker
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

### 3. Start the backend

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Login a student |

### Applications

All application endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Add an application |
| GET | `/api/applications` | Get student applications |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing

The following functionality was manually tested during development:

- Student registration and login
- JWT-protected application access
- Adding placement applications
- Retrieving saved applications
- Editing application details
- Deleting applications
- Searching by company and job role
- Filtering by application status
- Dashboard statistics
- Login persistence and logout
- Required-field validation

## AI-Assisted Development

AI assistance was used during development to support implementation, debugging, and code improvement.

The developer independently reviewed the generated code, ran the application, tested its features, and verified API behavior.

Specific Code0 activities and their outcomes should be documented separately based on the actual development sessions.

## Future Improvements

- Interview reminders and calendar integration
- Resume upload and management
- Placement analytics and visual reports
- Email notifications
- Admin dashboard for placement coordinators

## Author

**Sathwik Kona**

GitHub: [Sathwik-48](https://github.com/Sathwik-48)

---

*Developed as a MERN stack project for managing campus placement applications.*

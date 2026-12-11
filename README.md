# Full Stack User Management System

A full-stack web application built using Node.js, Express.js, and MongoDB. This project demonstrates user authentication, role-based access control, session management, CRUD operations, and the MVC architecture.

## Project Overview

The application consists of two main sections:

### 1. User Application
- User registration and login.
- Login credential validation.
- User home page.
- Secure session management.
- Logout functionality.

### 2. Admin Panel
- Admin login with authentication.
- View all registered users.
- Search users.
- Create new users.
- Edit existing user details.
- Delete users.
- Role-based access control.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JavaScript | Application logic |
| EJS | Server-side templating |
| Bootstrap | Frontend styling |
| bcrypt | Password hashing |
| express-session | Session management |
| Helmet | HTTP security headers |
| express-rate-limit | Request rate limiting |

## Key Concepts Implemented

- Authentication and Authorization
- CRUD Operations
- Express Router
- Custom Middleware
- Session and Cookie Management
- MVC Architecture
- ES6 Classes
- Database Operations
- Password Hashing
- Error Handling

## Project Structure

```text
project/
│
├── app.js
├── server.js
├── seedAdmin.js
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   └── userController.js
│
├── middleware/
│   ├── adminMiddleware.js
│   ├── authMiddleware.js
│   └── loggerMiddleware.js
│
├── models/
│   └── User.js
│
├── routes/
│   ├── adminRoutes.js
│   ├── authRoutes.js
│   └── userRoutes.js
│
├── services/
│   └── UserService.js
│
├── views/
│   ├── admin/
│   ├── partials/
│   ├── home.ejs
│   ├── login.ejs
│   └── signup.ejs
│
└── public/
    └── css/
        └── style.css
```

## MVC Architecture

This project follows the Model-View-Controller (MVC) architecture.

- **Model:** Manages database structure and operations.
- **View:** Displays the user interface using EJS templates.
- **Controller:** Handles application logic and HTTP requests.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sebinic932-dev/Sebin-user-management-app.git
```

### 2. Navigate to the Project Folder

```bash
cd Sebin-user-management-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Configure the required environment variables:

- PORT
- MONGODB_URI
- SESSION_SECRET
- ADMIN_EMAIL
- ADMIN_PASSWORD

Never upload your actual `.env` file or credentials to GitHub.

### 5. Run the Application

Refer to the scripts defined in `package.json` to start the application.

## Learning Objectives

This project was developed as part of practical full-stack web development training to understand how frontend, backend, databases, authentication, and application architecture work together in a real-world web application.

## Author

**Sebin I C**

- GitHub: https://github.com/sebinic932-dev


## Screenshots

### User Application

![Login Page](screenshot/user-login.png)

![Signup Page](screenshot/user-signup.png)

![Home Page](screenshot/user-home.png)

### Admin Panel

![Admin Login](screenshot/admin-login-page.png)

![Admin Dashboard](screenshot/admin-dashboard.png)

![User Management](screenshot/admin-users.png)

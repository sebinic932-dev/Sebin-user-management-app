# User Management System

A beginner-friendly web application that teaches **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, authentication, sessions, CRUD operations, and the MVC pattern.

## What This Project Does

This app has two sections:

1. **User Application** — Sign up, log in, view a home page, and log out.
2. **Admin Panel** — Admins can manage all users (view, search, create, edit, delete).

---

## Technologies Used

| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime for the server |
| **Express.js** | Web framework for routing and middleware |
| **MongoDB** | NoSQL database to store users |
| **Mongoose** | ODM library to work with MongoDB |
| **EJS** | Template engine to render HTML pages |
| **Bootstrap** | CSS framework for styling |
| **bcrypt** | Password hashing |
| **express-session** | Session management |
| **helmet** | Security HTTP headers |
| **express-rate-limit** | Basic login rate limiting |

---

## Project Structure (MVC)

```
project/
├── app.js                  # Express app configuration
├── server.js               # Server entry point
├── seedAdmin.js            # Creates the admin user
├── config/
│   └── db.js               # MongoDB connection
├── models/
│   └── User.js             # User schema (Model)
├── controllers/            # Handle request/response logic
│   ├── authController.js
│   ├── userController.js
│   └── adminController.js
├── routes/                 # Define URL paths
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── adminRoutes.js
├── middleware/             # Functions that run before routes
│   ├── authMiddleware.js
│   ├── adminMiddleware.js
│   └── loggerMiddleware.js
├── services/
│   └── UserService.js      # ES6 class for user database operations
├── views/                  # EJS templates (HTML pages)
└── public/css/             # Static CSS files
```

### What is MVC?

- **Model** (`models/User.js`) — Defines data structure and talks to the database.
- **View** (`views/`) — HTML pages the user sees.
- **Controller** (`controllers/`) — Receives requests, processes logic, sends responses.

---

## Installation

### 1. Install Node.js

Download from [https://nodejs.org](https://nodejs.org) (LTS version recommended).

Verify installation:

```bash
node --version
npm --version
```

### 2. Install MongoDB

Download from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community).

Or install via package manager (Ubuntu):

```bash
sudo apt update
sudo apt install -y mongodb
```

### 3. Clone or Create the Project

```bash
cd user-management-system
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Configure Environment Variables

Copy the example file:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/user_management
SESSION_SECRET=change-this-to-a-random-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

> **Important:** Never commit the `.env` file to Git. It contains secrets. The `.gitignore` file already excludes it.

### 6. Start MongoDB

```bash
# Linux (systemd)
sudo systemctl start mongod

# macOS (Homebrew)
brew services start mongodb-community

# Or run manually
mongod
```

### 7. Create the Admin User

```bash
npm run seed:admin
```

This reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`, hashes the password, and saves the admin to MongoDB.

### 8. Run the Application

Development (auto-restart on file changes):

```bash
npm run dev
```

Production:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Test

### User Flow

1. Go to `http://localhost:3000/signup` — create a new account.
2. Go to `http://localhost:3000/login` — log in with your account.
3. You should see the **Home** page with your name and email.
4. Click **Logout** — you should be redirected to login.

### Admin Flow

1. Go to `http://localhost:3000/admin/login`.
2. Log in with the admin credentials from `.env`.
3. Go to **Manage Users** — see all users in a table.
4. Use the **Search** box to find users by name or email.
5. **Create** a new user, **Edit** an existing one, or **Delete** a user.

---

## How Login Works

1. User submits email + password on the login form.
2. Server finds the user in MongoDB by email.
3. Server compares the submitted password with the stored hash using `bcrypt.compare()`.
4. If they match, the server stores user info in `req.session.user` (without the password).
5. A session cookie is sent to the browser.
6. On future requests, the cookie identifies the session so the server knows who is logged in.

## How Sessions Work

- A **session** is server-side storage for a specific visitor.
- A **cookie** is a small file the browser stores. It contains only a session ID — not the password.
- `express-session` manages this automatically.
- When you call `req.session.destroy()`, the session is deleted (logout).

## How CRUD Works

| Operation | Route | What Happens |
|---|---|---|
| **Create** | `POST /admin/users/create` | New user saved to MongoDB |
| **Read** | `GET /admin/users` | All users fetched and displayed |
| **Update** | `POST /admin/users/:id/edit` | User fields updated in MongoDB |
| **Delete** | `POST /admin/users/:id/delete` | User removed from MongoDB |

All database operations go through the `UserService` class in `services/UserService.js`.

## How Middleware Works

Middleware functions run **before** your route handler:

```
Request → loggerMiddleware → authMiddleware → Controller → Response
```

- **loggerMiddleware** — Prints `GET /login` to the console.
- **authMiddleware** — Checks if user is logged in. Redirects to `/login` if not.
- **adminMiddleware** — Checks if user has `role: "admin"`. Returns 403 if not.

## How Routes Work

Routes map URLs to controller functions:

```javascript
// routes/authRoutes.js
router.get('/login', authController.showLogin);    // Show login page
router.post('/login', authController.login);        // Handle login form
```

- `GET` — Fetch a page (show a form).
- `POST` — Submit form data (process login).

## Security Features

- **bcrypt** — Passwords are hashed before storing. Never stored as plain text.
- **Sessions** — Login state stored server-side, not in the URL.
- **helmet** — Sets secure HTTP headers.
- **Rate limiting** — Limits login attempts to prevent brute-force attacks.
- **httpOnly cookies** — Session cookies cannot be read by JavaScript.
- **.env** — Secrets (database URI, session secret, admin password) are not in source code.

> In production, set `cookie.secure: true` in `app.js` when using HTTPS.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start the server |
| `npm run dev` | Start with nodemon (auto-restart) |
| `npm run seed:admin` | Create the admin user |

---

## License

ISC

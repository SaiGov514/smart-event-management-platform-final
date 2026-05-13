# Smart Event Management & Ticketing Platform

## Project Overview

This is a full-stack Smart Event Management and Ticketing Platform for Advanced Events (Pty) Ltd.

The system supports:

- User registration and login
- Hashed passwords
- Role-based access control
- Admin event management
- Ticket booking with capacity validation
- User booking history
- Admin dashboard analytics
- Contact and enquiry management
- MongoDB database persistence
- MVC architecture

## Technology Stack

- Node.js
- Express.js
- EJS
- MongoDB
- Mongoose
- bcrypt
- express-session
- connect-flash
- method-override
- dotenv

## Folder Structure

```txt
config/
controllers/
middleware/
models/
public/
routes/
seed/
views/
server.js
```

## Team Roles

Update this section with your real group names.

| Role | Member |
|---|---|
| Team Lead / Project Coordinator | Name |
| Backend Developer | Name |
| Frontend Developer | Name |
| Database Engineer | Name |
| Security / DevOps Engineer | Name |

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment file

Copy `.env.example` and rename it to `.env`.

```env
MONGO_URI=mongodb://127.0.0.1:27017/smart_event_platform
SESSION_SECRET=replace_this_with_a_secure_secret_key
PORT=3000
```

### 3. Seed the database

```bash
npm run seed
```

Seeded accounts:

```txt
Admin:
admin@smartevents.co.za
Admin123!

User:
user@smartevents.co.za
User123!
```

### 4. Run the project

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Important Notes

Do not push these to GitHub:

```txt
node_modules/
.env
```

The `.gitignore` file already excludes them.

## Main Pages

| Page | Route |
|---|---|
| Home / Event Listing | `/` |
| Login | `/login` |
| Register | `/register` |
| Dashboard | `/dashboard` |
| Admin Event Management | `/admin/events` |
| Contact / Enquiries | `/contact` |

## Academic Integrity

All group members must understand the code and be able to explain their own contribution during the demonstration.

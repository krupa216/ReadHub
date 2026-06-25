# ReadHub 📚

A full-stack MERN (MongoDB, Express, React, Node.js) book management application. Track your reading, rate books, and organize your personal library.

## Features

- **CRUD Operations**: Add, edit, delete books
- **Search & Filter**: Search by title/author, filter by genre & reading status, sort by various criteria
- **Reading Status**: Track books as "Want to Read", "Reading", or "Completed"
- **Favorites**: Mark books as favorites with animated heart toggle
- **Star Ratings**: Rate books from 1-5 stars with interactive hover preview
- **Dashboard**: View stats — total books, favorites, currently reading, completed
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Premium dark UI with glassmorphism and micro-animations

## Tech Stack

- **Frontend**: React 18 (Vite), Plain CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Styling**: Custom CSS with CSS variables, no UI libraries

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port 27017)

## Getting Started

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Seed the Database

This will populate the database with 20 popular real-world books:

```bash
cd server
npm run seed
```

### 3. Start the Backend Server

```bash
cd server
npm start
```

The API will run at `http://localhost:5000`

### 4. Install Frontend Dependencies

```bash
cd client
npm install
```

### 5. Start the Frontend

```bash
cd client
npm run dev
```

The app will open at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books (with search/filter/sort) |
| GET | `/api/books/stats` | Get dashboard statistics |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Create new book |
| PUT | `/api/books/:id` | Update book |
| PATCH | `/api/books/:id/favorite` | Toggle favorite |
| PATCH | `/api/books/:id/rating` | Update rating |
| DELETE | `/api/books/:id` | Delete book |

### Query Parameters for GET `/api/books`

| Param | Description | Example |
|-------|-------------|---------|
| `search` | Search by title or author | `?search=harry` |
| `genre` | Filter by genre | `?genre=Fantasy` |
| `status` | Filter by reading status | `?status=Reading` |
| `sort` | Sort results | `?sort=rating` |
| `favorite` | Filter favorites only | `?favorite=true` |

## Project Structure

```
mern/
├── server/
│   ├── config/db.js          # MongoDB connection
│   ├── models/Book.js        # Mongoose schema
│   ├── routes/books.js       # API routes
│   ├── seed/seedData.js      # Database seeder
│   └── server.js             # Express app
├── client/
│   ├── src/
│   │   ├── api/bookApi.js    # API client
│   │   ├── hooks/useBooks.js # Custom React hook
│   │   ├── components/       # React components
│   │   ├── App.jsx           # Main app
│   │   ├── index.css         # Design system
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   └── vite.config.js
└── README.md
```

## Environment Variables (Optional)

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/readhub
```

# BeyondChats – Full Stack Web Developer Intern Assignment

This project is developed as part of the assignment round for the Full Stack Web Developer Intern position at BeyondChats.

The project includes a backend built with Node.js and MySQL, and a frontend built with React.


## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL

### Frontend
- React.js
- React Router DOM
- Plain CSS
---

## Project Structure

beyondchats-ui/
├── beyondchats-backend/
│   ├── index.js
│   ├── db.js
│   └── package.json
│
├── src/
│   ├── pages/
│   │   ├── Articles.js
│   │   ├── ArticleDetails.js
│   │   └── Articles.css
│   ├── App.js
│   └── index.js
│
└── README.md
---

## Backend APIs

- GET /articles  
  Fetches all blog articles from the database.

- GET /articles/:id  
  Fetches a single article based on its ID.

##  Frontend Features

- Displays list of blog articles
- Allows users to click and view full article details
- Uses React Router for navigation
- Simple and responsive UI using plain CSS

---

##  Local Setup Instructions

### Backend Setup
1. Open terminal
2. Go to backend folder:
   cd beyondchats-ui/beyondchats-backend
3. Install dependencies:
   npm install
4. Start server:
   node index.js
5. Backend runs on:
   http://localhost:3001

### Frontend Setup
1. Open a new terminal
2. Go to frontend folder:
   cd beyondchats-ui
3. Install dependencies:
   npm install
4. Start React app:
   npm start
5. Frontend runs on:
   http://localhost:3000

---

##  Notes

- This project was developed as part of an internship assignment.
- Focus was given to clean architecture, working APIs, and a simple UI.
- Phase 2 (AI-based article enhancement) is planned for future improvement.

---

##  Author

Teja Kumar  
Full Stack Developer


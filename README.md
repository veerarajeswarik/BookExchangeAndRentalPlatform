# BookLoop — Book Exchange & Rental Platform

BookLoop is a MERN-stack web application that allows users to discover, list, exchange, and rent books through a simple online platform.

🌐 **Live Website:** https://book-exchange-and-rental-platform.vercel.app/

⚙️ **Backend API:** https://bookloop-api-fzqx.onrender.com/

## Technology Stack

- **Frontend:** React.js, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT, bcrypt
- **Deployment:** Vercel (Frontend), Render (Backend)
- **Version Control:** Git & GitHub

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Browse available book listings
- Search and filter books
- Create, edit, and delete personal book listings
- Send rental and exchange requests
- Accept or reject incoming requests
- MongoDB-based data storage

## Project Structure

```text
BookLoop/
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
├── src/
├── public/
├── .env.example
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

## Run Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/veerarajeswarik/BookExchangeAndRentalPlatform.git
cd BookExchangeAndRentalPlatform
```

### 2. Configure Backend Environment

Inside the `server` folder, create a `.env` file.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
PORT=5000
```

### 3. Configure Frontend Environment

Create a `.env` file in the project root.

```env
VITE_API_URL=http://localhost:5000
```

### 4. Install Dependencies

Backend:

```bash
cd server
npm install
```

Frontend (from the project root):

```bash
npm install
```

### 5. Start the Application

**Terminal 1 — Backend**

```bash
cd server
npm run dev
```

**Terminal 2 — Frontend**

```bash
npm run dev
```

Open:

http://localhost:5173

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Repository | GitHub |

### Backend Environment Variables

Configure these in Render:

- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

Backend start command:

```bash
node server.js
```

### Frontend Environment Variable

Configure this in Vercel:

```env
VITE_API_URL=https://bookloop-api-fzqx.onrender.com
```

## API Health Check

The backend health endpoint is:

https://bookloop-api-fzqx.onrender.com/api/health

## Current Limitations

BookLoop is currently an MVP. The following features are not included:

- Integrated online payments
- Shipping and delivery management
- Automated rental due-date enforcement
- Admin moderation dashboard

## Security

- Environment files containing credentials must never be committed to GitHub.
- MongoDB credentials and JWT secrets must remain on the backend.
- Only the frontend API URL should use the `VITE_` environment variable prefix.

---

**BookLoop — Discover, Exchange & Share Books.**

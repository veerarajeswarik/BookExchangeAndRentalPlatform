# BookLoop — MERN Book Exchange & Rental Platform

BookLoop is a React + Express + Node.js + MongoDB application.

## Stack
- React + Vite frontend
- Node.js + Express REST API
- MongoDB Atlas + Mongoose
- JWT authentication + bcrypt password hashing

## Run locally

### 1. Configure MongoDB
Create a free MongoDB Atlas cluster, create a database user, and allow your development IP address in Network Access. Copy the MongoDB connection string and replace its username, password and database name.

### 2. Configure the backend
In `server/`, copy `.env.example` to `.env` and set:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/bookloop?retryWrites=true&w=majority
JWT_SECRET=use_a_long_random_secret
CLIENT_URL=http://localhost:5173
PORT=5000
```

### 3. Configure the frontend
In the project root, create `.env`:

```env
VITE_API_URL=http://localhost:5000
```

### 4. Install and run
Terminal 1:
```bash
cd server
npm install
npm run dev
```

Terminal 2 (project root):
```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually http://localhost:5173.

## Deploy
- MongoDB: MongoDB Atlas. Add the deployed backend host to Network Access (or use the provider's recommended network policy).
- Backend: Deploy the `server` folder as a Node web service (for example Render). Build command `npm install`; start command `npm start`. Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` environment variables.
- Frontend: Import the repository into Vercel. Framework preset Vite, build command `npm run build`, output directory `dist`. Set `VITE_API_URL` to the deployed backend base URL, for example `https://your-api.onrender.com` (without `/api`).

Never expose MongoDB credentials or JWT secrets in frontend environment variables. The frontend only receives `VITE_API_URL`.

## Included features
- User registration and sign-in
- Browse, search and filter book listings
- Create, edit and delete your own listings
- Send rental or exchange requests
- Accept or reject incoming requests

This is an MVP. Payments, shipping, due-date enforcement and admin moderation are not included.

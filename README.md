# Travel Booking System (MERN-style)

Full-stack travel booking system with:
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React (plain CRA-like structure)
- Simple features: user signup/login (JWT), list tours, create bookings, view bookings
- How to run:

## Backend
1. cd backend
2. npm install
3. Create a `.env` file with:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/traveldb
   JWT_SECRET=your_jwt_secret_here
   ```
4. Start: `npm run dev` (requires nodemon) or `npm start`

## Frontend
1. cd frontend
2. npm install
3. Start: `npm start`
4. Frontend expects backend at `http://localhost:5000` (change in `src/config.js` if needed)

## Notes
- This is a starter project; for production review CORS, validation, rate-limiting, and secure secrets.
- To load sample data, run `node backend/sample/loadSample.js` after starting MongoDB and backend.

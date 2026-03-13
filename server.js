// setting up the express server

import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';
import logger from './middleware/logger.js';

dotenv.config();

const app = express();

// connect to the database
connectDb();

// middleware to parse JSON
app.use(express.json());
app.use(logger);

// routes 
app.use("/api/books", bookRoutes)

app.get("/", (req, res) => {
   res.send("Welcome to the Book API");
})

app.listen(3000, () => {
   console.log("Server is running on port 3000");
})


import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from 'mongoose';
import morgan from 'morgan';
import userRoutes from "./routes/userRoutes.js";
import favouriteRoutes from './routes/favorites.js';
import reviewRoutes from "./routes/reviewRoutes.js";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";

let app = express()


//configuration
dotenv.config();
connectDB();


//middlewares

app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({extended: true}));
app.use(morgan('dev'));
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use('/api/user', userRoutes);
app.use('/api/favourite', favouriteRoutes);
app.use('/api/review', reviewRoutes)



app.listen(process.env.PORT, () => {

  console.log(`server runnign on port ${process.env.PORT}`);
})

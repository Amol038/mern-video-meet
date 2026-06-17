import express from "express";
import { createServer } from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controller/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.route.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    try {
        // process.env.MONGO_URI ka use karein taaki cloud URL use ho sake
        const dbUrl = process.env.MONGO_URI || "mongodb://localhost:27017/collegeapnavideocall";
        
        const connectionDb = await mongoose.connect(dbUrl);

        console.log(`MongoDB connected: ${connectionDb.connection.host}`);

        server.listen(app.get("port"), () => {
            console.log(`Server running on port ${app.get("port")}`);
        });
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
};



start();
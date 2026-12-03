
import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import cors from "cors";
import aiLimiter from "./middleware/aiLimiter.js";
import temp from "./routes/temp.js";
import userRouter from "./routes/userRouter.js";
import logger from "./middleware/logger.js";

const app = express();

// ================= MIDDLEWARE =================

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(logger);

// ================= ROUTES =================

app.get("/", (req, res) => {
    res.send("Student Management Backend is running");
});



// Temporary routes
app.use("/api/temp", aiLimiter, temp);

// User routes
app.use("/api/users", userRouter);

console.log("User routes mounted successfully");

// Testing route
app.get("/test", (req, res) => {
    res.json({
        message: "Server and routing are working!"
    });
});

// ================= 404 HANDLER =================

app.use((req, res) => {
    console.log("ROUTE NOT FOUND:", req.method, req.originalUrl);

    res.status(404).json({
        message: "Route not found",
        method: req.method,
        url: req.originalUrl
    });
});

// ================= DATABASE =================

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

const startServer = async () => {
    try {
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI is missing in .env");
        }

        await mongoose.connect(MONGODB_URI);

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

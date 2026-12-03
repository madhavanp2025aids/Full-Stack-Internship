
import express from "express";
import jwt from "jsonwebtoken";
import User from "../model/usermodel.js";
import authMiddleware from "../middleware/authMiddleware.js";
import checkRole from "../middleware/checkRole.js";

const router = express.Router();
router.use((req, res, next) => {
    console.log("USER ROUTER HIT:", req.method, req.originalUrl);
    next();
});
// ================= REGISTER =================

router.post("/register", async (req, res) => {
    try {
        const { name, age, email, password } = req.body;

        // Check all fields
        if (!name || !age || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check existing email
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        // Create new student
        const newUser = new User({
            name,
            age,
            email,
            password
            // Role automatically becomes "user"
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: newUser._id,
                name: newUser.name,
                age: newUser.age,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
});


// ================= LOGIN =================

router.post("/login", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        // Find student using name and email
        const user = await User.findOne({
            name,
            email
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid name or email"
            });
        }

        // Compare password
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Incorrect password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
});
// ================= ADMIN PROFILE =================

router.get(
    "/profile",
    authMiddleware,
    checkRole("admin"),
    (req, res) => {
        res.status(200).json({
            message: `Welcome ${req.user.name}!`,
            user: req.user
        });
    }
);

// LOGOUT
router.post("/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });

    res.status(200).json({
        message: "Logout successful"
    });
});
export default router;

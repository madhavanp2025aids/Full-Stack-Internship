
import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();


router.get("/test", (req, res) => {
    res.send("AI Routes Working Successfully");
});


router.post("/summarize", async (req, res) => {
    try {
        const { text } = req.body;
        
         if (typeof text !== "string") {
            return res.status(400).json({
                error: "Text must be a string"
            });
        }

        const cleanedText = text.trim();

        
        if (cleanedText.length === 0) {
            return res.status(400).json({
                error: "Text cannot be empty"
            });
        }

        
        const slicedText = cleanedText.slice(0, 500);


        if (!text) {
            return res.status(400).json({
                error: "Text is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: "Summarize this task in a 500-word paragraph: " + text
        });

        res.status(200).json({
            summary: response.text
        });

    } catch (error) {
        console.error("Error summarizing text:", error);

        res.status(500).json({
            error: error.message
        });
    }
});

export default router;

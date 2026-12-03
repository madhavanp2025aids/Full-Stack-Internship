import express from "express";
import cookieParser from "cookie-parser";

const app = express();  
app.use(cookieParser());
app.get("/set-cookie", (req, res) => {
    res.cookie("username","Madhu",
        {
            maxAge: 1000*60*60, 
            httpOnly: true}
        );
        res.send("Cookie has been set");
    });
app.get("/get-cookie", (req, res) => {
    const username = req.cookies.username;
    res.send(`Cookie value: ${username}`);
});

app.get("/delete-cookie", (req, res) => {
    res.clearCookie("username");
    res.send("Cookie deleted successfully!");
});

app.listen(5000, () => {
        console.log("Server running on port 5000");
        });
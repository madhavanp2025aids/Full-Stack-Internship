
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import NotAllowed from "./pages/NotAllowed";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/register" />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/not-allowed" element={<NotAllowed />} />

                <Route path="*" element={<Navigate to="/register" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

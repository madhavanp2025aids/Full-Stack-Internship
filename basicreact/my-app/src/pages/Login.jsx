
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/users/login",
                formData
            );

            const { token, user } = response.data;

            // Store authentication details
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            // Check role
            if (user.role === "admin") {
                navigate("/profile");
            } else {
                navigate("/not-allowed");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Student Login</h1>
                <p className="subtitle">
                    Login to your account
                </p>

                {error && <p className="error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Login
                    </button>
                </form>

                <p className="bottom-text">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;

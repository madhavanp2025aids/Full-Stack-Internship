
import React from "react";
import { useNavigate } from "react-router-dom";

function NotAllowed() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="notallowed-container">
            <div className="notallowed-card">
                <h1>Access Denied!</h1>

                <h2>
                    Sorry, {user?.name || "Student"}.
                </h2>

                <p>
                    You are not allowed to access the Admin Profile.
                </p>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>
    );
}

export default NotAllowed;

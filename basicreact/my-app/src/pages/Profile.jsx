
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await axios.get(
                    "http://localhost:5000/api/users/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setProfile(response.data);

            } catch (err) {
    console.log("ERROR STATUS:", err.response?.status);
    console.log("ERROR DATA:", err.response?.data);
    console.log("ERROR MESSAGE:", err.message);

    setError(
        `Status: ${err.response?.status || "No response"} - ${
            err.response?.data?.message || err.message
        }`
    );
}
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (error) {
        return <h2>{error}</h2>;
    }

    if (!profile) {
        return <h2>Loading profile...</h2>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h1>Welcome, {profile.user.name}!</h1>

                <p className="subtitle">
                    Admin Profile Dashboard
                </p>

                <div className="profile-details">
                    <p>
                        <strong>Name:</strong> {profile.user.name}
                    </p>

                    <p>
                        <strong>Email:</strong> {profile.user.email}
                    </p>

                    <p>
                        <strong>Role:</strong> {profile.user.role}
                    </p>
                </div>

                <h3>{profile.message}</h3>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Profile;

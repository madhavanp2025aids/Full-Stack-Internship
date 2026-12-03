
import React, { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    // Get all students
    const getUsers = async () => {
        try {
            const response = await API.get("/");
            setUsers(response.data);
        } catch (error) {
            console.log(error);
            alert("Failed to fetch students");
        }
    };

    // Load students when page opens
    useEffect(() => {
        getUsers();
    }, []);

    // Delete student
    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await API.delete("/" + id, {
                headers: {
                    "x-user-role": "Admin"
                }
            });

            alert("Student deleted successfully!");

            getUsers();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    return (

        <div className="p-6">

            {/* Heading */}
            <h1 className="text-3xl font-bold mb-5 text-blue-900">
                Student Management System
            </h1>

            {/* Add Student Button */}
            <button
                onClick={() => navigate("/add")}
                className="bg-blue-600 text-white px-5 py-2 rounded mb-6"
            >
                + Add Student
            </button>

            {/* Student List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {users.map((user) => (

                    <div
                        key={user._id}
                        className="border rounded-lg p-5 shadow-md"
                    >

                        {/* Profile Image */}
                        <img
                            src={
                                user.image ||
                                "https://placehold.co/150x150?text=No+Image"
                            }
                            alt={user.name}
                            className="w-28 h-28 rounded-full object-cover mb-4"
                        />

                        {/* Student Details */}
                        <h2 className="text-xl font-bold mb-2">
                            {user.name}
                        </h2>

                        <p className="mb-2">
                            Age: {user.age}
                        </p>

                        <p className="mb-2">
                            Email: {user.email}
                        </p>

                        <p className="mb-4">
                            Role: {user.role}
                        </p>

                        {/* Edit and Delete Buttons */}
                        <div className="flex gap-3 mt-4">

                            <button
                                onClick={() => navigate("/edit/" + user._id)}
                                className="bg-green-600 text-white px-4 py-2 rounded"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => deleteUser(user._id)}
                                className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {/* No Students */}
            {users.length === 0 && (
                <p className="text-gray-500 mt-5">
                    No students found.
                </p>
            )}

        </div>
    );
}

export default Home;

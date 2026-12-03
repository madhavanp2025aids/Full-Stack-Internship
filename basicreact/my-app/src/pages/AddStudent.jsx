
import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AddStudent() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("Common");
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("name", name);
        formData.append("age", age);
        formData.append("email", email);
        formData.append("role", role);

        if (image) {
            formData.append("image", image);
        }

        try {
            const response = await API.post("/", formData);

            alert("Student added successfully!");

            navigate("/");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Failed to add student");
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-10 p-6 border rounded-lg shadow">

            <h1 className="text-2xl font-bold mb-5">
                Add New Student
            </h1>

            <form onSubmit={handleSubmit}>

                <label>Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full border p-2 mb-4 rounded"
                    required
                />

                <label>Age</label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter age"
                    className="w-full border p-2 mb-4 rounded"
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full border p-2 mb-4 rounded"
                    required
                />

                <label>Role</label>
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full border p-2 mb-4 rounded"
                >
                    <option value="Common">Common</option>
                    <option value="Admin">Admin</option>
                </select>

                <label>Profile Image</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="w-full border p-2 mb-4 rounded"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded"
                >
                    Add Student
                </button>

            </form>

        </div>
    );
}

export default AddStudent;

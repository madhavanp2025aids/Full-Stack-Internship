
import React, { useState, useEffect } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";

function EditStudent() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("Common");
    const [image, setImage] = useState(null);

    // Get existing student details
    const getStudent = async () => {
        try {
            const response = await API.get("/" + id);

            setName(response.data.name);
            setAge(response.data.age);
            setEmail(response.data.email);
            setRole(response.data.role);

        } catch (error) {
            console.log(error);
            alert("Failed to fetch student");
        }
    };

    useEffect(() => {
        getStudent();
    }, [id]);

    // Update student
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
            await API.put("/" + id, formData);

            alert("Student updated successfully!");

            navigate("/");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Update failed");
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-10 p-6 border rounded-lg shadow">

            <h1 className="text-2xl font-bold mb-5">
                Edit Student
            </h1>

            <form onSubmit={handleSubmit}>

                <label>Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border p-2 mb-4 rounded"
                    required
                />

                <label>Age</label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full border p-2 mb-4 rounded"
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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

                <label>Choose New Profile Image</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="w-full border p-2 mb-4 rounded"
                />

                <button
                    type="submit"
                    className="bg-green-600 text-white px-5 py-2 rounded"
                >
                    Update Student
                </button>

            </form>

        </div>
    );
}

export default EditStudent;

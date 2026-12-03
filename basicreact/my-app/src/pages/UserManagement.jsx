
import { useState, useEffect } from "react";
import api from "../api";
import "./UserManagement.css";

function UserManagement() {

    // Form data
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [role, setRole] = useState("student");

    // Store all users
    const [users, setUsers] = useState([]);

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const response = await api.get("/users");
            setUsers(response.data);
        } catch (error) {
            console.log("Error fetching users:", error);
        }
    };

    // Load users when page opens
    useEffect(() => {
        fetchUsers();
    }, []);

    // Create user
    const createUser = async (e) => {
        e.preventDefault();

        try {
            const userData = {
                name,
                email,
                age: Number(age),
                role
            };

            await api.post("/users", userData);

            alert("User created successfully!");

            // Clear form
            setName("");
            setEmail("");
            setAge("");
            setRole("student");

            // Refresh user list
            fetchUsers();

        } catch (error) {
            console.log("Error creating user:", error);
            alert(error.response?.data?.message || "Failed to create user");
        }
    };

    // Delete user
    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/users/${id}`);

            alert("User deleted successfully!");

            fetchUsers();

        } catch (error) {
            console.log("Error deleting user:", error);
        }
    };

    return (
        <div className="user-page">

            <h1>User Management System</h1>

            {/* Add User Form */}
            <div className="user-form-container">

                <h2>Add New User</h2>

                <form onSubmit={createUser}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Age</label>
                    <input
                        type="number"
                        placeholder="Enter age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        min="1"
                        required
                    />

                    <label>Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="student">Student</option>
                    </select>

                    <button type="submit">
                        Create User
                    </button>

                </form>

            </div>

            {/* Display Users */}
            <div className="user-list-container">

                <h2>All Users</h2>

                {users.length === 0 ? (
                    <p>No users found.</p>
                ) : (

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Age</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.map((user) => (

                                <tr key={user.id}>

                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.age}</td>
                                    <td>{user.role}</td>

                                    <td>
                                        <button
                                            className="delete-button"
                                            onClick={() => deleteUser(user.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

        </div>
    );
}

export default UserManagement;

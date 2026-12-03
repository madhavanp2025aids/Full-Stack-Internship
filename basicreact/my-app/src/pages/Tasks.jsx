
import { useState, useEffect } from "react";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchTasks() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/todos"
                );

                const data = await response.json();

                setTasks(data);
            }
            catch (error) {
                console.log(error);
            }
            finally {
                setLoading(false);
            }
        }

        fetchTasks();

    }, []);

    if (loading) {
        return <h2>Loading tasks...</h2>;
    }

    return (
        <div>
            <h1>My Tasks</h1>
            <p>Tasks fetched from JSONPlaceholder API</p>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Task Title</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => (
                        <tr key={task.id}>
                            <td>{task.id}</td>
                            <td>{task.title}</td>
                            <td>
                                <span className={
                                    task.completed ? "completed" : "pending"
                                }>
                                    {task.completed ? "Completed" : "Pending"}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Tasks;

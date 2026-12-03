function Tasklist(){
    const tasks = [
        {
            id:1,
            name:"title1",
            description:"description1",
            age: 20,
        },
        {
            id:2,
            name:"title2",
            description:"description2",
            age: 30,
        },
        {
            id:3,
            name:"title3",
            description:"description3",
            age: 40,
        }
    ]
    return (
        <div>
            <h2>Task List</h2>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <h3>{task.name}</h3>
                        <p>{task.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default Tasklist
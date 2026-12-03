import { BarChart3, Bell, CheckCircle2, ClipboardList, Home, Plus, Settings, Users } from 'lucide-react'

const tasks = [
  { title: 'Update the homepage', project: 'Website', status: 'In progress' },
  { title: 'Review campaign results', project: 'Marketing', status: 'To do' },
  { title: 'Prepare product launch', project: 'Product', status: 'Done' },
]

function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">Admin Dashboard</h2>
        <p className="sidebar-title">MENU</p>
        <a className="nav-link active" href="#"><Home size={18} /> Overview</a>
        <a className="nav-link" href="#"><ClipboardList size={18} /> My tasks</a>
        <a className="nav-link" href="#"><BarChart3 size={18} /> Projects</a>
        <a className="nav-link" href="#"><Users size={18} /> Team</a>
        <a className="nav-link settings-link" href="#"><Settings size={18} /> Settings</a>
      </aside>

      <main className="main-content">
        <header className="navbar">
          <span>Workspace / Overview</span>
          <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
        </header>

        <section className="page">
          <div className="page-heading">
            <div><h1>Good morning, Madhan</h1><p>Here’s what’s happening today.</p></div>
            <button className="add-button"><Plus size={17} /> New task</button>
          </div>

          <div className="stats">
            <article className="card"><p>Total tasks</p><strong>24</strong></article>
            <article className="card"><p>In progress</p><strong>8</strong></article>
            <article className="card"><p>Completed</p><strong>16</strong></article>
          </div>

          <section className="card task-card">
            <h2>Recent tasks</h2>
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.title}>
                  <CheckCircle2 size={18} />
                  <span className="task-title">{task.title}<small>{task.project}</small></span>
                  <span className={`task-status ${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span>
                </li>
              ))}
            </ul>
          </section>
        </section>
      </main>
    </div>
  )
}

export default Dashboard
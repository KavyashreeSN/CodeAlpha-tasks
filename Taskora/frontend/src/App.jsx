import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

function App() {
  const [session, setSession] = useState(() => JSON.parse(localStorage.getItem('task-session') || 'null'))
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [selectedTask, setSelectedTask] = useState(null)
  const [modal, setModal] = useState(null)
  const [loading, setLoading] = useState(Boolean(session))
  const [message, setMessage] = useState(null)

  const logout = () => {
    localStorage.removeItem('task-session')
    setSession(null)
    setTasks([])
    setLoading(false)
  }

  useEffect(() => {
    if (!session?.token) return
    let active = true
    request('/tasks', { headers: { Authorization: `Bearer ${session.token}` } })
      .then((data) => { if (active) setTasks(data) })
      .catch((error) => {
        if (!active) return
        if (error.message.toLowerCase().includes('token')) logout()
        else setMessage({ type: 'error', text: error.message })
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [session])

  const saveSession = (data) => {
    localStorage.setItem('task-session', JSON.stringify(data))
    setLoading(true)
    setSession(data)
  }

  if (!session) return <AuthScreen onAuthenticated={saveSession} />

  const counts = {
    total: tasks.length,
    pending: tasks.filter((task) => task.status === 'Pending').length,
    completed: tasks.filter((task) => task.status === 'Completed').length,
    high: tasks.filter((task) => task.priority === 'High').length,
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Pending') return task.status === 'Pending'
    if (filter === 'Completed') return task.status === 'Completed'
    if (filter === 'High Priority') return task.priority === 'High'
    return true
  })

  const handleSaved = (savedTask, type) => {
    setTasks((current) => type === 'create' ? [savedTask, ...current] : current.map((task) => task._id === savedTask._id ? savedTask : task))
    setModal(null)
    setSelectedTask(savedTask)
    setMessage({ type: 'success', text: type === 'create' ? 'Task created' : 'Task updated' })
  }

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete “${task.title}”? This cannot be undone.`)) return
    try {
      await request(`/tasks/${task._id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${session.token}` } })
      setTasks((current) => current.filter((item) => item._id !== task._id))
      setSelectedTask(null)
      setMessage({ type: 'success', text: 'Task deleted' })
    } catch (error) { setMessage({ type: 'error', text: error.message }) }
  }

  const toggleTask = async (task) => {
    try {
      const updated = await request(`/tasks/${task._id}`, {
        method: 'PUT', headers: { Authorization: `Bearer ${session.token}` },
        body: JSON.stringify({ title: task.title, description: task.description, dueDate: task.dueDate, priority: task.priority, status: task.status === 'Completed' ? 'Pending' : 'Completed' }),
      })
      setTasks((current) => current.map((item) => item._id === updated._id ? updated : item))
      if (selectedTask?._id === updated._id) setSelectedTask(updated)
    } catch (error) { setMessage({ type: 'error', text: error.message }) }
  }

  return <div className="app-shell">
    <Navbar user={session.user} onLogout={logout} onNewTask={() => setModal({ type: 'create', task: null })} />
    <main className="main-content">
      {message && <div className={`toast ${message.type}`} role="alert"><span>{message.type === 'success' ? '✓' : '!'}</span>{message.text}<button onClick={() => setMessage(null)} aria-label="Dismiss">×</button></div>}
      <header className="page-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Good to see you, {session.user.name.split(' ')[0]}.</h1><p className="muted">Keep the important things moving.</p></div><button className="primary-button" onClick={() => setModal({ type: 'create', task: null })}><span>＋</span> New task</button></header>
      <section className="stats-grid" aria-label="Task summary"><Stat label="Total tasks" value={counts.total} accent="ink" /><Stat label="In progress" value={counts.pending} accent="amber" /><Stat label="Completed" value={counts.completed} accent="green" /><Stat label="High priority" value={counts.high} accent="coral" /></section>
      <section className="tasks-section"><div className="section-heading"><div><p className="eyebrow">TASK BOARD</p><h2>All your tasks</h2></div><span className="task-count">{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'}</span></div><div className="filter-row" role="tablist">{['All', 'Pending', 'Completed', 'High Priority'].map((item) => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</button>)}</div>{loading ? <div className="empty-state"><div className="spinner" /><p>Loading your tasks...</p></div> : visibleTasks.length === 0 ? <EmptyState onNewTask={() => setModal({ type: 'create', task: null })} hasTasks={tasks.length > 0} /> : <div className="task-list">{visibleTasks.map((task) => <TaskCard key={task._id} task={task} onToggle={toggleTask} onSelect={setSelectedTask} />)}</div>}</section>
    </main>
    {selectedTask && <TaskDetails task={selectedTask} onClose={() => setSelectedTask(null)} onEdit={() => setModal({ type: 'edit', task: selectedTask })} onDelete={() => handleDelete(selectedTask)} onToggle={() => toggleTask(selectedTask)} />}
    {modal && <TaskModal mode={modal.type} task={modal.task} token={session.token} onClose={() => setModal(null)} onSaved={handleSaved} />}
  </div>
}

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const submit = async (event) => {
    event.preventDefault(); setError('')
    if (mode === 'register' && !form.name.trim()) return setError('Please enter your name')
    if (!form.email.includes('@')) return setError('Please enter a valid email')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    try { onAuthenticated(await request(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(form) })) } catch (err) { setError(err.message) } finally { setLoading(false) }
  }
  return <div className="auth-page"><div className="auth-art"><div className="brand-mark">T<span>.</span></div><div className="art-copy"><p className="eyebrow">A CLEARER WAY TO WORK</p><h1>Make space for<br /><em>meaningful work.</em></h1><p>One calm place for everything you want to get done.</p></div><div className="art-note">“The secret of getting ahead is getting started.”<small>— Mark Twain</small></div></div><div className="auth-panel"><div className="auth-header"><div className="brand-mark dark">T<span>.</span></div><span>{mode === 'login' ? 'New here?' : 'Already have an account?'} <button className="text-button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}>{mode === 'login' ? 'Create account' : 'Sign in'}</button></span></div><div className="auth-form-wrap"><p className="eyebrow">{mode === 'login' ? 'WELCOME BACK' : 'GET STARTED'}</p><h2>{mode === 'login' ? 'Sign in to your space' : 'Create your account'}</h2><p className="muted">{mode === 'login' ? 'Pick up right where you left off.' : 'A small step toward a more focused day.'}</p><form onSubmit={submit}>{mode === 'register' && <label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" /></label>}<label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" /></label>{error && <p className="form-error">{error}</p>}<button className="primary-button full" disabled={loading}>{loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'} <span>→</span></button></form></div><p className="auth-footer">Private by design · Your tasks stay yours</p></div></div>
}

function Navbar({ user, onLogout, onNewTask }) { return <nav className="navbar"><div className="nav-inner"><div className="brand-mark dark">T<span>.</span></div><div className="nav-actions"><button className="nav-new" onClick={onNewTask}>＋ <span>New task</span></button><div className="avatar">{user.name.charAt(0).toUpperCase()}</div><div className="user-menu"><strong>{user.name}</strong><button onClick={onLogout}>Log out</button></div></div></div></nav> }
function Stat({ label, value, accent }) { return <div className={`stat-card ${accent}`}><div className="stat-top"><span className="stat-label">{label}</span><span className="stat-dot" /></div><strong>{value}</strong><p>{label === 'Total tasks' ? 'Across your workspace' : label === 'In progress' ? 'Still on your plate' : label === 'Completed' ? 'Nice work, keep going' : 'Needs your attention'}</p></div> }
function EmptyState({ onNewTask, hasTasks }) { return <div className="empty-state"><div className="empty-icon">○</div><h3>{hasTasks ? 'Nothing matches this filter' : 'Your board is clear'}</h3><p>{hasTasks ? 'Try another view to find what you need.' : 'Start with one small, meaningful task.'}</p>{!hasTasks && <button className="secondary-button" onClick={onNewTask}>Create your first task</button>}</div> }
function TaskCard({ task, onToggle, onSelect }) { return <article className={`task-card ${task.status === 'Completed' ? 'is-done' : ''}`}><button className={`check ${task.status === 'Completed' ? 'checked' : ''}`} onClick={() => onToggle(task)} aria-label={`Mark ${task.title} ${task.status === 'Completed' ? 'pending' : 'completed'}`}>{task.status === 'Completed' && '✓'}</button><button className="task-main" onClick={() => onSelect(task)}><div className="task-title-row"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div><p>{task.description || 'No description added.'}</p><div className="task-meta"><span>◷ Due {formatDate(task.dueDate)}</span><span className="status-text">{task.status}</span></div></button></article> }
function TaskDetails({ task, onClose, onEdit, onDelete, onToggle }) { return <div className="drawer-backdrop" onClick={onClose}><aside className="details-drawer" onClick={(e) => e.stopPropagation()}><button className="close-button" onClick={onClose}>×</button><p className="eyebrow">TASK DETAILS</p><div className="detail-title"><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority} priority</span><h2>{task.title}</h2></div><div className="detail-status"><span className={`check large ${task.status === 'Completed' ? 'checked' : ''}`}>{task.status === 'Completed' && '✓'}</span><div><strong>{task.status}</strong><p>Updated {formatDate(task.updatedAt)}</p></div></div><div className="detail-block"><p className="eyebrow">DESCRIPTION</p><p>{task.description || 'No description added.'}</p></div><div className="detail-block"><p className="eyebrow">DUE DATE</p><p>{formatDate(task.dueDate)}</p></div><div className="drawer-actions"><button className="secondary-button" onClick={onToggle}>{task.status === 'Completed' ? 'Mark pending' : 'Mark complete'}</button><button className="secondary-button" onClick={onEdit}>Edit task</button><button className="danger-button" onClick={onDelete}>Delete</button></div></aside></div> }
function TaskModal({ mode, task, token, onClose, onSaved }) { const [form, setForm] = useState(task ? { title: task.title, description: task.description, priority: task.priority, dueDate: task.dueDate.slice(0, 10), status: task.status } : { title: '', description: '', priority: 'Medium', dueDate: '', status: 'Pending' }); const [error, setError] = useState(''); const [saving, setSaving] = useState(false); const submit = async (event) => { event.preventDefault(); if (!form.title.trim() || !form.dueDate) return setError('Title and due date are required'); setSaving(true); try { const saved = await request(mode === 'create' ? '/tasks' : `/tasks/${task._id}`, { method: mode === 'create' ? 'POST' : 'PUT', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(form) }); onSaved(saved, mode) } catch (err) { setError(err.message) } finally { setSaving(false) } }; return <div className="modal-backdrop" onClick={onClose}><div className="task-modal" onClick={(e) => e.stopPropagation()}><div className="modal-header"><div><p className="eyebrow">{mode === 'create' ? 'NEW TASK' : 'EDIT TASK'}</p><h2>{mode === 'create' ? 'What needs doing?' : 'Refine your task'}</h2></div><button className="close-button" onClick={onClose}>×</button></div><form onSubmit={submit}><label>Title<input autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Prepare project brief" /></label><label>Description<span className="optional">Optional</span><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Add a little context..." rows="4" /></label><div className="form-grid"><label>Priority<select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Due date<input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></label></div>{mode === 'edit' && <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Pending</option><option>Completed</option></select></label>}{error && <p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? 'Saving...' : mode === 'create' ? 'Create task' : 'Save changes'}</button></div></form></div></div> }
function formatDate(date) { return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date)) }

export default App

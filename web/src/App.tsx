import { useEffect, useState } from "react";
import { api, type Task } from "./api.js";

export function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      setTasks(await api.list());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    try {
      await api.create(value);
      setTitle("");
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add task");
    }
  }

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="app">
      <header>
        <h1>Task Manager</h1>
        <p className="subtitle">
          {loading ? "Loading…" : `${remaining} of ${tasks.length} remaining`}
        </p>
      </header>

      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="New task title"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "task done" : "task"}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={async () => {
                  await api.toggle(task.id, !task.done);
                  await refresh();
                }}
              />
              <span>{task.title}</span>
            </label>
            <button
              className="delete"
              aria-label={`Delete ${task.title}`}
              onClick={async () => {
                await api.remove(task.id);
                await refresh();
              }}
            >
              ×
            </button>
          </li>
        ))}
        {!loading && tasks.length === 0 && (
          <li className="empty">No tasks yet — add your first one above.</li>
        )}
      </ul>
    </main>
  );
}

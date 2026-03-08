import { useState } from "react";
import { assignees } from "../data/seed";

const TaskForm = ({ onCreateTask }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    assignee: assignees[0],
    tags: "",
  });

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.dueDate) {
      return;
    }

    onCreateTask({
      id: `TASK-${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate,
      assignee: form.assignee,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      status: "todo",
      createdAt: new Date().toISOString(),
    });

    setForm({
      title: "",
      description: "",
      priority: "Medium",
      dueDate: "",
      assignee: assignees[0],
      tags: "",
    });
  };

  return (
    <section className="panel form-panel">
      <h2>Create Task</h2>
      <form onSubmit={submit} className="task-form">
        <input
          placeholder="Task title"
          value={form.title}
          onChange={(event) => update("title", event.target.value)}
          required
        />

        <textarea
          placeholder="Task description"
          value={form.description}
          onChange={(event) => update("description", event.target.value)}
          rows={3}
        />

        <div className="form-grid">
          <label>
            Priority
            <select value={form.priority} onChange={(event) => update("priority", event.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>

          <label>
            Due Date
            <input
              type="date"
              value={form.dueDate}
              onChange={(event) => update("dueDate", event.target.value)}
              required
            />
          </label>

          <label>
            Assignee
            <select value={form.assignee} onChange={(event) => update("assignee", event.target.value)}>
              {assignees.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>

        <input
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(event) => update("tags", event.target.value)}
        />

        <button className="primary-btn" type="submit">
          Add Task
        </button>
      </form>
    </section>
  );
};

export default TaskForm;
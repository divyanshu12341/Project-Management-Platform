const TaskCard = ({ task, onDeleteTask }) => {
  const priorityClass = task.priority.toLowerCase();

  return (
    <article
      className="task-card"
      draggable
      onDragStart={(event) => event.dataTransfer.setData("taskId", task.id)}
    >
      <div className="task-top">
        <p className="task-id">{task.id}</p>
        <button className="icon-btn" onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
      <h4>{task.title}</h4>
      <p className="task-desc">{task.description || "No details added."}</p>

      <div className="task-meta">
        <span className={`pill priority-${priorityClass}`}>{task.priority}</span>
        <span className="pill neutral">{task.assignee}</span>
        <span className="pill neutral">Due: {task.dueDate}</span>
      </div>

      {!!task.tags.length && (
        <div className="tags-row">
          {task.tags.map((tag) => (
            <span key={`${task.id}-${tag}`} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};

export default TaskCard;

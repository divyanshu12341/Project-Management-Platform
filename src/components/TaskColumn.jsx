import TaskCard from "./TaskCard";

const TaskColumn = ({ column, tasks, onMoveTask, onDeleteTask }) => {
  const handleDrop = (event) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData("taskId");
    if (taskId) {
      onMoveTask(taskId, column.id);
    }
  };

  return (
    <div className="task-column" onDragOver={(event) => event.preventDefault()} onDrop={handleDrop}>
      <div className="column-head">
        <h3>{column.title}</h3>
        <span>{tasks.length}</span>
      </div>

      <div className="column-body">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDeleteTask={onDeleteTask} />
        ))}
        {!tasks.length && <p className="empty">Drop tasks here</p>}
      </div>
    </div>
  );
};

export default TaskColumn;

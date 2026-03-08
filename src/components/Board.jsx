import TaskColumn from "./TaskColumn";

const columns = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "blocked", title: "Blocked" },
  { id: "done", title: "Done" },
];

const Board = ({ tasks, onMoveTask, onDeleteTask }) => {
  return (
    <section className="panel board-panel">
      <h2>Sprint Board</h2>
      <div className="board-grid">
        {columns.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </section>
  );
};

export default Board;

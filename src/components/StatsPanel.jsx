const StatsPanel = ({ stats, tasks }) => {
  const highPriorityRatio = stats.total ? Math.round((stats.high / stats.total) * 100) : 0;

  return (
    <section className="panel stats-panel">
      <h2>Sprint Analytics</h2>
      <div className="stat-grid">
        <div className="stat-card">
          <p>Total Tasks</p>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-card">
          <p>Completion Rate</p>
          <strong>{stats.completionRate}%</strong>
        </div>
        <div className="stat-card">
          <p>Blocked</p>
          <strong>{stats.blocked}</strong>
        </div>
        <div className="stat-card warning">
          <p>Overdue</p>
          <strong>{stats.overdue}</strong>
        </div>
      </div>

      <div className="progress-wrap">
        <p>High Priority Load: {highPriorityRatio}%</p>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${highPriorityRatio}%` }} />
        </div>
      </div>

      <div className="mini-list">
        <h3>Next 3 Deadlines</h3>
        {tasks
          .slice()
          .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
          .slice(0, 3)
          .map((task) => (
            <p key={task.id}>
              {task.title} <span>{task.dueDate}</span>
            </p>
          ))}
      </div>
    </section>
  );
};

export default StatsPanel;

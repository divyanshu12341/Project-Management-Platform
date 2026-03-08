const formatTime = (timestamp) => {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  }).format(new Date(timestamp));
};

const ActivityLog = ({ items }) => {
  return (
    <section className="panel activity-panel">
      <h2>Activity</h2>
      <div className="activity-list">
        {!items.length && <p className="empty">No activity yet.</p>}
        {items.map((item) => (
          <article key={item.id} className="activity-item">
            <p>{item.text}</p>
            <span>{formatTime(item.timestamp)}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ActivityLog;
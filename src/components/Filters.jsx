import { assignees } from "../data/seed";

const Filters = ({ filters, onChange }) => {
  return (
    <section className="panel filters-panel">
      <h2>Filters</h2>
      <div className="filters-row">
        <input
          placeholder="Search title, description, or tags"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />

        <select
          value={filters.priority}
          onChange={(event) => onChange({ ...filters, priority: event.target.value })}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          value={filters.assignee}
          onChange={(event) => onChange({ ...filters, assignee: event.target.value })}
        >
          <option>All</option>
          {assignees.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
    </section>
  );
};

export default Filters;

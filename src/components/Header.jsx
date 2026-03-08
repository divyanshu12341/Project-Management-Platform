const Header = ({
  theme,
  onThemeChange,
  isDarkMode,
  onToggleDarkMode,
  viewMode,
  onToggleViewMode,
  onClearDone,
  totalTasks,
}) => {
  return (
    <header className="header">
      <div>
        <p className="eyebrow">ProjectPilot</p>
        <h1>ProjectPilot Dashboard</h1>
        <p className="subtitle">A team-focused sprint planner with analytics and drag-and-drop workflow.</p>
      </div>

      <div className="header-controls">
        <label className="select-wrap">
          Theme
          <select value={theme} onChange={(event) => onThemeChange(event.target.value)}>
            <option value="sunrise">Sunrise</option>
            <option value="ocean">Ocean</option>
            <option value="forest">Forest</option>
            <option value="ruby">Ruby</option>
            <option value="sand">Sand</option>
            <option value="mint">Mint</option>
            <option value="slate">Slate</option>
            <option value="coral">Coral</option>
            <option value="indigo">Indigo</option>
            <option value="sunset">Sunset</option>
            <option value="copper">Copper</option>
            <option value="lagoon">Lagoon</option>
          </select>
        </label>

        <button className="secondary-btn" onClick={onToggleDarkMode}>
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <button className="secondary-btn" onClick={onToggleViewMode}>
          {viewMode === "board" ? "Canvas Mode" : "Board Mode"}
        </button>

        <button className="secondary-btn" onClick={onClearDone}>Clear Completed</button>
        <div className="badge">{totalTasks} tasks</div>
      </div>
    </header>
  );
};

export default Header;
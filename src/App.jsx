import { useMemo, useState, useEffect } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import Filters from "./components/Filters";
import Board from "./components/Board";
import CanvasBoard from "./components/CanvasBoard";
import StatsPanel from "./components/StatsPanel";
import ActivityLog from "./components/ActivityLog";
import { initialTasks, defaultActivity } from "./data/seed";
import { keys, loadData, saveData } from "./utils/storage";

const statusOrder = ["todo", "inprogress", "blocked", "done"];

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

const App = () => {
  const [tasks, setTasks] = useState(() => loadData(keys.tasks, initialTasks));
  const [activity, setActivity] = useState(() => loadData(keys.activity, defaultActivity));
  const [theme, setTheme] = useState("sunrise");
  const [isDarkMode, setIsDarkMode] = useState(() => loadData(keys.darkMode, false));
  const [viewMode, setViewMode] = useState(() => loadData(keys.viewMode, "board"));
  const [filters, setFilters] = useState({ search: "", priority: "All", assignee: "All" });

  useEffect(() => {
    saveData(keys.tasks, tasks);
  }, [tasks]);

  useEffect(() => {
    saveData(keys.activity, activity);
  }, [activity]);

  useEffect(() => {
    saveData(keys.darkMode, isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    saveData(keys.viewMode, viewMode);
  }, [viewMode]);

  const addActivity = (text) => {
    const item = {
      id: `ACT-${Date.now()}`,
      text,
      timestamp: new Date().toISOString(),
    };
    setActivity((prev) => [item, ...prev].slice(0, 20));
  };

  const createTask = (task) => {
    setTasks((prev) => [task, ...prev]);
    addActivity(`Task created: ${task.title} (${task.id})`);
  };

  const moveTask = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task))
    );

    const changedTask = tasks.find((task) => task.id === taskId);
    if (changedTask && changedTask.status !== newStatus) {
      addActivity(`Task moved: ${changedTask.title} -> ${newStatus.toUpperCase()}`);
    }
  };

  const deleteTask = (taskId) => {
    const taskToDelete = tasks.find((task) => task.id === taskId);
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    if (taskToDelete) {
      addActivity(`Task removed: ${taskToDelete.title}`);
    }
  };

  const clearDoneTasks = () => {
    const doneCount = tasks.filter((task) => task.status === "done").length;
    if (!doneCount) {
      return;
    }
    setTasks((prev) => prev.filter((task) => task.status !== "done"));
    addActivity(`Cleared ${doneCount} completed task(s).`);
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const searchText = `${task.title} ${task.description} ${task.tags.join(" ")}`.toLowerCase();
        const searchMatch = searchText.includes(filters.search.toLowerCase());
        const priorityMatch = filters.priority === "All" || task.priority === filters.priority;
        const assigneeMatch = filters.assignee === "All" || task.assignee === filters.assignee;
        return searchMatch && priorityMatch && assigneeMatch;
      })
      .sort((a, b) => {
        const statusCompare = statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
        if (statusCompare !== 0) {
          return statusCompare;
        }
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
  }, [filters, tasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.status === "done").length;
    const blocked = tasks.filter((task) => task.status === "blocked").length;
    const high = tasks.filter((task) => task.priority === "High").length;
    const overdue = tasks.filter(
      (task) => task.status !== "done" && new Date(task.dueDate) < new Date() && !sameDay(task.dueDate, Date.now())
    ).length;

    return {
      total,
      done,
      blocked,
      high,
      overdue,
      completionRate: total ? Math.round((done / total) * 100) : 0,
    };
  }, [tasks]);

  return (
    <div className={`app theme-${theme} ${isDarkMode ? "dark-mode" : ""}`}>
      <Header
        theme={theme}
        onThemeChange={setTheme}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode((prev) => (prev === "board" ? "canvas" : "board"))}
        onClearDone={clearDoneTasks}
        totalTasks={tasks.length}
      />

      <main className="container">
        <section className="top-grid">
          <TaskForm onCreateTask={createTask} />
          <StatsPanel stats={stats} tasks={tasks} />
        </section>

        <section className="middle-grid">
          <Filters filters={filters} onChange={setFilters} />
        </section>

        <section className="bottom-grid">
          {viewMode === "board" ? (
            <Board tasks={filteredTasks} onMoveTask={moveTask} onDeleteTask={deleteTask} />
          ) : (
            <CanvasBoard tasks={filteredTasks} onMoveTask={moveTask} />
          )}
          <ActivityLog items={activity} />
        </section>
      </main>
    </div>
  );
};

export default App;
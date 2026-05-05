import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import CalendarPage from "./pages/CalendarPage";
import Analytics from "./pages/Analytics";
import Pomodoro from "./components/Pomodoro";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [page, setPage] = useState("Dashboard");

  const renderPage = () => {
    switch (page) {
      case "Dashboard":
        return <Dashboard />;
      case "Tasks":
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card">
              <h2 className="text-lg font-semibold mb-2 text-primary">Add Task</h2>
              <TaskForm />
            </div>

            <div className="glass-card">
              <h2 className="text-lg font-semibold mb-2 text-primary">Task List</h2>
              <TaskList />
            </div>
          </div>
        );

      case "Calendar":
        return (
          <div className="glass-card">
            <CalendarPage />
          </div>
        );

      case "Analytics":
        return (
          <div className="glass-card">
            <Analytics />
          </div>
        );

      case "Focus":
        return (
          <div className="glass-card">
            <Pomodoro />
          </div>
        );

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-bg flex">

      {/* SIDEBAR */}
      <div className="sidebar">
        <Sidebar setPage={setPage} page={page} />
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">
            Smart Study Planner
          </h1>

          <ThemeToggle />
        </div>

        {/* PAGE CONTENT */}
        {renderPage()}

      </div>
    </div>
  );
}

export default App;
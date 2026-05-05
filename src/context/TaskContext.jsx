import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  const [studyTime, setStudyTime] = useState(
    JSON.parse(localStorage.getItem("studyTime")) || 0
  );

  const [streak, setStreak] = useState(
    JSON.parse(localStorage.getItem("streak")) || 0
  );

  const [xp, setXp] = useState(
    JSON.parse(localStorage.getItem("xp")) || 0
  );

  const [level, setLevel] = useState(
    JSON.parse(localStorage.getItem("level")) || 1
  );

  const [dailyStats, setDailyStats] = useState(
    JSON.parse(localStorage.getItem("dailyStats")) || []
  );

  const [badges, setBadges] = useState(
    JSON.parse(localStorage.getItem("badges")) || []
  );

  const [lastStudyDate, setLastStudyDate] = useState(
    localStorage.getItem("lastStudyDate") || null
  );

  // SAVE ALL
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("studyTime", JSON.stringify(studyTime));
    localStorage.setItem("streak", JSON.stringify(streak));
    localStorage.setItem("xp", JSON.stringify(xp));
    localStorage.setItem("level", JSON.stringify(level));
    localStorage.setItem("dailyStats", JSON.stringify(dailyStats));
    localStorage.setItem("badges", JSON.stringify(badges));
    localStorage.setItem("lastStudyDate", lastStudyDate);
  }, [tasks, studyTime, streak, xp, level, dailyStats, badges, lastStudyDate]);

  // TASKS
  const addTask = (task) => {
    setTasks([...tasks, { ...task, completed: false }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const clearAllTasks = () => setTasks([]);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // 🔥 MAIN LOGIC
  const addStudyTime = (minutes) => {
    setStudyTime((prev) => prev + minutes);

    const today = new Date().toLocaleDateString("en-US", {
      weekday: "short",
    });

    // DAILY GRAPH
    setDailyStats((prev) => {
      const existing = prev.find((d) => d.day === today);

      if (existing) {
        return prev.map((d) =>
          d.day === today
            ? { ...d, time: d.time + minutes }
            : d
        );
      } else {
        return [...prev, { day: today, time: minutes }];
      }
    });

    // XP + LEVEL
    const gainedXP = minutes * 10;

    setXp((prev) => {
      const newXP = prev + gainedXP;
      setLevel(Math.floor(newXP / 500) + 1);
      return newXP;
    });

    // STREAK
    const todayFull = new Date().toDateString();

    if (lastStudyDate !== todayFull) {
      if (
        lastStudyDate &&
        new Date(todayFull) - new Date(lastStudyDate) === 86400000
      ) {
        setStreak((prev) => prev + 1);
      } else {
        setStreak(1);
      }
      setLastStudyDate(todayFull);
    }

    // 🏆 BADGES
    setBadges((prev) => {
      let updated = [...prev];

      if (studyTime + minutes >= 60 && !prev.includes("1 Hour Focus")) {
        updated.push("1 Hour Focus");
      }

      if (streak >= 3 && !prev.includes("3 Day Streak")) {
        updated.push("3 Day Streak");
      }

      return updated;
    });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        clearAllTasks,
        toggleTask,
        studyTime,
        streak,
        xp,
        level,
        dailyStats,
        badges,
        addStudyTime,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => useContext(TaskContext);
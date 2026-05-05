import { useTask } from "../context/TaskContext";

export default function Dashboard() {
  const { tasks, studyTime, streak, xp, level, badges } = useTask();

  // 📊 TASK STATS
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  // ⚡ PRODUCTIVITY
  const productivity =
    tasks.length === 0
      ? 0
      : Math.round((completed / tasks.length) * 100);

  // 📈 LEVEL PROGRESS
  const progress = xp % 500;
  const progressPercent = (progress / 500) * 100;

  return (
    <div className="space-y-6">

      {/* 🔥 HEADER */}
      <h2 className="text-2xl font-bold flex items-center gap-2">
        📊 Smart Dashboard
      </h2>

      {/* 🔥 TOP CARDS */}
      <div className="grid md:grid-cols-5 gap-6">

        {/* 🔥 STREAK */}
        <div className="premium-card text-center">
          <p className="text-sm text-gray-700 dark:text-gray-300 dark:text-gray-400">
            🔥 Streak
          </p>
          <p className="text-3xl font-bold text-orange-500 mt-1">
            {streak}
          </p>
          <p className="text-xs text-gray-400">Days</p>
        </div>

        {/* ⏱️ STUDY TIME */}
        <div className="premium-card text-center">
          <p className="text-sm text-gray-700 dark:text-gray-400" >
            ⏱ Study Time
          </p>
          <p className="text-3xl font-bold text-blue-500 mt-1">
            {studyTime}
          </p>
          <p className="text-xs text-gray-400">Minutes</p>
        </div>

        {/* 🎯 XP */}
        <div className="premium-card text-center">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            🎯 XP
          </p>
          <p className="text-3xl font-bold text-purple-500 mt-1">
            {xp}
          </p>
        </div>

        {/* 🧠 LEVEL */}
        <div className="premium-card text-center">
          <p className="text-sm text-gray-700 dark:text-gray-300 ">
            🧠 Level
          </p>
          <p className="text-3xl font-bold text-green-500 mt-1">
            {level}
          </p>
        </div>

        {/* ⚡ PRODUCTIVITY */}
        <div className="premium-card text-center">
          <p className="text-sm  text-gray-700 dark:text-gray-300">
            ⚡ Productivity
          </p>
          <p className="text-3xl font-bold text-yellow-500 mt-1">
            {productivity}%
          </p>
        </div>

      </div>

      {/* 🔥 LEVEL PROGRESS */}
      <div className="premium-card">
        <div className="flex justify-between mb-2">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Progress to next level
          </p>
          <p className="text-sm font-semibold">
            {progress} / 500 XP
          </p>
        </div>

        <div className="w-full bg-gray-300 dark:bg-gray-700 h-3 rounded-full overflow-hidden">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* 📋 TASK OVERVIEW */}
      <div className="premium-card">
        <h3 className="font-semibold mb-3">📋 Task Overview</h3>

        <div className="flex justify-between text-sm">
          <span className="text-green-500">
            ✔ Completed: {completed}
          </span>

          <span className="text-red-500">
            ❌ Pending: {pending}
          </span>
        </div>

        <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
          <div
            className="bg-green-500 h-2"
            style={{
              width:
                tasks.length === 0
                  ? "0%"
                  : `${(completed / tasks.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* 🏆 BADGES */}
      <div className="premium-card">
        <h3 className="font-semibold mb-2">🏆 Achievements</h3>

        {badges.length === 0 ? (
          <p className="text-gray-700 dark:text-gray-300">No badges yet</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {badges.map((b, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-yellow-400 text-black rounded-full text-sm"
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 🧠 SMART SUGGESTIONS */}
      <div className="premium-card">
        <h3 className="font-semibold mb-2">🧠 Smart Suggestions</h3>

        {pending > completed ? (
          <p>⚠️ You have too many pending tasks. Focus today.</p>
        ) : (
          <p>🔥 Great job! Keep going.</p>
        )}

        {streak === 0 && (
          <p className="mt-1">
            🚀 Start studying today to build your streak!
          </p>
        )}
      </div>

    </div>
  );
}
import { useTask } from "../context/TaskContext";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Analytics() {
  const { dailyStats } = useTask();

  // 🔥 FIX WEEK STRUCTURE
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const data = weekDays.map((day) => {
    const found = dailyStats.find((d) => d.day === day);
    return {
      day,
      time: found ? found.time : 0,
    };
  });

  // 📊 KPIs
  const totalTime = data.reduce((sum, d) => sum + d.time, 0);
  const avgTime = Math.round(totalTime / 7);

  const bestDay = data.reduce((max, d) =>
    d.time > max.time ? d : max,
    data[0]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >

      {/* HEADER */}
      <h2 className="text-2xl font-bold">📊 Analytics Dashboard</h2>

      {/* 🔥 KPI CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="premium-card cursor-pointer"
        >
          <p className="text-sm text-gray-700 dark:text-gray-300">⏱ Total Time</p>
          <h3 className="text-2xl font-bold text-blue-500">
            {totalTime} min
          </h3>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="premium-card cursor-pointer"
        >
          <p className="text-sm text-gray-700 dark:text-gray-300">📅 Avg / Day</p>
          <h3 className="text-2xl font-bold text-purple-500">
            {avgTime} min
          </h3>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="premium-card cursor-pointer"
        >
          <p className="text-sm text-gray-700 dark:text-gray-300">🔥 Best Day</p>
          <h3 className="text-2xl font-bold text-orange-500">
            {bestDay.day}
          </h3>
        </motion.div>

      </div>

      {/* 📈 CHART */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="premium-card"
      >
        <div className="flex justify-between mb-4">
          <h3 className="font-semibold text-lg">
            Weekly Study Trend
          </h3>
          <span className="text-sm text-gray-700 dark:text-gray-300">
            Last 7 Days
          </span>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>

              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

              <XAxis
                dataKey="day"
                tick={{ fill: "#6b7280", fontSize: 12 }}
              />

              <YAxis
                tick={{ fill: "#6b7280", fontSize: 12 }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#111827",
                  border: "none",
                  borderRadius: "10px",
                  color: "white",
                }}
              />

              <Area
                type="monotone"
                dataKey="time"
                stroke="#6366f1"
                fill="url(#gradient)"
                strokeWidth={3}
              />

              {/* GRADIENT */}
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>

            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* 🧠 INSIGHT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="premium-card"
      >
        <h3 className="font-semibold mb-2">🧠 Insight</h3>

        {totalTime === 0 ? (
          <p>🚀 Start focusing to see analytics</p>
        ) : avgTime < 30 ? (
          <p>⚠️ Your average is low. Try studying more consistently.</p>
        ) : (
          <p>🔥 Great consistency! Keep pushing your streak.</p>
        )}
      </motion.div>

    </motion.div>
  );
}
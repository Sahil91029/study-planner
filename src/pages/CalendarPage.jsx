import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useTask } from "../context/TaskContext";

export default function CalendarPage() {
  const [date, setDate] = useState(new Date());
  const { tasks, setSelectedDate } = useTask();

  const formatDate = (d) => d.toISOString().split("T")[0];

  const getTasksForDate = (dateStr) => {
    return tasks.filter((t) => t.deadline === dateStr);
  };

  return (
    <div className="p-4 w-full max-w-xl mx-auto space-y-4">

      {/* HEADER */}
      <h2 className="text-xl font-bold flex items-center gap-2">
        📅 Calendar
      </h2>

      {/* CALENDAR CARD */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">

        <Calendar
          value={date}
          onChange={(value) => {
            setDate(value);
            setSelectedDate(formatDate(value));
          }}
          className="custom-calendar w-full"

          tileContent={({ date, view }) => {
            if (view !== "month") return null;

            const dateStr = formatDate(date);
            const tasksForDay = getTasksForDate(dateStr);

            if (tasksForDay.length === 0) return null;

            return (
              <div className="relative flex justify-center group mt-1">

                {/* 🔴 DOT */}
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>

                {/* 🔥 TOOLTIP ABOVE */}
                <div className="
                  absolute -top-14 left-1/2 -translate-x-1/2
                  scale-95 opacity-0 
                  group-hover:opacity-100 group-hover:scale-100
                  transition-all duration-200 ease-out
                  backdrop-blur-md bg-white/90 dark:bg-gray-900/90
                  text-gray-800 dark:text-white
                  text-xs rounded-xl px-3 py-2 w-max max-w-[160px]
                  shadow-xl border border-gray-200 dark:border-gray-700
                  z-50
                ">

                  {/* Arrow */}
                  <div className="
                    absolute bottom-[-6px] left-1/2 -translate-x-1/2
                    w-3 h-3 bg-white dark:bg-gray-900 rotate-45
                    border-r border-b border-gray-200 dark:border-gray-700
                  "></div>

                  <p className="font-semibold mb-1 text-blue-500 text-center">
                    Tasks
                  </p>

                  {tasksForDay.map((task) => (
                    <p key={task.id} className="truncate text-center">
                      • {task.title}
                    </p>
                  ))}

                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
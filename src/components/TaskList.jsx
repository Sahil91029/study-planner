import { useTask } from "../context/TaskContext";
import { motion } from "framer-motion";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import { useState } from "react";

export default function TaskList() {
  const {
    tasks,
    toggleTask,
    deleteTask,
    setTasks,
    setSelectedTask,
  } = useTask();

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // 🔍 Filter + Search
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.priority === filter;

    return matchesSearch && matchesFilter;
  });

  const pendingTasks = filteredTasks.filter((t) => !t.completed);
  const completedTasks = filteredTasks.filter((t) => t.completed);

  // 📊 Progress
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percent =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  // ⚠️ Deadline warning
  const isDeadlineNear = (deadline) => {
    if (!deadline) return false;

    const today = new Date();
    const d = new Date(deadline);

    const diff = (d - today) / (1000 * 60 * 60 * 24);

    return diff <= 1 && diff >= 0;
  };

  // 🔁 Drag reorder
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(pendingTasks);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);

    const completedItems = tasks.filter((t) => t.completed);

    setTasks([...items, ...completedItems]);
  };

  return (
    <div className="p-4 space-y-6">

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 rounded border 
        bg-white dark:bg-gray-900 
        text-black dark:text-white
        placeholder-gray-500 dark:placeholder-gray-400"
      />

      {/* 🎯 FILTER */}
      <div className="flex gap-2 flex-wrap">
        {["All", "High", "Medium", "Low"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded transition ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 📊 PROGRESS */}
      <div>
        <p className="text-sm mb-1">
          Progress: {percent}% ({completed}/{total})
        </p>
        <div className="w-full bg-gray-300 rounded h-3">
          <div
            className="bg-green-500 h-3 rounded"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* ================= PENDING ================= */}
      <div>
        <h2 className="font-bold text-lg">📌 Pending Tasks</h2>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="pending">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-3"
              >
                {pendingTasks.length === 0 && (
                  <p className="text-sm opacity-70">
                    No pending tasks
                  </p>
                )}

                {pendingTasks.map((task, index) => (
                  <Draggable
                    key={task.id}
                    draggableId={task.id.toString()}
                    index={index}
                  >
                    {(provided) => (
                      <motion.div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow flex justify-between items-center"
                      >
                        {/* LEFT */}
                        <div className="flex items-center gap-3">

                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                            className="w-5 h-5"
                          />

                          <div>
                            <p className="font-semibold">
                              {task.title}
                            </p>

                            <p className="text-sm opacity-70">
                              {task.priority} • {task.deadline}
                            </p>

                            {/* ⏰ TIME */}
                            {task.startTime && task.endTime && (
                              <p className="text-sm text-blue-500">
                                ⏰ {task.startTime} - {task.endTime}
                              </p>
                            )}

                            {/* ⚠️ DEADLINE */}
                            {!task.completed &&
                              isDeadlineNear(task.deadline) && (
                                <p className="text-red-500 text-xs">
                                  ⚠️ Deadline is near!
                                </p>
                              )}

                            {/* 🔥 FOCUS BUTTON */}
                            <button
                              onClick={() =>
                                setSelectedTask(task.title)
                              }
                              className="text-blue-500 text-xs mt-1"
                            >
                              🎯 Focus
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-red-400 hover:text-red-600"
                        >
                          ✕
                        </button>
                      </motion.div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {/* ================= COMPLETED ================= */}
      <div>
        <h2 className="font-bold text-lg">✅ Completed Tasks</h2>

        <div className="space-y-3">
          {completedTasks.length === 0 && (
            <p className="text-sm opacity-70">
              No completed tasks
            </p>
          )}

          {completedTasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-green-100 dark:bg-green-900 p-4 rounded-xl shadow flex justify-between items-center"
            >
              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5"
                />

                <div>
                  <p className="line-through opacity-60">
                    {task.title}
                  </p>

                  <p className="text-sm">
                    {task.priority} • {task.deadline}
                  </p>

                  {task.startTime && task.endTime && (
                    <p className="text-sm text-blue-500">
                      ⏰ {task.startTime} - {task.endTime}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-400 hover:text-red-600"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
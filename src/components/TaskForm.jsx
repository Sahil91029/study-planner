import { useState, useEffect } from "react";
import { useTask } from "../context/TaskContext";

export default function TaskForm() {
  const { addTask, tasks, selectedDate } = useTask();

  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    deadline: "",
    startTime: "",
    endTime: "",
  });

  // 🔥 Auto-fill date when user clicks calendar
  useEffect(() => {
    if (selectedDate) {
      setFormData((prev) => ({
        ...prev,
        deadline: selectedDate,
      }));
    }
  }, [selectedDate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Prevent time overlap (optional but powerful)
  const isOverlap = (newTask) => {
    return tasks.some((t) => {
      if (!t.startTime || !t.endTime) return false;

      return (
        newTask.startTime < t.endTime &&
        newTask.endTime > t.startTime &&
        newTask.deadline === t.deadline
      );
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title) return;

    if (formData.startTime && formData.endTime) {
      if (formData.startTime >= formData.endTime) {
        alert("End time must be after start time");
        return;
      }

      if (isOverlap(formData)) {
        alert("Time overlaps with another task!");
        return;
      }
    }

    addTask({
      id: Date.now(),
      ...formData,
      completed: false,
    });

    // 🔄 Reset form (keep selected date)
    setFormData({
      title: "",
      priority: "Medium",
      deadline: selectedDate || "",
      startTime: "",
      endTime: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow space-y-3"
    >
      {/* 📝 TITLE */}
      <input
        type="text"
        name="title"
        placeholder="Enter task..."
        value={formData.title}
        onChange={handleChange}
        className="w-full p-2 border rounded 
        bg-white dark:bg-gray-900 
        text-black dark:text-white
        placeholder-gray-500 dark:placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* 🎯 PRIORITY */}
      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
        className="w-full p-2 border rounded 
        bg-white dark:bg-gray-900 
        text-black dark:text-white"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      {/* 📅 DEADLINE */}
      <input
        type="date"
        name="deadline"
        value={formData.deadline}
        onChange={handleChange}
        className="w-full p-2 border rounded 
        bg-white dark:bg-gray-900 
        text-black dark:text-white"
      />

      {/* ⏰ TIME */}
      <div className="flex gap-2">
        <input
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          className="w-full p-2 border rounded 
          bg-white dark:bg-gray-900 
          text-black dark:text-white"
        />

        <input
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          className="w-full p-2 border rounded 
          bg-white dark:bg-gray-900 
          text-black dark:text-white"
        />
      </div>

      {/* 🚀 SUBMIT */}
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white w-full py-2 rounded transition"
      >
        Add Task
      </button>
    </form>
  );
}
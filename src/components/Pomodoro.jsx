import { useState, useEffect } from "react";
import { useTask } from "../context/TaskContext";

export default function Pomodoro() {
  const { addStudyTime } = useTask();

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus");

  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const stopTimer = () => {
    setIsRunning(false);

    if (mode === "focus") {
      const minutes = Math.floor(seconds / 60);

      if (minutes > 0) {
        addStudyTime(minutes);

        if (Notification.permission === "granted") {
          new Notification("🎯 Focus Complete!", {
            body: `You studied for ${minutes} minutes`,
          });
        }
      }
    }
  };

  const format = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="premium-card text-center space-y-4">

      <h2 className="text-xl font-bold">
        {mode === "focus" ? "🎯 Focus" : "😴 Rest"}
      </h2>

      <div className="text-4xl font-bold">{format()}</div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => {
            setMode("focus");
            setSeconds(0);
            setIsRunning(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Focus
        </button>

        <button
          onClick={() => {
            setMode("rest");
            setSeconds(0);
            setIsRunning(true);
          }}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Rest
        </button>

        <button
          onClick={stopTimer}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Stop
        </button>
      </div>
    </div>
  );
}
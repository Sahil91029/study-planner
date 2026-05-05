// Convert HH:MM → minutes
const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// Convert minutes → HH:MM
const toTime = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

const priorityMap = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const scheduleTasks = (tasks, startTime, endTime) => {
  if (!tasks || tasks.length === 0) return [];

  const start = toMinutes(startTime);
  const end = toMinutes(endTime);

  // 🔥 Sort by priority + deadline
  const sorted = [...tasks].sort((a, b) => {
    const pA = priorityMap[a.priority] || 0;
    const pB = priorityMap[b.priority] || 0;

    if (pB !== pA) return pB - pA;
    return new Date(a.deadline) - new Date(b.deadline);
  });

  let current = start;
  const result = [];

  for (let task of sorted) {
    const duration = (task.duration || 1) * 60; // hours → minutes

    if (current + duration > end) break;

    const s = current;
    const e = current + duration;

    result.push({
      ...task,
      scheduledTime: `${toTime(s)} - ${toTime(e)}`,
    });

    current = e;
  }

  return result;
};
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const API = "http://16.171.253.47:8000";

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!task) return;

    await axios.post(`${API}/tasks`, {
      title: task,
    });

    setTask("");
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-black to-gray-900 flex justify-center items-center">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-96">
        <h1 className="text-4xl font-bold text-white text-center mb-6">
          Todo App
        </h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter task..."
            className="flex-1 p-3 rounded-lg outline-none"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-lg"
          >
            Add
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {tasks.map((t, index) => (
            <div
              key={index}
              className="bg-gray-700 text-white p-3 rounded-lg"
            >
              {t.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
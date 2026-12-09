import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const API_URL = "http://127.0.0.1:8000/api/tasks/";

  // Get all tasks
  const getTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  // Add task
  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
      });

      if (response.ok) {
        setTitle("");
        getTasks();
      }
    } catch (error) {
      console.log("Error adding task:", error);
    }
  };

  // Complete task
  const completeTask = async (task) => {
    await fetch(`${API_URL}${task.id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !task.completed,
      }),
    });

    getTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await fetch(`${API_URL}${id}/`, {
        method: "DELETE",
      });

      getTasks();
    }
  };

  return (
    <div className="container">
      <h1>Student Task Manager</h1>
      <p>Manage your daily tasks easily</p>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter your task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <div className="task-list">
        <h2>My Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks available</p>
        ) : (
          tasks.map((task) => (
            <div className="task" key={task.id}>
              <span
                className={task.completed ? "completed" : ""}
              >
                {task.title}
              </span>

              <button onClick={() => completeTask(task)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
import React, { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editTask, setEditTask] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditTask(tasks[index]);
  };

  const saveTask = (index) => {
    const updated = [...tasks];
    updated[index] = editTask;
    setTasks(updated);
    setEditingIndex(null);
    setEditTask("");
  };

  const clearAll = () => {
    setTasks([]);
    setNewTask("");
    setEditTask("");
    setEditingIndex(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Todo App</h2>

      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter task"
        style={{ padding: "5px", marginRight: "5px" }}
      />
      <button onClick={addTask} style={{ marginRight: "5px" }}>
        Add
      </button>
      <button onClick={clearAll}>Clear All</button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{
              marginBottom: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "300px",
              margin: "10px auto",
            }}
          >
            {editingIndex === index ? (
              <>
                <input
                  type="text"
                  value={editTask}
                  onChange={(e) => setEditTask(e.target.value)}
                  style={{ flex: 1, marginRight: "5px" }}
                />
                <button onClick={() => saveTask(index)}>Save</button>
              </>
            ) : (
              <>
                <span>{task}</span>
                <div>
                  <button
                    onClick={() => removeTask(index)}
                    style={{ marginRight: "5px" }}
                  >
                    Remove
                  </button>
                  <button onClick={() => startEdit(index)}>Edit</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

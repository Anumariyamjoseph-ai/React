import { useState } from "react";

export default function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {

    if (task === "") {
      alert("Enter a task");
      return;
    }

    setTasks([...tasks, task]);

    setTask("");

  }

  function deleteTask(index) {

    let newTasks = [...tasks];

    newTasks.splice(index, 1);

    setTasks(newTasks);

  }

  return (
    <div>

      <h1>To-Do List</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />

      <button onClick={addTask}>
        Add
      </button>

      <hr />

      {tasks.map((item, index) => (
        <div key={index}>
          <p>{item}</p>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>

          <hr />
        </div>
      ))}

    </div>
  );

}

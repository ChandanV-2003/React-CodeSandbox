import { useState } from "react";

export default function TaskApp() {
  const [tasks, setTasks] = useState([]);

  //continguous - continuous - one next to each other

  const handleAdd = () => {
    const title = prompt("Enter task title");
    if (title) {
      //Number(new Date()) - milliseconds from 1st jan 1970(epoc time) to now

      const task = {
        id: Number(new Date()),
        title: title,
        isCompleted: false,
      };
      setTasks([...tasks, task]);
    }
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div>
      <h2>Task App</h2>
      <h3>Listing Tasks - {tasks.length}</h3>
      <button onClick={handleAdd}>Add Task</button>
      {tasks.length == 0 ? (
        <p> No tasks found. Add your first task</p>
      ) : (
        <>
          <ul>
            {tasks.map((ele, i) => {
              return <li key={ele.id}> {ele.title} </li>;
            })}
          </ul>
          <button onClick={clearTasks}>Empty all tasks</button>
        </>
      )}
    </div>
  );
}

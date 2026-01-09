import { useState } from "react";
export default function TaskAppWithForm() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const task = {
      id: Number(new Date()),
      title: title,
      isCompleted: false,
    };
    setTasks([...tasks, task]);
    setTitle("");
  };
  return (
    <div>
      <h2>Task App with form</h2>
      <h3>Listing Tasks - {tasks.length}</h3>
      <h3>Add Task</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <input type="submit" />
      </form>
      <ul>
        {tasks.map((ele, i) => {
          return <li key={ele.id}> {ele.title} </li>;
        })}
      </ul>
    </div>
  );
}

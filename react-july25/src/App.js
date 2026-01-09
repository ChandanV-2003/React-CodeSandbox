import "./styles.css";
import { PieChart } from "react-chartkick";
import "chartkick/chart.js";

export default function App() {
  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      client: "Acme Corp",
      startDate: "2025-01-15",
      status: "In Progress",
    },
    {
      id: 2,
      name: "Mobile App Development",
      client: "TechNova Solutions",
      startDate: "2025-02-10",
      status: "Completed",
    },
    {
      id: 3,
      name: "E-commerce Platform",
      client: "Global Retail Ltd",
      startDate: "2025-03-05",
      status: "Pending",
    },
  ];
  const tasks = [
    {
      id: 103,
      projectId: 1,
      title: "Implement responsive layout",
      status: "Pending",
    },
    {
      id: 201,
      projectId: 2,
      title: "Set up mobile backend API",
      status: "Completed",
    },
    {
      id: 301,
      projectId: 3,
      title: "Create product catalog module",
      status: "In Progress",
    },
    {
      id: 202,
      projectId: 2,
      title: "Develop user authentication",
      status: "Completed",
    },
    { id: 102, projectId: 1, title: "Design mockups", status: "In Progress" },
    {
      id: 303,
      projectId: 3,
      title: "Set up order tracking system",
      status: "Pending",
    },
    {
      id: 203,
      projectId: 2,
      title: "App store submission",
      status: "Completed",
    },
    {
      id: 101,
      projectId: 1,
      title: "Gather requirements",
      status: "Completed",
    },
    {
      id: 302,
      projectId: 3,
      title: "Integrate payment gateway",
      status: "Pending",
    },
  ];

  const notification = "";

  function statusFrequency(tasks) {
    const result = {};
    for (let task of tasks) {
      const { status } = task;
      if (status in result) {
        result[status] += 1;
      } else {
        result[status] = 1;
      }
    }
    return result;
  }
  const frequency = statusFrequency(tasks);
  console.log(frequency);

  const frequencyArray = Object.entries(frequency);

  return (
    <div className="App">
      <h1>My Project</h1>
      {notification.length > 0 && <b>{notification}</b>}
      <h2>Listing Projects - {projects.length}</h2>
      <ul>
        {projects.map((ele) => {
          return (
            <li key={ele.id}>
              {ele.status == "Completed" ? <s>{ele.name}</s> : ele.name}
            </li>
          );
        })}
      </ul>
      <h2>Full Project Deatils</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Client</th>
            <th>Strat Date</th>
            <th>Status</th>
          </tr>
        </thead>
        {projects.map((ele) => {
          return (
            <tbody>
              <tr key={ele.id}>
                <td> {ele.id} </td>
                <td> {ele.name} </td>
                <td> {ele.client} </td>
                <td> {ele.startDate} </td>
                <td> {ele.status} </td>
              </tr>
            </tbody>
          );
        })}
      </table>
      <h2>Total Tasks - {tasks.length}</h2>
      <ul>
        {tasks.map((ele) => {
          return <li key={ele.id}>{ele.title}</li>;
        })}
      </ul>
      <h2>Status</h2>
      <ul>
        {frequencyArray.map((ele, i) => {
          return <li key={i}>{ele}</li>;
        })}
      </ul>
      <PieChart data={frequencyArray} />
    </div>
  );
}

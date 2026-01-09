export default function TasksTable({ tasks, title, projects }) {
  const getProjects = (projectId) => {
    return projects.find((project) => project.id == projectId);
  };

  return (
    <table border="1">
      <caption>{title} tasks table</caption>
      <thead>
        <tr>
          <th>ID</th>
          <th>Project Name</th>
          <th>Title</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => {
          return (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{getProjects(task.projectId)?.name}</td>
              <td>{task.title}</td>
              <td>{task.status}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

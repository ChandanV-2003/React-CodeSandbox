import { useState } from "react";
export default function EmployeeList() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "surya" },
    { id: 2, name: "bhanu" },
    { id: 3, name: "bhaskar" },
    { id: 4, name: "mitra" },
  ]);
  const [eId, setEid] = useState("");
  const [idError, setIdError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("employee id", eId);

    const index = employees.findIndex((ele) => ele.id == eId);
    console.log("index present", index);

    if (index == -1) {
      setIdError("employee id not found");
      return;
    }
    const userConfirm = window.confirm(
      "Are you sure you want to remove the employee record?"
    );
    if (userConfirm) {
      const result = employees.filter((ele) => {
        return ele.id != eId;
      });
      setEmployees(result);
      setIdError("");
      setEid("");
    }
  };
  return (
    <div>
      <h2>Employee List - {employees.length}</h2>
      <ul>
        {employees.map((emp) => {
          return <li key={emp.id}> {emp.name} </li>;
        })}
      </ul>
      <h3>Remove employee</h3>
      {idError && <p> {idError} </p>}
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter id"
            value={eId}
            onChange={(e) => setEid(e.target.value)}
          />
          <input type="submit" value="remove" />
        </div>
      </form>
    </div>
  );
}

import { useState } from "react";
export default function EmployeeRemove() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "surya" },
    { id: 2, name: "bhanu" },
    { id: 3, name: "bhaskar" },
    { id: 4, name: "mitra" },
  ]);

  // function accepts a parameter

  const handleRemove = (empId) => {
    const userConfirm = window.confirm(
      "Are you sure you want to remove the user"
    );
    if (userConfirm) {
      const result = employees.filter((ele) => ele.id != empId);
      setEmployees(result);
    }
  };

  return (
    <div>
      <h2>Employee List - {employees.length}</h2>
      <ul>
        {employees.map((emp) => {
          return (
            <li key={emp.id}>
              {" "}
              {emp.name}{" "}
              <button
                onClick={(e) =>
                  // this is now your event handler
                  handleRemove(emp.id)
                }
              >
                remove
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

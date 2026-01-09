import axios from "axios";
import { useState } from "react";
export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [serverErrorMsg, setServerErrorMsg] = useState("");
  const handleFetch = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        console.log(response.data);
        const result = response.data;
        setUsers(result);
        setServerErrorMsg(""); //clean up UI code
      })
      .catch((error) => {
        console.log(error.message);
        setServerErrorMsg(error.message);
        setUsers([]); //clean up UI code
      });
  };
  return (
    <div>
      <h2>Users List - {users.length}</h2>
      <button onClick={handleFetch}>Fetch Users List</button>
      {serverErrorMsg && <p style={{ color: "red" }}>{serverErrorMsg}</p>}

      {users.length > 0 && (
        // <ul>
        //   {users.map((ele) => {
        //     return <li key={ele.id}>{ele.name}</li>;
        //   })}
        // </ul>
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>User Name</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            {users.map((ele) => {
              return (
                <tr key={ele.id}>
                  <td>{ele.id}</td>
                  <td>{ele.name}</td>
                  <td>{ele.username}</td>
                  <td>{ele.address.city}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

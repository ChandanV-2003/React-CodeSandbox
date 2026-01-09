import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
export default function Users() {
  const [user, setUser] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);
  return (
    <div>
      <h1>users list</h1>
      <ul>
        {user.map((ele) => {
          return (
            <li key={ele.id}>
              <Link to={`/user-details/${ele.id}`}>{ele.name}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

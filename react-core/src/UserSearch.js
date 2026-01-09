import axios from "axios";
import { useState } from "react";
export default function UserSearch() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [serverError, setServerError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => {
        const result = response.data;
        setUser(result);
        setServerError("");
      })
      .catch((error) => {
        console.log(error);
        if ("status" in error && error.status == 404) {
          setServerError("User record not found");
        } else {
          setServerError(error.message);
        }
        setUser(null);
      });
  };
  return (
    <div>
      <h2>Search User Record</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="searchInput"> Enter User id : </label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            id="searchInput"
          />
          <input type="submit" value="search..." />
        </div>
      </form>

      {serverError && <p style={{ color: "red" }}> {serverError} </p>}

      {user && (
        <div>
          <p>ID : {user?.id} </p>
          <p>Name : {user?.name} </p>
          <p>Email : {user?.email} </p>
        </div>
      )}
    </div>
  );
}

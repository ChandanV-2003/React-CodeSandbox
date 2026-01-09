import axios from "axios";
import { useState } from "react";
export default function UserDetails() {
  const [id, setId] = useState("");
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);
  const [posts, setPosts] = useState([]);
  const [serverError, setServerError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    Promise.all([
      axios.get(`https://jsonplaceholder.typicode.com/users/${id}`),
      axios.get(`https://jsonplaceholder.typicode.com/todos?userId=${id}`),
      axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${id}`),
    ])

      .then((values) => {
        const [userResponse, todosResponse, postsResponse] = values;
        setUser(userResponse.data);
        setTodos(todosResponse.data);
        setPosts(postsResponse.data);
      })
      .catch((err) => {
        setServerError(err.message);
        setUser(null);
        setTodos([]);
        setPosts([]);
      });
  };
  return (
    <div>
      <h2>User Details</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={id}
          onChange={(e) => {
            setId(e.target.value);
          }}
          placeholder="Enter user id"
        />
        <input type="submit" />
      </form>
      {serverError && <p> {serverError} </p>}

      {user && (
        <div>
          <h3>User info</h3>
          <p>ID : {user?.id} </p>
          <p>Name : {user?.name} </p>
          <p>Email : {user?.email} </p>
          <div>
            <h3>User Todos</h3>
            <ul>
              {todos.map((ele) => {
                return <li key={ele.id}>{ele.title}</li>;
              })}
            </ul>
          </div>
          <div>
            <h3>User Posts</h3>
            <ul>
              {posts.map((ele) => {
                return <li key={ele.id}>{ele.title}</li>;
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

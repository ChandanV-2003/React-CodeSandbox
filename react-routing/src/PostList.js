import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function List() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        setPosts(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div>
      <h1>Post list</h1>

      {posts.map((ele) => (
        <Link key={ele.id} to={`/post-details/${ele.id}`}>
          <p>{ele.title}</p>
        </Link>
      ))}
    </div>
  );
}

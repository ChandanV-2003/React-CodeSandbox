import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function EmployeePost() {
  const [post, setPost] = useState({});
  const [user, setUser] = useState([]);

  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((response) => {
        setPost(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    if (post) {
      axios
        .get(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
        .then((response) => {
          setUser(response.data);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [post]);

  return (
    <div>
      <h2>Post Id: {id} </h2>
      {post && (
        <div>
          <p>Title: {post.title}</p>
          <p>Body: {post.body}</p>
          <p>User Id: {post.userId}</p>
          <p>User Name: {user && user.name}</p>
        </div>
      )}
    </div>
  );
}

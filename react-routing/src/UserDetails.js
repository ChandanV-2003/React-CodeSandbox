import { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState("");
  useEffect(() => {
    console.log("component mounted");
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((err) => {
        console.log(err.message);
      });

    // useing axios fetach the record from the server with the help of the id

    return () => {
      // clean up state variable & event handlers
      console.log("component unmounted");
    };
  }, []); //mounting and unmounting both have defined within single useEffect hook
  return (
    <div>
      <h2>User Details - {id}</h2>
      <div>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
}

import { useContext } from "react";
import { UserContext } from "./App";

export default function Profile() {
  const { user } = useContext(UserContext);

  return (
    <div>
      <h3>Profile</h3>
      {user.isLoggedin ? (
        <>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      ) : (
        <p>Hi {user.name}, login to continue.</p>
      )}
    </div>
  );
}

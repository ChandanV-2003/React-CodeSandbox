import { useContext } from "react";
import { UserContext } from "./App";

export default function Account() {
  const { user, login, logout } = useContext(UserContext);

  return (
    <div>
      <h3>Account</h3>{" "}
      {user.isLoggedin ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <>
          <button onClick={login}>Login</button>
        </>
      )}
    </div>
  );
}

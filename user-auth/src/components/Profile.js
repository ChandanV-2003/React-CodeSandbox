import { useContext } from "react";
import { AuthContext } from "../context/Auth";
export default function Profile() {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <p>loading...</p>;
  }
  return (
    <div>
      <h2>Profile </h2>
      <p>ID - {user.id} </p>
      <p>Password - {"*".repeat(user.password.length)}</p>
    </div>
  );
}

import { useContext } from "react";
import { AuthContext } from "../context/Auth";
export default function Dashboard() {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <p>loading....</p>;
  }
  return (
    <div>
      <h2>Dashboard Componet</h2>
      <p>Welcome {user.username}!</p>
    </div>
  );
}

import { useState, useContext } from "react";
import users from "../users-data.json";
import { AuthContext } from "../context/Auth";
export default function Login() {
  const { handleLogin } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errMessage, setErrMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      username,
      password,
    };
    const user = users.find((ele) => {
      return (
        ele.username === formData.username && ele.password === formData.password
      );
    });
    if (user) {
      handleLogin(user);
      setErrMessage("");
    } else {
      setErrMessage("invalid credentials");
    }
  };

  return (
    <div>
      <h2>Login Component</h2>
      {errMessage && <p className="error">{errMessage}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            placeholder="Enter username"
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder="Enter password"
          />
        </div>
        <div className="form-group">
          <input type="submit" value="Login" />
        </div>
      </form>
    </div>
  );
}

import "./styles.css";
import Container from "./Container";
import { useState, createContext } from "react";

export const UserContext = createContext();

export default function App() {
  const [user, setUser] = useState({
    name: "abc",
    email: "abc@gmail.com",
    isLoggedin: false,
  });

  const login = () => {
    setUser((prevState) => ({
      ...prevState,
      isLoggedin: true,
    }));
  };

  const logout = () => {
    setUser((prevState) => ({
      ...prevState,
      isLoggedin: false,
    }));
  };

  return (
    <div className="App">
      <h1>CodeSandbox</h1>
      <UserContext.Provider value={{ user, login, logout }}>
        <Container />
      </UserContext.Provider>
    </div>
  );
}

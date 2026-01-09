import "./styles.css";
import Container from "./container.js";
import { useState } from "react";
import { createContext } from "react";

export const CountContext = createContext();
export default function App() {
  const [count, setCount] = useState(0);

  const handleInc = () => {
    setCount(count + 1);
  };

  const handleDec = () => {
    setCount(count - 1);
  };

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <CountContext.Provider value={{ count, handleInc, handleDec }}>
        <Container />
      </CountContext.Provider>
    </div>
  );
}

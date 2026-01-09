import "./styles.css";
import Container from "./container.js";
import { useState } from "react";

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
      <Container count={count} handleInc={handleInc} handleDec={handleDec} />
    </div>
  );
}

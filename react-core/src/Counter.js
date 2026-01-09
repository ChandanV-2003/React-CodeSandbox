import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  //function declaration syntax
  // function handleInc() {}

  //function expression
  const handleInc = () => {
    setCount(count + 1);
  };

  const handleDec = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    const userConfirmation = window.confirm("Are you sure?");
    if (userConfirmation) {
      setCount(0);
    }
  };

  return (
    <div>
      <h2>Count - {count} </h2>
      <button onClick={handleInc}> +1 </button>
      <button onClick={handleDec}> -1 </button>
      <button onClick={handleReset}> Reset </button>
    </div>
  );
};

export default Counter;

import { CountContext } from "./App";
export default function Button() {
  const { handleInc, handleDec } = useContext(CountContext);
  return (
    <div>
      <button onClick={handleInc}>+1</button>
      <button onClick={handleDec}>-1</button>
    </div>
  );
}

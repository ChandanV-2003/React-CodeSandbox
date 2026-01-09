export default function Button({ handleInc, handleDec }) {
  return (
    <div>
      <button onClick={handleInc}>+1</button>
      <button onClick={handleDec}>-1</button>
    </div>
  );
}

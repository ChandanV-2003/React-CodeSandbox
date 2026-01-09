import Display from "./Display";
export default function Container({ count, handleDec, handleInc }) {
  return (
    <div>
      <h2>Container Component</h2>
      <Display count={count} handleInc={handleInc} handleDec={handleDec} />
    </div>
  );
}

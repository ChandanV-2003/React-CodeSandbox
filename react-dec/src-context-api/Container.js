import Display from "./Display";
export default function Container() {
  return (
    <div>
      <h2>Container Component</h2>
      <Display count={count} handleInc={handleInc} handleDec={handleDec} />
    </div>
  );
}

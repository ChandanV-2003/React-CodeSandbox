import Heading from "./Heading";
import Button from "./Button";
export default function Display({ count, handleDec, handleInc }) {
  return (
    <div>
      <h3>Display Component</h3>
      <Heading count={count} />
      <Button handleDec={handleDec} handleInc={handleInc} />
    </div>
  );
}

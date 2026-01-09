import { CountContext } from "./App";
export default function Heading() {
  const { count } = useContext(CountContext);

  return (
    <div>
      <h4>Heading Component</h4>
      <h5>Count - {count}</h5>
    </div>
  );
}

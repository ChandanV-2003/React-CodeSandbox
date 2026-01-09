import { useState, useMemo } from "react";
export default function UseMemoEx() {
  const [numbers, setNumbers] = useState([10, 20, 30]);
  const [n, setN] = useState("");

  const sum = useMemo(() => {
    console.log("insde memo");
    return numbers.reduce((acc, cv) => acc + cv, 0);
  }, [numbers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setNumbers((prevState) => {
      return [...prevState, Number(n)];
    });
  };

  return (
    <div>
      <h2>UseMemo Hook</h2>
      <ul>
        {numbers.map((ele, i) => {
          return <li key={i}> {ele}</li>;
        })}
      </ul>
      <h3>Sum - {sum}</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" value={n} onChange={(e) => setN(e.target.value)} />
        <input type="submit" />
      </form>
    </div>
  );
}

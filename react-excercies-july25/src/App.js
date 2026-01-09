import "./styles.css";

export default function App() {
  const message = "hello";
  const city = "banglore";
  const a = 1;
  const b = 2;
  const date = new Date();
  const arr = ["React", "jsx", "component"];
  const fruits = ["apple", "pineapple", "mango", "banana", "pear"];
  const names = ["sam", "adam", "jon"];
  const obj = [
    {id: 1,
      name: "dom"
    },
    {id: 2,
      name: "jon"
    },
    {id:3,
      name: "sam"
    }
  ]
  return (
    <div className="App">
      <h1>Chandan</h1>
      <p>I'm an full stack developer from banglore</p>
      <p>2+3 = {2 + 3}</p>
      <p>{message}</p>
      <h3>{city}</h3>
      <h4>{a + b}</h4>
      <h3>{date.getFullYear()}</h3>
      <ul>
        {arr.map((ele, i) => {
          return <li key={i}>{ele}</li>;
        })}
      </ul>
      <ul>
      {fruits.map((ele, i) => {
          return <li key={i}>{ele}</li>;
        })}
      </ul>
      <p>{names}</p>
      <table border="1">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
          </tr>
        </thead>
          {obj.map((ele) => {
            return {
              <tbody>
              <tr key={ele.id}>
              <td>{ele.id}</td>
              <td>{ele.name}</td>
              </tr>
              </tbody>
            }
          })}
          </table>
    </div>
  );
}

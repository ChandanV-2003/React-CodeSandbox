function Greet({ name, role }) {
  // destructuring the properties at the parameter level
  // without destructuring we need to use props and while extracting we need to use props.name or props.role
  return (
    <div>
      <h2>
        Welcome to the site {name} ({role})
      </h2>
      <p>some text</p>
    </div>
  );
}

export default Greet;
// freontend - ES6 module loader

// module.exports = Greet;
//backend - common js module loader

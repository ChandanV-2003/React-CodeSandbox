import { useState, useEffect } from "react";
export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmited, setIsSubmited] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("name") && localStorage.getItem("email")) {
      setName(localStorage.getItem("name"));
      setEmail(localStorage.getItem("email"));
      setIsSubmited(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    setIsSubmited(true);
  };

  //   const profile = { "name": name, email: "email" };
  //   localStorage.setItem("profile", JSON.stringify(profile));

  return (
    <div>
      <h2>Profile</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            value={name}
            placeholder="Enter your Name"
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>
        <div>
          <input
            type="text"
            value={email}
            placeholder="Enter your Email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        <div>
          <input type="submit" />
        </div>
      </form>
      {isSubmited && (
        <>
          <hr />
          <p>
            <b>Name:</b> {name}
          </p>
          <p>
            <b>Email:</b> {email}
          </p>
        </>
      )}
    </div>
  );
}

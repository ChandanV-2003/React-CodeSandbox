import { useState, useEffect } from "react";
export default function ProfileForm() {
  const [name, setName] = useState(
    localStorage.getItem("name") ? localStorage.getItem("name") : ""
  );
  const [email, setEmail] = useState(
    localStorage.getItem("email") ? localStorage.getItem("email") : ""
  );
  const [isSubmited, setIsSubmited] = useState(false);

  //write to localStorage on every keystroke
  useEffect(() => {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
  }, [name, email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    setIsSubmited(true);
  };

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

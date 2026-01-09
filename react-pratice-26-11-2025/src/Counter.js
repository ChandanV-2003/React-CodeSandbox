import { useState } from "react";
export default function UserFunction() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div>
      <h2>Profile</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        <div>
          <textarea
            placeholder="Bio"
            value={bio}
            onChange={(e) => {
              setBio(e.target.value);
            }}
          >
            {""}
          </textarea>
        </div>
        <div>
          <input type="submit" />
        </div>
      </form>
      {isSubmitted && (
        <>
          <hr />
          <p>
            {" "}
            <b>Name:</b> {name}
          </p>
          <p>
            {" "}
            <b>Email:</b> {email}
          </p>
          <p>
            {" "}
            <b>Bio:</b> {bio}
          </p>
        </>
      )}
    </div>
  );
}

import { useState } from "react";
export default function UserProfile() {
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
      <h2>User Profile</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Name"
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <div>
          <input
            type="text"
            value={email}
            placeholder="Email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        <div>
          <textarea
            value={bio}
            onChange={(e) => {
              setBio(e.target.value);
            }}
            placeholder="EntER your bio"
          >
            {" "}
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

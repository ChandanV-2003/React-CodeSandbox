import { useState } from "react";

export default function Regester() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const name = e.target.name;
    value = e.target.value;
    setForm({ ...form, [name]: value });
  };
  return (
    <>
      <h1> register</h1>
      <form>
        <div>
          <input
            type="text"
            placeholder="enter your name"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="enter your password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div>
          <input type="submit" />
        </div>
      </form>
    </>
  );
}

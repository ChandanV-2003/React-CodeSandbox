import { useState } from "react";

export default function CharCount() {
  const [text, setText] = useState("");
  return (
    <div>
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div>Char Count: {text.length}</div>
    </div>
  );
}

import { useState } from "react";

export default function RandomNumber() {
  const [timeSeries, setTimeSeries] = useState({});

  const handleClick = () => {
    const num = Math.round(Math.random() * 100);

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    setTimeSeries((prev) => {
      const allNumbers = Object.values(prev).flat();
      if (allNumbers.includes(num)) {
        alert(num + " already present in the list");
        return prev;
      }

      return {
        ...prev,
        [currentTime]: prev[currentTime] ? [...prev[currentTime], num] : [num],
      };
    });
  };

  return (
    <div>
      <h2>Random Number Generator</h2>
      <button onClick={handleClick}>Random Number</button>

      <div>
        {Object.keys(timeSeries).map((time) => (
          <div key={time}>
            <h3>{time}</h3>
            <ul>
              {timeSeries[time].map((num, i) => (
                <li key={i}>{num}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

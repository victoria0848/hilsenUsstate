import { useState } from "react";
import "./Greeting.scss";

export function Greeting() {
  const [name, setName] = useState("Leo-Lov");

  return (
    <div className="greeting">
      <h2>Send en hilsen til {name}</h2>

      <input
        type="text"
        placeholder="Skriv et navn..."
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
    </div>
  );
}
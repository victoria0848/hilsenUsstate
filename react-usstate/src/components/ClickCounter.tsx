import { useState } from "react";
import "./ClickCounter.scss";

export function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="click-counter">
      <p>Du har klikket på knappen {count} antal gange.</p>

      <button onClick={() => setCount(count + 1)}>
        Klik her
      </button>
    </div>
  );
}
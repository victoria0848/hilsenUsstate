import { useState } from "react";
import { Modal } from "./components/Modal";
import { Greeting } from "./components/Greeting";
import { ClickCounter } from "./components/ClickCounter";
import "./styles/main.scss";

export function App() {
   const [isOpen, setIsOpen] = useState(false);
  return (
    <main>
      <Greeting />
      <ClickCounter />
      <button onClick={() => setIsOpen(true)}>
        Åbn modal
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Velkommen</h2>
        <p>Dette indhold sendes ind som children.</p>
      </Modal>
    </main>
  );
}
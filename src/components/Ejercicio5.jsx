import { useState } from "react";

export default function FormularioConAlerta() {
  const [texto, setTexto] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Texto ingresado: ${texto}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe algo..."
        />
        <button
          type="submit"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
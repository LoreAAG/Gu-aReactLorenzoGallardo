import { useState } from "react";

export default function MostrarTexto() {
  const [texto, setTexto] = useState("");
  const [mostrar, setMostrar] = useState("");

  const Accion = () => {
    setMostrar(texto);
  };

  return (
    <div>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe algo..."
      />
      <button onClick={Accion}>Mostrar</button>
      {mostrar && (
        <p>Texto ingresado: {mostrar}</p>
      )}
    </div>
  );
}
import { useState } from "react";

export default function MultiplicarPorDos() {
  const [valor, setValor] = useState("");

  return (
    <div>
      <input
        type="number"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        placeholder="Ingresa un número"
      />
      <p>
        Resultado: {valor !== "" ? Number(valor) * 2 : "-"}
      </p>
    </div>
  );
}
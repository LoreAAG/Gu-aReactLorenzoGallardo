import { useState } from "react";

export default function FiltroDeFrutas() {
  const [busqueda, setBusqueda] = useState("");
  const [frutas] = useState([
    "Manzana",
    "Banana",
    "Naranja",
    "Pera",
    "Frutilla",
    "Sandía",
    "Melón",
    "Durazno",
  ]);

  const frutasFiltradas = frutas.filter((f) =>
    f.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h2>Filtrar frutas</h2>

      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Escribe para filtrar"
      />

      {frutasFiltradas.length === 0 ? (
        <p>Sin resultados</p>
      ) : (
        <ul>
          {frutasFiltradas.map((fruta) => (
            <li key={fruta}>{fruta}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
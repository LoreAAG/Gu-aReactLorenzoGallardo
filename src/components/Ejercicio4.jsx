import { useState } from "react";

export default function CambiarColorFondo() {
  const [color, setColor] = useState("white");

  return (
    <div
      style={{ backgroundColor: color }}
    >
      <label>Elige un color:</label>
      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
      >
        <option value="white">Blanco</option>
        <option value="lightblue">Celeste</option>
        <option value="lightgreen">Verde</option>
        <option value="lightpink">Rosa</option>
        <option value="lightyellow">Amarillo</option>
        <option value="lightgray">Gris</option>
      </select>
    </div>
  );
}
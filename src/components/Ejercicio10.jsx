import { useState } from "react";

export default function TotalPrecios() {
  const [precios] = useState([100, 250, 75, 50, 300]);

  const total = precios.reduce((acumulado, precio) => acumulado + precio, 0);

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-3">Lista de precios</h2>

      <ul className="list-disc pl-5 mb-3">
        {precios.map((precio, index) => (
          <li key={index}>${precio}</li>
        ))}
      </ul>

      <p className="text-lg font-semibold">Total: ${total}</p>
    </div>
  );
}
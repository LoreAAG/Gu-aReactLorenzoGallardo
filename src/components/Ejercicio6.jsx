export default function ListaDeNombres() {
    const nombres = ["Ana", "Luis", "María", "Pedro", "Sofía"];
  
    return (
      <div className="p-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-2">Lista de nombres</h2>
        <ul className="list-disc pl-5">
          {nombres.map((nombre, index) => (
            <li key={index}>
              {nombre}
            </li>
          ))}
        </ul>
      </div>
    );
  }
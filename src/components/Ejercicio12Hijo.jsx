export default function Tarea({ tarea, onEliminar, onCompletar }) {
  return (
    <li className="flex justify-between items-center mb-2">
      <span
        className={`flex-1 ${
          tarea.completada ? "line-through text-gray-500" : ""
        }`}
      >
        {tarea.titulo}
      </span>

      <div className="flex gap-2">
        {!tarea.completada && (
          <button
            onClick={() => onCompletar(tarea.id)}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Completar
          </button>
        )}
        <button
          onClick={() => onEliminar(tarea.id)}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}
import { useState } from "react";
import Tarea from "./Ejercicio12Hijo";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");

  const agregarTarea = () => {
    if (titulo.trim() === "") return;
    const nuevaTarea = {
      id: Date.now(),
      titulo: titulo.trim(),
      completada: false,
    };
    setTareas([...tareas, nuevaTarea]);
    setTitulo("");
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  const completarTarea = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: true } : t
      )
    );
  };

  const pendientes = tareas.filter((t) => !t.completada);
  const completadas = tareas.filter((t) => t.completada);

  const totalCompletadas = tareas.reduce(
    (acc, t) => acc + (t.completada ? 1 : 0),
    0
  );

  return (
    <div>
      <h1>Tareas</h1>
      <div>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <button
          onClick={agregarTarea}
         >
          Agregar
        </button>
      </div>

      <h2>Pendientes</h2>
      {pendientes.length === 0 ? (
        <p >No hay tareas pendientes</p>
      ) : (
        <ul>
          {pendientes.map((t) => (
            <Tarea
              key={t.id}
              tarea={t}
              onEliminar={eliminarTarea}
              onCompletar={completarTarea}
            />
          ))}
        </ul>
      )}
      <h2>Completadas</h2>
      {completadas.length === 0 ? (
        <p>Tareas no completadas</p>
      ) : (
        <ul>
          {completadas.map((t) => (
            <Tarea
              key={t.id}
              tarea={t}
              onEliminar={eliminarTarea}
              onCompletar={completarTarea}
            />
          ))}
        </ul>
      )}

      <div>
        Total: {tareas.length} | Completadas: {totalCompletadas}
      </div>
    </div>
  );
}
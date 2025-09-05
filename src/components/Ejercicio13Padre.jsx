import { useState } from "react";
import Item from "./Ejercicio13Hijo";

export default function App() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    categoria: "Almacén",
  });

  const categorias = ["Almacén", "Lácteos", "Bebidas", "Verduras", "Carnes"];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };


  const agregarProducto = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.precio) return;

    const nuevoProducto = {
      id: Date.now(),
      nombre: form.nombre.trim(),
      precio: parseFloat(form.precio),
      categoria: form.categoria,
      comprado: false,
    };

    setProductos([...productos, nuevoProducto]);

    setForm({
      nombre: "",
      precio: "",
      categoria: "Almacén",
    });
  };

  const eliminarProducto = (id) => {
    setProductos(productos.filter((p) => p.id !== id));
  };

  const comprarProducto = (id) => {
    setProductos(
      productos.map((p) =>
        p.id === id ? { ...p, comprado: true } : p
      )
    );
  };

  const pendientes = productos.filter((p) => !p.comprado);
  const comprados = productos.filter((p) => p.comprado);

  return (
    <div>
      <h1>Lista de compras</h1>

      <form onSubmit={agregarProducto}>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Nombre del producto"
        />
        <input
          type="number"
          step="0.01"
          name="precio"
          value={form.precio}
          onChange={handleChange}
          placeholder="Precio"
        />
        <select
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
        >
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="submit"
        >
          Agregar
        </button>
      </form>

      <h2>Pendientes</h2>
      {pendientes.length === 0 ? (
        <p>No hay productos pendientes</p>
      ) : (
        <ul>
          {pendientes.map((p) => (
            <Item
              key={p.id}
              producto={p}
              onEliminar={eliminarProducto}
              onComprar={comprarProducto}
            />
          ))}
        </ul>
      )}

      <h2>Comprados</h2>
      {comprados.length === 0 ? (
        <p>Todavía no compraste nada</p>
      ) : (
        <ul>
          {comprados.map((p) => (
            <Item
              key={p.id}
              producto={p}
              onEliminar={eliminarProducto}
              onComprar={comprarProducto}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
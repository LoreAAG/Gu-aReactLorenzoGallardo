import React, { useState } from "react";

export default function FormularioControlado() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value, 
    });
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Formulario controlado</h2>

      <form className="flex flex-col gap-3">
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Nombre"
          className="border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded"
        />
      </form>

      <div className="mt-4">
        <p>
          <span className="font-semibold">Nombre:</span> {form.nombre}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {form.email}
        </p>
      </div>
    </div>
  );
}
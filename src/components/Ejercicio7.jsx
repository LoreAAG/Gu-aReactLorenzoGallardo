export default function ListaDeProductos() {
    const productos = [
      { item: "Manzana", precio: 120 },
      { item: "Banana", precio: 80 },
      { item: "Naranja", precio: 100 },
      { item: "Sandía", precio: 250 },
    ];
  
    return (
      <div>
        <h2>Lista de productos</h2>
        <ul>
          {productos.map((producto, index) => (
            <li key={index}>
              {producto.item} — ${producto.precio}
            </li>
          ))}
        </ul>
      </div>
    );
  }
export default function Item({ producto, onEliminar, onComprar }) {
    return (
      <li>
        <div>
          <p className={producto.comprado ? "line-through text-gray-500" : ""}>
            <span>{producto.nombre}</span> - ${producto.precio.toFixed(2)}
          </p>
          <p>Categoría: {producto.categoria}</p>
        </div>
  
        <div>
          {!producto.comprado && (
            <button
              onClick={() => onComprar(producto.id)}
            >
              Comprar
            </button>
          )}
          <button
            onClick={() => onEliminar(producto.id)}
          >
            Eliminar
          </button>
        </div>
      </li>
    );
  }
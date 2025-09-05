import Ejercicio8Hijo from './Ejercicio8Hijo';

export default function Ejercicio8Padre() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Saludos personalizados</h2>
      <Ejercicio8Hijo nombre="Ana" />
      <Ejercicio8Hijo nombre="Luis" />
      <Ejercicio8Hijo nombre="María" />
      <Ejercicio8Hijo nombre="Pedro" />
    </div>
  );
}
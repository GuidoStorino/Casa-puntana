import { casa } from '../data/casa.js';

export default function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <strong>{casa.nombre}</strong>
        <span>Alquiler temporario en {casa.zona}.</span>
      </div>
    </footer>
  );
}

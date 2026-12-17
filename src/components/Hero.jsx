import { Images } from 'lucide-react';
import { casa } from '../data/casa.js';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <img
        className="hero__foto"
        src="/fotos/esquina.webp"
        srcSet="/fotos/esquina-m.webp 800w, /fotos/esquina.webp 1600w"
        sizes="100vw"
        alt="Casa en esquina con reja blanca y chimenea de ladrillo"
        fetchPriority="high"
      />
      <div className="hero__velo" />
      <div className="hero__contenido contenedor">
        <h1 className="hero__titulo">{casa.titulo}</h1>
        <p className="hero__bajada">
          Una casa luminosa en esquina, en una zona residencial de {casa.ciudad}. Jardín privado, aire
          acondicionado, wifi y cochera, para {casa.capacidad} personas.
        </p>
        <div className="hero__acciones">
          <a className="boton boton--teja" href="#reservar">Consultar disponibilidad</a>
          <a className="boton boton--borde" href="#fotos">
            <Images size={18} aria-hidden="true" />
            Ver las fotos
          </a>
        </div>
      </div>
    </section>
  );
}

import { casa } from '../data/casa.js';

const AMBIENTES = [
  {
    titulo: 'Adentro',
    foto: 'comedor',
    alt: 'Comedor con mesa redonda y ventilador de techo',
    texto:
      'Casa de tres ambientes con un comedor completo y luminoso, con aire acondicionado, ventilador de techo y televisor. La cocina está totalmente equipada, el baño es completo y hay una zona de trabajo con lavadero y lavarropas.',
  },
  {
    titulo: 'Para dormir',
    foto: 'dormitorio-principal',
    alt: 'Dormitorio principal con cama queen',
    texto:
      'Dos dormitorios con aire acondicionado. El principal tiene cama queen y televisor; el otro, dos camas de una plaza. Todas las camas vienen con sábanas, mantas y almohadas.',
  },
  {
    titulo: 'Afuera',
    foto: 'jardin',
    alt: 'Jardín con un gran árbol',
    texto:
      'Patio privado con muebles de jardín, mucho espacio verde y árboles que dan sombra. Un portón permite entrar y salir con el auto, que queda dentro de la propiedad.',
  },
];

export default function Casa() {
  return (
    <section className="seccion" id="la-casa">
      <div className="contenedor casa">
        <div className="casa__intro">
          <h2 className="titulo">Descansar rodeado de verde sin alejarte de la ciudad</h2>
          <p className="texto">
            La casa está en una esquina de una zona residencial muy práctica de {casa.ciudad}. Es ideal para
            familias, parejas o viajeros: tenés servicios a mano, el centro a minutos y las rutas hacia las
            sierras y los pueblos cercanos a la salida.
          </p>
          <p className="texto">
            Entran hasta {casa.capacidad} personas: {casa.camas.toLowerCase()}.
          </p>
        </div>

        <div className="casa__ambientes">
          {AMBIENTES.map((a) => (
            <article className="ambiente" key={a.titulo}>
              <div>
                <h3 className="subtitulo">{a.titulo}</h3>
                <p className="texto">{a.texto}</p>
              </div>
              <img
                className="ambiente__foto"
                src={`/fotos/${a.foto}-m.webp`}
                alt={a.alt}
                loading="lazy"
                width="320"
                height="240"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

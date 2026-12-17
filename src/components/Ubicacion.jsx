import { useRef } from 'react';
import { Home, ShoppingBag, ExternalLink } from 'lucide-react';
import { casa } from '../data/casa.js';
import { useEnPantalla } from '../hooks.js';

function Recorrido() {
  const ref = useRef(null);
  const visto = useEnPantalla(ref);
  return (
    <div className={`recorrido ${visto ? 'recorrido--en-marcha' : ''}`} ref={ref}>
      <div className="recorrido__extremo">
        <Home size={26} aria-hidden="true" />
        <span>La casa</span>
      </div>

      <div className="recorrido__camino" role="img" aria-label="De la casa a San Luis Shopping hay 3 o 4 cuadras caminando">
        <ol className="recorrido__cuadras">
          <li>1.ª cuadra</li>
          <li>2.ª cuadra</li>
          <li>3.ª cuadra</li>
          <li className="recorrido__opcional">4.ª</li>
        </ol>
        <span className="recorrido__persona" />
      </div>

      <div className="recorrido__extremo">
        <ShoppingBag size={26} aria-hidden="true" />
        <span>Shopping</span>
      </div>
    </div>
  );
}

export default function Ubicacion() {
  const { lat, lon } = casa.mapa;
  const dLon = 0.02;
  const dLat = 0.012;
  const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].join('%2C');
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
  const gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${casa.ciudad}, Argentina`)}`;

  return (
    <section className="seccion seccion--oscura" id="ubicacion">
      <div className="contenedor">
        <h2 className="titulo titulo--claro">A 3 o 4 cuadras del Shopping</h2>
        <p className="texto texto--claro">
          Una zona residencial tranquila, con todo a mano: comprás, salís a cenar y volvés caminando, y
          cuando querés conocer las sierras tenés la ruta a pocos minutos.
        </p>

        <Recorrido />

        <ul className="cerca">
          {casa.cerca.map((c) => (
            <li key={c.lugar}>
              <strong>{c.lugar}</strong>
              <span>{c.dato}</span>
            </li>
          ))}
        </ul>

        <div className="ubicacion__mapa">
          <iframe
            title={`Mapa de ${casa.ciudad}`}
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="ubicacion__pie">
          <p>{casa.direccionPublica}</p>
          <a className="enlace-claro" href={gmaps} target="_blank" rel="noreferrer">
            Abrir en Google Maps <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

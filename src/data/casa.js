// Todo lo que cambia de una casa a otra vive acá. Editá estos datos y la página se actualiza sola.
// La información sale de la publicación de Airbnb y de las fotos.

export const casa = {
  // Nombre corto que aparece arriba a la izquierda. Cambialo por el nombre que quieras darle a la casa.
  nombre: 'Casa puntana',
  titulo: 'Casa con jardín a pasos del Shopping',
  ciudad: 'San Luis',
  zona: 'San Luis, Argentina',

  capacidad: 4,
  dormitorios: 2,
  camas: 'Una cama queen y dos camas de una plaza',

  // Reserva por Airbnb (el botón aparece siempre que haya un link).
  airbnb: 'https://www.airbnb.com.ar/rooms/1838476015136771683',

  // PENDIENTE: poné tu número con código de país, sin + ni espacios (Argentina celular: 549 + código de área + número).
  // Mientras sea null, los botones de contacto llevan a Airbnb.
  whatsapp: 54901144052302,

  // Ubicación aproximada que muestra el mapa (centro de San Luis).
  // Reemplazá por las coordenadas de la casa: en Google Maps, clic derecho sobre el punto y copiá los números.
  mapa: { lat: -33.295, lon: -66.3356 },
  direccionPublica: 'Te pasamos la dirección exacta al confirmar la reserva.',

  // Lo que hay cerca, según la publicación.
  cerca: [
    { lugar: 'San Luis Shopping', dato: '3 o 4 cuadras caminando' },
    { lugar: 'Parque Cuarto Centenario', dato: 'Unos 10 minutos a pie' },
    { lugar: 'Centro de la ciudad', dato: 'A minutos' },
    { lugar: 'Rutas hacia las sierras', dato: 'Salida directa' },
  ],

  // Íconos disponibles: jardin, auto, aire, wifi, cocina, lavarropas, trabajo, tv, cama, bano, alarma
  comodidades: [
    { icono: 'jardin', titulo: 'Jardín privado', texto: 'Patio con muebles de jardín, amplio espacio verde y árboles.' },
    { icono: 'auto', titulo: 'Cochera gratis', texto: 'Estacionamiento en la propiedad, con portón para entrar y salir en auto.' },
    { icono: 'aire', titulo: 'Aire acondicionado', texto: 'En los dormitorios y en el comedor, más ventilador de techo en el comedor.' },
    { icono: 'wifi', titulo: 'Wifi', texto: 'Conexión para trabajar o mirar series.' },
    { icono: 'cocina', titulo: 'Cocina completa', texto: 'Cocina a gas, heladera con freezer, microondas, pava eléctrica y tostadora.' },
    { icono: 'lavarropas', titulo: 'Lavarropas', texto: 'Con lavadero, ideal para estadías largas.' },
    { icono: 'trabajo', titulo: 'Zona de trabajo', texto: 'Un lugar tranquilo para la compu.' },
    { icono: 'tv', titulo: 'Televisión', texto: 'En el comedor y en el dormitorio principal.' },
    { icono: 'cama', titulo: 'Ropa de cama incluida', texto: 'Sábanas, mantas y almohadas en todos los dormitorios.' },
    { icono: 'bano', titulo: 'Baño equipado', texto: 'Toallas, secador de pelo, shampú y jabón.' },
    { icono: 'alarma', titulo: 'Alarma monitoreada', texto: 'La propiedad cuenta con alarma monitoreada.' },
  ],

  // Tarifas: la sección solo aparece si completás al menos un precio.
  tarifas: [
    { temporada: 'Temporada alta', detalle: 'Vacaciones de verano', precio: 70 },
    { temporada: 'Temporada media', detalle: 'Fines de semana largos y vacaciones de invierno', precio: 70 },
    { temporada: 'Temporada baja', detalle: 'El resto del año', precio: 70 },
  ],
  monedaTarifa: 'por noche',

  // Condiciones: solo se muestran las que completes (texto) en "Antes de reservar".
  condiciones: {
    checkIn: null, // ej: 'Desde las 14 h'
    checkOut: null, // ej: 'Hasta las 10 h'
    mascotas: null, // ej: 'Consultar'
    deposito: null, // ej: 'Se pide una seña del 30% para reservar'
    minimoNoches: null, // ej: 'Mínimo 2 noches'
  },
};

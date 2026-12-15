// Datos de este negocio. Es lo único que cambia de un cliente a otro.
// whatsapp: número con código de país, ej. '50688887777'. Vacío = modo demostración.
window.SITIO = {
  nombre: 'Verdulería El Huerto',
  tituloExtra: 'Frutas y verduras en Alajuela',
  etiqueta: '🥬 Fresco todos los días',
  titular: 'La verdura más fresca de Alajuela, sin hacer fila',
  lema: 'Traemos frutas y verduras de Zarcero y Cartago cada mañana. Pida por WhatsApp y se lo llevamos a la casa, o pase por el mostrador frente al mercado.',
  emoji: '🥕',
  color: '#15803d',
  colorSuave: '#ecfdf3',
  whatsapp: '',
  mensajeWhatsapp: 'Hola, quisiera hacer un pedido de verduras.',
  telefono: '',
  direccion: 'Frente al Mercado Municipal, Alajuela centro',
  mapa: 'Mercado Municipal de Alajuela, Costa Rica',
  enlacePedido: { texto: 'Ver precios y pedir', url: '../../menu/verduleria-el-huerto/' },
  serviciosTitulo: 'Lo que ofrecemos',
  serviciosSub: 'Todo lo de la feria, a dos cuadras de su casa.',
  servicios: [
    { emoji: '🥬', titulo: 'Verduras del día', texto: 'Tomate, papa, cebolla, chile, lechuga y culantro que llegan cada mañana.' },
    { emoji: '🍍', titulo: 'Frutas de temporada', texto: 'Piña, papaya, banano, aguacate y lo que esté en cosecha.' },
    { emoji: '🍲', titulo: 'Combos para la olla', texto: 'Todo lo de la olla de carne o el picadillo, listo en una bolsa.' },
    { emoji: '🛵', titulo: 'Entrega a domicilio', texto: 'Alajuela centro, El Carmen, San José y Desamparados.' }
  ],
  porQueTitulo: '¿Por qué comprar aquí?',
  porQue: [
    'Producto fresco cada mañana, no de la semana pasada',
    'Pesamos al gusto: medio kilo, un kilo o lo que ocupe',
    'Pago en efectivo, SINPE Móvil o tarjeta',
    'Pedidos por WhatsApp en minutos, sin descargar nada'
  ],
  horario: { 0: ['07:00', '13:00'], 1: ['07:00', '19:00'], 2: ['07:00', '19:00'], 3: ['07:00', '19:00'], 4: ['07:00', '19:00'], 5: ['07:00', '19:00'], 6: ['07:00', '19:00'] },
  cierreTitulo: '¿Le armamos el pedido?',
  cierreTexto: 'Mándenos la lista por WhatsApp y se la tenemos lista o se la llevamos.'
};

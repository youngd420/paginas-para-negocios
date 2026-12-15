// Datos de este negocio. Es lo único que cambia de un cliente a otro.
// unidad: 'kg', 'rollo', 'unidad'…  paso: cuánto suma cada toque al +  (0.5 = medio kilo).
// whatsapp vacío = modo demostración.
window.NEGOCIO = {
  nombre: 'Verdulería El Huerto',
  lema: 'Verdura fresca de Zarcero y Cartago, a su puerta',
  whatsapp: '',
  notasEjemplo: 'Ej.: tomates para ensalada, papaya madura para hoy',
  buscarEjemplo: 'Buscar fruta o verdura…',
  direccion: 'Alajuela, frente al mercado',
  horarioTexto: 'Lun a sáb · 7:00 a. m. – 7:00 p. m. · Dom hasta la 1:00 p. m.',
  horario: { 0: ['07:00', '13:00'], 1: ['07:00', '19:00'], 2: ['07:00', '19:00'], 3: ['07:00', '19:00'], 4: ['07:00', '19:00'], 5: ['07:00', '19:00'], 6: ['07:00', '19:00'] },
  color: '#15803d',
  colorSuave: '#ecfdf3',
  pagos: ['Efectivo', 'SINPE Móvil', 'Tarjeta al recibir'],
  entrega: { domicilio: true, costo: 800, minimo: 5000, zona: 'Alajuela centro, El Carmen, San José y Desamparados' },
  categorias: [
    { nombre: 'Verduras', items: [
      { nombre: 'Tomate', precio: 1200, unidad: 'kg', paso: 0.5, emoji: '🍅' },
      { nombre: 'Papa', precio: 900, unidad: 'kg', paso: 0.5, emoji: '🥔' },
      { nombre: 'Cebolla', precio: 1100, unidad: 'kg', paso: 0.5, emoji: '🧅' },
      { nombre: 'Zanahoria', precio: 700, unidad: 'kg', paso: 0.5, emoji: '🥕' },
      { nombre: 'Chile dulce', precio: 300, unidad: 'unidad', emoji: '🫑' },
      { nombre: 'Lechuga americana', precio: 800, unidad: 'unidad', emoji: '🥬' },
      { nombre: 'Culantro', precio: 300, unidad: 'rollo', emoji: '🌿' },
      { nombre: 'Elote', precio: 400, unidad: 'unidad', emoji: '🌽' }
    ] },
    { nombre: 'Frutas', items: [
      { nombre: 'Banano', precio: 100, unidad: 'unidad', emoji: '🍌' },
      { nombre: 'Piña', precio: 1200, unidad: 'unidad', emoji: '🍍' },
      { nombre: 'Papaya', precio: 1100, unidad: 'kg', paso: 0.5, emoji: '🍈' },
      { nombre: 'Aguacate', precio: 700, unidad: 'unidad', emoji: '🥑' },
      { nombre: 'Limón mandarina', precio: 1000, unidad: 'kg', paso: 0.5, emoji: '🍋' },
      { nombre: 'Fresas', desc: 'Caja de 500 g', precio: 1800, unidad: 'caja', emoji: '🍓', agotado: true }
    ] },
    { nombre: 'Para la olla', items: [
      { nombre: 'Combo para olla de carne', desc: 'Yuca, chayote, elote, papa, zanahoria, ñampí y culantro', precio: 3500, unidad: 'combo', emoji: '🍲' },
      { nombre: 'Plátano maduro', precio: 350, unidad: 'unidad', emoji: '🍌' },
      { nombre: 'Yuca', precio: 900, unidad: 'kg', paso: 0.5, emoji: '🥔' }
    ] },
    { nombre: 'Abarrotes', items: [
      { nombre: 'Huevos', desc: 'Cartón de 15', precio: 2600, unidad: 'cartón', emoji: '🥚' },
      { nombre: 'Queso Turrialba', precio: 4200, unidad: 'kg', paso: 0.5, emoji: '🧀' },
      { nombre: 'Tortillas', desc: 'Paquete de 10', precio: 900, unidad: 'paquete', emoji: '🫓' }
    ] }
  ]
};

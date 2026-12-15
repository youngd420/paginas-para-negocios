// Datos de este negocio. Es lo único que cambia de un cliente a otro.
// whatsapp: número con código de país, ej. '50688887777'. Vacío = modo demostración.
window.NEGOCIO = {
  nombre: 'Soda La Esquina',
  lema: 'Comida casera de la abuela, todos los días',
  whatsapp: '',
  direccion: 'Alajuela centro',
  horarioTexto: 'Lun a sáb · 6:00 a. m. – 4:00 p. m.',
  // 0 = domingo … 6 = sábado. null = cerrado.
  horario: { 0: null, 1: ['06:00', '16:00'], 2: ['06:00', '16:00'], 3: ['06:00', '16:00'], 4: ['06:00', '16:00'], 5: ['06:00', '16:00'], 6: ['06:00', '16:00'] },
  color: '#c2410c',
  colorSuave: '#fff1e6',
  pagos: ['Efectivo', 'SINPE Móvil'],
  entrega: { domicilio: true, costo: 1000, minimo: 4000, zona: 'Alajuela centro y alrededores (2 km)' },
  categorias: [
    { nombre: 'Desayunos', items: [
      { nombre: 'Gallo pinto con huevo', desc: 'Pinto, huevo al gusto, natilla y tortilla', precio: 2200, emoji: '🍳' },
      { nombre: 'Desayuno tico completo', desc: 'Pinto, huevo, plátano maduro, queso y café', precio: 3000, emoji: '☕' },
      { nombre: 'Tortilla con queso', desc: 'Tortilla de maíz palmeada', precio: 1200, emoji: '🫓' }
    ] },
    { nombre: 'Casados', items: [
      { nombre: 'Casado con pollo', desc: 'Arroz, frijoles, ensalada, maduro y picadillo', precio: 3500, emoji: '🍗' },
      { nombre: 'Casado con bistec', desc: 'Bistec encebollado con todo', precio: 3800, emoji: '🥩' },
      { nombre: 'Casado con pescado', desc: 'Filete empanizado', precio: 4200, emoji: '🐟' },
      { nombre: 'Casado vegetariano', desc: 'Con tortas de vegetales', precio: 3200, emoji: '🥗' }
    ] },
    { nombre: 'Platos del día', items: [
      { nombre: 'Arroz con pollo', desc: 'Con papas tostadas y ensalada', precio: 3200, emoji: '🍚' },
      { nombre: 'Olla de carne', desc: 'Solo los viernes', precio: 3500, emoji: '🍲', agotado: true }
    ] },
    { nombre: 'Bocas', items: [
      { nombre: 'Empanada de carne', precio: 800, emoji: '🥟' },
      { nombre: 'Patacones con frijoles', precio: 2000, emoji: '🍌' }
    ] },
    { nombre: 'Bebidas', items: [
      { nombre: 'Café chorreado', precio: 800, emoji: '☕' },
      { nombre: 'Fresco natural', desc: 'Cas, mora o maracuyá', precio: 1000, emoji: '🥤' },
      { nombre: 'Agua 600 ml', precio: 700, emoji: '💧' }
    ] },
    { nombre: 'Postres', items: [
      { nombre: 'Tres leches', precio: 1500, emoji: '🍰' },
      { nombre: 'Arroz con leche', precio: 1000, emoji: '🍮' }
    ] }
  ]
};

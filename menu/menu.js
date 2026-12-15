/* Menú digital con pedidos por WhatsApp.
   Cada negocio tiene su carpeta con index.html y datos.js (window.NEGOCIO).
   Si NEGOCIO.whatsapp está vacío, la página queda en modo demostración:
   en vez de abrir WhatsApp, muestra cómo le llegaría el pedido al negocio. */
(() => {
  const N = window.NEGOCIO;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const col = n => '₡' + Math.round(n).toLocaleString('es-CR').replace(/,/g, ' ');
  const DEMO = !N.whatsapp;
  const KEY = 'menu:' + location.pathname;

  // Productos con id estable: categoría + posición
  const items = [];
  N.categorias.forEach((c, ci) => c.items.forEach((it, ii) => items.push({ ...it, id: ci + '-' + ii, cat: c.nombre, paso: it.paso || 1, unidad: it.unidad || '' })));
  const byId = id => items.find(i => i.id === id);
  const cant = (it, q) => {
    if (!it.unidad || it.unidad === 'unidad') return String(q);
    const n = Number.isInteger(q) ? q : q.toLocaleString('es-CR');
    return n + ' ' + it.unidad;
  };

  let cart = {}; try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { } };
  let cat = 'Todo', q = '', entrega = N.entrega?.domicilio ? 'Recoger' : 'Recoger', pago = (N.pagos || ['Efectivo'])[0];

  /* ---------- encabezado ---------- */
  document.title = N.nombre + ' · Menú y pedidos';
  document.documentElement.style.setProperty('--c', N.color || '#c2410c');
  if (N.colorSuave) document.documentElement.style.setProperty('--c2', N.colorSuave);
  $('#nombre').textContent = N.nombre;
  $('#lema').textContent = N.lema || '';
  $('#demo').hidden = !DEMO;
  if (N.notasEjemplo) $('#notas').placeholder = N.notasEjemplo;
  $('#q').placeholder = N.buscarEjemplo || 'Buscar en el menú…';

  function abierto() {
    const h = N.horario && N.horario[new Date().getDay()];
    if (!h) return false;
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
    const t = s => { const [a, b] = s.split(':').map(Number); return a * 60 + b; };
    return m >= t(h[0]) && m < t(h[1]);
  }
  const ab = abierto();
  $('#meta').innerHTML = [
    N.horario ? `<span class="pill ${ab ? 'open' : 'closed'}">${ab ? 'Abierto ahora' : 'Cerrado ahora'}</span>` : '',
    N.horarioTexto ? `<span class="pill">🕒 ${esc(N.horarioTexto)}</span>` : '',
    N.direccion ? `<span class="pill">📍 ${esc(N.direccion)}</span>` : '',
    N.entrega?.domicilio ? `<span class="pill">🛵 Entrega ${N.entrega.costo ? col(N.entrega.costo) : 'gratis'}</span>` : ''
  ].join('');

  /* ---------- lista ---------- */
  const cats = ['Todo', ...N.categorias.map(c => c.nombre)];
  function chips() {
    $('#chips').innerHTML = cats.map(c => `<button class="chip ${c === cat ? 'on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  }
  function card(it) {
    const n = cart[it.id] || 0;
    const per = it.unidad && it.unidad !== 'unidad' ? ` <span>/ ${esc(it.unidad)}</span>` : '';
    return `<div class="item">
      <div class="emo" aria-hidden="true">${esc(it.emoji || '🍽️')}</div>
      <div class="info"><b>${esc(it.nombre)}</b>${it.desc ? `<small>${esc(it.desc)}</small>` : ''}
        ${it.agotado ? '<div class="out">Agotado por hoy</div>' : `<div class="price">${col(it.precio)}${per}</div>`}</div>
      ${it.agotado ? '' : `<div class="qty">${n ? `<button data-m="${it.id}" aria-label="Quitar ${esc(it.nombre)}">−</button><output>${esc(cant(it, n))}</output>` : ''}<button class="add" data-p="${it.id}" aria-label="Agregar ${esc(it.nombre)}">+</button></div>`}
    </div>`;
  }
  function lista() {
    const t = q.trim().toLowerCase();
    const vis = items.filter(i => (cat === 'Todo' || i.cat === cat) && (!t || (i.nombre + ' ' + (i.desc || '')).toLowerCase().includes(t)));
    if (!vis.length) { $('#lista').innerHTML = '<p class="empty">No encontramos ese producto.</p>'; return; }
    const grupos = [...new Set(vis.map(i => i.cat))];
    $('#lista').innerHTML = grupos.map(g => `<h2>${esc(g)}</h2><div class="grid">${vis.filter(i => i.cat === g).map(card).join('')}</div>`).join('');
  }
  function total() { return Object.entries(cart).reduce((a, [id, n]) => { const it = byId(id); return it ? a + it.precio * n : a; }, 0); }
  function barra() {
    const cnt = Object.keys(cart).length;
    $('#cart').hidden = !cnt;
    $('#cart-t').textContent = cnt + (cnt === 1 ? ' producto' : ' productos') + ' · ' + col(total());
  }
  function pintar() { chips(); lista(); barra(); }

  $('#chips').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; pintar(); };
  $('#q').oninput = e => { q = e.target.value; lista(); };
  $('#lista').onclick = e => {
    const p = e.target.closest('[data-p]'), m = e.target.closest('[data-m]');
    if (p) { const it = byId(p.dataset.p); cart[it.id] = +((cart[it.id] || 0) + it.paso).toFixed(3); }
    else if (m) { const it = byId(m.dataset.m); const n = +((cart[it.id] || 0) - it.paso).toFixed(3); if (n > 0) cart[it.id] = n; else delete cart[it.id]; }
    else return;
    save(); lista(); barra();
  };

  /* ---------- pedido ---------- */
  const dlg = $('#pedido');
  function resumen() {
    const sub = total();
    const envio = entrega === 'A domicilio' ? (N.entrega?.costo || 0) : 0;
    $('#lines').innerHTML = (N.horario && !abierto() ? '<p class="note">⏰ Ahora estamos cerrados: su pedido se atiende apenas abramos.</p>' : '')
      + Object.entries(cart).map(([id, n]) => { const it = byId(id); return it ? `<div class="line"><span>${esc(cant(it, n))} × ${esc(it.nombre)}</span><b>${col(it.precio * n)}</b></div>` : ''; }).join('')
      + (envio ? `<div class="line"><span>Entrega a domicilio</span><b>${col(envio)}</b></div>` : '');
    $('#tot').innerHTML = `<span>Total</span><span>${col(sub + envio)}</span>`;
    $('#dir-box').hidden = entrega !== 'A domicilio';
    const min = N.entrega?.minimo || 0;
    $('#min').textContent = entrega === 'A domicilio' && min && sub < min ? `El pedido mínimo para entrega es ${col(min)}.` : '';
    $('#seg-entrega').innerHTML = ['Recoger', ...(N.entrega?.domicilio ? ['A domicilio'] : [])].map(x => `<button type="button" class="${x === entrega ? 'on' : ''}" data-e="${x}">${x === 'Recoger' ? 'Recojo en el local' : 'A domicilio'}</button>`).join('');
    $('#seg-pago').innerHTML = (N.pagos || ['Efectivo']).map(x => `<button type="button" class="${x === pago ? 'on' : ''}" data-g="${esc(x)}">${esc(x)}</button>`).join('');
    $('#zona').textContent = N.entrega?.zona ? 'Entregamos en: ' + N.entrega.zona : '';
    return { sub, envio };
  }
  $('#cart').onclick = () => { $('#err').textContent = ''; resumen(); dlg.showModal(); };
  $('#cerrar').onclick = () => dlg.close();
  $('#seg-entrega').onclick = e => { const b = e.target.closest('[data-e]'); if (b) { entrega = b.dataset.e; resumen(); } };
  $('#seg-pago').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { pago = b.dataset.g; resumen(); } };

  function mensaje() {
    const { sub, envio } = resumen();
    const L = [`¡Hola ${N.nombre}! Quiero hacer un pedido:`, ''];
    Object.entries(cart).forEach(([id, n]) => { const it = byId(id); if (it) L.push(`• ${cant(it, n)} × ${it.nombre} — ${col(it.precio * n)}`); });
    if (envio) L.push(`• Entrega a domicilio — ${col(envio)}`);
    L.push('', `*Total: ${col(sub + envio)}*`, '', `Nombre: ${$('#nom').value.trim()}`, `Entrega: ${entrega === 'Recoger' ? 'Paso a recogerlo' : 'A domicilio'}`);
    if (entrega === 'A domicilio') L.push(`Dirección: ${$('#dir').value.trim()}`);
    L.push(`Pago: ${pago}`);
    const notas = $('#notas').value.trim(); if (notas) L.push(`Notas: ${notas}`);
    return L.join('\n');
  }
  $('#enviar').onclick = () => {
    const { sub } = resumen();
    if (!$('#nom').value.trim()) { $('#err').textContent = 'Escriba su nombre.'; $('#nom').focus(); return; }
    if (entrega === 'A domicilio' && !$('#dir').value.trim()) { $('#err').textContent = 'Escriba la dirección de entrega.'; $('#dir').focus(); return; }
    if (entrega === 'A domicilio' && N.entrega?.minimo && sub < N.entrega.minimo) { $('#err').textContent = `El pedido mínimo para entrega es ${col(N.entrega.minimo)}.`; return; }
    const txt = mensaje();
    if (DEMO) { $('#msg').textContent = txt; dlg.close(); $('#vista').showModal(); return; }
    window.open('https://wa.me/' + N.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(txt), '_blank');
  };
  $('#vista-cerrar').onclick = () => $('#vista').close();
  $('#vaciar').onclick = () => { cart = {}; save(); $('#vista').close(); pintar(); };

  pintar();
})();

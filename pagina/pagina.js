/* Página de una sola página: todo sale de window.SITIO (datos.js).
   Si SITIO.whatsapp está vacío, los botones de WhatsApp solo avisan que es una demostración. */
(() => {
  const S = window.SITIO;
  const $ = s => document.querySelector(s);
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DEMO = !S.whatsapp;
  const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3z"/></svg>';
  const waLink = txt => 'https://wa.me/' + String(S.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(txt || S.mensajeWhatsapp || 'Hola, quisiera información.');

  document.title = S.nombre + (S.tituloExtra ? ' · ' + S.tituloExtra : '');
  const meta = document.querySelector('meta[name=description]'); if (meta) meta.content = S.descripcion || S.lema || '';
  document.documentElement.style.setProperty('--c', S.color);
  document.documentElement.style.setProperty('--c2', S.colorSuave);
  $('#demo').hidden = !DEMO;

  const btnWA = (cls, txt) => `<a class="btn wa ${cls || ''}" data-wa href="${DEMO ? '#' : esc(waLink())}" target="_blank" rel="noopener">${WA}${esc(txt)}</a>`;

  $('#nav').innerHTML = `<div class="wrap"><b>${esc(S.nombre)}</b><div class="links">
      ${S.servicios ? '<a href="#ofrecemos">Lo que ofrecemos</a>' : ''}<a href="#horario">Horario</a><a href="#ubicacion">Ubicación</a></div>
      ${btnWA('sm', 'Escríbanos')}</div>`;

  $('#hero').innerHTML = `<div class="wrap"><div>
      ${S.etiqueta ? `<span class="kicker">${esc(S.etiqueta)}</span>` : ''}
      <h1>${esc(S.titular || S.nombre)}</h1><p>${esc(S.lema)}</p>
      <div class="ctas">${btnWA('', 'Pedir por WhatsApp')}
        ${S.enlacePedido ? `<a class="btn main" href="${esc(S.enlacePedido.url)}">${esc(S.enlacePedido.texto)}</a>` : ''}
        <a class="btn ghost" href="#ubicacion">Cómo llegar</a></div>
    </div><div class="art" aria-hidden="true">${esc(S.emoji || '🏪')}</div></div>`;

  if (S.servicios) $('#ofrecemos').innerHTML = `<div class="wrap"><h2>${esc(S.serviciosTitulo || 'Lo que ofrecemos')}</h2><p class="sub">${esc(S.serviciosSub || '')}</p>
      <div class="cards">${S.servicios.map(s => `<div class="card"><div class="e" aria-hidden="true">${esc(s.emoji)}</div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></div>`).join('')}</div></div>`;
  else $('#ofrecemos').hidden = true;

  if (S.porQue) $('#porque').innerHTML = `<div class="wrap"><h2 style="margin-bottom:22px">${esc(S.porQueTitulo || '¿Por qué nosotros?')}</h2><ul class="why">${S.porQue.map(p => `<li><span>${esc(p)}</span></li>`).join('')}</ul></div>`;
  else $('#porque').hidden = true;

  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const hoy = new Date().getDay(), h = S.horario || {};
  const fmt = s => { let [a, b] = s.split(':').map(Number); const pm = a >= 12; a = a % 12 || 12; return a + ':' + String(b).padStart(2, '0') + (pm ? ' p. m.' : ' a. m.'); };
  const ahora = (() => { const x = h[hoy]; if (!x) return false; const d = new Date(), m = d.getHours() * 60 + d.getMinutes(), t = s => { const [a, b] = s.split(':').map(Number); return a * 60 + b; }; return m >= t(x[0]) && m < t(x[1]); })();
  const orden = [1, 2, 3, 4, 5, 6, 0];
  const mapa = S.mapa ? `<iframe class="map" loading="lazy" title="Mapa de ${esc(S.nombre)}" src="https://maps.google.com/maps?q=${encodeURIComponent(S.mapa)}&z=16&output=embed"></iframe>` : '';
  $('#visita').innerHTML = `<div class="wrap visit">
      <div id="horario"><h2>Horario</h2><p class="estado ${ahora ? 'si' : 'no'}">${ahora ? '● Abierto ahora' : '● Cerrado ahora'}</p>
        <table>${orden.map(d => `<tr class="${d === hoy ? 'hoy' : ''}"><td>${DIAS[d]}</td><td>${h[d] ? fmt(h[d][0]) + ' – ' + fmt(h[d][1]) : 'Cerrado'}</td></tr>`).join('')}</table></div>
      <div id="ubicacion"><h2>Ubicación</h2>${mapa}<p class="dir">📍 ${esc(S.direccion)}</p></div></div>`;

  $('#cta').innerHTML = `<div class="cta"><h2>${esc(S.cierreTitulo || '¿Le ayudamos?')}</h2><p>${esc(S.cierreTexto || 'Escríbanos y le respondemos en minutos.')}</p>${btnWA('', 'Escribir por WhatsApp')}</div>`;
  $('#pie').innerHTML = `<div class="wrap">${esc(S.nombre)} · ${esc(S.direccion)}${S.telefono ? ' · Tel. ' + esc(S.telefono) : ''}<br><a href="../../">Página hecha por Roger</a></div>`;
  $('#float').innerHTML = WA;

  // En la demostración, los botones de WhatsApp no salen a ningún número
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-wa], #float');
    if (!a) return;
    if (!DEMO) { if (a.id === 'float') window.open(waLink(), '_blank'); return; }
    e.preventDefault();
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = 'Demostración: aquí se abriría el WhatsApp del negocio con un mensaje listo.';
    document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
  });
})();

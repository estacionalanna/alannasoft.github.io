// Lógica compartida: las reglas del Camino (igual que Mundo.gd del juego) y el dibujo del mapa.
// Todo sale de datos.js, que es una copia de datos/mundo.json y datos/personajes.json.
window.Piki = (() => {
  const P = window.PIKI;
  const C = {}; P.ciudades.forEach(c => C[c.id] = c);
  const J = {}; P.jugadores.forEach(j => J[j.id] = j);
  const R = {}; P.regiones.forEach(r => R[r.id] = r);
  const T = {}; P.torneos.forEach(t => T[t.id] = t);
  const NIVEL = ['Fácil', 'Normal', 'Difícil'];
  const RONDA = ['Cuartos de final', 'Semifinal', 'Final'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const nombre = id => C[id] ? C[id].nombre : (id === 'polideportivo' ? 'Polideportivo' : id);
  const color = r => `var(--${r})`;
  // Victorias para conquistar una ciudad en esa dificultad (60 puntos: 12, 15 o 20 por victoria)
  const victorias = n => Math.ceil(P.puntosCiudad / P.puntosVictoria[n]);
  const deRegion = r => P.orden.filter(id => C[id].region === r);
  const copaDe = r => P.torneos.find(t => t.region === r);
  const lugar = id => P.orden.indexOf(id) + 1;
  const ciudadDeJugador = j => (P.ciudades.find(c => c.rival === j) || {}).id || '';

  // Imágenes
  const imgCancha = id => `img/canchas/${id}.webp`;
  const imgJugador = (id, pose) => `img/jugadores/${id}_${pose || J[id].pose}.webp`;
  const imgPelotaCiudad = id => id === P.orden[0] ? 'img/pelotas/clasica.svg' : `img/pelotas/c_${id}.svg`;
  const imgPelotaCopa = t => `img/pelotas/${T[t].region || 'paraguay'}.svg`;
  const nombrePelotaCopa = t => t === 'copa_paraguay' ? 'Pelota Dorada' : `Pelota ${R[T[t].region].nombre}`;

  // Las 3 rondas de una copa: cancha, rival y dificultad (igual que Mundo.gd)
  function rondas(tid) {
    const t = T[tid];
    const canchas = t.canchas || deRegion(t.region);
    const base = t.rivales || deRegion(t.region).map(id => C[id].rival).filter(Boolean);
    return RONDA.map((nom, i) => ({ nombre: nom, cancha: canchas[i % canchas.length], rival: base[i] || '', nivel: t.niveles[Math.min(i, t.niveles.length - 1)] }));
  }

  // Las etapas en orden: cada ciudad y, después de la última de una región, su copa. Al final, la Copa Paraguay.
  function etapas() {
    const lista = [];
    P.orden.forEach(id => {
      lista.push({ tipo: 'ciudad', id, region: C[id].region });
      const rc = deRegion(C[id].region);
      if (rc[rc.length - 1] === id) { const t = copaDe(C[id].region); if (t) lista.push({ tipo: 'copa', id: t.id, region: t.region }); }
    });
    const fin = P.torneos.find(t => t.requiere_torneos);
    if (fin) lista.push({ tipo: 'final', id: fin.id });
    return lista;
  }

  // Lo que se gana al conquistar una ciudad
  function alConquistar(id) {
    const i = P.orden.indexOf(id), sale = [];
    const sig = P.orden[i + 1];
    if (sig) sale.push({ img: imgPelotaCiudad(sig), txt: `Se abre ${nombre(sig)} y su pelota` });
    const loc = C[id].rival;
    if (loc && !P.iniciales.includes(loc)) sale.push({ img: imgJugador(loc), txt: `${J[loc].apodo} pasa a tu equipo` });
    const rc = deRegion(C[id].region);
    if (rc[rc.length - 1] === id) { const t = copaDe(C[id].region); sale.push({ img: imgPelotaCopa(t.id), txt: `Con las ${rc.length} ciudades de ${R[t.region].nombre} conquistadas se abre la ${t.nombre}` }); }
    return sale;
  }

  // Texto del rival de una ciudad
  function rivalTexto(id) {
    const r = C[id].rival;
    return r ? `${J[r].apodo}, el local` : 'Un rival del plantel, siempre el mismo';
  }

  // HTML de la hoja de detalle de una etapa
  function detalle(e) {
    if (e.tipo === 'ciudad') {
      const c = C[e.id], r = c.rival;
      return `<div class="foto" style="background-image:url(${imgCancha(c.id)})"></div><div class="cuerpo">
        <span class="etq" style="background:${color(c.region)}">${esc(R[c.region].nombre)} · ciudad ${lugar(c.id)} de ${P.orden.length}</span>
        <h2 style="margin-top:8px">${esc(c.nombre)}</h2>
        <p class="suave" style="margin:6px 0 0">Hay que juntar ${P.puntosCiudad} puntos ganando acá. Elegís la dificultad en cada partido y se pueden mezclar.</p>
        <div class="wins">${NIVEL.map((n, k) => `<div><b>${victorias(k)}</b><span>${n} · +${P.puntosVictoria[k]}</span></div>`).join('')}</div>
        <ul class="lista"><li>${r ? `<img src="${imgJugador(r)}" alt="">` : '<img src="img/icono.png" alt="">'}<div><b>Rival:</b> ${esc(rivalTexto(c.id))}</div></li></ul>
        <h3 style="margin-top:20px">Al conquistarla</h3>
        <ul class="lista">${alConquistar(c.id).map(s => `<li><img src="${s.img}" alt=""><div>${esc(s.txt)}</div></li>`).join('')}</ul>
        <p class="suave" style="font-size:14px;margin-top:14px">Estrellas: 1 por ganar, 2 si te hacen ${P.contra2} puntos o menos, 3 si ganás sin recibir puntos.</p>`;
    }
    const t = T[e.id], fin = !!t.requiere_torneos;
    const req = fin ? `Se abre al ganar las ${t.requiere_torneos.length} copas de región: ${t.requiere_torneos.map(x => T[x].nombre).join(', ')}.`
      : `Se abre al conquistar las ${deRegion(t.region).length} ciudades de ${R[t.region].nombre}: ${deRegion(t.region).map(nombre).join(', ')}.`;
    const rs = rondas(t.id);
    return `<div class="foto" style="background-image:url(${imgCancha(rs[2].cancha)})"></div><div class="cuerpo">
      <span class="etq" style="background:${fin ? 'var(--oro2)' : color(t.region)}">${fin ? 'La gran final' : 'Copa de región'}</span>
      <h2 style="margin-top:8px">${esc(t.nombre)}</h2>
      <p class="suave" style="margin:6px 0 0">${esc(req)} Son 3 partidos seguidos: si perdés quedás afuera y la volvés a intentar cuando quieras.</p>
      <div style="display:grid;gap:10px;margin-top:14px">${rs.map(x => `<div class="ronda"><img src="${x.rival ? imgJugador(x.rival) : 'img/icono.png'}" alt=""><div><b>${x.nombre}</b><br>
        <span class="suave">${x.rival ? esc(J[x.rival].apodo) : 'Rival sorteado del plantel'} · ${esc(nombre(x.cancha))} · ${NIVEL[x.nivel]}</span></div></div>`).join('')}</div>
      <p class="suave" style="font-size:14px;margin-top:10px">Si jugás con uno de esos rivales, entra otro del plantel en su lugar.</p>
      <h3 style="margin-top:20px">Premio</h3>
      <ul class="lista"><li><img src="${imgPelotaCopa(t.id)}" alt=""><div>${esc(nombrePelotaCopa(t.id))}${fin ? ' y el premio Campeón del Paraguay' : ''}</div></li></ul>`;
  }

  // --- El mapa: un camino que baja serpenteando, una fila por etapa ---
  // Devuelve {alto, nodos:[{e,x,y,el}], segs:[path...]} y dibuja todo dentro de "caja".
  function dibujarMapa(caja, ancho, op = {}) {
    const lista = etapas(), fila = op.fila || 118, arriba = op.arriba || 70;
    const nodos = []; let k = 0;
    lista.forEach((e, i) => {
      let x;
      if (e.tipo === 'ciudad') { x = 0.5 + 0.27 * Math.sin(k * 1.05); k++; }
      else x = 0.5;
      nodos.push({ e, i, x: x * ancho, y: arriba + i * fila + (e.tipo === 'final' ? 70 : 0) });
    });
    // Las copas van al costado del camino (el camino sigue sin pasar por ellas)
    nodos.forEach((n, i) => {
      if (n.e.tipo !== 'copa') return;
      const a = nodos[i - 1], b = nodos[i + 1];
      const medio = (a.x + b.x) / 2;
      n.x = medio < ancho / 2 ? ancho * 0.8 : ancho * 0.2;
      n.desde = a;
    });
    const alto = nodos[nodos.length - 1].y + 170;
    const camino = nodos.filter(n => n.e.tipo !== 'copa');
    // Curvas suaves entre nodos del camino
    const segs = [];
    for (let i = 0; i < camino.length - 1; i++) {
      const a = camino[i], b = camino[i + 1], dy = (b.y - a.y) * 0.5;
      segs.push({ a, b, d: `M${a.x},${a.y} C${a.x},${a.y + dy} ${b.x},${b.y - dy} ${b.x},${b.y}` });
    }
    // Bandas de región
    const bandas = P.regiones.map(r => {
      const ns = nodos.filter(n => n.e.region === r.id);
      return { r, y0: ns[0].y - fila / 2, y1: ns[ns.length - 1].y + fila / 2 };
    });
    const svg = `<svg width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}" style="position:absolute;inset:0" aria-hidden="true">
      ${bandas.map(b => `<rect x="0" y="${b.y0}" width="${ancho}" height="${b.y1 - b.y0}" fill="${color(b.r.id)}" opacity=".13"/>
        <text x="14" y="${b.y0 + 30}" fill="${color(b.r.id)}" style="font:28px 'Lilita One',sans-serif;filter:brightness(1.35)">${esc(b.r.nombre)}</text>`).join('')}
      ${nodos.filter(n => n.desde).map(n => `<path d="M${n.desde.x},${n.desde.y} Q${n.x},${n.desde.y} ${n.x},${n.y}" fill="none" stroke="var(--oro)" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>`).join('')}
      ${segs.map(s => `<path d="${s.d}" fill="none" stroke="#06102a" stroke-width="26" stroke-linecap="round"/>`).join('')}
      ${segs.map(s => `<path d="${s.d}" fill="none" stroke="#2b3c66" stroke-width="18" stroke-linecap="round"/>`).join('')}
      ${segs.map((s, i) => `<path class="seg" data-i="${i}" d="${s.d}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-dasharray="10 10"/>`).join('')}
    </svg>`;
    const html = nodos.map((n, i) => {
      const e = n.e;
      if (e.tipo === 'ciudad') {
        return `<button class="nodo ciudad" data-i="${i}" style="left:${n.x}px;top:${n.y}px;--c:${color(e.region)}" aria-label="${esc(nombre(e.id))}">
          <span class="disco" style="background-image:url(${imgCancha(e.id)})"><i>${lugar(e.id)}</i></span>
          <span class="nom">${esc(nombre(e.id))}</span><span class="gana" data-gana></span></button>`;
      }
      const t = T[e.id], fin = e.tipo === 'final';
      return `<button class="nodo ${fin ? 'final' : 'copa'}" data-i="${i}" style="left:${n.x}px;top:${n.y}px" aria-label="${esc(t.nombre)}">
        <span class="trofeo"><img src="${imgPelotaCopa(t.id)}" alt=""></span><span class="nom">${esc(t.nombre)}</span><span class="gana">3 partidos seguidos</span></button>`;
    }).join('');
    caja.style.height = alto + 'px';
    caja.innerHTML = svg + html;
    nodos.forEach((n, i) => n.el = caja.querySelector(`.nodo[data-i="${i}"]`));
    return { alto, nodos, segs, caja };
  }

  return { P, C, J, R, T, NIVEL, esc, nombre, color, victorias, deRegion, lugar, ciudadDeJugador, imgCancha, imgJugador, imgPelotaCiudad, imgPelotaCopa, nombrePelotaCopa, rondas, etapas, alConquistar, rivalTexto, detalle, dibujarMapa };
})();

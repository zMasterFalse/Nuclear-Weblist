const datosBase = {
  "EASY": [
    { id: "1a", personaje: "General", nombre: "Sentada", desc: "Completa el Pre-Loop hasta Matar a El Trono y, Sentarse", req: ["Solo eso"], tags: ["Pre-Loop", "Lentos"] },
    { id: "1b", personaje: "General", nombre: "Loopeada", desc: "Completa el Pre-Loop hasta Matar al Trono 2 y, Llegar Post-Loop", req: ["Destruir los 4 Generadores"], tags: ["Post-Loop", "Lentos"] },
  ],
  "MEDIUM": [
    { id: "2a", personaje: "Crystal", nombre: "Sin Escudo", desc: "Completa el Pre-Loop hasta Matar a El Trono con Crystal, Sin usar su Habilidad ni una sola vez", req: ["No usar su Habilidad"], tags: ["Pre-Loop", "Sin Habilidades", "Lentos"] },
    { id: "2b", personaje: "YV", nombre: "Solo Melee", desc: "Completa el Pre-Loop hasta Matar a El Trono con YV, Usando unicamente Armas a Melee", req: ["Tener un Arma a Melee Dorada - [Opcional]"], tags: ["Pre-Loop", "Sin Habilidades", "Arma Inicial", "Armas Doradas", "Armas a Melee", "Lentos"] },
    { id: "2c", personaje: "YC", nombre: "Sin Lloros", desc: "Completa el Pre-Loop hasta Matar a El Trono con YC, Sin usar su Habilidad ni una sola vez", req: ["No usar su Habilidad"], tags: ["Pre-Loop", "Sin Habilidades", "Lentos"] },
    { id: "2d", personaje: "General", nombre: "Sin Interfaz", desc: "Completa el Pre-Loop hasta Matar a El Trono sin Interfaz, Desactivandolo en Ajustes de Video", req: ["Tener la Interfaz desactivada"], tags: ["Pre-Loop", "Rápidos", "Cualquier Personaje", "Sin Interfaz"] },
  ],
  "HARD": [
    { id: "3a", personaje: "Rebel", nombre: "Sin Vidas, Sin Curas", desc: "Completa el Pre-Loop hasta Matar a El Trono con Rebel, Sin recoger ni un drop de HP, Ni Curarse mediante Cofres de Salud o Mutaciones", req: ["Crown of Life - [Opcional]"], tags: ["Pre-Loop", "Sin Drops", "Sin Curas", "Sin Mutaciones", "Lentos"] },
    { id: "3b", personaje: "YC", nombre: "Solo Lloros", desc: "Completa el Pre-Loop hasta Matar a El Trono con YC, Usando unicamente su Habilidad, Y sin Disparar ni una sola vez", req: ["Solo usar su habilidad"], tags: ["Pre-Loop", "Solo Habilidades", "Lentos"] },
    { id: "3c", personaje: "Chicken", nombre: "¡Armas Boomerang!", desc: "Completa el Pre-Loop hasta Matar a El Trono con Chicken, Usando unicamente su Habilidad, Y sin Disparar ni una sola vez", req: ["Solo usar su Habilidad"], tags: ["Pre-Loop", "Solo Habilidades", "Tardados"] },
  ],
  "VERY HARD": [
    { id: "4a", personaje: "General", nombre: "Revolver unico", desc: "Completa el Pre-Loop hasta Matar a El Trono con Todos los personajes, Usando unicamente el Revolver Inicial, Y sin usar ningun tipo diferente de Arma", req: ["Tener todos los Personajes Desbloqueados", "(No cuentan los Personajes Secretos)"], tags: ["Pre-Loop", "Varios Personajes", "Arma Inicial", "Solo Revolver", "Tardados"] },
    { id: "4b", personaje: "General", nombre: "Nao Nao Nightmare", desc: "Consigue Todas las Coronas para Todos los personajes", req: ["Tener Todos los Personajes Desbloqueados", "(No cuentan los Personajes Secretos)"], tags: ["Pre-Loop", "Varios Personajes", "Coronas", "Tardados"] },
  ]
};

const contenedorPrincipal = document.getElementById('contenedor-principal');
const contenedorTags = document.getElementById('contenedor-tags');
const selectDificultad = document.getElementById('filtro-dificultad');
const selectPersonaje = document.getElementById('filtro-personaje');
const buscador = document.getElementById('buscador');
const msjSinResultados = document.getElementById('sin-resultados');
const toggleOcultos = document.getElementById('toggle-ocultos');
const textProgreso = document.getElementById('contador-progreso');

let todosLosDesafios = [];
const dificultadesSet = new Set();
const personajesSet = new Set();
const tagsSet = new Set();

const ordenThronesco = ["Fish", "Crystal", "Eyes", "Melting", "Plant", "YV", "Steroids", "Robot", "Chicken", "Rebel", "Horror", "Rogue", "YC"];
const ordenTags = ["Pre-Loop", "Post-Loop", "Solo Habilidades", "Sin Habilidades", "Sin Interfaz", "Sin Disparar", "Sin Mutaciones", "Sin Curas", "Sin Drops", "Arma Inicial", "Armas a Melee", "Armas Doradas", "Solo Revolver", "Coronas", "Lentos", "Tardados", "Rápidos", "Varios Personajes", "Cualquier Personaje"];

function cargarDatos() {
  todosLosDesafios = [];
  dificultadesSet.clear(); personajesSet.clear(); tagsSet.clear();
  selectDificultad.innerHTML = '<option value="">Todas las dificultades</option>';
  selectPersonaje.innerHTML = '<option value="">Todos los personajes</option>';

  let datosCombinados = JSON.parse(JSON.stringify(datosBase));

  for (const [dificultad, lista] of Object.entries(datosCombinados)) {
    dificultadesSet.add(dificultad);
    lista.forEach(d => {
      if (d.personaje !== "General") personajesSet.add(d.personaje);
      if(d.tags) d.tags.forEach(t => tagsSet.add(t));
      todosLosDesafios.push({ ...d, dificultad });
    });
  }

  Array.from(dificultadesSet).sort().forEach(d => {
    selectDificultad.innerHTML += `<option value="${d}">${d}</option>`;
  });

  Array.from(personajesSet).sort((a, b) => {
    let posA = ordenThronesco.indexOf(a), posB = ordenThronesco.indexOf(b);
    if (posA === -1) posA = 999; if (posB === -1) posB = 999;
    return posA - posB;
  }).forEach(p => {
    selectPersonaje.innerHTML += `<option value="${p}">${p}</option>`;
  });

  contenedorTags.innerHTML = '';
  const tagsOrdenados = Array.from(tagsSet).sort((a, b) => {
    let posA = ordenTags.indexOf(a), posB = ordenTags.indexOf(b);
    if (posA === -1) posA = 999; if (posB === -1) posB = 999;
    if (posA === 999 && posB === 999) return a.localeCompare(b);
    return posA - posB;
  });

  tagsOrdenados.forEach(tag => {
    const label = document.createElement('label');
    label.className = 'tag-filtro';
    label.innerHTML = `<input type="checkbox" value="${tag}" onchange="this.parentElement.classList.toggle('activo', this.checked); renderizarLista();"> ${tag}`;
    contenedorTags.appendChild(label);
  });
}

function getColorProgreso(completados, total) {
  if (total === 0 || completados === 0) return 'var(--border)';
  if (completados === total) return '#00ff00';
  const ratio = completados / total;
  const r = 255;
  const g = Math.floor(153 + ((255 - 153) * ratio));
  return `rgb(${r}, ${g}, 0)`;
}

function actualizarContador() {
  let completados = 0;
  todosLosDesafios.forEach(d => {
    if (localStorage.getItem(d.id) === 'true') completados++;
  });
  const porcentaje = Math.round((completados / todosLosDesafios.length) * 100) || 0;
  textProgreso.textContent = `Progreso: ${completados} / ${todosLosDesafios.length} (${porcentaje}%)`;
}

function guardarEstadoCarpetas() {
  const estados = {};
  document.querySelectorAll('details').forEach(det => {
    const id = det.getAttribute('data-id');
    if (id) estados[id] = det.open;
  });
  return estados;
}

function renderizarLista() {
  const texto = buscador.value.toLowerCase();
  const difFiltro = selectDificultad.value;
  const pjFiltro = selectPersonaje.value;
  const tagsActivos = Array.from(document.querySelectorAll('.tag-filtro input:checked')).map(cb => cb.value);
  const ocultarCompletados = toggleOcultos.checked;
  const hayFiltroActivo = (texto !== "" || difFiltro !== "" || pjFiltro !== "" || tagsActivos.length > 0 || ocultarCompletados);
  const estadosPrevios = guardarEstadoCarpetas();

  const filtrados = todosLosDesafios.filter(d => {
    const matchTexto = d.nombre.toLowerCase().includes(texto) || d.desc.toLowerCase().includes(texto) || d.personaje.toLowerCase().includes(texto) || (d.tags && d.tags.some(t => t.toLowerCase().includes(texto)));
    const matchDif = difFiltro === "" || d.dificultad === difFiltro;
    const matchPj = pjFiltro === "" || d.personaje === pjFiltro;
    let matchTags = true;
    if (tagsActivos.length > 0) matchTags = tagsActivos.every(t => d.tags && d.tags.includes(t));
    const esCompletado = localStorage.getItem(d.id) === 'true';
    const matchOcultos = !ocultarCompletados || !esCompletado;
    return matchTexto && matchDif && matchPj && matchTags && matchOcultos;
  });

  contenedorPrincipal.innerHTML = '';
  actualizarContador();
  
  if (filtrados.length === 0) {
    msjSinResultados.style.display = 'block';
    return;
  } else {
    msjSinResultados.style.display = 'none';
  }

  const agrupado = {};
  filtrados.forEach(d => {
    if (!agrupado[d.dificultad]) agrupado[d.dificultad] = {};
    if (!agrupado[d.dificultad][d.personaje]) agrupado[d.dificultad][d.personaje] = [];
    agrupado[d.dificultad][d.personaje].push(d);
  });

  for (const [dificultad, personajes] of Object.entries(agrupado)) {
    const carpetaDif = document.createElement('details');
    carpetaDif.setAttribute('data-id', dificultad);
    if (estadosPrevios[dificultad] !== undefined) carpetaDif.open = estadosPrevios[dificultad];
    else if (hayFiltroActivo) carpetaDif.open = true; 

    const totalDif = todosLosDesafios.filter(d => d.dificultad === dificultad).length;
    const completadosDif = todosLosDesafios.filter(d => d.dificultad === dificultad && localStorage.getItem(d.id) === 'true').length;
    const colorDif = getColorProgreso(completadosDif, totalDif);
    
    carpetaDif.style.borderColor = colorDif;
    if (completadosDif > 0) carpetaDif.style.boxShadow = `0 0 10px ${colorDif}44`;
    carpetaDif.innerHTML = `<summary style="color: ${colorDif};">${dificultad} <span style="font-size: 0.6em; opacity: 0.7;">(${completadosDif}/${totalDif})</span></summary>`;

    const personajesOrdenados = Object.keys(personajes).sort((a, b) => {
      let posA = ordenThronesco.indexOf(a), posB = ordenThronesco.indexOf(b);
      if (posA === -1) posA = 999; if (posB === -1) posB = 999;
      return posA - posB;
    });

    for (const personaje of personajesOrdenados) {
      const lista = personajes[personaje];
      lista.sort((a, b) => a.id.localeCompare(b.id));

      const carpetaPj = document.createElement('details');
      carpetaPj.setAttribute('data-id', dificultad + "_" + personaje);
      if (estadosPrevios[dificultad + "_" + personaje] !== undefined) carpetaPj.open = estadosPrevios[dificultad + "_" + personaje];
      else if (hayFiltroActivo) carpetaPj.open = true; 

      const totalPj = todosLosDesafios.filter(d => d.personaje === personaje && d.dificultad === dificultad).length;
      const completadosPj = todosLosDesafios.filter(d => d.personaje === personaje && d.dificultad === dificultad && localStorage.getItem(d.id) === 'true').length;
      const colorPj = getColorProgreso(completadosPj, totalPj);

      carpetaPj.style.borderColor = colorPj;
      if (completadosPj > 0) carpetaPj.style.boxShadow = `inset 0 0 10px ${colorPj}33`;
      carpetaPj.innerHTML = `<summary style="color: ${colorPj};">${personaje} <span style="font-size: 0.6em; opacity: 0.7;">(${completadosPj}/${totalPj})</span></summary>`;

      lista.forEach(desafio => {
        const estaCompletado = localStorage.getItem(desafio.id) === 'true' ? 'checked' : '';
        let htmlReq = desafio.req && desafio.req.length > 0 ? `<div class="sub-requisitos">${desafio.req.join('<br>')}</div>` : '';
        let htmlDesc = desafio.desc && desafio.desc !== "" ? `<div class="descripcion-detallada">${desafio.desc}</div>` : '';
        
        let htmlTags = '';
        if (desafio.tags && desafio.tags.length > 0) {
          const tagsVisualesOrdenados = [...desafio.tags].sort((a, b) => {
            let posA = ordenTags.indexOf(a), posB = ordenTags.indexOf(b);
            if (posA === -1) posA = 999; if (posB === -1) posB = 999;
            if (posA === 999 && posB === 999) return a.localeCompare(b);
            return posA - posB;
          });
          htmlTags = `<div>${tagsVisualesOrdenados.map(t => `<span class="badge-tag">${t}</span>`).join('')}</div>`;
        }

        const datosParaOverlay = encodeURIComponent(JSON.stringify({nombre: desafio.nombre, personaje: desafio.personaje, desc: desafio.desc, req: desafio.req}));

        const label = document.createElement('label');
        label.className = 'caja-desafio';
        label.innerHTML = `
          <input type="checkbox" id="${desafio.id}" ${estaCompletado} onchange="manejarCambio(event, '${desafio.id}')">
          <span class="check-dibujado"></span>
          <div class="texto-desafio" style="max-width: calc(100% - 80px);">
            <strong>${desafio.nombre}</strong>
            ${htmlDesc}
            ${htmlReq}
            ${htmlTags}
          </div>
          <div class="botones-tarjeta">
            <button class="btn-mini" onclick="activarReto(event, '${datosParaOverlay}')" title="Jugar este reto">▶️</button>
          </div>
        `;
        carpetaPj.appendChild(label);
      });
      carpetaDif.appendChild(carpetaPj);
    }
    contenedorPrincipal.appendChild(carpetaDif);
  }
}

function activarReto(event, datosCodificados) {
  event.preventDefault();
  const data = JSON.parse(decodeURIComponent(datosCodificados));
  document.getElementById('overlay-titulo').textContent = data.nombre;
  document.getElementById('overlay-personaje').textContent = `Personaje: ${data.personaje}`;
  document.getElementById('overlay-desc').textContent = data.desc || "";
  let reqHTML = "";
  if (data.req && data.req.length > 0) {
    reqHTML = `<strong>Requisitos:</strong><br>` + data.req.join('<br>');
  }
  document.getElementById('overlay-req').innerHTML = reqHTML;
  document.body.classList.remove('modo-stream');
  document.body.classList.add('modo-overlay');
}

function manejarCambio(event, id) {
  const cb = event.target;
  const label = cb.parentElement;
  const checkSpan = cb.nextElementSibling;

  if (!cb.checked) {
    if (!cb.dataset.confirmar) {
      cb.checked = true;
      cb.dataset.confirmar = "true";
      label.classList.add('confirmar-off');
      checkSpan.textContent = "?";
      setTimeout(() => {
        if (cb.dataset.confirmar) {
          cb.dataset.confirmar = "";
          label.classList.remove('confirmar-off');
          checkSpan.textContent = "";
        }
      }, 2500);
    } else {
      cb.dataset.confirmar = "";
      label.classList.remove('confirmar-off');
      checkSpan.textContent = "";
      guardarProgreso(id, false);
    }
  } else {
    cb.dataset.confirmar = "";
    label.classList.remove('confirmar-off');
    checkSpan.textContent = "";
    guardarProgreso(id, true);
  }
}

function guardarProgreso(id, valor) {
  localStorage.setItem(id, valor);
  actualizarContador(); 
  renderizarLista();
}

buscador.addEventListener('input', renderizarLista);
selectDificultad.addEventListener('change', renderizarLista);
selectPersonaje.addEventListener('change', renderizarLista);
toggleOcultos.addEventListener('change', renderizarLista);

document.getElementById('btn-tema').addEventListener('click', () => {
  document.body.classList.toggle('tema-claro');
  const esClaro = document.body.classList.contains('tema-claro');
  localStorage.setItem('temaNT', esClaro ? 'claro' : 'oscuro');
});

if (localStorage.getItem('temaNT') === 'claro') {
  document.body.classList.add('tema-claro');
}

document.getElementById('btn-toggle-todo').addEventListener('click', () => {
  const detalles = document.querySelectorAll('details');
  const estanAbiertos = detalles[0] && detalles[0].open;
  detalles.forEach(d => { d.open = !estanAbiertos; });
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm("¿Seguro que quieres borrar TODO tu progreso?")) {
    localStorage.clear();
    cargarDatos();
    renderizarLista();
  }
});

document.getElementById('btn-exportar').addEventListener('click', () => {
  const ids = new Set(todosLosDesafios.map(d => d.id));
  const backup = { progreso: {} };
  ids.forEach(id => {
    const val = localStorage.getItem(id);
    if (val !== null) backup.progreso[id] = val;
  });
  const dataStr = JSON.stringify(backup);
  const blob = new Blob([dataStr], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = "NuclearWebList_Backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btn-importar').addEventListener('click', () => {
  document.getElementById('input-file').click();
});

let importPendiente = null;

document.getElementById('input-file').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);
      if (!data.progreso || typeof data.progreso !== 'object') {
        alert("Archivo incorrecto: falta 'progreso'.");
        return;
      }
      importPendiente = data.progreso;
      document.getElementById('modal-importar').style.display = 'flex';
    } catch (err) {
      alert("Error al importar. Archivo incorrecto.");
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

function cerrarModalImportar() {
  document.getElementById('modal-importar').style.display = 'none';
  importPendiente = null;
}

document.getElementById('btn-imp-cancelar').addEventListener('click', cerrarModalImportar);

document.getElementById('btn-imp-reemplazar').addEventListener('click', () => {
  if (!importPendiente) return;
  const claves = [];
  for (let i = 0; i < localStorage.length; i++) claves.push(localStorage.key(i));
  claves.forEach(k => { if (k !== 'temaNT') localStorage.removeItem(k); });
  for (const key in importPendiente) localStorage.setItem(key, importPendiente[key]);
  cerrarModalImportar();
  cargarDatos();
  renderizarLista();
  alert("Progreso reemplazado.");
});

document.getElementById('btn-imp-anadir').addEventListener('click', () => {
  if (!importPendiente) return;
  for (const key in importPendiente) localStorage.setItem(key, importPendiente[key]);
  cerrarModalImportar();
  cargarDatos();
  renderizarLista();
  alert("Progreso añadido/mezclado.");
});

document.getElementById('btn-stream').addEventListener('click', () => {
  document.body.classList.add('modo-stream');
});

  // --- SPRITES (Mascotas) ---
  const personajesSprites = [
    { nombre: "Fish", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAADXjBTqyBqjRAAzewQAuAAAAAADYwi63P4wyklrDQFg24IIA5ZxmkAMJzFeheEOaLFKQevegyFTwW3fhhmkhykYj6KI6CaAOWGfYTNnQBGu2JDy6po+B9GHBwYsB5VFs0/YMfqOup3yV07SXKK8hUjqsPuAgYIRCQAh+QQJCgAAACwEAAMAEgASAIIAAAAAAADXjBTqyBqjRAAzewQAuAAAAAADWgiqEdAryifCaG7GIMjwRKYFhWEOXyFupekOhjoFbusaK4OTRd9jC4xLgCqiKgwizPAhOJ+XoNOkNA6QFNRtiws2bFzZ42vzlXwOHrdmTrsw8HgGqKnb7/hFAgAh+QQJCgAAACwEAAQAEAARAIIAAAAAAADXjBTqyBqjRAAzewQAuAAAAAADVAi63B0BQPdEGDBSKcjwhPYURjl8hagEZOkORsoEbusaKg0VfJ9JEJfgRDxZAkOY4UNoOjGSZilZHByTtywOyCrZaiKat9fiacS4zM68+I1UG6AiAQAh+QQJCgAAACwFAAMAEAASAIIAAAAAAADXjBTqyBqjRAAzewQAuAAAAAADUgi63B0BQPdEGDBSKMjwhMYERWGcxmeIUomiwzq6hvnKCllAZb9rGZtgQCxiJMNYisBshnLMU9J4DCRvL6CuZsvOUD7cAgI+7SiSDI+FJrHb7wQAIfkECQoAAAAsBgADAA8AEgCCAAAAAAAA14wU6sgao0QAM3sEALgAAAAAA1AIChHsK6ogwmhQNkFGJ9lUFEZpeEYWjKY5pMtKGnMLyc2oF82zloKBcHihCEsegnLpCCiBxOHm2LI9dKUaLKadhSYB2zfSKI0lPrR6zZYkAAAh+QQJCgAAACwGAAUADwAQAIIAAAAAAADXjBTqyBqjRAAzewQAuAAAAAADSwgKEewrqiDCaFA2QUYn2VQURml4RhaMpjmky0oacwvJzaiPDjYLg6DwQgmWPISkspcsAYfBjbFle7BoNdhk1WKFtjOMJML9jh/mBAA7"] },
    { nombre: "Crystal", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAABsQILfltStULlCMEsnHCwAAAADcAi63P4wyklbCBUGMXBmG0d431YIxDCWQnGmKikFBOGiQ75OgVujsN3MZTDUYEWZw2QQtJyCpuCicRadJ6uzpwTQasmey3UJdcXFwnE9MnQVvTR0Pn0vAkUpvWWH57NzZEMFZYVlPIQfS32KjY6PEQkAIfkECQoAAAAsAwACABMAEwCCAAAAAAAAbECC35bUrVC5QjBLJxwsAAAAA2cIuhrBMIIgxpORVnJxE4VADJw3geFIdlBAEEU6zGUWv6Jat7FhvCof61QwCEBHgVHgWGh8x9BxGSg8XC9hNRZzaK49QwFI5hg6Dp80mWw2qr4lO4rmqucoq5Pr7Tu6DF4egiaFhhAJACH5BAkKAAAALAIAAwAUABIAggAAAAAAAGxAgt+W1K1QuUIwSyccLAAAAANjCLrc/iAESIMYkzZ7SdaRUAjE4IFWMZbm5wQEoZJDfT6BGpPs/aoGQ4wVdClSBoFIKUgKJAxOUDlSOnMZWKyYU6kknCwwOCx7DK6AwetkKqEbL8ctMh6xdFHBfgf7vyAbcAAJACH5BAkKAAAALAIAAgATABMAggAAAAAAAGxAgt+W1K1QuUIwSyccLAAAAANhCLrc7iG8CYIYkjIrCNaKVXQDkU3iSHgmWqyFOpTnFr9E533QbRirnaFWEcQMAmNSgKxxmEhlspkJBAm/yC0WEVR9wGswsvlxn0tiZetdJtWVwA1dgIci2rq9Ia+DNmQOCQAh+QQJCgAAACwCAAIAEwATAIIAAAAAAABsQILfltStULlCMEsnHCwAAAADYQi6G8EwgiDGk5EKYjGjxTYQFwaGBEeaRVqgw1h+b0tsXJfVhmHHhtlE8DIIiEeBcaZRGpHH5SWQSvUctZdDMOUZqmASs9ALJc/CSVl75koCtWOzkFZgQ468x5537P+AewkAIfkECQoAAAAsAgAEABIAEQCCAAAAAAAAbECC35bUrVC5QjBLJxwsAAAAA14IuhrBMAYxXpRCkHrZLNpAWNcHEttYFmhxDiK5BC5LaBsH0a5h2DCDzGTIgDJF0gRZFBwFyUcAhfI5ai6HQFrzUb8jZcGXXWa2O9/PaUbvAuvtuSDz0LYOR2emjyQAADs="] },
    { nombre: "Horror", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAABI/Qi+/QhExRYoVwlInBEAAAADeQi63P4hKPnqFNTqqLv/UCSCUzAMQoqBQXq+bVZFwmunstPap4rmjN2tVkOtIEUjsZgiAAEtlUsqdeqoBUEhizIQn1HtdiwwGAgCK7I2HpsJ8CdUWkAVzOk4BE5NeVFoakFOAQUiOFIBggschRQxIpEbGRwklpeYIAkAIfkECQoAAAAsAwACABIAEwCCAAAAAAAASP0Ivv0ISJwRRMUWKFcJAAAAA2EIutz+kIWpaAwiT33xEB8WOJM3nEJAjFJ2vnDawl/MViCa6/KCZUCeoHD7uYDIIcsoMHySGSKuaaCCBITr0mXodrGEgtKX6X4MhGxhvVxHgdmPeBlg/5hj37ZUkj5KDRMJACH5BAkKAAAALAIAAAAUABUAggAAAAAAAEj9CL79CETFFihXCUicEQAAAANuCLrc/hCGGaUQQdEKghiYh0WTN4DY+IgfeHrZep0trTbmqbc3k7u7Sww3q30uPQ1yiboQhgtRobkUPH2XQkGgPRqOUNFASxYYDARr2KkFFc5WwtXnIWwvX1AaqvxWkXwaJUIlcoFYQwFzJGEbCgkAIfkECQoAAAAsAQAAABYAFQCCAAAAAAAASP0Ivv0IRMUWSJwRKFcJAAAAA3wIutGtb0kZhKi3hsnrGM2ncZMnftZGRgH6DSkJaOELx2vcWhaqdg8T7HWRQXo2XlGGcSkFhAjlSeVFS8rCrfo7WgwGAVgAI5CXDN7AUACHCQXzFQsFwwxwKGFOJ4QtBWdmXWlQPBiHRhWBGQF7fDkOEHuEHWgzkExSM5UJACH5BAkKAAAALAEAAQAXABQAggAAAAAAAEj9CL79CETFFihXCUicEQAAAAN7CLoQ0Y7JCZ8Tj8IVBO5XNoGNMAxYOoij5b3eiWlcjNozrTinbLOajunW+wBruOKLcBTCnjCmxOkp3KA5hrNQEHBNAgO4+Rpwz2EDQSAdsQlcVMEgJtiPpXfX00Gt8UJwAWspL3h5AVwODneHDVKJGYs6jxYFjhSTGzQJACH5BAkKAAAALAUAAQATABQAggAAAAAAAEj9CL79CETFFihXCUicEQAAAANyCBChrDDCIBptUoaBb9acg31T9T0nMy7VqpnOMMAZ1VLyjEa2kP8C2gIn8wEFhE7wNws6g8pnYWAw+JDBJMtZKAi6hgHBqtsuu2hBlYCMBruzQhVJ0C7qXDoZ26kznlBOfUkBBSo2hxNahSMqNQ+OJAoJADs="] },
    { nombre: "Rebel", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIMAAAAAAADQxbSdhWJ1YEMfKUcyQ3ZI/Qhac8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAEgRDISau9OOvNu/9eIIogIArDIAhkFwyEiqZDm73xLK8BNgYx2ooVYElaooLBoEwRiIHDoXc0JAvYJdOQ+tkCWqxyu0RwaczeSDxOGhBwOLOAUC+zVjUBP3/Xq0tfMAR+cX8TIxVANANaVhwvK4xBVBpFUCMElZZGFDYbnyWio6QXEQAh+QQJCgAAACwCAAUAFgAQAIMAAAAAAADQxbSdhWJ1YEMfKUcyQ3ZI/Qhac8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAEbBDISWe4t2p6xRiCkG3cQIDhN4wSFgCBiX5h+LZFYRjXCaKigAgWyOl2uw/BFjgcXkWjEan7uDKXHNJw3CEMqgEXqrtyDYi0+pxltQhark6N2cQIaDWdBPt9tjx8QjVhSiskV4kxN3yCjI2NEQAh+QQJCgAAACwAAAUAGAAQAIMAAAAAAACdhWLQxbR1YEMyQ3YfKUdI/Qhac8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAEcRDISau9eIa9M96CMIxcUHVUIBDjEL6mVsSSSohhS9abQW+3HGkziAUKhsJsgyyEWJzD4ddEGpLKpKDEkWWvWSXC+RIgjV/wLIlot8EIqnIOVDfdNADXZCMU3HgeeiIjIXMzgjWEZStbiXp7IHmPKTERACH5BAkKAAAALAAABQAYABAAgwAAAAAAANDFtJ2FYnVgQx8pRzJDdkj9CFpzxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAR0EMhJabi3an2FGIOQbRwxmB44jCQQmKjqiST2mrKHSeNVGIafAaYLHA4BnsFXaAKBP5Ct92wKhUCEQTVYupjOZUCIKGuDhWQAKszcwlYDIul6sgInAkFuLtO/fzwhKV1ALC0uMx96gYg8NgSNjhaRky2HExEAIfkECQoAAAAsAgAFABYAEACDAAAAAAAA0MW0nYVidWBDHylHMkN2SP0IWnPEAAAAAAAAAAAAAAAAAAAAAAAAAAAABGgQyElnuLdqeoUYg5BtHDGY3jeMEhYAgYmq6dsWhWFchBmGHgwsgMvpjrJg4HC4FJ9HQw7kcuGiWAPCAALtYLmqVIsom3XOryVGuBbJLk3gRCCbyzbSPBVl6YEeVCRyHSJ5gxxCiIsaEQAh+QQJCgAAACwCAAYAFgAPAIMAAAAAAADQxbSdhWJ1YEMyQ3YfKUdI/Qhac8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAEbBDISWe4t2p6xRiCgAUWyREDEXrfYAaFKQUoyq4iZsgwgX6rEcxQiF2KxVoucDgciQWDFBktuITHohQKLSCsrYFRuy0GoIi0OkqCUY2+KdmAeAkBgZSvqP7KNnkrH2Z/gCCCLhuAHRiKjhkaEQA7"] },
    { nombre: "YV", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADVAi63P4wyhamrTYGgbMLQ+ct28CNDDiEqFKuJ6qu7PjSdQYShOATIkmARyOsgLoeTYWclJS4XvBT5FlX05QAx4VlXV1cAPQFjM/odNm1vrTe8LgnAQAh+QQJCgAAACwEAAEAEgAUAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADSwi6G/xQuUiDmPSFgbMUw+U1Q9lVYCl6W2myqctlG0EIOHE2tkuUukjg5moFNSCi7HZqDWzQ36wRk8lWAKe1GJh0v+DwV9Idmc/nBAAh+QQJCgAAACwEAAIAEAATAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADRQi63L7hyShbELSqMHK9A6YB3NBpoClOZusxaXs6HEEIOPGSdkuYOsvNBfSAhrJbpjSwOX+zmEyGCVinU2tEy+1qRxBAAgAh+QQJCgAAACwFAAEAEAAUAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADSgi63K7hyShbELTCkesdmAYEQ9k5XxlOZXsuacs9JGELAvEGd0sMOgsB5wJ2PkOBbJghlWzQ32yklFlBEVJge3WNtuCwWLMVwRwJACH5BAkKAAAALAUAAQAQABQAggAAAAAAAK/I1P///2ODqwAAAAAAAAAAAANJCLoa/NDBGYScLIyLQR1W1wwkFwkkaGZpiX3tRg1ELQjEGtgpQZu7W0qTy6AIwl5oRKo5fTIPKhYLaUqBLNWR7Xq/q0ZYRBYlAAAh+QQJCgAAACwFAAMADwASAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADQgi6EPzPQRiEnCuMi+uwmKINW+iR4DSSJSWwLCcORC0IhBzYLEFzu1vsl3kRhL3Uqsb0lU6wqGUVWEWr2Ky2GgklAAA7"] },
    { nombre: "Melting", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAADw177Jn3d4XkadhWLQxbQAAAADawi63P4wyklrDQHgbFUQwicMWCcSA1gUHBUMRDwMhsG6YCoQQr22EJEuVasBgzpQj1WSiJREw2bySaV4heLRUd3xBFnptvH6Kpeg8SIQO5Oe6vU5ZH07k/MRyZnebGZxHiFcTU6BHYiJihQJACH5BAkKAAAALAUAAgARABMAggAAAAAAAPDXvsmfd3heRp2FYtDFtAAAAANeCLoR+7AFMRp8U4RBq7sZIXJF8UWDSAyDYZiRQMmE4JYnMLEy57o5HUcme0kwxJ7NcGTMOLXC75SB1gRSpkaxSSWLBRlVlPT0PpuvhsNiNYYzdbshltjv9ot+z+/vEwAh+QQJCgAAACwFAAQADwARAIIAAAAAAADw177Jn3d4XkadhWLQxbQAAAADVQgazPowCCFHgHGObS8Og0BsQlF4j0Ssm2GcqTYRgmt6khDqtWugoInw1QAwZjJXMTdYrUq+S3AnLChxT+HkNWmQhB0hgyoObaRasu5sbLi9Foy8mAAAIfkECQoAAAAsBgACAA8AEwCCAAAAAAAAyZ938Ne+eF5GnYVi0MW0AAAAA1gIutz+LEggwwtijKDFjNlAhEVhLRihjoJRnlinEYNrKvEQZkZvwIKQpmaacIay3oezEw0KSpxuRntGKYIqslfwUFS6nUQHQwaZnhPlKNxcJGf1xQtByRcJACH5BAkKAAAALAYAAgAPABMAggAAAAAAAPDXvsmfd3heRp2FYtDFtAAAAANbCKoR+6sFMSQEU4RBaXsZIXJCUTjRoBLqYJhoRorCezIUqdZGH5OCYO30yQh3vliHQyv4MEEmQeg0ODaDqTDYK2gwtG1lUmEAPTkUZncUqjESjuQNsVzu+PwjAQAh+QQJCgAAACwGAAQADgARAIIAAAAAAADw177Jn3d4XkadhWLQxbQAAAADUQgazPovCCFHgHGObS8Mg0BsQlF4i0iMg2F6khCKgnumslYbPDxPtVMjRtD1LrHBalXqAUA5YNMAY0p5BcqTBOzIkL9QxYLrAlFPxmSIiTgwCQA7"] },
    { nombre: "Plant", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCAAAACwAAAAAGAAYAIMAAAAAAACklmrs6NT8OAClCSshTwIzewSKtwYAAAAAAAAAAAAAAAAAAAAAAAAAAAAEdxDISau9OGsZet9XIAyk8AFnJpLsYAYEEajC2AoxURQzJtol3Y6n+bV0g0By8wPKcjJmrUaCRpkijyfWA2UpKRBqKQZ7kp5ywMA2JA8IRNfXaRtGcDnTHj8IDoBpKmt5WYBxcz6ABx9aWB2MZWB5kZITjpaZmhkRACH5BAkIAAAALAQAAQASABUAggAAAAAAAKSWauzo1Pw4AKUJKzN7BIq3BgNkCArRvTAGMap4LEha+w0EoSkT54VEUYyMYA5Cqqps2Q3pEOhs+4qoHsl1Q4WEmY8jGFlMapjmECmdVpsO3TUTMBwO2mvD4D1QHNUumTwoC8dkh4D87XXrJLgBnUeq8Vt9VIEKCQAh+QQJCAAAACwEAAEAEgAVAIMAAAAAAACklmrs6NT8OAClCSshTwKKtwYzewQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEdBDIGWqdOAcxurgASHFd+QUEEYykmRJFsUpbOwhwLGN1OcCDQFAjKJZULxWxSEoqNRuLJTXLhD68ajZqtQYMBqEW+gWLuzSw2jBEh8pgjsUdOBwQCAHCPqbYERt7B30heIAWeHNvAYZVjIIzdXeAZFpSbhgRACH5BAkIAAAALAQAAgASABQAgwAAAAAAAKSWauzo1Pw4AKUJKyFPAoq3BjN7BAAAAAAAAAAAAAAAAAAAAAAAAAAAAARuEMgZap3g4iyGF1ZAEAEWdF4qjEVRSieqEq1rCvKwusNL4TJar7eJAQek0cgHA+KQStImcwqFpj8m1kTcTgNdLzVgCBcthrQBZymqDYcDAiFAxLWhOOJkP2gpc3sBc20UFYEvg3cmfXsmGo+QXhEAOw=="] },
    { nombre: "YC", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADVgi63P4wykmrBSHnq7IYoLBVwQeeg0iVaKtKQUvMZwCbAw3S7xPvJkJIaIP8crUTMXIkmH6CpRGnywl7Plm1yMS1UtzuV0Py1MgrjXqU5jjC7rh8LkkAACH5BAkKAAAALAUAAwARABIAggAAAAAAAK/I1P///2ODqwAAAAAAAAAAAANNCLrRvZAFMap4EczKbYhb111QIBIo9ynhkFYpqXEE5VrEsJqwSussmo0nyO1srhwsJ5t1UEogAykaNFlUzgXjaCC3XVY3nCmbz+h0JAEAIfkECQoAAAAsBQAEAA8AEQCCAAAAAAAAr8jU////Y4OrAAAAAAAAAAAAA0YIutwdEDoFxbhCsmCvH9nCfWQIBCShesHZDeu1ZqjcERgOefhVw4OdzZcLjmQ9GC70QyZbLtKHWZEaRZEXDfqItDSTzSIBACH5BAkKAAAALAUAAwAQABIAggAAAAAAAK/I1P///2ODqwAAAAAAAAAAAANJCLrcHhC6BcW4QrZgrx8Zw31kqAQkoXrB2Q1qt4boRbwEmLc1/NY7QO/G0g14OCIsZ+rZVpeWi/QxnSBU6xWL0Wwi4MnEK6Y4EgAh+QQJCgAAACwFAAMAEAASAIIAAAAAAACvyNT///9jg6sAAAAAAAAAAAADSgi60b1QNTGqeDHQyseFWid+kkicXCBtw7mhX8ARLOHZqlzR6T7kM5ZMgAOEdryWjaSboSqqlahDWjmoUZBjiIlItl5vN0wumxUJACH5BAkKAAAALAUABQAPABAAggAAAAAAAK/I1P///2ODqwAAAAAAAAAAAANGCKrRvRA0Map4MNDKx11aJ36SSJxcIG3DuaFXwBEs4dnNzMrtkFe01M0XAgZbtg9vhqqoVqIOaeWQPkFVDyYicVy5DDAgAQA7"] },
    { nombre: "Rogue", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIMAAAAAAAAkFjg+OVfJ0d6PoLx0MSIWYd9hKh08GhIPQZUHIEsAAAAAAAAAAAAAAAAEeBDISau9OOvNuwdBGHyTGAhiZwbDOQzoFhBFCIeC0I7YTIioVajnE4oMw0vgcPgFECGDdMpTEpwJE7VaWTZrR0Ph6lT6CuMQenytEWloZ7zNpZwLCsU1xFTUuzQBeUx7SRohCgsETIRgKoUiaH9WXCkqkySZmpsaEQAh+QQJCgAAACwDAAMAEgASAIMAAAAAAAAkFjg+OVfJ0d6PoLwWYd9hKh10MSI8GhIPQZUAAAAAAAAAAAAAAAAAAAAEZRDIKYMNNM8bxNUA13WDh1EBUVjC0LXuGRLEFbNmldas+IUGA+9gQRiPsp0lwUGeAkFVE1Gg8UK7QtWirdJWOpWWN/4+vwWFgmYJKmSzlTrKg+vWhGB0ZZ/VOWAZHBoWIIaHiBQRACH5BAkKAAAALAIABAATABEAgwAAAAAAACQWOMnR3o+gvD45VxZh33QxImEqHTwaEg9BlQAAAAAAAAAAAAAAAAAAAARkEMhJq70h6yu1F54VDIRWBIJQgNk0ktmqsS2QDcPshZ1h5LtD4CAMUF4ZRIbIFLp8wISHWbO9ShoiAQd0jQjbDHiLK7nKYGC6bDyDFQpcxqdoHzW4H3Aj4vp+JWYiOx6CHBgBEQAh+QQJCgAAACwCAAMAEgASAIMAAAAAAAAkFjg+OVfJ0d6PoLx0MSIWYd9hKh08GhIPQZUAAAAAAAAAAAAAAAAAAAAEZBDISaulIeuLtdiV5gXC8AUYQRSZcJYuKgUqoQ3eiWa1KBqbwGFoCyAyhmRSBqCpMonfcjY8FDXJQq/pXF0L4C2XFi6WbbNaQcF+ChXMrkZBsBZDIrrKymJafAFgfhwzLIR/fhEAIfkECQoAAAAsAwADABEAEgCDAAAAAAAAJBY4PjlXydHej6C8FmHfYSoddDEiPBoSD0GVAAAAAAAAAAAAAAAAAAAABGIQyCmDDTTXK26+XCAMgzUFBFFYI0uaAJpeJSt0sUyEoBkYwF3gYEEYjZhYSpgAHTG/YM9YWF6W1Utha82huELwTpkqKM6znyKpC6AJhjQF9IarkppeYIXXnLZ9fhUrgnmBEQAh+QQJCgAAACwDAAUAEQAQAIMAAAAAAAAkFjjJ0d6PoLw+OVcWYd90MSJhKh08GhIPQZUAAAAAAAAAAAAAAAAAAAAEWhDICYK9VN4dxJ7BMBBX0RWFZ1XiYKWWAG8tZ1dG7nJHcPSaWgBh+RkDOJ0lsTlWQiLegVB7hqgXgrYKHVF32ygrqlAIDQqk5mLeRVeZQNuVI2VAlh3mToFTIgA7"] },
    { nombre: "Chicken", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIMAAAAAAADu8LfUz7+so4ZUDQi2HBHqyBrXjBT///8AAAAAAAAAAAAAAAAAAAAAAAAEdRDISau9OOvNu/9bEADiJ4oCOnLnIBADAZehEA8xPLOBLN+yFeZkKxiOSIPwEiiIjEnkkmkoGEXIwwFBswSqVqgBsdVyuxNijkDWus1TicjH5iYC93xcDssh/n8naBQBOGt0exWFA4Jzg0yMiolekyCWl5gZEQAh+QQJCgAAACwDAAQAFAARAIMAAAAAAADu8Leso4bUz79UDQi2HBHqyBrXjBT///8AAAAAAAAAAAAAAAAAAAAAAAAEZRDIKYO1NNMrRvDaFhDDQJpBWAmE0JUmkYYWTJDnnFlsYfxAg24SKFh8QeCwUiz4LMDDAbEM/JxBxFRKxQCsn9NAKy1zUxzYmJoItN+zi3qNqF+8n5h4vvzeZHeBNF4qhYaHiAARACH5BAkKAAAALAMABQATABAAgwAAAAAAAO7wt9TPv6yjhlQNCLYcEerIGteMFP///wAAAAAAAAAAAAAAAAAAAAAAAARnEMgJQqiXalyF9ZtkBYNVktkWeIRAvANhhVVM2HGprm/vp6JC4FYwGI+G2SQgZCKNhwMCMaoYC0ULFBHtUitY7JHbDSTMGZKNwEWfR6lhb0qvKyu3QaxOrS71ej49QEtwcDI0NHcSEQAh+QQJCgAAACwDAAQAFQARAIMAAAAAAADu8LfUz7+so4ZUDQi2HBHqyBrXjBT///8AAAAAAAAAAAAAAAAAAAAAAAAEZBDISau9IIS88dSaEHYYOAjEQKSaFwiDqqasG6xrTJMUCBcFg3DI+xQ0wKGy+DEAg5rhAdHqOZ9BIWI6BX1CsxVieyiXqb0bjjAOJNzwolrHHlNB8lQsvGKm8Th+LgRVHhaFFxEAIfkECQoAAAAsAwAEABUAEQCDAAAAAAAA7vC3rKOG1M+/VA0IthwR6sga14wU////AAAAAAAAAAAAAAAAAAAAAAAABGcQyDmDtTTnK0bw2hYQw0CaQVgJhNCVJpGqFkyQ56xZbFEYwKCOEihYfMHksFL0/SzBA2IJCACdPyBCKr1UDJ9TCUE+mM1TCQc2niYC77fuwm6TL5jN7cam7vYyeSpEIzKDg16HiiERACH5BAkKAAAALAMABQATABAAgwAAAAAAAO7wt9TPv6yjhlQNCLYcEerIGteMFP///wAAAAAAAAAAAAAAAAAAAAAAAARmEMgJQqiXalyF9ZtkBYNVktkWeIRAvANhhVVM2HGprm/vp6JC4FYoGI7I2SQgZBqRxwMCMaoci0ZLFHHoSi9OLHLaTQTMGZLtNT2PqiIfYUqnKyswW/1NGd4GJT1AGiOAfDRLdyERADs="] },
    { nombre: "Eyes", frames: ["data:image/gif;base64,R0lGODdhGAAYAHcAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJCgAAACwAAAAAGAAYAIIAAAAAAACpvMYhVIwAePw3SVP///8AAAADcgi63P4tSEhXEGLIXVkY4EAQQiFw1AeWAmG8ZBFAgQm+xqi/83NlIJ1w1POFVhhWZmIclHI4nEvWFMBcUmzRYxMNR5qtB3Mr5KaGU2UjAbGZHcVHHLeE6PUPsR7xEvAdAUIafBaDgDR/b4UAcIyPkJF1CQAh+QQJCgAAACwGAAAAEgAVAIIAAAAAAACpvMYhVIwAePw3SVP///8AAAADaAgK0ftQBSFGu1GOPQgRhYAtAQcKhKF+RSCFm2p4tOoyFEfv3s1wGwolVHH8BqCZTJZqHQWrFFPqCsA6PI/lNqkMDIVZ0yB6XBqbszFT8mXMHPf715uTsAQ5e2exBwh4aXNqZ3aGh3MJACH5BAkKAAAALAUAAQATABQAggAAAAAAAKm8xiFUjAB4/DdJU////wAAAANkCLrcviG+GYQYMU8Qhh8EIRSCxnTeKBBGKxYBRHqtEd5trFSXd/8h3e6TsqgukuFgZKvVWDClwMV6VnWBGQgYwgh5tIINaig1MhEPOknBbBwo9xuyFb4DPzsFKN+sO3pzHIEACQAh+QQJCgAAACwFAAAAEgAVAIIAAAAAAACpvMYhVIwAePz///83SVMAAAADZQi63K4hvBmEiHiCMDr5hZEtUTcIRkEULCFCqNCx6vddsGXaPCFBJo/FYrD8NqaQisZC/TgdQWvVJOA2MU/vc6zoBkpQ8bjBcMyjx1nTgA7IGg6XDbTB1YTBnB7g+ugQJXdxgwoJACH5BAkKAAAALAYAAAARABUAggAAAAAAAKm8xiFUjAB4/P///zdJUwAAAANdCKoR+5AJ0WpkI5NdjGVBNghGQRQo4QEBKWSouW0UO73arDusqN2uWg9WOsUKJEcoI0gZkYRay4DT7SQToqwjZFVC308EfBmLeGXMBl1ertPqAIHdXtPbYrh+D0kAACH5BAkKAAAALAYAAgARABMAggAAAAAAAKm8xiFUjAB4/P///zdJUwAAAANaCKoR+5AJ0WpkI5NdjGVBNghGQRQo4QEBKWSouW0UO73arDusqN2uWg9WOsUKJEcoI0gZU7WWAafbSSZEWUfIqoS8n8j3IhbxyJjNGR2YrcntAeF9aYfRXXQCADs="] }
  ];
  const personajesActivos = new Set();

  function crearSprite() {
    if (personajesSprites.length === 0) return;
    const disponibles = personajesSprites.filter(p => !personajesActivos.has(p.nombre));
    if (disponibles.length === 0) return;

    const contenedorFondo = document.getElementById('fondo-sprites');
    const sprite = document.createElement('div');
    sprite.className = 'sprite-fondo';
    const personaje = disponibles[Math.floor(Math.random() * disponibles.length)];
    personajesActivos.add(personaje.nombre);

    const img = document.createElement('img');
    img.src = personaje.frames[0]; 
    sprite.appendChild(img);

    const direccionDerecha = Math.random() > 0.5;
    const velocidadPx = Math.random() * 50 + 30; 
    const distancia = window.innerWidth + 100;
    const duracionMs = (distancia / velocidadPx) * 1000; 

    if (direccionDerecha) {
      sprite.style.left = '-50px';
      sprite.style.transform = 'scaleX(1)'; 
      contenedorFondo.appendChild(sprite);
      sprite.animate([{ left: '-50px' }, { left: `${distancia}px` }], { duration: duracionMs, iterations: 1 }).onfinish = () => { sprite.remove(); personajesActivos.delete(personaje.nombre); };
    } else {
      sprite.style.left = `${distancia}px`;
      sprite.style.transform = 'scaleX(-1)'; 
      contenedorFondo.appendChild(sprite);
      sprite.animate([{ left: `${distancia}px` }, { left: '-50px' }], { duration: duracionMs, iterations: 1 }).onfinish = () => { sprite.remove(); personajesActivos.delete(personaje.nombre); };
    }
  }

  setInterval(crearSprite, 1500); 
  setTimeout(crearSprite, 500);
  setTimeout(crearSprite, 1000);

  // Arrancar
  cargarDatos();
  renderizarLista();
'use strict';
const base = 'https://animalphysiology.poikilomorph.com/';
const topics = [
  {title:'Principios generales en fisiología', description:'Los principios que conectan la diversidad animal: homeostasis, regulación y adaptación.', icon:'balance', activities:[{title:'Crucigrama', kind:'Práctica interactiva', text:'Repasa los conceptos fundamentales y relaciona cada término con su definición.', path:'tema1/crucigrama/'},{title:'El Gran Reto Fisiológico', kind:'Juego de comprensión', text:'Identifica los conceptos, explica tus respuestas y pon a prueba lo aprendido.', path:'tema1/milliongame/'}]},
  {title:'Propiedades intrínsecas de las células excitables', description:'Gradientes iónicos, potenciales de membrana y las bases de la excitabilidad celular.', icon:'wave', activities:[]},
  {title:'Sinapsis y organización del sistema nervioso', description:'De la comunicación entre células a la integración de las respuestas del organismo.', icon:'neuron', activities:[{title:'Sinapsis en secuencia', kind:'Rompecabezas y secuencia', text:'Reconstruye la imagen y ordena los acontecimientos de la transmisión sináptica.', path:'tema3/sinapsis/'},{title:'Observación de insectos', kind:'Sesión de observación', text:'Consulta la información de la sesión antes de decidir si deseas participar.', path:'tema3/consentimiento-practica-insectos/', voluntary:true},{title:'Electrofisiología en insectos', kind:'Sesión de electrofisiología', text:'Conoce en qué consiste el registro de actividad eléctrica y las formas de participar.', path:'tema3/consentimiento-practica-insectos2/', voluntary:true}]},
  {title:'Procesos sensoriales', description:'Cómo los animales detectan estímulos y construyen información sobre su entorno.', icon:'eye', activities:[]},
  {title:'Regulación endocrina', description:'Señales químicas que coordinan la función, el desarrollo y la respuesta fisiológica.', icon:'molecule', activities:[]},
  {title:'Músculos y movimiento', description:'La transformación de señales y energía en fuerza y movimiento.', icon:'muscle', activities:[]},
  {title:'Intercambio de gases y sistemas circulatorios', description:'Las superficies de intercambio y los sistemas que transportan gases y otras sustancias.', icon:'heart', activities:[]},
  {title:'Metabolismo energético y fisiología térmica', description:'La obtención y el uso de energía, y las estrategias animales frente a la temperatura.', icon:'sun', activities:[{title:'Guía de estrategias térmicas', kind:'Lectura y clasificador interactivo', text:'Distingue la fuente del calor y la estabilidad térmica con ejemplos del mundo animal.', path:'tema1/termorregulacion/'}]},
  {title:'Osmorregulación y excreción de productos nitrogenados', description:'El equilibrio de agua y sales, y la eliminación de los desechos del metabolismo.', icon:'drop', activities:[]}
];
const shapes = {
 balance:'<path d="M12 4v17M5 21h14M3 8h18M5 8l-3 7h6L5 8Zm14 0-3 7h6l-3-7Z"/><circle cx="12" cy="4" r="2"/>',
 wave:'<path d="M1 17h6l3-13 3 18 3-9 2 4h5"/>',
 neuron:'<path d="M12 9V5m0 0L8 2m4 3 4-3M9 11 5 9 2 5m3 4-4 2m14 0 4-2 3-4m-3 4 4 2M10 15l-4 5-4 1m4-1 1 3m7-8 4 5 4 1m-4-1-1 3M12 16v7"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
 eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
 molecule:'<path d="m4 7 7-4 7 4v8l-7 4-7-4V7Zm14 0 4-3M18 15l4 4M4 15l-3 3"/><circle cx="22" cy="3" r="1.5"/><circle cx="22" cy="20" r="1.5"/>',
 muscle:'<path d="M2 22c4-2 2-6 5-12C10 4 17 4 22 2c-2 5-2 12-8 15-6 3-10 1-12 5ZM3 21 21 3M6 18c1-4 7-10 12-12M8 18c5-2 9-6 10-10"/>',
 heart:'<path d="M12 21S2 15 2 8c0-5 7-6 10-1 3-5 10-4 10 1 0 7-10 13-10 13Z"/><path d="M3 12h4l2-4 4 8 2-4h6"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 0v3m0 18v3M0 12h3m18 0h3M3 3l2 2m14 14 2 2M3 21l2-2M19 5l2-2"/>',
 drop:'<path d="M12 2S4 11 4 16a8 8 0 0 0 16 0c0-5-8-14-8-14Z"/><path d="M8 15c-1 3 1 5 4 5"/>'
};
const icon = (name, cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
const number = i => String(i+1).padStart(2,'0');
const topbar = () => `<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">φ</span><span>Fisiología Animal</span></a><nav aria-label="Navegación principal"><a class="parent-link" href="https://poikilomorph.com/">poikilomorph.com</a></nav><span class="institution">Facultad de Ciencias - UNAM</span></header>`;
const footer = () => '<footer class="footer"><span>Fisiología Animal</span><span>Facultad de Ciencias - UNAM</span></footer>';
const toolbar = () => `<div class="toolbar"><div class="filters" role="group" aria-label="Filtrar temas"><button type="button" data-filter="all" aria-pressed="true">Todos los temas</button><button type="button" data-filter="available" aria-pressed="false">Con actividades</button></div><label class="search"><span class="sr-only">Buscar tema o actividad</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg><input type="search" placeholder="Buscar tema o actividad" autocomplete="off"></label></div><p class="result-status sr-only" role="status" aria-live="polite"></p><p class="no-results" hidden>No encontramos coincidencias. Prueba con otro tema o actividad.</p>`;
const links = t => t.activities.map(a => `<a class="activity-link" href="${base+a.path}"><span><strong>${a.title}</strong><small>${a.voluntary?'Participación voluntaria':a.kind}</small></span></a>`).join('');
const card = (t,i) => `<article class="topic-card ${t.activities.length?'available':''}" data-topic="${i}"><div class="card-heading"><div><p class="eyebrow">Tema ${number(i)}</p><h3>${t.title}</h3></div>${icon(t.icon)}</div>${t.activities.length?`<div class="activity-links">${links(t)}</div>`:'<p class="pending">Actividades próximamente</p>'}</article>`;
const atlas = () => `${topbar()}<main><section class="atlas-hero"><div class="hero-copy"><p class="eyebrow">Espacio de aprendizaje</p><h1>Fisiología<br><em>Animal</em></h1><p>Explora los temas del curso y elige tu próxima actividad.</p><a class="gold-button" href="#temas">Explorar los temas</a></div></section><section class="catalog container" id="temas" aria-labelledby="catalog-title"><div class="section-heading"><div><p class="eyebrow">El curso, a tu alcance</p><h2 id="catalog-title">Los nueve temas</h2><p>Un recorrido por los principios y sistemas de la fisiología animal.</p></div><span class="section-note">Aprender · Conectar · Comprender</span></div>${toolbar()}<div class="topic-grid">${topics.map(card).join('')}</div></section></main>${footer()}`;
document.getElementById('app').innerHTML = atlas();
const normalized = s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let filter='all';
function applyFilter(){
  const query=normalized(document.querySelector('input[type="search"]').value.trim());
  const visible=[];
  document.querySelectorAll('[data-topic]').forEach(el=>{
    const i=+el.dataset.topic, t=topics[i];
    const haystack=normalized([t.title,`tema ${i+1}`,`tema ${number(i)}`,...t.activities.map(a=>a.title+' '+a.kind)].join(' '));
    const show=(!query||haystack.includes(query))&&(filter==='all'||t.activities.length>0);
    el.hidden=!show;
    if(show) visible.push(i);
  });
  document.querySelector('.no-results').hidden=visible.length>0;
  document.querySelector('.result-status').textContent=`${visible.length} ${visible.length===1?'tema encontrado':'temas encontrados'}`;
}
document.querySelector('input[type="search"]').addEventListener('input',applyFilter);
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  filter=b.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  applyFilter();
}));

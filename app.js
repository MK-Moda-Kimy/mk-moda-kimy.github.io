'use strict';
const grid = document.querySelector('#productos');
const search = document.querySelector('#buscar');
const modal = document.querySelector('#visor');
const normaliza = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const precio = p => `S/ ${Number(p.precio ?? CONFIG.precio).toFixed(2)}`;
const linkWA = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
function el(tag, cls, text) { const node = document.createElement(tag); if(cls)node.className=cls; if(text!==undefined)node.textContent=text; return node; }
function card(p,index) {
 const article=el('article','product'); article.dataset.codigo=p.codigo;
 const photo=el('button','photo');photo.type='button';photo.setAttribute('aria-label',`Ampliar foto: ${p.nombre}`);
 const img=el('img');img.src=`imagenes/${p.foto}`;img.alt=p.nombre;img.loading=index<4?'eager':'lazy';img.decoding='async';photo.append(img,el('span','zoom','Ampliar ↗'));
 photo.addEventListener('click',()=>{document.querySelector('#visor-titulo').textContent=`${p.codigo} · ${p.nombre}`;const big=document.querySelector('#visor-foto');big.src=img.src;big.alt=p.nombre;modal.showModal();});
 const details=el('div','details');details.append(el('span','code',p.codigo),el('h3','',p.nombre),el('span','price',precio(p)));
 const sizes=el('div','size-row');sizes.append(el('span','','Tallas:'));
 const wa=el('a','wa');wa.target='_blank';wa.rel='noopener noreferrer';wa.append(el('span','wa-icon'),document.createTextNode(' 901000214'));wa.setAttribute('aria-label',`Consultar ${p.codigo} por WhatsApp al 901000214`);
 let selected=null;
 const update=()=>{wa.href=linkWA(`Hola, Moda Kimy. Me interesa ${p.codigo} - ${p.nombre} (${precio(p)} por par). ${selected?`Talla ${selected}. `:' '}¿Podrían confirmarme la disponibilidad?`);};
 for(const size of (p.tallas ?? CONFIG.tallas)) {const b=el('button','size',String(size));b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',`Talla ${size} de ${p.codigo}`);b.addEventListener('click',()=>{selected=selected===size?null:size;for(const other of sizes.querySelectorAll('button'))other.setAttribute('aria-pressed',String(Number(other.textContent)===selected));update();});sizes.append(b);}
 update();details.append(sizes,wa);article.append(photo,details);return article;
}
function render(){const q=normaliza(search.value.trim());const list=PRODUCTOS.filter(p=>normaliza(`${p.codigo} ${p.nombre}`).includes(q));grid.replaceChildren(...list.map(card));document.querySelector('#contador').textContent=`${list.length} ${list.length===1?'anuncio':'anuncios'}`;document.querySelector('#vacio').hidden=list.length>0;}
search.addEventListener('input',render);document.querySelector('#cerrar').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
document.querySelectorAll('.general-wa').forEach(a=>a.href=linkWA('Hola, Moda Kimy. Quisiera información sobre su catálogo de calzado.'));
document.querySelector('#year').textContent=new Date().getFullYear();render();

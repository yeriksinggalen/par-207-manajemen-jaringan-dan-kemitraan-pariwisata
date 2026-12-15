const main=document.querySelector('#main'),nav=document.querySelector('#navigation');
const ordered=Object.keys(lessons);
const esc=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function active(){const req=location.hash.match(/^#p(\d{2})$/)?.[1];return ordered.includes(String(Number(req)))?String(Number(req)):'9'}
function render(){
 const n=active(),d=lessons[n],code=n.padStart(2,'0');
 nav.innerHTML=ordered.map(k=>`<a href="#p${k.padStart(2,'0')}" ${k===n?'aria-current="page"':''} aria-label="Pertemuan ${k}: ${esc(lessons[k].label)}"><span>P${k.padStart(2,'0')}</span><small>${esc(lessons[k].label)}</small></a>`).join('');
 document.title=`P${code} · ${d.label} | PAR 207`;
 const href=d.doi?'https://doi.org/'+d.doi:d.href;
 main.innerHTML=`<div class="eyebrow">Pertemuan ${n} / ${esc(d.label)}</div><h2>${esc(d.title)}</h2><p class="lede">${esc(d.intro)}</p>
 <section class="case" aria-label="Rujukan kasus nyata"><strong>Kasus nyata</strong><p>${esc(d.case)} <a href="${esc(href)}">Lihat sumber: ${esc(d.source)}</a></p></section>
 <div class="cols"><section class="card"><h3>Atur kondisi simulasi</h3><p class="lede">Angka dan ambang keputusan adalah bahan latihan, bukan data lokasi studi.</p>
 <form id="sim"><div class="inputs">${d.knobs.map(([l,u,min,max,v],i)=>`<label for="k${i}">${esc(l)} <output id="o${i}" for="k${i}">${v}${u==='%'?'%':' '+u}</output></label><input id="k${i}" type="range" min="${min}" max="${max}" value="${v}">`).join('')}</div>
 <div class="decision"><div><label for="action">Pilih tindakan</label><select id="action">${d.options.map((s,i)=>`<option value="${i}">${esc(s)}</option>`).join('')}</select></div><button type="submit">Uji keputusan</button><button class="secondary" type="reset">Reset</button></div></form></section>
 <section class="card"><h3>Indikator dan hasil</h3>${d.metrics.map((m,i)=>`<div class="metric"><span>${esc(m)}</span><strong id="m${i}"></strong></div><progress id="p${i}" aria-label="${esc(m)}" max="100"></progress>`).join('')}
 <div class="result" aria-live="polite"><strong>Evaluasi keputusan</strong><p id="outcome"></p></div><div class="prompt"><strong>Pertanyaan diskusi</strong><p>${esc(d.ask)}</p></div></section></div>`;
 const form=document.querySelector('#sim');
 function values(){return d.knobs.map((_,i)=>Number(document.querySelector('#k'+i).value))}
 function sync(){values().forEach((v,i)=>{const u=d.knobs[i][1];document.querySelector('#o'+i).textContent=v+(u==='%'?'%':' '+u);if(i<2){document.querySelector('#m'+i).textContent=v+'%';document.querySelector('#p'+i).value=v}})}
 function evaluate(){sync();document.querySelector('#outcome').textContent=d.outcome(...values(),Number(document.querySelector('#action').value))}
 form.addEventListener('input',()=>{sync();document.querySelector('#outcome').textContent='Kondisi berubah. Pilih Uji keputusan untuk menilai pilihan ini.'});
 form.addEventListener('submit',e=>{e.preventDefault();evaluate()});
 form.addEventListener('reset',()=>requestAnimationFrame(evaluate));
 evaluate()
}
window.addEventListener('hashchange',()=>{if(/^#p\d{2}$/.test(location.hash)){render();main.focus({preventScroll:true})}});
render();

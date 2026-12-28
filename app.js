async function loadOffers(){
  const container=document.getElementById('offers');
  const search=document.getElementById('search');
  let offers=[];
  try{
    const response=await fetch('./data/offers.json',{cache:'no-store'});
    if(!response.ok) throw new Error('Feed non ancora disponibile');
    offers=await response.json();
  }catch(e){ /* Lo stato iniziale vuoto è previsto. */ }
  const render=()=>{
    const q=search.value.trim().toLowerCase();
    const filtered=offers.filter(o=>[o.title,o.category,o.description].join(' ').toLowerCase().includes(q));
    document.getElementById('count').textContent=`${filtered.length} offerte`;
    if(!filtered.length){
      container.innerHTML='<div class="empty"><div class="empty-icon">✦</div><h3>Nessuna offerta trovata</h3><p>Prova un’altra ricerca o torna più tardi.</p></div>';
      return;
    }
    container.innerHTML=filtered.map(o=>`<article class="card"><span class="category">${escapeHtml(o.category||'Occasione')}</span><h3>${escapeHtml(o.title)}</h3><p>${escapeHtml(o.description||'Controlla prezzo e condizioni sul sito del venditore.')}</p><a href="${safeUrl(o.url)}" target="_blank" rel="noopener noreferrer sponsored">Vedi l’offerta ↗</a></article>`).join('');
  };
  search.addEventListener('input',render); render();
}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function safeUrl(v){try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:'#';}catch{return '#';}}
document.getElementById('year').textContent=new Date().getFullYear();
loadOffers();

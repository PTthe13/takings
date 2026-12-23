// Draws the example panel and statement. build.mjs runs the same code to write the page's HTML, so it can be read without JavaScript.
const P=['Fernpost','Tidewatch','Kilnlog','Pocket Quarry','Marrowfax'],COL=['#F26A4B','#F6BE3B','#86C5EA','#79CB9E','#F4A9BC'],DARK=['#dc6044','#e0ad36','#7ab3d5','#6eb990','#de9aab'];
const V={today:[87,41,29,19,9],month:[1486,912,604,371,109],year:[16240,9875,7310,3902,1283],all:[41880,22460,19035,6120,2095]};
const VS={today:'€24 more than yesterday by this time',month:'€472 more than 1–23 November',year:'€6,204 more than this point last year',all:''};
const PER=[['today','Today'],['month','Month'],['year','Year'],['all','All time']];
const eur=n=>(n<0?'−€':'€')+String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g,',');
const sum=a=>a.reduce((x,y)=>x+y,0);
const parts=net=>{const g=Math.round(net*1.105),f=Math.round(net*.046);return [eur(g),eur(-f),eur(-(g-f-net))]};
const spark=seed=>{let x=seed*7919+13,v=.5;const r=()=>(x=(x*1103515245+12345)%2147483648)/2147483648;for(let i=0;i<9;i++)r();
 return 'M0 60'+Array.from({length:19},(_,i)=>{v=Math.min(1,Math.max(.08,v+(r()-.48)*.42));return 'L'+(i*320/18).toFixed(1)+' '+(60-v*58).toFixed(1)}).join('')+'L320 60Z'};
const tabs=(p,where)=>PER.map(([id,l])=>`<button type="button" data-key="${where}-${id}" data-period="${id}" aria-pressed="${id===p}">${l}</button>`).join('');
function panel(p,open){const v=V[p],t=sum(v);
 return `<div class="ph"><div class="pt" role="group" aria-label="Period">${tabs(p,'panel')}</div><p class="pn"><span class="ap">≈</span>${eur(t)}</p><p class="pv">${VS[p]}</p></div>`+v.map((n,i)=>{const on=open===i,h=on?142:open>=0?38:Math.max(38,Math.round(n/t*319)),big=h>=80&&!on,q=parts(n);
 return `<div class="band" style="height:${h}px;background:${COL[i]}"><svg height="${on?0:Math.round(h*.52)}" viewBox="0 0 320 60" preserveAspectRatio="none" aria-hidden="true"><path d="${spark(i*5+3+p.length)}" fill="${DARK[i]}"/></svg><button type="button" data-key="band-${i}" data-band="${i}" aria-expanded="${on}" class="bt${big?' big':''}" style="height:${on?46:big?52:h}px"><span>${P[i]}</span><span class="ba">${i===1?'<span class="ap">≈</span>':''}${eur(n)}</span></button>${on?`<dl>${['Gross','Stripe fees','Refunds and disputes'].map((k,j)=>`<div><dt>${k}</dt><dd>${q[j]}</dd></div>`).join('')}</dl>`:''}</div>`}).join('')+'<p class="pf">Updated 14:32<br>≈ from USD. May include VAT.</p>'}
function rows(p){const v=V[p],m=Math.max(...v);return v.map((n,i)=>{const w=(n/m*100).toFixed(1)+'%',q=parts(n);
 return `<tr style="background:linear-gradient(90deg,${COL[i]} ${w},#F3F4F2 ${w})"><th scope="row">${P[i]}</th>${q.map(x=>`<td class="x">${x}</td>`).join('')}<td class="net">${i===1?'≈ ':''}${eur(n)}${i===1?'<sup>2</sup>':''}</td></tr>`}).join('')}
if(typeof document!=='undefined'){
 if(/Windows/.test(navigator.userAgent)){document.documentElement.classList.add('win');document.querySelectorAll('.get').forEach(g=>g.prepend(g.querySelector('[data-win]')))}
 if(document.getElementById('panel')){
 let p='month',open=-1;const $=id=>document.getElementById(id);
 const draw=key=>{$('panel').innerHTML=panel(p,open);$('tabs').innerHTML=tabs(p,'table');$('rows').innerHTML=rows(p);$('vs').textContent=VS[p];$('total').textContent=eur(sum(V[p]));document.querySelector(`[data-key="${key}"]`)?.focus({preventScroll:true})};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(!b)return;if(b.dataset.period)p=b.dataset.period;else open=open===+b.dataset.band?-1:+b.dataset.band;draw(b.dataset.key)});}
}else globalThis.TAKINGS={panel,rows,tabs,VS,V,eur,sum};

var PHOTOS=["assets/img-16.jpg"];/* add your photo URLs here, e.g. ["https://.../1.jpg"] */
try{
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.35});
document.querySelectorAll('.card').forEach(function(c){io.observe(c)});
var sh=document.getElementById('sh');"वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥".split(' ').forEach(function(w,i){var s=document.createElement('span');s.className='w';s.style.setProperty('--d',(0.8+i*.35)+'s');s.textContent=w+' ';sh.appendChild(s)});
document.getElementById('om').classList.add('w');
var sc=document.getElementById('scroll');sc.addEventListener('click',function(){if(sc.classList.contains('open'))return;sc.classList.add('open');
 for(var i=0;i<40;i++){var p=document.createElement('i');p.className='petal'+(i%2?' lo':'');p.style.left=(Math.random()*100)+'%';var t=5+Math.random()*2;p.style.setProperty('--x',(Math.random()*36-18)+'cqw');p.style.setProperty('--t',t+'s');p.style.setProperty('--s',(i<8?0:Math.random()*(7-t))+'s');p.style.setProperty('--z',(2.8+Math.random()*2.2)+'cqw');sc.parentNode.appendChild(p);setTimeout(function(q){q.remove()},7600,p)}});
document.getElementById('datebtn').addEventListener('click',function(){var c=document.getElementById('calp');c.hidden=!c.hidden;this.setAttribute('aria-expanded',String(!c.hidden))});
var ph=document.getElementById('ph');for(var k=0;k<Math.max(PHOTOS.length,1);k++){var c=document.createElement('div');c.className='cell';var f=document.createElement('div');f.className='ph';if(PHOTOS[k]){f.className='ph has';f.innerHTML='<img alt="Pre-wedding photo" src="'+PHOTOS[k]+'">'}else{f.innerHTML='<span>Your pre-wedding<br>photo goes here<br>('+(k+1)+' of 6)</span>'}c.appendChild(f);ph.appendChild(c)}
var ov=document.getElementById('ov'),sl=document.getElementById('sl');
function show(n){sl.parentNode.style.width='';sl.replaceChildren(n.cloneNode(true));ov.hidden=false}
document.querySelectorAll('[data-o]').forEach(function(m){m.addEventListener('click',function(){show(m);var t=m.parentNode.querySelector('.theme');if(t){var c=t.cloneNode(true);c.style.color='#f3e9d0';c.style.fontSize='4.2vw';sl.appendChild(c)}})});
document.querySelectorAll('.ph').forEach(function(m){m.addEventListener('click',function(){if(m.querySelector('img')){var im=m.querySelector('img').cloneNode();im.style.cssText='display:block;width:auto;height:auto;max-width:96vw;max-height:86svh;border-radius:2px';sl.replaceChildren(im);sl.parentNode.style.width='auto';ov.hidden=false}})});
ov.addEventListener('click',function(){ov.hidden=true});
document.querySelectorAll('[data-from]').forEach(function(i){var s=document.querySelector(i.getAttribute('data-from'));if(s)i.src=s.src});
function getA(){return(window.claude&&claude.use)?claude.use('assets').catch(function(){return null}):Promise.resolve(null)}
function loadHost(){getA().then(function(a){if(!a)return;return claude.use('user').then(function(u){return u&&u.canEdit()}).then(function(can){if(!can)return;return a.list().then(function(r){var g=document.getElementById('hg');g.textContent='';var n=0;r.assets.forEach(function(x){if(!/^image\//.test(x.contentType))return;n++;var i=document.createElement('img');i.src=x.url;i.loading='lazy';i.alt='Guest photo';g.appendChild(i)});document.getElementById('hn').textContent=n+' photos';document.getElementById('host').hidden=false})})}).catch(function(){})}
loadHost();
var pk=document.getElementById('pk'),pl=document.getElementById('pl'),pm=document.getElementById('pm'),pbw=document.getElementById('pbw'),pb=document.getElementById('pbar'),pt=document.getElementById('ptxt');
pk.addEventListener('change',async function(){var fs=Array.prototype.slice.call(pk.files);pk.value='';if(!fs.length)return;pm.hidden=true;var a=await getA();
 if(!a){pm.hidden=false;pm.textContent='Photo uploads are not available on this link yet.';return}
 var done=0,ok=0;pbw.hidden=false;pb.style.width='0%';pt.textContent='0 of '+fs.length+' uploaded';
 for(var k=0;k<fs.length;k++){var f=fs[k],r=document.createElement('div');r.className='pr';var n=document.createElement('span');n.className='pn';n.textContent=f.name;var bar=document.createElement('div');bar.className='pbx busy';bar.appendChild(document.createElement('i'));var t=document.createElement('b');r.appendChild(n);r.appendChild(bar);r.appendChild(t);pl.insertBefore(r,pl.firstChild);
  try{if(!/^image\//.test(f.type))throw{code:'unsupported_type'};await a.upload(f);bar.className='pbx';t.textContent='✓';ok++}catch(e){bar.className='pbx bad';t.textContent='✕';r.title=(e&&e.code)||'failed'}
  done++;pb.style.width=(done/fs.length*100)+'%';pt.textContent=ok+' of '+fs.length+' uploaded'}
 if(ok<fs.length){pm.hidden=false;pm.textContent=(fs.length-ok)+' photo(s) could not be uploaded (unsupported type or too large). Tap above to try again.'}
 loadHost()});
var wn=document.getElementById('wn'),wm=document.getElementById('wm'),ws=document.getElementById('wsend');
ws.addEventListener('click',function(e){var ok=wn.value.trim()&&wm.value.trim();document.getElementById('werr').hidden=!!ok;if(!ok){e.preventDefault();return}ws.href='https://wa.me/919130111660?text='+encodeURIComponent('Wishes for Prajakta & Kumar \ud83c\udf38\n\n'+wm.value.trim()+'\n\n\u2014 '+wn.value.trim())});
}catch(e){document.querySelectorAll('.grow,.drop,.rise,.fade,.w').forEach(function(x){x.style.opacity=1;x.style.transform='none'})}

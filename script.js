var PHOTOS=["assets/img-16.jpg"];/* add your photo URLs here, e.g. ["https://.../1.jpg"] */
try{
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in');else if(e.intersectionRatio===0)e.target.classList.remove('in')})},{threshold:[0,.25]});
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
/* ===== PHOTO UPLOAD -> your Google Drive folder (via a free Google Apps Script) =====
   Paste your Apps Script "Web app" URL below (see google-drive-upload.gs for the steps). */
var APPS_SCRIPT_URL='';
var pk=document.getElementById('pk'),pl=document.getElementById('pl'),pm=document.getElementById('pm'),pbw=document.getElementById('pbw'),pb=document.getElementById('pbar'),pt=document.getElementById('ptxt');
function prep(f){return new Promise(function(res){var u=URL.createObjectURL(f),im=new Image();
 im.onload=function(){var s=Math.min(1,2400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b?{blob:b,type:'image/jpeg',name:f.name.replace(/\.[^.]+$/,'')+'.jpg'}:{blob:f,type:f.type,name:f.name})},'image/jpeg',.88)};
 im.onerror=function(){URL.revokeObjectURL(u);res({blob:f,type:f.type,name:f.name})};im.src=u})}
function b64(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=function(){rej(new Error('read failed'))};r.readAsDataURL(blob)})}
function send(body,onp){return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open('POST',APPS_SCRIPT_URL);x.setRequestHeader('Content-Type','text/plain;charset=utf-8');
 x.upload.onprogress=function(e){if(e.lengthComputable)onp(e.loaded/e.total)};
 x.onload=function(){try{var j=JSON.parse(x.responseText);if(j.ok)res();else rej(new Error(j.error||'rejected'))}catch(e){rej(new Error('HTTP '+x.status))}};
 x.onerror=function(){rej(new Error('network'))};x.send(body)})}
pk.addEventListener('change',async function(){var fs=Array.prototype.slice.call(pk.files);pk.value='';if(!fs.length)return;pm.hidden=true;
 if(!APPS_SCRIPT_URL){pm.hidden=false;pm.textContent='Photo upload is not set up yet.';return}
 var done=0,ok=0,lastErr='';pbw.hidden=false;pb.style.width='0%';pt.textContent='0 of '+fs.length+' uploaded';
 for(var k=0;k<fs.length;k++){var f=fs[k],r=document.createElement('div');r.className='pr';var n=document.createElement('span');n.className='pn';n.textContent=f.name;var bar=document.createElement('div');bar.className='pbx';var fill=document.createElement('i');fill.style.width='0%';bar.appendChild(fill);var t=document.createElement('b');r.appendChild(n);r.appendChild(bar);r.appendChild(t);pl.insertBefore(r,pl.firstChild);
  try{if(!/^image\//.test(f.type)&&!/\.(heic|heif)$/i.test(f.name))throw new Error('not an image');
   var p=await prep(f);if(p.blob.size>20*1024*1024)throw new Error('too large');
   var body=JSON.stringify({name:Date.now()+'_'+p.name,type:p.type||'image/jpeg',data:await b64(p.blob)});
   await send(body,function(q){fill.style.width=Math.round(q*100)+'%';pb.style.width=((done+q)/fs.length*100)+'%'});
   fill.style.width='100%';t.textContent='✓';ok++}
  catch(e){bar.className='pbx bad';fill.style.width='100%';t.textContent='✕';lastErr=e.message||'failed';r.title=lastErr}
  done++;pb.style.width=(done/fs.length*100)+'%';pt.textContent=ok+' of '+fs.length+' uploaded'}
 if(ok<fs.length){pm.hidden=false;pm.textContent=(fs.length-ok)+' photo(s) could not be uploaded ['+lastErr+']. Tap above to try again.'}
});
var wn=document.getElementById('wn'),wm=document.getElementById('wm'),ws=document.getElementById('wsend');
ws.addEventListener('click',function(e){var ok=wn.value.trim()&&wm.value.trim();document.getElementById('werr').hidden=!!ok;if(!ok){e.preventDefault();return}ws.href='https://wa.me/919130111660?text='+encodeURIComponent('Wishes for Prajakta & Kumar \ud83c\udf38\n\n'+wm.value.trim()+'\n\n\u2014 '+wn.value.trim())});
}catch(e){document.querySelectorAll('.grow,.drop,.rise,.fade,.w').forEach(function(x){x.style.opacity=1;x.style.transform='none'})}

/* ===== QR code: guests scan it to open this photo-upload page on their phone ===== */
(function(){var qb=document.getElementById('qrbtn');if(!qb)return;
 if(!window.QRCode){qb.hidden=true;return}
 qb.addEventListener('click',function(){
  var u=location.href.split('#')[0]+'#cp';
  var w=document.createElement('div');w.style.cssText='background:#fff;padding:6vw;border-radius:3vw;text-align:center;color:#3e3f1f;max-width:86vw;font-family:Georgia,serif';
  var q=document.createElement('div');q.style.cssText='display:flex;justify-content:center';w.appendChild(q);
  new QRCode(q,{text:u,width:240,height:240,colorDark:'#3e3f1f',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
  var c=document.createElement('p');c.textContent='Scan to open the photo upload page';c.style.cssText='margin:3vw 0 0;font-size:4.2vw';w.appendChild(c);
  var d=document.createElement('a');d.textContent='Download QR image';d.style.cssText='display:inline-block;margin-top:3vw;font-size:3.6vw;color:#3e3f1f;text-decoration:underline';d.download='wedding-photo-upload-qr.png';d.href='#';
  d.addEventListener('click',function(e){e.stopPropagation();var cv=q.querySelector('canvas');if(cv)d.href=cv.toDataURL('image/png')});w.appendChild(d);
  document.getElementById('sl').parentNode.style.width='auto';document.getElementById('sl').replaceChildren(w);document.getElementById('ov').hidden=false});
})();

/* ===== Wedding music: put your track at assets/music.mp3 ===== */
(function(){var a=document.getElementById('bgm'),b=document.getElementById('mbtn');if(!a||!b)return;
 var off=false,was=false;a.volume=.6;
 function ui(){b.textContent=a.paused?'🔇':'🔊';b.setAttribute('aria-label',a.paused?'Play music':'Pause music');b.classList.toggle('hint',a.paused&&!off)}
 a.addEventListener('error',function(){b.hidden=true});a.addEventListener('play',ui);a.addEventListener('pause',ui);ui();
 b.addEventListener('click',function(e){e.stopPropagation();if(a.paused){off=false;a.play().catch(function(){})}else{off=true;a.pause()}});
 function first(){if(!off&&a.paused)a.play().catch(function(){});['touchend','click','keydown'].forEach(function(t){document.removeEventListener(t,first)})}
 ['touchend','click','keydown'].forEach(function(t){document.addEventListener(t,first,{passive:true})});
 document.addEventListener('visibilitychange',function(){if(document.hidden){was=!a.paused;a.pause()}else if(was&&!off){a.play().catch(function(){})}});
})();

/* ===== Wedding countdown: 1 Jan 2027, 5:50 pm India time ===== */
(function(){var T=new Date('2027-01-01T17:50:00+05:30').getTime(),d=document.getElementById('cd-d'),h=document.getElementById('cd-h'),m=document.getElementById('cd-m'),s=document.getElementById('cd-s'),n=document.getElementById('cd-n'),g=document.getElementById('cdg');if(!d)return;
 function p(x){return String(x).padStart(2,'0')}
 function t(){var ms=T-Date.now();if(ms<=0){g.style.display='none';n.textContent=ms>-864e5?'Today is the day! 🪷':'We are married — thank you for your blessings 🪷';return}var q=Math.floor(ms/1000);d.textContent=Math.floor(q/86400);h.textContent=p(Math.floor(q%86400/3600));m.textContent=p(Math.floor(q%3600/60));s.textContent=p(q%60)}
 t();setInterval(t,1000)})();

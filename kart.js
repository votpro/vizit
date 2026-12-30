{
const $=i=>document.getElementById(i),all=q=>document.querySelectorAll(q);
const RID=(new URLSearchParams(location.search).get('id')||'').trim().toLowerCase(),ID=/^[a-z0-9-]{1,30}$/.test(RID)?RID:'esas',MEN=ID==='esas',ILK=MEN?MEZMUN:BOS;
const URL0='https://votpro.github.io/vizit/'+(MEN?'':'kart.html?id='+ID);
const API=(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://127.0.0.1:8787':'https://vizit-api.vizit-api.workers.dev')+'/card/'+ID;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>{v=String(v||'').trim();return /^https?:\/\//i.test(v)||/^(img|v)\/[\w.-]+$/.test(v)?v:''};
const pic=v=>/^data:image\//.test(v)?v:url(v);
const svg=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={tel:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',em:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/>',ig:'<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".8" fill="currentColor"/>',tt:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.7"/>',li:'<rect x="2.5" y="2.5" width="19" height="19" rx="4"/><path d="M7 10.5V17M7 7v.01M11 17v-6.5M11 13.5c0-4 6-4 6 0V17"/>',web:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c5 5.5 5 13.5 0 19-5-5.500-5-13.500 0-19z"/>',qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M17 21h4v-4M14 18v3"/>',sh:'<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/>',ar:'<path d="M7 17 17 7M8 7h9v9"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pen:'<path d="M12 20h9"/><path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z"/>',pl:'<path d="M8 5v14l11-7z" fill="currentColor"/>'};
for(const [i,k] of [['qrb','qr'],['shr','sh'],['edb','pen'],['ex','x'],['plx','x']])$(i).innerHTML=svg(I[k],20);

let D=structuredClone(ILK),claimed=null,PIN='',photo='',vu='';
const dg=v=>String(v||'').replace(/[^\d+]/g,'').replace(/^0(?=\d{9}$)/,'+994');
const soc=(v,b)=>{v=String(v||'').trim().replace(/^@/,'');return !v?'':/^https?:\/\//.test(v)?v:b+encodeURIComponent(v)};
const row=x=>{const u=url(x.link),b=`<b>${esc(x.ad)}</b><span>${esc(x.metn)}</span>`;return u?`<a href="${esc(u)}" target="_blank" rel="noopener">${b}${svg(I.ar)}</a>`:`<div>${b}</div>`};
const L=k=>Array.isArray(D[k])?D[k]:[];

const vc=v=>String(v||'').replace(/[\r\n]+/g,' ').replace(/([;,\\])/g,'\\$1');
const lat=v=>String(v||'').replace(/[əƏıİöÖüÜğĞşŞçÇ]/g,c=>({ə:'e',Ə:'E',ı:'i',İ:'I',ö:'o',Ö:'O',ü:'u',Ü:'U',ğ:'g',Ğ:'G',ş:'s',Ş:'S',ç:'c',Ç:'C'}[c])).replace(/[^A-Za-z0-9]+/g,'_');
function vcf(){
  const v=['BEGIN:VCARD','VERSION:3.0',`N:${vc(D.soyad)};${vc(D.ad)};;;`,`FN:${D.ad} ${D.soyad}`.trim(),D.sirket&&'ORG:'+vc(D.sirket),D.vezife&&'TITLE:'+vc(D.vezife),D.telefon&&'TEL;TYPE=CELL:'+dg(D.telefon),D.email&&'EMAIL:'+D.email,url(D.sayt)&&'URL:'+D.sayt,'URL:'+URL0,photo&&('PHOTO;ENCODING=b;TYPE=JPEG:'+photo).replace(/(.{74})(?=.)/g,'$1\r\n '),'END:VCARD',''].filter((x,i,a)=>x||i===a.length-1).join('\r\n');
  if(vu)URL.revokeObjectURL(vu);vu=URL.createObjectURL(new Blob([v],{type:'text/vcard'}));
  all('.vcf').forEach(a=>{a.href=vu;a.download=(lat(D.ad+' '+D.soyad).replace(/^_+|_+$/g,'')||'kontakt')+'.vcf'});
}
function ava(im){try{const c=document.createElement('canvas');c.width=c.height=320;const x=c.getContext('2d'),w=Math.min(im.naturalWidth,im.naturalHeight);x.fillStyle=D.reng;x.fillRect(0,0,320,320);x.drawImage(im,(im.naturalWidth-w)/2,0,w,w,0,0,320,320);photo=c.toDataURL('image/jpeg',.8).split(',')[1];vcf()}catch{}}
function flat(im){ // şəffaf fonu olmayan şəkil tam enində göstərilir
  try{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(im,0,0,8,8);return x.getImageData(0,0,1,1).data[3]>200}catch{return true}
}
function paint(){
  const R=document.documentElement.style;R.setProperty('--v',/^#[0-9a-f]{6}$/i.test(D.reng)?D.reng:'#5b2ee5');
  const bos=!MEN&&claimed===false;document.documentElement.classList.toggle('bos',bos);$('act').hidden=!bos;
  document.title=bos?'Yeni vizit kartı':[`${D.ad} ${D.soyad}`.trim()||'Vizit kartı',D.sirket].filter(Boolean).join(' · ');
  all('[data-t]').forEach(e=>{e.textContent=D[e.dataset.t]||'';if(e.id!=='p')e.hidden=!D[e.dataset.t]});
  if(!D.ad){const b=$('nm').firstElementChild;b.hidden=false;b.textContent=bos?'Yeni kart':'Adınız'}$('nm').setAttribute('aria-label',`${D.ad||'Yeni kart'} ${D.soyad}`.trim());
  $('nm').style.setProperty('--fs',Math.min(1,8/Math.max(1,(D.ad||'Yeni kart').length)));
  const p=pic(D.foto)||(MEN?'img/tamerlan.webp':''),ph=$('ph');ph.hidden=!p;ph.alt=`${D.ad} ${D.soyad}`.trim();$('har').hidden=!!p;$('har').textContent=(D.ad||'?')[0];
  if(p&&ph.getAttribute('src')!==p){ph.removeAttribute('width');ph.removeAttribute('height');ph.crossOrigin='anonymous';ph.onload=()=>{ph.classList.toggle('flat',flat(ph));if(p!=='img/tamerlan.webp')ava(ph)};ph.src=p}
  const wa='https://wa.me/'+dg(D.whatsapp).replace('+','')+'?text='+encodeURIComponent(D.wa_mesaj||'');all('.wa').forEach(a=>{a.href=wa;a.hidden=!dg(D.whatsapp)});
  $('con').innerHTML=[[D.telefon&&'tel:'+dg(D.telefon),'Zəng','tel'],[D.email&&'mailto:'+D.email,'E-poçt','em'],[soc(D.instagram,'https://www.instagram.com/'),'Instagram','ig'],[soc(D.tiktok,'https://www.tiktok.com/@'),'TikTok','tt'],[url(D.linkedin),'LinkedIn','li'],[url(D.sayt),'Sayt','web']].filter(x=>x[0]).map(x=>`<li><a href="${esc(x[0])}"${x[0].startsWith('http')?' target="_blank" rel="noopener"':''}>${svg(I[x[2]])}${x[1]}</a></li>`).join('');
  $('haq').innerHTML=String(D.haq||'').split(/\n\s*\n/).filter(x=>x.trim()).map(x=>`<p>${esc(x.trim())}</p>`).join('');
  $('reqem').innerHTML=L('reqem').slice(0,3).map(x=>`<div><b>${esc(x.n)}</b><span>${esc(x.y)}</span></div>`).join('');
  $('bac').innerHTML=L('bac').map((x,i)=>`<li style="--i:${Math.min(i,5)}"><h3>${esc(x.ad)}</h3><p>${esc(x.metn)}</p><div class="tg">${String(x.teq||'').split(',').filter(t=>t.trim()).map(t=>`<span>${esc(t.trim())}</span>`).join('')}</div></li>`).join('');
  $('sis').innerHTML=L('sis').map(x=>`<li><h3>${esc(x.ad)}</h3>${x.once?`<p class="q">${esc(x.once)}</p>`:''}<p class="a">${esc(x.sonra)}</p></li>`).join('');
  $('vid').innerHTML=L('vid').map((x,i)=>`<button data-i="${i}" aria-label="${esc(x.ad)}, videonu aç"><span class="im">${pic(x.sekil)?`<img src="${esc(pic(x.sekil))}" alt="" loading="lazy">`:''}<i>${svg(I.pl,24)}</i></span><b>${esc(x.ad)}</b><small>${esc(x.nov)}</small></button>`).join('');
  $('hamisi').hidden=!url(D.vid_link);$('hamisi').href=url(D.vid_link)||'#';
  $('xid').innerHTML=L('xid').map(x=>`<li><h3>${esc(x.ad)}</h3><p>${esc(x.metn)}</p></li>`).join('');
  $('s1').hidden=!url(D.sayt);$('s1').href=url(D.sayt)||'#';$('s2').hidden=!url(D.vot_ig);$('s2').href=url(D.vot_ig)||'#';$('s2').textContent=(MEN?'VOT':'Şirkətin')+' Instagram'+(MEN?'':'ı');
  $('saytlar').innerHTML=L('saytlar').map(row).join('');$('git').innerHTML=L('git').map(row).join('');
  $('yol').innerHTML=L('yol').map(x=>`<li><time>${esc(x.vaxt)}</time><h3>${esc(x.ad)}</h3><p>${esc(x.metn)}</p></li>`).join('');
  $('su').hidden=!D.su_ad&&!D.su_metn;$('hd').hidden=!D.dil;
  for(const [h,k] of [['h_saytlar','saytlar'],['h_git','git'],['h_mus','musteri']])document.querySelector(`[data-t=${h}]`).hidden=!(D[k]&&D[k].length);$('saytlar').hidden=!L('saytlar').length;$('git').hidden=!L('git').length;$('reqem').hidden=!L('reqem').length;
  for(const [z,ks] of [['haq',['bas','haq','reqem']],['bac',['bac']],['sis',['sis']],['vid',['vid']],['vot',['vot_metn','xid']],['is',['saytlar','git','su_ad','su_metn','musteri']],['yol',['yol','dil']]])$('z_'+z).hidden=!ks.some(k=>D[k]&&D[k].length);
  const t=dg(D.telefon);$('ftel').hidden=!t;$('fem').hidden=!D.email;$('ftel').href='tel:'+t;$('ftel').textContent=t.replace(/^(\+994)(\d\d)(\d{3})(\d\d)(\d\d)$/,'$1 $2 $3 $4 $5');$('fem').href='mailto:'+D.email;$('fem').textContent=D.email;
  vcf();
}
if(MEN)paint();else document.documentElement.classList.add('wait');
if(MEN)fetch('img/avatar.jpg').then(r=>r.blob()).then(b=>{const f=new FileReader();f.onload=()=>{if(!photo){photo=f.result.split(',')[1];vcf()}};f.readAsDataURL(b)}).catch(()=>{});
const load=()=>fetch(API+'?t='+Date.now()).then(r=>r.json()).then(j=>{claimed=!!j.claimed;if(claimed&&j.page)D={...structuredClone(ILK),...j.page};if(!MEN||j.page)paint()});
load().catch(()=>{if(!MEN){paint();$('nm').firstElementChild.textContent='Əlaqə yoxdur'}}).finally(()=>{document.documentElement.classList.remove('wait');if(location.hash==='#redakte')ask()});

// video, QR, paylaşma
const pv=$('pv');
$('vid').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=D.vid[b.dataset.i],u=url(x.link);if(!u)return;if(/\.(mp4|webm|mov)$/i.test(u)){pv.src=u;pv.poster=pic(x.sekil);$('pl').showModal();pv.play().catch(()=>{})}else open(u,'_blank','noopener')};
$('plx').onclick=()=>$('pl').close();$('pl').onclick=e=>{if(e.target===$('pl'))$('pl').close()};$('pl').onclose=()=>{pv.pause();pv.removeAttribute('src');pv.load()};
let q=0;$('qrb').onclick=()=>{if(!q&&window.QRCode){new QRCode($('qr'),{text:URL0,width:440,height:440,colorDark:'#17152a'});q=1}$('qd').showModal()};
$('qx').onclick=()=>$('qd').close();
$('cp').onclick=async e=>{try{await navigator.clipboard.writeText(URL0);e.target.textContent='Kopyalandı'}catch{e.target.textContent=URL0}};
$('shr').onclick=async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:URL0})}catch{}}else $('qrb').click()};
const io=new IntersectionObserver(e=>$('bar').classList.toggle('on',!e[0].isIntersecting));io.observe($('hero'));

// ---- kod
async function ask(){
  if(PIN&&claimed)return edit();
  if(claimed===null)await load().catch(()=>{});
  if(claimed===null){$('pt').textContent='Server cavab vermir';$('pi').textContent='İnterneti yoxlayıb yenidən cəhd edin.'}
  else if(claimed){$('pt').textContent='Kodu yazın';$('pi').textContent='Səhifəni yalnız kodu bilən dəyişə bilər.'}
  else{$('pt').textContent='Kodunuzu təyin edin';$('pi').textContent='4–8 rəqəm. İki dəfə eyni kodu yazın.'}
  $('p2').hidden=claimed!==false;$('p1').hidden=$('pk').hidden=claimed===null;$('p1').value=$('p2').value=$('pe').textContent='';$('pd').showModal();$('p1').focus();
}
$('edb').onclick=$('actb').onclick=ask;$('own').onclick=e=>{e.preventDefault();ask()};$('px').onclick=()=>$('pd').close();
const send=(path,method,body)=>fetch(API+path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(async r=>{const j=await r.json();if(!r.ok||j.error)throw Error(j.error||'Xəta');return j},()=>{throw Error('İnternet bağlantısı yoxdur.')});
$('pf').onsubmit=async e=>{e.preventDefault();const p=$('p1').value.trim(),er=t=>$('pe').textContent=t;
  if(!/^\d{4,8}$/.test(p))return er('Kod 4–8 rəqəm olmalıdır.');
  if(!claimed&&p!==$('p2').value.trim())return er('Kodlar eyni deyil.');
  $('pk').disabled=true;er('');
  try{if(claimed)await send('/verify','POST',{pin:p});else{await send('/page','PUT',{newPin:p,page:D});claimed=true;paint()}PIN=p;$('pd').close();edit()}
  catch(x){er(x.message);$('p1').value=$('p2').value=''}
  $('pk').disabled=false;
};

// ---- redaktə
let W=null,dirty=false;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const say=(t,bad)=>{$('em').textContent=t;$('em').style.color=bad?'#ffb3b3':''};
const ch=()=>{dirty=true;say('Dəyişiklik var, yadda saxlayın.')};
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);no(Error('Bu şəkli açmaq olmadı.'))};im.onload=()=>{
  URL.revokeObjectURL(u);const alpha=/png|webp/.test(file.type)&&!flat(im);let m=1400,o;
  do{const k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);o=alpha?c.toDataURL('image/webp',.86):c.toDataURL('image/jpeg',.84);m*=.8}while(o.length>1.8e6&&m>300);ok(o)};im.src=u})}
function field(o,[k,t,n,sub]){
  if(t==='l')return list(o,k,n,sub);
  const l=el('label','',n);
  if(t==='f'){const r=el('div','pv'),im=el('img'),b=el('label','sb up','Şəkli dəyiş'),f=el('input');im.alt='';const s=()=>{im.src=pic(o[k])||'';im.hidden=!pic(o[k])};s();f.type='file';f.accept='image/*';f.onchange=async()=>{if(!f.files[0])return;try{o[k]=await shrink(f.files[0]);s();ch()}catch(e){say(e.message,1)}f.value=''};b.append(f);r.append(im,b);const d=el('div');d.append(l,r);return d}
  const i=el(t==='a'?'textarea':'input');if(t==='c')i.type='color';i.value=o[k]||'';i.maxLength=3000;i.oninput=()=>{o[k]=i.value;ch()};l.append(i);return l;
}
function list(o,k,n,sub){
  const box=el('div');if(!Array.isArray(o[k]))o[k]=[];
  const draw=()=>{box.textContent='';o[k].forEach((it,i)=>{const d=el('div','it');sub.forEach(f=>d.append(field(it,f)));const r=el('div','rw');
    const mv=(t,a,j)=>{const b=el('button','sb',t);b.type='button';b.setAttribute('aria-label',a);b.disabled=j<0||j>=o[k].length;b.onclick=()=>{o[k].splice(j,0,o[k].splice(i,1)[0]);ch();draw()};return b};
    const x=el('button','sb d','Sil');x.type='button';x.onclick=()=>{if(x.dataset.s){o[k].splice(i,1);ch();draw()}else{x.dataset.s=1;x.textContent='Silinsin?'}};r.append(mv('↑','Yuxarı',i-1),mv('↓','Aşağı',i+1),x);d.append(r);box.append(d)});
    const a=el('button','sb ad','+ '+n+' əlavə et');a.type='button';a.onclick=()=>{o[k].push(Object.fromEntries(sub.map(f=>[f[0],''])));ch();draw()};box.append(a)};
  draw();return box;
}
function edit(){W=structuredClone(D);dirty=false;const f=$('ef');f.textContent='';FORMA.forEach(([n,fs],i)=>{const d=el('details'),c=el('div','in');d.open=i===0;d.append(el('summary','',n));fs.forEach(x=>c.append(field(W,x)));d.append(c);f.append(d)});say('');$('ed').hidden=false;$('ed').scrollTop=0;document.body.style.overflow='hidden';$('es').textContent='Yadda saxla'}
let sure=0;$('ex').onclick=()=>{if(dirty&&!sure){sure=1;say('Yadda saxlanmayıb. Çıxmaq üçün bir də basın.',1);setTimeout(()=>sure=0,4000);return}sure=0;$('ed').hidden=true;document.body.style.overflow='';if(location.hash)history.replaceState(null,'',location.pathname+location.search)};
$('es').onclick=async()=>{
  if(!W.ad.trim())return say('Ad boş ola bilməz.',1);
  $('es').disabled=true;say('Yadda saxlanılır…');
  try{const j=await send('/page','PUT',{pin:PIN,page:W});D={...structuredClone(ILK),...j.page};paint();dirty=false;edit();say('Yadda saxlandı.')}catch(x){say(x.message,1)}
  $('es').disabled=false;
};
}

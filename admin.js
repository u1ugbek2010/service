(function(){
const O=OS,esc=O.esc;let tab='dash',idleT=null,adm=null;
const TABS=[['dash','Dashboard'],['orders','Buyurtmalar'],['reviews','Sharhlar'],['ads','Reklamalar'],['svc','Xizmat narxlari'],['set','Sozlamalar'],['bk','Backup']];
const ST=[['new','Yangi'],['confirmed','Tasdiqlangan'],['service','Servisda'],['done','Yakunlangan'],['cancel','Bekor qilingan']];
const valid=()=>{const s=O.sess.get();return s&&Date.now()-s.t<O.CFG.TIMEOUT};
const touch=()=>O.sess.set({t:Date.now()});
O.openLogin=()=>{if(valid())return panel();
 const n=document.createElement('div');
 n.innerHTML='<h3>Admin kirish</h3><p class="mut sm">⚠ Bu frontend-demo autentifikatsiya: kod brauzerda ochiq, internetdagi production uchun yagona himoya bo\'la olmaydi.</p><form id="lf" class="form"><label>Login<input name="u" autocomplete="username"></label><label>Parol<span class="pw"><input name="p" type="password" autocomplete="current-password"><button type="button" class="btn o" id="sp" aria-label="Ko\'rsatish">👁</button></span></label><p class="err" id="le" hidden>Login yoki parol noto\'g\'ri</p><div class="row"><button type="button" class="btn o" id="lc">Yopish</button><button class="btn" id="lb">Kirish</button></div></form>';
 const close=O.modal(n),f=n.querySelector('#lf');n.querySelector('#lc').onclick=close;
 n.querySelector('#sp').onclick=()=>{const p=f.elements.p;p.type=p.type==='password'?'text':'password'};
 f.onsubmit=e=>{e.preventDefault();const b=n.querySelector('#lb');b.disabled=true;b.textContent='…';
  setTimeout(()=>{if(f.elements.u.value===O.CFG.USER&&f.elements.p.value&&f.elements.p.value===O.CFG.PASS){touch();close();panel()}else{b.disabled=false;b.textContent='Kirish';n.querySelector('#le').hidden=false}},500)}};
function logout(msg){O.sess.del();clearInterval(idleT);if(adm){adm.remove();adm=null}document.body.style.overflow='';if(msg)O.toast(msg,'warning')}
function panel(){if(adm)return;adm=document.createElement('div');adm.id='adm';
 adm.innerHTML='<aside id="as"><div class="brand">ADMIN</div><nav id="at"></nav><button class="btn o" id="lo">Chiqish</button></aside><main id="ac"></main><button class="btn o sm" id="am" aria-label="Menu">☰</button>';
 document.body.appendChild(adm);document.body.style.overflow='hidden';
 adm.onclick=e=>{touch();const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;adm.querySelector('#as').classList.remove('o');draw()}};
 adm.onkeydown=touch;adm.querySelector('#lo').onclick=()=>logout();adm.querySelector('#am').onclick=()=>adm.querySelector('#as').classList.toggle('o');
 const ac=adm.querySelector('#ac');ac.onclick=e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a,b.dataset.id)};
 ac.onchange=e=>{const x=e.target;if(x.dataset.st){const l=O.get('orders'),o=l.find(y=>y.id===x.dataset.st);if(o){o.status=x.value;O.set('orders',l);O.toast('Status yangilandi','success')}}
  if(x.id==='imp'&&x.files[0])doImport(x.files[0])};
 ac.onsubmit=e=>{e.preventDefault();const f=e.target;if(f.id==='fp')savePrices(f);if(f.id==='fs')saveSet(f);if(f.id==='fa')saveAd(f)};
 idleT=setInterval(()=>{if(!valid())logout('Sessiya tugadi (30 daqiqa faolsizlik)')},30000);draw()}
function draw(){adm.querySelector('#at').innerHTML=TABS.map(x=>'<button class="'+(x[0]===tab?'on':'')+'" data-t="'+x[0]+'">'+x[1]+'</button>').join('');
 adm.querySelector('#ac').innerHTML=({dash,orders,reviews,ads,svc,set,bk}[tab])()}
function redraw(){const y=adm.querySelector('#ac').scrollTop;draw();adm.querySelector('#ac').scrollTop=y}
function dash(){const o=O.get('orders'),n=O.now().date,r=O.get('reviews').filter(x=>x.status==='approved'),s=O.get('adStats'),ks=Object.keys(s),v=ks.reduce((a,k)=>a+s[k].v,0),c=ks.reduce((a,k)=>a+s[k].c,0),cn=x=>o.filter(y=>y.status===x).length;
 const kp=[['Jami buyurtma',o.length],['Bugun',o.filter(x=>x.date===n).length],['Yangi',cn('new')],['Servisda',cn('service')],['Yakunlangan',cn('done')],['Bekor qilingan',cn('cancel')],['Tasdiqlangan sharhlar',r.length],['O\'rtacha reyting',r.length?(r.reduce((a,x)=>a+x.rating,0)/r.length).toFixed(1):'—'],['Faol reklamalar',O.activeAds().length],['Reklama ko\'rish (lokal)',v],['Reklama klik (lokal)',c]];
 return'<h2>Dashboard</h2><div class="grid">'+kp.map(k=>'<div class="card"><div class="mut sm">'+k[0]+'</div><div class="num">'+k[1]+'</div></div>').join('')+'</div><p class="mut sm">Statistika faqat shu brauzerdagi lokal ma\'lumot.</p>'}
function orders(){const l=O.get('orders').slice().reverse();
 return'<h2>Buyurtmalar</h2>'+(l.length?'<div class="tw"><table><tr><th>ID</th><th>Mijoz</th><th>Telefon</th><th>Avtomobil</th><th>Xizmat</th><th>Sana/vaqt</th><th>Status</th><th></th></tr>'+l.map(o=>'<tr><td>'+esc(o.id)+'</td><td>'+esc(o.name)+'</td><td>'+esc(o.phone)+'</td><td>'+esc(o.brand+' '+o.model+(o.year?' '+o.year:'')+(o.plate?' · '+o.plate:''))+'</td><td>'+esc(O.svc(o.service)?O.svc(o.service).uz[0]:'')+(o.problem?'<br><span class="mut sm">'+esc(o.problem)+'</span>':'')+'</td><td>'+esc(o.date+' '+o.time)+'</td><td><select data-st="'+esc(o.id)+'">'+ST.map(s=>'<option value="'+s[0]+'"'+(s[0]===o.status?' selected':'')+'>'+s[1]+'</option>').join('')+'</select></td><td><button class="btn o sm" data-a="odel" data-id="'+esc(o.id)+'">O\'chirish</button></td></tr>').join('')+'</table></div>':'<p class="mut">Buyurtmalar yo\'q.</p>')}
function reviews(){const l=O.get('reviews').slice().reverse(),nm={pending:'Kutilmoqda',approved:'Tasdiqlangan',hidden:'Yashirin'};
 return'<h2>Sharhlar</h2>'+(l.length?l.map(r=>'<div class="card"><div class="pr">'+'★'.repeat(r.rating)+' <span class="mut sm">'+nm[r.status]+'</span></div><p>'+esc(r.text)+'</p><p class="mut sm">'+esc(r.name)+' · '+esc(r.date)+'</p><div class="row"><button class="btn sm" data-a="rok" data-id="'+r.id+'">Tasdiqlash</button><button class="btn o sm" data-a="rhd" data-id="'+r.id+'">Yashirish</button><button class="btn o sm" data-a="rdel" data-id="'+r.id+'">O\'chirish</button></div></div>').join(''):'<p class="mut">Sharhlar yo\'q.</p>')}
function ads(){const l=O.get('ads'),s=O.get('adStats'),i=x=>'<input name="'+x[0]+'" placeholder="'+x[1]+'"'+(x[2]||'')+'>';
 return'<h2>Reklamalar</h2><p class="mut sm">Default holatda reklama yo\'q. Reklama bo\'lmasa, "Hamkorlar" bo\'limi saytda ko\'rinmaydi. Statistika faqat shu brauzerdagi lokal ma\'lumot.</p><form id="fa" class="panel form"><input type="hidden" name="id"><div class="g2">'+
 [['title_uz','Sarlavha (UZ)'],['title_ru','Sarlavha (RU)'],['desc_uz','Tavsif (UZ)'],['desc_ru','Tavsif (RU)'],['brand','Kompaniya / brend'],['img','Rasm URL (https://)'],['cta_uz','CTA matni (UZ)'],['cta_ru','CTA matni (RU)'],['link','CTA havola (https://, tel:, mailto:)']].map(i).join('')+
 '<label>Boshlanish<input type="date" name="from"></label><label>Tugash<input type="date" name="to"></label></div><label class="chk"><input type="checkbox" name="active" checked> Faol</label><div class="row"><button class="btn">Saqlash</button><button type="button" class="btn o" data-a="areset">Tozalash</button></div><p class="err" id="ae" hidden></p></form>'+
 (l.length?l.map((a,k)=>{const st=s[a.id]||{v:0,c:0};return'<div class="card"><b>'+esc(a.title_uz)+'</b> <span class="mut sm">'+esc(a.brand)+' · '+(a.active?'faol':'nofaol')+' · '+esc((a.from||'…')+' → '+(a.to||'…'))+'</span><p class="sm">Ko\'rish: '+st.v+' · Klik: '+st.c+' · CTR: '+(st.v?(st.c/st.v*100).toFixed(1):'0.0')+'% (lokal)</p><div class="row"><button class="btn o sm" data-a="aed" data-id="'+a.id+'">Tahrirlash</button><button class="btn o sm" data-a="atg" data-id="'+a.id+'">Faol/nofaol</button><button class="btn o sm" data-a="aup" data-id="'+a.id+'"'+(k?'':' disabled')+'>↑</button><button class="btn o sm" data-a="adn" data-id="'+a.id+'"'+(k<l.length-1?'':' disabled')+'>↓</button><button class="btn o sm" data-a="adel" data-id="'+a.id+'">O\'chirish</button></div></div>'}).join(''):'<p class="mut">Reklamalar yo\'q.</p>')}
function svc(){return'<h2>Xizmat narxlari</h2><p class="mut sm">Narxlar kalkulyator va xizmatlar kartasida avtomatik yangilanadi (so\'mda).</p><form id="fp" class="panel form">'+O.SERVICES.map(s=>'<label>'+esc(s.uz[0])+'<input type="number" min="0" step="1000" name="'+s.id+'" value="'+O.price(s.id)+'"></label>').join('')+'<button class="btn">Saqlash</button></form>'}
function set(){const h=O.get('hours'),l=O.get('lunch'),s=O.get('settings'),b=O.get('branding'),i=(k,lb,v,x)=>'<label>'+lb+'<input name="'+k+'" value="'+esc(v)+'"'+(x||'')+'></label>';
 return'<h2>Sozlamalar</h2><div class="warn">Barcha ma\'lumot faqat shu brauzerning localStorage\'ida saqlanadi: boshqa qurilmalarga ko\'rinmaydi va brauzer tozalansa yo\'qoladi. Telegram: server yo\'q — holat "Sozlanmagan".</div><form id="fs" class="panel form"><div class="g2">'+
 i('hs','Ish boshlanishi',h.start,' type="time"')+i('he','Ish tugashi',h.end,' type="time"')+'<label class="chk"><input type="checkbox" name="lon"'+(l.on?' checked':'')+'> Tushlik yoqilgan</label><span></span>'+i('ls','Tushlik boshi',l.start,' type="time"')+i('le','Tushlik oxiri',l.end,' type="time"')+
 i('slot','Slot davomiyligi (daqiqa)',s.slot,' type="number" min="15" step="15"')+i('bays','Bir vaqtdagi joylar',s.bays,' type="number" min="1"')+
 i('phone','Telefon',s.phone)+i('address','Manzil',s.address)+i('telegram','Telegram havola',s.telegram)+i('instagram','Instagram havola',s.instagram)+i('maps','Google Maps havola',s.maps)+i('footer','Footer matni',s.footer)+
 '<label>Accent rang<input name="accent" type="color" value="'+esc(b.accent)+'"></label></div><button class="btn">Saqlash</button></form>'}
function bk(){return'<h2>Backup / Restore</h2><div class="row"><button class="btn" data-a="exp">JSON eksport</button><label class="btn o">JSON import<input type="file" id="imp" accept="application/json" hidden></label><button class="btn o" data-a="reset">Default\'ga qaytarish</button></div>'}
function savePrices(f){const p={};O.SERVICES.forEach(s=>{const v=+f.elements[s.id].value;if(v>=0)p[s.id]=v});if(O.set('prices',p)){O.toast('Narxlar saqlandi','success');O.rebuild()}}
function saveSet(f){const e=f.elements,tm=/^\d\d:\d\d$/;
 if(!tm.test(e.hs.value)||!tm.test(e.he.value)||e.hs.value>=e.he.value)return O.toast('Ish vaqti noto\'g\'ri','error');
 if(e.lon.checked&&(!tm.test(e.ls.value)||!tm.test(e.le.value)||e.ls.value>=e.le.value))return O.toast('Tushlik vaqti noto\'g\'ri','error');
 for(const k of['telegram','instagram','maps'])if(e[k].value&&!O.safeUrl(e[k].value))return O.toast('Havola http(s):// bilan boshlansin','error');
 const ok=O.set('hours',{start:e.hs.value,end:e.he.value})&&O.set('lunch',{on:e.lon.checked,start:e.ls.value||'13:00',end:e.le.value||'14:00'})&&
  O.set('settings',{slot:Math.max(15,+e.slot.value||60),bays:Math.max(1,+e.bays.value||1),phone:e.phone.value.trim(),address:e.address.value.trim(),telegram:e.telegram.value.trim(),instagram:e.instagram.value.trim(),maps:e.maps.value.trim(),footer:e.footer.value.trim()})&&O.set('branding',{accent:e.accent.value});
 if(ok){O.applyBrand();O.toast('Saqlandi','success');O.rebuild()}}
function saveAd(f){const e=f.elements,er=[],v={};['title_uz','title_ru','desc_uz','desc_ru','brand','img','cta_uz','cta_ru','link'].forEach(k=>{v[k]=e[k].value.trim()});
 if(!v.title_uz||!v.title_ru)er.push('Ikkala tilda sarlavha kerak');
 if(v.img&&!/^https?:\/\//i.test(v.img))er.push('Rasm URL https:// bilan boshlansin');
 if(v.link&&!O.safeUrl(v.link))er.push('Havola faqat http(s)://, tel: yoki mailto: bo\'lsin');
 if(e.from.value&&e.to.value&&e.to.value<e.from.value)er.push('Tugash sanasi boshlanishdan oldin bo\'lmasin');
 if(O.bad(Object.values(v).join(' ')))er.push('Taqiqlangan xizmat/so\'z topildi (tonirovka, plyonka, PPF, wrapping)');
 const m=f.querySelector('#ae');if(er.length){m.textContent=er.join('. ');m.hidden=false;return}m.hidden=true;
 const l=O.get('ads');v.from=e.from.value;v.to=e.to.value;v.active=e.active.checked;
 if(e.id.value){const a=l.find(x=>x.id===e.id.value);if(a)Object.assign(a,v)}else{v.id='ad'+Date.now();l.push(v)}
 if(O.set('ads',l)){O.toast('Reklama saqlandi','success');O.rebuild();redraw()}}
function act(a,id){
 const mod=(k,fn)=>{const l=O.get(k),r=fn(l);if(O.set(k,r||l)){redraw();O.rebuild()}};
 if(a==='odel')return O.confirm('Buyurtma o\'chirilsinmi?',()=>mod('orders',l=>l.filter(x=>x.id!==id)));
 if(a==='rok'||a==='rhd')return mod('reviews',l=>{const r=l.find(x=>x.id===id);if(r)r.status=a==='rok'?'approved':'hidden'});
 if(a==='rdel')return O.confirm('Sharh o\'chirilsinmi?',()=>mod('reviews',l=>l.filter(x=>x.id!==id)));
 if(a==='adel')return O.confirm('Reklama o\'chirilsinmi?',()=>mod('ads',l=>l.filter(x=>x.id!==id)));
 if(a==='atg')return mod('ads',l=>{const r=l.find(x=>x.id===id);if(r)r.active=!r.active});
 if(a==='aup'||a==='adn')return mod('ads',l=>{const i=l.findIndex(x=>x.id===id),j=a==='aup'?i-1:i+1;if(i>=0&&j>=0&&j<l.length){const t=l[i];l[i]=l[j];l[j]=t}});
 if(a==='aed'){const ad=O.get('ads').find(x=>x.id===id),f=adm.querySelector('#fa');if(!ad)return;Object.keys(ad).forEach(k=>{if(f.elements[k]){if(f.elements[k].type==='checkbox')f.elements[k].checked=!!ad[k];else f.elements[k].value=ad[k]}});f.scrollIntoView({behavior:'smooth'});return}
 if(a==='areset')return redraw();
 if(a==='exp'){const d={};O.keys().forEach(k=>{d[k]=O.get(k)});const bl=new Blob([JSON.stringify({ns:O.CFG.NS,data:d},null,2)],{type:'application/json'}),u=URL.createObjectURL(bl),x=document.createElement('a');x.href=u;x.download='orinboy-backup.json';x.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
 if(a==='reset')return O.confirm('Barcha saytdagi ma\'lumot o\'chiriladi. Davom etasizmi?',()=>{O.keys().forEach(O.del);O.applyBrand();O.lang='uz';O.rebuild();redraw();O.toast('Default holatga qaytarildi','success')})}
function doImport(file){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);if(!j||j.ns!==O.CFG.NS||typeof j.data!=='object')throw 0;const d=j.data;
  if(!Array.isArray(d.orders||[])||!Array.isArray(d.reviews||[])||!Array.isArray(d.ads||[]))throw 0;
  O.confirm('Joriy ma\'lumot almashtiriladi. Davom etasizmi?',()=>{Object.keys(d).forEach(k=>O.set(k,d[k]));O.lang=O.get('language')==='ru'?'ru':'uz';O.applyBrand();O.rebuild();redraw();O.toast('Import bajarildi','success')})}
  catch(e){O.toast('Fayl noto\'g\'ri formatda','error')}};r.readAsText(file)}
})();

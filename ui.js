(function(){
const O=OS,esc=O.esc,t=k=>O.t(k);
O.imgErr=el=>{const d=document.createElement('div');d.className='fb '+el.className;d.textContent=t('img_fail');el.replaceWith(d)};
const im=(s,c)=>'<img class="'+c+'" src="'+esc(s)+'" alt="" loading="lazy" onerror="OS.imgErr(this)">';
const opts=(a,sel)=>a.map(x=>'<option value="'+esc(x[0])+'"'+(x[0]===sel?' selected':'')+'>'+esc(x[1])+'</option>').join('');
const svO=()=>O.SERVICES.map(s=>[s.id,s[O.lang][0]]);
const brO=()=>[['',t('ph_brand')]].concat(Object.keys(O.CARS).map(b=>[b,b]));
const mdO=b=>[['',t('ph_model')]].concat(Object.keys(O.CARS[b]||{}).map(x=>[x,x]));
const $=s=>document.querySelector(s);
const sIcon={open:'🟢',lunch:'🟡',closed:'🔴'};
function statusText(){const s=O.status();return sIcon[s]+' '+t('st_'+s)}
function hoursText(){const h=O.get('hours'),l=O.get('lunch');return t('hrs')+': '+h.start+'–'+h.end+(l.on?' ('+t('lunch')+' '+l.start+'–'+l.end+')':'')}
const seen=new Set();let io=null;
function build(){
 W=null;const ads=O.activeAds(),S=O.get('settings'),L=O.lang;
 const links=[['home','n_home'],['services','n_services'],['process','n_process'],['queue','n_queue'],['reviews','n_reviews']];
 if(ads.length)links.push(['partners','n_partners']);links.push(['contacts','n_contacts']);
 const stg=[1,2,3,4].map(i=>'<div class="ps'+(i===1?' on':'')+'"><div class="pn">0'+i+'</div><h3>'+esc(t('p'+i+'n'))+'</h3><p>'+t('p'+i+'d').split(' ').map(w=>'<span class="wd">'+esc(w)+' </span>').join('')+'</p></div>').join('');
 const stgImg=O.IMG.st.map((s,i)=>'<div class="pi'+(i===0?' on':'')+'">'+im(s,'pimg')+'</div>').join('');
 const cards=O.SERVICES.map((s,i)=>'<article class="card"><div class="num">0'+(i+1)+'</div><h3>'+esc(s[L][0])+'</h3><p class="mut">'+esc(s[L][1])+'</p><div class="pr">'+esc(t('from'))+' '+O.money(O.price(s.id))+'</div><div class="row"><button class="btn o" data-more="'+s.id+'">'+esc(t('more'))+'</button><button class="btn" data-book="'+s.id+'">'+esc(t('cta_book'))+'</button></div></article>').join('');
 const extras=O.SERVICES.map(s=>'<label class="chk"><input type="checkbox" value="'+s.id+'"> '+esc(s[L][0])+'</label>').join('');
 const adHTML=ads.map(a=>'<article class="card ad" data-ad="'+esc(a.id)+'"><span class="badge">'+esc(t('ad_badge'))+'</span>'+(a.img&&O.safeUrl(a.img)?im(a.img,'adimg'):'')+'<div class="mut sm">'+esc(a.brand)+'</div><h3>'+esc(a['title_'+L])+'</h3><p class="mut">'+esc(a['desc_'+L])+'</p>'+(a.link&&O.safeUrl(a.link)?'<a class="btn" data-adclick="'+esc(a.id)+'" href="'+esc(a.link)+'" target="_blank" rel="noopener noreferrer sponsored">'+esc(a['cta_'+L]||t('more'))+'</a>':'')+'</article>').join('');
 const cont=[];
 if(S.phone)cont.push('<li><b>'+esc(t('c_phone'))+':</b> <a href="tel:'+esc(S.phone.replace(/[^\d+]/g,''))+'">'+esc(S.phone)+'</a></li>');
 if(S.address)cont.push('<li><b>'+esc(t('c_addr'))+':</b> '+esc(S.address)+'</li>');
 [['Telegram',S.telegram],['Instagram',S.instagram]].forEach(x=>{if(x[1]&&O.safeUrl(x[1]))cont.push('<li><a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+x[0]+'</a></li>')});
 if(S.maps&&O.safeUrl(S.maps))cont.push('<li><a class="btn o" href="'+esc(S.maps)+'" target="_blank" rel="noopener noreferrer">'+esc(t('c_map'))+'</a></li>');
 $('#root').innerHTML=
 '<header id="nav"><a href="#home" id="brand" class="brand">O\'RINBOY <b>SERVISE</b></a><nav id="menu" aria-label="Menu">'+links.map(l=>'<a href="#'+l[0]+'">'+esc(t(l[1]))+'</a>').join('')+'</nav><div class="r"><button class="btn o sm" id="lg" aria-label="Language">'+(L==='uz'?'RU':'UZ')+'</button><a class="btn sm hm" href="#booking">'+esc(t('cta_book'))+'</a><button class="btn o sm" id="burger" aria-label="Menu" aria-expanded="false">☰</button></div></header>'+
 '<main><section id="home" class="hero" style="--hero:url(\''+esc(O.IMG.hero)+'\')"><div class="w"><h1>'+esc(t('hero_h'))+'</h1><p class="lead">'+esc(t('hero_p'))+'</p><p class="stl"><span id="stat">'+statusText()+'</span><br><span class="mut sm" id="hrs">'+esc(hoursText())+'</span></p><div class="row"><a class="btn" href="#booking">'+esc(t('cta_q'))+'</a><a class="btn o" href="#services">'+esc(t('cta_view'))+'</a></div></div></section>'+
 '<section id="services"><div class="w"><h2>'+esc(t('svc_h'))+'</h2><p class="mut">'+esc(t('price_note'))+'</p><div class="grid">'+cards+'</div></div></section>'+
 '<section id="process" class="proc"><div class="pin"><div class="pimgs">'+stgImg+'</div><div class="ptxt"><h2>'+esc(t('proc_h'))+'</h2><div class="pst">'+stg+'</div><div class="bar"><i id="pbar"></i></div><div class="row"><button class="btn o" id="replay">'+esc(t('replay'))+'</button><a class="btn" href="#booking">'+esc(t('cta_book'))+'</a></div></div></div></section>'+
 '<section id="calc"><div class="w"><h2>'+esc(t('calc_h'))+'</h2><div class="panel form"><div class="g2"><label>'+esc(t('brand'))+'<select id="cb">'+opts(brO())+'</select></label><label>'+esc(t('model'))+'<select id="cm">'+opts(mdO(''))+'</select></label><label>'+esc(t('service'))+'<select id="cs">'+opts(svO())+'</select></label><label>'+esc(t('cplx'))+'<select id="cx"><option value="0">'+esc(t('c1'))+'</option><option value="1">'+esc(t('c2'))+'</option><option value="2">'+esc(t('c3'))+'</option></select></label></div><fieldset><legend>'+esc(t('extras'))+'</legend><div class="chks" id="ce">'+extras+'</div></fieldset><div class="tot">'+esc(t('total'))+': <b id="ct">—</b></div><p class="mut sm">'+esc(t('calc_note'))+'</p><button class="btn" id="tobook">'+esc(t('to_book'))+'</button></div></div></section>'+
 (ads.length?'<section id="partners"><div class="w"><h2>'+esc(t('ad_h'))+'</h2><div class="grid">'+adHTML+'</div></div></section>':'')+
 '<section id="booking"><div class="w"><h2>'+esc(t('book_h'))+'</h2><p class="warn" id="bwarn" hidden>'+esc(t('warn'))+'</p><form id="bf" class="panel form" novalidate><div class="g2">'+
 '<label>'+esc(t('f_name'))+'<input name="name" autocomplete="name" placeholder="'+esc(t('ph_name'))+'"></label>'+
 '<label>'+esc(t('f_phone'))+'<input name="phone" inputmode="tel" placeholder="+998 90 123 45 67" autocomplete="tel"></label>'+
 '<label>'+esc(t('brand'))+'<select name="brand" id="bb">'+opts(brO())+'</select></label>'+
 '<label>'+esc(t('model'))+'<select name="model" id="bm">'+opts(mdO(''))+'</select></label>'+
 '<label>'+esc(t('year'))+'<input name="year" type="number" min="1980" max="2027" placeholder="'+esc(t('ph_year'))+'"></label>'+
 '<label>'+esc(t('f_plate'))+'<input name="plate" maxlength="20" placeholder="'+esc(t('ph_plate'))+'"></label>'+
 '<label>'+esc(t('service'))+'<select name="service" id="bs">'+opts(svO())+'</select></label>'+
 '<label>'+esc(t('f_date'))+'<input name="date" id="bd" type="date"></label>'+
 '<label>'+esc(t('f_time'))+'<select name="time" id="bt"></select></label></div>'+
 '<label>'+esc(t('f_problem'))+'<textarea name="problem" rows="3" maxlength="500" placeholder="'+esc(t('ph_problem'))+'"></textarea></label><label>'+esc(t('f_note'))+'<textarea name="note" rows="2" maxlength="300" placeholder="'+esc(t('ph_note'))+'"></textarea></label><button class="btn" id="bsub">'+esc(t('send'))+'</button></form></div></section>'+
 '<section id="queue"><div class="w"><h2>'+esc(t('queue_h'))+' <span class="live">● '+esc(t('q_live'))+'</span></h2><div class="grid" id="ql"></div></div></section>'+
 '<section id="reviews"><div class="w"><h2>'+esc(t('rev_h'))+'</h2><div id="rs"></div><div class="grid" id="rl"></div><form id="rf" class="panel form" novalidate><label>'+esc(t('rev_name'))+'<input name="name" maxlength="40" placeholder="'+esc(t('ph_rname'))+'"></label><div class="stars" id="stars" role="radiogroup" aria-label="1-5">'+[1,2,3,4,5].map(i=>'<button type="button" role="radio" aria-checked="false" aria-label="'+i+'" data-s="'+i+'">★</button>').join('')+'</div><label>'+esc(t('rev_text'))+'<textarea name="text" rows="3" maxlength="500" placeholder="'+esc(t('ph_rtext'))+'"></textarea></label><button class="btn">'+esc(t('rev_send'))+'</button></form></div></section>'+
 '<section id="contacts"><div class="w"><h2>'+esc(t('cont_h'))+'</h2>'+(cont.length?'<ul class="cl">'+cont.join('')+'</ul>':'<p class="mut">'+esc(t('c_empty'))+'</p>')+'</div></section></main>'+
 '<footer><div class="w"><b class="brand">O\'RINBOY <span>SERVISE</span></b><p class="mut sm">'+esc(S.footer||'')+'</p></div></footer>';
 bind(ads);
}
function fillTimes(){const d=$('#bd'),s=$('#bt');if(!d||!s)return;if(!d.value)d.value=O.now().date;d.min=O.now().date;const sl=O.slots(d.value),free=sl.filter(x=>!x.off).length;
 s.innerHTML='<option value="">'+esc(free?t('ph_time'):t('no_slot'))+'</option>'+sl.map(x=>'<option value="'+x.t+'"'+(x.off?' disabled':'')+'>'+x.t+'</option>').join('')}
function recalc(){const b=$('#cb').value,mo=$('#cm').value;if(!b||!mo){$('#ct').textContent='—';return}
 const ex=[].map.call(document.querySelectorAll('#ce input:checked'),x=>x.value);$('#ct').textContent=O.money(O.calc($('#cs').value,ex,O.CARS[b][mo],+$('#cx').value))}
function renderQueue(){const q=$('#ql');if(!q)return;const mp={new:'qs_new',confirmed:'qs_confirmed',service:'qs_service',done:'qs_done'},n=O.now();
 const l=O.get('orders').filter(o=>o.status!=='cancel'&&o.date>=n.date).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 q.innerHTML=l.length?l.map(o=>'<article class="card q"><div class="num">#'+esc(String(o.id).slice(-4))+'</div><h3>'+esc(o.brand+' '+o.model)+'</h3><p class="mut">'+esc(O.svc(o.service)?O.svc(o.service)[O.lang][0]:'')+'</p><p class="sm">'+esc(o.date+' '+o.time)+'</p><span class="badge">'+esc(t(mp[o.status]||'qs_new'))+'</span></article>').join(''):'<p class="mut">'+esc(t('q_empty'))+'</p>'}
function renderReviews(){const a=O.get('reviews').filter(r=>r.status==='approved'),s=$('#rs'),l=$('#rl');if(!s)return;
 if(!a.length){s.innerHTML='';l.innerHTML='<p class="mut">'+esc(t('rev_empty'))+'</p>';return}
 const avg=a.reduce((x,r)=>x+r.rating,0)/a.length;
 s.innerHTML='<p class="tot"><b>'+avg.toFixed(1)+'</b> ★ · '+a.length+' '+esc(t('cnt'))+'</p><div class="dist">'+[5,4,3,2,1].map(i=>{const c=a.filter(r=>r.rating===i).length;return'<div>'+i+'★ <i style="width:'+Math.round(c/a.length*100)+'%"></i> '+c+'</div>'}).join('')+'</div>';
 l.innerHTML=a.slice().reverse().map(r=>'<article class="card"><div class="pr">'+'★'.repeat(r.rating)+'</div><p>'+esc(r.text)+'</p><p class="mut sm">'+esc(r.name)+'</p></article>').join('')}
function tick(){const s=$('#stat');if(!s)return;s.textContent=statusText();$('#hrs').textContent=hoursText();const w=$('#bwarn');if(w)w.hidden=O.status()==='open';fillTimes()}
function bind(ads){
 const bf=$('#bf');let busy=false,rating=0;
 const fm=(b,m,sel)=>{m.innerHTML=opts(mdO(b.value),sel)};
 $('#cb').onchange=()=>{fm($('#cb'),$('#cm'));recalc()};['#cm','#cs','#cx'].forEach(s=>$(s).onchange=recalc);$('#ce').onchange=recalc;
 $('#bb').onchange=()=>fm($('#bb'),$('#bm'));
 $('#tobook').onclick=()=>{const b=$('#cb').value,mo=$('#cm').value;if(b){$('#bb').value=b;fm($('#bb'),$('#bm'),mo)}$('#bs').value=$('#cs').value;$('#booking').scrollIntoView({behavior:'smooth'})};
 document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{$('#bs').value=b.dataset.book;$('#booking').scrollIntoView({behavior:'smooth'})});
 document.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{const s=O.svc(b.dataset.more),n=document.createElement('div');
  n.innerHTML='<h3>'+esc(s[O.lang][0])+'</h3><p>'+esc(s[O.lang][1])+'</p><p class="pr">'+esc(t('from'))+' '+O.money(O.price(s.id))+'</p><p class="mut sm">'+esc(t('price_note'))+'</p><button class="btn" data-c>'+esc(t('close'))+'</button>';
  const c=O.modal(n);n.querySelector('[data-c]').onclick=c});
 const ph=bf.elements.phone;ph.oninput=()=>{let d=ph.value.replace(/\D/g,'');if(d.indexOf('998')===0)d=d.slice(3);d=d.slice(0,9);
  const p=[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7,9)].filter(Boolean);ph.value=d?'+998 '+p.join(' '):''};
 ['input','change'].forEach(ev=>bf.addEventListener(ev,e=>e.target.classList.remove('bad')));$('#rf').addEventListener('input',e=>e.target.classList.remove('bad'));
 $('#bd').onchange=fillTimes;fillTimes();
 bf.onsubmit=e=>{e.preventDefault();if(busy)return;const v={};new FormData(bf).forEach((x,k)=>{v[k]=String(x).trim()});const er={};
  if(v.name.length<2)er.name=1;if(!/^\+998 \d{2} \d{3} \d{2} \d{2}$/.test(v.phone))er.phone=1;['brand','model','date','time'].forEach(k=>{if(!v[k])er[k]=1});
  if(v.year&&(+v.year<1980||+v.year>2027))er.year=1;
  ['name','phone','brand','model','date','time','year'].forEach(k=>{const el=bf.elements[k];el.classList.toggle('bad',!!er[k]);el.setAttribute('aria-invalid',er[k]?'true':'false')});const ek=Object.keys(er);if(ek.length){bf.elements[ek[0]].focus();return}
  busy=true;const btn=$('#bsub');btn.disabled=true;btn.textContent='…';
  setTimeout(()=>{const o=O.addOrder({name:v.name,phone:v.phone,brand:v.brand,model:v.model,year:v.year,plate:v.plate,service:v.service,problem:v.problem,date:v.date,time:v.time,note:v.note});
   busy=false;btn.disabled=false;btn.textContent=t('send');
   if(o==='busy'){O.toast(t('busy'),'warning');fillTimes();return}if(!o)return;
   bf.reset();fillTimes();renderQueue();const n=document.createElement('div');
   n.innerHTML='<h3>'+esc(t('ok_h'))+'</h3><p class="oid">'+esc(o.id)+'</p><p>'+esc(t('ok_p'))+'</p><button class="btn" data-c>OK</button>';const c=O.modal(n);n.querySelector('[data-c]').onclick=c},450)};
 const st=$('#stars'),paint=()=>st.querySelectorAll('button').forEach(b=>{const on=+b.dataset.s<=rating;b.classList.toggle('on',on);b.setAttribute('aria-checked',+b.dataset.s===rating?'true':'false')});
 st.onclick=e=>{const b=e.target.closest('button');if(b){rating=+b.dataset.s;paint();st.classList.remove('bad')}};
 st.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();rating=Math.min(5,Math.max(1,(rating||0)+(e.key==='ArrowRight'?1:-1)));paint();st.querySelector('[data-s="'+rating+'"]').focus()}};
 $('#rf').onsubmit=e=>{e.preventDefault();const f=e.target,nm=f.elements.name.value.trim(),tx=f.elements.text.value.trim();
  f.elements.name.classList.toggle('bad',nm.length<2);f.elements.text.classList.toggle('bad',tx.length<5);st.classList.toggle('bad',!rating);if(nm.length<2||tx.length<5||!rating)return;
  const l=O.get('reviews');l.push({id:'r'+Date.now(),name:nm,text:tx,rating:rating,status:'pending',date:O.now().date});if(!O.set('reviews',l))return;
  f.reset();rating=0;paint();O.toast(t('rev_ok'),'success')};
 $('#lg').onclick=()=>{O.lang=O.lang==='uz'?'ru':'uz';O.set('language',O.lang);document.documentElement.lang=O.lang;build()};
 const bg=$('#burger'),mn=$('#menu');bg.onclick=()=>{const o=mn.classList.toggle('o');bg.setAttribute('aria-expanded',o)};mn.onclick=e=>{if(e.target.closest('a'))mn.classList.remove('o')};
 $('#replay').onclick=()=>{window.scrollTo({top:$('#process').offsetTop,behavior:'smooth'})};
 if(io)io.disconnect();io=new IntersectionObserver(en=>en.forEach(x=>{if(!x.isIntersecting)return;const id=x.target.dataset.ad;if(seen.has(id))return;seen.add(id);const s=O.get('adStats');s[id]=s[id]||{v:0,c:0};s[id].v++;O.set('adStats',s)}),{threshold:.5});
 document.querySelectorAll('[data-ad]').forEach(a=>io.observe(a));
 document.querySelectorAll('[data-adclick]').forEach(a=>a.onclick=()=>{const s=O.get('adStats'),id=a.dataset.adclick;s[id]=s[id]||{v:0,c:0};s[id].c++;O.set('adStats',s)});
 renderQueue();renderReviews();tick();onScroll();
}
let W=null,I=[],cur=0,tgt=0,raf=0;
function fill(){raf=0;if(!W)return;cur+=(tgt-cur)*.12;if(Math.abs(tgt-cur)<.0004)cur=tgt;
 I.forEach((e,k)=>{const v=Math.min(1,Math.max(0,cur*4-k)).toFixed(3);if(e._p!==v){e._p=v;e.style.setProperty('--p',v)}});
 W.forEach((ws,k)=>{const f=Math.min(1,Math.max(0,(cur*4-k)/.9)),n=ws.length;ws.forEach((x,j)=>{const v=Math.min(1,Math.max(0,f*n-j)).toFixed(3);if(x._f!==v){x._f=v;x.style.setProperty('--f',v)}})});
 if(cur!==tgt)raf=requestAnimationFrame(fill)}
function onScroll(){const nv=$('#nav');if(!nv)return;nv.classList.toggle('s',scrollY>40);
 let cur='home';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<=140)cur=s.id});
 document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
 const p=$('#process');if(!p)return;const r=p.getBoundingClientRect(),tot=r.height-innerHeight;if(tot<=0)return;
 const pg=Math.min(.999,Math.max(0,-r.top/tot)),i=Math.floor(pg*4);
 p.querySelectorAll('.ps').forEach((e,k)=>e.classList.toggle('on',k===i));
 if(!W){W=[].map.call(p.querySelectorAll('.ps'),e=>[].slice.call(e.querySelectorAll('.wd')));I=[].slice.call(p.querySelectorAll('.pi'));cur=pg}tgt=pg;if(!raf)raf=requestAnimationFrame(fill);
 p.querySelectorAll('.pi').forEach((e,k)=>e.classList.toggle('on',k===i));$('#pbar').style.transform='scaleX('+(pg)+')'}
let cnt=0,t0=0,tm;
document.addEventListener('click',e=>{const b=e.target.closest('#brand');if(!b){cnt=0;return}e.preventDefault();const n=Date.now();
 if(!cnt||n-t0>3000){cnt=0;t0=n}cnt++;clearTimeout(tm);if(cnt>=5){cnt=0;O.openLogin();return}
 tm=setTimeout(()=>{if(cnt<5)window.scrollTo({top:0,behavior:'smooth'})},500)},true);
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('storage',()=>{renderQueue();renderReviews()});
setInterval(renderQueue,15000);setInterval(tick,30000);
O.rebuild=build;
O.applyBrand();document.documentElement.lang=O.lang;build();
})();

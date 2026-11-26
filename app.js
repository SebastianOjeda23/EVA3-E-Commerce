const PR=[
{id:1,n:'Aceite de oliva extra virgen 500 ml',p:12900,c:'Aceites',pr:'Valle del Huasco',t:['Vegano','Sin gluten'],s:8,col:'#6b7a3a',d:'Prensado en frío, cosecha 2026. Acidez menor a 0,3 %.',tag:'Más vendido'},
{id:2,n:'Aceitunas de Huasco 400 g',p:5900,c:'Aceites',pr:'Valle del Huasco',t:['Vegano','Sin gluten'],s:20,col:'#5a3c32',d:'Aceitunas en salmuera, sabor intenso.'},
{id:3,n:'Mermelada de higo 250 g',p:4500,c:'Dulces',pr:'Copiapó',t:['Vegano'],s:15,col:'#b5532a',d:'Higos del valle, receta artesanal.',tag:'Nuevo'},
{id:4,n:'Pisco artesanal 40° 700 ml',p:14900,c:'Piscos',pr:'Tierra Amarilla',t:['Sin gluten'],s:6,col:'#96703c',d:'Doble destilación, notas florales.'},
{id:5,n:'Miel de tierra 350 g',p:6800,c:'Dulces',pr:'Tierra Amarilla',t:['Sin gluten'],s:12,col:'#c8962a',d:'Miel multifloral del valle.'},
{id:6,n:'Pack degustación Atacama',p:24900,c:'Packs',pr:'Varios productores',t:[],s:5,col:'#3b2a20',d:'Aceite, aceitunas, mermelada y miel en caja de regalo.',tag:'Oferta'},
{id:7,n:'Mermelada de membrillo 250 g',p:4300,c:'Dulces',pr:'Copiapó',t:['Vegano'],s:9,col:'#d0802f',d:'Dulce tradicional de membrillo.'},
{id:8,n:'Licor de higo 500 ml',p:11900,c:'Piscos',pr:'Copiapó',t:[],s:7,col:'#7a3a4a',d:'Licor artesanal de higos.'}];
const CO={1:[2,6,3],2:[1,4,6],3:[5,1,7],4:[8,2,6],5:[3,7,1],6:[1,4,5],7:[3,5,1],8:[4,3,6]}; // co-compra simulada
const COM={'Copiapó':[3990,'1-2'],'Vallenar':[4490,'2-3'],'Santiago':[4990,'2-3'],'Valparaíso':[4990,'3-4'],'Concepción':[5490,'3-4'],'Punta Arenas':[7990,'5-7']};
const $=s=>document.querySelector(s),clp=n=>'$'+n.toLocaleString('es-CL');
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},sv=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const by=id=>PR.find(x=>x.id==id);
const pers=()=>ld('pers',true);
function toast(m){let t=$('.toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',1800)}
function cartCount(){return ld('cart',[]).reduce((a,i)=>a+i.q,0)}
function add(id,q=1){let c=ld('cart',[]),i=c.find(x=>x.id==id);i?i.q+=q:c.push({id,q});sv('cart',c);$('#cc').textContent=cartCount();toast('Agregado al carrito')}

const IMG={1:'aceite',2:'aceitunas',3:'mermelada',4:'pisco',5:'miel',7:'mermelada2',8:'licor'};
function art(p,cls=''){if(IMG[p.id])return `<div class="ph ${cls}"><img src="img/${IMG[p.id]}.jpg" alt="${p.n}" loading="lazy"></div>`;const c=p.col,L='#f3e6d3',lab=`<rect x="72" y="104" width="56" height="46" rx="4" fill="${L}"/><path d="M82 120h36M82 130h24" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;let o;
if(p.c=='Packs')o=`<rect x="40" y="90" width="120" height="80" rx="6" fill="${L}"/><rect x="34" y="76" width="132" height="24" rx="5" fill="#fff" opacity=".95"/><rect x="94" y="76" width="12" height="94" fill="${c}"/><path d="M100 76c-18-26-40-10-22 0zM100 76c18-26 40-10 22 0z" fill="${c}"/>`;
else if(p.c=='Piscos')o=`<rect x="88" y="28" width="24" height="30" rx="3" fill="#2a1d16"/><path d="M90 58h20l14 36v76q0 8-8 8H84q-8 0-8-8V94z" fill="${L}" opacity=".95"/>${lab}`;
else if(p.id==1)o=`<rect x="90" y="30" width="20" height="22" rx="3" fill="#2a1d16"/><path d="M92 52h16l22 30v88q0 8-8 8H78q-8 0-8-8V82z" fill="#d9c97a"/>${lab}`;
else o=`<rect x="60" y="62" width="80" height="16" rx="4" fill="#2a1d16"/><rect x="64" y="78" width="72" height="92" rx="12" fill="${L}" opacity=".9"/>${lab.replace('72','76').replace('104','110')}`;
return `<div class="ph ${cls}" style="--c:${c}"><svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="176" rx="62" ry="8" fill="#000" opacity=".18"/>${o}</svg></div>`}
const card=p=>`<div class="card">${p.tag?`<span class="tag">${p.tag}</span>`:''}<a href="producto.html?id=${p.id}">${art(p)}<h3>${p.n}</h3></a><div class="price">${clp(p.p)}</div><button class="btn s" onclick="add(${p.id})">Agregar</button></div>`;
const PAGES=[['index.html','Inicio'],['catalogo.html','Productos'],['recomendaciones.html','Para ti'],['comunidad.html','Comunidad'],['cuenta.html','Mi cuenta']];
function shell(){const pg=document.body.dataset.page;
$('#h').innerHTML=`<div class="wrap"><a class="logo" href="index.html">Sabores de Atacama</a><nav>${PAGES.map(([h,n])=>`<a href="${h}" class="${h==pg?'on':''}">${n}</a>`).join('')}</nav><form action="catalogo.html"><input name="q" placeholder="Buscar productos..."></form><a class="cartlink" href="carrito.html">Carrito (<span id="cc">${cartCount()}</span>)</a></div>`;
$('#f').innerHTML=`<div class="wrap">Envíos a todo Chile · Webpay Plus · Mercado Pago · <a href="https://wa.me/56900000000" target="_blank">WhatsApp</a> · @saboresdeatacama<br>Prototipo académico (negocio ficticio). Ningún pago es real.</div>`;
document.body.insertAdjacentHTML('beforeend','<div class="toast"></div>')}
const Q=new URLSearchParams(location.search);
function recs(base,n=4){ // híbrido: co-compra + contenido + reglas (stock, packs)
 let sc={};PR.forEach(p=>{if(base.includes(p.id)||p.s<1)return;let s=0;base.forEach(b=>{const o=by(b);if((CO[b]||[]).includes(p.id))s+=2*(1-(CO[b].indexOf(p.id))*.2);if(o.c==p.c)s+=1;if(o.pr==p.pr)s+=.7});if(p.c=='Packs')s+=.3;sc[p.id]=s});
 return Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,n).map(e=>by(e[0]))}
const views=()=>ld('views',[]);
const PG={
index(){$('#feat').innerHTML=PR.filter(p=>p.tag).concat(PR.slice(0,1)).slice(0,4).map(card).join('')},
catalogo(){const cats=[...new Set(PR.map(p=>p.c))],prs=[...new Set(PR.map(p=>p.pr))];
 $('#fc').innerHTML=cats.map(c=>`<label><input type=checkbox name=c value="${c}" ${Q.get('cat')==c?'checked':''}> ${c}</label>`).join('');
 $('#fp').innerHTML=prs.map(c=>`<label><input type=checkbox name=pr value="${c}"> ${c}</label>`).join('');
 const draw=()=>{const g=n=>[...document.querySelectorAll(`[name=${n}]:checked`)].map(x=>x.value),c=g('c'),pr=g('pr'),t=g('t'),mx=+$('#pm').value,q=(Q.get('q')||'').toLowerCase();
 let l=PR.filter(p=>(!c.length||c.includes(p.c))&&(!pr.length||pr.includes(p.pr))&&t.every(x=>p.t.includes(x))&&(!mx||p.p<=mx)&&p.n.toLowerCase().includes(q));
 const o=$('#so').value;if(o=='pa')l.sort((a,b)=>a.p-b.p);if(o=='pd')l.sort((a,b)=>b.p-a.p);
 $('#cnt').textContent=l.length;$('#gr').innerHTML=l.map(card).join('')||'<p>Sin resultados.</p>'};
 document.querySelectorAll('.filters input,.filters select,#so').forEach(e=>e.onchange=draw);draw()},
producto(){const p=by(Q.get('id')||1);const v=views().filter(x=>x!=p.id);v.unshift(p.id);sv('views',v.slice(0,10));let q=1;
 $('#pd').innerHTML=`<div class="crumb">Inicio › ${p.c} › ${p.n}</div><div class="two">${art(p,'big')}<div><h1 style="margin-top:0">${p.n}</h1><div class="why">★★★★★ 4,8 · Productor: ${p.pr}</div><div class="price" style="font-size:30px">${clp(p.p)}</div><span class="stock">En stock: quedan ${p.s}</span><p>${p.d}</p><div class="qty"><button onclick="q=Math.max(1,q-1);$('#qv').textContent=q">−</button><span id="qv">1</span><button onclick="q=Math.min(${p.s},q+1);$('#qv').textContent=q">+</button></div><button class="btn" onclick="add(${p.id},q)">Agregar al carrito</button><div class="box"><b>Calcula tu despacho</b><br><select id="cm" style="width:auto;margin-top:6px">${Object.keys(COM).map(c=>`<option>${c}</option>`).join('')}</select> <span id="ce"></span></div><b>Compartir:</b> <a class="btn s o" target="_blank" href="https://wa.me/?text=${encodeURIComponent(p.n+' '+location.href)}">WhatsApp</a> <button class="btn s o" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href);toast('Enlace copiado')">Copiar enlace</button></div></div>`;
 window.q=1;const ce=()=>{const c=COM[$('#cm').value];$('#ce').textContent=clp(c[0])+' · '+c[1]+' días hábiles'};$('#cm').onchange=ce;ce();
 $('#rv').innerHTML=ld('revs',[]).filter(r=>r.id==p.id).concat([{n:'Camila R.',t:'Excelente calidad, llegó rápido a Copiapó.'}]).map(r=>`<div class="rev"><b>${r.n} (compra verificada) ★★★★★</b><br>${r.t}</div>`).join('');
 $('#al').innerHTML=recs([p.id]).map(card).join('')},
carrito(){let step=1,cp=false,env={},pay='Webpay Plus';const el=$('#cv');
 const tot=()=>{const c=ld('cart',[]),sub=c.reduce((a,i)=>a+by(i.id).p*i.q,0),d=env.cm?COM[env.cm][0]:0,ds=cp?Math.round(sub*.1):0;return{sub,d,ds,t:sub+d-ds}};
 const sum=()=>{const x=tot();return`<div class="sum"><h3 style="margin-top:0">Resumen</h3><div class="r"><span>Subtotal</span><b>${clp(x.sub)}</b></div><div class="r"><span>Despacho</span><b>${x.d?clp(x.d):'—'}</b></div>${cp?`<div class="r"><span>Cupón BIENVENIDA</span><b>-${clp(x.ds)}</b></div>`:''}<hr><div class="r t"><span>Total</span><span>${clp(x.t)}</span></div></div>`};
 window.go=n=>{step=n;draw()};
 window.setq=(i,d)=>{let c=ld('cart',[]);c[i].q+=d;if(c[i].q<1)c.splice(i,1);sv('cart',c);draw()};
 window.coup=()=>{if($('#cu').value.toUpperCase()=='BIENVENIDA'){cp=true;toast('Cupón aplicado')}else toast('Cupón inválido');draw()};
 window.next2=()=>{const f=document.forms.df;if(!f.checkValidity()){f.reportValidity();return}env=Object.fromEntries(new FormData(f));go(3)};
 window.pagar=()=>{if($('#ed')&&!$('#ed').checked){toast('Debes confirmar que eres mayor de 18 años');return}const dc=document.querySelector('[name=doc]:checked').value;if(dc.startsWith('Factura')&&(!$('#rz').value||!$('#rt').value)){toast('Ingresa razón social y RUT para la factura');return}window.doc=dc;pay=document.querySelector('[name=pay]:checked').value;const x=tot(),o=ld('orders',[]),no=1049+o.length;o.unshift({no,f:new Date().toLocaleDateString('es-CL'),t:x.t,e:'Recibido',m:pay});sv('orders',o);sv('cart',[]);window.last=no;step=4;draw()};
 function draw(){const c=ld('cart',[]);const S=['Carrito','Datos y despacho','Pago','Confirmación'];
 let h=`<div class="steps">${S.map((s,i)=>`<div class="${i+1<=step?'on':''}">${i+1} ${s}</div>`).join('')}</div>`;
 if(step==4){el.innerHTML=h+`<div class="box"><h2 style="margin:0">¡Gracias por tu compra!</h2><p>Pedido <b>#${window.last}</b> confirmado. Te enviamos un correo con el detalle y tu ${window.doc.toLowerCase()}.</p><a class="btn" href="cuenta.html">Ver seguimiento</a> <a class="btn o" href="comunidad.html">Únete a la comunidad</a></div>`;return}
 if(!c.length){el.innerHTML=h+'<p>Tu carrito está vacío.</p><a class="btn" href="catalogo.html">Ver productos</a>';return}
 let main='';
 if(step==1){const sg=recs(c.map(i=>i.id),1)[0];main=c.map((i,k)=>{const p=by(i.id);return`<div class="row"><b>${p.n}</b><span><button class="btn s w" onclick="setq(${k},-1)">−</button> ${i.q} <button class="btn s w" onclick="setq(${k},1)">+</button></span><b>${clp(p.p*i.q)}</b></div>`}).join('')+`<div class="box"><span class="why">Complementa tu carrito:</span> ${sg.n} (${clp(sg.p)}) <button class="btn s o" onclick="add(${sg.id});draw2()">Agregar</button></div><input id="cu" type="text" placeholder="Cupón (prueba: BIENVENIDA)" style="width:240px"> <button class="btn s" onclick="coup()">Aplicar</button><br><br><button class="btn" onclick="go(2)">Continuar</button>`}
 if(step==2)main=`<form name="df" class="form"><input required name="nom" type="text" placeholder="Nombre y apellido"><input required name="em" type="email" placeholder="Correo electrónico"><input required name="dir" type="text" placeholder="Dirección"><input required name="tel" type="tel" placeholder="Teléfono"><select name="cm" onchange="draw2()">${Object.keys(COM).map(k=>`<option ${env.cm==k?'selected':''}>${k}</option>`).join('')}</select></form><button class="btn w" onclick="go(1)">Volver</button> <button class="btn" onclick="next2()">Continuar al pago</button>`;
 if(step==3)main=['Webpay Plus','Mercado Pago','Transferencia'].map((m,i)=>`<label class="row"><span><input type=radio name=pay value="${m}" ${i==0?'checked':''}> ${m}</span></label>`).join('')+`<div class="box"><b>Documento tributario (RF18)</b><br><label><input type=radio name=doc value="Boleta electrónica" checked onchange="$('#fx').style.display='none'"> Boleta electrónica</label> <label><input type=radio name=doc value="Factura electrónica" onchange="$('#fx').style.display='block'"> Factura electrónica</label><div id="fx" style="display:none;margin-top:8px"><input id="rz" type="text" placeholder="Razón social" style="margin-bottom:6px"><input id="rt" type="text" placeholder="RUT empresa"></div></div>${c.some(i=>by(i.id).c=='Piscos')?`<div class="box"><label style="font-size:14px"><input type=checkbox id="ed"> <b>Declaro ser mayor de 18 años</b> (obligatorio para piscos y licores, Ley 19.925)</label></div>`:''}<label style="font-size:13px"><input type=checkbox checked> Acepto términos y política de privacidad</label><br><br><button class="btn w" onclick="go(2)">Volver</button> <button class="btn" onclick="pagar()">Pagar y confirmar</button>`;
 el.innerHTML=h+`<div class="side" style="grid-template-columns:1fr 330px"><div>${main}</div>${sum()}</div>`;if(step==2){const f=document.forms.df;if(env.nom)for(const k in env)if(f[k])f[k].value=env[k];}}
 window.draw2=()=>{if(step==2){const f=document.forms.df;env=Object.fromEntries(new FormData(f))}draw()};
 const dr=draw;draw();window.draw=draw},
cuenta(){const o=ld('orders',[]).concat([{no:1031,f:'02-11-2026',t:14900,e:'Entregado',m:'Webpay Plus'},{no:1007,f:'15-10-2026',t:38400,e:'Entregado',m:'Mercado Pago'}]);
 $('#ord').innerHTML=o.map((x,i)=>`<tr><td>#${x.no}</td><td>${x.f}</td><td>${clp(x.t)}</td><td><span class="st" style="background:${x.e=='Entregado'?'#b5532a':'#6b7a3a'}">${x.e}</span></td><td><a href="#tl" onclick="tl(${i})" style="color:#b5532a;font-weight:bold">Ver seguimiento</a></td></tr>`).join('');
 const S=['Recibido','Preparado','Despachado','En reparto','Entregado'];window.tl=i=>{const x=o[i],k=x.e=='Entregado'?5:x.e=='Recibido'?1:3;$('#tl').innerHTML=`<h3>Seguimiento pedido #${x.no}</h3><div class="timeline">${S.map((s,j)=>`<div class="${j<k?'ok':''}"><i></i>${s}</div>`).join('')}</div><small>N° de seguimiento: CHX-000${x.no}</small>`};tl(0);
 $('#pv').checked=pers();$('#pv').onchange=e=>{sv('pers',e.target.checked);toast(e.target.checked?'Personalización activada':'Personalización desactivada')}},
recomendaciones(){const draw=()=>{const v=views(),on=pers();
 $('#why').textContent=on?(v.length?'Basado en los productos que viste: '+v.slice(0,3).map(i=>by(i).n).join(', ')+'.':'Aún no hay historial: te mostramos los más vendidos de cada categoría.'):'Personalización desactivada: mostramos los más vendidos.';
 const L=on&&v.length?recs(v.slice(0,3),4):PR.filter(p=>p.tag||p.id==2).slice(0,4);
 $('#r1').innerHTML=L.map(card).join('');$('#r2').innerHTML=recs([1],4).map(card).join('')};
 $('#pv').checked=pers();$('#pv').onchange=e=>{sv('pers',e.target.checked);draw()};draw()},
comunidad(){const draw=()=>{$('#rl').innerHTML=ld('revs',[]).map(r=>`<div class="rev"><b>${r.n} (compra verificada) ★★★★★</b><br>${by(r.id).n}: ${r.t}</div>`).join('')+`<div class="rev"><b>Camila R. (compra verificada) ★★★★★</b><br>Excelente aceite, llegó en 2 días a Copiapó.</div><div class="rev"><b>Javier M. (compra verificada) ★★★★★</b><br>La mermelada de higo es increíble.</div>`};
 $('#ig').innerHTML=[1,3,4,6,5].map(i=>`<div>${art(by(i),'post')}<a class="btn s" style="margin-top:6px;width:100%;text-align:center" href="producto.html?id=${i}">Comprar</a></div>`).join('');
 $('#rp').innerHTML=PR.map(p=>`<option value=${p.id}>${p.n}</option>`).join('');
 window.sendrev=()=>{const t=$('#rt').value.trim();if(!t)return;const r=ld('revs',[]);r.unshift({id:+$('#rp').value,n:'Tú',t});sv('revs',r);$('#rt').value='';draw();toast('Reseña publicada')};
 window.cpy=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href);toast('Enlace copiado')};draw()}};
shell();(PG[document.body.dataset.page.replace('.html','')]||(()=>{}))();

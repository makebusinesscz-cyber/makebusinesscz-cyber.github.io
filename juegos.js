/* Juegos y actividades del I periodo · Profe Carlos Zambrano */
(function(){
const C={mat:'#24548f',geo:'#3f7d58',est:'#b4572f'};
const TAG={mat:'Matemáticas',geo:'Geometría',est:'Estadística'};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fmt=n=>String(Math.round(n*1000)/1000).replace('.',',').replace('-','−');
const frs=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?fmt(n):(n<0?'−':'')+Math.abs(n)+'/'+d};
const num=s=>parseFloat(String(s).trim().replace(',','.').replace('−','-'));
const NS='http://www.w3.org/2000/svg';
const OV='\u0305';
function dec(a,b){/* a/b con 0<a<b: decimal con barra en el periodo */
 let r=a%b;const seen={},ds=[];while(r&&!(r in seen)){seen[r]=ds.length;r*=10;ds.push(Math.floor(r/b));r%=b}
 const ip=Math.floor(a/b);
 if(!r)return{s:ip+','+ds.join(''),t:'finito'};
 const st=seen[r],pre=ds.slice(0,st).join(''),per=ds.slice(st).map(x=>x+OV).join('');
 return{s:ip+','+pre+per,t:st===0?'periódico puro':'periódico mixto'}}

/* ---------- marco común ---------- */
function shell(el,a,intro,opt){opt=opt||{};
 el.innerHTML=`<div class="jhead"><h3>${a.t}</h3>${opt.noscore?'':'<span class="jscore">Aciertos: <b class="jok">0</b> de <b class="jtot">0</b></span>'}</div><p class="jintro">${intro}</p><div class="jbody"></div><div class="jfb" aria-live="polite"></div>${opt.nonext?'':'<button class="btn jnext">'+(opt.nextLabel||'Otra pregunta')+'</button>'}`;
 const S={body:el.querySelector('.jbody'),fbEl:el.querySelector('.jfb'),ok:0,tot:0,
  fb(t,ok){this.fbEl.innerHTML=t;this.fbEl.className='jfb '+(ok===true?'ok':ok===false?'no':'')},
  score(ok){this.tot++;if(ok)this.ok++;const o=el.querySelector('.jok'),t=el.querySelector('.jtot');if(o){o.textContent=this.ok;t.textContent=this.tot}}};
 const nx=el.querySelector('.jnext');if(nx&&opt.onNext)nx.onclick=()=>{S.fb('');opt.onNext()};
 return S}
function mcq(S,q,opts,correct,why){
 const o=shuf(uniq(opts));
 S.body.innerHTML=`<div class="jq">${q}</div><div class="jopts">${o.map(x=>`<button>${x}</button>`).join('')}</div>`;
 let done=false;
 S.body.querySelector('.jopts').onclick=e=>{const b=e.target.closest('button');if(!b||done)return;done=true;
  const ok=b.textContent===correct;b.classList.add(ok?'ok':'no');
  if(!ok)[...S.body.querySelectorAll('.jopts button')].forEach(x=>{if(x.textContent===correct)x.classList.add('ok')});
  S.score(ok);S.fb((ok?'¡Muy bien! ':'Casi. La respuesta es <b>'+correct+'</b>. ')+(why||''),ok)}}
function mcqHTML(S,qhtml,opts,correct,why,extra){mcq(S,'',opts,correct,why);S.body.querySelector('.jq').outerHTML='<div class="jq">'+qhtml+'</div>'+(extra||'')}
function svg(w,h){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('class','jsvg');return s}
function add(s,tag,at,txt){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;s.appendChild(e);return e}

/* ---------- 1. Recta numérica ---------- */
function recta(el,a,g){
 const half=g==='7.°',min=half?-5:-10,max=half?5:10,step=half?.5:1;
 const S=shell(el,a,half?'Ubica en la recta el número que se pide. Puedes marcar enteros y mitades (cada rayita pequeña es media unidad).':'Ubica en la recta el número entero que se pide. Haz clic sobre la recta.',{onNext:q});
 function q(){
  let v;do{v=R(min/step,max/step)*step}while(v===0&&Math.random()<.7);
  const show=half&&v%1!==0&&Math.random()<.5?frs(v*2,2):fmt(v);
  S.body.innerHTML=`<div class="jq">Ubica el número <b>${show}</b></div>`;
  const W=640,s=svg(W,110),X=t=>40+(t-min)/(max-min)*560;
  add(s,'line',{x1:20,y1:55,x2:620,y2:55,stroke:'#22303f','stroke-width':2.5});
  add(s,'path',{d:'M620 55 l-10 -6 v12z',fill:'#22303f'});add(s,'path',{d:'M20 55 l10 -6 v12z',fill:'#22303f'});
  for(let t=min;t<=max+1e-9;t+=step){const ent=Math.abs(t%1)<1e-9;
   add(s,'line',{x1:X(t),y1:ent?45:50,x2:X(t),y2:ent?65:60,stroke:'#22303f','stroke-width':ent?2:1.2});
   if(ent)add(s,'text',{x:X(t),y:88,'text-anchor':'middle','font-size':15,fill:'#22303f'},fmt(t))}
  const hit=add(s,'rect',{x:20,y:20,width:600,height:70,fill:'transparent',style:'cursor:pointer'});
  S.body.appendChild(s);let done=false;
  hit.onclick=e=>{if(done)return;done=true;const r=s.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width;
   let u=min+(px-40)/560*(max-min);u=Math.round(u/step)*step;u=Math.max(min,Math.min(max,u));
   const ok=Math.abs(u-v)<1e-9;
   add(s,'circle',{cx:X(u),cy:55,r:9,fill:ok?'#3f7d58':'#b4572f'});
   if(!ok){add(s,'circle',{cx:X(v),cy:55,r:9,fill:'none',stroke:'#3f7d58','stroke-width':3});add(s,'text',{x:X(v),y:30,'text-anchor':'middle','font-size':14,fill:'#3f7d58','font-weight':700},show)}
   S.score(ok);S.fb(ok?'¡Exacto! Lo ubicaste bien.':`Marcaste ${fmt(u)}. El ${show} está en el círculo verde: ${v<0?'a la izquierda del cero':v>0?'a la derecha del cero':'es el cero'}.`,ok)}}
 q()}

/* ---------- 2. ¿Cuál es mayor? ---------- */
function mayor(el,a,g){
 const S=shell(el,a,'Elige el número mayor. Recuerda: en la recta numérica, el mayor es el que está más a la derecha.',{onNext:q});
 function gen(){
  if(g==='6.°'){const v=R(-20,20);return{v,s:fmt(v)}}
  if(g==='7.°'){const d=pick([1,2,4,5]),n=R(-12,12),v=n/d;return{v,s:d>1&&Math.random()<.5?frs(n,d):fmt(v)}}
  const d=pick([2,3,4,5,6,8,9]),n=R(-17,17);if(n===0)return{v:0,s:'0'};
  const v=n/d;if(Math.random()<.5)return{v,s:frs(n,d)};
  const D=dec(Math.abs(n),d);return{v,s:(n<0?'−':'')+D.s}}
 function q(){let x,y;do{x=gen();y=gen()}while(Math.abs(x.v-y.v)<1e-9||x.s===y.s);
  const big=x.v>y.v?x:y;
  mcq(S,`¿Cuál es mayor: <b>${x.s}</b> o <b>${y.s}</b>?`,[x.s,y.s],big.s,(x.v<0&&y.v<0)?'Entre dos negativos, es mayor el que está más cerca del cero.':'El mayor está más a la derecha en la recta.')}
 q()}

/* ---------- 3. Valor absoluto y opuesto ---------- */
function absoluto(el,a,g){
 const S=shell(el,a,'El valor absoluto es la distancia al cero. El opuesto está a la misma distancia del cero, pero al otro lado.',{onNext:q});
 function q(){const h=g==='7.°'&&Math.random()<.4?.5:1;let n=R(-15,15);if(n===0)n=-7;n=n*h;const t=pick(['abs','op','dist']);
  if(t==='abs'){const c=fmt(Math.abs(n));mcq(S,`¿Cuánto es <b>|${fmt(n)}|</b>?`,[c,fmt(-Math.abs(n)),fmt(Math.abs(n)+1),fmt(Math.abs(n)*2)],c,`|${fmt(n)}| = ${c}, porque ${fmt(n)} está a ${c} unidades del cero.`)}
  else if(t==='op'){const c=fmt(-n);mcq(S,`¿Cuál es el opuesto de <b>${fmt(n)}</b>?`,[c,fmt(n),fmt(-n+1),fmt(n-1)],c,`El opuesto de ${fmt(n)} es ${c}: misma distancia al cero, lado contrario.`)}
  else{let m=R(-12,12);while(m===n/h)m=R(-12,12);const p=Math.min(n,m),q2=Math.max(n,m),c=fmt(q2-p);
   mcq(S,`¿Cuántas unidades hay entre <b>${fmt(p)}</b> y <b>${fmt(q2)}</b> en la recta?`,[c,fmt(Math.abs(q2+p)),fmt(q2-p+1),fmt(Math.abs(q2)-Math.abs(p))],c,`Se cuenta de ${fmt(p)} hasta ${fmt(q2)}: ${fmt(q2)} − (${fmt(p)}) = ${c}.`)}}
 q()}

/* ---------- 4. Polígonos ---------- */
function poligonos(el,a){
 const N={3:'Triángulo',4:'Cuadrilátero',5:'Pentágono',6:'Hexágono',7:'Heptágono',8:'Octágono'};
 const S=shell(el,a,'Observa el polígono y responde. Un polígono es <b>convexo</b> si todos sus ángulos interiores miden menos de 180°, y <b>regular</b> si tiene todos sus lados y ángulos iguales.',{onNext:q});
 function q(){
  const n=R(3,8);let tipo=pick(['reg','irr','conc']);if(n===3&&tipo==='conc')tipo='irr';
  const st=2*Math.PI/n,rot=Math.random()*Math.PI,pts=[];
  for(let i=0;i<n;i++){let ang=rot+i*st,r=1;
   if(tipo==='irr')ang+=(Math.random()-.5)*.7*st;
   if(tipo==='conc'&&i===0)r=Math.cos(st)-.28;
   pts.push([130+100*r*Math.cos(ang),130+100*r*Math.sin(ang)])}
  const s=svg(260,260);s.style.maxWidth='300px';add(s,'polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:'#dfe8f1',stroke:'#24548f','stroke-width':3,'stroke-linejoin':'round'});
  pts.forEach(p=>add(s,'circle',{cx:p[0],cy:p[1],r:4,fill:'#24548f'}));
  const t=pick(['lados','nombre','convexo','regular']);let qq,ops,c,why;
  if(t==='lados'){c=String(n);ops=shuf(['3','4','5','6','7','8'].filter(x=>x!==c)).slice(0,3).concat(c);qq='¿Cuántos lados tiene este polígono?';why='Cuenta los vértices (puntos): hay tantos lados como vértices.'}
  else if(t==='nombre'){c=N[n];ops=shuf(Object.values(N).filter(x=>x!==c)).slice(0,3).concat(c);qq='¿Cómo se llama este polígono según su número de lados?';why=`Tiene ${n} lados, por eso es un ${c.toLowerCase()}.`}
  else if(t==='convexo'){c=tipo==='conc'?'Cóncavo':'Convexo';ops=['Convexo','Cóncavo'];qq='¿Es convexo o cóncavo?';why=tipo==='conc'?'Tiene un vértice "hundido": un ángulo interior mide más de 180°.':'Ningún vértice está hundido hacia adentro.'}
  else{c=tipo==='reg'?'Regular':'Irregular';ops=['Regular','Irregular'];qq='¿Es regular o irregular?';why=tipo==='reg'?'Todos sus lados y ángulos son iguales.':'Sus lados no miden todos lo mismo.'}
  mcq(S,qq,ops,c,why);S.body.insertBefore(s,S.body.firstChild)}
 q()}

/* ---------- 5. Tabla de frecuencias ---------- */
function frecuencias(el,a,g){
 const S=shell(el,a,g==='6.°'?'Cuenta cuántas veces aparece cada dato y completa la frecuencia absoluta (f).':g==='7.°'?'Completa la frecuencia absoluta (f) y la frecuencia relativa en porcentaje (f ÷ total × 100).':'Agrupa los datos en los intervalos y completa la frecuencia absoluta (f), la acumulada (F) y la relativa en porcentaje.',{onNext:q,nextLabel:'Otros datos'});
 function q(){let cats,data,rows=[];
  if(g!=='8.°'){const ctx=pick([['Fruta favorita',['Mango','Guayaba','Banano','Patilla']],['Medio para llegar al colegio',['Canoa','A pie','Moto','Bicicleta']],['Deporte favorito',['Fútbol','Béisbol','Voleibol','Natación']]]);
   cats=ctx[1];data=[];for(let i=0;i<20;i++)data.push(pick(cats));
   S.body.innerHTML=`<div class="jq">Encuesta a 20 estudiantes: <b>${ctx[0]}</b></div><div class="jchips">${data.map(x=>`<span>${x}</span>`).join('')}</div>`;
   rows=cats.map(c=>({l:c,f:data.filter(x=>x===c).length}))}
  else{data=[];for(let i=0;i<20;i++)data.push(R(140,179));
   S.body.innerHTML=`<div class="jq">Estaturas (en cm) de 20 estudiantes de octavo:</div><div class="jchips">${data.map(x=>`<span>${x}</span>`).join('')}</div><p class="jtip">El intervalo [140, 150) incluye el 140 pero no el 150.</p>`;
   rows=[140,150,160,170].map(L=>({l:`[${L}, ${L+10})`,f:data.filter(x=>x>=L&&x<L+10).length}))}
  let F=0;rows.forEach(r=>{F+=r.f;r.F=F;r.p=r.f*5});
  const cols=g==='6.°'?['f']:g==='7.°'?['f','p']:['f','F','p'];
  const H={f:'f',F:'F (acumulada)',p:'Relativa (%)'};
  S.body.insertAdjacentHTML('beforeend',`<table class="jtable"><thead><tr><th>${g==='8.°'?'Intervalo':'Categoría'}</th>${cols.map(c=>`<th>${H[c]}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${r.l}</td>${cols.map(c=>`<td><input inputmode="decimal" data-r="${i}" data-c="${c}" aria-label="${H[c]} de ${r.l}"></td>`).join('')}</tr>`).join('')}<tr><td><b>Total</b></td>${cols.map(c=>`<td><b>${c==='f'?20:c==='p'?'100':''}</b></td>`).join('')}</tr></tbody></table><button class="jbtn jrev">Revisar</button>`);
  S.body.querySelector('.jrev').onclick=()=>{let bad=0;
   S.body.querySelectorAll('input').forEach(i=>{const r=rows[i.dataset.r],v=num(i.value),ok=Math.abs(v-r[i.dataset.c])<.01;i.classList.toggle('ok',ok);i.classList.toggle('no',!ok);if(!ok)bad++});
   S.score(bad===0);S.fb(bad===0?'¡Tabla perfecta!':`Hay ${bad} casilla${bad>1?'s':''} por corregir (en rojo). ${g==='6.°'?'Cuenta con calma cada dato.':'Recuerda: relativa = f ÷ 20 × 100.'}${g==='8.°'?' F se va sumando hacia abajo.':''}`,bad===0)}}
 q()}

/* ---------- 6. Diagramas de barras y circulares ---------- */
function barras(el,a){
 const S=shell(el,a,'Lee el diagrama de barras y responde. Si la pregunta es de diagrama circular, recuerda que el círculo completo mide 360°.',{onNext:q});
 function q(){const tot=pick([20,24,30,36,40]),cats=pick([['Fútbol','Béisbol','Voleibol','Ajedrez'],['Lectura','Música','Dibujo','Danza'],['Arroz con coco','Sancocho','Mojarra frita','Arepa']]);
  let v;do{v=[R(1,tot),R(1,tot),R(1,tot),R(1,tot)];const s=v.reduce((x,y)=>x+y);v=v.map(x=>Math.max(1,Math.round(x*tot/s)));v[3]=tot-v[0]-v[1]-v[2]}while(v[3]<1||v.filter(x=>x===Math.max(...v)).length>1);
  const W=520,H=260,s=svg(W,H),mx=Math.ceil(Math.max(...v)/2)*2,Y=t=>220-t/mx*180;
  for(let t=0;t<=mx;t+=2){add(s,'line',{x1:50,y1:Y(t),x2:500,y2:Y(t),stroke:'#e3dccf'});add(s,'text',{x:40,y:Y(t)+5,'text-anchor':'end','font-size':13,fill:'#4a5869'},t)}
  v.forEach((x,i)=>{const bx=70+i*110;add(s,'rect',{x:bx,y:Y(x),width:70,height:220-Y(x),fill:['#24548f','#3f7d58','#b4572f','#c79a2e'][i]});add(s,'text',{x:bx+35,y:242,'text-anchor':'middle','font-size':13,fill:'#22303f'},cats[i])});
  add(s,'line',{x1:50,y1:220,x2:500,y2:220,stroke:'#22303f','stroke-width':2});
  const i=R(0,3);let j=R(0,3);while(j===i)j=R(0,3);
  const t=pick(['moda','total','dif','grados','pct']);let qq,c,ops;
  if(t==='moda'){c=cats[v.indexOf(Math.max(...v))];ops=cats;qq='¿Cuál es la moda (la opción que más eligieron)?'}
  else if(t==='total'){c=String(tot);ops=[c,String(tot-2),String(tot+4),String(Math.max(...v))];qq='¿Cuántas personas respondieron en total?'}
  else if(t==='dif'){const d=Math.abs(v[i]-v[j]);c=String(d);ops=[c,String(v[i]+v[j]),String(d+1),String(d+2)];qq=`¿Cuántas personas más eligieron <b>${v[i]>=v[j]?cats[i]:cats[j]}</b> que <b>${v[i]>=v[j]?cats[j]:cats[i]}</b>?`}
  else if(t==='grados'){c=v[i]*360/tot+'°';ops=[c,v[i]*10+'°',(v[i]*360/tot+20)+'°',Math.round(v[i]*100/tot)+'°'];qq=`Si hacemos un diagrama circular, ¿cuántos grados le tocan a <b>${cats[i]}</b>?`}
  else{c=fmt(v[i]*100/tot)+' %';ops=[c,v[i]+' %',fmt(v[i]*100/tot+5)+' %',fmt(Math.max(1,v[i]*100/tot-5))+' %'];qq=`¿Qué porcentaje del total eligió <b>${cats[i]}</b>?`}
  const why={moda:'Es la barra más alta.',total:'Se suman todas las barras.',dif:'Se restan las alturas de las dos barras.',grados:`Grados = ${v[i]} ÷ ${tot} × 360°.`,pct:`Porcentaje = ${v[i]} ÷ ${tot} × 100.`}[t];
  mcq(S,qq,ops,c,why);S.body.insertBefore(s,S.body.firstChild)}
 q()}

/* ---------- 7. Muestreo aleatorio (simulador) ---------- */
function muestreo(el,a){
 const S=shell(el,a,'Estos 400 puntos son todos los estudiantes de un colegio (la <b>población</b>). Los azules dicen que sí les gusta leer. Toma <b>muestras aleatorias</b> de distinto tamaño y compara su porcentaje con el de la población.',{noscore:true,nextLabel:'Nueva población',onNext:q});
 function q(){const p=R(25,75)/100,pop=shuf(Array.from({length:400},(_,i)=>i<Math.round(400*p)));
  S.body.innerHTML='';const s=svg(400,400);s.style.maxWidth='380px';
  const dots=pop.map((y,i)=>add(s,'circle',{cx:10+(i%20)*20,cy:10+Math.floor(i/20)*20,r:6,fill:y?'#24548f':'#d8cfbf'}));
  const real=Math.round(p*100);
  S.body.insertAdjacentHTML('beforeend',`<div class="jrow"><div class="sim"></div><div><p><b>Población:</b> ${real} % dice que sí.</p><p>Tomar una muestra de:</p><div class="jopts">${[10,40,100].map(n=>`<button data-n="${n}">${n} estudiantes</button>`).join('')}</div><ol class="jlog"></ol></div></div>`);
  S.body.querySelector('.sim').appendChild(s);
  S.body.querySelector('.jopts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;
   dots.forEach(d=>{d.setAttribute('stroke','none');d.setAttribute('r',6)});
   const idx=shuf([...Array(400).keys()]).slice(0,n);let si=0;idx.forEach(k=>{dots[k].setAttribute('stroke','#c0603a');dots[k].setAttribute('stroke-width',3);dots[k].setAttribute('r',7);if(pop[k])si++});
   const pm=Math.round(si*100/n);S.body.querySelector('.jlog').insertAdjacentHTML('afterbegin',`<li>Muestra de ${n}: <b>${pm} %</b> (diferencia con la población: ${Math.abs(pm-real)} puntos)</li>`);
   S.fb('Los puntos con borde naranja son la muestra. Prueba varias veces con cada tamaño: ¿cuál se acerca más al '+real+' %?')}}
 q()}

/* ---------- 8. Fracciones y decimales ---------- */
function fracdec(el,a){
 const S=shell(el,a,'Un decimal es <b>finito</b> si se acaba; es <b>periódico</b> si unas cifras se repiten sin fin (la rayita encima marca el periodo). La fracción que genera un decimal se llama <b>fracción generatriz</b>.',{onNext:q});
 const den=[2,3,4,5,6,7,8,9,11,12,15,18,20,25,30];
 function fr(){let b=pick(den),a2=R(1,b-1);while(gcd(a2,b)!==1)a2=R(1,b-1);return[a2,b]}
 function q(){const[x,y]=fr(),D=dec(x,y),t=pick(['tipo','decimal','generatriz']);
  if(t==='tipo')mcq(S,`¿Qué tipo de decimal da la fracción <b>${x}/${y}</b>?`,['finito','periódico puro','periódico mixto'],D.t,`${x}/${y} = ${D.s}. ${D.t==='finito'?'El denominador solo tiene factores 2 y 5.':D.t==='periódico puro'?'El periodo empieza justo después de la coma.':'Hay cifras antes de que empiece el periodo.'}`);
  else if(t==='decimal'){const o=[D.s];let k=0;while(o.length<4&&k<40){k++;const[p,r]=fr();const s2=dec(p,r).s;if(!o.includes(s2))o.push(s2)}
   mcq(S,`¿Cuál es la expresión decimal de <b>${x}/${y}</b>?`,o,D.s,`Divide ${x} entre ${y}: ${D.s}.`)}
  else{if(D.t==='finito')return q();const c=x+'/'+y,o=[c];let k=0;while(o.length<4&&k<40){k++;const[p,r]=fr();if(Math.abs(p/r-x/y)>1e-9&&!o.includes(p+'/'+r))o.push(p+'/'+r)}
   mcq(S,`¿Cuál es la fracción generatriz de <b>${D.s}</b>?`,o,c,`Comprueba dividiendo: ${x} ÷ ${y} = ${D.s}.`)}}
 q()}

/* ---------- 9. Congruencia de triángulos ---------- */
function congruencia(el,a){
 const S=shell(el,a,'Los dos triángulos tienen marcadas las mismas medidas. ¿Qué criterio asegura que son congruentes? <b>LLL</b>: tres lados. <b>LAL</b>: dos lados y el ángulo entre ellos. <b>ALA</b>: dos ángulos y el lado entre ellos.',{onNext:q});
 function tri(A,B,c){const b=c*Math.sin(B*Math.PI/180)/Math.sin((180-A-B)*Math.PI/180);return[[0,0],[c,0],[b*Math.cos(A*Math.PI/180),b*Math.sin(A*Math.PI/180)]]}
 function q(){const A=R(40,80),B=R(35,Math.min(80,135-A)),Cg=180-A-B,c=R(4,7);
  const P=tri(A,B,c),L=(i,j)=>Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);
  const sides={AB:L(0,1),BC:L(1,2),CA:L(2,0)},angs=[A,B,Cg];
  const m=pick(['LLL','LAL','ALA','AAA','LLA']);
  const show={LLL:{s:['AB','BC','CA'],a:[]},LAL:{s:['AB','CA'],a:[0]},ALA:{s:['AB'],a:[0,1]},AAA:{s:[],a:[0,1,2]},LLA:{s:['AB','BC'],a:[0]}}[m];
  const s=svg(600,270);
  function draw(ox,oy,rot,mir,names){const sc=30,cs=Math.cos(rot),sn=Math.sin(rot);
   let Q=P.map(p=>{let x=p[0],y=p[1];if(mir)y=-y;const xr=x*cs-y*sn,yr=x*sn+y*cs;return[xr*sc,-yr*sc]});
   const xs=Q.map(p=>p[0]),ys=Q.map(p=>p[1]),bx=(Math.min(...xs)+Math.max(...xs))/2,by=(Math.min(...ys)+Math.max(...ys))/2;Q=Q.map(p=>[p[0]-bx+ox,p[1]-by+oy]);
   const cx=(Q[0][0]+Q[1][0]+Q[2][0])/3,cy=(Q[0][1]+Q[1][1]+Q[2][1])/3;
   add(s,'polygon',{points:Q.map(p=>p.join(',')).join(' '),fill:'#dfe8f1',stroke:'#24548f','stroke-width':2.5});
   Q.forEach((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,d=Math.hypot(dx,dy);add(s,'text',{x:p[0]+dx/d*16,y:p[1]+dy/d*16+5,'text-anchor':'middle','font-size':16,'font-weight':700,fill:'#22303f'},names[i])});
   const idx={AB:[0,1],BC:[1,2],CA:[2,0]};
   show.s.forEach(k=>{const[i,j]=idx[k],mx=(Q[i][0]+Q[j][0])/2,my=(Q[i][1]+Q[j][1])/2,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy);
    add(s,'text',{x:mx+dx/d*18,y:my+dy/d*18+5,'text-anchor':'middle','font-size':14,fill:'#b4572f','font-weight':700},fmt(Math.round(sides[k]*10)/10)+' cm')});
   show.a.forEach(i=>{const p=Q[i],dx=cx-p[0],dy=cy-p[1],d=Math.hypot(dx,dy);
    add(s,'circle',{cx:p[0],cy:p[1],r:14,fill:'none',stroke:'#3f7d58','stroke-width':2,'stroke-dasharray':'3 2'});
    add(s,'text',{x:p[0]+dx/d*34,y:p[1]+dy/d*34+5,'text-anchor':'middle','font-size':14,fill:'#3f7d58','font-weight':700},angs[i]+'°')})}
  draw(150,135,0,false,['A','B','C']);
  draw(450,135,Math.random()*1.2-.6,Math.random()<.5,['D','E','F']);
  const c2=m==='AAA'||m==='LLA'?'No se puede asegurar':m;
  const why={LLL:'Los tres lados son iguales: criterio LLL.',LAL:'Dos lados y el ángulo que forman (el ángulo está entre esos dos lados): LAL.',ALA:'Dos ángulos y el lado que los une: ALA.',AAA:'Tres ángulos iguales no bastan: un triángulo puede ser más grande y tener los mismos ángulos (son semejantes, no necesariamente congruentes).',LLA:'El ángulo marcado no está entre los dos lados, así que no se cumple LAL y no se puede asegurar.'}[m];
  mcq(S,'¿Qué criterio asegura que estos triángulos son congruentes?',['LLL','LAL','ALA','No se puede asegurar'],c2,why);S.body.insertBefore(s,S.body.firstChild)}
 q()}

/* ---------- 10. Radianes, arco y sector ---------- */
function piF(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(n===0)return'0';return(n===1?'':n)+'π'+(d===1?'':'/'+d)}
function radianes(el,a){
 el.innerHTML=`<div class="jhead"><h3>${a.t}</h3></div><p class="jintro">Mueve los controles y observa cómo cambian el ángulo en grados y radianes, la longitud del arco (s = r·θ) y el área del sector (A = r²·θ ÷ 2), con θ en radianes.</p>
 <div class="jrow"><div class="rsvg"></div><div class="rctl"><label>Ángulo: <b class="vdeg"></b><br><input type="range" min="0" max="360" step="5" value="60" class="ideg"></label><br><label>Radio: <b class="vr"></b><br><input type="range" min="1" max="10" step="1" value="5" class="ir"></label><div class="rout"></div></div></div><hr class="jhr"><div class="rquiz"></div>`;
 const s=svg(260,260);s.style.maxWidth='280px';el.querySelector('.rsvg').appendChild(s);
 const circ=add(s,'circle',{cx:130,cy:130,r:105,fill:'#faf7f2',stroke:'#9fb1c4','stroke-width':2});
 const sec=add(s,'path',{fill:'rgba(36,84,143,.22)',stroke:'none'}),arc=add(s,'path',{fill:'none',stroke:'#b4572f','stroke-width':6,'stroke-linecap':'round'});
 add(s,'line',{x1:130,y1:130,x2:235,y2:130,stroke:'#24548f','stroke-width':2.5});const ray=add(s,'line',{x1:130,y1:130,stroke:'#24548f','stroke-width':2.5});add(s,'circle',{cx:130,cy:130,r:4,fill:'#22303f'});
 const id=el.querySelector('.ideg'),ir=el.querySelector('.ir');
 function upd(){const d=+id.value,r=+ir.value,t=d*Math.PI/180,x=130+105*Math.cos(t),y=130-105*Math.sin(t),lg=d>180?1:0;
  ray.setAttribute('x2',x);ray.setAttribute('y2',y);
  const p=d>=360?'M235 130 A105 105 0 1 0 25 130 A105 105 0 1 0 235 130':`M235 130 A105 105 0 ${lg} 0 ${x} ${y}`;
  arc.setAttribute('d',d===0?'':p);sec.setAttribute('d',d===0?'':(d>=360?p:`M130 130 L235 130 A105 105 0 ${lg} 0 ${x} ${y}Z`));
  el.querySelector('.vdeg').textContent=d+'°';el.querySelector('.vr').textContent=r+' cm';
  el.querySelector('.rout').innerHTML=`<p>θ = ${d}° = <b>${d%15===0?piF(d,180)+' rad ≈ ':''}${fmt(Math.round(t*1000)/1000)} rad</b></p><p>Arco: s = ${r} · ${fmt(Math.round(t*1000)/1000)} ≈ <b>${fmt(Math.round(r*t*100)/100)} cm</b></p><p>Sector: A = ${r}² · ${fmt(Math.round(t*1000)/1000)} ÷ 2 ≈ <b>${fmt(Math.round(r*r*t/2*100)/100)} cm²</b></p>`}
 id.oninput=upd;ir.oninput=upd;upd();
 const qz=el.querySelector('.rquiz');const S=shell(qz,{t:'Practica'},'Convierte y calcula. Recuerda: 180° = π radianes.',{onNext:q});
 const DG=[30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360];
 function q(){const d=pick(DG),t=pick(['g2r','r2g','arco','area']),others=shuf(DG.filter(x=>x!==d)).slice(0,3);
  if(t==='g2r')mcq(S,`¿Cuánto es <b>${d}°</b> en radianes?`,[piF(d,180)].concat(others.map(o=>piF(o,180))),piF(d,180),`${d}° × π/180 = ${piF(d,180)}.`);
  else if(t==='r2g')mcq(S,`¿Cuánto es <b>${piF(d,180)} rad</b> en grados?`,[d+'°'].concat(others.map(o=>o+'°')),d+'°',`${piF(d,180)} × 180/π = ${d}°.`);
  else{const r=R(2,10);
   if(t==='arco'){const c=piF(r*d,180)+' cm';mcq(S,`Una circunferencia tiene radio <b>${r} cm</b>. ¿Cuánto mide el arco de un ángulo central de <b>${piF(d,180)} rad</b>?`,[c].concat(others.map(o=>piF(r*o,180)+' cm')),c,`s = r·θ = ${r} · ${piF(d,180)} = ${c}.`)}
   else{const c=piF(r*r*d,360)+' cm²';mcq(S,`¿Cuál es el área del sector circular de radio <b>${r} cm</b> y ángulo <b>${piF(d,180)} rad</b>?`,[c].concat(others.map(o=>piF(r*r*o,360)+' cm²')),c,`A = r²·θ ÷ 2 = ${r*r} · ${piF(d,180)} ÷ 2 = ${c}.`)}}}
 q()}

/* ---------- 11. Estadígrafos ---------- */
function estadigrafos(el,a){
 const S=shell(el,a,'Calcula los estadígrafos de los datos. Consejo: primero ordénalos de menor a mayor. Escribe la media con un decimal (usa coma).',{onNext:q,nextLabel:'Otros datos'});
 function q(){const n=pick([7,8,9]),mo=R(3,18),vals=shuf([...Array(19).keys()].map(x=>x+2).filter(x=>x!==mo)).slice(0,n-3),d=shuf(vals.concat([mo,mo,mo]));
  const o=d.slice().sort((x,y)=>x-y),med=n%2?o[(n-1)/2]:(o[n/2-1]+o[n/2])/2,me=d.reduce((x,y)=>x+y)/n,rg=o[n-1]-o[0];
  const ctx=pick(['Puntos de un juego en el salón','Minutos que tardan en llegar al colegio','Libros leídos en el año','Edades de un grupo de primos']);
  S.body.innerHTML=`<div class="jq">${ctx}: </div><div class="jchips">${d.map(x=>`<span>${x}</span>`).join('')}</div>
  <table class="jtable"><tbody>${[['me','Media (promedio)'],['med','Mediana'],['mo','Moda'],['rg','Rango']].map(r=>`<tr><th>${r[1]}</th><td><input inputmode="decimal" data-k="${r[0]}" aria-label="${r[1]}"></td></tr>`).join('')}</tbody></table><button class="jbtn jrev">Revisar</button>`;
  const V={me,med,mo,rg};
  S.body.querySelector('.jrev').onclick=()=>{let bad=[];S.body.querySelectorAll('input').forEach(i=>{const k=i.dataset.k,v=num(i.value),ok=k==='me'?Math.abs(v-me)<=.051:Math.abs(v-V[k])<1e-9;i.classList.toggle('ok',ok);i.classList.toggle('no',!ok);if(!ok)bad.push(k)});
   S.score(!bad.length);S.fb(!bad.length?'¡Todo correcto!':`Datos ordenados: ${o.join(', ')}. Media = ${d.reduce((x,y)=>x+y)} ÷ ${n} ≈ ${fmt(Math.round(me*10)/10)}; mediana = ${fmt(med)}; moda = ${mo}; rango = ${o[n-1]} − ${o[0]} = ${rg}.`,!bad.length)}}
 q()}

/* ---------- 12. Tipos de variable ---------- */
function variables(el,a){
 const T=['Cualitativa nominal','Cualitativa ordinal','Cuantitativa discreta','Cuantitativa continua'];
 const L=[['Color de ojos',0],['Deporte favorito',0],['Barrio donde vive',0],['Marca de celular',0],['Medio de transporte al colegio',0],['Estrato socioeconómico',1],['Nivel de desempeño (bajo, básico, alto, superior)',1],['Puesto de llegada en una carrera',1],['Grado de satisfacción con un servicio',1],['Número de hermanos',2],['Goles en un partido',2],['Estudiantes por salón',2],['Mensajes enviados en un día',2],['Estatura',3],['Peso',3],['Tiempo para llegar al colegio',3],['Temperatura del día',3]];
 const W=['Es una cualidad sin orden: solo se nombra.','Es una cualidad que sí tiene un orden.','Se cuenta con números enteros: no hay valores intermedios.','Se mide: puede tomar cualquier valor dentro de un intervalo, incluso con decimales.'];
 const S=shell(el,a,'Clasifica cada variable. <b>Cualitativa</b>: describe una cualidad. <b>Cuantitativa</b>: es un número; <b>discreta</b> si se cuenta, <b>continua</b> si se mide.',{onNext:q});
 function q(){const x=pick(L);mcq(S,`¿Qué tipo de variable es: <b>${x[0]}</b>?`,T,T[x[1]],W[x[1]])}
 q()}

/* ---------- 13. Población, muestra y variable ---------- */
function poblacion(el,a,g){
 const X=[['Para conocer el deporte favorito de los 600 estudiantes de la I.E. Isla Grande, se preguntó a 40 estudiantes escogidos al azar.','Los 600 estudiantes de la institución','Los 40 estudiantes encuestados','El deporte favorito',40],
 ['Una cooperativa de pescadores quiere saber cuántos kilos de pescado sacan al día sus 250 socios. Entrevista a 30 de ellos.','Los 250 socios de la cooperativa','Los 30 socios entrevistados','Los kilos de pescado al día',30],
 ['Se quiere saber cuántas horas al día ven televisión en los 1 200 hogares de un barrio. Se visitaron 80 hogares.','Los 1 200 hogares del barrio','Los 80 hogares visitados','Las horas diarias de televisión',80],
 ['Una tienda recibió 2 000 bultos de arroz y revisó 50 para ver si llegaron en buen estado.','Los 2 000 bultos de arroz','Los 50 bultos revisados','El estado de los bultos',50],
 ['Para conocer la nota de matemáticas de los 120 estudiantes de octavo, se tomaron las notas de 25 estudiantes.','Los 120 estudiantes de octavo','Las notas de los 25 estudiantes escogidos','La nota de matemáticas',25]];
 const S=shell(el,a,'La <b>población</b> es todo el grupo que se quiere estudiar; la <b>muestra</b> es la parte que de verdad se observa; la <b>variable</b> es lo que se pregunta o se mide.',{onNext:q});
 function q(){const x=pick(X),t=pick(g==='10.°'?['pob','mue','var','n']:['pob','mue','var']);
  if(t==='n'){const c=String(x[4]);mcq(S,`${x[0]}<br><br>¿Cuál es el <b>tamaño de la muestra</b>?`,[c,x[1].match(/[\d ]+/)[0].trim(),String(x[4]*2),String(x[4]+10)],c,'El tamaño de la muestra es cuántos elementos se observaron.');return}
  const i={pob:1,mue:2,var:3}[t],w={pob:'población',mue:'muestra',var:'variable'}[t];
  mcq(S,`${x[0]}<br><br>¿Cuál es la <b>${w}</b>?`,[x[1],x[2],x[3]],x[i],{pob:'Es el grupo completo del que se quiere saber algo.',mue:'Es la parte de la población que se observó.',var:'Es la característica que se estudia.'}[t])}
 q()}

/* ---------- 14. GeoGebra ---------- */
let ggbN=0;
function geogebra(el,a,g){
 const task={'6.°':'Usa la herramienta <b>Polígono regular</b> para construir un hexágono. Luego dibuja un polígono irregular con la herramienta <b>Polígono</b> y mide sus lados con <b>Distancia o longitud</b>. ¿En qué se diferencian?','8.°':'Construye un triángulo ABC. Con las herramientas <b>Compás</b> y <b>Polígono</b>, copia sus tres lados para formar otro triángulo DEF. Mide los ángulos de ambos: ¿por qué son congruentes (criterio LLL)?','10.°':'Dibuja una <b>circunferencia</b> con centro A. Usa <b>Sector circular</b> y <b>Arco circular</b>, mide el ángulo y la longitud del arco. Comprueba que s = r·θ cuando θ está en radianes.'}[g];
 const idd='ggb'+(++ggbN);
 el.innerHTML=`<div class="jhead"><h3>${a.t}</h3></div><p class="jintro"><b>Reto:</b> ${task}</p><p class="jtip">GeoGebra se abre aquí mismo, dentro de la página. Necesita internet.</p><button class="btn jopen">Abrir GeoGebra</button><div id="${idd}" class="ggb" hidden></div>`;
 el.querySelector('.jopen').onclick=function(){this.remove();const box=document.getElementById(idd);box.hidden=false;box.textContent='Cargando GeoGebra…';
  const go=()=>{box.textContent='';new window.GGBApplet({appName:'geometry',width:box.clientWidth||800,height:520,language:'es',showToolBar:true,showAlgebraInput:false,showMenuBar:false,enableShiftDragZoom:true,showResetIcon:true,scaleContainerClass:'ggb'},true).inject(idd)};
  if(window.GGBApplet)return go();const sc=document.createElement('script');sc.src='https://www.geogebra.org/apps/deployggb.js';sc.onload=go;sc.onerror=()=>{box.textContent='No se pudo cargar GeoGebra. Revisa la conexión a internet e intenta de nuevo.'};document.head.appendChild(sc)}}

/* ---------- catálogo por salón ---------- */
const A={
 recta:{t:'Ubica en la recta',s:'mat',d:'Marca números en la recta numérica.',f:recta},
 mayor:{t:'¿Cuál es mayor?',s:'mat',d:'Compara números y gana puntos.',f:mayor},
 absoluto:{t:'Valor absoluto y opuestos',s:'mat',d:'Distancias al cero y números opuestos.',f:absoluto},
 fracdec:{t:'Fracciones y decimales',s:'mat',d:'Decimales finitos, periódicos y fracción generatriz.',f:fracdec},
 poligonos:{t:'Detective de polígonos',s:'geo',d:'Lados, nombres, convexos, cóncavos y regulares.',f:poligonos},
 congruencia:{t:'Triángulos congruentes',s:'geo',d:'Reconoce los criterios LLL, LAL y ALA.',f:congruencia},
 radianes:{t:'Radianes, arcos y sectores',s:'geo',d:'Explora el ángulo central y practica conversiones.',f:radianes},
 geogebra:{t:'Laboratorio GeoGebra',s:'geo',d:'Construye figuras con GeoGebra aquí mismo.',f:geogebra},
 frecuencias:{t:'Arma la tabla de frecuencias',s:'est',d:'Organiza datos reales en una tabla.',f:frecuencias},
 barras:{t:'Lee el diagrama',s:'est',d:'Barras, porcentajes y diagrama circular.',f:barras},
 muestreo:{t:'Simulador de muestras',s:'est',d:'Toma muestras aleatorias y compara.',f:muestreo},
 poblacion:{t:'Población y muestra',s:'est',d:'Identifica población, muestra y variable.',f:poblacion},
 variables:{t:'Clasifica la variable',s:'est',d:'Cualitativas y cuantitativas.',f:variables},
 estadigrafos:{t:'Media, mediana y moda',s:'est',d:'Calcula los estadígrafos de unos datos.',f:estadigrafos}};
const G={'6.°':['recta','mayor','absoluto','poligonos','geogebra','poblacion','frecuencias'],
 '7.°':['recta','mayor','absoluto','barras','frecuencias','muestreo'],
 '8.°':['fracdec','mayor','congruencia','geogebra','frecuencias'],
 '10.°':['radianes','geogebra','poblacion','variables','muestreo','estadigrafos']};
const gb=document.getElementById('jgrades'),cb=document.getElementById('jcards'),pn=document.getElementById('jpanel');
if(!gb)return;
let gr='6.°';try{const s=localStorage.getItem('grado')||'';gr=s.startsWith('10')?'10.°':(G[s]?s:gr)}catch(e){}
function draw(){gb.innerHTML=Object.keys(G).map(k=>`<button aria-pressed="${k===gr}" data-g="${k}">${k==='10.°'?'Décimo':'Grado '+k}</button>`).join('');
 cb.innerHTML=G[gr].map(k=>{const a=A[k];return`<button class="jcard" data-a="${k}" style="--c:${C[a.s]}"><small>${TAG[a.s]}</small><b>${a.t}</b><span>${a.d}</span></button>`}).join('');
 pn.hidden=true;pn.innerHTML=''}
gb.onclick=e=>{const b=e.target.closest('button');if(!b)return;gr=b.dataset.g;draw()};
cb.onclick=e=>{const b=e.target.closest('.jcard');if(!b)return;const k=b.dataset.a,a=A[k];
 cb.querySelectorAll('.jcard').forEach(x=>x.classList.toggle('on',x===b));
 pn.hidden=false;pn.style.setProperty('--c',C[a.s]);a.f(pn,a,gr);pn.scrollIntoView({behavior:'smooth',block:'start'})};
draw();
})();

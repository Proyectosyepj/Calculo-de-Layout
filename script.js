/* ===== ALPHA BLOCKS · Equipo Cacahuate · Proyecto creado por YEPJ =====
   Base: Muther & Hales, Systematic Layout Planning (SLP). Las 3 opciones comparten áreas y costos unitarios.
   v2 (2026-11-27): opción 1 manual (carretillas), opción 2 semiautomática (3 bandas + patines),
   opción 3 automatizada (bandas + apiladora), intro nueva con blocks, tema gris formal, imágenes en imagenes/.
   v5 (2026-11-27): oficinas según el plano de AutoCAD, iguales en las 3 opciones.
   v7 (2026-11-27): oficinas idénticas al AutoCAD; 5 temas de música; tutorial con transición direccional.
   v8 (2026-11-30): 6 temas en secuencia (1 Ecuaciones lineales, 2 Teoría de grafos, 3 CORELAP, 4 ALDEP,
   5 CRAFT, 6 MCRAFT); cuarto eléctrico (mitad del almacén de montacargas) y cisterna en producción en las
   3 opciones; opción 1 y opción 3 redistribuidas; galería por tema y subtema; PDF del plano con hoja formal;
   música para ecuaciones, grafos y MCRAFT; CRAFT con centroides reales; MCRAFT sobre cuadrícula de 0.25 m. */
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fm=(n,d=2)=>Number(n).toLocaleString('es-MX',{maximumFractionDigits:d,minimumFractionDigits:0});
const key=(a,b)=>a<b?a+b:b+a;

/* ===== v9: FÓRMULAS EN FORMATO MATEMÁTICO (LaTeX, mismo aspecto que las ecuaciones de Word) =====
   M(tex) escribe una fórmula en línea y MD(tex) una fórmula en bloque; MB(tex) la pone en un recuadro.
   MathJax (SVG) las dibuja en pantalla; para PDF y Word se convierten en imagen PNG nítida.
   Si MathJax no carga (sin internet) se muestra el texto de respaldo, como antes. */
const hesc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const tn=(v,d=2)=>fm(v,d).replace(/,/g,'{,}');
const fbOf=t=>t.replace(/\\(?:text|mathrm|mathbf|textbf)\{([^{}]*)\}/g,'$1').replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)').replace(/\\cdot/g,'·').replace(/\\times/g,'×').replace(/\\geq?/g,'≥').replace(/\\leq?/g,'≤').replace(/\\sum_?/g,'Σ').replace(/\\Delta/g,'Δ').replace(/\\%/g,'%').replace(/\\(?:left|right|[,;! ])/g,'').replace(/\\[a-zA-Z]+/g,'').replace(/[{}_]/g,'').replace(/\s+/g,' ').trim();
const M=(tex,fb)=>`<span class="tex" data-tex="${hesc(tex)}" data-fb="${hesc(fb??fbOf(tex))}">${hesc(fb??fbOf(tex))}</span>`;
const MD=(tex,fb)=>`<span class="tex disp" data-tex="${hesc(tex)}" data-fb="${hesc(fb??fbOf(tex))}">${hesc(fb??fbOf(tex))}</span>`;
const MB=(tex,fb)=>`<div class="texblock">${MD(tex,fb)}</div>`;
/* texto literal dentro de una fórmula (los signos especiales $ { } % & # _ se escriben fuera de \text) */
const texText=(s,b)=>String(s).split(/([${}%&#_\\])/).map(p=>p.length===1&&'${}%&#_'.includes(p)?'\\'+p:p==='\\'?'\\backslash ':p?(b?'\\textbf{':'\\text{')+p+'}':'').join('');
let TEXOK=false;
function renderTeX(root){if(!TEXOK||!root||!root.querySelectorAll)return;root.querySelectorAll('.tex:not(.done)').forEach(e=>{try{const c=MathJax.tex2svg(e.dataset.tex,{display:e.classList.contains('disp')});e.textContent='';e.appendChild(c);e.classList.add('done');}catch(err){e.classList.add('done','texerr');}});}
/* blindado: si el motor de fórmulas falla o no carga, la página sigue funcionando igual que antes */
try{new MutationObserver(()=>{try{if(TEXOK)renderTeX(document.body);}catch(e){}}).observe(document.body,{childList:true,subtree:true});}catch(e){}
(function texBoot(n){try{const J=window.MathJax;if(J&&typeof J.tex2svg==='function'&&J.startup&&J.startup.promise){J.startup.promise.then(()=>{TEXOK=true;try{document.head.appendChild(J.svgStylesheet());}catch(e){}try{renderTeX(document.body);}catch(e){}}).catch(()=>{});}else if(n<300)setTimeout(()=>texBoot(n+1),200);}catch(e){}})(0);
/* fórmula → imagen PNG (para PDF y Word); se guarda en caché por color */
const TXC=new Map(),TXP=new Map(),TXCOL=['#000000','#ffffff','#0f2a4a'];
const txk=(tex,col,disp)=>col+'|'+(disp?1:0)+'|'+tex;
function texImg(tex,col,disp){const k=txk(tex,col,disp);if(TXP.has(k))return TXP.get(k);if(!TEXOK)return Promise.resolve(null);
 const p=new Promise(res=>{const done=o=>{TXC.set(k,o);res(o);};try{const s=MathJax.tex2svg(tex,{display:!!disp}).querySelector('svg');const wx=parseFloat(s.getAttribute('width')),hx=parseFloat(s.getAttribute('height')),PX=28;
  if(!(wx>0&&hx>0))return done(null);const va=(s.getAttribute('style')||'').match(/vertical-align:\s*(-?[\d.]+)ex/),dp=va?-parseFloat(va[1]):0;
  s.setAttribute('width',wx*PX+'px');s.setAttribute('height',hx*PX+'px');s.removeAttribute('style');
  let xml=new XMLSerializer().serializeToString(s).replace(/currentColor/g,col);if(!/^<svg[^>]*xmlns=/.test(xml))xml=xml.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');if(xml.indexOf('xlink:')>=0&&xml.indexOf('xmlns:xlink')<0)xml=xml.replace('<svg','<svg xmlns:xlink="http://www.w3.org/1999/xlink"');const im=new Image();
  im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=Math.ceil(wx*PX);cv.height=Math.ceil(hx*PX);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);done({url:cv.toDataURL('image/png'),wx,hx,dp});}catch(e){done(null);}};
  im.onerror=()=>done(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);}catch(e){done(null);}});
 TXP.set(k,p);return p;}
const texGet=(t,col)=>t&&t.tex!=null?TXC.get(txk(t.tex,col,t.disp))||null:null;
/* lectura de celdas o textos que mezclan texto y fórmulas */
function nodeSegs(n,out=[]){n.childNodes.forEach(c=>{if(c.nodeType===3){const l=out[out.length-1];if(l&&l.t!=null)l.t+=c.nodeValue;else out.push({t:c.nodeValue});}else if(c.nodeType===1){if(c.dataset&&c.dataset.tex!=null)out.push({tex:c.dataset.tex,disp:c.classList.contains('disp'),fb:c.dataset.fb||''});else if(c.tagName==='BR')out.push({t:' '});else nodeSegs(c,out);}});return out;}
function segsInfo(n,bold){const segs=nodeSegs(n).map(s=>s.t!=null?{t:s.t.replace(/\s+/g,' ')}:s).filter(s=>s.tex!=null||s.t);
 if(segs.length&&segs[0].t!=null)segs[0].t=segs[0].t.replace(/^\s+/,'');const L=segs[segs.length-1];if(L&&L.t!=null)L.t=L.t.replace(/\s+$/,'');
 const mt=segs.filter(s=>s.tex!=null),pure=mt.length===1&&segs.every(s=>s.tex!=null||!s.t.trim());
 const tex=segs.map(s=>s.tex!=null?'{'+s.tex+'}':(/^\s/.test(s.t)?'\\ ':'')+(s.t.trim()?texText(s.t.trim(),bold):'')+(/\s$/.test(s.t)&&s.t.trim()?'\\ ':'')).join('');
 return{tex:pure?mt[0].tex:tex,disp:mt.some(s=>s.disp),segs:pure?[mt[0]]:segs,pure,fb:segs.map(s=>s.tex!=null?s.fb:s.t).join('')};}
function cellTeX(c){if(c==null)return null;if(typeof c==='object')return c.segs?c:null;const s=String(c);if(s.indexOf('data-tex')<0)return null;const d=document.createElement('div');d.innerHTML=s;return segsInfo(d,false);}
const domCell=c=>c.querySelector('[data-tex]')?segsInfo(c,c.tagName==='TH'):c.textContent;
function texPrep(list){const jobs=[];list.forEach(t=>{if(!t||!t.segs)return;[t,...t.segs.filter(s=>s.tex!=null)].forEach(q=>TXCOL.forEach(c=>jobs.push(texImg(q.tex,c,q.disp))));});return Promise.all(jobs);}
/* dibujo en PDF de texto con fórmulas en línea (alineadas a la línea base del texto) */
function inlineMet(d,t,col,exm){let w=0,up=0,dn=0;const it=t.segs.map(s=>{if(s.tex!=null){const im=texGet(s,col);if(!im)return null;const iw=im.wx*exm,ih=im.hx*exm,dp=im.dp*exm;w+=iw;up=Math.max(up,ih-dp);dn=Math.max(dn,dp);return{im,iw,ih,dp};}const tw=d.getTextWidth(s.t);w+=tw;return{t:s.t,tw};});return it.some(v=>v===null)?null:{it,w,up,dn};}
/* ===== v10: texto seguro para PDF =====
   Las fuentes estándar de jsPDF solo traen los caracteres de Windows-1252; un símbolo fuera de esa tabla
   (→, ≈, ≥, Σ, ✔…) hace que toda la línea se imprima con letras separadas y se salga de su celda.
   pdfFix() cambia esos símbolos por equivalentes legibles antes de medir o escribir el texto. */
const PDFMAP={'→':'->','←':'<-','↔':'<->','⇆':'<->','↑':'^','↓':'v','≈':'~','≥':'>=','≤':'<=','≠':'!=','−':'-','‒':'-','Σ':'Suma ','Δ':'D','ₖ':'k','ᵢ':'i','ⱼ':'j','ₓ':'x','⌈':'[','⌉':']','✔':'','✓':'','✘':'','✗':'','✕':'x','⚠':'','★':'*','☆':'*','▲':'^','▼':'v','⚖':'','│':'|','⛶':'','⬇':'','√':'raiz ','∞':'inf','∑':'Suma ','∆':'D','ⁿ':'n','₁':'1','₂':'2','₃':'3','′':"'",'″':'"',' ':' ',' ':' ',' ':' '};
const WIN1252=new Set([...'€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ']);
const pdfSafe=t=>{if(Array.isArray(t))return t.map(pdfSafe);if(typeof t!=='string')return t;const tt=t.trim();if(/^[✔✓]$/.test(tt))return'Sí';if(/^[✘✗]$/.test(tt))return'No';t=t.replace(/[✔✓✘✗⚠]\s*/g,'');let o='';for(const ch of t){const c=ch.codePointAt(0);if((c>=32&&c<127)||(c>=160&&c<=255)||WIN1252.has(ch)||ch==='\n')o+=ch;else if(PDFMAP[ch]!=null)o+=PDFMAP[ch];else if(/\s/.test(ch))o+=' ';else{const n=ch.normalize('NFD').replace(/[̀-ͯ]/g,'');o+=n!==ch&&[...n].every(x=>x.codePointAt(0)<256)?n:'';}}return o;};
function pdfFix(d){const tx=d.text.bind(d),sp=d.splitTextToSize.bind(d),gw=d.getTextWidth.bind(d);d.text=(t,...a)=>tx(pdfSafe(t),...a);d.splitTextToSize=(t,...a)=>sp(pdfSafe(String(t)),...a);d.getTextWidth=t=>gw(pdfSafe(String(t)));return d;}
function inlineDraw(d,m,x,yb,k=1){m.it.forEach(v=>{if(v.im){d.addImage(v.im.url,'PNG',x,yb+(v.dp-v.ih)*k,v.iw*k,v.ih*k);x+=v.iw*k;}else{d.text(v.t,x,yb);x+=v.tw;}});}

/* ---------- DATOS COMPARTIDOS ---------- */
/* Producción: 1,800 bloques/día en jornada de 7 h. Patín hidráulico: ≈1 t por viaje
   (75 bloques × 13.2 kg = 990 kg). Bloque hueco BH-152040-2C, 15×20×40 cm, 13.2 kg. */
const P={blocks:1800,patines:2,cap:75,hrs:7,eff:.8,hand:60};
const EFF=()=>P.hrs*3600*P.eff;
const MODE={carretilla:{v:.9,k:45},patin:{v:.8,k:60},mont:{v:1.5,k:180},camion:{v:3,k:250},peaton:{v:1.2,k:45}};
const cM=m=>m==='banda'?0.5:MODE[m].k*2/(MODE[m].v*3600);
const R_=(n,a,c,e)=>({n,a,c,e});
const DEP={
A:{n:'Frente y Acceso',c:'#4cc9f0',st:[['Guardia (externo)',1]],r:[R_('Estacionamiento frontal',93,'15.50×6.00','4+ autos, 2 portones, 3 luminarias'),R_('Acceso / franja caseta',6.25,'2.50×2.50','Pasillo peatonal'),R_('Caseta de vigilancia',8.75,'2.50×3.50','Registro de entradas')]},
B:{n:'Edificio Principal',c:'#90be6d',st:[['Gerente General',1],['Oficinistas',2],['Enc. RH',1],['Banquero/Admin.',1],['Jefe de Ventas y Mkt.',1],['Enc. Publicidad',1],['Enc. Logístico',1]],r:[R_('RH',9,'3.00×3.00','Escritorio, PC'),R_('Sala de espera (RH)',9,'3.00×3.00','Sillas'),R_('Recepción',28.5,'9.50×3.00','Mostrador, TV'),R_('Sanitario recepción',7.5,'2.50×3.00','Taza, lavabo, mingitorio'),R_('Gerencia',30.98,'5.18×5.98','Escritorio, 2 archiveros (incluye circulación)'),R_('Casilleros',32.88,'6.55×5.02','9 lockers, microondas (incluye circulación)'),R_('Sala de espera central',35.52,'5.94×5.98','Sofá, 3 sillas (incluye circulación)'),R_('Oficinas',41.14,'6.88×5.98','3 escritorios, 3 PC, caja fuerte (incluye circulación)'),R_('Vestidores',21.89,'4.36×5.02','Cubículos H/M (incluye circulación)'),R_('Sanitarios sup. 1',13.7,'2.73×5.02','Regaderas, tazas'),R_('Sanitarios sup. 2',21.89,'4.36×5.02','Regaderas, tazas')]},
C:{n:'Soporte Logístico',c:'#f9c74f',st:[['Montacarguista',1,'C2'],['Enc. almacén M.P./EPP',1,'C3']],r:[R_('Estacionamiento de motos',99,'18.00×5.50','Techado, 33 cajones'),R_('Almacén de montacargas',26.125,'4.75×5.50','2 montacargas, 2 topes, cargador de baterías'),R_('Almacén de EPP',38.5,'7.00×5.50','4 estanterías, 27 juegos EPP'),R_('Pasillo lateral',8.25,'1.50×5.50','Paso entre almacenes y vialidad'),R_('Cuarto eléctrico',26.125,'4.75×5.50','Tablero principal (recibe la acometida) y 3 tableros derivados: T1 oficinas, T2 zona media hasta curado, T3 producción y materia prima')]},
D:{n:'Laboratorio de Calidad',c:'#ffd6a5',st:[['Técnicos de calidad',2]],r:[R_('Laboratorio',14,'4.00×3.50','Báscula, prensa hidráulica, moldes de prueba')]},
E:{n:'Producto Terminado',c:'#f8961e',st:[['Operarios almacén P.T.',3],['Enc. almacén P.T.',1],['Jefe de almacenes',1]],r:[R_('Producto terminado',432,'18.00×24.00','120 tarimas, etiquetado, 12 luminarias')]},
F:{n:'Flujo y Producto Defectuoso',c:'#43aa8b',st:[],r:[R_('Producto defectuoso',14,'4.00×3.50','3 tarimas'),R_('Zona de control / transición',134,'—','Vía libre de montacargas y zona de control')]},
G:{n:'Curado',c:'#577590',st:[['Operarios de curado (patines)',2]],r:[R_('Área de curado',441,'18.00×24.50','144 estantes de 5 niveles, 480 moldes, 22 lonas, 2 patines hidráulicos')]},
H:{n:'Producción',c:'#f94144',st:[['Operarios máquina QT4-16',3],['Jefe de planta',1]],r:[R_('Área de producción',253.5,'18.00×14.50','Bloquera QT4-16, mezcladora, bandas 2×13 m y 1×7 m'),R_('Cisterna',7.5,'3.00×2.50','3.00 × 2.50 × 2.20 m de profundidad = 16.5 m³ (16,500 L); agua de mezclado 540 L/día, bomba y medidor')]},
I:{n:'Materia Prima',c:'#b5838d',st:[['Operarios de materia prima',6]],r:[R_('Bahía 1 (arena)',111,'6.00×18.50','Troje, banda 13 m'),R_('Bahía 2 (arena)',111,'6.00×18.50','Troje, banda 7 m'),R_('Bahía 3 (cemento)',111,'6.00×18.50','Troje, banda 13 m')]},
J:{n:'Patio de Maniobras',c:'#9d4edd',st:[['Choferes',2],['Ayudantes de chofer',6],['Enc. transporte',1]],r:[R_('Área de maniobras',520,'26.00×20.00','2 camiones Foton Aumark, rampa')]}};
const IDS='ABCDEFGHIJ';
IDS.split('').forEach(k=>{const d=DEP[k];d.a=d.r.reduce((t,r)=>t+r.a,0);d.r.forEach((r,i)=>{r.code=k+(i+1);});d.p=d.st.reduce((t,s)=>t+s[1],0);});
/* recintos de fondo: F2 llena la franja de control con su color (el lab y el defectuoso van encima);
   las tres filas del edificio principal van pegadas: la circulación queda dentro de cada recinto */
DEP.F.r[1].bg='fill';
const DESC={A:'Acceso vehicular y peatonal con caseta de vigilancia y estacionamiento frontal para 4 autos.',B:'Oficinas, recepción, salas de espera, gerencia, RH, sanitarios, vestidores y casilleros (igual en las 3 opciones).',C:'Estacionamiento de motos, almacén de EPP, pasillo, almacén de montacargas y cuarto eléctrico (tablero principal y 3 tableros derivados).',D:'Laboratorio de calidad: pruebas de resistencia y dimensiones de los bloques.',E:'Almacén de producto terminado: 120 tarimas de 100 bloques, etiquetado y despacho.',F:'Producto defectuoso (no conforme) y zona de control y transición entre curado y P.T.',G:'Curado y secado: 144 estantes de 5 niveles; 7 días por lote.',H:'Producción: bloquera QT4-16, mezcladora, llegada de 3 bandas y cisterna de 3.00 × 2.50 × 2.20 m (16.5 m³).',I:'Materia prima: bahías de arena, grava y cemento con bandas de alimentación.',J:'Patio de maniobras: descarga de agregados, rampa y carga de camiones de reparto.'};
const REASONS={1:'Flujo de materiales',2:'Contacto personal',3:'Mismo equipo',6:'Supervisión o control',8:'Urgencia de servicio',11:'Contacto de papeleo',13:'Ruido, polvo y vibración'};
const OTH={AB:['E',[2,11]],AC:['O',[2]],BC:['I',[2,6]],BD:['O',[11]],CE:['I',[8]],DE:['E',[6]],EF:['O',[6]],FG:['I',[6]],GH:['A',[6,3]],HI:['I',[3]],IJ:['O',[6]],CH:['O',[6]]};
'AH AI BH BI BJ'.split(' ').forEach(k=>OTH[k]=['X',[13]]);
const VAL={A:4,E:3,I:2,O:1,U:0,X:-1},LINES={A:4,E:3,I:2,O:1,U:0,X:0};
const W_ALDEP={A:64,E:16,I:4,O:1,U:0,X:-1024},W_CORE={A:6,E:5,I:4,O:3,U:2,X:1};
const VC={A:'#e11d48',E:'#f97316',I:'#16a34a',O:'#2563eb',U:'#9ca3af',X:'#78350f'};
/* Carta De–A: se agrega R07 de la hoja de ruta del SHA (muestras de curado al laboratorio, 10–12 bl/día) */
const mkFlows=()=>[['J','I',8,'camion','Camiones de agregados',1800,1.2],['I','H',3,'banda','Bandas 13+13+7 m',1800,1.3],['H','G',Math.ceil(P.blocks/P.cap),'patin','Racks con patines hidráulicos',1800,1.6],['G','F',42,'mont','Pallets curados (montacargas)',1800,1.1],['F','E',42,'mont','Estiba de producto terminado',1800,1.1],['E','J',25,'camion','Camión de reparto',1800,1.2],['E','D',6,'peaton','Muestreo a laboratorio',20,1],['G','D',12,'peaton','Muestras de curado a laboratorio (R07)',12,1],['B','A',10,'peaton','Personal y visitas',100,1],['C','E',8,'mont','Montacargas a P.T. (almacén de montacargas)',60,1,'C2'],['C','H',5,'peaton','EPP y herramienta a producción',40,1,'C3']].map(([a,b,tr,m,d,vol,dif,ra])=>({a,b,tr,m,d,vol,dif,ra,c:cM(m),f:vol*dif}));

/* ---------- SLP: relaciones ---------- */
let FL,FRK,FRM,_rc;
function calc0(){FL=mkFlows();FRK=FL.map(r=>({k:key(r.a,r.b),r})).sort((x,y)=>y.r.f-x.r.f||x.k.localeCompare(y.k));
 FRK.forEach((o,i)=>{const p=(i+1)/FRK.length;o.v=p<=.1?'A':p<=.3?'E':p<=.6?'I':'O';o.rank=i+1;});FRM={};FRK.forEach(o=>FRM[o.k]=o);_rc={};}
function relOf(a,b){const k=key(a,b);if(_rc[k])return _rc[k];const o=OTH[k],f=FRM[k],vo=o?VAL[o[0]]:0,vf=f?VAL[f.v]:0;let res;
 if(o&&o[0]==='X')res={l:'X',r:o[1],S:-1};else{const S=2*vf+vo;res={l:S>=8?'A':S>=6?'E':S>=4?'I':S>=1?'O':'U',r:[...(f?[1]:[]),...(o?o[1]:[])],S};}return _rc[k]=res;}
const rel=(a,b)=>relOf(a,b).l;
const adj=o=>[...o].slice(0,-1).map((c,i)=>[c,o[i+1]]);
/* un departamento debe quedar contiguo: se resta el peso A por cada franja extra en la que se reparten sus recintos */
function frag(o){const cx=ctxOf(o),m={};bandsOf(o).forEach((b,i)=>b.k.forEach(d=>cx.rm[d].forEach(r=>{(m[r.code[0]]=m[r.code[0]]||new Set()).add(i);})));return Object.values(m).reduce((t,q)=>t+q.size-1,0);}
const scoreW=(o,W)=>padj(o).reduce((s,[a,b])=>s+W[rel(a,b)],0)-frag(o)*W.A;
function maxW(W){const w=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)w.push(W[rel(IDS[i],IDS[j])]);return w.sort((a,b)=>b-a).slice(0,9).reduce((s,v)=>s+v,0);}
const tcr=k=>[...IDS].filter(x=>x!==k).reduce((s,x)=>s+W_CORE[rel(k,x)],0);

/* ---------- geometría: franjas según los planos de AutoCAD ----------
   Cada recinto tiene una posición explícita [x, y, w, h] en metros dentro de su franja
   (x: 0–18 a lo ancho de la nave, y: 0–L a lo largo, desde la entrada).
   Si no se da w/h, el ancho sale de las cotas y el alto = área ÷ ancho.
   Los recintos "inset" se dibujan encima de otro (cisterna en producción, laboratorio en P.T., etc.)
   y no alargan la franja. Orden de la opción 2 (de la entrada al fondo): estacionamiento, oficinas,
   motos, EPP | pasillo | montacargas | cuarto eléctrico, producto terminado, defectuoso + laboratorio +
   zona de control (162 m²), curado, producción con cisterna, materia prima y patio de maniobras. */
const dim=r=>{const w=parseFloat((r.c||'').split('×')[0])||0;return [w,w?r.a/w:0];};
const GEO={
 A1:[0,0],A2:[15.5,0],A3:[15.5,2.5],
 B1:[0,0],B2:[3,0],B3:[6,0],B4:[15.5,0],B5:[0,3,5.18,5.98],B7:[5.18,3,5.94,5.98],B8:[11.12,3,6.88,5.98],B6:[0,8.98,6.55,5.02],B9:[6.55,8.98,4.36,5.02],B10:[10.91,8.98,2.73,5.02],B11:[13.64,8.98,4.36,5.02],
 C1:[0,0],C3:[0,5.5],C4:[7,5.5],C2:[8.5,5.5],C5:[13.25,5.5],
 D1:[0,5.5],
 E1:[0,0],
 F1:[0,2],
 G1:[0,0],
 H1:[0,0,18,14.5],H2:{x:0,y:6,inset:true},
 I1:[0,0],I2:[6,0],I3:[12,0],
 J1:[0,0]};
let FORCE=null;const ctxOf=o=>FORCE||o.cx||SC[1];
const ep=(r,cx)=>[cx.mv[r.ra]||r.a,r.b];
/* los departamentos pequeños (<30 m²) o formados solo por recintos insertos comparten la franja anterior */
function bandGroups(s){const b=[];[...s.o].forEach(k=>{const ins=s.rm[k].length&&s.rm[k].every(r=>r.inset);if(k!=='J'&&(s.ar[k]<30||ins)&&b.length)b[b.length-1].k.push(k);else b.push({k:[k]});});return b;}
function layout(s){
 const groups=bandGroups(s);let y=0;s.bs=[];
 groups.forEach(g=>{
  const rooms=[];g.k.forEach(k=>s.rm[k].forEach(r=>rooms.push(r)));
  rooms.forEach(r=>{
   const gv=(s.geo&&s.geo[r.code])||GEO[r.code];
   let x=0,yy=0,w=0,h=0,inset=false;
   if(Array.isArray(gv)){[x,yy,w,h]=gv;if(w==null){const d=dim(r);w=d[0];h=d[1];}else if(h==null)h=r.a/w;}
   else if(gv&&typeof gv==='object'){x=gv.x||0;yy=gv.y||0;inset=!!gv.inset;const d=dim(r);w=gv.w||d[0];h=gv.h||d[1];}
   else{const d=dim(r);w=d[0];h=d[1];}
   r.gx=x;r.gy=yy;r.gw=w;r.gh=h;r.inset=inset;
  });
  const L=Math.max(...rooms.filter(r=>!r.inset&&!r.bg).map(r=>r.gy+r.gh),0);
  const j=g.k[0]==='J';
  s.bs.push({k:g.k,a:g.k.reduce((t,k)=>t+s.ar[k],0),w:j?26:18,L,y});y+=L;
 });
 s.len=s.bs.reduce((t,b)=>t+b.L,0);
}
function bandsOf(o){const s=ctxOf(o);if(!s.bs)layout(s);return s.bs;}
/* contigüidad física: pares dentro de una franja (consecutivos) y todos los pares entre franjas vecinas */
function padj(o){const b=bandsOf(o),p=[];b.forEach((x,i)=>{x.k.slice(0,-1).forEach((c,j)=>p.push([c,x.k[j+1]]));if(i<b.length-1)x.k.forEach(c=>b[i+1].k.forEach(d=>p.push([c,d])));});return p;}
/* centroide real de cada departamento sobre el eje longitudinal (m desde la entrada), medido en la cuadrícula del plano */
const cent=o=>{const s=ctxOf(o);if(s.ras)return s.ras.cy;const c={};bandsOf(o).forEach(b=>b.k.forEach(k=>c[k]=b.y+b.L/2));return c;};
const dist=(o,a,b)=>{const c=cent(o);return Math.abs(c[a]-c[b]);};
/* extremo de un flujo: si el flujo sale de un recinto específico (ra), se usa el centroide de ese recinto */
const ptY=(s,r,end)=>{const[a,b]=ep(r,s);if(end===0&&r.ra&&s.ras&&s.ras.room[r.ra])return s.ras.room[r.ra].cy;return s.ras?s.ras.cy[end?b:a]:cent(s.o)[end?b:a];};
const fdist=(s,r)=>Math.abs(ptY(s,r,0)-ptY(s,r,1));
const craftCost=o=>{const s=ctxOf(o);return FL.reduce((t,r)=>t+r.tr*r.c*fdist(s,r),0);};
const transport=o=>{const s=ctxOf(o);return FRK.reduce((t,f)=>t+LINES[f.v]*fdist(s,f.r),0);};
/* intercambio por pares de CRAFT: se intercambian las posiciones longitudinales de dos departamentos de igual
   franja (la distancia entre centroides se recalcula con las posiciones intercambiadas) */
function converge(s){const ids=[...s.o].filter(k=>!'ABJ'.includes(k));const pos={...cent(s.o)};const cost=p=>FL.reduce((t,r)=>{const[a,b]=ep(r,s);return t+r.tr*r.c*Math.abs(p[a]-p[b]);},0);
 let c0=cost(pos),h=[c0],sw=[];
 for(let it=0;it<10;it++){let best=null;for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=ids[i],b=ids[j];if(Math.abs(s.ar[a]-s.ar[b])>.15*Math.max(s.ar[a],s.ar[b]))continue;const p={...pos};[p[a],p[b]]=[p[b],p[a]];const c=cost(p);if(c<c0-1e-6&&(!best||c<best.c))best={p,c,a,b};}
  if(!best)break;Object.assign(pos,best.p);c0=best.c;h.push(c0);sw.push(best.a+'↔'+best.b);}
 const ord=[...s.o].sort((a,b)=>pos[a]-pos[b]).join('');return{hist:h,sw,final:ord};}

/* ---------- patines: 1,800 bloques/día de Producción a Curado ---------- */
function patinCalc(o){const d=dist(o,'H','G'),v=MODE.patin.v,trips=Math.ceil(P.blocks/P.cap),cyc=2*d/v+P.hand,sec=trips*cyc,util=sec/EFF(),need=Math.ceil(util-1e-9);
 return{d,v,trips,cyc,sec,util,need,perPat:trips/P.patines,secPat:sec/P.patines,maxBlocks:Math.floor(P.patines*EFF()/cyc)*P.cap,ok:need<=P.patines};}

/* ---------- transporte manual (Opción 1): carretillas operadas por 2 trabajadores ----------
   Supuestos (confirmar): carretilla típica de 6 bloques por viaje (6 × 13.2 kg = 79.2 kg) o de
   ≈80 kg de materia prima por viaje; carga y descarga 60 s por viaje; velocidad con carga 0.9 m/s.
   Materia prima por día ≈ masa de los bloques producidos: 1,800 × 13.2 kg = 23,760 kg. */
const MAN={capBl:6,capKg:80,workers:2,load:60,v:MODE.carretilla.v,kgDia:P.blocks*13.2};
function manualCalc(o){const dHG=dist(o,'H','G'),dIH=dist(o,'I','H');
 const tripsBl=Math.ceil(P.blocks/MAN.capBl),cycBl=2*dHG/MAN.v+MAN.load,tBl=tripsBl*cycBl;
 const tripsMP=Math.ceil(MAN.kgDia/MAN.capKg),cycMP=2*dIH/MAN.v+MAN.load,tMP=tripsMP*cycMP;
 const tot=tripsBl+tripsMP,sec=tBl+tMP;
 return{dHG,dIH,tripsBl,cycBl,tBl,tripsMP,cycMP,tMP,tot,sec,hh:sec*MAN.workers/3600,perHour:tot/P.hrs};}

/* ---------- costo del transporte por sistema (datos del proyecto) ----------
   Sueldo normal de un operario: $163,820.80/mes ÷ 20 operarios ÷ 26 días = $315.04/día
   (jornada de 7 h → $45.01/h). Automatizado: la maquinaria nueva se compra y se deprecia a 12 años
   (26 días/mes). Ejemplo: 2 bandas de 13 m + 1 montacargas. La apiladora no tiene cotización. */
const WAGE_DAY=163820.80/20/26, WAGE_H=WAGE_DAY/7;
const AUTO={belt:53254,fork:448456,beltsEx:2,forksEx:1};
AUTO.inv=AUTO.beltsEx*AUTO.belt+AUTO.forksEx*AUTO.fork;
AUTO.depDay=AUTO.inv/144/26;

/* ---------- 3 opciones fijas (sin aleatoriedad) ----------
   mv: recintos que cambian de departamento · da: ajuste de m² · set: cambios de nombre/área/cotas ·
   drop: recintos que desaparecen · geo: posición [x, y, w, h] del recinto dentro de su franja
   (o {x, y, w, h, inset:true} si se dibuja encima de otro) · libre: huecos sin uso [franja, x, y, w, h] */
const SC=[
 {id:1,name:'Opción 1',o:'ABCEDFGHIJ',tag:'Alternativa de distribución 1 · sistema manual',mv:{C2:'F'},da:{H1:-45,G1:45},
  geo:{C3:[0,0],C4:[7,0],C5:[13.25,0],C1:[0,5.5],D1:{x:14,y:20.5,inset:true},C2:[13.25,3.5],H1:[0,0,18,12],H2:{x:0,y:4.75,inset:true}},
  libre:[['C',8.5,0,4.75,5.5]],belt:[13,7,13],
  moves:['Sistema manual: materias primas y bloques se mueven con carretillas operadas por 2 trabajadores.','Producción reducida 45 m² (franja de 12.00 m) y curado ampliado 45 m² (franja de 27.00 m).','Almacén de EPP, pasillo y cuarto eléctrico pegados a la oficina; el estacionamiento de motos queda al final del bloque de apoyo, justo después de la oficina y junto al producto terminado.','Almacén de montacargas trasladado a la zona de transición, casi junto al área de curado (esquina superior derecha de la franja de 162 m²).','Laboratorio dentro del área de producto terminado, en la esquina superior derecha.','Cisterna de 3.00 × 2.50 m en la parte media del área de producción.','Las oficinas quedan igual que en las opciones 2 y 3, según el plano de AutoCAD.']},
 {id:2,name:'Opción 2',o:'ABCEFDGHIJ',tag:'Distribución semiautomática · flujo lineal',mv:{},belt:null,
  moves:['Se conserva el flujo lineal del proceso, de la entrada al fondo: estacionamiento, oficinas, motos, EPP | pasillo | montacargas | cuarto eléctrico, producto terminado, defectuoso con laboratorio y zona de control (162 m²), curado, producción con cisterna, materia prima y patio de maniobras.','Almacén de montacargas dividido justo a la mitad: el lado izquierdo es el almacén de montacargas (4.75 × 5.50 m) y el derecho el cuarto eléctrico (4.75 × 5.50 m), después del estacionamiento de motos.','Laboratorio sobre el almacén de producto defectuoso (4.00 × 3.50 m cada uno), pegado al área de curado.','Cisterna de 3.00 × 2.50 m en la parte media del área de producción.','Sistema semiautomático: 3 bandas transportadoras para la materia prima y patines hidráulicos para los bloques (1 persona, ≈1 t por viaje).','Vialidades laterales de 4.00 m a ambos costados.']},
 {id:3,name:'Opción 3',o:'ABCEDFGHIJ',tag:'Alternativa de distribución 3 · sistema automatizado',mv:{C2:'E'},uni:1,drop:['F2'],
  set:{E1:{n:'Producto terminado (ampliado)',a:508,c:'18.00×33.00',e:'120 tarimas; absorbe la antigua zona de transición de 162 m²'},F1:{a:72,c:'3.00×24.00',e:'Franja lateral derecha dentro del P.T.'}},
  geo:{E1:[0,0,18,33],C2:{x:13.25,y:27.5,inset:true},D1:{x:14,y:24,inset:true},F1:{x:15,y:0,w:3,h:24,inset:true}},
  libre:[['C',8.5,5.5,4.75,5.5]],belt:[17.5,17.5,17.5],
  moves:['Sistema automatizado: bandas transportadoras para la materia prima y apiladora automática hacia curado; los trabajadores solo supervisan.','Producto terminado ampliado: abarca todo el espacio que había entre el curado y el producto terminado (franja de 33.00 m).','Almacén de montacargas dentro del producto terminado, en la esquina superior derecha; el laboratorio justo debajo.','Producto defectuoso dentro del producto terminado, ocupando la franja derecha (3.00 × 24.00 m).','Materia prima sin divisiones (solo topes al fondo) y bandas transportadoras más largas (17.50 m) para que los trabajadores no recorran tanto.','Cuarto eléctrico en la franja de apoyo, con las medidas de la opción 2; cisterna en la parte media de producción.']}];
function arrange(s){s.ar={};s.rm={};s.stf={};[...IDS].forEach(k=>{s.ar[k]=0;s.rm[k]=[];s.stf[k]=[];});
 [...IDS].forEach(k=>DEP[k].r.forEach((r0,ri)=>{if(s.drop&&s.drop.includes(r0.code))return;let r={...r0};if(s.set&&s.set[r.code])Object.assign(r,s.set[r.code]);if(s.da&&s.da[r.code])r.a=r.a+s.da[r.code];
  if(k==='I'&&s.uni){if(ri)return;r={...r,a:333,n:'Materia prima unificada',c:'18.00×18.50',e:'Bahía única sin divisiones (topes al fondo) y 3 bandas largas de 17.50 m'};}
  const gv=(s.geo&&s.geo[r.code])||GEO[r.code];r.inset=!!(gv&&!Array.isArray(gv)&&gv.inset);const d=s.mv[r.code]||k;r.dk=d;s.rm[d].push(r);s.ar[d]+=r.a;}));
 [...IDS].forEach(k=>DEP[k].st.forEach(t=>s.stf[s.mv[t[2]]||k].push(t)));}
SC.forEach(s=>{arrange(s);layout(s);});

/* ================= CUADRÍCULA DEL PLANO (0.25 m): áreas físicas, centroides y adyacencias =================
   Se pinta cada franja: vialidades (4 m), fondo (zona de control o pasillos), recintos y recintos insertos.
   Con la cuadrícula se miden los m² reales de cada recinto, sus centroides (x, y) y los muros compartidos. */
const RS=.25;
const nodeOf=c=>!c||c==='VL'?null:c[0]==='A'?'A':c[0]==='B'?'B':c==='C4'?null:c[0]==='I'?'I':c[0]==='J'?'J':c;
const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
function raster(s){const nx=Math.round(26/RS),ny=Math.ceil(s.len/RS-1e-9),g=new Int16Array(nx*ny),R=[{code:'LIB'},{code:'VL'}];
 const paint=(x0,y0,w,h,id)=>{const i0=Math.max(0,Math.round(x0/RS)),i1=Math.min(nx,Math.round((x0+w)/RS)),j0=Math.max(0,Math.round(y0/RS)),j1=Math.min(ny,Math.round((y0+h)/RS));for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++)g[j*nx+i]=id;};
 s.bs.forEach(b=>{const J=b.k[0]==='J',x0=J?0:4;if(!J){paint(0,b.y,4,b.L,1);paint(22,b.y,4,b.L,1);}
  const rooms=[];b.k.forEach(k=>s.rm[k].forEach(r=>rooms.push(r)));const add=r=>{R.push(r);return R.length-1;};
  rooms.filter(r=>r.bg).forEach(r=>paint(x0,b.y,b.w,b.L,add(r)));
  rooms.filter(r=>!r.bg&&!r.inset).forEach(r=>paint(x0+r.gx,b.y+r.gy,r.gw,r.gh,add(r)));
  rooms.filter(r=>!r.bg&&r.inset).forEach(r=>paint(x0+r.gx,b.y+r.gy,r.gw,r.gh,add(r)));});
 const n=R.length,cnt=new Float64Array(n),sx=new Float64Array(n),sy=new Float64Array(n),A2=RS*RS;
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const id=g[j*nx+i];cnt[id]++;sx[id]+=(i+.5)*RS;sy[id]+=(j+.5)*RS;}
 const room={},node={},dept={};
 R.forEach((r,id)=>{if(id<2||!cnt[id])return;const a=cnt[id]*A2,o=room[r.code]||(room[r.code]={r,a:0,mx:0,my:0});o.a+=a;o.mx+=sx[id]*A2;o.my+=sy[id]*A2;
  const nd=nodeOf(r.code);if(nd){const q=node[nd]||(node[nd]={a:0,mx:0,my:0});q.a+=a;q.mx+=sx[id]*A2;q.my+=sy[id]*A2;}
  const dk=r.dk||r.code[0],q=dept[dk]||(dept[dk]={a:0,mx:0,my:0});q.a+=a;q.mx+=sx[id]*A2;q.my+=sy[id]*A2;});
 [room,node,dept].forEach(m=>Object.values(m).forEach(o=>{o.cx=o.mx/o.a;o.cy=o.my/o.a;}));
 const NID=R.map(r=>nodeOf(r.code)),adjL={};
 const link=(a,b)=>{if(a<2||b<2)return;const na=NID[a],nb=NID[b];if(!na||!nb||na===nb)return;const k=pk(na,nb);adjL[k]=(adjL[k]||0)+RS;};
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=g[j*nx+i];if(i+1<nx)link(a,g[j*nx+i+1]);if(j+1<ny)link(a,g[(j+1)*nx+i]);}
 /* componentes conexas de cada departamento (fragmentación de bandas) */
 const DID=R.map(r=>r.code&&r.code!=='VL'&&r.code!=='LIB'?r.code[0]:null),seen=new Uint8Array(nx*ny),comp={};
 for(let c=0;c<nx*ny;c++){const id=g[c];if(id<2||seen[c])continue;const d=DID[id];comp[d]=(comp[d]||0)+1;const st=[c];seen[c]=1;
  while(st.length){const q=st.pop(),i=q%nx,j=(q-i)/nx;[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].forEach(([u,v])=>{if(u<0||v<0||u>=nx||v>=ny)return;const w=v*nx+u;if(seen[w])return;const iw=g[w];if(iw<2||DID[iw]!==d)return;seen[w]=1;st.push(w);});}}
 const cy={},cxm={};Object.keys(dept).forEach(k=>{cy[k]=dept[k].cy;cxm[k]=dept[k].cx;});
 return{nx,ny,g,R,room,node,dept,adj:adjL,comp,cy,cx:cxm,libre:cnt[0]*A2,vial:cnt[1]*A2};}
SC.forEach(s=>{s.ras=raster(s);});

/* ================= TEMA 1 · SISTEMAS DE ECUACIONES LINEALES (Fase II, Sección 3 SLP) =================
   Cada función de la planta debe cumplir la inecuación de superficie mínima  A_asig ≥ A_req = Σ nᵢ·aᵢ
   (equipo, personas, tarimas, estantes, pasillos y holguras normativas). La holgura h = A_asig − A_req
   debe quedar entre 0 % y 12 % del requerimiento: menos de 0 viola la restricción; más de 12 % es
   espacio sobreasignado (desperdicio). Algunos renglones cambian con el sistema de transporte. */
const HOLG=.12;
const REQ={
 A:{n:'Frente y estacionamiento',rooms:['A1','A2','A3'],it:()=>[['Cajones de auto (2.50 × 5.00 m)',4,12.5],['Circulación y giro de autos (6.50 × 6.00 m)',1,39],['Caseta de vigilancia (2.50 × 3.50 m)',1,8.75],['Acceso peatonal (2.50 × 2.50 m)',1,6.25]]},
 B:{n:'Edificio principal',rooms:['B1','B2','B3','B4','B5','B6','B7','B8','B9','B10','B11'],it:()=>[['Puestos administrativos (10 m² por persona)',8,10],['Sanitarios, regaderas y vestidores (≈40 trabajadores)',1,42],['Recepción y salas de espera',1,55],['Casilleros (9 lockers y microondas)',1,24],['Circulación interna (20 %)',1,40.2]]},
 C1:{n:'Estacionamiento de motos',rooms:['C1'],it:()=>[['Cajones de moto (1.00 × 2.00 m)',33,2],['Pasillo de circulación (1.50 × 18 m)',1,27]]},
 C2:{n:'Almacén de montacargas',rooms:['C2'],it:()=>[['Montacargas con holgura perimetral (2.80 × 4.20 m)',2,11.76],['Estación de carga de baterías',1,1.48]]},
 C3:{n:'Almacén de EPP',rooms:['C3'],it:()=>[['Estanterías (2.00 × 0.60 m)',4,1.2],['Pasillos entre estanterías (2.00 × 1.20 m)',4,2.4],['Mostrador de entrega (3.00 × 1.50 m)',1,4.5],['Resguardo de juegos de EPP',27,.3],['Circulación',1,8]]},
 C4:{n:'Pasillo lateral',rooms:['C4'],it:()=>[['Pasillo lateral (1.50 × 5.50 m)',1,8.25]]},
 C5:{n:'Cuarto eléctrico',rooms:['C5'],it:()=>[['Tablero principal (recibe la acometida)',1,1.5],['Tableros derivados T1 oficinas · T2 zona media hasta curado · T3 producción y materia prima',3,.8],['Espacio de trabajo frontal NOM-001-SEDE (1.20 m) por tablero',4,3],['Circulación y acceso',1,8]]},
 D1:{n:'Laboratorio de calidad',rooms:['D1'],it:()=>[['Prensa hidráulica',1,1.5],['Báscula y mesa de ensayos',1,4],['Puestos de técnicos (4 m² c/u)',2,4]]},
 E1:{n:'Producto terminado',rooms:['E1'],it:()=>[['Tarimas de P.T. (1.20 × 1.00 m)',120,1.2],['Pasillos de montacargas (3.50 × 24 m)',3,84],['Etiquetado y preparación de pedidos',1,12],['Personal de almacén (4 m² c/u)',5,4]]},
 F1:{n:'Producto defectuoso',rooms:['F1'],it:()=>[['Tarimas de no conforme con holgura (2.20 × 2.00 m)',3,4.4]]},
 F2:{n:'Zona de control / transición',rooms:['F2'],it:()=>[['Buffer de inspección y liberación (2.20 × 2.00 m)',6,4.4],['Pasillo de montacargas (3.50 × 18 m)',1,63],['Cruce peatonal señalizado (1.20 × 18 m)',1,21.6],['Zona de espera señalizada',1,12]]},
 G1:{n:'Curado',rooms:['G1'],it:id=>{const b=[['Estantes de curado (6 días × 1,800 ÷ 75 bl)',144,1.2],['Pasillo central (4.00 × 24.50 m)',1,98],['Pasillos transversales (1.50 × 14 m)',2,21],['Circulación perimetral (1 m)',1,81],['Lonas y moldes',1,30]];if(id===3)b.push(['Línea de transferencia de la apiladora (1.50 × 18 m)',1,27]);return b;}},
 H:{n:'Producción (con cisterna)',rooms:['H1','H2'],it:id=>[['QT4-16 con zona de seguridad (6.00 × 6.00 m)',1,36],['Dosificación y mezcladora',1,21],['Llegada de bandas (0.80 × 6.00 m)',3,4.8],
   ...(id===1?[['Estacionamiento de carretillas',6,1.5],['Pasillo de carretillas (2.00 × 18 m)',1,36]]:id===3?[['Apiladora automática (4.00 × 6.00 m)',1,24],['Transportador de transferencia (1.00 × 8.00 m)',1,8],['Pasillo de mantenimiento (2.50 × 18 m)',1,45]]:[['Buffer de racks de salida (2.20 × 2.00 m)',4,4.4],['Pasillo de patín hidráulico (2.50 × 18 m)',1,45]]),
   ['Operarios (4 m² c/u)',4,4],['Cisterna (3.00 × 2.50 m)',1,7.5],['Refacciones y herramientas',1,12],['Tablas de producción de la QT4-16',1,20],['Circulación perimetral (1 m)',1,61]]},
 I:{n:'Materia prima',rooms:['I1','I2','I3'],it:id=>[['Pilas de acopio, 3 semanas (212.5 m³ ÷ 1.50 m de altura)',1,141.7],['Descarga de volteo (3.50 × 6.00 m)',3,21],
   ...(id===1?[['Pasillos de carretilla (1.50 × 18.50 m)',3,27.75]]:id===3?[['Bandas largas en bahía (0.80 × 18 m)',3,14.4]]:[['Bandas en bahía (0.80 × 13 m)',3,10.4]]),['Pasillo de carga (3.00 × 18 m)',1,54],['Operarios (4 m² c/u)',6,4]]},
 J:{n:'Patio de maniobras',rooms:['J1'],it:()=>[['Círculo de giro del camión (r = 7.50 m)',1,176.71],['Andenes de carga (8.00 × 3.50 m)',2,28],['Volteo de agregados (8.00 × 3.00 m)',1,24],['Circulación de salida (26 × 8 m)',1,208],['Pasillo peatonal (26 × 1.20 m)',1,31.2]]}};
const REQK=Object.keys(REQ);
const reqItems=(k,id)=>REQ[k].it(id);
const reqOf=(k,id)=>reqItems(k,id).reduce((t,[,q,u])=>t+q*u,0);
function eqModel(s){const rows=REQK.map(k=>{const req=reqOf(k,s.id),asg=REQ[k].rooms.reduce((t,c)=>t+(s.ras.room[c]?s.ras.room[c].a:0),0),h=asg-req,pc=req?h/req:0,st=h<-.5?'bad':pc>HOLG?'over':'ok';return{k,n:REQ[k].n,req,asg,h,pc,st};});
 const ok=rows.filter(r=>r.st==='ok').length,bad=rows.filter(r=>r.st==='bad').length,over=rows.filter(r=>r.st==='over').length;
 return{rows,ok,bad,over,def:rows.reduce((t,r)=>t+(r.h<0?-r.h:0),0),waste:rows.reduce((t,r)=>t+(r.pc>HOLG?r.h-HOLG*r.req:0),0),idx:ok/rows.length};}
/* sistema lineal de franjas: 18·xₖ = Aₖ (nave central) y 26·x_J = A_J; Σ xₖ = 141.50 m */
function bandSys(s){return s.bs.map(b=>({k:b.k,a:b.L*b.w,w:b.w,x:b.L,name:b.k.map(k=>DEP[k].n).join(' + ')}));}
const CAPEQ=()=>[
 ['Volumen de producción',M(String.raw`N=\left(\left[\dfrac{T_d-T_c}{T_b}\right]+1\right)\cdot m`,'N = ([(T_d − T_c) ÷ T_b] + 1) · m'),M(String.raw`\left(\left[\dfrac{420-7.15}{1.15}\right]+1\right)\cdot 5`,'([(420 − 7.15) ÷ 1.15] + 1) · 5'),fm(P.blocks,0)+' bl/día','Ritmo que deben sostener producción, curado y transporte'],
 ['Viajes de patín (Producción → Curado)',M(String.raw`n=\left\lceil\dfrac{N}{q}\right\rceil`,'n = ⌈N ÷ q⌉'),M(String.raw`\left\lceil\dfrac{${tn(P.blocks,0)}}{${P.cap}}\right\rceil`,`⌈${fm(P.blocks,0)} ÷ ${P.cap}⌉`),Math.ceil(P.blocks/P.cap)+' viajes/día','Buffer de racks y pasillo de patín en producción'],
 ['Estantes de curado',M(String.raw`E=\dfrac{N\cdot d}{q}`,'E = N · d ÷ q'),M(String.raw`\dfrac{1{,}800\cdot 6}{75}`,'1,800 · 6 ÷ 75'),'144 estantes','Superficie mínima del curado (144 × 1.20 m²)'],
 ['Cargas unitarias de P.T.',M(String.raw`T=\dfrac{N}{100}`,'T = N ÷ 100'),M(String.raw`\dfrac{1{,}800}{100}`,'1,800 ÷ 100'),'18 tarimas/día','120 tarimas = 6.7 días de inventario'],
 ['Acopio de materia prima',M(String.raw`V=3\cdot 70.83\ \text{m}^3`,'V = 3 · 70.83 m³'),'3 semanas de consumo','212.5 m³','Pilas de 1.50 m → 141.7 m² en las bahías'],
 ['Volumen de la cisterna',M(String.raw`V=l\cdot a\cdot p`,'V = l · a · p'),M(String.raw`3.00\cdot 2.50\cdot 2.20`,'3.00 · 2.50 · 2.20'),'16.5 m³ = 16,500 L','Autonomía 16,500 ÷ 540 L/día ≈ 30 días de agua de mezclado; ocupa 7.5 m² en producción'],
 ['Distribución eléctrica',M(String.raw`TP\rightarrow T_1+T_2+T_3`,'TP → T1 + T2 + T3'),'tablero principal en el cuarto eléctrico','4 tableros','T1 oficinas (A, B) · T2 zona media hasta curado (C, E, F, D, G) · T3 producción y materia prima (H, I)'],
 ['Ancho de vialidad lateral',M(String.raw`b\geq b_{\text{camión}}+2\cdot 0.85\ \text{m}`,'b ≥ b_camión + 2 · 0.85 m'),M('2.30+1.70','2.30 + 1.70'),'4.00 m','Dos caminos de 4.00 m a los costados'],
 ['Ancho del predio',M(String.raw`B=18+2\cdot 4`,'B = 18 + 2 · 4'),'nave central + vialidades','26.00 m','Ancho fijo de las franjas'],
 ['Largo del predio',M(String.raw`\sum_k x_k=141.50\ \text{m}`,'Σ xₖ = 141.50 m'),'suma de franjas','141.50 m','Restricción de igualdad del sistema lineal'],
 ['Superficie del predio',M(String.raw`S=26\cdot 141.50`,'S = 26 · 141.50'),'—','3,679 m²','Total disponible para las 10 áreas y vialidades']];

/* ================= TEMA 2 · TEORÍA DE GRAFOS (flujo de materiales) =================
   Vértices: 15 recintos funcionales. Aristas: flujos del SHA (t/día, hoja de ruta R01–R10),
   flujos peatonales y relaciones de cercanía (A, E, I, O) y de rechazo (X) entre recintos. */
const GN={A:'Frente y estacionamiento',B:'Edificio principal',C1:'Estac. de motos',C2:'Almacén de montacargas',C3:'Almacén de EPP',C5:'Cuarto eléctrico',D1:'Laboratorio',E1:'Producto terminado',F1:'Producto defectuoso',F2:'Zona de control',G1:'Curado',H1:'Producción QT4-16',H2:'Cisterna',I:'Materia prima',J:'Patio de maniobras'};
const GNK=Object.keys(GN);
const gcol=n=>DEP[n[0]].c;
const GSHA=[['J','I',18.216,'Camiones de agregados (llegada)'],['I','H1',18.216,'Bandas 13+13+7 m (R01–R03)'],['H2','H1',.54,'Agua de mezclado (R04)'],['H1','G1',23.76,'Bloques frescos en patín (R06)'],['G1','D1',.132,'Muestras a laboratorio (R07)'],['G1','F2',23.76,'Bloques curados a control (R08–R09)'],['F2','F1',.475,'No conforme (≈2 %, estimado)'],['F2','E1',23.285,'Bloques liberados a P.T. (R09)'],['E1','J',23.285,'Despacho a muelle (R10)']];
const GPED=[['A','B',100,'Personal y visitas'],['C1','B',40,'Personal que llega en moto a casilleros'],['G1','D1',12,'Técnico con muestras de curado (R07)'],['D1','F1',4,'Dictamen de rechazo']];
const GREL=[['A','B','E','Personal y visitas'],['B','C1','E','Personal que llega en moto'],['C2','C5','I','Carga de baterías'],['C2','E1','E','Servicio de montacargas a P.T.'],['B','C3','O','Entrega de EPP al personal'],['D1','F1','E','Dictamen de rechazo'],['D1','G1','E','Muestras de curado (R07)'],['D1','E1','I','Liberación de lotes'],['E1','F2','A','Pallets liberados'],['F2','G1','A','Pallets curados'],['F1','F2','I','Separación del rechazo'],['G1','H1','A','Bloques frescos (patín)'],['H1','H2','A','Agua de mezclado'],['H1','I','A','Bandas de materia prima'],['I','J','E','Descarga de agregados'],
 ['C1','E1','X','Peatones junto a montacargas'],['C1','J','X','Motos junto a camiones'],['C2','F2','X','Equipo estacionado en el corredor de tránsito'],['D1','H1','X','Vibración de la QT4-16'],['E1','F1','X','No mezclar no conforme con P.T.'],['F1','J','X','No despachar no conforme'],['B','H1','X','Ruido, polvo y vibración']];
const GW={A:4,E:3,I:2,O:1,U:0,X:-4};
/* árbol de expansión máximo (Kruskal): estructura planar mínima que conecta los 15 recintos
   conservando los flujos y relaciones de mayor peso */
function kruskal(){const W={};const addw=(a,b,w,t)=>{const k=pk(a,b);if(!W[k])W[k]={a,b,w:0,t:[]};W[k].w+=w;W[k].t.push(t);};
 GSHA.forEach(([a,b,f,t])=>addw(a,b,f,t+' ('+fm(f,3)+' t/día)'));GREL.filter(r=>r[2]!=='X').forEach(([a,b,l,t])=>addw(a,b,GW[l],'Relación '+l+': '+t));
 const E=Object.values(W).sort((x,y)=>y.w-x.w),par={};GNK.forEach(n=>par[n]=n);const f=x=>par[x]===x?x:(par[x]=f(par[x]));const T=[];
 E.forEach(e=>{const ra=f(e.a),rb=f(e.b);if(ra!==rb){par[ra]=rb;T.push(e);}});return{E,T};}
const MST=kruskal();
function graphModel(s){const ras=s.ras,has=n=>!!ras.node[n],A=(a,b)=>(ras.adj[pk(a,b)]||0)>=1;
 const edges=Object.entries(ras.adj).filter(([,l])=>l>=1).map(([k,l])=>{const[a,b]=k.split('|');return{a,b,l};});
 const V=GNK.filter(has).length,E=edges.length;
 /* contracción: si un recinto no existe (zona de control en la opción 3) su flujo pasa directo al vecino */
 const cn=n=>has(n)?n:(n==='F2'?'E1':n);
 const rel=GREL.map(([a,b,l,t])=>{const ex=has(a)&&has(b),ad=ex&&A(a,b);return{a,b,l,t,ex,ad,pts:ad?GW[l]:0};});
 const smax=GREL.reduce((t,r)=>t+Math.max(0,GW[r[2]]),0),S=rel.reduce((t,r)=>t+r.pts,0);
 const xv=rel.filter(r=>r.l==='X'&&r.ad);
 const ped=GPED.map(([a,b,p,t])=>({a,b,p,t,ad:has(a)&&has(b)&&A(a,b)}));
 const sha=GSHA.map(([a,b,f,t])=>{const ca=cn(a),cb=cn(b);return{a,b,f,t,ca,cb,self:ca===cb,ad:ca===cb||A(ca,cb)};});
 const ftot=sha.reduce((t,e)=>t+e.f,0),fad=sha.reduce((t,e)=>t+(e.ad?e.f:0),0);
 const tree=MST.T.map(e=>({...e,ad:has(e.a)&&has(e.b)&&A(e.a,e.b)}));
 const cr=ped.filter(p=>!p.ad).length+xv.length;
 return{V,E,F:E-V+2,planar:E<=3*V-6,edges,rel,S,smax,eff:S/smax,xv,ped,sha,cov:fad/ftot,tree,tcov:tree.filter(e=>e.ad).length/tree.length,cr,missing:GNK.filter(n=>!has(n))};}

/* ================= TEMA 6 · MCRAFT (bandas rectangulares discretizadas) =================
   La nave se discretiza en celdas de 0.25 m (16 celdas por m²) dentro de bandas de ancho fijo:
   18.00 m de nave central + 4.00 m de vialidad a cada lado (26.00 m en el patio de maniobras).
   Z = Σ viajes · costo unitario · (|Δx| + |Δy|) entre centroides reales de cada departamento. */
const ptXY=(s,r,end)=>{const[a,b]=ep(r,s),k=end?b:a;if(end===0&&r.ra&&s.ras.room[r.ra]){const q=s.ras.room[r.ra];return[q.cx,q.cy];}return[s.ras.cx[k],s.ras.cy[k]];};
function mcraftModel(s){const rows=FL.map(r=>{const[x1,y1]=ptXY(s,r,0),[x2,y2]=ptXY(s,r,1),dx=Math.abs(x1-x2),dy=Math.abs(y1-y2),d=dx+dy;return{r,dx,dy,d,z:r.tr*r.c*d};});
 const Z=rows.reduce((t,q)=>t+q.z,0);
 const fragN=Object.entries(s.ras.comp).reduce((t,[,c])=>t+c-1,0);
 /* intrusión: m² de un recinto que ocupa otro departamento dentro de su banda */
 const intr=[];Object.values(s.ras.room).forEach(o=>{const r=o.r;if(r.bg==='none')return;const dec=r.bg?r.a:r.a,phys=o.a;if(!r.inset&&dec-phys>2)intr.push({code:r.code,n:r.n,m2:dec-phys});});
 const ins=[];[...IDS].forEach(k=>s.rm[k].forEach(r=>{if(r.inset&&r.code[0]!==hostDept(s,r))ins.push(r);}));
 return{rows,Z,fragN,intr,intrM2:intr.reduce((t,i)=>t+i.m2,0),ins,cells:Math.round((s.len*18+20*8)/1)};}
function hostDept(s,r){const b=s.bs.find(b=>b.k.some(k=>s.rm[k].includes(r)));if(!b)return r.code[0];const host=b.k.flatMap(k=>s.rm[k]).find(q=>!q.inset&&!q.bg&&q!==r&&r.gx>=q.gx-1e-6&&r.gy>=q.gy-1e-6&&r.gx+r.gw<=q.gx+q.gw+1e-6&&r.gy+r.gh<=q.gy+q.gh+1e-6);return host?host.code[0]:r.code[0];}
/* barrido MCRAFT: cada departamento ocupa un tramo contiguo de la banda de 18 m (J: 26 m), en el orden del vector */
function sweep(seq,ar){let y=0;const c={};[...seq].forEach(k=>{const L=ar[k]/(k==='J'?26:18);c[k]=y+L/2;y+=L;});return c;}
const zSweep=(seq,s)=>{const c=sweep(seq,s.ar);return FL.reduce((t,r)=>{const[a,b]=ep(r,s);return t+r.tr*r.c*Math.abs(c[a]-c[b]);},0);};
function mcImprove(s){let seq=[...s.o],z0=zSweep(seq.join(''),s);const tried=[];let best=null;
 for(let i=2;i<=8;i++)for(let j=i+1;j<=8;j++){const t=[...seq];[t[i],t[j]]=[t[j],t[i]];const z=zSweep(t.join(''),s);tried.push({p:seq[i]+'↔'+seq[j],z,dz:z-z0});if(z<z0-1e-6&&(!best||z<best.z))best={t:t.join(''),z,p:seq[i]+'↔'+seq[j]};}
 tried.sort((a,b)=>a.dz-b.dz);return{z0,best,tried};}

/* ================= MÉTRICAS ================= */
const dayCost=s=>s.id===1?s.man.hh*WAGE_H:s.id===2?s.pat.sec/3600*WAGE_H:AUTO.depDay+WAGE_DAY;
function metrics(){SC.forEach(s=>{FORCE=s;s.bs=bandsOf(s.o);s.al=scoreW(s.o,W_ALDEP);s.alE=s.al/maxW(W_ALDEP);s.co=scoreW(s.o,W_CORE);s.coE=s.co/maxW(W_CORE);s.cost=craftCost(s.o);s.cv=converge(s);s.tr=transport(s.o);s.pat=patinCalc(s.o);s.man=manualCalc(s.o);s.len=s.bs.reduce((t,b)=>t+b.L,0);
 s.eq=eqModel(s);s.gr=graphModel(s);s.mc=mcraftModel(s);s.mi=mcImprove(s);s.dc=dayCost(s);FORCE=null;});}
function coreOrder(){const t={};[...IDS].forEach(k=>t[k]=tcr(k));let rest=[...IDS].sort((a,b)=>t[b]-t[a]||a.localeCompare(b));const seq=[{k:rest.shift(),why:'Mayor TCR'}];
 while(rest.length){let best=null;rest.forEach(k=>{const m=Math.max(...seq.map(p=>W_CORE[rel(k,p.k)])),sm=seq.reduce((s,p)=>s+W_CORE[rel(k,p.k)],0),sc=[m,sm,t[k]];
  if(!best||sc[0]>best.sc[0]||(sc[0]===best.sc[0]&&(sc[1]>best.sc[1]||(sc[1]===best.sc[1]&&sc[2]>best.sc[2]))))best={k,sc};});
  const bp=seq.reduce((a,p)=>W_CORE[rel(best.k,p.k)]>W_CORE[rel(best.k,a.k)]?p:a,seq[0]);seq.push({k:best.k,why:`Relación ${rel(best.k,bp.k)} con ${bp.k}`});rest=rest.filter(k=>k!==best.k);}
 return{t,seq};}
function evaluation(){const mn=a=>Math.min(...a),mx=a=>Math.max(...a),vow=r=>r>=.95?'A':r>=.85?'E':r>=.7?'I':r>=.5?'O':'U';
 const iso=SC.map(s=>dist(s.o,'B','H'));
 const rows=[['Factibilidad de espacios (ecuaciones lineales)',9,SC.map(s=>vow(s.eq.idx/mx(SC.map(x=>x.eq.idx))))],['Topología de flujos (teoría de grafos)',8,SC.map(s=>vow(s.gr.eff/mx(SC.map(x=>x.gr.eff))))],
  ['Relaciones (CORELAP)',6,SC.map(s=>vow(s.coE/mx(SC.map(x=>x.coE))))],['Cercanías (ALDEP)',8,SC.map(s=>vow(s.alE/mx(SC.map(x=>x.alE))))],['Costo de flujo (CRAFT)',10,SC.map(s=>vow(mn(SC.map(x=>x.cost))/s.cost))],['Costo rectilíneo por bandas (MCRAFT)',9,SC.map(s=>vow(mn(SC.map(x=>x.mc.Z))/s.mc.Z))],
  ['Trabajo de transporte',8,SC.map(s=>vow(mn(SC.map(x=>x.tr))/s.tr))],['Equilibrio inversión–esfuerzo del transporte',9,SC.map(s=>vow(mn(SC.map(x=>x.dc))/s.dc))],['Holgura de patines',7,SC.map(s=>vow(mn(SC.map(x=>x.pat.util))/s.pat.util))],['Aislamiento Admin↔Producción',6,SC.map((s,i)=>vow(iso[i]/mx(iso)))],['Espacio de maniobra en producción',8,SC.map(s=>vow(s.ar.H/mx(SC.map(x=>x.ar.H))))]];
 const tot=SC.map((s,i)=>rows.reduce((t,r)=>t+r[1]*VAL[r[2][i]],0));return{rows,tot,max:rows.reduce((t,r)=>t+r[1]*4,0)};}
function recalc(){calc0();metrics();}
calc0();SC.forEach(s=>{s.o=Object.assign(new String(s.o),{cx:s});});metrics();

/* ================= GRÁFICAS Y TABLAS ================= */
if(window.Chart){Chart.defaults.animation=false;Chart.defaults.color='#1f2937';Chart.defaults.font.size=11;}
const CHS={};
const OPC=['#1f2937','#6b7280','#9ca3af'];
function chart(id,cfg,w=420,h=260){const cv=document.getElementById(id);if(!cv||!window.Chart)return;if(CHS[id])CHS[id].destroy();cv.width=w;cv.height=h;cfg.options=Object.assign({responsive:false,animation:false,plugins:{legend:{display:false}}},cfg.options||{});CHS[id]=new Chart(cv,cfg);}
const bar=(id,title,vals,unit)=>chart(id,{type:'bar',data:{labels:SC.map(s=>s.name),datasets:[{data:vals,backgroundColor:OPC}]},options:{plugins:{legend:{display:false},title:{display:true,text:title+(unit?' ('+unit+')':'')}}}});
/* barras agrupadas (varias series) */
const gbar=(id,title,labels,sets,w=860,h=340,yt='')=>chart(id,{type:'bar',data:{labels,datasets:sets.map(d=>({label:d.l,data:d.v,backgroundColor:d.c,borderColor:'#111827',borderWidth:d.b||0}))},options:{plugins:{legend:{display:true,position:'bottom'},title:{display:true,text:title}},scales:{x:{ticks:{autoSkip:false,maxRotation:60,minRotation:35,font:{size:10}}},y:{title:{display:!!yt,text:yt}}}}},w,h);
/* tablas estandarizadas: encabezado fijo, primera columna a la izquierda, números a la derecha, fila de totales resaltada */
const isNumTxt=s=>/\d/.test(s)&&/^[\s$+\-−]*\d[\d.,]*\s*(%|m²|m³|m|s|h|pts|bl|t|L|MXN\/día)?\s*$/.test(s);
const isTotTxt=s=>/^\s*(TOTAL|Σ|Z total)/i.test(s);
/* alineación por columna (igual en pantalla, PDF y Word): 1.ª columna a la izquierda; columna numérica a la derecha;
   columna con textos largos (la mayoría) a la izquierda; el resto centrado */
const colAlign=(rows,txt)=>{const n=Math.max(0,...rows.map(r=>r.length));return Array.from({length:n},(_,i)=>{if(i===0)return'left';const v=rows.filter(r=>!isTotTxt(txt(r[0]))).map(r=>txt(r[i]).trim()).filter(p=>p&&p!=='—');return v.length&&v.every(isNumTxt)?'right':v.filter(p=>p.length>22).length*2>v.length?'left':'center';});};
const T=(h,rows)=>{const al=colAlign(rows,c=>strip(c));return'<div class="scroll tbl"><table><thead><tr>'+h.map(x=>`<th>${x}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>`<tr${isTotTxt(strip(r[0]))?' class="tot"':''}>`+r.map((c,i)=>{const k=i===0?'c0':al[i]==='right'?'n':al[i]==='left'?'l':'';return`<td${k?` class="${k}"`:''}>${c}</td>`;}).join('')+'</tr>').join('')+'</tbody></table></div>';};
const ot=s=>`${s.name} · ${[...s.o].join('-')}`;
const dn=k=>`${k} ${DEP[k].n}`;
const ltr=l=>`<b style="color:${VC[l]}">${l}</b>`;
const cv_=(id,w=420,h=260)=>`<div class="scroll"><canvas id="${id}" width="${w}" height="${h}"></canvas></div>`;
const stc=st=>st==='bad'?'<b class="bad">✘ Violación</b>':st==='over'?'<b class="over">⚠ Sobreasignada</b>':'<b class="ok">✔ Cumple</b>';
const yn=b=>b?'<b class="ok">✔</b>':'<b class="bad">✘</b>';
const strip=v=>String(v??'').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&');

/* ---------- Diagrama de relaciones de actividades (SLP): A=4 líneas, E=3, I=2, O=1, X=zigzag ---------- */
function drawARD(cv,s){const W=cv.width=380,H=cv.height=380,x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);const pos={};
 [...s.o].forEach((k,i)=>{const a=-Math.PI/2+i*2*Math.PI/10;pos[k]=[W/2+Math.cos(a)*145,H/2+Math.sin(a)*145];});
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const a=IDS[i],b=IDS[j],l=rel(a,b);if(l==='U')continue;const [x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy),nx=-dy/n,ny=dx/n;x.strokeStyle=VC[l];x.lineWidth=1.6;
  if(l==='X'){x.beginPath();x.moveTo(x1,y1);for(let t=1;t<=14;t++){const q=t/14,o=t%2?6:-6;x.lineTo(x1+dx*q+nx*o,y1+dy*q+ny*o);}x.stroke();continue;}
  const m=LINES[l];for(let q=0;q<m;q++){const o=(q-(m-1)/2)*4;x.beginPath();x.moveTo(x1+nx*o,y1+ny*o);x.lineTo(x2+nx*o,y2+ny*o);x.stroke();}}
 [...s.o].forEach(k=>{const [px,py]=pos[k];x.fillStyle=DEP[k].c;x.strokeStyle='#1f2937';x.lineWidth=2;x.beginPath();x.arc(px,py,17,0,7);x.fill();x.stroke();x.fillStyle='#1f2937';x.font='bold 14px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(k,px,py);});
 x.font='11px sans-serif';x.textAlign='left';x.fillStyle='#1f2937';x.fillText(ot(s),8,14);}

/* ---------- recorrido de recintos en coordenadas absolutas del predio (x: 0–26, y: desde la entrada) ---------- */
function eachRoom(s,fn){s.bs.forEach(b=>{const x0=b.k[0]==='J'?0:4;const rooms=[];b.k.forEach(k=>s.rm[k].forEach(r=>rooms.push(r)));
 rooms.filter(r=>r.bg).forEach(r=>fn(r,x0,b.y,b.w,b.L,b));rooms.filter(r=>!r.bg&&!r.inset).forEach(r=>fn(r,x0+r.gx,b.y+r.gy,r.gw,r.gh,b));rooms.filter(r=>!r.bg&&r.inset).forEach(r=>fn(r,x0+r.gx,b.y+r.gy,r.gw,r.gh,b));});}

/* ---------- PLANO VERTICAL: entrada abajo, 141.50 m hacia el fondo ----------
   Decoración según los planos de AutoCAD: vialidades laterales (4 m), rejilla de estiba en producto
   terminado, 6 bloques de estantes en curado, QT4-16, cisterna, bandas en producción y materia prima,
   topes al fondo de la materia prima unificada (opción 3) y rampa en el patio de maniobras. */
function drawPlan(cv,s,S=12,mini=false){const M=mini?8:64,top=mini?22:56,bot=mini?20:60,bs=s.bs,LT=bs.reduce((t,b)=>t+b.L,0),W=Math.round(26*S+M*2),H=Math.round(LT*S+top+bot);
 cv.width=W;cv.height=H;const x=cv.getContext('2d'),Y=y=>H-bot-y*S,X=m=>M+m*S;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1f2937';
 x.font=`bold ${mini?10:14}px sans-serif`;x.fillText(`ALPHA BLOCKS · ${s.name}`+(mini?'':` · ${s.tag}`),W/2,mini?10:20);if(!mini){x.font='11px sans-serif';x.fillText(`Predio 26.00 m × 141.50 m · orden (de la entrada al fondo): ${[...s.o].join(' → ')}`,W/2,40);}
 const box=(r,px,py,pw,ph)=>{x.fillStyle=DEP[r.code[0]].c;x.fillRect(px,py,pw,ph);x.strokeStyle='#222';x.lineWidth=mini?.6:1.2;x.strokeRect(px,py,pw,ph);
  if(!mini){x.fillStyle='#1f2937';const big=pw>96&&ph>56,mid=pw>40&&ph>30;x.font='bold 11px sans-serif';x.fillText(r.code,px+pw/2,py+ph/2-(big?12:mid?7:0));if(big){x.font='9px sans-serif';const mc=Math.floor((pw-8)/4.8);x.fillText(r.n.length>mc?r.n.slice(0,mc-1)+'…':r.n,px+pw/2,py+ph/2);}if(mid){x.font='9px sans-serif';x.fillText(fm(r.a)+' m²',px+pw/2,py+ph/2+(big?12:7));}}
  else if(pw>14&&ph>10){x.fillStyle='#1f2937';x.font='8px sans-serif';x.fillText(r.code[0],px+pw/2,py+ph/2);}};
 bs.forEach(b=>{const j=b.k[0]==='J',x0=j?0:4;
  if(!j){x.fillStyle='#d9dde3';x.fillRect(X(0),Y(b.y+b.L),4*S,b.L*S);x.fillRect(X(22),Y(b.y+b.L),4*S,b.L*S);}
  const rooms=[];b.k.forEach(k=>s.rm[k].forEach(r=>rooms.push({...r,k})));
  const bg=rooms.find(r=>r.bg==='fill');
  if(bg){x.fillStyle=DEP[bg.code[0]].c;x.fillRect(X(x0),Y(b.y+b.L),b.w*S,b.L*S);}
  /* pasillos interiores (B12): se pintan con el color del departamento, sin franja blanca entre recintos */
  rooms.filter(r=>r.bg==='none').forEach(r=>{x.fillStyle=DEP[r.code[0]].c;x.fillRect(X(x0),Y(b.y+b.L),b.w*S,b.L*S);});
  rooms.filter(r=>!r.bg&&!r.inset).forEach(r=>box(r,X(x0+r.gx),Y(b.y+r.gy+r.gh),r.gw*S,r.gh*S));
  if(!mini){
   /* huecos sin uso dentro de la franja */
   (s.libre||[]).filter(l=>b.k.includes(l[0])).forEach(([,lx,ly,lw,lh])=>{const px=X(x0+lx),py=Y(b.y+ly+lh),pw=lw*S,ph=lh*S;x.fillStyle='#f3f4f6';x.fillRect(px,py,pw,ph);x.save();x.beginPath();x.rect(px,py,pw,ph);x.clip();x.strokeStyle='#9ca3af';x.lineWidth=1;for(let q=-ph;q<pw;q+=8){x.beginPath();x.moveTo(px+q,py+ph);x.lineTo(px+q+ph,py);x.stroke();}x.restore();x.strokeStyle='#6b7280';x.strokeRect(px,py,pw,ph);x.fillStyle='#374151';x.font='bold 9px sans-serif';x.fillText('LIBRE',px+pw/2,py+ph/2-6);x.font='8px sans-serif';x.fillText(fm(lw*lh)+' m²',px+pw/2,py+ph/2+6);});
   const e1=rooms.find(r=>r.code==='E1');
   if(e1){ /* patio de estiba con rejilla en producto terminado */
    const gx0=X(x0+0.1),gy0=Y(b.y+e1.gy+17.5),gw=(rooms.some(r=>r.code==='F1'&&r.inset)?14.8:17.8)*S,gh=11*S;
    x.strokeStyle='#6b7280';x.lineWidth=1;x.setLineDash([4,3]);x.strokeRect(gx0,gy0,gw,gh);
    for(let i=1;i<4;i++){x.beginPath();x.moveTo(gx0+gw*i/4,gy0);x.lineTo(gx0+gw*i/4,gy0+gh);x.stroke();}
    for(let i=1;i<3;i++){x.beginPath();x.moveTo(gx0,gy0+gh*i/3);x.lineTo(gx0+gw,gy0+gh*i/3);x.stroke();}
    x.setLineDash([]);}
   if(b.k.includes('G')){ /* 6 bloques de estiba en curado (7 + 4 + 7 m) */
    const y0=0.75,y1=b.L-0.75,rh=(y1-y0-0.5)/2;
    for(let ri=0;ri<2;ri++)for(let ci=0;ci<3;ci++){
     const rx=X(x0+0.5+ci*5.92),ry=Y(b.y+y0+ri*(rh+0.5)+rh),rw=5.5*S,rh2=rh*S;
     x.strokeStyle='#6b7280';x.lineWidth=1;x.setLineDash([4,3]);x.strokeRect(rx,ry,rw,rh2);x.setLineDash([]);}}
   if(b.k.includes('H')){ /* máquina QT4-16 y 3 bandas hacia las tolvas */
    const mx=X(x0+7.5),my=Y(b.y+5.25+3),mw=3*S,mh=3*S;
    x.fillStyle='#f8fafc';x.fillRect(mx,my,mw,mh);x.strokeStyle='#1f2937';x.lineWidth=1.2;x.strokeRect(mx,my,mw,mh);
    x.fillStyle='#1f2937';x.font='bold 9px sans-serif';x.fillText('QT4-16',mx+mw/2,my+mh/2);
    x.strokeStyle='#2563eb';x.lineWidth=1.6;[3,9,15].forEach(xx=>{x.beginPath();x.moveTo(mx+mw/2,my);x.lineTo(X(x0+xx),Y(b.y+b.L));x.stroke();});}
   if(b.k.includes('I')&&s.belt){ /* bandas dentro de las bahías (solo si la opción las prolonga) y topes al fondo (opción 3) */
    const lens=s.belt;x.strokeStyle='#2563eb';x.lineWidth=2.2;
    [3,9,15].forEach((xx,i)=>{const L=Math.min(lens[i],b.L-.5);x.beginPath();x.moveTo(X(x0+xx),Y(b.y));x.lineTo(X(x0+xx),Y(b.y+L));x.stroke();x.fillStyle='#2563eb';x.beginPath();const ay=Y(b.y);x.moveTo(X(x0+xx),ay+1);x.lineTo(X(x0+xx)-4,ay-7);x.lineTo(X(x0+xx)+4,ay-7);x.fill();
     x.save();x.translate(X(x0+xx)+8,Y(b.y+L/2));x.rotate(-Math.PI/2);x.fillStyle='#1e3a8a';x.font='8px sans-serif';x.fillText('Banda '+fm(lens[i],2)+' m',0,0);x.restore();});
    if(s.uni){x.strokeStyle='#111827';x.lineWidth=3;[6,12].forEach(xx=>{x.beginPath();x.moveTo(X(x0+xx),Y(b.y+b.L));x.lineTo(X(x0+xx),Y(b.y+b.L-3));x.stroke();});x.fillStyle='#111827';x.font='8px sans-serif';x.fillText('topes al fondo',X(x0+9),Y(b.y+b.L-3.8));}}
   if(j){ /* rampa del patio de maniobras */
    const rx=X(4.5),ry=Y(b.y+5),rw=5*S,rh=5*S;x.strokeStyle='#1f2937';x.lineWidth=1.2;x.strokeRect(rx,ry,rw,rh);x.fillStyle='#1f2937';x.font='9px sans-serif';x.fillText('Rampa ↑ sube',rx+rw/2,ry+rh/2);}
  }
  rooms.filter(r=>!r.bg&&r.inset).forEach(r=>box(r,X(x0+r.gx),Y(b.y+r.gy+r.gh),r.gw*S,r.gh*S));
  if(!mini&&bg){x.fillStyle='#1f2937';x.font='9px sans-serif';x.fillText('ZONA DE CONTROL / TRANSICIÓN',X(x0+10.5),Y(b.y+1));}
  x.strokeStyle='#1f2937';x.lineWidth=mini?1.2:2.5;x.strokeRect(X(0),Y(b.y+b.L),26*S,b.L*S);
  if(!mini){x.save();x.translate(M-16,Y(b.y+b.L/2));x.rotate(-Math.PI/2);x.fillStyle='#1f2937';x.font='bold 10px sans-serif';x.fillText(b.k.map(k=>DEP[k].n).join(' + ').slice(0,36),0,0);x.restore();
   x.font='9px sans-serif';x.textAlign='left';x.fillText(fm(b.L)+' m',X(26)+3,Y(b.y+b.L/2));x.textAlign='center';}});
 if(!mini){const lanes=bs.filter(b=>b.k[0]!=='J'),ly=lanes.reduce((t,b)=>t+b.L,0);
  x.save();x.translate(M+2*S,Y(ly/2));x.rotate(-Math.PI/2);x.fillStyle='#4b5563';x.font='9px sans-serif';x.fillText('CAMINO LATERAL 4.00 m · CIRCULACIÓN VEHICULAR Y LOGÍSTICA',0,0);x.restore();
  x.save();x.translate(M+24*S,Y(ly/2));x.rotate(-Math.PI/2);x.fillStyle='#4b5563';x.font='9px sans-serif';x.fillText('CAMINO LATERAL 4.00 m',0,0);x.restore();}
 const c=cent(s.o),gx=X(13);x.strokeStyle='#e11d48';x.lineWidth=mini?1.5:2.5;x.setLineDash([6,4]);x.beginPath();x.moveTo(gx,Y(c.H));x.lineTo(gx,Y(c.G));x.stroke();x.setLineDash([]);
 x.fillStyle='#e11d48';x.beginPath();const dir=c.G<c.H?1:-1,ay=Y(c.G);x.moveTo(gx,ay);x.lineTo(gx-5,ay+dir*9);x.lineTo(gx+5,ay+dir*9);x.fill();
 if(!mini){x.font='bold 10px sans-serif';x.fillText(`Patines H→G: ${fm(P.blocks,0)} bl/día`,gx,Y((c.H+c.G)/2)-8);
  x.fillStyle='#1f2937';x.font='bold 12px sans-serif';x.fillText('▲ ENTRADA',W/2,H-18);x.font='10px sans-serif';x.fillText('26.00 m',W/2,H-bot+14);}
 else{x.fillStyle='#1f2937';x.font='8px sans-serif';x.fillText('ENTRADA',W/2,H-8);}}
const roomRows=s=>{const r=[];s.bs.forEach(b=>b.k.forEach(k=>s.rm[k].forEach(q=>r.push([q.code,q.n,dn(k),fm(q.a),q.c,q.e]))));return r;};
const deptRows=s=>[...s.o].map((k,i)=>[k,DEP[k].n,fm(s.ar[k]),s.stf[k].length?s.stf[k].map(t=>t[1]+' '+t[0]).join('; '):'—',[s.o[i-1],s.o[i+1]].filter(Boolean).join(', ')]);

/* ---------- TEMA 2: grafo ponderado abstracto (flujos del SHA + peatonales + relaciones) ---------- */
const GPOS={A:[90,70],B:[220,60],C1:[330,40],C3:[200,190],C2:[470,70],C5:[600,50],E1:[470,190],F2:[580,300],F1:[650,210],D1:[640,410],G1:[520,420],H1:[350,470],H2:[250,530],I:[200,400],J:[100,270]};
function drawGraph(cv,hl){const W=cv.width=700,H=cv.height=580,x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';
 const tk=new Set((hl?MST.T:[]).map(e=>pk(e.a,e.b)));
 const line=(a,b,w,col,dash)=>{const[x1,y1]=GPOS[a],[x2,y2]=GPOS[b];x.strokeStyle=col;x.lineWidth=w;x.setLineDash(dash||[]);x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.setLineDash([]);};
 if(hl)MST.T.forEach(e=>line(e.a,e.b,14,'rgba(250,204,21,.55)'));
 GREL.filter(r=>r[2]!=='X').forEach(([a,b,l])=>line(a,b,1.2,VC[l],[3,3]));
 GREL.filter(r=>r[2]==='X').forEach(([a,b])=>{const[x1,y1]=GPOS[a],[x2,y2]=GPOS[b],dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy),nx=-dy/n,ny=dx/n;x.strokeStyle='rgba(120,53,15,.55)';x.lineWidth=1;x.beginPath();x.moveTo(x1,y1);for(let t=1;t<=16;t++){const q=t/16,o=t%2?4:-4;x.lineTo(x1+dx*q+nx*o,y1+dy*q+ny*o);}x.stroke();});
 GPED.forEach(([a,b])=>line(a,b,2,'#2563eb',[6,4]));
 GSHA.forEach(([a,b,f])=>{line(a,b,1.5+f/3,'#111827');const[x1,y1]=GPOS[a],[x2,y2]=GPOS[b],mx=(x1+x2)/2,my=(y1+y2)/2;x.fillStyle='#fff';x.fillRect(mx-20,my-8,40,16);x.fillStyle='#111827';x.font='bold 9px sans-serif';x.fillText(fm(f,f<1?2:1),mx,my);
  const ang=Math.atan2(y2-y1,x2-x1),tx=x2-Math.cos(ang)*24,ty=y2-Math.sin(ang)*24;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx-Math.cos(ang-.4)*10,ty-Math.sin(ang-.4)*10);x.lineTo(tx-Math.cos(ang+.4)*10,ty-Math.sin(ang+.4)*10);x.fill();});
 GNK.forEach(n=>{const[px,py]=GPOS[n];x.fillStyle=gcol(n);x.strokeStyle='#111827';x.lineWidth=2;x.beginPath();x.arc(px,py,20,0,7);x.fill();x.stroke();x.fillStyle='#111827';x.font='bold 11px sans-serif';x.fillText(n,px,py);x.font='9px sans-serif';x.fillText(GN[n],px,py+30);});
 x.textAlign='left';x.font='bold 12px sans-serif';x.fillText(hl?'ESTRUCTURA PLANAR MÍNIMA · árbol de expansión máximo (Kruskal)':'GRAFO PONDERADO G = (V, E) · flujos del SHA en t/día',10,14);
 x.font='9px sans-serif';[['#111827','Flujo de materiales (grosor ∝ t/día)',[]],['#2563eb','Flujo peatonal',[6,4]],['#16a34a','Relación A/E/I/O deseada',[3,3]],['rgba(120,53,15,.8)','Relación X (no deseable)',[2,2]]].concat(hl?[['rgba(250,204,21,.9)','Arista del árbol crítico',[]]]:[]).forEach(([c,t,d],i)=>{x.strokeStyle=c;x.lineWidth=3;x.setLineDash(d);x.beginPath();x.moveTo(10,H-78+i*15);x.lineTo(40,H-78+i*15);x.stroke();x.setLineDash([]);x.fillStyle='#111827';x.fillText(t,46,H-78+i*15);});}

/* ---------- TEMA 2: grafo dual de adyacencia sobre cada plano (3 columnas) ---------- */
function drawDual(cv){const S=4.3,cw=26*S,gap=78,top=60,W=cv.width=SC.length*(cw+gap)+20,H=cv.height=Math.round(141.5*S+top+44),x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';
 x.font='bold 12px sans-serif';x.fillStyle='#111827';x.fillText('GRAFO DUAL DE ADYACENCIA · un vértice por recinto, una arista por muro compartido',W/2,14);
 SC.forEach((s,i)=>{const ox=20+i*(cw+gap)+gap/2,Y=y=>H-30-y*S,X=m=>ox+m*S,g=s.gr,ras=s.ras;
  x.fillStyle='#111827';x.font='bold 11px sans-serif';x.fillText(s.name,ox+cw/2,top-14);
  x.fillStyle='#e5e7eb';x.fillRect(X(0),Y(s.len-20),4*S,(s.len-20)*S);x.fillRect(X(22),Y(s.len-20),4*S,(s.len-20)*S);
  eachRoom(s,(r,rx,ry,rw,rh)=>{x.fillStyle=DEP[r.code[0]].c+'55';x.fillRect(X(rx),Y(ry+rh),rw*S,rh*S);x.strokeStyle='#9ca3af';x.lineWidth=.6;x.strokeRect(X(rx),Y(ry+rh),rw*S,rh*S);});
  x.strokeStyle='#111827';x.lineWidth=1.2;x.strokeRect(X(0),Y(s.len),26*S,s.len*S);
  const P_=n=>{const q=ras.node[n];return[X(q.cx),Y(q.cy)];};
  g.edges.forEach(e=>{const[x1,y1]=P_(e.a),[x2,y2]=P_(e.b);x.strokeStyle='#9ca3af';x.lineWidth=1;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();});
  g.rel.filter(r=>r.ad&&r.l!=='X').forEach(r=>{const[x1,y1]=P_(r.a),[x2,y2]=P_(r.b);x.strokeStyle='#16a34a';x.lineWidth=3;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();});
  g.xv.forEach(r=>{const[x1,y1]=P_(r.a),[x2,y2]=P_(r.b);x.strokeStyle='#dc2626';x.lineWidth=3.5;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.fillStyle='#dc2626';x.font='bold 13px sans-serif';x.fillText('✕',(x1+x2)/2+9,(y1+y2)/2);});
  g.ped.filter(p=>!p.ad&&ras.node[p.a]&&ras.node[p.b]).forEach(p=>{const[x1,y1]=P_(p.a),[x2,y2]=P_(p.b);x.strokeStyle='#dc2626';x.lineWidth=1.6;x.setLineDash([5,4]);x.beginPath();x.moveTo(x1,y1);x.bezierCurveTo(x1-34,y1,x2-34,y2,x2,y2);x.stroke();x.setLineDash([]);});
  GNK.filter(n=>ras.node[n]).forEach(n=>{const[px,py]=P_(n);x.fillStyle=gcol(n);x.strokeStyle='#111827';x.lineWidth=1.2;x.beginPath();x.arc(px,py,8,0,7);x.fill();x.stroke();x.fillStyle='#111827';x.font='bold 7px sans-serif';x.fillText(n,px,py);});
  x.font='9px sans-serif';x.fillStyle='#111827';x.fillText(`V=${g.V} · E=${g.E} · F=${g.F}`,ox+cw/2,H-18);x.fillText(`cruces: ${g.cr} · ${fm(g.eff*100,0)} %`,ox+cw/2,H-6);});
 x.textAlign='left';x.font='9px sans-serif';[['#9ca3af','Adyacencia (muro compartido)',[]],['#16a34a','Relación deseada satisfecha',[]],['#dc2626','Relación X violada',[]],['#dc2626','Ruta peatonal cortada',[5,4]]].forEach(([c,t,d],i)=>{const lx=10+i*(W-20)/4;x.strokeStyle=c;x.lineWidth=3;x.setLineDash(d);x.beginPath();x.moveTo(lx,28);x.lineTo(lx+22,28);x.stroke();x.setLineDash([]);x.fillStyle='#111827';x.fillText(t,lx+26,28);});}

/* ---------- TEMA 6: discretización MCRAFT (cuadrícula de 0.25 m pintada por departamento) ---------- */
function drawBands(cv){const S=4,cw=26*S,gap=86,top=50,W=cv.width=SC.length*(cw+gap)+20,H=cv.height=Math.round(141.5*S+top+40),x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';
 x.font='bold 12px sans-serif';x.fillStyle='#111827';x.fillText('MCRAFT · bandas rectangulares discretizadas (celda = 0.25 m; banda 18 m + 2 × 4 m)',W/2,14);
 const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 SC.forEach((s,i)=>{const ox=20+i*(cw+gap)+gap/2,ras=s.ras,img=x.createImageData(ras.nx,ras.ny),Yb=H-30;
  for(let j=0;j<ras.ny;j++)for(let q=0;q<ras.nx;q++){const id=ras.g[j*ras.nx+q],r=ras.R[id];let c=[255,255,255];if(id===1)c=[217,221,227];else if(id>=2)c=hex(DEP[r.code[0]].c);const p=((ras.ny-1-j)*ras.nx+q)*4;img.data[p]=c[0];img.data[p+1]=c[1];img.data[p+2]=c[2];img.data[p+3]=255;}
  const tmp=document.createElement('canvas');tmp.width=ras.nx;tmp.height=ras.ny;tmp.getContext('2d').putImageData(img,0,0);x.imageSmoothingEnabled=false;x.drawImage(tmp,ox,Yb-s.len*S,cw,s.len*S);
  x.strokeStyle='rgba(17,24,39,.18)';x.lineWidth=.5;for(let m=0;m<=s.len;m+=5){x.beginPath();x.moveTo(ox,Yb-m*S);x.lineTo(ox+cw,Yb-m*S);x.stroke();}
  x.strokeStyle='#111827';x.lineWidth=1.2;x.strokeRect(ox,Yb-s.len*S,cw,s.len*S);
  s.bs.forEach((b,bi)=>{x.strokeStyle='#111827';x.lineWidth=1;x.beginPath();x.moveTo(ox,Yb-b.y*S);x.lineTo(ox+cw,Yb-b.y*S);x.stroke();x.fillStyle='#111827';x.font='bold 8px sans-serif';x.fillText(String(bi+1),ox-9,Yb-(b.y+b.L/2)*S);});
  /* recorridos rectilíneos de los flujos pesados */
  FL.filter(r=>r.tr>=20).forEach(r=>{const[x1,y1]=ptXY(s,r,0),[x2,y2]=ptXY(s,r,1);x.strokeStyle='#e11d48';x.lineWidth=1.6;x.beginPath();x.moveTo(ox+x1*S,Yb-y1*S);x.lineTo(ox+x1*S,Yb-y2*S);x.lineTo(ox+x2*S,Yb-y2*S);x.stroke();});
  [...IDS].forEach(k=>{if(!ras.dept[k])return;const px=ox+ras.cx[k]*S,py=Yb-ras.cy[k]*S;x.fillStyle='#fff';x.strokeStyle='#111827';x.lineWidth=1;x.beginPath();x.arc(px,py,6,0,7);x.fill();x.stroke();x.fillStyle='#111827';x.font='bold 8px sans-serif';x.fillText(k,px,py);});
  x.font='bold 11px sans-serif';x.fillText(s.name,ox+cw/2,top-16);x.font='9px sans-serif';x.fillText(`Z = $${fm(s.mc.Z)} · fragm. ${s.mc.fragN}`,ox+cw/2,top-4);x.fillText(`${fm(ras.nx*ras.ny,0)} celdas`,ox+cw/2,H-14);});}

/* ---------- Descargas: PDF (jsPDF) y Word (.doc MHTML con el plano incrustado) ---------- */
/* tabla estandarizada en PDF: encabezado azul marino, filas cebra, líneas finas, números a la derecha,
   totales resaltados y fórmulas como imagen (en línea con el texto o, si no caben, como bloque escalado) */
function pdfTable(d,head,rows,w,y0,xs=10,np=null,fs=7){let y=y0,zi=0;const CA=colAlign(rows,c=>{const t=cellTeX(c);return t?t.fb:strip(c);});const lim=d.internal.pageSize.getHeight()-15,pad=1.3,pt=fs*.3528,lh=pt*1.15,exm=pt*.5,W=w.reduce((a,v)=>a+v,0);
 const row=(r,b)=>{const t0=cellTeX(r[0]),tot=!b&&isTotTxt(t0?t0.fb:strip(r[0])),col=b?'#ffffff':'#000000';
  d.setFont('helvetica',b||tot?'bold':'normal');d.setFontSize(fs);
  const cs=r.map((c,i)=>{const t=cellTeX(c),txt=t?t.fb:strip(c).trim(),cw=w[i]-2*pad,al=b?'center':CA[i]||'center';
   if(t){const m=inlineMet(d,t,col,exm);
    if(m&&(m.w<=cw||t.pure)){const k=Math.min(1,cw/m.w),up=Math.max(m.up*k,pt*.78),dn=Math.max(m.dn*k,pt*.25);return{m,k,up,h:up+dn,wd:m.w*k,al};}
    const im=texGet(t,col);if(im){let iw=im.wx*exm,ih=im.hx*exm;if(iw>cw){ih*=cw/iw;iw=cw;}return{im,iw,ih,h:ih,wd:iw,al};}}
   const lines=d.splitTextToSize(String(txt),cw);return{lines,h:Math.max(1,lines.length)*lh,al};});
  const h=Math.max(...cs.map(c=>c.h))+2*pad;
  if(y+h>lim){if(np)y=np();else{d.addPage();y=12;}if(!b){zi=0;row(head,1);d.setFont('helvetica',tot?'bold':'normal');d.setFontSize(fs);}}
  if(b)d.setFillColor(15,42,74);else if(tot)d.setFillColor(222,232,245);else if(zi%2)d.setFillColor(244,247,251);else d.setFillColor(255,255,255);
  d.rect(xs,y,W,h,'F');d.setTextColor(b?255:0);
  let x=xs;cs.forEach((c,i)=>{const cw=w[i],lx=v=>c.al==='left'?x+pad:c.al==='right'?x+cw-pad-v:x+(cw-v)/2;
   if(c.m)inlineDraw(d,c.m,lx(c.wd),y+(h-c.h)/2+c.up,c.k);
   else if(c.im)d.addImage(c.im.url,'PNG',lx(c.iw),y+(h-c.ih)/2,c.iw,c.ih);
   else d.text(c.lines,c.al==='left'?x+pad:c.al==='right'?x+cw-pad:x+cw/2,y+(h-c.h)/2+pt*.8,{align:c.al,lineHeightFactor:1.15});
   if(i&&!b){d.setDrawColor(222,228,238);d.setLineWidth(.12);d.line(x,y,x,y+h);}
   x+=cw;});
  if(b){d.setDrawColor(169,200,238);d.setLineWidth(.5);d.line(xs,y+h,xs+W,y+h);}
  else{d.setDrawColor(205,214,228);d.setLineWidth(.15);d.line(xs,y+h,xs+W,y+h);d.line(xs,y,xs,y+h);d.line(xs+W,y,xs+W,y+h);if(tot){d.setDrawColor(15,42,74);d.setLineWidth(.35);d.line(xs,y,xs+W,y);}}
  y+=h;if(!b)zi++;};
 row(head,1);rows.forEach(r=>row(r,0));d.setTextColor(0);d.setFont('helvetica','normal');d.setLineWidth(.2);return y;}
/* anchos de columna según el contenido (texto y fórmulas) */
function colW(hd,rows,tot,fs=6.8){const exm=fs*.3528*.5,ch=fs*.3528*.5;
 const need=hd.map((_,i)=>{let m=8;[hd,...rows].forEach(r=>{const c=r[i];if(c==null)return;const t=cellTeX(c),im=t&&texGet(t,'#000000'),v=im?im.wx*exm+3:Math.min(String(t?t.fb:strip(c)).trim().length,48)*ch+3;if(v>m)m=v;});return m;});
 const s=need.reduce((a,v)=>a+v,0);let w=need.map(v=>v*tot/s);const fl=Math.min(12,tot/hd.length),low=w.map(v=>v<fl),nl=low.filter(Boolean).length,hi=w.reduce((a,v,i)=>a+(low[i]?0:v),0);
 return hi>0?w.map((v,i)=>low[i]?fl:v*(tot-nl*fl)/hi):w;}
const hexRGB=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
/* hoja formal: marco doble, banda de título, cajetín y número de hoja */
function pdfFrame(d,t){d.setDrawColor(15,42,74);d.setLineWidth(.8);d.rect(6,6,198,285);d.setLineWidth(.2);d.rect(8,8,194,281);d.setFillColor(15,42,74);d.rect(8,8,194,10,'F');d.setTextColor(255);d.setFontSize(9.5);d.text('ALPHA BLOCKS · '+t,11,14.5);d.setTextColor(0);d.setLineWidth(.2);}
async function pdfPlan(s){const T4=`4. Sistema lineal de franjas (${M(String.raw`18\,x_k=A_k`,'18·xₖ = Aₖ')}; ${M(String.raw`26\,x_J=A_J`,'26·x_J = A_J')}; ${M(String.raw`\sum_k x_k=141.50\ \text{m}`,'Σxₖ = 141.50 m')})`,
  H4=['Franja','Departamentos','Área (m²)','Ancho (m)','Largo '+M('x_k','xₖ')+' (m)'],H6=['Flujo','Modo','Viajes/día','d eje (m)','CRAFT $',M(String.raw`|\Delta x|+|\Delta y|`,'|Δx|+|Δy|')+' (m)','MCRAFT $'];
 await texPrep([T4,...H4,...H6].map(cellTeX));
 const {jsPDF}=window.jspdf,d=pdfFix(new jsPDF('p','mm','a4')),cv=document.createElement('canvas');drawPlan(cv,s,16);const ev=evaluation(),mx=Math.max(...ev.tot);
 /* ---------- HOJA 1: plano con cuadro de áreas, descripción, simbología e indicadores ---------- */
 pdfFrame(d,'PLANO DE DISTRIBUCIÓN DE PLANTA · '+s.name.toUpperCase());
 const ph=222,pw=ph*cv.width/cv.height;d.addImage(cv.toDataURL('image/png'),'PNG',11,21,pw,ph);d.setDrawColor(120);d.rect(11,21,pw,ph);
 const x0=pw+15,wr=200-x0;let y=24;
 const sec=t=>{d.setFillColor(230,236,245);d.rect(x0,y-3.6,wr,5,'F');d.setFontSize(8);d.setTextColor(15,42,74);d.text(t,x0+1.5,y);d.setTextColor(0);y+=4;};
 sec('CUADRO DE ÁREAS');
 const via=s.ras.vial,tot=IDS.split('').reduce((t,k)=>t+s.ar[k],0),cw=[6,8,wr-40,15,11],hdr=['','Dep.','Departamento','m²','%'];
 const trow=(cells,fill,bold)=>{let xx=x0;d.setFontSize(6.6);cells.forEach((c,i)=>{if(bold){d.setFillColor(15,42,74);d.rect(xx,y-3,cw[i],4.2,'F');d.setTextColor(255);}else{d.setDrawColor(170);d.rect(xx,y-3,cw[i],4.2);d.setTextColor(0);}if(i===0&&fill){const[r,g,b]=hexRGB(fill);d.setFillColor(r,g,b);d.rect(xx+1,y-2.3,cw[i]-2,2.8,'F');}else d.text(String(c),i>=3?xx+cw[i]-1:xx+1,y,i>=3?{align:'right'}:undefined);xx+=cw[i];});d.setTextColor(0);y+=4.2;};
 trow(hdr,null,1);[...s.o].forEach(k=>trow(['',k,DEP[k].n,fm(s.ar[k]),fm(s.ar[k]/3679*100,1)],DEP[k].c));trow(['','—','Caminos laterales (2 × 4.00 m)',fm(via),fm(via/3679*100,1)],'#d9dde3');if(s.ras.libre>.5)trow(['','—','Área libre sin asignar',fm(s.ras.libre),fm(s.ras.libre/3679*100,1)],'#f3f4f6');trow(['','Σ','Predio 26.00 × 141.50 m',fm(tot+via+s.ras.libre),'100'],null,1);
 y+=4;sec('DESCRIPCIÓN DE LAS ÁREAS');d.setFontSize(6.6);
 [...s.o].forEach(k=>{const rm=s.rm[k].map(r=>r.code).join(', '),t=d.splitTextToSize(`${k} · ${DEP[k].n} (${fm(s.ar[k])} m²; ${rm || '—'}): ${DESC[k]}`,wr-2);d.text(t,x0+1,y);y+=t.length*2.8+.6;});
 y+=2;sec('SIMBOLOGÍA');d.setFontSize(6.6);
 [['#d9dde3','Camino lateral de 4.00 m (circulación vehicular)'],['#e11d48','Ruta de patines Producción → Curado (línea discontinua)'],['#2563eb','Bandas transportadoras de materia prima'],['#f3f4f6','Área libre sin asignar (achurado)']].forEach(([c,t])=>{const[r,g,b]=hexRGB(c);d.setFillColor(r,g,b);d.rect(x0+1,y-2.2,5,2.8,'F');d.setDrawColor(120);d.rect(x0+1,y-2.2,5,2.8);d.text(t,x0+8,y);y+=3.6;});
 y+=1.5;sec('INDICADORES DE LA DISTRIBUCIÓN');d.setFontSize(6.6);
 [`Ecuaciones lineales: ${s.eq.ok}/${s.eq.rows.length} funciones cumplen (${s.eq.bad} violaciones, ${s.eq.over} sobreasignadas)`,`Teoría de grafos: ${fm(s.gr.eff*100,1)} % de relaciones satisfechas · ${s.gr.cr} cruces peatón–carga`,`CORELAP ${s.co} pts · ALDEP ${s.al} pts`,`CRAFT $${fm(s.cost)} MXN/día · MCRAFT $${fm(s.mc.Z)} MXN/día`,`Patines: ${s.pat.trips} viajes de ${P.cap} bl, ocupación ${fm(s.pat.util/P.patines*100,1)} % de la flota`,`Evaluación SLP ponderada: ${ev.tot[s.id-1]} de ${ev.max} pts${ev.tot[s.id-1]===mx?' (mejor evaluada)':''}`,`Largo total ${fm(s.len,2)} m · ancho 26.00 m`].forEach(t=>{const q=d.splitTextToSize('• '+t,wr-2);d.text(q,x0+1,y);y+=q.length*2.8+.4;});
 if(y<238){y+=1.5;sec('VERIFICACIÓN DE SUPERFICIES (ECUACIONES LINEALES)');const cw2=[wr-58,18,18,22],rh=Math.min(3.7,(244-y)/(s.eq.rows.length+1));
  const r2=(c,b)=>{let xx=x0;d.setFontSize(5.9);c.forEach((v,i)=>{if(b){d.setFillColor(15,42,74);d.rect(xx,y-rh+.9,cw2[i],rh,'F');d.setTextColor(255);}else{d.setDrawColor(190);d.rect(xx,y-rh+.9,cw2[i],rh);d.setTextColor(v==='Violación'?185:v==='Sobreasignada'?160:0,v==='Cumple'?110:0,0);}d.text(String(v),i?xx+cw2[i]-1:xx+1,y,i?{align:'right'}:undefined);xx+=cw2[i];});d.setTextColor(0);y+=rh;};
  r2(['Función','Requerida','Asignada','Estado'],1);s.eq.rows.forEach(q=>r2([q.n,fm(q.req,1),fm(q.asg,1),q.st==='bad'?'Violación':q.st==='over'?'Sobreasignada':'Cumple']));}
 /* cajetín */
 const cy=247,cx0=11;d.setDrawColor(15,42,74);d.setLineWidth(.5);d.rect(cx0,cy,189,39);d.setLineWidth(.2);
 const cell=(xx,yy,w,h,lab,val,fs=8)=>{d.rect(xx,yy,w,h);d.setFontSize(5.6);d.setTextColor(90);d.text(lab,xx+1.2,yy+2.8);d.setTextColor(0);d.setFontSize(fs);d.text(d.splitTextToSize(val,w-2.4),xx+1.2,yy+6.6);};
 cell(cx0,cy,70,13,'PROYECTO','ALPHA BLOCKS · Planta bloquera (bloque hueco BH-152040-2C)',7.4);cell(cx0+70,cy,70,13,'PLANO',`Distribución general · ${s.name}`,8);cell(cx0+140,cy,49,13,'HOJA','1 de __',8);
 cell(cx0,cy+13,70,13,'DESCRIPCIÓN',s.tag,7.2);cell(cx0+70,cy+13,35,13,'ESCALA',`Gráfica (1 cm ≈ ${fm(10/(pw*16/cv.width),1)} m)`,6.6);cell(cx0+105,cy+13,35,13,'ACOTACIÓN','metros',8);cell(cx0+140,cy+13,49,13,'ORIENTACIÓN','▲ Entrada abajo',8);
 cell(cx0,cy+26,70,13,'ELABORÓ','Equipo Cacahuate · Proyecto creado por YEPJ',7.2);cell(cx0+70,cy+26,70,13,'BASE METODOLÓGICA','Muther & Hales, Systematic Layout Planning (SLP)',6.8);cell(cx0+140,cy+26,49,13,'PREDIO','26.00 × 141.50 m = 3,679 m²',7.2);
 /* ---------- HOJAS SIGUIENTES: todas las tablas del plano ---------- */
 let pg=1;const np=()=>{d.addPage();pg++;pdfFrame(d,`TABLAS DEL PLANO · ${s.name.toUpperCase()}`);return 24;};
 y=np();const st=t=>{if(y>262)y=np();d.setFontSize(9);d.setTextColor(15,42,74);const tx=cellTeX(t),m=tx&&inlineMet(d,tx,'#0f2a4a',9*.3528*.5);if(m)inlineDraw(d,m,11,y);else d.text(strip(t),11,y);d.setTextColor(0);y+=m?Math.max(2.5,m.dn+2.5):2.5;};
 const tb=(h,r,w)=>{y=pdfTable(d,h,r,w,y,11,np,6.6)+6;};
 st('1. Información por recinto');tb(['Cód.','Recinto','Departamento','m²','Cotas (m)','Equipo / mobiliario'],roomRows(s),[11,38,36,13,20,70]);
 st('2. Departamentos, personal y colindancias');tb(['Dep.','Departamento','m²','Personal','Colinda con'],deptRows(s),[11,40,15,90,32]);
 st('3. Hoja de resumen de características físicas (sistema de ecuaciones lineales)');tb(['Función','Área requerida (m²)','Área asignada (m²)','Holgura (m²)','Holgura %','Estado'],s.eq.rows.map(r=>[r.n,fm(r.req),fm(r.asg),fm(r.h),fm(r.pc*100,1)+' %',r.st==='bad'?'Violación':r.st==='over'?'Sobreasignada':'Cumple']),[52,28,28,24,22,34]);
 st(T4);tb(H4,bandSys(s).map((b,i)=>[i+1,b.name,fm(b.a),fm(b.w),fm(b.x)]).concat([['Σ','','','',fm(s.len)]]),[14,90,28,24,32]);
 st('5. Teoría de grafos · relaciones entre recintos');tb(['Par','Relación','Motivo','¿Adyacentes?','Puntos'],s.gr.rel.map(r=>[r.a+'–'+r.b,r.l,r.t,r.ex?(r.ad?'Sí':'No'):'Recinto ausente',r.pts]),[20,18,92,32,26]);
 st('6. CRAFT y MCRAFT · costo por flujo');tb(H6,FL.map((r,i)=>{const m=s.mc.rows[i];return[r.a+'→'+r.b+' '+r.d,r.m,r.tr,fm(fdist(s,r),1),fm(r.tr*r.c*fdist(s,r)),fm(m.d,1),fm(m.z)];}).concat([['TOTAL','','','',fm(s.cost),'',fm(s.mc.Z)]]),[60,16,16,20,20,24,32]);
 st('7. Transporte por sistema');const m1=SC[0].man,m2=SC[1].pat;tb(['Concepto','Opción 1 · Manual','Opción 2 · Semiautomática','Opción 3 · Automatizada'],[['Viajes manuales por día',fm(m1.tot,0),m2.trips,'0 (flujo continuo)'],['Horas-hombre/día en transporte',fm(m1.hh,1),fm(m2.sec/3600,2),'Supervisión'],['Costo diario del transporte','$'+fm(SC[0].dc,0),'$'+fm(SC[1].dc,0),'$'+fm(SC[2].dc,0)],['Inversión nueva en maquinaria','$0','$0 (ya existe)','$'+fm(AUTO.inv,0)+' + apiladora']],[56,42,46,44]);
 st('8. Evaluación SLP por factores ponderados');tb(['Factor','Peso',...SC.map(q=>q.name)],ev.rows.map(r=>[r[0],r[1],...r[2]]).concat([['TOTAL (máx. '+ev.max+')','',...ev.tot]]),[84,16,30,30,28]);
 st('9. Reacomodos de esta distribución');d.setFontSize(7);s.moves.forEach(m=>{const t=d.splitTextToSize('• '+m,186);if(y+t.length*3>282)y=np();d.text(t,11,y+2);y+=t.length*3+1;});
 const n=d.internal.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);d.setFontSize(7);d.setTextColor(90);d.text(`Hoja ${i} de ${n}`,199,14.5,{align:'right'});if(i===1){d.setTextColor(0);d.setFontSize(8);d.setFillColor(255,255,255);d.rect(cx0+141,cy+4,46,8,'F');d.text(`${i} de ${n}`,cx0+141.2,cy+6.6);}d.setTextColor(0);}
 d.save(`Plano_${s.name.replace(' ','_')}_ALPHA_BLOCKS.pdf`);}
async function wordPlan(s){const cv=document.createElement('canvas');drawPlan(cv,s,10);const img=cv.toDataURL('image/png').split(',')[1],hh=Math.round(cv.height*620/cv.width>1000?1000:cv.height*620/cv.width);
 const TB=[[['Cód.','Recinto','Departamento','m²','Cotas (m)','Equipo / mobiliario'],roomRows(s)],[['Dep.','Departamento','m²','Personal','Colinda con'],deptRows(s)],[['Función','Requerida (m²)','Asignada (m²)','Holgura (m²)','Estado'],s.eq.rows.map(r=>[r.n,fm(r.req),fm(r.asg),fm(r.h),r.st==='bad'?'Violación':r.st==='over'?'Sobreasignada':'Cumple'])]];
 await texPrep(TB.flatMap(([h,r])=>[...h,...r.flat()]).map(cellTeX));
 /* fórmulas como imagen dentro del documento de Word (en línea con el texto) */
 const WF=[],wcell=(c,col)=>{const t=cellTeX(c);if(!t)return hesc(strip(c));return t.segs.map(q=>{if(q.tex==null)return hesc(q.t);const im=texGet(q,col);if(!im)return hesc(q.fb);WF.push(im.url.split(',')[1]);return`<img src="file:///c:/f${WF.length}.png" width=${Math.round(im.wx*7.2)} height=${Math.round(im.hx*7.2)} style="vertical-align:middle">`;}).join('');};
 /* tablas estandarizadas: encabezado azul marino, filas cebra, bordes finos, números a la derecha y totales resaltados */
 const WB='border:1px solid #c9d4e3;padding:4px 6px',tb=(h,r)=>'<table cellspacing=0 cellpadding=4 style="border-collapse:collapse;font-size:9pt;width:100%;border:1px solid #9fb3cc"><tr>'+h.map(x=>`<th style="${WB};background:#0f2a4a;color:#ffffff;font-weight:bold;text-align:center" bgcolor="#0f2a4a"><font color="white">${wcell(x,'#ffffff')}</font></th>`).join('')+'</tr>'+(CA=>r.map((a,ri)=>{const tot=isTotTxt(strip(a[0])),bg=tot?'#dee8f5':ri%2?'#f4f7fb':'#ffffff';return`<tr>`+a.map((c,i)=>{const al=CA[i];return`<td style="${WB};background:${bg};text-align:${al}${tot||i===0?';font-weight:bold':''}" bgcolor="${bg}">${wcell(c,'#000000')}</td>`;}).join('')+'</tr>';}).join(''))(colAlign(r,c=>strip(c)))+'</table>';
 const leg=[...s.o].map((k,ri)=>{const bg=ri%2?'#f4f7fb':'#ffffff';return`<tr><td style="${WB};background:${DEP[k].c}" bgcolor="${DEP[k].c}" width=30>&nbsp;</td><td style="${WB};background:${bg};font-weight:bold" bgcolor="${bg}">${k} · ${DEP[k].n}</td><td style="${WB};background:${bg};text-align:right" bgcolor="${bg}">${fm(s.ar[k])} m²</td><td style="${WB};background:${bg}" bgcolor="${bg}">${DESC[k]}</td></tr>`;}).join('');
 const html=`<html><head><meta charset="utf-8"><style>body{font-family:Calibri,Arial}h1{font-size:16pt}h2{font-size:12pt;color:#0f2a4a}</style></head><body><h1>ALPHA BLOCKS · Plano ${s.name}</h1><p>${s.tag}. Plano vertical con la entrada en la parte inferior. Predio 26.00 m × 141.50 m.</p>
 <p align=center><img src="file:///c:/plano.png" width=620 height=${hh}></p><h2>Cuadro de áreas y descripción</h2><table cellspacing=0 cellpadding=4 style="border-collapse:collapse;font-size:9pt;width:100%;border:1px solid #9fb3cc"><tr><th style="${WB};background:#0f2a4a;color:#ffffff" bgcolor="#0f2a4a"></th><th style="${WB};background:#0f2a4a;color:#ffffff" bgcolor="#0f2a4a"><font color="white">Departamento</font></th><th style="${WB};background:#0f2a4a;color:#ffffff" bgcolor="#0f2a4a"><font color="white">m²</font></th><th style="${WB};background:#0f2a4a;color:#ffffff" bgcolor="#0f2a4a"><font color="white">Descripción</font></th></tr>${leg}</table>
 <h2>Indicadores</h2><p>Ecuaciones lineales: ${s.eq.ok}/${s.eq.rows.length} funciones cumplen · Grafos: ${fm(s.gr.eff*100,1)} % de relaciones satisfechas y ${s.gr.cr} cruces · CRAFT $${fm(s.cost)} MXN/día · MCRAFT $${fm(s.mc.Z)} MXN/día · ALDEP ${s.al} pts · CORELAP ${s.co} pts · Patines: ${s.pat.trips} viajes, ocupación ${fm(s.pat.util*100,1)}%.</p>
 <h2>Tabla de información por recinto</h2>${tb(...TB[0])}<h2>Departamentos y personal</h2>${tb(...TB[1])}
 <h2>Hoja de resumen de características físicas</h2>${tb(...TB[2])}
 <h2>Reacomodos</h2><ul>${s.moves.map(m=>`<li>${m}</li>`).join('')}</ul></body></html>`;
 const b64=t=>btoa(unescape(encodeURIComponent(t)));
 const mh=`MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="AB"; type="text/html"\r\n\r\n--AB\r\nContent-Type: text/html; charset="utf-8"\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///c:/plano.htm\r\n\r\n${b64(html)}\r\n\r\n--AB\r\nContent-Type: image/png\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///c:/plano.png\r\n\r\n${img}\r\n${WF.map((f,i)=>`--AB\r\nContent-Type: image/png\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///c:/f${i+1}.png\r\n\r\n${f}\r\n`).join('')}--AB--`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([mh],{type:'application/msword'}));a.download=`Plano_${s.name.replace(' ','_')}_ALPHA_BLOCKS.doc`;a.click();}

/* ================= FIGURAS DEL LIBRO (Muther & Hales, SLP) ================= */
const LBL={A:'Absolutamente necesaria',E:'Especialmente importante',I:'Importante',O:'Ordinaria',U:'Sin importancia',X:'No deseable'};
function drawRelChart(cv){if(!cv)return;const h=46,a=h/2,x0=215,y0=70,W=cv.width=640,H=cv.height=y0+10*h+30,x=cv.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#1f2937';x.textBaseline='middle';x.textAlign='left';x.font='bold 13px sans-serif';x.fillText('CARTA DE RELACIONES · ALPHA BLOCKS',10,20);
 x.font='10px sans-serif';x.fillText('Arriba: cercanía (A–X) · Abajo: códigos de motivo · Muther & Hales, cap. 5',10,38);
 [...IDS].forEach((k,i)=>{x.font='11px sans-serif';x.textAlign='right';x.fillStyle='#1f2937';x.fillText(k+'  '+DEP[k].n,x0-8,y0+i*h);});
 const dia=(cx,cy)=>{x.beginPath();x.moveTo(cx,cy-a);x.lineTo(cx+a,cy);x.lineTo(cx,cy+a);x.lineTo(cx-a,cy);x.closePath();};
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const o=relOf(IDS[i],IDS[j]),cx=x0+(j-i)*a,cy=y0+(i+j)*a;
  if(o.l!=='U'){x.save();x.beginPath();x.rect(cx-a,cy-a,2*a,a);x.clip();dia(cx,cy);x.fillStyle=VC[o.l];x.fill();x.restore();}
  dia(cx,cy);x.strokeStyle='#1f2937';x.lineWidth=1;x.stroke();x.beginPath();x.moveTo(cx-a,cy);x.lineTo(cx+a,cy);x.stroke();
  x.textAlign='center';x.fillStyle=o.l==='U'?'#334155':'#fff';x.font='bold 13px sans-serif';x.fillText(o.l,cx,cy-a*.45);
  x.fillStyle='#1f2937';x.font='8px sans-serif';x.fillText(o.r.join(','),cx,cy+a*.45);}
 [...IDS].forEach((k,i)=>{const cx=x0+(10-i)*a,cy=y0+(i+10)*a;x.beginPath();x.arc(cx,cy,10,0,7);x.fillStyle=DEP[k].c;x.fill();x.strokeStyle='#1f2937';x.stroke();x.fillStyle='#1f2937';x.font='bold 11px sans-serif';x.textAlign='center';x.fillText(k,cx,cy);});
 let ly=64;x.textAlign='left';x.font='bold 11px sans-serif';x.fillStyle='#1f2937';x.fillText('Cercanía',490,ly);ly+=18;
 Object.keys(LBL).forEach(l=>{x.fillStyle=l==='U'?'#fff':VC[l];x.fillRect(490,ly-7,14,14);x.strokeStyle='#1f2937';x.strokeRect(490,ly-7,14,14);x.fillStyle='#1f2937';x.font='10px sans-serif';x.fillText(l+' · '+LBL[l],510,ly);ly+=19;});
 ly+=10;x.font='bold 11px sans-serif';x.fillText('Motivos',490,ly);ly+=16;x.font='9px sans-serif';
 Object.entries(REASONS).forEach(([c,t])=>{x.fillText(c+': '+t,490,ly);ly+=15;});}
function drawSRD(cv,s){if(!cv)return;const W=cv.width=640,H=cv.height=640,x=cv.getContext('2d'),g=20,k=4,pos={};x.fillStyle='#fff';x.fillRect(0,0,W,H);
 x.strokeStyle='#d6dde8';x.lineWidth=1;for(let q=0;q<=W;q+=g){x.beginPath();x.moveTo(q,0);x.lineTo(q,H);x.stroke();x.beginPath();x.moveTo(0,q);x.lineTo(W,q);x.stroke();}
 [...s.o].forEach((q,i)=>{const t=-Math.PI/2+i*2*Math.PI/10;pos[q]=[W/2+Math.cos(t)*225,H/2+14+Math.sin(t)*215];});
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const A=IDS[i],B=IDS[j],l=rel(A,B);if(l==='U')continue;const [x1,y1]=pos[A],[x2,y2]=pos[B],dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy),nx=-dy/n,ny=dx/n;x.strokeStyle=VC[l];x.lineWidth=2;
  if(l==='X'){x.beginPath();x.moveTo(x1,y1);for(let t=1;t<=18;t++){const q=t/18,o=t%2?6:-6;x.lineTo(x1+dx*q+nx*o,y1+dy*q+ny*o);}x.stroke();continue;}
  const m=LINES[l];for(let q=0;q<m;q++){const o=(q-(m-1)/2)*4;x.beginPath();x.moveTo(x1+nx*o,y1+ny*o);x.lineTo(x2+nx*o,y2+ny*o);x.stroke();}}
 [...s.o].forEach(q=>{const [px,py]=pos[q],side=Math.sqrt(s.ar[q])*k;x.fillStyle=DEP[q].c+'dd';x.fillRect(px-side/2,py-side/2,side,side);x.strokeStyle='#1f2937';x.lineWidth=1.5;x.strokeRect(px-side/2,py-side/2,side,side);
  x.beginPath();x.arc(px,py,13,0,7);x.fillStyle='#fff';x.fill();x.stroke();x.fillStyle='#1f2937';x.font='bold 13px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(q,px,py);
  x.font='10px sans-serif';x.fillText(fm(s.ar[q])+' m²',px,py+side/2+10);});
 x.textAlign='left';x.font='bold 13px sans-serif';x.fillStyle='#1f2937';x.fillText('DIAGRAMA DE RELACIÓN DE ESPACIOS · '+s.name,10,16);x.font='10px sans-serif';x.fillText('Escala: 1 cuadro = 5 m × 5 m (25 m²). Cada recuadro tiene la superficie real de su actividad.',10,H-10);}
const legendHTML=()=>{const ln=l=>{let v='<svg width="64" height="22">';if(l==='X'||l==='XX'){const c=l==='X'?VC.X:'#000',z=y=>`<polyline fill="none" stroke="${c}" stroke-width="1.6" points="${Array.from({length:17},(_,i)=>`${2+i*3.75},${y+(i%2?3:-3)}`).join(' ')}"/>`;v+=z(l==='X'?11:7)+(l==='XX'?z(16):'');}else{const m=LINES[l];for(let q=0;q<m;q++){const y=11+(q-(m-1)/2)*4;v+=`<line x1="2" x2="62" y1="${y}" y2="${y}" stroke="${VC[l]}" stroke-width="1.8"/>`;}}return v+'</svg>';};
 const R=[['A',4,'Absolutamente necesaria','Rojo'],['E',3,'Especialmente importante','Naranja / amarillo'],['I',2,'Importante','Verde'],['O',1,'Ordinaria','Azul'],['U',0,'Sin importancia','Sin color'],['X',-1,'No deseable','Café'],['XX','-2 a -4','Extremadamente indeseable','Negro']];
 return '<h3>Convenciones SLP (Muther & Hales, fig. 6-5)</h3>'+T(['Letra','Valor','Líneas','Cercanía','Color'],R.map(r=>[`<b style="color:${VC[r[0]]||'#000'}">${r[0]}</b>`,r[1],ln(r[0]),r[2],r[3]]));};
const freqHTML=()=>{const c={A:0,E:0,I:0,O:0,U:0,X:0},ref={A:'2–5%',E:'3–10%',I:'5–15%',O:'10–25%',U:'el resto',X:'según el proyecto'};for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)c[rel(IDS[i],IDS[j])]++;
 return '<h3>Distribución de calificaciones (referencia del libro, cap. 5)</h3>'+T(['Rel.','Pares','% de 45','Rango sugerido'],Object.keys(c).map(l=>[ltr(l),c[l],fm(c[l]/45*100,1)+'%',ref[l]]));};
const ftHTML=()=>'<div class="scroll tbl"><table><thead><tr><th>De \\ A</th>'+[...IDS].map(k=>`<th>${k}</th>`).join('')+'</tr></thead><tbody>'+[...IDS].map(a=>`<tr><th>${a}</th>`+[...IDS].map(b=>{const f=FL.find(r=>r.a===a&&r.b===b);return`<td class="n"${f?' style="background:rgba(169,200,238,.16);font-weight:700"':''}>${f?f.tr:''}</td>`;}).join('')+'</tr>').join('')+'</tbody></table></div>';
const bookBlock=()=>'<div class="scroll"><canvas id="rchart" width="640" height="560"></canvas></div>'+legendHTML()+freqHTML();
/* descarga en PDF de una figura de la galería (sus gráficas, diagramas y tablas) */
async function figPDF(f){const {jsPDF}=window.jspdf,title=f.querySelector('h5').textContent,tema=f.dataset.t||'',els=[...f.querySelectorAll('canvas,table,.texblock')],c0=f.querySelector('canvas');
 const tbs=els.map(el=>{if(el.tagName!=='TABLE')return null;const tr=[...el.querySelectorAll('tr')];return tr.length?{hd:[...tr[0].children].map(domCell),rows:tr.slice(1).map(r=>[...r.children].map(domCell))}:null;});
 const bks=els.map(el=>el.classList&&el.classList.contains('texblock')?domCell(el):null);
 await texPrep([...tbs.flatMap(t=>t?[...t.hd,...t.rows.flat()]:[]),...bks].map(cellTeX));
 const d=pdfFix(new jsPDF(c0&&c0.width>c0.height*1.05?'l':'p','mm','a4')),PW=d.internal.pageSize.getWidth(),PH=d.internal.pageSize.getHeight();
 const head=()=>{d.setFillColor(15,42,74);d.rect(0,0,PW,13,'F');d.setTextColor(255);d.setFontSize(10.5);d.text(('ALPHA BLOCKS · '+title).slice(0,110),10,8.5);d.setTextColor(60);d.setFontSize(7.5);d.text(tema+' · Equipo Cacahuate · Base metodológica: Muther & Hales, SLP',10,18);d.setTextColor(0);return 22;};
 let y=head();const np=()=>{d.addPage();return head();};
 els.forEach((el,i)=>{if(el.tagName==='CANVAS'){if(PH-y<60)y=np();const c=document.createElement('canvas');c.width=el.width;c.height=el.height;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,c.width,c.height);q.drawImage(el,0,0);
   const k=Math.min((PW-20)/el.width,(PH-y-8)/el.height);d.addImage(c.toDataURL('image/png'),'PNG',(PW-el.width*k)/2,y,el.width*k,el.height*k);y+=el.height*k+5;}
  else if(bks[i]){const t=cellTeX(bks[i]),im=texGet(t,'#000000');if(im){let iw=im.wx*1.9,ih=im.hx*1.9;const mw=PW-28;if(iw>mw){ih*=mw/iw;iw=mw;}if(PH-y<ih+10)y=np();d.setFillColor(244,247,251);d.rect(10,y,PW-20,ih+4,'F');d.setFillColor(15,42,74);d.rect(10,y,1,ih+4,'F');d.addImage(im.url,'PNG',(PW-iw)/2,y+2,iw,ih);y+=ih+9;}
   else{d.setFont('courier','normal');d.setFontSize(7);const q=d.splitTextToSize(t?t.fb:el.textContent,PW-20);if(PH-y<q.length*3+8)y=np();d.text(q,10,y+3);y+=q.length*3+6;d.setFont('helvetica','normal');}}
  else if(tbs[i]){const{hd,rows}=tbs[i],w=colW(hd,rows,PW-20);if(PH-y<30)y=np();y=pdfTable(d,hd,rows,w,y,10,np,6.8)+5;}});
 d.save('alpha-blocks-'+title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').slice(0,50)+'.pdf');Aud.sfx('down');}
document.addEventListener('click',e=>{const b=e.target.closest('.gfig .dl');if(b){figPDF(b.closest('.gfig'));}});

/* ================= MÉTODOS PASO A PASO ================= */
const REL_TXT=`<p>Según Muther, la <b>carta de relaciones</b> califica la cercanía deseada entre cada par de actividades con las vocales <b>A, E, I, O, U, X</b> y el motivo (código numérico). Aquí se combina la relación <b>cualitativa</b> (motivos del equipo) con la de <b>flujo</b> (volumen × dificultad), como propone el SLP: ${M(String.raw`S=2\cdot\text{valor(flujo)}+\text{valor(otras)}`,'S = 2·valor(flujo) + valor(otras)')}.</p>`;
const relRows=()=>{const r=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const a=IDS[i],b=IDS[j],o=relOf(a,b);if(o.l!=='U')r.push([a+'–'+b,ltr(o.l),o.r.map(c=>`${c}: ${REASONS[c]}`).join('; '),o.S]);}return r;};

/* ---------- Comparación de sistemas de transporte: manual, semiautomático y automatizado ----------
   El costo del transporte NO es el mismo en las 3 opciones: el manual se paga con mano de obra,
   el semiautomático usa patines y bandas que ya existen y el automatizado exige maquinaria nueva. */
const transporteHTML=()=>{
 const m1=SC[0].man,m2=SC[1].pat;
 const hh1=m1.hh,hh2=m2.sec/3600;
 const lab1=hh1*WAGE_H,lab2=hh2*WAGE_H,work1=Math.ceil(hh1/P.hrs);
 const ritmoM=3600/m1.perHour,ritmoS=60/(m2.trips/P.hrs);
 return `<div class="box"><p>Las tres opciones comparten las mismas áreas y los mismos costos unitarios, pero <b>el costo del transporte NO es el mismo</b>: cada sistema se paga de forma distinta. La opción 1 mueve todo con carretillas y se paga con <b>mano de obra</b>; la opción 2 combina 3 bandas transportadoras con patines hidráulicos y usa <b>equipo que ya tiene el proyecto</b>; la opción 3 automatiza el transporte con bandas y una apiladora y se paga con <b>maquinaria nueva</b>. La producción exigida es la misma para las tres: <b>${fm(P.blocks,0)} bloques al día en ${P.hrs} horas</b> (${fm(P.blocks/P.hrs,0)} bloques por hora, ${fm(P.blocks/P.hrs/60,1)} por minuto, sin pausa).</p>
 <p><b>Sueldo base del cálculo:</b> un operario gana $315.04 al día ($163,820.80 al mes entre 20 operarios y 26 días; $45.01 por hora en jornada de 7 h). Un trabajador recibe su sueldo normal en un día, haga los viajes que haga.</p>
 <p><b>Supuestos del cálculo manual (confirmar):</b> carretilla típica de ${MAN.capBl} bloques por viaje (${fm(MAN.capBl*13.2,1)} kg) o de ≈${MAN.capKg} kg de materia prima por viaje, operada por ${MAN.workers} trabajadores, con ${MAN.load} s de carga y descarga por viaje y velocidad con carga de ${MAN.v} m/s. Materia prima por día ≈ ${fm(MAN.kgDia,0)} kg (la masa de los bloques producidos).</p></div>
 <h3>Opción 1 · Sistema manual: más viajes, menos bloques, se paga con sueldos</h3>
 <div class="box"><p>En la opción manual todo el transporte interno depende de la fuerza de los trabajadores, y cada trabajador recibe su sueldo normal en un día:</p>
 <p>• <b>Materia prima:</b> el traslado desde las bahías de almacenamiento hasta producción se hace con carretilla y exige mayor esfuerzo físico: son <b>${fm(m1.tripsMP,0)} viajes al día</b> cargando ≈${MAN.capKg} kg cada uno, recorriendo ${fm(m1.dIH,1)} m por viaje (ida y vuelta), con un ciclo de ${fm(m1.cycMP,0)} s por viaje.</p>
 <p>• <b>Bloques Producción → Curado:</b> es el problema mayor de tiempo y capacidad. Con solo ${MAN.capBl} bloques por viaje se necesitan <b>${fm(m1.tripsBl,0)} viajes al día</b> para los ${fm(P.blocks,0)} bloques, recorriendo ${fm(m1.dHG,1)} m por viaje, con un ciclo de ${fm(m1.cycBl,0)} s por viaje.</p>
 <p>• <b>Carretillas de 2 trabajadores:</b> cada viaje ocupa a dos personas a la vez, así que la mano de obra se duplica y la cantidad por viaje queda limitada a ${MAN.capBl} bloques.</p>
 <p>• <b>Ritmo imposible de sostener sin refuerzo:</b> en total son <b>${fm(m1.tot,0)} viajes manuales al día</b> (${fm(m1.perHour,1)} por hora, uno cada ${fm(ritmoM,0)} segundos, sin pausa), que suman <b>${fm(hh1,1)} horas-hombre al día solo en transporte</b>, es decir, unos ${work1} trabajadores a tiempo completo moviendo material. Cada viaje extra es una maniobra más (cargar, empujar, descargar, regresar) y cada maniobra suma tiempo, fatiga y riesgo de daño a los bloques.</p>
 <p>• <b>Costo de la mano de obra:</b> ${fm(hh1,1)} horas-hombre × $45.01/h = <b>$${fm(lab1,0)} al día</b> de trabajo que se va solo en transporte. Los trabajadores ya están en la nómina, pero ese tiempo no produce bloques: el transporte, y no la máquina, se vuelve el cuello de botella de la planta.</p>
 <p>• <b>Inversión nueva en maquinaria: $0.</b> La opción manual no compra nada; por eso es la que puede empatar en costos con la semiautomática, pero se lleva mucho más tiempo y esfuerzo.</p></div>
 <h3>Opción 3 · Sistema automatizado: muchos menos viajes y menos tiempo, pero el costo es más alto</h3>
 <div class="box"><p><b>Ventajas:</b></p>
 <p>• El transporte de materias primas hacia la maquinaria se realiza mediante <b>bandas transportadoras</b> (la materia prima llega desde una bahía única sin divisiones, con bandas más largas).</p>
 <p>• El traslado de bloques hacia el área de curado se realiza mediante <b>maquinaria automática de apilamiento</b>, sin viajes manuales: los 1,800 bloques se mueven en flujo continuo, en mucho menos tiempo que con carretillas o patines.</p>
 <p>• Se reduce considerablemente la intervención de los trabajadores en las maniobras de transporte: el personal pasa a <b>supervisión</b> (vigilar bandas y apiladora) en lugar de cargar y empujar.</p>
 <p><b>Desventajas:</b></p>
 <p>• <b>Costos elevados de instalación:</b> bandas transportadoras a lo largo de todas las áreas necesarias (cada banda adicional de 13 m cuesta $53,254 según los datos del proyecto), maquinaria automática de transporte y apilamiento (sin cotización en los datos del proyecto) y montacargas adicionales (cada uno $448,456 según los datos del proyecto).</p>
 <p>• <b>Ejemplo de inversión nueva:</b> 2 bandas de 13 m ($106,508) + 1 montacargas ($448,456) = <b>$${fm(AUTO.inv,0)}</b>, sin contar la apiladora (sin cotización). Depreciadas a 12 años son $${fm(AUTO.depDay,0)} al día. Es la opción que más cuesta en maquinaria, y esa inversión no se recupera moviendo los mismos 1,800 bloques que las otras dos ya mueven.</p>
 <p>• Mayor dependencia de la energía eléctrica y del mantenimiento: una falla en una banda o en la apiladora detiene todo el flujo de la planta.</p>
 <p>• Requiere personal capacitado para operar y mantener el equipo automático, y repuestos que hoy no están contemplados.</p></div>
 <h3>Opción 2 · Sistema semiautomático: por qué es la más conveniente</h3>
 <div class="box"><p>La opción semiautomática es la que mejor equilibra productividad, inversión y eficiencia operativa:</p>
 <p>• <b>Solo 3 bandas transportadoras, con recorridos cortos:</b> las 2 de 13 m y 1 de 7 m que ya tiene el proyecto (33 m en total) mueven la materia prima desde las bahías hasta la máquina, sin comprar bandas nuevas.</p>
 <p>• <b>Patines hidráulicos para los bloques:</b> una sola persona moviliza ≈1 t por viaje (${P.cap} bloques × 13.2 kg = ${P.cap*13.2} kg). Para los ${fm(P.blocks,0)} bloques bastan <b>${m2.trips} viajes al día</b> (uno cada ${fm(ritmoS,0)} minutos), con un ciclo de ${fm(m2.cyc,0)} s por viaje: apenas <b>${fm(hh2,2)} horas-hombre al día</b> en ese traslado, contra ${fm(hh1,1)} horas-hombre del sistema manual.</p>
 <p>• <b>Costo de la mano de obra:</b> ${fm(hh2,2)} horas-hombre × $45.01/h = <b>$${fm(lab2,0)} al día</b>, contra $${fm(lab1,0)} del sistema manual.</p>
 <p>• <b>Reduce considerablemente el esfuerzo físico y las maniobras</b> respecto a la alternativa manual: de ${fm(m1.tot,0)} viajes con carretilla a ${m2.trips} viajes con patín, y de 2 trabajadores por viaje a 1.</p>
 <p>• <b>Evita los elevados costos de la automatización completa</b> de la opción 3: no compra bandas adicionales, ni apiladora automática, ni montacargas extra.</p>
 <p>• <b>Equilibra tiempos, capacidad, inversión y costos de operación:</b> el traslado es rápido y suficiente para la producción diaria, la inversión en maquinaria es la que ya está contemplada y el costo de operación es bajo (energía de 3 bandas y mano de obra mínima).</p></div>
 <h3>Comparación técnica de los tres sistemas</h3>`+trTable()+
 `<div class="box"><p class="win">Conclusión: la opción semiautomática (opción 2) ofrece el mejor equilibrio.</p><p>El trabajo es el mismo en las 3 opciones: mover ${fm(P.blocks,0)} bloques al día. Lo que cambia es el tiempo, el esfuerzo y lo que hay que comprar. La opción 1 empata en inversión con la 2 ($0 en maquinaria nueva), pero se lleva mucho más tiempo y esfuerzo: ${fm(m1.tot,0)} viajes con carretilla y ${fm(hh1,1)} horas-hombre al día ($${fm(lab1,0)} de mano de obra), contra ${m2.trips} viajes con patín y ${fm(hh2,2)} horas-hombre ($${fm(lab2,0)}). La opción 3 es la más rápida, pero su inversión en maquinaria ($${fm(AUTO.inv,0)} en el ejemplo, sin contar la apiladora) no vale la pena para mover los mismos 1,800 bloques que las otras dos ya mueven. La semiautomática mueve la misma producción con ${m2.trips} viajes de patín y 3 bandas que ya existen: menos esfuerzo, menos maniobras, sin inversión adicional y con tiempos de traslado suficientes para los ${fm(P.blocks,0)} bloques diarios.</p></div>`;};
const trTable=()=>{const m1=SC[0].man,m2=SC[1].pat,hh1=m1.hh,hh2=m2.sec/3600,ritmoM=3600/m1.perHour,ritmoS=60/(m2.trips/P.hrs);return T(['Concepto','Opción 1 · Manual','Opción 2 · Semiautomática','Opción 3 · Automatizada'],[
  ['Transporte de materia prima → Producción','Carretilla (2 trabajadores)','3 bandas transportadoras (13+13+7 m)','3 bandas largas (17.50 m) + bahía única'],
  ['Transporte de bloques Producción → Curado','Carretilla (2 trabajadores)','Patín hidráulico (1 persona)','Apiladora automática'],
  ['Viajes de bloques por día',fm(m1.tripsBl,0),m2.trips,'0 (flujo continuo)'],
  ['Viajes de materia prima por día',fm(m1.tripsMP,0),'0 (bandas)','0 (bandas)'],
  ['Total de viajes manuales por día',fm(m1.tot,0),m2.trips,'0'],
  ['Bloques por viaje',MAN.capBl,P.cap+' (≈1 t)','—'],
  ['Trabajadores por viaje','2','1','0 (supervisión)'],
  ['Horas-hombre/día en transporte',fm(hh1,1),fm(hh2,2),'Solo supervisión'],
  ['Costo diario del transporte (mano de obra o depreciación)','$'+fm(SC[0].dc,0),'$'+fm(SC[1].dc,0),'$'+fm(SC[2].dc,0)+' (depreciación + 1 supervisor)'],
  ['Inversión nueva en maquinaria','$0','$0 (ya existe)','$'+fm(AUTO.inv,0)+' (ejemplo)'],
  ['Ritmo necesario','1 viaje cada '+fm(ritmoM,0)+' s','1 viaje cada '+fm(ritmoS,0)+' min','Continuo automático'],
  ['Esfuerzo físico','Alto','Bajo','Mínimo'],
  ['El trabajo se cumple (1,800 bloques)','Sí, pero más lento','Sí','Sí, y más rápido'],
  ['Riesgo de no cumplir la producción diaria','Alto','Bajo','Bajo']]);};

/* ---------- contenidos de los nuevos temas ---------- */
const SERV={A:'Alumbrado exterior y CCTV',B:'Agua, drenaje, aire acondicionado, voz y datos',C1:'Alumbrado y techumbre',C2:'Contactos 220 V para el cargador',C3:'Alumbrado y control de inventario',C4:'Señalización',C5:'Tablero principal → T1 oficinas, T2 zona media hasta curado, T3 producción y materia prima',D1:'Agua, contactos 220 V y extracción',E1:'12 luminarias y CCTV',F1:'Señalización roja de no conforme',F2:'Señalización horizontal y cruce peatonal',G1:'Agua para humectación y lonas',H:'Fuerza desde T3, agua de la cisterna (16.5 m³) y aire comprimido',I:'Muros de contención; energía desde T3',J:'Drenaje pluvial y alumbrado'};
const STF={A:'1 guardia',B:'8 administrativos',C1:'—',C2:'1 montacarguista',C3:'1 encargado',C4:'—',C5:'Mantenimiento',D1:'2 técnicos',E1:'5 (almacén P.T.)',F1:'—',F2:'Inspector de lote',G1:'2 operarios',H:'4 (3 operarios + jefe)',I:'6 operarios',J:'9 (choferes y ayudantes)'};
const hojaRows=s=>s.eq.rows.map(r=>{const rm=REQ[r.k].rooms.map(c=>s.rm[Object.keys(s.rm).find(k=>s.rm[k].some(q=>q.code===c))]?.find(q=>q.code===c)).filter(Boolean);return[r.n,fm(r.req),fm(r.asg),rm.map(q=>q.c).join(' / ')||'—',rm.map(q=>q.e).join('; ')||'—',STF[r.k],SERV[r.k],stc(r.st)];});
const holgCell=r=>`<span class="${r.st}">${fm(r.h)} (${fm(r.pc*100,1)} %)</span>`;
const holgTable=()=>T(['Función',...SC.flatMap(s=>[s.name+' req.','asig.','holgura'])],REQK.map((k,i)=>[REQ[k].n,...SC.flatMap(s=>{const r=s.eq.rows[i];return[fm(r.req),fm(r.asg),holgCell(r)];})]));
const eqSum=()=>T(['Opción','Funciones que cumplen','Violaciones ('+M('h<0','h < 0')+')','Sobreasignadas ('+M(String.raw`h>12\%`,'h > 12 %')+')','Déficit total (m²)','Espacio sobrante (m²)'],SC.map(s=>[s.name,`${s.eq.ok} de ${s.eq.rows.length}`,s.eq.bad,s.eq.over,fm(s.eq.def),fm(s.eq.waste)]));
const sysHTML=s=>{const b=bandSys(s);return T(['Franja','Departamentos','Ecuación',M('A_k','Aₖ')+' (m²)',M('x_k','xₖ')+' (m)'],b.map((q,i)=>[i+1,q.name,M(String.raw`${tn(q.w)}\,x_{${i+1}}=${tn(q.a)}`,`${fm(q.w)} · x${i+1} = ${fm(q.a)}`),fm(q.a),fm(q.x)]).concat([['Σ','Restricción de igualdad',M(String.raw`\sum_k x_k=141.50`,'Σ xₖ = 141.50'),fm(b.reduce((t,q)=>t+q.a,0)),'<b>'+fm(s.len)+'</b>']]));};
const matHTML=s=>{const b=bandSys(s),n=b.length,BR='\\\\',rows=b.map((q,i)=>'│ '+Array.from({length:n},(_,j)=>String(j===i?q.w:0).padStart(3)).join(' ')+' │ x'+String(i+1).padEnd(2)+'│ = │ '+fm(q.a).padStart(6)+' │');rows.push('│ '+Array.from({length:n},()=>'  1').join(' ')+' │    │ = │ 141.50 │');
 const A=b.map((q,i)=>Array.from({length:n},(_,j)=>j===i?tn(q.w):'0').join(' & ')).concat([Array(n).fill('1').join(' & ')]).join(BR),X=b.map((_,i)=>`x_{${i+1}}`).join(BR),Bv=b.map(q=>tn(q.a)).concat(['141.50']).join(BR);
 return MB(String.raw`\begin{bmatrix}${A}\end{bmatrix}\begin{bmatrix}${X}\end{bmatrix}=\begin{bmatrix}${Bv}\end{bmatrix}`,rows.join('\n'));};
const ineqHTML=()=>T(['Función','Inecuación de superficie mínima (opción 2)','Req. opción 1','Req. opción 2','Req. opción 3'],REQK.map(k=>{const it=reqItems(k,2);return[REQ[k].n,MD(String.raw`\begin{aligned}A\geq{}&`+it.map(([d,q,u],j)=>(j?'+{}&':'')+String.raw`${tn(q)}\times ${tn(u)}&&{\small ${texText('('+d+')')}}`).join('\\\\')+String.raw`\end{aligned}`,'A ≥ '+it.map(([d,q,u])=>`${q} × ${fm(u)} (${d})`).join(' + ')),fm(reqOf(k,1)),fm(reqOf(k,2)),fm(reqOf(k,3))];}));
const eqCharts=(a,b)=>{const lab=REQK.map(k=>REQ[k].n.replace(' (con cisterna)',''));gbar(a,'Área requerida vs. área asignada por función (m²)',lab,[{l:'Requerida (opción 2)',v:REQK.map(k=>+reqOf(k,2).toFixed(1)),c:'#f59e0b'},...SC.map((s,i)=>({l:s.name+' asignada',v:s.eq.rows.map(r=>+r.asg.toFixed(1)),c:OPC[i]}))],860,360,'m²');
 gbar(b,'Holgura operativa h = A asignada − A requerida (m²)',lab,SC.map((s,i)=>({l:s.name,v:s.eq.rows.map(r=>+r.h.toFixed(1)),c:OPC[i]})),860,360,'m²');};
const relTable=()=>T(['Par','Rel.','Motivo',...SC.map(s=>s.name)],GREL.map((r,i)=>[r[0]+'–'+r[1],ltr(r[2]),r[3],...SC.map(s=>{const q=s.gr.rel[i];return !q.ex?'<span class="over">— ausente</span>':q.l==='X'?(q.ad?'<b class="bad">✘ adyacentes</b>':'<b class="ok">✔ separados</b>'):(q.ad?'<b class="ok">✔ +'+q.pts+'</b>':'<span class="bad">✘ 0</span>');})]));
const grSum=()=>T(['Indicador',...SC.map(s=>s.name)],[['Vértices '+M('V')+' (recintos)',...SC.map(s=>s.gr.V)],['Aristas '+M('E')+' (muros compartidos ≥ 1 m)',...SC.map(s=>s.gr.E)],['Caras '+M('F=E-V+2','F = E − V + 2')+' (Euler)',...SC.map(s=>s.gr.F)],['¿'+M(String.raw`E\leq 3V-6`,'E ≤ 3V − 6')+'? (planar)',...SC.map(s=>yn(s.gr.planar))],['Relaciones satisfechas (puntos / máx.)',...SC.map(s=>`${s.gr.S} / ${s.gr.smax} = ${fm(s.gr.eff*100,1)} %`)],['Relaciones X violadas',...SC.map(s=>s.gr.xv.length?s.gr.xv.map(r=>r.a+'–'+r.b).join(', '):'0')],['Rutas peatonales cortadas',...SC.map(s=>{const p=s.gr.ped.filter(q=>!q.ad);return p.length?p.map(q=>q.a+'–'+q.b).join(', '):'0';})],['<b>Cruces peatón–carga</b>',...SC.map(s=>'<b>'+s.gr.cr+'</b>')],['Cobertura del árbol crítico',...SC.map(s=>fm(s.gr.tcov*100,1)+' %')],['Flujo del SHA entre recintos adyacentes',...SC.map(s=>fm(s.gr.cov*100,1)+' %')],['Recintos ausentes',...SC.map(s=>s.gr.missing.length?s.gr.missing.map(n=>GN[n]).join(', '):'—')]]);
const mcDistTable=()=>T(['Flujo','Viajes/día',...SC.map(s=>s.name+' '+M(String.raw`|\Delta x|+|\Delta y|`,'|Δx|+|Δy|')+' (m)')],FL.map((r,i)=>[`${r.a}→${r.b} · ${r.d}`,r.tr,...SC.map(s=>{const q=s.mc.rows[i];return M(String.raw`${tn(q.dx,1)}+${tn(q.dy,1)}=\mathbf{${tn(q.d,1)}}`,`${fm(q.dx,1)} + ${fm(q.dy,1)} = ${fm(q.d,1)}`);})]));
const centTable=()=>T(['Dep.',...SC.map(s=>s.name+' (x, y)')],[...IDS].map(k=>[dn(k),...SC.map(s=>s.ras.dept[k]?`(${fm(s.ras.cx[k],1)}, ${fm(s.ras.cy[k],1)})`:'—')]));
const mcCostTable=()=>T(['Flujo',...SC.map(s=>s.name+' $')],FL.map((r,i)=>[`${r.a}→${r.b} · ${r.d}`,...SC.map(s=>fm(s.mc.rows[i].z))]).concat([['<b>Z total (MXN/día)</b>',...SC.map(s=>'<b>'+fm(s.mc.Z)+'</b>')]]));
const mcBandTable=()=>T(['Indicador',...SC.map(s=>s.name)],[['Celdas de 0.25 m (16 por m²)',...SC.map(s=>fm(s.ras.nx*s.ras.ny,0))],['Bandas (franjas) en el barrido',...SC.map(s=>s.bs.length)],['Superficie de vialidades (m²)',...SC.map(s=>fm(s.ras.vial))],['Área libre sin asignar (m²)',...SC.map(s=>fm(s.ras.libre))],['Fragmentación (piezas extra de un departamento)',...SC.map(s=>s.mc.fragN)],['Recintos incrustados en otro departamento',...SC.map(s=>s.mc.ins.length?s.mc.ins.map(r=>r.code+' '+r.n).join(', '):'0')],['Invasión de bandas (m²)',...SC.map(s=>fm(s.mc.intrM2))],['¿Bandas regulares y contiguas?',...SC.map(s=>yn(!s.mc.fragN&&!s.mc.ins.length&&s.mc.intrM2<2))]]);
const mcCharts=id=>gbar(id,'CRAFT vs. MCRAFT · costo de manejo de materiales (MXN/día)',SC.map(s=>s.name),[{l:'CRAFT (eje longitudinal)',v:SC.map(s=>+s.cost.toFixed(2)),c:'#9ca3af'},{l:'MCRAFT (rectilíneo |Δx|+|Δy|)',v:SC.map(s=>+s.mc.Z.toFixed(2)),c:'#1f2937'}],620,320,'MXN/día');

const METHODS={
ecuaciones:{n:1,short:'Ecuaciones lineales',t:'Tema 1 · Sistemas de ecuaciones lineales · determinación de espacios',steps:[
 {t:'1. Planteamiento y capacidad',h:()=>`<div class="box"><p>En la <b>Fase II del SLP (Sección 3, determinación de espacios)</b> la superficie de cada área no se supone: se <b>calcula</b>. Se plantea el sistema mínimo y necesario de ecuaciones e inecuaciones lineales con los datos de capacidad: máquina QT4-16, operadores, estantes de curado, tarimas, pasillos y normatividad.</p><p><b>Variables:</b> ${M('x_k','xₖ')} = largo de la franja ${M('k')} (m) y ${M('A_k','Aₖ')} = superficie asignada a cada función (m²). <b>Parámetros fijos:</b> nave central de 18.00 m, dos caminos laterales de 4.00 m, largo de 141.50 m y producción de ${fm(P.blocks,0)} bloques por día.</p></div>`+T(['Ecuación','Forma','Sustitución','Resultado','Uso en el layout'],CAPEQ())+expBtn('ec-cap','ecuaciones')},
 {t:'2. Sistema lineal de franjas',h:()=>`<div class="box"><p>Cada franja ocupa el ancho de la nave, así que su largo sale de una ecuación lineal: ${M(String.raw`18\,x_k=A_k`,'18 · xₖ = Aₖ')} (en el patio de maniobras ${M(String.raw`26\,x_J=A_J`,'26 · x_J = A_J')}). El sistema se cierra con la restricción de igualdad ${M(String.raw`\sum_k x_k=141.50\ \text{m}`,'Σ xₖ = 141.50 m')}. En forma matricial ${M(String.raw`A\,\mathbf{x}=\mathbf{b}`,'A·x = b')} (opción 2):</p></div>${matHTML(SC[1])}`+SC.map(s=>`<h3>${ot(s)}</h3>`+sysHTML(s)).join('')+`<div class="box"><p>Las tres opciones llenan exactamente los 141.50 m del predio; lo que cambia es <b>cómo se reparte</b> la superficie entre funciones. Por eso la comprobación decisiva está en las inecuaciones del siguiente paso.</p></div>`+expBtn('ec-sis','ecuaciones')},
 {t:'3. Inecuaciones de superficie mínima',h:()=>`<div class="box"><p>Cada función debe cumplir ${M(String.raw`A_{\text{asig}}\geq A_{\text{req}}=\sum_i n_i\,a_i`,'A_asig ≥ A_req = Σ nᵢ · aᵢ')}, donde ${M('n_i','nᵢ')} es la cantidad de equipo, personas, tarimas o pasillos y ${M('a_i','aᵢ')} su superficie con holgura normativa. Producción, curado y materia prima cambian con el sistema de transporte: el manual necesita carretillas y pasillos de carretilla; el automatizado necesita apiladora, transportador de transferencia y línea de transferencia en curado.</p></div>`+ineqHTML()+expBtn('ec-req','ecuaciones')},
 {t:'4. Holguras por opción',h:()=>`<div class="box"><p><b>Holgura operativa</b> ${M(String.raw`h=A_{\text{asig}}-A_{\text{req}}`,'h = A_asig − A_req')}. Criterio: <span class="ok">${M(String.raw`0\leq h\leq 12\%`,'0 ≤ h ≤ 12 %')}</span> cumple sin desperdicio; <span class="bad">${M('h<0','h < 0')}</span> viola la restricción (no cabe el equipo o el pasillo); <span class="over">${M(String.raw`h>12\%`,'h > 12 %')}</span> es superficie sobreasignada que se paga sin usarse. El área asignada se mide en la cuadrícula del plano: si un recinto está incrustado dentro de otro, le quita superficie real.</p></div>`+holgTable()+eqSum()+expBtn('ec-hol','ecuaciones')+`<div class="cgrid1">${cv_('cE1',860,360)}${cv_('cE2',860,360)}</div>`+expBtn('ec-chart','ecuaciones'),p:()=>eqCharts('cE1','cE2')},
 {t:'5. Hoja de resumen y resultado',h:()=>{const b=SC.reduce((a,s)=>s.eq.idx>a.eq.idx?s:a,SC[0]);return`<div class="box"><p class="win">${b.name}: ${b.eq.ok} de ${b.eq.rows.length} funciones cumplen sin violaciones ni desperdicio.</p><p>${SC.filter(s=>s!==b).map(s=>`${s.name}: ${s.eq.bad} violaciones (${s.eq.rows.filter(r=>r.st==='bad').map(r=>r.n).join(', ')||'ninguna'}) y ${s.eq.over} funciones sobreasignadas (${s.eq.rows.filter(r=>r.st==='over').map(r=>r.n).join(', ')||'ninguna'}).`).join(' ')}</p></div><h3>Hoja de resumen de características físicas · ${b.name}</h3>`+T(['Función','A req. (m²)','A asig. (m²)','Dimensiones (m)','Equipo / mobiliario','Personal','Servicios','Estado'],hojaRows(b))+expBtn('ec-hoja','ecuaciones');}}]},
grafos:{n:2,short:'Teoría de grafos',t:'Tema 2 · Modelo de teoría de grafos · flujo de materiales',steps:[
 {t:'1. Grafo ponderado G = (V, E)',h:()=>`<div class="box"><p>Se construye el grafo ponderado ${M('G=(V,E)','G = (V, E)')}: cada vértice es un recinto funcional (15 vértices) y cada arista lleva un peso ${M('f_{ij}','fᵢⱼ')}. Las aristas de materiales salen de la hoja de ruta del SHA (R01–R10) en toneladas por día; se agregan los flujos peatonales y las relaciones de cercanía (A, E, I, O) y de rechazo (X).</p></div>${cv_('cG1',700,580)}`+T(['Arista','Contenido',M('f_{ij}','fᵢⱼ')+' (t/día)'],GSHA.map(([a,b,f,t])=>[a+' → '+b,t,fm(f,3)]))+T(['Arista peatonal','Contenido','Personas o viajes/día'],GPED.map(([a,b,p,t])=>[a+' ↔ '+b,t,p]))+expBtn('gr-grafo','grafos'),p:()=>drawGraph($('#cG1'),false)},
 {t:'2. Planaridad y estructura mínima',h:()=>`<div class="box"><p>Un grafo es <b>planar</b> si puede dibujarse sin que sus aristas se crucen; en un plano de planta, cada recinto es una cara y cada muro compartido una arista, así que la red de adyacencias de un layout siempre es planar y cumple la fórmula de Euler ${M('V-E+F=2','V − E + F = 2')} con ${M(String.raw`E\leq 3V-6`,'E ≤ 3V − 6')}.</p><p>Para reducir el grafo a su <b>estructura planar mínima sin cruces de flujo crítico</b> se obtiene el <b>árbol de expansión máximo (Kruskal)</b>: se ordenan las aristas por peso y se aceptan las que no forman ciclo hasta conectar los ${GNK.length} recintos con ${GNK.length-1} aristas. Ese árbol es la topología mínima que la distribución debe respetar como adyacencias.</p></div>${cv_('cG2',700,580)}`+T(['#','Arista del árbol crítico','Peso','Contenido'],MST.T.map((e,i)=>[i+1,e.a+' – '+e.b,fm(e.w,2),e.t.join(' · ')]))+expBtn('gr-arbol','grafos'),p:()=>drawGraph($('#cG2'),true)},
 {t:'3. Grafo dual de adyacencia',h:()=>`<div class="box"><p>El <b>grafo dual</b> de cada plano pone un vértice en el centroide de cada recinto y une dos vértices cuando comparten un muro de al menos 1 m (medido en la cuadrícula de 0.25 m). Verde: relación deseada que sí se cumple. Rojo continuo: relación X que quedó pegada. Rojo discontinuo: ruta peatonal que debe cruzar zonas de carga.</p></div><div class="scroll"><canvas id="cG3" width="600" height="660"></canvas></div>`+grSum()+expBtn('gr-dual','grafos'),p:()=>drawDual($('#cG3'))},
 {t:'4. Evaluación topológica',h:()=>`<div class="box"><p>Cada relación entre recintos suma su peso si los recintos son adyacentes (A = 4, E = 3, I = 2, O = 1) y una relación X resta 4 si quedan pegados. Los <b>cruces peatón–carga</b> cuentan las rutas peatonales que no tienen adyacencia directa más las relaciones X violadas.</p></div>`+relTable()+`<div class="cgrid">${cv_('cG4')}${cv_('cG5')}</div>`+expBtn('gr-eval','grafos'),p:()=>{bar('cG4','Relaciones satisfechas en el grafo dual',SC.map(s=>+(s.gr.eff*100).toFixed(1)),'%');bar('cG5','Cruces peatón–carga',SC.map(s=>s.gr.cr),'cruces');}},
 {t:'5. Resultado',h:()=>{const b=SC.reduce((a,s)=>s.gr.eff>a.gr.eff?s:a,SC[0]);return`<div class="box"><p class="win">Topología más limpia: ${b.name} (${fm(b.gr.eff*100,1)} % de relaciones satisfechas y ${b.gr.cr} cruces peatón–carga).</p><p>En la ${b.name} el flujo pesado J → I → H → G → F → E avanza por franjas contiguas, la zona de control separa el producto defectuoso del producto terminado, el laboratorio toca al curado y al defectuoso, y el flujo peatonal A ↔ B ↔ motos queda del lado de la entrada sin atravesar zonas de montacargas. ${SC.filter(s=>s!==b).map(s=>`${s.name}: ${fm(s.gr.eff*100,1)} % y ${s.gr.cr} cruces (${[...s.gr.xv.map(r=>'X '+r.a+'–'+r.b),...s.gr.ped.filter(p=>!p.ad).map(p=>'ruta '+p.a+'–'+p.b+' cortada'),...s.gr.missing.map(n=>'sin '+GN[n].toLowerCase())].join(', ')}).`).join(' ')}</p></div>`+grSum()+expBtn('gr-res','grafos');}}]},
corelap:{n:3,short:'CORELAP',t:'Tema 3 · Método CORELAP · TCR y diagrama de espacios',steps:[
 {t:'1. TCR',h:()=>{const c=coreOrder();return`<div class="box"><p>El <b>Total Closeness Rating</b> de cada departamento suma los valores numéricos de sus relaciones con los demás (A=6, E=5, I=4, O=3, U=2, X=1). El de mayor TCR entra primero al plano.</p></div>`+T(['Dep.','Nombre','A','E','I','O','U','X','TCR'],[...IDS].map(k=>{const n={A:0,E:0,I:0,O:0,U:0,X:0};[...IDS].filter(x=>x!==k).forEach(x=>n[rel(k,x)]++);return[k,DEP[k].n,n.A,n.E,n.I,n.O,n.U,n.X,c.t[k]];}))+expBtn('corelap-tcr','corelap');}},
 {t:'2. Orden de colocación',h:()=>{const c=coreOrder();return`<div class="box"><p>Se coloca primero el de mayor TCR; después, el que tiene la relación más fuerte con los ya colocados (desempate por suma y por TCR).</p></div>`+T(['Orden','Dep.','Criterio'],c.seq.map((q,i)=>[i+1,dn(q.k),q.why]))+`<p class="win">Secuencia CORELAP: ${c.seq.map(q=>q.k).join('-')}</p>`+expBtn('corelap-orden','corelap');}},
 {t:'3. Puntaje por opción',h:()=>`<div class="box"><p>Cada opción se califica con los pesos de CORELAP sobre los pares contiguos y se resta el peso A (6) por cada departamento fragmentado en varias franjas. Máximo teórico: ${maxW(W_CORE)} pts.</p></div>`+T(['Opción','Orden','Puntaje','Eficiencia'],SC.map(s=>[s.name,[...s.o].join('-'),s.co,fm(s.coE*100,1)+'%']))+expBtn('corelap-puntaje','corelap')},
 {t:'4. Diagrama de espacios',h:()=>`<div class="box"><p>Diagrama de relación de espacios (SLP): cada actividad con su área a escala dentro del predio de 26 m, entrada abajo. La línea roja es la ruta de patines Producción→Curado.</p></div><h3>Diagrama de relación de espacios (Muther, fig. 8-2)</h3><div class="cgrid">${SC.map(s=>cv_('sr'+s.id,640,640)).join('')}</div><h3>Plano a escala</h3><div class="row">${SC.map(s=>cv_('mp'+s.id,100,100)).join('')}</div>`+expBtn('corelap-espacios','corelap'),p:()=>SC.forEach(s=>{drawSRD($('#sr'+s.id),s);drawPlan($('#mp'+s.id),s,5,true);})},
 {t:'5. Resultado',h:()=>`<div class="box">${winT(tops(s=>s.co),'Mejor CORELAP','EMPATE en CORELAP',t=>t.co+' pts')}</div>`+cv_('c1')+expBtn('corelap-resultado','corelap'),p:()=>bar('c1','Puntaje CORELAP',SC.map(s=>s.co),'pts')}]},
aldep:{n:4,short:'ALDEP',t:'Tema 4 · Método ALDEP · barrido y diagrama de relaciones',steps:[
 {t:'1. Carta de relaciones',h:()=>`<div class="box">${REL_TXT}</div>`+bookBlock()+expBtn('aldep-carta','aldep')+T(['Par','Rel.','Motivos','S'],relRows())+expBtn('aldep-pares','aldep'),p:()=>drawRelChart($('#rchart'))},
 {t:'2. Pesos',h:()=>`<div class="box"><p>ALDEP recorre la distribución en un <b>barrido</b> y suma un peso por cada par de departamentos que quedan contiguos. Pesos: A=64, E=16, I=4, O=1, U=0, X=−1024 (castiga fuertemente lo no deseable). Además, cada departamento debe quedar contiguo: si sus recintos se reparten en franjas distintas se resta el peso A (64) por cada fragmento. ${M(String.raw`\text{Eficiencia}=\dfrac{\text{puntaje}}{\text{máximo teórico}}`,'La eficiencia = puntaje ÷ máximo teórico')} (${maxW(W_ALDEP)} pts).</p></div>`+T(['Rel.','Peso'],Object.keys(W_ALDEP).map(l=>[ltr(l),W_ALDEP[l]]))+expBtn('aldep-pesos','aldep')},
 {t:'3. Barrido por opción',h:()=>SC.map(s=>`<h3>${ot(s)}</h3>`+T(['Par contiguo','Rel.','Peso'],padj(s.o).map(([a,b])=>[a+'–'+b,ltr(rel(a,b)),W_ALDEP[rel(a,b)]]).concat(frag(s.o)?[['Departamento fragmentado ×'+frag(s.o),ltr('A'),-frag(s.o)*W_ALDEP.A]]:[]))+`<p class="win">Puntaje ${s.al} · eficiencia ${fm(s.alE*100,1)}%</p>`).join('')+expBtn('aldep-barrido','aldep')},
 {t:'4. Diagrama de relaciones',h:()=>`<div class="box"><p>Diagrama de relación de actividades (SLP): 4 líneas = A, 3 = E, 2 = I, 1 = O, zigzag = X.</p></div>${legendHTML()}<div class="cgrid">${SC.map(s=>cv_('ard'+s.id,380,380)).join('')}</div>`+expBtn('aldep-diagrama','aldep'),p:()=>SC.forEach(s=>drawARD($('#ard'+s.id),s))},
 {t:'5. Resultado',h:()=>`<div class="box">${winT(tops(s=>s.al),'Mejor ALDEP','EMPATE en ALDEP',t=>t.al+' pts')}<p>Puntaje mayor = más relaciones importantes contiguas y ninguna X junto.</p></div>`+cv_('c1')+expBtn('aldep-resultado','aldep'),p:()=>bar('c1','Puntaje ALDEP',SC.map(s=>s.al),'pts')}]},
craft:{n:5,short:'CRAFT',t:'Tema 5 · Método CRAFT · flujos, costos y patines',steps:[
 {t:'1. Carta De–A',h:()=>`<div class="box"><p>Carta de recorridos (From-To): viajes por día entre departamentos. El flujo H→G se calcula con la producción: ${M(String.raw`\dfrac{${tn(P.blocks,0)}\ \text{bloques}}{${P.cap}\ \text{por viaje}}=\mathbf{${Math.ceil(P.blocks/P.cap)}}\ \text{viajes}`,`${fm(P.blocks,0)} bloques ÷ ${P.cap} por viaje = ${Math.ceil(P.blocks/P.cap)} viajes`)}. Se incluye la ruta R07 del SHA (muestras de curado al laboratorio). Los costos unitarios son los mismos en las 3 opciones: ${M(String.raw`C=\dfrac{k\cdot 2}{v\cdot 3600}`,'C = k·2 ÷ (v·3600)')} MXN por viaje·metro.</p></div>`+T(['De','A','Flujo','Modo','Viajes/día','$/viaje·m'],FL.map(r=>[r.a,r.b,r.d,r.m,r.tr,fm(r.c,4)]))+expBtn('craft-dea','craft')+'<h3>Matriz De–A (viajes por día)</h3>'+ftHTML()+expBtn('craft-matriz','craft')},
 {t:'2. Distancias',h:()=>`<div class="box"><p>Distancia = diferencia entre los <b>centroides reales</b> de cada departamento sobre el eje longitudinal (m desde la entrada), medidos en la cuadrícula del plano. Si un flujo sale de un recinto específico (montacargas o EPP) se usa el centroide de ese recinto.</p></div>`+T(['Dep.',...SC.map(s=>s.name)],[...IDS].map(k=>[dn(k),...SC.map(s=>fm(cent(s.o)[k],1)+' m')]))+expBtn('craft-distancias','craft')},
 {t:'3. Costos por flujo',h:()=>`<div class="box"><p>${M(String.raw`\text{Costo}=\text{viajes}\times\dfrac{\$}{\text{viaje}\cdot\text{m}}\times\text{distancia}`,'Costo = viajes × $/viaje·m × distancia')}. Este cálculo es el costo del flujo base: usa patines para las 3 opciones y los mismos costos unitarios; solo cambia la distancia. Pero el costo real del transporte NO es el mismo en las 3: el manual se paga con mano de obra (sueldos), el semiautomático usa patines y bandas que ya existen, y el automatizado exige comprar maquinaria nueva. Ese análisis, con sus propios viajes, sueldos e inversión, está en el paso 7.</p></div>`+T(['Flujo',...SC.map(s=>s.name+' (m)'),...SC.map(s=>'$ '+s.name)],FL.map(r=>[r.a+'→'+r.b,...SC.map(s=>fm(fdist(s,r),1)),...SC.map(s=>fm(r.tr*r.c*fdist(s,r)))]).concat([['TOTAL','','','',...SC.map(s=>'<b>'+fm(s.cost)+'</b>')]]))+expBtn('craft-costos','craft')},
 {t:'4. Patines (1,800 bl/día)',h:()=>`<div class="box"><p><b>Viajes Producción→Curado con patines hidráulicos.</b> ${M(String.raw`\text{Jornada efectiva}=${P.hrs}\ \text{h}\times ${P.eff*100}\%=${tn(EFF(),0)}\ \text{s}`,`Jornada efectiva = ${P.hrs} h × ${P.eff*100}% = ${fm(EFF(),0)} s`)}. ${M(String.raw`\text{Ciclo}=\dfrac{2\,d}{v}+\text{maniobra}\ (${P.hand}\ \text{s})`,`Ciclo = 2·d/v + maniobra (${P.hand} s)`)} con ${M(String.raw`v=${MODE.patin.v}\ \text{m/s}`,`v=${MODE.patin.v} m/s`)}. ${M(String.raw`\text{Ocupación}=\dfrac{\text{viajes}\times\text{ciclo}}{\text{jornada efectiva}}`,'Ocupación = viajes × ciclo ÷ jornada efectiva')}; ${M(String.raw`\text{patines necesarios}=\left\lceil\text{Ocupación}\right\rceil`,'patines necesarios = redondeo hacia arriba')} (redondeo hacia arriba).</p>
  <div class="inl"><label>Bloques/día<input id="pB" type="number" value="${P.blocks}"></label><label>Bloques/viaje<input id="pC" type="number" value="${P.cap}"></label><label>Patines<input id="pP" type="number" value="${P.patines}"></label><label>Horas<input id="pH" type="number" value="${P.hrs}"></label><label>Maniobra s<input id="pM" type="number" value="${P.hand}"></label><button class="btn" id="pGo">Recalcular</button></div></div>`+patTable()+expBtn('craft-patines','craft'),
  p:()=>{$('#pGo').onclick=()=>{P.blocks=+$('#pB').value||1800;P.cap=+$('#pC').value||75;P.patines=+$('#pP').value||2;P.hrs=+$('#pH').value||7;P.hand=+$('#pM').value||60;recalc();renderMethod();};}},
 {t:'5. Intercambio por pares',h:()=>`<div class="box"><p>CRAFT parte de una distribución y prueba intercambiar pares de departamentos de superficie semejante (diferencia ≤ 15 %, para que el intercambio no deforme las franjas; A, B y J fijos); acepta el intercambio que más reduce el costo hasta que ya no hay mejora.</p></div>`+T(['Opción','Inicial','Intercambios','Costo final','Ahorro'],SC.map(s=>[s.name,'$'+fm(s.cost),s.cv.sw.join(', ')||'ninguno','$'+fm(s.cv.hist[s.cv.hist.length-1])+' ('+s.cv.final.split('').join('-')+')',fm(s.cost-s.cv.hist[s.cv.hist.length-1])]))+expBtn('craft-intercambio','craft')},
 {t:'6. Resultado',h:()=>`<div class="box">${winT(tops(s=>s.cost,-1),'Menor costo CRAFT','EMPATE en costo CRAFT',t=>'$'+fm(t.cost)+' MXN/día')}</div><div class="box"><p>Este es el costo del flujo base (viajes × costo por metro × distancia). El costo real del transporte cambia con el sistema: la opción 1 se paga con mano de obra, la 2 usa equipo que ya existe y la 3 exige comprar maquinaria. El análisis completo está en el paso 7.</p></div><div class="cgrid">${cv_('c1')}${cv_('c2')}</div>`+expBtn('craft-resultado','craft'),p:()=>{bar('c1','Costo de transporte CRAFT',SC.map(s=>Math.round(s.cost)),'MXN/día');bar('c2','Ocupación de patines',SC.map(s=>+s.pat.util.toFixed(2)),'patines');}},
 {t:'7. Sistemas de transporte: manual, semiautomático y automatizado',h:()=>transporteHTML()+expBtn('craft-sistemas','craft')}]},
mcraft:{n:6,short:'MCRAFT',t:'Tema 6 · Método MCRAFT · mejora por bandas rectangulares',steps:[
 {t:'1. CRAFT vs. MCRAFT y discretización',h:()=>`<div class="box"><p><b>CRAFT</b> intercambia departamentos por pares midiendo la distancia entre centroides; al intercambiar áreas desiguales deforma los departamentos. <b>MCRAFT</b> (<i>Modified CRAFT</i>) discretiza los m² calculados en una cuadrícula del predio (26.00 × 141.50 m) y los acomoda por <b>bandas rectangulares de ancho fijo</b>: 18.00 m de nave central más 4.00 m de vialidad a cada lado (26.00 m en el patio). Un departamento debe ocupar celdas contiguas de su banda; los recintos incrustados en otro departamento rompen la banda.</p><p>Costo total de manejo: ${M(String.raw`Z=\sum\text{viajes}\cdot C\cdot\left(|\Delta x|+|\Delta y|\right)`,'Z = Σ viajes · C · (|Δx| + |Δy|)')}, con distancias rectilíneas entre centroides de celdas.</p></div><div class="scroll"><canvas id="cM1" width="600" height="640"></canvas></div>`+mcBandTable()+expBtn('mc-bandas','mcraft'),p:()=>drawBands($('#cM1'))},
 {t:'2. Matriz de distancias rectilíneas',h:()=>`<div class="box"><p>Centroide de cada departamento = promedio de las coordenadas de sus celdas (x a lo ancho, y desde la entrada). La distancia rectilínea suma el desplazamiento lateral y el longitudinal, como se recorre una nave con pasillos ortogonales.</p></div><h3>Centroides (m)</h3>`+centTable()+`<h3>Distancias rectilíneas por flujo</h3>`+mcDistTable()+expBtn('mc-dist','mcraft')},
 {t:'3. Costo total Z',h:()=>`<div class="box"><p>${M(String.raw`Z_{\text{flujo}}=\text{viajes}\times\text{costo unitario}\times\text{distancia rectilínea}`,'Z por flujo = viajes × costo unitario × distancia rectilínea')}. Los costos unitarios son los mismos que en CRAFT.</p></div>`+mcCostTable()+expBtn('mc-costo','mcraft')},
 {t:'4. Mejora por bandas',h:()=>{const s2=SC[1],mi=s2.mi;return`<div class="box"><p>MCRAFT mejora una distribución <b>intercambiando posiciones en el vector de barrido</b> (sin importar que las áreas sean distintas) y volviendo a llenar las bandas. Solo es aplicable a una distribución que ya está formada por bandas regulares y contiguas.</p></div>`+mcBandTable()+`<h3>Prueba de intercambios sobre la ${s2.name} (vector ${[...s2.o].join('-')})</h3>`+T(['Intercambio','Z del barrido (MXN/día)','ΔZ'],mi.tried.slice(0,8).map(t=>[t.p,fm(t.z),(t.dz>=0?'+':'')+fm(t.dz)]))+`<div class="box"><p>${mi.best?`El mejor intercambio (${mi.best.p}) reduce el barrido a $${fm(mi.best.z)}.`:`Ningún intercambio del vector reduce Z (barrido base $${fm(mi.z0)}): la secuencia de la ${s2.name} es un <b>óptimo local de MCRAFT</b>.`} ${SC.filter(s=>s!==s2).map(s=>`La ${s.name} tiene ${s.mc.ins.length} recintos incrustados y ${s.mc.fragN} fragmento(s): para barrerla habría que sacarlos de donde la propuesta los coloca.`).join(' ')}</p></div>`+expBtn('mc-mejora','mcraft');}},
 {t:'5. Resultado',h:()=>{const b=SC.reduce((a,s)=>s.mc.Z<a.mc.Z?s:a,SC[0]);return`<div class="box"><p class="win">Menor costo rectilíneo MCRAFT: ${b.name} ($${fm(b.mc.Z)} MXN/día, ${b.mc.fragN} fragmentos, ${b.mc.ins.length} recintos incrustados).</p><p>${SC.filter(s=>s!==b).map(s=>`${s.name}: $${fm(s.mc.Z)} (+${fm((s.mc.Z/b.mc.Z-1)*100,1)} %).`).join(' ')} Las bandas de la ${b.name} quedan alineadas con las 3 bahías de materia prima y las 3 bandas transportadoras (13 + 13 + 7 m): el flujo pesado avanza en línea recta por el eje de la nave.</p></div><div class="cgrid">${cv_('cM2',620,320)}</div>`+expBtn('mc-res','mcraft');},p:()=>mcCharts('cM2')}]}};
const MORD=['ecuaciones','grafos','corelap','aldep','craft','mcraft'];
const patTable=()=>T(['Concepto',...SC.map(s=>s.name)],[['Distancia H→G (m)',...SC.map(s=>fm(s.pat.d,1))],['Ciclo por viaje (s)',...SC.map(s=>fm(s.pat.cyc,1))],['Viajes totales/día',...SC.map(s=>s.pat.trips)],['Viajes por patín',...SC.map(s=>fm(s.pat.perPat,1))],['Tiempo por patín (h)',...SC.map(s=>fm(s.pat.secPat/3600,2))],['Ocupación de patines',...SC.map(s=>fm(s.pat.util,2)+' patín(es) · '+fm(s.pat.util/P.patines*100,1)+'% de la flota')],['Patines necesarios',...SC.map(s=>s.pat.need)],['Capacidad máx. (bl/día)',...SC.map(s=>fm(s.pat.maxBlocks,0))],['¿Cumple con '+P.patines+' patines?',...SC.map(s=>s.pat.ok?'<b class="ok">SÍ</b>':'<b class="bad">NO</b>')]]);
const tops=(f,dir=1)=>{const v=SC.map(f),m=dir>0?Math.max(...v):Math.min(...v);return SC.filter((_,i)=>Math.abs(v[i]-m)<.005);};
const winT=(w,a,b,fn)=>w.length>1?`<p class="win">⚖ ${b}: ${w.map(s=>s.name).join(' y ')} (${fn(w[0])}).</p>`:`<p class="win">${a}: ${w[0].name} (${fn(w[0])}).</p>`;
const tieEv=ev=>{const m=Math.max(...ev.tot),w=SC.filter((_,i)=>ev.tot[i]===m);return w.length>1?`<p class="win">⚖ EMPATE en la evaluación total (${m} pts): ${w.map(s=>s.name).join(' y ')}.</p>`:`<p class="win">Mejor evaluada: ${w[0].name} (${m} pts).</p>`;};

/* ---------- Personaje guía: imágenes en imagenes/ (ver guía de imágenes y sonidos) ---------- */
const IMG={menu:'ingeniero-pixel-13-oficina.png',hub:'ingeniero-pixel-29-sola-recepcion.png',ecuaciones:'ingeniero-pixel-41-ecuaciones-lineales.png',grafos:'ingeniero-pixel-42-teoria-grafos.png',corelap:'ingeniero-pixel-36-metodo-corelap.png',aldep:'ingeniero-pixel-35-metodo-aldep.png',craft:'ingeniero-pixel-37-metodo-craft.png',mcraft:'ingeniero-pixel-43-metodo-mcraft.png',galeria:'ingeniero-pixel-40-lupa.png',evaluacion:'ingeniero-pixel-44-evaluacion-integral.png',planos:'ingeniero-pixel-39-escribiendo-plano.png'};
const CHR=(k,t)=>`<div class="chr"><div class="chrimg"><img src="imagenes/${IMG[k]||k+'.png'}" alt="Personaje guía" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="chrph">imagenes/${IMG[k]||k+'.png'}</span></div><div class="chrtx"><span class="chrtag">GUÍA</span>${t}</div></div>`;
/* ---------- Botón Explicación: diálogo del personaje con una explicación corta de cada tabla/gráfica ---------- */
const S2=()=>SC[1];
const EXP={
 'ec-cap':'Estas ecuaciones convierten la producción de 1,800 bloques al día en cantidades físicas: viajes de patín, estantes de curado, tarimas, acopio de materia prima y anchos de vialidad. Son los datos con los que se calcula cuánto espacio necesita cada área.',
 'ec-sis':'Cada franja ocupa los 18 m de la nave, así que su largo es su área entre 18. Las tres opciones suman 141.50 m: el predio se llena completo, pero cada una reparte la superficie de forma distinta.',
 'ec-req':'Cada renglón es una inecuación: el área asignada debe ser mayor o igual que la suma del equipo, las personas y los pasillos que necesita esa área. Producción, curado y materia prima cambian según el sistema de transporte.',
 'ec-hol':()=>`La holgura es lo que sobra o falta en cada área. La ${S2().name} cumple ${S2().eq.ok} de ${S2().eq.rows.length} funciones sin violaciones ni desperdicio; la opción 1 tiene ${SC[0].eq.bad} violaciones y la opción 3 tiene ${SC[2].eq.bad}.`,
 'ec-chart':'Las barras comparan el área que cada función necesita con la que recibe en cada opción. Donde la barra de una opción queda por debajo de la requerida, el equipo o el pasillo no cabe; donde queda muy por encima, se paga espacio sin usar.',
 'ec-hoja':'La hoja de resumen junta, para cada función, el área requerida, el área asignada, las dimensiones, el equipo, el personal y los servicios. Es la base para dibujar el plano definitivo.',
 'gr-grafo':'Cada círculo es un recinto y cada línea un flujo o una relación. Las líneas negras gruesas son los flujos pesados de materiales en toneladas por día; las azules, el paso de personas.',
 'gr-arbol':'El árbol de Kruskal conserva solo las conexiones más pesadas sin formar ciclos: es la red mínima de adyacencias que el layout tiene que respetar para que el material no dé rodeos.',
 'gr-dual':()=>`El grafo dual pone un punto en cada recinto y una línea en cada muro compartido. La ${S2().name} tiene ${S2().gr.cr} cruces entre peatones y carga; las otras dos opciones tienen ${SC[0].gr.cr} y ${SC[2].gr.cr}.`,
 'gr-eval':'La tabla revisa relación por relación si los recintos quedaron juntos. Un ✔ suma puntos; un ✘ en una relación X significa que quedaron pegadas dos áreas que no deben tocarse.',
 'gr-res':'El resumen compara las tres topologías: la que satisface más relaciones y no tiene cruces entre el flujo pesado y el peatonal es la red más segura y directa.',
 'mc-bandas':'Cada columna es el predio dividido en celdas de 0.25 m pintadas por departamento. Los números marcan las bandas y las líneas rojas los recorridos rectilíneos de los flujos pesados.',
 'mc-dist':'La distancia rectilínea suma lo que se camina a lo ancho y a lo largo de la nave. Los recintos colocados en un costado o dentro de otro departamento alargan esos recorridos.',
 'mc-costo':'Z es el costo diario de mover los materiales con distancias rectilíneas. Mientras más bajo, menos se gasta en recorridos.',
 'mc-mejora':'MCRAFT prueba intercambiar posiciones del vector de barrido. Si ningún intercambio baja el costo, la secuencia ya es la mejor de su vecindario.',
 'mc-res':'La gráfica compara el costo de CRAFT (solo a lo largo) con el de MCRAFT (a lo largo y a lo ancho). MCRAFT descubre los recorridos laterales que CRAFT no ve.',
 'aldep-carta':'La carta de relaciones califica qué tan cerca debe estar cada par de áreas (A, E, I, O, U, X) y por qué.',
 'aldep-pares':'Cada renglón es un par de áreas con su vocal de cercanía, sus motivos y su puntaje.',
 'aldep-pesos':'Estos pesos convierten cada vocal en puntos: A vale mucho y X resta muchísimo.',
 'aldep-barrido':'El barrido suma los puntos de cada par de áreas vecinas en cada opción.',
 'aldep-diagrama':'Cada línea une dos áreas: más líneas, más cerca deben estar.',
 'aldep-resultado':'Gana la opción con más puntos: la que deja juntas las áreas que más se necesitan.',
 'corelap-tcr':'El TCR suma qué tan relacionada está cada área con todas las demás.',
 'corelap-orden':'Este es el orden en que CORELAP coloca las áreas en el plano, de la más conectada a la menos.',
 'corelap-puntaje':'Cada opción se califica con los pesos de CORELAP sobre sus áreas contiguas.',
 'corelap-espacios':'El diagrama muestra cada área a escala dentro del predio, con su superficie real.',
 'corelap-resultado':'Gana la opción con más puntos de cercanía según CORELAP.',
 'craft-dea':'La carta De–A muestra cuántos viajes por día van de un área a otra.',
 'craft-matriz':'La matriz resume los viajes por día entre todas las áreas.',
 'craft-distancias':'La distancia entre centroides es lo único que cambia entre una opción y otra.',
 'craft-costos':'El costo de cada flujo es viajes × costo por metro × distancia.',
 'craft-patines':'Aquí se verifica si los patines alcanzan para mover los blocks de Producción a Curado.',
 'craft-intercambio':'CRAFT prueba intercambiar áreas por pares y se queda solo con los cambios que bajan el costo.',
 'craft-resultado':'La opción con menor costo de transporte y menor ocupación de patines es la mejor.',
 'craft-sistemas':'Esta tabla compara los tres sistemas: viajes, mano de obra, inversión y tiempo. El trabajo es el mismo en los 3.',
 /* galería por tema y subtema */
 'g11a':'Ecuaciones de capacidad: de la producción diaria salen los viajes, estantes, tarimas y anchos que dimensionan cada área.',
 'g11b':()=>`Sistema lineal de franjas de la ${S2().name}: cada largo es el área entre el ancho y la suma da exactamente 141.50 m.`,
 'g11c':'Inecuaciones de superficie mínima: lo que necesita cada área según su equipo, personal y pasillos, para cada sistema de transporte.',
 'g12a':()=>`Área requerida contra asignada. La ${S2().name} queda siempre a la altura justa de lo que se necesita; las otras quedan cortas en unas áreas y sobradas en otras.`,
 'g12b':()=>`Holguras: en la ${S2().name} todas son positivas y pequeñas (de 0 a 12 %). Las barras negativas de las opciones 1 y 3 son espacios donde el equipo no cabe.`,
 'g12c':()=>`Resumen de factibilidad: ${S2().name} cumple ${S2().eq.ok} de ${S2().eq.rows.length} funciones; es la única sin violaciones ni áreas sobreasignadas.`,
 'g21a':'Grafo ponderado: los flujos del SHA en toneladas por día, los flujos peatonales y las relaciones entre los 15 recintos.',
 'g21b':'Tabla de aristas del grafo: origen, destino, contenido y peso de cada flujo de materiales.',
 'g22a':'Árbol de expansión máximo: la estructura planar mínima que conecta todos los recintos por sus flujos más pesados.',
 'g22b':()=>`Grafo dual de las tres opciones: verde es una relación cumplida, rojo un cruce. La ${S2().name} no tiene cruces entre el flujo pesado y el peatonal.`,
 'g22c':'Indicadores topológicos: vértices, aristas, caras de Euler, planaridad, relaciones cumplidas y cruces de cada opción.',
 'g22d':()=>`Relaciones satisfechas: ${fm(S2().gr.eff*100,1)} % en la ${S2().name}, contra ${fm(SC[0].gr.eff*100,1)} % y ${fm(SC[2].gr.eff*100,1)} % en las otras dos.`,
 'g31a':'El TCR mide qué tan conectada está cada área; el orden de colocación de CORELAP empieza por la más conectada.',
 'g31b':'Secuencia de colocación de CORELAP según las relaciones con las áreas ya colocadas.',
 'g32a':'Diagramas de relación de espacios: cada área a escala con las líneas de relación entre ellas.',
 'g32b':'Puntaje CORELAP de las tres opciones: más puntos es más cercanía entre áreas relacionadas.',
 'g41a':'El triángulo muestra la vocal de cercanía de cada par de áreas.',
 'g41b':'La carta de relaciones dibujada con rombos, como en el libro de Muther y Hales.',
 'g41c':'Las letras y líneas significan lo mismo en todo el SLP: A es lo más cercano y X lo no deseable.',
 'g42a':'Los diagramas de actividades muestran las relaciones entre áreas con líneas.',
 'g42b':'Puntaje ALDEP: suma de los pesos de las áreas vecinas menos los departamentos fragmentados.',
 'g51a':'La matriz De–A resume los viajes diarios entre áreas.',
 'g51b':'Costo de cada flujo en las tres opciones con los mismos costos unitarios.',
 'g51c':'Costo CRAFT total por opción: viajes × costo por metro × distancia entre centroides.',
 'g52a':'Comprobación de patines hidráulicos para mover 1,800 bloques al día de producción a curado.',
 'g52b':'Ocupación de los patines en cada opción.',
 'g52c':'Comparación de los tres sistemas de transporte: viajes, horas-hombre, costo diario e inversión.',
 'g52d':()=>`Costo diario del transporte: $${fm(SC[0].dc,0)} con carretillas, $${fm(SC[1].dc,0)} con patines y bandas existentes y $${fm(SC[2].dc,0)} con maquinaria automática.`,
 'g61a':'Discretización MCRAFT: cada opción convertida en celdas de 0.25 m dentro de bandas de ancho fijo.',
 'g61b':'Indicadores de bandas: fragmentos, recintos incrustados e invasión de bandas en cada opción.',
 'g62a':()=>`CRAFT contra MCRAFT: con distancias rectilíneas la ${SC.reduce((a,s)=>s.mc.Z<a.mc.Z?s:a,SC[0]).name} conserva el menor costo de manejo.`,
 'g62b':'Costo Z por flujo con distancias rectilíneas entre centroides de celdas.',
 'g71a':'La evaluación pondera todos los factores y da el puntaje total de cada opción.',
 'g71b':'Puntaje total ponderado de las tres opciones.',
 'g71c':'Espacio de maniobra disponible en producción en cada opción.',
 'g72a':'Los tres planos a escala, uno por opción, con la entrada abajo.',
 'plan-plano':'El plano final de la opción elegida, con la entrada abajo.',
 'plan-recintos':'Cada renglón es un recinto con su área, sus cotas y su equipo.',
 'plan-departamentos':'Cada departamento con su superficie, su personal y sus vecinos.',
 'plan-hoja':'La hoja de resumen de características físicas de esta opción: área requerida, asignada y holgura de cada función.'};
const expTxt=k=>{const v=EXP[k];return typeof v==='function'?v():v||'';};
const expBtn=(k,img)=>`<button class="btn expbtn" data-k="${k}">Explicación</button><div class="expbox hidden" id="exp-${k}">${CHR(img,expTxt(k))}<button class="btn alt expclose">Cerrar</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('.expbtn');if(b){const box=document.getElementById('exp-'+b.dataset.k);$$('.expbox').forEach(x=>x.classList.add('hidden'));if(box)box.classList.remove('hidden');return;}const c=e.target.closest('.expclose');if(c)c.closest('.expbox').classList.add('hidden');});
const TUTIMG=['ingeniero-pixel-21-habitacion.png','ingeniero-pixel-22-habitacion-pizarra.png','ingeniero-pixel-23-sala-juntas.png','ingeniero-pixel-29-sola-recepcion.png','ingeniero-pixel-34-iconos-ingenieria.png','ingeniero-pixel-41-ecuaciones-lineales.png','ingeniero-pixel-42-teoria-grafos.png','ingeniero-pixel-36-metodo-corelap.png','ingeniero-pixel-35-metodo-aldep.png','ingeniero-pixel-37-metodo-craft.png','ingeniero-pixel-43-metodo-mcraft.png'];
const SAY={
 menu:'Bienvenido al panel de trabajo. Abra los métodos para ver cada cálculo paso a paso, la galería para comparar resultados por tema y los planos finales para descargarlos.',
 hub:'Recorra los seis temas en orden: primero se calculan los espacios con ecuaciones lineales, luego se modela el flujo con grafos y después se aplican CORELAP, ALDEP, CRAFT y MCRAFT. Las tres opciones usan las mismas áreas y los mismos costos unitarios; cambian la distribución y el sistema de transporte: manual, semiautomático o automatizado.',
 ecuaciones:['Primero se calcula el espacio. Con la producción de 1,800 bloques al día se obtienen los viajes de patín, los estantes de curado, las tarimas y el acopio de materia prima.','Cada franja mide 18 m de ancho, así que su largo es su área entre 18. Las tres opciones llenan los 141.50 m del predio.','Ahora cada área tiene una inecuación: su superficie debe alcanzar para el equipo, las personas y los pasillos. El sistema de transporte cambia lo que necesitan producción, curado y materia prima.','Compare las holguras: una holgura negativa significa que algo no cabe, y una muy grande que se paga espacio sin usar. Revise cuál opción cumple todas sin excederse.','La hoja de resumen junta las características físicas de cada área. Es el punto de partida para el plano definitivo.'],
 grafos:['Ahora la planta se ve como un grafo: los recintos son vértices y los flujos son aristas con su peso en toneladas por día.','El árbol de Kruskal conserva solo las conexiones más pesadas: es la red mínima que el layout debe respetar.','El grafo dual muestra qué recintos comparten muro en cada opción. Fíjese en las líneas rojas: son cruces entre personas y carga.','Relación por relación se revisa si los recintos quedaron juntos o si quedaron pegadas áreas incompatibles.','Este es el resultado topológico: la red con más relaciones cumplidas y sin cruces es la más segura y directa.'],
 corelap:['El TCR suma los valores de cercanía de cada área con todas las demás. El área que más suma entra primero al plano.','Se coloca primero el área de mayor TCR y luego la que mejor se relaciona con las ya colocadas.','Cada opción se califica con los pesos de CORELAP sobre sus pares de áreas contiguas.','El diagrama de espacios muestra cada área a escala dentro del predio. La línea roja es la ruta de los patines de Producción a Curado.','Este es el resultado de CORELAP; compárelo con los demás temas en la galería.'],
 aldep:['La carta de relaciones califica qué tan cerca debe estar cada par de áreas. Combina el flujo de materiales con motivos como supervisión, ruido o urgencia.','Cada contigüidad suma puntos según su vocal. Una relación X resta tanto que descarta las distribuciones que la ignoran.','El barrido recorre cada opción de la entrada al fondo y suma el peso de cada par de áreas vecinas.','El diagrama dibuja una línea por nivel de relación: más líneas significan áreas que deben estar más juntas.','Compare los puntajes: gana la opción con más relaciones importantes contiguas. Si hay empate, se indica.'],
 craft:['La carta De–A muestra los viajes por día entre áreas. El flujo de Producción a Curado sale de los bloques diarios entre los bloques que carga cada viaje.','La distancia entre centroides reales es lo único que cambia entre una opción y otra.','Costo = viajes × costo unitario × distancia. Los recorridos más cortos cuestan menos.','Aquí se verifica si los patines hidráulicos alcanzan para la producción diaria. Puede cambiar los datos y recalcular.','CRAFT prueba intercambiar áreas por pares y conserva solo los cambios que bajan el costo.','Resultado final: costo de transporte y ocupación de patines por opción.','Compare los tres sistemas: el manual se paga con sueldos (muchos viajes, pocos bloques), el semiautomático usa patines y bandas que ya existen (más bloques en menos viajes), y el automatizado lo hace en mucho menos tiempo pero cuesta más por la maquinaria. El mismo trabajo (1,800 bloques) se hace en los 3, a diferente tiempo y esfuerzo.'],
 mcraft:['MCRAFT convierte cada plano en celdas y exige que cada departamento ocupe una banda rectangular y contigua. Los recintos metidos dentro de otro departamento rompen la banda.','La distancia rectilínea suma lo que se recorre a lo ancho y a lo largo. Así se descubren los rodeos laterales que CRAFT no mide.','El costo Z multiplica viajes, costo unitario y distancia rectilínea de cada flujo.','MCRAFT intercambia posiciones del vector de barrido y vuelve a llenar las bandas. Si ningún intercambio mejora, la secuencia es un óptimo local.','Compare CRAFT con MCRAFT: la opción con bandas regulares conserva el menor costo en los dos modelos.'],
 gal:'Aquí están todas las gráficas, tablas y diagramas, ordenados por tema y subtema. Cada figura tiene su explicación y su descarga en PDF.',
 plans:'Cada plano está en vista vertical con la entrada abajo. Revise el cuadro de áreas, las tablas y descargue el PDF o el Word de la opción elegida.'};
let curM='ecuaciones',curS=0;
/* ================= APARTADO 9 · SELECCIÓN MULTICRITERIO Y EVALUACIÓN FINANCIERA CAPEX / OPEX (10 años) =================
   Plan X = Opción 1 (manual) · Plan Y = Opción 2 (semiautomática) · Plan Z = Opción 3 (automatizada).
   Flujo de caja anual a precios corrientes: ingresos y costos crecen con la inflación; la depreciación no es salida
   de dinero (solo reduce impuestos); la inversión completa va en el año 0 y en el año 10 se suma el valor de rescate. */
/* materia prima por bloque: cemento, grava, arena y agua; se compra en un pedido mensual */
const MPL=[['Cemento',4.37],['Grava',3.20],['Arena',2.88],['Agua',0.0074]];
const FINP={precio:21,cv:MPL.reduce((t,r)=>t+r[1],0),prem:6,infl:3.8,isr:30,ptu:10,n:10,dias:312};
const PLN=['X','Y','Z'],pn=i=>`Plan ${PLN[i]}`,pnl=i=>`Plan ${PLN[i]} (${SC[i].name} · ${['manual','semiautomático','automatizado'][i]})`;
const tmarF=()=>(FINP.prem+FINP.infl+FINP.prem*FINP.infl/100)/100;
/* superficies medidas en el plano de cada opción (franjas de la nave central) */
function finAreas(i){const s=SC[i];let nave=0,ofi=0,pav=s.ras.vial;s.bs.forEach(b=>{const a=b.L*b.w;if(b.k.includes('B'))ofi+=a;else if(b.k.some(k=>'AIJ'.includes(k)))pav+=a;else nave+=a;});return{nave,ofi,pav};}
const OBRA={nave:2800,ofi:5500,pav:300};
const mpMes=()=>P.blocks*26*FINP.cv;
const m2=(v,d=2)=>Number(v).toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:d});
function capexItems(i){const a=finAreas(i),nCarr=Math.ceil(Math.ceil(SC[0].man.hh/P.hrs)/MAN.workers)+1;
 const L=[
  {g:'Terreno',c:'Terreno',q:'1',v:5500000,vida:0},
  {g:'Obra civil',c:'Galerón industrial: estructura metálica, techo de lámina y muros de block propio',q:fm(a.nave)+' m² × $'+fm(OBRA.nave),v:a.nave*OBRA.nave,vida:20},
  {g:'Obra civil',c:'Edificio de oficinas de block propio con losa de concreto',q:fm(a.ofi)+' m² × $'+fm(OBRA.ofi),v:a.ofi*OBRA.ofi,vida:20},
  {g:'Obra civil',c:'Firme y pavimento de concreto: patio, frente, materia prima y vialidades',q:fm(a.pav)+' m² × $'+fm(OBRA.pav),v:a.pav*OBRA.pav,vida:20},
  {g:'Maquinaria y equipo',c:'Máquina bloquera QT4-16 (incluye mezcladora)',q:'1',v:268000,vida:12},
  {g:'Maquinaria y equipo',c:'Camiones de reparto Foton Aumark seminuevos',q:'2 × $440,000',v:880000,vida:10},
  {g:'Maquinaria y equipo',c:'Montacargas seminuevo',q:'1',v:220000,vida:10},
  {g:'Equipamiento',c:'Equipamiento e infraestructura de las áreas',q:'lote',v:556017.64,vida:10},
  {g:'Capital de trabajo',c:'Primer pedido mensual de materia prima',q:'26 días × '+fm(P.blocks,0)+' bloques × $'+fm(FINP.cv),v:mpMes(),vida:0,wc:true}];
 const X=[{g:'Transporte del plan',c:'Carretillas de 6 ft³',q:nCarr+' × $2,509',v:nCarr*2509,vida:10}];
 const Y=[{g:'Transporte del plan',c:'Bandas transportadoras 13 + 13 + 7 m',q:'3',v:53254*2+21980,vida:12},{g:'Transporte del plan',c:'Patines hidráulicos',q:'2 × $7,490',v:14980,vida:12}];
 const Z=[{g:'Transporte del plan',c:'Bandas largas de 17.50 m',q:'3 × $'+fm(53254/13*17.5),v:3*53254/13*17.5,vida:12},{g:'Transporte del plan',c:'Apiladora automática',q:'1',v:33390,vida:12},{g:'Transporte del plan',c:'Montacargas adicional seminuevo',q:'1',v:220000,vida:10}];
 return L.concat([X,Y,Z][i]);}
/* OPEX mensual en efectivo (sin depreciaciones) */
const OPEXL=[['Servicios: agua, luz e internet',35000],['EPP (reposición mensual)',577.8],['Herramientas (reposición mensual)',145.9],
 ['Sueldos área administrativa (2 oficinistas, RH y banquero)',41600],['Sueldos jefes de área (gerente y jefe de almacenes)',23400],['Sueldos de 20 operarios ($315.04 × 26 días)',163820.8],
 ['Sueldos área de calidad (2 técnicos)',2000],['Sueldos choferes (2)',18000],['Sueldo montacarguista (1)',9000],
 ['Pagos a servicios externos (seguridad y limpieza)',12000],['Combustible de camiones y montacargas',18000]];
const opexM=()=>OPEXL.reduce((t,r)=>t+r[1],0);
/* costo diario del transporte de cada plan; en el plan Z solo cuenta el supervisor, porque su maquinaria ya está en el CAPEX */
const trDay=i=>i===2?WAGE_DAY:SC[i].dc;
function finPlan(i,precio=FINP.precio){const f=FINP.infl/100,tm=tmarF(),n=FINP.n,Q=P.blocks*FINP.dias,cap=capexItems(i),C0=cap.reduce((t,c)=>t+c.v,0),
 dep=cap.filter(c=>c.vida).reduce((t,c)=>t+c.v/c.vida,0),res=cap.reduce((t,c)=>t+(c.vida?c.v*Math.max(0,1-n/c.vida):c.wc?c.v:c.v*Math.pow(1+f,n)),0),tx=(FINP.isr+FINP.ptu)/100,rows=[];
 let vpn=-C0,acc=-C0,pr=null,pvI=0,pvE=C0;
 for(let t=1;t<=n;t++){const g=Math.pow(1+f,t-1),R=Q*precio*g,CV=Q*FINP.cv*g,CF=opexM()*12*g,TR=trDay(i)*FINP.dias*g,EB=R-CV-CF-TR,UG=EB-dep,IMP=UG>0?UG*tx:0,RS=t===n?res:0,FN=EB-IMP+RS,d=Math.pow(1+tm,t);
  vpn+=FN/d;const prev=acc;acc+=FN;if(pr===null&&acc>=0)pr=t-1+(-prev/FN);pvI+=(R+RS)/d;pvE+=(CV+CF+TR+IMP)/d;rows.push({t,R,CV,CF,TR,EB,dep,UG,IMP,RS,FN,acc,pv:FN/d});}
 const fl=[-C0,...rows.map(r=>r.FN)],npv=r=>fl.reduce((s,v,t)=>s+v/Math.pow(1+r,t),0);let tir=null;
 if(npv(-.95)*npv(1)<0){let lo=-.95,hi=1;for(let k=0;k<80;k++){const m=(lo+hi)/2;if(npv(lo)*npv(m)<=0)hi=m;else lo=m;}tir=(lo+hi)/2;}
 return{i,cap,C0,dep,res,rows,vpn,tir,pr,bc:pvI/pvE,cae:vpn*tm/(1-Math.pow(1+tm,-n)),tm,Q,eb1:rows[0].EB};}
/* precio de venta que hace VPN = 0 */
function finPrecioEq(i){let lo=1,hi=300;for(let k=0;k<70;k++){const m=(lo+hi)/2;if(finPlan(i,m).vpn<0)lo=m;else hi=m;}return(lo+hi)/2;}
const money=v=>(v<0?'−$':'$')+fm(Math.abs(v),0);
const finAll=()=>SC.map((_,i)=>finPlan(i));
function finInputs(){return`<div class="inl"><label>Precio de venta ($/bloque)<input id="fP" type="number" step="0.5" value="${FINP.precio}"></label><label>Premio al riesgo (%)<input id="fR" type="number" step="0.5" value="${FINP.prem}"></label><label>Inflación anual (%)<input id="fI" type="number" step="0.1" value="${FINP.infl}"></label><button class="btn" id="fGo">Recalcular</button></div>`;}
const finBind=()=>{const b=$('#fGo');if(b)b.onclick=()=>{FINP.precio=+$('#fP').value||21;FINP.prem=+$('#fR').value||0;FINP.infl=+$('#fI').value||0;renderMethod();};};
const T9='Apartado 9 · Selección multicriterio y evaluación financiera';
METHODS.finanzas={n:9,short:'Evaluación financiera',t:'Apartado 9 · Selección multicriterio y evaluación financiera CAPEX / OPEX (10 años)',steps:[
 {t:'1. Matriz de factores ponderados',h:()=>{const ev=evaluation(),mx=Math.max(...ev.tot);return`<div class="box"><p><b>Plan X</b> = Opción 1 (manual), <b>Plan Y</b> = Opción 2 (semiautomático) y <b>Plan Z</b> = Opción 3 (automatizado). Cada factor se califica con las vocales A, E, I, O, U y se multiplica por su peso: ${M(String.raw`P_j=\sum_k w_k\cdot v_{jk}`,'P = Σ peso × valor')}, con ${M(String.raw`A=4,\ E=3,\ I=2,\ O=1,\ U=0`,'A=4, E=3, I=2, O=1, U=0')}.</p></div>`+
  fig('Matriz de factores ponderados · Planes X, Y y Z',T(['Factor','Peso',...SC.map((_,i)=>pn(i))],ev.rows.map(r=>[r[0],r[1],...r[2].map(ltr)]).concat([['TOTAL (máx. '+ev.max+')','',...ev.tot.map(t=>`<b>${t}</b>`)]]))+`<div class="box"><p class="win">Mayor puntaje ponderado: ${SC.filter((_,i)=>ev.tot[i]===mx).map(s=>pn(SC.indexOf(s))).join(' y ')} (${mx} de ${ev.max} pts).</p></div>`+cv_('fC1'),'f9-matriz',T9,'evaluacion');},
  p:()=>{const ev=evaluation();chart('fC1',{type:'bar',data:{labels:SC.map((_,i)=>pn(i)),datasets:[{data:ev.tot,backgroundColor:OPC}]},options:{plugins:{legend:{display:false},title:{display:true,text:'Puntaje ponderado (pts)'}}}});}},
 {t:'2. Costo de manejo de materiales y plan ganador',h:()=>{const ev=evaluation(),zs=SC.map(s=>s.mc.Z),zmin=Math.min(...zs),best=ev.tot.indexOf(Math.max(...ev.tot));return`<div class="box"><p>El costo de manejo de materiales se escribe como ${M('C_{MM}')}: ${M(String.raw`C_{MM}=\sum \text{viajes}\cdot C\cdot\left(|\Delta x|+|\Delta y|\right)`,'C_MM = Σ viajes · C · (|Δx| + |Δy|)')}. Al año se multiplica por ${M(String.raw`312\ \text{días}`,'312 días')} (26 días × 12 meses).</p></div>`+
  fig('Puntaje ponderado y costo de manejo de materiales',T(['Plan','Distribución','Puntaje ponderado',M('C_{MM}')+' por día',M('C_{MM}')+' por año'],SC.map((s,i)=>[pn(i),s.name+' · '+['manual','semiautomático','automatizado'][i],ev.tot[i]+' / '+ev.max,'$'+fm(s.mc.Z),'$'+fm(s.mc.Z*FINP.dias,0)]))+
  `<div class="box"><p class="win">Plan ganador de la selección multicriterio: ${pnl(best)}.</p><p>Tiene el mayor puntaje ponderado (${ev.tot[best]} pts)${zs[best]===zmin?` y también el menor costo de manejo de materiales ($${fm(zmin)} por día)`:''}. ${SC.map((s,i)=>i===best?'':`${pn(i)}: ${ev.tot[i]} pts y $${fm(zs[i])} por día.`).join(' ')}</p></div>`+cv_('fC2'),'f9-ganador',T9,'evaluacion');},
  p:()=>bar('fC2','Costo de manejo de materiales por día ($)',SC.map(s=>+s.mc.Z.toFixed(2)),'')},
 {t:'3. Parámetros de la evaluación',h:()=>{const tm=tmarF();return`<div class="box"><p>Estos son los parámetros con los que se calcula todo el apartado. Puede cambiarlos y recalcular.</p>${finInputs()}</div>`+
  fig('Parámetros de la evaluación',T(['Parámetro','Valor'],[
   ['Horizonte de evaluación','10 años'],['Producción',fm(P.blocks,0)+' bloques/día × 312 días = '+fm(P.blocks*FINP.dias,0)+' bloques/año'],
   ['Precio de venta','$'+fm(FINP.precio)+' por bloque'],['Materia prima','$'+fm(FINP.cv)+' por bloque · pedido mensual de $'+fm(mpMes(),0)],
   ['TMAR (premio al riesgo '+fm(FINP.prem,2)+' % e inflación '+fm(FINP.infl,2)+' %)',M(String.raw`\text{TMAR}=i+f+i\cdot f=${tn(FINP.prem/100,3)}+${tn(FINP.infl/100,3)}+${tn(FINP.prem/100,3)}\cdot ${tn(FINP.infl/100,3)}=${tn(tm*100,2)}\%`,'TMAR = '+fm(tm*100,2)+' %')],
   ['Impuestos',fm(FINP.isr,0)+' % ISR + '+fm(FINP.ptu,0)+' % PTU sobre la utilidad']]),'f9-supuestos',T9,'evaluacion');},p:finBind},
 {t:'4. Inversión inicial (año 0)',h:()=>{const F=finAll();return`<div class="box"><p>La inversión inicial es el <b>CAPEX</b> (terreno, obra civil, maquinaria y equipamiento) más el <b>capital de trabajo</b>: el primer pedido mensual de materia prima, que debe estar pagado antes de fabricar el primer bloque y se recupera en el año 10. Las superficies de obra salen del plano de cada opción. Solo el equipo de transporte cambia entre los planes: ${M(String.raw`\text{CAPEX}=\sum_j q_j\cdot p_j`,'CAPEX = Σ cantidad × precio')}.</p></div>`+
  F.map(r=>fig('Inversión inicial · '+pnl(r.i),T(['Grupo','Concepto','Cantidad','Monto','Vida (años)'],r.cap.map(c=>[c.g,c.c,c.q,'$'+fm(c.v,0),c.vida||'—']).concat([['TOTAL','','','<b>$'+fm(r.C0,0)+'</b>','']])),'f9-capex'+r.i,T9,'evaluacion')).join('')+
  fig('Inversión inicial por grupo y por plan',cv_('fC4',860,340),'f9-capex-g',T9,'evaluacion');},
  p:()=>{const F=finAll(),G=['Terreno','Obra civil','Maquinaria y equipo','Equipamiento','Transporte del plan','Capital de trabajo'];gbar('fC4','Inversión inicial por grupo ($)',SC.map((_,i)=>pn(i)),G.map((g,k)=>({l:g,v:F.map(r=>Math.round(r.cap.filter(c=>c.g===g).reduce((t,c)=>t+c.v,0))),c:['#111827','#374151','#6b7280','#9ca3af','#f59e0b','#2563eb'][k]})),860,340,'$');}},
 {t:'5. OPEX proyectado a 10 años',h:()=>{const F=finAll();return`<div class="box"><p>El <b>OPEX</b> son los costos de operación en efectivo: la materia prima, el costo fijo mensual y el costo del sistema de transporte de cada plan. La materia prima se compra en <b>un pedido al mes</b> que el proveedor entrega por partes en las bahías; como la producción es constante, el pedido es el mismo cada mes: ${M(String.raw`C_{MP}=${tn(FINP.cv)}\times ${tn(P.blocks,0)}\times 26=${tn(mpMes(),0)}`,'C_MP = $'+fm(FINP.cv)+' × '+fm(P.blocks,0)+' × 26')} pesos por mes. La depreciación no se incluye porque no es una salida de dinero. Cada año el OPEX crece con la inflación: ${M(String.raw`\text{OPEX}_t=\text{OPEX}_1\,(1+f)^{t-1}`,'OPEX_t = OPEX_1 · (1 + f)^(t−1)')}.</p></div>`+
  fig('Costo de materia prima',T(['Materia prima','Por bloque','Por día ('+fm(P.blocks,0)+' bloques)','Pedido mensual (26 días)','Por año (12 pedidos)'],MPL.map(r=>[r[0],'$'+m2(r[1],4),'$'+m2(r[1]*P.blocks),'$'+fm(r[1]*P.blocks*26,0),'$'+fm(r[1]*P.blocks*FINP.dias,0)]).concat([['TOTAL','<b>$'+m2(FINP.cv,4)+'</b>','<b>$'+m2(FINP.cv*P.blocks)+'</b>','<b>$'+fm(mpMes(),0)+'</b>','<b>$'+fm(FINP.cv*P.blocks*FINP.dias,0)+'</b>']])),'f9-mp',T9,'evaluacion')+
  fig('Costo fijo mensual',T(['Concepto','Monto por mes'],OPEXL.map(r=>[r[0],'$'+m2(r[1])]).concat([['TOTAL','<b>$'+m2(opexM())+'</b>']])),'f9-opex-fijo',T9,'evaluacion')+
  fig('Costo del sistema de transporte por plan',T(['Plan','Por día','Por año (312 días)','Concepto'],SC.map((s,i)=>[pn(i),'$'+fm(trDay(i)),'$'+fm(trDay(i)*FINP.dias,0),['Mano de obra de carretillas (horas-hombre × $45.01)','Mano de obra de patines (horas-hombre × $45.01)','Supervisor de bandas y apiladora'][i]])),'f9-opex-tr',T9,'evaluacion')+
  fig('OPEX anual proyectado',T(['Año','Materia prima','Costo fijo',...SC.map((_,i)=>'Transporte '+pn(i)),...SC.map((_,i)=>'OPEX total '+pn(i))],F[0].rows.map((r,k)=>[r.t,'$'+fm(r.CV,0),'$'+fm(r.CF,0),...F.map(q=>'$'+fm(q.rows[k].TR,0)),...F.map(q=>'$'+fm(q.rows[k].CV+q.rows[k].CF+q.rows[k].TR,0))])),'f9-opex',T9,'evaluacion')+cv_('fC5',860,320);},
  p:()=>{const F=finAll();chart('fC5',{type:'line',data:{labels:F[0].rows.map(r=>'Año '+r.t),datasets:F.map((q,i)=>({label:pn(i),data:q.rows.map(r=>Math.round(r.CV+r.CF+r.TR)),borderColor:OPC[i],backgroundColor:OPC[i],tension:.2}))},options:{plugins:{legend:{display:true,position:'bottom'},title:{display:true,text:'OPEX anual por plan ($)'}}}},860,320);}},
 {t:'6. Flujo de caja y rentabilidad',h:()=>{const F=finAll(),tm=tmarF();return`<div class="box"><p>Flujo neto de cada año: ${M(String.raw`FN_t=\left(I_t-\text{OPEX}_t\right)-\text{Imp}_t`,'FN = (Ingresos − OPEX) − Impuestos')}, con ${M(String.raw`\text{Imp}_t=${tn((FINP.isr+FINP.ptu)/100,2)}\cdot\max\left(0,\ I_t-\text{OPEX}_t-D\right)`,'Impuestos = 40 % × utilidad gravable')}. Indicadores con ${M(String.raw`\text{TMAR}=${tn(tm*100,2)}\%`,'TMAR')}:</p><p><b>VPN:</b> ${M(String.raw`\text{VPN}=-\text{CAPEX}+\sum_{t=1}^{10}\dfrac{FN_t}{(1+\text{TMAR})^t}`,'VPN = −CAPEX + Σ FN/(1+TMAR)^t')}</p><p><b>TIR:</b> la tasa que hace ${M(String.raw`\sum_{t=0}^{10}\dfrac{FN_t}{(1+\text{TIR})^t}=0`,'Σ FN/(1+TIR)^t = 0')}</p><p><b>Costo anual equivalente:</b> ${M(String.raw`\text{CAE}=\text{VPN}\cdot\dfrac{i}{1-(1+i)^{-n}}`,'CAE = VPN · i/(1−(1+i)^−n)')}</p><p><b>Relación beneficio/costo:</b> ${M(String.raw`B/C=\dfrac{\text{VP ingresos}}{\text{VP egresos}}`,'B/C = VP ingresos / VP egresos')}</p></div>`+
  F.map(q=>fig('Flujo de caja · '+pnl(q.i),T(['Año','Ingresos','Materia prima','Costo fijo','Transporte','Flujo operativo','Depreciación','Impuestos','Rescate y capital de trabajo','Flujo neto','Acumulado'],[[0,'','','','','','','','',money(-q.C0),money(-q.C0)]].concat(q.rows.map(r=>[r.t,money(r.R),money(r.CV),money(r.CF),money(r.TR),money(r.EB),money(r.dep),money(r.IMP),r.RS?money(r.RS):'—',money(r.FN),money(r.acc)]))),'f9-flujo'+q.i,T9,'evaluacion')).join('')+
  fig('Indicadores de rentabilidad por plan',T(['Indicador',...SC.map((_,i)=>pn(i))],[['Inversión inicial (año 0)',...F.map(q=>money(q.C0))],['Flujo operativo del año 1',...F.map(q=>money(q.eb1))],['VPN',...F.map(q=>`<b class="${q.vpn>=0?'ok':'bad'}">${money(q.vpn)}</b>`)],['TIR',...F.map(q=>q.tir===null?'No existe':fm(q.tir*100,2)+' %')],['Costo anual equivalente (CAE)',...F.map(q=>money(q.cae))],['Relación B/C',...F.map(q=>fm(q.bc,2))],['Periodo de recuperación',...F.map(q=>q.pr===null?'Más de 10 años':fm(q.pr,1)+' años')],['¿Rentable con TMAR de '+fm(tm*100,2)+' %?',...F.map(q=>q.vpn>=0?'<b class="ok">Sí</b>':'<b class="bad">No</b>')]]),'f9-indicadores',T9,'evaluacion')+cv_('fC6',860,320);},
  p:()=>{const F=finAll();chart('fC6',{type:'line',data:{labels:['0',...F[0].rows.map(r=>String(r.t))],datasets:F.map((q,i)=>({label:pn(i),data:[-q.C0,...q.rows.map(r=>r.acc)].map(Math.round),borderColor:OPC[i],backgroundColor:OPC[i],tension:.15}))},options:{plugins:{legend:{display:true,position:'bottom'},title:{display:true,text:'Flujo de caja acumulado ($)'}},scales:{x:{title:{display:true,text:'Año'}}}}},860,320);}},
 {t:'7. Sensibilidad y dictamen',h:()=>{const F=finAll(),ev=evaluation(),best=ev.tot.indexOf(Math.max(...ev.tot)),fb=F[best],fbest=F.reduce((a,q)=>q.vpn>a.vpn?q:a,F[0]),pe=finPrecioEq(best),pv=[-.2,-.1,0,.1,.2,.3],cap=fb.C0,civ=fb.cap.filter(c=>c.g==='Terreno'||c.g==='Obra civil').reduce((t,c)=>t+c.v,0);
  const sens=pv.map(d=>[(d>0?'+':'')+fm(d*100,0)+' %','$'+fm(FINP.precio*(1+d)),money(finPlan(best,FINP.precio*(1+d)).vpn)]);
  return`<div class="box"><p>La sensibilidad muestra cuánto cambia el VPN del plan ganador si cambia el precio de venta, que es la variable que más pesa en el resultado. El <b>precio de equilibrio</b> es el precio con el que ${M(String.raw`\text{VPN}=0`,'VPN = 0')}.</p></div>`+
  fig('Sensibilidad del VPN al precio · '+pnl(best),T(['Variación del precio','Precio por bloque','VPN'],sens)+`<div class="box"><p>Precio de equilibrio del ${pn(best)}: <b>$${fm(pe)} por bloque</b> (precio actual $${fm(FINP.precio)}).</p></div>`+cv_('fC7'),'f9-sens',T9,'evaluacion')+
  fig('Dictamen',`<div class="box"><p class="win">Plan elegido: ${pnl(best)}.</p>
  <p><b>Selección multicriterio:</b> el ${pn(best)} obtiene el mayor puntaje ponderado (${ev.tot[best]} de ${ev.max} pts) y el menor costo de manejo de materiales ($${fm(SC[best].mc.Z)} por día). Además tiene el ${fbest.i===best?'mejor':'segundo mejor'} VPN de los tres planes, así que la decisión técnica y la económica ${fbest.i===best?'coinciden':'deben revisarse juntas'}.</p>
  <p><b>Rentabilidad:</b> ${fb.vpn>=0?`con un precio de $${fm(FINP.precio)} por bloque el proyecto <b class="ok">es rentable</b>: VPN de ${money(fb.vpn)}${fb.tir!==null?` y TIR de ${fm(fb.tir*100,2)} %, mayor que la TMAR de ${fm(fb.tm*100,2)} %`:''}${fb.pr!==null?`; la inversión se recupera en ${fm(fb.pr,1)} años`:''}.`:`con un precio de $${fm(FINP.precio)} por bloque el proyecto <b class="bad">no es rentable</b> en 10 años: el VPN es de ${money(fb.vpn)} y la TIR ${fb.tir===null?'no existe':`es de ${fm(fb.tir*100,2)} %`}, menor que la TMAR de ${fm(fb.tm*100,2)} %. El proyecto se vuelve rentable con un precio de venta de <b>$${fm(pe)} por bloque</b> o más.`}</p>
  <p><b>Estructura de la inversión:</b> el ${fm(civ/cap*100,0)} % de la inversión inicial es terreno y obra civil (${money(civ)}); el resto es maquinaria, equipamiento, transporte y el primer pedido de materia prima. Cada bloque deja un margen de $${fm(FINP.precio-FINP.cv)} sobre su costo de materia prima.</p></div>`,'f9-dictamen',T9,'evaluacion');},
  p:()=>{const ev=evaluation(),best=ev.tot.indexOf(Math.max(...ev.tot)),pv=[-.2,-.1,0,.1,.2,.3];chart('fC7',{type:'bar',data:{labels:pv.map(d=>'$'+fm(FINP.precio*(1+d))),datasets:[{data:pv.map(d=>Math.round(finPlan(best,FINP.precio*(1+d)).vpn)),backgroundColor:pv.map(d=>d===0?'#1f2937':'#9ca3af')}]},options:{plugins:{legend:{display:false},title:{display:true,text:'VPN según el precio de venta ($)'}}}});}}]};
IMG.finanzas='ingeniero-pixel-44-evaluacion-integral.png';
SAY.finanzas=['Ahora se elige el mejor plan. La matriz de factores ponderados califica cada plan con un peso y una vocal por factor.',
 'Al puntaje ponderado se le suma el costo de manejo de materiales. El plan con más puntos y menor costo es el ganador técnico.',
 'Estos son los parámetros de la evaluación: precio, materia prima, TMAR e impuestos. Puede cambiar el precio y la TMAR para ver otros escenarios.',
 'La inversión del año 0 es el CAPEX (terreno, construcción, maquinaria y equipamiento) más el primer pedido mensual de materia prima, que se recupera al final.',
 'El OPEX son los costos de operar cada año: 12 pedidos de materia prima, sueldos, servicios y el transporte de cada plan. Crece con la inflación durante los 10 años.',
 'Con ingresos, OPEX, impuestos y valor de rescate se arma el flujo de caja. El VPN, la TIR, la relación B/C y el periodo de recuperación dicen si la inversión se recupera.',
 'Por último, la sensibilidad muestra qué tanto cambia el resultado con el precio de venta, y el dictamen junta la decisión técnica con la económica.'];
Object.assign(EXP,{
 'f9-matriz':()=>`Cada renglón es un factor con su peso. La vocal de cada plan se convierte en puntos (A = 4 … U = 0) y se multiplica por el peso. El ${pn(evaluation().tot.indexOf(Math.max(...evaluation().tot)))} suma más puntos.`,
 'f9-ganador':'La tabla junta el puntaje de la matriz con el costo diario y anual de mover materiales. El ganador técnico debe tener buen puntaje y bajo costo de manejo.',
 'f9-supuestos':'Estos son los datos con los que se hacen todas las cuentas de dinero. Si cambia uno, todo el apartado se recalcula.',
 'f9-capex0':'Inversión inicial del Plan X: no lleva bandas ni patines, solo carretillas. Incluye el primer pedido de materia prima.',
 'f9-capex1':'Inversión inicial del Plan Y: lleva 3 bandas transportadoras y 2 patines hidráulicos. Incluye el primer pedido de materia prima.',
 'f9-capex2':'Inversión inicial del Plan Z: bandas más largas, apiladora y un montacargas adicional. Incluye el primer pedido de materia prima.',
 'f9-capex-g':'La gráfica muestra que el terreno y la obra civil pesan casi lo mismo en los tres planes; la diferencia está en el equipo de transporte.',
 'f9-opex-fijo':'Costo fijo de cada mes: servicios, sueldos, reposición de EPP y herramienta, servicios externos y combustible.',
 'f9-opex-tr':'El costo de mover el material cambia con el sistema: el manual se paga con horas-hombre, el semiautomático casi no las usa y el automatizado solo necesita un supervisor.',
 'f9-opex':'Proyección del OPEX de cada año con la inflación. La materia prima y el costo fijo son iguales en los tres planes; solo cambia el transporte.',
 'f9-mp':'Desglose de la materia prima por bloque. Como se fabrican 1,800 bloques diarios, el pedido mensual siempre es el mismo; por eso se comporta como un monto fijo cada mes.',
 'f9-flujo0':'Flujo de caja del Plan X año por año: ingresos menos OPEX y menos impuestos; en el año 10 se suma el valor de rescate.',
 'f9-flujo1':'Flujo de caja del Plan Y año por año: ingresos menos OPEX y menos impuestos; en el año 10 se suma el valor de rescate.',
 'f9-flujo2':'Flujo de caja del Plan Z año por año: ingresos menos OPEX y menos impuestos; en el año 10 se suma el valor de rescate.',
 'f9-indicadores':'Un VPN positivo y una TIR mayor que la TMAR significan que la inversión se recupera con la ganancia mínima esperada. Un VPN negativo significa que no.',
 'f9-sens':'Si el precio sube, el VPN mejora; si baja, empeora. El precio de equilibrio es el mínimo para que el proyecto se pague.',
 'f9-dictamen':'El dictamen junta la decisión técnica (matriz ponderada y costo de manejo) con la económica (VPN, TIR y precio de equilibrio).'});
function renderMethod(){const m=METHODS[curM],st=m.steps[curS],mi=MORD.indexOf(curM),last=curS===m.steps.length-1;$('#mTitle').textContent=m.t;
 $('#mSteps').innerHTML=m.steps.map((s,i)=>`<button class="${i===curS?'on':''}" data-i="${i}">${s.t}</button>`).join('');$$('#mSteps button').forEach(b=>b.onclick=()=>{curS=+b.dataset.i;renderMethod();});
 $('#mBody').innerHTML=CHR(curM,SAY[curM][curS])+`<h3>${st.t}</h3>`+st.h();$('#progI').style.width=((curS+1)/m.steps.length*100)+'%';st.p&&st.p();$('#mPrev').classList.toggle('hidden',curS===0);
 $('#mNext').textContent=last?(mi>=0&&mi<MORD.length-1?`Siguiente tema: ${METHODS[MORD[mi+1]].short} ›`:'Finalizar ✓'):'Siguiente paso ›';
 $('#mCount').textContent=`Paso ${curS+1} de ${m.steps.length}`;
 $('#mHint').innerHTML=`<b>Paso ${curS+1} de ${m.steps.length}</b> · Toca una pestaña o desliza ⇆ para ver todos los pasos. O usa el botón de abajo <b>«${last?(mi>=0&&mi<MORD.length-1?'Siguiente tema':'Finalizar'):'Siguiente paso'} ›»</b>.`;
 stepsUI();}
/* pestañas de pasos: centra la activa y muestra la flecha › mientras haya más pasos a la derecha */
function stepsUI(){const st=$('#mSteps'),wr=$('#mStepsWrap'),on=st.querySelector('button.on');if(on)st.scrollTo({left:on.offsetLeft-st.clientWidth/2+on.offsetWidth/2,behavior:'smooth'});const upd=()=>{const more=st.scrollWidth-st.clientWidth-st.scrollLeft>8;wr.classList.toggle('more',more);};st.onscroll=upd;setTimeout(upd,350);upd();}
$('#mMore').onclick=()=>{$('#mSteps').scrollBy({left:220,behavior:'smooth'});};
window.addEventListener('resize',()=>{if(cur==='method')stepsUI();});
$('#mPrev').onclick=()=>{curS--;renderMethod();window.scrollTo(0,0);};
$('#mNext').onclick=()=>{const m=METHODS[curM],mi=MORD.indexOf(curM);if(curS<m.steps.length-1){curS++;renderMethod();window.scrollTo(0,0);}else if(mi>=0&&mi<MORD.length-1){curM=MORD[mi+1];curS=0;Aud.theme(curM);renderMethod();window.scrollTo(0,0);}else go(mi<0?'menu':'hub',false);};

/* ================= GALERÍA: todas las figuras clasificadas por tema y subtema ================= */
const fig=(t,inner,k,tema,img='galeria')=>`<div class="gfig" data-t="${tema}"><h5>${t}</h5>${inner}<div class="gact"><button class="btn expbtn" data-k="${k}">Explicación</button><button class="btn dl" type="button">⬇ Descargar PDF</button></div><div class="expbox hidden" id="exp-${k}">${CHR(img,expTxt(k))}<button class="btn alt expclose">Cerrar</button></div></div>`;
const tema=(n,t)=>`<h3 class="gtema"><span>TEMA ${n}</span>${t}</h3>`;
const sub=(n,t)=>`<h4 class="gsub"><span>${n}</span>${t}</h4>`;
function renderGal(){const ev=evaluation();
 const relM='<div class="scroll tbl"><table><thead><tr><th></th>'+[...IDS].map(k=>`<th>${k}</th>`).join('')+'</tr></thead><tbody>'+[...IDS].map((a,i)=>`<tr><th>${a}</th>`+[...IDS].map((b,j)=>j<=i?'<td></td>':`<td style="background:${VC[rel(a,b)]}33">${ltr(rel(a,b))}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>';
 const c=coreOrder(),t1='Tema 1 · Ecuaciones lineales',t2='Tema 2 · Teoría de grafos',t3='Tema 3 · CORELAP',t4='Tema 4 · ALDEP',t5='Tema 5 · CRAFT',t6='Tema 6 · MCRAFT',t7='Tema 7 · Evaluación integral';
 $('#galBody').innerHTML=CHR('galeria',SAY.gal)+`<nav class="gidx">${['Ecuaciones lineales','Teoría de grafos','CORELAP','ALDEP','CRAFT','MCRAFT','Evaluación y planos'].map((t,i)=>`<a href="#gt${i+1}">${i+1} · ${t}</a>`).join('')}</nav>`+
 `<section id="gt1">${tema(1,'Sistemas de ecuaciones lineales')}${sub('1.1','Ecuaciones de capacidad y superficie mínima')}
  ${fig('Ecuaciones de capacidad del proceso',T(['Ecuación','Forma','Sustitución','Resultado','Uso en el layout'],CAPEQ()),'g11a',t1,'ecuaciones')}
  ${fig('Sistema lineal de franjas · '+SC[1].name,matHTML(SC[1])+sysHTML(SC[1]),'g11b',t1,'ecuaciones')}
  ${fig('Inecuaciones de superficie mínima por función',ineqHTML(),'g11c',t1,'ecuaciones')}
  ${sub('1.2','Gráfica de holguras y áreas por opción')}
  ${fig('Área requerida vs. área asignada',cv_('gE1',860,360),'g12a',t1,'ecuaciones')}
  ${fig('Holgura operativa por función',cv_('gE2',860,360)+holgTable(),'g12b',t1,'ecuaciones')}
  ${fig('Resumen de factibilidad de espacios',eqSum(),'g12c',t1,'ecuaciones')}</section>`+
 `<section id="gt2">${tema(2,'Modelo de teoría de grafos')}${sub('2.1','Grafo ponderado de flujos')}
  ${fig('Grafo ponderado G = (V, E) del SHA',cv_('gG1',700,580),'g21a',t2,'grafos')}
  ${fig('Aristas del grafo (flujos en t/día)',T(['Arista','Contenido',M('f_{ij}','fᵢⱼ')+' (t/día)'],GSHA.map(([a,b,f,t])=>[a+' → '+b,t,fm(f,3)])),'g21b',t2,'grafos')}
  ${sub('2.2','Grafo dual y planaridad')}
  ${fig('Estructura planar mínima (árbol de Kruskal)',cv_('gG2',700,580),'g22a',t2,'grafos')}
  ${fig('Grafo dual de adyacencia de las 3 opciones','<div class="scroll"><canvas id="gG3" width="600" height="660"></canvas></div>','g22b',t2,'grafos')}
  ${fig('Indicadores topológicos y planaridad',grSum(),'g22c',t2,'grafos')}
  ${fig('Relaciones satisfechas y cruces',`<div class="cgrid">${cv_('gG4')}${cv_('gG5')}</div>`,'g22d',t2,'grafos')}</section>`+
 `<section id="gt3">${tema(3,'Método CORELAP')}${sub('3.1','Cálculo de TCR y secuencia')}
  ${fig('Total Closeness Rating (TCR)',T(['Dep.','Nombre','TCR'],[...IDS].map(k=>[k,DEP[k].n,c.t[k]])),'g31a',t3,'corelap')}
  ${fig('Secuencia de colocación CORELAP',T(['Orden','Dep.','Criterio'],c.seq.map((q,i)=>[i+1,dn(q.k),q.why]))+`<p class="win">Secuencia: ${c.seq.map(q=>q.k).join('-')}</p>`,'g31b',t3,'corelap')}
  ${sub('3.2','Diagramas de relación de espacios')}
  ${fig('Diagramas de relación de espacios (Muther, fig. 8-2)',`<div class="cgrid">${SC.map(s=>cv_('gs'+s.id,640,640)).join('')}</div>`,'g32a',t3,'corelap')}
  ${fig('Puntaje CORELAP',`<div class="box">${winT(tops(s=>s.co),'Mejor CORELAP','EMPATE en CORELAP',t=>t.co+' pts')}</div>${cv_('g3')}`,'g32b',t3,'corelap')}</section>`+
 `<section id="gt4">${tema(4,'Método ALDEP')}${sub('4.1','Carta de relaciones SLP')}
  ${fig('Carta de relaciones (triángulo de vocales)',relM,'g41a',t4,'aldep')}
  ${fig('Carta de relaciones dibujada (rombos)','<div class="scroll"><canvas id="grc" width="640" height="560"></canvas></div>','g41b',t4,'aldep')}
  ${fig('Convenciones y distribución de calificaciones',legendHTML()+freqHTML(),'g41c',t4,'aldep')}
  ${sub('4.2','Diagramas de relación de actividades y puntajes')}
  ${fig('Diagramas de relación de actividades',`<div class="cgrid">${SC.map(s=>cv_('ga'+s.id,380,380)).join('')}</div>`,'g42a',t4,'aldep')}
  ${fig('Puntaje ALDEP',`<div class="box">${winT(tops(s=>s.al),'Mejor ALDEP','EMPATE en ALDEP',t=>t.al+' pts')}</div>${cv_('g2')}`,'g42b',t4,'aldep')}</section>`+
 `<section id="gt5">${tema(5,'Método CRAFT')}${sub('5.1','Carta De–A y costos de flujo')}
  ${fig('Matriz De–A (viajes por día)',ftHTML(),'g51a',t5,'craft')}
  ${fig('Costos por flujo',T(['Flujo',...SC.map(s=>'$ '+s.name)],FL.map(r=>[r.a+'→'+r.b,...SC.map(s=>fm(r.tr*r.c*fdist(s,r)))]).concat([['TOTAL',...SC.map(s=>'<b>'+fm(s.cost)+'</b>')]])),'g51b',t5,'craft')}
  ${fig('Costo CRAFT total',`<div class="box">${winT(tops(s=>s.cost,-1),'Menor costo CRAFT','EMPATE en costo CRAFT',t=>'$'+fm(t.cost)+' MXN/día')}</div>${cv_('g1')}`,'g51c',t5,'craft')}
  ${sub('5.2','Sistemas de transporte y patines')}
  ${fig('Comprobación de patines hidráulicos',patTable(),'g52a',t5,'craft')}
  ${fig('Ocupación de patines',cv_('g4'),'g52b',t5,'craft')}
  ${fig('Sistemas de transporte: manual, semiautomático y automatizado',trTable(),'g52c',t5,'craft')}
  ${fig('Costo diario del transporte por sistema',cv_('gTr'),'g52d',t5,'craft')}</section>`+
 `<section id="gt6">${tema(6,'Método MCRAFT')}${sub('6.1','Discretización por bandas rectangulares')}
  ${fig('Bandas rectangulares discretizadas','<div class="scroll"><canvas id="gM1" width="600" height="640"></canvas></div>','g61a',t6,'mcraft')}
  ${fig('Indicadores de bandas',mcBandTable(),'g61b',t6,'mcraft')}
  ${sub('6.2','Comparativa de costo rectilíneo CRAFT vs. MCRAFT')}
  ${fig('CRAFT vs. MCRAFT por opción',cv_('gM2',620,320),'g62a',t6,'mcraft')}
  ${fig('Costo Z por flujo (distancia rectilínea)',mcCostTable(),'g62b',t6,'mcraft')}</section>`+
 `<section id="gt7">${tema(7,'Evaluación integral y planos a escala')}${sub('7.1','Matriz ponderada SLP')}
  ${fig('Evaluación de alternativas (factores ponderados)','<div class="box">Cada factor se califica con vocales (A=4…U=0) y se multiplica por su peso.</div>'+T(['Factor','Peso',...SC.map(s=>s.name)],ev.rows.map(r=>[r[0],r[1],...r[2].map(ltr)]).concat([['TOTAL (máx. '+ev.max+')','',...ev.tot.map(t=>`<b class="${t===Math.max(...ev.tot)?'win':''}">${t}</b>`)]]))+tieEv(ev),'g71a',t7,'evaluacion')}
  ${fig('Puntaje total ponderado',cv_('g5'),'g71b',t7,'evaluacion')}
  ${fig('Espacio de maniobra en producción',cv_('g6'),'g71c',t7,'evaluacion')}
  ${sub('7.2','Planos comparativos a escala')}
  ${fig('Planos a escala de las 3 opciones',`<div class="row">${SC.map(s=>cv_('gp'+s.id,100,100)).join('')}</div>`,'g72a',t7,'planos')}</section>`;
 eqCharts('gE1','gE2');drawGraph($('#gG1'),false);drawGraph($('#gG2'),true);drawDual($('#gG3'));bar('gG4','Relaciones satisfechas en el grafo dual',SC.map(s=>+(s.gr.eff*100).toFixed(1)),'%');bar('gG5','Cruces peatón–carga',SC.map(s=>s.gr.cr),'cruces');
 bar('g1','Costo CRAFT',SC.map(s=>Math.round(s.cost)),'MXN/día');bar('g2','Puntaje ALDEP',SC.map(s=>s.al),'pts');bar('g3','Puntaje CORELAP',SC.map(s=>s.co),'pts');bar('g4','Ocupación de patines',SC.map(s=>+s.pat.util.toFixed(2)),'patines');bar('gTr','Costo diario del transporte',SC.map(s=>Math.round(s.dc)),'MXN/día');bar('g5','Evaluación total ponderada',ev.tot,'pts');bar('g6','Espacio de maniobra en producción',SC.map(s=>s.ar.H),'m²');
 drawBands($('#gM1'));mcCharts('gM2');
 SC.forEach(s=>{drawARD($('#ga'+s.id),s);drawPlan($('#gp'+s.id),s,5,true);drawSRD($('#gs'+s.id),s);});drawRelChart($('#grc'));}
document.addEventListener('click',e=>{const a=e.target.closest('.gidx a');if(!a)return;e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'});});

/* ================= PLANOS FINALES ================= */
let curP=1;
function renderPlans(){const s=SC[curP],ev=evaluation(),mx=Math.max(...ev.tot);
 $('#planTabs').innerHTML=SC.map((q,i)=>`<button class="${i===curP?'on':''}" data-i="${i}">${q.name}${ev.tot[i]===mx?' ★':''}</button>`).join('');$$('#planTabs button').forEach(b=>b.onclick=()=>{curP=+b.dataset.i;renderPlans();});
 const chk=[['Mismas áreas en las 3 opciones: '+fm(IDS.split('').reduce((t,k)=>t+DEP[k].a,0))+' m²',true],['Mismos costos unitarios en el flujo base (la distancia es la única variable)',true],[`Viajes de patín × ${P.cap} bl = ${fm(s.pat.trips*P.cap,0)} ≥ ${fm(P.blocks,0)} bl/día`,s.pat.trips*P.cap>=P.blocks],[`Patines necesarios ${s.pat.need} ≤ ${P.patines} disponibles (ocupación ${fm(s.pat.util/P.patines*100,1)}%)`,s.pat.ok],[`Largo del plano ${fm(s.len,1)} m vs predio 141.50 m`,Math.abs(s.len-141.5)<.01],[`Admin–Producción a ${fm(dist(s.o,'B','H'),1)} m (relación X)`,dist(s.o,'B','H')>=60],
  [`Inecuaciones de superficie mínima: ${s.eq.bad} violaciones`,s.eq.bad===0],[`Áreas sobreasignadas (> 12 %): ${s.eq.over}`,s.eq.over===0],[`Cruces peatón–carga en el grafo dual: ${s.gr.cr}`,s.gr.cr===0],[`Fragmentación de bandas MCRAFT: ${s.mc.fragN} · recintos incrustados: ${s.mc.ins.length}`,!s.mc.fragN&&!s.mc.ins.length],[`Cuarto eléctrico de 4.75 × 5.50 m y cisterna de 3.00 × 2.50 m presentes`,!!s.ras.room.C5&&!!s.ras.room.H2]];
 $('#planBody').innerHTML=CHR('planos',SAY.plans)+`<div class="tip"><b>${s.name}:</b> ${s.tag}. ${ev.tot[curP]===mx?`<span class="win">${ev.tot.filter(t=>t===mx).length>1?'Empatada como mejor evaluada (SLP).':'Mejor evaluada (SLP).'}</span>`:''}</div>
 <div class="dlrow"><button class="btn" id="bPdf">⬇ Descargar PDF</button><button class="btn alt" id="bDoc">⬇ Descargar Word</button></div>
 <div class="scroll"><canvas id="planCv"></canvas></div>${expBtn('plan-plano','planos')}
 <h3>Tabla de información por recinto</h3>${T(['Cód.','Recinto','Departamento','m²','Cotas (m)','Equipo'],roomRows(s))}${expBtn('plan-recintos','planos')}
 <h3>Departamentos, personal y colindancias</h3>${T(['Dep.','Departamento','m²','Personal','Colinda con'],deptRows(s))}${expBtn('plan-departamentos','planos')}
 <h3>Hoja de resumen de características físicas</h3>${T(['Función','A req. (m²)','A asig. (m²)','Dimensiones (m)','Equipo / mobiliario','Personal','Servicios','Estado'],hojaRows(s))}${expBtn('plan-hoja','planos')}
 <h3>Reacomodos propuestos</h3><div class="box">${s.moves.map(m=>`<p>• ${m}</p>`).join('')}</div>
 <h3>Comprobaciones</h3><div class="box">${chk.map(c=>`<p class="${c[1]?'ok':'bad'}">${c[1]?'✔':'✘'} ${c[0]}</p>`).join('')}</div>`;
 drawPlan($('#planCv'),s,14);$('#bPdf').onclick=()=>{Aud.sfx('down');pdfPlan(s);};$('#bDoc').onclick=()=>{Aud.sfx('down');wordPlan(s);};}

/* ================= AUDIO (archivos opcionales en assets/audio/ + síntesis de respaldo) ================= */
/* ---------- Música: 8 temas (tutorial, opciones, ecuaciones, grafos, corelap, aldep, craft y mcraft) ----------
   Cada tema puede ser un mp3 en assets/audio/; si el archivo no existe, la página sintetiza la melodía.
   Solo suena un tema a la vez: al cambiar de tema se detiene el anterior. Los efectos (clic, descarga,
   intro) sí se pueden superponer a la música. */
const Aud=(()=>{let ctx,vol=.5,snd=true,mus=true,el=null,timer=null,on=false,curTheme='opciones';
 const F={tutorial:'assets/audio/tutorial.mp3',opciones:'assets/audio/opciones.mp3',ecuaciones:'assets/audio/ecuaciones.mp3',grafos:'assets/audio/grafos.mp3',corelap:'assets/audio/corelap.mp3',aldep:'assets/audio/aldep.mp3',craft:'assets/audio/craft.mp3',mcraft:'assets/audio/mcraft.mp3',click:'assets/audio/click.mp3',intro:'assets/audio/intro.mp3',down:'assets/audio/descarga.mp3'};
 const THEMES={tutorial:{notes:[523,587,659,784,784,659,587,523],step:450,vol:.10},opciones:{notes:[262,330,392,523,392,330],step:500,vol:.10},
  ecuaciones:{notes:[294,370,440,587,440,370,330,392],step:440,vol:.10},grafos:{notes:[349,440,523,440,392,494,587,494],step:380,vol:.10},
  aldep:{notes:[262,294,330,349,392,349,330,294],step:420,vol:.10},corelap:{notes:[330,392,440,523,587,523,440,392],step:400,vol:.10},
  craft:{notes:[392,523,392,659,523,784,659,523],step:320,vol:.11},mcraft:{notes:[440,554,659,880,659,554,494,587],step:300,vol:.10}};
 const init=()=>{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();}ctx.resume();};
 const tone=(f,d,v)=>{if(!ctx||!snd)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(v*vol,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+d);};
 const stop=()=>{clearTimeout(timer);timer=null;if(el){el.pause();el=null;}};
 const synth=(th)=>{const t=THEMES[th]||THEMES.opciones;let i=0;(function l(){if(!on||!mus||!snd||curTheme!==th)return;tone(t.notes[i++%t.notes.length],.6,t.vol);timer=setTimeout(l,t.step);})();};
 function music(go){on=go;stop();if(!go||!mus||!snd||!ctx)return;const th=curTheme,a=new Audio(F[th]);a.loop=true;a.volume=vol*.6;el=a;a.onerror=()=>{if(el===a){el=null;synth(th);}};a.play().catch(()=>{if(el===a){el=null;synth(th);}});}
 function theme(name){const t=THEMES[name]?name:'opciones';if(t===curTheme)return;curTheme=t;if(on)music(true);}
 function sfx(k){if(!snd||!ctx)return;const a=new Audio(F[k]);a.volume=vol;const fb=()=>k==='click'?tone(700,.08,.2):[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.3,.2),i*120));a.onerror=fb;a.play().catch(fb);}
 function note(i){const sc=[523,587,659,784,880,1047,1175,1319];tone(sc[i%sc.length],.3,.15);}
 return{init,music,sfx,note,theme,set(o){if('vol'in o){vol=o.vol;if(el)el.volume=vol*.6;}if('snd'in o)snd=o.snd;if('mus'in o)mus=o.mus;music(on);}};})();
const syncAud=()=>{$('#volTxt').textContent=$('#vol').value+'%';Aud.set({vol:$('#vol').value/100,snd:$('#sndOn').checked,mus:$('#musOn').checked});};
['vol','sndOn','musOn'].forEach(i=>$('#'+i).oninput=syncAud);
$('#btnSet').onclick=()=>$('#settings').classList.toggle('hidden');$('#setClose').onclick=()=>$('#settings').classList.add('hidden');
document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#settings')&&!e.target.closest('.dl,#bPdf,#bDoc'))Aud.sfx('click');});

/* ================= VIDEO EN BUCLE DEL MENÚ + VIDEOS EXPLICATIVOS (carpeta videos/) ================= */
function menuVideo(){const bg=$('#bgVideo');if(!bg)return;bg.muted=true;const p=bg.play();if(p&&p.catch)p.catch(()=>{});}
const VIDS=[
 {f:'01-compra-materia-prima.mp4',t:'Compra y recepción de materia prima',d:'Cotización, compra y recepción de cemento, arena, grava y agua.'},
 {f:'02-almacenamiento-materiales.mp4',t:'Almacenamiento de materiales',d:'Resguardo y control de inventario de los insumos.'},
 {f:'03-dosificacion.mp4',t:'Dosificación y pesado',d:'Medición de las proporciones de cada material para la mezcla.'},
 {f:'04-mezclado.mp4',t:'Mezclado',d:'Preparación de la mezcla de concreto en la revolvedora.'},
 {f:'05-produccion-moldeo.mp4',t:'Producción: moldeo y vibrocompactado',d:'Llenado de moldes y formado de los blocks en la máquina.'},
 {f:'06-desmoldeo-traslado.mp4',t:'Desmoldeo y traslado de piezas frescas',d:'Retiro de las piezas y traslado al área de curado.'},
 {f:'07-curado.mp4',t:'Curado',d:'Proceso de curado para que el block alcance su resistencia.'},
 {f:'08-secado-estiba.mp4',t:'Secado y estiba',d:'Secado de las piezas y acomodo en tarimas.'},
 {f:'09-control-calidad.mp4',t:'Control de calidad',d:'Inspección y pruebas de resistencia del producto.'},
 {f:'10-almacen-producto-terminado.mp4',t:'Almacén de producto terminado',d:'Resguardo y control del producto listo para venta.'},
 {f:'11-venta-entrega.mp4',t:'Venta y entrega',d:'Cotización, venta, carga y entrega al cliente.'}
];
let vidI=0;
const VEXT=['mp4','webm','gif'];
function loadMedia(base,auto){
 const box=$('#vbox'),ph=$('#vidPh');let k=0;
 const next=()=>{
  if(k>=VEXT.length){box.querySelectorAll('video,img').forEach(x=>x.remove());ph.style.display='block';return;}
  const ext=VEXT[k++],src=`videos/${base}.${ext}`;box.querySelectorAll('video,img').forEach(x=>x.remove());ph.style.display='none';
  if(ext==='gif'){const im=document.createElement('img');im.id='vidEl';im.alt='Animación del proceso';im.onerror=next;im.src=src;box.insertBefore(im,ph);}
  else{const v=document.createElement('video');v.id='vidEl';v.controls=true;v.playsInline=true;v.preload='auto';v.onerror=next;v.src=src;box.insertBefore(v,ph);if(auto){const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;const q=v.play();if(q&&q.catch)q.catch(()=>{});});}}
 };
 next();
}
function renderVid(auto){
 $('#vidList').innerHTML=VIDS.map((v,i)=>`<button class="vitem${i===vidI?' on':''}" data-i="${i}"><b>${String(i+1).padStart(2,'0')}</b><span>${v.t}</span></button>`).join('');
 const v=VIDS[vidI],base=v.f.replace(/\.[^.]+$/,'');
 $('#vidPlayer').innerHTML=`<div class="vbox" id="vbox"><div class="vfsctl"><button type="button" id="vfBack">✕ Regresar</button><span><button type="button" id="vfPrev">‹ Anterior</button><button type="button" id="vfNext">Siguiente ›</button></span></div><div class="vph" id="vidPh">Video o GIF pendiente: <code>videos/${base}.mp4</code> (también .webm o .gif)</div></div><h3>Paso ${vidI+1}: ${v.t}</h3><p>${v.d}</p><div class="row"><button class="btn alt" id="vPrev">‹ Anterior</button><button class="btn" id="vNext">Siguiente ›</button><button class="btn blue" id="vFs">⛶ Pantalla completa</button></div>`;
 loadMedia(base,auto);
 const inFs=()=>{const b=$('#vbox');return !!(document.fullscreenElement||document.webkitFullscreenElement||(b&&b.classList.contains('vfake')));};
 const goVid=n=>{vidI=(n+VIDS.length)%VIDS.length;if(!inFs()){renderVid(true);return;}
  const w=VIDS[vidI];$$('#vidList .vitem').forEach((x,k)=>x.classList.toggle('on',k===vidI));
  $('#vidPlayer h3').textContent=`Paso ${vidI+1}: ${w.t}`;$('#vidPlayer p').textContent=w.d;loadMedia(w.f.replace(/\.[^.]+$/,''),true);};
 const exitFs=()=>{const b=$('#vbox');b.classList.remove('vfake');const ex=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){try{const p=ex.call(document);if(p&&p.catch)p.catch(()=>{});}catch(e){}}try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock();}catch(e){}};
 $$('#vidList .vitem').forEach(b=>b.onclick=()=>{goVid(+b.dataset.i);});
 $('#vPrev').onclick=$('#vfPrev').onclick=()=>goVid(vidI-1);
 $('#vNext').onclick=$('#vfNext').onclick=()=>goVid(vidI+1);
 $('#vfBack').onclick=exitFs;
 $('#vFs').onclick=()=>{const bx=$('#vbox'),rq=bx.requestFullscreen||bx.webkitRequestFullscreen;const lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{});}catch(e){}};if(rq){const p=rq.call(bx);if(p&&p.then)p.then(lock).catch(()=>{bx.classList.add('vfake');lock();});else lock();}else{bx.classList.add('vfake');lock();}};
}

/* ================= NAVEGACIÓN ================= */
const stack=[];let cur='home';
function go(v,push=true){const pv=$('#vidEl');if(pv&&pv.pause)pv.pause();const bgv=$('#bgVideo');if(bgv)bgv.pause();if(push&&cur)stack.push(cur);$$('.view').forEach(e=>e.classList.remove('active'));$('#v-'+v).classList.add('active');cur=v;
 $('#topbar').classList.toggle('hidden',['home','intro','tut'].includes(v));$('#btnBack').classList.toggle('hidden',v==='menu');$('#settings').classList.add('hidden');window.scrollTo(0,0);
 if(v==='menu'){$('#chMenu').innerHTML=CHR('menu',SAY.menu);menuVideo();}if(v==='hub')$('#chHub').innerHTML=CHR('hub',SAY.hub);if(v==='gal')renderGal();if(v==='plans')renderPlans();if(v==='vid')renderVid();if(v==='method'){curS=0;renderMethod();}if(v==='tut')Aud.theme('tutorial');if(v==='menu'||v==='hub'||v==='gal'||v==='plans'||v==='vid')Aud.theme('opciones');if(v==='method')Aud.theme(curM);}
$('#btnBack').onclick=()=>{let p=stack.pop()||'menu';if(p==='intro'||p==='tut'||p==='home')p='menu';go(p,false);};
$('#cMet').onclick=()=>go('hub');
/* tarjeta 05 · Evaluación financiera: si el index.html no la trae, se agrega sola al menú (así nunca se detiene el script) */
(function(){try{let c=$('#cFin');const g=$('#v-menu .grid');if(!c&&g){g.insertAdjacentHTML('beforeend','<button class="card" id="cFin"><span>05</span><b>Evaluación financiera</b><small>Matriz ponderada · CAPEX · OPEX 10 años · VPN y TIR</small></button>');c=$('#cFin');}if(c)c.onclick=()=>{curM='finanzas';go('method');};}catch(e){}})();$('#cVid').onclick=()=>go('vid');$('#cGal').onclick=()=>go('gal');$('#cPlans').onclick=()=>go('plans');
$$('#v-hub .card').forEach(c=>c.onclick=()=>{curM=c.dataset.m;go('method');});

let introTimers=[];
/* ---------- Pantalla completa (opción al inicio y en Ajustes) ---------- */
const FS=(()=>{const d=document,el=d.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen,ex=d.exitFullscreen||d.webkitExitFullscreen;
 const ok=!!rq,is=()=>!!(d.fullscreenElement||d.webkitFullscreenElement);
 const on=()=>{if(!ok||is())return;try{const p=rq.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{});}catch(e){}};
 const off=()=>{if(!is())return;try{const p=ex.call(d);if(p&&p.catch)p.catch(()=>{});}catch(e){}};
 const upd=()=>{const f=is();const b=$('#fsBtn');if(b)b.textContent=f?'✕ Salir de pantalla completa':'⛶ Pantalla completa';['#fsTop','#fsFloat'].forEach(i=>{const e=$(i);if(e){e.textContent=f?'✕':'⛶';e.title=e.ariaLabel=f?'Salir de pantalla completa':'Pantalla completa';}});['#fsTop','#fsFloat'].forEach(i=>$(i)&&$(i).classList.toggle('on',f));};
 d.addEventListener('fullscreenchange',upd);d.addEventListener('webkitfullscreenchange',upd);
 return{ok,is,on,off,toggle(){is()?off():on();}};})();
(function(){
 if(!FS.ok){const c=$('#startFs');c.checked=false;c.disabled=true;$('#startFsLbl').classList.add('off');$('#fsBtn').classList.add('hidden');
  $('#startHint').textContent='En iPhone: toque Compartir › «Añadir a pantalla de inicio» para verlo a pantalla completa';}
 $('#fsBtn').onclick=()=>FS.toggle();
 ['#fsTop','#fsFloat'].forEach(i=>{const e=$(i);e.onclick=()=>FS.toggle();if(!FS.ok)e.classList.add('hidden');});})();
$('#btnStart').onclick=()=>{
 const snd=$('#startSnd').checked;$('#sndOn').checked=snd;$('#musOn').checked=snd;
 if($('#startFs').checked)FS.on();
 Aud.init();syncAud();go('intro');Aud.sfx('intro');startIntro();};
/* ================= INTRO: construcciones de blocks, letras ALPHA BLOCKS cayendo una por una y EQUIPO CACAHUATE ================= */
function startIntro(){
 introTimers.forEach(clearTimeout);introTimers=[];
 if(cur!=='intro')return;
 const bg=$('#skyline-bg'),stage=$('#stage'),title=$('#title'),sub=$('#subtitle');
 bg.innerHTML='';title.innerHTML='';sub.classList.remove('visible');sub.classList.add('hidden');stage.classList.remove('fly-forward');bg.classList.remove('fade-out');
 const later=(fn,ms)=>{const id=setTimeout(()=>{if(cur==='intro')fn();},ms);introTimers.push(id);};
 const cfg=[{left:'2%',cols:4,rows:14},{left:'16%',cols:3,rows:9},{left:'28%',cols:5,rows:18},{left:'47%',cols:4,rows:11},{left:'63%',cols:5,rows:16},{left:'81%',cols:4,rows:12},{left:'92%',cols:3,rows:8}];
 const blocks=[];
 cfg.forEach(st=>{const g=document.createElement('div');g.className='structure-group';g.style.left=st.left;
  for(let r=0;r<st.rows;r++){const row=document.createElement('div');row.className='block-row';if(r%2===1)row.style.marginLeft='14px';
   for(let c=0;c<st.cols;c++){const b=document.createElement('div');b.className='concrete-block';row.appendChild(b);blocks.push({el:b,level:r});}
   g.appendChild(row);}
  bg.appendChild(g);});
 blocks.sort((a,b)=>a.level-b.level);
 const text='ALPHA BLOCKS',wraps=[];
 [...text].forEach(ch=>{const w=document.createElement('span');w.className='letter-wrapper';
  if(ch===' '){w.classList.add('space');w.innerHTML='&nbsp;';}
  else{const f=document.createElement('span');f.className='letter-face';f.textContent=ch;w.appendChild(f);wraps.push(w);}
  title.appendChild(w);});
 const D0=200,STEP=220,DROP=300,total=(wraps.length-1)*STEP+DROP,bstep=total/blocks.length;
 wraps.forEach((w,i)=>later(()=>{w.classList.add('drop');Aud.note(i);},D0+i*STEP));
 blocks.forEach((b,i)=>later(()=>b.el.classList.add('built'),D0+i*bstep));
 const subT=D0+total+120;
 later(()=>{sub.classList.remove('hidden');sub.classList.add('visible');},subT);
 const exitT=subT+1500;
 later(()=>{stage.classList.add('fly-forward');bg.classList.add('fade-out');},exitT);
 later(()=>startTut(),exitT+900);
}
$('#introSkip').onclick=()=>{introTimers.forEach(clearTimeout);introTimers=[];startTut();};

/* ================= TUTORIAL ================= */
const TUT=[
 {t:'¿Qué es la Ingeniería Industrial?',x:'La <b>Ingeniería Industrial</b> diseña, mejora e integra sistemas formados por personas, materiales, equipos, energía e información. Su meta es producir más y mejor con menos recursos, cuidando la calidad, el costo, la seguridad y el tiempo de entrega.'},
 {t:'Sus funciones principales',x:'Planeación y <b>distribución de instalaciones</b>, estudio de métodos y tiempos, control de calidad, logística y manejo de materiales, planeación y control de la producción, seguridad e higiene, y evaluación de costos. Hoy trabajaremos la primera: la distribución de planta.'},
 {t:'El tema principal: el layout de ALPHA BLOCKS',x:'Explicaremos el <b>layout de la empresa ALPHA BLOCKS</b>, fabricante de blocks de concreto en un predio de 141.50 × 26 m. Nos basamos en el libro <i>Systematic Layout Planning</i> de Muther y Hales y recorremos <b>seis temas</b>: ecuaciones lineales, teoría de grafos, CORELAP, ALDEP, CRAFT y MCRAFT, para comparar tres opciones de distribución.'},
 {t:'Las áreas de la planta',x:'La planta se organiza en 10 áreas: <b>frente y acceso, edificio principal, soporte logístico (motos, EPP, montacargas y cuarto eléctrico), producto terminado, flujo y producto defectuoso, laboratorio, curado, producción con cisterna, materia prima y patio de maniobras</b>, con caminos de 4 m a los costados. Cada una cumple una función en el recorrido del material.'},
 {t:'Base: SLP de Muther y Hales',x:'El <b>Systematic Layout Planning</b> analiza flujos y relaciones entre actividades (cartas De–A y de relaciones con A, E, I, O, U, X), determina los espacios, dibuja diagramas de relaciones y de espacios y evalúa alternativas con factores ponderados. Las tres opciones usan las mismas áreas y los mismos costos.'},
 {t:'Tema 1 · Ecuaciones lineales',x:'Con un <b>sistema de ecuaciones e inecuaciones lineales</b> se calcula cuánto espacio necesita cada área a partir de la máquina QT4-16, los operadores, los estantes, las tarimas y los pasillos. La holgura dice si algo no cabe o si sobra espacio.'},
 {t:'Tema 2 · Teoría de grafos',x:'La planta se modela como un <b>grafo ponderado</b>: recintos como vértices y flujos como aristas. El grafo dual de cada plano muestra qué áreas comparten muro y dónde se cruzan las personas con la carga.'},
 {t:'Tema 3 · CORELAP',x:'<b>CORELAP</b> calcula el TCR (Total Closeness Rating) de cada área y las coloca empezando por la más conectada. Luego califica la cercanía con pesos A=6 … X=1 y muestra el diagrama de espacios.'},
 {t:'Tema 4 · ALDEP',x:'<b>ALDEP</b> (Automated Layout Design Program) recorre el plano en un barrido y suma puntos por cada par de áreas contiguas según su relación. A suma muchísimo; X resta mucho. Gana la opción con mayor puntaje.'},
 {t:'Tema 5 · CRAFT',x:'<b>CRAFT</b> usa viajes por día, costo por metro y distancias entre centroides para obtener el costo de transporte. Además intercambia áreas por pares y compara los sistemas manual, semiautomático y automatizado.'},
 {t:'Tema 6 · MCRAFT',x:'<b>MCRAFT</b> discretiza el predio en celdas y acomoda los departamentos en bandas rectangulares de ancho fijo. Con distancias rectilíneas calcula el costo total de manejo de materiales.'}];
let ti=0;
function startTut(){ti=0;go('tut');Aud.music(true);drawTut();}
const TUTCLS=['tut-in-next','tut-in-prev','tut-out-next','tut-out-prev'];
function tutAnim(cls){['#v-tut .imgframe','#v-tut .dialog2'].forEach(s=>{const e=$(s);if(!e||!e.classList)return;e.classList.remove(...TUTCLS);void e.offsetWidth;e.classList.add(cls);});}
function drawTut(anim){const s=TUT[ti],im=$('#tutImg'),ph=$('#imgPh'),p=`imagenes/${TUTIMG[ti]}`;$('#tutTitle').textContent=s.t;$('#tutText').innerHTML=s.x;$('#imgPath').textContent=p;
 im.style.display='none';ph.style.display='block';im.onload=()=>{im.style.display='block';ph.style.display='none';};im.onerror=()=>{im.style.display='none';ph.style.display='block';};im.src=p;
 $('#dots').innerHTML=TUT.map((_,i)=>`<i class="${i<=ti?'on':''}"></i>`).join('');$('#tutPrev').style.visibility=ti?'visible':'hidden';$('#tutNext').textContent=ti===TUT.length-1?'Ir al menú ›':'Siguiente ›';tutAnim(anim||'tut-in-next');}
function tutGo(d){tutAnim(d>0?'tut-out-next':'tut-out-prev');setTimeout(()=>{ti+=d;drawTut(d>0?'tut-in-next':'tut-in-prev');},450);}
$('#tutNext').onclick=()=>{if(ti<TUT.length-1){tutGo(1);}else go('menu',false);};
$('#tutPrev').onclick=()=>{if(ti>0){tutGo(-1);}};$('#tutSkip').onclick=()=>go('menu',false);

/* ---------- Tutorial: avisa "Desliza hacia abajo" solo cuando el contenido no cabe en la pantalla ---------- */
(function(){const hint=$('#tutHint');if(!hint)return;
 const upd=()=>{const d=document.documentElement;const need=cur==='tut'&&(d.scrollHeight-window.innerHeight>12)&&(window.scrollY+window.innerHeight<d.scrollHeight-12);hint.classList.toggle('hidden',!need);};
 window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);window.addEventListener('orientationchange',upd);
 setInterval(upd,250);})();

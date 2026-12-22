const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const num=i=>String(i+1).padStart(2,'0')
const tag=(url,s)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+s+'</a>'
const base='https://gbprof.it/Spazi/verga-equilibrio-fragile/'
const movements={0:'I. Il posto e lo sguardo',4:'II. Due famiglie sul mare',10:'III. Dopo l’ascesa',13:'IV. La cava, la sfida e la casa',18:'V. Le prove contrarie',22:'VI. Il diritto di scegliere'}
const links={"MXV": ["I Malavoglia · XV", "https://it.wikisource.org/wiki/I_Malavoglia/Capitolo_XV"], "F": ["Fantasticheria", "https://it.wikisource.org/wiki/Vita_dei_campi_%281881%29/Fantasticheria"], "MPrefazione": ["I Malavoglia · Prefazione", "https://it.wikisource.org/wiki/I_Malavoglia/Prefazione"], "MI": ["I Malavoglia · I", "https://it.wikisource.org/wiki/I_Malavoglia/Capitolo_I"], "MVI": ["I Malavoglia · VI", "https://it.wikisource.org/wiki/I_Malavoglia/Capitolo_VI"], "MIII": ["I Malavoglia · III", "https://it.wikisource.org/wiki/I_Malavoglia/Capitolo_III"], "MXI": ["I Malavoglia · XI", "https://it.wikisource.org/wiki/I_Malavoglia/Capitolo_XI"], "MXII": ["I Malavoglia · XII", "https://it.wikisource.org/wiki/I_Malavoglia/Capitolo_XII"], "R": ["La roba", "https://it.wikisource.org/wiki/Novelle_rusticane/La_roba"], "GI": ["Mastro-don Gesualdo · I, IV", "https://it.wikisource.org/wiki/Mastro-don_Gesualdo/Parte_prima/Cap_IV"], "GV": ["Mastro-don Gesualdo · I, VII", "https://it.wikisource.org/wiki/Mastro-don_Gesualdo/Parte_prima/Cap_VII"], "GII": ["Mastro-don Gesualdo · III, I", "https://it.wikisource.org/wiki/Mastro-don_Gesualdo/Parte_terza/Cap_I"], "MP": ["Rosso Malpelo", "https://it.wikisource.org/wiki/Vita_dei_campi_%281881%29/Rosso_Malpelo"], "C": ["Cavalleria rusticana · novella", "https://it.wikisource.org/wiki/Vita_dei_campi_%281881%29/Cavalleria_rusticana"], "CT": ["Cavalleria rusticana · dramma, scena VII", "https://it.wikisource.org/wiki/Cavalleria_rusticana_%28dramma%29"], "L": ["La Lupa", "https://it.wikisource.org/wiki/Vita_dei_campi_%281881%29/La_Lupa"], "N": ["Nedda", "https://it.wikisource.org/wiki/Nedda"], "P": ["Pane nero", "https://it.wikisource.org/wiki/Novelle_rusticane/Pane_nero"], "J": ["Jeli il pastore", "https://it.wikisource.org/wiki/Vita_dei_campi_%281881%29/Jeli_il_pastore"], "LB": ["Libertà", "https://it.wikisource.org/wiki/Novelle_rusticane/Libert%C3%A0"], "D": ["La duchessa di Leyra · I", "https://www.edimediafirenze.it/IMM/verga/La_Duchessa_di_Leyra.pdf#page=3"]}
const link=ch=>tag(links[ch][1],esc(links[ch][0]))
function saggio(raw,data,k,topic){
 let a='<p class="mini">Dal saggio di gbprof '+tag(base,'<i>Antropologia e sociologia in Giovanni Verga</i>')+', edizione ampliata del 9 dicembre 2026. Le tredici sezioni sono collegate alle scene della lezione.</p>'
 raw[2].forEach(([title,caption,txt,scenes,hash],i)=>{
   a+='<details id="sez'+i+'" '+(i===topic?'open':'')+'><summary>'+num(i)+' · '+esc(title)+'</summary><div class="traccia"><h3>'+esc(caption)+'</h3><p>'+esc(txt)+'</p>'
   for(const n of scenes)a+='<button data-scene="'+(n-1)+'"><b>'+num(n-1)+'</b>'+esc(data[n-1].meta[0])+'</button>'
   a+=tag(base+'#'+hash,'Sezione '+num(i)+' nel saggio integrale')+'</div></details>'
 })
 return a+'<p class="mini">'+tag(base+'#note','Note al testo')+' · '+tag(base+'#bibliografia','Bibliografia')+'</p>'
}
const at=(d,i)=>Math.max(0,(d.c.find(c=>c[4]===i)?.[0]||0)-.21).toFixed(2)
const tablist={read:'Copione',brani:'Brani originali',saggio:'Saggio',mondo:'Immagine del mondo',poetica:'Poetica'}
function note(){
 return '<h3>Antropologia e sociologia in Giovanni Verga</h3><p>Lezione tratta dal '+tag(base,'saggio di gbprof')+'. Ogni scena porta sul vetro un oggetto che rende visibile il cambiamento di una condizione o del punto di osservazione. Verga al microscopio è una metafora del lavoro di scrittura. Il laboratorio e le annotazioni sono invenzioni di regia.</p>'+
 '<p>Il letto è il motivo che lega apertura ed epilogo. L’ostrica culturale è uno strumento di interpretazione proposto nel saggio. Il confronto fra le opere distingue la capacità di durare, la possibilità di stare meglio e il diritto di chi riceve un aiuto di giudicarlo.</p>'+
 '<p><button class="inline" data-open="saggio">Dal saggio alle scene</button> · <button class="inline" data-open="brani">Brani originali</button></p>'+
 '<h3>Testi, immagini e voci</h3><p>I passi di Verga sono in oro. Piccoli adattamenti nella punteggiatura e nelle maiuscole ne consentono la lettura in voce. Le ricostruzioni visive sono generate con IA a partire dai riferimenti del docente. Gli oggetti mossi dalle pinze sono modelli tridimensionali.</p>'+
 '<h3>Voci e suoni</h3><p>Voci sintetiche generate localmente. Serena usa '+tag('https://huggingface.co/committa/it_IT-serena-high','Piper it_IT-serena-high')+' di Marco Baccarani, Committa, '+tag('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'. Nicola usa '+tag('https://huggingface.co/hexgrad/Kokoro-82M','Kokoro-82M, im_nicola')+'. Il vento, il vetro e la penna sono effetti sonori di sintesi.</p>'+
 '<h3>Proiezione</h3><p>Un tocco sullo schermo richiama i comandi. Il pulsante CC controlla i sottotitoli. Da tastiera, le frecce sinistra e destra spostano la riproduzione di dieci secondi. La posizione di ascolto resta in questo browser.</p>'
}
function brani(data){
 const visti=new Set()
 let html='<p class="mini">Giovanni Verga · 29 passi. Il titolo porta alla fonte, il pulsante di scena alla lettura. Le edizioni sono indicate nella '+tag(base+'#bibliografia','bibliografia del saggio')+'.</p>'
 data.forEach((s,j)=>{
  s.lines.forEach(([, ,txt],i)=>{
   const ch=s.ch?.[i]
   if(!ch)return
   const frase=txt.trim()
   const id=frase.normalize('NFC').replace(/[«»“”"….,;:!?]+/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLocaleLowerCase('it')
   if(!id||visti.has(id))return
   visti.add(id)
   html+='<blockquote>'+esc(frase)+'</blockquote><div class="passage">'+link(ch)+'<button class="readNow" data-scene="'+j+'" data-at="'+at(s,i)+'"><svg><use href="#play"/></svg>Scena '+num(j)+'</button></div>'
  })
 })
 return html
}
export function render(el,view,k,raw,data,fmt,time){
 const section=String(view).startsWith('sezione-')?Number(view.slice(8)):raw[2].findIndex(row=>row[3].includes(k+1))
 if(String(view).startsWith('sezione-'))view='saggio'
 const head={index:'Indice delle scene',note:'Note di regia'}
 let html='<h2 id="pTitle">'+(head[view]||'Quaderno')+'</h2>'
 if(view==='index'){
  html+=data.map((s,i)=>(movements[i]?'<h3>'+movements[i]+'</h3>':'')+
  '<button class="row '+(i===k?'current':'')+'" data-scene="'+i+'"><img alt="" loading="lazy" src="scene/'+s.meta[3]+'.jpg"><span><small>'+num(i)+' · '+esc(s.meta[2])+'</small>'+esc(s.meta[0])+'</span><time>'+fmt(s.d)+'</time></button>').join('')
 }else if(view==='note')html+=note()
 else{
  html+='<div class="tabs">'+Object.entries(tablist).map(([v,t])=>'<button data-open="'+v+'" '+(view===v?'aria-current="true"':'')+'>'+t+'</button>').join('')+'</div>'
  if(view==='read'){
   html+='<p class="mini">Ogni battuta corrisponde a un punto della registrazione. In oro, i passi di Giovanni Verga.</p>'
   html+=data.map((s,i)=>{
    const ref=String(s.meta[1]||'')
    const label=/^[IVX]+(?:[–, —-]+[IVX]+)*$/.test(ref)?'Cap. '+ref:ref
    return '<details '+(k===i?'open':'')+' id="s'+i+'"><summary>'+num(i)+' · '+esc(s.meta[0])+'</summary><p class="mini">'+esc(label)+'</p>'+raw[2].map(([title,,,scenes],n)=>scenes.includes(i+1)?'<button class="rimando" data-open="sezione-'+n+'">Saggio · '+num(n)+' · '+esc(title)+'</button> ':'').join('')+s.lines.map(([,v,txt],l)=>{
     const t=Number(at(s,l))
     const active=i===k&&time>=t&&(l===s.lines.length-1||time<Number(at(s,l+1)))
     const ch=s.ch?.[l]
     return '<button class="cue '+(active?'now':'')+'" data-scene="'+i+'" data-at="'+t+'"><span>'+fmt(t)+'<b>'+(v==='S'?'Serena':'Nicola')+'</b></span><span class="'+(ch?'extract':'')+'">'+esc(txt)+'</span></button>'+(ch?'<div class="source">'+link(ch)+'</div>':'')
    }).join('')+'</details>'
   }).join('')
  }else if(view==='brani')html+=brani(data)
  else if(view==='saggio')html+=saggio(raw,data,k,section)
  else{
   const m=raw[view==='mondo'?0:1]
   html+='<h3>'+esc(m.title)+'</h3><p class="mini">Materiali di gbprof</p>'
   html+=m.data.map(a=>'<details><summary>'+esc(a[0])+'</summary>'+a.slice(1).map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>').join('')
  }
 }
 el.innerHTML=html
 if(view==='saggio')requestAnimationFrame(()=>{if(el.isConnected){const x=el.querySelector('#sez'+section);if(x&&section>0)el.closest('dialog').scrollTop=Math.max(0,x.offsetTop-155)}})
 if(view==='read'&&(k>0||time>0))requestAnimationFrame(()=>{
  if(!el.isConnected)return
  const pt=el.querySelector('.now')||el.querySelector('#s'+k)
  if(pt)el.closest('dialog').scrollTop=Math.max(0,pt.offsetTop-165)
 })
}

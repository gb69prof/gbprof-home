const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const num=i=>String(i+1).padStart(2,'0')
const tag=(url,s)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+s+'</a>'
const base='https://gbprof.it/Spazi/verga-equilibrio-fragile/'
const movements={0:'I. Il colore e il prezzo',4:'II. Le cose del padre',8:'III. Le leggi di Malpelo',12:'IV. Il figlio di nessuno'}
const links={MP:['Rosso Malpelo · Vita dei campi, 1881','https://it.wikisource.org/wiki/Vita_dei_campi_(1881)/Rosso_Malpelo']}
const link=ch=>tag(links[ch][1],esc(links[ch][0]))
function saggio(raw,data,k,topic){
 let a='<p class="mini">Dal saggio di gbprof '+tag(base,'<i>Antropologia e sociologia in Giovanni Verga</i>')+'. Quattro passaggi della novella dialogano con la lettura proposta dal docente.</p>'
 raw[2].forEach(([title,caption,txt,scenes,hash],i)=>{
   a+='<details id="sez'+i+'" '+(i===topic?'open':'')+'><summary>'+num(i)+' · '+esc(title)+'</summary><div class="traccia"><h3>'+esc(caption)+'</h3><p>'+esc(txt)+'</p>'
   for(const n of scenes)a+='<button data-scene="'+(n-1)+'"><b>'+num(n-1)+'</b>'+esc(data[n-1].meta[0])+'</button>'
   a+=tag(base+'#'+hash,'Rimando al saggio integrale')+'</div></details>'
 })
 return a+'<p class="mini">'+tag(base+'#note','Note al testo')+' · '+tag(base+'#bibliografia','Bibliografia')+'</p>'
}
const at=(d,i)=>Math.max(0,(d.c.find(c=>c[4]===i)?.[0]||0)-.21).toFixed(2)
const tablist={read:'Copione',brani:'Brani originali',saggio:'Saggio',mondo:'Immagine del mondo',poetica:'Poetica'}
function note(){
 return '<h3>Rosso Malpelo</h3><p>Testo di riferimento, '+link('MP')+'. L’interpretazione dialoga con il '+tag(base,'saggio di gbprof')+'. Ogni scena porta sul vetro un oggetto che rende visibile il cambiamento di una condizione o del punto di osservazione. Verga al microscopio è una metafora del lavoro di scrittura. Il laboratorio e le annotazioni sono invenzioni di regia.</p>'+
 '<p>La regia raggruppa per temi alcuni episodi. Nel testo Ranocchio arriva prima del ritrovamento della scarpa. Qui le scene 6 e 7 seguono insieme gli oggetti di Misciu, prima di tornare all’arrivo di Ranocchio. La corda e la stella sono simboli visivi.</p>'+
 '<p><button class="inline" data-open="saggio">Dal saggio alle scene</button> · <button class="inline" data-open="brani">Brani originali</button></p>'+
 '<h3>Testi, immagini e voci</h3><p>I passi di Verga sono in oro. Piccoli adattamenti nella punteggiatura e nelle maiuscole ne consentono la lettura in voce. Le ricostruzioni visive sono generate con IA a partire dai riferimenti del docente. Gli oggetti mossi dalle pinze sono modelli tridimensionali.</p>'+
 '<h3>Voci e suoni</h3><p>Voci sintetiche generate localmente. Serena usa '+tag('https://huggingface.co/committa/it_IT-serena-high','Piper it_IT-serena-high')+' di Marco Baccarani, Committa, '+tag('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'. Nicola usa '+tag('https://huggingface.co/hexgrad/Kokoro-82M','Kokoro-82M, im_nicola')+'. I colpi di piccone, il vento, il vetro e la penna sono effetti sonori di sintesi.</p>'+
 '<h3>Proiezione</h3><p>Un tocco sullo schermo richiama i comandi. Il pulsante CC controlla i sottotitoli. Da tastiera, le frecce sinistra e destra spostano la riproduzione di dieci secondi. La posizione di ascolto resta in questo browser.</p>'
}
function brani(data){
 const visti=new Set()
 let html='<p class="mini">Giovanni Verga · Quattro frammenti. Il titolo porta al testo integrale, il pulsante alla lettura in voce.</p>'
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
   html+='<h3>'+esc(m.title)+'</h3><p class="mini">Lettura della novella · gbprof</p>'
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



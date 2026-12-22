const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const num=i=>String(i+1).padStart(2,'0')
const tag=(url,s)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+s+'</a>'
const base='https://it.wikisource.org/wiki/I_Malavoglia'
const movements={
 0:'I. La casa, la leva e i lupini',
 4:'II. Il debito e la perdita della casa',
 8:'III. Dalla seconda burrasca al processo',
 14:'IV. La casa riscattata e il ritorno di ’Ntoni',
 19:'V. La controprova fuori dal romanzo'
}
const link=ch=>tag(base+'/'+(ch==='Prefazione'?ch:'Capitolo_'+encodeURIComponent(ch)),ch==='Prefazione'?ch:'Cap. '+esc(ch))
const at=(d,i)=>Math.max(0,(d.c.find(c=>c[4]===i)?.[0]||0)-.21).toFixed(2)
const tablist={read:'Copione',brani:'Brani originali',mondo:'Immagine del mondo',poetica:'Poetica'}
function note(){
 return '<p>Il laboratorio è una metafora del lavoro di Giovanni Verga. Sul vetrino c’è un paese con le sue regole. In ogni scena Verga modifica una condizione, osserva gli effetti sulla famiglia e sul paese e ne prende nota.</p>'+
 '<p>Il microscopio, i gesti dello scrittore e le annotazioni del taccuino appartengono alla messa in scena. Le immagini sono ricostruzioni artistiche generate con IA a partire dai due riferimenti visivi del docente.</p>'+
 '<h3>Testo e lettura</h3><p>Giovanni Verga, '+tag(base,'<i>I Malavoglia</i>')+', edizione Treves del 1907. I brani originali sono evidenziati in oro. Il copione ne indica la fonte. La controprova conclusiva è un’ipotesi esterna al romanzo.</p>'+
 '<p>Nel Quaderno sono raccolti anche i testi di gbprof <button class="inline" data-open="mondo">Immagine del mondo</button> e <button class="inline" data-open="poetica">Poetica</button>.</p>'+
 '<h3>Voci e suoni</h3><p>Voci sintetiche generate localmente. Serena usa '+tag('https://huggingface.co/committa/it_IT-serena-high','Piper it_IT-serena-high')+' di Marco Baccarani, Committa, '+tag('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'. Nicola usa '+tag('https://huggingface.co/hexgrad/Kokoro-82M','Kokoro-82M, im_nicola')+'. Il mare, il vetro e la penna sono effetti sonori di sintesi.</p>'+
 '<h3>Proiezione</h3><p>Un tocco sullo schermo richiama i comandi. Il pulsante CC controlla i sottotitoli. Da tastiera, le frecce sinistra e destra spostano la riproduzione di dieci secondi. La posizione di ascolto resta in questo browser.</p>'
}
function brani(data){
 const visti=new Set()
 let html='<p class="mini">Giovanni Verga, <i>I Malavoglia</i>, Treves, 1907. I riferimenti rimandano al testo integrale su Wikisource.</p>'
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
    return '<details '+(k===i?'open':'')+' id="s'+i+'"><summary>'+num(i)+' · '+esc(s.meta[0])+'</summary><p class="mini">'+esc(label)+'</p>'+s.lines.map(([,v,txt],l)=>{
     const t=Number(at(s,l))
     const active=i===k&&time>=t&&(l===s.lines.length-1||time<Number(at(s,l+1)))
     const ch=s.ch?.[l]
     return '<button class="cue '+(active?'now':'')+'" data-scene="'+i+'" data-at="'+t+'"><span>'+fmt(t)+'<b>'+(v==='S'?'Serena':'Nicola')+'</b></span><span class="'+(ch?'extract':'')+'">'+esc(txt)+'</span></button>'+(ch?'<div class="source">'+link(ch)+'</div>':'')
    }).join('')+'</details>'
   }).join('')
  }else if(view==='brani')html+=brani(data)
  else{
   const m=raw[view==='mondo'?0:1]
   html+='<h3>'+esc(m.title)+'</h3><p class="mini">Materiali di gbprof</p>'
   html+=m.data.map(a=>'<details><summary>'+esc(a[0])+'</summary>'+a.slice(1).map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>').join('')
  }
 }
 el.innerHTML=html
 if(view==='read'&&(k>0||time>0))requestAnimationFrame(()=>{
  if(!el.isConnected)return
  const pt=el.querySelector('.now')||el.querySelector('#s'+k)
  if(pt)el.closest('dialog').scrollTop=Math.max(0,pt.offsetTop-165)
 })
}

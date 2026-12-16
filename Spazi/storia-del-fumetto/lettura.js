(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const one = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const stage = el('viewer');
  const windowBox = one('.window');
  const img = el('projected');
  const plates = all('.plate');
  const comic = all('.comic-page');
  let figs = plates;
  const mask = one('.mask');
  let current = 0, scale = 1, masked = false, backFocus;
  document.body.classList.add('enabled');

  const firstPic = one('.jabot-11 img');
  const fullAlt = firstPic.alt;
  function second(show, focus = true) {
    firstPic.alt = show ? fullAlt : 'Jabot perde l’equilibrio con una dama. La seconda scena è coperta.';
    mask.hidden = show;
    el('after').hidden = !show;
    el('cover-again').hidden = !show;
    if (focus) el(show ? 'cover-again' : 'uncover').focus({preventScroll:true});
  }
  second(false, false);
  el('uncover').onclick = () => second(true);
  el('cover-again').onclick = () => second(false);
  all('a[href="#docenti"]').forEach(link => link.onclick = () => {el('piano').open = true;});
  if (location.hash === '#docenti') el('piano').open = true;

  const nemos = [
    'La prima fila di vignette è bassa, la terza altissima. In fondo a destra il risveglio occupa di nuovo pochissimo spazio.',
    'Vignette 1–5. Il letto è ancora nella stanza. Segui il bordo inferiore della coperta. Alla fine della fila fra materasso e pavimento si è aperto un vuoto.',
    'Vignette 6–10. La camera lascia il posto alla città. Il cerchio chiaro della luna torna sullo sfondo e fa risaltare il movimento delle gambe.',
    'Vignette 11–16. Ora le gambe del letto si confondono con le linee dei grattacieli. L’ultima vignetta spezza il ritmo e ci riporta di colpo nella stanza.'
  ];
  const strip = document.createElement('span');
  strip.className = 'focus-strip';
  strip.setAttribute('aria-hidden','true');
  all('.frames button').forEach(b => b.onclick = () => {
    all('.frames button').forEach(x => x.setAttribute('aria-pressed',String(b === x)));
    const n = Number(b.dataset.row);
    el('t-nemo').dataset.row = n;
    if(n) one('.nemo .scan').append(strip);
    else strip.remove();
    el('frame-note').textContent = nemos[n];
    if (matchMedia('(max-width:760px)').matches) el('t-nemo').scrollIntoView({block:'center'});
  });

  let page = 0;
  function turnPage(i) {
    if (i < 0 || i >= comic.length) return;
    page = i;
    comic.forEach((link,n) => link.hidden = n !== page);
    el('comic-count').textContent = 'Tavola '+(page+1)+' di '+comic.length;
    el('comic-back').disabled = page === 0;
    el('comic-forward').disabled = page === comic.length-1;
    if (page > 0) comic[page].querySelector('img').loading = 'eager';
  }
  turnPage(0);
  el('comic-back').onclick = () => turnPage(page - 1);
  el('comic-forward').onclick = () => turnPage(page + 1);
  one('.comic-reader').addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const onImage = e.target.closest('.comic-page');
    turnPage(page + (e.key === 'ArrowRight' ? 1 : -1));
    if (onImage || e.target.disabled) comic[page].focus({preventScroll:true});
  });
  function resize(center=false){
    if(!stage.open || !img.naturalWidth) return;
    const w = windowBox.clientWidth, h = windowBox.clientHeight;
    const factor = Math.min(w/img.naturalWidth, h/img.naturalHeight) * scale;
    const px = Math.floor(img.naturalWidth*factor), py = Math.floor(img.naturalHeight*factor);
    const left=windowBox.scrollLeft, top=windowBox.scrollTop;
    const cx=(left+w/2)/Math.max(w,windowBox.scrollWidth);
    const cy=(top+h/2)/Math.max(h,windowBox.scrollHeight);
    windowBox.classList.toggle('zoomed',scale>1);
    img.style.width = px+'px';
    img.style.height = py+'px';
    img.style.cursor = scale>=4?'zoom-out':'zoom-in';
    windowBox.scrollLeft = center ? Math.max(0,(px-w)/2) : cx*px-w/2;
    windowBox.scrollTop = center ? 0 : cy*py-h/2;
    el('fit').textContent = Math.round(scale*100)+'%';
    el('more').disabled = scale>=4;
    el('less').disabled = scale<=1;
  }
  const zoom = n => {scale = Math.min(4,Math.max(1,n)); resize();};
  let revealing = false;
  function guide(show) {
    revealing = show;
    const btn = el('reveal-guide');
    el('solution').hidden = !show;
    btn.setAttribute('aria-expanded',String(show));
    btn.textContent = masked ? 'Scopri il seguito' : (show ? 'Nascondi' : 'Lettura guidata');
    requestAnimationFrame(() => resize());
  }
  function render(i, start=false){
    if (i<0 || i>=figs.length) return;
    current = i;
    const reading = figs === comic;
    if (!reading || start) scale = 1;
    const f = figs[current];
    const source = f.querySelector('img');
    if (reading) turnPage(i);
    masked = !reading && i===0 && start && !mask.hidden;
    img.style.clipPath = masked ? 'inset(0 49% 0 0)' : '';
    img.alt = masked ? 'Jabot scivola mentre balla con una dama.' : !reading && i===0 ? fullAlt : source.alt;
    const message = one('.film-message');
    img.style.visibility = 'hidden';
    message.textContent = 'Caricamento…';
    message.classList.remove('wait-for-prediction');
    const ready = () => {
      if (img.src!==source.src || !img.complete || !img.naturalWidth) return;
      resize(true);
      img.style.visibility = 'visible';
      message.textContent = masked ? '?' : '';
      message.classList.toggle('wait-for-prediction',masked);
      if(figs[i+1]) figs[i+1].querySelector('img').loading = 'eager';
    };
    img.onload = ready;
    img.onerror = () => {message.textContent = reading ? 'Tavola non disponibile. Chiudi e scarica il PDF.' : 'Immagine non disponibile. Usa il collegamento alla fonte.';};
    img.src = source.src;
    if(img.complete) ready();
    el('pic-count').textContent = ('0'+(i+1)).slice(-2)+' / '+figs.length;
    el('plate-title').textContent = reading ? el('comic-title').textContent : f.dataset.title;
    el('label').hidden = one('.question').hidden = el('reveal-guide').hidden = reading;
    el('fit-width').hidden = !reading;
    if (!reading) {
      el('label').replaceChildren(...f.querySelector('figcaption').cloneNode(true).childNodes);
      el('ask').textContent = masked ? 'Jabot scivola. Che cosa disegneresti nella seconda vignetta?' : f.dataset.q;
      el('solution').textContent = f.dataset.guide;
    }
    el('prev').disabled = i===0;
    el('next').disabled = i===figs.length-1;
    one('.filmfoot').scrollTop = 0;
    guide(false);
    if(img.complete) resize(true);
  }
  function step() {
    if (masked) {second(true,false); render(0);return;}
    guide(!revealing);
  }
  if(typeof stage.showModal==='function'){
    all('[data-plate],.comic-page,#comic-open').forEach(button=>button.addEventListener('click', e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
      e.preventDefault();
      backFocus=button;
      document.body.classList.add('viewing');
      stage.showModal();
      figs = button.dataset.plate ? plates : comic;
      render(figs === comic ? page : plates.indexOf(el('t-'+button.dataset.plate)),true);
      el('exit').focus({preventScroll:true});
    }));
  } else {one('.project').hidden=true;el('comic-open').hidden=true;}
  el('exit').onclick = () => stage.close();
  stage.addEventListener('close',()=>{
    document.body.classList.remove('viewing');
    const target = backFocus?.matches('.comic-page') ? comic[page] : backFocus;
    target?.focus({preventScroll:true});
  });
  el('prev').onclick = () => render(current-1);
  el('next').onclick = () => masked?step():render(current+1);
  el('more').onclick = () => zoom(scale + .5);
  el('less').onclick = () => zoom(scale - .5);
  el('fit').onclick = () => zoom(1);
  el('fit-width').onclick = () => {
    if (!img.naturalWidth || !windowBox.clientHeight) return;
    const ratio = windowBox.clientWidth * img.naturalHeight / (windowBox.clientHeight * img.naturalWidth);
    scale = Math.min(4, Math.max(1,ratio));
    resize(true);
  };
  img.onclick = () => zoom(scale===4?1:scale+1);
  el('reveal-guide').onclick = step;
  stage.addEventListener('keydown',e=>{
    if (e.altKey||e.metaKey||e.ctrlKey) return;
    const key = e.key;
    if (key === 'ArrowRight') el('next').click();
    else if(key === 'ArrowLeft') el('prev').click();
    else if(key === '+' || key === '=') zoom(scale+.5);
    else if(key === '-') zoom(scale-.5);
    else if(key === '0') zoom(1);
    else return;
    e.preventDefault();
  });
  window.addEventListener('resize',()=>resize());
  if('ResizeObserver' in window) new ResizeObserver(()=>resize()).observe(windowBox);

  const quiz = [
    ['Quale sequenza va dalla testimonianza più antica alla più recente?',
      ['Hogarth, Bayeux, Jabot, Yellow Kid','Bayeux, Hogarth, Jabot, Yellow Kid','Bayeux, Jabot, Yellow Kid, Hogarth'],1,
      'Il ricamo medievale precede le stampe del 1735. Seguono l’album del 1833 e i giornali dell’ultimo Ottocento.'],
    ['Un compagno sostiene che senza nuvolette non possa esserci fumetto. Quale esempio gli risponde meglio?',
      ['La pagina di Mimmo, con nove scene e versi sotto i disegni','Il volto del re con la nuvola vuota','Il titolo di una rivista di fumetti'],0,
      'La pagina di Mimmo conserva successione e racconto anche se le battute sono sotto le immagini.'],
    ['Perché compaiono sia il 1833 sia il 1895–96 nella storia del fumetto?',
      ['La stessa storia è stata tradotta due volte','La seconda data indica il primo uso della stampa','Si datano una forma di racconto e la sua diffusione sui quotidiani'],2,
      'Töpffer progetta un album. Yellow Kid rende visibile la competizione dei giornali per attirare lettori.'],
    ['Nella tavola di Nemo, quale dettaglio puoi controllare direttamente sulla pagina?',
      ['Tutti i lettori soffrono di vertigini','Le vignette della terza fila sono più alte di quelle della prima','McCay aveva paura dei grattacieli'],1,
      'La variazione delle altezze è misurabile. L’effetto sul lettore si discute. Per la biografia dell’autore servirebbero altri documenti.'],
    ['Che cosa documenta con certezza la pagina di Rose O’Neill del 1915?',
      ['Una richiesta pubblica del voto alle donne','Il voto già garantito a tutte le donne americane','L’approvazione del XIX emendamento'],0,
      'La pubblicazione documenta la campagna. Il testo della riforma, del 1920, va cercato fra le fonti normative.'],
    ['Vuoi attribuire a una persona reale una battuta letta in una biografia a fumetti. Come procedi?',
      ['Guardo se il balloon è abbastanza grande','Controllo se il disegno somiglia alla persona','Cerco una registrazione o una trascrizione attendibile'],2,
      'Una ricostruzione narrativa può essere plausibile. Per riferire le parole come citazione serve una fonte che le attesti.']
  ];
  let done=0, right=0;
  function score(){
    el('counter').textContent=done===quiz.length ? 'Risposte corrette al primo tentativo · '+right+' su '+done : 'Completate '+done+' di '+quiz.length;
  }
  function startQuiz(){
    done=right=0;
    score();
    el('questions').replaceChildren();
    quiz.forEach(([q,opts,n,why],i)=>{
      const f=document.createElement('fieldset'), legend=document.createElement('legend'), box=document.createElement('div'), exp=document.createElement('p');
      legend.textContent=(i+1)+'. '+q;
      box.className='answers';
      exp.className='explain';
      exp.setAttribute('role','status');
      exp.hidden=true;
      opts.forEach((a,j)=>{
        const b=document.createElement('button');
        b.type='button';
        b.textContent=a;
        b.onclick=()=>{
          done++; if(j===n)right++;
          Array.from(box.children).forEach((opt,k)=>{
            opt.disabled=true;
            if(k===n)opt.classList.add('ok');
            else if(j===k)opt.classList.add('no');
          });
          exp.hidden=false;
          exp.textContent=(n===j?'Risposta corretta. ':'La risposta è «'+opts[n]+'». ')+why;
          score();
          if(done===quiz.length) exp.textContent+=' '+el('counter').textContent+'.';
        };
        box.append(b);
      });
      f.append(legend,box,exp);
      el('questions').append(f);
    });
  }
  startQuiz();
  el('restart').onclick=()=>{startQuiz();el('quiz').scrollIntoView();one('.answers button').focus({preventScroll:true});};
  const nav=one('.index .wrap'), links=all('.index a');
  const sections=links.map(link=>one(link.hash));
  let active=-1;
  function observePage(){
    const max=document.documentElement.scrollHeight-innerHeight;
    el('progress').style.width=(max?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';
    let index=-1;
    sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=110)index=i;});
    if (scrollY>=max-2) index=sections.length-1;
    if(active!==index){
      active=index;
      links.forEach((link,i)=>{if(active===i)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
      const link=links[index];
      if(link && nav.scrollWidth>nav.clientWidth)nav.scrollLeft+=link.getBoundingClientRect().left-nav.getBoundingClientRect().left-20;
    }
  }
  window.addEventListener('scroll',observePage,{passive:true});
  observePage();
})();

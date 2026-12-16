(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const root = el('stili');
  const bar = root.querySelector('.ss-tabs');
  const tabs = [...bar.querySelectorAll('a')];
  const panels = tabs.map(tab => el(tab.hash.slice(1)));
  const dialog = el('ss-stage');
  const viewport = dialog.querySelector('.ss-viewport');
  const artwork = el('ss-print');
  const choices = [...el('ss-modes').querySelectorAll('button')];
  const portrait = matchMedia('(orientation:portrait)');
  let selected = 0, mode = 'ab', scale = 1, opener;
  const fromHash = () => tabs.findIndex(tab => tab.hash === location.hash);

  function select(i, save=false) {
    if (!panels[i]) return;
    selected = i;
    panels.forEach((panel,n)=>{
      panel.hidden = i !== n;
      tabs[n].tabIndex = i === n ? 0 : -1;
      tabs[n].setAttribute('aria-selected',String(i===n));
    });
    if (save && location.hash !== tabs[i].hash) history.replaceState(history.state,'',tabs[i].hash);
  }
  bar.setAttribute('role','tablist');
  bar.setAttribute('aria-label','Seleziona un autore');
  root.querySelector('.ss-gallery').classList.add('interactive');
  tabs.forEach((tab,i) => {
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',panels[i].id);
    panels[i].setAttribute('role','tabpanel');
    panels[i].setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      select(i,true);
    });
    tab.addEventListener('keydown',event=>{
      if(event.ctrlKey||event.metaKey||event.altKey) return;
      const moves = {ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1,' ':i};
      if (!Object.hasOwn(moves,event.key)) return;
      event.preventDefault();
      select(moves[event.key],true);
      tabs[selected].focus({preventScroll:true});
    });
  });
  function hashNavigation() {
    const next = fromHash();
    if (next<0) return;
    select(next);
    requestAnimationFrame(()=>bar.scrollIntoView({block:'start'}));
  }
  select(Math.max(0,fromHash()));
  if (fromHash()>=0) window.addEventListener('load',hashNavigation,{once:true});
  window.addEventListener('hashchange',hashNavigation);
  if (typeof dialog.showModal !== 'function') return;

  function fit(reset=false) {
    if (!dialog.open) return;
    const w=viewport.clientWidth, h=viewport.clientHeight;
    const frames = [...artwork.querySelectorAll('.ss-window')];
    if (!w || !h || !frames.length) return;
    const heights = frames.map(f=>{
      const [x,y] = f.style.aspectRatio.split('/').map(Number);
      return y/x;
    });
    const shared = portrait.matches && frames.length>1;
    const allowance = shared ? 132 : 84;
    const heightPerUnit = shared ? heights[0]+heights[1] : Math.max(...heights)/frames.length;
    const fitted = Math.min(w,(h-allowance)/heightPerUnit+20);
    const width = Math.max(Math.min(w,320),fitted);
    artwork.style.width = Math.round(width*scale)+'px';
    el('ss-less').disabled = scale<=1;
    el('ss-more').disabled = scale>=4;
    el('ss-reset').textContent=Math.round(scale*100)+'%';
    artwork.toggleAttribute('data-max',scale>=4);
    if (reset) {viewport.scrollTop=0;viewport.scrollLeft=0;}
  }
  function show(next,which) {
    if (!panels[next]) return;
    select(next);
    mode = which;
    scale=1;
    const panel = panels[selected];
    el('ss-title').textContent = panel.dataset.author+' · '+panel.dataset.date;
    el('ss-counter').textContent = (selected+1)+' / '+panels.length;
    el('ss-prev').disabled = !selected;
    el('ss-next').disabled = selected===panels.length-1;
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    artwork.replaceChildren();
    for(const letter of mode) {
      const figure = panel.querySelector('[data-side="'+letter+'"]').closest('figure');
      const card = document.createElement('div');
      card.dataset.which=letter;
      const art = figure.querySelector('.ss-window').cloneNode(true);
      const img = art.querySelector('img');
      img.removeAttribute('id');
      img.loading='eager';
      card.append(figure.querySelector('.ss-label').cloneNode(true),art);
      artwork.append(card);
    }
    fit(true);
  }
  function enlarge(amount) {
    scale=Math.min(4,Math.max(1,amount));
    fit(true);
  }
  panels.forEach((panel,i)=>{
    panel.querySelector('.ss-project').hidden = false;
    panel.querySelectorAll('.ss-image,.ss-project').forEach(button=>{
      button.setAttribute('aria-haspopup','dialog');
      button.addEventListener('click',event=>{
        if(event.metaKey||event.altKey||event.ctrlKey||event.shiftKey) return;
        event.preventDefault();
        opener=button;
        document.body.classList.add('viewing');
        dialog.showModal();
        show(i,button.dataset.side || 'ab');
        el('ss-close').focus({preventScroll:true});
      });
    });
  });
  el('ss-close').onclick = () => dialog.close();
  el('ss-next').onclick = () => show(selected+1,mode);
  el('ss-prev').onclick = () => show(selected-1,mode);
  el('ss-more').onclick = () => enlarge(scale+.5);
  el('ss-less').onclick = () => enlarge(scale-.5);
  el('ss-reset').onclick = () => enlarge(1);
  choices.forEach(b=> b.onclick = () => show(selected,b.dataset.mode));
  artwork.addEventListener('click',event=>{
    if(event.target.closest('.ss-window')) enlarge(scale>=4 ? 1 : scale+1);
  });
  dialog.addEventListener('keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey) return;
    if (event.key==='ArrowRight') el('ss-next').click();
    else if(event.key==='ArrowLeft') el('ss-prev').click();
    else if(event.key==='+'||event.key==='=') enlarge(scale+.5);
    else if(event.key==='-') enlarge(scale-.5);
    else if(event.key==='0') enlarge(1);
    else return;
    event.preventDefault();
  });
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('viewing');
    artwork.replaceChildren();
    const same = panels[selected].contains(opener);
    if(!same) select(selected,true);
    (same?opener:panels[selected].querySelector('.ss-project')).focus({preventScroll:true});
  });
  window.addEventListener('resize',()=>fit());
  if ('ResizeObserver' in window) new ResizeObserver(()=>fit()).observe(viewport);
})();

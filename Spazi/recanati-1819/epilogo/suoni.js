/* Epilogo · Dal vago al vero. Recanati, Filippi, Leucade, l’Islandese e il Vesuvio. 
   La voce è il riferimento temporale. La distanza del suono si riduce tappa dopo tappa. */
(() => {
  'use strict';
  const url=new URL('suoni/echi.mp3',document.currentScript?.src || location.href);
  // Secondi iniziali e durata di ogni suono nella risorsa comune.
  const cues={"silvia":[0.115,8.16996],"eco":[8.39996,9.51996],"giochi":[18.03492,6.37996],"campane":[24.52988,10.92996],"rondini":[35.57483,5.64996],"spola":[41.33979,2.00996],"pagina":[43.46475,1.27],"fuoco":[44.84975,5.0],"ferro":[49.96475,1.89],"leone":[51.96975,1.86],"savana":[53.94475,6.34],"fronde":[60.39975,11.53],"vento":[72.04475,11.83],"mare":[83.98975,10.73],"fondo":[94.83475,7.53],"pozzo":[102.47975,5.13],"pomo":[107.72475,1.16],"boato":[108.99975,5.6],"formiche":[114.71475,5.72],"p0":[120.54975,0.48],"p1":[121.14475,0.48],"p2":[121.73975,0.48],"p3":[122.33475,0.48],"p4":[122.92975,0.48],"legno0":[123.52475,0.6],"legno1":[124.23975,0.6],"legno2":[124.95475,0.6]};
  let instance;
  window.creaSuoni=function(){
    if(instance)return instance;
    const A=window.AudioContext || window.webkitAudioContext;
    let ac;
    try {ac=new A()} catch {return {update(){}}}
    const out=ac.createGain();
    out.gain.value=.95;
    out.connect(ac.destination);
    let audio=null,pad=0,live=null,lastTry=-1e4;
    fetch(url).then(r=>{
      if(!r.ok)throw Error();
      return r.arrayBuffer();
    }).then(data=>ac.decodeAudioData(data)).then(buf=>{
      // Alcuni decodificatori conservano il ritardo iniziale del codec MP3.
      pad=buf.duration>125.704 ? 1105/24000 : 0;
      audio=buf;
    }).catch(()=>{});
    // Una brezza tenue anche se il caricamento tarda o la rete è assente.
    const breeze=ac.createBuffer(1,187340,24000),d=breeze.getChannelData(0);
    for(let i=0,a=0;i<d.length;i++){
      a=.962*a+(Math.random()-.5)*.12;
      d[i]=a*Math.min(1,i/1100,(d.length-i-1)/1100);
    }
    function fade(dt){
      if(!live)return;
      const now=ac.currentTime,bus=live.bus,g=bus.gain;
      const value=g.value;
      g.cancelScheduledValues(now);
      g.setValueAtTime(value,now);
      g.linearRampToValueAtTime(0,now+dt);
      for(const src of live.sources)src.stop(now+dt+.01);
      setTimeout(()=>bus.disconnect(),dt*1000+120);
      live=null;
    }
    function start(scene,t){
      const now=ac.currentTime,epoch=now-t,bus=ac.createGain();
      const chapter=window.tappe?.[scene],end=chapter?.duration||40;
      const lines=chapter?.lines||[];
      function marker(id,fallback,fraction=0){
        const row=lines.find(line=>Number(line.id)===id);
        return row ? row.start+fraction*row.duration : fallback;
      }
      const state={scene,epoch,end,audio,bus,sources:new Set(),lastStep:-20,foot:0,walking:false};
      bus.gain.setValueAtTime(0,now);
      bus.gain.linearRampToValueAtTime(1,now+(t<.1 ? .21 : .067));
      bus.connect(out);

      // Ogni coppia [istante, valore] è riferita all'inizio della scena.
      // Dopo un salto si ricostruiscono posizione, volume e panorama correnti.
      function curve(param,points,when){
        if(typeof points==='number'){param.value=points;return}
        const pos=when-epoch;
        if(!points.length)return;
        // La posizione iniziale è costante anche prima del primo evento.
        if(pos<points[0]){
          param.setValueAtTime(points[1],when);
          for(let i=0;i<points.length;i+=2)param.linearRampToValueAtTime(points[i+1],epoch+points[i]);
          return;
        }
        let i=2;
        while(i<points.length && pos>=points[i])i+=2;
        const a=points[i-1];
        const v=i===points.length ? a : a+(points[i+1]-a)*(pos-points[i-2])/(points[i]-points[i-2]);
        param.setValueAtTime(v,when);
        for(;i<points.length;i+=2)param.linearRampToValueAtTime(points[i+1],epoch+points[i]);
      }
      function play(name,at,gain,rate=1,pan=0,low=0,loop=false,seed=0){
        const air=name==='aria',buf=air ? breeze : audio;
        if(!buf)return;
        const [base,len]=air ? [0,breeze.duration] : cues[name];
        const when=Math.max(ac.currentTime,epoch+at);
        const off=Math.max(0,(when-epoch-at)*rate);
        if(!loop && off>=len-.006)return;
        const src=ac.createBufferSource(),g=ac.createGain();
        src.buffer=buf;
        src.playbackRate.value=rate;
        const from=base+(air ? 0 : pad);
        if(loop){src.loop=true;src.loopStart=from;src.loopEnd=from+len}
        curve(g.gain,gain,when);
        src.connect(g);
        let node=g;
        if(low){
          const f=ac.createBiquadFilter();
          f.type='lowpass';f.Q.value=-3;f.frequency.value=low;
          node.connect(f);node=f;
        }
        if(pan && ac.createStereoPanner){
          const p=ac.createStereoPanner();
          curve(p.pan,pan,when);
          node.connect(p);node=p;
        }
        node.connect(bus);
        state.sources.add(src);
        src.onended=()=>{src.disconnect();node.disconnect();state.sources.delete(src)};
        if(loop)src.start(when,from+(off+seed)%len);
        else src.start(when,from+off,len-off);
      }
      let stepNo=scene;
      const quiet=[];
      state.step=(at,side)=>{
        if(quiet.some(([a,b])=>at>=a&&at<=b))return;
        const i=stepNo++%5;
        const gain=scene<3 ? .049 : .069;
        play('p'+i,at,gain+side*.004,.935+Math.random()*.13,.115*side,scene<3 ? 1350 : 6100);
        if(scene<3)play('p'+i,at+.121,.024,.935,-side*.32,1050);
      };
      const bed=(name,gain,rate=1,pan=0,low=0,seed=0)=>play(name,0,gain,rate,pan,low,true,seed);
      const wind=(gain,rate=.86,pan=-.43,low=3100)=>bed('vento',gain,rate,pan,low,scene*3.83);
      const bush=(gain,rate=1,pan=.48)=>bed('fronde',gain,rate,pan,7800,scene*1.97);
      const rumble=(gain,rate=.8)=>bed('fondo',gain,rate,-.23,345,scene*2.61);
      if(!audio){bed('aria',scene<7?.065:.023,.8,0,1210,scene*.37);return state}
      switch(scene){
        case 0:{
          // La finestra. Nella pausa si riconosce Silvia, poi la sua voce resta soltanto un'eco.
          const a=marker(1,10,1),b=marker(2,16.2),song=a+.20;
          const books=marker(3,24),fire=marker(3,29,.45),empty=marker(4,34);
          quiet.push([a-.43,b+.22]);
          wind([0,.034,song,.024,b+.5,.037,end-4,.056,end,.024],.82,-.45,1490);
          bush([0,.047,song,.026,b,.013,books,.012,fire,.016,end,.04],.85,.27,3100);
          play('rondini',.24,.049,.976,-.55,4280);
          play('silvia',song,[song,.177,song+.18,.257,b-.68,.248,b+.22,.052,b+1.38,0],1,.24,3880);
          play('silvia',song+.174,[song,.052,b-.18,.044,b+1.1,0],.994,-.44,1950);
          for(let i=0;i<5;i++)play('spola',song+1.12+1.63*i,.086-i*.0055,1+.031*Math.sin(2*i),.41-.08*(i%2),3880);
          play('pagina',books-.74,.128,1,-.35,3400);
          play('pagina',books+1.85,.067,.87,-.23,2450);
          play('fuoco',fire-.45,.047,.9,.47,2400);
          play('eco',empty+1.8,[0,0,empty+1.8,.012,empty+4,.038,empty+8,.017,empty+11,0],1,-.39,1500);
          break;
        }
        case 1:{
          const bench=marker(6,8,.74),bell=marker(8,24,.53),gate=marker(9,29);
          wind([0,.035,gate,.048,end,.053],.92,.43,2180);
          bush([0,.041,gate,.032,end,.055],1.04,-.13,4200);
          play('rondini',.31,.061,1.02,.51,5980);
          play('giochi',.09,[0,.137,1.17,.112,1.51,.044,3.3,.036,5.8,.013],1,-.49,2150);
          play('giochi',.34,.022,1,.5,1540);
          for(let i=0;i<4;i++)play('legno'+(i%3),bench+.57*i,.085-.011*i,1.44,.51,1980);
          play('campane',bell-.46,.095,1,.24,3620);
          play('campane',bell-.24,.035,1,-.45,1580);
          for(let i=0;i<8;i++)play('p'+(i%5),2+i*.31,.036,1.183,-.62+.147*i,2320);
          play('rondini',gate+.35,.046,1.06,.49,3610);
          break;
        }
        case 2:{
          const stop=marker(13,18),call=marker(14,26),gust=marker(15,35),drop=marker(15,end-2.2,1)+.64;
          quiet.push([stop-.22,end+90]);
          wind([0,.067,stop-1,.051,stop+.45,.007,gust-.65,.006,gust+.9,.101,drop-1,.067,drop,.085,drop+.027,0],.86,-.26,2990);
          bush([0,.072,stop-1,.04,stop+.3,.002,gust-.77,.001,gust+.5,.162,gust+4,.076,drop-.43,.098,drop,.13,drop+.021,0],.93,.54,6910);
          play('campane',.33,.028,.982,-.64,1300);
          play('fronde',gust-.78,[0,0,gust-.78,0,gust+.7,.071,gust+3.5,.028,gust+7,0],1.186,-.58,4800);
          play('eco',call-.16,[0,0,call,.013,call+3.7,.053,gust-.68,.011,gust,0],1.018,[0,.18,call,.21,gust,.78],1730);
          break;
        }
        case 3:{
          const field=marker(17,5.18),cliff=marker(18,16.2);
          quiet.push([0,field]);
          rumble([0,0,field-.35,0,field+.72,.044,cliff-2,.068,cliff+.7,.007,end,.025]);
          wind([0,0,field-.23,0,field+.48,.072,cliff-4,.044,cliff+.24,.09,end-2,.062,end,.008],1.01,.4,5110);
          play('ferro',field-.21,.138,.918,-.42,6270);
          play('ferro',field-.078,.038,.972,.52,2140);
          bed('mare',[0,0,cliff-1,0,cliff+.84,.107,cliff+6,.076,end-1,.097,end,0],.98,-.54,6430,5.7);
          break;
        }
        case 4:{
          const face=marker(23,19),lion=marker(25,39)-.22;
          wind([0,.086,face-.17,.058,face+.3,.01,lion-.22,.014,lion+.16,.042,end,.014],1.21,.42,6580);
          bed('savana',[0,0,face-.69,0,face+.27,.057,lion-.8,.038,lion,.006,end,0],.93,-.56,7050);
          rumble([0,.027,face-.36,.041,face+.2,.049,lion-1,.022,lion+.12,.058,end,.008]);
          play('leone',lion,.104,.902,.31,5890);
          break;
        }
        case 5:{
          const hit=marker(28,15.3)-.93,boom=marker(29,18.32)+.38;
          quiet.push([hit-.8,hit+2.3]);
          bush([0,.034,hit-.27,.048,hit+.11,.001,boom+.1,0],1.12,.57,8400);
          bed('formiche',[0,.046,hit-.25,.078,hit+.017,0],1,-.24,8240,1.81);
          play('pomo',hit,.228,.964,-.06,7260);
          play('boato',boom,.151,.961,.15,5110);
          rumble([0,.007,hit,.015,hit+.7,0,boom-.28,0,boom+1.23,.103,boom+7,.072,end,.008]);
          wind([0,.019,hit,.005,boom,.017,boom+1,.07,end,.037],1.14,.36,5870);
          break;
        }
        case 6:{
          const well=3.1;
          quiet.push([0,6]);
          wind([0,.037,well,.012,well+3,.011,well+5,.036,end,.024],.78,-.33,5120);
          rumble([0,.033,well,.017,well+4,.029,well+8,.077,end,.029]);
          play('pozzo',well-.66,[0,0,well-.66,0,well-.1,0,well+.13,.232,well+2.13,.196,well+2.5,.054,well+3.39,0],.927,.28,5730);
          const run=marker(32,10,.39);
          for(let i=0;i<9;i++)play('p'+(i%5),run+.36*i,.093-i*.007,1+.057*Math.cos(i),-.46+.093*i,5200);
          break;
        }
        case 7:{
          const before=marker(39,end-15,1),knock=marker(40,end-10.5)-3.42;
          quiet.push([before-2.51,end+9000]);
          wind([0,.077,before-4,.057,before-.4,0],.935,-.35,6650);
          bush([0,.096,7,.072,before-3,.042,before-.8,0],1,.34,9070);
          rumble([0,.024,before-3,.026,before-.52,0]);
          // Tre colpi vicini, senza riverbero aggiunto. Il resto della battuta rimane solo.
          play('legno0',knock,.248,1,.064);
          play('legno1',knock+.48,.226,1,.047);
          play('legno2',knock+1.11,.281,1,.052);
          break;
        }
      }
      return state;
    }
    function update(s,t,playing,walking,phase){
      if(!playing || !Number.isFinite(t) || s<0 || s>7){fade(.032);return}
      if((ac.state==='suspended'||ac.state==='interrupted') && Date.now()-lastTry>1100){
        lastTry=Date.now();ac.resume().catch(()=>{});
      }
      const now=ac.currentTime;
      // Alla fine della lettura si può ancora camminare nello stesso luogo.
      const holding=live && t>=live.end-.02 && now-live.epoch>=t;
      if(!live || live.scene!==s || live.audio!==audio || (!holding && Math.abs(t-now+live.epoch)>.22)){
        fade(.084);live=start(s,t);
      }
      if(walking){
        const side=Number.isFinite(phase) ? (Math.sin(phase)>=0 ? 1 : -1) : 0;
        const dt=now-live.lastStep;
        if(!live.walking || (side ? side!==live.foot && dt>.20 : dt>.566)){
          live.foot=side||(-live.foot||1);
          live.lastStep=now;
          live.step(now-live.epoch,live.foot);
        }
      }
      live.walking=walking;
    }
    ac.resume().catch(()=>{});
    return instance={update};
  };
})();

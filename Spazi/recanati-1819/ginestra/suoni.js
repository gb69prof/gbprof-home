/* La ginestra · Paesaggio sonoro. Campioni CC0 e sintesi originale.
   Il tempo è quello della voce, con una traccia indipendente per i passi. */
(() => {
  'use strict';
  const url=new URL('suoni/vesuvio.mp3',document.currentScript?.src || location.href);
  // Secondi iniziali e durata di ogni suono nella risorsa comune.
  const cues={"fronde":[0.1,19.0],"vento":[19.2,15.0],"mare":[34.3,13.5],"campi":[47.9,9.0],"bombo":[57.0,8.63],"grilli":[65.73,14.05],"fondo":[79.88,12.0],"lava":[91.98,6.0],"pozzo":[98.08,8.5],"boato":[106.68,5.6],"formiche":[112.38,5.72],"pomo":[118.2,1.16],"p0":[119.46,0.48],"p1":[120.04,0.48],"p2":[120.62,0.48],"p3":[121.2,0.48],"p4":[121.78,0.48]};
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
      pad=buf.duration>122.39 ? 1105/24000 : 0;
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
      const chapter=window.tappe?.[scene],end=chapter?.duration;
      function marker(id,fallback,fraction=0){
        const row=chapter?.lines?.find(line=>Number(line.id)===id);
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
      const listen=marker(2,16.4,1),heard=marker(3,19.5);
      let stepNo=scene;
      state.step=(at,side)=>{
        const i=stepNo++%5;
        if(scene===0 && at>listen-.18 && at<heard+.23)return;
        const gain=scene===11 ? .097 : .078;
        play('p'+i,at,gain+side*.004,.935+Math.random()*.13,.115*side,scene===11 ? 6200 : 4540);
        if(scene===11)play('p'+i,at+.127,.018,.91,-side*.52,1630);
      };
      const bed=(name,gain,rate=1,pan=0,low=0,seed=0)=>play(name,0,gain,rate,pan,low,true,seed);
      const wind=(gain,rate=.86,pan=-.43,low=3100)=>bed('vento',gain,rate,pan,low,scene*3.83);
      const bush=(gain,rate=1,pan=.48)=>bed('fronde',gain,rate,pan,7800,scene*1.97);
      const rumble=(gain,rate=.8)=>bed('fondo',gain,rate,-.23,345,scene*2.61);
      function group(at,n,pace,startPan,stopPan,rate,gain){
        for(let j=0;j<n;j++){
          const p=j/(n-1);
          play('p'+(3*j+n)%5,at+pace*j+.027*Math.sin(8*j),gain*(.97-.65*p),
            rate+.06*Math.sin(6.9*j),startPan+(stopPan-startPan)*p,2820);
        }
      }
      if(!audio){bed('aria',.089,.8,0,1210,scene*.37);return state}
      switch(scene){
        case 0: {
          const flower=marker(4,27);
          wind([0,.078,6,.048,listen-1,.071,listen,.027,heard,.024,flower,.067]);
          bush([0,.093,7,.057,listen,.017,heard,.020,flower,.097],.93);
          play('bombo',flower-5,.043,1.05,[flower-5,.64,flower,.34,flower+3,-.22]);
          rumble(.016);
          // La pausa di ascolto deve funzionare anche nella visita per immagini.
          [.051,.226,.427,.618,.807].forEach((fraction,i)=>{
            const at=listen+(heard-listen)*fraction;
            const side=i%2 ? -.15 : .15;
            play('p'+i,at,.181-i*.008,.934+.024*(i%3),side,6390);
            play('p'+i,at+.082,.038,.89,-side*3,1260);
          });
          break;
        }
        case 1: {
          const fields=marker(6,14.5,.44),ruins=marker(7,20);
          wind([0,.081,fields-3,.062,fields,.036,ruins,.046,ruins+5,.084]);
          bush([0,.021,fields-3,.046,fields,.099,ruins,.055,ruins+2,.023],1.12);
          bed('campi',[0,0,fields-1.1,0,fields+.82,.084,ruins-1.6,.061,ruins+.12,0],.935,-.57,5190);
          rumble([0,.031,fields,0,ruins,0,ruins+7,.091,ruins+12,.032]);
          break;
        }
        case 2:
          wind([0,.085,7,.061,15,.099,21,.05,29,.071],.96,.38,3210);
          bush(.034,.92,-.63);
          rumble(.029,.99);
          break;
        case 3: {
          const tremor=marker(16,29,.75);
          wind(.067,.73,.38,2320);
          rumble([0,.05,7,.072,13,.021,tremor,.092,tremor+5,.037]);
          play('boato',tremor,.047,.76,-.43,394);
          break;
        }
        case 4: {
          const tremor=marker(18,21,.63),hands=marker(20,38,.22);
          wind(.056,.9,-.27,3780);
          bush(.037,.84);
          rumble([0,.047,tremor-2,.042,tremor,.086,tremor+4,.048,hands,.027]);
          play('boato',tremor,.051,.85,.26,516);
          group(hands,7,.419,-.66,.17,1.1,.059);
          group(hands+.63,6,.453,.56,.04,.952,.054);
          break;
        }
        case 5: case 6: {
          const near=scene===5;
          wind(near ? .042 : .034,.71,-.36,1840);
          bed('mare',near ? [0,.077,9,.093,20,.071,32,.05] : [0,.058,10,.031,24,.05],.88,.4,3120,near ? 4.3 : 9.5);
          bed('grilli',near ? [0,.035,7,.026,21,.016] : [0,.017,8,.011,19,.017],1.01,-.65,7600,near ? 1 : 8);
          bed('grilli',near ? .012 : .007,.902,.71,7200,6.84);
          break;
        }
        case 7: {
          const nest=marker(30,7.8),hit=marker(32,22.4)-.65;
          bush([0,.069,hit-.31,.081,hit+.03,.009,hit+2,.022,hit+7,.045]);
          bed('formiche',[0,0,nest-1,0,nest+1,.047,hit,.058,hit+.018,0],1,-.36,5070);
          bed('formiche',[0,0,nest-.5,0,nest+1,.029,hit,.035,hit+.07,0],.83,.62,4920,3);
          play('fronde',hit-1.04,[hit-1.04,0,hit-.28,.14,hit+.08,0],1.29,-.14,5310);
          play('pomo',hit,.202,.951,0,5490);
          play('boato',hit+.017,.051,1.23,-.16,280);
          break;
        }
        case 8: {
          const boom=marker(34,10)+2;
          wind([0,.061,boom,.045,boom+4,.109,boom+13,.057],1.16,.48,3600);
          rumble([0,.042,boom-2,.039,boom,.12,boom+3,.153,boom+12,.082,boom+18,.041],.78);
          play('boato',boom,.177,.96,-.14,3720);
          play('boato',boom+4.26,.111,.84,.31,1320);
          bed('lava',[0,0,boom,0,boom+3,.083,boom+8,.067,boom+24,.032],.77,-.49,4560);
          break;
        }
        case 9: {
          const roof=marker(37,10),glow=marker(38,18);
          wind(.045,.72,.33,2160);
          bed('grilli',[0,.009,roof,.024,glow,.016,glow+10,.009],.963,-.58,7500);
          rumble([0,.029,roof,.042,glow,.064,glow+9,.084]);
          bed('lava',[0,.009,roof,.025,glow,.041,glow+8,.024],.78,-.43,4610,3.5);
          break;
        }
        case 10: {
          const well=5,run=marker(40,12),house=marker(41,21);
          wind([0,.045,well,.019,run,.044,house,.069,house+10,.051],.81,-.51);
          rumble([0,.047,well,.026,run,.048,house,.108,house+4,.128,house+10,.045],.91);
          bed('pozzo',[0,0,well-.22,0,well+.57,.226,well+2.68,.208,well+3.37,.077,run-.8,.047,run+.19,0],.82,.35,4300,1.59);
          bed('lava',[0,.015,well,0,run,.026,house,.076,house+3,.096,house+11,.018],.86,.55,5490);
          play('boato',house+2.25,.086,.83,-.21,810);
          group(run,7,.31,-.18,.68,1,.083);
          group(house-3.55,13,.325,.19,.74,.92,.081);
          group(house-3.21,16,.265,-.43,.47,1.26,.066);
          group(house-2.82,12,.328,.13,-.58,1.08,.076);
          break;
        }
        case 11: {
          const night=marker(44,22);
          wind([0,.104,6,.058,12,.078,night,.052,night+7,.065],.96,.49,4610);
          wind(.042,.61,-.55,1700);
          bed('grilli',[0,0,night,0,night+3,.019,night+13,.009],.918,-.61,7000,9.6);
          rumble([0,.025,night,.052,night+10,.037]);
          break;
        }
        case 12: {
          const gust=marker(46,6.3,.68),fire=marker(47,10);
          bush([0,.079,gust-1.5,.06,gust,.136,gust+2,.079,fire+6,.042],1.06,-.43);
          wind([0,.052,gust,.119,gust+3,.048],.83,.39);
          rumble([0,0,fire,0,fire+6,.063,fire+14,.028]);
          play('bombo',.4,.033,.942,[.4,-.47,4,-.26,9,.59]);
          break;
        }
        case 13: {
          const len=end||40,reply=marker(52,len-5),last=marker(52,len-2,1);
          wind([0,.062,len*.49,.047,reply-2,.036,reply-.3,.016,last-.4,.021,
            last+(len-last)*.47,.136,len,.005],.87,-.4,3950);
          bush([0,.072,len*.55,.065,reply-2,.021,reply,0],.85);
          rumble([0,.038,len*.38,.021,len*.64,0]);
          break;
        }
      }
      return state;
    }
    function update(s,t,playing,walking,phase){
      if(!playing || !Number.isFinite(t) || s<0 || s>13){fade(.032);return}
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

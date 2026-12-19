/* Paesaggi sonori per il Dialogo. Campioni CC0 e sintesi. Fonti nell'indice. */
(() => {
  'use strict';
  const url=new URL('suoni/terre.mp3',document.currentScript?.src||location.href);
  const bank={"mare":[0.15,10.0],"vento":[10.3,13.0],"temporale":[23.45,13.5],"savana":[37.1,11.0],"foresta":[48.25,10.0],"fuoco":[58.4,5.0],"respiro":[63.55,2.5],"ruggito":[66.2,1.86],"verso":[68.21,2.09],"ringhio":[70.45,1.34],"p0":[71.94,0.47],"p1":[72.56,0.47],"p2":[73.18,0.47],"p3":[73.8,0.47],"p4":[74.42,0.47],"p5":[75.04,0.47],"urto":[75.66,1.1]};
  let instance;
  window.creaSuoni=function(){
    if(instance)return instance;
    const quiet={update(){}};
    const A=window.AudioContext||window.webkitAudioContext;
    if(!A)return quiet;
    let ac;
    try { ac=new A(); } catch { return quiet; }
    let clips=null, live=null, restart=0, lastTry=-10;
    const out=ac.createGain();out.gain.value=.96;out.connect(ac.destination);
    // La risorsa unica è decodificata una volta. In assenza di rete rimane il vento.
    fetch(url).then(res=>{if(!res.ok)throw Error();return res.arrayBuffer()})
      .then(data=>ac.decodeAudioData(data)).then(full=>{
        const sr=full.sampleRate, wave=full.getChannelData(0);
        const pad=full.duration>76.945?.04604:0;
        const result={};
        for(const [key,[from,dur]] of Object.entries(bank)){
          const count=Math.round(sr*dur), n=Math.round((from+pad)*sr);
          const buf=ac.createBuffer(1,count,sr), d=buf.getChannelData(0);
          d.set(wave.subarray(n,n+count));
          const taper=Math.round(sr*.005);
          for(let i=0;i<taper;i++){ d[i]*=i/taper; d[count-i-1]*=i/taper; }
          result[key]=buf;
        }
        clips=result;restart++;
      }).catch(()=>{});
    const breeze=ac.createBuffer(1,167382,24000), d=breeze.getChannelData(0);
    for(let i=0,a=0;i<d.length;i++){
      a=.962*a+(Math.random()-.5)*.12;
      d[i]=a*Math.min(1,i/1000,(d.length-i-1)/1000);
    }
    function fade(dt){
      if(!live)return;
      const now=ac.currentTime;
      const g=live.bus.gain;
      const value=g.value;g.cancelScheduledValues(now);g.setValueAtTime(value,now);
      g.linearRampToValueAtTime(0,now+dt);
      for(const x of live.sources)x.stop(now+dt+.01);
      const old=live.bus;
      setTimeout(()=>old.disconnect(),Math.ceil(dt*1000)+120);
      live=null;
    }
    function start(scene,t){
      const now=ac.currentTime, bus=ac.createGain();
      bus.gain.setValueAtTime(0,now);bus.gain.linearRampToValueAtTime(1,now+.27);
      bus.connect(out);
      const live={scene,epoch:now-t,restart,bus,sources:new Set(),lastStep:-20,foot:0,stepNo:0,walking:false};
      // gain può essere un inviluppo [secondo della scena, livello, ...].
      function sample(key,at,gain,rate=1,pan=0,low=0,loop=false,seed=0){
        const buf=key==='aria'?breeze:clips?.[key]; if(!buf)return;
        const offset=Math.max(0,(ac.currentTime-live.epoch-at)*rate);
        if(!loop && offset>=buf.duration-.008)return;
        const src=ac.createBufferSource(), f=ac.createGain();
        const beg=Math.max(ac.currentTime,live.epoch+at);
        src.buffer=buf;src.playbackRate.value=rate;src.loop=loop;
        src.connect(f);let end=f;
        if(low){
          const filt=ac.createBiquadFilter();filt.type='lowpass';filt.Q.value=-3;filt.frequency.value=low;
          end.connect(filt);end=filt;
        }
        if(pan && ac.createStereoPanner){
          const p=ac.createStereoPanner();p.pan.value=pan;end.connect(p);end=p;
        }
        end.connect(bus);
        if(typeof gain==='number')f.gain.value=gain;
        else{
          const pos=beg-live.epoch;let i=2;
          while(i<gain.length&&pos>=gain[i])i+=2;
          const a=gain[i-1], v=i===gain.length?a:a+(gain[i+1]-a)*(pos-gain[i-2])/(gain[i]-gain[i-2]);
          f.gain.setValueAtTime(v,beg);
          for(;i<gain.length;i+=2)f.gain.linearRampToValueAtTime(gain[i+1],live.epoch+gain[i]);
        }
        live.sources.add(src);
        src.onended=()=>{src.disconnect();live.sources.delete(src)};
        src.start(beg,(offset+seed)%buf.duration);
      }
      live.step=(at,side,snow)=>{
        const i=(live.stepNo++%3)+(snow?3:0);
        sample('p'+i,at,.086+(side>0?.007:0),.9+.12*Math.random(),side*.103,snow?6500:4600);
      };
      const bed=(name,gain,rate=1,pan=0,low=0,seed=0)=>sample(name,0,gain,rate,pan,low,true,seed);
      const air=(gain,speed=.8,pan=0,freq=1800,seed=0)=>bed('vento',gain,speed,pan,freq,seed);
      bed('aria',clips?(scene>6?.018:.03):.079,.74,.3,820);
      switch(scene){
        case 0:
          bed('mare',[0,.15,6,.11,15,.13,22,.09,36,.12],.87,.43,4600);
          air(.098,1.03,-.56,4300,2.7);
          break;
        case 1:
          air([0,.14,5,.09,7,.042,14,.05,16,.09,20,.14,25,.08],.85,-.4,2400,3.1);
          bed('fuoco',[0,0,4,0,6,.123,11,.092,13,.135,16,0],.92,.38);
          bed('temporale',[0,.03,4,.016,14,.017,16,.10,19,.29,23,.15,26,.077],.52,-.13,415,12.9);
          sample('urto',17.23,.115,.54,0,260);
          break;
        case 2:
          air(.062,.77,-.49,2650);
          bed('savana',[0,.073,7,.056,13,.087,16,.05,21,.077],1.08,.41,6200,4.4);
          break;
        case 3:
          air([0,.14,5,.083,9,.15,13,.115,17,.16,21,.095],1.2,.45,5400,5);
          air(.075,.81,-.59,1850,9);
          sample('urto',14,.058,.61,-.51,1400);
          break;
        case 4:
          bed('temporale',.149,.88,-.36,7200,13.1);
          bed('mare',[0,.031,6,.063,11,.084,14,.125,18,.137],1.05,.56,4200,12.43);
          break;
        case 5:
          bed('foresta',[0,.085,6,.096,12,.082,16,.061,22,.072],.956,-.41,8300);
          bed('savana',.047,1.12,.63,7100,5.1);
          air(.047,.76,.26,2100,2.2);
          break;
        case 6:
          air(.093,.79,-.38,2500,2);
          bed('savana',[0,.062,9,.046,14,.035,18,.016],.912,.59,6800,6.8);
          break;
        case 7: case 8: case 9: case 10: case 11:
          air(scene===9?.044:.06,.71,-.44,1440,scene*2.13);
          bed('savana',scene===11?[0,.029,21,.022,31,0]:.029,.94,.47,4950,scene*1.67);
          if(scene===10)bed('temporale',[0,0,3,.022,6,.068,10,.064,13,0],1.05,.42,3550,6.5);
          break;
        case 12:
          air([0,.034,7,.063,11,.074,13,.14,16,.042],.91,-.17,2800,4);
          sample('respiro',1.5,.095,.92,-.57,2600);
          sample('verso',4.64,.10,.86,.61,3100);
          sample('respiro',7.59,.169,1.03,-.36,3600);
          for(const [q,p] of [[6.45,-.60],[7.03,.69],[8.16,-.44],[8.54,.4],[9.52,.26],[10.18,-.25],[10.75,-.21],[11.2,.34]]){
            sample('p2',q,.021+q*.006,.81+q*.017,p,2400);
          }
          sample('ruggito',10.55,.282,1.02,-.23,6100);
          sample('urto',11.47,.249,.84,-.12,3100);
          sample('p0',11.68,.126,.66,.19);
          sample('ringhio',11.97,.213,1.1,.34);
          sample('urto',12.44,.157,.68,.15,1680);
          sample('respiro',13.54,.099,.83,.22,1800);
          break;
        case 13:
          air([0,.069,2,.135,5,.17,8,.19,9,.11,11,.006],1.11,-.5,5200,11);
          air([0,.055,5,.104,8,.093,10,.03,11,.013],.71,.54,3200,8.8);
          bed('mare',[0,0,3,.03,7,.075,10,0],1.32,.43,900,8.2);
          break;
        case 14:
          air([0,.041,10,.069,15,.037,27,.059,34,.036],.78,-.31,2000,6.7);
          bed('savana',[0,.023,26,.034,33,.017],.895,.5,5100,5.5);
          break;
      }
      return live;
    }
    function update(s,t,playing,walking,phase){
      if(!playing||!Number.isFinite(t)||s<0||s>14){fade(.04);return}
      const now=ac.currentTime;
      if(ac.state==='suspended'&&Date.now()-lastTry>1300){lastTry=Date.now();ac.resume().catch(()=>{});}
      if(!live||s!==live.scene||restart!==live.restart||Math.abs(t-now+live.epoch)>.62){
        fade(.19);live=start(s,t);
      }
      if(walking){
        const sign=Number.isFinite(phase)?Math.sin(phase)>=0?1:-1:0;
        const dt=now-live.lastStep;
        if(!live.walking||(sign?sign!==live.foot&&dt>.22:dt>.558)){
          live.foot=sign||(-live.foot||1);
          live.lastStep=now;live.step(now-live.epoch,live.foot,s===0||s===3);
        }
      }
      live.walking=walking;
    }
    ac.resume().catch(()=>{});
    instance={update};return instance;
  };
})();

// Il cast del viaggio. Le teste, il guardaroba di Recanati, le mani e
// l’armatura scheletrica provengono dal nostro cammino.js. Un'unica mesh
// per il corpo e una per le espressioni, anche con mantello e accessori.
export function cast(T) {
const {Color:ke,BufferGeometry:nt,Float32BufferAttribute:We,MeshLambertMaterial:xt,
 DoubleSide:ut,Mesh:et,CanvasTexture:yn,SRGBColorSpace:Gt,Group:Rt,Vector3:xe,
 DataTexture:lr,RGBAFormat:Jn,RepeatWrapping:un,LinearFilter:qn,
 LinearMipmapLinearFilter:Yi,Bone:Rr,Uint16BufferAttribute:ar,SkinnedMesh:qo,
 Skeleton:es,Sphere:ri} = T
var{abs:wi,PI:Or,max:Nc,min:Sp,sin:Pt,cos:Tn,pow:Cx,sqrt:Vh,exp:Rx,asin:Ix}=Math,Fc=Or*2,Ut=(i,e)=>Rx(-(i*i)/(e*e)),mn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},nn=(i,e=1)=>new ke(i).multiplyScalar(e),go=[[-103,1,71,72,70,0],[-100,16,69,81,56,0],[-96,26,58,87,32,0],[-89,35,47,91,5,0],[-80,43,34,91,-19,0],[-72,50,24,88,-35,0],[-65,54,18,89,-47,0],[-59,57,15,90,-57,0],[-55,59,12,91,-62,0],[-51,61,11,91,-66,0],[-46,62,10,90,-70,0],[-41,64,9,88,-74,0],[-35,65,8,86,-79,0],[-31,66,8,84,-84,3],[-27,67,7,84,-87,14],[-23,68,6,84,-90,20],[-19,69,5,83,-91,20],[-13,70,5,83,-93,15],[-8,70.5,4,82,-93,13],[-4,70,4,82,-94,12],[0,69,4,82,-94,11],[4,68,3,82,-94,10],[9,67,3,83,-95,8],[14,67,3,85,-96,5],[20,67,3,87,-97,3],[26,68,3,88,-97,1],[36,69,3,88,-97,0],[47,70,3,87,-96,0],[59,70,2,83,-93,0],[71,68,1,78,-88,0],[82,64,0,71,-80,0],[92,57,-1,62,-71,0],[101,48,-2,49,-58,0],[108,37,-3,36,-47,0],[113,24,-4,23,-32,0],[116,12,-4,9,-18,0],[117,.1,-4,-4,-4,0]];function wp(i){let e=0;for(;e<go.length-2&&go[e+1][0]<i;)e++;let t=go[e],n=go[e+1],r=(i-t[0])/(n[0]-t[0]);return t.map((s,o)=>s+r*(n[o]-s))}
function Px(low){let i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(d,u,p,f=!1){const cols=d,rows=u;if(low){d=Math.max(3,Math.ceil(d*.52));u=Math.max(2,Math.ceil(u*.52))}let m=i.length/3;for(let _=0;_<=u;_++)for(let g=0;g<=d;g++){let[h,w,A,y,b=0,M=0,N,B,E]=p(g/d,_/u,Math.round(g/d*cols),Math.round(_/u*rows));i.push(.001*h,.001*w,.001*A),t.push(b||.024,M||.016),e.push(y.r,y.g,y.b);for(let[x,P]of[[r,N],[s,B],[o,E]])P?x.push(.001*P[0],.001*P[1],.001*P[2]):x.push(0,0,0);if(g<d&&_<u){let x=m+_*(d+1)+g,P=x+1,F=x+d+1,W=F+1;f?n.push(x,F,P,P,F,W):n.push(x,P,F,P,W,F)}}}function l(d,u,p,f,m,_,g,h=10,w=7,A=0,y=0,b=!1){a(h,w,(M,N)=>{let B=Fc*(M-.5),E=Or*(N-.5),x=f*Tn(E)*Pt(B),P=m*Pt(E),F=_*Tn(E)*Tn(B),W=P*Tn(A)+x*Pt(A),k=x*Tn(A)-P*Pt(A);return[d+k*Tn(y)+F*Pt(y),u+W,p+F*Tn(y)-k*Pt(y),nn(g,.72+.26*N+.04*Pt(B*5)),b?.1+.72*M:0,b?.075+.37*N:0]})}function c(d){let u=new nt,p=(_,g=3)=>new We(_,g);u.setAttribute("position",p(i)),u.setAttribute("color",p(e)),u.setAttribute("uv",p(t,2)),u.setIndex(n),u.computeVertexNormals(),u.morphAttributes.position=[p(r),p(s),p(o)],u.morphTargetsRelative=!0;let f=new xt({vertexColors:!0,map:d,side:ut});f.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=outgoingLight*.71+diffuseColor.rgb*vec3(.29,.26,.24);
#include <opaque_fragment>`)};let m=new et(u,f);return m.castShadow=m.receiveShadow=!0,m}return{grid:a,ball:l,finish:c}}
function Lx(i,e,t,n,r,s,o,low){if(typeof document>"u")return null;let a=document.createElement("canvas"),l=a.getContext("2d");a.width=low?192:384,a.height=low?384:768,low&&l.scale(.5,.5),l.fillStyle="white",l.fillRect(0,0,384,768),l.save(),l.beginPath(),l.rect(0,0,384,384),l.clip(),l.translate(192,190.5),l.scale(2.1,-1.5);function c(_,g,h,w,A,y=1,b=0){l.save(),l.translate(_,g),l.rotate(b),l.scale(h,w);let M=l.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,A),M.addColorStop(1,A+"00"),l.fillStyle=M,l.globalAlpha=y,l.fillRect(-1,-1,2,2),l.restore()}function d(_,g,h,w,A,y,b,M,N){l.beginPath(),l.moveTo(_,g),l.quadraticCurveTo(h,w,A,y),l.lineWidth=b,l.globalAlpha=N,l.strokeStyle=M,l.stroke(),l.globalAlpha=1}l.lineCap="round";let u="#602d24",p="#7a463a",f=r&&i%2===1;for(let _ of[-1,1]){l.save(),l.scale(_,1),c(67,-28,18,57,"#a46045",.19),c(12,-10,7,28,u,.35,.29),c(s,-1,30,26,u,.37),c(s,-9,24,7,"#723d4a",t?.45:.31,.08),c(s,7.8,24,7,p,.45),c(44,-24,24,20,"#ef4e53",n?.26:.19),c(49,-51,20,19,u,t?.24:.12),c(s-14,0,4,4,"#984637",.65),d(s-14,3,s-3,16,s+17,5,.9,u,.44),d(s-9,-6,s+4,-13,s+15,-3,.74,u,.26);let g=(t?19:r?13:17)+2*_*Pt(i);for(let h=0;h<68;h++){let w=e(),A=g+4.4*Pt(Or*w)-3*w*w+e()*(r?6:t?3:4);d(s-18+37*w,A-1,s-16+38*w,A+2,s-14+38*w,A+3-w*7,r?1.27:.98,o,t?.34:.56)}c(s,18,24,6,o,.32),d(4,-30,10,-23,14,-29,1.8,u,.79),c(10,-27,6.8,3.8,"#35161b",.98,.14),c(14,-28,5,4,u,.67),d(16,-30,22,-23,14,-18,.9,u,.58),d(18,-29,27,-37,29,-56,t?1.75:1,u,t?.44:.18),c(22,-51,6,6,u,.38),d(2,-32,5,-37,4,-43,.9,u,.23),f&&c(23,-72,46,36,"#654734",.24);for(let h=0;h<32;h++)c(15+e()*39,-31+e()*18,.38+e(),1.1,"#853b29",.10+e()*.21);if(t){c(27,-43,6,22,"#774838",.36,.45),c(19,-61,18,13,u,.19);for(let h=0;h<4;h++)d(s+11,1-h*1.7,s+18,2-h*3.1,s+25,6-h*5.7,.76,u,.51);for(let h=0;h<3;h++)d(s-11,-8-h*2.7,s+3,-16-h*3,s+18,-8-h*1.8,.74,u,.35);for(let h=0;h<5;h++)d(4+h*4,-47,3+h*4,-43,3+h*4,-40,.69,u,.34);d(23,-50,21,-56,24,-63,1.14,u,.35);for(let h=0;h<25;h++)c(35+e()*29,-41+e()*77,1.1+e(),1.1+e()*1.5,"#803519",.35)}l.restore()}for(let _=0;_<(t?5:r?2:0);_++)d(-40,31+5*_,-1,34+5*_+2*Pt(_),39,33+5*_,.8,u,t?.33:.15);c(0,-29,20,6,"#7f4331",.53),c(0,-37,3,9,"#86443e",.27),c(0,-19,9,10,"#ee6d59",.32),c(0,-63,20,6,u,.34),c(0,-51,28,12,"#b52e37",.27),c(0,-91,52,10,u,.34);for(let _=0;_<1650;_++){let g=e()*130-65,h=e()*152-90;l.fillStyle=f&&h<-47&&wi(h+52)>7*Nc(0,1-wi(g*.045))?"#39292634":"#80442316",l.fillRect(g,h,.23+e()*.55,.6)}l.restore(),l.beginPath(),l.rect(0,384,384,384),l.clip(),l.fillStyle="#dededf",l.fillRect(0,384,384,384);for(let _=0;_<870;_++){let g=e()*395-4,h=390+e()*53,w=2+5*e(),A=e()*4;l.strokeStyle=["#ffffff6c","#1d121430","#361d144d","#2d1f2325","#ffffff8e"][_%5],l.lineWidth=.25+e()*1.5,l.beginPath();for(let y=0;y<11;y++)l.lineTo(g+w*Pt(.84*y+A)+14*Pt(.02*g+1.6+y*.4),h-75+40*y);l.stroke()}l.fillStyle="white",l.fillRect(0,740,26,28);let m=new yn(a);return m.colorSpace=Gt,m.anisotropy=1,m}
function Tp(i={},e=!1){let t=i.kind||"silvia",n=i.id||4,r=t==="elder",s=t==="man",o=t==="boy",a=t==="girl",l=o||a,c=!o&&!s,d=n*2153+39,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=nn(i.skin??(r?14461833:s?13011562:15448729)),f=nn(i.hair??(r?n===5?11972263:9011059:l&&n===2?9197355:n===8?7488289:n===1?6964780:n===7?6175267:4532768)),m=l?28.7+n*.43:r?n===5?30.6:28.2:29+u()*2,_=(s?(i.role==="bruto"?1.12:1.064):l?1.061:r&&n===5?1.03:.999)+.066*(u()-.5),g=s?n===7?.98:1.12:r?n===5?.96:1.13:l?.61+.075*(n-1):.84+u()*.13,h=l?n===1?.96:.92:r?n===5?1:.92:s?1.04:.979,w=-51+(l?6:r?n===5?1:-1:s?-2:1),A=(l?20:s?24:r&&n===5?23:21)+u(),{grid:y,ball:b,finish:M}=Px(i.low);function N(J,G,H=!1){let[ae,ce,te,ne,O,R]=G,K=Tn(J),ie=Pt(J),oe=wi(J),Se=_*ce*(1+(h-1)*mn(-20,-76,ae))*ie,Y=wi(Se),le=K>0?te+(ne-te)*Cx(K,.81):te+(te-O)*K;if(le-=(l?7:4)*mn(-56,-90,ae),K>0&&!H){let ve=Ut(ae+23,9);le+=mn(0,.41,K)*((R+1.9*ve)*g*Ut(Y,8.2+ve*2.7)+Ut(Y-12.5,5.9)*Ut(ae+23,6)*6.8*g-8.13*Ut(Y-m,17)*Ut(ae,13)+3.6*Ut(Y-m,12)*Ut(ae,5.4)+(s?6:3.3)*Ut(Y-m,22)*Ut(ae-19,10)+5.9*Ut(Y-44,18)*Ut(ae,16)+8.1*Ut(Y-39,22)*Ut(ae+20,17)-4.8*Ut(Y-38,17)*Ut(ae+49,22)+(l?7:r?n===5?1:-5:1)*Ut(Y-39,26)*Ut(ae+42,30)-2.7*Ut(Y-24,6.6)*Ut(ae-w,10)+2.6*Ut(Y-44,23)*Ut(ae+70,17)+3.7*Ut(Y-43,17)*Ut(ae-46,22)-2*Ut(Y-(15-.29*(ae+27)),4.6)*Ut(ae+48,20))}return[Se,ae,le]}function B(J,G){let H=wp(G);return N(Ix(Nc(-.999,Sp(.999,J/(H[1]*_*(1+(h-1)*mn(-20,-76,G)))))),H)[2]}let E=e?6:7,x=e?12:14,P=J=>{let G=wi(J);return Math.sign(J)*(G<=x?G*.99/x:.99+(Or-.99)*(G-x)/E)};y((x+E)*2,go.length-1,(J,G,H,ae)=>{let ce=P(H-x-E),[te,ne,O]=N(ce,go[ae]),R=.99-.35*mn(.96,1.9,wi(ce))-.12*mn(-76,-103,ne),K=mn(-44,-72,ne),ie=[te,ne,O,nn(p,R)];return ie.push((192+te*2.1)/384,wi(ce)>1.65?.99:1-(190.5-ne*1.5)/768,null,[0,-K*7,-K*4],[0,2.4*Ut(wi(te)-32,20)*Ut(ne+33,13),0]),ie});let F=nn(r?11891303:s?11625811:13591640).lerp(p,.15);y(14,8,(J,G,H,ae)=>{let ce=2*J-1,te=1-ce*ce,ne=Vh(Nc(0,te)),O=wi(ce),R=Ut(O-.25,.2),K=ce*A,ie=r?4:l?5:6,oe=w+1.7*ce*ce+1.24*Ut(ce,.22),ee=[-ie*1.34,-ie*.78,-1.55,-1.11,-.15,-.11,.84,ie*.72+R*2,ie*.85+R*2],Se=[1.54,3.54,3.24,2.5,2.53,2.63,3.25,4.2,1.56],le=[nn(F,.86),nn(F,1.12),nn(F,.74),nn(3610393),nn(3150356),nn(15851455,.71),nn(F,.63),nn(F,.88),nn(F,.91)][ae].lerp(p,.45*mn(.66,1,O)),ve=oe+ee[ae]*ne,de=B(K,ve)+1.2+Se[ae]*ne,z=[-13,-13,-13,-13,-2.31,.84,1.2,1,.62][ae]*ne,S=5.8*O*O+(l?1.2:1);return[K,ve,de,le,0,0,null,[-K*(t==="silvia"?.22:.1),z,ae<4?-1.35*ne:0],[K*.084,S,-1.2*O]]});let W=nn([5059360,6832177,7694152,4478802,3814448][n%5]);for(let J of[-1,1]){let G=l?14.1:14.8,H=r?n===5?4.68:4.15:l?5.64:s?4.56:5.01;y(18,7,(ae,ce,te,ne)=>{let O=2*ae-1,R=Math.max(0,1-O*O)**.72,K=O*G,ie=J*(m+K),oe=-H*.76*R+.77*O,ee=H*R+.77*O,Y=[oe-1.6*R,oe-.36*R,oe,oe+(ee-oe)*.25,oe+(ee-oe)*.59,ee,ee+1.36*R,ee+3.86*R][ne],le=B(ie,Y)+1.29+R*[.68,1.86,2.5,3.38,3.5,3.25,3,1][ne],ve=Vh((K+1)**2+Y*Y),de=nn(0xbba58b).lerp(W,1-mn(4.76,5.8,ve));de.lerp(nn(2102290),1-mn(2.1,3.29,ve)),(ne===0||ne===7)&&(de=nn(p,.87)),ne===1&&(de=nn(p,.55)),(ne===5||ne===6)&&(de=nn(3152915,.64)),ne===4&&wi(K*J+2)<.83&&(de=nn(13621200,.58));let z=ne>5?Y-ee:0,S=oe+z;return[ie,Y,le,de,0,0,[0,ne?S-Y:0,ne===7?2.54:-.56*R]]},J<0),b(J*_*69,-5,-3,10,26+(r?4:0),16,p,10,8,-.16*J,.14*J),b(J*_*76,-5,2,4,15,9,nn(p,.63),7,5),b(J*_*78,-9,6,3,7,5,nn(p,.43),6,4),b(J*_*77,-12,10,3.8,5.6,4,p,6,4),b(J*_*75,-17,8,4,7,5,p,6,5),c&&!l&&b(J*_*75,-30,6,2.25,3.6,2.75,14134889,6,5)}let k=r?8:o?17:s?14:13,X=r?.1:o?.53:s?-.39:a?-.02:t==="silvia"?-.1:.31;function D(J){let G=wi(J);return(r?n===5?63:75:o?n===1?52:61:s?66:62)-3*Ut(J-X,.14)-19*mn(.42,.98,G)-20*mn(.8,1.3,G)-78*mn(1.47,2.04,G)-8*Ut(G-1.07,.15)+2.7*Pt(J*7+n)+2.3*Tn(J*13)}function re(J,G){let H=117+(D(J)-117)*Tn(Or*.5*G),[ae,,ce]=N(J,wp(H),!0),te=J*18+1.6*Pt(J*4+G*5+n)+G*(o?12:5),ne=.71+.13*Tn(te)+.08*Pt(te*2.7),O=k*(1-.5*Ut(J-X,.055))*(1+.19*Pt(te)+.08*Pt(4*te))*mn(1,.77,G)+k*mn(.77,1,G),R=.42+.59*mn(0,.14,G),K=Tn(G*Or*.5),ie=O*R*K;return[ae+Pt(J)*ie,H+O*R*Pt(G*Or*.5)-6*G**10,ce+ie*Tn(J),nn(f,ne*(.8+.49*G)),.09+.84*(J/Fc+.5),.05+.43*G]}y(e?32:44,e?9:11,(J,G)=>re(Fc*(J-.5),G));function j(J,G){y(e?5:6,J,(ae,ce)=>{let[te,ne,O,R,K,ie]=G(ce),oe=ae*Fc;return[te+Pt(oe)*R,ne,O+Tn(oe)*K,nn(f,(ie||1)*(.76+.18*Pt(3*oe+ce*8)+.22*ce)),.1+.72*ae,.075+.37*ce]})}for(let J of[-1,1]){let G=s?18:r?0:o?4:t==="silvia"?24:10;t==="silvia"&&j(17,H=>[J*(70+5*Pt(14*H)+4*Tn(19*H)-12*H**5),-31+87*H,31+5*Tn(14*H)+8*H,1.8+3*H,2+2*H,1.38]),j(9,H=>[J*(70*_+2+6*Pt(3*H)-19*H**5),6-G+H*(66+G),25+(o?3:7)*Pt(8*H+n+J)+6*H,(2+8*H+1.6*Pt(H*Or*6))*mn(1,.74,H),(3+H*14)*mn(1,.74,H),1]),r||j(8,H=>[J*(62*_+6*Pt(3*H)-14*H**4),23-G+H*69,42+7*Tn(H*5+J)-4*H,(1.2+H*10)*mn(1,.74,H),(1.5+H*11)*mn(1,.74,H),1.21])}if(c)if(a)for(let J of[-1,1]){for(let G of[-1,1])j(12,H=>[J*(52+17*H+G*6*Pt(H*16)),-85+116*H,-44-12*Pt(2.6*H)+G*3*Tn(16*H),7+3*H,7+2*H,.93]);b(55*J,-70,-46,14,5,14,i.accent??9780269,8,4)}else{let J=r?12:t==="silvia"?35:57;b(0,J,-90,49,39,39,f,14,9,0,0,!0);for(let G=0;G<3;G++)b(0,J-19+G*17,-91,40+11*Pt(G*1.4),16,39,f,8,5,.31*Pt(G*.73),0,!0)}else for(let J=0;J<6;J++){let G=-.98+J*.37,H=G<X?1:-1,ae=o?7+10*u():3+5*u(),ce=.9+u()*.5;j(8,te=>{let ne=G+H*(.25*te+.12*Pt(6.2*te+n)),[O,R,K]=re(ne,.04+te*.49),ie=12*Vh(4*te*(1-te)),oe=4+3*Pt(6*te+n+J);return[O-oe*Pt(ne),R-ae*(1-te),K-oe*Tn(ne),ie*1.45,ie,ce]})}let pe=M(Lx(n,u,r,l,s,m,r?"#594638":"#2e170e",i.low));if(i.role==="bruto"||i.role==="saffo")portrait(pe.material,i.role);pe.position.set(0,.109,.016),l&&(pe.scale.y=n===1?.944:.967),r&&n===5&&(pe.scale.y=.975);let me=new Rt;me.add(pe);let Te=pe.morphTargetInfluences,se=3.82+n%5*.49,ge=J=>Nc(0,Sp(1,J));function _e(J,G={}){let H=(J+.369*n)%se;Te[0]=ge(G.blink??mn(.104,.025,wi(H-.26))),Te[1]=ge(G.talk||0),Te[2]=ge(G.smile??(l?.55:r?.24:.2))}return _e(0),{root:me,pose:_e}}
var{sin:at,cos:pt,min:Oc,max:Ki,PI:ji,sqrt:Dx,abs:ya,pow:Bc}=Math,pr=2*ji,va=[-1,1],xo=(i,e=0,t=1)=>Ki(e,Oc(i,t)),mr=i=>{let e=xo(i);return(3-2*e)*e*e},Ln=(i,e,t)=>i+(e-i)*t,_s=(...i)=>new xe(...i),oi=i=>new ke(i),$i;function Ux(){if($i)return $i;let i=128,e=new Uint8Array(4*i*i),t=942;for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=4*(n*i+r),a=227+((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5)*36+11*pt(r*ji*.5)*pt(n*ji*.5)+5*at((r+3*n)*pr/i)+4*pt(8*(r-2*n)*pr/i);e[s]=e[s+1]=e[s+2]=xo(a,115,255),e[s+3]=255}return $i=new lr(e,i,i,Jn),$i.wrapS=$i.wrapT=un,$i.magFilter=qn,$i.minFilter=Yi,$i.generateMipmaps=!0,$i.needsUpdate=!0,$i}
function Nx(low){let i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[],l=[];function c(_,g,h,w,A){let y=a.length,b=new Rr;return a.push(b),l.push(_s(g,h,w)),b.position.copy(l[y]),b.name=A,_!==null&&(b.position.sub(l[_]),a[_].add(b)),y}function d(_,g,h,w,A,y=!1,b=1,M=1){const cols=h,rows=w;if(low){h=Math.max(3,Math.round(h*.53));w=Math.max(1,Math.ceil(w*.65))}let N=i.length/3,B=typeof g=="function"?null:oi(g);for(let E=0;E<=w;E++){let x=E/w;for(let P=0;P<=h;P++){let F=P/h,W=i.length/3,[k,X,D,re=1]=A(F,x,Math.round(F*cols),Math.round(x*rows)),j=B||oi(g(F,x,P,E));if(i.push(k,X,D),t.push(b*F,M*x),e.push(j.r*re,j.g*re,j.b*re),typeof _=="function"){let[pe,me,Te]=_(k,X,D,F,x);r.push(pe,me,0,0),s.push(1-Te,Te,0,0)}else r.push(_,0,0,0),s.push(1,0,0,0);P&&E&&n.push(W-h-2,W-h-1,W,W-h-2,W,W-1)}y&&o.push(N+E*(h+1),N+E*(h+1)+h)}}function u(_,g,h,w,A,y,b,M,N=1,B=10,E=6,x=0){if(low&&Math.max(y,b,M)<.012)return;d(_,g,B,E,(P,F)=>{let W=pr*P,k=(F-.5)*ji,X=y*at(W)*pt(k),D=b*at(k);return[h+X*pt(x)-D*at(x),w+D*pt(x)+X*at(x),A+M*pt(W)*pt(k),N*(.863+.15*F)]},!0)}function p(_,g,h,w,A,y=1){d(_,g,w,h.length-1,(b,M,N,B)=>{let[E,x,P,F=0,W=0]=h[B],k=b*pr;return A?A(k,E,x,P,W,F,M,B):[W+x*at(k),E,F+P*pt(k)]},!0,y,y)}function f(_,g,h,w,A=1,y=5){if(low&&w<.0048)return;let b=h.map(N=>_s(...N)),M=[];for(let N=0;N<b.length;N++){let B=b[Oc(b.length-1,N+1)].clone().sub(b[Ki(0,N-1)]).normalize(),E=(N?M[N-1][1].clone():ya(B.z)<.86?_s(0,0,1):_s(0,1,0)).cross(B).normalize();M.push([E,B.clone().cross(E)])}d(_,g,y,b.length-1,(N,B,E,x)=>{let P=w*at(pr*N),F=w*pt(pr*N),[W,k]=M[x],X=b[x];return[X.x+P*W.x+F*k.x,X.y+P*W.y+F*k.y,X.z+P*W.z+F*k.z,A*(.8+.2*pt(pr*N))]},!0)}function m(){let _=new nt;_.setIndex(n);for(let[A,y,b]of[["position",i,3],["uv",t,2],["color",e,3],["skinWeight",s,4]])_.setAttribute(A,new We(y,b));_.setAttribute("skinIndex",new ar(r,4)),_.computeVertexNormals();let g=_.getAttribute("normal");for(let A=0;A<o.length;A+=2){let y=o[A],b=o[A+1],M=_s().fromBufferAttribute(g,y).add(_s().fromBufferAttribute(g,b)).normalize();g.setXYZ(y,M.x,M.y,M.z),g.setXYZ(b,M.x,M.y,M.z)}let h=new xt({vertexColors:!0,map:Ux(),side:ut}),w=new qo(_,h);return w.add(a[0]),w.bind(new es(a)),w.castShadow=!0,w.receiveShadow=!0,w.boundingSphere=new ri(_s(0,.84,0),1.53),w}return{bones:a,bone:c,ball:u,loft:p,sheet:d,cord:f,mesh:m}}
function Fx(i,e,t,n,r,s,o,a,l,c){let{loft:d,ball:u,cord:p}=i,f=a?8:12;d(e,n,[[-.093,.011,.029],[-.086,.017,.036],[-.067,.021,.039],[-.036,.022,.031],[-.016,.021,.026],[.014,.025,.031]].map(([m,_,g])=>[s+m,_*l,g*l,o,r]),f,(m,_,g,h,w,A,y)=>[w+g*at(m),_,A+h*pt(m),.77+.2*at(m)*t+.1*at(y*ji)]);for(let m=0;m<4;m++){let _=s-.075-m*.003,g=[.057,.069,.073,.064][m],h=(m?.0085:.0075)*l,w=o+(-.027+m*.0178)*l;if(c){let A=m>0?.006:.002;p(e,n,[[r,s-.075,w],[r,s-.093-A,w],[r-t*.015,s-.106-A,w],[r-t*.037,s-.099-A,w],[r-t*.047,s-.076-A,w],[r-t*.04,s-.062,w]],h*1.12,1,f),u(e,n,r-t*.04,s-.062,w,h,h,h,1,f,4)}else d(e,n,[[-1,.1,-.027],[-.94,.76,-.022],[-.73,.88,-.012],[-.43,1.055,-.004],[0,1.08,.002]].map(([A,y,b])=>[_+A*g,h*y,h*y,w+A*.003,r+b*t]),a?5:7,(A,y,b,M,N,B,E)=>[N+b*at(A),y,B+M*pt(A),.87+.16*t*at(A)+.11*at(E*ji)]);a||(u(e,n,r+t*.014,_-.006,w,.005,.008,.008,1.08,7,3),p(e,n,[[r+t*.021,s-.039,o+.55*(w-o)],[r+t*.018,s-.067,w],[r+t*.015,_,w]],.00135,.96,4))}c?p(e,n,[[r,s-.03,o+.021],[r-t*.018,s-.038,o+.039],[r-t*.044,s-.05,o+.036],[r-t*.052,s-.075,o+.022]],.013,1,f):d(e,n,[[-.106,.003,.04,-.026],[-.098,.009,.043,-.021],[-.076,.012,.042,-.011],[-.06,.013,.034,-.006],[-.05,.014,.026,-.003],[-.032,.008,.013,0]].map(([m,_,g,h])=>[s+m,_,_,o+g*l,r+h*t]),f)}
function Bx(i,e,t,n,r,s,o){let{loft:a,cord:l}=i,c=o?12:18,d=(u,p,f,m,_,g,h)=>[_+f*at(u)*(1+.17*pt(u)),p+.006*Ki(0,pt(u))**4*Oc(1,f*50),g+m*Math.sign(pt(u))*Bc(ya(pt(u)),.85),.6+.47*h];if(a(e,2301471,[[0,0,0,r+.054,t],[0,.039,.127,r+.054,t],[.012,.045,.138,r+.058,t],[.025,.046,.138,r+.057,t]],c,d),a(e,s,[[.019,.046,.135,r+.056,t],[.047,.046,.123,r+.057,t],[.059,.043,.114,r+.048,t],[.084,.038,.073,r+.015,t],[.102,.035,.044,r,t],[.125,.029,.037,r,t]],c,d),!o)for(let u=0;u<4;u++){let p=.067+.009*u,f=r+.14-.02*u;l(e,4995368,[[t-.026,p-.004,f-.011],[t,p,f],[t+.026,p+.004,f-.013]],.0022,1.2,5)}}
var Ap={boy:[7557432,4733489,12163178],girl:[10175795,6124421,13481873],elder:[4603196,4999491,9864314],woman:[3367788,9584435,15192743],silvia:[4283502,7617589,14136962],man:[5265730,5785144,12092489]};function Gh(i,e,t,n){return(r,s)=>[i,e,mr(.5+(t-s)/n)]}
function zr(i={},e=!1){let t=i.kind||"man",n=i.id||1,r=t==="boy",s=t==="girl",o=r||s,a=t==="elder",l=t==="silvia",c=!(r||t==="man"),d=Ap[t]||Ap.man,u=i.coat??d[0],p=i.skirt??d[1],f=i.accent??d[2],m=i.skin??[14131587,13801844,14856079,13471847,15777184,12880232,13999479,13669744,15251608][n%9],_=a?14732975:16773335,g=o?5454381:3549990,h=11372103,w={role:i.role,kind:t,id:n,boy:r,girl:s,f:c,elder:a,silvia:l,child:o,coat:u,skirt:p,accent:f,skin:m,white:_,leather:g,bronze:h,lite:e},A=new Rt;A.name="Borgo \xB7 "+t+" "+n;let y=(i.height??(o?1.2:1.7))/1.7;A.scale.setScalar(y);let b=Nx(i.low),{bone:M,bones:N,loft:B,ball:E,cord:x,sheet:P}=b,F=.867,W=.08,k=.476,X=o?1.3465:1.3685,D=c?.176:.184,re=X-.289,j=re-.255,pe=M(null,0,F,0,"Anca"),me=M(pe,0,F,0,"Busto"),Te=o?1.279:a?1.163:1.101,se=1.7-.238*Te,ge=M(me,0,se,.029,"Collo"),_e=Tp({...i,skin:m},e);_e.root.scale.multiplyScalar(Te),N[ge].add(_e.root);let J=[],G=.436/y+.084;for(let te of va){let ne=te*D,O=te*.077,R=te>0?"L":"R",K=M(pe,O,F,0,"Coscia "+R),ie=M(K,O,k,0,"Gamba "+R),oe=M(ie,O,W,0,"Piede "+R),ee=M(me,ne,X,.009,"Braccio "+R),Se=M(ee,ne,re,.009,"Avambraccio "+R),Y=M(Se,ne,j,.009,"Polso "+R),le=new Rt;le.position.set(-te*.008,-.069,.003),N[Y].add(le),J.push({s:te,side:R,thigh:K,shin:ie,foot:oe,arm:ee,forearm:Se,wrist:Y,palm:le}),Fx(b,Y,te,m,ne,j,.009,e,c?.916:1.04,i["grip"+R]);if(i.role==="bruto"||i.role==="saffo"){antico(b,w,{arm:ee,fore:Se,wrist:Y,top:X,elbow:re,base:j,x:ne,s:te,thigh:K,shin:ie,foot:oe,leg:O});continue}Bx(b,oe,O,W,0,g,e);let ve=Gh(K,ie,k,.132),de=o||c;de&&B(ie,o?16377028:12759967,[[.088,.03,.032],[.156,.027,.037],[.22,.033,.042],[.305,.047,.05],[.361,.042,.044],[.458,.038,.045]].map(([T,U,I])=>[T,U,I,-.005,O]),e?8:12),(!c||s)&&B(ve,c?15193783:p,[...de?[[.357,.049,.048],[.37,.05,.052],[.384,.049,.051],[.4,.07,.07],[.42,.064,.071]]:[[.073,.052,.061],[.101,.054,.064],[.13,.052,.059],[.175,.057,.063],[.238,.057,.068],[.32,.058,.066],[.422,.057,.062]],[.46,.06,.062],[.495,.056,.069],[.524,.06,.064],[.56,.061,.071],[.635,.069,.076],[.74,.073,.085],[.811,.076,.085],[.876,.079,.094],[.909,.072,.088]].map(([T,U,I])=>[T,U,I,0,O]),e?11:16,(T,U,I,V,$,Z,ue)=>{let be=.0029*at(6*T+23*U)+.0022*at(4*T-94*U)-.0012*pt(3*T+146*U);return[$+at(T)*(I+be),U+.004*pt(2*T),Z+pt(T)*(V+be),.92+be*43-.22*Ki(0,-te*at(T))]},2.3),r&&E(ie,h,O+te*.05,.37,0,.0056,.01,.01,1.15,7,4);let S=Gh(ee,Se,re,.134),q=e?12:19,C=c&&!a||r||n===7||i.role==="farmer"?_:u,v=[[j+.033,.042,.042],[j+.048,.044,.05],[j+.053,.049,.053],[j+.082,.051,.056],[j+.15,.05,.057],[re-.05,.054,.059],[re-.03,.055,.054],[re-.012,.053,.059],[re+.01,.06,.062],[re+.041,.055,.058],[X-.154,.059,.069],[X-.096,c?.068:.061,.073],[X-.052,c?.079:.069,.079],[X-.016,.073,.076],[X+.011,.062,.069],[X+.022,.049,.047],[X+.028,.022,.021],[X+.029,.001,.001]];B(S,C,v.map(([T,U,I])=>[T,U,I,.009,ne]),q,(T,U,I,V,$,Z,ue)=>{let be=(at(9*T+28*U)*.002+pt(4*T-25*U)*.0019+.002*at(94*U+4*at(3*T)))*mr((X+.05-U)/.04);return[$+at(T)*(I+be),U-.004*pt(3*T),Z+pt(T)*(V+be),.91-.33*Ki(-te*at(T),0)+be*42]},2),B(Se,_,[[j-.011,.021,.022,.009,ne],[j-.012,.034,.039,.009,ne],[j-.007,.038,.043,.009,ne],[j+.042,.049,.054,.009,ne]],q),c&&!a&&B(Se,f,[[j+.012,.042,.045,.009,ne],[j+.044,.055,.059,.009,ne]],q);for(let T=0;T<2;T++)E(Se,h,ne+te*.044,j+.018+T*.016,.007,.004,.0065,.006,1.1,6,4)}(i.role==="bruto"||i.role==="saffo"?anticaVeste:Ox)(b,w,{body:me,neck:ge,pelvis:pe,A:X,X:D,H:F,neckY:se,limbs:J,seatedHip:G});accessori(b,w,me,ge,se,J);let H=b.mesh();A.add(H);let ae=Math.asin(xo((G-k)/(F-k),-.96,.96))-ji/2;function ce(te,ne={}){let O=xo(ne.sit??0),R=at(te*1.82+n*.41);N[pe].position.y=Ln(F,G,O)+(ne.hip??0)/y,N[me].rotation.set((ne.lean??0)+.004*R,ne.twist??0,ne.sway??0,"YXZ"),N[me].scale.y=1+.0028*R,N[ge].rotation.set((ne.pitch??0)-.002*R,ne.yaw??0,ne.tilt??0,"YXZ");for(let{s:K,side:ie,thigh:oe,shin:ee,foot:Se,arm:Y,forearm:le,wrist:ve}of J){let de=ne["leg"+ie],z=ne["arm"+ie];N[oe].rotation.set((de?.[0]??0)+ae*O,de?.[1]??0,de?.[2]??0,"XYZ"),N[ee].rotation.x=(ne["knee"+ie]??0)-ae*O,N[Se].rotation.set(ne["foot"+ie]??0,K*.081,0,"YXZ"),N[Y].rotation.set(z?.[0]??Ln(.05,-.255,O),z?.[1]??-K*.17*O,z?.[2]??K*(.092+.015*O),"YXZ"),N[le].rotation.x=-(ne["elbow"+ie]??Ln(.24,1.04,O)),N[ve].rotation.set(.08,-K*Ln(.56,1.4,O),-.043*K,"YXZ")}_e.pose(te,ne)}return ce(0),{root:A,pose:ce,leftHand:J[1].palm,rightHand:J[0].palm}}
function Ox(i,e,t){let{body:n,neck:r,pelvis:s,A:o,X:a,H:l,neckY:c,limbs:d,seatedHip:u}=t,{f:p,kind:f,child:m,silvia:_,elder:g,girl:h,boy:w,coat:A,accent:y,skirt:b,skin:M,white:N,bronze:B,id:E,lite:x}=e,{sheet:P,loft:F,ball:W,cord:k}=i,X=g?1.075:w?.98:1,D=g?1.031:h?1.082:_?1.092:p?1.097:1,re=oi(y).lerp(oi(N),.31),j=oi(A).multiplyScalar(.5),pe=Gh(r,n,c+.006,.081);F(pe,M,[[o-.039,.071,.074,.009],[o+.02,.068,.065,.016],[c+.044,.056,.059,.028]],16,(G,H,ae,ce,te,ne,O)=>[ae*at(G),H,ne+ce*pt(G),.78-.14*O+.07*pt(3*G)]);let me=g?.151:p?.124:w?.143:.139,Te=[[.839,.144,.103,0],[.884,.168,.119,0],[.932,.16,.117,0],[.977,.149,.112,-.004],[1.028,me,.104,-.004],[1.078,me,.106,-.003],[1.124,.142,.112,.005],[1.169,.151,.117,.009],[1.215,.156,.122,.012],[1.26,.162,.116,.01],[o-.067,.184,.11,.004],[o-.028,.196,.103,.002],[o,.207,.097,.004],[o+.018,.186,.092,.009],[o+.03,.146,.082,.013],[o+.043,.088,.071,.016],[o+.051,.064,.063,.017]],se=G=>{let H=1;for(;H<Te.length-1&&Te[H][0]<G;)H++;let ae=Te[H-1],ce=Te[H],te=xo((G-ae[0])/(ce[0]-ae[0])),ne=Ln(ae[1],ce[1],te),O=Ln(ae[2],ce[2],te),R=Ln(ae[3],ce[3],te);return[ne*(1+(X-1)*(1-mr((G-1.24)/.11))),O*X,R]};function ge(G,H,ae=.006){let[ce,te,ne]=se(H);return ne+Dx(Ki(.02,1-(G/ce)**2))*te+ae}let _e=p?A:w||E===7?N:A,J=(G,H)=>[s,n,mr((H-.857)/.17)];if(F(J,_e,Te.slice(p?0:3),x?23:33,(G,H,ae,ce,te,ne,O)=>{let[R,K,ie]=se(H),oe=.0015*at(7*G-3*H)+.0023*pt(18*G+5*H)+.0017*pt(3*G+77*H+2*at(7*G));return[(R+oe)*at(G),H,ie+(K+oe)*pt(G),.97+oe*35-.15*Ki(-pt(G),0)-.14*Bc(ya(at(G)),12)]},2.3),p){P(n,N,16,10,(ae,ce)=>{let te=(ae*2-1)*(.04+.09*ce),ne=Ln(1.158,o+.022,ce)+.048*ya(ae-.5)*ce;return ne=Oc(o+.021,ne),[te,ne,ge(te,ne,.012+.003*pt(33*ae+ce)),.89+.14*pt(46*ae+ce)]}),F(n,N,[[o+.018,.136,.111,.011],[o+.04,.121,.094,.014],[o+.056,.084,.085,.014],[o+.062,.059,.063,.017]],24,(ae,ce,te,ne,O,R,K)=>[te*at(ae),ce-.006*Bc(Ki(0,pt(ae)),3),R+ne*pt(ae),.97+.16*at(ae*22)]);for(let ae of va){let ce=(ne,O)=>{let R=Ln(D+.017,o+.022,O),K=(g?.081:.069)+.013*at(O*ji),ie=ae*(O*.069+.036+ne*K-.037),oe=.023+.007*at(11*ne+O*2)+.002*pt(22*ne+O*.78);return[ie,R,ge(ie,R,oe),.78+.18*at(11*ne+O*2)+.12*at(2*ji*ne)]},te=g?y:_?re:E%2?N:re;P(n,te,12,14,ce),k(n,g?re:y,Array.from({length:11},(ne,O)=>ce(.06,O/10).slice(0,3)),.0032,.89),k(n,te,Array.from({length:11},(ne,O)=>ce(.98,O/10).slice(0,3)),.0025,1.31)}let H=D+.067;W(n,B,.002,H,ge(0,H,.034),.011,.012,.008,1.2,9,5);for(let ae of va)W(n,y,ae*.028,D,-.121,.031,.015,.013,.78,9,4,ae*.24),k(n,y,[[0,D,-.119],[ae*.017,D-.057,-.147],[ae*.035,D-.13,-.151]],.009,.8);zx(i,e,t,D)}else{let ae=function(te,ne,O){let R=Ln(.949,1.342,O)-.036*(1-O)**6*(1-ne)**2,K=(!w&&E!==7?.771:.962)-.125*O,ie=.013+.446*mr((R-1.145)/.239),oe=te*Ln(ie,K,ne),[ee,Se,Y]=se(R);return[(ee+.017)*at(oe),R,Y+(Se+.019)*pt(oe)+.002*at(1.7*ne+O*27),.9+.083*at(O*19+3*ne)]};F(J,b,[[.791,.001,.001],[.798,.046,.039],[.813,.109,.065],[.84,.143,.093],[.876,.157,.106],[.916,.158,.112],[.955,.154,.117],[.992,.15,.115,-.004]],20),F(J,oi(b).multiplyScalar(.69),[[.956,.157,.121,-.004],[.963,.161,.124,-.004],[.993,.156,.121,-.004],[.997,.15,.117,-.004]],24);let G=w?A:y,H=oi(G).lerp(oi(N),.19);if(![7,9].includes(E))P(n,N,12,6,(te,ne)=>{let O=(te-.5)*(.027+.161*ne),R=Ln(1.136,o+.024,ne);return[O,R,ge(O,R,.013),.94+.08*pt(te*24)]});for(let te of va)P(n,G,11,14,(ne,O)=>ae(te,ne,O)),k(n,H,Array.from({length:9},(ne,O)=>ae(te,.018,O/8).slice(0,3)),.0036),!w&&E!==7&&P(n,A,9,16,(ne,O)=>{let R=Ln(.939,o+.018,O),[K,ie,oe]=se(R),ee=te*Ln(.417+.044*O-.127*at(ji*O),1.109,ne),Se=.013+.024*mr(1-ne);return[at(ee)*(K+Se),R,oe+pt(ee)*(ie+Se),.77+.22*at(ne*4)]}),P(n,N,7,8,(ne,O)=>{let R=te*(.017+.054*ne+.016*O),K=o-.066+O*.092+.05*ne-.031*O*ne;return[R,K,ge(R,K,.047)-.009*O,.87+.11*ne]});for(let te=0;te<6;te++){let ne=.962+.042*te;W(n,B,.011,ne,ge(.011,ne,.025),.0085,.0085,.0067,1.3,8,4)}let ce=w?y:j;F(n,ce,[[o+.024,.15,.117,.012],[o+.043,.12,.099,.013],[o+.059,.078,.081,.014],[o+.06,.059,.061,.017]],21,(te,ne,O,R,K,ie,oe)=>[O*at(te),ne-.014*Ki(0,pt(te)),ie+R*pt(te),.76+.14*pt(te*3+12*oe)]);if(![7,9].includes(E))for(let te of va)W(n,ce,te*.022,o-.029,.148,.029,.019,.018,.93,8,4,te*.078);if(![7,9].includes(E))W(n,ce,0,o-.033,.159,.016,.018,.018,.97,9,5)}}
function zx(i,e,t,n){let{body:r,pelvis:s,limbs:o,H:a,seatedHip:l}=t,{elder:c,girl:d,silvia:u,skirt:p,accent:f,white:m,id:_,lite:g}=e,{sheet:h,loft:w,cord:A}=i,y=u||d?oi(m).lerp(oi(f),.31):c?oi(f).lerp(oi(m),.09):oi(m).lerp(oi(f),.44),b=d?.36:c?.108:.079,M=a-l,N=c?[[M+b,.292,.59,.19],[M+b+.018,.292,.59,.19],[M+.25,.267,.558,.2],[M+.392,.246,.529,.204],[M+.47,.24,.498,.156],[M+.521,.235,.466,-.028],[M+.55,.217,.35,-.118],[M+.573,.201,.225,-.139],[M+.611,.192,.172,-.126],[n-.02,.171,.144,-.116],[n+.014,.16,.134,-.116]]:[[b,d?.307:.333,.306,-.326],[b+.021,d?.301:.331,.302,-.321],[b+.086,d?.282:.315,.283,-.291],[.492,.271,.266,-.271],[.611,.239,.226,-.229],[.738,.214,.2,-.212],[.855,.195,.178,-.182],[.913,.182,.155,-.157],[.991,.161,.132,-.129],[n-.012,.15,.13,-.118],[n+.015,.14,.12,-.109]];function B(x,P,F=0){let W=P*(N.length-1),k=xo(Math.floor(W),0,N.length-2),X=W-k,D=N[k],re=N[k+1],j=Ln(D[1],re[1],X),pe=Ln(D[2],re[2],X),me=Ln(D[3],re[3],X),Te=.015*F,se=.58*pt(x*15+P*.8)+.39*at(x*23+1.5*P)+.25*at(34*x+P*2),ge=(.016-.008*P)*se,_e=j+ge+Te,J=(pe+me)/2,G=(pe-me)/2+ge+Te,H=Ln(D[0],re[0],X)+(.009*at(x*9)+.013*pt(x*5))*Bc(1-P,4);return[at(x)*_e,H+Te*.5,J+G*pt(x),.75+.11*P+.28*se-.13*Ki(0,-pt(x))]}let E=(x,P,F,W,k)=>d&&P<.86?[s,o[x>0?1:0].thigh,(.49-.3*mr(1-ya(x)/.18))*mr((.86-P)/.31)]:[s,r,mr((P-.873)/.146)];if(h(E,p,g?44:68,10,(x,P)=>B(pr*x,P),!0,3.8,2.1),h(E,f,g?44:68,2,(x,P)=>B(pr*x,.114+.024*P,.28),!0,3.8,.06),u||c||_%2===0||d){let x=d?.98:1.04,P=(F,W)=>B((2*F-1)*x,.19+.805*W,1.08);h(E,y,g?16:27,14,P,!1,2,2),h(E,f,g?16:27,2,(F,W)=>B((2*F-1)*x,.207+W*.023,1.31),!1,2,.08);for(let F of[.005,.995])A(E,m,Array.from({length:10},(W,k)=>P(F,k/9).slice(0,3)),.0027,.81)}w(r,f,[[n-.017,.167,.147,.008],[n+.014,.158,.142,.007],[n+.024,.154,.139,.007]],28,(x,P,F,W,k,X,D)=>[F*at(x),P+.008*pt(x),X+W*pt(x),.78+.13*at(16*x)+.11*D])}
// Scene antiche. Calzari in cuoio, arti e panneggi hanno gli stessi
// pesi di pelle dell’armatura, per restare aderenti durante il dialogo.
function antico(builder,style,j) {
 const {arm,fore,elbow,base,x,s,top,thigh,shin,foot,leg}=j
 const {loft,cord}=builder,{skin,leather,role}=style
 const roman=role==='bruto', br=roman?1.12:.93, ochre=0x9c6839
 loft(Gh(arm,fore,elbow,.155),skin,[
   [base-.016,.022,.028],[base+.052,.025,.031],[base+.143,.039,.041],
   [elbow-.053,.043,.046],[elbow,.039,.044],[elbow+.082,.049,.054],
   [top-.084,.055,.061],[top-.025,.056,.059],[top+.008,.036,.039],[top+.016,.003,.005]
 ].map(([h,w,d])=>[h,w*br,d*br,.009,x]),12)
 const band=(bone,y,r,d,w,tint,offset=x,z=.009)=>loft(bone,tint,[
   [y,r*.98,d*.99,z,offset],[y+.004,r,d,z,offset],[y+w,r,d,z,offset],[y+w+.004,r*.98,d*.99,z,offset]
 ],13)
 if(roman){
   loft(fore,0x46271a,[[base+.02,.032,.037,.009,x],[base+.14,.046,.048,.009,x]],14)
   band(fore,base+.034,.035,.041,.012,ochre)
   band(fore,base+.125,.047,.049,.013,ochre)
   loft(arm,0x5a2827,[[top-.175,.069,.079,.009,x],[top-.142,.075,.083,.009,x],[top-.06,.08,.085,.008,x],[top-.023,.072,.078,.006,x],[top+.018,.04,.051,.008,x]],16,
    (a,y,w,d,c,z,t)=>[c+w*Math.sin(a),y+.005*Math.cos(a*3),z+d*Math.cos(a),.74+.15*Math.cos(9*a+2*t)])
   band(arm,top-.165,.075,.083,.009,ochre)
   loft(Gh(thigh,shin,.476,.15),skin,[[.061,.032,.045],[.12,.034,.043],[.229,.041,.052],[.31,.059,.062],[.375,.058,.064],[.47,.05,.059],[.514,.054,.062],[.625,.069,.074],[.789,.079,.088],[.866,.07,.07]].map(([h,w,d])=>[h,w,d,0,leg]),12)
   loft(shin,0x604525,[[.115,.038,.048],[.215,.046,.056],[.31,.063,.068],[.377,.066,.071],[.417,.063,.072]].map(([h,w,d])=>[h,w,d,0,leg]),14,
    (a,y,w,d,c,z,t)=>[c+w*Math.sin(a),y+.031*Math.cos(a)*t*t,z+d*Math.cos(a),.76+.32*Math.max(0,Math.cos(a))**9-.14*Math.cos(3*a)])
   band(shin,.14,.046,.054,.012,leather,leg,0)
   band(shin,.365,.068,.074,.016,leather,leg,0)
 }
 loft(foot,leather,[[0,.048,.134,.056,leg],[.017,.049,.135,.056,leg]],14)
 loft(foot,skin,[[.015,.044,.128,.056,leg],[.033,.046,.121,.05,leg],[.048,.041,.098,.034,leg],[.073,.035,.058,0,leg],[.1,.034,.044,0,leg]],12)
 for(const z of [.075,.118])cord(foot,leather,[[leg-.045,.015,z],[leg-.038,.048,z],[leg,.063,z-.015],[leg+.038,.048,z],[leg+.045,.015,z]],.009)
}
function anticaVeste(builder,c,j){
 const {loft,ball,cord,sheet}=builder,{body,neck,pelvis,neckY}=j
 const {skin,coat,skirt,accent,role}=c, roman=role==='bruto',gold=0xd2a65b
 loft(Gh(neck,body,neckY+.005,.085),skin,[[1.295,.106,.092],[1.365,.077,.072,.008],[neckY+.06,.057,.059,.027]],16)
 const waist=(x,y)=>[pelvis,body,mr((y-.85)/.18)]
 const folds=(amp,n)=>(a,y,w,d,x,z,v)=>{
  const wrinkle=.72*Math.sin(n*a+v*2)+.36*Math.sin(n*1.6*a-v*7)+.19*Math.cos(3*n*a+v*8)
  return [x+(w+amp*wrinkle)*Math.sin(a),y+amp*Math.sin(5*a),z+(d+amp*wrinkle)*Math.cos(a),.85+.21*wrinkle-.09*Math.cos(2*a)]
 }
 if(roman){
  // Corazza a rilievo, cingulum, pterugi e paludamento.
  loft(waist,skirt,[[.596,.223,.169],[.639,.204,.162],[.791,.185,.138],[.976,.145,.111],[1.208,.163,.123],[1.323,.195,.117],[1.365,.211,.119],[1.397,.15,.093],[1.407,.072,.067]],36,folds(.009,14))
  loft(waist,0x544a3c,[[.899,.189,.148],[.938,.174,.142],[1.02,.167,.134],[1.046,.174,.142],[1.092,.168,.134],[1.112,.171,.144],[1.144,.177,.14],[1.17,.185,.161],[1.189,.188,.148],[1.202,.193,.172],[1.258,.204,.164],[1.296,.208,.152],[1.345,.211,.131],[1.374,.183,.108],[1.38,.139,.1]],38,
   (a,y,w,d,x,z,v)=>{
    const rib=.016*Math.exp(-((y-1.24)**2/.004))*(Math.sin(a*3)**2)
    return [w*Math.sin(a),y-.034*Math.cos(2*a)*(v**9+(1-v)**8),(d+rib)*Math.cos(a),.85+.15*Math.cos(a*8)+.19*Math.sin(14*y)+.21*Math.sin(81*y)+.25*Math.abs(Math.cos(a*5))**6]
   })
  for(let i=0;i<18;i++){
   const a=i*Math.PI/9
   sheet(waist,0x372116,4,4,(u,v)=>{
    const r=a+.324*(u-.5)
    return [( .24-.049*v)*Math.sin(r),.684+.22*v+.034*Math.abs(2*u-1)**3+.012*Math.sin(a*3),(.187-.04*v)*Math.cos(r),.68+.34*Math.sin(Math.PI*u)]
   })
   ball(pelvis,0xc29752,.235*Math.sin(a),.721+.012*Math.sin(3*a),.183*Math.cos(a),.008,.008,.008,1.1,6,4)
  }
  loft(waist,0x472619,[[.919,.19,.153],[.982,.18,.148]],24)
  for(let i=0;i<10;i++) {
   const a=i*.235-1.045
   ball(body,0xc29951,.189*Math.sin(a),.95,.152*Math.cos(a),.017,.022,.012,1.06,8,4)
  }
  // Le pieghe asimmetriche ricadono dietro la spalla sinistra.
  sheet(waist,coat,32,14,(u,v)=>{
   const x=2*u-1
   return [x*(.327-.097*v)+.031*Math.sin(v*3),.255+1.115*v+(.075*x+.026*Math.sin(x*4.6))*(1-v)-.051*x*x*v,-.254+.175*v+.029*Math.sin(28*x+1.4*v),.73+.24*Math.cos(28*x+1.4*v)]
  })
  sheet(body,coat,24,13,(u,v)=>{
   const a=(u-.5)*2.93
   return [.13+.108*Math.cos(a)*(.85+.33*v)-.066*(1-v),1.391-.164*v+.015*Math.cos(a*2)-.046*Math.abs(Math.sin(a)),.151*Math.sin(a),.79+.15*Math.cos(5*a+v)]
  })
  ball(body,gold,.161,1.335,.162,.037,.037,.025,1.18,15,7)
  ball(body,0x7d4229,.161,1.335,.185,.019,.019,.013,1.15,10,6)
  cord(body,coat,[[-.186,1.381,.076],[-.121,1.353,.15],[.009,1.314,.171],[.156,1.337,.139]],.018,1,8)
  cord(body,gold,[[-.158,1.373,.09],[-.117,1.334,.15],[.009,1.294,.171],[.156,1.321,.14]],.004)
  // Gladio nel fodero
  cord(pelvis,0x3b2820,[[.19,.91,.072],[.224,.666,-.11],[.245,.482,-.249]],.038,1,7)
  cord(pelvis,0x604331,[[.19,.91,.072],[.169,1.049,.169]],.017,1,8)
  cord(pelvis,gold,[[.178,.88,.128],[.202,.951,.02]],.016)
  ball(pelvis,gold,.169,1.049,.169,.025,.024,.023)
  ball(pelvis,gold,.245,.482,-.249,.042,.021,.042)
 }else{
  // Chitone ionico con apoptygma e velo di lino color zafferano.
  loft(waist,skirt,[[.038,.283,.267],[.054,.281,.266],[.129,.272,.258],[.339,.245,.23],[.58,.22,.218],[.78,.195,.178],[.88,.185,.158],[1.038,.149,.134],[1.147,.156,.132],[1.22,.171,.141],[1.31,.191,.127],[1.36,.216,.107],[1.386,.207,.083],[1.394,.121,.087],[1.388,.077,.079]],60,folds(.012,18))
  for(const y of [.079,.104])loft(pelvis,accent,[[y,.291,.281],[y+.011,.291,.281]],60,folds(.008,18))
  loft(body,skirt,[[1.029,.157,.145],[1.066,.188,.161],[1.13,.177,.156],[1.227,.183,.158],[1.307,.211,.14],[1.365,.22,.122],[1.397,.187,.102],[1.368,.074,.086]],48,folds(.009,15))
  loft(body,accent,[[1.002,.178,.162],[1.035,.183,.158],[1.047,.185,.158]],40,folds(.003,8))
  sheet(waist,coat,23,19,(u,v)=>{
   const angle=-1.56+v*2.34+u*.52
   return [(.186+.019*u)*Math.sin(angle),.845+.482*v+.054*u-.066*(1-v)*Math.sin(7*u),(.173+.009*Math.sin(31*u))*Math.cos(angle),.78+.21*Math.sin(31*u)]
  })
  sheet(waist,coat,20,17,(u,v)=>{
   const x=u*2-1
   return [.231-.309*u*(1-v)-.154*u,.164+1.213*v-.12*x*(1-v),-.291+.251*v+.032*Math.sin(15*x-v),.81+.18*Math.cos(15*x-v)]
  })
  for(const s of [-1,1])ball(body,gold,.153*s,1.385,.075,.024,.019,.024,1.3)
 }
}
function accessori(builder,c,body,neck,y,joints) {
 const {loft,ball,cord,sheet}=builder,{role,id}=c
 const gold=0xc8964a
 if(role==='saffo') {
  // Lira di sette corde fra le braccia.
  function frame(x,h,z=0){return [.061+x*.956, .889+h+x*.1,.427+z-.205*x+.116*h]}
  const wood=0x734621, dark=0x432819
  ball(body,wood,...frame(0,.07),.143,.089,.045,1.15,20,10,.1)
  ball(body,0xb68650,...frame(0,.072,.018),.116,.072,.035,1,16,8,.1)
  for(const side of [-1,1]){
   const path=Array.from({length:14},(_,i)=>{
    const t=i/13
    return frame(side*(.087+.058*Math.sin(t*2.34)+.021*Math.sin(2.08*Math.PI*(t-.054))),.059+.33*t)
   })
   cord(body,wood,path,.014,.95,8)
   ball(body,gold,...path[13],.019,.02,.019,1.19,9,5)
   ball(body,gold,...path[1],.022,.021,.03,1.1,9,5)
  }
  cord(body,dark,[frame(-.17,.355),frame(.17,.355)],.011,1,10)
  cord(body,dark,[frame(-.076,.083,.047),frame(.076,.083,.047)],.009)
  for(let i=-3;i<=3;i++){
   cord(body,0xf3cd82,[frame(.018*i,.084,.05),frame(.029*i,.361,.008)],.0014,1,4)
   ball(body,gold,...frame(.029*i,.358,.006),.008,.017,.007,1.12,6,4)
  }
  // Tainia di metallo, foglie sulla tempia e lunghi ricci.
  loft(neck,0xaa7938,[[y+.16,.093,.121,.039],[y+.173,.096,.118,.039]],24,
    (a,h,w,d,x,z,t)=>[w*Math.sin(a),h+.009*Math.cos(2*a),z+d*Math.cos(a),.82+.16*Math.cos(20*a)])
  for(const side of [-1,1]){
   for(let j=0;j<6;j++){
    const a=.39+j*.236
    ball(neck,gold,side*.096*Math.sin(a),y+.176+.01*Math.cos(2*a),.038+.124*Math.cos(a),.011,.012,.006,1.15,7,3,-side*.74)
   }
   for(let j=0;j<5;j++)cord(neck,0x392018,Array.from({length:14},(_,i)=>{
    const t=i/13
    return [side*(.052+.008*j)+.013*Math.sin(21*t+j),y+.152-.326*t-.02*Math.sin(j)*t,.013-.011*j-.069*t+.012*Math.sin(17*t+j)]
   }),.011+j*.001,.83,7)
  }
 }
 if(role==='craft'||role==='farmer'){
  const apron=role==='craft'?0x63402c:0x615244
  if(role==='craft') {
   sheet(body,apron,12,15,(u,v)=>{
    const x=2*u-1
    return [x*(.199-.082*v),.597+.687*v,.173-.052*x*x+.002*Math.cos(2*v)+.005*Math.sin(u*11+v*4),.85+.1*Math.cos(x*9+v*7)]
   })
   for(const s of [-1,1])cord(body,apron,[[.08*s,1.262,.144],[.097*s,1.372,.098],[.083*s,1.428,.009],[.08*s,1.35,-.103]],.015,.83,6)
  }
  // Cappello di paglia, nastro tinto a mano.
  if(role==='farmer'){
   loft(neck,id%2?0xb58b53:0x9a7145,[
    [y+.179,.18,.199,.032],[y+.181,.181,.197,.032],[y+.189,.109,.135,.033],[y+.207,.108,.133,.033],
    [y+.258,.099,.122,.033],[y+.282,.098,.114,.033],[y+.287,.09,.107,.033],[y+.288,.002,.002,.033]
   ],28,(a,h,w,d,x,z)=>[Math.sin(a)*w,h+Math.sin(2*a+.23)*.009-Math.max(0,w-.128)*.15,Math.cos(a)*d+z,.78+.12*Math.cos(16*a)])
   loft(neck,0x573726,[[y+.191,.11,.136,.033],[y+.214,.109,.134,.033]],24)
  }
 }
 if(role==='old'&&id===6) {
  // Fazzoletto di lino, annodato alla nuca.
  const linen=0xddd1b9
  sheet(neck,linen,26,11,(u,v)=>{
   const a=2*Math.PI*u
   const height=.094+.108*Math.cos(a)
   const r=Math.cos(v*1.55)*(.99+.012*Math.cos(14*a))
   return [.111*Math.sin(a)*r,y+height+(.278-height)*Math.sin(1.57*v),.034+(.163*Math.cos(a)-.009)*r,.8+.18*v+.1*Math.sin(12*a+3*v)]
  })
  for(const s of [-1,1]) {
   ball(neck,linen,s*.028,y-.01,-.114,.043,.023,.034,.92,9,5,s*.37)
   sheet(neck,linen,6,6,(u,v)=>[s*(.021+.036*u+.035*v*v),y-.006-.127*v+.021*u,-.112-.041*v+.007*Math.sin(7*u+4*v),.78+.17*Math.sin(9*u)])
  }
 }
 if(role==='young'&&id%2===0) {
  // Cappello da festa.
  loft(neck,0x342d28,[[y+.177,.141,.174,.033],[y+.188,.145,.178,.033],[y+.191,.109,.135,.033],[y+.3,.105,.128,.033],[y+.304,.099,.122,.033],[y+.304,.001,.001,.033]],25)
  loft(neck,0x564033,[[y+.191,.115,.14,.033],[y+.218,.116,.14,.033]],24)
 }
}
// Trasferisce la grana della pelle dai ritratti della Discesa alle UV
// delle teste, compensandone la luce. Occhi e fonemi sono rilievi separati.
function portrait(material,role){
 if(!material.map||typeof Image==='undefined')return
 const canvas=material.map.image,ctx=canvas.getContext('2d'),im=new Image()
 let alive=true
 material.addEventListener('dispose',()=>{alive=false})
 im.onload=()=>{
  if(!alive)return
  const roman=role==='bruto', w=384
  const scratch=document.createElement('canvas')
  scratch.width=scratch.height=w
  const g=scratch.getContext('2d',{willReadFrequently:true})
  const M=roman?[2.29,-.43,-.46,-2.58,820,212]:[3.18,-.36,-.48,-3.86,884,273]
  g.translate(192,190.5)
  g.scale(2.1,-1.5)
  const a=new DOMMatrix(M).inverse()
  g.transform(a.a,a.b,a.c,a.d,a.e,a.f)
  g.drawImage(im,0,0)
  const raw=g.getImageData(0,0,w,w).data,base=ctx.getImageData(0,0,w,w)
  g.setTransform(1,0,0,1,0,0)
  g.filter='blur(12px)';g.drawImage(scratch,0,0)
  const soft=g.getImageData(0,0,w,w).data
  for(let row=87;row<348;row++)for(let col=45;col<339;col++){
   const j=4*(row*w+col),x=(col-192)/2.1,y=(190.5-row)/1.5
   let mask=mn(roman?65:54,roman?46:37,Math.abs(x))*mn(roman?41:58,23,y)*mn(-99,-73,y)
   mask*=mn(.78,1.18,Math.hypot((Math.abs(x)-30)/16,y/7))
   mask*=mn(.83,1.32,Math.hypot(x/22,(y+52)/7))
   if(mask===0)continue
   const low=.26*soft[j]+.61*soft[j+1]+.13*soft[j+2]
   const v=.26*raw[j]+.61*raw[j+1]+.13*raw[j+2]
   const detail=xo((v+28)/(low+28),.42,1.38)
   const tone=roman?(.61+.39*mn(23,95,low)):(.65+.36*mn(36,152,low))
   for(let k=0;k<3;k++){
    const val=base.data[j+k],tint=roman?[.97,.96,1.024]:[1,.972,.97]
    const shaded=255*detail*tone*tint[k]
    base.data[j+k]=Ln(val,Math.min(255,shaded),mask*(roman?.75:.67))
   }
  }
  ctx.putImageData(base,0,0)
  material.map.needsUpdate=true
 }
 im.src=new URL('../discesa/'+role+'2.webp', import.meta.url)
}

// Le tinte e le proporzioni riprendono i costumi della passeggiata.
const wardrobe={
 boy:[
  [1,'boy',1.24,0x734d36,0x394553,0xc78e60,0x5a3824,0xd7946c],
  [2,'boy',1.19,0x354a41,0x624434,0xb7a074,0x85522e,0xdf9f79]],
 girl:[
  [3,'girl',1.27,0x984630,0x456169,0xce9966,0x492c20,0xe8ab84],
  [2,'girl',1.19,0x65714a,0x904035,0xd4ac7c,0x75442a,0xdd9a79]],
 young:[
  [14,'man',1.75,0x263748,0x514339,0xd19c56,0x674027,0xd99d7c],
  [15,'man',1.69,0x594334,0x363839,0x7d8981,0x352117,0xba8261]],
 woman:[
  [11,'woman',1.63,0x932838,0x923943,0xe8b573,0x3e231d,0xe5a885],
  [12,'woman',1.58,0x275666,0x346573,0xb79159,0x784747,0xeebc91]],
 old:[
  [5,'elder',1.575,0x3f453f,0x584431,0xc4ac88,0xbdada0,0xd7a587],
  [6,'elder',1.625,0x594044,0x363c47,0x978374,0x978477,0xc68d70]],
 silvia:[[4,'silvia',1.617,0x345869,0x6a3636,0xb17444,0x3e251f,0xe8a883]],
 craft:[[7,'man',1.734,0x453729,0x3e3a37,0x79543b,0x473529,0xc48c65]],
 farmer:[
  [7,'man',1.7,0x4a3830,0x5b4840,0x825736,0x5b412e,0xc48c65],
  [9,'man',1.7,0x44574c,0x443934,0x675e4a,0x352620,0xb9815f]],
 bruto:[[9,'man',1.774,0x602426,0x6e2b26,0x815038,0x36211b,0xcb8968]],
 saffo:[[11,'woman',1.624,0x593247,0xdcc49d,0xa97832,0x382019,0xe3a780]]
}
const counts=Object.create(null),{sin,cos,PI,atan2,acos}=Math
// Doppio passo con piede di appoggio e gamba libera. Il ginocchio
// è determinato dalla distanza fra l’anca e il punto di contatto.
function stride(p,key,t,len,speed,sign,dress){
 const a=xo((t-.557)/.443),reach=len*.5*.557
 const z=(t<.557?reach-len*t:-reach*cos(PI*a)-.039*sin(2*PI*a))*speed
 const toe=sin(PI*a)*(.113+.199*cos(a*PI))*speed
 const lift=sin(PI*a)*(dress?.047:.065)*(.91+.3*cos(a*PI))*speed
 const y=.787+p.drop-lift
 const knee=acos(xo((y*y+z*z-.391**2-.396**2)/(2*.391*.396),-.99,.9999))
 const thigh=atan2(-z,y)-atan2(.396*sin(knee),.391+.396*cos(knee))
 p['leg'+key]=[dress?Math.max(-.424,thigh):thigh,0,sign*.018]
 p['knee'+key]=knee
 p['foot'+key]=toe-thigh-knee
}
return function figure(role='young',distant=false) {
 const list=wardrobe[role]||wardrobe.young,index=counts[role]||0
 counts[role]=index+1
 const [id,kind,height,coat,skirt,accent,hair,skin]=list[index%list.length]
 const old=role==='old',child=role==='boy'||role==='girl',silvia=role==='silvia'
 const roman=role==='bruto',sappho=role==='saffo',ancient=roman||sappho
 const female=kind!=='man'&&kind!=='boy',craft=role==='craft',farmer=role==='farmer'
 const actor=zr({role,id,low:distant&&!ancient,kind,height,coat,skirt,accent,hair,skin,gripL:sappho||roman},true)
 const root=new T.Group(), flags=root.userData
 root.add(actor.root)
 root.name=role
 root.traverse(obj=>{obj.userData.dynamic=true;obj.castShadow=false;obj.receiveShadow=true})
 flags.walk=0;flags.talk=0
 let phase=.17*(id%5),voice=0
 flags.update=(elapsed,dt=.016)=>{
  const walk=old?0:xo(flags.walk||0),talk=xo(flags.talk||flags.speak||0)
  const t=elapsed+id*.736+index*.438, k=height/1.7
  voice+=(talk-voice)*(1-Math.exp(-dt*22))
  phase=(phase+dt*(child?1.65:1.01)*(.35+.65*walk))%1
  const b=phase*PI*2, syllable=.52+.27*sin(t*24)+.19*sin(t*35)
  const side=index%2?-1:1
  const p={
   sit:old?1:0,
   talk:voice*syllable,
   smile:ancient?0:child?.57:old?.22+.3*voice:silvia?.25:.168,
   yaw:sin(t*.47)*.087+.036*sin(t*1.56)+voice*.048*sin(t*2.13),
   pitch:.021*sin(t*.87)+.012*cos(t*2)-.039*voice*sin(t*3.73),
   tilt:.026*sin(t*.97)+.021*voice*side,
   lean:.013*sin(t*1.52)+(child?.115:.031)*walk,
   twist:.033*sin(t*.69)-.078*cos(b+.07)*walk,
   sway:.013*cos(t*.92)-.024*sin(b)*walk,
   drop:old?0:-.004-(.011+.026*(.5+.5*cos(b*2-.36)))*walk
  }
  p.hip=p.drop*k
  for(const sign of [-1,1]) {
   const key=sign>0?'L':'R'
   if(!old)stride(p,key,(phase+(sign>0?0:.5))%1,child?1.03:female?.92:1.055,walk,sign,female&&!child)
   const swing=sign*walk*cos(b+.17)
   const wave=(sign===side?.73:.13)*voice*(.7+.3*sin(t*2.31))
   p['arm'+key]=[.038+(child?.458:female?.148:.24)*swing-.21*wave,-sign*(.086+.46*wave),sign*((female?.159:.119)+wave*.153+.018*sin(t*1.37))]
   p['elbow'+key]=.21+.019*cos(1.1*t)+wave*.921-(child?.18:.072)*swing+(child?.86:0)*walk
  }
  if(role==='girl'&&walk>0&&walk<.5){
    // Il salto della campana è scandito dall’altezza rispetto al selciato.
    const hop=xo(root.position.y/.138),landing=1-hop
    p.armL=[-.16,.03,.42+.72*hop];p.armR=[.12,.02,-.44-.61*hop]
    p.elbowL=.38;p.elbowR=.51
    p.legL=[-.185-.27*hop,.022,.07];p.kneeL=.358+.79*hop;p.footL=-.172-.17*hop
    p.legR=[-.225+.243*hop,-.066,-.08];p.kneeR=.446-.268*hop;p.footR=-.221+.296*hop
    p.lean=.106+.07*landing;p.hip=-.014*landing;p.pitch=.215
    p.sway=.047*Math.cos(4.46*elapsed)
  }
  if(old){
    p.lean+=.144;p.pitch-=.105
    p.armL=[-.16,-.45,.095];p.armR=[-.213,.39,-.063]
    p.elbowL=1.148+.054*sin(t);p.elbowR=.948+.61*voice*(.78+.22*sin(t*2.3))
    p.tilt-=.057*side
  }
  if(silvia){
    p.lean+=.102;p.pitch+=.151-.146*voice;p.twist+=.041*cos(.77*t)
    p.armL=[-.351,-.198,.098];p.armR=[-.246,.505,-.071]
    p.elbowL=.907+.039*sin(t);p.elbowR=1.121+.087*sin(t*1.53)
  }
  if(craft) {
    p.lean+=.158;p.pitch+=.218
    p.armL=[-.23,-.25,.026];p.armR=[-.195,.178,-.05]
    p.elbowL=.93;p.elbowR=.879+.325*Math.max(0,cos(t*4.568))**2
  }
  if(roman) {
    p.lean+=.083;p.pitch+=.047-.134*voice;p.twist-=.059
    p.armL=[.659,-.142,.21];p.elbowL=1.921
    p.armR=[.078-.552*voice,.297,-.134-.169*voice];p.elbowR=.194+voice*(.933+.111*sin(t*2))
  }
  if(sappho) {
    p.pitch+=.036-.163*voice;p.lean+=.012
    p.armL=[-.401,-.191,.216];p.elbowL=1.432
    p.armR=[-.549,.541,-.105];p.elbowR=.838+.039*sin(t*1.72)
  }
  for(const sign of [-1,1]){
    const key=sign>0?'L':'R',reach=xo(flags['reach'+key]||0)
    if(!reach)continue
    p['arm'+key]=p['arm'+key].map((a,i)=>Ln(a,[-.736,0,.008*sign][i],reach))
    p['elbow'+key]=Ln(p['elbow'+key],.779,reach)
    p.lean*=1-reach;p.twist*=1-reach;p.sway*=1-reach
  }
  actor.pose(elapsed,p)
 }
 flags.update(0,.016)
 return root
}

}
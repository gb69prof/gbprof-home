(()=>{var mf=0,Iu=1,gf=2;var Ho=1,_l=2,Vi=3,Ii=0,bn=1,ht=2,or=0,Vr=1,Ar=2,Pu=3,Lu=4,xf=5,Mr=100,_f=101,vf=102,yf=103,bf=104,Mf=200,Sf=201,wf=202,Tf=203,qa=204,Ya=205,Af=206,Ef=207,Cf=208,Rf=209,If=210,Pf=211,Lf=212,Df=213,Uf=214,vl=0,yl=1,bl=2,Gr=3,Ml=4,Sl=5,wl=6,Tl=7,Al=0,Nf=1,Ff=2,ar=0,Bf=1,Of=2,zf=3,kf=4,Vf=5,El=6,Gf=7,yu="attached",Hf="detached",Du=300,jr=301,Qr=302,Cl=303,Rl=304,Wo=306,hn=1e3,br=1001,Za=1002,ni=1003,Wf=1004;var Xo=1005;var Gn=1006,Il=1007;var Gi=1008;var hi=1009,Uu=1010,Nu=1011,Xs=1012,Pl=1013,Er=1014,yi=1015,Cr=1016,Ll=1017,Dl=1018,qs=1020,Fu=35902,Bu=35899,Ou=1021,zu=1022,Wn=1023,Us=1026,Ys=1027,Ul=1028,Nl=1029,ku=1030,Fl=1031;var Bl=1033,qo=33776,Yo=33777,Zo=33778,Jo=33779,Ol=35840,zl=35841,kl=35842,Vl=35843,Gl=36196,Hl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,$l=37813,Kl=37814,jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,rc=37821,sc=36492,oc=36494,ac=36495,lc=36283,cc=36284,uc=36285,hc=36286;var So=2300,Ja=2301,Xa=2302,bu=2400,Mu=2401,Su=2402;var Xf=3200,Rr=3201;var fc=0,qf=1,Rn="",kt="srgb",Hr="srgb-linear",wo="linear",Gt="srgb";var kr=7680;var wu=519,Yf=512,Zf=513,Jf=514,Vu=515,$f=516,Kf=517,jf=518,Qf=519,Tu=35044;var Gu="300 es",Ri=2e3,To=2001;var ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,$a=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Rp(i,e){return(i%e+e)%e}function Wc(i,e,t){return(1-t)*i+t*e}function po(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],p=s[o+0],f=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==p||c!==f||d!==g){let m=1-a,h=l*p+c*f+d*g+u*y,w=h>=0?1:-1,A=1-h*h;if(A>Number.EPSILON){let S=Math.sqrt(A),C=Math.atan2(S,h*w);m=Math.sin(m*C)/S,a=Math.sin(a*C)/S}let x=a*w;if(l=l*m+p*x,c=c*m+f*x,d=d*m+g*x,u=u*m+y*x,m===1-a){let S=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=S,c*=S,d*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[o],p=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+d*u+l*f-c*p,e[t+1]=l*g+d*p+c*u-a*f,e[t+2]=c*g+d*f+a*p-l*u,e[t+3]=d*g-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(r/2),u=a(s/2),p=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*d*u+c*f*g,this._y=c*f*u-p*d*g,this._z=c*d*g+p*f*u,this._w=c*d*u-p*f*g;break;case"YXZ":this._x=p*d*u+c*f*g,this._y=c*f*u-p*d*g,this._z=c*d*g-p*f*u,this._w=c*d*u+p*f*g;break;case"ZXY":this._x=p*d*u-c*f*g,this._y=c*f*u+p*d*g,this._z=c*d*g+p*f*u,this._w=c*d*u-p*f*g;break;case"ZYX":this._x=p*d*u-c*f*g,this._y=c*f*u+p*d*g,this._z=c*d*g-p*f*u,this._w=c*d*u+p*f*g;break;case"YZX":this._x=p*d*u+c*f*g,this._y=c*f*u+p*d*g,this._z=c*d*g-p*f*u,this._w=c*d*u-p*f*g;break;case"XZY":this._x=p*d*u-c*f*g,this._y=c*f*u-p*d*g,this._z=c*d*g+p*f*u,this._w=c*d*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-r*a,this._w=o*d-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,p=Math.sin(t*d)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pe=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),d=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new pe,Fh=new ln,pt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],p=n[2],f=n[5],g=n[8],y=r[0],m=r[3],h=r[6],w=r[1],A=r[4],x=r[7],S=r[2],C=r[5],D=r[8];return s[0]=o*y+a*w+l*S,s[3]=o*m+a*A+l*C,s[6]=o*h+a*x+l*D,s[1]=c*y+d*w+u*S,s[4]=c*m+d*A+u*C,s[7]=c*h+d*x+u*D,s[2]=p*y+f*w+g*S,s[5]=p*m+f*A+g*C,s[8]=p*h+f*x+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*s*d+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,p=a*l-d*s,f=c*s-o*l,g=t*u+n*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(r*c-d*n)*y,e[2]=(a*n-r*o)*y,e[3]=p*y,e[4]=(d*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new pt;function Hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=Ao("canvas");return i.style.display="block",i}var Bh={};function Ns(i){i in Bh||(Bh[i]=!0,console.warn(i))}function td(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Oh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Gt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rn?wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var Ut=Ip();function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Ao("canvas")),ys.width=e.width,ys.height=e.height;let r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(nr(t[n]/255)*255):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Yc(r[o].image)):s.push(Yc(r[o]))}else s=Yc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,Zc=new pe,Nn=class i extends ir{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=br,r=br,s=Gn,o=Gi,a=Wn,l=hi,c=i.DEFAULT_ANISOTROPY,d=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Zs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Du;Nn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],p=l[1],f=l[5],g=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(d-p)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,x=(f+1)/2,S=(h+1)/2,C=(d+p)/4,D=(u+y)/4,G=(g+m)/4;return A>x&&A>S?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=C/n,s=D/n):x>S?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=C/r,s=G/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=D/s,r=G/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(p-d)*(p-d));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-y)/w,this.z=(p-d)/w,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends ir{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Nn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(e=new pe(1/0,1/0,1/0),t=new pe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),ba.subVectors(this.max,mo),bs.subVectors(e.a,mo),Ms.subVectors(e.b,mo),Ss.subVectors(e.c,mo),pr.subVectors(Ms,bs),mr.subVectors(Ss,Ms),Fr.subVectors(bs,Ss);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Fr.z,Fr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Fr.z,0,-Fr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Fr.y,Fr.x,0];return!Jc(t,bs,Ms,Ss,ba)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,bs,Ms,Ss,ba))?!1:(Ma.crossVectors(pr,mr),t=[Ma.x,Ma.y,Ma.z],Jc(t,bs,Ms,Ss,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new pe,new pe,new pe,new pe,new pe,new pe,new pe,new pe],Ai=new pe,ya=new Pi,bs=new pe,Ms=new pe,Ss=new pe,pr=new pe,mr=new pe,Fr=new pe,mo=new pe,ba=new pe,Ma=new pe,Br=new pe;function Jc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Br.fromArray(i,s);let a=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=t.dot(Br),d=n.dot(Br);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Dp=new Pi,go=new pe,$c=new pe,ii=class{constructor(e=new pe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(go,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add($c)),this.expandByPoint(go.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new pe,Kc=new pe,Sa=new pe,gr=new pe,jc=new pe,wa=new pe,Qc=new pe,Wr=class{constructor(e=new pe,t=new pe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Kc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Kc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=gr.dot(this.direction),l=-gr.dot(Sa),c=gr.lengthSq(),d=Math.abs(1-o*o),u,p,f,g;if(d>0)if(u=o*l-a,p=o*a-l,g=s*d,u>=0)if(p>=-g)if(p<=g){let y=1/d;u*=y,p*=y,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Kc).addScaledVector(Sa,p),f}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),r=ji.dot(ji)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),d>=0?(s=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,r,s){jc.subVectors(t,e),wa.subVectors(n,e),Qc.crossVectors(jc,wa);let o=this.direction.dot(Qc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,e);let l=a*this.direction.dot(wa.crossVectors(gr,wa));if(l<0)return null;let c=a*this.direction.dot(jc.cross(gr));if(c<0||l+c>o)return null;let d=-a*gr.dot(Qc);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,r,s,o,a,l,c,d,u,p,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,d,u,p,f,g,y,m)}set(e,t,n,r,s,o,a,l,c,d,u,p,f,g,y,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=p,h[3]=f,h[7]=g,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*d,f=o*u,g=a*d,y=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*d,f=l*u,g=c*d,y=c*u;t[0]=p+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*d,f=l*u,g=c*d,y=c*u;t[0]=p-y*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*d,f=o*u,g=a*d,y=a*u;t[0]=l*d,t[4]=g*c-f,t[8]=p*c+y,t[1]=l*u,t[5]=y*c+p,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*d,t[4]=y-p*u,t[8]=g*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+g,t[10]=p-y*u}else if(e.order==="XZY"){let p=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=p*u+y,t[5]=o*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*d,t[10]=y*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Np)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),xr.crossVectors(n,ai),xr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),xr.crossVectors(n,ai)),xr.normalize(),Ta.crossVectors(ai,xr),r[0]=xr.x,r[4]=Ta.x,r[8]=ai.x,r[1]=xr.y,r[5]=Ta.y,r[9]=ai.y,r[2]=xr.z,r[6]=Ta.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],p=n[9],f=n[13],g=n[2],y=n[6],m=n[10],h=n[14],w=n[3],A=n[7],x=n[11],S=n[15],C=r[0],D=r[4],G=r[8],R=r[12],_=r[1],P=r[5],N=r[9],q=r[13],H=r[2],K=r[6],L=r[10],le=r[14],ne=r[3],_e=r[7],xe=r[11],Te=r[15];return s[0]=o*C+a*_+l*H+c*ne,s[4]=o*D+a*P+l*K+c*_e,s[8]=o*G+a*N+l*L+c*xe,s[12]=o*R+a*q+l*le+c*Te,s[1]=d*C+u*_+p*H+f*ne,s[5]=d*D+u*P+p*K+f*_e,s[9]=d*G+u*N+p*L+f*xe,s[13]=d*R+u*q+p*le+f*Te,s[2]=g*C+y*_+m*H+h*ne,s[6]=g*D+y*P+m*K+h*_e,s[10]=g*G+y*N+m*L+h*xe,s[14]=g*R+y*q+m*le+h*Te,s[3]=w*C+A*_+x*H+S*ne,s[7]=w*D+A*P+x*K+S*_e,s[11]=w*G+A*N+x*L+S*xe,s[15]=w*R+A*q+x*le+S*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],p=e[10],f=e[14],g=e[3],y=e[7],m=e[11],h=e[15];return g*(+s*l*u-r*c*u-s*a*p+n*c*p+r*a*f-n*l*f)+y*(+t*l*f-t*c*p+s*o*p-r*o*f+r*c*d-s*l*d)+m*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*d-n*c*d)+h*(-r*a*d-t*l*u+t*a*p+r*o*u-n*o*p+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],p=e[10],f=e[11],g=e[12],y=e[13],m=e[14],h=e[15],w=u*m*c-y*p*c+y*l*f-a*m*f-u*l*h+a*p*h,A=g*p*c-d*m*c-g*l*f+o*m*f+d*l*h-o*p*h,x=d*y*c-g*u*c+g*a*f-o*y*f-d*a*h+o*u*h,S=g*u*l-d*y*l-g*a*p+o*y*p+d*a*m-o*u*m,C=t*w+n*A+r*x+s*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=w*D,e[1]=(y*p*s-u*m*s-y*r*f+n*m*f+u*r*h-n*p*h)*D,e[2]=(a*m*s-y*l*s+y*r*c-n*m*c-a*r*h+n*l*h)*D,e[3]=(u*l*s-a*p*s-u*r*c+n*p*c+a*r*f-n*l*f)*D,e[4]=A*D,e[5]=(d*m*s-g*p*s+g*r*f-t*m*f-d*r*h+t*p*h)*D,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*D,e[7]=(o*p*s-d*l*s+d*r*c-t*p*c-o*r*f+t*l*f)*D,e[8]=x*D,e[9]=(g*u*s-d*y*s-g*n*f+t*y*f+d*n*h-t*u*h)*D,e[10]=(o*y*s-g*a*s+g*n*c-t*y*c-o*n*h+t*a*h)*D,e[11]=(d*a*s-o*u*s-d*n*c+t*u*c+o*n*f-t*a*f)*D,e[12]=S*D,e[13]=(d*y*r-g*u*r+g*n*p-t*y*p-d*n*m+t*u*m)*D,e[14]=(g*a*r-o*y*r-g*n*l+t*y*l+o*n*m-t*a*m)*D,e[15]=(o*u*r-d*a*r+d*n*l-t*u*l-o*n*p+t*a*p)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+n,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,p=s*c,f=s*d,g=s*u,y=o*d,m=o*u,h=a*u,w=l*c,A=l*d,x=l*u,S=n.x,C=n.y,D=n.z;return r[0]=(1-(y+h))*S,r[1]=(f+x)*S,r[2]=(g-A)*S,r[3]=0,r[4]=(f-x)*C,r[5]=(1-(p+h))*C,r[6]=(m+w)*C,r[7]=0,r[8]=(g+A)*D,r[9]=(m-w)*D,r[10]=(1-(p+y))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ws.set(r[0],r[1],r[2]).length(),o=ws.set(r[4],r[5],r[6]).length(),a=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);let c=1/s,d=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=d,Ei.elements[5]*=d,Ei.elements[6]*=d,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ri,l=!1){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===Ri)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===To)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ri,l=!1){let c=this.elements,d=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===Ri)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===To)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new pe,Ei=new lt,Up=new pe(0,0,0),Np=new pe(1,1,1),xr=new pe,Ta=new pe,ai=new pe,kh=new lt,Vh=new ln,fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,Gh=new pe,Ts=new ln,Qi=new lt,Aa=new pe,xo=new pe,Bp=new pe,Op=new ln,Hh=new pe(1,0,0),Wh=new pe(0,1,0),Xh=new pe(0,0,1),qh={type:"added"},zp={type:"removed"},As={type:"childadded",child:null},eu={type:"childremoved",child:null},pn=class i extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new pe,t=new fn,n=new ln,r=new pe(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new pt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(xo,Aa,this.up):Qi.lookAt(Aa,xo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zp),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new pe(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new pe,er=new pe,tu=new pe,tr=new pe,Es=new pe,Cs=new pe,Yh=new pe,nu=new pe,iu=new pe,ru=new pe,su=new Ot,ou=new Ot,au=new Ot,yr=class i{constructor(e=new pe,t=new pe,n=new pe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ci.subVectors(r,t),er.subVectors(n,t),tu.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(er),l=Ci.dot(tu),c=er.dot(er),d=er.dot(tu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(c*l-a*d)*p,g=(o*d-a*l)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(a,tr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return su.setScalar(0),ou.setScalar(0),au.setScalar(0),su.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,n),au.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(su,s.x),o.addScaledVector(ou,s.y),o.addScaledVector(au,s.z),o}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),er.subVectors(e,t),Ci.cross(er).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Ci.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Es.subVectors(r,n),Cs.subVectors(s,n),nu.subVectors(e,n);let l=Es.dot(nu),c=Cs.dot(nu);if(l<=0&&c<=0)return t.copy(n);iu.subVectors(e,r);let d=Es.dot(iu),u=Cs.dot(iu);if(d>=0&&u<=d)return t.copy(r);let p=l*u-d*c;if(p<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Es,o);ru.subVectors(e,s);let f=Es.dot(ru),g=Cs.dot(ru);if(g>=0&&f<=g)return t.copy(s);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Cs,a);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return Yh.subVectors(s,r),a=(u-d)/(u-d+(f-g)),t.copy(r).addScaledVector(Yh,a);let h=1/(m+y+p);return o=y*h,a=p*h,t.copy(n).addScaledVector(Es,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ut.workingColorSpace){if(e=Rp(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=lu(o,s,e+1/3),this.g=lu(o,s,e),this.b=lu(o,s,e-1/3)}return Ut.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ut.workingToColorSpace(On.copy(this),e),Math.round(Et(On.r*255,0,255))*65536+Math.round(Et(On.g*255,0,255))*256+Math.round(Et(On.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(On.copy(this),t);let n=On.r,r=On.g,s=On.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=kt){Ut.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,r=On.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Ea);let n=Wc(_r.h,Ea.h,t),r=Wc(_r.s,Ea.s,t),s=Wc(_r.l,Ea.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ve;Ve.NAMES=nd;var kp=0,Li=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Vr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==Mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vn=new pe,Ca=new Ke,Vp=0,an=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=po(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ti(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=po(t,this.array)),t}setX(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=po(t,this.array)),t}setY(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=po(t,this.array)),t}setW(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),n=ti(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),n=ti(n,this.array),r=ti(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),n=ti(n,this.array),r=ti(r,this.array),s=ti(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}};var Xr=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gp=0,xi=new lt,cu=new pn,Rs=new pe,li=new Pi,_o=new Pi,An=new pe,it=class i extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hu(e)?Ro:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pe(-1/0,-1/0,-1/0),new pe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];li.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pe,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(li.min,_o.min),li.expandByPoint(An),An.addVectors(li.max,_o.max),li.expandByPoint(An)):(li.expandByPoint(_o.min),li.expandByPoint(_o.max))}li.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)An.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(An));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)An.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),An.add(Rs)),r=Math.max(r,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let G=0;G<n.count;G++)a[G]=new pe,l[G]=new pe;let c=new pe,d=new pe,u=new pe,p=new Ke,f=new Ke,g=new Ke,y=new pe,m=new pe;function h(G,R,_){c.fromBufferAttribute(n,G),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),p.fromBufferAttribute(s,G),f.fromBufferAttribute(s,R),g.fromBufferAttribute(s,_),d.sub(c),u.sub(c),f.sub(p),g.sub(p);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(P),a[G].add(y),a[R].add(y),a[_].add(y),l[G].add(m),l[R].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let G=0,R=w.length;G<R;++G){let _=w[G],P=_.start,N=_.count;for(let q=P,H=P+N;q<H;q+=3)h(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let A=new pe,x=new pe,S=new pe,C=new pe;function D(G){S.fromBufferAttribute(r,G),C.copy(S);let R=a[G];A.copy(R),A.sub(S.multiplyScalar(S.dot(R))).normalize(),x.crossVectors(C,R);let P=x.dot(l[G])<0?-1:1;o.setXYZW(G,A.x,A.y,A.z,P)}for(let G=0,R=w.length;G<R;++G){let _=w[G],P=_.start,N=_.count;for(let q=P,H=P+N;q<H;q+=3)D(e.getX(q+0)),D(e.getX(q+1)),D(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new pe,s=new pe,o=new pe,a=new pe,l=new pe,c=new pe,d=new pe,u=new pe;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,p=new c.constructor(l.length*d),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*d;for(let h=0;h<d;h++)p[g++]=c[f++]}return new an(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let p=c[d],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let p=0,f=u.length;p<f;p++)d.push(u[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new lt,Or=new Wr,Ra=new ii,Jh=new pe,Ia=new pe,Pa=new pe,La=new pe,uu=new pe,Da=new pe,$h=new pe,Ua=new pe,nt=class extends pn{constructor(e=new it,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Da.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(uu.fromBufferAttribute(u,e),o?Da.addScaledVector(uu,d):Da.addScaledVector(uu.sub(t),d))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Or.copy(e.ray).recast(e.near),!(Ra.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Ra,Jh)===null||Or.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],h=o[m.materialIndex],w=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=w,S=A;x<S;x+=3){let C=a.getX(x),D=a.getX(x+1),G=a.getX(x+2);r=Na(this,h,e,n,c,d,u,C,D,G),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,h=y;m<h;m+=3){let w=a.getX(m),A=a.getX(m+1),x=a.getX(m+2);r=Na(this,o,e,n,c,d,u,w,A,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],h=o[m.materialIndex],w=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=w,S=A;x<S;x+=3){let C=x,D=x+1,G=x+2;r=Na(this,h,e,n,c,d,u,C,D,G),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,h=y;m<h;m+=3){let w=m,A=m+1,x=m+2;r=Na(this,o,e,n,c,d,u,w,A,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hp(i,e,t,n,r,s,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ii,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Pa),i.getVertexPosition(c,La);let d=Hp(i,e,t,n,Ia,Pa,La,$h);if(d){let u=new pe;yr.getBarycoord($h,Ia,Pa,La,u),r&&(d.uv=yr.getInterpolatedAttribute(r,a,l,c,u,new Ke)),s&&(d.uv1=yr.getInterpolatedAttribute(s,a,l,c,u,new Ke)),o&&(d.normal=yr.getInterpolatedAttribute(o,a,l,c,u,new pe),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new pe,materialIndex:0};yr.getNormal(Ia,Pa,La,p.normal),d.face=p,d.barycoord=u}return d}var tn=class i extends it{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function g(y,m,h,w,A,x,S,C,D,G,R){let _=x/D,P=S/G,N=x/2,q=S/2,H=C/2,K=D+1,L=G+1,le=0,ne=0,_e=new pe;for(let xe=0;xe<L;xe++){let Te=xe*P-q;for(let se=0;se<K;se++){let me=se*_-N;_e[y]=me*w,_e[m]=Te*A,_e[h]=H,c.push(_e.x,_e.y,_e.z),_e[y]=0,_e[m]=0,_e[h]=C>0?1:-1,d.push(_e.x,_e.y,_e.z),u.push(se/D),u.push(1-xe/G),le+=1}}for(let xe=0;xe<G;xe++)for(let Te=0;Te<D;Te++){let se=p+Te+K*xe,me=p+Te+K*(xe+1),de=p+(Te+1)+K*(xe+1),$=p+(Te+1)+K*xe;l.push(se,me,$),l.push(me,de,$),ne+=6}a.addGroup(f,ne,R),f+=ne,p+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let r in n)e[r]=n[r]}return e}function Wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var id={clone:es,merge:zn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Io=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new pe,Kh=new Ke,jh=new Ke,Un=class extends Io{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ps=1,el=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(Is,Ps,e,t);r.layers=this.layers,this.add(r);let s=new Un(Is,Ps,e,t);s.layers=this.layers,this.add(s);let o=new Un(Is,Ps,e,t);o.layers=this.layers,this.add(o);let a=new Un(Is,Ps,e,t);a.layers=this.layers,this.add(a);let l=new Un(Is,Ps,e,t);l.layers=this.layers,this.add(l);let c=new Un(Is,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends Nn{constructor(e=[],t=jr,n,r,s,o,a,l,c,d){super(e,t,n,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tn(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:or});s.uniforms.tEquirect.value=t;let o=new nt(r,s),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Gn),new el(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Nt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qh=new pe,ef=new Ot,tf=new Ot,Zp=new pe,nf=new lt,Fa=new pe,hu=new ii,rf=new lt,fu=new Wr,Do=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hu.copy(this.boundingSphere),hu.applyMatrix4(r),e.ray.intersectsSphere(hu)!==!1&&(rf.copy(r).invert(),fu.copy(e.ray).applyMatrix4(rf),!(this.boundingBox!==null&&fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ef.fromBufferAttribute(r.attributes.skinIndex,e),tf.fromBufferAttribute(r.attributes.skinWeight,e),Qh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=tf.getComponent(s);if(o!==0){let a=ef.getComponent(s);nf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Zp.copy(Qh).applyMatrix4(nf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zs=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},rr=class extends Nn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=ni,d=ni,u,p){super(null,o,a,l,c,d,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sf=new lt,Jp=new lt,Uo=class i{constructor(e=[],t=[]){this.uuid=Zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Jp;sf.multiplyMatrices(a,t[s]),sf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rr(t,e,e,Wn,yi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new zs),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ks=class extends an{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new lt,of=new lt,Ba=[],af=new Pi,$p=new lt,vo=new nt,yo=new ii,qr=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),af.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),yo.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),of.multiplyMatrices(n,Ls),vo.matrixWorld=of,vo.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let l=Ba[o];l.instanceId=s,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(r*this.count),r,this.count,Ul,yi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new pe,Kp=new pe,jp=new pt,zi=class{constructor(e=new pe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=du.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(du),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jp.getNormalMatrix(e),r=this.coplanarPoint(du).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new ii,Qp=new Ke(.5,.5),Oa=new pe,Vs=class{constructor(e=new zi,t=new zi,n=new zi,r=new zi,s=new zi,o=new zi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],d=s[4],u=s[5],p=s[6],f=s[7],g=s[8],y=s[9],m=s[10],h=s[11],w=s[12],A=s[13],x=s[14],S=s[15];if(r[0].setComponents(c-o,f-d,h-g,S-w).normalize(),r[1].setComponents(c+o,f+d,h+g,S+w).normalize(),r[2].setComponents(c+a,f+u,h+y,S+A).normalize(),r[3].setComponents(c-a,f-u,h-y,S-A).normalize(),n)r[4].setComponents(l,p,m,x).normalize(),r[5].setComponents(c-l,f-p,h-m,S-x).normalize();else if(r[4].setComponents(c-l,f-p,h-m,S-x).normalize(),t===Ri)r[5].setComponents(c+l,f+p,h+m,S+x).normalize();else if(t===To)r[5].setComponents(l,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=Qp.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Oa.x=r.normal.x>0?e.max.x:e.min.x,Oa.y=r.normal.y>0?e.max.y:e.min.y,Oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new pe,il=new pe,lf=new lt,bo=new Wr,za=new ii,pu=new pe,cf=new pe,No=class extends pn{constructor(e=new it,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)nl.fromBufferAttribute(t,r-1),il.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=nl.distanceTo(il);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),za.radius+=s,e.ray.intersectsSphere(za)===!1)return;lf.copy(r).invert(),bo.copy(e.ray).applyMatrix4(lf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let h=d.getX(y),w=d.getX(y+1),A=ka(this,e,bo,l,h,w,y);A&&t.push(A)}if(this.isLineLoop){let y=d.getX(g-1),m=d.getX(f),h=ka(this,e,bo,l,y,m,g-1);h&&t.push(h)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let h=ka(this,e,bo,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=ka(this,e,bo,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ka(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(nl.fromBufferAttribute(a,r),il.fromBufferAttribute(a,s),t.distanceSqToSegment(nl,il,pu,cf)>n)return;pu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pu);if(!(c<e.near||c>e.far))return{distance:c,point:cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var rl=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uf=new lt,Au=new Wr,Va=new ii,Ga=new pe,Yr=class extends pn{constructor(e=new it,t=new rl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Va.radius+=s,e.ray.intersectsSphere(Va)===!1)return;uf.copy(r).invert(),Au.copy(e.ray).applyMatrix4(uf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,y=f;g<y;g++){let m=c.getX(g);Ga.fromBufferAttribute(u,m),hf(Ga,m,l,r,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,y=f;g<y;g++)Ga.fromBufferAttribute(u,g),hf(Ga,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function hf(i,e,t,n,r,s,o){let a=Au.distanceSqToPoint(i);if(a<t){let l=new pe;Au.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends Nn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends Nn{constructor(e,t,n=Er,r,s,o,a=ni,l=ni,c,d=Us,u=1){if(d!==Us&&d!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bo=class i extends it{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new pe,d=new Ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wt=class i extends it{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],p=[],f=[],g=0,y=[],m=n/2,h=0;w(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(f,2));function w(){let x=new pe,S=new pe,C=0,D=(t-e)/n;for(let G=0;G<=s;G++){let R=[],_=G/s,P=_*(t-e)+e;for(let N=0;N<=r;N++){let q=N/r,H=q*l+a,K=Math.sin(H),L=Math.cos(H);S.x=P*K,S.y=-_*n+m,S.z=P*L,u.push(S.x,S.y,S.z),x.set(K,D,L).normalize(),p.push(x.x,x.y,x.z),f.push(q,1-_),R.push(g++)}y.push(R)}for(let G=0;G<r;G++)for(let R=0;R<s;R++){let _=y[R][G],P=y[R+1][G],N=y[R+1][G+1],q=y[R][G+1];(e>0||R!==0)&&(d.push(_,P,q),C+=3),(t>0||R!==s-1)&&(d.push(P,N,q),C+=3)}c.addGroup(h,C,0),h+=C}function A(x){let S=g,C=new Ke,D=new pe,G=0,R=x===!0?e:t,_=x===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*_,0),p.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=r;N++){let H=N/r*l+a,K=Math.cos(H),L=Math.sin(H);D.x=R*L,D.y=m*_,D.z=R*K,u.push(D.x,D.y,D.z),p.push(0,_,0),C.x=K*.5+.5,C.y=L*.5*_+.5,f.push(C.x,C.y),g++}for(let N=0;N<r;N++){let q=S+N,H=P+N;x===!0?d.push(H,H+1,q):d.push(H+1,H,q),G+=3}c.addGroup(h,G,x===!0?1:2),h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class i extends Wt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class i extends it{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),d(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let A=new pe,x=new pe,S=new pe;for(let C=0;C<t.length;C+=3)f(t[C+0],A),f(t[C+1],x),f(t[C+2],S),l(A,x,S,w)}function l(w,A,x,S){let C=S+1,D=[];for(let G=0;G<=C;G++){D[G]=[];let R=w.clone().lerp(x,G/C),_=A.clone().lerp(x,G/C),P=C-G;for(let N=0;N<=P;N++)N===0&&G===C?D[G][N]=R:D[G][N]=R.clone().lerp(_,N/P)}for(let G=0;G<C;G++)for(let R=0;R<2*(C-G)-1;R++){let _=Math.floor(R/2);R%2===0?(p(D[G][_+1]),p(D[G+1][_]),p(D[G][_])):(p(D[G][_+1]),p(D[G+1][_+1]),p(D[G+1][_]))}}function c(w){let A=new pe;for(let x=0;x<s.length;x+=3)A.x=s[x+0],A.y=s[x+1],A.z=s[x+2],A.normalize().multiplyScalar(w),s[x+0]=A.x,s[x+1]=A.y,s[x+2]=A.z}function d(){let w=new pe;for(let A=0;A<s.length;A+=3){w.x=s[A+0],w.y=s[A+1],w.z=s[A+2];let x=m(w)/2/Math.PI+.5,S=h(w)/Math.PI+.5;o.push(x,1-S)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let A=o[w+0],x=o[w+2],S=o[w+4],C=Math.max(A,x,S),D=Math.min(A,x,S);C>.9&&D<.1&&(A<.2&&(o[w+0]+=1),x<.2&&(o[w+2]+=1),S<.2&&(o[w+4]+=1))}}function p(w){s.push(w.x,w.y,w.z)}function f(w,A){let x=w*3;A.x=e[x+0],A.y=e[x+1],A.z=e[x+2]}function g(){let w=new pe,A=new pe,x=new pe,S=new pe,C=new Ke,D=new Ke,G=new Ke;for(let R=0,_=0;R<s.length;R+=9,_+=6){w.set(s[R+0],s[R+1],s[R+2]),A.set(s[R+3],s[R+4],s[R+5]),x.set(s[R+6],s[R+7],s[R+8]),C.set(o[_+0],o[_+1]),D.set(o[_+2],o[_+3]),G.set(o[_+4],o[_+5]),S.copy(w).add(A).add(x).divideScalar(3);let P=m(S);y(C,_+0,w,P),y(D,_+2,A,P),y(G,_+4,x,P)}}function y(w,A,x,S){S<0&&w.x===1&&(o[A]=w.x-1),x.x===0&&x.z===0&&(o[A]=S/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function h(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},zo=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var sl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let d=n[r],p=n[r+1]-d,f=(o-d)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ke:new pe);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new pe,r=[],s=[],o=[],a=new pe,l=new lt;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new pe)}s[0]=new pe,o[0]=new pe;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Et(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Et(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Xu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let p=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;p*=d,f*=d,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Ha=new pe,mu=new Xu,gu=new Xu,xu=new Xu,Jr=class extends sl{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new pe){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Ha.subVectors(r[0],r[1]).add(r[0]),c=Ha);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Ha.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(d),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),mu.initNonuniformCatmullRom(c.x,u.x,p.x,d.x,g,y,m),gu.initNonuniformCatmullRom(c.y,u.y,p.y,d.y,g,y,m),xu.initNonuniformCatmullRom(c.z,u.z,p.z,d.z,g,y,m)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(c.x,u.x,p.x,d.x,this.tension),gu.initCatmullRom(c.y,u.y,p.y,d.y,this.tension),xu.initCatmullRom(c.z,u.z,p.z,d.z,this.tension));return n.set(mu.calc(l),gu.calc(l),xu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var ri=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sr=class i extends it{constructor(e=[new Ke(0,-.5),new Ke(.5,0),new Ke(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new pe,p=new Ke,f=new pe,g=new pe,y=new pe,m=0,h=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,h=e[w+1].y-e[w].y,f.x=h*1,f.y=-m,f.z=h*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[w+1].x-e[w].x,h=e[w+1].y-e[w].y,f.x=h*1,f.y=-m,f.z=h*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let w=0;w<=t;w++){let A=n+w*d*r,x=Math.sin(A),S=Math.cos(A);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*x,u.y=e[C].y,u.z=e[C].x*S,o.push(u.x,u.y,u.z),p.x=w/t,p.y=C/(e.length-1),a.push(p.x,p.y);let D=l[3*C+0]*x,G=l[3*C+1],R=l[3*C+0]*S;c.push(D,G,R)}}for(let w=0;w<t;w++)for(let A=0;A<e.length-1;A++){let x=A+w*e.length,S=x,C=x+e.length,D=x+e.length+1,G=x+1;s.push(S,C,G),s.push(D,G,C)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},vi=class i extends Hs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},dn=class i extends it{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,d=l+1,u=e/a,p=t/l,f=[],g=[],y=[],m=[];for(let h=0;h<d;h++){let w=h*p-o;for(let A=0;A<c;A++){let x=A*u-s;g.push(x,-w,0),y.push(0,0,1),m.push(A/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){let A=w+c*h,x=w+c*(h+1),S=w+1+c*(h+1),C=w+1+c*h;f.push(A,x,C),f.push(x,S,C)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hn=class i extends it{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new pe,p=new pe,f=[],g=[],y=[],m=[];for(let h=0;h<=n;h++){let w=[],A=h/n,x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let C=S/t;u.x=-e*Math.cos(r+C*s)*Math.sin(o+A*a),u.y=e*Math.cos(o+A*a),u.z=e*Math.sin(r+C*s)*Math.sin(o+A*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),m.push(C+x,1-A),w.push(c++)}d.push(w)}for(let h=0;h<n;h++)for(let w=0;w<t;w++){let A=d[h][w+1],x=d[h][w],S=d[h+1][w],C=d[h+1][w+1];(h!==0||o>0)&&f.push(A,x,C),(h!==n-1||l<Math.PI)&&f.push(x,S,C)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends it{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new pe,u=new pe,p=new pe;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let y=g/r*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(u,d).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let y=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,h=(r+1)*(f-1)+g,w=(r+1)*f+g;o.push(y,m,w),o.push(m,h,w)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cn=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xt=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ki=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $r=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends $r{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:s=e,a=2*t-n;break;case Su:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,l=2*n-t;break;case Su:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,h=-p*m+2*p*y-p*g,w=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,A=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let S=0;S!==a;++S)s[S]=h*o[d+S]+w*o[c+S]+A*o[l+S]+x*o[u+S];return s}},ll=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(r-t),u=1-d;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*d;return s}},cl=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&e0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Xa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[p+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ja;var Sr=class extends ui{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=So;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};ul.prototype.ValueTypeName="color";var hl=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};hl.prototype.ValueTypeName="number";var fl=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)ln.slerpFlat(s,0,o,c-a,o,c,l);return s}},ko=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends ui{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=So;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rd=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vo=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_u=new lt,ff=new pe,df=new pe,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),_u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pf=new lt,Mo=new pe,vu=new pe,Eu=class extends gl{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new pe(1,0,0),new pe(-1,0,0),new pe(0,0,1),new pe(0,0,-1),new pe(0,1,0),new pe(0,-1,0)],this._cubeUps=[new pe(0,1,0),new pe(0,1,0),new pe(0,1,0),new pe(0,1,0),new pe(0,0,1),new pe(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mo),vu.copy(n.position),vu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vu),n.updateMatrixWorld(),r.makeTranslation(-Mo.x,-Mo.y,-Mo.z),pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pf,n.coordinateSystem,n.reversedDepth)}},Go=class extends Ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kr=class extends Io{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends gl{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xl=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qu="\\[\\]\\.:\\/",t0=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",n0="[^"+qu.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",Yu),r0=/(WCOD+)?/.source.replace("WCOD",n0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),a0=new RegExp("^"+i0+r0+s0+o0+"$"),l0=["material","materials","bones","map"],Ru=class{constructor(e,t,n){let r=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(e){let t=a0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);l0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Ru;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);function Zu(i,e,t,n){let r=c0(n);switch(t){case Ou:return i*e;case Ul:return i*e/r.components*r.byteLength;case Nl:return i*e/r.components*r.byteLength;case ku:return i*e*2/r.components*r.byteLength;case Fl:return i*e*2/r.components*r.byteLength;case zu:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Bl:return i*e*4/r.components*r.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case Vl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case kl:return Math.max(i,8)*Math.max(e,8)/2;case Gl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(i){switch(i){case hi:case Uu:return{byteLength:1,components:1};case Xs:case Nu:case Cr:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Er:case Pl:case yi:return{byteLength:4,components:1};case Fu:case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function g0(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,u[p]=y)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,I0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,P0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,k0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,V0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,G0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Am=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,t1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,S1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,w1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,P1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,N1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,B1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,V1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Z1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,St={alphahash_fragment:x0,alphahash_pars_fragment:_0,alphamap_fragment:v0,alphamap_pars_fragment:y0,alphatest_fragment:b0,alphatest_pars_fragment:M0,aomap_fragment:S0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:A0,begin_vertex:E0,beginnormal_vertex:C0,bsdfs:R0,iridescence_fragment:I0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:B0,color_pars_vertex:O0,color_vertex:z0,common:k0,cube_uv_reflection_fragment:V0,defaultnormal_vertex:G0,displacementmap_pars_vertex:H0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cm,envmap_vertex:Q0,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:rm,lightmap_pars_fragment:sm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:um,lights_toon_pars_fragment:hm,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:_m,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Im,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Bm,normal_vertex:Om,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Hm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:r1,skinnormal_vertex:s1,specularmap_fragment:o1,specularmap_pars_fragment:a1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:u1,transmission_pars_fragment:h1,uv_pars_fragment:f1,uv_pars_vertex:d1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:x1,backgroundCube_vert:_1,backgroundCube_frag:v1,cube_vert:y1,cube_frag:b1,depth_vert:M1,depth_frag:S1,distanceRGBA_vert:w1,distanceRGBA_frag:T1,equirect_vert:A1,equirect_frag:E1,linedashed_vert:C1,linedashed_frag:R1,meshbasic_vert:I1,meshbasic_frag:P1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:U1,meshmatcap_frag:N1,meshnormal_vert:F1,meshnormal_frag:B1,meshphong_vert:O1,meshphong_frag:z1,meshphysical_vert:k1,meshphysical_frag:V1,meshtoon_vert:G1,meshtoon_frag:H1,points_vert:W1,points_frag:X1,shadow_vert:q1,shadow_frag:Y1,sprite_vert:Z1,sprite_frag:J1},qe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Hi={basic:{uniforms:zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:zn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:zn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:zn([qe.points,qe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:zn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:zn([qe.common,qe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:zn([qe.sprite,qe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:zn([qe.common,qe.displacementmap,{referencePosition:{value:new pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:zn([qe.lights,qe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Hi.physical={uniforms:zn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var dc={r:0,b:0,g:0},ts=new fn,$1=new lt;function K1(i,e,t,n,r,s,o){let a=new Ve(0),l=s===!0?0:1,c,d,u=null,p=0,f=null;function g(A){let x=A.isScene===!0?A.background:null;return x&&x.isTexture&&(x=(A.backgroundBlurriness>0?t:e).get(x)),x}function y(A){let x=!1,S=g(A);S===null?h(a,l):S&&S.isColor&&(h(S,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,x){let S=g(x);S&&(S.isCubeTexture||S.mapping===Wo)?(d===void 0&&(d=new nt(new tn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:es(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,D,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(ts)),d.material.toneMapped=Ut.getTransfer(S.colorSpace)!==Gt,(u!==S||p!==S.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=S,p=S.version,f=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new nt(new dn(2,2),new yn({name:"BackgroundMaterial",uniforms:es(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(S.colorSpace)!==Gt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function h(A,x){A.getRGB(dc,Wu(i)),n.buffers.color.setClear(dc.r,dc.g,dc.b,x,o)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,x=1){a.set(A),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,h(a,l)},render:y,addToRenderList:m,dispose:w}}function j1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(_,P,N,q,H){let K=!1,L=u(q,N,P);s!==L&&(s=L,c(s.object)),K=f(_,q,N,H),K&&g(_,q,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(_,P,N,q),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,P,N){let q=N.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let K=H[P.id];K===void 0&&(K={},H[P.id]=K);let L=K[q];return L===void 0&&(L=p(l()),K[q]=L),L}function p(_){let P=[],N=[],q=[];for(let H=0;H<t;H++)P[H]=0,N[H]=0,q[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:q,object:_,attributes:{},index:null}}function f(_,P,N,q){let H=s.attributes,K=P.attributes,L=0,le=N.getAttributes();for(let ne in le)if(le[ne].location>=0){let xe=H[ne],Te=K[ne];if(Te===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),xe===void 0||xe.attribute!==Te||Te&&xe.data!==Te.data)return!0;L++}return s.attributesNum!==L||s.index!==q}function g(_,P,N,q){let H={},K=P.attributes,L=0,le=N.getAttributes();for(let ne in le)if(le[ne].location>=0){let xe=K[ne];xe===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(xe=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(xe=_.instanceColor));let Te={};Te.attribute=xe,xe&&xe.data&&(Te.data=xe.data),H[ne]=Te,L++}s.attributes=H,s.attributesNum=L,s.index=q}function y(){let _=s.newAttributes;for(let P=0,N=_.length;P<N;P++)_[P]=0}function m(_){h(_,0)}function h(_,P){let N=s.newAttributes,q=s.enabledAttributes,H=s.attributeDivisors;N[_]=1,q[_]===0&&(i.enableVertexAttribArray(_),q[_]=1),H[_]!==P&&(i.vertexAttribDivisor(_,P),H[_]=P)}function w(){let _=s.newAttributes,P=s.enabledAttributes;for(let N=0,q=P.length;N<q;N++)P[N]!==_[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function A(_,P,N,q,H,K,L){L===!0?i.vertexAttribIPointer(_,P,N,H,K):i.vertexAttribPointer(_,P,N,q,H,K)}function x(_,P,N,q){y();let H=q.attributes,K=N.getAttributes(),L=P.defaultAttributeValues;for(let le in K){let ne=K[le];if(ne.location>=0){let _e=H[le];if(_e===void 0&&(le==="instanceMatrix"&&_.instanceMatrix&&(_e=_.instanceMatrix),le==="instanceColor"&&_.instanceColor&&(_e=_.instanceColor)),_e!==void 0){let xe=_e.normalized,Te=_e.itemSize,se=e.get(_e);if(se===void 0)continue;let me=se.buffer,de=se.type,$=se.bytesPerElement,B=de===i.INT||de===i.UNSIGNED_INT||_e.gpuType===Pl;if(_e.isInterleavedBufferAttribute){let W=_e.data,ae=W.stride,J=_e.offset;if(W.isInstancedInterleavedBuffer){for(let ie=0;ie<ne.locationSize;ie++)h(ne.location+ie,W.meshPerAttribute);_.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<ne.locationSize;ie++)m(ne.location+ie);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ie=0;ie<ne.locationSize;ie++)A(ne.location+ie,Te/ne.locationSize,de,xe,ae*$,(J+Te/ne.locationSize*ie)*$,B)}else{if(_e.isInstancedBufferAttribute){for(let W=0;W<ne.locationSize;W++)h(ne.location+W,_e.meshPerAttribute);_.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let W=0;W<ne.locationSize;W++)m(ne.location+W);i.bindBuffer(i.ARRAY_BUFFER,me);for(let W=0;W<ne.locationSize;W++)A(ne.location+W,Te/ne.locationSize,de,xe,Te*$,Te/ne.locationSize*W*$,B)}}else if(L!==void 0){let xe=L[le];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(ne.location,xe);break;case 3:i.vertexAttrib3fv(ne.location,xe);break;case 4:i.vertexAttrib4fv(ne.location,xe);break;default:i.vertexAttrib1fv(ne.location,xe)}}}}w()}function S(){G();for(let _ in n){let P=n[_];for(let N in P){let q=P[N];for(let H in q)d(q[H].object),delete q[H];delete P[N]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let N in P){let q=P[N];for(let H in q)d(q[H].object),delete q[H];delete P[N]}delete n[_.id]}function D(_){for(let P in n){let N=n[P];if(N[_.id]===void 0)continue;let q=N[_.id];for(let H in q)d(q[H].object),delete q[H];delete N[_.id]}}function G(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:G,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function Q1(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,n,1)}function l(c,d,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,p,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y]*p[y];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==Wn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let G=D===Cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==hi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==yi&&!G)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:x,vertexTextures:S,maxSamples:C}}function tg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new zi,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||r;return r=p,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=d(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let w=s?0:n,A=w*4,x=h.clippingState||null;l.value=x,x=d(g,p,A,f);for(let S=0;S!==A;++S)x[S]=t[S];h.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,p,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let h=f+y*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let A=0,x=f;A!==y;++A,x+=4)o.copy(u[A]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function ng(i){let e=new WeakMap;function t(o,a){return a===Cl?o.mapping=jr:a===Rl&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cl||a===Rl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $s=4,sd=[.125,.215,.35,.446,.526,.582],rs=20,Ju=new Kr,od=new Ve,$u=null,Ku=0,ju=0,Qu=!1,is=(1+Math.sqrt(5))/2,Js=1/is,ad=[new pe(-is,Js,0),new pe(is,Js,0),new pe(-Js,0,is),new pe(Js,0,is),new pe(0,is,-Js),new pe(0,is,Js),new pe(-1,1,-1),new pe(1,1,-1),new pe(-1,1,1),new pe(1,1,1)],ig=new pe,gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=ig}=s;$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($u,Ku,ju),this._renderer.xr.enabled=Qu,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Cr,format:Wn,colorSpace:Hr,depthBuffer:!1},r=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(s)),this._blurMaterial=sg(s,e,t)}return r}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,n,r,s){let l=new Un(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(od),u.toneMapping=ar,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let y=new ci({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new nt(new tn,y),h=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,h=!0):(y.color.copy(od),h=!0);for(let A=0;A<6;A++){let x=A%3;x===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[A],s.y,s.z)):x===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[A]));let S=this._cubeSize;pc(r,x*S,A>2?S:0,S,S),u.setRenderTarget(r),h&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===jr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;pc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ad[(r-s-1)%ad.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new nt(this._lodPlanes[r],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*rs-1),y=s/g,m=isFinite(s)?1+Math.floor(d*y):rs;m>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let h=[],w=0;for(let D=0;D<rs;++D){let G=D/y,R=Math.exp(-G*G/2);h.push(R),D===0?w+=R:D<m&&(w+=2*R)}for(let D=0;D<h.length;D++)h[D]=h[D]/w;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:A}=this;p.dTheta.value=g,p.mipInt.value=A-n;let x=this._sizeLods[r],S=3*x*(r>A-$s?r-A+$s:0),C=4*(this._cubeSize-x);pc(t,S,C,3*x,2*x),l.setRenderTarget(t),l.render(u,Ju)}};function rg(i){let e=[],t=[],n=[],r=i,s=i-$s+1+sd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-$s?l=sd[o-i+$s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,u=1+c,p=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,y=3,m=2,h=1,w=new Float32Array(y*g*f),A=new Float32Array(m*g*f),x=new Float32Array(h*g*f);for(let C=0;C<f;C++){let D=C%3*2/3-1,G=C>2?0:-1,R=[D,G,0,D+2/3,G,0,D+2/3,G+1,0,D,G,0,D+2/3,G+1,0,D,G+1,0];w.set(R,y*g*C),A.set(p,m*g*C);let _=[C,C,C,C,C,C];x.set(_,h*g*C)}let S=new it;S.setAttribute("position",new an(w,y)),S.setAttribute("uv",new an(A,m)),S.setAttribute("faceIndex",new an(x,h)),e.push(S),r>$s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(i,e,t){let n=new _i(i,e,t);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function sg(i,e,t){let n=new Float32Array(rs),r=new pe(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function cd(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function ud(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function og(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cl||l===Rl,d=l===jr||l===Qr;if(c||d){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new gc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new gc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function lg(i,e,t,n){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(e.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let A=0,x=w.length;A<x;A+=3){let S=w[A+0],C=w[A+1],D=w[A+2];p.push(S,C,C,D,D,S)}}else if(g!==void 0){let w=g.array;y=g.version;for(let A=0,x=w.length/3-1;A<x;A+=3){let S=A+0,C=A+1,D=A+2;p.push(S,C,C,D,D,S)}}else return;let m=new(Hu(p)?Ro:Xr)(p,1);m.version=y;let h=s.get(u);h&&e.remove(h),s.set(u,m)}function d(u){let p=s.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function cg(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,s,p*o),t.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,p*o,g),t.update(f,n,g))}function d(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];t.update(m,n,1)}function u(p,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)c(p[h]/o,f[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,y,0,g);let h=0;for(let w=0;w<g;w++)h+=f[w]*y[w];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function hg(i,e,t){let n=new WeakMap,r=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==u){let R=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let x=a.attributes.position.count*A,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*S*4*u),D=new Eo(C,x,S,u);D.type=yi,D.needsUpdate=!0;let G=A*4;for(let _=0;_<u;_++){let P=m[_],N=h[_],q=w[_],H=x*S*4*_;for(let K=0;K<P.count;K++){let L=K*G;f===!0&&(r.fromBufferAttribute(P,K),C[H+L+0]=r.x,C[H+L+1]=r.y,C[H+L+2]=r.z,C[H+L+3]=0),g===!0&&(r.fromBufferAttribute(N,K),C[H+L+4]=r.x,C[H+L+5]=r.y,C[H+L+6]=r.z,C[H+L+7]=0),y===!0&&(r.fromBufferAttribute(q,K),C[H+L+8]=r.x,C[H+L+9]=r.y,C[H+L+10]=r.z,C[H+L+11]=q.itemSize===4?r.w:1)}}p={count:u,texture:D,size:new Ke(x,S)},n.set(a,p),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function fg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Rd=new Nn,hd=new Zr(1,1),Id=new Eo,Pd=new Qa,Ld=new Po,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=fd[r];if(s===void 0&&(s=new Float32Array(r),fd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),Sn(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Sn(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Sn(t,n)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function Cg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hd.compareFunction=Vu,s=hd):s=Rd,t.setTexture2D(e||s,r)}function Rg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Pd,r)}function Ig(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ld,r)}function Pg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Id,r)}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Tg;case 36295:return Ag;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Ng(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Og(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zg(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Hg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function qg(i,e){i.uniform3uiv(this.addr,e)}function Yg(i,e){i.uniform4uiv(this.addr,e)}function Zg(i,e,t){let n=this.cache,r=e.length,s=_c(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Rd,s[o])}function Jg(i,e,t){let n=this.cache,r=e.length,s=_c(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Pd,s[o])}function $g(i,e,t){let n=this.cache,r=e.length,s=_c(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ld,s[o])}function Kg(i,e,t){let n=this.cache,r=e.length,s=_c(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Id,s[o])}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Bg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function xd(i,e){i.seq.push(e),i.map[e.id]=e}function Qg(i,e,t){let n=i.name,r=n.length;for(eh.lastIndex=0;;){let s=eh.exec(n),o=eh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){xd(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ih(a),xd(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Qg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e2=37297,t2=0;function n2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vd=new pt;function i2(i){Ut._getMatrix(vd,Ut.workingColorSpace,i);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+n2(i.getShaderSource(e),a)}else return s}function r2(i,e){let t=i2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s2(i,e){let t;switch(e){case Bf:t="Linear";break;case Of:t="Reinhard";break;case zf:t="Cineon";break;case kf:t="ACESFilmic";break;case El:t="AgX";break;case Gf:t="Neutral";break;case Vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new pe;function o2(){Ut.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function l2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(u2,f2)}var h2=new Map;function f2(i,e){let t=St[e];if(t===void 0){let n=h2.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var d2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(d2,p2)}function p2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ho?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function g2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case Wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qr&&(e="ENVMAP_MODE_REFRACTION"),e}function _2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Al:e="ENVMAP_BLENDING_MULTIPLY";break;case Nf:e="ENVMAP_BLENDING_MIX";break;case Ff:e="ENVMAP_BLENDING_ADD";break}return e}function v2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function y2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=m2(t),c=g2(t),d=x2(t),u=_2(t),p=v2(t),f=a2(t),g=l2(s),y=r.createProgram(),m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),h.length>0&&(h+=`
`)):(m=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),h=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?St.tonemapping_pars_fragment:"",t.toneMapping!==ar?s2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,r2("linearToOutputTexel",t.outputColorSpace),o2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=rh(o),o=bd(o,t),o=Md(o,t),a=rh(a),a=bd(a,t),a=Md(a,t),o=Sd(o),a=Sd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let A=w+m+o,x=w+h+a,S=_d(r,r.VERTEX_SHADER,A),C=_d(r,r.FRAGMENT_SHADER,x);r.attachShader(y,S),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function D(P){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(y)||"",q=r.getShaderInfoLog(S)||"",H=r.getShaderInfoLog(C)||"",K=N.trim(),L=q.trim(),le=H.trim(),ne=!0,_e=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,S,C);else{let xe=yd(r,S,"vertex"),Te=yd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+xe+`
`+Te)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(L===""||le==="")&&(_e=!1);_e&&(P.diagnostics={runnable:ne,programLog:K,vertexShader:{log:L,prefix:m},fragmentShader:{log:le,prefix:h}})}r.deleteShader(S),r.deleteShader(C),G=new Ks(r,y),R=c2(r,y)}let G;this.getUniforms=function(){return G===void 0&&D(this),G};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,e2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=C,this}var b2=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=b2++,this.code=e,this.usedTimes=0}};function M2(i,e,t,n,r,s,o){let a=new Co,l=new sh,c=new Set,d=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return c.add(R),R===0?"uv":`uv${R}`}function m(R,_,P,N,q){let H=N.fog,K=q.geometry,L=R.isMeshStandardMaterial?N.environment:null,le=(R.isMeshStandardMaterial?t:e).get(R.envMap||L),ne=le&&le.mapping===Wo?le.image.height:null,_e=g[R.type];R.precision!==null&&(f=r.getMaxPrecision(R.precision),f!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",f,"instead."));let xe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Te=xe!==void 0?xe.length:0,se=0;K.morphAttributes.position!==void 0&&(se=1),K.morphAttributes.normal!==void 0&&(se=2),K.morphAttributes.color!==void 0&&(se=3);let me,de,$,B;if(_e){let Ge=Hi[_e];me=Ge.vertexShader,de=Ge.fragmentShader}else me=R.vertexShader,de=R.fragmentShader,l.update(R),$=l.getVertexShaderID(R),B=l.getFragmentShaderID(R);let W=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),J=q.isInstancedMesh===!0,ie=q.isBatchedMesh===!0,oe=!!R.map,F=!!R.matcap,T=!!le,Z=!!R.aoMap,te=!!R.lightMap,re=!!R.bumpMap,ee=!!R.normalMap,Se=!!R.displacementMap,X=!!R.emissiveMap,ce=!!R.metalnessMap,ve=!!R.roughnessMap,ue=R.anisotropy>0,O=R.clearcoat>0,M=R.dispersion>0,z=R.iridescence>0,E=R.sheen>0,v=R.transmission>0,b=ue&&!!R.anisotropyMap,U=O&&!!R.clearcoatMap,I=O&&!!R.clearcoatNormalMap,V=O&&!!R.clearcoatRoughnessMap,Q=z&&!!R.iridescenceMap,Y=z&&!!R.iridescenceThicknessMap,he=E&&!!R.sheenColorMap,Me=E&&!!R.sheenRoughnessMap,be=!!R.specularMap,fe=!!R.specularColorMap,Le=!!R.specularIntensityMap,j=v&&!!R.transmissionMap,ye=v&&!!R.thicknessMap,Re=!!R.gradientMap,Ue=!!R.alphaMap,Pe=R.alphaTest>0,we=!!R.alphaHash,Ne=!!R.extensions,De=ar;R.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(De=i.toneMapping);let Oe={shaderID:_e,shaderType:R.type,shaderName:R.name,vertexShader:me,fragmentShader:de,defines:R.defines,customVertexShaderID:$,customFragmentShaderID:B,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:f,batching:ie,batchingColor:ie&&q._colorsTexture!==null,instancing:J,instancingColor:J&&q.instanceColor!==null,instancingMorph:J&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Hr,alphaToCoverage:!!R.alphaToCoverage,map:oe,matcap:F,envMap:T,envMapMode:T&&le.mapping,envMapCubeUVHeight:ne,aoMap:Z,lightMap:te,bumpMap:re,normalMap:ee,displacementMap:p&&Se,emissiveMap:X,normalMapObjectSpace:ee&&R.normalMapType===qf,normalMapTangentSpace:ee&&R.normalMapType===fc,metalnessMap:ce,roughnessMap:ve,anisotropy:ue,anisotropyMap:b,clearcoat:O,clearcoatMap:U,clearcoatNormalMap:I,clearcoatRoughnessMap:V,dispersion:M,iridescence:z,iridescenceMap:Q,iridescenceThicknessMap:Y,sheen:E,sheenColorMap:he,sheenRoughnessMap:Me,specularMap:be,specularColorMap:fe,specularIntensityMap:Le,transmission:v,transmissionMap:j,thicknessMap:ye,gradientMap:Re,opaque:R.transparent===!1&&R.blending===Vr&&R.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Pe,alphaHash:we,combine:R.combine,mapUv:oe&&y(R.map.channel),aoMapUv:Z&&y(R.aoMap.channel),lightMapUv:te&&y(R.lightMap.channel),bumpMapUv:re&&y(R.bumpMap.channel),normalMapUv:ee&&y(R.normalMap.channel),displacementMapUv:Se&&y(R.displacementMap.channel),emissiveMapUv:X&&y(R.emissiveMap.channel),metalnessMapUv:ce&&y(R.metalnessMap.channel),roughnessMapUv:ve&&y(R.roughnessMap.channel),anisotropyMapUv:b&&y(R.anisotropyMap.channel),clearcoatMapUv:U&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:I&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&y(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(R.sheenRoughnessMap.channel),specularMapUv:be&&y(R.specularMap.channel),specularColorMapUv:fe&&y(R.specularColorMap.channel),specularIntensityMapUv:Le&&y(R.specularIntensityMap.channel),transmissionMapUv:j&&y(R.transmissionMap.channel),thicknessMapUv:ye&&y(R.thicknessMap.channel),alphaMapUv:Ue&&y(R.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ee||ue),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!K.attributes.uv&&(oe||Ue),fog:!!H,useFog:R.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:q.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:oe&&R.map.isVideoTexture===!0&&Ut.getTransfer(R.map.colorSpace)===Gt,decodeVideoTextureEmissive:X&&R.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(R.emissiveMap.colorSpace)===Gt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ht,flipSided:R.side===bn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ne&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&R.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function h(R){let _=[];if(R.shaderID?_.push(R.shaderID):(_.push(R.customVertexShaderID),_.push(R.customFragmentShaderID)),R.defines!==void 0)for(let P in R.defines)_.push(P),_.push(R.defines[P]);return R.isRawShaderMaterial===!1&&(w(_,R),A(_,R),_.push(i.outputColorSpace)),_.push(R.customProgramCacheKey),_.join()}function w(R,_){R.push(_.precision),R.push(_.outputColorSpace),R.push(_.envMapMode),R.push(_.envMapCubeUVHeight),R.push(_.mapUv),R.push(_.alphaMapUv),R.push(_.lightMapUv),R.push(_.aoMapUv),R.push(_.bumpMapUv),R.push(_.normalMapUv),R.push(_.displacementMapUv),R.push(_.emissiveMapUv),R.push(_.metalnessMapUv),R.push(_.roughnessMapUv),R.push(_.anisotropyMapUv),R.push(_.clearcoatMapUv),R.push(_.clearcoatNormalMapUv),R.push(_.clearcoatRoughnessMapUv),R.push(_.iridescenceMapUv),R.push(_.iridescenceThicknessMapUv),R.push(_.sheenColorMapUv),R.push(_.sheenRoughnessMapUv),R.push(_.specularMapUv),R.push(_.specularColorMapUv),R.push(_.specularIntensityMapUv),R.push(_.transmissionMapUv),R.push(_.thicknessMapUv),R.push(_.combine),R.push(_.fogExp2),R.push(_.sizeAttenuation),R.push(_.morphTargetsCount),R.push(_.morphAttributeCount),R.push(_.numDirLights),R.push(_.numPointLights),R.push(_.numSpotLights),R.push(_.numSpotLightMaps),R.push(_.numHemiLights),R.push(_.numRectAreaLights),R.push(_.numDirLightShadows),R.push(_.numPointLightShadows),R.push(_.numSpotLightShadows),R.push(_.numSpotLightShadowsWithMaps),R.push(_.numLightProbes),R.push(_.shadowMapType),R.push(_.toneMapping),R.push(_.numClippingPlanes),R.push(_.numClipIntersection),R.push(_.depthPacking)}function A(R,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),R.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),R.push(a.mask)}function x(R){let _=g[R.type],P;if(_){let N=Hi[_];P=id.clone(N.uniforms)}else P=R.uniforms;return P}function S(R,_){let P;for(let N=0,q=d.length;N<q;N++){let H=d[N];if(H.cacheKey===_){P=H,++P.usedTimes;break}}return P===void 0&&(P=new y2(i,_,R,s),d.push(P)),P}function C(R){if(--R.usedTimes===0){let _=d.indexOf(R);d[_]=d[d.length-1],d.pop(),R.destroy()}}function D(R){l.remove(R)}function G(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:D,programs:d,dispose:G}}function S2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function w2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ad(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,p,f,g,y,m){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=h):(h.id=u.id,h.object=u,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=y,h.group=m),e++,h}function a(u,p,f,g,y,m){let h=o(u,p,f,g,y,m);f.transmission>0?n.push(h):f.transparent===!0?r.push(h):t.push(h)}function l(u,p,f,g,y,m){let h=o(u,p,f,g,y,m);f.transmission>0?n.unshift(h):f.transparent===!0?r.unshift(h):t.unshift(h)}function c(u,p){t.length>1&&t.sort(u||w2),n.length>1&&n.sort(p||Td),r.length>1&&r.sort(p||Td)}function d(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function T2(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Ad,i.set(n,[o])):r>=s.length?(o=new Ad,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function A2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new pe,color:new Ve};break;case"SpotLight":t={position:new pe,direction:new pe,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new pe,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new pe,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new pe,halfWidth:new pe,halfHeight:new pe};break}return i[e.id]=t,t}}}function E2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C2=0;function R2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I2(i){let e=new A2,t=E2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new pe);let r=new pe,s=new lt,o=new lt;function a(c){let d=0,u=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,g=0,y=0,m=0,h=0,w=0,A=0,x=0,S=0,C=0,D=0;c.sort(R2);for(let R=0,_=c.length;R<_;R++){let P=c[R],N=P.color,q=P.intensity,H=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=N.r*q,u+=N.g*q,p+=N.b*q;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],q);D++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let le=P.shadow,ne=t.get(P);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,n.directionalShadow[f]=ne,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=L,f++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(N).multiplyScalar(q),L.distance=H,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[y]=L;let le=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,le.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=le.matrix,P.castShadow){let ne=t.get(P);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,n.spotShadow[y]=ne,n.spotShadowMap[y]=K,x++}y++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(N).multiplyScalar(q),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=L,m++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let le=P.shadow,ne=t.get(P);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,ne.shadowCameraNear=le.camera.near,ne.shadowCameraFar=le.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=L,g++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(q),L.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[h]=L,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;let G=n.hash;(G.directionalLength!==f||G.pointLength!==g||G.spotLength!==y||G.rectAreaLength!==m||G.hemiLength!==h||G.numDirectionalShadows!==w||G.numPointShadows!==A||G.numSpotShadows!==x||G.numSpotMaps!==S||G.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=D,G.directionalLength=f,G.pointLength=g,G.spotLength=y,G.rectAreaLength=m,G.hemiLength=h,G.numDirectionalShadows=w,G.numPointShadows=A,G.numSpotShadows=x,G.numSpotMaps=S,G.numLightProbes=D,n.version=C2++)}function l(c,d){let u=0,p=0,f=0,g=0,y=0,m=d.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){let A=c[h];if(A.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(A.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(A.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(A.width*.5,0,0),x.halfHeight.set(0,A.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(m),p++}else if(A.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(A.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Ed(i){let e=new I2(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function P2(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ed(i),e.set(r,[a])):s>=o.length?(a=new Ed(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U2(i,e,t){let n=new Vs,r=new Ke,s=new Ke,o=new Ot,a=new ki({depthPacking:Rr}),l=new ol,c={},d=t.maxTextureSize,u={[Ii]:bn,[bn]:Ii,[ht]:ht},p=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:L2,fragmentShader:D2}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let h=this.type;this.render=function(C,D,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let R=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(or),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let q=h!==Vi&&this.type===Vi,H=h===Vi&&this.type!==Vi;for(let K=0,L=C.length;K<L;K++){let le=C[K],ne=le.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;r.copy(ne.mapSize);let _e=ne.getFrameExtents();if(r.multiply(_e),s.copy(ne.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/_e.x),r.x=s.x*_e.x,ne.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/_e.y),r.y=s.y*_e.y,ne.mapSize.y=s.y)),ne.map===null||q===!0||H===!0){let Te=this.type!==Vi?{minFilter:ni,magFilter:ni}:{};ne.map!==null&&ne.map.dispose(),ne.map=new _i(r.x,r.y,Te),ne.map.texture.name=le.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();let xe=ne.getViewportCount();for(let Te=0;Te<xe;Te++){let se=ne.getViewport(Te);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),N.viewport(o),ne.updateMatrices(le,Te),n=ne.getFrustum(),x(D,G,ne.camera,le,this.type)}ne.isPointLightShadow!==!0&&this.type===Vi&&w(ne,G),ne.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(R,_,P)};function w(C,D){let G=e.update(y);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new _i(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,G,p,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,G,f,y,null)}function A(C,D,G,R){let _=null,P=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)_=P;else if(_=G.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let N=_.uuid,q=D.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let K=H[q];K===void 0&&(K=_.clone(),H[q]=K,D.addEventListener("dispose",S)),_=K}if(_.visible=D.visible,_.wireframe=D.wireframe,R===Vi?_.side=D.shadowSide!==null?D.shadowSide:D.side:_.side=D.shadowSide!==null?D.shadowSide:u[D.side],_.alphaMap=D.alphaMap,_.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,_.map=D.map,_.clipShadows=D.clipShadows,_.clippingPlanes=D.clippingPlanes,_.clipIntersection=D.clipIntersection,_.displacementMap=D.displacementMap,_.displacementScale=D.displacementScale,_.displacementBias=D.displacementBias,_.wireframeLinewidth=D.wireframeLinewidth,_.linewidth=D.linewidth,G.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=G}return _}function x(C,D,G,R,_){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Vi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let q=e.update(C),H=C.material;if(Array.isArray(H)){let K=q.groups;for(let L=0,le=K.length;L<le;L++){let ne=K[L],_e=H[ne.materialIndex];if(_e&&_e.visible){let xe=A(C,_e,R,_);C.onBeforeShadow(i,C,D,G,q,xe,ne),i.renderBufferDirect(G,null,q,xe,C,ne),C.onAfterShadow(i,C,D,G,q,xe,ne)}}}else if(H.visible){let K=A(C,H,R,_);C.onBeforeShadow(i,C,D,G,q,K,null),i.renderBufferDirect(G,null,q,K,C,null),C.onAfterShadow(i,C,D,G,q,K,null)}}let N=C.children;for(let q=0,H=N.length;q<H;q++)x(N[q],D,G,R,_)}function S(C){C.target.removeEventListener("dispose",S);for(let G in c){let R=c[G],_=C.target.uuid;_ in R&&(R[_].dispose(),delete R[_])}}}var N2={[vl]:yl,[bl]:wl,[Ml]:Tl,[Gr]:Sl,[yl]:vl,[wl]:bl,[Tl]:Ml,[Sl]:Gr};function F2(i,e){function t(){let j=!1,ye=new Ot,Re=null,Ue=new Ot(0,0,0,0);return{setMask:function(Pe){Re!==Pe&&!j&&(i.colorMask(Pe,Pe,Pe,Pe),Re=Pe)},setLocked:function(Pe){j=Pe},setClear:function(Pe,we,Ne,De,Oe){Oe===!0&&(Pe*=De,we*=De,Ne*=De),ye.set(Pe,we,Ne,De),Ue.equals(ye)===!1&&(i.clearColor(Pe,we,Ne,De),Ue.copy(ye))},reset:function(){j=!1,Re=null,Ue.set(-1,0,0,0)}}}function n(){let j=!1,ye=!1,Re=null,Ue=null,Pe=null;return{setReversed:function(we){if(ye!==we){let Ne=e.get("EXT_clip_control");we?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ye=we;let De=Pe;Pe=null,this.setClear(De)}},getReversed:function(){return ye},setTest:function(we){we?W(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(we){Re!==we&&!j&&(i.depthMask(we),Re=we)},setFunc:function(we){if(ye&&(we=N2[we]),Ue!==we){switch(we){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=we}},setLocked:function(we){j=we},setClear:function(we){Pe!==we&&(ye&&(we=1-we),i.clearDepth(we),Pe=we)},reset:function(){j=!1,Re=null,Ue=null,Pe=null,ye=!1}}}function r(){let j=!1,ye=null,Re=null,Ue=null,Pe=null,we=null,Ne=null,De=null,Oe=null;return{setTest:function(Ge){j||(Ge?W(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Ge){ye!==Ge&&!j&&(i.stencilMask(Ge),ye=Ge)},setFunc:function(Ge,st,at){(Re!==Ge||Ue!==st||Pe!==at)&&(i.stencilFunc(Ge,st,at),Re=Ge,Ue=st,Pe=at)},setOp:function(Ge,st,at){(we!==Ge||Ne!==st||De!==at)&&(i.stencilOp(Ge,st,at),we=Ge,Ne=st,De=at)},setLocked:function(Ge){j=Ge},setClear:function(Ge){Oe!==Ge&&(i.clearStencil(Ge),Oe=Ge)},reset:function(){j=!1,ye=null,Re=null,Ue=null,Pe=null,we=null,Ne=null,De=null,Oe=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},p=new WeakMap,f=[],g=null,y=!1,m=null,h=null,w=null,A=null,x=null,S=null,C=null,D=new Ve(0,0,0),G=0,R=!1,_=null,P=null,N=null,q=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,le=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ne)[1]),L=le>=1):ne.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),L=le>=2);let _e=null,xe={},Te=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),me=new Ot().fromArray(Te),de=new Ot().fromArray(se);function $(j,ye,Re,Ue){let Pe=new Uint8Array(4),we=i.createTexture();i.bindTexture(j,we),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Re;Ne++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ye+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return we}let B={};B[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Gr),re(!1),ee(Iu),W(i.CULL_FACE),Z(or);function W(j){d[j]!==!0&&(i.enable(j),d[j]=!0)}function ae(j){d[j]!==!1&&(i.disable(j),d[j]=!1)}function J(j,ye){return u[j]!==ye?(i.bindFramebuffer(j,ye),u[j]=ye,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function ie(j,ye){let Re=f,Ue=!1;if(j){Re=p.get(ye),Re===void 0&&(Re=[],p.set(ye,Re));let Pe=j.textures;if(Re.length!==Pe.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ne=Pe.length;we<Ne;we++)Re[we]=i.COLOR_ATTACHMENT0+we;Re.length=Pe.length,Ue=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Re)}function oe(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let F={[Mr]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};F[yf]=i.MIN,F[bf]=i.MAX;let T={[Mf]:i.ZERO,[Sf]:i.ONE,[wf]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(j,ye,Re,Ue,Pe,we,Ne,De,Oe,Ge){if(j===or){y===!0&&(ae(i.BLEND),y=!1);return}if(y===!1&&(W(i.BLEND),y=!0),j!==xf){if(j!==m||Ge!==R){if((h!==Mr||x!==Mr)&&(i.blendEquation(i.FUNC_ADD),h=Mr,x=Mr),Ge)switch(j){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}w=null,A=null,S=null,C=null,D.set(0,0,0),G=0,m=j,R=Ge}return}Pe=Pe||ye,we=we||Re,Ne=Ne||Ue,(ye!==h||Pe!==x)&&(i.blendEquationSeparate(F[ye],F[Pe]),h=ye,x=Pe),(Re!==w||Ue!==A||we!==S||Ne!==C)&&(i.blendFuncSeparate(T[Re],T[Ue],T[we],T[Ne]),w=Re,A=Ue,S=we,C=Ne),(De.equals(D)===!1||Oe!==G)&&(i.blendColor(De.r,De.g,De.b,Oe),D.copy(De),G=Oe),m=j,R=!1}function te(j,ye){j.side===ht?ae(i.CULL_FACE):W(i.CULL_FACE);let Re=j.side===bn;ye&&(Re=!Re),re(Re),j.blending===Vr&&j.transparent===!1?Z(or):Z(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let Ue=j.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),X(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(j){_!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),_=j)}function ee(j){j!==mf?(W(i.CULL_FACE),j!==P&&(j===Iu?i.cullFace(i.BACK):j===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),P=j}function Se(j){j!==N&&(L&&i.lineWidth(j),N=j)}function X(j,ye,Re){j?(W(i.POLYGON_OFFSET_FILL),(q!==ye||H!==Re)&&(i.polygonOffset(ye,Re),q=ye,H=Re)):ae(i.POLYGON_OFFSET_FILL)}function ce(j){j?W(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function ve(j){j===void 0&&(j=i.TEXTURE0+K-1),_e!==j&&(i.activeTexture(j),_e=j)}function ue(j,ye,Re){Re===void 0&&(_e===null?Re=i.TEXTURE0+K-1:Re=_e);let Ue=xe[Re];Ue===void 0&&(Ue={type:void 0,texture:void 0},xe[Re]=Ue),(Ue.type!==j||Ue.texture!==ye)&&(_e!==Re&&(i.activeTexture(Re),_e=Re),i.bindTexture(j,ye||B[j]),Ue.type=j,Ue.texture=ye)}function O(){let j=xe[_e];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function E(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function v(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function b(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function U(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function I(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function V(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Y(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function he(j){me.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),me.copy(j))}function Me(j){de.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),de.copy(j))}function be(j,ye){let Re=c.get(ye);Re===void 0&&(Re=new WeakMap,c.set(ye,Re));let Ue=Re.get(j);Ue===void 0&&(Ue=i.getUniformBlockIndex(ye,j.name),Re.set(j,Ue))}function fe(j,ye){let Ue=c.get(ye).get(j);l.get(ye)!==Ue&&(i.uniformBlockBinding(ye,Ue,j.__bindingPointIndex),l.set(ye,Ue))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},_e=null,xe={},u={},p=new WeakMap,f=[],g=null,y=!1,m=null,h=null,w=null,A=null,x=null,S=null,C=null,D=new Ve(0,0,0),G=0,R=!1,_=null,P=null,N=null,q=null,H=null,me.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:ae,bindFramebuffer:J,drawBuffers:ie,useProgram:oe,setBlending:Z,setMaterial:te,setFlipSided:re,setCullFace:ee,setLineWidth:Se,setPolygonOffset:X,setScissorTest:ce,activeTexture:ve,bindTexture:ue,unbindTexture:O,compressedTexImage2D:M,compressedTexImage3D:z,texImage2D:Q,texImage3D:Y,updateUBOMapping:be,uniformBlockBinding:fe,texStorage2D:I,texStorage3D:V,texSubImage2D:E,texSubImage3D:v,compressedTexSubImage2D:b,compressedTexSubImage3D:U,scissor:he,viewport:Me,reset:Le}}function B2(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,d=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,M){return f?new OffscreenCanvas(O,M):Ao("canvas")}function y(O,M,z){let E=1,v=ue(O);if((v.width>z||v.height>z)&&(E=z/Math.max(v.width,v.height)),E<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let b=Math.floor(E*v.width),U=Math.floor(E*v.height);u===void 0&&(u=g(b,U));let I=M?g(b,U):u;return I.width=b,I.height=U,I.getContext("2d").drawImage(O,0,0,b,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+b+"x"+U+")."),I}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),O;return O}function m(O){return O.generateMipmaps}function h(O){i.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(O,M,z,E,v=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let b=M;if(M===i.RED&&(z===i.FLOAT&&(b=i.R32F),z===i.HALF_FLOAT&&(b=i.R16F),z===i.UNSIGNED_BYTE&&(b=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(b=i.R8UI),z===i.UNSIGNED_SHORT&&(b=i.R16UI),z===i.UNSIGNED_INT&&(b=i.R32UI),z===i.BYTE&&(b=i.R8I),z===i.SHORT&&(b=i.R16I),z===i.INT&&(b=i.R32I)),M===i.RG&&(z===i.FLOAT&&(b=i.RG32F),z===i.HALF_FLOAT&&(b=i.RG16F),z===i.UNSIGNED_BYTE&&(b=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(b=i.RG8UI),z===i.UNSIGNED_SHORT&&(b=i.RG16UI),z===i.UNSIGNED_INT&&(b=i.RG32UI),z===i.BYTE&&(b=i.RG8I),z===i.SHORT&&(b=i.RG16I),z===i.INT&&(b=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(b=i.RGB8UI),z===i.UNSIGNED_SHORT&&(b=i.RGB16UI),z===i.UNSIGNED_INT&&(b=i.RGB32UI),z===i.BYTE&&(b=i.RGB8I),z===i.SHORT&&(b=i.RGB16I),z===i.INT&&(b=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(b=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(b=i.RGBA16UI),z===i.UNSIGNED_INT&&(b=i.RGBA32UI),z===i.BYTE&&(b=i.RGBA8I),z===i.SHORT&&(b=i.RGBA16I),z===i.INT&&(b=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(b=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(b=i.R11F_G11F_B10F)),M===i.RGBA){let U=v?wo:Ut.getTransfer(E);z===i.FLOAT&&(b=i.RGBA32F),z===i.HALF_FLOAT&&(b=i.RGBA16F),z===i.UNSIGNED_BYTE&&(b=U===Gt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(b=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(b=i.RGB5_A1)}return(b===i.R16F||b===i.R32F||b===i.RG16F||b===i.RG32F||b===i.RGBA16F||b===i.RGBA32F)&&e.get("EXT_color_buffer_float"),b}function x(O,M){let z;return O?M===null||M===Er||M===qs?z=i.DEPTH24_STENCIL8:M===yi?z=i.DEPTH32F_STENCIL8:M===Xs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Er||M===qs?z=i.DEPTH_COMPONENT24:M===yi?z=i.DEPTH_COMPONENT32F:M===Xs&&(z=i.DEPTH_COMPONENT16),z}function S(O,M){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==ni&&O.minFilter!==Gn?Math.log2(Math.max(M.width,M.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?M.mipmaps.length:1}function C(O){let M=O.target;M.removeEventListener("dispose",C),G(M),M.isVideoTexture&&d.delete(M)}function D(O){let M=O.target;M.removeEventListener("dispose",D),_(M)}function G(O){let M=n.get(O);if(M.__webglInit===void 0)return;let z=O.source,E=p.get(z);if(E){let v=E[M.__cacheKey];v.usedTimes--,v.usedTimes===0&&R(O),Object.keys(E).length===0&&p.delete(z)}n.remove(O)}function R(O){let M=n.get(O);i.deleteTexture(M.__webglTexture);let z=O.source,E=p.get(z);delete E[M.__cacheKey],o.memory.textures--}function _(O){let M=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(M.__webglFramebuffer[E]))for(let v=0;v<M.__webglFramebuffer[E].length;v++)i.deleteFramebuffer(M.__webglFramebuffer[E][v]);else i.deleteFramebuffer(M.__webglFramebuffer[E]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[E])}else{if(Array.isArray(M.__webglFramebuffer))for(let E=0;E<M.__webglFramebuffer.length;E++)i.deleteFramebuffer(M.__webglFramebuffer[E]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let E=0;E<M.__webglColorRenderbuffer.length;E++)M.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[E]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=O.textures;for(let E=0,v=z.length;E<v;E++){let b=n.get(z[E]);b.__webglTexture&&(i.deleteTexture(b.__webglTexture),o.memory.textures--),n.remove(z[E])}n.remove(O)}let P=0;function N(){P=0}function q(){let O=P;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),P+=1,O}function H(O){let M=[];return M.push(O.wrapS),M.push(O.wrapT),M.push(O.wrapR||0),M.push(O.magFilter),M.push(O.minFilter),M.push(O.anisotropy),M.push(O.internalFormat),M.push(O.format),M.push(O.type),M.push(O.generateMipmaps),M.push(O.premultiplyAlpha),M.push(O.flipY),M.push(O.unpackAlignment),M.push(O.colorSpace),M.join()}function K(O,M){let z=n.get(O);if(O.isVideoTexture&&ce(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&z.__version!==O.version){let E=O.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(z,O,M);return}}else O.isExternalTexture&&(z.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function L(O,M){let z=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&z.__version!==O.version){B(z,O,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function le(O,M){let z=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&z.__version!==O.version){B(z,O,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function ne(O,M){let z=n.get(O);if(O.version>0&&z.__version!==O.version){W(z,O,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let _e={[hn]:i.REPEAT,[br]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},xe={[ni]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Te={[Yf]:i.NEVER,[Qf]:i.ALWAYS,[Zf]:i.LESS,[Vu]:i.LEQUAL,[Jf]:i.EQUAL,[jf]:i.GEQUAL,[$f]:i.GREATER,[Kf]:i.NOTEQUAL};function se(O,M){if(M.type===yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gn||M.magFilter===Il||M.magFilter===Xo||M.magFilter===Gi||M.minFilter===Gn||M.minFilter===Il||M.minFilter===Xo||M.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,_e[M.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,_e[M.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,_e[M.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,xe[M.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,xe[M.minFilter]),M.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ni||M.minFilter!==Xo&&M.minFilter!==Gi||M.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function me(O,M){let z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,M.addEventListener("dispose",C));let E=M.source,v=p.get(E);v===void 0&&(v={},p.set(E,v));let b=H(M);if(b!==O.__cacheKey){v[b]===void 0&&(v[b]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),v[b].usedTimes++;let U=v[O.__cacheKey];U!==void 0&&(v[O.__cacheKey].usedTimes--,U.usedTimes===0&&R(M)),O.__cacheKey=b,O.__webglTexture=v[b].texture}return z}function de(O,M,z){return Math.floor(Math.floor(O/z)/M)}function $(O,M,z,E){let b=O.updateRanges;if(b.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,E,M.data);else{b.sort((Y,he)=>Y.start-he.start);let U=0;for(let Y=1;Y<b.length;Y++){let he=b[U],Me=b[Y],be=he.start+he.count,fe=de(Me.start,M.width,4),Le=de(he.start,M.width,4);Me.start<=be+1&&fe===Le&&de(Me.start+Me.count-1,M.width,4)===fe?he.count=Math.max(he.count,Me.start+Me.count-he.start):(++U,b[U]=Me)}b.length=U+1;let I=i.getParameter(i.UNPACK_ROW_LENGTH),V=i.getParameter(i.UNPACK_SKIP_PIXELS),Q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Y=0,he=b.length;Y<he;Y++){let Me=b[Y],be=Math.floor(Me.start/4),fe=Math.ceil(Me.count/4),Le=be%M.width,j=Math.floor(be/M.width),ye=fe,Re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,Le,j,ye,Re,z,E,M.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,I),i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function B(O,M,z){let E=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(E=i.TEXTURE_3D);let v=me(O,M),b=M.source;t.bindTexture(E,O.__webglTexture,i.TEXTURE0+z);let U=n.get(b);if(b.version!==U.__version||v===!0){t.activeTexture(i.TEXTURE0+z);let I=Ut.getPrimaries(Ut.workingColorSpace),V=M.colorSpace===Rn?null:Ut.getPrimaries(M.colorSpace),Q=M.colorSpace===Rn||I===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Y=y(M.image,!1,r.maxTextureSize);Y=ve(M,Y);let he=s.convert(M.format,M.colorSpace),Me=s.convert(M.type),be=A(M.internalFormat,he,Me,M.colorSpace,M.isVideoTexture);se(E,M);let fe,Le=M.mipmaps,j=M.isVideoTexture!==!0,ye=U.__version===void 0||v===!0,Re=b.dataReady,Ue=S(M,Y);if(M.isDepthTexture)be=x(M.format===Ys,M.type),ye&&(j?t.texStorage2D(i.TEXTURE_2D,1,be,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,be,Y.width,Y.height,0,he,Me,null));else if(M.isDataTexture)if(Le.length>0){j&&ye&&t.texStorage2D(i.TEXTURE_2D,Ue,be,Le[0].width,Le[0].height);for(let Pe=0,we=Le.length;Pe<we;Pe++)fe=Le[Pe],j?Re&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,fe.width,fe.height,he,Me,fe.data):t.texImage2D(i.TEXTURE_2D,Pe,be,fe.width,fe.height,0,he,Me,fe.data);M.generateMipmaps=!1}else j?(ye&&t.texStorage2D(i.TEXTURE_2D,Ue,be,Y.width,Y.height),Re&&$(M,Y,he,Me)):t.texImage2D(i.TEXTURE_2D,0,be,Y.width,Y.height,0,he,Me,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){j&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,be,Le[0].width,Le[0].height,Y.depth);for(let Pe=0,we=Le.length;Pe<we;Pe++)if(fe=Le[Pe],M.format!==Wn)if(he!==null)if(j){if(Re)if(M.layerUpdates.size>0){let Ne=Zu(fe.width,fe.height,M.format,M.type);for(let De of M.layerUpdates){let Oe=fe.data.subarray(De*Ne/fe.data.BYTES_PER_ELEMENT,(De+1)*Ne/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,De,fe.width,fe.height,1,he,Oe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,fe.width,fe.height,Y.depth,he,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,be,fe.width,fe.height,Y.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,fe.width,fe.height,Y.depth,he,Me,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,be,fe.width,fe.height,Y.depth,0,he,Me,fe.data)}else{j&&ye&&t.texStorage2D(i.TEXTURE_2D,Ue,be,Le[0].width,Le[0].height);for(let Pe=0,we=Le.length;Pe<we;Pe++)fe=Le[Pe],M.format!==Wn?he!==null?j?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,fe.width,fe.height,he,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,be,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Re&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,fe.width,fe.height,he,Me,fe.data):t.texImage2D(i.TEXTURE_2D,Pe,be,fe.width,fe.height,0,he,Me,fe.data)}else if(M.isDataArrayTexture)if(j){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,be,Y.width,Y.height,Y.depth),Re)if(M.layerUpdates.size>0){let Pe=Zu(Y.width,Y.height,M.format,M.type);for(let we of M.layerUpdates){let Ne=Y.data.subarray(we*Pe/Y.data.BYTES_PER_ELEMENT,(we+1)*Pe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,Y.width,Y.height,1,he,Me,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,he,Me,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,Y.width,Y.height,Y.depth,0,he,Me,Y.data);else if(M.isData3DTexture)j?(ye&&t.texStorage3D(i.TEXTURE_3D,Ue,be,Y.width,Y.height,Y.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,he,Me,Y.data)):t.texImage3D(i.TEXTURE_3D,0,be,Y.width,Y.height,Y.depth,0,he,Me,Y.data);else if(M.isFramebufferTexture){if(ye)if(j)t.texStorage2D(i.TEXTURE_2D,Ue,be,Y.width,Y.height);else{let Pe=Y.width,we=Y.height;for(let Ne=0;Ne<Ue;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,be,Pe,we,0,he,Me,null),Pe>>=1,we>>=1}}else if(Le.length>0){if(j&&ye){let Pe=ue(Le[0]);t.texStorage2D(i.TEXTURE_2D,Ue,be,Pe.width,Pe.height)}for(let Pe=0,we=Le.length;Pe<we;Pe++)fe=Le[Pe],j?Re&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,he,Me,fe):t.texImage2D(i.TEXTURE_2D,Pe,be,he,Me,fe);M.generateMipmaps=!1}else if(j){if(ye){let Pe=ue(Y);t.texStorage2D(i.TEXTURE_2D,Ue,be,Pe.width,Pe.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Me,Y)}else t.texImage2D(i.TEXTURE_2D,0,be,he,Me,Y);m(M)&&h(E),U.__version=b.version,M.onUpdate&&M.onUpdate(M)}O.__version=M.version}function W(O,M,z){if(M.image.length!==6)return;let E=me(O,M),v=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+z);let b=n.get(v);if(v.version!==b.__version||E===!0){t.activeTexture(i.TEXTURE0+z);let U=Ut.getPrimaries(Ut.workingColorSpace),I=M.colorSpace===Rn?null:Ut.getPrimaries(M.colorSpace),V=M.colorSpace===Rn||U===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let Q=M.isCompressedTexture||M.image[0].isCompressedTexture,Y=M.image[0]&&M.image[0].isDataTexture,he=[];for(let we=0;we<6;we++)!Q&&!Y?he[we]=y(M.image[we],!0,r.maxCubemapSize):he[we]=Y?M.image[we].image:M.image[we],he[we]=ve(M,he[we]);let Me=he[0],be=s.convert(M.format,M.colorSpace),fe=s.convert(M.type),Le=A(M.internalFormat,be,fe,M.colorSpace),j=M.isVideoTexture!==!0,ye=b.__version===void 0||E===!0,Re=v.dataReady,Ue=S(M,Me);se(i.TEXTURE_CUBE_MAP,M);let Pe;if(Q){j&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Le,Me.width,Me.height);for(let we=0;we<6;we++){Pe=he[we].mipmaps;for(let Ne=0;Ne<Pe.length;Ne++){let De=Pe[Ne];M.format!==Wn?be!==null?j?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne,0,0,De.width,De.height,be,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne,Le,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne,0,0,De.width,De.height,be,fe,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne,Le,De.width,De.height,0,be,fe,De.data)}}}else{if(Pe=M.mipmaps,j&&ye){Pe.length>0&&Ue++;let we=ue(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Le,we.width,we.height)}for(let we=0;we<6;we++)if(Y){j?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,he[we].width,he[we].height,be,fe,he[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Le,he[we].width,he[we].height,0,be,fe,he[we].data);for(let Ne=0;Ne<Pe.length;Ne++){let Oe=Pe[Ne].image[we].image;j?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne+1,0,0,Oe.width,Oe.height,be,fe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne+1,Le,Oe.width,Oe.height,0,be,fe,Oe.data)}}else{j?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,be,fe,he[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Le,be,fe,he[we]);for(let Ne=0;Ne<Pe.length;Ne++){let De=Pe[Ne];j?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne+1,0,0,be,fe,De.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne+1,Le,be,fe,De.image[we])}}}m(M)&&h(i.TEXTURE_CUBE_MAP),b.__version=v.version,M.onUpdate&&M.onUpdate(M)}O.__version=M.version}function ae(O,M,z,E,v,b){let U=s.convert(z.format,z.colorSpace),I=s.convert(z.type),V=A(z.internalFormat,U,I,z.colorSpace),Q=n.get(M),Y=n.get(z);if(Y.__renderTarget=M,!Q.__hasExternalTextures){let he=Math.max(1,M.width>>b),Me=Math.max(1,M.height>>b);v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?t.texImage3D(v,b,V,he,Me,M.depth,0,U,I,null):t.texImage2D(v,b,V,he,Me,0,U,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),X(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,v,Y.__webglTexture,0,Se(M)):(v===i.TEXTURE_2D||v>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&v<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,v,Y.__webglTexture,b),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(O,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,O),M.depthBuffer){let E=M.depthTexture,v=E&&E.isDepthTexture?E.type:null,b=x(M.stencilBuffer,v),U=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=Se(M);X(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,b,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,b,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,b,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,O)}else{let E=M.textures;for(let v=0;v<E.length;v++){let b=E[v],U=s.convert(b.format,b.colorSpace),I=s.convert(b.type),V=A(b.internalFormat,U,I,b.colorSpace),Q=Se(M);z&&X(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,V,M.width,M.height):X(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,V,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,V,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(O,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=n.get(M.depthTexture);E.__renderTarget=M,(!E.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let v=E.__webglTexture,b=Se(M);if(M.depthTexture.format===Us)X(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,v,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,v,0);else if(M.depthTexture.format===Ys)X(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,v,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,v,0);else throw new Error("Unknown depthTexture format")}function oe(O){let M=n.get(O),z=O.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==O.depthTexture){let E=O.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),E){let v=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,E.removeEventListener("dispose",v)};E.addEventListener("dispose",v),M.__depthDisposeCallback=v}M.__boundDepthTexture=E}if(O.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let E=O.texture.mipmaps;E&&E.length>0?ie(M.__webglFramebuffer[0],O):ie(M.__webglFramebuffer,O)}else if(z){M.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[E]),M.__webglDepthbuffer[E]===void 0)M.__webglDepthbuffer[E]=i.createRenderbuffer(),J(M.__webglDepthbuffer[E],O,!1);else{let v=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=M.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,v,i.RENDERBUFFER,b)}}else{let E=O.texture.mipmaps;if(E&&E.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),J(M.__webglDepthbuffer,O,!1);else{let v=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,v,i.RENDERBUFFER,b)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(O,M,z){let E=n.get(O);M!==void 0&&ae(E.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&oe(O)}function T(O){let M=O.texture,z=n.get(O),E=n.get(M);O.addEventListener("dispose",D);let v=O.textures,b=O.isWebGLCubeRenderTarget===!0,U=v.length>1;if(U||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=M.version,o.memory.textures++),b){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let V=0;V<M.mipmaps.length;V++)z.__webglFramebuffer[I][V]=i.createFramebuffer()}else z.__webglFramebuffer[I]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<M.mipmaps.length;I++)z.__webglFramebuffer[I]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(U)for(let I=0,V=v.length;I<V;I++){let Q=n.get(v[I]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&X(O)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<v.length;I++){let V=v[I];z.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[I]);let Q=s.convert(V.format,V.colorSpace),Y=s.convert(V.type),he=A(V.internalFormat,Q,Y,V.colorSpace,O.isXRRenderTarget===!0),Me=Se(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,he,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,z.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),J(z.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(b){t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),se(i.TEXTURE_CUBE_MAP,M);for(let I=0;I<6;I++)if(M.mipmaps&&M.mipmaps.length>0)for(let V=0;V<M.mipmaps.length;V++)ae(z.__webglFramebuffer[I][V],O,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V);else ae(z.__webglFramebuffer[I],O,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(M)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let I=0,V=v.length;I<V;I++){let Q=v[I],Y=n.get(Q),he=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(he=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Y.__webglTexture),se(he,Q),ae(z.__webglFramebuffer,O,Q,i.COLOR_ATTACHMENT0+I,he,0),m(Q)&&h(he)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(I=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,E.__webglTexture),se(I,M),M.mipmaps&&M.mipmaps.length>0)for(let V=0;V<M.mipmaps.length;V++)ae(z.__webglFramebuffer[V],O,M,i.COLOR_ATTACHMENT0,I,V);else ae(z.__webglFramebuffer,O,M,i.COLOR_ATTACHMENT0,I,0);m(M)&&h(I),t.unbindTexture()}O.depthBuffer&&oe(O)}function Z(O){let M=O.textures;for(let z=0,E=M.length;z<E;z++){let v=M[z];if(m(v)){let b=w(O),U=n.get(v).__webglTexture;t.bindTexture(b,U),h(b),t.unbindTexture()}}}let te=[],re=[];function ee(O){if(O.samples>0){if(X(O)===!1){let M=O.textures,z=O.width,E=O.height,v=i.COLOR_BUFFER_BIT,b=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(O),I=M.length>1;if(I)for(let Q=0;Q<M.length;Q++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let V=O.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let Q=0;Q<M.length;Q++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(v|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(v|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[Q]);let Y=n.get(M[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,z,E,0,0,z,E,v,i.NEAREST),l===!0&&(te.length=0,re.length=0,te.push(i.COLOR_ATTACHMENT0+Q),O.depthBuffer&&O.resolveDepthBuffer===!1&&(te.push(b),re.push(b),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let Q=0;Q<M.length;Q++){t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,U.__webglColorRenderbuffer[Q]);let Y=n.get(M[Q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let M=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(O){return Math.min(r.maxSamples,O.samples)}function X(O){let M=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ce(O){let M=o.render.frame;d.get(O)!==M&&(d.set(O,M),O.update())}function ve(O,M){let z=O.colorSpace,E=O.format,v=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||z!==Hr&&z!==Rn&&(Ut.getTransfer(z)===Gt?(E!==Wn||v!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function ue(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=L,this.setTexture3D=le,this.setTextureCube=ne,this.rebindTextures=F,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=X}function O2(i,e){function t(n,r=Rn){let s,o=Ut.getTransfer(r);if(n===hi)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===zu)return i.RGB;if(n===Wn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===ku)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Jo)if(o===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===zl||n===kl||n===Vl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Hl||n===Wl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gl||n===Hl)return o===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===oc||n===ac)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===sc)return o===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===uc||n===hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===lc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:z2,fragmentShader:k2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ir{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,p=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new ah,h={},w=t.getContextAttributes(),A=null,x=null,S=[],C=[],D=new Ke,G=null,R=new Un;R.viewport=new Ot;let _=new Un;_.viewport=new Ot;let P=[R,_],N=new xl,q=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=S[B];return W===void 0&&(W=new Bs,S[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=S[B];return W===void 0&&(W=new Bs,S[B]=W),W.getGripSpace()},this.getHand=function(B){let W=S[B];return W===void 0&&(W=new Bs,S[B]=W),W.getHandSpace()};function K(B){let W=C.indexOf(B.inputSource);if(W===-1)return;let ae=S[W];ae!==void 0&&(ae.update(B.inputSource,B.frame,c||o),ae.dispatchEvent({type:B.type,data:B.inputSource}))}function L(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",le);for(let B=0;B<S.length;B++){let W=C[B];W!==null&&(C[B]=null,S[B].disconnect(W))}q=null,H=null,m.reset();for(let B in h)delete h[B];e.setRenderTarget(A),f=null,p=null,u=null,r=null,x=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",L),r.addEventListener("inputsourceschange",le),w.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,J=null,ie=null;w.depth&&(ie=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=w.stencil?Ys:Us,J=w.stencil?qs:Er);let oe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(oe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new _i(p.textureWidth,p.textureHeight,{format:Wn,type:hi,depthTexture:new Zr(p.textureWidth,p.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new _i(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(B){for(let W=0;W<B.removed.length;W++){let ae=B.removed[W],J=C.indexOf(ae);J>=0&&(C[J]=null,S[J].disconnect(ae))}for(let W=0;W<B.added.length;W++){let ae=B.added[W],J=C.indexOf(ae);if(J===-1){for(let oe=0;oe<S.length;oe++)if(oe>=C.length){C.push(ae),J=oe;break}else if(C[oe]===null){C[oe]=ae,J=oe;break}if(J===-1)break}let ie=S[J];ie&&ie.connect(ae)}}let ne=new pe,_e=new pe;function xe(B,W,ae){ne.setFromMatrixPosition(W.matrixWorld),_e.setFromMatrixPosition(ae.matrixWorld);let J=ne.distanceTo(_e),ie=W.projectionMatrix.elements,oe=ae.projectionMatrix.elements,F=ie[14]/(ie[10]-1),T=ie[14]/(ie[10]+1),Z=(ie[9]+1)/ie[5],te=(ie[9]-1)/ie[5],re=(ie[8]-1)/ie[0],ee=(oe[8]+1)/oe[0],Se=F*re,X=F*ee,ce=J/(-re+ee),ve=ce*-re;if(W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ve),B.translateZ(ce),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ie[10]===-1)B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let ue=F+ce,O=T+ce,M=Se-ve,z=X+(J-ve),E=Z*T/O*ue,v=te*T/O*ue;B.projectionMatrix.makePerspective(M,z,E,v,ue,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function Te(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let W=B.near,ae=B.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),N.near=_.near=R.near=W,N.far=_.far=R.far=ae,(q!==N.near||H!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),q=N.near,H=N.far),N.layers.mask=B.layers.mask|6,R.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;let J=B.parent,ie=N.cameras;Te(N,J);for(let oe=0;oe<ie.length;oe++)Te(ie[oe],J);ie.length===2?xe(N,R,_):N.projectionMatrix.copy(R.projectionMatrix),se(B,N,J)};function se(B,W,ae){ae===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(ae.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=$a*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(B){return h[B]};let me=null;function de(B,W){if(d=W.getViewerPose(c||o),g=W,d!==null){let ae=d.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let J=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,J=!0);for(let T=0;T<ae.length;T++){let Z=ae[T],te=null;if(f!==null)te=f.getViewport(Z);else{let ee=u.getViewSubImage(p,Z);te=ee.viewport,T===0&&(e.setRenderTargetTextures(x,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(x))}let re=P[T];re===void 0&&(re=new Un,re.layers.enable(T),re.viewport=new Ot,P[T]=re),re.matrix.fromArray(Z.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Z.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(te.x,te.y,te.width,te.height),T===0&&(N.matrix.copy(re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),J===!0&&N.cameras.push(re)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let T=u.getDepthInformation(ae[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(ie&&ie.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<ae.length;T++){let Z=ae[T].camera;if(Z){let te=h[Z];te||(te=new Fo,h[Z]=te);let re=u.getCameraImage(Z);te.sourceTexture=re}}}}for(let ae=0;ae<S.length;ae++){let J=C[ae],ie=S[ae];J!==null&&ie!==void 0&&ie.update(J,W,c||o)}me&&me(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let $=new Cd;$.setAnimationLoop(de),this.setAnimationLoop=function(B){me=B},this.dispose=function(){}}},ns=new fn,V2=new lt;function G2(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Wu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,A,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),d(m,h)):h.isMeshStandardMaterial?(s(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,x)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,w,A):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===bn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===bn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let w=e.get(h),A=w.envMap,x=w.envMapRotation;A&&(m.envMap.value=A,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(ns)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,w,A){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=A*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){let w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function H2(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){let x=A.program;n.uniformBlockBinding(w,x)}function c(w,A){let x=r[w.id];x===void 0&&(g(w),x=d(w),r[w.id]=x,w.addEventListener("dispose",m));let S=A.program;n.updateUBOMapping(w,S);let C=e.render.frame;s[w.id]!==C&&(p(w),s[w.id]=C)}function d(w){let A=u();w.__bindingPointIndex=A;let x=i.createBuffer(),S=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let A=r[w.id],x=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,D=x.length;C<D;C++){let G=Array.isArray(x[C])?x[C]:[x[C]];for(let R=0,_=G.length;R<_;R++){let P=G[R];if(f(P,C,R,S)===!0){let N=P.__offset,q=Array.isArray(P.value)?P.value:[P.value],H=0;for(let K=0;K<q.length;K++){let L=q[K],le=y(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+H,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,H),H+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,A,x,S){let C=w.value,D=A+"_"+x;if(S[D]===void 0)return typeof C=="number"||typeof C=="boolean"?S[D]=C:S[D]=C.clone(),!0;{let G=S[D];if(typeof C=="number"||typeof C=="boolean"){if(G!==C)return S[D]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function g(w){let A=w.uniforms,x=0,S=16;for(let D=0,G=A.length;D<G;D++){let R=Array.isArray(A[D])?A[D]:[A[D]];for(let _=0,P=R.length;_<P;_++){let N=R[_],q=Array.isArray(N.value)?N.value:[N.value];for(let H=0,K=q.length;H<K;H++){let L=q[H],le=y(L),ne=x%S,_e=ne%le.boundary,xe=ne+_e;x+=_e,xe!==0&&S-xe<le.storage&&(x+=S-xe),N.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=le.storage}}}let C=x%S;return C>0&&(x+=S-C),w.__size=x,w.__cache={},this}function y(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function m(w){let A=w.target;A.removeEventListener("dispose",m);let x=o.indexOf(A.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function h(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var xc=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,h=null,w=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=kt;let C=0,D=0,G=null,R=-1,_=null,P=new Ot,N=new Ot,q=null,H=new Ve(0),K=0,L=t.width,le=t.height,ne=1,_e=null,xe=null,Te=new Ot(0,0,L,le),se=new Ot(0,0,L,le),me=!1,de=new Vs,$=!1,B=!1,W=new lt,ae=new pe,J=new Ot,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function F(){return G===null?ne:1}let T=n;function Z(k,ge){return t.getContext(k,ge)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),T===null){let ge="webgl2";if(T=Z(ge,k),T===null)throw Z(ge)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let te,re,ee,Se,X,ce,ve,ue,O,M,z,E,v,b,U,I,V,Q,Y,he,Me,be,fe,Le;function j(){te=new ag(T),te.init(),be=new O2(T,te),re=new eg(T,te,e,be),ee=new F2(T,te),re.reversedDepthBuffer&&p&&ee.buffers.depth.setReversed(!0),Se=new ug(T),X=new S2,ce=new B2(T,te,ee,X,re,be,Se),ve=new ng(x),ue=new og(x),O=new g0(T),fe=new j1(T,O),M=new lg(T,O,Se,fe),z=new fg(T,M,O,Se),Y=new hg(T,re,ce),I=new tg(X),E=new M2(x,ve,ue,te,re,fe,I),v=new G2(x,X),b=new T2,U=new P2(te),Q=new K1(x,ve,ue,ee,z,f,l),V=new U2(x,z,re),Le=new H2(T,Se,re,ee),he=new Q1(T,te,Se),Me=new cg(T,te,Se),Se.programs=E.programs,x.capabilities=re,x.extensions=te,x.properties=X,x.renderLists=b,x.shadowMap=V,x.state=ee,x.info=Se}j();let ye=new lh(x,T);this.xr=ye,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let k=te.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=te.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(k){k!==void 0&&(ne=k,this.setSize(L,le,!1))},this.getSize=function(k){return k.set(L,le)},this.setSize=function(k,ge,Ee=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,le=ge,t.width=Math.floor(k*ne),t.height=Math.floor(ge*ne),Ee===!0&&(t.style.width=k+"px",t.style.height=ge+"px"),this.setViewport(0,0,k,ge)},this.getDrawingBufferSize=function(k){return k.set(L*ne,le*ne).floor()},this.setDrawingBufferSize=function(k,ge,Ee){L=k,le=ge,ne=Ee,t.width=Math.floor(k*Ee),t.height=Math.floor(ge*Ee),this.setViewport(0,0,k,ge)},this.getCurrentViewport=function(k){return k.copy(P)},this.getViewport=function(k){return k.copy(Te)},this.setViewport=function(k,ge,Ee,Ie){k.isVector4?Te.set(k.x,k.y,k.z,k.w):Te.set(k,ge,Ee,Ie),ee.viewport(P.copy(Te).multiplyScalar(ne).round())},this.getScissor=function(k){return k.copy(se)},this.setScissor=function(k,ge,Ee,Ie){k.isVector4?se.set(k.x,k.y,k.z,k.w):se.set(k,ge,Ee,Ie),ee.scissor(N.copy(se).multiplyScalar(ne).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(k){ee.setScissorTest(me=k)},this.setOpaqueSort=function(k){_e=k},this.setTransparentSort=function(k){xe=k},this.getClearColor=function(k){return k.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(k=!0,ge=!0,Ee=!0){let Ie=0;if(k){let Ae=!1;if(G!==null){let Be=G.texture.format;Ae=Be===Bl||Be===Fl||Be===Nl}if(Ae){let Be=G.texture.type,ze=Be===hi||Be===Er||Be===Xs||Be===qs||Be===Ll||Be===Dl,He=Q.getClearColor(),Xe=Q.getClearAlpha(),$e=He.r,et=He.g,Je=He.b;ze?(g[0]=$e,g[1]=et,g[2]=Je,g[3]=Xe,T.clearBufferuiv(T.COLOR,0,g)):(y[0]=$e,y[1]=et,y[2]=Je,y[3]=Xe,T.clearBufferiv(T.COLOR,0,y))}else Ie|=T.COLOR_BUFFER_BIT}ge&&(Ie|=T.DEPTH_BUFFER_BIT),Ee&&(Ie|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Q.dispose(),b.dispose(),U.dispose(),X.dispose(),ve.dispose(),ue.dispose(),z.dispose(),fe.dispose(),Le.dispose(),E.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",at),ye.removeEventListener("sessionend",wt),ut.stop()};function Re(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let k=Se.autoReset,ge=V.enabled,Ee=V.autoUpdate,Ie=V.needsUpdate,Ae=V.type;j(),Se.autoReset=k,V.enabled=ge,V.autoUpdate=Ee,V.needsUpdate=Ie,V.type=Ae}function Pe(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function we(k){let ge=k.target;ge.removeEventListener("dispose",we),Ne(ge)}function Ne(k){De(k),X.remove(k)}function De(k){let ge=X.get(k).programs;ge!==void 0&&(ge.forEach(function(Ee){E.releaseProgram(Ee)}),k.isShaderMaterial&&E.releaseShaderCache(k))}this.renderBufferDirect=function(k,ge,Ee,Ie,Ae,Be){ge===null&&(ge=ie);let ze=Ae.isMesh&&Ae.matrixWorld.determinant()<0,He=Bt(k,ge,Ee,Ie,Ae);ee.setMaterial(Ie,ze);let Xe=Ee.index,$e=1;if(Ie.wireframe===!0){if(Xe=M.getWireframeAttribute(Ee),Xe===void 0)return;$e=2}let et=Ee.drawRange,Je=Ee.attributes.position,dt=et.start*$e,At=(et.start+et.count)*$e;Be!==null&&(dt=Math.max(dt,Be.start*$e),At=Math.min(At,(Be.start+Be.count)*$e)),Xe!==null?(dt=Math.max(dt,0),At=Math.min(At,Xe.count)):Je!=null&&(dt=Math.max(dt,0),At=Math.min(At,Je.count));let zt=At-dt;if(zt<0||zt===1/0)return;fe.setup(Ae,Ie,He,Ee,Xe);let Vt,Dt=he;if(Xe!==null&&(Vt=O.get(Xe),Dt=Me,Dt.setIndex(Vt)),Ae.isMesh)Ie.wireframe===!0?(ee.setLineWidth(Ie.wireframeLinewidth*F()),Dt.setMode(T.LINES)):Dt.setMode(T.TRIANGLES);else if(Ae.isLine){let tt=Ie.linewidth;tt===void 0&&(tt=1),ee.setLineWidth(tt*F()),Ae.isLineSegments?Dt.setMode(T.LINES):Ae.isLineLoop?Dt.setMode(T.LINE_LOOP):Dt.setMode(T.LINE_STRIP)}else Ae.isPoints?Dt.setMode(T.POINTS):Ae.isSprite&&Dt.setMode(T.TRIANGLES);if(Ae.isBatchedMesh)if(Ae._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount,Ae._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let tt=Ae._multiDrawStarts,Kt=Ae._multiDrawCounts,It=Ae._multiDrawCount,sn=Xe?O.get(Xe).bytesPerElement:1,$i=X.get(Ie).currentProgram.getUniforms();for(let Vn=0;Vn<It;Vn++)$i.setValue(T,"_gl_DrawID",Vn),Dt.render(tt[Vn]/sn,Kt[Vn])}else if(Ae.isInstancedMesh)Dt.renderInstances(dt,zt,Ae.count);else if(Ee.isInstancedBufferGeometry){let tt=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,Kt=Math.min(Ee.instanceCount,tt);Dt.renderInstances(dt,zt,Kt)}else Dt.render(dt,zt)};function Oe(k,ge,Ee){k.transparent===!0&&k.side===ht&&k.forceSinglePass===!1?(k.side=bn,k.needsUpdate=!0,Tt(k,ge,Ee),k.side=Ii,k.needsUpdate=!0,Tt(k,ge,Ee),k.side=ht):Tt(k,ge,Ee)}this.compile=function(k,ge,Ee=null){Ee===null&&(Ee=k),h=U.get(Ee),h.init(ge),A.push(h),Ee.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(ge.layers)&&(h.pushLight(Ae),Ae.castShadow&&h.pushShadow(Ae))}),k!==Ee&&k.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(ge.layers)&&(h.pushLight(Ae),Ae.castShadow&&h.pushShadow(Ae))}),h.setupLights();let Ie=new Set;return k.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let Be=Ae.material;if(Be)if(Array.isArray(Be))for(let ze=0;ze<Be.length;ze++){let He=Be[ze];Oe(He,Ee,Ae),Ie.add(He)}else Oe(Be,Ee,Ae),Ie.add(Be)}),h=A.pop(),Ie},this.compileAsync=function(k,ge,Ee=null){let Ie=this.compile(k,ge,Ee);return new Promise(Ae=>{function Be(){if(Ie.forEach(function(ze){X.get(ze).currentProgram.isReady()&&Ie.delete(ze)}),Ie.size===0){Ae(k);return}setTimeout(Be,10)}te.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ge=null;function st(k){Ge&&Ge(k)}function at(){ut.stop()}function wt(){ut.start()}let ut=new Cd;ut.setAnimationLoop(st),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(k){Ge=k,ye.setAnimationLoop(k),k===null?ut.stop():ut.start()},ye.addEventListener("sessionstart",at),ye.addEventListener("sessionend",wt),this.render=function(k,ge){if(ge!==void 0&&ge.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.parent===null&&ge.matrixWorldAutoUpdate===!0&&ge.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(ge),ge=ye.getCamera()),k.isScene===!0&&k.onBeforeRender(x,k,ge,G),h=U.get(k,A.length),h.init(ge),A.push(h),W.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),de.setFromProjectionMatrix(W,Ri,ge.reversedDepth),B=this.localClippingEnabled,$=I.init(this.clippingPlanes,B),m=b.get(k,w.length),m.init(),w.push(m),ye.enabled===!0&&ye.isPresenting===!0){let Be=x.xr.getDepthSensingMesh();Be!==null&&Ye(Be,ge,-1/0,x.sortObjects)}Ye(k,ge,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(_e,xe),oe=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,oe&&Q.addToRenderList(m,k),this.info.render.frame++,$===!0&&I.beginShadows();let Ee=h.state.shadowsArray;V.render(Ee,k,ge),$===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ie=m.opaque,Ae=m.transmissive;if(h.setupLights(),ge.isArrayCamera){let Be=ge.cameras;if(Ae.length>0)for(let ze=0,He=Be.length;ze<He;ze++){let Xe=Be[ze];Ze(Ie,Ae,k,Xe)}oe&&Q.render(k);for(let ze=0,He=Be.length;ze<He;ze++){let Xe=Be[ze];Qe(m,k,Xe,Xe.viewport)}}else Ae.length>0&&Ze(Ie,Ae,k,ge),oe&&Q.render(k),Qe(m,k,ge);G!==null&&D===0&&(ce.updateMultisampleRenderTarget(G),ce.updateRenderTargetMipmap(G)),k.isScene===!0&&k.onAfterRender(x,k,ge),fe.resetDefaultState(),R=-1,_=null,A.pop(),A.length>0?(h=A[A.length-1],$===!0&&I.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ye(k,ge,Ee,Ie){if(k.visible===!1)return;if(k.layers.test(ge.layers)){if(k.isGroup)Ee=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ge);else if(k.isLight)h.pushLight(k),k.castShadow&&h.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||de.intersectsSprite(k)){Ie&&J.setFromMatrixPosition(k.matrixWorld).applyMatrix4(W);let ze=z.update(k),He=k.material;He.visible&&m.push(k,ze,He,Ee,J.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||de.intersectsObject(k))){let ze=z.update(k),He=k.material;if(Ie&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),J.copy(k.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),J.copy(ze.boundingSphere.center)),J.applyMatrix4(k.matrixWorld).applyMatrix4(W)),Array.isArray(He)){let Xe=ze.groups;for(let $e=0,et=Xe.length;$e<et;$e++){let Je=Xe[$e],dt=He[Je.materialIndex];dt&&dt.visible&&m.push(k,ze,dt,Ee,J.z,Je)}}else He.visible&&m.push(k,ze,He,Ee,J.z,null)}}let Be=k.children;for(let ze=0,He=Be.length;ze<He;ze++)Ye(Be[ze],ge,Ee,Ie)}function Qe(k,ge,Ee,Ie){let Ae=k.opaque,Be=k.transmissive,ze=k.transparent;h.setupLightsView(Ee),$===!0&&I.setGlobalState(x.clippingPlanes,Ee),Ie&&ee.viewport(P.copy(Ie)),Ae.length>0&&vt(Ae,ge,Ee),Be.length>0&&vt(Be,ge,Ee),ze.length>0&&vt(ze,ge,Ee),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Ze(k,ge,Ee,Ie){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Ie.id]===void 0&&(h.state.transmissionRenderTarget[Ie.id]=new _i(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Cr:hi,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let Be=h.state.transmissionRenderTarget[Ie.id],ze=Ie.viewport||P;Be.setSize(ze.z*x.transmissionResolutionScale,ze.w*x.transmissionResolutionScale);let He=x.getRenderTarget(),Xe=x.getActiveCubeFace(),$e=x.getActiveMipmapLevel();x.setRenderTarget(Be),x.getClearColor(H),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),oe&&Q.render(Ee);let et=x.toneMapping;x.toneMapping=ar;let Je=Ie.viewport;if(Ie.viewport!==void 0&&(Ie.viewport=void 0),h.setupLightsView(Ie),$===!0&&I.setGlobalState(x.clippingPlanes,Ie),vt(k,Ee,Ie),ce.updateMultisampleRenderTarget(Be),ce.updateRenderTargetMipmap(Be),te.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let At=0,zt=ge.length;At<zt;At++){let Vt=ge[At],Dt=Vt.object,tt=Vt.geometry,Kt=Vt.material,It=Vt.group;if(Kt.side===ht&&Dt.layers.test(Ie.layers)){let sn=Kt.side;Kt.side=bn,Kt.needsUpdate=!0,Mt(Dt,Ee,Ie,tt,Kt,It),Kt.side=sn,Kt.needsUpdate=!0,dt=!0}}dt===!0&&(ce.updateMultisampleRenderTarget(Be),ce.updateRenderTargetMipmap(Be))}x.setRenderTarget(He,Xe,$e),x.setClearColor(H,K),Je!==void 0&&(Ie.viewport=Je),x.toneMapping=et}function vt(k,ge,Ee){let Ie=ge.isScene===!0?ge.overrideMaterial:null;for(let Ae=0,Be=k.length;Ae<Be;Ae++){let ze=k[Ae],He=ze.object,Xe=ze.geometry,$e=ze.group,et=ze.material;et.allowOverride===!0&&Ie!==null&&(et=Ie),He.layers.test(Ee.layers)&&Mt(He,ge,Ee,Xe,et,$e)}}function Mt(k,ge,Ee,Ie,Ae,Be){k.onBeforeRender(x,ge,Ee,Ie,Ae,Be),k.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Ae.onBeforeRender(x,ge,Ee,Ie,k,Be),Ae.transparent===!0&&Ae.side===ht&&Ae.forceSinglePass===!1?(Ae.side=bn,Ae.needsUpdate=!0,x.renderBufferDirect(Ee,ge,Ie,Ae,k,Be),Ae.side=Ii,Ae.needsUpdate=!0,x.renderBufferDirect(Ee,ge,Ie,Ae,k,Be),Ae.side=ht):x.renderBufferDirect(Ee,ge,Ie,Ae,k,Be),k.onAfterRender(x,ge,Ee,Ie,Ae,Be)}function Tt(k,ge,Ee){ge.isScene!==!0&&(ge=ie);let Ie=X.get(k),Ae=h.state.lights,Be=h.state.shadowsArray,ze=Ae.state.version,He=E.getParameters(k,Ae.state,Be,ge,Ee),Xe=E.getProgramCacheKey(He),$e=Ie.programs;Ie.environment=k.isMeshStandardMaterial?ge.environment:null,Ie.fog=ge.fog,Ie.envMap=(k.isMeshStandardMaterial?ue:ve).get(k.envMap||Ie.environment),Ie.envMapRotation=Ie.environment!==null&&k.envMap===null?ge.environmentRotation:k.envMapRotation,$e===void 0&&(k.addEventListener("dispose",we),$e=new Map,Ie.programs=$e);let et=$e.get(Xe);if(et!==void 0){if(Ie.currentProgram===et&&Ie.lightsStateVersion===ze)return qt(k,He),et}else He.uniforms=E.getUniforms(k),k.onBeforeCompile(He,x),et=E.acquireProgram(He,Xe),$e.set(Xe,et),Ie.uniforms=He.uniforms;let Je=Ie.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Je.clippingPlanes=I.uniform),qt(k,He),Ie.needsLights=Kn(k),Ie.lightsStateVersion=ze,Ie.needsLights&&(Je.ambientLightColor.value=Ae.state.ambient,Je.lightProbe.value=Ae.state.probe,Je.directionalLights.value=Ae.state.directional,Je.directionalLightShadows.value=Ae.state.directionalShadow,Je.spotLights.value=Ae.state.spot,Je.spotLightShadows.value=Ae.state.spotShadow,Je.rectAreaLights.value=Ae.state.rectArea,Je.ltc_1.value=Ae.state.rectAreaLTC1,Je.ltc_2.value=Ae.state.rectAreaLTC2,Je.pointLights.value=Ae.state.point,Je.pointLightShadows.value=Ae.state.pointShadow,Je.hemisphereLights.value=Ae.state.hemi,Je.directionalShadowMap.value=Ae.state.directionalShadowMap,Je.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,Je.spotShadowMap.value=Ae.state.spotShadowMap,Je.spotLightMatrix.value=Ae.state.spotLightMatrix,Je.spotLightMap.value=Ae.state.spotLightMap,Je.pointShadowMap.value=Ae.state.pointShadowMap,Je.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Ie.currentProgram=et,Ie.uniformsList=null,et}function Jt(k){if(k.uniformsList===null){let ge=k.currentProgram.getUniforms();k.uniformsList=Ks.seqWithValue(ge.seq,k.uniforms)}return k.uniformsList}function qt(k,ge){let Ee=X.get(k);Ee.outputColorSpace=ge.outputColorSpace,Ee.batching=ge.batching,Ee.batchingColor=ge.batchingColor,Ee.instancing=ge.instancing,Ee.instancingColor=ge.instancingColor,Ee.instancingMorph=ge.instancingMorph,Ee.skinning=ge.skinning,Ee.morphTargets=ge.morphTargets,Ee.morphNormals=ge.morphNormals,Ee.morphColors=ge.morphColors,Ee.morphTargetsCount=ge.morphTargetsCount,Ee.numClippingPlanes=ge.numClippingPlanes,Ee.numIntersection=ge.numClipIntersection,Ee.vertexAlphas=ge.vertexAlphas,Ee.vertexTangents=ge.vertexTangents,Ee.toneMapping=ge.toneMapping}function Bt(k,ge,Ee,Ie,Ae){ge.isScene!==!0&&(ge=ie),ce.resetTextureUnits();let Be=ge.fog,ze=Ie.isMeshStandardMaterial?ge.environment:null,He=G===null?x.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Hr,Xe=(Ie.isMeshStandardMaterial?ue:ve).get(Ie.envMap||ze),$e=Ie.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,et=!!Ee.attributes.tangent&&(!!Ie.normalMap||Ie.anisotropy>0),Je=!!Ee.morphAttributes.position,dt=!!Ee.morphAttributes.normal,At=!!Ee.morphAttributes.color,zt=ar;Ie.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(zt=x.toneMapping);let Vt=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,Dt=Vt!==void 0?Vt.length:0,tt=X.get(Ie),Kt=h.state.lights;if($===!0&&(B===!0||k!==_)){let on=k===_&&Ie.id===R;I.setState(Ie,k,on)}let It=!1;Ie.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Kt.state.version||tt.outputColorSpace!==He||Ae.isBatchedMesh&&tt.batching===!1||!Ae.isBatchedMesh&&tt.batching===!0||Ae.isBatchedMesh&&tt.batchingColor===!0&&Ae.colorTexture===null||Ae.isBatchedMesh&&tt.batchingColor===!1&&Ae.colorTexture!==null||Ae.isInstancedMesh&&tt.instancing===!1||!Ae.isInstancedMesh&&tt.instancing===!0||Ae.isSkinnedMesh&&tt.skinning===!1||!Ae.isSkinnedMesh&&tt.skinning===!0||Ae.isInstancedMesh&&tt.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&tt.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&tt.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&tt.instancingMorph===!1&&Ae.morphTexture!==null||tt.envMap!==Xe||Ie.fog===!0&&tt.fog!==Be||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==I.numPlanes||tt.numIntersection!==I.numIntersection)||tt.vertexAlphas!==$e||tt.vertexTangents!==et||tt.morphTargets!==Je||tt.morphNormals!==dt||tt.morphColors!==At||tt.toneMapping!==zt||tt.morphTargetsCount!==Dt)&&(It=!0):(It=!0,tt.__version=Ie.version);let sn=tt.currentProgram;It===!0&&(sn=Tt(Ie,ge,Ae));let $i=!1,Vn=!1,Oi=!1,Yt=sn.getUniforms(),Fn=tt.uniforms;if(ee.useProgram(sn.program)&&($i=!0,Vn=!0,Oi=!0),Ie.id!==R&&(R=Ie.id,Vn=!0),$i||_!==k){ee.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Yt.setValue(T,"projectionMatrix",k.projectionMatrix),Yt.setValue(T,"viewMatrix",k.matrixWorldInverse);let un=Yt.map.cameraPosition;un!==void 0&&un.setValue(T,ae.setFromMatrixPosition(k.matrixWorld)),re.logarithmicDepthBuffer&&Yt.setValue(T,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(Ie.isMeshPhongMaterial||Ie.isMeshToonMaterial||Ie.isMeshLambertMaterial||Ie.isMeshBasicMaterial||Ie.isMeshStandardMaterial||Ie.isShaderMaterial)&&Yt.setValue(T,"isOrthographic",k.isOrthographicCamera===!0),_!==k&&(_=k,Vn=!0,Oi=!0)}if(Ae.isSkinnedMesh){Yt.setOptional(T,Ae,"bindMatrix"),Yt.setOptional(T,Ae,"bindMatrixInverse");let on=Ae.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Yt.setValue(T,"boneTexture",on.boneTexture,ce))}Ae.isBatchedMesh&&(Yt.setOptional(T,Ae,"batchingTexture"),Yt.setValue(T,"batchingTexture",Ae._matricesTexture,ce),Yt.setOptional(T,Ae,"batchingIdTexture"),Yt.setValue(T,"batchingIdTexture",Ae._indirectTexture,ce),Yt.setOptional(T,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&Yt.setValue(T,"batchingColorTexture",Ae._colorsTexture,ce));let Zt=Ee.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&Y.update(Ae,Ee,sn),(Vn||tt.receiveShadow!==Ae.receiveShadow)&&(tt.receiveShadow=Ae.receiveShadow,Yt.setValue(T,"receiveShadow",Ae.receiveShadow)),Ie.isMeshGouraudMaterial&&Ie.envMap!==null&&(Fn.envMap.value=Xe,Fn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),Ie.isMeshStandardMaterial&&Ie.envMap===null&&ge.environment!==null&&(Fn.envMapIntensity.value=ge.environmentIntensity),Vn&&(Yt.setValue(T,"toneMappingExposure",x.toneMappingExposure),tt.needsLights&&$t(Fn,Oi),Be&&Ie.fog===!0&&v.refreshFogUniforms(Fn,Be),v.refreshMaterialUniforms(Fn,Ie,ne,le,h.state.transmissionRenderTarget[k.id]),Ks.upload(T,Jt(tt),Fn,ce)),Ie.isShaderMaterial&&Ie.uniformsNeedUpdate===!0&&(Ks.upload(T,Jt(tt),Fn,ce),Ie.uniformsNeedUpdate=!1),Ie.isSpriteMaterial&&Yt.setValue(T,"center",Ae.center),Yt.setValue(T,"modelViewMatrix",Ae.modelViewMatrix),Yt.setValue(T,"normalMatrix",Ae.normalMatrix),Yt.setValue(T,"modelMatrix",Ae.matrixWorld),Ie.isShaderMaterial||Ie.isRawShaderMaterial){let on=Ie.uniformsGroups;for(let un=0,Qn=on.length;un<Qn;un++){let ei=on[un];Le.update(ei,sn),Le.bind(ei,sn)}}return sn}function $t(k,ge){k.ambientLightColor.needsUpdate=ge,k.lightProbe.needsUpdate=ge,k.directionalLights.needsUpdate=ge,k.directionalLightShadows.needsUpdate=ge,k.pointLights.needsUpdate=ge,k.pointLightShadows.needsUpdate=ge,k.spotLights.needsUpdate=ge,k.spotLightShadows.needsUpdate=ge,k.rectAreaLights.needsUpdate=ge,k.hemisphereLights.needsUpdate=ge}function Kn(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(k,ge,Ee){let Ie=X.get(k);Ie.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,Ie.__autoAllocateDepthBuffer===!1&&(Ie.__useRenderToTexture=!1),X.get(k.texture).__webglTexture=ge,X.get(k.depthTexture).__webglTexture=Ie.__autoAllocateDepthBuffer?void 0:Ee,Ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ge){let Ee=X.get(k);Ee.__webglFramebuffer=ge,Ee.__useDefaultFramebuffer=ge===void 0};let jn=T.createFramebuffer();this.setRenderTarget=function(k,ge=0,Ee=0){G=k,C=ge,D=Ee;let Ie=!0,Ae=null,Be=!1,ze=!1;if(k){let Xe=X.get(k);if(Xe.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(T.FRAMEBUFFER,null),Ie=!1;else if(Xe.__webglFramebuffer===void 0)ce.setupRenderTarget(k);else if(Xe.__hasExternalTextures)ce.rebindTextures(k,X.get(k.texture).__webglTexture,X.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Je=k.depthTexture;if(Xe.__boundDepthTexture!==Je){if(Je!==null&&X.has(Je)&&(k.width!==Je.image.width||k.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(k)}}let $e=k.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(ze=!0);let et=X.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(et[ge])?Ae=et[ge][Ee]:Ae=et[ge],Be=!0):k.samples>0&&ce.useMultisampledRTT(k)===!1?Ae=X.get(k).__webglMultisampledFramebuffer:Array.isArray(et)?Ae=et[Ee]:Ae=et,P.copy(k.viewport),N.copy(k.scissor),q=k.scissorTest}else P.copy(Te).multiplyScalar(ne).floor(),N.copy(se).multiplyScalar(ne).floor(),q=me;if(Ee!==0&&(Ae=jn),ee.bindFramebuffer(T.FRAMEBUFFER,Ae)&&Ie&&ee.drawBuffers(k,Ae),ee.viewport(P),ee.scissor(N),ee.setScissorTest(q),Be){let Xe=X.get(k.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe.__webglTexture,Ee)}else if(ze){let Xe=ge;for(let $e=0;$e<k.textures.length;$e++){let et=X.get(k.textures[$e]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+$e,et.__webglTexture,Ee,Xe)}}else if(k!==null&&Ee!==0){let Xe=X.get(k.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Xe.__webglTexture,Ee)}R=-1},this.readRenderTargetPixels=function(k,ge,Ee,Ie,Ae,Be,ze,He=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=X.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ze!==void 0&&(Xe=Xe[ze]),Xe){ee.bindFramebuffer(T.FRAMEBUFFER,Xe);try{let $e=k.textures[He],et=$e.format,Je=$e.type;if(!re.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ge>=0&&ge<=k.width-Ie&&Ee>=0&&Ee<=k.height-Ae&&(k.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+He),T.readPixels(ge,Ee,Ie,Ae,be.convert(et),be.convert(Je),Be))}finally{let $e=G!==null?X.get(G).__webglFramebuffer:null;ee.bindFramebuffer(T.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(k,ge,Ee,Ie,Ae,Be,ze,He=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=X.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ze!==void 0&&(Xe=Xe[ze]),Xe)if(ge>=0&&ge<=k.width-Ie&&Ee>=0&&Ee<=k.height-Ae){ee.bindFramebuffer(T.FRAMEBUFFER,Xe);let $e=k.textures[He],et=$e.format,Je=$e.type;if(!re.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,dt),T.bufferData(T.PIXEL_PACK_BUFFER,Be.byteLength,T.STREAM_READ),k.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+He),T.readPixels(ge,Ee,Ie,Ae,be.convert(et),be.convert(Je),0);let At=G!==null?X.get(G).__webglFramebuffer:null;ee.bindFramebuffer(T.FRAMEBUFFER,At);let zt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await td(T,zt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,dt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Be),T.deleteBuffer(dt),T.deleteSync(zt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ge=null,Ee=0){let Ie=Math.pow(2,-Ee),Ae=Math.floor(k.image.width*Ie),Be=Math.floor(k.image.height*Ie),ze=ge!==null?ge.x:0,He=ge!==null?ge.y:0;ce.setTexture2D(k,0),T.copyTexSubImage2D(T.TEXTURE_2D,Ee,0,0,ze,He,Ae,Be),ee.unbindTexture()};let dr=T.createFramebuffer(),Ce=T.createFramebuffer();this.copyTextureToTexture=function(k,ge,Ee=null,Ie=null,Ae=0,Be=null){Be===null&&(Ae!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=Ae,Ae=0):Be=0);let ze,He,Xe,$e,et,Je,dt,At,zt,Vt=k.isCompressedTexture?k.mipmaps[Be]:k.image;if(Ee!==null)ze=Ee.max.x-Ee.min.x,He=Ee.max.y-Ee.min.y,Xe=Ee.isBox3?Ee.max.z-Ee.min.z:1,$e=Ee.min.x,et=Ee.min.y,Je=Ee.isBox3?Ee.min.z:0;else{let Zt=Math.pow(2,-Ae);ze=Math.floor(Vt.width*Zt),He=Math.floor(Vt.height*Zt),k.isDataArrayTexture?Xe=Vt.depth:k.isData3DTexture?Xe=Math.floor(Vt.depth*Zt):Xe=1,$e=0,et=0,Je=0}Ie!==null?(dt=Ie.x,At=Ie.y,zt=Ie.z):(dt=0,At=0,zt=0);let Dt=be.convert(ge.format),tt=be.convert(ge.type),Kt;ge.isData3DTexture?(ce.setTexture3D(ge,0),Kt=T.TEXTURE_3D):ge.isDataArrayTexture||ge.isCompressedArrayTexture?(ce.setTexture2DArray(ge,0),Kt=T.TEXTURE_2D_ARRAY):(ce.setTexture2D(ge,0),Kt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,ge.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ge.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,ge.unpackAlignment);let It=T.getParameter(T.UNPACK_ROW_LENGTH),sn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),$i=T.getParameter(T.UNPACK_SKIP_PIXELS),Vn=T.getParameter(T.UNPACK_SKIP_ROWS),Oi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Vt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Vt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$e),T.pixelStorei(T.UNPACK_SKIP_ROWS,et),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Je);let Yt=k.isDataArrayTexture||k.isData3DTexture,Fn=ge.isDataArrayTexture||ge.isData3DTexture;if(k.isDepthTexture){let Zt=X.get(k),on=X.get(ge),un=X.get(Zt.__renderTarget),Qn=X.get(on.__renderTarget);ee.bindFramebuffer(T.READ_FRAMEBUFFER,un.__webglFramebuffer),ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ei=0;ei<Xe;ei++)Yt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X.get(k).__webglTexture,Ae,Je+ei),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X.get(ge).__webglTexture,Be,zt+ei)),T.blitFramebuffer($e,et,ze,He,dt,At,ze,He,T.DEPTH_BUFFER_BIT,T.NEAREST);ee.bindFramebuffer(T.READ_FRAMEBUFFER,null),ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||k.isRenderTargetTexture||X.has(k)){let Zt=X.get(k),on=X.get(ge);ee.bindFramebuffer(T.READ_FRAMEBUFFER,dr),ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ce);for(let un=0;un<Xe;un++)Yt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Zt.__webglTexture,Ae,Je+un):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Zt.__webglTexture,Ae),Fn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,on.__webglTexture,Be,zt+un):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,on.__webglTexture,Be),Ae!==0?T.blitFramebuffer($e,et,ze,He,dt,At,ze,He,T.COLOR_BUFFER_BIT,T.NEAREST):Fn?T.copyTexSubImage3D(Kt,Be,dt,At,zt+un,$e,et,ze,He):T.copyTexSubImage2D(Kt,Be,dt,At,$e,et,ze,He);ee.bindFramebuffer(T.READ_FRAMEBUFFER,null),ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Fn?k.isDataTexture||k.isData3DTexture?T.texSubImage3D(Kt,Be,dt,At,zt,ze,He,Xe,Dt,tt,Vt.data):ge.isCompressedArrayTexture?T.compressedTexSubImage3D(Kt,Be,dt,At,zt,ze,He,Xe,Dt,Vt.data):T.texSubImage3D(Kt,Be,dt,At,zt,ze,He,Xe,Dt,tt,Vt):k.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Be,dt,At,ze,He,Dt,tt,Vt.data):k.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Be,dt,At,Vt.width,Vt.height,Dt,Vt.data):T.texSubImage2D(T.TEXTURE_2D,Be,dt,At,ze,He,Dt,tt,Vt);T.pixelStorei(T.UNPACK_ROW_LENGTH,It),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$i),T.pixelStorei(T.UNPACK_SKIP_ROWS,Vn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Oi),Be===0&&ge.generateMipmaps&&T.generateMipmap(Kt),ee.unbindTexture()},this.initRenderTarget=function(k){X.get(k).__webglFramebuffer===void 0&&ce.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ce.setTextureCube(k,0):k.isData3DTexture?ce.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ce.setTexture2DArray(k,0):ce.setTexture2D(k,0),ee.unbindTexture()},this.resetState=function(){C=0,D=0,G=null,ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function Wi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new it,c=0;for(let d=0;d<i.length;++d){let u=i[d],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=i[p].attributes.position.count}l.setIndex(u)}for(let d in s){let u=Dd(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let p=0;p<u;++p){let f=[];for(let y=0;y<o[d].length;++y)f.push(o[d][y][p]);let g=Dd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function Dd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new an(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=d.count;p<f;p++)for(let g=0;g<t;g++){let y=d.getComponent(p,g);a.setComponent(p+u,g,y)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}var Qo=(i=0,e=0,t=0)=>new pe(i,e,t),{sin:lr,cos:ea,PI:uh,min:Ko,max:Qs}=Math,jo=2*uh,Nd=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,fi=(i,e,t=0)=>Qo(e*ea(i),t,e*lr(i));function Ud(){let i=[],e=[],t=[],n=[],r=[];return{point(s,o,a,l,c){return i.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z),e.push(a,l),n.push(...c),i.length/3-1},tri(...s){r.push(...s)},geometry(){let s=new it;for(let[o,a,l]of[["position",i,3],["normal",t,3],["color",n,3],["uv",e,2]])s.setAttribute(o,new We(a,l));return s.setIndex(r),s.computeBoundingSphere(),s}}}function W2(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=i?768:1536,e.height=i?512:1024,i&&t.scale(.5,.5);let n=Nd(3684523),r=(d,u)=>d+(u-d)*n(),s=(d,u,p,f)=>"rgb("+[d,u,p].map(g=>Math.round(g*f)).join(",")+")";function o(d,u,p,f,g,y){t.beginPath(),t.moveTo(d,u),t.lineTo(p,f),t.strokeStyle=y,t.lineWidth=g,t.stroke()}function a(d){function u(h,w,A,x,S){let C=x,D=C*(d?r(.058,.136):r(.12,.305)),G=n(),R=r(.69,1.27)*S,_=G<.027,[P,N,q]=_?[155,110,45]:d?G>.58?[152,163,119]:[89,107,66]:[79+G*36,97+G*22,45+G*9];t.save(),t.translate(h,w),t.rotate(A);let H=r(-.9,.9)*D;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-D,C*.25,H-D*1.2,C*.63,H,C),t.bezierCurveTo(D+H,C*.71,1.23*D,C*.27,0,0),t.fillStyle=s(P,N,q,R),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-D,C*.25,H-D*1.2,C*.63,H,C),t.lineTo(H*.55,C*.51),t.fillStyle=s(P,N,q,R*r(.65,1.49)),t.fill(),o(0,0,H,C*.88,.72,"#efe2a257"),t.restore()}let p=d?15:12,f=r(-36,36),g=394,y=255,m=508;for(let h=1;h<=p;h++){let w=h/p,A=255+w*f+r(-14,14),x=502-g*w;o(y,m,A,x,(1-w)*6+1.7,"#5d4a2b");let S=h%2?1:-1,C=S*r(115,190)*(1-.38*w*w),D=-r(65,174)*(1-.49*w),G=d?10:8,R=A,_=x;for(let P=1;P<=G;P++){let N=P/G,q=A+C*N+r(-5,5),H=x+D*N+lr(N*uh)*r(1,24);o(R,_,q,H,3.3-2.4*N,"#6a592c");let K=P%2?1:-1,L=r(10,41)*S,le=K*r(18,55);o(q,H,q+L,H+le,1.38,"#716132");for(let ne=1;ne<=4;ne++){let _e=q+L*ne*.25,xe=H+le*ne*.25,Te=r(20,49),se=ne===4?Math.atan2(-L,le):Math.atan2(-L,le)+(ne%2?1:-1)*r(.43,1.85);u(_e,xe,se,Te,.73+N*.12+w*.21)}u(q,H,-S*r(1.3,3.4),r(19,44),.85+w*.18),R=q,_=H}y=A,m=x}}function l(){let d=260,u=505;for(let p=1;p<=22;p++){let f=p/22,g=246+lr(p*.33)*10+r(-6,6),y=505-429*f;o(d,u,g,y,7-5*f,"#473d28");let m=p%2?1:-1,h=m*r(98,191)*(1-.7*f*f),w=-r(114,210)*(1-.77*f*f),A=r(.68,1.1);o(g,y,g+h,y+w,4,"#495125");for(let x=0;x<17;x+=i?2:1){let S=g+h*x/16,C=y+w*x/16,D=m*r(.11,1.65),G=r(38,85)*(1-.41*f),R=S+G*lr(D),_=C-G*ea(D),P=A*r(.65,1.36);o(S,C,R,_,3.9,s(55,74,37,P));for(let N=0;N<21;N+=i?2:1){let q=S+(R-S)*N/21,H=C+(_-C)*N/21,K=D+(N%2?1:-1)*r(.29,1.25),L=r(6,21)*(1-.58*N/21);o(q,H,q+L*lr(K),H-L*ea(K),r(i?2.4:1.4,i?7:4.6),s(65+15*f,83+14*f,41+6*f,P*r(.63,1.51)))}}d=g,u=y}}for(let d=0;d<6;d++)t.save(),t.translate(d%3*512,Math.floor(d/3)*512),t.beginPath(),t.rect(1,1,510,510),t.clip(),t.translate(25,33),t.scale(.9,.94),d%3===2?l():a(d%3===1),t.restore();let c=new En(e);return c.colorSpace=kt,c.anisotropy=i?1:2,c}function X2(i,e,[t,n,r,s,o,a],l,c){let d=o==="oak",u=o==="cypress",p=!d&&!u,f=Nd(Math.imul(+a||l+461,2654435769)>>>0),g=(_,P)=>_+f()*(P-_),y=Qo(t,n,r),m=Qo(0,1,0),h=(u?.016:p?.055:.039)*s*g(.79,1.13),w=g(.78,1.16),A=g(.9,1.16);function x(_,P,N){return fi(_,P*s,N*s).add(y)}function S(_,P,N,q,H,K=!1,L=!1){c&&(q=Qs(3,Math.round(q*.66)),H=Qs(2,Math.round(H*.61)));let le=new Jr(_),ne=le.getTangent(0),_e=Qo(.4,.23,.9).cross(ne).normalize(),xe=_[0],Te=g(0,6),se=P>.13?Qs(1,Math.round(P*jo)):1,me=0;for(let de=0;de<=H;de++){let $=de/H,B=le.getPoint($);ne=le.getTangent($);let W=ne.clone().cross(_e).normalize();_e=W.clone().cross(ne).normalize(),me+=xe.distanceTo(B),xe=B;let ae=(P+(N-P)*$)*(1+lr($*17+Te)*.05);!L&&!K&&de===H&&(ae*=.56),L&&(ae*=Ko(1,.14+$*2.8)),K&&!u&&(ae*=(1+.5*$*$*$)*(1-.89*Math.pow($,17)));let J=K?1+.49*Math.pow(1-$,7):1,oe=(.55+Ko(1,Qs(0,(B.y-n)/s)*5)*.32)*Ko(1,.44+Qs(0,B.y-n)*3)*w;for(let F=0;F<=q;F++){let T=F/q*jo+Te+$*(K?.63:.15),Z=1+(lr(5*T+$*.53)*.1+ea(3*T-$*1.31)*.07+lr(7*T)*.04)*(p?1.3:1),te=_e.clone().multiplyScalar(ea(T)).addScaledVector(W,lr(T)),re=B.clone().addScaledVector(te,ae*J*Z),ee=oe*Z*g(.91,1.07);L&&(ee*=.85);let Se=i.point(re,te,F/q*se,Te+me*.5,[ee*A,ee,ee*(p?1.14:1.02)]);de&&F&&i.tri(Se-q-2,Se-q-1,Se-1,Se-1,Se-q-1,Se)}}}function C(_,P,N,q,H,K){let L=P.clone().normalize(),le=L.clone().cross(m);le.lengthSq()<.001&&le.set(1,0,0),le.normalize().applyAxisAngle(L,H);let ne=_.clone().sub(y);ne.y-=s*(u?.4:p?.45:.56),u&&(ne.y*=.14),ne.normalize().addScaledVector(L,.39).addScaledVector(m,.34).normalize();let _e=d?0:p?1:2,xe=f()>.5?1:0,Te=g(.67,1.29)*w*K,se=f()>.5?1:-1,me=g(-.32,.32),de;for(let $=0;$<=1;$++){let B=_.clone().addScaledVector(L,q*($-.035)),W=($?.99:.59)*Te;for(let ae=0;ae<2;ae++){let J=ae-.5,ie=B.clone().addScaledVector(le,J*N).addScaledVector(L,J*me*q*$),oe=ne.clone().addScaledVector(le,J*.84).addScaledVector(L,($-.5)*.43).normalize(),F=e.point(ie,oe,(_e+.5+.99*J*se)/3,(xe+$*.986+.007)/2,[W*A,W,W*(p?1.04:1)]);!$&&!ae&&(de=F)}}e.tri(de,de+1,de+2,de+2,de+1,de+3)}let D=f()*jo,G=x(D,0,-.04),R=x(D,g(.01,.051),p?.26:.328);if(u){let _=g(.072,.128)*s,P=x(D,.028,1);S([G,x(D,.008,.52),P],h,.004,9,10,!0);let N=c?92:168;for(let q=0;q<N;q++){let H=D+2.39996*q+f()*.34,K=(q+f())/N,L=.065+.805*K,le=y.clone().lerp(P,L),ne=_*g(.79,1.13)*Math.pow(1-K*K,.53)*Ko(1,.74+K*2.5),_e=fi(H,ne*.67,s*.058).add(le),xe=fi(H,ne*.79,s*.115).add(le);q%(c?4:2)===0&&S([le,_e,xe],.0035*s,4e-4*s,4,2);for(let Te=0;Te<4;Te++){let se=le.clone().lerp(_e,Te*.24),me=fi(H+g(-.85,.85),g(.27,.72)*ne,g(.095,.186)*s);C(se,me,g(.72,1.5)*ne*(c?1.14:1),me.length(),g(-1.4,1.4),.76+.34*K)}}return}S([G,x(D+.4,.012,.046),x(D-.4,.021,.112),R,R.clone().add(fi(D,.003*s,.037*s))],h,h*.54,18,12,!0);for(let _=0;_<7;_++){let P=D+jo*_/7+g(-.25,.25);S([x(D-.4,.021,.112),x(D+.4,.012,.056).add(fi(P,.019*s)),x(P+.14,.054,.01),x(P+.17,g(.102,.147),-.017)],h*.84,.008,7,8,!1,!0)}for(let _=0;_<6;_++){let P=D+2.39996*_+g(-.25,.25),N=_===5,q=N?.04:g(.14,.215)*(p?1.25:1),H=N?.68:p?g(.415,.585):g(.5,.64),K=x(P,q,H),L=R.clone().lerp(K,.32).add(fi(P+.11,q*.24*s,g(-.046,.055)*s)),le=L.clone().lerp(K,.58).add(fi(P+g(-1.6,1.6),.04*s,g(-.055,.04)*s));S([R.clone().add(Qo(0,(_-3)*s*.005,0)),L,le,K],h*g(.39,.59),h*.11,9,8);let ne=f()*jo;for(let _e=0;_e<4;_e++){let xe=N?P+_e*uh*.5:P+(_e-1.5)*.87+g(-.17,.17),Te=[L,le,le,K][_e],se=N?.082:g(.069,.185),me=N?.12:g(.057,.187),de=Te.clone().lerp(K,.41).add(fi(xe,s*me,s*se)),$=Te.clone().lerp(de,.55).add(fi(xe+g(-1.6,1.6),.038*s,g(-.032,.039)*s));S([Te,$,de],h*.213,h*.047,6,4);for(let B=0;B<4;B++){let W=xe+(B-1.5)*1.27+ne*.15,ae=B===0?$:de,J=ae.clone().add(fi(W,g(.048,.122)*s,g(-.025,.088)*s)),ie=ae.clone().lerp(J,.54).add(fi(W+.3,.018*s,g(-.025,.02)*s));S([ae,ie,J],h*.067,h*.012,4,3);let oe=Ko(1,Qs(0,(J.y-n)/s));for(let F=0;F<(c?4:6);F++){let T=s*(c?1.12:1)*(p?g(.116,.196):g(.109,.188)),Z=ie.clone().lerp(J,F*(c?.33:.2)),te=fi(W+2.39996*F,.88,g(-.5,1.31));oe<.55&&(te.y-=.28),C(Z,te,T,T*g(.81,1.12),g(-1.47,1.47),.54+.69*oe)}}}}}function Fd(i,e,t,n=!1){if(!t.length)return()=>{};let r=Ud(),s=Ud();t.forEach((p,f)=>X2(r,s,p,f,n));let o=e("treeBark.jpg");o.wrapS=o.wrapT=hn,o.anisotropy=n?1:4;let a=new nt(r.geometry(),n?new xt({map:o,vertexColors:!0}):new cn({map:o,bumpMap:o,bumpScale:.038,roughness:.93,vertexColors:!0}));a.castShadow=a.receiveShadow=!0,a.name="Ulivi, querce e cipressi",i.add(a);let l=new xt({map:W2(n),side:ht,alphaTest:.27,vertexColors:!0}),c={value:0};function d(p){p.uniforms.uBreeze=c,p.vertexShader=`uniform float uBreeze;
`+p.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float soft=fract(uv.y*2.0);
      float wave=position.x*0.81+position.z*0.69;
      float turn=sin(wave-uBreeze*1.37)*0.025 + sin(position.y*4.2+uBreeze*1.8+wave*2.1)*0.009;
      transformed += soft * vec3(turn, 0.008*cos(position.z*5.0+uBreeze*2.3),turn*0.58);
    `)}l.onBeforeCompile=p=>{if(d(p),n){p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb /= max(0.52, diffuseColor.a);`);return}p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`).replace("#include <color_fragment>",`
       #include <color_fragment>
       diffuseColor.rgb /= max(0.52, diffuseColor.a);
       vec3 flatFace=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
       float angle=abs(dot(flatFace,normalize(vViewPosition)));
       diffuseColor.a *= smoothstep(.025,.30,angle);
     `).replace("#include <opaque_fragment>",`
       vec3 sunDir=mat3(viewMatrix)*normalize(vec3(.69,.443,-.72));
       float lit=pow(max(0.0, dot(-normalize(vViewPosition),sunDir)), 6.0);
       outgoingLight += diffuseColor.rgb * (vec3(.077,.085,.055) + lit * vec3(.57,.46,.08) * smoothstep(-.1,.85,dot(normal,sunDir)));
       #include <opaque_fragment>
     `)};let u=new nt(s.geometry(),l);return u.castShadow=u.receiveShadow=!0,u.name="Chiome",u.customDepthMaterial=new ki({map:l.map,depthPacking:Rr,alphaTest:l.alphaTest,side:ht}),u.customDepthMaterial.onBeforeCompile=d,i.add(u),p=>{c.value=p}}function Bd(i,e,t,n,r,s=!1){let o=pe,a=new o(0,1,0),{sin:l,cos:c,PI:d}=Math,u=2*d,p=724516,f=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,g=($,B)=>$+(B-$)*f(),y=()=>f()>.5?1:-1,m=$=>Math.max(0,Math.min(1,$)),h=new Nt;h.name="La siepe",h.position.set(t,n,r),i.add(h);let w={value:0};function A($){$.uniforms.htime=w,$.vertexShader=`uniform float htime;
`+$.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float canopy = smoothstep(.08,1.9,position.y);
  float gust = sin(htime*1.87+1.82*position.x+.6*position.z)+sin(.91*htime+.5*position.x);
  float flutter = sin(28.*position.z+10.*position.y+5.2*htime+2.*position.x);
  transformed.x+=canopy*(.009*gust+.0014*flutter);
  transformed.y+=canopy*(.0032*gust+.0018*flutter);
  transformed.z+=canopy*(.0048*gust+.0011*flutter);
  `)}function x(){let $=document.createElement("canvas"),B=1024;$.width=$.height=s?512:B;let W=$.getContext("2d");s&&W.scale(.5,.5);let ae=(oe,F,T,Z,te,re)=>{W.lineWidth=te,W.strokeStyle=re,W.beginPath(),W.moveTo(oe,F),W.lineTo(T,Z),W.stroke()};function J(oe,F,T,Z,te){W.save(),W.translate(oe,F),W.rotate(Z),W.scale(T/100,T/100),W.shadowBlur=s?0:7,W.shadowOffsetY=5,W.shadowColor="rgba(5,6,0,.6)",W.beginPath(),W.moveTo(0,0);let re=ce=>"hsl("+te+","+g(27,53)+"%,"+ce+"%)",ee=g(25,41),Se=g(20,38)*(.65+.35*m(F/B)),X=W.createLinearGradient(-ee,0,ee,0);X.addColorStop(0,re(Se*.8)),X.addColorStop(.48,re(Se*1.15)),X.addColorStop(.52,re(Se*.68)),X.addColorStop(1,re(Se*.9));for(let ce of[1,-1])for(let ve=0;ve<=30;ve++){let ue=ce>0?ve/30:1-ve/30;W.lineTo(Math.pow(Math.max(0,l(ue*d)),.75)*ee*(1.26-.6*ue)*ce*(ve%2?.95:1),ue*100)}if(W.closePath(),W.fillStyle=X,W.fill(),W.shadowBlur=0,W.shadowColor="transparent",ae(0,-4,0,96,1.5,"rgba(235,219,102,.44)"),!s)for(let ce=0;ce<4;ce++)for(let ve of[-1,1])ae(0,12+15*ce,ee*ve*(.78-ce*.095),32+15*ce,1,"rgba(222,218,136,.26)");W.restore()}for(let oe=0;oe<44;oe++){let F=g(100,B-100),T=g(100,B-100),Z=g(0,u),te=g(95,235),re=g(62,97),ee=Math.min(F,B-F),Se=Math.min(T,B-T);te=Math.min(te,Math.min(ee,Se)*.82),ae(F,T,F+c(Z)*te,T+l(Z)*te,g(2,6),"#594831");for(let X=0;X<6;X++){let ce=X/6,ve=F+c(Z)*ce*te,ue=T+l(Z)*ce*te,O=Math.min(ve,ue,B-ve,B-ue)*.93;J(ve,ue,Math.min(O,g(66,158)),Z-d/2+(X%2?1:-1)*g(.81,1.6),re)}}let ie=new En($);return ie.colorSpace=kt,ie}function S(){return{p:[],i:[],uv:[],c:[]}}let C=S(),D=S(),G=S(),R=S();function _($,B,W,ae=0,J=0){$.p.push(B.x,B.y,B.z),$.c.push(W.r,W.g,W.b),$.uv.push(ae,J)}function P($,B,W=!0){let ae=new it;for(let[oe,F,T]of[["position",$.p,3],["color",$.c,3],["uv",$.uv,2]])ae.setAttribute(oe,new We(F,T));ae.setIndex($.i),ae.computeVertexNormals(),ae.computeBoundingSphere();let J=new nt(ae,B);J.castShadow=W,J.receiveShadow=!0;let ie=new ki({depthPacking:Rr,side:ht,map:B.map,alphaMap:B.alphaMap,alphaTest:B.alphaTest});ie.onBeforeCompile=A,B.onBeforeCompile=A,J.customDepthMaterial=ie,h.add(J)}let N=$=>1.655+.09*l($*3.4)+.084*l($*1.77+.36)+.038*c($*6.55)-.56*Math.pow(m((Math.abs($)-4.28)/.8),2),q=$=>.09*l($*1.5-.1)+.033*l($*5.6),H=($,B)=>(.395+.06*l($*2.1+3.1*B)+.03*l(9*$))*(.75+.25*Math.sin(Math.PI*m(B/N($)))),K=[[451,16,701,403],[209,419,484,823],[727,401,950,787],[761,132,905,361],[57,79,206,307],[17,603,256,950]];function L($,B,W,ae,J){$.i.push(B,W,ae,ae,J,B)}function le($,B,W,ae,J,ie=3){let oe=D.p.length/3,F=B.clone().sub($).normalize(),T=new o(0,0,1).cross(F).normalize(),Z=F.clone().cross(T);for(let te=0;te<ie;te++){let re=T.clone().multiplyScalar(c(u*te/ie)).addScaledVector(Z,l(u*te/ie));_(D,$.clone().addScaledVector(re,W),J),_(D,B.clone().addScaledVector(re,ae),J);let ee=oe+2*te,Se=oe+2*((te+1)%ie);L(D,ee,Se,Se+1,ee+1)}}function ne($,B,W,ae){let J=f()<.055?f()<.5?5:4:Math.floor(g(0,4)),[ie,oe,F,T]=K[J],Z=C.p.length/3,te=B.clone().cross(a).normalize().applyAxisAngle(B,g(-.9,.9)),re=te.clone().cross(B).normalize(),ee=W*(F-ie)/(T-oe)*g(.43,.59),Se=g(.035,.205),X=g(-.035,.24),ce=g(-.45,.45);for(let ve=0;ve<3;ve++){let ue=ve*.5,O=te.clone().applyAxisAngle(B,ue*ce),M=$.clone().addScaledVector(B,W*ue).addScaledVector(re,W*Se*l(d*ue)).addScaledVector(a,-W*X*ue*ue);for(let z of[-1,1]){let E=J===1&&ve===0?303:ie,v=J===5&&ve===2?152:J===3&&ve===2?845:F,b=z>0?v:E,U=M.clone().addScaledVector(O,ee*(2*(b-ie)/(F-ie)-1));_(C,U,ae.clone().multiplyScalar(.65+.4*ue),b/1024,1-(T+(oe-T)*ue)/1024)}if(ve<2){let z=Z+ve*2;L(C,z,z+1,z+3,z+2)}}}function _e($,B,W){let ae=G.p.length/3,J=s?4:7;for(let ie=0;ie<2;ie++)for(let oe=0;oe<J;oe++){let F=(oe+.32*ie)*u/J;_(G,$.clone().add(new o(.88*c(F)*B,(ie-.5)*B,.88*l(F)*B)),W.clone().multiplyScalar(.72+ie*.43))}_(G,$.clone().addScaledVector(a,B),W),_(G,$.clone().addScaledVector(a,-B),W);for(let ie=0;ie<J;ie++){let oe=ae+ie,F=ae+(ie+1)%J;G.i.push(F+J,oe+J,ae+2*J,oe,F,ae+2*J+1),L(G,oe,oe+J,F+J,F)}}for(let $=0;$<(s?690:1140);$++){let B=g(-4.85,4.85),W=g(-.05,N(B)-.15),ae=q(B)+H(B,W)*g(-.58,.5),J=g(.39,.711)*(s?1.12:1),ie=g(-1.46,1.46),oe=g(-.93,.93),F=new o(c(ie),0,l(ie)),T=new o(-l(ie)*l(oe),c(oe),c(ie)*l(oe)),Z=R.p.length/3,te=new Ve(.56,.57,.66).multiplyScalar(g(.54,1.31)*(.62+.52*m(W/N(B))));for(let[re,ee]of[[0,0],[1,0],[1,1],[0,1]])_(R,new o(B,W,ae).addScaledVector(F,(re-.5)*J).addScaledVector(T,(ee-.5)*J),te,re,ee);L(R,Z,Z+1,Z+2,Z+3)}let xe=s?47:82,Te=s?9:16;for(let $=0;$<xe;$++){let B=-4.87+9.74*($+f())/xe,W=g(-.28,.28),ae=N(B)*g(.8,1.05),J=new o(B+W,-.24,q(B)+g(-.14,.14)),ie=g(0,u),oe=new Ve(6244652).multiplyScalar(g(.52,1.08));for(let F=1;F<=9;F++){let T=F/9,Z=B+W*(1-T)+.078*l(T*6+ie)+g(-.042,.042),te=ae*T,re=new o(Z,te,q(Z)+.096*c(ie+T*4));if(le(J,re,.005+.021*(1-T+.12),.005+.021*(1-T),oe,s?3:5),J=re,F===1&&f()<.63)continue;let ee=F%2===0?$%5===0?-1:1:$%3===0?1:y(),Se=g(-.21,.21),X=T>.875,ce=H(Z,te)*g(.91,1.48),ve=re.clone().add(new o(Se,X?g(.08,.31):g(-.21,.28),ee*ce)),ue=f()<.2,O=g(.78,1.08),M=g(.75,1.33),z=re.clone().lerp(ve,.55).add(new o(g(-.065,.065),g(.03,.14),0));le(re,z,.006,.0034,oe),le(z,ve,.0035,.0017,oe);let E=f()<.045;for(let v=0;v<Te;v++){let b=(v+f())/Te,U=b<.3?re.clone().lerp(z,.46+1.8*b):z.clone().lerp(ve,(b-.3)/.7),I=new o((v%2?1:-1)*g(.35,1.25),g(-.96,1.22)-.21*b,ee*g(-.4,1.12)).normalize(),V=new Ve((ue?1.25:.79)*M,1.02,ue?.88:1.24).multiplyScalar(O*g(.73,1.48)*(.42+.58*b)*(.61+.39*m(te/N(Z))));E&&V.multiply(new Ve(1.35,.69,.57)),ne(U,I,g(.082,.15)*(1-.17*b)*(s?1.22:1),V)}if(f()<.079){let v=ve.clone().add(new o(.027,-.082,ee*.036));le(ve,v,.0022,.0011,oe);for(let b=0;b<6;b++){let U=v.clone().add(new o(.013*l(2.15*b),.007*b,.014*c(2.15*b)));_e(U,g(.0095,.014),new Ve(f()<.28?9907233:f()<.33?6166326:2433078))}}}}P(R,new xt({map:x(),vertexColors:!0,alphaTest:.43,side:ht})),P(D,new xt({vertexColors:!0})),P(G,s?new xt({vertexColors:!0}):new cn({vertexColors:!0,roughness:.34}),!s);let se=e("hedgeA.jpg"),me=s?null:e("hedgeN.jpg");se.colorSpace=Rn,me&&(me.colorSpace=Rn);let de=new xt({vertexColors:!0,map:e("hedgeD.jpg"),alphaMap:se,normalMap:me,normalScale:new Ke(.58,.58),alphaTest:.5,side:ht});return P(C,de),de.onBeforeCompile=$=>{A($),$.fragmentShader=$.fragmentShader.replace("#include <opaque_fragment>",`
   float sunThrough=clamp(dot(normal,mat3(viewMatrix)*normalize(vec3(-.78,-.52,.55))),0.,1.);
   outgoingLight+=diffuseColor.rgb*vec3(.58,.48,.15)*sunThrough*(.4+.6*sunThrough)*smoothstep(0.0,1.0,vColor.g-.15);
   #include <opaque_fragment>`)},$=>{w.value=$}}var{sin:mn,cos:Xn,PI:ss,max:hh,min:Od,hypot:q2}=Math,ta=ss*2,fh=i=>(e=0,t=1)=>e+(t-e)*((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296),Di=(i,e,t)=>new pe(i,e,t),zd=[[14.7,42.6,4.8,"olive"],[20.2,41.7,5.7,"olive"],[26.1,41.8,4.85,"olive"],[32.3,40.6,5.4,"olive"],[16.1,49.4,5.16,"olive"],[21.9,49,4.85,"olive"],[28.2,48.8,5.5,"olive"],[34.5,48.1,4.6,"olive"],[-14.3,36.7,6.5,"oak"],[-31.8,46.1,8.4,"cypress"],[-32.5,47.5,7.35,"cypress"],[-33.5,-6.5,7.79,"oak"],[34,4.65,7.12,"cypress"],[35.7,3.75,6.12,"cypress"]];function Y2(i){let e=fh(55151),t=document.createElement("canvas"),n=t.getContext("2d"),r=i?256:512;t.width=r*3,t.height=r*2,n.scale(r/512,r/512);let s=(d,u,p,f=1)=>"rgb("+[d,u,p].map(g=>Math.round(g*f)).join(",")+")";function o(d,u,p,f,g,y){n.strokeStyle=y,n.lineWidth=g,n.beginPath(),n.moveTo(d,u),n.lineTo(p,f),n.stroke()}function a(d,u){for(let p=0;p<(u?44:37);p++){let f=u?e(136,367):e(33,476),g=u?e(-146,145):e(-61,74),y=Od(479,hh(29,f+g)),m=u?e(67,335)+Math.abs(256-y)*.26:e(72,168),h=e(.66,1.21),w=u?s(124,135,57,h):s(182,146,66,h);n.save(),n.translate(y,m),n.rotate(Math.atan2(y-f,504-m));let A=q2(y-f,506-m);o(0,0,0,A,u?3.2:3.05,w);for(let x=0;x<3;x++){let S=A*(.25+.28*x),C=e(50,142),D=(p+x)%2?1:-1;n.beginPath(),n.moveTo(0,S),n.quadraticCurveTo(D*26,S-C,e(29,73)*D,S-C*.82),n.quadraticCurveTo(D*26,S-C*.85,0,S+11),n.fillStyle=w,n.fill()}if(!u||e()<.17){n.rotate(e(-.45,.46));let x=u?6:10;for(let S=0;S<x;S++){let C=S%2?1:-1,D=S*3.43,G=h*e(.91,1.16);n.fillStyle=u?s(188,166,81,G):s(234,195,109,G),n.beginPath(),n.ellipse(C*2.4,-D,3.05,6,C*.39,0,ta),n.fill(),o(C*3,-D,C*9,-D-18,e(.67,1.63),n.fillStyle)}}else if(d&&p%10===0){for(let x=0;x<5;x++)n.fillStyle=s(210,35,13,e(.6,1.26)),n.beginPath(),n.ellipse(9*Xn(x*1.26),5*mn(x*1.26),10,7,e(-1,1),0,ta),n.fill();n.fillStyle="#38231d",n.beginPath(),n.arc(0,0,4,0,ta),n.fill()}n.restore()}}function l(){for(let d=-1;d<=1;d++){let u=252,p=502;for(let f=0;f<10;f++){let g=257+d*(35+f*14)+e(-23,23),y=455-43*f+e(-14,13);o(u,p,g,y,6-f*.48,"#634a27"),u=g,p=y;let m=f%2?1:-1,h=Od(452,hh(58,u+m*e(48,93))),w=hh(62,p-e(2,70));o(u,p,h,w,3,"#766735"),n.save(),n.translate(h,w),n.rotate(e(-1.3,1.3)),n.scale(e(.65,1.06),e(.72,1.14));let A=(1.1-p/907)*e(.81,1.26),x=e(-19,17);n.fillStyle=s(111+x,135,46,A),n.beginPath(),n.moveTo(0,8);for(let S=-24;S<=24;S++){let C=S*.109,D=(42+12*Xn(5.1*C)+e(-4,4))*(S%2?.87:1);n.lineTo(D*mn(C),-D*Xn(C))}n.closePath(),n.fill();for(let S=-2;S<=2;S++)o(0,7,39*mn(S*1.21),-39*Xn(S*1.21),1.35,"#c5ce766b");n.restore()}}}for(let d=0;d<6;d++)n.save(),n.translate(d%3*512,Math.floor(d/3)*512),n.beginPath(),n.rect(3,3,506,506),n.clip(),d===3||d===4?l():a(d===5,d===2||d===5),n.restore();let c=new En(t);return c.colorSpace=kt,c.anisotropy=i?1:2,c}function kd(i,e,t,n){let r=fh(23894565),s=[],o={value:0},a=new xt({vertexColors:!0,side:ht,map:Y2(t),alphaTest:.205});a.onBeforeCompile=H=>{H.uniforms.windTime=o,H.vertexShader=`uniform float windTime; attribute float yieldWind;
`+H.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   float wave=sin(1.49*windTime-position.x*1.36+position.z*.79);
   float gust=sin(2.97*windTime-position.x*2.8+position.z*.36);
   transformed.x+=yieldWind*(.023+.054*wave+.019*gust);
   transformed.z+=yieldWind*.038*sin(1.95*windTime+position.z*1.092);
   transformed.y-=yieldWind*.013*wave*wave;`),H.fragmentShader=H.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb/=max(.47,diffuseColor.a);`)};let l=[],c=[],d=[],u=[],p=[],f=[];function g(H,K,L,le,ne,_e,xe,Te=1){let se=l.length/3,me=Xn(ne)*_e/2,de=mn(ne)*_e/2,$=r(-.115,.115)*xe,B=r(-.09,.09)*xe,W=H===3||H===4,ae=W?0:(n(K-me,le-de)-n(K+me,le+de))*.42;for(let J=0;J<=1;J++)for(let ie=-1;ie<=1;ie+=2){l.push(K+me*ie+J*$,L+J*xe-ae*ie*(1-.68*J),-le-ie*de+J*B),c.push(ie*.14,.89,J*.21);let oe=Te*(J?1:W?.43:.14);u.push(oe,oe,oe),d.push((H%3+.5+ie*.496)/3,(1-Math.floor(H/3)+.005+J*.99)/2),p.push(J*xe*(W?.5:1))}f.push(se,se+1,se+2,se+2,se+1,se+3)}function y(H){let K=new it;for(let[le,ne,_e]of[["position",l,3],["normal",c,3],["uv",d,2],["color",u,3],["yieldWind",p,1]])K.setAttribute(le,new We(ne,_e)),ne.length=0;K.setIndex(f),f.length=0;let L=new nt(K,a);L.name=H,L.receiveShadow=!0,i.add(L),(H==="La vigna"||!t&&H==="Erbe di campo")&&(L.castShadow=!0,L.customDepthMaterial=new ki({map:a.map,depthPacking:Rr,alphaTest:.44,side:ht}))}let m=t?.48:.379;for(let H=0;H<20/m;H++)for(let K=0;K<23/m;K++){let L=14.9+H*m+r(-.17,.17),le=K*m,ne=-11.8-le-.12*(L-21)-mn(L*.36)*.28+r(-.17,.17);if(Math.abs(le-11.3)<.78||Math.abs(L-28.86-.063*(ne+22))<.73||r()<.045)continue;let _e=1.11+r(-.1,.08)+.095*mn(L*.75+ne*.61)+.076*Xn(ne*.392-L*.24),xe=r(0,ta),Te=r(.78,1.13)*(t?1.22:1);for(let se=0;se<2;se++)g(se,ne,n(ne,L)-.094,L,xe+se*1.57,Te,_e,r(.73,1.04))}y("Il grano maturo");let h=[],w=[],A=[],x=[],S=Di(0,1,0);function C(H,K,L,le,ne){ne&&K.applyQuaternion(new ln().setFromUnitVectors(S,ne.normalize())),K.translate(le.x,le.y,le.z);let _e=new Ve(L),xe=new Float32Array(K.attributes.position.count*3),Te=r(.72,1.15);for(let se=0;se<xe.length;se+=3){let me=Te*r(.89,1.06);xe[se]=_e.r*me,xe[se+1]=_e.g*me,xe[se+2]=_e.b*me}K.setAttribute("color",new an(xe,3)),H.push(K)}function D(H,K,L,le=11504227,ne=L*.83,_e=h){let xe=K.clone().sub(H);C(_e,new Wt(ne,L,xe.length(),t?5:7),le,H.clone().lerp(K,.5),xe)}for(let H=0;H<8;H++){let K=le=>11.72+H*3.03+(le-16)*.29+.14*mn(.45*le),L=null;for(let le=0;le<=8;le++){let ne=15.25+le*2.59+r(-.17,.17),_e=K(ne),xe=n(_e,ne),Te=Di(_e,xe-.18,-ne),se=Di(_e+r(-.12,.14),xe+.83,-ne-.07);if(D(Te,se,.072,8148789,.04),D(Di(_e+.13,xe-.18,-ne),Di(_e+.12+r(-.12,.12),xe+r(1.49,1.77),-ne+.02),.045,12753010,.032),L&&le!==5){let me=L.clone().lerp(se,.52);me.y-=.18,D(L,me,.036,9134139,.025),D(se,me,.034,9856563,.021);for(let de=0;de<7;de++){let $=de/7,B=L.clone().lerp(se,$),W=r(.78,1.05)+mn(H*7+le+$)*.14,ae=r(1.05,2.76);for(let J=0;J<2;J++)g(3+J,B.x+r(-.17,.16),B.y-r(.27,.47),-B.z,ae+1.57*J,r(.83,1.13),W,r(.64,1.23))}}L=se}}y("La vigna");for(let H of[-1,1]){for(let K=0;K<(t?1380:2810);K++){let L=r(10,43)*H,le=r(13.6,61);if(K%6===0?(L=H*r(28,43),le=r(-35,14)):K%3===1&&(L=H*r(11,40),le=r(19,56),L+=.5*mn(.67*le)),L<0&&le<35&&le>14.6&&L<-11.3&&L>-36)continue;let ne=r(.17,.55)*(.74+.33*mn(.73*L+.48*le)*Xn(.4*L-.41*le)),_e=n(L,le)-.06,xe=r(0,ss),Te=r()<.113?5:2;for(let se=0;se<2;se++)g(Te,L,_e,le,xe+se*ss/2,ne*1.36,ne,r(.68,1.32))}y("Erbe di campo")}function G(H,K,L,le,ne){let _e=n(H,K),xe=ne?[[.88,-.35],[1,.12],[.96,.35],[.83,.56],[.58,.75],[.31,.925],[.08,.99],[.002,1]]:[[1,-.25],[.89,.06],[.59,.33],[.35,.52],[.365,.61],[.65,.88],[.59,.96],[.05,1]],Te=new sr(xe.map(([B,W])=>new Ke(B*L,W*le)),t?22:36),se=Te.attributes.position;for(let B=0;B<se.count;B++){let W=se.getX(B),ae=se.getZ(B),J=Math.atan2(ae,W),ie=se.getY(B)/le,oe=1+.055*mn(J*5+ie*3)+.02*mn(J*11+ie*7);se.setXYZ(B,W*oe+.05*ie,se.getY(B)+.024*Xn(J*13+ie*6),ae*oe),Te.attributes.uv.setXY(B,Te.attributes.uv.getX(B)*Math.ceil(L*4),ie*2)}if(Te.computeVertexNormals(),C(A,Te,ne?14926730:16569747,Di(H,_e,-K)),ne)D(Di(H,_e,-K),Di(H+.03,_e+le+.5,-K+.06),.087),s.push([H-L*.8,H+L*.8,K-L*.8,K+L*.8]);else{let B=new Cn(.38*L,.019,5,16).rotateX(ss*.5);C(w,B,7030819,Di(H+.028,_e+le*.54,-K))}let me=[],de=[];for(let B=0;B<(ne?t?415:1130:t?102:211);B++){let W=ne?1+Math.floor(r(0,5)):5,ae=r(0,ta),J=r(),[ie,oe]=xe[W],[F,T]=xe[W+1],Z=oe+(T-oe)*J,te=(ie+(F-ie)*J)*L*(1+.055*mn(ae*5+Z*3)+.02*mn(ae*11+Z*7)),re=H+.05*Z+Xn(ae)*te,ee=-K+mn(ae)*te,Se=_e+Z*le,X=r(.065,.27);me.push(re+.01*mn(ae),Se,ee-.01*Xn(ae),re-.01*mn(ae),Se,ee+.01*Xn(ae),re+Xn(ae)*X*.94,Se+(ne?-X:X),ee+mn(ae)*X);let ce=r(.2,.72);for(let ve=0;ve<3;ve++)de.push(ce,ce*.62,ce*.28)}if(!ne){let B=fh(Math.round((K+H)*100));for(let W=0;W<(t?88:233);W++){let ae=2.39996*W,J=.59*L*Math.sqrt(B()),ie=Math.cos(ae),oe=Math.sin(ae),F=H+.045+J*ie,T=-K+J*oe,Z=_e+.85*le,te=le*B(.14,.29);me.push(F-.014*oe,Z,T+.014*ie,F+.014*oe,Z,T-.014*ie,F+.1*J*ie,Z+te,T+.1*J*oe);let re=B(.24,.86);for(let ee=0;ee<3;ee++)de.push(re,re*.68,re*.31)}}let $=new it;$.setAttribute("position",new We(me,3)),$.setAttribute("color",new We(de,3)),$.computeVertexNormals(),x.push($)}G(-27.6,39,1.78,3.3,!0),G(-30.76,41.87,1.54,2.81,!0);for(let[H,K]of[[-24.8,37.22],[-24.1,37.5],[-24.47,38.14],[-18.61,36.6],[-17.85,36.1],[-18.67,35.76],[-23.3,44.87]])G(H,K,r(.32,.46),r(.94,1.31),!1);{let se=function(me,de,$,B,W,ae){let J=new tn(me,de,$).rotateX(xe).rotateZ(Math.atan(_e));C(h,J,14725244,Te(B,W,ae))},L=n(-21.82,41.2),le=n(-21+.82,41.2),ne=(L+le)/2+.63,_e=(le-L)/1.64,xe=Math.atan2(n(-21,41.2+3.5)-ne-.22,3.5),Te=(me,de,$)=>Di(-21+me,ne+de*Xn(xe)+$*mn(xe)+_e*me,-41.2-$*Xn(xe)+de*mn(xe));D(Te(-1,0,0),Te(1,0,0),.097,7230005,.097);for(let me of[-1,1]){let de=Te(.82*me,0,0);for(let $=0;$<6;$++){let B=$*ss/6,W=Di(0,.59*mn(B),.59*Xn(B));D(de.clone().sub(W),de.clone().add(W),.022,11766875,.023)}C(h,new Cn(.563,.056,6,30).rotateY(ss/2),13081448,de),C(w,new Cn(.622,.019,5,30).rotateY(ss/2),4403753,de),D(Te(.74*me,0,0),Te(.96*me,0,0),.123,10118717,.099);for(let $ of[-.99,.14,1.22])se(.068,.79,.073,.62*me,.57,$);for(let $=0;$<3;$++)se(.062,.169,2.39,.573*me,.347+.202*$,.11);se(.073,.12,4.58,.432*me,.127,1.24)}for(let me=0;me<8;me++)se(.142,.054,2.37,(me-3.5)*.149,.2,.11);for(let me=0;me<3;me++)se(1.1,.167,.044,0,.334+me*.206,-1.03);s.push([-21-.89,-21+.89,41.2-1.12,41.2+1.29],[-21-.42,-21+.42,41.2+1.29,41.2+3.32])}function R(H,K,L=null){let le=new nt(Wi(H,!1),new xt({map:L,side:H===x?ht:Ii,vertexColors:!0}));le.name=K,le.castShadow=H!==x,le.receiveShadow=!0,i.add(le);for(let ne of H)ne.dispose()}let _=e("townWood.webp");R(h,"Castagno e rovere",_),R(w,"Ferro battuto e corda");let P=document.createElement("canvas");P.width=P.height=256;let N=P.getContext("2d");N.fillStyle="#a67a40",N.fillRect(0,0,256,256);for(let H=0;H<3e3;H++){let K=r(0,256),L=r(0,256),le=r(.53,1.38),ne=r(-8,8),_e=r(12,66);N.strokeStyle="rgb("+[201,177,132].map(xe=>Math.round(le*xe)).join(",")+")",N.lineWidth=r(.53,2.67);for(let xe of[0,-256])N.beginPath(),N.moveTo(K,L+xe),N.lineTo(K+ne,L+_e+xe),N.stroke()}let q=new En(P);return q.wrapS=q.wrapT=hn,q.colorSpace=kt,R(A,"Il pagliaio",q),R(x,"Paglia"),{blocks:s,update(H){o.value=H}}}var na=new pe;function bi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),d=1-na.angleTo(i)/l;return Math.sign(na[t])===1?d*c:a/(o+a)+c+c*(1-d)}var os=class i extends tn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new pe,c=new pe,d=new pe(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,y=new pe,m=.5/o;for(let h=0,w=0;h<u.length;h+=3,w+=2)switch(l.fromArray(u,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[h+0]=d.x*Math.sign(l.x)+c.x*s,u[h+1]=d.y*Math.sign(l.y)+c.y*s,u[h+2]=d.z*Math.sign(l.z)+c.z*s,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/g)){case 0:y.set(1,0,0),f[w+0]=bi(y,c,"z","y",s,n),f[w+1]=1-bi(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),f[w+0]=1-bi(y,c,"z","y",s,n),f[w+1]=1-bi(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),f[w+0]=1-bi(y,c,"x","z",s,e),f[w+1]=bi(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),f[w+0]=1-bi(y,c,"x","z",s,e),f[w+1]=1-bi(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),f[w+0]=1-bi(y,c,"x","y",s,e),f[w+1]=1-bi(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),f[w+0]=bi(y,c,"x","y",s,e),f[w+1]=1-bi(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var qn={x:-3.55,d:3.2195,width:1.39,bottom:1.175,top:2.74},ia=[{x:-3.55,d:.017,nx:1,nd:0,room:0},{x:3.55,d:-2.031,nx:-1,nd:0,room:1},{x:-10,d:-16.3,nx:1,nd:0,room:2},{x:10,d:-17.5,nx:-1,nd:0,room:3}],Vd=[[-19.25,-13.23,-8.16,-.76,8.14,2],[-19.25,-13.23,-.76,5.34,6.92,5],[-25.83,-20.34,-28.66,-20.42,7.7,4],[-25.82,-20.34,-20.42,-13.91,6.45,0],[-24.41,-16.61,8.22,11.85,4.97,1],[13.49,19.46,-8.85,-3.16,6.72,1],[19.46,25.33,-8.85,-3.16,7.89,3],[19.21,25.89,-20.29,-13.44,7.29,0],[19.21,25.89,-27.93,-20.29,9.39,2]],ra=[[-9.65,-3.43,-9.14,12.29],[3.43,9.65,-9.14,.14],[-3.8,-2.33,8.31,9.69],[2.33,4.87,8.31,9.69],[3.46,4.08,0,12.01],[-3.46,-2.74,2.66,5.09],[-3.48,-2.9,-5.79,-5.28],[-3.48,-2.9,1.16,1.73],[2.9,3.48,-3.74,-3.2],[-15.63,-9.88,-20.85,-12.35],[9.88,15.63,-20.6,-12.68],[-9.88,-9.07,-14.79,-13.16],[9.03,9.88,-15.92,-13.63],[9.27,9.88,-16.31,-15.8],[-1.02,1.02,-17.59,-16.41],[-.59,.59,-18.01,-15.99],[-.83,.83,-17.8,-16.2],[-4.96,4.96,-30.88,-24.29],[-1.98,1.98,-24.31,-23.3],[-12.6,-4.96,-30.59,-24.4],[4.96,12.94,-30.69,-26.84],...[5.19,7.69,10.19,12.69].map(i=>[i-.24,i+.24,-24.86,-24.36]),[-11.86,-9,-24.42,-23.39],[-7.75,-7.08,-24.42,-23.73],[-20.17,-18.19,-17.14,-15.857],[-18.19,-16.82,-16.8,-16.179],[-19.97,-19.35,-15.702,-15.061],...Vd.map(([i,e,t,n])=>[i-.12,e+.12,t-.12,n+.12])];function Gd(i,e,t=!1){let n=Math.PI,r=n/2,s=[-1,1],o=pe,a=We,l=1819;function c(){return l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296}let d=new lt,u=new Map;function p(E,v,b){d.makeRotationY(b).setPosition(E,0,v)}function f(E,v=!1){let b=e("town"+E+(v?"N":"")+".webp");return b.wrapS=b.wrapT=hn,b.anisotropy=t?1:8,v&&(b.colorSpace=Rn),b.needsUpdate=!0,b}function g(E,v,b=0,U={}){let I={vertexColors:!0,roughness:.89,...U};E&&(I.map=f(E)),b&&!t&&(I.normalMap=f(E,!0),I.normalScale=new Ke(b,b));let V=t?new xt({vertexColors:!0,map:I.map||null,emissive:I.emissive||0}):new cn(I);return V.unit=v,u.set(V,[]),V}let y=g("Brick",2.02,.83),m=g("Stucco",3.5,.65),h=g("Stone",1.8,.54),w=g("Wood",1.61,.51),A=g("Base",2.7),x=g("Louvre",1.22),S=g("Roof",2.45),C=g(null,0,0,{metalness:.28,roughness:.49}),D=g(null,0,0,{metalness:.45,roughness:.35}),G=g(null,0,0,{roughness:.12,metalness:.08}),R=g(null,0,0,{roughness:.31,emissive:4335636}),_=g(null,0),P=2827296,N=2170652,q=16773078,H=14396517;G.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 dire=reflect(-normalize(vViewPosition),normal);
  float up=(vec4(dire,0.)*viewMatrix).y;
  float shine=smoothstep(-.6,.6,up);
  outgoingLight+=vec3(.115,.156,.18)*shine*(.14+.6*pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.));
  #include <opaque_fragment>`)};function K(E,v,b,U,I,V,Q=0,Y=0,he=0,Me=0,be=!1){if(!v.index){let De=[];for(let Oe=0;Oe<v.attributes.position.count;Oe++)De.push(Oe);v.setIndex(De)}let fe=v.attributes.position,Le=v.attributes.uv,j=v.attributes.normal,ye=new Ve(b),Re=new Float32Array(fe.count*3),Ue=E===A?0:c(),Pe=E===A?0:c(),we=E.unit,Ne=E===m||E===y||E===A;for(let De=0;De<fe.count;De++){let Oe=fe.getX(De),Ge=fe.getY(De),st=fe.getZ(De),at=Ge+I;if(we&&!be){let ut=Math.abs(j.getX(De)),Ye=Math.abs(j.getY(De)),Qe=Math.abs(j.getZ(De)),vt=ut>Ye&&ut>Qe?st+V:Oe+U,Mt=Ye>ut&&Ye>Qe?st+V:at;Le.setXY(De,vt/we+(Ne?0:Ue),Mt/we+(Ne?0:Pe))}let wt=(Me?.31+.69*Math.min(1,Math.max(0,at/Me)):1)*(j.getY(De)<-.5?.65:1);Re[3*De]=ye.r*wt,Re[3*De+1]=ye.g*wt,Re[3*De+2]=ye.b*wt}v.setAttribute("color",new an(Re,3)),v.clearGroups(),(Q||Y||he)&&v.applyMatrix4(new lt().makeRotationFromEuler(new fn(Q,Y,he,"YXZ"))),v.translate(U,I,V),v.applyMatrix4(d),u.get(E).push(v)}function L(E,v,b,U,I,V,Q,Y,he=0,Me=0,be=0,fe=0,Le=0){let j=!t&&he>=.008&&U<3.5&&E!==w?new os(V,Q,Y,1,he):new tn(V,Q,Y,1,Le?Math.max(2,Math.ceil(Q*3)):1,1);K(E,j,v,b,U,I,fe,be,Me,Le)}function le(E,v,b,U,I,V,Q,Y,he=0,Me=0,be=12){K(E,new Wt(V,Q,Y,t?Math.max(4,Math.round(be*.62)):be),v,b,U,I,he,0,Me)}function ne(E,v,b,U,I,V=.009,Q=0,Y=C){K(Y,new Cn(I,V,t?3:5,t?10:14),E,v,b,U,0,Q)}function _e(E,v,b,U,I,V){K(E,t?new vi(V,0):new Hn(V,6,4),v,b,U,I)}function xe(E,v,b,U,I,V,Q,Y,he,Me,be=0){let fe=[],Le=[],j=[],ye=(wt,ut,Ye,Qe)=>[b+wt*Math.cos(ut),Qe||U+wt*Math.sin(ut),I+Ye*Me/2];function Re(wt,ut,Ye,Qe,Ze){let vt=fe.length/3;for(let Mt of[wt,ut,Ye,Qe])fe.push(...Mt),Le.push((Ze===0?Mt[0]:Mt[2])/(E.unit||1),(Ze===1?V*Math.atan2(Mt[1]-U,Mt[0]-b):Mt[1])/(E.unit||1));j.push(vt,vt+1,vt+2,vt,vt+2,vt+3)}let Ue=ye(V,Y,1),Pe=ye(Q,Y,1,be),we=ye(Q,he,1,be),Ne=ye(V,he,1),De=ye(V,Y,-1),Oe=ye(Q,Y,-1,be),Ge=ye(Q,he,-1,be),st=ye(V,he,-1);Re(Ue,Pe,we,Ne,0),Re(De,st,Ge,Oe,0),Re(Ue,Ne,st,De,1),Re(Pe,Oe,Ge,we,1),be||(Re(Ue,De,Oe,Pe,2),Re(Ne,we,Ge,st,2));let at=new it;at.setAttribute("position",new a(fe,3)),at.setAttribute("uv",new a(Le,2)),at.setIndex(j),at.computeVertexNormals(),K(E,at,v,0,0,0,0,0,0,0,!0)}function Te(E,v,b){L(C,P,E,v+.26,b+.03,.11,.47,.08,.015),L(C,N,E,v+.44,b+.29,.038,.04,.59),ne(P,E,v+.298,b+.21,.126,.014,r),ne(P,E,v+.37,b+.51,.06,.012,r);let U=b+.51;le(C,P,E,v+.24,U,.04,.21,.155,0,0,4),le(R,16178082,E,v,U,.166,.115,.34,0,0,4);for(let[I,V]of[[-1,0],[1,0],[0,-1],[0,1]])L(C,P,E+.141*I,v,U+.141*V,.021,.36,.021,0,-I*.15,0,V*.15);le(C,N,E,v-.2,U,.14,.055,.08,0,0,4),_e(D,P,E,v-.261,U,.04)}function se(){p(0,-9,0);let E=2.5,v=2.12,b=5.33,U=41;for(let I=0;I<U;I++){let V=n*I/U,Q=n*(I+1)/U;xe(y,16777215,0,v,0,E,E,V,Q,1.06,b);let Y=I===20,he=Y?.51:.35;xe(h,Y?16774367:new Ve(15390133).multiplyScalar(.85+c()*.31),0,v,0,Y?E-.105:E-.036,E+he,V+.001,Q-.001,1.22+c()*.022+(Y?.12:0))}for(let I of s){let V=I===1?4.85:3.65,Q=V-E;L(y,16777215,I*(E+Q/2),(b-.08)/2,0,Q,b+.08,1.06,0,0,0,0,.77);for(let Y=0;Y<8;Y++)L(h,new Ve(q).multiplyScalar(.76+c()*.3),I*(E+.153),.132+Y*.259,0,.38,.258,1.221+c()*.01,.011);for(let[Y,he,Me,be]of[[.09,.56,1.4,.22],[.25,.46,1.31,.1],[1.925,.456,1.28,.076],[2.025,.565,1.39,.14],[2.116,.6,1.43,.048]])L(h,q,I*(E+.16),Y,0,he,be,Me,.009)}for(let[I,V,Q]of[[5.25,1.17,.076],[5.345,1.3,.12],[5.45,1.43,.12]])L(h,15259065,.6,I,0,8.65,Q,V,.016);for(let I=0;I<49;I++)L(h,15698527,-3.62+I*.176,5.56,0,.175,.136,1.57,.024,0,0,(c()-.5)*.028);for(let I of s)Te(I*3.155,2.76,.535),ne(N,0,4.756,I*.715,.07,.014)}function me(E,v,b,U){let I=U,V=c(),Q=V>.6?12214330:9586217;le(h,15895642,E,v+.42*I,b,.41*I,.257*I,.84*I,0,0,20),le(h,16758134,E,v+.82*I,b,.46*I,.454*I,.195*I,0,0,20),le(_,N,E,v+.92*I,b,.404*I,.402*I,.012*I),le(h,14914679,E,v+.065*I,b,.28*I,.291*I,.094*I);for(let Y=0;Y<(t?20:39);Y++){let he=Y*2.399,Me=.08+c()*.51,be=-.13+c()*.61,fe=Math.cos(he),Le=Math.sin(he),j=E+fe*Me*I,ye=b+Le*Me*I,Re=v+I*(.98+be),Ue=new vi(1);if(Ue.scale(.144*I,.036*I,.286*I),K(_,Ue,[6121769,2636825,7767098,4214045][Y%4],j,Re,ye,-.54+be*.52,r-he,c()*1.45),Y<39){let Pe=new o(E,v+.9*I,b),we=new o(j,Re,ye),Ne=Pe.clone().lerp(we,.5),De=new Wt(.009*I,.018*I,we.distanceTo(Pe),3,1,!0);De.applyQuaternion(new ln().setFromUnitVectors(new o(0,1,0),we.clone().sub(Pe).normalize())),K(_,De,4740387,Ne.x,Ne.y,Ne.z)}}for(let Y=0;Y<7;Y++){let he=Y*2.4,Me=.1+c()*.34,be=E+Math.cos(he)*Me*I,fe=b+Math.sin(he)*Me*I,Le=v+I*(1.23+c()*.43);le(_,4280613,be,(Le+v+.877*I)/2,fe,.008*I,.01*I,Le-v-.877*I,0,0,4);for(let j=0;j<(t?7:14);j++){let ye=j*2.4,Re=new vi(1);Re.scale(.062*I,.021*I,.049*I),K(_,Re,[10688787,14496803,8984085,16273986][j%4],be+I*.063*Math.cos(ye),Le+.007*I*j,fe+I*.063*Math.sin(ye),-.52+c(),ye,c()*1.58)}}}function de(E,v,b){let V=b===0?10649433:b===1?7618339:7837338;L(C,N,E,2.28/2,.016,2*v+.159,2.28,.043);for(let Q=0;Q<21;Q++){let Y=Q*n/21,he=(Q+1)*n/21;xe(G,2630173,E,2.28,.043,.001,v+.016,Y,he,.039),xe(h,Q===10?16771795:new Ve(15654599).multiplyScalar(.82+c()*.26),E,2.28,.058,Q===10?v-.052:v,v+(Q===10?.289:.196),Y+.002,he-.002,Q===10?.284:.194)}for(let Q=1;Q<8;Q++){let Y=Q*n/8;L(C,5195064,E+Math.cos(Y)*v*.5,2.28+Math.sin(Y)*v*.5,.092,v,.025,.034,0,Y)}for(let Q of s){let Y=E+Q*v*.5;L(w,V,Y,2.28*.5,.058,v-.023,2.28-.04,.055);for(let he=0;he<3;he++){let Me=.414+.716*he;L(w,V,Y,Me,.092,v-.19,.585,.051,.016);for(let be of s)L(w,13807754,Y+be*(v*.5-.121),Me,.123,.024,.524,.021),L(w,10053959,Y,Me+be*.26,.123,v-.223,.026,.021);for(let be of s)_e(D,H,Y+Q*.39*v,Me+be*.245,.105,.015)}L(w,V,Y+.45*Q*v,1.13,.096,.071,2.22,.052),L(w,V,Y-.45*Q*v,1.13,.096,.067,2.22,.052),_e(D,H,E+Q*.17,1.26,.147,.041),ne(H,E+Q*.17,1.2,.153,.064,.011,0,D);for(let he=0;he<8;he++)L(h,new Ve(15654599).multiplyScalar(.81+c()*.33),E+Q*(v+.102),2.28*(he+.5)/8,.063,.224,2.28/8-.003,.203,.007);L(h,q,E+Q*(v+.104),2.28-.04,.085,.316,.107,.282,.008)}L(C,4667952,E,2.28-.035,.094,2*v+.071,.098,.122),L(h,q,E,.057,.206,2*v+.45,.13,.47,.018),L(h,12036757,E,.019,.49,2*v+.58,.061,.24,.009)}function $(E,v,b){L(h,11969936,E,v-.107,.42,b,.185,1.004,.015),L(h,q,E,v-.031,.437,b+.073,.061,1.04,.009);for(let I of s){let V=E+I*(b/2-.18);L(h,14667700,V,v-.315,.301,.175,.259,.75,.018),L(h,13809554,V,v-.468,.16,.194,.19,.41,.02),ne(N,V,v-.411,.483,.196,.022,r)}for(let I of[.093,.785,.89]){L(C,N,E,v+I,.886,b-.14,.032,.032);for(let V of s)L(C,N,E+V*(b/2-.08),v+I,.443,.032,.032,.919)}let U=Math.round((b-.16)/.135);for(let I=0;I<=U;I++){let V=E+(I/U-.5)*(b-.16);le(C,N,V,v+.427,.886,.013,.013,.873,0,0,6),!t&&I%2===0&&(_e(C,P,V,v+.53,.886,.037),I<U&&ne(P,V+.065,v+.317,.886,.059,.008))}for(let I of s)for(let V=1;V<7;V++)L(C,N,E+I*(b/2-.08),v+.449,.886-V*.131,.021,.866,.021);for(let I of s)_e(D,H,E+I*(b*.5-.08),v+.927,.886,.044)}function B(E,v,b,U,I,V,Q=!1){let Y=I===0,he=I===2,Me=b*.5,be=v+U*.5;L(C,1446934,E,be,.007,b+.034,U+.038,.039),L(G,[3226428,3552044,2170137,3487544][Math.floor(4*c())],E,be,.031,b-.117,U-.12,.038);for(let fe of s)L(h,15128771,E+fe*(Me+.046),be,.054,.13,U+.098,.197,.006),L(w,12165514,E+fe*(Me-.063),be,.069,.095,U,.075),L(w,10519399,E,be+fe*(U/2-.042),.07,b,.067,.07);L(w,12624254,E,be,.079,.061,U,.062);for(let fe=1;fe<(he?5:3);fe++)L(w,12231815,E,v+U*fe/(he?5:3),.071,b,.031,.044);if(L(h,q,E,v+U+.066,.099,b+.356,.164,.254,.01),L(h,15324860,E,v+U+.168,.121,b+.457,.076,.31,.005),L(h,16181198,E,v-.066,.115,b+.419,.134,.418,.012),Y){for(let fe=1;fe<8;fe++)le(C,P,E+(fe-4)*b/8,be,.124,.013,.013,U,0,0,6);for(let fe of s)L(C,N,E,be+fe*U*.29,.135,b,.034,.037)}else{let fe=c()<.19&&!he;for(let Le of s){let j=E+Le*(fe?Me*.5:1.5*Me+.075),ye=fe?.139:.188,Re=new Ve(V).multiplyScalar(.74+c()*.3);L(x,Re,j,be,ye,Me-.01,U,.06);for(let Pe of s)L(x,V,j+Pe*(Me/2-.04),be,ye+.04,.073,U,.045),L(x,V,j,be+Pe*(U/2-.044),ye+.04,Me,.086,.044),L(C,N,j+(fe?1:-1)*Le*Me*.33,be+Pe*U*.399,ye+.056,.148,.033,.049);L(x,V,j,be,ye+.041,Me-.04,.062,.042);let Ue=Math.round(U/.081);if(!t)for(let Pe=2;Pe<Ue-1;Pe++)L(x,Re,j,v+Pe*U/Ue,ye+.045,Me-.131,.061,.038,0,0,0,.41)}}he&&$(E,v,1.993),Q&&me(E-.21,v+.008,he?.61:.203,he?.358:.241)}function W(E,v,b,U){let I=(E+v)/2,V=v-E;for(let[he,Me,be]of[[-.52,.132,.101],[-.36,.221,.223],[-.247,.293,.065],[-.179,.391,.117],[-.093,.522,.07]])L(h,13414027,I,b+he,Me*.38,V+.031,be,Me);for(let he=E+.15;he<v-.1;he+=.34)L(h,15848353,he,b-.36,.162,.154,.187,.22);let Q=.308,Y=Math.tan(Q)*(U/4+.31);for(let he of s){let Me=t?6:12;for(let be=0;be<Me;be++){let fe=(be+.5)*U/Me,Le=(Math.min(fe,U-fe)+.46)*Math.tan(Q);L(y,13346692,I+he*(V*.5-.128),b+Le*.5-.084,-fe,.244,Le+.148,U/Me+.006)}}if(L(S,16777215,I,b+Y,-U/4+.316,V+.03,.108,(U/2+.68)/Math.cos(Q),0,0,0,Q),L(S,16046796,I,b+Y,-3*U/4-.316,V+.03,.108,(U/2+.68)/Math.cos(Q),0,0,0,-Q),le(_,10835762,I,b+2*Y+.03,-U/2,.129,.129,V+.2,0,r),!t)for(let he=E+.074;he<v-.02;he+=.177){let Me=new Wt(.084,.076,.68,7,1,!0,r,n);K(_,Me,new Ve(12348231).multiplyScalar(.71+c()*.33),he,b+.13,.406,r+Q,0,0)}L(y,16773091,I+V*.31,b+1.31,-1.77,.681,2.05,.727);for(let he of s)L(y,16772831,I+V*.31,b+2.52,-1.77+he*.256,.58,.462,.152);L(h,16763803,I+V*.31,b+2.757,-1.77,.828,.162,.862,.02),L(S,13597011,I+V*.31,b+2.89,-1.77,.899,.139,.945,.011)}function ae(E,v,b,U,I,V,Q,Y,he=6,Me=!1){let be=v-E,fe=(v+E)/2,Le=qn.d-qn.width/2,j=Le+qn.width,{bottom:ye,top:Re}=qn;if(!Me)L(U,I,fe,b/2-.135,-he/2-.04,be,b+.27,he+.066,0,0,0,0,1.79);else{let Ye=l,Qe=(Ze,vt,Mt,Tt,Jt,qt)=>L(U,I,(Ze+vt)/2,(Mt+Tt)/2,(Jt+qt)/2,vt-Ze,Tt-Mt,qt-Jt,0,0,0,0,1.79);Qe(E,v,-.27,b,-he-.073,-2.36),Qe(E,Le,-.27,b,-2.36,-.007),Qe(j,v,-.27,b,-2.36,-.007),Qe(Le,j,-.27,ye,-2.36,-.007),Qe(Le,j,Re,b,-2.36,-.007),l=Ye,c(),c()}let Ue=[[Y,1.27,(V===0?1.01:.86)+.195,1.27,.2],[Y,2.425,1.027,.45,.12],[v-.174,b*.5,.068,b*.5,.24],[fe,b-.36,be/2,.199,.27]];for(let Ye=0;Ye<(b>9?2:1);Ye++)Ue.push([fe,3.713+Ye*3.248,be/2,.105,.16]);let Pe=V===1?.765:1.031;L(A,V===1?16573382:12891550,fe,Pe/2-.071,.003,be-.007,Pe+.142,.012,0,0,0,0,.678),L(h,12365465,fe,Pe,.021,be,.072,.021);for(let Ye of s){let Qe=fe+Ye*(be/2-.175),Ze=(b-.47)/19;for(let vt=0;vt<19;vt++){let Mt=vt%2?.421:.315;L(h,new Ve(V?16768705:15784128).multiplyScalar(.77+c()*.24),Qe-(vt%2?Ye*.047:0),Ze*(vt+.5),.045,Mt,Ze-.009,.125,.007)}}for(let Ye=0;Ye<(b>9?2:1);Ye++){let Qe=3.713+Ye*3.248;L(h,15190948,fe,Qe,.059,be,.176,.139),L(h,16772560,fe,Qe-.091,.079,be,.056,.174);let Ze=be>7.1?3:2,vt=be/Ze;for(let Mt=0;Mt<Ze;Mt++){let Tt=E+vt*(Mt+.5),Jt=Ye===0&&Mt===(Y>=fe?Ze-1:0);Ue.push([Tt,Qe+1.42,1.106,.993,.207],[Tt,Qe+(Jt?.118:.65),Jt?1:.728,.08,Jt?.73:.29],[Tt,Qe+2.54,.72,.107,.24]),B(Tt,Qe+(Jt?.24:.752),Jt?1.106:1.005,Jt?2.257:1.617,Jt?2:1,Q,Jt||c()<.19)}}de(Y,V===0?1.008:.858,V);let we=Y-E>v-Y?E+.481:Y+1.273,Ne=Y-E>v-Y?Y-1.27:v-.477,De=Ne-we>4.5?2:1;for(let Ye=0;Ye<De;Ye++){let Qe=we+(Ne-we)*(Ye+.5)/De;if(Ue.push([Qe,1.94,.657,.828,.225],[Qe,1.025,.709,.079,.32],[Qe,2.819,.745,.107,.25]),Me)for(let Ze=0;Ze<47;Ze++)c();else B(Qe,1.135,1.047,1.588,0,Q,V===1)}let Oe=Y<fe?1:-1;Te(Y+Oe*1.314,2.438,.173),V!==2&&me(Y+Oe*1.445,.005,.432,.473);let Ge=new dn(be,b,Math.ceil(be*(t?2.5:5)),Math.ceil(b*(t?2.5:5))),st=Ge.attributes.position,at=new Float32Array(st.count*3),wt=new Ve(I);if(Me){let{widthSegments:Ye,heightSegments:Qe}=Ge.parameters,Ze=Math.round((Le-E)*Ye/be),vt=Math.round((j-E)*Ye/be),Mt=Math.round(Qe*(1-Re/b)),Tt=Math.round(Qe*(1-ye/b)),Jt=[];for(let qt=0;qt<=Qe;qt++)for(let Bt=0;Bt<=Ye;Bt++){let $t=qt*(Ye+1)+Bt;(Bt===Ze||Bt===vt)&&st.setX($t,(Bt===Ze?Le:j)-fe),(qt===Mt||qt===Tt)&&st.setY($t,(qt===Mt?Re:ye)-b/2),!(qt===Qe||Bt===Ye||Bt>=Ze&&Bt<vt&&qt>=Mt&&qt<Tt)&&Jt.push($t,$t+Ye+1,$t+1,$t+1,$t+Ye+1,$t+Ye+2)}Ge.setIndex(Jt)}for(let Ye=0;Ye<st.count;Ye++){let Qe=st.getX(Ye)+fe,Ze=st.getY(Ye)+b*.5,vt=1-.44*Math.exp(-Math.min(v-Qe,Qe-E)*1.7)-.19*Math.exp(-Ze*2.2);for(let Mt=0;Mt<Ue.length;Mt++){let[Tt,Jt,qt,Bt,$t]=Ue[Mt],Kn=Math.max(0,Math.abs(Tt-Qe)-qt),jn=Math.max(0,Math.abs(Jt-Ze)-Bt);Kn>$t*2.2||jn>$t*3||(vt*=1-.52*Math.exp(-Math.sqrt(Kn*Kn+jn*jn)*1.92/$t))}vt*=.952+.045*Math.sin(Qe*3.143+Ze*2.93)+.032*Math.sin(Qe*22.29+Math.cos(Ze*.8)),vt*=1-.126*Math.cos(Qe*1.55+Ze*.65)-.097*Math.cos(1.81*Qe+.67),at.set([wt.r*vt,wt.g*vt,wt.b*vt],Ye*3),Ge.attributes.uv.setXY(Ye,Qe/U.unit,Ze/U.unit)}Ge.setAttribute("color",new an(at,3)),Ge.translate(fe,b*.5,-.001).applyMatrix4(d),u.get(U).push(Ge),W(E,v,b,he);let ut=v-.174;le(C,5324075,ut,b/2-.344,.202,.052,.068,b-.58),le(C,3615266,ut,.631,.202,.079,.082,1.296);for(let Ye=.23;Ye<b-.25;Ye+=1.74)le(C,3616037,ut,Ye,.202,.084,.086,.063)}p(-3.55,0,r),ae(-9,-2.104,7.243,m,16564862,1,12705489,-6.983),ae(-2.096,5.626,10.655,y,16773866,0,12165492,.017,6,!0),ae(5.631,12.148,7.574,m,16772302,2,10331317,7.317),p(3.55,0,-r),ae(0,9,10.11,m,16766873,1,8949106,2.031),p(3.55,0,-r),L(y,16772309,-6,.21,-.212,12,.993,.424,0,0,0,0,.53),L(h,11640452,-6,.687,-.212,12,.062,.463);for(let E=0;E<27;E++)L(h,new Ve(16179900).multiplyScalar(.84+c()*.21),-12*(E+.5)/27,.78,-.211,12/27-.006,.138,.531,.012,(c()-.5)*.022,0,(c()-.5)*.032);for(let E of[-.358,-4.36,-8.48,-11.749])L(y,15847854,E,.398,-.226,.485,1.081,.501,0,0,0,0,.367),L(h,15850423,E,.987,-.226,.595,.121,.603,.009);me(-.386,1.049,-.205,.464),me(-4.357,1.049,-.198,.448),se();function J(E,v,b,U,I,V,Q){t&&(Q=Math.ceil(Q*.44));let Y=[],he=[],Me=[],be=[],fe=[];for(let ye=0;ye<Q;ye++){let Re=c(),Ue=E+Re*I,Pe=V*(.37+.63*c())*(.22+.78*Math.cos(Re*1.47)),we=Ue,Ne=v,De=b;for(let Oe=0;Oe<Pe/.061;Oe++){let Ge=Oe*.062/Le(),st=we+.046*(c()-.52)+.032*Math.sin(Re*2.16+Ge*4.1),at=Ne-.057,wt=b+U*(-(v>4?Math.min(.229,(v-Ne)*.541):0)+.025+.024*Math.sin(1.7+ye*4+Oe*.27)),ut=new o(we,Ne,De),Ye=new o(st,at,wt),Qe=ut.clone().lerp(Ye,.5),Ze=new Wt(.004,.007,Ye.distanceTo(ut)*1.3,3,1,!0);Ze.applyQuaternion(new ln().setFromUnitVectors(new o(0,1,0),Ye.clone().sub(ut).normalize())),K(_,Ze,4666400,Qe.x,Qe.y,Qe.z),we=st,Ne=at,De=wt;for(let vt=0;vt<(t?2:4);vt++){let Mt=.037+c()*.064,Tt=c()*5.9,Jt=we+Math.cos(Tt)*Mt,qt=Ne+Math.sin(Tt)*Mt,Bt=De+U*c()*.071,$t=c()*1.3-.78,Kn=fe.length?Y.length/3:0,jn=new o(Math.cos(Tt)*.52,Math.sin($t),Math.cos($t)*U).normalize(),dr=new Ve([4215330,5856547,3097881,5794087,4609831][Math.floor(c()*5)]).multiplyScalar(.34+c()*.73),Ce=0;for(let[k,ge,Ee]of[[-.53,0,0],[0,-.62,0],[1.15,0,.299],[0,.65,0],[0,0,.51]]){Y.push(Jt+Mt*(Math.cos(Tt)*k-Math.sin(Tt)*ge),qt+Mt*(Math.sin(Tt)*k+Math.cos(Tt)*ge),Bt+U*Mt*(Ee+ge*$t)),he.push(jn.x,jn.y,jn.z),Me.push(k,ge);let Ie=[.56,.81,1.11,.92,1.15][Ce++];be.push(dr.r*Ie,dr.g*Ie,dr.b*Ie)}for(let k=0;k<4;k++)fe.push(Kn+k,Kn+(k+1)%4,Kn+4,Kn+k,Kn+4,Kn+(k+1)%4)}}}function Le(){return .89+.16*c()}let j=new it;j.setAttribute("position",new a(Y,3)),j.setAttribute("normal",new a(he,3)),j.setAttribute("uv",new a(Me,2)),j.setAttribute("color",new a(be,3)),j.setIndex(fe),j.applyMatrix4(d),u.get(_).push(j)}J(4.63,5.59,.786,1,-2.46,3.687,18),J(4.61,5.59,-.787,-1,-2.14,3.005,15),p(3.55,0,-r),J(-6.22,.806,.076,1,1.31,.78,9),J(-10.83,.806,.076,1,1.19,.76,7);function ie(E,v,b){let U=.858*b,I=.31*b;for(let V=0;V<17;V++){let Q=2*n*V/17,Y=I*.362,he=new Ve(12818286).multiplyScalar(.69+c()*.39);L(w,he,E+I*Math.sin(Q),U*.277,v+I*Math.cos(Q),Y,U*.476,.041,0,0,Q,.167),L(w,he,E+I*Math.sin(Q),U*.748,v+I*Math.cos(Q),Y,U*.499,.041,0,0,Q,-.167)}le(w,8738868,E,U*.5,v,I*.912,I*.92,U*.939,0,0,17);for(let[V,Q]of[[.097,.936],[.385,1.067],[.665,1.047],[.922,.925]]){let Y=new Wt(I*Q+.026,I*Q+.026,U*.061,17,1,!0);K(C,Y,4668466,E,U*V,v)}}p(-3.55,0,r),ie(3.926,.467,.903),ie(4.681,.453,1.064);for(let E=0;E<2;E++){let v=3.021-E*.19,b=.088+c()*.105;L(w,13803887,v,.452,.243,.201,.979,.047,0,b,.077,-.221)}let oe=3.192,F=.52,T=.565;ne(7557430,oe,F,T,.483,.041),ne(3288362,oe,F,T,.518,.017),le(w,10844238,oe,F,T,.113,.128,.228,r),le(C,P,oe,F,T+.137,.065,.086,.057,r);for(let E=0;E<8;E++)L(w,13280114,oe,F,T,.953,.038,.042,0,n*E/8);function Z(E,v){p(E,v,0),L(y,16772576,0,5.46,0,3.786,17.06,3.786,0,0,0,0,1.6);for(let b of s)for(let U of s)L(h,16771267,b*1.706,9.42,U*1.706,.474,9.27,.474),L(y,14988946,b*1.426,15.399,U*1.426,.835,3.045,.835),L(h,q,b*1.426,15.8,U*1.426,.959,.202,.959);for(let[b,U,I]of[[10.47,3.998,.197],[13.44,4.116,.221],[13.623,4.27,.162],[13.85,4.002,.349],[17.08,3.99,.201],[17.31,4.267,.295],[17.52,4.46,.127]])L(h,16769459,0,b,0,U,I,U);for(let b=0;b<4;b++){p(E,v,b*r),le(h,16771782,0,11.96,1.937,1.053,1.053,.136,r,0,36),le(_,14667690,0,11.96,2.012,.916,.916,.056,r,0,36);for(let U=0;U<12;U++){let I=n*U/6;L(C,N,.811*Math.cos(I),11.96+.811*Math.sin(I),2.064,.134,.051,.053,0,I)}for(let[U,I]of[[2.277,.707],[-.375,.544]])L(C,N,I*.5*Math.cos(U),11.96+I*.5*Math.sin(U),2.075,I,.064,.065,0,U);for(let U=0;U<15;U++){let I=n*U/15,V=n*(U+1)/15;xe(y,15121056,0,15.901,1.575,1.008,1.008,I,V,.534,17.055),xe(h,16244140,0,15.901,1.575,.971,1.16,I+.002,V-.002,.654)}for(let U of s)L(h,16769203,U*1.337,15.026,1.822,.198,1.689,.221)}L(w,4403231,0,16.473,0,2.803,.221,.218),le(D,6968370,0,15.931,0,.313,.483,1.077),le(D,8478790,0,15.332,0,.47,.681,.246),le(C,N,0,14.978,0,.077,.118,.476);for(let[b,U,I,V]of[[17.874,2.285,3.07,.607],[19.759,.372,2.285,3.164],[21.46,.18,.399,.24]]){let Q=new Wt(U,I,V,4);Q.rotateY(.7854),K(_,Q,5727315,0,b,0)}_e(D,H,0,21.656,0,.199),L(C,N,0,22.161,0,.062,1.072,.062),L(C,N,0,22.391,0,.677,.052,.064,0,0,r)}function te(E,v,b,U=1,I=1.538,V=!1){let Q=[9878701,9336929,8627093,11775910][Math.floor(c()*4)];L(h,14866348,E,v,b+.032,U+.243,I+.229,.114),L(G,2498068,E,v,b+.093,U,I,.085),L(h,16771008,E,v-I*.5-.078,b+.128,U+.346,.137,.315),L(h,16701630,E,v+I*.5+.074,b+.105,U+.239,.118,.253);for(let Y of s)L(w,8939858,E,v+I*.171*Y,b+.154,U,.041,.042),L(x,Q,E+U*(V?.25:.787)*Y,v,b+.193,U*.469,I,.081);L(w,9528137,E,v,b+.155,.043,I,.045)}let re=[[-6.559,-12.159,7.574],[6.562,-.012,10.11]];for(let[E,v,b]of re){p(E,v,n);let U=[-3.015,b-.116,0,3.015,b-.116,0,0,b+1.063,0],I=new it;I.setAttribute("position",new a(U,3)),I.setAttribute("uv",new a([0,0,1.71,0,.852,.343],2)),I.setIndex([0,1,2]),I.computeVertexNormals(),K(m,I,E<0?16772302:16766873,0,0,0,0,0,0,0,!0);for(let V=0;V<(E>0?3:2);V++){let Q=b-1.892-V*3.041;for(let Y of s)te(Y*1.287,Q,0,.951,1.606,V===0&&Y===-1);L(h,14796194,0,Q-1.188,.045,6.017,.168,.164)}te(0,b-.072,0,.508,.611,!0);for(let V of s)L(h,13874586,V*2.788,b*.5,.034,.327,b,.144),L(h,q,1.536*V,b+.522,.033,3.435,.134,.211,0,-V*.306);L(A,13284771,0,-.109,.019,6.009,1.505,.066),L(y,13283973,0,-2.186,-3,6,4.386,6)}Z(-7.39,4.121);function ee(E,v,b,U,I,V=!1,Q=!1){p(E,-v,b),L(A,14797228,0,.31,.025,U-.03,.79,.062,0,0,0,0,.476),L(h,14271914,0,.715,.044,U,.078,.124);let Y=Math.max(1,Math.floor(I/3.07)),he=Math.max(1,Math.floor(U/2.55));for(let Me=0;Me<Y;Me++){let be=I-1.78-3.05*Me;if(be<1.14)break;for(let fe=0;fe<he;fe++){let Le=U*((fe+.5)/he-.5);te(Le,be,.01,.85,1.26,c()>.5)}Me===0&&!Q&&L(h,15519391,0,be-.934,.049,U,.121,.146)}if(V&&te(0,I-.056,.022,.51,.68,!0),!Q){for(let Me of s)L(h,14337444,(U/2-.126)*Me,I*.5,.021,.238,I,.098,0,0,0,0,1.4);L(h,15847322,0,I-.2,.07,U+.036,.223,.176)}}for(let[E,v,b]of[[-5.552,6.896,7.243],[1.765,7.718,10.655],[8.889,6.515,7.574]])ee(-9.63,E,-r,v,b);ee(9.63,-4.5,r,9,10.11),ee(-6.55,-9.022,0,6,7.243,!0),ee(6.55,-9.022,0,6,10.11,!0),z();function Se(E,v,b,U){p(E,v,b),L(C,N,0,3.18,.043,.104,.68,.081),L(C,P,0,3.36,.639,.049,.049,1.309),ne(P,0,3.19,.249,.156,.017,r),_e(D,H,0,3.36,1.301,.048);let I=2.874,V=.817;for(let Q of s)L(C,N,0,3.237,V+.284*Q,.023,.315,.02);L(w,4664094,0,I,V,.082,.543,.814);for(let Q of s)L(D,15187056,0,I+.24*Q,V,.091,.016,.744),L(D,15187056,0,I,V+.362*Q,.091,.473,.016);for(let Q of s){let Y=function(he,Me,be,fe,Le=0,j=15716505){L(_,j,Q*.053,I+Me,V+he*Q,.019,fe,be,0,0,0,Q*Le)};if(U===0)for(let he of s){Y(.119*he,0,.219,.303,-.163*he);for(let Me=-2;Me<=2;Me++)Y(.119*he,Me*.05,.146,.009,-.163*he,8873794)}else if(U===1){Y(0,-.028,.343,.128),Y(0,.047,.445,.029),Y(0,.09,.296,.032),Y(0,.128,.056,.052);for(let he of s)Y(.129*he,-.136,.036,.104,.369*he)}else if(U===2)Y(0,-.096,.465,.058),Y(-.135,-.014,.083,.126,.211),Y(.126,.035,.123,.241,.59),Y(.006,.01,.154,.059);else{Y(.004,.003,.194,.223),Y(.127,-.147,.302,.021);for(let he of s)Y(0,he*.142,.318,.04);for(let he=-1;he<=1;he++)Y(0,.049*he,.254,.016,-.21,10184531)}}}for(let E of ia){let v=E.nx;Se(E.x,-E.d,v*r,E.room)}p(-10,0,r),ae(-20.85,-12.35,7.11,m,15846301,2,8888973,-16.3,5.45),p(10,0,-r),ae(12.68,20.6,9.96,y,15914171,1,12232562,17.5,5.45),ee(-15.54,-16.6,-r,8.5,7.11),ee(15.54,-16.64,r,7.92,9.96);for(let[E,v,b,U]of[[-12.74,-20.87,-12.33,7.11],[12.74,-20.62,-12.66,9.96]])ee(E,v,0,5.47,U,!0),ee(E,b,n,5.47,U,!0);function X(E,v,b){for(let Q of s){let Y=E+Q*(v*.5-.08);L(w,9067580,Y,2.694,1.61*.5,.064,.064,1.85,0,0,0,.366),L(w,8475188,Y,2.319,.754,.065,.09,1.521,0,0,0,-.084)}L(w,6637106,E,2.382,1.61,v+.155,.081,.078);for(let Q=0;Q<11;Q++){let Y=Q%2?14929831:b,he=v/11,Me=E+(Q+.5-11*.5)*he;L(_,Y,Me,2.787,.83,he+.001,.029,1.785,0,0,0,.386),L(_,Y,Me,2.346,1.61+.06,he+.001,.236+.015*Math.sin(Q),.03,0,0,0,.09)}}function ce(E,v,b,U){for(let I=0;I<3;I++)L(w,10713166,E,U-.026,v+.191*(I-1),b,.061,.186);for(let I of s){L(w,8409651,E,U-.125,v+.264*I,b,.154,.045);for(let V of s)L(w,7951160,E+V*(b*.5-.09),U*.5,v+.218*I,.072,U,.069)}}p(-10,0,r),X(-14.01,2.449,8291425),ce(-14,.572,1.67,.764);for(let E=0;E<8;E++)L(w,14592108,-13.95,.801+.071*Math.floor(E/2),.421+.221*(E%2),1.58-c()*.17,.069,.205,0,0,c()*.06);p(10,0,-r),X(14.782,2.707,11816242),ce(14.74,.6,2.191,.831);let ve=[8863281,14200181,6783360,11099177,12488807,8142122,13282956,12498324,9266491];for(let E=0;E<ve.length;E++){let v=13.81+.23*E,b=.684+.058*Math.sin(E);le(_,ve[E],v,.941,b,.121,.114,.689,r,0,12),le(w,6440498,v,.941,b,.046,.046,.724,r,0,8),E%3===1&&L(_,ve[E],v,.619,b+.365,.216,.773,.029)}z(),p(0,17,0);function ue(){le(h,11311750,0,.042,0,1.203,1.234,.1,0,0,20),le(h,14007968,0,.136,0,1.063,1.103,.102,0,0,20),le(C,1578772,0,.488,0,.68,.68,.626,0,0,24);for(let E=0;E<16;E++){let v=E*n/8,b=Math.sin(v),U=Math.cos(v);for(let[I,V,Q,Y,he,Me]of[[.25,.78,.332,.164,.27,12099202],[.55,.767,.302,.502,.16,13941146],[.81,.799,.327,.09,.227,14072471],[.936,.781,.341,.177,.287,15125414]])L(h,new Ve(Me).multiplyScalar(.81+.23*c()),V*b,I,V*U,Q,Y,he,.012,0,v)}for(let E of s){let v=E*.813;L(C,P,v,1.741,0,.081,1.561,.088);for(let b of[1.052,1.153,2.198,2.418])L(C,6309426,v,b,0,.131,.064,.147);ne(P,v*.745,2.267,0,.205,.022),ne(N,v*.573,2.324,0,.117,.013),ne(P,v*.911,2.637,0,.091,.014),_e(D,10910795,v,2.516,0,.071)}L(C,N,0,2.493,0,1.965,.067,.096),ne(11635292,0,2.276,0,.175,.023),le(C,6902081,0,2.276,0,.164,.164,.1,r,0,18),le(D,H,0,2.276,0,.053,.053,.129,r),le(w,13280375,-.176,1.68,0,.02,.019,1.192),le(w,11372626,.176,1.865,0,.02,.019,.814),ne(N,.176,1.246,0,.211,.013),le(w,8738354,.176,1.058,0,.212,.153,.372,0,0,14),le(C,N,.176,1.247,0,.214,.211,.035,0,0,14),le(C,4996654,.176,.917,0,.178,.171,.035,0,0,14);for(let[E,v]of[[2.6,.106],[2.41,.044]])for(let b=0;b<48;b++){let U=b*n/24;L(h,15916730,E*Math.sin(U),-.009,E*Math.cos(U),.129*E,.034,v,0,0,U)}}ue();function O(){p(0,24.53,n),L(y,15386284,0,4.191,-3.14,9.84,8.5,6.313,0,0,0,0,1.88);for(let I of s){for(let Y of[2.288,4.501]){let he=I*Y;L(h,14203289,he,4.237,.105,.514,8.318,.226,0,0,0,0,1.74),L(h,15782567,he,4.083,.237,.388,6.377,.072);for(let[Me,be,fe,Le]of[[.174,.734,.374,.36],[.575,.63,.485,.28],[.86,.771,.123,.451],[1.028,.633,.154,.329],[7.151,.624,.077,.339],[7.336,.718,.273,.415],[7.493,.88,.128,.549]])L(h,16179647,he,Me,.139,be,fe,Le,.009)}L(A,12755589,I*3.414,.496,.078,2.912,1.083,.107),L(h,15583389,I*3.414,1.067,.109,2.959,.084,.193);let V=I*3.395,Q=4.663;L(G,2630182,V,Q-.917,.092,.87,1.835,.043);for(let Y=0;Y<13;Y++){let he=Y*n/13,Me=he+n/13;xe(G,2564642,V,Q,.092,.002,.445,he,Me,.044),xe(h,16768687,V,Q,.14,.439,.597,he+.002,Me-.002,.195)}for(let Y of s)L(h,15386790,V+Y*.517,Q-.914,.14,.15,1.845,.195);for(let Y=-1;Y<2;Y++)L(C,P,V+Y*.233,Q-.77,.153,.024,2.107,.044);for(let Y=0;Y<5;Y++)L(C,P,V,Q-.338*Y,.153,.917,.027,.044);L(h,16767660,V,Q-1.91,.171,1.343,.155,.346),Te(V,2.109,.128)}for(let I=0;I<3;I++)L(h,13743509,0,.061+I*.114,.499-I*.115,3.927-.24*I,.138,1.359-.278*I,.024);let E=new lt().copy(d);d.multiply(new lt().makeTranslation(0,.341,.234)),de(0,1.008,0),d.copy(E);for(let I of s)L(h,16767664,1.401*I,1.981,.154,.248,3.46,.377),L(h,13282699,1.401*I,.568,.165,.431,.515,.481),L(h,q,1.401*I,3.61,.21,.522,.175,.56),L(h,16373943,.824*I,4.24,.337,1.886,.122,.448,.011,-I*.344);L(h,16768171,0,3.801,.187,3.637,.249,.695),L(h,q,0,3.959,.219,3.747,.088,.711);let v=5.96;le(G,2629928,0,v,.108,1.02,1.02,.092,r,0,45);for(let I=0;I<24;I++){let V=I*n/12;xe(h,I%2?16438179:16176803,0,v,.153,.935,1.251,V+.005,V+n/12-.005,.244),I%2===0&&L(h,15652526,.537*Math.cos(V),v+.537*Math.sin(V),.18,.855,.073,.076,0,V)}for(let I of[.248,.902,1.226])K(h,new Cn(I,.051,5,32),q,0,v,.279);for(let[I,V,Q,Y]of[[7.648,9.91,.196,.329],[7.968,9.944,.529,.245],[8.281,10.063,.124,.52],[8.437,10.31,.167,.694]])L(h,15322527,0,I,.131,V,Q,Y);for(let I=-16;I<=16;I++)L(h,q,I*.294,8.128,.318,.128,.161,.172);let b=.372,U=8.47+4.91*Math.tan(b);for(let I=-19;I<=19;I++){let V=(4.973-.252*Math.abs(I))*Math.tan(b);L(m,15185550,.252*I,8.412+V*.5,-3.135,.253,V+.094,6.299)}for(let I of s){let V=8.477+2.35*Math.tan(b);L(S,16700838,I*2.559,V,-3.055,5.583,.224,7.008,0,-I*b),L(h,16768683,I*2.559,V,.428,5.663,.228,.49,0,-I*b),L(h,q,I*2.559,V+.167,.455,5.715,.134,.664,0,-I*b)}ne(15057554,0,9.185,.101,.341,.063,0,h),le(h,15846037,0,9.185,.127,.299,.299,.122,r),L(C,P,0,U+.613,.189,.071,1.554,.082),L(C,P,0,U+.931,.19,.926,.08,.083);for(let I of s)ee(I*4.958,-27.69,I*r,6.26,7.56);ee(0,-30.86,0,9.81,8.54)}O(),p(0,24.55,n),ae(4.953,12.547,7.625,m,14196088,1,11384987,6.024,5.91),X(10.41,3.52,9454635),ce(10.399,.661,2.806,.823);for(let E=-1;E<=1;E++){let v=10.42+E*.866;for(let b of s)L(w,12292963,v,.936,.662+b*.293,.829,.159,.03),L(w,13081451,v+b*.394,.938,.662,.035,.157,.599);for(let b=0;b<26;b++){let U=t?new vi(.085):new ri(.083),I=new Ve([12271394,14060570,10461770][E+1]).multiplyScalar(.7+c()*.55);K(_,U,I,v+(b%5-2)*.138+c()*.04,.993+c()*.061,.445+.106*Math.floor(b/5))}}ee(-12.561,-27.54,-r,5.899,7.625,!0),ee(-8.758,-30.54,0,7.561,7.625),p(0,26.98,n),L(y,15913145,-8.936,4.81,-1.806,7.91,9.787,3.63,0,0,0,0,.92),L(m,15120758,-8.936,6.798,.991,7.91,5.819,3.142),p(0,24.47,n),W(-12.913,-4.96,9.716,6.064),p(0,26.98,n);for(let E=0;E<3;E++){let v=-6.44-2.5*E;te(v,5.31,2.584,.875,1.543),te(v,7.934,2.584,.878,1.59,!0),te(v,1.734,.029,.944,1.313,!0);for(let b=0;b<15;b++){let U=b*n/15,I=(b+1)*n/15;xe(y,15781557,v,2.33,2.37,1.142,1.247,U,I,.423,3.997),xe(h,16112827,v,2.33,2.37,1.089,1.273,U+.002,I-.002,.495)}}for(let E=0;E<4;E++){let v=-5.19-2.5*E;L(h,14927779,v,1.169,2.37,.339,2.391,.461,0,0,0,0,.725),L(h,15651242,v,.176,2.37,.522,.391,.564,.015),L(h,q,v,2.31,2.37,.516,.177,.569),L(w,6833714,v,3.757,1.11,.175,.277,2.233)}for(let E of[3.99,6.677])L(h,14729368,-8.935,E,2.636,7.992,.192,.213);Te(-11.471,2.722,.029),ee(8.937,-30.63,0,7.891,9.728),ee(12.917,-28.713,r,3.542,9.73),z();for(let[E,[v,b,U,I,V,Q]]of Vd.entries()){let Y=(v+b)/2,he=(U+I)/2,Me=b-v,be=I-U,fe=E===4||E===5||E===6,Le=fe?n:Y<0?r:-r,j=fe?Me:be,ye=fe?be:Me,Re=[m,y,m,m,m,y],Ue=[15707506,16772304,15128243,14723462,15781269,16044984];p(fe?Y:Y<0?b:v,fe?-I:-he,Le),L(Re[Q],Ue[Q],0,V/2-.146,-ye*.5,j-.006,V+.292,ye,0,0,0,0,1.6),L(A,13807238,0,.339,.009,j,.911,.062,0,0,0,0,.475),L(h,15782057,0,.855,.053,j,.078,.113);for(let De of s)L(h,13545351,De*(j*.5-.133),V*.5,.044,.261,V,.125,0,0,0,0,.733);let Pe=E%2?1:-1,we=-Pe*j*.223,Ne=[9592896,7357752,6584690,7702393];L(C,2169622,we,1.176,.071,1.476,2.349,.066);for(let De=0;De<8;De++)L(w,Ne[(Q+E)%4],we-.588+.168*De,1.098,.119,.163,2.154,.052);for(let De of[.321,1.856])L(w,9528132,we,De,.163,1.348,.149,.048);for(let De of s)L(h,14467484,we+.788*De,1.154,.114,.176,2.299,.218);L(h,16243899,we,2.372,.162,1.938,.202,.278),ne(H,we+.377,1.206,.183,.072,.015,0,D),te(-we,1.753,.012,.944,1.206,E%2===1);for(let De=V-1.644;De>3.267;De-=2.606){let Oe=Math.max(2,Math.floor(j/2.422));for(let Ge=0;Ge<Oe;Ge++)te(j*((Ge+.5)/Oe-.5),De,0,.857,1.445,c()>.7)}for(let[De,Oe]of[[V-.341,.124],[V-.077,.387]])L(h,16767398,0,De,-ye/2,j+Oe,.197,ye+Oe);for(let De of s)L(S,16766649,0,V+.515,-ye*.5+De*(ye*.25+.14),j+.384,.176,Math.hypot(1.142,ye*.5+.351),0,0,0,De*Math.atan2(1.123,ye*.5+.344));for(let De=-6;De<=6;De++){let Oe=(6.84-Math.abs(De))*.155;L(Re[Q],Ue[Q],0,V+Oe*.5-.011,-ye*.5+De*ye/13,j-.07,Oe+.118,ye/13+.004)}L(y,16242865,-j*.297,V+.929,-ye*.652,.591,2.097,.563),L(S,16770510,-j*.297,V+2.013,-ye*.652,.788,.188,.717),fe?(ee(Y,U,0,Me,V,!1,!0),E!==6&&ee(v,he,-r,be,V,!0,!0),E!==5&&ee(b,he,r,be,V,!0,!0)):(ee(Y<0?v:b,he,-Le,be,V,!1,!0),[1,3,7].includes(E)||ee(Y,U,0,Me,V,!0,!0),[0,2,8].includes(E)||ee(Y,I,n,Me,V,!0,!0))}function M(E,v,b,U,I){p(E,v,b);let V=Y=>I-.307*Math.sin(n*Y)+.218*Y;for(let Y=0;Y<12;Y++){let he=U/12,Me=V((Y+1)/12)-V(Y/12);L(w,7623483,(Y+.5)*he,.5*(V(Y/12)+V((Y+1)/12)),0,Math.hypot(he,Me)+.004,.016,.016,0,Math.atan2(Me,he))}let Q=.38;for(;Q<U-1.05;){let Y=Math.min(U-Q-.25,.49+c()*.893),he=.764+c()*.666,Me=c()*4,be=new dn(Y,he,14,7),fe=be.attributes.position,Le=[];for(let Ue=0;Ue<fe.count;Ue++){let Pe=Ue%15/14,we=Math.floor(Ue/15)/7,Ne=Q+Pe*Y,De=.047*Math.cos(28*Pe+we*1.04)+.026*Math.sin(17*Pe+we),Oe=.97+1.36*De+.138*Math.sin(7*Pe+Me);we>.82&&we<.91&&(Oe*=.68),fe.setXYZ(Ue,Ne,V(Ne/U)-he*we-.05*Math.sin(n*Pe)+.033*we*Math.cos(7*Pe+we),.033*Math.sin(8*Pe)+we*(De+.115*Math.sin(3*Pe+Me)+.152)),Le.push(Oe,Oe,Oe)}be.computeVertexNormals();let j=be.clone(),ye=j.index.array;for(let Ue=0;Ue<ye.length;Ue+=3)[ye[Ue],ye[Ue+1]]=[ye[Ue+1],ye[Ue]];j.computeVertexNormals();let Re=[15853517,14468001,10729133,12621691,14209977,15852744][Math.floor(c()*6)];for(let Ue of[be,j]){K(_,Ue,Re,0,0,0);let Pe=Ue.attributes.color.array;for(let we=0;we<Pe.length;we++)Pe[we]*=Le[we]}for(let Ue of[Q+.069,Q+Y-.069])L(w,14923907,Ue,V(Ue/U),.01,.033,.117,.039);Q+=Y+.129+c()*.143}}M(-13.32,2.49,0,3.865,5.68),M(-13.76,12.541,r,4.511,5.147),M(14.91,8.722,-r,4.12,5.437),p(-10,0,r),J(-14.52,3.917,.878,1,1.56,1.162,9),p(10,0,-r),J(19.76,3.904,.879,1,-1.194,1.412,10),p(0,26.98,n);for(let E=0;E<3;E++)me(-6.489-E*2.5,4.552,2.79,.299);p(0,24.55,n),J(5.594,3.919,.872,1,1.45,1.574,9),p(-19.94,16.482,0);for(let E=0;E<6;E++)L(w,11765588,.762,.612,.129*(E-2.5),1.931,.074,.123);for(let E of s){for(let v=0;v<4;v++)L(w,10843205,.765,.709+.124*v,E*(.38+.026*v),1.982,.114,.04,0,0,0,E*.164),L(w,11239504,.764+.958*E,.707+.124*v,0,.052,.118,.816+v*.048);for(let v of s)L(w,7492408,.767+.747*v,.871,E*.449,.072,.625,.054,0,0,0,E*.155);L(w,8675400,1.595,.452,E*.256,3.139,.066,.068,0,-.275),ne(8148789,.478,.483,E*.599,.46,.036),ne(2760986,.478,.483,E*.599,.486,.012);for(let v=0;v<6;v++)L(w,13083508,.478,.483,E*.599,.882,.039,.039,0,n*v/6)}le(w,8803378,.478,.483,0,.093,.098,1.341,r),ie(.254,-1.098,.912),z();function z(){for(let[E,v]of u){if(!v.length)continue;let b=Wi(v,!1);if(!b)throw Error("Errore nella costruzione del borgo");let U=new nt(b,E);U.receiveShadow=!0,U.castShadow=!t||![_,G,D,R].includes(E),U.name="Borgo \xB7 "+(E.map?.name||"Recanati"),i.add(U);for(let I of v)I.dispose();v.length=0}}}var{sin:Ct,cos:cr,abs:Xi,pow:Wv,PI:dh,max:eo,min:ph,hypot:Hd}=Math,vc=dh*2,Z2=i=>eo(0,ph(1,i)),Pt=(i,e,t)=>{let n=Z2((t-i)/(e-i));return n*n*(3-2*n)},mh=87524,ot=()=>(mh=Math.imul(1664525,mh)+1013904223>>>0)/4294967296,di=i=>Pt(12,20,i)*(1-Pt(37,47,i))*(2.34*Ct((i-14)*.227)+.52*Ct((i-16)*.38)),to=i=>3.35*Pt(12,46,i)+Pt(13,19,i)*(1-Pt(38,45,i))*.18*Ct(i*.42);function Ir(i,e){let t=Xi(i-di(e)),n=Pt(11.95,21,e),r=Pt(26,42,Xi(i))+Pt(31,43,-e),s=.083*Ct(.71*i+.25*e)+.085*cr(.56*e-.24*i)+.39*Ct(.236*i+.173*e)+.035*Ct(1.1*i+.71*e)*Ct(.6*e-.56*i),o=.66*Ct(.14*i+.058*e)+.41*cr(.12*e-.096*i),a=Pt(3,22,t)*(.051*eo(t-3,0))*(1+.24*Ct(.13*e+.034*i));return to(e)+n*(Pt(1.38,5.7,t)*s+Pt(6,19,t)*o-a)-Pt(52,70,e)*eo(0,e-52)*.26+r*(1-n)*(.44*Ct(.24*i+.18*e)-.89)-Pt(41,57,Xi(i))*7.7-Pt(37,49,-e)*8.2}var sa=new pe(.195,.485,-.95).normalize();function Wd(i,e,t=!1){mh=87524;let n=pe,r=Ve,s=(T,Z=1,te=!1)=>{let re=e(T+".jpg");return re.wrapS=re.wrapT=hn,re.repeat.set(Z,Z),re.anisotropy=t?1:4,te&&(re.colorSpace=Rn),re};function o(T,Z,te=!0,re=!0){let ee=new nt(T,Z);return i.add(ee),ee.castShadow=te,ee.receiveShadow=re,ee}let a=o(new Hn(450,t?28:60,t?14:32),new yn({side:bn,depthWrite:!1,uniforms:{pan:{value:e("sky.jpg")},sunDir:{value:sa}},vertexShader:`
 varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 ray;uniform sampler2D pan;uniform vec3 sunDir;
 void main(){vec3 v=normalize(ray);
 float az=atan(v.x,-v.z);
 float uvx=fract(az*.15915494+.496);
 float uvy=.5+asin(clamp(v.y,-.999,.999))*.31831;
 uvy+=.044*(1.-smoothstep(.0,.78,v.y));
 vec3 col=textureLod(pan,vec2(uvx,uvy),0.).rgb;
 float sunDot=max(0.,dot(v,sunDir));
 col=col*vec3(1.12,1.03,.91)+.31*pow(sunDot,16.)*vec3(1.,.65,.29)+pow(sunDot,220.)*vec3(2.,1.68,.94)+pow(sunDot,6000.)*vec3(8.,7.,6.);
 col=mix(vec3(.64,.532,.414),col,smoothstep(-.022,.116,v.y));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),!1,!1);a.renderOrder=t?10:-20,a.frustumCulled=!1;let l=new Tr(16767649,5.8);i.add(l,l.target),l.castShadow=!0;let c=l.shadow.camera;Object.assign(c,{left:-14,right:14,bottom:-14,top:14,near:.2,far:75}),c.updateProjectionMatrix(),l.shadow.mapSize.set(2048,2048),l.shadow.normalBias=.014,l.shadow.bias=-22e-5,l.shadow.radius=2.2,i.add(new Vo(15068415,16764589,1.04));let d=new Tr(16769989,.29);d.position.set(-2,.86,1),i.add(d),i.fog=new Lo(13615274,.0052);let u=s("cobblestone_floor_03",1/1.46),p=s("rocky_trail_02",1/3.3),f=s("grass_ground",1/3.2),g={value:new Ke},y=t?new xt({map:u,vertexColors:!0}):new cn({roughness:.91,map:u,normalMap:s("cobblestone_floor_03N",1/1.46,!0),normalScale:new Ke(.9,.9),vertexColors:!0});y.onBeforeCompile=T=>{Object.assign(T.uniforms,{actor:g,dirt:{value:p},turf:{value:f}}),t||Object.assign(T.uniforms,{nDirt:{value:s("rocky_trail_02N",1,!0)},nTurf:{value:s("grass_groundN",1,!0)}}),T.vertexShader=`attribute vec2 paths; varying vec2 pa;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pa=paths;`),T.fragmentShader=`uniform vec2 actor;uniform sampler2D dirt,turf,nDirt,nTurf;varying vec2 pa;
`+T.fragmentShader.replace("#include <map_fragment>",`
 vec2 o=vMapUv*1.46;
 vec4 grass=texture2D(turf,o*.31);
 vec4 sand=texture2D(dirt,o*.303);
 float speck=grass.g*1.8+sand.g-.27;
 float grassy=smoothstep(.0,1.,pa.x+clamp(speck,-.25,.26));
 float field=smoothstep(.03,.98,pa.y+clamp(speck,-.27,.27));
 vec4 pave=texture2D(map,vMapUv);
 diffuseColor*=mix(pave*vec4(1.12,1.0,.89,1.),mix(sand*vec4(1.42,1.33,1.19,1.),grass*vec4(.80,1.04,.63,1.),grassy),field);
 vec2 diffP=(o-actor)*vec2(2.25,1.8);
 float proximity=exp(-1.63*dot(diffP,diffP));
 diffuseColor.rgb*=1.-.58*proximity;
 `).replace("#include <normal_fragment_maps>",t?"":`vec3 mn=mix(texture2D(normalMap,vNormalMapUv).xyz, mix(texture2D(nDirt,o*.303).xyz,texture2D(nTurf,o*.31).xyz,grassy),field)*2.-1.;
 normal=normalize(tbn*vec3(mn.xy*normalScale,mn.z));`)};let m=new dn(1,1,t?176:308,t?244:420),h=m.attributes.position,w=m.attributes.uv,A=[],x=[];for(let T=0;T<h.count;T++){let Z=h.getX(T)*2,te=h.getY(T)*2,re=Z*40+Z**9*21,ee=12+te*52+te**11*25,Se=Xi(re),X=Xi(re-di(ee)),ce=.15*Ct(ee*3+.6*re)+.18*cr(ee*1.7+re)+.07*Ct(9*re+2.2*ee),ve=Pt(.45,1.63,X+ce)+Pt(48.9,51,ee),ue=Pt(3.72,5.5,re)*Pt(0,3,ee),O=eo(0,ee-11.65,Se-23.5,-ee-29.3),M=eo(Pt(0,2.65,O+ce),ue);ee<12&&(ve=ph(1,Pt(.3,3.5,O)+ue));let E=1-.44*((1-Pt(7.65,9.2,-ee))*(1-Pt(11,13,ee))*Pt(2.44,3.56,Se)*(1-Pt(3.56,4.34,Se)))-.25*Pt(1.48,2.71,Se)*(1-Pt(3,4,Se))*(1-Pt(.08,1.15,Xi(ee-9)))-.33*(1-Pt(.3,1.8,Xi(ee-50.6)))*(1-Pt(4,6,Se));if(ee<14&&Se<29)for(let b of ra){let U=eo(0,b[0]-re,re-b[1],b[2]-ee,ee-b[3]);U<1.3&&(E=ph(E,.62+.38*Pt(0,1.3,U)))}for(let[b,U]of[[4.72,6.6],[-4.4,14.7],[4.65,12.8],[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.25,39.6],[5.9,43],[0,48]])E*=.39+.61*Pt(.28,1.74,Hd(re-b,ee-U));let v=E*(.97+.064*Ct(ee*1.57+.54*re)+.055*Ct(.6*ee+re*1.38)+.045*ot());x.push(v,v,v),A.push(ve,M),h.setXYZ(T,re,Ir(re,ee),-ee),w.setXY(T,re,ee)}m.setAttribute("paths",new We(A,2)),m.setAttribute("color",new We(x,3)),m.computeVertexNormals(),o(m,y,!1),Gd(i,e,t);let S=[[-4.4,14.7,9,"oak"],[4.72,6.6,6.9,"olive"],[4.65,12.8,7.4,"cypress"],[5.96,14.19,5.24,"cypress"],[-3.1,21,5.2,"olive"],[5.7,25,8,"oak"],[-6.4,27,6.25,"cypress"],[-7.9,28,8.4,"cypress"],[-8.45,29.4,5.85,"cypress"],[-5.4,32,7.48,"olive"],[1.39,34,5,"olive"],[-3.25,39.6,8.6,"oak"],[5.9,43,6.8,"olive"],[-4.48,49.2,7.25,"cypress"],[-5.78,49.5,5.85,"cypress"],[5.64,53.7,7.16,"oak"]];S.push(...zd);let C=kd(i,e,t,Ir),D=[...ra,...C.blocks,[-4.95,4.95,50,51.32],[-.81,.81,47.59,48.22]];for(let[T,Z,te,re]of S){let ee=re==="oak"?.34:re==="olive"?.25:.19;D.push([T-ee,T+ee,Z-ee,Z+ee])}let G=Fd(i,e,S.map(([T,Z,te,re],ee)=>[T,Ir(T,Z)-.075,-Z,te,re,17+ee*47]),t),R=Bd(i,e,0,to(50),-50.68,t),_=t?new xt({map:s("mossy_rock",.67),color:16772563}):new cn({map:s("mossy_rock",.67),normalMap:s("mossy_rockN",.67,!0),color:16772563,roughness:.91}),P=new tn(1.6,.52,.55,18,6,8),N=P.attributes.position;for(let T=0;T<N.count;T++){let Z=new n().fromBufferAttribute(N,T),te=Z.clone().clamp(new n(-.71,-.17,-.19),new n(.71,.17,.19));Z.sub(te).normalize().multiplyScalar(.086+ot()*.007).add(te),N.setXYZ(T,...Z.toArray())}P.computeVertexNormals(),o(P,_).position.set(0,to(48)+.2,-47.91);let q=t?new vi(1,0):new zo(1,0),H=new qr(q,_,t?670:2300),K=new pn;for(let T=0;T<H.count;T++){let Z=12.2+ot()*41,te=di(Z)+(ot()-.5)*8,re=Xi(te-di(Z)),ee=ot()**2*(re>2.6?.17:re>1.1?.058:.021)+.006;K.position.set(te,Ir(te,Z)-ee*.12,-Z),K.scale.set(ee,ee*(.18+.47*ot()),ee*(.61+.63*ot())),K.rotation.set(.27*ot(),ot()*vc,ot()*.24),K.updateMatrix(),H.setMatrixAt(T,K.matrix),H.setColorAt(T,new r(.5+ot()*.5,.5+ot()*.38,.42+ot()*.24))}H.receiveShadow=!0,H.castShadow=!t,i.add(H);let L=[],le=[],ne=[],_e=[];function xe(T,Z,te,re,ee,Se,X,ce,ve){let ue=L.length/3,O=re*cr(ce),M=re*Ct(ce);if(t){L.push(T+O,Z,te+M,T-O,Z,te-M,T+Se,Z+ee,te+X),ne.push(ue,ue+1,ue+2),_e.push(0,0,ee);for(let z of[.19,.19,1.17])le.push(ve.r*z,ve.g*z,ve.b*z);return}L.push(T+O,Z,te+M,T-O,Z,te-M,T+Se*.32+O*.58,Z+ee*.64,te+X*.32+M*.58,T+Se*.32-O*.58,Z+ee*.64,te+X*.32-M*.58,T+Se,Z+ee,te+X),ne.push(ue,ue+1,ue+2,ue+2,ue+1,ue+3,ue+2,ue+3,ue+4),_e.push(0,0,ee*.32,ee*.32,ee);for(let z of[.17,.17,.64,.67,1.08])le.push(ve.r*z,ve.g*z,ve.b*z)}let Te=[],se=[];for(let T=0;T<(t?6650:15400);T++){let Z=12.1+ot()*47,te=di(Z)+(ot()<.5?-1:1)*(.83+ot()**1.7*11.3),re=Ir(te,Z)-.022,ee=Xi(te-di(Z))+.18*Ct(Z*2.4+te);if(ee<.87&&Z<50||Z<12.4&&ee<3.9)continue;let Se=(.135+.152*Ct(te*.72+Ct(Z*.95))**2+.22*ot())*Pt(.74,1.84,ee)*Pt(11.84,14,Z),X=new r().setHSL(.164+.052*Ct(Z*.43-te*.61)+.026*ot(),.44+.24*ot(),.145+.155*ot());if(ot()<.19&&X.setHSL(.107+.026*ot(),.51,.305+.153*ot()),Z<49.7&&ee<4.7&&ot()<(t?.19:.105)&&Se>.13){let ve=ot()<.38,ue=Se*1.53,O=.093*ot();xe(te,re,-Z,.006,ue,O,0,ot()*vc,X),(ve?Te:se).push([te+O,re+ue,-Z])}let ce=t?ee>5?2:4:ee>5?3:6;for(let ve=0;ve<ce;ve++){let ue=vc*ot(),O=.15*ot(),M=cr(ue),z=Ct(ue);xe(te+O*M,re,-Z+O*z,(t?2.15:1)*(.003+ot()*.008),Se*(.48+.79*ot()),Se*(.59*M+.16),Se*.54*z,ue+1.55+ot(),X)}}let me=new it;me.setAttribute("position",new We(L,3)),me.setAttribute("color",new We(le,3)),me.setAttribute("bend",new We(_e,1)),me.setIndex(ne);let de={value:0},$=new xt({side:ht,vertexColors:!0});$.onBeforeCompile=T=>{T.uniforms.tick=de,T.vertexShader=`uniform float tick;attribute float bend;
`+T.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec3 transformed=position;
  transformed.x+=bend*(.095*sin(2.53*tick+position.z*1.6+position.x)+.047*sin(3.65*tick+position.z*2.55));`),T.fragmentShader=T.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)},o(me,$,!1);for(let[T,Z]of[[Te,!0],[se,!1]]){let te=new qr(t?new vi(1,0):new ri(1,0),new xt({color:Z?14563612:15911541,emissive:Z?5574912:4205572}),T.length);T.forEach((re,ee)=>{K.position.set(...re),K.scale.set(...Z?[.039,.019,.035]:[.009,.057,.012]),K.rotation.set(.45*ot(),ot(),.4*ot()-.47),K.updateMatrix(),te.setMatrixAt(ee,K.matrix)}),te.receiveShadow=!0,i.add(te)}B();function B(){let T=new dn(1,1,t?84:172,t?84:172),Z=T.attributes.position,te=[];function re(ue,O){let M=Hd(ue,O-23);return-7+Pt(36,92,M)*(4.7*Ct(.057*ue+.018*O)+4*cr(O*.097+.038*ue)+3.8*Ct(O*.054-ue*.042)+1.2*Ct(O*.13-ue*.115)+M*.045)}for(let ue=0;ue<Z.count;ue++){let O=Z.getX(ue)*482,M=Z.getY(ue)*482+23,z=re(O,M);Z.setXYZ(ue,O,z,-M);let E=Math.floor((O+M*.24+Ct(M*.046)*6)/14),v=Math.floor((M-O*.09+3*Ct(.1*O))/19),b=Ct(E*374+v*3852),U=new r().setHSL(.138+.054*b,.37+.08*b,.302-.088*b+.032*Ct(O*1.6));te.push(U.r,U.g,U.b)}T.setAttribute("color",new We(te,3)),T.computeVertexNormals(),o(T,new xt({vertexColors:!0,side:ht,map:s("grass_ground",19),color:new r(4.6,4.63,4.18)}),!1,!1);let ee=new qr(t?new vi(1,0):new ri(1,0),new xt,t?1450:5200);for(let ue=0;ue<ee.count;ue++){let O=ot()*vc,M=56+ot()*106,z=cr(O)*M,E=Ct(O)*M+23;E=Math.round((E-z*.09+3*Ct(.1*z))/19)*19+z*.09-3*Ct(.1*z)+ot()*2.5,K.position.set(z,re(z,E),-E),K.scale.set(1.03+ot()*.92,.54+ot()**2*1.52,.91+ot()*.89),K.rotation.set(.08,ot()*5,.08),K.updateMatrix(),ee.setMatrixAt(ue,K.matrix),ee.setColorAt(ue,new r().setHSL(.2+ot()*.08,.34,.135+.072*ot()))}i.add(ee);let Se=[],X=[],ce=[],ve=new Oo(1,1,4).rotateY(dh*.25).toNonIndexed();for(let ue=0;ue<16;ue++){let O=ue*.39+.093,M=69+ot()*40,z=cr(O)*M,E=Ct(O)*M+23;for(let v=0;v<3;v++){let b=z+6*v,U=E+ot()*6,I=re(b,U),V=2.45+ot()*1.52,Q=4+ot()*1.59;Se.push(new tn(Q,V+3,3.4).toNonIndexed().translate(b,I+(V-3)*.5,-U));for(let Y of[-1,1]){for(let he of[-1,0,1])ce.push(new tn(.54,.87,.11).toNonIndexed().translate(b+he*1.33,I+V-1.12,-U+Y*1.715));for(let he of[-1,1])ce.push(new tn(.1,.87,.55).toNonIndexed().translate(b+Y*Q*.5,I+V-1.12,-U+he*.83));ce.push(new tn(.87,1.98,.13).toNonIndexed().translate(b,I+V-3.14,-U+Y*1.724))}X.push(new tn(.43,.9,.48).toNonIndexed().translate(b-.26*Q,I+V+.88,-U+.49)),X.push(ve.clone().scale(Q*.78,1.24,2.8).translate(b,I+V+.58,-U))}}o(Wi(ce),new xt({color:2432539}),!1,!1),o(Wi(Se),new xt({color:13018752}),!1,!1),o(Wi(X),new xt({color:8929322}),!1,!1)}let W=[];for(let T=0;T<(t?365:1350);T++)W.push(ot()*21-10,ot()*6,-ot()*63+6);let ae=new it;ae.setAttribute("position",new We(W,3));let J=new Yr(ae,new yn({transparent:!0,blending:Ar,depthWrite:!1,uniforms:{tick:de},vertexShader:`
 uniform float tick;varying float op;
 void main(){vec3 p=position;float k=position.z+position.x;
 p.y+=.18*sin(k*5.+tick*.81);p.x+=sin(tick*.43+k)*.43;
 p.y+=3.35*smoothstep(12.,46.,-p.z);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;gl_PointSize=clamp(8./-mv.z,1.,4.);
 op=.51*(.5+.5*sin(tick*1.4+k*19.))*(1.-smoothstep(2.,10.,-mv.z));}`,fragmentShader:`
 varying float op;void main(){gl_FragColor=vec4(1.,.834,.48,op*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`}));i.add(J);let ie=[],oe=new ci({color:2434852,side:ht});for(let T=0;T<6;T++){let Z=new it;Z.setAttribute("position",new We([0,0,.05,.25,0,.08,.107,0,-.04,0,0,.05,.107,0,-.04,0,0,-.032,0,0,.05,-.25,0,.08,-.107,0,-.04,0,0,.05,-.107,0,-.04,0,0,-.032],3));let te=o(Z,oe,!1,!1);ie.push(te)}let F=new n(100,100,100);return{sun:l,blocks:D,doors:ia,update(T,Z,te){C.update?.(T),g.value.set(te.x,-te.z),a.position.copy(Z.position),de.value=T,G?.(T),R?.(T),ie.forEach((re,ee)=>{let Se=T*.18+ee*.086+.3,X=19+ee*.47;re.position.set(4+Ct(Se)*X,8.6+ee*.49+Ct(Se*1.67+ee)*1.38,-41-cr(Se)*X),re.rotation.y=dh*.5-Se,re.rotation.z=.3*Ct(Se+.87*ee);let ce=re.geometry.attributes.position;for(let ve=0;ve<12;ve++)ce.setY(ve,Xi(ce.getX(ve))*(.12+.77*Ct(T*15+ee)*Pt(-.35,.65,Ct(T*2.31+ee))));ce.needsUpdate=!0}),(F.distanceToSquared(te)>3||!l.visible)&&(F.copy(te),l.position.copy(sa).multiplyScalar(39).add(te),l.target.position.copy(te))}}}var yc=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],In=[...ia.map(i=>[yc[i.room],i.x+i.nx*1.45,i.d+i.nd*1.45,i]),["Piazza del pozzo",.26,-10.8,null,Math.PI,.05,[.1,-15.7]],["Il gioco della campana",-3.24,-10.65,null,-2.91,.222,[-5,-12.1],59],["Rosa e Agnese sui gradini",-5.9,-21.51,null,-3.015,.15,[-6.3,-23.25],53],["La festa di domenica",6.73,-17.35,null,2.88,.01,[5.8,-22.3],56],["Silvia alla finestra",-1.96,3.04,null,-1.47,-.187,[-5.47,4.52],49],["Porta del borgo",0,8.8],["Il grano maturo",-21,24],["I covoni",-25,39],["La vigna",22,27],["L\u2019oliveto",23,46],["La siepe",0,46.65]],gh=In.length-1,qd=(i,e)=>e>=49.8&&Math.abs(i)<7?"Oltre la siepe":e>43&&Math.abs(i)<7?"La siepe":e>12&&i<-10?e<34?"Il grano maturo":"I covoni":e>12&&i>10?e<36?"La vigna":"L\u2019oliveto":e>34?"L\u2019ermo colle":e>12?Math.abs(i-di(e))<2?"Il sentiero":"Il prato":Math.abs(i)>26||e<-31?"Ai margini del borgo":i>4&&e>0?"Gli orti":e<-9&&Math.abs(i)<10?"Piazza del pozzo":e<-8||Math.abs(i)>10?"Le vie del borgo":e>7?"Porta del borgo":"Il borgo",Xd=i=>document.getElementById(i);function Yd(i){let e=f=>f[6]||f.slice(1,3),t=Xd("destinations"),n=Xd("plan"),r=n.getContext("2d"),s=f=>215+f*5,o=f=>317-f*5,a=Math.PI*2,l=(f,g,y,m=12,h="#5e563d",w=!0)=>{r.fillStyle=h,r.textAlign="center",r.textBaseline="middle",r.font=(w?"italic ":"")+m+"px "+(w?"Poeta, Georgia":"Voce, sans-serif"),r.fillText(y,s(f),o(g))};function c(f,g,y,m,h,w=1){r.beginPath(),r.arc(s(f),o(g),y,0,a),m&&(r.fillStyle=m,r.fill()),h&&(r.strokeStyle=h,r.lineWidth=w,r.stroke())}function d(f,g,y,m,h){r.fillStyle=h,r.fillRect(s(f),o(g),5*y,-5*m)}function u(f,g,y=1){r.beginPath(),r.lineWidth=y,r.lineJoin=r.lineCap="round",r.strokeStyle=g;for(let[m,h]of f)r.lineTo(s(m),o(h));r.stroke()}function p(f,g,y,m=[]){r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,430,516);let h=r.createRadialGradient(222,224,26,222,224,416);h.addColorStop(0,"#fff2d5"),h.addColorStop(1,"#d9c6a0"),d(-43,-40,86,104,h),r.strokeStyle="#8f734e",r.lineWidth=.7;for(let A of[7,10])r.strokeRect(A,A,430-2*A,516-2*A);r.save(),r.beginPath(),r.rect(12,12,406,492),r.clip();for(let A=-38;A<71;A+=3){let x=[];for(let S=-41;S<43;S++)x.push([S,A+Math.sin(S*.116+.69*A)+1.77*Math.sin(S*.178+A*.1)]);u(x,"#875c2821",.8)}for(let A=0;A<24;A++)u([[-37+A,16],[-33+A,34]],"#bb8c4260",2),u([[12+A,13],[16+A,35]],"#65683775",1.35);for(let A=0;A<5;A++)for(let x=0;x<4;x++){let S=13+5.4*A,C=40+4.1*x+.66*Math.sin(A);c(S,C,5,"#86936196","#616f49a1",.6),c(S-.4,C+.43,2,"#87905f")}for(let[A,x]of[[-25,44],[-30,42],[-20,45],[-26,38]])c(A,x,7,"#b78748a0","#836126");let w=Array.from({length:49},(A,x)=>[di(x),x]);u(w,"#9d805d",8),u(w,"#f5e4be",6),u([[-4.9,50.7],[4.9,50.7]],"#57633b",6),d(-26,-31,52,43,"#e9d6b0");for(let[A,x,S,C]of ra)(x-A)*(C-S)<.4||(d(A+.24,S-.38,x-A,C-S,"#68462678"),d(A,S,x-A,C-S,"#b08463"),r.lineWidth=.65,r.strokeStyle="#754e37",r.strokeRect(s(A),o(C),5*(x-A),5*(C-S)));m.length&&(r.setLineDash([4,4]),u([[f,g],...m],"#984d2a",2),r.setLineDash([])),l(0,56,"Ermo colle",18),l(-23,51,"Campi",18),l(0,-34,"Recanati",22);for(let A=0;A<In.length;A++){let[x,S]=e(In[A]);c(x,S,10,A>=5&&A<=8?"#8d4426":"#362d20","#fff0ca",1.4),l(x,S-.06,A+1,11,"#fff0cf",!1)}r.translate(s(f),o(g)),r.rotate(y),r.beginPath(),r.moveTo(0,-14),r.lineTo(8,8),r.lineTo(0,5),r.lineTo(-8,8),r.closePath(),r.fillStyle="#b2391c",r.fill(),r.lineWidth=2,r.strokeStyle="#fff8dc",r.stroke(),r.restore()}for(let f=0;f<In.length;f++){let g=document.createElement("button");g.innerHTML="<b>"+(f+1)+"</b>"+In[f][0]+"<span>\u2192</span>",f>=5&&f<=8&&(g.className="encounter"),g.onclick=()=>i(f),t.appendChild(g)}return n.onclick=f=>{let g=n.getBoundingClientRect(),y=(f.clientX-g.left)*430/g.width,m=(f.clientY-g.top)*516/g.height,h=In.map(e).map(([A,x])=>Math.hypot(y-s(A),m-o(x))),w=Math.min(...h);w<17&&i(h.indexOf(w))},p}var J2=[-39,39,-36,60],$d=[-4,4,0,7],as=.305;var oa=(i,e)=>Math.abs(i)<1.27&&e>=45.88&&e<47.54,{min:no,max:ls,ceil:Zd,floor:xh,hypot:_h,abs:Jd}=Math;function vh(i,e=J2){let[t,n,r,s]=e;function o(S,C,D=as){if(S<t+D||S>n-D||C<r+D||C>s-D)return!1;for(let G=0;G<i.length;G++){let R=i[G];if(S>R[0]-D&&S<R[1]+D&&C>R[2]-D&&C<R[3]+D)return!1}return!0}function a(S,C,D,G){let R=ls(1,Zd(_h(D,G)/.11));for(let _=0;_<R;_++){let P=S+D/R,N=C+G/R;if(o(P,N)){S=P,C=N;continue}o(P,C)&&(S=P),o(S,N)&&(C=N)}return[S,C]}function l(S,C,D,G,R=as+.032){if(!o(D,G,R))return!1;let _=D-S,P=G-C;for(let N=0;N<i.length;N++){let q=i[N];if(ls(S,D)<q[0]-R||no(S,D)>q[1]+R||ls(C,G)<q[2]-R||no(C,G)>q[3]+R)continue;let H=0,K=1;if(_){let L=(q[0]-R-S)/_,le=(q[1]+R-S)/_;H=ls(H,no(L,le)),K=no(K,ls(L,le))}if(P){let L=(q[2]-R-C)/P,le=(q[3]+R-C)/P;H=ls(H,no(L,le)),K=no(K,ls(L,le))}if(H<K)return!1}return!0}let c,d,u,p,f,g,y=.35,m=S=>t+S%f*y,h=S=>r+xh(S/f)*y;function w(){f=xh((n-t)/y)+1,g=xh((s-r)/y)+1,c=new Uint8Array(f*g),d=new Uint16Array(f*g),u=new Int32Array(f*g),p=new Int32Array(f*g);for(let S=0;S<c.length;S++)c[S]=o(m(S),h(S),as+.099)?1:0}function A(S,C,D,G){if(!o(D,G))return[];if(l(S,C,D,G,as))return[[D,G]];c||w();let R=100,_=-1,P=Math.round((S-t)/y),N=Math.round((C-r)/y);for(let _e=-4;_e<=4;_e++)for(let xe=-4;xe<=4;xe++){let Te=P+_e+(N+xe)*f;if(!c[Te])continue;let se=_h(m(Te)-S,h(Te)-C);se<R&&l(S,C,m(Te),h(Te),as)&&(_=Te,R=se)}if(_<0)return[];d.fill(0),d[_]=1,u[_]=-1,p[0]=_;let q=0,H=1,K=-1,L=[1,-1,f,-f,1+f,1-f,-1+f,-1-f];for(;q<H;){let _e=p[q++];if(Jd(m(_e)-D)<.6&&Jd(h(_e)-G)<.6&&l(m(_e),h(_e),D,G)){K=_e;break}for(let xe=0;xe<L.length;xe++){let Te=_e+L[xe];!c[Te]||d[Te]||xe>=4&&(!c[_e+(xe<6?1:-1)]||!c[_e+(xe%2===0?f:-f)])||(d[Te]=d[_e]+1,u[Te]=_e,p[H++]=Te)}}if(K<0)return[];let le=[[D,G]];for(let _e=K;_e!==-1;_e=u[_e])le.push([m(_e),h(_e)]);let ne=[];for(let _e=le.length-1;_e>=0;){let xe=0;for(;xe<_e&&!l(S,C,...le[xe],ne.length?as+.078:as);)xe++;ne.push(le[xe]),[S,C]=le[xe],_e=xe-1}return ne}function x(S,C,D,G){let R=_h(D,G),_=Zd(R/.085);for(let P=1;P<=_;P++)if(!o(S+D*P/_,C+G*P/_,.14))return(P-1)/_;return 1}return{free:o,slide:a,route:A,cameraReach:x,blocks:i,pointClear:(S,C,D,G)=>l(S,C,D,G,.035)}}var{abs:Mi,PI:Pr,max:bc,min:Kd,sin:Lt,cos:wn,pow:$2,sqrt:yh,exp:K2,asin:j2}=Math,Mc=Pr*2,Ft=(i,e)=>K2(-(i*i)/(e*e)),gn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},nn=(i,e=1)=>new Ve(i).multiplyScalar(e),io=[[-103,1,71,72,70,0],[-100,16,69,81,56,0],[-96,26,58,87,32,0],[-89,35,47,91,5,0],[-80,43,34,91,-19,0],[-72,50,24,88,-35,0],[-65,54,18,89,-47,0],[-59,57,15,90,-57,0],[-55,59,12,91,-62,0],[-51,61,11,91,-66,0],[-46,62,10,90,-70,0],[-41,64,9,88,-74,0],[-35,65,8,86,-79,0],[-31,66,8,84,-84,3],[-27,67,7,84,-87,14],[-23,68,6,84,-90,20],[-19,69,5,83,-91,20],[-13,70,5,83,-93,15],[-8,70.5,4,82,-93,13],[-4,70,4,82,-94,12],[0,69,4,82,-94,11],[4,68,3,82,-94,10],[9,67,3,83,-95,8],[14,67,3,85,-96,5],[20,67,3,87,-97,3],[26,68,3,88,-97,1],[36,69,3,88,-97,0],[47,70,3,87,-96,0],[59,70,2,83,-93,0],[71,68,1,78,-88,0],[82,64,0,71,-80,0],[92,57,-1,62,-71,0],[101,48,-2,49,-58,0],[108,37,-3,36,-47,0],[113,24,-4,23,-32,0],[116,12,-4,9,-18,0],[117,.1,-4,-4,-4,0]];function jd(i){let e=0;for(;e<io.length-2&&io[e+1][0]<i;)e++;let t=io[e],n=io[e+1],r=(i-t[0])/(n[0]-t[0]);return t.map((s,o)=>s+r*(n[o]-s))}function Q2(){let i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(d,u,p,f=!1){let g=i.length/3;for(let y=0;y<=u;y++)for(let m=0;m<=d;m++){let[h,w,A,x,S=0,C=0,D,G,R]=p(m/d,y/u,m,y);i.push(.001*h,.001*w,.001*A),t.push(S||.024,C||.016),e.push(x.r,x.g,x.b);for(let[_,P]of[[r,D],[s,G],[o,R]])P?_.push(.001*P[0],.001*P[1],.001*P[2]):_.push(0,0,0);if(m<d&&y<u){let _=g+y*(d+1)+m,P=_+1,N=_+d+1,q=N+1;f?n.push(_,N,P,P,N,q):n.push(_,P,N,P,q,N)}}}function l(d,u,p,f,g,y,m,h=10,w=7,A=0,x=0,S=!1){a(h,w,(C,D)=>{let G=Mc*(C-.5),R=Pr*(D-.5),_=f*wn(R)*Lt(G),P=g*Lt(R),N=y*wn(R)*wn(G),q=P*wn(A)+_*Lt(A),H=_*wn(A)-P*Lt(A);return[d+H*wn(x)+N*Lt(x),u+q,p+N*wn(x)-H*Lt(x),nn(m,.72+.26*D+.04*Lt(G*5)),S?.1+.72*C:0,S?.075+.37*D:0]})}function c(d){let u=new it,p=(y,m=3)=>new We(y,m);u.setAttribute("position",p(i)),u.setAttribute("color",p(e)),u.setAttribute("uv",p(t,2)),u.setIndex(n),u.computeVertexNormals(),u.morphAttributes.position=[p(r),p(s),p(o)],u.morphTargetsRelative=!0;let f=new xt({vertexColors:!0,map:d,side:ht});f.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=outgoingLight*.71+diffuseColor.rgb*vec3(.29,.26,.24);
#include <opaque_fragment>`)};let g=new nt(u,f);return g.castShadow=g.receiveShadow=!0,g}return{grid:a,ball:l,finish:c}}function ex(i,e,t,n,r,s,o){if(typeof document>"u")return null;let a=document.createElement("canvas"),l=a.getContext("2d");a.width=384,a.height=768,l.fillStyle="white",l.fillRect(0,0,a.width,a.height),l.save(),l.beginPath(),l.rect(0,0,384,384),l.clip(),l.translate(192,190.5),l.scale(2.1,-1.5);function c(y,m,h,w,A,x=1,S=0){l.save(),l.translate(y,m),l.rotate(S),l.scale(h,w);let C=l.createRadialGradient(0,0,0,0,0,1);C.addColorStop(0,A),C.addColorStop(1,A+"00"),l.fillStyle=C,l.globalAlpha=x,l.fillRect(-1,-1,2,2),l.restore()}function d(y,m,h,w,A,x,S,C,D){l.beginPath(),l.moveTo(y,m),l.quadraticCurveTo(h,w,A,x),l.lineWidth=S,l.globalAlpha=D,l.strokeStyle=C,l.stroke(),l.globalAlpha=1}l.lineCap="round";let u="#602d24",p="#7a463a",f=r&&i%2===1;for(let y of[-1,1]){l.save(),l.scale(y,1),c(67,-28,18,57,"#a46045",.19),c(12,-10,7,28,u,.35,.29),c(s,-1,30,26,u,.37),c(s,-9,24,7,"#723d4a",t?.45:.31,.08),c(s,7.8,24,7,p,.45),c(44,-24,24,20,"#ef4e53",n?.48:.31),c(49,-51,20,19,u,t?.24:.12),c(s-14,0,4,4,"#984637",.65),d(s-14,3,s-3,16,s+17,5,.9,u,.44),d(s-9,-6,s+4,-13,s+15,-3,.74,u,.26);let m=(t?19:r?13:17)+2*y*Lt(i);for(let h=0;h<68;h++){let w=e(),A=m+4.4*Lt(Pr*w)-3*w*w+e()*(r?6:t?3:4);d(s-18+37*w,A-1,s-16+38*w,A+2,s-14+38*w,A+3-w*7,r?1.27:.98,o,t?.34:.56)}c(s,18,24,6,o,.32),d(4,-30,10,-23,14,-29,1.8,u,.79),c(10,-27,6.8,3.8,"#35161b",.98,.14),c(14,-28,5,4,u,.67),d(16,-30,22,-23,14,-18,.9,u,.58),d(18,-29,27,-37,29,-56,t?1.75:1,u,t?.44:.18),c(22,-51,6,6,u,.38),d(2,-32,5,-37,4,-43,.9,u,.23),f&&c(23,-72,46,36,"#654734",.24);for(let h=0;h<32;h++)c(15+e()*39,-31+e()*18,.53+e(),1.1,"#853b29",.15+e()*.37);if(t){c(27,-43,6,22,"#774838",.36,.45),c(19,-61,18,13,u,.19);for(let h=0;h<4;h++)d(s+11,1-h*1.7,s+18,2-h*3.1,s+25,6-h*5.7,.76,u,.51);for(let h=0;h<3;h++)d(s-11,-8-h*2.7,s+3,-16-h*3,s+18,-8-h*1.8,.74,u,.35);for(let h=0;h<5;h++)d(4+h*4,-47,3+h*4,-43,3+h*4,-40,.69,u,.34);d(23,-50,21,-56,24,-63,1.14,u,.35);for(let h=0;h<25;h++)c(35+e()*29,-41+e()*77,1.1+e(),1.1+e()*1.5,"#803519",.35)}l.restore()}for(let y=0;y<(t?5:r?2:0);y++)d(-40,31+5*y,-1,34+5*y+2*Lt(y),39,33+5*y,.8,u,t?.33:.15);c(0,-29,20,6,"#7f4331",.53),c(0,-37,3,9,"#86443e",.27),c(0,-19,9,10,"#ee6d59",.32),c(0,-63,20,6,u,.34),c(0,-51,28,12,"#b52e37",.27),c(0,-91,52,10,u,.34);for(let y=0;y<1650;y++){let m=e()*130-65,h=e()*152-90;l.fillStyle=f&&h<-47&&Mi(h+52)>7*bc(0,1-Mi(m*.045))?"#39292634":"#80442316",l.fillRect(m,h,.23+e()*.55,.6)}l.restore(),l.beginPath(),l.rect(0,384,384,384),l.clip(),l.fillStyle="#dededf",l.fillRect(0,384,384,384);for(let y=0;y<870;y++){let m=e()*395-4,h=390+e()*53,w=2+5*e(),A=e()*4;l.strokeStyle=["#ffffff6c","#1d121430","#361d144d","#2d1f2325","#ffffff8e"][y%5],l.lineWidth=.25+e()*1.5,l.beginPath();for(let x=0;x<11;x++)l.lineTo(m+w*Lt(.84*x+A)+14*Lt(.02*m+1.6+x*.4),h-75+40*x);l.stroke()}l.fillStyle="white",l.fillRect(0,740,26,28);let g=new En(a);return g.colorSpace=kt,g.anisotropy=1,g}function Qd(i={},e=!1){let t=i.kind||"silvia",n=i.id||4,r=t==="elder",s=t==="man",o=t==="boy",a=t==="girl",l=o||a,c=!o&&!s,d=n*2153+39,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=nn(i.skin??(r?14461833:s?13011562:15448729)),f=nn(i.hair??(r?n===5?11972263:9011059:l&&n===2?9197355:n===8?7488289:n===1?6964780:n===7?6175267:4532768)),g=l?28.7+n*.43:r?n===5?30.6:28.2:29+u()*2,y=(s?1.064:l?1.061:r&&n===5?1.03:.999)+.066*(u()-.5),m=s?n===7?.98:1.12:r?n===5?.96:1.13:l?.61+.075*(n-1):.84+u()*.13,h=l?n===1?.96:.92:r?n===5?1:.92:s?1.04:.979,w=-51+(l?6:r?n===5?1:-1:s?-2:1),A=(l?20:s?24:r&&n===5?23:21)+u(),{grid:x,ball:S,finish:C}=Q2();function D($,B,W=!1){let[ae,J,ie,oe,F,T]=B,Z=wn($),te=Lt($),re=Mi($),Se=y*J*(1+(h-1)*gn(-20,-76,ae))*te,X=Mi(Se),ce=Z>0?ie+(oe-ie)*$2(Z,.81):ie+(ie-F)*Z;if(ce-=(l?7:4)*gn(-56,-90,ae),Z>0&&!W){let ve=Ft(ae+23,9);ce+=gn(0,.41,Z)*((T+1.9*ve)*m*Ft(X,8.2+ve*2.7)+Ft(X-12.5,5.9)*Ft(ae+23,6)*6.8*m-8.13*Ft(X-g,17)*Ft(ae,13)+3.6*Ft(X-g,12)*Ft(ae,5.4)+(s?6:3.3)*Ft(X-g,22)*Ft(ae-19,10)+5.9*Ft(X-44,18)*Ft(ae,16)+8.1*Ft(X-39,22)*Ft(ae+20,17)-4.8*Ft(X-38,17)*Ft(ae+49,22)+(l?7:r?n===5?1:-5:1)*Ft(X-39,26)*Ft(ae+42,30)-2.7*Ft(X-24,6.6)*Ft(ae-w,10)+2.6*Ft(X-44,23)*Ft(ae+70,17)+3.7*Ft(X-43,17)*Ft(ae-46,22)-2*Ft(X-(15-.29*(ae+27)),4.6)*Ft(ae+48,20))}return[Se,ae,ce]}function G($,B){let W=jd(B);return D(j2(bc(-.999,Kd(.999,$/(W[1]*y*(1+(h-1)*gn(-20,-76,B)))))),W)[2]}let R=e?6:7,_=e?12:14,P=$=>{let B=Mi($);return Math.sign($)*(B<=_?B*.99/_:.99+(Pr-.99)*(B-_)/R)};x((_+R)*2,io.length-1,($,B,W,ae)=>{let J=P(W-_-R),[ie,oe,F]=D(J,io[ae]),T=.99-.35*gn(.96,1.9,Mi(J))-.12*gn(-76,-103,oe),Z=gn(-44,-72,oe),te=[ie,oe,F,nn(p,T)];return te.push((192+ie*2.1)/384,Mi(J)>1.65?.99:1-(190.5-oe*1.5)/768,null,[0,-Z*7,-Z*4],[0,2.4*Ft(Mi(ie)-32,20)*Ft(oe+33,13),0]),te});let N=nn(r?11891303:s?11625811:13591640).lerp(p,.15);x(14,8,($,B,W,ae)=>{let J=2*$-1,ie=1-J*J,oe=yh(bc(0,ie)),F=Mi(J),T=Ft(F-.25,.2),Z=J*A,te=r?4:l?5:6,re=w+1.7*J*J+1.24*Ft(J,.22),ee=[-te*1.34,-te*.78,-1.55,-1.11,-.15,-.11,.84,te*.72+T*2,te*.85+T*2],Se=[1.54,3.54,3.24,2.5,2.53,2.63,3.25,4.2,1.56],ce=[nn(N,.86),nn(N,1.12),nn(N,.74),nn(3610393),nn(3150356),nn(15851455,.71),nn(N,.63),nn(N,.88),nn(N,.91)][ae].lerp(p,.45*gn(.66,1,F)),ve=re+ee[ae]*oe,ue=G(Z,ve)+1.2+Se[ae]*oe,O=[-13,-13,-13,-13,-2.31,.84,1.2,1,.62][ae]*oe,M=5.8*F*F+(l?1.2:1);return[Z,ve,ue,ce,0,0,null,[-Z*(t==="silvia"?.22:.1),O,ae<4?-1.35*oe:0],[Z*.084,M,-1.2*F]]});let q=nn([5059360,6832177,7694152,4478802,3814448][n%5]);for(let $ of[-1,1]){let B=l?14.1:14.8,W=r?n===5?4.68:4.15:l?6.2:s?5.26:5.85;x(18,7,(ae,J,ie,oe)=>{let F=2*ae-1,T=Math.max(0,1-F*F)**.72,Z=F*B,te=$*(g+Z),re=-W*.76*T+.77*F,ee=W*T+.77*F,X=[re-1.6*T,re-.36*T,re,re+(ee-re)*.25,re+(ee-re)*.59,ee,ee+1.36*T,ee+3.86*T][oe],ce=G(te,X)+1.29+T*[.68,1.86,2.5,3.38,3.5,3.25,3,1][oe],ve=yh((Z+1)**2+X*X),ue=nn(14337713).lerp(q,1-gn(5.6,6.83,ve));ue.lerp(nn(2102290),1-gn(2.9,4.32,ve)),(oe===0||oe===7)&&(ue=nn(p,.87)),oe===1&&(ue=nn(p,.55)),(oe===5||oe===6)&&(ue=nn(3152915,.64)),oe===4&&Mi(Z*$+2)<.83&&(ue=nn(13621200,.58));let O=oe>5?X-ee:0,M=re+O;return[te,X,ce,ue,0,0,[0,oe?M-X:0,oe===7?2.54:-.56*T]]},$<0),S($*y*69,-5,-3,10,26+(r?4:0),16,p,10,8,-.16*$,.14*$),S($*y*76,-5,2,4,15,9,nn(p,.63),7,5),S($*y*78,-9,6,3,7,5,nn(p,.43),6,4),S($*y*77,-12,10,3.8,5.6,4,p,6,4),S($*y*75,-17,8,4,7,5,p,6,5),c&&!l&&S($*y*75,-30,6,2.25,3.6,2.75,14134889,6,5)}let H=r?8:o?17:s?14:13,K=r?.1:o?.53:s?-.39:a?-.02:t==="silvia"?-.1:.31;function L($){let B=Mi($);return(r?n===5?63:75:o?n===1?52:61:s?66:62)-3*Ft($-K,.14)-19*gn(.42,.98,B)-20*gn(.8,1.3,B)-78*gn(1.47,2.04,B)-8*Ft(B-1.07,.15)+2.7*Lt($*7+n)+2.3*wn($*13)}function le($,B){let W=117+(L($)-117)*wn(Pr*.5*B),[ae,,J]=D($,jd(W),!0),ie=$*18+1.6*Lt($*4+B*5+n)+B*(o?12:5),oe=.71+.13*wn(ie)+.08*Lt(ie*2.7),F=H*(1-.5*Ft($-K,.055))*(1+.19*Lt(ie)+.08*Lt(4*ie))*gn(1,.77,B)+H*gn(.77,1,B),T=.42+.59*gn(0,.14,B),Z=wn(B*Pr*.5),te=F*T*Z;return[ae+Lt($)*te,W+F*T*Lt(B*Pr*.5)-6*B**10,J+te*wn($),nn(f,oe*(.8+.49*B)),.09+.84*($/Mc+.5),.05+.43*B]}x(e?32:44,e?9:11,($,B)=>le(Mc*($-.5),B));function ne($,B){x(e?5:6,$,(ae,J)=>{let[ie,oe,F,T,Z,te]=B(J),re=ae*Mc;return[ie+Lt(re)*T,oe,F+wn(re)*Z,nn(f,(te||1)*(.76+.18*Lt(3*re+J*8)+.22*J)),.1+.72*ae,.075+.37*J]})}for(let $ of[-1,1]){let B=s?18:r?0:o?4:t==="silvia"?24:10;t==="silvia"&&ne(17,W=>[$*(70+5*Lt(14*W)+4*wn(19*W)-12*W**5),-31+87*W,31+5*wn(14*W)+8*W,1.8+3*W,2+2*W,1.38]),ne(9,W=>[$*(70*y+2+6*Lt(3*W)-19*W**5),6-B+W*(66+B),25+(o?3:7)*Lt(8*W+n+$)+6*W,(2+8*W+1.6*Lt(W*Pr*6))*gn(1,.74,W),(3+W*14)*gn(1,.74,W),1]),r||ne(8,W=>[$*(62*y+6*Lt(3*W)-14*W**4),23-B+W*69,42+7*wn(W*5+$)-4*W,(1.2+W*10)*gn(1,.74,W),(1.5+W*11)*gn(1,.74,W),1.21])}if(c)if(a)for(let $ of[-1,1]){for(let B of[-1,1])ne(12,W=>[$*(52+17*W+B*6*Lt(W*16)),-85+116*W,-44-12*Lt(2.6*W)+B*3*wn(16*W),7+3*W,7+2*W,.93]);S(55*$,-70,-46,14,5,14,i.accent??9780269,8,4)}else{let $=r?12:t==="silvia"?35:57;S(0,$,-90,49,39,39,f,14,9,0,0,!0);for(let B=0;B<3;B++)S(0,$-19+B*17,-91,40+11*Lt(B*1.4),16,39,f,8,5,.31*Lt(B*.73),0,!0)}else for(let $=0;$<6;$++){let B=-.98+$*.37,W=B<K?1:-1,ae=o?7+10*u():3+5*u(),J=.9+u()*.5;ne(8,ie=>{let oe=B+W*(.25*ie+.12*Lt(6.2*ie+n)),[F,T,Z]=le(oe,.04+ie*.49),te=12*yh(4*ie*(1-ie)),re=4+3*Lt(6*ie+n+$);return[F-re*Lt(oe),T-ae*(1-ie),Z-re*wn(oe),te*1.45,te,J]})}let _e=C(ex(n,u,r,l,s,g,r?"#594638":"#2e170e"));_e.position.set(0,.109,.016),l&&(_e.scale.y=n===1?.944:.967),r&&n===5&&(_e.scale.y=.975);let xe=new Nt;xe.add(_e);let Te=_e.morphTargetInfluences,se=3.82+n%5*.49,me=$=>bc(0,Kd(1,$));function de($,B={}){let W=($+.369*n)%se;Te[0]=me(B.blink??gn(.104,.025,Mi(W-.26))),Te[1]=me(B.talk||0),Te[2]=me(B.smile??(l?.55:r?.24:.2))}return de(0),{root:xe,pose:de}}var{sin:ct,cos:mt,min:wc,max:Yi,PI:Zi,sqrt:tx,abs:la,pow:Sc}=Math,ur=2*Zi,aa=[-1,1],ro=(i,e=0,t=1)=>Yi(e,wc(i,t)),hr=i=>{let e=ro(i);return(3-2*e)*e*e},Pn=(i,e,t)=>i+(e-i)*t,cs=(...i)=>new pe(...i),si=i=>new Ve(i),qi;function nx(){if(qi)return qi;let i=128,e=new Uint8Array(4*i*i),t=942;for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=4*(n*i+r),a=227+((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5)*36+11*mt(r*Zi*.5)*mt(n*Zi*.5)+5*ct((r+3*n)*ur/i)+4*mt(8*(r-2*n)*ur/i);e[s]=e[s+1]=e[s+2]=ro(a,115,255),e[s+3]=255}return qi=new rr(e,i,i,Wn),qi.wrapS=qi.wrapT=hn,qi.magFilter=Gn,qi.minFilter=Gi,qi.generateMipmaps=!0,qi.needsUpdate=!0,qi}function ix(){let i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[],l=[];function c(y,m,h,w,A){let x=a.length,S=new zs;return a.push(S),l.push(cs(m,h,w)),S.position.copy(l[x]),S.name=A,y!==null&&(S.position.sub(l[y]),a[y].add(S)),x}function d(y,m,h,w,A,x=!1,S=1,C=1){let D=i.length/3,G=typeof m=="function"?null:si(m);for(let R=0;R<=w;R++){let _=R/w;for(let P=0;P<=h;P++){let N=P/h,q=i.length/3,[H,K,L,le=1]=A(N,_,P,R),ne=G||si(m(N,_,P,R));if(i.push(H,K,L),t.push(S*N,C*_),e.push(ne.r*le,ne.g*le,ne.b*le),typeof y=="function"){let[_e,xe,Te]=y(H,K,L,N,_);r.push(_e,xe,0,0),s.push(1-Te,Te,0,0)}else r.push(y,0,0,0),s.push(1,0,0,0);P&&R&&n.push(q-h-2,q-h-1,q,q-h-2,q,q-1)}x&&o.push(D+R*(h+1),D+R*(h+1)+h)}}function u(y,m,h,w,A,x,S,C,D=1,G=10,R=6,_=0){d(y,m,G,R,(P,N)=>{let q=ur*P,H=(N-.5)*Zi,K=x*ct(q)*mt(H),L=S*ct(H);return[h+K*mt(_)-L*ct(_),w+L*mt(_)+K*ct(_),A+C*mt(q)*mt(H),D*(.863+.15*N)]},!0)}function p(y,m,h,w,A,x=1){d(y,m,w,h.length-1,(S,C,D,G)=>{let[R,_,P,N=0,q=0]=h[G],H=S*ur;return A?A(H,R,_,P,q,N,C,G):[q+_*ct(H),R,N+P*mt(H)]},!0,x,x)}function f(y,m,h,w,A=1,x=5){let S=h.map(D=>cs(...D)),C=[];for(let D=0;D<S.length;D++){let G=S[wc(S.length-1,D+1)].clone().sub(S[Yi(0,D-1)]).normalize(),R=(D?C[D-1][1].clone():la(G.z)<.86?cs(0,0,1):cs(0,1,0)).cross(G).normalize();C.push([R,G.clone().cross(R)])}d(y,m,x,S.length-1,(D,G,R,_)=>{let P=w*ct(ur*D),N=w*mt(ur*D),[q,H]=C[_],K=S[_];return[K.x+P*q.x+N*H.x,K.y+P*q.y+N*H.y,K.z+P*q.z+N*H.z,A*(.8+.2*mt(ur*D))]},!0)}function g(){let y=new it;y.setIndex(n);for(let[A,x,S]of[["position",i,3],["uv",t,2],["color",e,3],["skinWeight",s,4]])y.setAttribute(A,new We(x,S));y.setAttribute("skinIndex",new Xr(r,4)),y.computeVertexNormals();let m=y.getAttribute("normal");for(let A=0;A<o.length;A+=2){let x=o[A],S=o[A+1],C=cs().fromBufferAttribute(m,x).add(cs().fromBufferAttribute(m,S)).normalize();m.setXYZ(x,C.x,C.y,C.z),m.setXYZ(S,C.x,C.y,C.z)}let h=new xt({vertexColors:!0,map:nx(),side:ht}),w=new Do(y,h);return w.add(a[0]),w.bind(new Uo(a)),w.castShadow=!0,w.receiveShadow=!0,w.boundingSphere=new ii(cs(0,.84,0),1.53),w}return{bones:a,bone:c,ball:u,loft:p,sheet:d,cord:f,mesh:g}}function rx(i,e,t,n,r,s,o,a,l,c){let{loft:d,ball:u,cord:p}=i,f=a?8:12;d(e,n,[[-.093,.011,.029],[-.086,.017,.036],[-.067,.021,.039],[-.036,.022,.031],[-.016,.021,.026],[.014,.025,.031]].map(([g,y,m])=>[s+g,y*l,m*l,o,r]),f,(g,y,m,h,w,A,x)=>[w+m*ct(g),y,A+h*mt(g),.77+.2*ct(g)*t+.1*ct(x*Zi)]);for(let g=0;g<4;g++){let y=s-.075-g*.003,m=[.057,.069,.073,.064][g],h=(g?.0085:.0075)*l,w=o+(-.027+g*.0178)*l;if(c){let A=g>0?.006:.002;p(e,n,[[r,s-.075,w],[r,s-.093-A,w],[r-t*.015,s-.106-A,w],[r-t*.037,s-.099-A,w],[r-t*.047,s-.076-A,w],[r-t*.04,s-.062,w]],h*1.12,1,f),u(e,n,r-t*.04,s-.062,w,h,h,h,1,f,4)}else d(e,n,[[-1,.1,-.027],[-.94,.76,-.022],[-.73,.88,-.012],[-.43,1.055,-.004],[0,1.08,.002]].map(([A,x,S])=>[y+A*m,h*x,h*x,w+A*.003,r+S*t]),a?5:7,(A,x,S,C,D,G,R)=>[D+S*ct(A),x,G+C*mt(A),.87+.16*t*ct(A)+.11*ct(R*Zi)]);a||(u(e,n,r+t*.014,y-.006,w,.005,.008,.008,1.08,7,3),p(e,n,[[r+t*.021,s-.039,o+.55*(w-o)],[r+t*.018,s-.067,w],[r+t*.015,y,w]],.00135,.96,4))}c?p(e,n,[[r,s-.03,o+.021],[r-t*.018,s-.038,o+.039],[r-t*.044,s-.05,o+.036],[r-t*.052,s-.075,o+.022]],.013,1,f):d(e,n,[[-.106,.003,.04,-.026],[-.098,.009,.043,-.021],[-.076,.012,.042,-.011],[-.06,.013,.034,-.006],[-.05,.014,.026,-.003],[-.032,.008,.013,0]].map(([g,y,m,h])=>[s+g,y,y,o+m*l,r+h*t]),f)}function sx(i,e,t,n,r,s,o){let{loft:a,cord:l}=i,c=o?12:18,d=(u,p,f,g,y,m,h)=>[y+f*ct(u)*(1+.17*mt(u)),p+.006*Yi(0,mt(u))**4*wc(1,f*50),m+g*Math.sign(mt(u))*Sc(la(mt(u)),.85),.6+.47*h];if(a(e,2301471,[[0,0,0,r+.054,t],[0,.039,.127,r+.054,t],[.012,.045,.138,r+.058,t],[.025,.046,.138,r+.057,t]],c,d),a(e,s,[[.019,.046,.135,r+.056,t],[.047,.046,.123,r+.057,t],[.059,.043,.114,r+.048,t],[.084,.038,.073,r+.015,t],[.102,.035,.044,r,t],[.125,.029,.037,r,t]],c,d),!o)for(let u=0;u<4;u++){let p=.067+.009*u,f=r+.14-.02*u;l(e,4995368,[[t-.026,p-.004,f-.011],[t,p,f],[t+.026,p+.004,f-.013]],.0022,1.2,5)}}var ep={boy:[7557432,4733489,12163178],girl:[10175795,6124421,13481873],elder:[4603196,4999491,9864314],woman:[3367788,9584435,15192743],silvia:[4283502,7617589,14136962],man:[5265730,5785144,12092489]};function bh(i,e,t,n){return(r,s)=>[i,e,hr(.5+(t-s)/n)]}function so(i={},e=!1){let t=i.kind||"man",n=i.id||1,r=t==="boy",s=t==="girl",o=r||s,a=t==="elder",l=t==="silvia",c=!(r||t==="man"),d=ep[t]||ep.man,u=i.coat??d[0],p=i.skirt??d[1],f=i.accent??d[2],g=i.skin??[14131587,13801844,14856079,13471847,15777184,12880232,13999479,13669744,15251608][n%9],y=a?14732975:16773335,m=o?5454381:3549990,h=11372103,w={kind:t,id:n,boy:r,girl:s,f:c,elder:a,silvia:l,child:o,coat:u,skirt:p,accent:f,skin:g,white:y,leather:m,bronze:h,lite:e},A=new Nt;A.name="Borgo \xB7 "+t+" "+n;let x=(i.height??(o?1.2:1.7))/1.7;A.scale.setScalar(x);let S=ix(),{bone:C,bones:D,loft:G,ball:R,cord:_,sheet:P}=S,N=.867,q=.08,H=.476,K=o?1.3465:1.3685,L=c?.176:.184,le=K-.289,ne=le-.255,_e=C(null,0,N,0,"Anca"),xe=C(_e,0,N,0,"Busto"),Te=o?1.279:a?1.163:1.101,se=1.7-.238*Te,me=C(xe,0,se,.029,"Collo"),de=Qd({...i,skin:g},e);de.root.scale.multiplyScalar(Te),D[me].add(de.root);let $=[],B=.46/x+.084;for(let ie of aa){let oe=ie*L,F=ie*.077,T=ie>0?"L":"R",Z=C(_e,F,N,0,"Coscia "+T),te=C(Z,F,H,0,"Gamba "+T),re=C(te,F,q,0,"Piede "+T),ee=C(xe,oe,K,.009,"Braccio "+T),Se=C(ee,oe,le,.009,"Avambraccio "+T),X=C(Se,oe,ne,.009,"Polso "+T),ce=new Nt;ce.position.set(-ie*.008,-.069,.003),D[X].add(ce),$.push({s:ie,side:T,thigh:Z,shin:te,foot:re,arm:ee,forearm:Se,wrist:X,palm:ce}),rx(S,X,ie,g,oe,ne,.009,e,c?.916:1.04,i["grip"+T]),sx(S,re,F,q,0,m,e);let ve=bh(Z,te,H,.132),ue=o||c;ue&&G(te,o?16377028:12759967,[[.088,.03,.032],[.156,.027,.037],[.22,.033,.042],[.305,.047,.05],[.361,.042,.044],[.458,.038,.045]].map(([b,U,I])=>[b,U,I,-.005,F]),e?8:12),(!c||s)&&G(ve,c?15193783:p,[...ue?[[.357,.049,.048],[.37,.05,.052],[.384,.049,.051],[.4,.07,.07],[.42,.064,.071]]:[[.073,.052,.061],[.101,.054,.064],[.13,.052,.059],[.175,.057,.063],[.238,.057,.068],[.32,.058,.066],[.422,.057,.062]],[.46,.06,.062],[.495,.056,.069],[.524,.06,.064],[.56,.061,.071],[.635,.069,.076],[.74,.073,.085],[.811,.076,.085],[.876,.079,.094],[.909,.072,.088]].map(([b,U,I])=>[b,U,I,0,F]),e?11:16,(b,U,I,V,Q,Y,he)=>{let Me=.0029*ct(6*b+23*U)+.0022*ct(4*b-94*U)-.0012*mt(3*b+146*U);return[Q+ct(b)*(I+Me),U+.004*mt(2*b),Y+mt(b)*(V+Me),.92+Me*43-.22*Yi(0,-ie*ct(b))]},2.3),r&&R(te,h,F+ie*.05,.37,0,.0056,.01,.01,1.15,7,4);let M=bh(ee,Se,le,.134),z=e?12:19,E=c&&!a||r||n===7?y:u,v=[[ne+.033,.042,.042],[ne+.048,.044,.05],[ne+.053,.049,.053],[ne+.082,.051,.056],[ne+.15,.05,.057],[le-.05,.054,.059],[le-.03,.055,.054],[le-.012,.053,.059],[le+.01,.06,.062],[le+.041,.055,.058],[K-.154,.059,.069],[K-.096,c?.068:.061,.073],[K-.052,c?.079:.069,.079],[K-.016,.073,.076],[K+.011,.062,.069],[K+.022,.049,.047],[K+.028,.022,.021],[K+.029,.001,.001]];G(M,E,v.map(([b,U,I])=>[b,U,I,.009,oe]),z,(b,U,I,V,Q,Y,he)=>{let Me=(ct(9*b+28*U)*.002+mt(4*b-25*U)*.0019+.002*ct(94*U+4*ct(3*b)))*hr((K+.05-U)/.04);return[Q+ct(b)*(I+Me),U-.004*mt(3*b),Y+mt(b)*(V+Me),.91-.33*Yi(-ie*ct(b),0)+Me*42]},2),G(Se,y,[[ne-.011,.021,.022,.009,oe],[ne-.012,.034,.039,.009,oe],[ne-.007,.038,.043,.009,oe],[ne+.042,.049,.054,.009,oe]],z),c&&!a&&G(Se,f,[[ne+.012,.042,.045,.009,oe],[ne+.044,.055,.059,.009,oe]],z);for(let b=0;b<2;b++)R(Se,h,oe+ie*.044,ne+.018+b*.016,.007,.004,.0065,.006,1.1,6,4)}ox(S,w,{body:xe,neck:me,pelvis:_e,A:K,X:L,H:N,neckY:se,limbs:$,seatedHip:B});let W=S.mesh();A.add(W);let ae=Math.asin(ro((B-H)/(N-H),-.96,.96))-Zi/2;function J(ie,oe={}){let F=ro(oe.sit??0),T=ct(ie*1.82+n*.41);D[_e].position.y=Pn(N,B,F)+(oe.hip??0)/x,D[xe].rotation.set((oe.lean??0)+.004*T,oe.twist??0,oe.sway??0,"YXZ"),D[xe].scale.y=1+.0028*T,D[me].rotation.set((oe.pitch??0)-.002*T,oe.yaw??0,oe.tilt??0,"YXZ");for(let{s:Z,side:te,thigh:re,shin:ee,foot:Se,arm:X,forearm:ce,wrist:ve}of $){let ue=oe["leg"+te],O=oe["arm"+te];D[re].rotation.set((ue?.[0]??0)+ae*F,ue?.[1]??0,ue?.[2]??0,"XYZ"),D[ee].rotation.x=(oe["knee"+te]??0)-ae*F,D[Se].rotation.set(oe["foot"+te]??0,Z*.081,0,"YXZ"),D[X].rotation.set(O?.[0]??Pn(.05,-.255,F),O?.[1]??-Z*.17*F,O?.[2]??Z*(.092+.015*F),"YXZ"),D[ce].rotation.x=-(oe["elbow"+te]??Pn(.24,1.04,F)),D[ve].rotation.set(.08,-Z*Pn(.56,1.4,F),-.043*Z,"YXZ")}de.pose(ie,oe)}return J(0),{root:A,pose:J,leftHand:$[1].palm,rightHand:$[0].palm}}function ox(i,e,t){let{body:n,neck:r,pelvis:s,A:o,X:a,H:l,neckY:c,limbs:d,seatedHip:u}=t,{f:p,kind:f,child:g,silvia:y,elder:m,girl:h,boy:w,coat:A,accent:x,skirt:S,skin:C,white:D,bronze:G,id:R,lite:_}=e,{sheet:P,loft:N,ball:q,cord:H}=i,K=m?1.075:w?.98:1,L=m?1.031:h?1.082:y?1.092:p?1.097:1,le=si(x).lerp(si(D),.31),ne=si(A).multiplyScalar(.5),_e=bh(r,n,c+.006,.081);N(_e,C,[[o-.039,.071,.074,.009],[o+.02,.068,.065,.016],[c+.044,.056,.059,.028]],16,(B,W,ae,J,ie,oe,F)=>[ae*ct(B),W,oe+J*mt(B),.78-.14*F+.07*mt(3*B)]);let xe=m?.151:p?.124:w?.143:.139,Te=[[.839,.144,.103,0],[.884,.168,.119,0],[.932,.16,.117,0],[.977,.149,.112,-.004],[1.028,xe,.104,-.004],[1.078,xe,.106,-.003],[1.124,.142,.112,.005],[1.169,.151,.117,.009],[1.215,.156,.122,.012],[1.26,.162,.116,.01],[o-.067,.184,.11,.004],[o-.028,.196,.103,.002],[o,.207,.097,.004],[o+.018,.186,.092,.009],[o+.03,.146,.082,.013],[o+.043,.088,.071,.016],[o+.051,.064,.063,.017]],se=B=>{let W=1;for(;W<Te.length-1&&Te[W][0]<B;)W++;let ae=Te[W-1],J=Te[W],ie=ro((B-ae[0])/(J[0]-ae[0])),oe=Pn(ae[1],J[1],ie),F=Pn(ae[2],J[2],ie),T=Pn(ae[3],J[3],ie);return[oe*(1+(K-1)*(1-hr((B-1.24)/.11))),F*K,T]};function me(B,W,ae=.006){let[J,ie,oe]=se(W);return oe+tx(Yi(.02,1-(B/J)**2))*ie+ae}let de=p?A:w||R===7?D:A,$=(B,W)=>[s,n,hr((W-.857)/.17)];if(N($,de,Te.slice(p?0:3),_?23:33,(B,W,ae,J,ie,oe,F)=>{let[T,Z,te]=se(W),re=.0015*ct(7*B-3*W)+.0023*mt(18*B+5*W)+.0017*mt(3*B+77*W+2*ct(7*B));return[(T+re)*ct(B),W,te+(Z+re)*mt(B),.97+re*35-.15*Yi(-mt(B),0)-.14*Sc(la(ct(B)),12)]},2.3),p){P(n,D,16,10,(ae,J)=>{let ie=(ae*2-1)*(.04+.09*J),oe=Pn(1.158,o+.022,J)+.048*la(ae-.5)*J;return oe=wc(o+.021,oe),[ie,oe,me(ie,oe,.012+.003*mt(33*ae+J)),.89+.14*mt(46*ae+J)]}),N(n,D,[[o+.018,.136,.111,.011],[o+.04,.121,.094,.014],[o+.056,.084,.085,.014],[o+.062,.059,.063,.017]],24,(ae,J,ie,oe,F,T,Z)=>[ie*ct(ae),J-.006*Sc(Yi(0,mt(ae)),3),T+oe*mt(ae),.97+.16*ct(ae*22)]);for(let ae of aa){let J=(oe,F)=>{let T=Pn(L+.017,o+.022,F),Z=(m?.081:.069)+.013*ct(F*Zi),te=ae*(F*.069+.036+oe*Z-.037),re=.023+.007*ct(11*oe+F*2)+.002*mt(22*oe+F*.78);return[te,T,me(te,T,re),.78+.18*ct(11*oe+F*2)+.12*ct(2*Zi*oe)]},ie=m?x:y?le:R%2?D:le;P(n,ie,12,14,J),H(n,m?le:x,Array.from({length:11},(oe,F)=>J(.06,F/10).slice(0,3)),.0032,.89),H(n,ie,Array.from({length:11},(oe,F)=>J(.98,F/10).slice(0,3)),.0025,1.31)}let W=L+.067;q(n,G,.002,W,me(0,W,.034),.011,.012,.008,1.2,9,5);for(let ae of aa)q(n,x,ae*.028,L,-.121,.031,.015,.013,.78,9,4,ae*.24),H(n,x,[[0,L,-.119],[ae*.017,L-.057,-.147],[ae*.035,L-.13,-.151]],.009,.8);ax(i,e,t,L)}else{let ae=function(ie,oe,F){let T=Pn(.949,1.342,F)-.036*(1-F)**6*(1-oe)**2,Z=(!w&&R!==7?.771:.962)-.125*F,te=.013+.446*hr((T-1.145)/.239),re=ie*Pn(te,Z,oe),[ee,Se,X]=se(T);return[(ee+.017)*ct(re),T,X+(Se+.019)*mt(re)+.002*ct(1.7*oe+F*27),.9+.083*ct(F*19+3*oe)]};N($,S,[[.791,.001,.001],[.798,.046,.039],[.813,.109,.065],[.84,.143,.093],[.876,.157,.106],[.916,.158,.112],[.955,.154,.117],[.992,.15,.115,-.004]],20),N($,si(S).multiplyScalar(.69),[[.956,.157,.121,-.004],[.963,.161,.124,-.004],[.993,.156,.121,-.004],[.997,.15,.117,-.004]],24);let B=w?A:x,W=si(B).lerp(si(D),.19);P(n,D,12,6,(ie,oe)=>{let F=(ie-.5)*(.027+.161*oe),T=Pn(1.136,o+.024,oe);return[F,T,me(F,T,.013),.94+.08*mt(ie*24)]});for(let ie of aa)P(n,B,11,14,(oe,F)=>ae(ie,oe,F)),H(n,W,Array.from({length:9},(oe,F)=>ae(ie,.018,F/8).slice(0,3)),.0036),!w&&R!==7&&P(n,A,9,16,(oe,F)=>{let T=Pn(.939,o+.018,F),[Z,te,re]=se(T),ee=ie*Pn(.417+.044*F-.127*ct(Zi*F),1.109,oe),Se=.013+.024*hr(1-oe);return[ct(ee)*(Z+Se),T,re+mt(ee)*(te+Se),.77+.22*ct(oe*4)]}),P(n,D,7,8,(oe,F)=>{let T=ie*(.017+.054*oe+.016*F),Z=o-.066+F*.092+.05*oe-.031*F*oe;return[T,Z,me(T,Z,.047)-.009*F,.87+.11*oe]});for(let ie=0;ie<6;ie++){let oe=.962+.042*ie;q(n,G,.011,oe,me(.011,oe,.025),.0085,.0085,.0067,1.3,8,4)}let J=w?x:ne;N(n,J,[[o+.024,.15,.117,.012],[o+.043,.12,.099,.013],[o+.059,.078,.081,.014],[o+.06,.059,.061,.017]],21,(ie,oe,F,T,Z,te,re)=>[F*ct(ie),oe-.014*Yi(0,mt(ie)),te+T*mt(ie),.76+.14*mt(ie*3+12*re)]);for(let ie of aa)q(n,J,ie*.022,o-.029,.148,.029,.019,.018,.93,8,4,ie*.078);q(n,J,0,o-.033,.159,.016,.018,.018,.97,9,5)}}function ax(i,e,t,n){let{body:r,pelvis:s,limbs:o,H:a,seatedHip:l}=t,{elder:c,girl:d,silvia:u,skirt:p,accent:f,white:g,id:y,lite:m}=e,{sheet:h,loft:w,cord:A}=i,x=u||d?si(g).lerp(si(f),.31):c?si(f).lerp(si(g),.09):si(g).lerp(si(f),.44),S=d?.36:c?.108:.079,C=a-l,D=c?[[C+S,.292,.59,.19],[C+S+.018,.292,.59,.19],[C+.25,.267,.558,.2],[C+.392,.246,.529,.204],[C+.47,.24,.498,.156],[C+.521,.235,.466,-.028],[C+.55,.217,.35,-.118],[C+.573,.201,.225,-.139],[C+.611,.192,.172,-.126],[n-.02,.171,.144,-.116],[n+.014,.16,.134,-.116]]:[[S,d?.307:.333,.306,-.326],[S+.021,d?.301:.331,.302,-.321],[S+.086,d?.282:.315,.283,-.291],[.492,.271,.266,-.271],[.611,.239,.226,-.229],[.738,.214,.2,-.212],[.855,.195,.178,-.182],[.913,.182,.155,-.157],[.991,.161,.132,-.129],[n-.012,.15,.13,-.118],[n+.015,.14,.12,-.109]];function G(_,P,N=0){let q=P*(D.length-1),H=ro(Math.floor(q),0,D.length-2),K=q-H,L=D[H],le=D[H+1],ne=Pn(L[1],le[1],K),_e=Pn(L[2],le[2],K),xe=Pn(L[3],le[3],K),Te=.015*N,se=.58*mt(_*15+P*.8)+.39*ct(_*23+1.5*P)+.25*ct(34*_+P*2),me=(.016-.008*P)*se,de=ne+me+Te,$=(_e+xe)/2,B=(_e-xe)/2+me+Te,W=Pn(L[0],le[0],K)+(.009*ct(_*9)+.013*mt(_*5))*Sc(1-P,4);return[ct(_)*de,W+Te*.5,$+B*mt(_),.75+.11*P+.28*se-.13*Yi(0,-mt(_))]}let R=(_,P,N,q,H)=>d&&P<.86?[s,o[_>0?1:0].thigh,(.49-.3*hr(1-la(_)/.18))*hr((.86-P)/.31)]:[s,r,hr((P-.873)/.146)];if(h(R,p,m?44:68,10,(_,P)=>G(ur*_,P),!0,3.8,2.1),h(R,f,m?44:68,2,(_,P)=>G(ur*_,.114+.024*P,.28),!0,3.8,.06),u||c||y%2===0||d){let _=d?.98:1.04,P=(N,q)=>G((2*N-1)*_,.19+.805*q,1.08);h(R,x,m?16:27,14,P,!1,2,2),h(R,f,m?16:27,2,(N,q)=>G((2*N-1)*_,.207+q*.023,1.31),!1,2,.08);for(let N of[.005,.995])A(R,g,Array.from({length:10},(q,H)=>P(N,H/9).slice(0,3)),.0027,.81)}w(r,f,[[n-.017,.167,.147,.008],[n+.014,.158,.142,.007],[n+.024,.154,.139,.007]],28,(_,P,N,q,H,K,L)=>[N*ct(_),P+.008*mt(_),K+q*mt(_),.78+.13*ct(16*_)+.11*L])}var{abs:ua,sin:Xt,cos:Tn,PI:Ln,max:ds,min:Ec,hypot:us,floor:Sh,atan2:hs,exp:wh}=Math,fs=2*Ln,da=i=>Ec(1,ds(0,i)),pi=(i,e,t)=>i+(e-i)*t;function jt(i){let e=da(i);return e*e*(3-2*e)}var tp=(i,e,t)=>i+hs(Xt(e-i),Tn(e-i))*t,fa=-4.85,Th=15.46,ha=.425;function lx(i,e){let t=document.createElement("canvas"),n=t.getContext("2d"),r=t.width=384,s=t.height=1024,o=812;function a(x=0,S=1){return x+(S-x)*((o=Math.imul(o,1664525)+1013904223>>>0)/4294967296)}n.translate(r*.5,s-130),n.scale(118,118);function l(x,S,C,D,G="251,236,202",R=1){let _=Math.max(2,Math.ceil(us(x-C,S-D)*12)),P=x+a(-.026,.026),N=S+a(-.026,.026);for(let q=1;q<=_;q++){let H=pi(x,C,q/_)+a(-.016,.016),K=pi(S,D,q/_)+a(-.016,.016);for(let L=0;L<4;L++){let le=a(-.019,.019),ne=a(-.019,.019);n.lineWidth=a(.014,.036)*R,n.strokeStyle="rgba("+G+","+a(.24,.83)+")",n.lineCap="round",n.beginPath(),n.moveTo(P+le,N+ne),n.lineTo(H+le,K+ne),n.stroke()}for(let L=0;L<10;L++)n.fillStyle="rgba("+G+","+a(.1,.45)+")",n.fillRect(H+a(-.047,.047),K+a(-.047,.047),a(.005,.02),.009);P=H,N=K}}let c="254,245,219",d="222,137,86",u=[[[-.14,-.12],[0,-.24],[0,.24]],[[-.14,-.12],[-.09,-.23],[.08,-.24],[.14,-.1],[-.14,.2],[.14,.2]],[[-.12,-.2],[.11,-.2],[-.02,0],[.12,.05],[.09,.2],[-.14,.21]],[[.025,-.22],[-.16,.06],[.16,.06],[.1,.06],[.1,-.18],[.1,.23]],[[.13,-.23],[-.1,-.23],[-.13,-.02],[.06,-.05],[.14,.04],[.06,.22],[-.1,.21]],[[.07,-.24],[-.14,.01],[-.1,.18],[.07,.2],[.15,.06],[.06,-.05],[-.12,.01]],[[-.13,-.23],[.14,-.23],[-.1,.23]],[[0,-.02],[-.13,-.13],[0,-.25],[.13,-.16],[-.14,.1],[0,.22],[.14,.12],[0,-.02]]];function p(x,S,C){let D=u[x];n.save(),n.translate(S,-C),n.rotate(a(-.16,.14));for(let G=1;G<D.length;G++)l(...D[G-1],...D[G],c,.77);n.restore()}let f=0,g=0,y=[1,1,2,1,2,1];for(let x=0;x<y.length;x++){let S=y[x],C=S/2;l(-ds(C,g),-x,ds(C,g),-x);for(let D=0;D<=S;D++)l(D-C,-x,D-C,-x-1),D<S&&p(f++,D+.5-C,x+.48);g=C}l(-.5,-6,.5,-6);for(let x=0;x<11;x++)l(.52*Tn(x*Ln/11),-6-.47*Xt(x*Ln/11),.52*Tn((x+1)*Ln/11),-6-.47*Xt((x+1)*Ln/11),d);for(let x=0;x<4;x++)l(.73+x*.082,-.1,.8+x*.082,-.35,d);l(.73,-.29,1.08,-.13,d),n.setTransform(1,0,0,1,0,0);let m=n.getImageData(0,0,r,s);for(let x=3;x<m.data.length;x+=4)m.data[x]*=a(.37,1);n.putImageData(m,0,0);let h=new En(t);h.colorSpace=kt,h.anisotropy=e?2:6;let w=new nt(new dn(r*ha/118,s*ha/118),new xt({map:h,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));w.rotation.x=-Ln/2,w.position.set(fa,.005,Th-(s*.5-130)*ha/118),w.receiveShadow=!0,i.add(w);let A=new nt(new ri(.043,1),new xt({color:12084293}));return A.scale.set(.86,.42,1.18),A.castShadow=!0,A.receiveShadow=!0,i.add(A),A}var Ac=[[-2.04,3.98,7.94,.97,.92],[3.98,.59,4.78,1.65,.78],[.59,7.23,9.23,1.26,1.09],[7.23,2.77,6.34,2.53,.81],[2.77,6.54,5.25,.84,.71],[6.54,-2.04,11.67,1.73,1.05]],cx=Ac.reduce((i,e)=>i+e[2]+e[3],0);function np(i){let e=(i+.91)%cx;for(let t=0;t<Ac.length;t++){let[n,r,s,o,a]=Ac[t];if(e>s+o&&t<Ac.length-1){e-=s+o;continue}let l=da(e/s),c=r>n?1:-1,d=Ec(.16,.93/s),u=(l<d?l*l/(2*d):l>1-d?1-d-(1-l)*(1-l)/(2*d):l-d*.5)/(1-d),p=u+.026*Xt(fs*u)*Xt(2.4*fs*u+t),f=pi(n,r,p),g=.112+a*.44*jt(l*4.3)*jt((1-l)*2.1)*(.87+.16*Tn(l*fs*1.6+t));return{ang:f,s:c,gap:g,k:t,at:e,n:s,rest:o,u:l}}}function Mh(i,e){let t=i.ang+(e===0?1:-1)*i.gap,n=3.17+.27*Xt(t*3+1.6)+.26*Tn(t*2)+.15*Xt(t*4+i.k)*Xt(Ln*i.u),r=.26*Xt(i.k+t*1.72)*(e?1:-1)*Xt(Ln*i.u);return[Tn(t)*(n+r+(Tn(t)>0?.57:.19)),17+Xt(t)*(n+r)]}var Ah=(i,e,t)=>ds(e,Ec(t,i));function ux(i,e,t,n,r=.76){let s=i[0]-e,o=i[1]-t,a=us(s,o);if(a>2.21){n.dodge=0;return}let l=us(i[0],i[1]-17),c=i[0]/l,d=(i[1]-17)/l,u=us(e,t-17);n.dodge||(n.dodge=u<3.24?1:-1);let p=n.dodge*jt((2.21-a)/1.59)*ds(0,r+(u-l)*n.dodge);i[0]+=c*p,i[1]+=d*p}function ca(i,e,t,n){let r=i[0]-e,s=i[1]-t,o=us(r,s);if(!(o>=n)){if(o<.001){i[0]=e+n;return}i[0]=e+n*r/o,i[1]=t+n*s/o}}function ip(i,e,t,n,r=0,s=0){let o=.463+i.rise-n,a=Math.acos(Ah((t*t+o*o-.23*.23-.233*.233)/(.46*.233),-.983,.999)),l=hs(-t,o)-hs(.233*Xt(a),.23+.233*Tn(a));i["leg"+e]=[l,0,s],i["knee"+e]=a,i["foot"+e]=r-a-l}function hx(i,e,t,n,r,s,o,a,l){let c=i.ht,d=i.person.root,u=jt((n-.35)/2.45),p=jt(n/.67),f=.86+.59*u,g=Sh(2*i.phase);i.phase+=e/(c*f),Sh(2*i.phase)!==g&&p>.23&&d.userData.step++;let y=.475-.228*u,m=i.phase*fs,h=.5+.5*Tn(m*2-fs*y),w=(o===0?1:-1)*s.s<0,A=w?jt((s.at-s.n+.75)/.8)*jt((s.n+.62-s.at)/.4):0;A>.76&&i.tag!==s.k&&(i.tag=s.k,d.userData.tag++);let x=(1-p)*jt((s.at-s.n+.43)/.48)*jt((s.n+s.rest+.38-s.at)/.62),S={twist:-.13*p*Tn(m)+.23*A,lean:p*(.073+.14*u)+x*(.08+.078*Xt(t*5.7+o))-.062*A,sway:s.s*p*(.04+u*.093)-.034*Xt(m),pitch:-p*(.061+.15*u)-.09*x+.05*Tn(t*4+o),tilt:.057*Xt(t*2+o)-.106*x,yaw:Ah(hs(Xt(r-d.rotation.y),Tn(r-d.rotation.y)),-.62,.62)*(.23+.77*x)+.047*Tn(t*2.7),smile:.54+.34*x+.1*Xt(t*2.2+o),talk:ds(a["child"+o]||0,.091+u*.124+.057*Xt(t*12+o)),rise:(-.046-.02*(2*h-1)+.012*u*(1-h))*p-.023*x-.003};l>.28&&!w&&(S.yaw=pi(S.yaw,l*.45,x)),S.hip=S.rise*c;for(let C of[-1,1]){let D=C===1?"L":"R",G=(i.phase+(C===1?0:.5))%1,R=da((G-y)/(1-y)),_=f*.5*y,P=(G<y?_-G*f:-_*Tn(Ln*R)-.096*Xt(fs*R))*p,N=Xt(Ln*R)*(.084+(o?.067:.125)*u)*(.88+.36*Tn(Ln*R))*p,q=Xt(Ln*R)*(.34+.68*u)*(.53+.65*Tn(Ln*R))*p;ip(S,D,P,N,q,C*.018);let H=C===-1?A:0,K=C*p*Tn(m+.16);S["arm"+D]=[pi(.15+.65*K+.11*u,-1.34,H),0,C*(.14+.15*p+.08*Xt(m+C)+.17*x)],S["elbow"+D]=pi(.27+p*.76+.24*u-.17*K+.1*x,.23,H)}i.person.pose(t,S)}var Tc=[[0,-.55,1,0],[1.83,-.55,1,0],[2.34,.5,1,1],[2.96,2.5,1,2],[3.47,3.5,1,1],[4,4.5,1,2],[4.52,5.5,1,-1],[5.15,5.5,2,0],[5.9,5.5,2,0],[6.4,4.5,2,2],[6.91,3.5,2,-1],[7.43,2.5,2,2],[9.28,2.5,2,2],[9.82,1.5,2,-1],[10.33,.5,2,-1],[10.84,-.55,2,0],[11.74,-.55,2,0],[12.32,-.55,3,0],[14.25,-.55,3,0]];function fx(i){let e=i%14.25,t=0;for(;t<Tc.length-2&&e>=Tc[t+1][0];)t++;let[n,r,s,o]=Tc[t],[a,l,c,d]=Tc[t+1],u=(e-n)/(a-n),p=r!==l||s!==c,f=p?da((u-.17)/.73):0,g=p?jt((u-.085)/.88):0,y=p?ua(l-r)>1.3?.185:.112:0,m=4*f*(1-f)*y,h=pi(r,l,g),w=D=>ua(D)===1?.049*D:0,A=pi(w(o),w(d),g),x=p?jt((.245-u)/.15)*jt(u/.14)+jt((u-.75)/.16)*jt((1-u)/.09):0,S=jt((e-7.63)/.52)*jt((9.18-e)/.56),C=jt((e-.39)/.56)*jt((1.68-e)/.46);return{t0:e,j:t,row:h,yaw:Ln*pi(s,c,g),f0:o,f1:d,travel:g,fly:f,height:m,pick:S,cast:C,crouch:x,leap:p,pos:[fa+A,Th-h*ha]}}function dx(i,e,t,n,r){let{t0:s,j:o,fly:a,row:l,height:c,pick:d,cast:u,crouch:p,leap:f,f0:g,f1:y,travel:m}=t,h=Xt(Ln*a),w=i.person.root,A=i.ht,x=jt((s-12.31)/.36)*jt((14.25-s)/.44),S=(R,_)=>jt((s-R+.27)/.32)*jt((_+.23-s)/.28),C=S(1.83,5.15)+S(5.9,7.43)+S(9.28,10.84)+S(11.74,12.32),D={smile:.36+.57*x,talk:ds(r.child2||0,.06+.065*Xt(e*7.4)),lean:.082+1.15*d+.27*u+.065*p,twist:.23*d+.24*u,pitch:.38-.32*x+.072*Tn(e*2)-.28*d,yaw:.88*x+.072*Xt(e*1.63)-.15*u,tilt:.14*x,sway:.083*Tn(o*Ln)*h,rise:-.022-.068*p-.179*d-.04*u-.021*h};D.hip=D.rise*A;for(let R of[-1,1]){let _=R>0?"L":"R",P=ne=>ne===2?.296:ne===0?.025:0,N=ne=>ne===-R?1:0,q=pi(N(g),N(y),m),H=pi(P(g),P(y),m),K=.084*q+.041*h,L=-q*.17+.042*Xt(a*fs)-.044*d+.025*u;ip(D,_,L,K+.02*H,.43*q+.35*h,R*H);let le=R<0?d:0;D["arm"+_]=[pi(.02-.27*h-.12*q+.21*R*Xt(e*3.32)-(R<0?.93*u:0),-1.37,le),0,R*(.29+.47*C+.26*h+.08*q-.2*le)],D["elbow"+_]=.21+.18*Xt(Ln*m)+(R<0?.35*u:0)-.11*le}i.person.pose(e,D),f&&a>.76&&i.land!==o&&(w.userData.step++,i.land=o);let G=da((s-.89)/.62);!G||s>2.2?i.toss=0:G<1&&!i.toss?(i.toss=1,i.person.rightHand.getWorldPosition(i.throwFrom)):G===1&&i.toss!==2&&(w.userData.jump++,i.toss=2),n.position.set(fa-.065,.019,Th-1.54*ha),G===0||s>=8.33?i.person.rightHand.getWorldPosition(n.position):G<1?(n.position.lerp(i.throwFrom,1-G),n.position.y+=1.885*G*(1-G)):s>8.14&&n.position.lerp(i.person.rightHand.getWorldPosition(i.throwFrom),jt((s-8.14)/.19)),n.rotation.y=G*11}function px(){let e=new Uint8Array(9216);for(let n=0;n<2304;n++){let r=(n%48+.5)/48-.5,s=(Sh(n/48)+.5)/48-.5;e[n*4+3]=146*wh(-17*(r*r+s*s))}let t=new rr(e,48,48);return t.magFilter=t.minFilter=Gn,t.needsUpdate=!0,t}function rp(i,e,t=!1){let n=lx(i,t),r=px(),s=new dn(.88,1.12),o=[{id:1,height:1.291,kind:"boy",coat:8409646,skirt:4798764,accent:11967339,hair:4861217},{id:2,height:1.253,kind:"girl",coat:9713707,skirt:4155767,accent:14267003,hair:3744027},{id:3,height:1.137,kind:"boy",coat:5793614,skirt:5588278,accent:13214061,hair:6964777}].map((d,u)=>{let p=so(d,t),f=new nt(s,new ci({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,map:r}));return f.rotateX(-Ln*.5),i.add(p.root,f),Object.assign(p.root.userData,{step:0,jump:0,tag:0,speed:0}),{person:p,shadow:f,ht:d.height,phase:u*.32,tag:-1,land:-1,toss:0,dodge:0,throwFrom:new pe}}),a=o.map(d=>d.person.root),l=-1;function c(d,u,p,f={}){let g=d-l,y=l<0||g>.33||g<0;l=d;let m=-p,h=np(d),w=fx(d),A=[Mh(h,0),Mh(h,1),w.pos];for(let S=0;S<2;S++)ux(A[S],u,m,o[S]);let x=o[2];(ua(m-w.pos[1])>1.67||ua(fa-u)>1.04)&&(x.dodge=0),x.dodge||(x.dodge=fa>u?1:-1),w.pos[0]+=x.dodge*jt((1.67-ua(m-w.pos[1]))/1.1)*Ah(.7+(u-w.pos[0])*x.dodge,0,.79);for(let S=0;S<3;S++){ca(w.pos,u,m,.64);for(let C=0;C<2;C++){let D=A[C],G=A[1-C];ca(D,0,17,1.73),ca(D,w.pos[0],w.pos[1],.71),ca(D,G[0],G[1],.57),ca(D,u,m,.7)}}for(let S=0;S<o.length;S++){let C=o[S],D=a[S],[G,R]=A[S],_=G-D.position.x,P=R-D.position.z,N=y?0:us(_,P);D.position.set(G,S===2?w.height:0,R),C.shadow.position.set(G,.011,R),C.shadow.material.opacity=S===2?.79-2.25*w.height:.69;let q=D.userData;if(y?q.speed=0:g>0&&(q.speed=pi(q.speed,Ec(5.2,N/g),1-wh(-21*g))),S===2)D.rotation.y=w.yaw,dx(C,d,w,n,f);else{let H=A[1-S],K=hs(H[0]-G,H[1]-R),L=Mh(np(d+.055),S),le=y?hs(L[0]-G,L[1]-R):hs(_,P),ne=tp(K,le,jt((q.speed-.14)/.57));D.rotation.y=y?le:tp(D.rotation.y,ne,1-wh(-17*g)),hx(C,N,d,q.speed,K,h,S,f,jt((1.68-us(G-u,R-m))/1.1))}}}return c(0,0,0),{update:c,children:a}}var{sin:yt,cos:Yn,PI:fr,max:ao,min:lo,exp:mx,abs:sp,atan2:Rc,hypot:op}=Math,oo=2*fr,bt=(i=0,e=0,t=0)=>new pe(i,e,t),gx=bt(0,1,0),Eh=i=>(i=ao(0,lo(1,i)),i*i*(3-2*i)),Si=(i,e,t,n=.8)=>Eh((i-e)/n)*Eh((t-i)/n),ap=i=>Rc(yt(i),Yn(i)),Cc=15785915,pa=11353924,xx=15518633,_x=4610950,lp=7690116;function cp(i,e,t=!1){let n=631381,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=[-1,1],o=new Nt;o.name="Il sabato \xB7 I preparativi",i.add(o);let a=new Nt,l=new Nt;o.add(a,l);let c=[[-7.3,-4.95,-24.39,-22.92],[6.22,7.88,-21.24,-19.94],[7.87,9.43,-20.77,-19.31]],d=new tn,u=new Wt(1,1,1,t?6:9),p=new Hn(1,t?7:10,t?5:7),f=m("Stone"),g=m("Wood"),y=m();function m(v){let b;v&&(b=e("town"+v+".webp"),b.wrapS=b.wrapT=hn,b.anisotropy=t?1:4,b.needsUpdate=!0);let U={map:b||null,vertexColors:!0,side:ht};return t?new xt(U):new cn({...U,roughness:.89})}function h(v,b,U){let I=[],V=[],Q=[],Y=[],he=[],Me=bt(),be=bt(),fe=new Ve,Le=new ln,j=new lt,ye=new pt,Re=new fn;function Ue(Oe,Ge,st,at,wt,ut=1,Ye=1,Qe=1,Ze=0,vt=0,Mt=0){let Tt=Oe.attributes.position,Jt=Oe.attributes.normal;Ze.isQuaternion?Le.copy(Ze):Le.setFromEuler(Re.set(Ze,vt,Mt,"YXZ")),j.compose(Me.set(st,at,wt),Le,be.set(ut,Ye,Qe)),ye.getNormalMatrix(j);let qt=I.length/3;fe.set(Ge);for(let Bt=0;Bt<Tt.count;Bt++){Me.fromBufferAttribute(Tt,Bt).applyMatrix4(j),be.fromBufferAttribute(Jt,Bt).applyNormalMatrix(ye),I.push(Me.x,Me.y,Me.z),V.push(be.x,be.y,be.z);let $t=.9+.1*be.y;Y.push(fe.r*$t,fe.g*$t,fe.b*$t),b.map&&Q.push((sp(be.x)>.7?Me.z:Me.x)*.83,(sp(be.y)>.7?Me.z:Me.y)*.83)}if(Oe.index)for(let Bt of Oe.index.array)he.push(Bt+qt);else for(let Bt=0;Bt<Tt.count;Bt++)he.push(qt+Bt)}let Pe=bt(),we=new ln;function Ne(Oe,Ge,st,at=.012,wt=0){let ut=Pe.subVectors(st,Ge).length();we.setFromUnitVectors(gx,Pe.normalize()),Ue(wt?d:u,Oe,(Ge.x+st.x)*.5,(Ge.y+st.y)*.5,(Ge.z+st.z)*.5,at,ut,wt||at,we)}function De(){if(!he.length)return;let Oe=new it;for(let[st,at,wt]of[["position",I,3],["normal",V,3],["color",Y,3],["uv",Q,2]])at.length&&Oe.setAttribute(st,new We(at,wt));Oe.setIndex(he);let Ge=new nt(Oe,b);return Ge.name=U,Ge.receiveShadow=Ge.castShadow=!0,v.add(Ge),I=V=Q=Y=he=null,Ge}return{shape:Ue,rod:Ne,close:De,box:(...Oe)=>Ue(d,...Oe),oval:(...Oe)=>Ue(p,...Oe)}}let w=h(a,f,"Gradini consunti"),A=h(a,y,"Il lavoro interrotto"),x=h(l,g,"Cavalletti e sostegni"),S=h(l,y,"Fiori, fettucce e fronde");for(let[v,b]of[1.525,1.016,.87,.728].entries()){let U=2.36-v*.103,I=(v+1)*.152;w.shape(new os(U,.158,b,1,.012),[15320485,16111800,15717044,16770758][v],-6.176,I-.079,24.53-b/2),w.shape(new os(U+.021,.04,.103,1,.008),16574154,-6.176,I-.019,24.551-b);for(let V=0;V<=2;V++)w.box(10191213,-6.98+V*.719+v*.085,.15+v*.152,24.52-b/2,.006,.003,b-.137)}w.close();function C(v,b,U,I,V,Q,Y=!0){let he=t?16:24,Me=t?7:10;v.shape(new Wt(V*.96,V*.72,Q,he,1,!0),9593147,b,U+Q*.5,I),v.shape(u,5715488,b,U+Q*.53,I,.86*V,.02,.86*V);function be(fe,Le){let j=oo*fe/he,ye=V*(.75+.248*Le/Me)+.003*Yn((fe+Le)*fr);return bt(b+yt(j)*ye,U+.009+(Q-.01)*Le/Me,I+Yn(j)*ye)}for(let fe=0;fe<he;fe++)v.rod(7357479,be(fe,0),be(fe,Me),.0062);for(let fe=0;fe<=Me;fe++)for(let Le=0;Le<he;Le++){let j=be(Le,fe),ye=be(Le+1,fe);v.rod([12158541,13144149,13739118,12090947][(Le+3*fe)%4],j,ye,fe===Me?.011:.0075)}if(Y)for(let fe=0;fe<20;fe++){let Le=j=>bt(b+Yn(j)*V,U+Q+yt(j)*V*1.14,I);v.rod(11433029,Le(fe*fr/20),Le((fe+1)*fr/20),.012)}}C(A,-7.018,.152,23.315,.166,.178);for(let v=0;v<5;v++){let b=-7.02+.078*yt(1.9*v),U=.288+v*.014,I=23.32+.076*Yn(1.9*v);A.oval([9321782,Cc,9600088,14659707,10110270][v],b,U,I,.067,.067,.058,.17*v)}for(let v of s)A.rod(10186306,bt(-7.015,.274,23.33),bt(-7.1+v*.06,.578,23.333+.03*v),.004);let D=bt(-7.02,.377,23.39);A.close();let G=15319693;function R(v,b,U,I,V){for(let Q of s){for(let Y of s)x.rod(G,bt(v+Q*(U*.5-.035),0,b+Y*(I*.5-.035)),bt(v+Q*(U*.5-.09),V-.048,b+Y*(I*.5-.06)),.061,.058),S.shape(u,5650725,v+Q*(U*.5-.072),V+.002,b+Y*(I*.5-.069),.008,.005,.008);x.box(13209702,v,V-.091,b+Q*(I*.5-.064),U-.134,.093,.037),x.box(G,v+Q*(U*.5-.064),.178,b,.04,.045,I-.077)}for(let Q=-1;Q<2;Q++)x.box(G,v,V-.026,b+Q*I/3,U,.052,I/3-.004)}R(6.65,20.36,.63,.54,.408),R(8.643,19.718,1.38,.607,.785),x.box(G,6.83,1.244,20.799,.083,2.489,.083);for(let v of s)v<0&&x.box(G,6.83,.046,20.799,.69,.092,.13),x.rod(G,bt(6.83+v*.285,.078,20.799),bt(6.83,.564,20.799),.051,.045),x.rod(G,bt(6.83,.08,20.799+v*.365),bt(6.83,.497,20.799),.049,.045);x.close(),C(S,9.004,.787,19.673,.215,.209),C(S,8.205,.787,19.711,.136,.146,!1);let _=new ri(1,0);function P(v,b,U,I,V,Q,Y=!1){let he=t?5:7;for(let Me=0;Me<he;Me++){let be=Me*oo/he,fe=new Ve(Q).multiplyScalar(.7+r()*.45);v.shape(_,fe,b+.51*V*yt(be),U+.21*V,I+.51*V*Yn(be),V*.48,V*.27,V*.59,-.34-r()*.36,be,.32)}v.shape(_,Y?12752709:Q,b,U+.31*V,I,.61*V,.55*V,.61*V)}function N(v,b,U,I,V){v.rod(6386242,b,U,.0034);for(let Q of s){let Y=b.clone().lerp(U,.54+.14*Q);v.shape(_,5007927,Y.x+.014*Q,Y.y,Y.z,.042,.013,.024,0,r()*oo,.38*Q)}P(v,U.x,U.y,U.z,I,V)}let q=[pa,xx,12470356,15838610,lp,6969470,15065790];for(let v=0;v<(t?23:37);v++){let b=v%4===0,U=b?8.21:9,I=(b?.128:.198)*Math.sqrt(r()),V=oo*r(),Q=bt(U+I*yt(V),(b?1.048:1.168)-I*.53+.052*r(),19.68+I*Yn(V));N(S,bt(U,.904,19.671),Q,b?.031:.044,q[b?5:v%q.length])}for(let v=0;v<7;v++)N(S,bt(8.35,.796,19.73+.016*v),bt(8.64,.821,19.48+r()*.41),.039,q[v%q.length]);let H=v=>bt(6.83+v*3.13,2.312+.592*v-.403*yt(v*fr),20.8-1.49*v);for(let v=0;v<36;v++){let b=H(v/36);S.rod(7361839,b,H((v+1)/36),.013);for(let U=0;U<(t?3:5);U++){let I=r()*oo;S.shape(_,[3692338,5598006,7636037,10003546][(U+v)%4],b.x,b.y+Yn(I)*.04,b.z+yt(I)*.04,.086,.011,.036,I,.38,.55*Yn(I))}if(v%3===0)for(let U of s)P(S,b.x+U*.024,b.y-.061,b.z+U*.069,.053,q[~~(r()*q.length)])}for(let v=0;v<5;v++)S.shape(new Cn(.065,.008,5,11),11041350,6.83,2.282+v*.011,20.799,1,1,1,fr*.5);S.rod(3680802,bt(9.73,2.9,19.42),bt(9.989,2.9,19.32),.024);for(let[v,b]of[[.28,Cc],[.57,pa],[.83,Cc]]){let U=H(v);for(let I of s){let V=bt(U.x+I*.077,U.y-.23-r()*.13,U.z+I*.035),Q=bt(U.x+I*.069,U.y-.17,U.z+.033);S.rod(b,U,Q,.038,.007),S.rod(b,Q,V,.037,.006),S.shape(new Cn(.045,.009,5,13),b,U.x+I*.055,U.y+.006,U.z-.04,1.48,.74,.72,.32,.28,I*.19)}S.oval(b,U.x,U.y,U.z-.051,.027,.039,.028)}S.close();function K(v,b){let U=[],I=[],V=[];for(let[he,Me,be,fe,Le,j]of b){let ye=U.length/3;for(let Re of[0,.38,.72,1])for(let Ue=0;Ue<=16;Ue++){let Pe=oo*Ue/16,we=U.length/3;U.push(he+fe*Re*yt(Pe),Me+.004,be+Le*Re*Yn(Pe)),I.push(1,1,1,j*(1-Re*Re)**3),Re&&Ue&&V.push(we-18,we-17,we,we-18,we,we-1)}}let Q=new it;Q.setAttribute("position",new We(U,3)),Q.setAttribute("color",new We(I,4)),Q.setIndex(V);let Y=new nt(Q,new ci({side:ht,color:2299662,transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));v.add(Y)}K(a,[[-7.018,.152,23.315,.286,.275,.82],[-6.445,.152,23.459,.381,.264,.81],[-5.756,.152,23.422,.383,.277,.82],[-6.65,.608,24.008,.547,.222,.76],[-5.73,.608,24.01,.571,.214,.74],[-6.218,0,23.17,1.749,.677,.68]]),K(l,[[6.65,0,20.36,.636,.525,.66],[6.609,.408,20.417,.333,.286,.84],[7.62,0,20.79,.552,.451,.66],[8.6,0,20.31,.545,.462,.59],[8.65,0,19.74,1.016,.674,.51],[6.83,0,20.8,.522,.461,.64],[9.004,.785,19.67,.334,.296,.86],[8.205,.785,19.711,.243,.252,.82],[8.5,.785,19.772,.336,.213,.48]]);function L(v,b,U,I=!1,V=!1){let Q=V?44:14,Y=new it,he=new an(new Float32Array(6*(Q+1)),3),Me=[],be=[],fe=new Ve(U);for(let j=0;j<=Q;j++){for(let ye=0;ye<2;ye++){let Re=V?.77+.24*(j%2):1+.22*yt(j*.91+ye*.7);V&&[4,5,34,35,38,39].includes(j)?be.push(.4*Re,.193*Re,.084*Re):be.push(fe.r*Re,fe.g*Re,fe.b*Re)}if(j){let ye=j*2;Me.push(ye-2,ye-1,ye,ye,ye-1,ye+1)}}Y.setIndex(Me),Y.setAttribute("position",he),Y.setAttribute("color",new We(be,3));let Le=new nt(Y,y);return Le.frustumCulled=!1,Le.receiveShadow=!0,v.add(Le),(j,ye,Re,Ue=.035,Pe=.018)=>{let we=Math.min(j.y,ye.y)>.4?Pe:Pe*.5;for(let Ne=0;Ne<=Q;Ne++){let De=Ne/Q,Oe=yt(fr*De),Ge=j.x+(ye.x-j.x)*De+we*yt(Re*2.35+6*De)*Oe,st=j.z+(ye.z-j.z)*De+we*yt(De*7-Re*1.77)*Oe;if(V){let ut=.081*Oe;Ge+=.52*ut,st-=.86*ut}let at=j.y+(ye.y-j.y)*De-Ue*Oe,wt=V?.54+.067*yt(.43*Ne):I?1.31+.35*yt(Re+De*6):.4+.85*yt(5*De+Re*.42);for(let ut=0;ut<2;ut++){let Ye=b*(ut-.5)*(V?.99+.038*yt(6.11*De):1);he.setXYZ(Ne*2+ut,Ge+Ye*Yn(wt),at+Ye*.21*yt(De*4),st+Ye*yt(wt))}}he.needsUpdate=!0,Y.computeVertexNormals()}}let le=L(l,.033,pa),ne=L(l,.036,pa,!0),_e=L(l,.029,_x,!0),xe=L(l,.041,Cc),Te=L(a,.147,8928050,!1,!0),se=L(a,.079,9930107),me=L(a,.0053,10370870,!0);function de(v,b="Mazzo di fiori"){let U=new Nt;return v.add(U),[U,h(U,y,b)]}let[$,B]=de(l);for(let v=0;v<(t?10:17);v++){let b=v*2.3999,U=.105*Math.sqrt(r());N(B,bt(-.18*U*yt(b),-.118+.037*r(),-.18*U*Yn(b)),bt(U*yt(b),.2-.61*U+.04*r(),U*Yn(b)),.038,q[(v+2)%7])}for(let v=0;v<5;v++)B.shape(u,13347696,0,.045+v*.006,0,.043,.005,.043);B.close();let[W,ae]=de(l);N(ae,bt(0,-.076,0),bt(.002,.142,0),.044,pa),N(ae,bt(.003,-.096,0),bt(-.04,.105,.032),.026,lp),ae.close();let[J,ie]=de(a,"Ferri da maglia");ie.rod(9657652,bt(-.17,-.017,.006),bt(.084,.065,-.01),.0044),ie.rod(12555361,bt(.18,-.016,-.009),bt(-.084,.062,-.004),.0044),ie.close();function oe(v,b,U,I,V,Q){let Y=so(b,t);return Y.root.position.set(U,I,V),Y.root.rotation.y=Q,v.add(Y.root),Y}let F=oe(a,{id:5,gripL:1,gripR:1,kind:"elder",height:1.55,coat:6308929,skirt:3945782,accent:12102548,hair:10852484},-6.65,.152,23.859,2.6),T=oe(a,{id:6,gripL:1,kind:"elder",height:1.6,coat:3622473,skirt:4408395,accent:9602686,hair:12760997},-5.73,.152,23.855,3.21),Z=oe(l,{id:7,gripL:1,gripR:1,kind:"woman",height:1.617,coat:9847091,skirt:6699317,accent:15321500},7.62,0,20.79,-1.797),te=oe(l,{id:8,gripL:1,gripR:1,kind:"man",height:1.743,coat:4675653,skirt:4799794,accent:9652526},6.597,.408,20.422,.089),re=oe(l,{id:9,gripL:1,gripR:1,kind:"woman",height:1.59,coat:4282478,skirt:4081241,accent:15848360},8.603,0,20.311,-2.62),ee=F.root.getObjectByName("Collo")?.children[0];if(ee){let v=[[.081,.223,.09,.079],[.077,.228,.091,.077],[.072,.232,.093,.076],[.069,.233,.094,.074],[.065,.234,.095,.073],[.057,.237,.097,.07],[.026,.249,.102,.056],[-.018,.251,.105,.043],[-.068,.235,.109,.032],[-.103,.204,.11,.029],[-.124,.171,.098,.019],[-.137,.128,.077,.014],[-.144,.101,.066,.007],[-.15,.058,.068,-.011],[-.162,-.035,.059,-.023]],b=[],U=[],I=[],V=28;v.forEach(([he,Me,be,fe],Le)=>{for(let j=0;j<=V;j++){let ye=j/V,Re=Le/(v.length-1),Ue=ye*2-1,Pe=yt(fr*ye),we=Yn(fr*ye),Ne=.0042*yt(31*ye+3*Re)+.0023*Yn(18*ye-2.7*Re),De=Pe**.72;b.push(-be*we+.012*Ue*(1-De)+Ne,(Me-fe)*De+fe+Ne*Pe,he-.065*(1-De)*(1-Re)+Ne);let Oe=new Ve(Le===2||Le===3?11041357:15785920).multiplyScalar(.67+.21*Pe+30*Ne);U.push(Oe.r,Oe.g,Oe.b);let Ge=b.length/3;j&&Le&&I.push(Ge-V-3,Ge-V-2,Ge-1,Ge-V-3,Ge-1,Ge-2)}});let Q=new it;Q.setAttribute("position",new We(b,3)),Q.setAttribute("color",new We(U,3)),Q.setIndex(I),Q.computeVertexNormals();let Y=new nt(Q,y);Y.castShadow=Y.receiveShadow=!0,Y.name="Fazzoletto di lino",ee.add(Y)}let Se=-1,X=0,ce=0,ve=0,ue=(v,b,U)=>v+(b-v)*(1-mx(-U*(b>v?4.7:.87))),O=(v,b)=>v[b+"Hand"].getWorldPosition(bt()),M=bt(6.822,2.324,20.74),z=bt(6.87,2.29,20.78);function E(v,b,U,I={}){let V=Se<0?0:lo(.25,ao(0,v-Se));Se=v;let Q=I.elderA||0,Y=I.elderB||0,he=I.youth||0;X=ue(X,Q,V),ce=ue(ce,Y,V),ve=ue(ve,he,V);let Me=op(b+6.22,U+23.8),be=op(b-7.5,U+20.4);if(a.visible=Me<38,l.visible=be<38,a.visible){let fe=v%37.7,Le=Si(fe,0,6.7,1.3)+Si(fe,28.7,36.85,1.8),j=ao(Si(fe,7.8,14.4,1.33),Si(fe,21.8,26.8,1.2),lo(1,1.39*X+1.32*ce)),ye=Si(fe,13.2,23.6,1.4)*(1-j),Re=Eh((2.72-Me)/1.07)*Si((v+4)%11,1,6.2,.87)*(1-j),Ue=ap(Rc(b+6.65,-U-23.859)-2.6),Pe=ap(Rc(b+5.73,-U-23.855)-3.21),we=yt(1.11*v)*.111,Ne=Le*(1-j)*(1-Re),De=yt(7.6*v)*Ne,Oe=yt(4.4*v);F.pose(v,{sit:1,yaw:-.065-.637*j-.49*ye+.19*Ne+we*(1-j-Ne)+Re*.68*ao(-1,lo(1,Ue)),pitch:.032+.39*Ne+.054*Oe*X+.057*yt(v*1.3)-.099*Re-.06*ye,tilt:.022+.078*j+.026*yt(v*.97),twist:-.12*j-.19*ye,lean:.081+.135*Ne+.021*yt(v*1.46),armR:[-.33-.021*De,.32,-.13],armL:[-.274+.034*De,-.33,.102],elbowL:1.055+.133*Ne+.039*De,elbowR:1.057+.122*Ne-.046*De,smile:.06+.21*ye+.15*j,talk:Q});let Ge=Si(fe,9.12,12.51,.91)+Si(fe,24.09,26.34,.78),st=ao(Ge,lo(1,1.31*ce));T.pose(v,{sit:1,yaw:1.554*j-.672-.335*ye+.067*yt(1.303*v)+Re*.86*(.67+ao(-.8,lo(.92,Pe))),pitch:.051+.081*Oe*ce-.109*Re+.086*yt(v*.67)-.064*ye,tilt:.07*yt(.69*v)+.06*ye-.109*j,twist:-.16+.56*j-.17*ye,lean:.065+.088*j+.011*yt(2*v),armL:[-.34,-.16,.057],armR:[-.31-.29*st,.141,-.078-.16*st],elbowL:1.08+.042*yt(v*1.44),elbowR:1.07+.74*st+.058*st*Oe,smile:.055+.268*ye+.1*st,talk:Y});let at=O(F,"left"),wt=O(F,"right"),ut=O(T,"left");J.position.lerpVectors(at,wt,.5),J.rotation.set(-.073,-Rc(wt.z-at.z,wt.x-at.x)+.051*De,.031+.075*De);let Ye=F.root.localToWorld(bt(.003,.396,.628));Te(J.position.clone().add(bt(.004,.031,-.001)),Ye,v*.17,-.006,.002),me(D,at,v*.08,.041,.002),se(ut,ut.clone().add(bt(-.06,-.177,-.081)),v*.22,.009,.014)}if(l.visible){let fe=(v+3.1)%13.9,Le=Si(fe,1.28,7.4,1.79),j=Si(fe,8,12.7,1.28),ye=yt(1.78*v),Re=yt(6.08*v)*Le,Ue=.5+.5*yt(2.5*v);te.pose(v,{lean:.043+.024*Le,twist:.035+.122*j,sway:.025*yt(.87*v),yaw:.102+.766*j+.054*ye,pitch:-.645+1.024*j+.047*Re,armL:[-2.202-.026*Re,.021,.027],elbowL:.728+.047*Re,armR:[-1.184-.827*Le-.064*Re,.162+.216*Le,-.097+.161*Le],elbowR:.91+.131*Ue-.17*Le,talk:0,smile:.102+.26*j}),Z.pose(v,{lean:.108+.024*yt(v*1.9),twist:.23-.083*j,yaw:-.14-.145*j+.04*ye,pitch:-.767+.225*j+.053*yt(v*4.44)*ve,tilt:.082*yt(v*.795),sway:.018*ye,armL:[-.495+.1*Ue,-.17,.109],elbowL:1.18+.115*Ue,armR:[-1.311-.532*Le,-.064,-.096],elbowR:.69+.069*Re,smile:.076+.235*ve+.145*j,talk:he});let Pe=Si((v+2.6)%18.7,9.8,15.8,1.83),we=Si((v+.7)%7.74,.65,4.55,1.47);re.pose(v,{lean:.193-.165*Pe+.04*we,twist:.209*Pe-.046*we,yaw:.094+.794*Pe+.043*ye,pitch:.328-.494*Pe+.048*we,tilt:-.043-.081*Pe,smile:.086+.24*Pe,armR:[-.35-.16*we,.134+.193*we,-.102+.145*we],elbowR:1.048+.22*we+.047*Ue,armL:[-.33-.047*Ue,-.274,.036],elbowL:1.25+.039*ye});let Ne=O(te,"right"),De=O(Z,"right"),Oe=O(Z,"left");le(M,Ne,v,.092,.008),ne(Ne,Ne.clone().add(bt(-.098+.031*ye,-.333,.129)),v,.014,.028),_e(z,De,v+.7,.15+.046*j),xe(De,Oe,v,.152,.036),$.position.copy(O(re,"left")),$.rotation.set(-.295,.42+ye*.077,.25),W.position.copy(O(re,"right")),W.rotation.set(-.135+.815*we,.03,.064+.624*we)}}return E(0,0,-12),{update:E,blocks:c}}var{PI:Lr,sin:Ht,cos:Zn,min:Pc,max:Lc,hypot:up}=Math,hp=2*Lr,Jn=(...i)=>new pe(...i),Dc=i=>Pc(1,Lc(0,i)),Ic=i=>Dc(i)**2*(3-2*Dc(i));function fp(i,e,t=!1){let n=new Nt;n.name="Silvia \xB7 il lavoro al davanzale",n.position.set(qn.x,0,-qn.d),n.rotation.y=Lr/2,i.add(n);let{width:r,top:s,bottom:o}=qn,a=s-o,l=(s+o)/2,c=so({id:4,kind:"silvia",height:1.617,coat:3430505,accent:11629636,skirt:6960694},t);n.add(c.root),c.root.position.set(.031,.457,-.43),c.root.rotation.set(.174,-.086,0,"YXZ");let d=812;function u(){return(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296}let p=[];function f(X,ce){let ve;X&&(ve=e("town"+X+".webp"),ve.wrapS=ve.wrapT=hn,ve.needsUpdate=!0);let ue={material:new xt({map:ve||null,vertexColors:!0,side:ht}),scale:ce,xyz:[],col:[],n:[],uv:[],index:[]};return p.push(ue),ue}let g=f(),y=f("Wood",1.31),m=f("Stone",1.9),h=f("Louvre",.79),w=new tn,A=Jn(),x=Jn(),S=new Ve,C=new ln,D=new lt,G=new pt,R=Jn(0,1,0),_=new Hn(1,t?5:7,t?3:4);function P(X,ce,ve,ue,O,M,z=1,E=1,v=1,b=0,U=0,I=0){let V=X.xyz.length/3,Q=ve.attributes;b?.isQuaternion?C.copy(b):C.setFromEuler(new fn(b,U,I,"YXZ")),D.compose(Jn(ue,O,M),C,Jn(z,E,v)),G.getNormalMatrix(D),S.set(ce);for(let Y=0;Y<Q.position.count;Y++){A.fromBufferAttribute(Q.position,Y).applyMatrix4(D),x.fromBufferAttribute(Q.normal,Y).applyMatrix3(G).normalize(),X.xyz.push(A.x,A.y,A.z),X.n.push(x.x,x.y,x.z);let he=1-.59*Ic(-A.z/1.49);if(X.col.push(S.r*he,S.g*he,S.b*he),X.scale){let Me=Math.abs(x.x)>.64?A.z:A.x,be=Math.abs(x.y)>.64?A.z:A.y;X.uv.push(Me/X.scale,be/X.scale)}else X.uv.push(0,0)}for(let Y=0;Y<ve.index.count;Y++)X.index.push(V+ve.index.getX(Y))}let N=(X,ce,...ve)=>P(X,ce,w,...ve),q=(X,...ce)=>P(g,X,_,...ce),H=new Wt(1,1,1,t?5:7);function K(X,ce,ve,ue=.004){let O=ve.clone().sub(ce),M=ce.clone().lerp(ve,.5),z=O.length();z>1e-5&&P(g,X,H,M.x,M.y,M.z,ue,z,ue,new ln().setFromUnitVectors(R,O.normalize()))}function L(X,ce,ve,ue,O){let M=[[.001,0],[.65,.01],[.69,.13],[.9,1.08],[1,1.1],[1.01,1.32],[.935,1.35],[.87,1.34],[.84,1.2],[.02,1.128]].map(([z,E])=>new Ke(z*ue,E*ue));P(g,O,new sr(M,t?14:23),X,ce,ve),q(3153944,X,ce+1.23*ue,ve,ue*.84,ue*.05,ue*.84)}let le=[-1,1];for(let X of le){let ve=function(O,M,z,E,v,b,U,I,V=0){N(O,M,X*(r/2+.13+z*Zn(ce)-v*Ht(ce)),E,.129+z*Ht(ce)+v*Zn(ce),b,U,I,V,-X*ce)};N(m,15651759,X*(r/2+.058),l,.042,.14,a+.09,.166),N(m,14729625,X*(r/2+.146),l,.058,.051,a+.014,.102),N(y,11765594,X*(r/2-.022),l,-.065,.077,a,.214),N(y,7754042,X*(r/2-.055),l,.045,.02,a,.022);let ce=X>0?.16:-.042,ue=X>0?7509641:8232588;ve(h,ue,.331,l,-.017,.65,a,.044);for(let O=0;O<20;O++)ve(h,ue,.33,o+.1+O*.072,.025,.531,.063,.029,.42);for(let O of[.035,.629])ve(h,ue,O,l,.019,.071,a,.085);for(let O of[o+.052,l-.07,s-.051])ve(h,ue,.331,O,.023,.655,.091,.095);for(let O of[o+.216,s-.226])ve(g,3222569,.021,O,.072,.062,.157,.028),ve(g,3944747,.083,O,.082,.15,.044,.024);ve(g,4536113,.617,l+.077,.091,.042,.236,.026),N(y,9597007,0,l+X*(a/2-.025),-.06,r,.048,.212),N(m,10385754,X*.674,l,-1.211,.036,a,2.177)}N(m,15320734,0,s+.051,.085,r+.431,.128,.255),N(m,16639428,0,s+.153,.127,r+.541,.077,.343),N(m,16244413,0,o-.046,.025,r+.432,.128,.659),N(m,12424817,0,o-.112,.115,r+.34,.034,.34),N(y,6109477,0,o+.026,-.058,r-.106,.027,.257),N(m,10057309,0,l,-2.324,r,a,.062),N(m,8875862,0,2.718,-1.263,r,.037,2.136);for(let X of[1.451,2.378]){N(y,15912861,0,X,-2.148,r,.043,.436),N(y,16442041,0,X-.043,-1.943,r,.052,.054);for(let ce of le)N(y,6766891,ce*.51,X-.16,-2.198,.076,.279,.087)}for(let X=0;X<7;X++){let ce=-.547+.166*X,ve=2.402,ue=-2.094;P(g,8146997,new Wt(.047,.063,.178,10),ce,ve+.089,ue);for(let O of[ve+.007,ve+.173])P(g,13343585,new Wt(.08,.08,.019,10),ce,O,ue);P(g,[9459784,14926481,5863046,12222279][X%4],new Wt(.067,.067,.14,10),ce,ve+.09,ue)}for(let X of le)L(X*.33,1.476,-2.15,X<0?.154:.107,X<0?11230779:12818788);for(let X=0;X<6;X++)N(y,5257252,0,2.701,-.229-.39*X,r,.074,.11);let ne=10188613,_e=4076074;K(ne,Jn(-.62,s-.063,-.021),Jn(.62,s-.063,-.021),.012);for(let X of le){for(let ce=0;ce<5;ce++)P(g,ne,new Cn(.025,.003,4,10),X*(.212+ce*.086),s-.07,-.021,1,1,1,0,Lr/2);K(_e,Jn(.635*X,l-.11,.016),Jn(.515*X,l-.11,.098),.009)}let xe=Jn(.519,o+.02,.175);L(xe.x,xe.y,xe.z,.128,11228468),xe.y+=.157;for(let X=0;X<22;X++){let ce=2.39996*X,ve=(.102+.156*u())*(X>16?.57:1),ue=xe.clone().add(Jn(ve*Zn(ce),.045+.189*u()+(X>16?.23:0),ve*Ht(ce)*.69)),O=xe.clone().lerp(ue,.58);if(O.y+=.037,K(4674345,xe,O,.0037),K(5661496,O,ue,.0029),X<=16)for(let M=0;M<4;M++){let z=ce+M*.65-1;q([6450749,4547637,5531958,4675117][X%4],ue.x+.036*Zn(z),ue.y+.016,ue.z+.026*Ht(z),.056,.004,.03,.19,-z,.23+.43*Ht(z))}else for(let M=0;M<9;M++){let z=M*2.39,E=ue.clone().add(Jn(.035*Zn(z),.005*M,.033*Ht(z)));for(let v=0;v<4;v++){let b=v*1.57+z;q(X===21?9194033:[14631224,12857911,15952987][M%3],E.x+.01*Zn(b),E.y+.012*Ht(b),E.z+.006*Ht(b),.014,.011,.008,0,-z,b)}}}for(let X=0;X<3;X++){let ce=-.473+.087*X,ve=.231+.028*Zn(X);for(let O of[o+.025,o+.157])P(g,11761226,new Wt(.043,.043,.013,12),ce,O,ve);let ue=new Ve([9650485,11962182,5074029][X]);for(let O=0;O<11;O++)P(g,ue.clone().multiplyScalar(.69+.35*u()),new Wt(.034,.036,.012,12),ce,o+.037+.0108*O,ve);P(g,6503715,new Wt(.014,.014,.015,8),ce,o+.157,ve)}function Te(X,ce,ve,ue=!0){let O=new nt(ce,ve);return O.castShadow=ue,O.receiveShadow=!0,X.add(O),O}for(let X of p){let ce=new it;for(let[ve,ue,O]of[["position",X.xyz,3],["normal",X.n,3],["color",X.col,3],["uv",X.uv,2]])ce.setAttribute(ve,new We(ue,O));ce.setIndex(X.index),Te(n,ce,X.material)}let se=[];function me(X){let ce=t?28:48,ve=t?25:38,ue=new dn(1,1,ce,ve),O=ue.attributes.position,M=[];for(let E=0;E<=ve;E++)for(let v=0;v<=ce;v++){let b=v/ce,U=E/ve,I=E*(ce+1)+v,V=Zn(hp*(b*5.13+X*.11-U*.257+U*U*.25)),Q=Math.exp(-((U-.603)**2)*31),Y=.209+.298*Q+.021*U+.044*Ht(U*Lr*1.54),he=X*(Y+(.611-Y)*b),Me=s-.083-1.397*U+.016*Zn(hp*b)*U-.024*Ht(Lr*b),be=-.009+.046*V*(1-.65*Q)+.012*Ht(U*7)+U**6*.077;O.setXYZ(I,he,Me,be);let fe=v===1||v===3||E===ve-1?9851452:Math.abs(U-.603)<.019?7815470:16375739;S.set(fe).multiplyScalar((.73+.24*V)*(.86+.14*Ht(U*11))),M.push(S.r,S.g,S.b)}ue.setAttribute("color",new We(M,3)),ue.computeVertexNormals();let z=new xt({side:ht,vertexColors:!0});Te(n,ue,z),se.push({s:X,p:O,base:O.array.slice(),cols:ce+1,rows:ve})}me(-1),me(1);let de=new dn(1,1,24,24),$=[];for(let X=0;X<=24;X++)for(let ce=0;ce<=24;ce++){let ve=ce/24,ue=X/24,O=-.111+ve*.44+.014*Ht(Lr*ue),M=.062+Pc(.325,ue*.975)+.013*Ht(ve*22)*ue,z=o+.055-Lc(0,ue-.334)*.526+.011*Zn(ve*18+ue*3)-.033*ue*Ht(Lr*ve);de.attributes.position.setXYZ(X*25+ce,O,z,M);let E=S.set(X===20||X===22||ce===2?8602406:14271128).multiplyScalar(.82+.18*Zn(ve*24));$.push(E.r,E.g,E.b)}de.setAttribute("color",new We($,3)),de.computeVertexNormals(),Te(n,de,new xt({side:ht,vertexColors:!0}));let B=new Nt;n.add(B);let W=new xt({color:11893054});Te(B,new Cn(.107,.009,6,37),W);let ae=new xt({color:16047553,side:ht});if(typeof document<"u"){let ve=function(ue,O,M){ce.strokeStyle=M,ce.lineWidth=2.2,ce.beginPath();for(let z of[-1,1])ce.moveTo(ue*5-2,O*5-2*z),ce.lineTo(ue*5+2,O*5+2*z);ce.stroke()},X=document.createElement("canvas");X.width=X.height=160;let ce=X.getContext("2d");ce.fillStyle="#fffbf6",ce.fillRect(0,0,160,160),ce.fillStyle="#64351b1a";for(let ue=0;ue<160;ue+=2)ce.fillRect(0,ue,160,1),ce.fillRect(ue,0,1,160);ce.translate(79,74),ce.lineCap="round";for(let ue=0;ue<13;ue++)ve(2-Math.floor(ue*.415),8-ue,"#446038");for(let ue=0;ue<5;ue++)ve(ue+1,3-ue,"#495f41"),ve(-ue-1,4-ue,"#708348"),ve(ue+1,2-ue,"#738e52"),ve(-ue-1,3-ue,"#425d31");for(let ue=-4;ue<=4;ue++)for(let O=-4;O<=4;O++){let M=up(O,ue);M<=3.5+Zn(5*Math.atan2(O,ue))*.79&&ve(O-3,ue-5,M<1.6?"#e4b54a":M<2.8?"#d54932":"#93251c")}ae.map=new En(X),ae.map.colorSpace=kt}Te(B,new Bo(.107,36),ae);let J=new it,ie=new We(new Float32Array(24),3);J.setAttribute("position",ie);let oe=new No(J,new Gs({color:10240818}));oe.frustumCulled=!1,n.add(oe);let F=Jn(),T=Jn(),Z=Jn(),te=0,re=0,ee=-.02;function Se(X,ce,ve,ue={}){let O=up(qn.x-ce,qn.d-ve);if(ce<qn.x-1.2){n.visible=!1;return}if(n.visible=!0,c.root.visible=B.visible=oe.visible=O<=21,O>21)return;let M=Pc(.14,Lc(0,X-ee));ee=X;let z=Dc(ue.silvia||0);te+=(z-te)*(1-Math.exp(-M*29)),re+=(Dc(z*3)-re)*(1-Math.exp(-M*(z>re?5:1.4)));let E=Ic(.52-.63*Zn(X*2.165+.59*Ht(.43*X))),b=(1-(.5+.5*Ht(.479*X+.12))**3)*(1-re*.83),I=Ic(1-O/5)*Ic(.15+.85*Ht(.58*X+1.05))*Lc(-.38,Pc(.38,Math.atan2(ve-qn.d,ce-qn.x)));c.pose(X,{talk:te,smile:.055+.165*re,pitch:-.167+.38*b-.075*re+.023*Ht(1.7*X),tilt:.046*Ht(.88*X)-.047,yaw:-.102+.092*Ht(.86*X)+I,lean:.114+.063*b+.01*Ht(X*1.9),twist:-.022+.039*Ht(.9*X),sway:.012*Ht(.67*X),armL:[-.405+.034*Ht(1.18*X),-.21,.034],elbowL:1.32+.061*Zn(1.22*X),armR:[-.446-.078*E,.402-.36*E,-.074-.102*E],elbowR:1.34+.515*E}),c.leftHand.getWorldPosition(T),n.worldToLocal(T),c.rightHand.getWorldPosition(F),n.worldToLocal(F),B.position.copy(T),B.position.x-=.081,B.rotation.set(-1.164,.13,-.11+.081*Zn(1.22*X)),Z.set(-.024,.033,.003).applyQuaternion(B.quaternion).add(B.position);for(let V=0;V<8;V++){let Q=V/7;ie.setXYZ(V,F.x*(1-Q)+Z.x*Q,F.y*(1-Q)+Z.y*Q-.011*Ht(Lr*Q),F.z*(1-Q)+Z.z*Q)}ie.needsUpdate=!0;for(let{s:V,p:Q,base:Y,cols:he,rows:Me}of se){for(let be=Math.floor(Me*.61);be<=Me;be++){let fe=be/Me,Le=(fe-.61)**2,j=Le*(.31+.233*Ht(X*2.23+fe*6+V)+.104*Ht(3.43*X+fe*7));for(let ye=0;ye<he;ye++){let Re=be*he+ye;Q.setX(Re,Y[Re*3]+.025*Ht(X*1.69+V)*j),Q.setZ(Re,Y[Re*3+2]+j*(1-ye*.52/he))}}Q.needsUpdate=!0}}return Se(0,0,0,{}),{x:qn.x,d:qn.d,y:1.91,update:Se}}var Uc={a1:{line:"Guarda come le sta bene quel nastro.",duration:2.431,env:"046fff95ea3bffcbe716e99ddfd516fceecca550258642000"},a2:{line:"Me lo ricordo. Te lo legavo io.",duration:2.53,env:"07fefffad13bffb62ca1000004dedecd6dfa7ddbca666421000"},a3:{line:"Ti ricordi la prima volta che siamo andate al ballo?",duration:3.268,env:"02bfcf06ff86ecf817fffc5aedb409705a66adffdee9eda18ba67dcb9766630000"},a4:{line:"Non ha fatto in tempo a far buio, e gi\xE0 li chiamano.",duration:3.159,env:"06effd29f709efd2cffb4f922ec845deedbb811fb4aefcc823dedcaa98740000"},b1:{line:"Ne avevo uno anch\u2019io. Azzurro.",duration:2.681,env:"038ee9ff9cfc9da6123bfd7000000000004dfa543ef75fc2000000"},b2:{line:"E io ti dicevo, \xABPi\xF9 stretto, che devo ballare!\xBB",duration:3.792,env:"01cefff17bfa6bfdbca400000003fe624ee701995100000000af9afcec8ffffeb88786100000"},b3:{line:"Ho ancora le scarpe. Non mi entrano pi\xF9.",duration:3.114,env:"03bda73afffee8420499720058200000000003cfefffb5cfceb148fa4100000"},b4:{line:"Anche noi facevamo finta di non sentire.",duration:3.101,env:"04fd74dea987863000bf87ecffa9a517fb5ffeeded777fea23aab9b94100000"},c0:{line:"Tocca a te!",duration:1.049,env:"009fe24fec38fda864000"},c1:{line:"Non vale! Non mi hai preso!",duration:2.174,env:"0aeee6caa9a974310008ffffffed909ceda389752000"},c2:{line:"Uno, due... tre!",duration:1.698,env:"08ffffe89edfdca74000007deedcbcb100"},c3:{line:"Aspettami!",duration:1.146,env:"02e932efa06fdffca884000"},c4:{line:"Da capo!",duration:.805,env:"02fb3ffa088200000"},silvia0:{line:"",duration:13.869,env:"000000000cfeffffdffffffdfededccaa8998756665876554322100000006ceffec7bfdc785efffc765c9c989aaaaa877687876655432111100000000014addba85bfffffffdffffedceffffdb732558a8986543211000008ffdba66568ffffffb8efeeda75acbbabeeeebac88764432221000000000000000000000000000000000000000000000000000"},silvia1:{line:"",duration:14.046,env:"000000019ffffffffdcc99765334cfffffffceebb685633211100001aefa8638edcddcdcb998998644cffeb855dcbaaba97865655543210110000000000000006cddb76ffffffffeffffd889a876778865555436543332220000012ffdca64dffffffeebbdec98797a99aabba9645542210010000000000000000000000000000000000000000000000000000"},y1:{line:"Fallo un po\u2019 pi\xF9 lungo. Domani me lo metto fra i capelli.",duration:3.063,env:"001fcbefc2f804dcbfffa8840003ddfdfffcbacc05a15bb2680ac975431000"},y2:{line:"Aspetta! Manca un fiore da questa parte.",duration:2.29,env:"07d44cfb0aeffdfbbefa12efefaa1f91971bda41654000"}};var{cos:vx,sin:dp,hypot:Ji,min:ma,max:Rh,exp:fy,abs:dy}=Math,Nc=i=>ma(1,Rh(0,i)),Ch=i=>Nc(i)**2*(3-2*Nc(i)),yx=[[[.27,"Filo di lino,"],[2.75,"non ti spezzare."],[5.92,"C\u2019\xE8 ancora luce,"],[8.65,"lasciami cantare."],[11.55,""]],[[.23,"Vola, vola,"],[2.55,"lontano, lontano."],[6.15,"La sera scende"],[8.84,"sopra la mia mano."],[11.82,""]]],pp=[["a1","b1","a2","b2"],["a3","b3"],["a4","b4"]];function mp(i,e,t){let n=new Nt,r=new Nt;i.add(n,r);let s=rp(n,e,t),o=cp(n,e,t),a=fp(r,e,t),l={elderA:[-6.65,-23.859],elderB:[-5.73,-23.855],youth:[7.62,-20.79],silvia:[a.x,a.d]},c={elderA:0,elderB:0,youth:0,child0:0,child1:0,child2:0,silvia:0},d={},u={},p={},f=[],g=[],y=[],m=0,h=0,w=0,A=null,x=0,S=0,C="",D=0,G=0,R=0,_=0,P=0,N=.65,q=0,H=0,K=0,L=[],le=null,ne=0,_e=(J,ie)=>{let{env:oe}=Uc[J];return oe?.length?parseInt(oe[Math.floor(ie*20)]||"0",16)/15:Nc(.48+.42*dp(ie*25))};function xe(J){if(u[J]||!A?.ctx)return;u[J]=!0;let ie="voci/"+J+".mp3";fetch(ie).then(oe=>{if(!oe.ok)throw Error(J);return oe.arrayBuffer()}).then(oe=>A.ctx.decodeAudioData(oe)).then(oe=>d[J]=oe).catch(()=>{d[J]=null})}function Te(J){if(l[J])return l[J];let ie=s.children[+J.slice(-1)].position;return[ie.x,-ie.z]}function se(J,ie){return .86*(vx(w)*(J-m)-dp(w)*(ie-h))/Rh(1.7,Ji(J-m,ie-h))}function me(J,ie){return Ch(1-(J-1.6)/(ie-1.6))/(1+.018*J*J)}function de(J,ie,oe,F,T){xe(ie);let Z=d[ie],te=A?.ctx;if(Z===void 0&&te&&x-(u["wait"+ie]??=x)<2.5)return!1;let re=p[J]={key:ie,actor:oe,time:x,dur:Uc[ie].duration,radius:F,volume:T,tick:x,offset:0},[ee,Se]=Te(oe),X=T*me(Ji(ee-m,Se-h),F);if(Z&&te?.state==="running"&&te.createStereoPanner){let ce=te.createBufferSource(),ve=te.createGain(),ue=te.createStereoPanner(),O=te.createBiquadFilter();O.type="lowpass",O.frequency.value=6700,O.Q.value=-.3,ce.buffer=Z,ce.connect(O),O.connect(ue),ue.connect(ve),ve.connect(A.world),ve.gain.value=X,ue.pan.value=se(ee,Se),ce.start(),Object.assign(re,{src:ce,g:ve,pan:ue,lp:O,begin:te.currentTime})}else A?.media&&(re.media=A.media(ie,X));return!0}function $(J){let ie=p[J];if(ie){if(ie.src){let oe=ie.g.context.currentTime;ie.g.gain.setTargetAtTime(0,oe,.045);try{ie.src.stop(oe+.23)}catch{}}ie.media&&A.release(ie.media),delete p[J]}}function B(J){let ie=x-J.time;if(J.media){if(J.media.ended)return J.dur;if(J.media.currentTime>J.offset+.015&&(J.offset=J.media.currentTime,J.tick=x),x-J.tick<.81&&J.offset>.001)return J.offset}if(!J.src||J.noDevice)return ie;let oe=A.ctx.currentTime-J.begin;if(oe>J.offset+.015&&(J.offset=oe,J.tick=x),x-J.tick>1.3){J.noDevice=!0;try{J.src.stop()}catch{}return ie}return oe}function W(J){let ie=p[J];if(!ie)return null;let[oe,F]=Te(ie.actor),T=Ji(oe-m,F-h),Z=B(ie);if(Z>=ie.dur||T>ie.radius+2)return $(J),null;let te=J==="song",re=J==="kids",ee=me(T,ie.radius);if(re&&(p.women||p.young)&&(ee*=.21),re&&p.song&&(ee*=.29),ie.src){let Se=A.ctx.currentTime;ie.pan.pan.setTargetAtTime(se(oe,F),Se,.08),ie.g.gain.setTargetAtTime(ie.volume*ee,Se,.061),ie.lp.frequency.setTargetAtTime(Rh(1350,8900-543*T),Se,.09)}if(ie.media&&(ie.media.volume=Nc(ie.volume*ee)),c[ie.actor]=_e(ie.key,Z),ee<(te?.087:re?.075:.12))return null;if(te){let Se="";for(let[X,ce]of yx[+ie.key.slice(-1)])Z>=X&&(Se=ce);return Se?["Silvia",Se]:null}return[re?"In piazza":J==="young"?"I preparativi":ie.actor==="elderA"?"Rosa":"Agnese",Uc[ie.key].line]}function ae(J,ie,oe,F,T,Z,te,re=!1){m=ie,h=oe,w=F,A=T;let ee=performance.now()*.001;te>0&&(x+=S?ma(.55,ee-S):0),S=ee,n.visible=Z&&Ji(m,h+17)<(t?34:49),r.visible=Z&&Ji(m-a.x,h-a.d)<(t?25:38);let Se=Ji(m-a.x,h-a.d),X=Ji(m+6.23,h+23.78),ce=Ji(m-7.5,h+20.4),ve=Ji(m,h+16.8),ue=!Z||re?"":Se<9.5&&m>-3.64&&m<4.2?"song":X<5.64&&h>-24.68?"women":ce<5.16&&m<9.95?"young":ve<11.7?"kids":"";if(ue!==C&&(ue==="song"&&!p.song&&(K=ma(K,x+.65)),ue==="women"&&!p.women&&!L.length&&(q=ma(q,x+.73)),ue==="young"&&!p.young&&(H=ma(H,x+.8)),D=x,C=ue),!Z||re){for(let b of Object.keys(p))$(b);L=[],le=null;for(let b in c)c[b]=0;return Z&&(n.visible&&(s.update(J,m,h,c),o.update(J,m,h,c)),r.visible&&a.update(J,m,h,c)),null}if(ve<21)for(let b of["c0","c1","c2","c3","c4"])xe(b);if(X<11)for(let b of pp[R%3])xe(b);ce<12&&xe("y"+(1+_%2)),Se<16&&xe("silvia"+G%2);for(let b in c)c[b]=0;let O=W("women")||null,M=W("song"),z=W("young"),E=W("kids"),v=O||M||z||E;if(ue==="song"&&!p.song&&x>=K&&x-D>.14&&de("song","silvia"+G%2,"silvia",13.4,1.08)&&(G++,K=x+p.song.dur+(G%2?3.5:15)),ue==="women"&&!p.women&&x>=q&&x-D>.34){L.length||(L=pp[R%3].slice());let b=L[0];de("women",b,b[0]==="a"?"elderA":"elderB",8.4,.95)&&(L.shift(),q=x+p.women.dur+(L.length?b[0]==="a"?.44:.89:6.41),L.length||R++)}else X>10&&L.length&&(L=[],R++,q=x+1);if(ue==="young"&&!p.young&&x>=H&&x-D>.33&&de("young","y"+(1+_%2),"youth",8.4,.91)&&(_++,H=x+p.young.dur+(_%2?8.23:21.75)),n.visible){s.update(J,m,h,c),o.update(J,m,h,c);for(let b=0;b<s.children.length;b++){let U=s.children[b],I=U.userData,[V,Q]=Te("child"+b),Y=Ji(V-m,Q-h);if(f[b]!==void 0&&f[b]!==I.step&&Y<12){let he=(b===2?.32:.18)*Ch(1-Y/12)/(1+.05*Y*Y);A?.fx("passo"+(I.step+b)%4,he,se(V,Q),1.22+.047*b+Math.random()*.08,5800)}b===2&&y[b]!==void 0&&I.jump!==y[b]&&Y<8&&(A?.fx("passo3",.2*Ch(1-Y/8),se(V,Q),2.6,7900),ue==="kids"&&Y<5&&!p.kids&&x-ne>17&&(ne=x,N=x+.25,le="c2")),I.tag!==g[b]&&g[b]!==void 0&&ue==="kids"&&x>N-1.1&&!p.kids&&(N=x,le="c0"),f[b]=I.step,g[b]=I.tag,y[b]=I.jump}if(ue==="kids"&&!p.kids&&x>=N&&x-D>.18){let b=["c0","c1","c3","c2","c4","c3","c0","c1","c4","c2"],U=le||b[P%b.length],I={c0:0,c1:1,c2:2,c3:0,c4:2}[U];de("kids",U,"child"+I,14.4,1.04)&&(le||P++,le=U==="c0"&&b[P%b.length]!=="c1"?"c1":null,N=x+p.kids.dur+(U==="c0"?.64:4+Math.random()*4.7))}}return r.visible&&a.update(J,m,h,c),v}return{update:ae,blocks:o.blocks}}function gp(i,e){let{box:t,cyl:n,rod:r,ring:s,block:o,wood:a,linen:l,metal:c}=i,d=Math.PI,u=[-1,1],p=14721386,f=16768939,g=9855811,y=4800052,m=12948297,h=15849647,w=10761766,A=2704982,x=14721096,S=7372892,C=[w,A,x,h,S];function D(R,_,P,N=.012){n(c,y,R,_,P,N,N,.026,0,d/2)}function G(R,_,P,N,q){n(a,f,R,_+.5*N,P,.028,.028,N),n(l,q,R,_+.51*N,P,.056,.056,N*.74);for(let H of[.11,.89])n(a,p,R,_+H*N,P,.062,.062,.019)}if(e===3){o(-2.31,-.26,3.52,5.7);for(let _ of u){let P=-1.3+_*.912;for(let N of[3.78,5.55]){t(a,p,P,1.03,N,.119,2.06,.137),t(a,g,P,.09,N,.151,.18,.165),t(a,f,P,2.018,N,.145,.045,.16);for(let q of[.26,.936,1.936])D(P,q,N-.071,.016)}for(let N of[.25,.936,1.91])t(a,N===.936?f:p,P,N,4.68,.109,.11,2.03);for(let N of[4.07,5.26])r(a,p,P,.28,N,P,.73,N<5?3.78:5.55,.04);t(a,g,P,1.3,4.06,.065,1.19,.056,0,0,-.067),t(a,p,-1.3+_*.245,.186,4.43,.094,.04,1.65,0,0,.119),r(l,h,-1.3+_*.245,.18,4.475,-1.3+_*.245,.716,4.475,.012)}for(let _ of[3.78,5.55])for(let P of[.263,1.918])t(a,p,-1.3,P,_,1.98,.096,.088);for(let[_,P]of[[3.75,.854],[5.55,.831],[4.475,1.824]]){r(a,f,-1.3-1.061,P,_,-1.3+1.061,P,_,.078);for(let N of u)r(a,g,-1.3+N*.969,P,_,-1.3+N*1.013,P,_,.115),r(c,y,-1.3+N*1.063,P,_,-1.3+N*1.078,P,_,.045);_===5.55&&r(l,h,-1.3-.705,P,_,-1.3+.705,P,_,.117)}for(let _=0;_<12;_++)t(c,y,-1.3+1,.854,3.75,.037,.032,.247,0,0,_*d/12);r(a,p,-1.3+1.02,.854,3.75,-1.3+1.02,.615,3.6,.022);for(let _ of u){let P=4.475+_*.086,N=.96+_*.072;for(let q of u)r(l,h,-1.3+q*.735,1.815,4.475,-1.3+q*.735,N+.23,P,.008),t(a,f,-1.3,N+.23*q,P,1.57,.037,.04);for(let q=0;q<26;q++)t(l,h,-1.3-.68+q*.0544,N,P,.006,.427,.007)}for(let _ of[.803,1.114])t(a,p,-1.3,_,4.034,1.829,.061,.074);for(let _=0;_<61;_++){let P=-1.99+_*.023;t(a,f,P,.954,4.034,.006,.278,.013);let N=_%2?.897:1.022,q=_%12<2?A:_%12===3?w:h;for(let H of u){let K=H<0?3.942:5.55,L=(H<0?.937:.954)-N,le=K-4.475;t(l,q,P,N+L/2,4.475+le/2,.011,.005,Math.hypot(le,L),0,0,Math.atan(L/le))}}t(l,h,-1.3,.938,3.843,1.402,.013,.243),t(l,h,-1.3,.653,3.656,1.402,.414,.022),r(l,h,-1.3-.7,.854,3.75,-1.3+.7,.854,3.75,.094);for(let[_,P,N]of[[.476,A,.025],[.511,w,.012],[.55,w,.028],[.611,A,.066],[.667,x,.009],[.697,A,.015],[.769,w,.013]])t(l,P,-1.3,_,3.642,1.4,N,.006);for(let _=0;_<19;_++)t(l,h,-1.3-.648+_*.072,.61,3.637,.025,.025,.005,.785);for(let _=0;_<38;_++)t(l,h,-1.3-.677+_*.0365,.421,3.655,.015,.059+.01*Math.sin(_),.013,.055*Math.sin(_));o(-2.03,-.99,3.025,3.39),t(a,p,-1.51,.447,3.208,1.045,.073,.337);for(let _ of u)t(a,f,-1.51+_*.389,.21,3.208,.071,.424,.276,.108*_),r(a,g,-1.99,.165,3.208,-1.03,.165,3.208,.032);o(1.795,3.43,3.03,3.94),t(a,p,2.54,.434,3.47,1.37,.107,.326);for(let _ of u){for(let P of u)r(a,p,2.54+_*.524,.45,3.47+P*.104,2.54+_*.61,.018,3.47+P*.275,.035);r(a,p,2.749,.435,3.47+_*.113,2.749,1.124,3.47+_*.113,.033)}for(let _ of[.456,.482])s(a,p,2.749,1.03,3.47,_,.019);n(a,g,2.749,1.03,3.47,.081,.081,.328,0,d/2);for(let _=0;_<14;_++){let P=Math.cos(_*d/7),N=Math.sin(_*d/7);r(a,p,2.749,1.03,3.47,2.749+P*.457,1.03+N*.457,3.47,.013),r(a,f,2.749+P*.21,1.03+N*.21,3.47,2.749+P*.29,1.03+N*.29,3.47,.021)}r(a,p,2.002,.462,3.47,2.002,1.786,3.47,.024),r(c,y,2.002,1.101,3.31,2.002,1.101,3.61,.022),n(l,w,2.002,1.101,3.47,.065,.065,.166,0,d/2);for(let _ of u)r(l,h,2.002,1.101+_*.059,3.47,2.494,1.03+_*.392,3.47,.006);n(l,h,2.002,1.526,3.47,.132,.053,.305),n(l,h,2.002,1.747,3.47,.022,.132,.139),n(l,w,2.002,1.49,3.47,.106,.093,.041),G(2.178,.486,3.402,.218,S),o(2.026,3.78,5.12,5.917),t(a,g,2.9,.326,5.52,1.735,.631,.777),t(a,p,2.9,.68,5.52,1.79,.089,.824);for(let _ of u)t(c,y,2.9+_*.593,.376,5.119,.063,.68,.027);t(c,m,2.9,.555,5.113,.13,.17,.034);for(let _=0;_<4;_++)t(l,C[_],3.285,.767+_*.086,5.48,.757,.086,.528,0,.063*Math.sin(_)),G(2.265+.149*_,.725,5.36+.087*(_%2),.16+.033*_,C[4-_])}else if(e===2){o(-2.785,.152,3.788,4.877);let R=-1.306;for(let _ of u){for(let P of u)t(a,p,R+1.091*_,.411,4.425+P*.302,.148,.822,.136),t(a,g,R+1.091*_,.047,4.425+P*.302,.163,.094,.149);t(a,p,R,.283,4.425+_*.302,2.463,.134,.086),t(a,f,R+1.091*_,.264,4.425,.102,.122,.779);for(let P of[.253,.307])D(R+1.091*_,P,4.052)}for(let _=0;_<4;_++)t(a,_===0?f:16369545,R,.866,4.104+_*.218,2.866,.138,.215);for(let _=0;_<10;_++)t(a,4993312,R-.95+.214*_,.936,4.083,.034,.005,.035);t(a,g,-.422,.772,3.883,.637,.228,.085);for(let _ of u)r(c,y,-.422+.21*_,.76,3.823,-.422+.21*_,.76,4.422,.021);n(a,p,-.422,.778,3.878,.07,.07,.355,0,d/2),r(a,f,-.486,.567,3.754,-.353,1.005,3.754,.017);for(let _ of u)r(a,g,-.422+_*.063,.778+_*.21,3.754,-.422+_*.07,.778+_*.233,3.754,.034);t(a,f,-1.244,.966,4.432,1.888,.06,.289,0,.024),t(a,g,-1.482,1.042,4.428,.363,.095,.087),t(c,y,-1.488,1.114,4.428,.024,.193,.079,.514),r(a,p,-1.37,1.053,4.428,-1.329,1.169,4.428,.023),r(a,p,-2.583,.962,4.135,-2.214,.962,4.376,.023),r(a,f,-2.264,1.003,4.244,-2.39,1.003,4.42,.068);for(let _=0;_<3;_++){let P=-.597+_*.129;r(a,p,P,.962,4.152,P,.962,4.281,.021),r(c,m,P,.962,4.254,P,.962,4.28,.022),t(c,y,P,.951,4.354,.019+_*.007,.013,.155)}for(let _=0;_<9;_++)s(l,14394721,-1.959+_*.112,.957,4.156+.044*Math.cos(_*4),.019,.004,_*.34);o(-3,-.743,5.605,5.879);for(let _=0;_<6;_++)t(a,_%2?p:f,-1.817,.095+.146*_,5.713,2.245,.142,.234);for(let _=0;_<6;_++)n(a,g,-2.801+.36*_,.095+.146*_,5.59,.018,.018,.01,0,d/2);t(a,p,-1.78,1.163,5.77,1.64,.058,.057),t(c,10065813,-1.78,.957,5.77,1.494,.104,.011);for(let _=0;_<36;_++)t(c,10065813,-2.45+.038*_,.912,5.77,.025,.025,.009,.781);for(let _ of u)t(a,g,-1.78+.692*_,1.189,5.77,.048,.559,.056,.065*_);r(l,h,-2.457,1.387,5.77,-1.103,1.387,5.77,.008),t(a,f,-1.774,1.332,5.77,.038,.281,.024,-.487),o(1.818,3.374,2.315,5.743);for(let _ of[3.039,4.99]){t(a,p,2.6,.726,_,1.41,.116,.116);for(let P of u){for(let N of u)r(a,f,2.6+P*.491,.711,_+N*.037,2.6+P*.522,.015,_+N*.288,.047);t(a,g,2.6+P*.484,.277,_,.073,.066,.48)}}for(let _=0;_<5;_++)t(a,_%2===0?f:p,2.342+_%2*.338,.813+Math.floor(_*.5)*.058,4+.054*Math.sin(_),.321,.058,3.273,0,.009*_);o(-3.99,-3.405,1.9,4.194);for(let _=0;_<8;_++){let P=1.867+.804*Math.abs(Math.sin(_*4.2));t(a,_%3?p:f,-3.72,.49*P,2.05+_*.276,.06,P,.243,.43/P)}}}var xp=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],Dr=Math.PI*.5,xn=[-1,1],{abs:Ih,min:Ph,max:ga,cos:xa,sin:ps,exp:co,hypot:bx}=Math,Mx=(i,e,t)=>new pe(i,e,-t);function _p(i,e,t){let n=new Nt;n.name="Interni",n.visible=!1,i.add(n);let r=[];return function(o){if(n.visible=o>=0,!(o<0)){r[o]||(r[o]=Sx(o,n,e,t));for(let a of r)a&&(a.room.visible=a===r[o]);return r[o]}}}function Sx(i,e,t,n){let r=new Nt;r.name=xp[i],e.add(r);let s=[],o=new Map,a=9821+i,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=M=>M[Math.floor(l()*M.length)];function d(M,z,E=1,v={}){let b={vertexColors:!0,...v};if(M){let I=V=>{let Q=t("town"+M+V+".webp");return Q.wrapS=Q.wrapT=hn,Q.anisotropy=n?1:4,Q.needsUpdate=!0,Q};b.map=I(""),n||(b.normalMap=I("N"),b.normalMap.colorSpace=Rn,b.normalScale=new Ke(.48,.48))}let U=n?new xt(b):new cn({roughness:.84,...b});return U.size=z,U.gain=E,o.set(U,{position:[],normal:[],color:[],uv:[],index:[]}),U}let u=d("Wood",1.48,1.9),p=d("Stone",1.52,3.1),f=d("Stucco",3.3,1.34),g=d(null,0,1),y=d(null,0,.92,{side:ht}),m=d(null,0,1,n?{}:{roughness:.32,metalness:.23}),h=d(null,0,1,{emissive:16746540,emissiveIntensity:3}),w=8738101,A=14194776,x=13404224,S=2629658,C=16770993,D=new tn,G=new pe,R=new pe,_=new ln,P=new ln,N=new fn;function q(M,z,E,v,b,U,I=1,V=1,Q=1,Y=0,he=0,Me=0,be=null){let fe=o.get(M),Le=fe.position.length/3,j=new Ve(z).multiplyScalar(M.gain),ye=U.attributes.position,Re=U.attributes.normal,Ue=l(),Pe=l();be?_.copy(be):_.setFromEuler(N.set(Me,he,Y,"YXZ"));for(let we=0;we<ye.count;we++){if(G.fromBufferAttribute(ye,we),G.x*=I,G.y*=V,G.z*=Q,R.fromBufferAttribute(Re,we),M.size){let Ye=Ih(R.y)>.7,Qe=Ih(R.x)>.7?G.z:G.x,Ze=Ye?G.z:G.y;M===u&&I>V&&I>Q&&([Qe,Ze]=[Ze,Qe]),fe.uv.push(Ue+Qe/M.size,Pe+Ze/M.size)}else fe.uv.push(0,0);G.applyQuaternion(_),R.applyQuaternion(_);let Ne=G.x+E,De=G.y+v,Oe=b-G.z;fe.position.push(Ne,De,-Oe),fe.normal.push(R.x,R.y,R.z);let Ge=Ph(4-Ih(Ne),Oe,7-Oe),st=M===f||M===u?.86:1,at=(1-.36*co(-ga(0,De)*5))*(1-.3*co(-ga(0,3.55-De)*3))*(1-.27*co(-ga(Ge,0)*2.7)),wt=.51+.55*co(-.22*((Ne-1)**2+(Oe-6.8)**2))+.3*co(-.28*((Ne-3.9)**2+(Oe-3.1)**2)),ut=at*st*wt*(R.y<-.5?.74:1.19);fe.color.push(j.r*ut,j.g*ut,j.b*ut)}if(U.index)for(let we of U.index.array)fe.index.push(we+Le);else for(let we=0;we<ye.count;we++)fe.index.push(Le+we)}let H=(M,z,E,v,b,U,I,V,Q,Y,he)=>q(M,z,E,v,b,D,U,I,V,Q,Y,he),K=(M,z,E,v,b,U,I,V,Q=0,Y=0)=>q(M,z,E,v,b,new Wt(U,I,V,n?10:16),1,1,1,Q,0,Y),L=(M,z,E,v,b,U,I,V=0,Q=0)=>q(M,z,E,v,b,new Cn(U,I,n?4:6,n?16:26),1,1,1,0,V,Q),le=new pe(0,1,0),ne=(M,z,E,v,b,U,I,V,Q)=>{let Y=Mx(U-E,I-v,V-b),he=Y.length();q(M,z,(E+U)*.5,(v+I)*.5,(b+V)*.5,new Wt(Q,Q,he,n?6:10),1,1,1,0,0,0,P.setFromUnitVectors(le,Y.normalize()))},_e=(M,z,E,v,b,U,I=U,V=U)=>q(M,z,E,v,b,new Hn(1,n?9:16,n?6:10),U,I,V),xe=(...M)=>s.push(M),Te=(M,z,E,v,b,U)=>{let I=new Go(v,b,U,1.7);return I.position.set(M,z,-E),r.add(I),I},se=(M,z,E,v,b,U)=>H(u,w,M,z,E,v,b,U),me=[15521446,16769214,15518624,10342586][i],de=(M,z,E,v,b,U)=>H(f,me,M,z,E,v,b,U);H(u,12355677,0,3.62,3.5,8.2,.14,7.25);for(let M=0;M<8;M++){let z=M*.95+.17;se(0,3.435,z,8,.24,.145);for(let E of xn)se(E*3.8,3.26,z,.42,.111,.175),se(E*3.91,3.17,z,.26,.08,.15)}for(let M=0;M<4;M++){let z=M*1.75+.875,E=-3+M*2;for(let v=0;v<2;v++)de(E,.89+v*1.78,-.09,2,1.78,.18),de(-4.09,.89+v*1.78,z,.18,1.78,1.75)}for(let M of[0,1]){let z=(E,v,b,U,I,V,Q,Y)=>M?H(E,v,4+I,U,3.2-b,Y,Q,V):H(E,v,b+1,U,7+I,V,Q,Y);for(let E of xn){let v=M?E>0?2.35:2.95:E>0?2.15:4.15;for(let b=0;b<2;b++)z(f,me,E*(.85+v/2),.89+b*1.78,.1,v,1.78,.2)}z(f,me,0,.455,.1,1.7,.91,.2),z(f,me,0,3.27,.1,1.7,.58,.2),z(p,16769972,0,.907,-.055,2,.105,.39),z(u,w,0,3.016,-.026,1.96,.127,.15);for(let E of xn)z(u,A,.827*E,1.94,-.008,.112,2.06,.13),z(u,A,0,1.956+E*.98,.011,1.595,.08,.09),z(u,16763282,E*.414,1.93,.044,.023,1.925,.04);z(u,w,0,1.961,.013,.055,2,.095);for(let E=0;E<3;E++)z(u,A,0,1.48+E*.48,.045,1.58,.035,.048)}if(i===0||i===3){ne(m,x,-.21,3.081,6.766,2.21,3.081,6.766,.023);for(let M of xn){_e(m,x,1+M*1.21,3.081,6.766,.046);let z=new dn(1,1,31,23),E=z.attributes.position;for(let v=0;v<E.count;v++){let b=E.getX(v),U=E.getY(v)+.5,I=xa(26*b),V=1-co(-31*(U-.38)**2);E.setXYZ(v,1+M*(.926+b*(.135+.317*V)-.076*V),.279+U*2.788+.039*I*(1-U)**7,-6.752+(.03+.042*V)*I+.055*ps(6*U))}z.computeVertexNormals(),q(y,i===0?10367009:15782290,0,0,0,z),L(m,x,1+M*.925,1.34,6.715,.112,.016,0,Dr),ne(m,x,1+M*1.014,1.36,6.662,1+M*1.096,1.106,6.641,.007),K(m,x,1+M*1.096,1.049,6.641,.013,.037,.122)}}let $=new it,B=[];for(let M=0;M<(n?380:750);M++){let z=l()*2;B.push(.22+l()*1.565-1.62*z,.985+l()*1.911-z,-7+z*2.147)}$.setAttribute("position",new We(B,3));let W=new yn({transparent:!0,depthWrite:!1,blending:Ar,uniforms:{t:{value:0}},vertexShader:`
 uniform float t;varying float a;
 void main(){vec3 p=position;p.x+=.05*sin(.77*t+p.z*6.);p.y+=.08*sin(.37*t+p.x*7.);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(4./(-mv.z),.85,2.6);a=.37*abs(sin(t+position.y*3.))*smoothstep(.5,2.,-mv.z);}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.78,.44,a*(1.-smoothstep(.03,.5,length(gl_PointCoord-.5))));}"}),ae=new Yr($,W);ae.onBeforeRender=()=>W.uniforms.t.value=performance.now()*.001,r.add(ae),Te(1,2.14,6.58,16768689,6.7,6.1),Te(3.63,2.25,3.2,16772820,5.65,6.2);let J=new nt(new Hn(25,32,16),new yn({side:bn,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float a=atan(d.x,-d.z);
  float h=d.y+.061*sin(10.*a)+.026*sin(19.*a);
  vec3 c=mix(vec3(3.4,2.84,2.22),vec3(1.24,1.86,2.39),smoothstep(0.,.3,d.y));
  c=mix(vec3(.94,.84,.50),c,smoothstep(-.074,-.066,h));
  c=mix(vec3(.44,.46,.232),c,smoothstep(-.09,-.08,h+.064*cos(a*13.)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));J.position.set(0,1.5,-3.5),r.add(J);let ie=new Nt;r.add(ie);let oe=(M,z,E,v,b,U,I)=>{let V=new ci({color:I}),Q=new nt(new ri(1,1),V);Q.position.set(M,z,-E),Q.scale.set(v,b,U),ie.add(Q)};for(let M=0;M<6;M++){let z=-6+M*2.32,E=13+l()*4;for(let v=0;v<3;v++)oe(z+l()*.7,-.25+l()*.77,E+l(),.4,1.35+l()*1.36,.38,c([8816210,10719582,7565633]))}for(let M=0;M<9;M++)oe(8+l()*4,-.25+l(),l()*14-2,.45,1.4+l()*.9,.38,7827524);for(let M of xn)H(u,w,M*3.975,.08,3.5,.06,.16,7),H(u,w,0,.08,3.5+M*3.47,8,.16,.061),H(u,A,M*.689,1.145,.083,.135,2.29,.172),H(u,w,M*.693,1.145,.184,.182,2.29,.054);let F=[10316604,14396272,12226149,8951941][i];for(let M of xn){for(let z of xn)se(3.971*M,1.75,3.5+z*3.47,.063,3.5,.062);H(u,F,M*3.975,.462,3.5,.037,.826,7),H(u,F,M*2.374,.462,.025,3.207,.826,.041);for(let z of[.171,.805,.874])H(u,z===.805?w:A,M*3.94,z,3.5,.082,.059,7),H(u,z===.805?w:A,M*2.412,z,.066,3.185,.057,.082);for(let z=0;z<8;z++)H(u,F,M*3.942,.493,.126+z*.963,.061,.632,.072);for(let z=0;z<4;z++)H(u,F,M*(1.009+z*.928),.493,.064,.071,.632,.057)}se(0,2.305,.119,1.655,.18,.207),se(0,2.41,.143,1.762,.055,.246),H(u,A,0,1.12,.048,1.24,2.24,.08);for(let M of xn)for(let z of[.57,1.661])se(M*.292,z,.095,.502,.891,.035),H(u,16038271,M*.292,z,.122,.427,.814,.038);H(m,S,.475,1.028,.154,.076,.248,.032),_e(m,x,.475,1.093,.202,.045);for(let M of[.42,1.86])H(m,S,-.443,M,.166,.368,.052,.024);function T(M,z,E){K(m,x,M,z+.017,E,.092,.074,.034),K(m,x,M,z+.106,E,.01,.031,.156),K(m,x,M,z+.197,E,.046,.031,.057),K(y,16770211,M,z+.312,E,.022,.024,.2),_e(h,16777164,M,z+.446,E,.013,.041,.013)}function Z(M,z,E,v,b){xe(M-E/2,M+E/2,z-v/2,z+v/2),H(u,A,M,b-.04,z,E,.08,v),se(M,b-.102,z,E-.059,.056,v-.06);for(let U of xn)for(let I of xn){let V=M+U*(E*.5-.119),Q=z+I*(v*.5-.11);K(u,A,V,b*.4,Q,.056,.034,b*.8),H(u,A,V,b-.18,Q,.126,.209,.126);for(let Y of[.056,b-.3,b-.238])K(u,w,V,Y,Q,.059,.062,.041)}}function te(M,z,E=0){if(Z(M,z,.45,.429,.454),E){for(let v of xn)se(M+.19*v,.717,z+.177*E,.05,.58,.04);for(let v of[.641,.83,.917])H(u,A,M,v,z+.177*E,.39,.059,.032)}}function re(M,z,E,v=.23,b=12936761){let U=[[.002,0],[.23,0],[.29,.01],[.389,.47],[.33,.66],[.175,.82],[.172,.94],[.222,.991],[.14,.991],[.11,.84],[.01,.6]].map(([I,V])=>new Ke(I*v,V*v));q(g,b,M,z,E,new sr(U,16)),L(g,b,M+v*.348,z+v*.655,E,v*.209,v*.047);for(let I of[.51,.59])L(g,C,M,z+I*v,E,(.55-.354*I)*v,.013*v,0,Dr)}function ee(M,z,E,v){H(u,A,M,E-.039,z,v,.078,.419);for(let b of xn)ne(u,w,M+b*v*.39,E-.296,z+.178,M+b*v*.39,E-.072,z-.117,.04)}function Se(M,z,E,v){let b=M===1,U=M===2;function I(V,Q,Y,he,Me,be,fe,Le){H(V,Q,z+(b?Me:Y),he,E+(b?Y:U?Me:-Me),b?Le:be,fe,b?be:Le)}xe(z-(b?0:v/2),z+(b?.47:v/2),E-(b?v/2:U?0:.47),E+(b?v/2:U?.47:0)),I(u,5519910,0,1.435,.047,v,2.87,.072);for(let V of[.115,.56,2.93])I(u,A,0,V,.25,v+.066,.071,.498);I(u,w,0,.25,.245,v,.5,.42);for(let V of xn)I(u,A,V*.236*v,.325,.472,v*.44,.316,.031),I(u,w,V*.236*v,.325,.496,v*.389,.259,.024),I(m,x,V*.09,.371,.516,.036,.039,.046),I(u,11696466,V*(v-.09)/2,1.72,.249,.09,2.421,.4),I(u,A,V*(v-.09)*.5,1.72,.461,.048,2.27,.031);for(let V=0;V<6;V++){let Q=.6+V*.386;I(u,13734738,0,Q,.247,v,.041,.391);let Y=[8204833,9980718,10252354,4339497,3695971,5910060,11969650,9648436,4209202],he=c(Y),Me=.235+l()*.089;for(let be=-v/2+.105;be<v/2-.15;){let fe=.04+l()*.073;l()<.4&&(he=c(Y),Me=.226+l()*.098);let Le=Me+.029*l(),j=.38+l()*.051;if(be+fe>=v/2-.086)break;I(y,he,be+fe/2,Q+.021+Le*.5,j-.125,fe,Le,.25);for(let ye of[.186,.866])I(m,13410393,be+fe/2,Q+.021+Le*ye,j+.003,fe*.948,.008,.008);l()>.27&&(I(y,3679776,be+fe/2,Q+.021+Le*.67,j+.002,fe*.865,.049,.007),I(m,14988381,be+fe/2,Q+.021+Le*.67,j+.007,fe*.676,.007,.006)),be+=fe+.004}}}if(i===0){for(let I=0;I<3;I++)Se(1,-4,1.06+I*2.094,2.059);Se(0,-2.667,7,1.62),Se(0,-.975,7,1.65),Se(0,2.968,7,1.68);for(let I of[-2.331,2.331])Se(2,I,0,2.26);Z(-.829,4.504,2.314,1.146,.819),te(-.91,5.371,1);for(let I of[-1.53,-.126])H(u,w,I,.637,4.032,.59,.184,.143),H(u,A,I,.64,3.946,.523,.128,.038),_e(m,x,I,.64,3.901,.035);T(-1.66,.819,4.228),Te(-1.661,1.274,4.24,16751946,.669,2.18);for(let I=0;I<4;I++){let V=.83+I*.072;H(y,C,.012,V+.031,4.284,.34,.055,.216);for(let Q of xn)H(y,[8402218,11366465,3232588,5515288][I],.012,V+.031+Q*.032,4.284,.352,.012,.232)}_e(m,3484965,-1.236,.875,4.664,.064,.068,.064),K(m,x,-1.236,.935,4.664,.041,.041,.022),ne(y,C,-1.236,.942,4.664,-1.413,1.331,4.73,.003);for(let I=0;I<19;I++){let V=I/18;ne(y,16773847,-1.301-.105*V,1.084+.23*V,4.694+.035*V,-1.308-.105*V-.03*ps(V*3.1415),1.111+.23*V,4.694+.035*V,.008)}for(let I of xn){H(y,7484196,-.848+I*.129,.849,4.67,.262,.059,.36,I*.089),H(y,C,-.848+I*.129,.876,4.67,.25,.021,.332,I*.089);for(let V=0;V<12;V++)H(y,8739896,-.848+I*.129,.889,4.57+V*.017,.139+.054*l(),.003,.003,I*.089)}let M=3,z=5.59;xe(2.584,3.416,5.174,6.006),K(u,A,M,.434,z,.086,.051,.765);for(let I of[.076,.754])K(u,w,M,I,z,.222,.272,.108);L(m,x,M,1.167,z,.431,.027,0,Dr),L(m,x,M,1.167,z,.39,.017,.335);let E=new Hn(.354,86,48),v=E.attributes.position,b=[];for(let I=0;I<v.count;I++){let V=v.getX(I)*15,Q=v.getY(I)*19,Y=v.getZ(I)*15,he=ps(V+Q*.49)+xa(Q+ps(V*2)+Y*.6)+.52*xa(3*Y+Q*1.94)+.44*ps(Y*6.09-V*4.37)+l()*.49,Me=new Ve(he>.51?15252596:he>.15?12492126:5146749);b.push(Me.r,Me.g,Me.b)}E.setAttribute("color",new We(b,3));let U=new nt(E,new xt({vertexColors:!0}));U.position.set(M,1.167,-z),U.castShadow=U.receiveShadow=!0,r.add(U);for(let I=-2;I<=2;I++)L(m,x,M,1.167+.355*ps(I*.383),z,.355*xa(I*.383),.003,0,Dr)}else if(i===1){xe(-3.48,-.45,5.863,7),H(p,13078884,-1.949,.134,6.477,3.04,.267,1.15),H(f,2365975,-1.949,.935,6.96,2.24,1.35,.105),q(f,16767916,-1.949,2.688,6.678,new Wt(.74,1.958,1.67,4).rotateY(.7854),1,1,.286);for(let v of xn){H(p,13868915,-1.949+v*1.201,.942,6.605,.314,1.427,.759);for(let b of[.395,1.498])H(p,C,-1.949+v*1.201,b,6.608,.437,.172,.809)}se(-1.949,1.689,6.571,2.951,.226,.962),H(p,C,-1.949,1.864,6.516,3.103,.145,1.076);for(let v of xn)re(-1.949+1.308*v,1.937,6.211,.346,13005633);ne(m,S,-1.949-1.23,1.426,6.422,-1.949+1.23,1.426,6.422,.023);for(let v of xn){let b=-1.949+.501*v;ne(m,S,b,1.447,6.426,b,.992,6.426,.012),_e(m,v>0?12014624:S,b,.798,6.426,.268,.191,.259),L(m,S,b,.889,6.426,.241,.024,0,Dr);for(let U of xn)ne(m,S,b+.229*U,.861,6.426,b,1.069,6.426,.015)}for(let v=0;v<12;v++){let b=-1.949+l()*1.726-.863,U=6.179+l()*.433;K(u,S,b,.343,U,.065,.052,.516,Dr,l()*.6),_e(g,14501155,b,.368,U,.073,.051,.067)}let z=Te(-1.949,.549,6.038,16740392,3.78,3.691),E=new nt(new dn(1.829,.698),new yn({transparent:!0,depthWrite:!1,side:ht,blending:Ar,uniforms:{time:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;
   float rand(vec2 u){return fract(sin(dot(u,vec2(115.57,93.39)))*3716.544);}
   float noise(vec2 uv){vec2 a=floor(uv),b=fract(uv);b=b*b*(3.-2.*b);return mix(mix(rand(a),rand(a+vec2(1.,0.)),b.x),mix(rand(a+vec2(0.,1.)),rand(a+1.),b.x),b.y);}
   void main(){
    vec2 q=vec2(p.x*19.+p.y*sin(p.y*8.+time*3.),p.y*2.-time*2.1);
    float n=noise(q+.4*noise(2.*q))+.45*noise(q*3.4)+.23*noise(5.2*q);
    float f=max(0.,n-.23-1.16*p.y)*smoothstep(.0,.12,p.y)*smoothstep(.0,.1,min(p.x,1.-p.x));
    gl_FragColor=vec4(vec3(1.82,.83*f,.112*f),smoothstep(.0,.81,f));
   }`}));E.position.set(-1.949,.687,-6.146),E.onBeforeRender=()=>{let v=performance.now()*.001;E.material.uniforms.time.value=v,z.intensity=3.62+.26*ps(9*v)+.32*xa(v*16.15)},r.add(E),Z(.416,3.815,2.135,.986,.787),te(-.237,3.058,-1),te(.998,4.618,1),te(1.881,3.857);for(let v=0;v<3;v++){let b=.107+v*.154;_e(g,v===2?13208391:15643249,b,.864,3.908,.098,.078,.216);for(let U=-1;U<=1;U++)ne(y,10047522,b-.048,.931,3.926+U*.073,b+.048,.931,3.883+U*.073,.006)}re(-.348,.787,4.016,.344),re(1.036,.787,3.82,.178,16768958);for(let v of xn)K(g,13998698,.581+v*.28,.812,3.53,.109,.089,.044);xe(-4,-3.38,1.701,5.466);for(let v of[.523,1.231,1.92]){H(u,A,-3.744,v,3.569,.489,.097,3.76);for(let b=0;b<7;b++)re(-3.731,v+.049,2.078+b*.485,.294+.146*l(),c([11228980,14728845,4946292]))}for(let v of[1.782,5.356])se(-3.807,1,v,.19,2,.097);ee(2.971,6.765,1.965,1.665);for(let v=0;v<3;v++){let b=2.483+.461*v;K(m,12869681,b,1.36,6.744,.208,.191,.112,0,Dr),L(m,x,b,1.36,6.68,.204,.013),K(m,7812113,b,1.36,6.676,.182,.182,.009,0,Dr),L(m,12869681,b,1.36,6.666,.141,.006),ne(m,S,b,1.569,6.75,b,1.905,6.75,.024)}}else{gp({box:H,cyl:K,rod:ne,ring:L,block:xe,wood:u,stone:p,clay:g,linen:y,metal:m},i);for(let M of[1.701,2.384]){ee(-2.102,6.749,M,3.036);for(let z=0;z<7;z++){let E=-3.329+z*.397;i===3?(K(u,A,E,M+.165,6.774,.071,.071,.33),K(y,c([12931639,11893829,5207156,16770238]),E,M+.157,6.774,.132,.132,.249)):z%3===0?re(E,M,6.772,.234):(H(u,A,E,M+.116,6.74,.366,.23,.332),H(m,S,E,M+.126,6.567,.063,.069,.021))}}for(let M of[-2.59,2.59]){se(M,.421,.395,1.99,.842,.77),xe(M-.995,M+.995,0,.784);for(let z of xn)H(u,A,M+z*.477,.454,.786,.882,.668,.048),_e(m,x,M+z*.152,.476,.827,.043);H(u,A,M,.861,.391,2.081,.084,.817),re(M-.681,.903,.38,.313),T(M+.359,.903,.408)}}let X=i===0||i===2;H(g,3679254,0,-.047,3.5,8,.081,7);let ce=X?34:22,ve=X?7:19,ue=8/ce,O=7/ve;for(let M=0;M<ce;M++)for(let z=0;z<ve;z++){let E=-4+ue*(M+.5),v=O*(z+.5),b=1;for(let[I,V,Q,Y]of s)b=Ph(b,.56+.44*Ph(1,bx(ga(0,E-V,I-E),ga(0,v-Y,Q-v))*1.35));let U=new Ve(X?i===0?15509865:14069379:c([13272660,14914663,13269588,13930856])).multiplyScalar(b*(.84+.32*l()));H(X?u:p,U,E,-.012,v,ue-.005,.024,O-.004)}for(let[M,z]of o){if(!z.index.length){M.dispose();continue}let E=new it;E.setIndex(z.index);for(let b of["position","color","normal","uv"])E.setAttribute(b,new We(z[b],b==="uv"?2:3));let v=new nt(E,M);v.receiveShadow=!0,v.castShadow=M!==h,r.add(v)}return o.clear(),{room:r,blocks:s,name:xp[i]}}var ms=[[-104,1147,936,.2,92,92,92,0,0],[-102,1136,931,15,90,104,69,0,0],[-98,1122,921,24,85,110,53,0,0],[-92,1100,900,32,80,114,34,0,0],[-85,1076,878,40,69,114,12,0,0],[-78,1051,853,46,51,112,-12,0,0],[-71,1025,833,50,35,112,-50,0,0],[-65,1004,814,54,24,114,-60,0,0],[-60,987,801,56,18,118,-67,0,0],[-56,972,786,57,15,118,-70,0,0],[-53,960,773,58,13,116,-72,0,0],[-51,952,767,59,12,117,-73,0,0],[-47,938,753,60,10,120,-74,0,0],[-43,923,740,61,8,121,-75,0,0],[-39,909,724,62,7,120,-76,0,0],[-34,891,705,63,6,118,-77,0,0],[-30,875,689,64,6,116,-78,2,0],[-27,864,679,64.5,5,114,-79,14,0],[-23,849,665,65,5,113,-81,21,0],[-19,832,649,65.7,5,112,-82,23,0],[-15,816,632,66,6,111,-84,22,0],[-10,796,611,67,7,110,-86,20,0],[0,758,575,68,7,109,-89,15,0],[10,719,542,68,9,108,-91,9,0],[18,686,522,67,11,107,-92,4,0],[25,659,510,66,12,107,-93,2,0],[32,631,488,65,12,109,-94,1,1],[38,606,464,65,11,113,-94,1,6],[45,578,440,65,10,115,-94,0,12],[53,545,412,65.5,10,114,-93,0,16],[64,500,369,66.2,10,111,-91,0,20],[76,451,326,66,11,108,-88,0,23],[87,406,279,65,13,102,-83,0,25],[97,365,238,64,15,95,-78,0,25],[104,337,215,63,15,90,-74,0,26],[111,300,192,62,16,94,-69,0,25],[119,242,152,61,16,96,-60,0,23],[128,176,112,60,15,92,-51,0,19],[137,121,78,59,14,85,-37,0,10],[146,67,48,42,12,66,-19,0,5],[151,46,33,24,15,44,1,0,0],[154,40,28,.1,21,21,21,0,0]],{sin:_n,cos:mi,exp:wx,abs:uo,max:$n,min:Fc,PI:Ur,sqrt:_y}=Math,je=(i,e)=>wx(-i*i/(e*e)),ke=(i,e,t)=>{let n=$n(0,Fc(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Bc(i){let e=0;for(;e<ms.length-2&&ms[e+1][0]<i;)e++;let t=ms[$n(0,e-1)],n=ms[e],r=ms[e+1],s=ms[Fc(ms.length-1,e+2)],o=r[0]-n[0],a=(i-n[0])/o;return n.map((l,c)=>l+a*a*(3-2*a)*(r[c]-l)+o*a*(1-a)*((1-a)*(r[c]-t[c])/(r[0]-t[0])-a*(s[c]-l)/(s[0]-n[0])))}function Lh(i,e){let[t,n,r,s,o,a,l,c,d]=e,u=_n(i),p=mi(i),f=uo(i),g=uo(u),y=ke(-103,-76,t)*ke(146,102,t),m=s+y*(4.3+3.25*je(t+53,24)),h=g*m,w=je(t-44,16),A=je(t+49,12),x=p>0?o+(a-o)*Math.pow(p,.91):o+(o-l)*p,S=ke(-47,-82,t)*ke(-104,-84,t)*ke(.7,1.92,f);x+=S*(36-o)*.34;let C=m*u+S*u*(2.8*je(t+80,17));if(p>0){let Z=je(h-31,18)*je(t-24,14),te=je(h-31,12.6)*je(t-25,6.4),re=je(h-12,5.2)*je(t+21.6,6.4),ee=je(t+20,8.4),Se=je(h-43,10)*je(t-24,6),X=je(h,21)*(1.9*je(t+47,3)+1.25*je(t+56,3)-1.5*je(t+51,1.65));x+=ke(0,.42,p)*((c+3*ee)*je(h,7.3+2.4*ee)+5.8*re-1.5*je(h-10,2.9)*je(t+24,1.7)+7.3*je(h-43,19)*je(t-5,20)+5.2*je(h-47,16)*je(t-25,18)-8.6*Z+4.8*te-1.4*je(h-31,14)*je(t-33,2.4)+1.75*Se+3.6*je(h-34,22)*w+1*je(h-27,9)*je(t-19,1.7)-4.45*je(h-36,24)*je(t+49,30)-3.65*je(h-24,6)*A+X-1.25*je(h,2.3)*je(t+36,5)+4*je(h-39,24)*je(t-70,31)+3.5*je(h-42,19)*je(t+76,12)+1.8*je(h-18,15)*je(t+70,10)-1.1*je(h-(16-(t+25)*.34),3.5)*je(t+42,14))}let D=ke(97,117,t),G=ke(.72,1.4,f)*ke(27,79,t),R=ke(1.78,2.1,f)*ke(-70,-14,t),_=$n(D,G,R),P=$n(R*(29+24*ke(-39,46,t))*ke(133,43,t),G*(16+1.04*d)*ke(148,78,t)),N=ke(64,123,t)*ke(151,117,t),q=je(t-117,15)*je(f,.85),H=_*ke(154,134,t)*(2.37*_n(i*14+1.75*_n(t*.12))+1.99*mi(i*16-t*.21)+1.45*_n(i*27-t*.22+2.8*_n(i*9+t*.07))+.64*_n(i*41+t*.38+_n(t*.18)*2.8)),K=(34+8*je(t-64,34))*ke(148,78,t)+3*je(f-1.8,.4),L=ke(.9,1.45,f)*ke(2.42,1.98,f)*ke(27,53,t)*ke(146,114,t);P+=L*(K-P),P+=5.7*je(f-1.96,.25)*je(t-41,15),P+=17.8*je(f-1.63,.24)*je(t-37,9),P-=3.55*je(f-1.34,.28)*je(t-67,26),C+=u*(P+H+N*4.3),x+=p*(_*6.2*ke(154,139,t)+H+N*1.42)-3.7*q;let ne=534-16.3*je(t+19,30)-12*je(t+64,38)+10*ke(20,104,t)+C*(4.265+.15*je(t-28,26)-.17*ke(18,70,h)),_e=n-26*ke(18,104,t)*ke(148,108,t)+10*je(t+49,31);ne+=C*(.27*ke(30,57,t)*ke(126,98,t)+.08*ke(87,123,t)),ne-=C*(.33*ke(70,107,t)+.3*ke(108,133,t))*ke(.64,1.18,f);let xe=862-3.87*x,Te=r,se=ke(-5,13,t)*ke(58,40,t);xe+=se*ke(1.41,1.05,f)*$n(0,581+(f-.7)*196-xe);let me=ke(36,12,x)*ke(-45,-23,x)*ke(58,24,t)*ke(-37,-18,t);xe+=(860-3.72*x-xe)*me,Te+=(621-t*3.47-Te)*me;let de=ke(31,11,x)*ke(-52,-25,x)*ke(-11,-26,t)*ke(-62,-48,t);Te+=(751-(t+26)*1.76-Te)*de,xe-=15*de;let $=ke(-16,-52,t),B=ke(.69+.29*se-.24*$,1.26+.07*se-.265*$,f),W=ke(29,57,t)*ke(151,125,t),ae=ke(.58,.94,f);xe+=W*ae*(735+282*(f-1)-xe),t>33&&(xe+=21*ke(35,48,t)*ke(1.73,1.32,f)),B*=1-.94*W*ke(1.38,1.04,f);let J=ke(40,21,t)*ke(-48,-17,t)*ke(1.94,1.42,f);xe-=J*$n(0,xe-780);let ie=962+1.28*C+5*mi(.071*t)+8*_n(.061*C+.061*t),oe=305-t*1.35+13*_n(.08*C+.036*t)+11*_n(.052*C-.041*t)+6*mi(.107*C+.039*t)+64*ke(55,104,t),F=$n(ke(2.02,2.55,f)*ke(-87,-54,t),ke(1.4,2.05,f)*ke(68,114,t),ke(126,145,t));F=$n(F,ke(1.68,1.94,f)*ke(-75,-32,t)*ke(45,22,t)),F=$n(F,ke(949,1017,xe)*ke(-82,-64,t)*ke(46,13,t)),t<4&&(F*=ke(-90,-66,t)),t<34&&(F=$n(F,ke(1.78,1.98,f)*ke(-72,-42,t)*ke(34,28,t)));let T=ke(18,32,t)*ke(63,47,t)*ke(1.36,1.7,f);return Te-=T*62,xe+=ke(18,35,t)*ke(48,37,t)*ke(1.03,1.31,f)*ke(1.78,1.32,f)*71,F=$n(F,ke(1.76,1.95,f)*ke(-62,-26,t)*ke(43,24,t)),{x:C,y:t,z:x,u:ne,v:_e,sx:xe,sv:Te,bu:ie,bv:oe,w:B,w2:F,hair:_,a:f}}function vp(i,e,t,n){let r=new it,s=[],o=[],a=[],l=[],c=[];for(let d=0;d<=t;d++)for(let u=0;u<=e;u++){let{x:p,y:f,z:g,u:y,v:m,sx:h,sv:w,bu:A,bv:x,w:S,w2:C}=i(u/e,d/t);if(s.push(.001*p,.001*f,.001*g),o.push(y/1086,1-m/1448),a.push(h/1448,1-w/1086,S),l.push(A/1448,1-x/1086,C),u<e&&d<t){let D=u+d*(e+1);c.push(D,D+1,D+e+1,D+1,D+e+2,D+e+1)}}r.setIndex(c);for(let[d,u,p]of[["position",s,3],["uv",o,2],["sideProj",a,3],["rearProj",l,3]])r.setAttribute(d,new We(u,p));if(r.computeVertexNormals(),n){let d=r.attributes.normal;for(let u=0;u<=t;u++){let p=u*(e+1),f=new pe().fromBufferAttribute(d,p).add(new pe().fromBufferAttribute(d,p+e)).normalize();d.setXYZ(p,f.x,f.y,f.z),d.setXYZ(p+e,f.x,f.y,f.z)}}return r}function yp(i){let e=new Nt,t=i("headFront.webp"),n=i("headSide.webp");t.anisotropy=n.anisotropy=8;let r={value:new Ke},s=new pe,o=new cn({map:t,roughness:.83,metalness:0,side:ht});o.onBeforeCompile=u=>{u.uniforms.profileMap={value:n},u.uniforms.gaze=r,u.vertexShader=`attribute vec3 sideProj,rearProj; varying vec3 vSideProj,vRearProj;
`+u.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vSideProj=sideProj;vRearProj=rearProj;`),u.fragmentShader=`uniform sampler2D profileMap;uniform vec2 gaze; varying vec3 vSideProj,vRearProj;
`+u.fragmentShader.replace("#include <map_fragment>",`
     // Distinct limbus, pupil and corneal highlight on each curved eye surface.
     vec2 xy=vec2(vMapUv.x,1.-vMapUv.y)*vec2(1086.,1448.);
     float side=step(530.,xy.x);
     vec2 eye=xy-mix(vec2(399.,657.),vec2(666.,657.),side);
     float recess=eye.x/67.;
     float opening=(1.-smoothstep(44.,65.,abs(eye.x)))*(1.-smoothstep(13.,22.,abs(eye.y-6.*recess*recess)));
     vec2 glint=eye-gaze*vec2(.92,.86)+vec2(8.,8.);
     vec2 moved=vMapUv-gaze*opening/vec2(1086.,-1448.);
     vec3 skinFront=texture2D(map,moved,-.63).rgb,skinSide=texture2D(profileMap,vSideProj.xy,-.47).rgb;
     float iris=(1.-smoothstep(22.,28.,length(eye-gaze)))*opening*(1.-vSideProj.z);
     skinFront=mix(skinFront,skinFront*vec3(.79,.86,.95),iris);
     vec2 whirl=vRearProj.xy;
     vec3 skinBack=texture2D(profileMap,whirl,-.8).rgb;
     // Layer a second sweep to keep the grain of fine ringlets visible at the nape.
     vec2 strand=vec2(.743,.636)+vec2(.59,2.91)*(whirl.xy-vec2(.67,.78));
     strand.y=.55+.276*sin((strand.y-.55)*3.18);
     skinBack=mix(skinBack,texture2D(profileMap,strand,-.81).rgb,.42);
     skinBack*=.59;
     vec3 skin=mix(mix(skinFront,skinSide,vSideProj.z),skinBack,vRearProj.z);
     diffuseColor.rgb*=skin;`).replace("#include <opaque_fragment>",`
       float shade = dot(skin,vec3(.3,.53,.17));
       float dermis = smoothstep(.062,.205,shade);
       vec3 temporal = mix(skin * .325 + outgoingLight * .37, skin * vec3(.345,.282,.249) + outgoingLight * .61, dermis);
       outgoingLight = temporal+vec3(.9,1.,1.14)*.71*exp(-dot(glint,glint)*.123)*iris;
       #include <opaque_fragment>
     `)};let a=new cn({map:n,roughness:.82,side:ht});a.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.27+outgoingLight*.61;
#include <opaque_fragment>`)};function l(u,p){if(p==="Padiglione"){let{uv:g,sideProj:y}=u.attributes;for(let m=0;m<y.count;m++)g.setXY(m,y.getX(m),y.getY(m))}let f=new nt(u,p==="Padiglione"?a:o);f.name=p,f.castShadow=!0,f.receiveShadow=!0,e.add(f)}let c=159,d=Array.from({length:c+1},(u,p)=>Bc(-104+258*p/c));l(vp((u,p)=>Lh(Ur*(2*u-1),d[Math.round(p*c)]),176,c,!0),"Giacomo \xB7 volto"),e.children[0].onBeforeRender=(u,p,f)=>{f.getWorldPosition(s),e.worldToLocal(s);let g=ke(2.1,1.5,s.length())*ke(.21,.88,s.normalize().z);r.value.set($n(-18,Fc(18,s.x*43))*g,$n(-3.5,Fc(3.5,-s.y*29))*g)};for(let u of[1,-1])l(vp((p,f)=>{let g=u*2*Ur*p,y=Ur*f-Ur/2,m=_n(y),h=1+31*m,w=-4.5-6.5*m+20*_n(g)*mi(y)*(1+.14*m),A=74-.31*w+12*mi(g)*mi(y)+1.2*m;if(mi(g)>0){let x=Math.hypot((w+5+6*m)/20,m);A+=mi(g)*(3.25*je(x-.8,.15)-3.8*je(x,.4)-2.9*je(w-11,6.5)*je(h,12))}return{x:u*A,y:h,z:w,u:530+u*A*4.6,v:760-4*h,sx:866-3.96*w,sv:613-h*3.68,bu:0,bv:0,w:1,w2:0}},40,28,!0),"Padiglione");return e.add(Tx()),e.add(Ax(t)),e}function Tx(){let i=217511,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=new it,n=[],r=[],s=[],o=[],a=12;for(let c=0;c<392;c++){let d=(2*e()-1)*Ur,u=uo(d),p=d>0?1:-1,f=u<1.27?121:u<1.99?44:-57,g=f+e()*(146-f),y=p*(.23+.36*e()),m=e()*6.28;u<1.16&&(y=-.45);let h=u<1.16?18*e()+5:(e()-.63)*46,w=1.88+e()*4.76;c%18===0&&(w+=2.5);let A=e();for(let x=0;x<3;x++){let S=n.length/3,C=g+e()*4,D=m+e()*.45,G=1.3+e()+1.45*ke(1.27,2.2,u),R=(.104+e()*.24)*(x===0?1.6:.78)*(1+.29*ke(1.64,2.28,u)),_=new Ve(2693393).lerp(new Ve(7820347),.15*e()+.8*A*A),P=e()*.37;for(let N=0;N<=a;N++){let q=N/a,H=d+y*(q-.5)+.03*mi(D+4*q),K=Math.max(-60,Math.min(153.5,C+(h*(q-.5)+G*2.24*_n(D+6.8*q))*ke(155,126,C))),L=Lh(H,Bc(K)),le=_n(q*Ur)*(w+1.74*_n(q*5+D)+x*.5+1.92)-3,ne=new pe(_n(H),.5*(K-60)/82+2.5*ke(128,155,K),mi(H)).normalize(),_e=new pe().crossVectors(ne,new pe(mi(H),.33,-_n(H))).normalize().multiplyScalar(R*_n(Ur*q)),xe=.55+P+.24*_n(q*6.28+D);for(let se of[-1,1])n.push((L.x+le*ne.x+se*_e.x)*.001,(L.y+le*ne.y+se*_e.y)*.001,(L.z+le*ne.z+se*_e.z)*.001),r.push(ne.x,ne.y,ne.z),s.push(_.r*xe,_.g*xe,_.b*xe);let Te=S+2*N;N<a&&o.push(Te,Te+2,Te+1,Te+1,Te+2,Te+3)}}}t.setIndex(o);for(let[c,d]of[["position",n],["normal",r],["color",s]])t.setAttribute(c,new We(d,3));let l=new nt(t,new cn({roughness:.92,vertexColors:!0,side:ht}));return l.name="Riccioli",l.material.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.63+outgoingLight*.235;
#include <opaque_fragment>`)},l.receiveShadow=!0,l}function Ax(i){let e=new it,t=[],n=[],r=[],s=[],o=[];function a(f,g){let y=25+(659-g)*.25;for(let A=0;A<2;A++)y+=(Bc(y)[1]-g)*.25;let m=Bc(y),h=Math.asin((f-534)/275),w;for(let A=0;A<4;A++)w=Lh(h,m),h+=(f-w.u)/(240*mi(h));return w}let l=9,c=26;for(let f of[1,-1])for(let g=0;g<=l;g++)for(let y=0;y<=c;y++){let m=y/c*2-1,h=Math.pow($n(0,1-m*m),.88),w=(f===1?665:395)+73*m,A=667-3*f*m,x=A-35*h-2,S=A+17*h+2,C=g/l,D=a(w,x-8+8*C),G=a(w,x-8+(S-x+8)*C),R=.31+.88*_n(Ur*C)*h;t.push(.001*D.x,.001*D.y,.001*(D.z+R)),n.push(.001*G.x,.001*G.y,.001*(G.z+R)),r.push(w/1086,1-(x-14+15*C)/1448);let _=g===l?.23:g===l-1?.58:.75;o.push(_,_,_);let P=t.length/3-1;g<l&&y<c&&s.push(P,P+c+1,P+1,P+1,P+c+1,P+c+2)}for(let f of[1,-1])for(let g=0;g<46;g++){let y=(g/45*1.83-.88)*f,m=Math.pow($n(0,1-y*y),.88),h=(f===1?665:395)+73*y,w=667-3*f*y,A=a(h,w-35*m-2),x=a(h,w+17*m+2),S=(.65+.35*_n(g*57.73))*m,C=t.length/3;for(let D=0;D<3;D++){let G=D/2,R=.35+G*(2.4+2.1*S),_=G*(G*3.15-1.86)*S;for(let N of[-1,1]){let q=(1-G)*N*.092+f*G*(1+.8*f*y);t.push((A.x+q)*.001,(A.y+_)*.001,(A.z+R)*.001),n.push((x.x+q)*.001,(x.y+_-2*G)*.001,(x.z+R)*.001),r.push(h/1086,1-631/1448),o.push(.109,.074,.061)}let P=C+D*2;D<2&&s.push(P,P+2,P+1,P+1,P+2,P+3)}}let d=new We(t,3),u=new We(n,3);e.setIndex(s),e.setAttribute("position",u),e.computeVertexNormals(),e.setAttribute("position",d),e.setAttribute("uv",new We(r,2)),e.setAttribute("color",new We(o,3)),e.morphAttributes.position=[u];let p=new nt(e,new cn({map:i,roughness:.83,vertexColors:!0,side:ht}));return p.name="Palpebre",p.receiveShadow=!0,p.material.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,diffuseColor.rgb*.76);
#include <opaque_fragment>`)},p.onBeforeRender=()=>{let f=performance.now()*.001%13.71,g=Math.min(uo(f-3.2),uo(f-7.8),uo(f-12.07));p.morphTargetInfluences[0]=1-ke(.017,.125,g)},p}var{sin:Fe,cos:rt,abs:Ui,PI:rn,sqrt:bp,pow:ho,min:zc,max:Qt}=Math,Ni=rn*2,gs=(...i)=>new pe(...i),Dh=i=>zc(1,Qt(0,i)),gt=i=>(i=Dh(i),i*i*(3-2*i)),_t=(i,e,t)=>i+(e-i)*t,_a=.843;function Oc(i){return e=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],r=i[t+1],s=i[Qt(0,t-1)],o=i[zc(i.length-1,t+2)],a=r[0]-n[0],l=Dh((e-n[0])/a);return n.map((c,d)=>_t(c,r[d],gt(l))+a*l*(1-l)*((1-l)*(r[d]-s[d])/(r[0]-s[0])-l*(o[d]-c)/(o[0]-n[0])))}}function Mp(i=!1){let e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d"),r=n.createImageData(t,t),s=37,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let l=0;l<t;l++)for(let c=0;c<t;c++){let d=4*(l*t+c),u=o()-.5,p=212+20*Fe((c+l)*rn*.5)+10*Fe(l*rn*.5)*rt(c*rn*.5)+44*u+3*Fe((c*31+l*3)*Ni/t);r.data[d]=r.data[d+1]=r.data[d+2]=p,r.data[d+3]=255}if(!i)for(let l of[4,16,64]){let c=t/l,d=Float32Array.from({length:c*c},()=>o()-.5);for(let u=0;u<t;u++)for(let p=0;p<t;p++){let f=Math.floor(p/l),g=Math.floor(u/l),y=(f+1)%c,m=(g+1)%c,h=gt(p/l-f),w=gt(u/l-g),A=22*_t(_t(d[f+g*c],d[y+g*c],h),_t(d[f+m*c],d[y+m*c],h),w),x=4*(p+t*u);r.data[x]+=A,r.data[x+1]+=A,r.data[x+2]+=A}}if(n.putImageData(r,0,0),!i){n.strokeStyle="rgba(255,255,255,.29)";for(let l=0;l<3200;l++){let c=o()*512,d=o()*512,u=1.5+5*o(),p=o()*Ni;n.lineWidth=.5+o()*.71,n.beginPath(),n.moveTo(c,d),n.lineTo(c+rt(p)*u,d+Fe(p)*u),n.stroke()}}if(i){n.globalCompositeOperation="multiply";for(let l=-1;l<=8;l++)for(let c=-1;c<=4;c++){n.save(),n.translate(c*128+(l&1)*64,l*64),n.beginPath(),n.moveTo(0,-62);for(let d=0;d<4;d++)n.bezierCurveTo(4,-33,22,-25,35,-21),n.bezierCurveTo(62,-14,54,0,64,0),n.rotate(rn/2);n.strokeStyle="#ad8455",n.lineWidth=4,n.stroke();for(let d=0;d<8;d++)n.rotate(rn/4),n.fillStyle=d%2?"#b48d65":"#9c7346",n.beginPath(),n.ellipse(0,-17,4,d%2?9:14,.08,0,Ni),n.fill(),n.lineWidth=2,n.beginPath(),n.ellipse(0,-17,7,d%2?12:18,.08,0,Ni),n.stroke();for(let d=0;d<8;d++)n.rotate(rn/4),n.beginPath(),n.moveTo(3,-19),n.bezierCurveTo(12,-35,18,-22,12,-17),n.bezierCurveTo(16,-24,9,-24,6,-14),n.fillStyle=d%2?"#bc9365":"#cfaa80",n.fill(),n.beginPath(),n.arc(0,-39,2.4,0,Ni),n.fill();n.restore()}}let a=new En(e);return a.wrapS=a.wrapT=hn,a.colorSpace=kt,a.anisotropy=4,a}function Sp(i,e){let t=(se,me=0,de=0,$=0)=>{let B=new Nt;return se?.add(B),B.position.set(me,de,$),B},n=t(),r=t(n,0,_a),s=t(r,0,-_a),o=Mp(),a=Mp(!0);function l(se,me=null,de=.86,$=0){return new cn({map:me,color:se,roughness:de,metalness:$,side:ht,vertexColors:!0,bumpMap:me,bumpScale:me?45e-5:0})}let c=l(2043203,o,.78),d=l(3157296,o),u=l(16768935,a,.45,.12),p=l(1315610,null,.435),f=l(14919052,null,.71),g=l(16775402,o),y=l(12950112,null,.29,.56);function m(se,me,de,$,B,W=1,ae=1,J=!1,ie=!1){let oe=[],F=[],T=[],Z=[];for(let ee=0;ee<=$;ee++)for(let Se=0;Se<=de;Se++){let X=Se/de,ce=ee/$,[ve,ue,O,M=1,z=M,E=M]=B(X,ce);if(oe.push(ve,ue,O),T.push(X*W,ce*ae),F.push(M,z,E),Se&&ee){let v=ee*(de+1)+Se;ie?Z.push(v-de-2,v,v-de-1,v-de-2,v-1,v):Z.push(v-de-2,v-de-1,v,v-de-2,v,v-1)}}let te=new it;te.setIndex(Z);for(let[ee,Se,X]of[["position",oe,3],["uv",T,2],["color",F,3]])te.setAttribute(ee,new We(Se,X));if(te.computeVertexNormals(),J){let ee=te.attributes.normal;for(let Se=0;Se<=$;Se++){let X=Se*(de+1),ce=X+de,ve=gs().fromBufferAttribute(ee,X).add(gs().fromBufferAttribute(ee,ce)).normalize();for(let ue of[X,ce])ee.setXYZ(ue,ve.x,ve.y,ve.z)}}let re=new nt(te,me);return re.castShadow=re.receiveShadow=!0,se.add(re),re}function h(se,me,de,$=32,B=30,W=null,ae=3){let J=Oc(de);return m(se,me,$,B,(ie,oe)=>{let F=Ni*ie,[T,Z,te,re,ee]=J(_t(de[0][0],de.at(-1)[0],oe));return W?W(F,T,Z,te,re,ee,oe):[re+Z*Fe(F),T,ee+te*rt(F)]},ae,ae,!0)}function w(se,me,de,$,B,W,ae,J,ie=1,oe=0,F=16){return m(se,me,F,Math.ceil(F*.72),(T,Z)=>{let te=T*Ni,re=(Z-.5)*rn,ee=W*Fe(te)*rt(re),Se=ae*Fe(re);return[de+ee*rt(oe)-Se*Fe(oe),$+Se*rt(oe)+ee*Fe(oe),B+J*rt(te)*rt(re),ie]},1,1,!0)}function A(se,me,de,$,B=.55,W=20){let ae=new Jr(de.map(oe=>gs(...oe))),J=ae.computeFrenetFrames(W,!1),ie=ae.getSpacedPoints(W);m(se,me,6,W,(oe,F)=>{let T=Math.round(F*W),Z=Ni*oe;return[...ie[T].clone().addScaledVector(J.normals[T],$*rt(Z)).addScaledVector(J.binormals[T],$*Fe(Z)).toArray(),B]},1,3,!0)}function x(se){let me=new Map;for(let de of[...se.children])if(de.isMesh){let $=de.material;me.has($)||me.set($,[]),me.get($).push(de.geometry),se.remove(de)}for(let[de,$]of me){let B=new nt(Wi($),de);B.castShadow=B.receiveShadow=!0,se.add(B),$.forEach(W=>W.dispose())}}let S=e.children[0]?.material?.map,C=S?l(16774635,S,.76):f;S&&(C.bumpMap=null);let D=h(s,C,[[1.32,.076,.069,0,.026],[1.39,.058,.059,0,.043],[1.47,.053,.054,0,.071],[1.537,.055,.054,0,.077]],32,14,(se,me,de,$,B,W,ae)=>{let J=.0015*rt(6*se+4*ae)+7e-4*Fe(ae*51+Fe(se*6)),ie=1.04-.31*gt((ae-.62)*2.6)-.22*Qt(0,rt(se))-.035*rt(se*6+ae*3)-.2*gt((.45-ae)*8);return[B+(de+J)*Fe(se),me,W+($+J)*rt(se),ie,ie*.93,ie*.88]});if(S){let{uv:se,position:me}=D.geometry.attributes;for(let de=0;de<me.count;de++)se.setXY(de,(539+3400*me.getX(de))/1086,1-(1242+1170*(1.419-me.getY(de)))/1448)}let G=Oc([[.84,.138,.096,.004],[.89,.15,.098,.005],[.98,.126,.093,.012],[1.045,.128,.088,.011],[1.155,.146,.095,.017],[1.217,.158,.103,.016],[1.28,.164,.101,.015],[1.335,.14,.08,.017],[1.385,.055,.056,.052]]);function R(se,me){let[,de,$,B]=G(me),W=.0025*Fe(102*me+4*se)*gt((1.19-me)*8);return[(de+W)*Fe(se),me,($+W)*rt(se)+B]}m(s,u,40,45,(se,me)=>{let de=_t(-rn,rn,se),[$,B,W]=R(de,_t(.932,1.35,me));return B+=(Qt(0,.024-.071*Ui(de))+.012*gt((Ui(de)-.29)*4))*(1-me)**8,W+=.0021*Fe(B*135+Fe(de*3)*2)*Qt(0,rt(de))*gt((1.16-B)*8),[$,B,W,.48+.65*Qt(0,rt(de))-.17*gt((Ui(de)-.29)*7)]},4.1,2.05,!0),m(s,g,24,24,(se,me)=>{let de=(2*se-1)*(.04+.46*me),$=_t(1.172,1.368,me),[B,,W]=R(de,$);return[B,$,W+.004+Fe(se*rn*10)*8e-4,1.18+.09*Fe(se*rn*10)-.4*me**3]},.85,1.5);for(let se of[-1,1])m(s,u,6,25,(me,de)=>{let $=_t(1.17,1.31,de),B=se*(.028+.391*de+.117*me),[W,,ae]=R(B,$);return[W,$,ae+.007+.005*me,1.25-.53*me]},.18,1.32,!1,se<0);A(s,u,[[.008,.944,.106],[.008,.985,.111],[.008,1.04,.104],[.008,1.173,.117]],.0021,.55);for(let se=0;se<6;se++){let me=.966+se*.037;w(s,y,0,me,R(0,me)[2]+.006,.006,.006,.004,1,0,12)}for(let se of[-1,1]){let me=(de,$)=>{let B=_t(1.174,1.31,$),W=se*(.029+.376*$+de),[ae,,J]=R(W,B);return[ae,B,J+.008+.005*de/.117]};A(s,u,Array.from({length:20},(de,$)=>me(.012,$/19)),.0015,1.39,24),A(s,u,Array.from({length:20},(de,$)=>me(.105,$/19)),.0013,.47,24),m(s,u,12,3,(de,$)=>{let[B,W,ae]=R(se*(.138+.32*de),1.009+.009*de+.007*$);return[B,W,ae+.006,.4+.76*$]},.26,.033,!1,se<0)}h(s,g,[[1.325,.072,.069,0,.044],[1.377,.07,.065,0,.057],[1.398,.065,.069,0,.058]],44,16,(se,me,de,$,B,W,ae)=>[de*Fe(se),me-.035*rt(se)*ae**2,W+$*rt(se),.78]);for(let se of[-1,1]){let me=function(de,$){let B=_t(.202,rn,de),W=1-gt(de*3.6),ae=.068-.005*de+.008*$+.008*$*W,J=1.374+.009*de+(.041+.032*Fe(rn*de)+.008*de)*$+.007*de**2,ie=se*(ae*Fe(B)+.01*W*$),oe=.059+ae*rt(B)+(.004+.03*$*$)*W;return[ie,J,oe,1.02+.33*$-.25*de+.16*W]};m(s,g,25,13,me,1.1,.62,!1,se<0),A(s,g,Array.from({length:25},(de,$)=>me($/24,1).slice(0,3)),85e-5,1.1,24)}let _=l(2434347,o,.37);_.bumpScale=19e-5,h(s,_,[[1.31,.069,.063,0,.054],[1.337,.091,.087,0,.052],[1.367,.083,.09,0,.054],[1.398,.084,.095,0,.055]],68,33,(se,me,de,$,B,W,ae)=>{let J=ae*25+2*Fe(se*2+.9*ae)+1.47*Fe(6*se+ae*5),ie=(.003*Fe(J)+.0015*rt(5*se-ae))*(1-.6*ae**3);return[(de+ie)*Fe(se),me-.004*rt(se)+8e-4*Fe(se*5+ae*4)-.002*Fe(2*se+.9),W+($+ie)*rt(se),.76+.47*Fe(J)]});for(let se of[-1,1])for(let me=0;me<2;me++)m(s,_,22,20,(de,$)=>{let B=.006+.013*$+.003*Fe($*rn*2+me),W=Ni*de,ae=rt(W)*B+.004*Fe(W*3+me),J=Fe(W)*(.007+$*.007+.003*Fe($*11+me))+.005*Fe(12*$+3*W);return[se*(.008+$*.049+.005*Fe(W)*$+.006*Fe(1.4*$*rn)),1.331+ae+(.009-me*.026)*$+.003*se,.155+J-.009*$-.009*me,.86+.31*Fe(W*3)]},1,1,!0,se>0);w(s,_,.001,1.33,.157,.017,.019,.014,.86,.2,24);for(let se=0;se<4;se++)A(s,_,[[-.012+se*.006,1.344,.162],[-.008+se*.006,1.329,.17],[-.003+se*.006,1.312,.161]],.0028,1.35,12);let P=Oc([[.442,.217,.166,-.033,.54],[.55,.213,.154,-.029,.528],[.72,.199,.152,-.013,.52],[.874,.178,.127,.001,.47],[.97,.151,.11,.008,.433],[1.04,.143,.104,.009,.424],[1.16,.167,.113,.012,.45],[1.255,.188,.113,.012,.437],[1.304,.196,.103,.008,.442],[1.332,.183,.096,.008,.5],[1.365,.136,.089,.018,.64],[1.392,.081,.077,.05,.58]]),N=(se,me,de)=>{let[,$,B,W,ae]=P(de),J=_t(ae,rn,me),ie=se*J,oe=gt((.947-de)*2.55),F=.0058*oe*Fe(J*19+.6*Fe(de*15+J))+.011*oe*Fe(10.45*J+1.1*de)+.0015*Fe(J*7+de*56)*gt((1.3-de)*10);F+=.0016*Fe(11*J+Fe(de*5))-.006*Qt(0,1-Ui(J-2.09)*15)*(1-gt((de-1.2)*9)),F+=.004*gt((de-1.11)*9)*Fe(7*J+3*de),F+=.0037*Fe(de*35+16*J+Fe(J*7))*gt((de-.96)*8)*gt((1.31-de)*12),F+=.0038*Fe((1.1-de)*42-8*J+Fe(de*20))*gt((de-.9)*8)*gt((1.24-de)*11),F+=.0016*rt(12*J+6*de)*gt((1.35-de)*12),F+=.0025*Qt(0,1-Ui(J-2.7)*37)*oe,F+=.0026*rt(de*69+6*J+Fe(J*4.7))*gt((de-1.17)*11)*gt((1.35-de)*21);let T=de+(.009*Fe(J*8)+.005*Fe(J*3))*gt((.55-de)*9);return[($+F)*Fe(ie)+se*.0034*oe,T,W+(B+F)*rt(ie),.91+13*F-.33*gt((de-1.32)*10)-.25*ho(Qt(0,Fe(J)),7)-.16*ho(Qt(0,-rt(J)),950)]},q=[];for(let se of[-1,1]){let oe=function(T,Z,te,re){let ee=Array.from({length:28},(Se,X)=>{let ce=X/27,ve=_t(.965,Z,ce),[ue,O,M]=N(se,T+.065*Fe(ce*3.08)+te,ve);return[ue,O,M-83e-5]});A(s,c,ee,re?.0016:.0011,re?.31:1.52,36)},me=m(s,c,62,77,(T,Z)=>N(se,T,_t(.442,1.392,Z)),3.1,5,!1,se<0);q.push([se,me]),s.remove(me);let de=Oc([[1.081,.43,.431],[1.14,.434,.651],[1.235,.446,.882],[1.251,.452,.956],[1.263,.459,.637],[1.27,.463,.89],[1.325,.489,.802],[1.369,.62,.663]]),$=(T,Z)=>{let te=_t(1.081,1.369,Z),[,re,ee]=de(te),Se=_t(re,ee,T),X=P(te)[4],[ce,,ve]=N(se,(Se-X)/(rn-X),te);return[ce,te,ve+.005+.011*Fe(T*rn*.96),1.41-.58*T]};m(s,c,20,66,$,.54,1.97,!1,se<0);let B=Array.from({length:64},(T,Z)=>$(.991,Z/63).slice(0,3));A(s,c,B,.0024,.55,64);let W=Array.from({length:64},(T,Z)=>$(.949,Z/63).slice(0,3));A(s,c,W,.0011,1.53,64);for(let T=0;T<4;T++){let Z=.978+T*.051,[te,,re]=N(se,.101,Z);w(s,p,te,Z,re+.001,.0109,.011,.004,.54,0,12),w(s,y,te,Z,re+.004,.009,.0096,.005,.93,0,14)}let ae=(T,Z,te,re,ee=.0014,Se=.5)=>A(T,c,Array.from({length:18},(X,ce)=>N(se,Z,_t(te,re,ce/17)).slice(0,3)),ee,Se,24);ae(s,.67,.905,1.322,.0014,.5),ae(s,.003,.891,1.35,.0018,1.16);let[J,,ie]=N(se,.675,.966);oe(.677,1.288,0,!0),oe(.677,1.288,.008,!1),oe(.677,1.288,-.008,!1);let F=Array.from({length:25},(T,Z)=>{let te=Z/24,[re,ee,Se]=N(se,.995-.389*te,1.347-.067*te-.009*Fe(rn*te));return[re,ee,Se-.0012]});A(s,c,F,.0017,.44,28),w(s,y,J,.966,ie-.004,.009,.009,.004,.89),A(s,c,Array.from({length:12},(T,Z)=>N(se,.611+.389*Z/11,.962).slice(0,3)),.0021,.54),se===1&&ae(s,1,.96,1.348,.0017,.25),ae(s,.989,.96,1.348,.00115,1.57)}h(s,c,[[1.275,.108,.098,0,.022],[1.339,.11,.095,0,.028],[1.445,.095,.098,0,.049]],55,26,(se,me,de,$,B,W,ae)=>{let J=.654+se*(1-.654/rn);return[de*Fe(J),me-(.105*Qt(0,rt(J))+.018*Qt(0,-rt(J)))*ae,W+$*rt(J),.68+.37*ae]},2),h(s,d,[[.816,.074,.065,0,.003],[.858,.115,.08,0,.004],[.895,.132,.094,0,.004],[.967,.122,.087,0,.012]],42,20,(se,me,de,$,B,W,ae)=>[de*Fe(se),me,W+($+.0018*Fe(se*12+3*me))*rt(se),.979-.06*ae+.1*Fe(13*se+me*.9)-.22*Qt(0,rt(se))**200]),x(s);let H=q.map(([se,me])=>{s.add(me);let de=me.geometry.attributes.position;return[se,de,de.array.slice()]}),K=[],L=[];function le(se,me,de,$){let B=me.geometry.attributes.position,W=me.geometry.attributes.normal,ae=B.array.slice(),J=W.array.slice(),ie=new Float32Array(B.count);for(let oe=0;oe<B.count;oe++)ie[oe]=gt((de+$*.5-ae[3*oe+1])/$);return function(oe,F){let T=oe.elements,Z=F.elements;for(let te=0;te<B.count;te++){let re=te*3,ee=ae[re],Se=ae[re+1],X=ae[re+2],ce=J[re],ve=J[re+1],ue=J[re+2],O=ie[te];for(let M=0;M<3;M++){let z=_t(T[M],Z[M],O),E=_t(T[M+4],Z[M+4],O),v=_t(T[M+8],Z[M+8],O);B.array[re+M]=z*ee+E*Se+v*X+_t(T[M+12],Z[M+12],O),W.array[re+M]=z*ce+E*ve+v*ue}}B.needsUpdate=W.needsUpdate=!0}}for(let se of[-1,1]){let de=function(F,T,Z,te,re,ee,Se,X){let ce=Math.sign(Fe(F))*ho(Ui(Fe(F)),.76);return[re+Z*ce*(1+.15*rt(F)),T+.006*Qt(0,rt(F))**8,ee+te*Math.sign(rt(F))*ho(Ui(rt(F)),.84),X]},me=t(n);h(me,p,[[0,.034,.038,0,-.038],[.004,.039,.042,0,-.038],[.021,.039,.042,0,-.037],[.025,.032,.039,0,-.037]],24,8,(...F)=>de(...F,.42)),h(me,p,[[.003,.042,.083,0,.103],[.009,.048,.091,0,.103],[.019,.047,.131,0,.059],[.023,.049,.136,0,.059],[.028,.047,.134,0,.059]],36,12,(...F)=>de(...F,.58)),h(me,p,[[.025,.046,.134,0,.059],[.04,.045,.13,0,.057],[.064,.041,.101,0,.035],[.09,.038,.073,0,.01],[.115,.032,.039,0,0],[.129,.023,.026,0,.004]],36,21,(...F)=>de(...F,.92));for(let F=0;F<5;F++){let T=.066+.008*F,Z=.134-.013*F;A(me,p,[[-.02,T-.005,Z-.012],[0,T+.002,Z],[.02,T+.004,Z-.012]],.00145,.83,6)}A(me,p,Array.from({length:18},(F,T)=>{let Z=T/17*rn;return[.044*rt(Z),.034+.027*Fe(Z),.121+.023*Fe(Z)]}),.0011,.44,18);for(let F=0;F<4;F++){let T=.067+.008*F,Z=.136-.013*F;A(me,p,[[.021,T-.004,Z-.013],[0,T+.006,Z-.003],[-.021,T+.011,Z-.027]],.0015,1.28,7)}x(me);let $=t(n),B=h($,d,[[-.795,.055,.066,0,-.003],[-.752,.058,.069,0,-.002],[-.714,.054,.063,0,-.001],[-.573,.06,.062,0,-.005],[-.488,.061,.066,0,-.006],[-.414,.061,.067,0,.003],[-.365,.063,.067,0,.003],[-.257,.074,.081,0,0],[-.145,.078,.089,0,0],[-.055,.078,.095,0,0],[.014,.073,.09,0,0],[.055,.062,.077,0,0]],28,49,(F,T,Z,te,re,ee,Se)=>{let X=.0028*Fe(6*F-4*T)+9e-4*Fe(17*F+6*T);return X+=(.0019+.0035*Qt(gt((-T-.64)*9),gt((.08-Ui(T+.397))*14)))*Fe(114*T+4*Fe(F*2-T*8)),X+=.0015*Fe(T*161+5*Fe(F-T*7)),X*=.71,[(Z+X)*Fe(F),T+.005*Fe(2*F+T*17),(te+X)*rt(F),.96+X*13-.19*Qt(0,-rt(F))-.21*ho(Qt(0,se*Fe(F)),70)]},3),W=le($,B,-.399,.157);L.push({s:se,shoe:me,pant:W});let ae=t(s),J=t(s),ie=h(ae,c,[[-.551,.045,.052,0,0],[-.548,.047,.054,0,0],[-.537,.048,.055,0,0],[-.45,.048,.057,0,0],[-.369,.051,.062,0,0],[-.294,.051,.059,0,0],[-.249,.051,.057,0,0],[-.184,.053,.063,0,0],[-.111,.059,.071,0,0],[-.039,.065,.077,0,0],[.006,.06,.069,0,0],[.029,.048,.062,0,0],[.043,.024,.037,0,0],[.047,.001,.001,0,0]],32,47,(F,T,Z,te,re,ee,Se)=>{let X=gt((.119-Ui(T+.281))*10),ce=.0015*Fe(9*F+4*T)+.0015*Fe(3*F+24*T)+.0041*X*Fe(118*T+4*Fe(F*2+T*4))+.0015*Fe(51*T-3*F);return ce*=gt((T+.55)*19)*gt((.049-T)*19),[(Z+ce)*Fe(F),T+.004*(1-se*Fe(F)*gt(Z*17))*gt((T+.07)*8),(te+ce)*rt(F),.97+16*ce-.22*Qt(0,-se*Fe(F))-.1*Qt(0,-rt(F))-.13*ho(Qt(0,-rt(F)),40)]},2.78);ie.geometry.scale(.953,.932,.955);let oe=le(ae,ie,-.27,.137);h(J,g,[[-.015,.035,.043,0,0],[-.01,.038,.046,0,0],[.029,.038,.046,0,0]],24,5),h(J,f,[[-.121,.011,.031,0,-.003],[-.108,.018,.039,0,-.003],[-.085,.021,.043,0,-.001],[-.05,.023,.038,0,.001],[-.031,.02,.029,0,0],[.018,.025,.034,0,0]],22,15,(F,T,Z,te,re,ee,Se)=>[Z*Fe(F),T,ee+te*rt(F),.85-.3*Se**6+.061*se*Fe(F)]);for(let F=0;F<4;F++){let T=-.098+.005*Qt(0,1-F),Z=[.075,.087,.094,.086][F],te=.016-F*.0016,re=-.031+.0194*F,ee=F===0?.008:.0094;h(J,f,[[-1,ee*.2,ee*.18,-se*.023,re+.002],[-.95,ee*.82,ee*.86,-se*.021,re+.001],[-.78,ee*.9,ee*.96,-se*.014,re+.001],[-.57,ee,ee,-se*.004,re+.001],[-.41,ee,ee,se*.001,re],[-.17,ee*1.13,ee*1.06,se*.004,re],[0,ee*1.1,ee*1.09,se*.004,re]].map(([ce,...ve])=>[T+ce*Z,...ve]),12,15,(ce,ve,ue,O,M,z,E)=>[M+ue*Fe(ce),ve,z+O*rt(ce),.79-.055*rt(2*ce)-.08*rt(E*rn*8)]),w(J,f,se*.012,T-.007,re,.007,.013,ee*.87,.91,0,10);let X=w(J,f,-se*.007,T-Z*.823,re,.002,.0065,ee*.634,1.2,se*-.53,10).geometry.attributes.color;for(let ce=0;ce<X.count;ce++)X.setXYZ(ce,1.01,1.103,1.18);A(J,f,[[se*.02,-.043,.61*re],[se*.021,-.063,.815*re],[se*.016,-.098,re]],.0018,.955,8)}h(J,f,[[-.131,.005,.006,-se*.023,.043],[-.121,.011,.01,-se*.021,.046],[-.099,.011,.012,-se*.018,.046],[-.08,.013,.013,-se*.014,.04],[-.059,.017,.017,-se*.01,.027],[-.046,.01,.015,-se*.003,.014]],16,16,(F,T,Z,te,re,ee,Se)=>[re+Z*Fe(F),T,ee+te*rt(F),.83+.08*Fe(Se*rn*3)]);for(let F=0;F<3;F++)w(J,y,se*(.041+F*4e-4),.033+.017*F,-.023,.003,.005,.005,.76,0,10);x(J),K.push({s:se,bend:oe,hand:J})}let ne=t(s,0,1.525,.074);ne.add(e);let _e=(se,me,de,$,B=0)=>new lt().makeRotationFromEuler(new fn($,0,B,"ZXY")).setPosition(se,me,de),xe=(se,me,de)=>new lt().makeTranslation(se,me,de);function Te(se,me,de,$,B=0){let W=de*(1-B),ae=rt(me),J=Fe(me),ie=Fe(se*1.95),oe=.011*W*J,F=_t(_a-.016*W*rt(me*2+.06)-.005*W+.001*ie,.548,B);r.position.set(oe,F,0),r.rotation.set(.016+.035*W+.006*ie+.119*B,-.075*ae*W+.009*Fe(se*.67),.017*J*W-.008*Fe(se*.96),"YXZ"),ne.rotation.set(-.024+.028*Fe(se*.91)-.008*Fe(2*me)*W-.108*B,$+.039*Fe(.63*se)+.061*W*ae,-.019+.013*Fe(1.08*se)-.01*W*J,"YXZ");let T={};for(let{s:Z,pant:te,shoe:re}of L){let ee=((me/Ni+(Z===1?0:.5))%1+1)%1,Se=.2976-1.24*ee,X=.076,ce=-.09*(1-gt(ee/.1));if(ee>.482){let fe=gt((ee-.482)/.118);ce=.665*fe,X+=.093*fe,Se+=.085*fe}if(ee>.6){let fe=(ee-.6)/.4;Se=-.3614+.659*gt(fe)-.496*fe*(1-fe)*(1-2*fe),X=.169+.032*Fe(rn*fe)-.093*gt(fe),ce=.665-.755*gt(fe)+.066*Fe(Ni*fe)}X=Qt(X,.076*rt(ce)+.167*Qt(0,Fe(ce))+.075*Qt(0,-Fe(ce))),X=_t(.076,X,W),ce*=W,Se=_t(_t(.026*Z,Se,W),.41+.027*Z,B);let ve=_t(Z*(.094-.022*W+.004*W*Fe(se*.62)),Z*.129,B);re.position.set(ve,X-.076*rt(ce),Se-.076*Fe(ce)),re.rotation.set(ce,Z*(.086-.051*W+.102*B),0,"YXZ");let ue=Z*.073+oe,O=.011*Z*W*ae,M=ve-ue,z=F-X,E=Se-O,v=Math.atan2(-E,z),b=bp(M*M+z*z+E*E),U=Math.acos(zc(.9996,b/_t(.769+.015*W,.805,B))),I=v-U,V=v+U,Q=Math.atan2(M,z),Y=.5*b/rt(U),he=_e(ue,F,O,I,Q).scale(gs(1,Y/.399,1)),Me=gs(0,-.399,0).applyMatrix4(he),be=_e(Me.x,Me.y,Me.z,V,Q).scale(gs(1,Y/.399,1)).multiply(xe(0,.399,0));te(he,be),T[Z]=[Math.tan(-I),O]}for(let{s:Z,bend:te,hand:re}of K){let ee=_t(.071+Z*(.287*ae+.071*J)*W+.017*Fe(se*1.49+Z),-.175,B),Se=_t(.084+.056*W+.01*Z*ae*W,.119,B),X=ee-_t(.311+(.038-.084*Z*ae)*W,ee+1.091,B),ce=_e(Z*.181,1.303,.015,ee,Se*Z),ve=gs(0,-.27,0).applyMatrix4(ce),ue=_e(ve.x,ve.y,ve.z,X,_t(-.027+.043*W,-.99,B)*Z);ue.clone().multiply(xe(0,-.256,0)).decompose(re.position,re.quaternion,re.scale),re.rotateY(-Z*_t(.77-.39*W+.075*Fe(se*1.31+Z),1.44,B)),re.rotateX(.093+B*.07+.047*W*Z*J),re.scale.set(.95,.914,.954),te(ce,ue.multiply(xe(0,.27,0)))}for(let[Z,te,re]of H){let[ee,Se]=T[Z],X=r.rotation.y;for(let ce=0;ce<re.length;ce+=3){let ve=re[ce],ue=re[ce+1],O=re[ce+2];if(ue>.954)continue;let M=Dh((.937-ue)*2),z=gt(M),E=Se+X*ve+(_a-ue)*r.rotation.x,v=gt((O+.092)*6),b=gt((.94-ue)*9),U=_t(ee,0,gt(B))*Qt(0,_a-ue)*(1-.25*z),I=.008*Fe(se*2.6+13*ve+15*O)+.007*ae,V=O+b*(E+U*(U>0?.38+.78*v:1.05-.81*v))+z*(I*(.21+W)-.029*W),Q=ve+Z*z*(.006+.009*Fe(me*Z)*W),Y=ue+z*Ui(U)*.18,he=(Q-.075*Z)/.104,Me=.131-.029*M;if(Ui(he)<1){let Oe=Me*bp(1-he*he)+.007,Ge=E+U;V=_t(V,O>-.021?Qt(V,Ge+Oe):zc(V,Ge-Oe),b)}if(B===0){te.array[ce]=Q,te.array[ce+1]=Y,te.array[ce+2]=V;continue}let be=gt((.934-ue)*8),fe=gt((O+.042)*7),Le=gt((.795-ue)*3.45),j=-.137-.207*Fe(1.87*Le)+.012*Fe(24*ve)*Le+.16*fe,ye=.767-.166*gt((Le-.582)*2.34)+.007*Fe(44*ve)*Le,Re=.067+.24*Le,Ue=.941-.028*Le+.007*Fe(4.9*Le+12*ve),Pe=Z*_t(.224+.021*Fe(15*O+6*ue),.153,gt((fe-.61)*2.64)),we=_t(ve,Pe,gt((O+.145)*10)*be),Ne=_t(O,_t(j,Re,fe),be),De=_t(ue,_t(ye,Ue,fe),be);te.array[ce]=_t(Q,we,B),te.array[ce+1]=_t(Y,De,B),te.array[ce+2]=_t(V,Ne,B)}te.needsUpdate=!0}}return Te(0,0,0,0),{root:n,pose:Te}}async function wp(i,e,t){let n=document.getElementById("view");await t(.05,"Verifica della grafica 3D");let r=n.getContext("webgl2",{alpha:!1,antialias:e,depth:!0,powerPreference:e?"default":"high-performance",preserveDrawingBuffer:!1});if(!r||r.isContextLost())throw new Error("WebGL 2 non \xE8 disponibile in questo browser.");let s=new xc({canvas:n,context:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!1});s.shadowMap.enabled=!0,s.shadowMap.type=e?Ho:_l;let o=!1;s.debug.onShaderError=()=>{o=!0};let a=new Os,l=new Un(48,innerWidth/innerHeight,.055,560);e||(l.near=.037);let c={},d=Array.from(document.querySelectorAll("script[data-texture]"),R=>R.dataset.texture).filter(R=>!e||!R.match(/N[.](jpg|webp)$/)),u=0;async function p(R){let _=new Image;if(await new Promise((N,q)=>{let H=setTimeout(()=>q(new Error("Tempo esaurito per "+R)),16e3);_.onload=()=>{clearTimeout(H),N()},_.onerror=()=>{clearTimeout(H),q(new Error("Immagine non leggibile \xB7 "+R))},_.src=i(R)}),e&&Math.max(_.width,_.height)>730&&!R.startsWith("head")){let N=document.createElement("canvas"),q=(R==="sky.jpg"?1536:704)/Math.max(_.width,_.height);N.width=Math.round(_.width*q),N.height=Math.round(_.height*q),N.getContext("2d").drawImage(_,0,0,N.width,N.height),_=N}let P=c[R]=new Nn(_);P.colorSpace=kt,P.anisotropy=e?1:4,P.needsUpdate=!0,u++}for(let R=0;R<d.length;R+=4)await Promise.all(d.slice(R,R+4).map(p)),await t(.08+.41*u/d.length,"Materiali \xB7 "+u+" di "+d.length);let f=R=>{if(!c[R])throw Error("Manca il materiale "+R);return c[R].clone()};await t(.54,"Costruzione del borgo e delle campagne");let g=Wd(a,f,e);g.village=mp(a,f,e),g.blocks.push(...g.village.blocks);let y=a.children.filter(R=>!R.isLight&&R!==g.sun.target),m=a.fog,h=_p(a,f,e),w=!1;g.inside=R=>{w=R>=0;for(let _ of y)_.visible=!w;return a.fog=w?null:m,h(R)},e&&(g.sun.shadow.mapSize.set(1024,1024),g.sun.shadow.normalBias=.024),await t(.72,"Preparazione del personaggio");let A=yp(f),x=Sp(f,A);a.add(x.root);let S=new Tr(15004415,0);S.position.set(-1,.78,.11),a.add(S),await t(.82,"Illuminazione e ombre"),e&&(s.toneMapping=El,s.toneMappingExposure=1.55,a.traverse(R=>{R.material&&R.material.isShaderMaterial&&R.material.uniforms.pan&&(R.material.fragmentShader=R.material.fragmentShader.replace("#include <colorspace_fragment>",`#include <tonemapping_fragment>
#include <colorspace_fragment>`))}));let C=e?null:Ex(s,l);function D(R=1){let _=Math.min(devicePixelRatio*(e?1:1.18),Math.sqrt((e?105e4:245e4)/(innerWidth*innerHeight)))*R;s.setPixelRatio(_),s.setSize(innerWidth,innerHeight,!1),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),C&&C.resize()}D();function G(R,_,P=0){if(S.intensity=P>0?.74:0,w?(g.sun.position.copy(sa).multiplyScalar(39).add(_),g.sun.target.position.copy(_)):g.update(R,l,_),C?C.show(a,P):s.render(a,l),o)throw new Error("Il driver grafico ha rifiutato un effetto 3D.");if(r.isContextLost())throw new Error("Il browser ha interrotto la grafica 3D.")}return await t(.92,"Prima inquadratura"),{body:x,camera:l,draw:G,resize:D,renderer:s,world:g,scene:a}}function Ex(i,e){let t=new _i(4,4,{depthTexture:new Zr(4,4),type:i.extensions.has("EXT_color_buffer_float")?Cr:hi}),n=new Os,r=new Kr(-1,1,1,-1,0,1),s={frame:{value:t.texture},dep:{value:t.depthTexture},px:{value:new Ke},sun:{value:new pe},focal:{value:0}},o=new yn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
 varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 u;uniform sampler2D frame,dep;uniform vec2 px;uniform vec3 sun;uniform float focal;
 float depthAt(vec2 p){return .037/(1.-texture2D(dep,p).r*.999934);}
 float hash(vec2 p){return fract(52.982*fract(.06711*p.x+.0058388*p.y));}
 void main(){
 vec3 col=texture2D(frame,u).rgb;
 float z=depthAt(u);float h=hash(gl_FragCoord.xy);
 vec2 diff=sun.xy-u;
 float light=sun.z;
 float rad=length(diff*vec2(px.y/px.x,1.));
 float aos=0.;vec3 accum=vec3(0);float w=0.;
 float coc=focal>.0?clamp(1.-focal/z,0.,1.)*min(13.,.009/px.y):0.;
 float blur=max(.74,coc);
 for(int i=0;i<12;i++){
 float j=float(i);float a=2.4*j+h*1.9;vec2 v=vec2(cos(a),sin(a))*sqrt((j+.5)/12.);
 float q=depthAt(u+v*px*clamp(25./z,2.,21.));
 float delta=z-q;
 aos+=smoothstep(.02,.12,delta)*(1.-smoothstep(.13,.59,delta));
 vec2 off=u+v*px*blur;
 float fac=coc>1.?smoothstep(focal*.94,focal*1.18,depthAt(off)):1.;
 accum+=texture2D(frame,off).rgb*fac;w+=fac;
 }
 col=mix(col,accum/max(w,.001),w/(w+mix(19.,.1,smoothstep(.87,2.,coc))));
 col*=1.-min(.33,aos*.049);
 if(light>0.){
 float shafts=0.;
 for(int i=0;i<16;i++){
 float f=(float(i)+h)*.042; vec2 at=u+diff*f;
 shafts+=smoothstep(30.,150.,depthAt(at))*(1.-f);
 }
 col+=vec3(1.,.71,.35)*light*(.028*shafts*exp(-rad*2.6)+.11*exp(-rad*3.2));
 }
 float vig=dot(u-.5,u-.5);
 col*=1.28-.98*vig;
 col*=vec3(1.03,1.,.984);
 col=max(vec3(0.),col-.005);
 col=(col*(1.72*col+.38))/(col*(1.63*col+1.06)+.34);
 col=mix(vec3(dot(col,vec3(.25,.65,.1))),col,1.0);
 col+=vec3(.0015,.002,.004)*(1.-col);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h-.5)*.014;
 }`});return n.add(new nt(new dn(2,2),o)),{resize(){t.setSize(i.domElement.width,i.domElement.height),s.px.value.set(1/t.width,1/t.height)},show(a,l){let c=sa.clone().transformDirection(e.matrixWorldInverse),d=Math.max(0,Math.min(1,(-c.z-.34)*1.8));c.applyMatrix4(e.projectionMatrix),s.sun.value.set(.5+.5*c.x,.5+.5*c.y,d),s.focal.value=l,i.setRenderTarget(t),i.render(a,e),i.setRenderTarget(null),i.render(n,r)}}}var kc={prologo:[9.46,[.18,"La mia poetica nasce da una convinzione."],[2.89,`La poesia deve essere capace di stimolare
l\u2019immaginazione dell\u2019uomo,`],[6.69,"permettendogli di superare i limiti della realt\xE0."]],sensi:[5.28,[.17,`Sono soprattutto la vista e l\u2019udito
a stimolare la nostra immaginazione.`]],canto:[22.72,[.02,`Un canto lontano, il rumore del vento
tra le onde del mare,`],[3.64,`il muggito di un animale che giunge
attenuato dalla distanza`],[6.83,`sono suoni che suscitano in noi
particolari suggestioni poetiche.`],[11.27,"La loro origine ci appare lontana o indistinta"],[14.45,`e, proprio per questo, essi lasciano spazio
alla nostra immaginazione.`],[18.71,`Chiamo questa mia concezione
poetica del vago e dell\u2019indefinito.`]],bambino:[12.58,[.19,`Ma esiste anche un altro elemento
fondamentale della mia poetica.`],[4.13,"La rimembranza."],[5.47,`Quando eravamo bambini,
la nostra immaginazione era spontanea`],[9.1,`e il mondo ci appariva pieno
di meraviglie e di possibilit\xE0.`]],ricordo:[8.03,[.05,`La rimembranza, cio\xE8 il ricordo
del passato e soprattutto dell\u2019infanzia,`],[4.28,`ci permette di recuperare almeno in parte
quelle antiche sensazioni.`]],vista:[9.75,[.03,`Ho osservato che un paesaggio
diventa particolarmente suggestivo`],[3.77,`quando la nostra vista \xE8 ostacolata
da qualche elemento,`],[7.17,"come una siepe, un albero o una torre."]],mente:[8.8,[.04,"Perch\xE9 accade questo?"],[1.12,`Perch\xE9 quando i nostri occhi
non possono vedere oltre un ostacolo,`],[4.87,`la nostra mente comincia a immaginare
ci\xF2 che si nasconde dietro di esso.`]],desiderio:[11.32,[.04,`L\u2019uomo desidera l\u2019infinito,
ma vive in una realt\xE0 finita.`],[3.09,"Attraverso la poesia e l\u2019immaginazione,"],[5.58,`egli pu\xF2, almeno per un istante,
superare i confini di quella realt\xE0`],[8.85,"e provare il piacere dell\u2019indefinito."]]};function Tp(i){let e=F=>i("sound-"+F+".mp3"),t=["aria","passo0","passo1","passo2","passo3","campane","rondini","fronde","poesia",...Object.keys(kc)],n={},r={},s=!1,o,a,l,c,d=!1,u=!1,p=!1,f=null,g=-2,y=0,m=-1,h=-1,w=-1,A=4,x=13,S=1,C=0,D=null,G=.8,R=!1,_=(F,T=0,Z=1)=>Math.min(Z,Math.max(T,F)),P=()=>performance.now()*.001;function N(F,T){let Z=o.createGain();return Z.gain.value=T,Z.connect(F),Z}function q(F,T,Z=.1){if(!F)return;let te=o.currentTime;F.gain.cancelScheduledValues(te),F.gain.setTargetAtTime(T,te,Z)}function H(F){return r[F]?r[F]:r[F]=Promise.resolve().then(async()=>{let T=e(F),Z;if(T.startsWith("data:")){let te=atob(T.slice(T.indexOf(",")+1)),re=new Uint8Array(te.length);for(let ee=0;ee<te.length;ee++)re[ee]=te.charCodeAt(ee);Z=re.buffer}else Z=await(await fetch(T)).arrayBuffer();return n[F]=await o.decodeAudioData(Z)}).catch(()=>null)}function K(F,T,Z=0,te=1,re=19e3,ee=0,Se=Z){if(!o||!n[F]||u||p)return;let X=o.createBufferSource();X.buffer=n[F],X.playbackRate.value=te;let ce=N(l,T),ve=o.currentTime+ee;if(o.createStereoPanner){let ue=o.createStereoPanner();ue.connect(ce),ue.pan.setValueAtTime(Z,ve),Se!==Z&&ue.pan.linearRampToValueAtTime(Se,ve+X.buffer.duration/te),ce=ue}if(re<18e3){let ue=o.createBiquadFilter();ue.type="lowpass",ue.frequency.value=re,ue.Q.value=.42,ue.connect(ce),ce=ue}X.connect(ce),X.start(ve)}function L(){if(!d){d=!0;try{o=new(window.AudioContext||window.webkitAudioContext),a=N(o.destination,p?0:s?.115:.93),l=N(a,0),c=N(l,1.52)}catch{R=!0,o=null}o&&(H("aria").then(F=>{if(!F)return;let T=Math.round(F.sampleRate*.45);for(let te=0;te<F.numberOfChannels;te++){let re=F.getChannelData(te);for(let ee=0;ee<T;ee++){let Se=re.length-T+ee,X=ee/T*Math.PI*.5;re[Se]=re[Se]*Math.cos(X)+re[ee]*Math.sin(X)}}let Z=o.createBufferSource();Z.buffer=F,Z.loop=!0,Z.loopStart=T/F.sampleRate,Z.loopEnd=F.duration,Z.connect(c),Z.start(0,Z.loopStart),q(l,f?.key==="poesia"?.14:f?.41:1,.48)}),t.forEach(H))}o&&o.state!=="running"&&!u&&o.resume().catch(()=>{})}function le(F,T){let Z=(m+1+Math.floor(Math.random()*3))%4;m=Z;let te=.91+Math.random()*.12+.075*G,re=F?-.13:.13,ee=(.92+Math.random()*.26)*(.58+.74*T);if(K("passo"+Z,ee,re,te,3700+10500*G),G>.02)K("passo"+Z,ee*.19*G,-.45,te,2800,.026),K("passo"+Z,ee*.11*G,.36,te,1900,.059);else if(n.fronde){let Se=o.createBufferSource();Se.buffer=n.fronde;let X=N(l,0),ce=o.currentTime;X.gain.linearRampToValueAtTime(ee*.2,ce+.047),X.gain.linearRampToValueAtTime(0,ce+.23),Se.playbackRate.value=1.28+Math.random()*.4,Se.connect(X),Se.start(ce,1+Math.random()*2,.4)}}function ne(F,T,Z,te,re=!1){if(!d||u)return;let ee=h<0?0:_(F-h,0,.2);if(h=F,C+=ee,f&&!f.done&&!f.virtual){let X=f,ce=P(),ve=xe();if((!X.watch||ve>X.checkAt+.025)&&(X.watch=ce,X.checkAt=ve),ce-X.watch>(X.wait?6:2.2)){if(X.offset=ve,X.watch=ce,X.node){X.node.onended=null;try{X.node.stop()}catch{}X.node=null}X.el?se(X):me(X)}}if(!o)return;G=1-_((Z-.2)/.1),w!==(re?-1:G)&&(q(c,re?.18:1.79-.56*G,.4),w=re?-1:G),f&&xe()>=f.duration&&!f.done&&(f.done=!0,q(l,1,.7));let Se=o.currentTime;if(T>.12&&f?.key!=="poesia"&&!p){y+=ee*T*2.15;let X=Number.isFinite(te)?Math.floor(te/Math.PI):Math.floor(y);X!==D&&Se-g>.205&&(le(X&1,T),g=Se),D=X}else D=null;if(!re&&!p&&(!f||f.done)){if(C>=x&&G>.55&&(K("campane",.33,-.31,.985,5200),x=C+65+Math.random()*26),C>=A){let X=(Math.random()-.5)*1.36;K("rondini",.55+Math.random()*.24,X,.88+Math.random()*.25,14900,0,-.8*X),A=C+12+Math.random()*14}C>=S&&G<.66&&(K("fronde",.73+Math.random()*.35,-.3+Math.random()*.61,.81+Math.random()*.28,17800,0,.28),S=C+7+Math.random()*7)}}function _e(){return f?.duration??39.32}function xe(){let F=f;if(!F)return 0;if(F.done)return F.duration;if(F.wait)return F.offset;if(F.el&&F.el.ended)return F.duration;let T=F.el&&!F.virtual?F.el.currentTime:F.clock?F.offset+(u&&F.virtual?F.hold:F.virtual?P():o.currentTime)-F.base:F.offset;return _(T,0,F.duration)}function Te(){if(!f)return;let F=f;if(f=null,F.el&&(F.el.pause(),F.el.removeAttribute("src"),F.el.load()),F.node){q(F.gain,0,.009);try{F.node.stop(o.currentTime+.045)}catch{}}q(l,1,.42)}function se(F){F!==f||F.virtual||(F.el&&(F.offset=Math.max(F.offset,F.el.currentTime||0),F.el.pause(),F.el.onerror=null,F.el=null),F.wait=!1,F.virtual=!0,F.clock=!0,F.hold=F.base=P())}function me(F){if(F!==f)return;F.wait=!1;let T=()=>se(F);try{F.el=new Audio(e(F.key)),F.el.muted=p,F.el.onerror=T,F.el.currentTime=F.offset,u||F.el.play().catch(T)}catch{T()}}function de(F,T=0){L(),Te();let Z=F==="poesia"?39.32:kc[F]?.[0];if(!Z)return;let te=f={key:F,offset:_(T,0,Z),duration:Z,wait:!0};if(te.offset>=Z){te.done=!0;return}if(R||o.state==="closed")return me(te);q(l,F==="poesia"?.14:.41,.18);let re=ee=>{if(te!==f||te.el||te.virtual)return;if(!ee)return me(te);let Se=te.node=o.createBufferSource();Se.buffer=ee,te.gain=N(a,0),Se.connect(te.gain),te.wait=!1,te.base=o.currentTime,te.clock=!0,q(te.gain,F==="poesia"?1:1.09,.005),Se.onended=()=>{f===te&&(te.done=!0,q(l,1,.75))};try{Se.start(0,te.offset)}catch{me(te)}};n[F]?re(n[F]):H(F).then(re)}let $=new Set;function B(F,T){let Z=new Audio("voci/"+F+".mp3");return $.add(Z),Z.muted=p,Z.volume=_(T),u||Z.play().catch(()=>{}),Z}function W(F){$.delete(F),F.pause(),F.removeAttribute("src"),F.load()}function ae(F){if(u!==!!F){u=!!F,h=-1;for(let T of $)u?T.pause():T.ended||T.play().catch(()=>{});o&&(u?o.suspend():o.resume()).catch(()=>{}),!(!f||f.done)&&(f.watch=0,f.virtual?u?f.hold=P():f.base+=P()-f.hold:f.el&&(u?f.el.pause():f.el.play().catch(()=>{})))}}function J(){return!!f?.virtual}function ie(F){p=!!F,!p&&d&&L(),q(a,p?0:s?.115:.93,.025),f?.el&&(f.el.muted=p);for(let T of $)T.muted=p}function oe(F){s=F,q(a,p?0:F?.115:.93,F?.08:.36)}return{reading:oe,bus:()=>({ctx:o,world:l,fx:K,media:B,release:W}),start:L,update:ne,mute:ie,pause:ae,silent:J,recite:()=>de("poesia"),memory:F=>de(F),stop:Te,seek:F=>de(f?.key??"poesia",F),time:xe,duration:_e}}var ft=i=>document.getElementById(i),Ep=i=>document.getElementById("raw-"+i).textContent.trim(),Rt=Tp(Ep),{min:_s,max:vs,atan2:Nr,sin:Dn,cos:gi,exp:Cp,hypot:Fi,PI:xs,abs:oi}=Math,Ti=(i,e=0,t=1)=>vs(e,_s(t,i)),Vc=(i,e,t,n)=>i+(e-i)*(1-Cp(-n*t)),Uh=(i,e,t,n)=>i+Nr(Dn(e-i),gi(e-i))*(1-Cp(-n*t)),fo=i=>Ti(i)**2*(3-2*Ti(i)),Ap=(i=0,e=0,t=0)=>new pe(i,e,t),wi=(i,e)=>ft(i).hidden=!e,Nh=(i,e)=>ft(i).querySelector("use").setAttribute("href","#"+e),Bi=new Set;async function Cx(i,e,t){i!=="portrait"&&Rt.start();let{camera:n,body:r,draw:s,resize:o,world:a,renderer:l}=await wp(Ep,e,t),c=68,d=0,u="home",p=0,f=performance.now(),g=!1,y=!1,m=!1,h=!1,w=!1,A=!1,x=0,S=-2,C=0,D=0,G=3.08,R=0,_=0,P=0,N=0,q=0,H=!1,K=0,L=0,le=-.38,ne=null,_e=0,xe=0,Te=0,se=0,me=0,de=1,$=0,B="",W=!0,ae=0,J=0,ie=0,oe=0,F=window.canti;function T(){return z?["biblioteca","casa","falegname","telaio"][z.door.room]:S<-9?S>-24.65&&Fi(x+6.23,S+23.78)<5.4?"gradini":x<=10&&Fi(x-7.5,S+20.4)<5.05?"festa":x<-2.52&&x>-7.7&&S>-16.8&&S<-9.56?"campana":oi(x)<10.3&&S>-24.67?"piazza":"vie":S<12.1?oi(x)>8.9?"vie":x>-3.64&&x<2.8&&S>.86&&S<6.35?"silvia":x>-3.64&&x<3.64&&S>-2.8&&S<=.86?"rimembri":x>4&&S>0?"orti":S>=6.35?"porta":"borgo":x<-10?S<34?"grano":"covoni":x>10?S<36?"vigna":"oliveto":S>43&&oi(x)<7?"infinito":S>=34?"colle":S>19&&gi(C)<-.54?"sguardo":oi(x-di(S))<2.15?"sentiero":"prato"}F.connect({position:Rt.time,finalToggle(){h&&(ft("audio").click(),!w)||ve(!w)},unmute(){h&&ft("audio").click()},mix(Ce){Ce&&B&&(Rt.stop(),B="",be("words","")),Rt.reading(Ce)}});let Z=r.root,te=Ap(),re=ft("view"),ee=()=>{Bi.clear(),_e=xe=0,ne=null,ft("stick").firstElementChild.style.transform=""};function Se(Ce){wi("doorTags",Ce==="walk"&&!z),u=document.body.dataset.mode=Ce;for(let[k,ge]of[["cover","home"],["foot","home"],["road","walk"],["loc","walk"],["end","end"],["closeup","portrait"],["recital","poem"]])wi(k,ge===u);wi("brand",u!=="walk"),ft("words").textContent="",ft("cue").textContent=""}function X(Ce,k=4){ft("cue").textContent=Ce,$=p+k}function ce(Ce){y||(y=!0,ft("fade").style.opacity=1,ee(),setTimeout(()=>{Ce(),f=performance.now(),jn(0),requestAnimationFrame(()=>{y=!1,ft("fade").style.opacity=0})},345))}function ve(Ce){w=Ce,Rt.pause(Ce||g),u==="poem"&&F.external(Rt.time(),39.32,!Ce,!1,h),Nh("pauseBtn",Ce?"play":"pause"),ft("pauseBtn").setAttribute("aria-label",Ce?"Riprendi":"Pausa")}function ue(Ce){g=Ce,wi("curtain",Ce),ee(),Rt.pause(g||w),F.pause(g),f=performance.now(),ft("mt").textContent=u==="home"?"Comandi":"Pausa",ft("resume").textContent=u==="home"?"Indietro":"Riprendi",g?(ft("resume").focus({preventScroll:!0}),ft("curtain").scrollTop=0):ft("resume").blur()}let O=vh(a.blocks),M=O,z=null,E=null,v=!1,b=!1,U=[],I=-1,V=0,Q=new Set,Y=0,he=Yd(Oe),Me=a.doors.map((Ce,k)=>{let ge=document.createElement("button");return ge.className="pin",ge.textContent=yc[Ce.room],ge.hidden=!0,ge.onclick=()=>{ge.blur(),Le(Ce)?Pe(Ce):Oe(k)},ft("doorTags").appendChild(ge),ge}),be=(Ce,k)=>{let ge=ft(Ce);ge.textContent!==k&&(ge.textContent=k)};function fe(Ce){be("where",Ce),wi("where",!!Ce)}function Le(Ce){return Fi(x-Ce.x,S-Ce.d)<2.28&&(x-Ce.x)*Ce.nx+(S-Ce.d)*Ce.nd>0}function j(Ce){z||u!=="walk"||g||y||(b=Ce,wi("atlas",Ce),ee(),Rt.pause(Ce),F.pause(Ce),f=performance.now(),Ce?(he(x,S,C,U),ft("atlas").scrollTop=0,ft("dismiss").focus({preventScroll:!0})):ft("dismiss").blur())}function ye(){let Ce=u==="walk"&&!z;if(wi("doorTags",Ce),wi("openMap",Ce),!Ce)return;let k=Ap();for(let ge=0;ge<a.doors.length;ge++){let Ee=a.doors[ge],Ie=Me[ge],Ae=Fi(x-Ee.x,S-Ee.d),Be=(x-Ee.x)*Ee.nx+(S-Ee.d)*Ee.nd;k.set(Ee.x+.26*Ee.nx,1.85,-Ee.d-.26*Ee.nd).project(n);let ze=Ae<5.4&&Be>.27&&oi(k.x)<(innerWidth>690?.84:.67)&&oi(k.y)<.6&&oi(k.z)<1&&O.pointClear(x,S,Ee.x+.44*Ee.nx,Ee.d+.44*Ee.nd);ze&&(Ie.style.left=(k.x+1)*50+"%",Ie.style.top=(1-k.y)*50+"%"),Ie.hidden=!ze}}function Re(){z&&(z=null,a.inside(-1),M=O),E=null,U=[],I=-1,V=0,fe(""),ft("words").textContent=""}function Ue(Ce){d=0,c=68,C=P=Ce,D=N=q=oe=_=0,G=3.08,ee()}function Pe(Ce){u!=="walk"||z||!Ce||!Le(Ce)||(De(!1),Rt.stop(),B="",ce(()=>{z={...a.inside(Ce.room),door:Ce},M=vh(z.blocks,$d),v=H,H=!0,x=0,S=1.4,E=null,Ue(0),ft("words").textContent="",X("Trascina per guardarti intorno.",3),fe("Interno")}))}function we(){let Ce=z.door;Rt.stop(),B="",De(!1),ce(()=>{Re(),x=Ce.x+Ce.nx*1.46,S=Ce.d+Ce.nd*1.46,H=v,Ue(Nr(Ce.nx,Ce.nd)),X("Di nuovo nel borgo.",2.3)})}function Ne(){u==="walk"&&(z?we():E?Pe(E):oa(x,S)?wt():X("Avvicinati a una porta segnata sulla mappa.",3))}function De(Ce){m=Ce,V=0,Ce||(U=[],I=-1,$=0),ft("auto").querySelector("span").textContent=Ce?"Fermati":"Verso la siepe",Nh("auto",Ce?"pause":"path"),Ce&&(D=0,G=3.08,d=0)}function Oe(Ce){if(b&&j(!1),z||u!=="walk")return;De(!1);let[,k,ge,Ee]=In[Ce];if(Ee&&Le(Ee)){Pe(Ee);return}let Ie=O.route(x,S,k,ge);if(!Ie.length){X("Fai qualche passo in uno spazio aperto e riprova.");return}U=Ie,I=Ce,De(!0),X("Verso "+In[Ce][0],2.1)}function Ge(){let Ce=I,k=In[Ce]?.[3];De(!1),q=0,k?(C=P=Nr(-k.nx,-k.nd),X(matchMedia("(pointer: coarse)").matches?"Tocca Entra per aprire la porta.":"Premi E per entrare.",3.5)):Number.isFinite(In[Ce][4])?(C=P=In[Ce][4],D=In[Ce][5]||0,H=!0,d=In[Ce][7]||0,X("",0)):Ce===gh?X("Siediti sulla pietra per ascoltare L\u2019infinito."):X(In[Ce][0],2.4)}Ze("openMap",()=>j(!0)),Ze("dismiss",()=>j(!1)),Ze("use",Ne);for(let[Ce,k]of[["front",-.99],["angle",-.38],["profile",.57]])Ze(Ce,()=>{le=k,D=0,de=1});function st(Ce=!1){Re(),De(!1),Rt.stop(),ve(!1),B="",Se(Ce?"portrait":"home"),S=29,x=di(S),le=-.38,D=0,de=1,se=0,N=0,J=0,Z.visible=!0,H=!1,ie=p}function at(Ce=-10.8){Re(),Q.clear(),A=!1,Y=0,Rt.start(),Rt.stop(),ve(!1),Se("walk"),De(!1),d=0,c=68,S=Ce,x=di(S),q=oe=N=R=P=D=C=L=se=0,H=!1,G=3.08,Ce<-9&&(x=.26,C=P=xs,D=.025),K=S>38?3:S>25?2:S>10?1:0,B="",X(S>42?"Accomodati sulla pietra.":"\xC8 sabato. Si fa sera.",3.3)}function wt(){u!=="walk"||z||!oa(x,S)||(ee(),De(!1),Rt.stop(),B="",Se("poem"),Te=me=0,ae=S,ie=x,J=0,se=0,H=!1,Z.visible=!0,ft("time").value=0,ve(!1),Rt.start())}function ut(){Rt.recite(),J=1,ve(!1)}function Ye(){if(u==="home"){ft("start").click();return}if(u==="walk"){if(z)return;m?De(!1):oa(x,S)?wt():Oe(gh)}else u==="poem"?ve(!w):u==="end"&&ft("again").click()}function Qe(){u==="walk"&&(H=!H,d=0,D=0,G=3.08,X(H?"In prima persona":"In terza persona",1.5))}function Ze(Ce,k){ft(Ce).onclick=ge=>{ge.currentTarget.blur(),k()}}Ze("start",()=>{Rt.start(),ce(()=>at())}),Ze("portrait",()=>ce(()=>st(!0)));function vt(){jn(0);let Ce=u==="portrait"||u==="home"?"Giacomo-Leopardi.png":"Recanati-1819.png";re.toBlob(k=>{if(!k)return;let ge=document.createElement("a");ge.href=URL.createObjectURL(k),ge.download=Ce,document.body.appendChild(ge),ge.click(),ge.remove(),setTimeout(()=>URL.revokeObjectURL(ge.href),3e4)},"image/png")}Ze("photo",vt),Ze("back",()=>ce(()=>st())),Ze("home",()=>{ue(!1),ce(()=>st())}),Ze("restart",()=>ce(()=>at())),Ze("summit",()=>{Rt.start(),ue(!1),ce(()=>at(46.72))}),Ze("again",()=>{Se("poem"),Te=3,me=0,ut()}),Ze("stand",()=>ce(()=>at(46.35))),Ze("auto",Ye),Ze("sit",wt),Ze("camera",Qe),Ze("audio",()=>{h=!h,h&&F.mute(),Rt.mute(h),Nh("audio",h?"silent":"sound"),ft("audio").setAttribute("aria-label",h?"Attiva audio":"Disattiva audio")}),Ze("pauseBtn",()=>ve(!w)),Ze("options",()=>ue(!0)),Ze("resume",()=>ue(!1)),document.fullscreenEnabled||wi("expand",!1),Ze("expand",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>X("Schermo intero non disponibile"))}),ft("time").oninput=Ce=>{J||(Te=3,ut()),Rt.seek(+Ce.target.value)};function Mt(){o(+ft("quality").value)}ft("quality").onchange=Mt,window.addEventListener("resize",Mt),document.addEventListener("visibilitychange",()=>{document.hidden&&u!=="home"&&!g&&!b&&ue(!0)}),window.addEventListener("blur",ee),window.addEventListener("keydown",Ce=>{if(window.halted||Ce.altKey||Ce.metaKey||Ce.ctrlKey||y)return;let k=Ce.code;if(k==="Escape"){b?j(!1):u==="portrait"&&!g?ft("back").click():ue(!g);return}if(!g){if(u==="walk"&&k==="KeyM"&&!z){Ce.preventDefault(),Ce.repeat||j(!b);return}if(!b){if(u==="walk"&&k.startsWith("Arrow")&&Ce.preventDefault(),k==="KeyE"&&u==="walk"){Ce.preventDefault(),Ce.repeat||Ne();return}if(k==="KeyP"&&!Ce.repeat){vt();return}if(!(["Space","Enter"].includes(k)&&document.activeElement?.tagName==="BUTTON")&&!(Ce.target.tagName==="INPUT"&&k.startsWith("Arrow"))){if(["Space","Enter","KeyV","KeyF","KeyC"].includes(k)){if(Ce.preventDefault(),Ce.repeat)return;k==="KeyC"?Qe():k==="KeyV"?ft("audio").click():k==="KeyF"?ft("expand").click():Ye();return}Bi.add(k),u==="portrait"&&k.startsWith("Arrow")&&(le+=(k==="ArrowLeft"?-1:1)*.115)}}}}),window.addEventListener("keyup",Ce=>Bi.delete(Ce.code)),re.onpointerdown=Ce=>{!g&&!y&&(re.setPointerCapture(Ce.pointerId),ne=[Ce.pointerId,Ce.clientX,Ce.clientY])},re.onpointermove=Ce=>{if(!ne||ne[0]!==Ce.pointerId)return;let k=(Ce.clientX-ne[1])/_s(innerHeight,innerWidth)*3.5,ge=(Ce.clientY-ne[2])/innerHeight;ne=[Ce.pointerId,Ce.clientX,Ce.clientY],u==="portrait"&&(le-=k,D=Ti(D+ge,-.27,.29)),(u==="poem"||u==="end")&&(me-=k),u==="walk"&&(oi(k)+oi(ge)>.001&&(d=0),C-=k,D=Ti(D+ge*1.34,-.41,.55),L=0)},re.onlostpointercapture=()=>ne=null,re.onwheel=Ce=>{u==="portrait"?de=Ti(de+Ce.deltaY*.001,.72,2.6):G=Ti(G+Ce.deltaY*.0025,1.56,4.45)};let Tt=ft("stick");function Jt(Ce){let k=Tt.getBoundingClientRect(),ge=(Ce.clientX-k.left)/k.width-.5,Ee=(Ce.clientY-k.top)/k.height-.5,Ie=vs(.33,Fi(ge,Ee));_e=ge/Ie,xe=-Ee/Ie,Tt.firstElementChild.style.transform="translate("+_e*30+"px,"+-xe*30+"px)"}Tt.onpointerdown=Ce=>{Tt.setPointerCapture(Ce.pointerId),Jt(Ce)},Tt.onpointermove=Ce=>{Tt.hasPointerCapture(Ce.pointerId)&&Jt(Ce)},Tt.onlostpointercapture=()=>{_e=xe=0,Tt.firstElementChild.style.transform=""};let qt=(Ce,k)=>+(Bi.has(Ce)||Bi.has(k)),Bt=(Ce,k,ge,Ee,Ie,Ae,Be)=>{n.position.set(Ce,k,ge),n.lookAt(Ee,Ie,Ae),n.fov=Be,n.updateProjectionMatrix(),n.updateMatrixWorld()};function $t(Ce,k,ge,Ee,Ie){Z.position.set(x,Ce,-S),Z.rotation.y=k,r.pose(p,N,Ee,ge,Ie),te.set(x,Ce+1,-S)}function Kn(Ce,k){let ge="";for(let Ee of Ce)k>=Ee[0]&&(ge=Ee[1]);!ft("subs").checked&&!Rt.silent()&&(ge=""),ft("words").textContent!==ge&&(ft("words").textContent=ge)}function jn(Ce){p+=Ce;let k=n.aspect<.8,ge=n.aspect,Ee=0;if(u==="home"||u==="portrait"){let Be=to(S),ze=u==="home",He=ze?-.32+.045*Dn((p-ie)*.24):le,Xe=ze?1.61:de*1.42,$e=-1.12+.021*Dn(p*.94);$t(Be,$e,.11+.018*gi(p*.69),0,0);let et=x+Dn($e)*.09,Je=-S+gi($e)*.09,dt=ze&&!k?Xe*_s(.174,ge*.092):!k&&ge>1.28?Xe*.057:0,At=ze?1.422:1.475+vs(0,1-de)*.134;Bt(et+Dn(He)*Xe,Be+1.54+D,Je+gi(He)*Xe,et-dt*gi(He),Be+At,Je+dt*Dn(He),ze?k?32:22:k?_s(38,17.7/ge):18.5),Ee=Xe*.947}else if(u==="walk"){let Be=qt("KeyD","ArrowRight")-qt("KeyA","ArrowLeft")+_e,ze=qt("KeyW","ArrowUp")-qt("KeyS","ArrowDown")+xe,He=Ti(Fi(Be,ze)),Xe=Bi.has("ShiftLeft")||Bi.has("ShiftRight");He>.08&&m&&De(!1),(He>.08||Bi.has("KeyL")||Bi.has("KeyJ"))&&(d=0),c=Vc(c,H&&d?d:68,4.7,Ce);let $e=x,et=S;if(m){let Zt=Ce*2.48;for(;Zt>0&&U.length;){let[on,un]=U[0],Qn=on-x,ei=un-S,va=Fi(Qn,ei);if(va<.02){U.shift();continue}let Gc=_s(va,Zt);Zt-=Gc,P=Uh(P,Nr(Qn,ei),10,Ce),ne||(C=Uh(C,Nr(Qn,ei),4.5,Ce)),[x,S]=O.slide(x,S,Qn*Gc/va,ei*Gc/va),Fi(on-x,un-S)<.025&&U.shift()}V=Fi($e-x,et-S)<2e-4?V+Ce:0,U.length?V>1&&(De(!1),X("Riprendi il cammino con le frecce.",3)):Ge()}else{C+=Ce*1.78*(+Bi.has("KeyL")-Bi.has("KeyJ"));let Zt=gi(C)*Be+Dn(C)*ze,on=gi(C)*ze-Dn(C)*Be,un=Nr(Zt,on);if(He>.025&&(P=Uh(P,un,16,Ce)),q=Vc(q,He*(z?Xe?2.05:1.25:Xe?3.35:1.62),He>.04?13:24,Ce),q>.012){let Qn=He>.025?un:P;[x,S]=M.slide(x,S,Dn(Qn)*q*Ce,gi(Qn)*q*Ce)}!z&&He>.1&&p>Y&&(oi(x)>38.48||S<-35.48||S>59.48)&&(X("Qui finisce la parte esplorabile di Recanati.",3),Y=p+6)}let Je=Fi(x-$e,S-et);oe=Vc(oe,Ti(Je/vs(1e-4,Ce*1.3)),15,Ce),N+=Je*xs*2/(Xe&&!z?1.68:m?1.55:1.31),_=Vc(_,-Ti(Nr(Dn(C-P),gi(C-P)),-.5,.5),5,Ce);let dt=z?0:Ir(x,S),At=Dn(C),zt=gi(C),Vt=H?68:k?58:52,Dt=G*(k?1.14:1),tt=k?.05:.26,Kt=-Dt*At+tt*zt,It=-Dt*zt-tt*At,sn=H?0:M.cameraReach(x,S,Kt,It);!H&&!z&&S<10.2&&S>7.8&&(sn=_s(sn,.83));let $i=H||sn*Dt<.68;if(Z.visible=!$i,$t(dt,xs-P,_,oe,0),$i){let Zt=dt+1.537+.014*oe*Dn(2*N);Bt(x,Zt,-S,x+At,Zt-.051-D,-S-zt,c+(k?(68-c)*.7:0))}else{let Zt=x+Kt*sn,on=S+It*sn,un=fo(1-Ti((sn*Dt-.67)/1.68)),Qn=dt+1.09+un*.33,ei=vs((z?0:Ir(Zt,on))+.34,_s(z?3.05:dt+5,Qn+sn*Dt*(.19+D)));Bt(Zt,ei,-on,x+At*.18+sn*tt*zt,Qn,-S-zt*.18+sn*tt*At,Vt)}E=z?null:a.doors.find(Le),ye();let Vn=z?z.name:qd(x,S);be("sceneName",Vn),z||fe(m?In[I][0]+" \xB7 "+Math.round(Fi(x-In[I][1],S-In[I][2]))+" m":"");let Oi=!z&&oa(x,S);wi("use",!!z||!!E&&!m),wi("sit",Oi&&!m),wi("auto",!z&&(!E&&!Oi||m));let Yt=z?"Esci":E?"Entra \xB7 "+yc[E.room]:"";Yt&&ft("use").lastElementChild.textContent!==Yt&&(ft("use").lastElementChild.textContent=Yt),Oi&&!A&&(X("Siediti davanti alla siepe."),A=!0),Oi||(A=!1);let Fn=z?["bambino","ricordo","sensi","canto"][z.door.room]:S>37&&oi(x)<7?"vista":S>15&&oi(x)<10?"sensi":S>15&&x<-10?"canto":S>15&&x>10?"desiderio":S>11.9&&S<15&&oi(x)<3?"prologo":null;if(B&&!z&&S<9&&(Rt.stop(),B="",be("words","")),B){let Zt=Rt.time();Kn(kc[B].slice(1),Zt),Zt>=Rt.duration()-.02&&(ft("words").textContent="",B="",Rt.stop())}Fn&&!B&&!F.isReading()&&!Q.has(Fn)&&(B=Fn,Q.add(B),Rt.memory(B)),Rt.update(p,oe,z?0:Ti(vs(S+2,oi(x)>26?28:0)/50),N,!!z)}else{w||(Te+=Ce);let Be=fo(Te/1.16);x=ie*(1-Be),S=ae+(48-ae)*Be,se=fo((Te-1.05)/1.22);let ze=Rt.time();Te>=2.78&&!J&&u==="poem"&&ut();let He=to(S),Xe=P+Nr(Dn(-P),gi(-P))*Be;Z.visible=!0,$t(He,xs-Xe,-.1*Dn(p*.54),.93*Dn(Be*xs),se),N+=Ce*9.4*Dn(Be*xs);let $e=fo((ze-2.45)/30),et=me+.21+1.9*fo((Te+ze*.26)/10)+.31*$e,Je=(3.3-.98*fo(Te/7)-.67*$e)*(k?1.26:1),dt=He+1.63-.45*se+.15*Dn(xs*$e),At=x-.12*se,zt=He+1.09-.16*se+.153*$e,Vt=vs(-49.42,-S+gi(et)*Je);Bt(x+Dn(et)*Je,dt,Vt,At,zt,-S-.05,49-16*$e),Ee=Je*.97,u==="poem"&&J&&(ft("time").value=ze,ze>=39.29&&(Se("end"),Rt.stop(),J=0,me=0)),u==="end"&&(Bt(x+2.74,He+1.39,-49.08,x-.5,He+1.06,-47.45,39),Ee=2.94),Rt.update(p,0,1,N)}ft("cue").style.opacity=p<$?"1":"0",u==="walk"?F.show(T(),"game"):u==="portrait"?F.show("ritratto","portrait"):u==="poem"?(F.show("infinito","final"),F.external(Rt.time(),39.32,!w,!1,h)):F.close();let Ie=a.village.update(p,x,S,C,Rt.bus(),u==="walk"&&!z,Ce,F.isReading()),Ae=ft("words");u==="walk"&&!z&&!B&&Ie&&ft("subs").checked?(Ae.dataset.who!==Ie[0]&&(Ae.dataset.who=Ie[0]),be("words",Ie[1])):Ae.dataset.who&&(delete Ae.dataset.who,!B&&u==="walk"&&be("words","")),s(p,te,Ee)}function dr(Ce){if(window.halted){Rt.pause(!0);return}let k=Ti((Ce-f)/1e3,0,u==="poem"?.45:.15);f=Ce,!y&&!g&&!b&&!document.hidden&&!(w&&u==="poem"&&!ne)&&jn(k),requestAnimationFrame(dr)}if(i==="portrait"?st(!0):i==="silvia"?(at(3.04),x=-1.96,Ue(-1.47),D=-.187,H=!0,d=49,X("",0)):at(i==="summit"?46.72:void 0),jn(0),window.halted){Rt.pause(!0);return}window.gameReady(e),f=performance.now(),requestAnimationFrame(dr)}window.stopWorld=()=>{window.canti.close(),Rt.stop(),Rt.pause(!0)};window.runScene=Cx;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

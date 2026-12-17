(()=>{var df=0,Cu=1,pf=2;var Ho=1,xl=2,zi=3,Ii=0,Sn=1,ht=2,sr=0,Vr=1,Ar=2,Ru=3,Iu=4,mf=5,Mr=100,gf=101,xf=102,_f=103,vf=104,yf=200,bf=201,Mf=202,Sf=203,Xa=204,qa=205,wf=206,Tf=207,Af=208,Ef=209,Cf=210,Rf=211,If=212,Pf=213,Lf=214,_l=0,vl=1,yl=2,Gr=3,bl=4,Ml=5,Sl=6,wl=7,Tl=0,Df=1,Uf=2,or=0,Nf=1,Ff=2,Bf=3,Of=4,zf=5,Al=6,kf=7,_u="attached",Vf="detached",Pu=300,jr=301,Qr=302,El=303,Cl=304,Wo=306,un=1e3,br=1001,Ya=1002,ti=1003,Gf=1004;var Xo=1005;var Xn=1006,Rl=1007;var ki=1008;var ci=1009,Lu=1010,Du=1011,Xs=1012,Il=1013,Er=1014,gi=1015,Cr=1016,Pl=1017,Ll=1018,qs=1020,Uu=35902,Nu=35899,Fu=1021,Bu=1022,Yn=1023,Us=1026,Ys=1027,Dl=1028,Ul=1029,Ou=1030,Nl=1031;var Fl=1033,qo=33776,Yo=33777,Zo=33778,Jo=33779,Bl=35840,Ol=35841,zl=35842,kl=35843,Vl=36196,Gl=37492,Hl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Jl=37813,$l=37814,Kl=37815,jl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,rc=36492,sc=36494,oc=36495,ac=36283,lc=36284,cc=36285,uc=36286;var So=2300,Za=2301,Wa=2302,vu=2400,yu=2401,bu=2402;var Hf=3200,Rr=3201;var hc=0,Wf=1,Pn="",Ht="srgb",Hr="srgb-linear",wo="linear",qt="srgb";var kr=7680;var Mu=519,Xf=512,qf=513,Yf=514,zu=515,Zf=516,Jf=517,$f=518,Kf=519,Su=35044;var ku="300 es",Ri=2e3,To=2001;var nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Ja=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Cp(i,e){return(i%e+e)%e}function Gc(i,e,t){return(1-t)*i+t*e}function po(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==p||d!==g){let m=1-a,h=l*f+c*p+d*g+u*y,w=h>=0?1:-1,A=1-h*h;if(A>Number.EPSILON){let S=Math.sqrt(A),C=Math.atan2(S,h*w);m=Math.sin(m*C)/S,a=Math.sin(a*C)/S}let v=a*w;if(l=l*m+f*v,c=c*m+p*v,d=d*m+g*v,u=u*m+y*v,m===1-a){let S=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=S,c*=S,d*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+d*u+l*p-c*f,e[t+1]=l*g+d*f+c*u-a*p,e[t+2]=c*g+d*p+a*f-l*u,e[t+3]=d*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(r/2),u=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*d*u+c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u-f*p*g;break;case"YXZ":this._x=f*d*u+c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u+f*p*g;break;case"ZXY":this._x=f*d*u-c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u-f*p*g;break;case"ZYX":this._x=f*d*u-c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u+f*p*g;break;case"YZX":this._x=f*d*u+c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u-f*p*g;break;case"XZY":this._x=f*d*u-c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(d-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-r*a,this._w=o*d-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},de=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),d=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new de,Uh=new ln,pt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],p=n[5],g=n[8],y=r[0],m=r[3],h=r[6],w=r[1],A=r[4],v=r[7],S=r[2],C=r[5],D=r[8];return s[0]=o*y+a*w+l*S,s[3]=o*m+a*A+l*C,s[6]=o*h+a*v+l*D,s[1]=c*y+d*w+u*S,s[4]=c*m+d*A+u*C,s[7]=c*h+d*v+u*D,s[2]=f*y+p*w+g*S,s[5]=f*m+p*A+g*C,s[8]=f*h+p*v+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*s*d+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,f=a*l-d*s,p=c*s-o*l,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(r*c-d*n)*y,e[2]=(a*n-r*o)*y,e[3]=f*y,e[4]=(d*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new pt;function Vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=Ao("canvas");return i.style.display="block",i}var Nh={};function Ns(i){i in Nh||(Nh[i]=!0,console.warn(i))}function Qf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Fh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===qt&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pn?wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var Nt=Rp();function tr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Ao("canvas")),ys.width=e.width,ys.height=e.height;let r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=tr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tr(t[n]/255)*255):t[n]=tr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xc(r[o].image)):s.push(Xc(r[o]))}else s=Xc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pp=0,qc=new de,On=class i extends nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=br,r=br,s=Xn,o=ki,a=Yn,l=ci,c=i.DEFAULT_ANISOTROPY,d=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Zs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Pu;On.DEFAULT_ANISOTROPY=1;var zt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(p+1)/2,S=(h+1)/2,C=(d+f)/4,D=(u+y)/4,V=(g+m)/4;return A>v&&A>S?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=C/n,s=D/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=C/r,s=V/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=D/s,r=V/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-d)*(f-d));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-y)/w,this.z=(f-d)/w,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new On(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends On{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends On{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(e=new de(1/0,1/0,1/0),t=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),ya.subVectors(this.max,mo),bs.subVectors(e.a,mo),Ms.subVectors(e.b,mo),Ss.subVectors(e.c,mo),pr.subVectors(Ms,bs),mr.subVectors(Ss,Ms),Fr.subVectors(bs,Ss);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Fr.z,Fr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Fr.z,0,-Fr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Fr.y,Fr.x,0];return!Yc(t,bs,Ms,Ss,ya)||(t=[1,0,0,0,1,0,0,0,1],!Yc(t,bs,Ms,Ss,ya))?!1:(ba.crossVectors(pr,mr),t=[ba.x,ba.y,ba.z],Yc(t,bs,Ms,Ss,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new de,new de,new de,new de,new de,new de,new de,new de],Ai=new de,va=new Pi,bs=new de,Ms=new de,Ss=new de,pr=new de,mr=new de,Fr=new de,mo=new de,ya=new de,ba=new de,Br=new de;function Yc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Br.fromArray(i,s);let a=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=t.dot(Br),d=n.dot(Br);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Lp=new Pi,go=new de,Zc=new de,ni=class{constructor(e=new de,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(go,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(Zc)),this.expandByPoint(go.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new de,Jc=new de,Ma=new de,gr=new de,$c=new de,Sa=new de,Kc=new de,Wr=class{constructor(e=new de,t=new de(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Jc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=gr.dot(this.direction),l=-gr.dot(Ma),c=gr.lengthSq(),d=Math.abs(1-o*o),u,f,p,g;if(d>0)if(u=o*l-a,f=o*a-l,g=s*d,u>=0)if(f>=-g)if(f<=g){let y=1/d;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jc).addScaledVector(Ma,f),p}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),r=Ki.dot(Ki)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,r,s){$c.subVectors(t,e),Sa.subVectors(n,e),Kc.crossVectors($c,Sa);let o=this.direction.dot(Kc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,e);let l=a*this.direction.dot(Sa.crossVectors(gr,Sa));if(l<0)return null;let c=a*this.direction.dot($c.cross(gr));if(c<0||l+c>o)return null;let d=-a*gr.dot(Kc);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,r,s,o,a,l,c,d,u,f,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,d,u,f,p,g,y,m)}set(e,t,n,r,s,o,a,l,c,d,u,f,p,g,y,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=f,h[3]=p,h[7]=g,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*d,p=o*u,g=a*d,y=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*d,p=l*u,g=c*d,y=c*u;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*d,p=l*u,g=c*d,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*d,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*d,p=o*u,g=a*d,y=a*u;t[0]=l*d,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*d,t[4]=y-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=f*u+y,t[5]=o*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*d,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Up)}lookAt(e,t,n){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),xr.crossVectors(n,si),xr.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),xr.crossVectors(n,si)),xr.normalize(),wa.crossVectors(si,xr),r[0]=xr.x,r[4]=wa.x,r[8]=si.x,r[1]=xr.y,r[5]=wa.y,r[9]=si.y,r[2]=xr.z,r[6]=wa.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],p=n[13],g=n[2],y=n[6],m=n[10],h=n[14],w=n[3],A=n[7],v=n[11],S=n[15],C=r[0],D=r[4],V=r[8],R=r[12],_=r[1],P=r[5],F=r[9],Y=r[13],k=r[2],te=r[6],L=r[10],le=r[14],ie=r[3],xe=r[7],ge=r[11],Ae=r[15];return s[0]=o*C+a*_+l*k+c*ie,s[4]=o*D+a*P+l*te+c*xe,s[8]=o*V+a*F+l*L+c*ge,s[12]=o*R+a*Y+l*le+c*Ae,s[1]=d*C+u*_+f*k+p*ie,s[5]=d*D+u*P+f*te+p*xe,s[9]=d*V+u*F+f*L+p*ge,s[13]=d*R+u*Y+f*le+p*Ae,s[2]=g*C+y*_+m*k+h*ie,s[6]=g*D+y*P+m*te+h*xe,s[10]=g*V+y*F+m*L+h*ge,s[14]=g*R+y*Y+m*le+h*Ae,s[3]=w*C+A*_+v*k+S*ie,s[7]=w*D+A*P+v*te+S*xe,s[11]=w*V+A*F+v*L+S*ge,s[15]=w*R+A*Y+v*le+S*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],h=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*p-n*l*p)+y*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*d-s*l*d)+m*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*d-n*c*d)+h*(-r*a*d-t*l*u+t*a*f+r*o*u-n*o*f+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],h=e[15],w=u*m*c-y*f*c+y*l*p-a*m*p-u*l*h+a*f*h,A=g*f*c-d*m*c-g*l*p+o*m*p+d*l*h-o*f*h,v=d*y*c-g*u*c+g*a*p-o*y*p-d*a*h+o*u*h,S=g*u*l-d*y*l-g*a*f+o*y*f+d*a*m-o*u*m,C=t*w+n*A+r*v+s*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=w*D,e[1]=(y*f*s-u*m*s-y*r*p+n*m*p+u*r*h-n*f*h)*D,e[2]=(a*m*s-y*l*s+y*r*c-n*m*c-a*r*h+n*l*h)*D,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*p-n*l*p)*D,e[4]=A*D,e[5]=(d*m*s-g*f*s+g*r*p-t*m*p-d*r*h+t*f*h)*D,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*D,e[7]=(o*f*s-d*l*s+d*r*c-t*f*c-o*r*p+t*l*p)*D,e[8]=v*D,e[9]=(g*u*s-d*y*s-g*n*p+t*y*p+d*n*h-t*u*h)*D,e[10]=(o*y*s-g*a*s+g*n*c-t*y*c-o*n*h+t*a*h)*D,e[11]=(d*a*s-o*u*s-d*n*c+t*u*c+o*n*p-t*a*p)*D,e[12]=S*D,e[13]=(d*y*r-g*u*r+g*n*f-t*y*f-d*n*m+t*u*m)*D,e[14]=(g*a*r-o*y*r-g*n*l+t*y*l+o*n*m-t*a*m)*D,e[15]=(o*u*r-d*a*r+d*n*l-t*u*l-o*n*f+t*a*f)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+n,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,f=s*c,p=s*d,g=s*u,y=o*d,m=o*u,h=a*u,w=l*c,A=l*d,v=l*u,S=n.x,C=n.y,D=n.z;return r[0]=(1-(y+h))*S,r[1]=(p+v)*S,r[2]=(g-A)*S,r[3]=0,r[4]=(p-v)*C,r[5]=(1-(f+h))*C,r[6]=(m+w)*C,r[7]=0,r[8]=(g+A)*D,r[9]=(m-w)*D,r[10]=(1-(f+y))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ws.set(r[0],r[1],r[2]).length(),o=ws.set(r[4],r[5],r[6]).length(),a=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);let c=1/s,d=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=d,Ei.elements[5]*=d,Ei.elements[6]*=d,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ri,l=!1){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===Ri)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===To)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ri,l=!1){let c=this.elements,d=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===Ri)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===To)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new de,Ei=new lt,Dp=new de(0,0,0),Up=new de(1,1,1),xr=new de,wa=new de,si=new de,Oh=new lt,zh=new ln,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,kh=new de,Ts=new ln,ji=new lt,Ta=new de,xo=new de,Fp=new de,Bp=new ln,Vh=new de(1,0,0),Gh=new de(0,1,0),Hh=new de(0,0,1),Wh={type:"added"},Op={type:"removed"},As={type:"childadded",child:null},jc={type:"childremoved",child:null},pn=class i extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new de,t=new hn,n=new ln,r=new de(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new pt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return kh.copy(e).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(xo,Ta,this.up):ji.lookAt(Ta,xo,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(ji),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new de(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new de,Qi=new de,Qc=new de,er=new de,Es=new de,Cs=new de,Xh=new de,eu=new de,tu=new de,nu=new de,iu=new zt,ru=new zt,su=new zt,yr=class i{constructor(e=new de,t=new de,n=new de){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ci.subVectors(r,t),Qi.subVectors(n,t),Qc.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(Qi),l=Ci.dot(Qc),c=Qi.dot(Qi),d=Qi.dot(Qc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*d)*f,g=(o*d-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return iu.setScalar(0),ru.setScalar(0),su.setScalar(0),iu.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,n),su.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(iu,s.x),o.addScaledVector(ru,s.y),o.addScaledVector(su,s.z),o}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),Qi.subVectors(e,t),Ci.cross(Qi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ci.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Es.subVectors(r,n),Cs.subVectors(s,n),eu.subVectors(e,n);let l=Es.dot(eu),c=Cs.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,r);let d=Es.dot(tu),u=Cs.dot(tu);if(d>=0&&u<=d)return t.copy(r);let f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Es,o);nu.subVectors(e,s);let p=Es.dot(nu),g=Cs.dot(nu);if(g>=0&&p<=g)return t.copy(s);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Cs,a);let m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return Xh.subVectors(s,r),a=(u-d)/(u-d+(p-g)),t.copy(r).addScaledVector(Xh,a);let h=1/(m+y+f);return o=y*h,a=f*h,t.copy(n).addScaledVector(Es,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=Cp(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ou(o,s,e+1/3),this.g=ou(o,s,e),this.b=ou(o,s,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Nt.workingToColorSpace(kn.copy(this),e),Math.round(Et(kn.r*255,0,255))*65536+Math.round(Et(kn.g*255,0,255))*256+Math.round(Et(kn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(kn.copy(this),t);let n=kn.r,r=kn.g,s=kn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Ht){Nt.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,r=kn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Aa);let n=Gc(_r.h,Aa.h,t),r=Gc(_r.s,Aa.s,t),s=Gc(_r.l,Aa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new He;He.NAMES=ed;var zp=0,Li=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Vr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==Mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ai=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bn=new de,Ea=new $e,kp=0,an=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=po(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ei(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=po(t,this.array)),t}setX(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=po(t,this.array)),t}setY(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=po(t,this.array)),t}setW(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),n=ei(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),n=ei(n,this.array),r=ei(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),n=ei(n,this.array),r=ei(r,this.array),s=ei(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Su&&(e.usage=this.usage),e}};var Xr=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vp=0,di=new lt,au=new pn,Rs=new de,oi=new Pi,_o=new Pi,Cn=new de,it=class i extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Ro:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(oi.min,_o.min),oi.expandByPoint(Cn),Cn.addVectors(oi.max,_o.max),oi.expandByPoint(Cn)):(oi.expandByPoint(_o.min),oi.expandByPoint(_o.max))}oi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Cn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Cn.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),Cn.add(Rs)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let V=0;V<n.count;V++)a[V]=new de,l[V]=new de;let c=new de,d=new de,u=new de,f=new $e,p=new $e,g=new $e,y=new de,m=new de;function h(V,R,_){c.fromBufferAttribute(n,V),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,V),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,_),d.sub(c),u.sub(c),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(y.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),a[V].add(y),a[R].add(y),a[_].add(y),l[V].add(m),l[R].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let V=0,R=w.length;V<R;++V){let _=w[V],P=_.start,F=_.count;for(let Y=P,k=P+F;Y<k;Y+=3)h(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let A=new de,v=new de,S=new de,C=new de;function D(V){S.fromBufferAttribute(r,V),C.copy(S);let R=a[V];A.copy(R),A.sub(S.multiplyScalar(S.dot(R))).normalize(),v.crossVectors(C,R);let P=v.dot(l[V])<0?-1:1;o.setXYZW(V,A.x,A.y,A.z,P)}for(let V=0,R=w.length;V<R;++V){let _=w[V],P=_.start,F=_.count;for(let Y=P,k=P+F;Y<k;Y+=3)D(e.getX(Y+0)),D(e.getX(Y+1)),D(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new de,s=new de,o=new de,a=new de,l=new de,c=new de,d=new de,u=new de;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,f=new c.constructor(l.length*d),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*d;for(let h=0;h<d;h++)f[g++]=c[p++]}return new an(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let f=c[d],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new lt,Or=new Wr,Ca=new ni,Yh=new de,Ra=new de,Ia=new de,Pa=new de,lu=new de,La=new de,Zh=new de,Da=new de,tt=class extends pn{constructor(e=new it,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(lu.fromBufferAttribute(u,e),o?La.addScaledVector(lu,d):La.addScaledVector(lu.sub(t),d))}t.add(La)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Or.copy(e.ray).recast(e.near),!(Ca.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Ca,Yh)===null||Or.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(qh.copy(s).invert(),Or.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],h=o[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,S=A;v<S;v+=3){let C=a.getX(v),D=a.getX(v+1),V=a.getX(v+2);r=Ua(this,h,e,n,c,d,u,C,D,V),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){let w=a.getX(m),A=a.getX(m+1),v=a.getX(m+2);r=Ua(this,o,e,n,c,d,u,w,A,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],h=o[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,S=A;v<S;v+=3){let C=v,D=v+1,V=v+2;r=Ua(this,h,e,n,c,d,u,C,D,V),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){let w=m,A=m+1,v=m+2;r=Ua(this,o,e,n,c,d,u,w,A,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Gp(i,e,t,n,r,s,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ii,a),l===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:i}}function Ua(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ra),i.getVertexPosition(l,Ia),i.getVertexPosition(c,Pa);let d=Gp(i,e,t,n,Ra,Ia,Pa,Zh);if(d){let u=new de;yr.getBarycoord(Zh,Ra,Ia,Pa,u),r&&(d.uv=yr.getInterpolatedAttribute(r,a,l,c,u,new $e)),s&&(d.uv1=yr.getInterpolatedAttribute(s,a,l,c,u,new $e)),o&&(d.normal=yr.getInterpolatedAttribute(o,a,l,c,u,new de),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new de,materialIndex:0};yr.getNormal(Ra,Ia,Pa,f.normal),d.face=f,d.barycoord=u}return d}var rn=class i extends it{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(u,2));function g(y,m,h,w,A,v,S,C,D,V,R){let _=v/D,P=S/V,F=v/2,Y=S/2,k=C/2,te=D+1,L=V+1,le=0,ie=0,xe=new de;for(let ge=0;ge<L;ge++){let Ae=ge*P-Y;for(let se=0;se<te;se++){let pe=se*_-F;xe[y]=pe*w,xe[m]=Ae*A,xe[h]=k,c.push(xe.x,xe.y,xe.z),xe[y]=0,xe[m]=0,xe[h]=C>0?1:-1,d.push(xe.x,xe.y,xe.z),u.push(se/D),u.push(1-ge/V),le+=1}}for(let ge=0;ge<V;ge++)for(let Ae=0;Ae<D;Ae++){let se=f+Ae+te*ge,pe=f+Ae+te*(ge+1),fe=f+(Ae+1)+te*(ge+1),$=f+(Ae+1)+te*ge;l.push(se,pe,$),l.push(pe,fe,$),ie+=6}a.addGroup(p,ie,R),p+=ie,f+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let r in n)e[r]=n[r]}return e}function Hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var td={clone:es,merge:Vn},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Io=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new de,Jh=new $e,$h=new $e,Bn=class extends Io{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,$h),t.subVectors($h,Jh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ps=1,Qa=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(Is,Ps,e,t);r.layers=this.layers,this.add(r);let s=new Bn(Is,Ps,e,t);s.layers=this.layers,this.add(s);let o=new Bn(Is,Ps,e,t);o.layers=this.layers,this.add(o);let a=new Bn(Is,Ps,e,t);a.layers=this.layers,this.add(a);let l=new Bn(Is,Ps,e,t);l.layers=this.layers,this.add(l);let c=new Bn(Is,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends On{constructor(e=[],t=jr,n,r,s,o,a,l,c,d){super(e,t,n,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rn(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:sr});s.uniforms.tEquirect.value=t;let o=new tt(r,s),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=Xn),new Qa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ft=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Kh=new de,jh=new zt,Qh=new zt,Yp=new de,ef=new lt,Na=new de,cu=new ni,tf=new lt,uu=new Wr,Do=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(r),e.ray.intersectsSphere(cu)!==!1&&(tf.copy(r).invert(),uu.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;jh.fromBufferAttribute(r.attributes.skinIndex,e),Qh.fromBufferAttribute(r.attributes.skinWeight,e),Kh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Qh.getComponent(s);if(o!==0){let a=jh.getComponent(s);ef.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yp.copy(Kh).applyMatrix4(ef),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zs=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ir=class extends On{constructor(e=null,t=1,n=1,r,s,o,a,l,c=ti,d=ti,u,f){super(null,o,a,l,c,d,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new lt,Zp=new lt,Uo=class i{constructor(e=[],t=[]){this.uuid=Zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Zp;nf.multiplyMatrices(a,t[s]),nf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ir(t,e,e,Yn,gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new zs),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ks=class extends an{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new lt,rf=new lt,Fa=[],sf=new Pi,Jp=new lt,vo=new tt,yo=new ni,qr=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),sf.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),yo.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),rf.multiplyMatrices(n,Ls),vo.matrixWorld=rf,vo.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let l=Fa[o];l.instanceId=s,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(r*this.count),r,this.count,Dl,gi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hu=new de,$p=new de,Kp=new pt,Bi=class{constructor(e=new de(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hu.subVectors(n,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),r=this.coplanarPoint(hu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new ni,jp=new $e(.5,.5),Ba=new de,Vs=class{constructor(e=new Bi,t=new Bi,n=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],d=s[4],u=s[5],f=s[6],p=s[7],g=s[8],y=s[9],m=s[10],h=s[11],w=s[12],A=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,p-d,h-g,S-w).normalize(),r[1].setComponents(c+o,p+d,h+g,S+w).normalize(),r[2].setComponents(c+a,p+u,h+y,S+A).normalize(),r[3].setComponents(c-a,p-u,h-y,S-A).normalize(),n)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,p-f,h-m,S-v).normalize();else if(r[4].setComponents(c-l,p-f,h-m,S-v).normalize(),t===Ri)r[5].setComponents(c+l,p+f,h+m,S+v).normalize();else if(t===To)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=jp.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new de,nl=new de,of=new lt,bo=new Wr,Oa=new ni,fu=new de,af=new de,No=class extends pn{constructor(e=new it,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)tl.fromBufferAttribute(t,r-1),nl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=s,e.ray.intersectsSphere(Oa)===!1)return;of.copy(r).invert(),bo.copy(e.ray).applyMatrix4(of);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let h=d.getX(y),w=d.getX(y+1),A=za(this,e,bo,l,h,w,y);A&&t.push(A)}if(this.isLineLoop){let y=d.getX(g-1),m=d.getX(p),h=za(this,e,bo,l,y,m,g-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let h=za(this,e,bo,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=za(this,e,bo,l,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function za(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(tl.fromBufferAttribute(a,r),nl.fromBufferAttribute(a,s),t.distanceSqToSegment(tl,nl,fu,af)>n)return;fu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fu);if(!(c<e.near||c>e.far))return{distance:c,point:af.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var il=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new lt,wu=new Wr,ka=new ni,Va=new de,Yr=class extends pn{constructor(e=new it,t=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;lf.copy(r).invert(),wu.copy(e.ray).applyMatrix4(lf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){let m=c.getX(g);Va.fromBufferAttribute(u,m),cf(Va,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,y=p;g<y;g++)Va.fromBufferAttribute(u,g),cf(Va,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cf(i,e,t,n,r,s,o){let a=wu.distanceSqToPoint(i);if(a<t){let l=new de;wu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Rn=class extends On{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends On{constructor(e,t,n=Er,r,s,o,a=ti,l=ti,c,d=Us,u=1){if(d!==Us&&d!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bo=class i extends it{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new de,d=new $e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends it{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],f=[],p=[],g=0,y=[],m=n/2,h=0;w(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2));function w(){let v=new de,S=new de,C=0,D=(t-e)/n;for(let V=0;V<=s;V++){let R=[],_=V/s,P=_*(t-e)+e;for(let F=0;F<=r;F++){let Y=F/r,k=Y*l+a,te=Math.sin(k),L=Math.cos(k);S.x=P*te,S.y=-_*n+m,S.z=P*L,u.push(S.x,S.y,S.z),v.set(te,D,L).normalize(),f.push(v.x,v.y,v.z),p.push(Y,1-_),R.push(g++)}y.push(R)}for(let V=0;V<r;V++)for(let R=0;R<s;R++){let _=y[R][V],P=y[R+1][V],F=y[R+1][V+1],Y=y[R][V+1];(e>0||R!==0)&&(d.push(_,P,Y),C+=3),(t>0||R!==s-1)&&(d.push(P,F,Y),C+=3)}c.addGroup(h,C,0),h+=C}function A(v){let S=g,C=new $e,D=new de,V=0,R=v===!0?e:t,_=v===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),g++;let P=g;for(let F=0;F<=r;F++){let k=F/r*l+a,te=Math.cos(k),L=Math.sin(k);D.x=R*L,D.y=m*_,D.z=R*te,u.push(D.x,D.y,D.z),f.push(0,_,0),C.x=te*.5+.5,C.y=L*.5*_+.5,p.push(C.x,C.y),g++}for(let F=0;F<r;F++){let Y=S+F,k=P+F;v===!0?d.push(k,k+1,Y):d.push(k+1,k,Y),V+=3}c.addGroup(h,V,v===!0?1:2),h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class i extends Jt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class i extends it{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),d(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let A=new de,v=new de,S=new de;for(let C=0;C<t.length;C+=3)p(t[C+0],A),p(t[C+1],v),p(t[C+2],S),l(A,v,S,w)}function l(w,A,v,S){let C=S+1,D=[];for(let V=0;V<=C;V++){D[V]=[];let R=w.clone().lerp(v,V/C),_=A.clone().lerp(v,V/C),P=C-V;for(let F=0;F<=P;F++)F===0&&V===C?D[V][F]=R:D[V][F]=R.clone().lerp(_,F/P)}for(let V=0;V<C;V++)for(let R=0;R<2*(C-V)-1;R++){let _=Math.floor(R/2);R%2===0?(f(D[V][_+1]),f(D[V+1][_]),f(D[V][_])):(f(D[V][_+1]),f(D[V+1][_+1]),f(D[V+1][_]))}}function c(w){let A=new de;for(let v=0;v<s.length;v+=3)A.x=s[v+0],A.y=s[v+1],A.z=s[v+2],A.normalize().multiplyScalar(w),s[v+0]=A.x,s[v+1]=A.y,s[v+2]=A.z}function d(){let w=new de;for(let A=0;A<s.length;A+=3){w.x=s[A+0],w.y=s[A+1],w.z=s[A+2];let v=m(w)/2/Math.PI+.5,S=h(w)/Math.PI+.5;o.push(v,1-S)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let A=o[w+0],v=o[w+2],S=o[w+4],C=Math.max(A,v,S),D=Math.min(A,v,S);C>.9&&D<.1&&(A<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),S<.2&&(o[w+4]+=1))}}function f(w){s.push(w.x,w.y,w.z)}function p(w,A){let v=w*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function g(){let w=new de,A=new de,v=new de,S=new de,C=new $e,D=new $e,V=new $e;for(let R=0,_=0;R<s.length;R+=9,_+=6){w.set(s[R+0],s[R+1],s[R+2]),A.set(s[R+3],s[R+4],s[R+5]),v.set(s[R+6],s[R+7],s[R+8]),C.set(o[_+0],o[_+1]),D.set(o[_+2],o[_+3]),V.set(o[_+4],o[_+5]),S.copy(w).add(A).add(v).divideScalar(3);let P=m(S);y(C,_+0,w,P),y(D,_+2,A,P),y(V,_+4,v,P)}}function y(w,A,v,S){S<0&&w.x===1&&(o[A]=w.x-1),v.x===0&&v.z===0&&(o[A]=S/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function h(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},zo=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var rl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let d=n[r],f=n[r+1]-d,p=(o-d)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new $e:new de);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new de,r=[],s=[],o=[],a=new de,l=new lt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new de)}s[0]=new de,o[0]=new de;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Et(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Et(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Hu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let f=(o-s)/c-(a-s)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+u)+(l-a)/u;f*=d,p*=d,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Ga=new de,du=new Hu,pu=new Hu,mu=new Hu,Jr=class extends rl{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new de){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Ga.subVectors(r[0],r[1]).add(r[0]),c=Ga);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),du.initNonuniformCatmullRom(c.x,u.x,f.x,d.x,g,y,m),pu.initNonuniformCatmullRom(c.y,u.y,f.y,d.y,g,y,m),mu.initNonuniformCatmullRom(c.z,u.z,f.z,d.z,g,y,m)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,u.x,f.x,d.x,this.tension),pu.initCatmullRom(c.y,u.y,f.y,d.y,this.tension),mu.initCatmullRom(c.z,u.z,f.z,d.z,this.tension));return n.set(du.calc(l),pu.calc(l),mu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var ii=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rr=class i extends it{constructor(e=[new $e(0,-.5),new $e(.5,0),new $e(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new de,f=new $e,p=new de,g=new de,y=new de,m=0,h=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,h=e[w+1].y-e[w].y,p.x=h*1,p.y=-m,p.z=h*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[w+1].x-e[w].x,h=e[w+1].y-e[w].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let w=0;w<=t;w++){let A=n+w*d*r,v=Math.sin(A),S=Math.cos(A);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*v,u.y=e[C].y,u.z=e[C].x*S,o.push(u.x,u.y,u.z),f.x=w/t,f.y=C/(e.length-1),a.push(f.x,f.y);let D=l[3*C+0]*v,V=l[3*C+1],R=l[3*C+0]*S;c.push(D,V,R)}}for(let w=0;w<t;w++)for(let A=0;A<e.length-1;A++){let v=A+w*e.length,S=v,C=v+e.length,D=v+e.length+1,V=v+1;s.push(S,C,V),s.push(D,V,C)}this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},mi=class i extends Hs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fn=class i extends it{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,d=l+1,u=e/a,f=t/l,p=[],g=[],y=[],m=[];for(let h=0;h<d;h++){let w=h*f-o;for(let A=0;A<c;A++){let v=A*u-s;g.push(v,-w,0),y.push(0,0,1),m.push(A/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){let A=w+c*h,v=w+c*(h+1),S=w+1+c*(h+1),C=w+1+c*h;p.push(A,v,C),p.push(v,S,C)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qn=class i extends it{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new de,f=new de,p=[],g=[],y=[],m=[];for(let h=0;h<=n;h++){let w=[],A=h/n,v=0;h===0&&o===0?v=.5/t:h===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let C=S/t;u.x=-e*Math.cos(r+C*s)*Math.sin(o+A*a),u.y=e*Math.cos(o+A*a),u.z=e*Math.sin(r+C*s)*Math.sin(o+A*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(C+v,1-A),w.push(c++)}d.push(w)}for(let h=0;h<n;h++)for(let w=0;w<t;w++){let A=d[h][w+1],v=d[h][w],S=d[h+1][w],C=d[h+1][w+1];(h!==0||o>0)&&p.push(A,v,C),(h!==n-1||l<Math.PI)&&p.push(v,S,C)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var In=class i extends it{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new de,u=new de,f=new de;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let y=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let y=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,w=(r+1)*p+g;o.push(y,m,w),o.push(m,h,w)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cn=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yt=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oi=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ha(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $r=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends $r{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yu:s=e,a=2*t-n;break;case bu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:o=e,l=2*n-t;break;case bu:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,h=-f*m+2*f*y-f*g,w=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,A=(-1-p)*m+(1.5+p)*y+.5*g,v=p*m-p*y;for(let S=0;S!==a;++S)s[S]=h*o[d+S]+w*o[c+S]+A*o[l+S]+v*o[u+S];return s}},al=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(r-t),u=1-d;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*d;return s}},ll=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Qp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Za;var Sr=class extends li{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=So;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends li{constructor(e,t,n,r){super(e,t,n,r)}};cl.prototype.ValueTypeName="color";var ul=class extends li{constructor(e,t,n,r){super(e,t,n,r)}};ul.prototype.ValueTypeName="number";var hl=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)ln.slerpFlat(s,0,o,c-a,o,c,l);return s}},ko=class extends li{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends li{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=So;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends li{constructor(e,t,n,r){super(e,t,n,r)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nd=new dl,pl=class{constructor(e){this.manager=e!==void 0?e:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vo=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gu=new lt,uf=new de,hf=new de,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ff=new lt,Mo=new de,xu=new de,Tu=class extends ml{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new de(1,0,0),new de(-1,0,0),new de(0,0,1),new de(0,0,-1),new de(0,1,0),new de(0,-1,0)],this._cubeUps=[new de(0,1,0),new de(0,1,0),new de(0,1,0),new de(0,1,0),new de(0,0,1),new de(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mo),xu.copy(n.position),xu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xu),n.updateMatrixWorld(),r.makeTranslation(-Mo.x,-Mo.y,-Mo.z),ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff,n.coordinateSystem,n.reversedDepth)}},Go=class extends Ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kr=class extends Io{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends ml{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Au}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gl=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wu="\\[\\]\\.:\\/",e0=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",t0="[^"+Wu.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",Xu),i0=/(WCOD+)?/.source.replace("WCOD",t0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),o0=new RegExp("^"+n0+i0+r0+s0+"$"),a0=["material","materials","bones","map"],Eu=class{constructor(e,t,n){let r=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);a0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Eu;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);function qu(i,e,t,n){let r=l0(n);switch(t){case Fu:return i*e;case Dl:return i*e/r.components*r.byteLength;case Ul:return i*e/r.components*r.byteLength;case Ou:return i*e*2/r.components*r.byteLength;case Nl:return i*e*2/r.components*r.byteLength;case Bu:return i*e*3/r.components*r.byteLength;case Yn:return i*e*4/r.components*r.byteLength;case Fl:return i*e*4/r.components*r.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case sc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(i){switch(i){case ci:case Lu:return{byteLength:1,components:1};case Xs:case Du:case Cr:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case Er:case Il:case gi:return{byteLength:4,components:1};case Uu:case Nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ad(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function m0(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];i.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,S1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,U1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,V1=`#define TOON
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
}`,G1=`#define TOON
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
}`,H1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:_0,alphamap_pars_fragment:v0,alphatest_fragment:y0,alphatest_pars_fragment:b0,aomap_fragment:M0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:E0,bsdfs:C0,iridescence_fragment:R0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:U0,color_fragment:N0,color_pars_fragment:F0,color_pars_vertex:B0,color_vertex:O0,common:z0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:V0,displacementmap_pars_vertex:G0,displacementmap_vertex:H0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:$0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lm,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:rm,lights_lambert_fragment:sm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:um,lights_phong_fragment:hm,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:bm,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Em,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:Fm,normal_vertex:Bm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:r1,specularmap_fragment:s1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:u1,uv_pars_fragment:h1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:x1,backgroundCube_frag:_1,cube_vert:v1,cube_frag:y1,depth_vert:b1,depth_frag:M1,distanceRGBA_vert:S1,distanceRGBA_frag:w1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:E1,linedashed_frag:C1,meshbasic_vert:R1,meshbasic_frag:I1,meshlambert_vert:P1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:U1,meshnormal_vert:N1,meshnormal_frag:F1,meshphong_vert:B1,meshphong_frag:O1,meshphysical_vert:z1,meshphysical_frag:k1,meshtoon_vert:V1,meshtoon_frag:G1,points_vert:H1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:Y1,sprite_frag:Z1},qe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Vi={basic:{uniforms:Vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new He(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Vn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Vn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new He(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Vn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Vn([qe.points,qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Vn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Vn([qe.common,qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Vn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Vn([qe.sprite,qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Vn([qe.common,qe.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Vn([qe.lights,qe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Vi.physical={uniforms:Vn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var fc={r:0,b:0,g:0},ts=new hn,J1=new lt;function $1(i,e,t,n,r,s,o){let a=new He(0),l=s===!0?0:1,c,d,u=null,f=0,p=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function y(A){let v=!1,S=g(A);S===null?h(a,l):S&&S.isColor&&(h(S,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,v){let S=g(v);S&&(S.isCubeTexture||S.mapping===Wo)?(d===void 0&&(d=new tt(new rn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:es(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,D,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(ts)),d.material.toneMapped=Nt.getTransfer(S.colorSpace)!==qt,(u!==S||f!==S.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,u=S,f=S.version,p=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new tt(new fn(2,2),new Mn({name:"BackgroundMaterial",uniforms:es(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(S.colorSpace)!==qt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function h(A,v){A.getRGB(fc,Gu(i)),n.buffers.color.setClear(fc.r,fc.g,fc.b,v,o)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),l=v,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,h(a,l)},render:y,addToRenderList:m,dispose:w}}function K1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,P,F,Y,k){let te=!1,L=u(Y,F,P);s!==L&&(s=L,c(s.object)),te=p(_,Y,F,k),te&&g(_,Y,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,v(_,P,F,Y),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,P,F){let Y=F.wireframe===!0,k=n[_.id];k===void 0&&(k={},n[_.id]=k);let te=k[P.id];te===void 0&&(te={},k[P.id]=te);let L=te[Y];return L===void 0&&(L=f(l()),te[Y]=L),L}function f(_){let P=[],F=[],Y=[];for(let k=0;k<t;k++)P[k]=0,F[k]=0,Y[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:Y,object:_,attributes:{},index:null}}function p(_,P,F,Y){let k=s.attributes,te=P.attributes,L=0,le=F.getAttributes();for(let ie in le)if(le[ie].location>=0){let ge=k[ie],Ae=te[ie];if(Ae===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor)),ge===void 0||ge.attribute!==Ae||Ae&&ge.data!==Ae.data)return!0;L++}return s.attributesNum!==L||s.index!==Y}function g(_,P,F,Y){let k={},te=P.attributes,L=0,le=F.getAttributes();for(let ie in le)if(le[ie].location>=0){let ge=te[ie];ge===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor));let Ae={};Ae.attribute=ge,ge&&ge.data&&(Ae.data=ge.data),k[ie]=Ae,L++}s.attributes=k,s.attributesNum=L,s.index=Y}function y(){let _=s.newAttributes;for(let P=0,F=_.length;P<F;P++)_[P]=0}function m(_){h(_,0)}function h(_,P){let F=s.newAttributes,Y=s.enabledAttributes,k=s.attributeDivisors;F[_]=1,Y[_]===0&&(i.enableVertexAttribArray(_),Y[_]=1),k[_]!==P&&(i.vertexAttribDivisor(_,P),k[_]=P)}function w(){let _=s.newAttributes,P=s.enabledAttributes;for(let F=0,Y=P.length;F<Y;F++)P[F]!==_[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function A(_,P,F,Y,k,te,L){L===!0?i.vertexAttribIPointer(_,P,F,k,te):i.vertexAttribPointer(_,P,F,Y,k,te)}function v(_,P,F,Y){y();let k=Y.attributes,te=F.getAttributes(),L=P.defaultAttributeValues;for(let le in te){let ie=te[le];if(ie.location>=0){let xe=k[le];if(xe===void 0&&(le==="instanceMatrix"&&_.instanceMatrix&&(xe=_.instanceMatrix),le==="instanceColor"&&_.instanceColor&&(xe=_.instanceColor)),xe!==void 0){let ge=xe.normalized,Ae=xe.itemSize,se=e.get(xe);if(se===void 0)continue;let pe=se.buffer,fe=se.type,$=se.bytesPerElement,O=fe===i.INT||fe===i.UNSIGNED_INT||xe.gpuType===Il;if(xe.isInterleavedBufferAttribute){let G=xe.data,ae=G.stride,J=xe.offset;if(G.isInstancedInterleavedBuffer){for(let B=0;B<ie.locationSize;B++)h(ie.location+B,G.meshPerAttribute);_.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let B=0;B<ie.locationSize;B++)m(ie.location+B);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let B=0;B<ie.locationSize;B++)A(ie.location+B,Ae/ie.locationSize,fe,ge,ae*$,(J+Ae/ie.locationSize*B)*$,O)}else{if(xe.isInstancedBufferAttribute){for(let G=0;G<ie.locationSize;G++)h(ie.location+G,xe.meshPerAttribute);_.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let G=0;G<ie.locationSize;G++)m(ie.location+G);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let G=0;G<ie.locationSize;G++)A(ie.location+G,Ae/ie.locationSize,fe,ge,Ae*$,Ae/ie.locationSize*G*$,O)}}else if(L!==void 0){let ge=L[le];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(ie.location,ge);break;case 3:i.vertexAttrib3fv(ie.location,ge);break;case 4:i.vertexAttrib4fv(ie.location,ge);break;default:i.vertexAttrib1fv(ie.location,ge)}}}}w()}function S(){V();for(let _ in n){let P=n[_];for(let F in P){let Y=P[F];for(let k in Y)d(Y[k].object),delete Y[k];delete P[F]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let F in P){let Y=P[F];for(let k in Y)d(Y[k].object),delete Y[k];delete P[F]}delete n[_.id]}function D(_){for(let P in n){let F=n[P];if(F[_.id]===void 0)continue;let Y=F[_.id];for(let k in Y)d(Y[k].object),delete Y[k];delete F[_.id]}}function V(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:V,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function j1(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,n,1)}function l(c,d,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y]*f[y];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==Yn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let V=D===Cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==ci&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==gi&&!V)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:S,maxSamples:C}}function eg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Bi,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let w=s?0:n,A=w*4,v=h.clippingState||null;l.value=v,v=d(g,f,A,p);for(let S=0;S!==A;++S)v[S]=t[S];h.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let h=p+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let A=0,v=p;A!==y;++A,v+=4)o.copy(u[A]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function tg(i){let e=new WeakMap;function t(o,a){return a===El?o.mapping=jr:a===Cl&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===Cl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $s=4,id=[.125,.215,.35,.446,.526,.582],rs=20,Yu=new Kr,rd=new He,Zu=null,Ju=0,$u=0,Ku=!1,is=(1+Math.sqrt(5))/2,Js=1/is,sd=[new de(-is,Js,0),new de(is,Js,0),new de(-Js,0,is),new de(Js,0,is),new de(0,is,-Js),new de(0,is,Js),new de(-1,1,-1),new de(1,1,-1),new de(-1,1,1),new de(1,1,1)],ng=new de,mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=ng}=s;Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zu,Ju,$u),this._renderer.xr.enabled=Ku,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Cr,format:Yn,colorSpace:Hr,depthBuffer:!1},r=od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(s)),this._blurMaterial=rg(s,e,t)}return r}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Yu)}_sceneToCubeUV(e,t,n,r,s){let l=new Bn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(rd),u.toneMapping=or,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let y=new ai({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new tt(new rn,y),h=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,h=!0):(y.color.copy(rd),h=!0);for(let A=0;A<6;A++){let v=A%3;v===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[A],s.y,s.z)):v===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[A]));let S=this._cubeSize;dc(r,v*S,A>2?S:0,S,S),u.setRenderTarget(r),h&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===jr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;dc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Yu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=sd[(r-s-1)%sd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new tt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*rs-1),y=s/g,m=isFinite(s)?1+Math.floor(d*y):rs;m>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let h=[],w=0;for(let D=0;D<rs;++D){let V=D/y,R=Math.exp(-V*V/2);h.push(R),D===0?w+=R:D<m&&(w+=2*R)}for(let D=0;D<h.length;D++)h[D]=h[D]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=g,f.mipInt.value=A-n;let v=this._sizeLods[r],S=3*v*(r>A-$s?r-A+$s:0),C=4*(this._cubeSize-v);dc(t,S,C,3*v,2*v),l.setRenderTarget(t),l.render(u,Yu)}};function ig(i){let e=[],t=[],n=[],r=i,s=i-$s+1+id.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-$s?l=id[o-i+$s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,y=3,m=2,h=1,w=new Float32Array(y*g*p),A=new Float32Array(m*g*p),v=new Float32Array(h*g*p);for(let C=0;C<p;C++){let D=C%3*2/3-1,V=C>2?0:-1,R=[D,V,0,D+2/3,V,0,D+2/3,V+1,0,D,V,0,D+2/3,V+1,0,D,V+1,0];w.set(R,y*g*C),A.set(f,m*g*C);let _=[C,C,C,C,C,C];v.set(_,h*g*C)}let S=new it;S.setAttribute("position",new an(w,y)),S.setAttribute("uv",new an(A,m)),S.setAttribute("faceIndex",new an(v,h)),e.push(S),r>$s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function od(i,e,t){let n=new pi(i,e,t);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function rg(i,e,t){let n=new Float32Array(rs),r=new de(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ah(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function ad(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function ld(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function sg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===El||l===Cl,d=l===jr||l===Qr;if(c||d){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new mc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new mc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ag(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let A=0,v=w.length;A<v;A+=3){let S=w[A+0],C=w[A+1],D=w[A+2];f.push(S,C,C,D,D,S)}}else if(g!==void 0){let w=g.array;y=g.version;for(let A=0,v=w.length/3-1;A<v;A+=3){let S=A+0,C=A+1,D=A+2;f.push(S,C,C,D,D,S)}}else return;let m=new(Vu(f)?Ro:Xr)(f,1);m.version=y;let h=s.get(u);h&&e.remove(h),s.set(u,m)}function d(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function lg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function u(f,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/o,p[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,y,0,g);let h=0;for(let w=0;w<g;w++)h+=p[w]*y[w];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ug(i,e,t){let n=new WeakMap,r=new zt;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let v=a.attributes.position.count*A,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*S*4*u),D=new Eo(C,v,S,u);D.type=gi,D.needsUpdate=!0;let V=A*4;for(let _=0;_<u;_++){let P=m[_],F=h[_],Y=w[_],k=v*S*4*_;for(let te=0;te<P.count;te++){let L=te*V;p===!0&&(r.fromBufferAttribute(P,te),C[k+L+0]=r.x,C[k+L+1]=r.y,C[k+L+2]=r.z,C[k+L+3]=0),g===!0&&(r.fromBufferAttribute(F,te),C[k+L+4]=r.x,C[k+L+5]=r.y,C[k+L+6]=r.z,C[k+L+7]=0),y===!0&&(r.fromBufferAttribute(Y,te),C[k+L+8]=r.x,C[k+L+9]=r.y,C[k+L+10]=r.z,C[k+L+11]=Y.itemSize===4?r.w:1)}}f={count:u,texture:D,size:new $e(v,S)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function hg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ed=new On,cd=new Zr(1,1),Cd=new Eo,Rd=new ja,Id=new Po,ud=[],hd=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ud[r];if(s===void 0&&(s=new Float32Array(r),ud[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),Tn(t,n)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),Tn(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),Tn(t,n)}}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function Eg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(cd.compareFunction=zu,s=cd):s=Ed,t.setTexture2D(e||s,r)}function Cg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Rd,r)}function Rg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Id,r)}function Ig(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Cd,r)}function Pg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Lg(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Ng(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Fg(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Og(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function kg(i,e){i.uniform2iv(this.addr,e)}function Vg(i,e){i.uniform3iv(this.addr,e)}function Gg(i,e){i.uniform4iv(this.addr,e)}function Hg(i,e){i.uniform1uiv(this.addr,e)}function Wg(i,e){i.uniform2uiv(this.addr,e)}function Xg(i,e){i.uniform3uiv(this.addr,e)}function qg(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ed,s[o])}function Zg(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rd,s[o])}function Jg(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Id,s[o])}function $g(i,e,t){let n=this.cache,r=e.length,s=xc(t,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Cd,s[o])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Bg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Hg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return $g}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pg(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ju=/(\w+)(\])?(\[|\.)?/g;function md(i,e){i.seq.push(e),i.map[e.id]=e}function jg(i,e,t){let n=i.name,r=n.length;for(ju.lastIndex=0;;){let s=ju.exec(n),o=ju.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){md(t,c===void 0?new Qu(a,i,e):new eh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new th(a),md(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);jg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qg=37297,e2=0;function t2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xd=new pt;function n2(i){Nt._getMatrix(xd,Nt.workingColorSpace,i);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+t2(i.getShaderSource(e),a)}else return s}function i2(i,e){let t=n2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r2(i,e){let t;switch(e){case Nf:t="Linear";break;case Ff:t="Reinhard";break;case Bf:t="Cineon";break;case Of:t="ACESFilmic";break;case Al:t="AgX";break;case kf:t="Neutral";break;case zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new de;function s2(){Nt.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function a2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c2=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(c2,h2)}var u2=new Map;function h2(i,e){let t=Tt[e];if(t===void 0){let n=u2.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nh(t)}var f2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(i){return i.replace(f2,d2)}function d2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Md(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function p2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ho?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function m2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case Wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qr&&(e="ENVMAP_MODE_REFRACTION"),e}function x2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tl:e="ENVMAP_BLENDING_MULTIPLY";break;case Df:e="ENVMAP_BLENDING_MIX";break;case Uf:e="ENVMAP_BLENDING_ADD";break}return e}function _2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p2(t),c=m2(t),d=g2(t),u=x2(t),f=_2(t),p=o2(t),g=a2(s),y=r.createProgram(),m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),h.length>0&&(h+=`
`)):(m=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),h=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?Tt.tonemapping_pars_fragment:"",t.toneMapping!==or?r2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,i2("linearToOutputTexel",t.outputColorSpace),s2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=nh(o),o=vd(o,t),o=yd(o,t),a=nh(a),a=vd(a,t),a=yd(a,t),o=bd(o),a=bd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let A=w+m+o,v=w+h+a,S=gd(r,r.VERTEX_SHADER,A),C=gd(r,r.FRAGMENT_SHADER,v);r.attachShader(y,S),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function D(P){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(y)||"",Y=r.getShaderInfoLog(S)||"",k=r.getShaderInfoLog(C)||"",te=F.trim(),L=Y.trim(),le=k.trim(),ie=!0,xe=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,S,C);else{let ge=_d(r,S,"vertex"),Ae=_d(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+te+`
`+ge+`
`+Ae)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(L===""||le==="")&&(xe=!1);xe&&(P.diagnostics={runnable:ie,programLog:te,vertexShader:{log:L,prefix:m},fragmentShader:{log:le,prefix:h}})}r.deleteShader(S),r.deleteShader(C),V=new Ks(r,y),R=l2(r,y)}let V;this.getUniforms=function(){return V===void 0&&D(this),V};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,Qg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=C,this}var y2=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=y2++,this.code=e,this.usedTimes=0}};function b2(i,e,t,n,r,s,o){let a=new Co,l=new ih,c=new Set,d=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return c.add(R),R===0?"uv":`uv${R}`}function m(R,_,P,F,Y){let k=F.fog,te=Y.geometry,L=R.isMeshStandardMaterial?F.environment:null,le=(R.isMeshStandardMaterial?t:e).get(R.envMap||L),ie=le&&le.mapping===Wo?le.image.height:null,xe=g[R.type];R.precision!==null&&(p=r.getMaxPrecision(R.precision),p!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",p,"instead."));let ge=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ae=ge!==void 0?ge.length:0,se=0;te.morphAttributes.position!==void 0&&(se=1),te.morphAttributes.normal!==void 0&&(se=2),te.morphAttributes.color!==void 0&&(se=3);let pe,fe,$,O;if(xe){let ke=Vi[xe];pe=ke.vertexShader,fe=ke.fragmentShader}else pe=R.vertexShader,fe=R.fragmentShader,l.update(R),$=l.getVertexShaderID(R),O=l.getFragmentShaderID(R);let G=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),J=Y.isInstancedMesh===!0,B=Y.isBatchedMesh===!0,K=!!R.map,q=!!R.matcap,T=!!le,ne=!!R.aoMap,re=!!R.lightMap,oe=!!R.bumpMap,X=!!R.normalMap,we=!!R.displacementMap,ee=!!R.emissiveMap,ce=!!R.metalnessMap,_e=!!R.roughnessMap,me=R.anisotropy>0,N=R.clearcoat>0,b=R.dispersion>0,H=R.iridescence>0,E=R.sheen>0,x=R.transmission>0,M=me&&!!R.anisotropyMap,U=N&&!!R.clearcoatMap,I=N&&!!R.clearcoatNormalMap,z=N&&!!R.clearcoatRoughnessMap,j=H&&!!R.iridescenceMap,Z=H&&!!R.iridescenceThicknessMap,ue=E&&!!R.sheenColorMap,Me=E&&!!R.sheenRoughnessMap,be=!!R.specularMap,he=!!R.specularColorMap,Le=!!R.specularIntensityMap,Q=x&&!!R.transmissionMap,ve=x&&!!R.thicknessMap,Ce=!!R.gradientMap,Ue=!!R.alphaMap,Ie=R.alphaTest>0,ye=!!R.alphaHash,Ne=!!R.extensions,De=or;R.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(De=i.toneMapping);let Oe={shaderID:xe,shaderType:R.type,shaderName:R.name,vertexShader:pe,fragmentShader:fe,defines:R.defines,customVertexShaderID:$,customFragmentShaderID:O,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:p,batching:B,batchingColor:B&&Y._colorsTexture!==null,instancing:J,instancingColor:J&&Y.instanceColor!==null,instancingMorph:J&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Hr,alphaToCoverage:!!R.alphaToCoverage,map:K,matcap:q,envMap:T,envMapMode:T&&le.mapping,envMapCubeUVHeight:ie,aoMap:ne,lightMap:re,bumpMap:oe,normalMap:X,displacementMap:f&&we,emissiveMap:ee,normalMapObjectSpace:X&&R.normalMapType===Wf,normalMapTangentSpace:X&&R.normalMapType===hc,metalnessMap:ce,roughnessMap:_e,anisotropy:me,anisotropyMap:M,clearcoat:N,clearcoatMap:U,clearcoatNormalMap:I,clearcoatRoughnessMap:z,dispersion:b,iridescence:H,iridescenceMap:j,iridescenceThicknessMap:Z,sheen:E,sheenColorMap:ue,sheenRoughnessMap:Me,specularMap:be,specularColorMap:he,specularIntensityMap:Le,transmission:x,transmissionMap:Q,thicknessMap:ve,gradientMap:Ce,opaque:R.transparent===!1&&R.blending===Vr&&R.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Ie,alphaHash:ye,combine:R.combine,mapUv:K&&y(R.map.channel),aoMapUv:ne&&y(R.aoMap.channel),lightMapUv:re&&y(R.lightMap.channel),bumpMapUv:oe&&y(R.bumpMap.channel),normalMapUv:X&&y(R.normalMap.channel),displacementMapUv:we&&y(R.displacementMap.channel),emissiveMapUv:ee&&y(R.emissiveMap.channel),metalnessMapUv:ce&&y(R.metalnessMap.channel),roughnessMapUv:_e&&y(R.roughnessMap.channel),anisotropyMapUv:M&&y(R.anisotropyMap.channel),clearcoatMapUv:U&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:I&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&y(R.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(R.sheenRoughnessMap.channel),specularMapUv:be&&y(R.specularMap.channel),specularColorMapUv:he&&y(R.specularColorMap.channel),specularIntensityMapUv:Le&&y(R.specularIntensityMap.channel),transmissionMapUv:Q&&y(R.transmissionMap.channel),thicknessMapUv:ve&&y(R.thicknessMap.channel),alphaMapUv:Ue&&y(R.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(X||me),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!te.attributes.uv&&(K||Ue),fog:!!k,useFog:R.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:Y.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:K&&R.map.isVideoTexture===!0&&Nt.getTransfer(R.map.colorSpace)===qt,decodeVideoTextureEmissive:ee&&R.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(R.emissiveMap.colorSpace)===qt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ht,flipSided:R.side===Sn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ne&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&R.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function h(R){let _=[];if(R.shaderID?_.push(R.shaderID):(_.push(R.customVertexShaderID),_.push(R.customFragmentShaderID)),R.defines!==void 0)for(let P in R.defines)_.push(P),_.push(R.defines[P]);return R.isRawShaderMaterial===!1&&(w(_,R),A(_,R),_.push(i.outputColorSpace)),_.push(R.customProgramCacheKey),_.join()}function w(R,_){R.push(_.precision),R.push(_.outputColorSpace),R.push(_.envMapMode),R.push(_.envMapCubeUVHeight),R.push(_.mapUv),R.push(_.alphaMapUv),R.push(_.lightMapUv),R.push(_.aoMapUv),R.push(_.bumpMapUv),R.push(_.normalMapUv),R.push(_.displacementMapUv),R.push(_.emissiveMapUv),R.push(_.metalnessMapUv),R.push(_.roughnessMapUv),R.push(_.anisotropyMapUv),R.push(_.clearcoatMapUv),R.push(_.clearcoatNormalMapUv),R.push(_.clearcoatRoughnessMapUv),R.push(_.iridescenceMapUv),R.push(_.iridescenceThicknessMapUv),R.push(_.sheenColorMapUv),R.push(_.sheenRoughnessMapUv),R.push(_.specularMapUv),R.push(_.specularColorMapUv),R.push(_.specularIntensityMapUv),R.push(_.transmissionMapUv),R.push(_.thicknessMapUv),R.push(_.combine),R.push(_.fogExp2),R.push(_.sizeAttenuation),R.push(_.morphTargetsCount),R.push(_.morphAttributeCount),R.push(_.numDirLights),R.push(_.numPointLights),R.push(_.numSpotLights),R.push(_.numSpotLightMaps),R.push(_.numHemiLights),R.push(_.numRectAreaLights),R.push(_.numDirLightShadows),R.push(_.numPointLightShadows),R.push(_.numSpotLightShadows),R.push(_.numSpotLightShadowsWithMaps),R.push(_.numLightProbes),R.push(_.shadowMapType),R.push(_.toneMapping),R.push(_.numClippingPlanes),R.push(_.numClipIntersection),R.push(_.depthPacking)}function A(R,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),R.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),R.push(a.mask)}function v(R){let _=g[R.type],P;if(_){let F=Vi[_];P=td.clone(F.uniforms)}else P=R.uniforms;return P}function S(R,_){let P;for(let F=0,Y=d.length;F<Y;F++){let k=d[F];if(k.cacheKey===_){P=k,++P.usedTimes;break}}return P===void 0&&(P=new v2(i,_,R,s),d.push(P)),P}function C(R){if(--R.usedTimes===0){let _=d.indexOf(R);d[_]=d[d.length-1],d.pop(),R.destroy()}}function D(R){l.remove(R)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:S,releaseProgram:C,releaseShaderCache:D,programs:d,dispose:V}}function M2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function S2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,p,g,y,m){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=y,h.group=m),e++,h}function a(u,f,p,g,y,m){let h=o(u,f,p,g,y,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(u,f,p,g,y,m){let h=o(u,f,p,g,y,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(u,f){t.length>1&&t.sort(u||S2),n.length>1&&n.sort(f||Sd),r.length>1&&r.sort(f||Sd)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function w2(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new wd,i.set(n,[o])):r>=s.length?(o=new wd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new de,color:new He};break;case"SpotLight":t={position:new de,direction:new de,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new de,halfWidth:new de,halfHeight:new de};break}return i[e.id]=t,t}}}function A2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E2=0;function C2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R2(i){let e=new T2,t=A2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new de);let r=new de,s=new lt,o=new lt;function a(c){let d=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,g=0,y=0,m=0,h=0,w=0,A=0,v=0,S=0,C=0,D=0;c.sort(C2);for(let R=0,_=c.length;R<_;R++){let P=c[R],F=P.color,Y=P.intensity,k=P.distance,te=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=F.r*Y,u+=F.g*Y,f+=F.b*Y;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],Y);D++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let le=P.shadow,ie=t.get(P);ie.shadowIntensity=le.intensity,ie.shadowBias=le.bias,ie.shadowNormalBias=le.normalBias,ie.shadowRadius=le.radius,ie.shadowMapSize=le.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=te,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=L,p++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(F).multiplyScalar(Y),L.distance=k,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[y]=L;let le=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,le.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=le.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=le.intensity,ie.shadowBias=le.bias,ie.shadowNormalBias=le.normalBias,ie.shadowRadius=le.radius,ie.shadowMapSize=le.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=te,v++}y++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(F).multiplyScalar(Y),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=L,m++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let le=P.shadow,ie=t.get(P);ie.shadowIntensity=le.intensity,ie.shadowBias=le.bias,ie.shadowNormalBias=le.normalBias,ie.shadowRadius=le.radius,ie.shadowMapSize=le.mapSize,ie.shadowCameraNear=le.camera.near,ie.shadowCameraFar=le.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=L,g++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(Y),L.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[h]=L,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;let V=n.hash;(V.directionalLength!==p||V.pointLength!==g||V.spotLength!==y||V.rectAreaLength!==m||V.hemiLength!==h||V.numDirectionalShadows!==w||V.numPointShadows!==A||V.numSpotShadows!==v||V.numSpotMaps!==S||V.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=D,V.directionalLength=p,V.pointLength=g,V.spotLength=y,V.rectAreaLength=m,V.hemiLength=h,V.numDirectionalShadows=w,V.numPointShadows=A,V.numSpotShadows=v,V.numSpotMaps=S,V.numLightProbes=D,n.version=E2++)}function l(c,d){let u=0,f=0,p=0,g=0,y=0,m=d.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){let A=c[h];if(A.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(A.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(A.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Td(i){let e=new R2(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function I2(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Td(i),e.set(r,[a])):s>=o.length?(a=new Td(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var P2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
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
}`;function D2(i,e,t){let n=new Vs,r=new $e,s=new $e,o=new zt,a=new Oi({depthPacking:Rr}),l=new sl,c={},d=t.maxTextureSize,u={[Ii]:Sn,[Sn]:Ii,[ht]:ht},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:P2,fragmentShader:L2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let h=this.type;this.render=function(C,D,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let R=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(sr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Y=h!==zi&&this.type===zi,k=h===zi&&this.type!==zi;for(let te=0,L=C.length;te<L;te++){let le=C[te],ie=le.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let xe=ie.getFrameExtents();if(r.multiply(xe),s.copy(ie.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/xe.x),r.x=s.x*xe.x,ie.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/xe.y),r.y=s.y*xe.y,ie.mapSize.y=s.y)),ie.map===null||Y===!0||k===!0){let Ae=this.type!==zi?{minFilter:ti,magFilter:ti}:{};ie.map!==null&&ie.map.dispose(),ie.map=new pi(r.x,r.y,Ae),ie.map.texture.name=le.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let ge=ie.getViewportCount();for(let Ae=0;Ae<ge;Ae++){let se=ie.getViewport(Ae);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),F.viewport(o),ie.updateMatrices(le,Ae),n=ie.getFrustum(),v(D,V,ie.camera,le,this.type)}ie.isPointLightShadow!==!0&&this.type===zi&&w(ie,V),ie.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(R,_,P)};function w(C,D){let V=e.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new pi(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,V,f,y,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,V,p,y,null)}function A(C,D,V,R){let _=null,P=V.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)_=P;else if(_=V.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let F=_.uuid,Y=D.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let te=k[Y];te===void 0&&(te=_.clone(),k[Y]=te,D.addEventListener("dispose",S)),_=te}if(_.visible=D.visible,_.wireframe=D.wireframe,R===zi?_.side=D.shadowSide!==null?D.shadowSide:D.side:_.side=D.shadowSide!==null?D.shadowSide:u[D.side],_.alphaMap=D.alphaMap,_.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,_.map=D.map,_.clipShadows=D.clipShadows,_.clippingPlanes=D.clippingPlanes,_.clipIntersection=D.clipIntersection,_.displacementMap=D.displacementMap,_.displacementScale=D.displacementScale,_.displacementBias=D.displacementBias,_.wireframeLinewidth=D.wireframeLinewidth,_.linewidth=D.linewidth,V.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=V}return _}function v(C,D,V,R,_){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===zi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld);let Y=e.update(C),k=C.material;if(Array.isArray(k)){let te=Y.groups;for(let L=0,le=te.length;L<le;L++){let ie=te[L],xe=k[ie.materialIndex];if(xe&&xe.visible){let ge=A(C,xe,R,_);C.onBeforeShadow(i,C,D,V,Y,ge,ie),i.renderBufferDirect(V,null,Y,ge,C,ie),C.onAfterShadow(i,C,D,V,Y,ge,ie)}}}else if(k.visible){let te=A(C,k,R,_);C.onBeforeShadow(i,C,D,V,Y,te,null),i.renderBufferDirect(V,null,Y,te,C,null),C.onAfterShadow(i,C,D,V,Y,te,null)}}let F=C.children;for(let Y=0,k=F.length;Y<k;Y++)v(F[Y],D,V,R,_)}function S(C){C.target.removeEventListener("dispose",S);for(let V in c){let R=c[V],_=C.target.uuid;_ in R&&(R[_].dispose(),delete R[_])}}}var U2={[_l]:vl,[yl]:Sl,[bl]:wl,[Gr]:Ml,[vl]:_l,[Sl]:yl,[wl]:bl,[Ml]:Gr};function N2(i,e){function t(){let Q=!1,ve=new zt,Ce=null,Ue=new zt(0,0,0,0);return{setMask:function(Ie){Ce!==Ie&&!Q&&(i.colorMask(Ie,Ie,Ie,Ie),Ce=Ie)},setLocked:function(Ie){Q=Ie},setClear:function(Ie,ye,Ne,De,Oe){Oe===!0&&(Ie*=De,ye*=De,Ne*=De),ve.set(Ie,ye,Ne,De),Ue.equals(ve)===!1&&(i.clearColor(Ie,ye,Ne,De),Ue.copy(ve))},reset:function(){Q=!1,Ce=null,Ue.set(-1,0,0,0)}}}function n(){let Q=!1,ve=!1,Ce=null,Ue=null,Ie=null;return{setReversed:function(ye){if(ve!==ye){let Ne=e.get("EXT_clip_control");ye?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ve=ye;let De=Ie;Ie=null,this.setClear(De)}},getReversed:function(){return ve},setTest:function(ye){ye?G(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(ye){Ce!==ye&&!Q&&(i.depthMask(ye),Ce=ye)},setFunc:function(ye){if(ve&&(ye=U2[ye]),Ue!==ye){switch(ye){case _l:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=ye}},setLocked:function(ye){Q=ye},setClear:function(ye){Ie!==ye&&(ve&&(ye=1-ye),i.clearDepth(ye),Ie=ye)},reset:function(){Q=!1,Ce=null,Ue=null,Ie=null,ve=!1}}}function r(){let Q=!1,ve=null,Ce=null,Ue=null,Ie=null,ye=null,Ne=null,De=null,Oe=null;return{setTest:function(ke){Q||(ke?G(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(ke){ve!==ke&&!Q&&(i.stencilMask(ke),ve=ke)},setFunc:function(ke,at,ft){(Ce!==ke||Ue!==at||Ie!==ft)&&(i.stencilFunc(ke,at,ft),Ce=ke,Ue=at,Ie=ft)},setOp:function(ke,at,ft){(ye!==ke||Ne!==at||De!==ft)&&(i.stencilOp(ke,at,ft),ye=ke,Ne=at,De=ft)},setLocked:function(ke){Q=ke},setClear:function(ke){Oe!==ke&&(i.clearStencil(ke),Oe=ke)},reset:function(){Q=!1,ve=null,Ce=null,Ue=null,Ie=null,ye=null,Ne=null,De=null,Oe=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,h=null,w=null,A=null,v=null,S=null,C=null,D=new He(0,0,0),V=0,R=!1,_=null,P=null,F=null,Y=null,k=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,le=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ie)[1]),L=le>=1):ie.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),L=le>=2);let xe=null,ge={},Ae=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),pe=new zt().fromArray(Ae),fe=new zt().fromArray(se);function $(Q,ve,Ce,Ue){let Ie=new Uint8Array(4),ye=i.createTexture();i.bindTexture(Q,ye),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Ce;Ne++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ve+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return ye}let O={};O[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Gr),oe(!1),X(Cu),G(i.CULL_FACE),ne(sr);function G(Q){d[Q]!==!0&&(i.enable(Q),d[Q]=!0)}function ae(Q){d[Q]!==!1&&(i.disable(Q),d[Q]=!1)}function J(Q,ve){return u[Q]!==ve?(i.bindFramebuffer(Q,ve),u[Q]=ve,Q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),Q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function B(Q,ve){let Ce=p,Ue=!1;if(Q){Ce=f.get(ve),Ce===void 0&&(Ce=[],f.set(ve,Ce));let Ie=Q.textures;if(Ce.length!==Ie.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ne=Ie.length;ye<Ne;ye++)Ce[ye]=i.COLOR_ATTACHMENT0+ye;Ce.length=Ie.length,Ue=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Ce)}function K(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}let q={[Mr]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};q[_f]=i.MIN,q[vf]=i.MAX;let T={[yf]:i.ZERO,[bf]:i.ONE,[Mf]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[wf]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(Q,ve,Ce,Ue,Ie,ye,Ne,De,Oe,ke){if(Q===sr){y===!0&&(ae(i.BLEND),y=!1);return}if(y===!1&&(G(i.BLEND),y=!0),Q!==mf){if(Q!==m||ke!==R){if((h!==Mr||v!==Mr)&&(i.blendEquation(i.FUNC_ADD),h=Mr,v=Mr),ke)switch(Q){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}w=null,A=null,S=null,C=null,D.set(0,0,0),V=0,m=Q,R=ke}return}Ie=Ie||ve,ye=ye||Ce,Ne=Ne||Ue,(ve!==h||Ie!==v)&&(i.blendEquationSeparate(q[ve],q[Ie]),h=ve,v=Ie),(Ce!==w||Ue!==A||ye!==S||Ne!==C)&&(i.blendFuncSeparate(T[Ce],T[Ue],T[ye],T[Ne]),w=Ce,A=Ue,S=ye,C=Ne),(De.equals(D)===!1||Oe!==V)&&(i.blendColor(De.r,De.g,De.b,Oe),D.copy(De),V=Oe),m=Q,R=!1}function re(Q,ve){Q.side===ht?ae(i.CULL_FACE):G(i.CULL_FACE);let Ce=Q.side===Sn;ve&&(Ce=!Ce),oe(Ce),Q.blending===Vr&&Q.transparent===!1?ne(sr):ne(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let Ue=Q.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ee(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(Q){_!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),_=Q)}function X(Q){Q!==df?(G(i.CULL_FACE),Q!==P&&(Q===Cu?i.cullFace(i.BACK):Q===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),P=Q}function we(Q){Q!==F&&(L&&i.lineWidth(Q),F=Q)}function ee(Q,ve,Ce){Q?(G(i.POLYGON_OFFSET_FILL),(Y!==ve||k!==Ce)&&(i.polygonOffset(ve,Ce),Y=ve,k=Ce)):ae(i.POLYGON_OFFSET_FILL)}function ce(Q){Q?G(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function _e(Q){Q===void 0&&(Q=i.TEXTURE0+te-1),xe!==Q&&(i.activeTexture(Q),xe=Q)}function me(Q,ve,Ce){Ce===void 0&&(xe===null?Ce=i.TEXTURE0+te-1:Ce=xe);let Ue=ge[Ce];Ue===void 0&&(Ue={type:void 0,texture:void 0},ge[Ce]=Ue),(Ue.type!==Q||Ue.texture!==ve)&&(xe!==Ce&&(i.activeTexture(Ce),xe=Ce),i.bindTexture(Q,ve||O[Q]),Ue.type=Q,Ue.texture=ve)}function N(){let Q=ge[xe];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function E(){try{i.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function x(){try{i.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function M(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function U(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function I(){try{i.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function z(){try{i.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function j(){try{i.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Z(){try{i.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ue(Q){pe.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),pe.copy(Q))}function Me(Q){fe.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),fe.copy(Q))}function be(Q,ve){let Ce=c.get(ve);Ce===void 0&&(Ce=new WeakMap,c.set(ve,Ce));let Ue=Ce.get(Q);Ue===void 0&&(Ue=i.getUniformBlockIndex(ve,Q.name),Ce.set(Q,Ue))}function he(Q,ve){let Ue=c.get(ve).get(Q);l.get(ve)!==Ue&&(i.uniformBlockBinding(ve,Ue,Q.__bindingPointIndex),l.set(ve,Ue))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},xe=null,ge={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,h=null,w=null,A=null,v=null,S=null,C=null,D=new He(0,0,0),V=0,R=!1,_=null,P=null,F=null,Y=null,k=null,pe.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:ae,bindFramebuffer:J,drawBuffers:B,useProgram:K,setBlending:ne,setMaterial:re,setFlipSided:oe,setCullFace:X,setLineWidth:we,setPolygonOffset:ee,setScissorTest:ce,activeTexture:_e,bindTexture:me,unbindTexture:N,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:j,texImage3D:Z,updateUBOMapping:be,uniformBlockBinding:he,texStorage2D:I,texStorage3D:z,texSubImage2D:E,texSubImage3D:x,compressedTexSubImage2D:M,compressedTexSubImage3D:U,scissor:ue,viewport:Me,reset:Le}}function F2(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,d=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,b){return p?new OffscreenCanvas(N,b):Ao("canvas")}function y(N,b,H){let E=1,x=me(N);if((x.width>H||x.height>H)&&(E=H/Math.max(x.width,x.height)),E<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let M=Math.floor(E*x.width),U=Math.floor(E*x.height);u===void 0&&(u=g(M,U));let I=b?g(M,U):u;return I.width=M,I.height=U,I.getContext("2d").drawImage(N,0,0,M,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+x.width+"x"+x.height+") to ("+M+"x"+U+")."),I}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+x.width+"x"+x.height+")."),N;return N}function m(N){return N.generateMipmaps}function h(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(N,b,H,E,x=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let M=b;if(b===i.RED&&(H===i.FLOAT&&(M=i.R32F),H===i.HALF_FLOAT&&(M=i.R16F),H===i.UNSIGNED_BYTE&&(M=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(M=i.R8UI),H===i.UNSIGNED_SHORT&&(M=i.R16UI),H===i.UNSIGNED_INT&&(M=i.R32UI),H===i.BYTE&&(M=i.R8I),H===i.SHORT&&(M=i.R16I),H===i.INT&&(M=i.R32I)),b===i.RG&&(H===i.FLOAT&&(M=i.RG32F),H===i.HALF_FLOAT&&(M=i.RG16F),H===i.UNSIGNED_BYTE&&(M=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(M=i.RG8UI),H===i.UNSIGNED_SHORT&&(M=i.RG16UI),H===i.UNSIGNED_INT&&(M=i.RG32UI),H===i.BYTE&&(M=i.RG8I),H===i.SHORT&&(M=i.RG16I),H===i.INT&&(M=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(M=i.RGB8UI),H===i.UNSIGNED_SHORT&&(M=i.RGB16UI),H===i.UNSIGNED_INT&&(M=i.RGB32UI),H===i.BYTE&&(M=i.RGB8I),H===i.SHORT&&(M=i.RGB16I),H===i.INT&&(M=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(M=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(M=i.RGBA16UI),H===i.UNSIGNED_INT&&(M=i.RGBA32UI),H===i.BYTE&&(M=i.RGBA8I),H===i.SHORT&&(M=i.RGBA16I),H===i.INT&&(M=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(M=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(M=i.R11F_G11F_B10F)),b===i.RGBA){let U=x?wo:Nt.getTransfer(E);H===i.FLOAT&&(M=i.RGBA32F),H===i.HALF_FLOAT&&(M=i.RGBA16F),H===i.UNSIGNED_BYTE&&(M=U===qt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(M=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(M=i.RGB5_A1)}return(M===i.R16F||M===i.R32F||M===i.RG16F||M===i.RG32F||M===i.RGBA16F||M===i.RGBA32F)&&e.get("EXT_color_buffer_float"),M}function v(N,b){let H;return N?b===null||b===Er||b===qs?H=i.DEPTH24_STENCIL8:b===gi?H=i.DEPTH32F_STENCIL8:b===Xs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Er||b===qs?H=i.DEPTH_COMPONENT24:b===gi?H=i.DEPTH_COMPONENT32F:b===Xs&&(H=i.DEPTH_COMPONENT16),H}function S(N,b){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ti&&N.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function C(N){let b=N.target;b.removeEventListener("dispose",C),V(b),b.isVideoTexture&&d.delete(b)}function D(N){let b=N.target;b.removeEventListener("dispose",D),_(b)}function V(N){let b=n.get(N);if(b.__webglInit===void 0)return;let H=N.source,E=f.get(H);if(E){let x=E[b.__cacheKey];x.usedTimes--,x.usedTimes===0&&R(N),Object.keys(E).length===0&&f.delete(H)}n.remove(N)}function R(N){let b=n.get(N);i.deleteTexture(b.__webglTexture);let H=N.source,E=f.get(H);delete E[b.__cacheKey],o.memory.textures--}function _(N){let b=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(b.__webglFramebuffer[E]))for(let x=0;x<b.__webglFramebuffer[E].length;x++)i.deleteFramebuffer(b.__webglFramebuffer[E][x]);else i.deleteFramebuffer(b.__webglFramebuffer[E]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[E])}else{if(Array.isArray(b.__webglFramebuffer))for(let E=0;E<b.__webglFramebuffer.length;E++)i.deleteFramebuffer(b.__webglFramebuffer[E]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let E=0;E<b.__webglColorRenderbuffer.length;E++)b.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[E]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=N.textures;for(let E=0,x=H.length;E<x;E++){let M=n.get(H[E]);M.__webglTexture&&(i.deleteTexture(M.__webglTexture),o.memory.textures--),n.remove(H[E])}n.remove(N)}let P=0;function F(){P=0}function Y(){let N=P;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),P+=1,N}function k(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function te(N,b){let H=n.get(N);if(N.isVideoTexture&&ce(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){let E=N.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(H,N,b);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function L(N,b){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){O(H,N,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function le(N,b){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){O(H,N,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function ie(N,b){let H=n.get(N);if(N.version>0&&H.__version!==N.version){G(H,N,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let xe={[un]:i.REPEAT,[br]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},ge={[ti]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Ae={[Xf]:i.NEVER,[Kf]:i.ALWAYS,[qf]:i.LESS,[zu]:i.LEQUAL,[Yf]:i.EQUAL,[$f]:i.GEQUAL,[Zf]:i.GREATER,[Jf]:i.NOTEQUAL};function se(N,b){if(b.type===gi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Xn||b.magFilter===Rl||b.magFilter===Xo||b.magFilter===ki||b.minFilter===Xn||b.minFilter===Rl||b.minFilter===Xo||b.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,xe[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,xe[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,xe[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ge[b.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ge[b.minFilter]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ti||b.minFilter!==Xo&&b.minFilter!==ki||b.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pe(N,b){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",C));let E=b.source,x=f.get(E);x===void 0&&(x={},f.set(E,x));let M=k(b);if(M!==N.__cacheKey){x[M]===void 0&&(x[M]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),x[M].usedTimes++;let U=x[N.__cacheKey];U!==void 0&&(x[N.__cacheKey].usedTimes--,U.usedTimes===0&&R(b)),N.__cacheKey=M,N.__webglTexture=x[M].texture}return H}function fe(N,b,H){return Math.floor(Math.floor(N/H)/b)}function $(N,b,H,E){let M=N.updateRanges;if(M.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,E,b.data);else{M.sort((Z,ue)=>Z.start-ue.start);let U=0;for(let Z=1;Z<M.length;Z++){let ue=M[U],Me=M[Z],be=ue.start+ue.count,he=fe(Me.start,b.width,4),Le=fe(ue.start,b.width,4);Me.start<=be+1&&he===Le&&fe(Me.start+Me.count-1,b.width,4)===he?ue.count=Math.max(ue.count,Me.start+Me.count-ue.start):(++U,M[U]=Me)}M.length=U+1;let I=i.getParameter(i.UNPACK_ROW_LENGTH),z=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Z=0,ue=M.length;Z<ue;Z++){let Me=M[Z],be=Math.floor(Me.start/4),he=Math.ceil(Me.count/4),Le=be%b.width,Q=Math.floor(be/b.width),ve=he,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(i.TEXTURE_2D,0,Le,Q,ve,Ce,H,E,b.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,I),i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function O(N,b,H){let E=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(E=i.TEXTURE_3D);let x=pe(N,b),M=b.source;t.bindTexture(E,N.__webglTexture,i.TEXTURE0+H);let U=n.get(M);if(M.version!==U.__version||x===!0){t.activeTexture(i.TEXTURE0+H);let I=Nt.getPrimaries(Nt.workingColorSpace),z=b.colorSpace===Pn?null:Nt.getPrimaries(b.colorSpace),j=b.colorSpace===Pn||I===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Z=y(b.image,!1,r.maxTextureSize);Z=_e(b,Z);let ue=s.convert(b.format,b.colorSpace),Me=s.convert(b.type),be=A(b.internalFormat,ue,Me,b.colorSpace,b.isVideoTexture);se(E,b);let he,Le=b.mipmaps,Q=b.isVideoTexture!==!0,ve=U.__version===void 0||x===!0,Ce=M.dataReady,Ue=S(b,Z);if(b.isDepthTexture)be=v(b.format===Ys,b.type),ve&&(Q?t.texStorage2D(i.TEXTURE_2D,1,be,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,be,Z.width,Z.height,0,ue,Me,null));else if(b.isDataTexture)if(Le.length>0){Q&&ve&&t.texStorage2D(i.TEXTURE_2D,Ue,be,Le[0].width,Le[0].height);for(let Ie=0,ye=Le.length;Ie<ye;Ie++)he=Le[Ie],Q?Ce&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,he.width,he.height,ue,Me,he.data):t.texImage2D(i.TEXTURE_2D,Ie,be,he.width,he.height,0,ue,Me,he.data);b.generateMipmaps=!1}else Q?(ve&&t.texStorage2D(i.TEXTURE_2D,Ue,be,Z.width,Z.height),Ce&&$(b,Z,ue,Me)):t.texImage2D(i.TEXTURE_2D,0,be,Z.width,Z.height,0,ue,Me,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Q&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,be,Le[0].width,Le[0].height,Z.depth);for(let Ie=0,ye=Le.length;Ie<ye;Ie++)if(he=Le[Ie],b.format!==Yn)if(ue!==null)if(Q){if(Ce)if(b.layerUpdates.size>0){let Ne=qu(he.width,he.height,b.format,b.type);for(let De of b.layerUpdates){let Oe=he.data.subarray(De*Ne/he.data.BYTES_PER_ELEMENT,(De+1)*Ne/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,De,he.width,he.height,1,ue,Oe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,he.width,he.height,Z.depth,ue,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,be,he.width,he.height,Z.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,he.width,he.height,Z.depth,ue,Me,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,be,he.width,he.height,Z.depth,0,ue,Me,he.data)}else{Q&&ve&&t.texStorage2D(i.TEXTURE_2D,Ue,be,Le[0].width,Le[0].height);for(let Ie=0,ye=Le.length;Ie<ye;Ie++)he=Le[Ie],b.format!==Yn?ue!==null?Q?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,he.width,he.height,ue,he.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,be,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Ce&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,he.width,he.height,ue,Me,he.data):t.texImage2D(i.TEXTURE_2D,Ie,be,he.width,he.height,0,ue,Me,he.data)}else if(b.isDataArrayTexture)if(Q){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,be,Z.width,Z.height,Z.depth),Ce)if(b.layerUpdates.size>0){let Ie=qu(Z.width,Z.height,b.format,b.type);for(let ye of b.layerUpdates){let Ne=Z.data.subarray(ye*Ie/Z.data.BYTES_PER_ELEMENT,(ye+1)*Ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,Z.width,Z.height,1,ue,Me,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,Me,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,Z.width,Z.height,Z.depth,0,ue,Me,Z.data);else if(b.isData3DTexture)Q?(ve&&t.texStorage3D(i.TEXTURE_3D,Ue,be,Z.width,Z.height,Z.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,Me,Z.data)):t.texImage3D(i.TEXTURE_3D,0,be,Z.width,Z.height,Z.depth,0,ue,Me,Z.data);else if(b.isFramebufferTexture){if(ve)if(Q)t.texStorage2D(i.TEXTURE_2D,Ue,be,Z.width,Z.height);else{let Ie=Z.width,ye=Z.height;for(let Ne=0;Ne<Ue;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,be,Ie,ye,0,ue,Me,null),Ie>>=1,ye>>=1}}else if(Le.length>0){if(Q&&ve){let Ie=me(Le[0]);t.texStorage2D(i.TEXTURE_2D,Ue,be,Ie.width,Ie.height)}for(let Ie=0,ye=Le.length;Ie<ye;Ie++)he=Le[Ie],Q?Ce&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ue,Me,he):t.texImage2D(i.TEXTURE_2D,Ie,be,ue,Me,he);b.generateMipmaps=!1}else if(Q){if(ve){let Ie=me(Z);t.texStorage2D(i.TEXTURE_2D,Ue,be,Ie.width,Ie.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Me,Z)}else t.texImage2D(i.TEXTURE_2D,0,be,ue,Me,Z);m(b)&&h(E),U.__version=M.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function G(N,b,H){if(b.image.length!==6)return;let E=pe(N,b),x=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+H);let M=n.get(x);if(x.version!==M.__version||E===!0){t.activeTexture(i.TEXTURE0+H);let U=Nt.getPrimaries(Nt.workingColorSpace),I=b.colorSpace===Pn?null:Nt.getPrimaries(b.colorSpace),z=b.colorSpace===Pn||U===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let j=b.isCompressedTexture||b.image[0].isCompressedTexture,Z=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let ye=0;ye<6;ye++)!j&&!Z?ue[ye]=y(b.image[ye],!0,r.maxCubemapSize):ue[ye]=Z?b.image[ye].image:b.image[ye],ue[ye]=_e(b,ue[ye]);let Me=ue[0],be=s.convert(b.format,b.colorSpace),he=s.convert(b.type),Le=A(b.internalFormat,be,he,b.colorSpace),Q=b.isVideoTexture!==!0,ve=M.__version===void 0||E===!0,Ce=x.dataReady,Ue=S(b,Me);se(i.TEXTURE_CUBE_MAP,b);let Ie;if(j){Q&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Le,Me.width,Me.height);for(let ye=0;ye<6;ye++){Ie=ue[ye].mipmaps;for(let Ne=0;Ne<Ie.length;Ne++){let De=Ie[Ne];b.format!==Yn?be!==null?Q?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne,0,0,De.width,De.height,be,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne,Le,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne,0,0,De.width,De.height,be,he,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne,Le,De.width,De.height,0,be,he,De.data)}}}else{if(Ie=b.mipmaps,Q&&ve){Ie.length>0&&Ue++;let ye=me(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Le,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Z){Q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ue[ye].width,ue[ye].height,be,he,ue[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Le,ue[ye].width,ue[ye].height,0,be,he,ue[ye].data);for(let Ne=0;Ne<Ie.length;Ne++){let Oe=Ie[Ne].image[ye].image;Q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne+1,0,0,Oe.width,Oe.height,be,he,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne+1,Le,Oe.width,Oe.height,0,be,he,Oe.data)}}else{Q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,be,he,ue[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Le,be,he,ue[ye]);for(let Ne=0;Ne<Ie.length;Ne++){let De=Ie[Ne];Q?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne+1,0,0,be,he,De.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne+1,Le,be,he,De.image[ye])}}}m(b)&&h(i.TEXTURE_CUBE_MAP),M.__version=x.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ae(N,b,H,E,x,M){let U=s.convert(H.format,H.colorSpace),I=s.convert(H.type),z=A(H.internalFormat,U,I,H.colorSpace),j=n.get(b),Z=n.get(H);if(Z.__renderTarget=b,!j.__hasExternalTextures){let ue=Math.max(1,b.width>>M),Me=Math.max(1,b.height>>M);x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?t.texImage3D(x,M,z,ue,Me,b.depth,0,U,I,null):t.texImage2D(x,M,z,ue,Me,0,U,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ee(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,x,Z.__webglTexture,0,we(b)):(x===i.TEXTURE_2D||x>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&x<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,x,Z.__webglTexture,M),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(N,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){let E=b.depthTexture,x=E&&E.isDepthTexture?E.type:null,M=v(b.stencilBuffer,x),U=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=we(b);ee(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,M,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,M,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,M,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,N)}else{let E=b.textures;for(let x=0;x<E.length;x++){let M=E[x],U=s.convert(M.format,M.colorSpace),I=s.convert(M.type),z=A(M.internalFormat,U,I,M.colorSpace),j=we(b);H&&ee(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,z,b.width,b.height):ee(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,z,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=n.get(b.depthTexture);E.__renderTarget=b,(!E.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);let x=E.__webglTexture,M=we(b);if(b.depthTexture.format===Us)ee(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0);else if(b.depthTexture.format===Ys)ee(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,x,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,x,0);else throw new Error("Unknown depthTexture format")}function K(N){let b=n.get(N),H=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let E=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),E){let x=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,E.removeEventListener("dispose",x)};E.addEventListener("dispose",x),b.__depthDisposeCallback=x}b.__boundDepthTexture=E}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let E=N.texture.mipmaps;E&&E.length>0?B(b.__webglFramebuffer[0],N):B(b.__webglFramebuffer,N)}else if(H){b.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[E]),b.__webglDepthbuffer[E]===void 0)b.__webglDepthbuffer[E]=i.createRenderbuffer(),J(b.__webglDepthbuffer[E],N,!1);else{let x=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,M=b.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,M),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,M)}}else{let E=N.texture.mipmaps;if(E&&E.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),J(b.__webglDepthbuffer,N,!1);else{let x=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,M=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,M),i.framebufferRenderbuffer(i.FRAMEBUFFER,x,i.RENDERBUFFER,M)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(N,b,H){let E=n.get(N);b!==void 0&&ae(E.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&K(N)}function T(N){let b=N.texture,H=n.get(N),E=n.get(b);N.addEventListener("dispose",D);let x=N.textures,M=N.isWebGLCubeRenderTarget===!0,U=x.length>1;if(U||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=b.version,o.memory.textures++),M){H.__webglFramebuffer=[];for(let I=0;I<6;I++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[I]=[];for(let z=0;z<b.mipmaps.length;z++)H.__webglFramebuffer[I][z]=i.createFramebuffer()}else H.__webglFramebuffer[I]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let I=0;I<b.mipmaps.length;I++)H.__webglFramebuffer[I]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(U)for(let I=0,z=x.length;I<z;I++){let j=n.get(x[I]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ee(N)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let I=0;I<x.length;I++){let z=x[I];H.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[I]);let j=s.convert(z.format,z.colorSpace),Z=s.convert(z.type),ue=A(z.internalFormat,j,Z,z.colorSpace,N.isXRRenderTarget===!0),Me=we(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ue,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,H.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),J(H.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(M){t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),se(i.TEXTURE_CUBE_MAP,b);for(let I=0;I<6;I++)if(b.mipmaps&&b.mipmaps.length>0)for(let z=0;z<b.mipmaps.length;z++)ae(H.__webglFramebuffer[I][z],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,z);else ae(H.__webglFramebuffer[I],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(b)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let I=0,z=x.length;I<z;I++){let j=x[I],Z=n.get(j),ue=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),se(ue,j),ae(H.__webglFramebuffer,N,j,i.COLOR_ATTACHMENT0+I,ue,0),m(j)&&h(ue)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(I=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,E.__webglTexture),se(I,b),b.mipmaps&&b.mipmaps.length>0)for(let z=0;z<b.mipmaps.length;z++)ae(H.__webglFramebuffer[z],N,b,i.COLOR_ATTACHMENT0,I,z);else ae(H.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,I,0);m(b)&&h(I),t.unbindTexture()}N.depthBuffer&&K(N)}function ne(N){let b=N.textures;for(let H=0,E=b.length;H<E;H++){let x=b[H];if(m(x)){let M=w(N),U=n.get(x).__webglTexture;t.bindTexture(M,U),h(M),t.unbindTexture()}}}let re=[],oe=[];function X(N){if(N.samples>0){if(ee(N)===!1){let b=N.textures,H=N.width,E=N.height,x=i.COLOR_BUFFER_BIT,M=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(N),I=b.length>1;if(I)for(let j=0;j<b.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let z=N.texture.mipmaps;z&&z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let j=0;j<b.length;j++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(x|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(x|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[j]);let Z=n.get(b[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,H,E,0,0,H,E,x,i.NEAREST),l===!0&&(re.length=0,oe.length=0,re.push(i.COLOR_ATTACHMENT0+j),N.depthBuffer&&N.resolveDepthBuffer===!1&&(re.push(M),oe.push(M),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let j=0;j<b.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,U.__webglColorRenderbuffer[j]);let Z=n.get(b[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function we(N){return Math.min(r.maxSamples,N.samples)}function ee(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ce(N){let b=o.render.frame;d.get(N)!==b&&(d.set(N,b),N.update())}function _e(N,b){let H=N.colorSpace,E=N.format,x=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==Hr&&H!==Pn&&(Nt.getTransfer(H)===qt?(E!==Yn||x!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function me(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=F,this.setTexture2D=te,this.setTexture2DArray=L,this.setTexture3D=le,this.setTextureCube=ie,this.rebindTextures=q,this.setupRenderTarget=T,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ee}function B2(i,e){function t(n,r=Pn){let s,o=Nt.getTransfer(r);if(n===ci)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return i.BYTE;if(n===Du)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Ou)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Jo)if(o===qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===Ol||n===zl||n===kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Gl||n===Hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vl||n===Gl)return o===qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===sc||n===oc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===rc)return o===qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===cc||n===uc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var O2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:O2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends nr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,f=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new sh,h={},w=t.getContextAttributes(),A=null,v=null,S=[],C=[],D=new $e,V=null,R=new Bn;R.viewport=new zt;let _=new Bn;_.viewport=new zt;let P=[R,_],F=new gl,Y=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=S[O];return G===void 0&&(G=new Bs,S[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=S[O];return G===void 0&&(G=new Bs,S[O]=G),G.getGripSpace()},this.getHand=function(O){let G=S[O];return G===void 0&&(G=new Bs,S[O]=G),G.getHandSpace()};function te(O){let G=C.indexOf(O.inputSource);if(G===-1)return;let ae=S[G];ae!==void 0&&(ae.update(O.inputSource,O.frame,c||o),ae.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",le);for(let O=0;O<S.length;O++){let G=C[O];G!==null&&(C[O]=null,S[O].disconnect(G))}Y=null,k=null,m.reset();for(let O in h)delete h[O];e.setRenderTarget(A),p=null,f=null,u=null,r=null,v=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(V),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",L),r.addEventListener("inputsourceschange",le),w.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,J=null,B=null;w.depth&&(B=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=w.stencil?Ys:Us,J=w.stencil?qs:Er);let K={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(K),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new pi(f.textureWidth,f.textureHeight,{format:Yn,type:ci,depthTexture:new Zr(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new pi(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(O){for(let G=0;G<O.removed.length;G++){let ae=O.removed[G],J=C.indexOf(ae);J>=0&&(C[J]=null,S[J].disconnect(ae))}for(let G=0;G<O.added.length;G++){let ae=O.added[G],J=C.indexOf(ae);if(J===-1){for(let K=0;K<S.length;K++)if(K>=C.length){C.push(ae),J=K;break}else if(C[K]===null){C[K]=ae,J=K;break}if(J===-1)break}let B=S[J];B&&B.connect(ae)}}let ie=new de,xe=new de;function ge(O,G,ae){ie.setFromMatrixPosition(G.matrixWorld),xe.setFromMatrixPosition(ae.matrixWorld);let J=ie.distanceTo(xe),B=G.projectionMatrix.elements,K=ae.projectionMatrix.elements,q=B[14]/(B[10]-1),T=B[14]/(B[10]+1),ne=(B[9]+1)/B[5],re=(B[9]-1)/B[5],oe=(B[8]-1)/B[0],X=(K[8]+1)/K[0],we=q*oe,ee=q*X,ce=J/(-oe+X),_e=ce*-oe;if(G.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(_e),O.translateZ(ce),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),B[10]===-1)O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let me=q+ce,N=T+ce,b=we-_e,H=ee+(J-_e),E=ne*T/N*me,x=re*T/N*me;O.projectionMatrix.makePerspective(b,H,E,x,me,N),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Ae(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let G=O.near,ae=O.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),F.near=_.near=R.near=G,F.far=_.far=R.far=ae,(Y!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),Y=F.near,k=F.far),F.layers.mask=O.layers.mask|6,R.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;let J=O.parent,B=F.cameras;Ae(F,J);for(let K=0;K<B.length;K++)Ae(B[K],J);B.length===2?ge(F,R,_):F.projectionMatrix.copy(R.projectionMatrix),se(O,F,J)};function se(O,G,ae){ae===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(ae.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ja*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(O){return h[O]};let pe=null;function fe(O,G){if(d=G.getViewerPose(c||o),g=G,d!==null){let ae=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let J=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,J=!0);for(let T=0;T<ae.length;T++){let ne=ae[T],re=null;if(p!==null)re=p.getViewport(ne);else{let X=u.getViewSubImage(f,ne);re=X.viewport,T===0&&(e.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(v))}let oe=P[T];oe===void 0&&(oe=new Bn,oe.layers.enable(T),oe.viewport=new zt,P[T]=oe),oe.matrix.fromArray(ne.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ne.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(re.x,re.y,re.width,re.height),T===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),J===!0&&F.cameras.push(oe)}let B=r.enabledFeatures;if(B&&B.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let T=u.getDepthInformation(ae[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(B&&B.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<ae.length;T++){let ne=ae[T].camera;if(ne){let re=h[ne];re||(re=new Fo,h[ne]=re);let oe=u.getCameraImage(ne);re.sourceTexture=oe}}}}for(let ae=0;ae<S.length;ae++){let J=C[ae],B=S[ae];J!==null&&B!==void 0&&B.update(J,G,c||o)}pe&&pe(O,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let $=new Ad;$.setAnimationLoop(fe),this.setAnimationLoop=function(O){pe=O},this.dispose=function(){}}},ns=new hn,k2=new lt;function V2(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Gu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,A,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),d(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,w,A):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Sn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Sn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let w=e.get(h),A=w.envMap,v=w.envMapRotation;A&&(m.envMap.value=A,ns.copy(v),ns.x*=-1,ns.y*=-1,ns.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(k2.makeRotationFromEuler(ns)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,w,A){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=A*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Sn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){let w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function G2(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){let v=A.program;n.uniformBlockBinding(w,v)}function c(w,A){let v=r[w.id];v===void 0&&(g(w),v=d(w),r[w.id]=v,w.addEventListener("dispose",m));let S=A.program;n.updateUBOMapping(w,S);let C=e.render.frame;s[w.id]!==C&&(f(w),s[w.id]=C)}function d(w){let A=u();w.__bindingPointIndex=A;let v=i.createBuffer(),S=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let A=r[w.id],v=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,D=v.length;C<D;C++){let V=Array.isArray(v[C])?v[C]:[v[C]];for(let R=0,_=V.length;R<_;R++){let P=V[R];if(p(P,C,R,S)===!0){let F=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value],k=0;for(let te=0;te<Y.length;te++){let L=Y[te],le=y(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,F+k,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,k),k+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,A,v,S){let C=w.value,D=A+"_"+v;if(S[D]===void 0)return typeof C=="number"||typeof C=="boolean"?S[D]=C:S[D]=C.clone(),!0;{let V=S[D];if(typeof C=="number"||typeof C=="boolean"){if(V!==C)return S[D]=C,!0}else if(V.equals(C)===!1)return V.copy(C),!0}return!1}function g(w){let A=w.uniforms,v=0,S=16;for(let D=0,V=A.length;D<V;D++){let R=Array.isArray(A[D])?A[D]:[A[D]];for(let _=0,P=R.length;_<P;_++){let F=R[_],Y=Array.isArray(F.value)?F.value:[F.value];for(let k=0,te=Y.length;k<te;k++){let L=Y[k],le=y(L),ie=v%S,xe=ie%le.boundary,ge=ie+xe;v+=xe,ge!==0&&S-ge<le.storage&&(v+=S-ge),F.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=le.storage}}}let C=v%S;return C>0&&(v+=S-C),w.__size=v,w.__cache={},this}function y(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function m(w){let A=w.target;A.removeEventListener("dispose",m);let v=o.indexOf(A.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function h(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var gc=class{constructor(e={}){let{canvas:t=jf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,h=null,w=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Ht;let C=0,D=0,V=null,R=-1,_=null,P=new zt,F=new zt,Y=null,k=new He(0),te=0,L=t.width,le=t.height,ie=1,xe=null,ge=null,Ae=new zt(0,0,L,le),se=new zt(0,0,L,le),pe=!1,fe=new Vs,$=!1,O=!1,G=new lt,ae=new de,J=new zt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function q(){return V===null?ie:1}let T=n;function ne(W,Se){return t.getContext(W,Se)}try{let W={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),T===null){let Se="webgl2";if(T=ne(Se,W),T===null)throw ne(Se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(W){throw console.error("THREE.WebGLRenderer: "+W.message),W}let re,oe,X,we,ee,ce,_e,me,N,b,H,E,x,M,U,I,z,j,Z,ue,Me,be,he,Le;function Q(){re=new og(T),re.init(),be=new B2(T,re),oe=new Q1(T,re,e,be),X=new N2(T,re),oe.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),we=new cg(T),ee=new M2,ce=new F2(T,re,X,ee,oe,be,we),_e=new tg(v),me=new sg(v),N=new m0(T),he=new K1(T,N),b=new ag(T,N,we,he),H=new hg(T,b,N,we),Z=new ug(T,oe,ce),I=new eg(ee),E=new b2(v,_e,me,re,oe,he,I),x=new V2(v,ee),M=new w2,U=new I2(re),j=new $1(v,_e,me,X,H,p,l),z=new D2(v,H,oe),Le=new G2(T,we,oe,X),ue=new j1(T,re,we),Me=new lg(T,re,we),we.programs=E.programs,v.capabilities=oe,v.extensions=re,v.properties=ee,v.renderLists=M,v.shadowMap=z,v.state=X,v.info=we}Q();let ve=new oh(v,T);this.xr=ve,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let W=re.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=re.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(W){W!==void 0&&(ie=W,this.setSize(L,le,!1))},this.getSize=function(W){return W.set(L,le)},this.setSize=function(W,Se,Pe=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=W,le=Se,t.width=Math.floor(W*ie),t.height=Math.floor(Se*ie),Pe===!0&&(t.style.width=W+"px",t.style.height=Se+"px"),this.setViewport(0,0,W,Se)},this.getDrawingBufferSize=function(W){return W.set(L*ie,le*ie).floor()},this.setDrawingBufferSize=function(W,Se,Pe){L=W,le=Se,ie=Pe,t.width=Math.floor(W*Pe),t.height=Math.floor(Se*Pe),this.setViewport(0,0,W,Se)},this.getCurrentViewport=function(W){return W.copy(P)},this.getViewport=function(W){return W.copy(Ae)},this.setViewport=function(W,Se,Pe,Re){W.isVector4?Ae.set(W.x,W.y,W.z,W.w):Ae.set(W,Se,Pe,Re),X.viewport(P.copy(Ae).multiplyScalar(ie).round())},this.getScissor=function(W){return W.copy(se)},this.setScissor=function(W,Se,Pe,Re){W.isVector4?se.set(W.x,W.y,W.z,W.w):se.set(W,Se,Pe,Re),X.scissor(F.copy(se).multiplyScalar(ie).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(W){X.setScissorTest(pe=W)},this.setOpaqueSort=function(W){xe=W},this.setTransparentSort=function(W){ge=W},this.getClearColor=function(W){return W.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(W=!0,Se=!0,Pe=!0){let Re=0;if(W){let Te=!1;if(V!==null){let Fe=V.texture.format;Te=Fe===Fl||Fe===Nl||Fe===Ul}if(Te){let Fe=V.texture.type,Ge=Fe===ci||Fe===Er||Fe===Xs||Fe===qs||Fe===Pl||Fe===Ll,Ye=j.getClearColor(),Ze=j.getClearAlpha(),je=Ye.r,Qe=Ye.g,Je=Ye.b;Ge?(g[0]=je,g[1]=Qe,g[2]=Je,g[3]=Ze,T.clearBufferuiv(T.COLOR,0,g)):(y[0]=je,y[1]=Qe,y[2]=Je,y[3]=Ze,T.clearBufferiv(T.COLOR,0,y))}else Re|=T.COLOR_BUFFER_BIT}Se&&(Re|=T.DEPTH_BUFFER_BIT),Pe&&(Re|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),j.dispose(),M.dispose(),U.dispose(),ee.dispose(),_e.dispose(),me.dispose(),H.dispose(),he.dispose(),Le.dispose(),E.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ft),ve.removeEventListener("sessionend",Ct),dt.stop()};function Ce(W){W.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let W=we.autoReset,Se=z.enabled,Pe=z.autoUpdate,Re=z.needsUpdate,Te=z.type;Q(),we.autoReset=W,z.enabled=Se,z.autoUpdate=Pe,z.needsUpdate=Re,z.type=Te}function Ie(W){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function ye(W){let Se=W.target;Se.removeEventListener("dispose",ye),Ne(Se)}function Ne(W){De(W),ee.remove(W)}function De(W){let Se=ee.get(W).programs;Se!==void 0&&(Se.forEach(function(Pe){E.releaseProgram(Pe)}),W.isShaderMaterial&&E.releaseShaderCache(W))}this.renderBufferDirect=function(W,Se,Pe,Re,Te,Fe){Se===null&&(Se=B);let Ge=Te.isMesh&&Te.matrixWorld.determinant()<0,Ye=Xt(W,Se,Pe,Re,Te);X.setMaterial(Re,Ge);let Ze=Pe.index,je=1;if(Re.wireframe===!0){if(Ze=b.getWireframeAttribute(Pe),Ze===void 0)return;je=2}let Qe=Pe.drawRange,Je=Pe.attributes.position,vt=Qe.start*je,Ot=(Qe.start+Qe.count)*je;Fe!==null&&(vt=Math.max(vt,Fe.start*je),Ot=Math.min(Ot,(Fe.start+Fe.count)*je)),Ze!==null?(vt=Math.max(vt,0),Ot=Math.min(Ot,Ze.count)):Je!=null&&(vt=Math.max(vt,0),Ot=Math.min(Ot,Je.count));let Zt=Ot-vt;if(Zt<0||Zt===1/0)return;he.setup(Te,Re,Ye,Pe,Ze);let Vt,Gt=ue;if(Ze!==null&&(Vt=N.get(Ze),Gt=Me,Gt.setIndex(Vt)),Te.isMesh)Re.wireframe===!0?(X.setLineWidth(Re.wireframeLinewidth*q()),Gt.setMode(T.LINES)):Gt.setMode(T.TRIANGLES);else if(Te.isLine){let nt=Re.linewidth;nt===void 0&&(nt=1),X.setLineWidth(nt*q()),Te.isLineSegments?Gt.setMode(T.LINES):Te.isLineLoop?Gt.setMode(T.LINE_LOOP):Gt.setMode(T.LINE_STRIP)}else Te.isPoints?Gt.setMode(T.POINTS):Te.isSprite&&Gt.setMode(T.TRIANGLES);if(Te.isBatchedMesh)if(Te._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Gt.renderMultiDrawInstances(Te._multiDrawStarts,Te._multiDrawCounts,Te._multiDrawCount,Te._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Te._multiDrawStarts,Te._multiDrawCounts,Te._multiDrawCount);else{let nt=Te._multiDrawStarts,Ut=Te._multiDrawCounts,It=Te._multiDrawCount,Wn=Ze?N.get(Ze).bytesPerElement:1,wi=ee.get(Re).currentProgram.getUniforms();for(let Fn=0;Fn<It;Fn++)wi.setValue(T,"_gl_DrawID",Fn),Gt.render(nt[Fn]/Wn,Ut[Fn])}else if(Te.isInstancedMesh)Gt.renderInstances(vt,Zt,Te.count);else if(Pe.isInstancedBufferGeometry){let nt=Pe._maxInstanceCount!==void 0?Pe._maxInstanceCount:1/0,Ut=Math.min(Pe.instanceCount,nt);Gt.renderInstances(vt,Zt,Ut)}else Gt.render(vt,Zt)};function Oe(W,Se,Pe){W.transparent===!0&&W.side===ht&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,Lt(W,Se,Pe),W.side=Ii,W.needsUpdate=!0,Lt(W,Se,Pe),W.side=ht):Lt(W,Se,Pe)}this.compile=function(W,Se,Pe=null){Pe===null&&(Pe=W),h=U.get(Pe),h.init(Se),A.push(h),Pe.traverseVisible(function(Te){Te.isLight&&Te.layers.test(Se.layers)&&(h.pushLight(Te),Te.castShadow&&h.pushShadow(Te))}),W!==Pe&&W.traverseVisible(function(Te){Te.isLight&&Te.layers.test(Se.layers)&&(h.pushLight(Te),Te.castShadow&&h.pushShadow(Te))}),h.setupLights();let Re=new Set;return W.traverse(function(Te){if(!(Te.isMesh||Te.isPoints||Te.isLine||Te.isSprite))return;let Fe=Te.material;if(Fe)if(Array.isArray(Fe))for(let Ge=0;Ge<Fe.length;Ge++){let Ye=Fe[Ge];Oe(Ye,Pe,Te),Re.add(Ye)}else Oe(Fe,Pe,Te),Re.add(Fe)}),h=A.pop(),Re},this.compileAsync=function(W,Se,Pe=null){let Re=this.compile(W,Se,Pe);return new Promise(Te=>{function Fe(){if(Re.forEach(function(Ge){ee.get(Ge).currentProgram.isReady()&&Re.delete(Ge)}),Re.size===0){Te(W);return}setTimeout(Fe,10)}re.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ke=null;function at(W){ke&&ke(W)}function ft(){dt.stop()}function Ct(){dt.start()}let dt=new Ad;dt.setAnimationLoop(at),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(W){ke=W,ve.setAnimationLoop(W),W===null?dt.stop():dt.start()},ve.addEventListener("sessionstart",ft),ve.addEventListener("sessionend",Ct),this.render=function(W,Se){if(Se!==void 0&&Se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Se.parent===null&&Se.matrixWorldAutoUpdate===!0&&Se.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(Se),Se=ve.getCamera()),W.isScene===!0&&W.onBeforeRender(v,W,Se,V),h=U.get(W,A.length),h.init(Se),A.push(h),G.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),fe.setFromProjectionMatrix(G,Ri,Se.reversedDepth),O=this.localClippingEnabled,$=I.init(this.clippingPlanes,O),m=M.get(W,w.length),m.init(),w.push(m),ve.enabled===!0&&ve.isPresenting===!0){let Fe=v.xr.getDepthSensingMesh();Fe!==null&&Ve(Fe,Se,-1/0,v.sortObjects)}Ve(W,Se,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(xe,ge),K=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,K&&j.addToRenderList(m,W),this.info.render.frame++,$===!0&&I.beginShadows();let Pe=h.state.shadowsArray;z.render(Pe,W,Se),$===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();let Re=m.opaque,Te=m.transmissive;if(h.setupLights(),Se.isArrayCamera){let Fe=Se.cameras;if(Te.length>0)for(let Ge=0,Ye=Fe.length;Ge<Ye;Ge++){let Ze=Fe[Ge];_t(Re,Te,W,Ze)}K&&j.render(W);for(let Ge=0,Ye=Fe.length;Ge<Ye;Ge++){let Ze=Fe[Ge];et(m,W,Ze,Ze.viewport)}}else Te.length>0&&_t(Re,Te,W,Se),K&&j.render(W),et(m,W,Se);V!==null&&D===0&&(ce.updateMultisampleRenderTarget(V),ce.updateRenderTargetMipmap(V)),W.isScene===!0&&W.onAfterRender(v,W,Se),he.resetDefaultState(),R=-1,_=null,A.pop(),A.length>0?(h=A[A.length-1],$===!0&&I.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ve(W,Se,Pe,Re){if(W.visible===!1)return;if(W.layers.test(Se.layers)){if(W.isGroup)Pe=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(Se);else if(W.isLight)h.pushLight(W),W.castShadow&&h.pushShadow(W);else if(W.isSprite){if(!W.frustumCulled||fe.intersectsSprite(W)){Re&&J.setFromMatrixPosition(W.matrixWorld).applyMatrix4(G);let Ge=H.update(W),Ye=W.material;Ye.visible&&m.push(W,Ge,Ye,Pe,J.z,null)}}else if((W.isMesh||W.isLine||W.isPoints)&&(!W.frustumCulled||fe.intersectsObject(W))){let Ge=H.update(W),Ye=W.material;if(Re&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),J.copy(W.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),J.copy(Ge.boundingSphere.center)),J.applyMatrix4(W.matrixWorld).applyMatrix4(G)),Array.isArray(Ye)){let Ze=Ge.groups;for(let je=0,Qe=Ze.length;je<Qe;je++){let Je=Ze[je],vt=Ye[Je.materialIndex];vt&&vt.visible&&m.push(W,Ge,vt,Pe,J.z,Je)}}else Ye.visible&&m.push(W,Ge,Ye,Pe,J.z,null)}}let Fe=W.children;for(let Ge=0,Ye=Fe.length;Ge<Ye;Ge++)Ve(Fe[Ge],Se,Pe,Re)}function et(W,Se,Pe,Re){let Te=W.opaque,Fe=W.transmissive,Ge=W.transparent;h.setupLightsView(Pe),$===!0&&I.setGlobalState(v.clippingPlanes,Pe),Re&&X.viewport(P.copy(Re)),Te.length>0&&ct(Te,Se,Pe),Fe.length>0&&ct(Fe,Se,Pe),Ge.length>0&&ct(Ge,Se,Pe),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function _t(W,Se,Pe,Re){if((Pe.isScene===!0?Pe.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Re.id]===void 0&&(h.state.transmissionRenderTarget[Re.id]=new pi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Cr:ci,minFilter:ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let Fe=h.state.transmissionRenderTarget[Re.id],Ge=Re.viewport||P;Fe.setSize(Ge.z*v.transmissionResolutionScale,Ge.w*v.transmissionResolutionScale);let Ye=v.getRenderTarget(),Ze=v.getActiveCubeFace(),je=v.getActiveMipmapLevel();v.setRenderTarget(Fe),v.getClearColor(k),te=v.getClearAlpha(),te<1&&v.setClearColor(16777215,.5),v.clear(),K&&j.render(Pe);let Qe=v.toneMapping;v.toneMapping=or;let Je=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),h.setupLightsView(Re),$===!0&&I.setGlobalState(v.clippingPlanes,Re),ct(W,Pe,Re),ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe),re.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Ot=0,Zt=Se.length;Ot<Zt;Ot++){let Vt=Se[Ot],Gt=Vt.object,nt=Vt.geometry,Ut=Vt.material,It=Vt.group;if(Ut.side===ht&&Gt.layers.test(Re.layers)){let Wn=Ut.side;Ut.side=Sn,Ut.needsUpdate=!0,wt(Gt,Pe,Re,nt,Ut,It),Ut.side=Wn,Ut.needsUpdate=!0,vt=!0}}vt===!0&&(ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe))}v.setRenderTarget(Ye,Ze,je),v.setClearColor(k,te),Je!==void 0&&(Re.viewport=Je),v.toneMapping=Qe}function ct(W,Se,Pe){let Re=Se.isScene===!0?Se.overrideMaterial:null;for(let Te=0,Fe=W.length;Te<Fe;Te++){let Ge=W[Te],Ye=Ge.object,Ze=Ge.geometry,je=Ge.group,Qe=Ge.material;Qe.allowOverride===!0&&Re!==null&&(Qe=Re),Ye.layers.test(Pe.layers)&&wt(Ye,Se,Pe,Ze,Qe,je)}}function wt(W,Se,Pe,Re,Te,Fe){W.onBeforeRender(v,Se,Pe,Re,Te,Fe),W.modelViewMatrix.multiplyMatrices(Pe.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),Te.onBeforeRender(v,Se,Pe,Re,W,Fe),Te.transparent===!0&&Te.side===ht&&Te.forceSinglePass===!1?(Te.side=Sn,Te.needsUpdate=!0,v.renderBufferDirect(Pe,Se,Re,Te,W,Fe),Te.side=Ii,Te.needsUpdate=!0,v.renderBufferDirect(Pe,Se,Re,Te,W,Fe),Te.side=ht):v.renderBufferDirect(Pe,Se,Re,Te,W,Fe),W.onAfterRender(v,Se,Pe,Re,Te,Fe)}function Lt(W,Se,Pe){Se.isScene!==!0&&(Se=B);let Re=ee.get(W),Te=h.state.lights,Fe=h.state.shadowsArray,Ge=Te.state.version,Ye=E.getParameters(W,Te.state,Fe,Se,Pe),Ze=E.getProgramCacheKey(Ye),je=Re.programs;Re.environment=W.isMeshStandardMaterial?Se.environment:null,Re.fog=Se.fog,Re.envMap=(W.isMeshStandardMaterial?me:_e).get(W.envMap||Re.environment),Re.envMapRotation=Re.environment!==null&&W.envMap===null?Se.environmentRotation:W.envMapRotation,je===void 0&&(W.addEventListener("dispose",ye),je=new Map,Re.programs=je);let Qe=je.get(Ze);if(Qe!==void 0){if(Re.currentProgram===Qe&&Re.lightsStateVersion===Ge)return jt(W,Ye),Qe}else Ye.uniforms=E.getUniforms(W),W.onBeforeCompile(Ye,v),Qe=E.acquireProgram(Ye,Ze),je.set(Ze,Qe),Re.uniforms=Ye.uniforms;let Je=Re.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(Je.clippingPlanes=I.uniform),jt(W,Ye),Re.needsLights=Hn(W),Re.lightsStateVersion=Ge,Re.needsLights&&(Je.ambientLightColor.value=Te.state.ambient,Je.lightProbe.value=Te.state.probe,Je.directionalLights.value=Te.state.directional,Je.directionalLightShadows.value=Te.state.directionalShadow,Je.spotLights.value=Te.state.spot,Je.spotLightShadows.value=Te.state.spotShadow,Je.rectAreaLights.value=Te.state.rectArea,Je.ltc_1.value=Te.state.rectAreaLTC1,Je.ltc_2.value=Te.state.rectAreaLTC2,Je.pointLights.value=Te.state.point,Je.pointLightShadows.value=Te.state.pointShadow,Je.hemisphereLights.value=Te.state.hemi,Je.directionalShadowMap.value=Te.state.directionalShadowMap,Je.directionalShadowMatrix.value=Te.state.directionalShadowMatrix,Je.spotShadowMap.value=Te.state.spotShadowMap,Je.spotLightMatrix.value=Te.state.spotLightMatrix,Je.spotLightMap.value=Te.state.spotLightMap,Je.pointShadowMap.value=Te.state.pointShadowMap,Je.pointShadowMatrix.value=Te.state.pointShadowMatrix),Re.currentProgram=Qe,Re.uniformsList=null,Qe}function Wt(W){if(W.uniformsList===null){let Se=W.currentProgram.getUniforms();W.uniformsList=Ks.seqWithValue(Se.seq,W.uniforms)}return W.uniformsList}function jt(W,Se){let Pe=ee.get(W);Pe.outputColorSpace=Se.outputColorSpace,Pe.batching=Se.batching,Pe.batchingColor=Se.batchingColor,Pe.instancing=Se.instancing,Pe.instancingColor=Se.instancingColor,Pe.instancingMorph=Se.instancingMorph,Pe.skinning=Se.skinning,Pe.morphTargets=Se.morphTargets,Pe.morphNormals=Se.morphNormals,Pe.morphColors=Se.morphColors,Pe.morphTargetsCount=Se.morphTargetsCount,Pe.numClippingPlanes=Se.numClippingPlanes,Pe.numIntersection=Se.numClipIntersection,Pe.vertexAlphas=Se.vertexAlphas,Pe.vertexTangents=Se.vertexTangents,Pe.toneMapping=Se.toneMapping}function Xt(W,Se,Pe,Re,Te){Se.isScene!==!0&&(Se=B),ce.resetTextureUnits();let Fe=Se.fog,Ge=Re.isMeshStandardMaterial?Se.environment:null,Ye=V===null?v.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Hr,Ze=(Re.isMeshStandardMaterial?me:_e).get(Re.envMap||Ge),je=Re.vertexColors===!0&&!!Pe.attributes.color&&Pe.attributes.color.itemSize===4,Qe=!!Pe.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),Je=!!Pe.morphAttributes.position,vt=!!Pe.morphAttributes.normal,Ot=!!Pe.morphAttributes.color,Zt=or;Re.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Zt=v.toneMapping);let Vt=Pe.morphAttributes.position||Pe.morphAttributes.normal||Pe.morphAttributes.color,Gt=Vt!==void 0?Vt.length:0,nt=ee.get(Re),Ut=h.state.lights;if($===!0&&(O===!0||W!==_)){let Qt=W===_&&Re.id===R;I.setState(Re,W,Qt)}let It=!1;Re.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Ut.state.version||nt.outputColorSpace!==Ye||Te.isBatchedMesh&&nt.batching===!1||!Te.isBatchedMesh&&nt.batching===!0||Te.isBatchedMesh&&nt.batchingColor===!0&&Te.colorTexture===null||Te.isBatchedMesh&&nt.batchingColor===!1&&Te.colorTexture!==null||Te.isInstancedMesh&&nt.instancing===!1||!Te.isInstancedMesh&&nt.instancing===!0||Te.isSkinnedMesh&&nt.skinning===!1||!Te.isSkinnedMesh&&nt.skinning===!0||Te.isInstancedMesh&&nt.instancingColor===!0&&Te.instanceColor===null||Te.isInstancedMesh&&nt.instancingColor===!1&&Te.instanceColor!==null||Te.isInstancedMesh&&nt.instancingMorph===!0&&Te.morphTexture===null||Te.isInstancedMesh&&nt.instancingMorph===!1&&Te.morphTexture!==null||nt.envMap!==Ze||Re.fog===!0&&nt.fog!==Fe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==I.numPlanes||nt.numIntersection!==I.numIntersection)||nt.vertexAlphas!==je||nt.vertexTangents!==Qe||nt.morphTargets!==Je||nt.morphNormals!==vt||nt.morphColors!==Ot||nt.toneMapping!==Zt||nt.morphTargetsCount!==Gt)&&(It=!0):(It=!0,nt.__version=Re.version);let Wn=nt.currentProgram;It===!0&&(Wn=Lt(Re,Se,Te));let wi=!1,Fn=!1,Ji=!1,At=Wn.getUniforms(),vn=nt.uniforms;if(X.useProgram(Wn.program)&&(wi=!0,Fn=!0,Ji=!0),Re.id!==R&&(R=Re.id,Fn=!0),wi||_!==W){X.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),At.setValue(T,"projectionMatrix",W.projectionMatrix),At.setValue(T,"viewMatrix",W.matrixWorldInverse);let dn=At.map.cameraPosition;dn!==void 0&&dn.setValue(T,ae.setFromMatrixPosition(W.matrixWorld)),oe.logarithmicDepthBuffer&&At.setValue(T,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&At.setValue(T,"isOrthographic",W.isOrthographicCamera===!0),_!==W&&(_=W,Fn=!0,Ji=!0)}if(Te.isSkinnedMesh){At.setOptional(T,Te,"bindMatrix"),At.setOptional(T,Te,"bindMatrixInverse");let Qt=Te.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),At.setValue(T,"boneTexture",Qt.boneTexture,ce))}Te.isBatchedMesh&&(At.setOptional(T,Te,"batchingTexture"),At.setValue(T,"batchingTexture",Te._matricesTexture,ce),At.setOptional(T,Te,"batchingIdTexture"),At.setValue(T,"batchingIdTexture",Te._indirectTexture,ce),At.setOptional(T,Te,"batchingColorTexture"),Te._colorsTexture!==null&&At.setValue(T,"batchingColorTexture",Te._colorsTexture,ce));let yn=Pe.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Z.update(Te,Pe,Wn),(Fn||nt.receiveShadow!==Te.receiveShadow)&&(nt.receiveShadow=Te.receiveShadow,At.setValue(T,"receiveShadow",Te.receiveShadow)),Re.isMeshGouraudMaterial&&Re.envMap!==null&&(vn.envMap.value=Ze,vn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),Re.isMeshStandardMaterial&&Re.envMap===null&&Se.environment!==null&&(vn.envMapIntensity.value=Se.environmentIntensity),Fn&&(At.setValue(T,"toneMappingExposure",v.toneMappingExposure),nt.needsLights&&Kt(vn,Ji),Fe&&Re.fog===!0&&x.refreshFogUniforms(vn,Fe),x.refreshMaterialUniforms(vn,Re,ie,le,h.state.transmissionRenderTarget[W.id]),Ks.upload(T,Wt(nt),vn,ce)),Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(Ks.upload(T,Wt(nt),vn,ce),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&At.setValue(T,"center",Te.center),At.setValue(T,"modelViewMatrix",Te.modelViewMatrix),At.setValue(T,"normalMatrix",Te.normalMatrix),At.setValue(T,"modelMatrix",Te.matrixWorld),Re.isShaderMaterial||Re.isRawShaderMaterial){let Qt=Re.uniformsGroups;for(let dn=0,dr=Qt.length;dn<dr;dn++){let Ti=Qt[dn];Le.update(Ti,Wn),Le.bind(Ti,Wn)}}return Wn}function Kt(W,Se){W.ambientLightColor.needsUpdate=Se,W.lightProbe.needsUpdate=Se,W.directionalLights.needsUpdate=Se,W.directionalLightShadows.needsUpdate=Se,W.pointLights.needsUpdate=Se,W.pointLightShadows.needsUpdate=Se,W.spotLights.needsUpdate=Se,W.spotLightShadows.needsUpdate=Se,W.rectAreaLights.needsUpdate=Se,W.hemisphereLights.needsUpdate=Se}function Hn(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(W,Se,Pe){let Re=ee.get(W);Re.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,Re.__autoAllocateDepthBuffer===!1&&(Re.__useRenderToTexture=!1),ee.get(W.texture).__webglTexture=Se,ee.get(W.depthTexture).__webglTexture=Re.__autoAllocateDepthBuffer?void 0:Pe,Re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,Se){let Pe=ee.get(W);Pe.__webglFramebuffer=Se,Pe.__useDefaultFramebuffer=Se===void 0};let Ee=T.createFramebuffer();this.setRenderTarget=function(W,Se=0,Pe=0){V=W,C=Se,D=Pe;let Re=!0,Te=null,Fe=!1,Ge=!1;if(W){let Ze=ee.get(W);if(Ze.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(T.FRAMEBUFFER,null),Re=!1;else if(Ze.__webglFramebuffer===void 0)ce.setupRenderTarget(W);else if(Ze.__hasExternalTextures)ce.rebindTextures(W,ee.get(W.texture).__webglTexture,ee.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let Je=W.depthTexture;if(Ze.__boundDepthTexture!==Je){if(Je!==null&&ee.has(Je)&&(W.width!==Je.image.width||W.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(W)}}let je=W.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ge=!0);let Qe=ee.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(Qe[Se])?Te=Qe[Se][Pe]:Te=Qe[Se],Fe=!0):W.samples>0&&ce.useMultisampledRTT(W)===!1?Te=ee.get(W).__webglMultisampledFramebuffer:Array.isArray(Qe)?Te=Qe[Pe]:Te=Qe,P.copy(W.viewport),F.copy(W.scissor),Y=W.scissorTest}else P.copy(Ae).multiplyScalar(ie).floor(),F.copy(se).multiplyScalar(ie).floor(),Y=pe;if(Pe!==0&&(Te=Ee),X.bindFramebuffer(T.FRAMEBUFFER,Te)&&Re&&X.drawBuffers(W,Te),X.viewport(P),X.scissor(F),X.setScissorTest(Y),Fe){let Ze=ee.get(W.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze.__webglTexture,Pe)}else if(Ge){let Ze=Se;for(let je=0;je<W.textures.length;je++){let Qe=ee.get(W.textures[je]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+je,Qe.__webglTexture,Pe,Ze)}}else if(W!==null&&Pe!==0){let Ze=ee.get(W.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ze.__webglTexture,Pe)}R=-1},this.readRenderTargetPixels=function(W,Se,Pe,Re,Te,Fe,Ge,Ye=0){if(!(W&&W.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=ee.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ze=Ze[Ge]),Ze){X.bindFramebuffer(T.FRAMEBUFFER,Ze);try{let je=W.textures[Ye],Qe=je.format,Je=je.type;if(!oe.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Se>=0&&Se<=W.width-Re&&Pe>=0&&Pe<=W.height-Te&&(W.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ye),T.readPixels(Se,Pe,Re,Te,be.convert(Qe),be.convert(Je),Fe))}finally{let je=V!==null?ee.get(V).__webglFramebuffer:null;X.bindFramebuffer(T.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(W,Se,Pe,Re,Te,Fe,Ge,Ye=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=ee.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ze=Ze[Ge]),Ze)if(Se>=0&&Se<=W.width-Re&&Pe>=0&&Pe<=W.height-Te){X.bindFramebuffer(T.FRAMEBUFFER,Ze);let je=W.textures[Ye],Qe=je.format,Je=je.type;if(!oe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,vt),T.bufferData(T.PIXEL_PACK_BUFFER,Fe.byteLength,T.STREAM_READ),W.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ye),T.readPixels(Se,Pe,Re,Te,be.convert(Qe),be.convert(Je),0);let Ot=V!==null?ee.get(V).__webglFramebuffer:null;X.bindFramebuffer(T.FRAMEBUFFER,Ot);let Zt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Qf(T,Zt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,vt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Fe),T.deleteBuffer(vt),T.deleteSync(Zt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,Se=null,Pe=0){let Re=Math.pow(2,-Pe),Te=Math.floor(W.image.width*Re),Fe=Math.floor(W.image.height*Re),Ge=Se!==null?Se.x:0,Ye=Se!==null?Se.y:0;ce.setTexture2D(W,0),T.copyTexSubImage2D(T.TEXTURE_2D,Pe,0,0,Ge,Ye,Te,Fe),X.unbindTexture()};let We=T.createFramebuffer(),rt=T.createFramebuffer();this.copyTextureToTexture=function(W,Se,Pe=null,Re=null,Te=0,Fe=null){Fe===null&&(Te!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=Te,Te=0):Fe=0);let Ge,Ye,Ze,je,Qe,Je,vt,Ot,Zt,Vt=W.isCompressedTexture?W.mipmaps[Fe]:W.image;if(Pe!==null)Ge=Pe.max.x-Pe.min.x,Ye=Pe.max.y-Pe.min.y,Ze=Pe.isBox3?Pe.max.z-Pe.min.z:1,je=Pe.min.x,Qe=Pe.min.y,Je=Pe.isBox3?Pe.min.z:0;else{let yn=Math.pow(2,-Te);Ge=Math.floor(Vt.width*yn),Ye=Math.floor(Vt.height*yn),W.isDataArrayTexture?Ze=Vt.depth:W.isData3DTexture?Ze=Math.floor(Vt.depth*yn):Ze=1,je=0,Qe=0,Je=0}Re!==null?(vt=Re.x,Ot=Re.y,Zt=Re.z):(vt=0,Ot=0,Zt=0);let Gt=be.convert(Se.format),nt=be.convert(Se.type),Ut;Se.isData3DTexture?(ce.setTexture3D(Se,0),Ut=T.TEXTURE_3D):Se.isDataArrayTexture||Se.isCompressedArrayTexture?(ce.setTexture2DArray(Se,0),Ut=T.TEXTURE_2D_ARRAY):(ce.setTexture2D(Se,0),Ut=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Se.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Se.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Se.unpackAlignment);let It=T.getParameter(T.UNPACK_ROW_LENGTH),Wn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),wi=T.getParameter(T.UNPACK_SKIP_PIXELS),Fn=T.getParameter(T.UNPACK_SKIP_ROWS),Ji=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Vt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Vt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,je),T.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Je);let At=W.isDataArrayTexture||W.isData3DTexture,vn=Se.isDataArrayTexture||Se.isData3DTexture;if(W.isDepthTexture){let yn=ee.get(W),Qt=ee.get(Se),dn=ee.get(yn.__renderTarget),dr=ee.get(Qt.__renderTarget);X.bindFramebuffer(T.READ_FRAMEBUFFER,dn.__webglFramebuffer),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let Ti=0;Ti<Ze;Ti++)At&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ee.get(W).__webglTexture,Te,Je+Ti),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ee.get(Se).__webglTexture,Fe,Zt+Ti)),T.blitFramebuffer(je,Qe,Ge,Ye,vt,Ot,Ge,Ye,T.DEPTH_BUFFER_BIT,T.NEAREST);X.bindFramebuffer(T.READ_FRAMEBUFFER,null),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(Te!==0||W.isRenderTargetTexture||ee.has(W)){let yn=ee.get(W),Qt=ee.get(Se);X.bindFramebuffer(T.READ_FRAMEBUFFER,We),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,rt);for(let dn=0;dn<Ze;dn++)At?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,yn.__webglTexture,Te,Je+dn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,yn.__webglTexture,Te),vn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Qt.__webglTexture,Fe,Zt+dn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Qt.__webglTexture,Fe),Te!==0?T.blitFramebuffer(je,Qe,Ge,Ye,vt,Ot,Ge,Ye,T.COLOR_BUFFER_BIT,T.NEAREST):vn?T.copyTexSubImage3D(Ut,Fe,vt,Ot,Zt+dn,je,Qe,Ge,Ye):T.copyTexSubImage2D(Ut,Fe,vt,Ot,je,Qe,Ge,Ye);X.bindFramebuffer(T.READ_FRAMEBUFFER,null),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else vn?W.isDataTexture||W.isData3DTexture?T.texSubImage3D(Ut,Fe,vt,Ot,Zt,Ge,Ye,Ze,Gt,nt,Vt.data):Se.isCompressedArrayTexture?T.compressedTexSubImage3D(Ut,Fe,vt,Ot,Zt,Ge,Ye,Ze,Gt,Vt.data):T.texSubImage3D(Ut,Fe,vt,Ot,Zt,Ge,Ye,Ze,Gt,nt,Vt):W.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Fe,vt,Ot,Ge,Ye,Gt,nt,Vt.data):W.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Fe,vt,Ot,Vt.width,Vt.height,Gt,Vt.data):T.texSubImage2D(T.TEXTURE_2D,Fe,vt,Ot,Ge,Ye,Gt,nt,Vt);T.pixelStorei(T.UNPACK_ROW_LENGTH,It),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Wn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,wi),T.pixelStorei(T.UNPACK_SKIP_ROWS,Fn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ji),Fe===0&&Se.generateMipmaps&&T.generateMipmap(Ut),X.unbindTexture()},this.initRenderTarget=function(W){ee.get(W).__webglFramebuffer===void 0&&ce.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?ce.setTextureCube(W,0):W.isData3DTexture?ce.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?ce.setTexture2DArray(W,0):ce.setTexture2D(W,0),X.unbindTexture()},this.resetState=function(){C=0,D=0,V=null,X.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};function Gi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new it,c=0;for(let d=0;d<i.length;++d){let u=i[d],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(t){let d=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+d);d+=i[f].attributes.position.count}l.setIndex(u)}for(let d in s){let u=Pd(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[d].length;++y)p.push(o[d][y][f]);let g=Pd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function Pd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new an(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=d.count;f<p;f++)for(let g=0;g<t;g++){let y=d.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}var Qo=(i=0,e=0,t=0)=>new de(i,e,t),{sin:ar,cos:ea,PI:lh,min:Ko,max:Qs}=Math,jo=2*lh,Dd=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,ui=(i,e,t=0)=>Qo(e*ea(i),t,e*ar(i));function Ld(){let i=[],e=[],t=[],n=[],r=[];return{point(s,o,a,l,c){return i.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z),e.push(a,l),n.push(...c),i.length/3-1},tri(...s){r.push(...s)},geometry(){let s=new it;for(let[o,a,l]of[["position",i,3],["normal",t,3],["color",n,3],["uv",e,2]])s.setAttribute(o,new Xe(a,l));return s.setIndex(r),s.computeBoundingSphere(),s}}}function H2(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=i?768:1536,e.height=i?512:1024,i&&t.scale(.5,.5);let n=Dd(3684523),r=(d,u)=>d+(u-d)*n(),s=(d,u,f,p)=>"rgb("+[d,u,f].map(g=>Math.round(g*p)).join(",")+")";function o(d,u,f,p,g,y){t.beginPath(),t.moveTo(d,u),t.lineTo(f,p),t.strokeStyle=y,t.lineWidth=g,t.stroke()}function a(d){function u(h,w,A,v,S){let C=v,D=C*(d?r(.058,.136):r(.12,.305)),V=n(),R=r(.69,1.27)*S,_=V<.027,[P,F,Y]=_?[155,110,45]:d?V>.58?[152,163,119]:[89,107,66]:[79+V*36,97+V*22,45+V*9];t.save(),t.translate(h,w),t.rotate(A);let k=r(-.9,.9)*D;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-D,C*.25,k-D*1.2,C*.63,k,C),t.bezierCurveTo(D+k,C*.71,1.23*D,C*.27,0,0),t.fillStyle=s(P,F,Y,R),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-D,C*.25,k-D*1.2,C*.63,k,C),t.lineTo(k*.55,C*.51),t.fillStyle=s(P,F,Y,R*r(.65,1.49)),t.fill(),o(0,0,k,C*.88,.72,"#efe2a257"),t.restore()}let f=d?15:12,p=r(-36,36),g=394,y=255,m=508;for(let h=1;h<=f;h++){let w=h/f,A=255+w*p+r(-14,14),v=502-g*w;o(y,m,A,v,(1-w)*6+1.7,"#5d4a2b");let S=h%2?1:-1,C=S*r(115,190)*(1-.38*w*w),D=-r(65,174)*(1-.49*w),V=d?10:8,R=A,_=v;for(let P=1;P<=V;P++){let F=P/V,Y=A+C*F+r(-5,5),k=v+D*F+ar(F*lh)*r(1,24);o(R,_,Y,k,3.3-2.4*F,"#6a592c");let te=P%2?1:-1,L=r(10,41)*S,le=te*r(18,55);o(Y,k,Y+L,k+le,1.38,"#716132");for(let ie=1;ie<=4;ie++){let xe=Y+L*ie*.25,ge=k+le*ie*.25,Ae=r(20,49),se=ie===4?Math.atan2(-L,le):Math.atan2(-L,le)+(ie%2?1:-1)*r(.43,1.85);u(xe,ge,se,Ae,.73+F*.12+w*.21)}u(Y,k,-S*r(1.3,3.4),r(19,44),.85+w*.18),R=Y,_=k}y=A,m=v}}function l(){let d=260,u=505;for(let f=1;f<=22;f++){let p=f/22,g=246+ar(f*.33)*10+r(-6,6),y=505-429*p;o(d,u,g,y,7-5*p,"#473d28");let m=f%2?1:-1,h=m*r(98,191)*(1-.7*p*p),w=-r(114,210)*(1-.77*p*p),A=r(.68,1.1);o(g,y,g+h,y+w,4,"#495125");for(let v=0;v<17;v+=i?2:1){let S=g+h*v/16,C=y+w*v/16,D=m*r(.11,1.65),V=r(38,85)*(1-.41*p),R=S+V*ar(D),_=C-V*ea(D),P=A*r(.65,1.36);o(S,C,R,_,3.9,s(55,74,37,P));for(let F=0;F<21;F+=i?2:1){let Y=S+(R-S)*F/21,k=C+(_-C)*F/21,te=D+(F%2?1:-1)*r(.29,1.25),L=r(6,21)*(1-.58*F/21);o(Y,k,Y+L*ar(te),k-L*ea(te),r(i?2.4:1.4,i?7:4.6),s(65+15*p,83+14*p,41+6*p,P*r(.63,1.51)))}}d=g,u=y}}for(let d=0;d<6;d++)t.save(),t.translate(d%3*512,Math.floor(d/3)*512),t.beginPath(),t.rect(1,1,510,510),t.clip(),t.translate(25,33),t.scale(.9,.94),d%3===2?l():a(d%3===1),t.restore();let c=new Rn(e);return c.colorSpace=Ht,c.anisotropy=i?1:2,c}function W2(i,e,[t,n,r,s,o,a],l,c){let d=o==="oak",u=o==="cypress",f=!d&&!u,p=Dd(Math.imul(+a||l+461,2654435769)>>>0),g=(_,P)=>_+p()*(P-_),y=Qo(t,n,r),m=Qo(0,1,0),h=(u?.016:f?.055:.039)*s*g(.79,1.13),w=g(.78,1.16),A=g(.9,1.16);function v(_,P,F){return ui(_,P*s,F*s).add(y)}function S(_,P,F,Y,k,te=!1,L=!1){c&&(Y=Qs(3,Math.round(Y*.66)),k=Qs(2,Math.round(k*.61)));let le=new Jr(_),ie=le.getTangent(0),xe=Qo(.4,.23,.9).cross(ie).normalize(),ge=_[0],Ae=g(0,6),se=P>.13?Qs(1,Math.round(P*jo)):1,pe=0;for(let fe=0;fe<=k;fe++){let $=fe/k,O=le.getPoint($);ie=le.getTangent($);let G=ie.clone().cross(xe).normalize();xe=G.clone().cross(ie).normalize(),pe+=ge.distanceTo(O),ge=O;let ae=(P+(F-P)*$)*(1+ar($*17+Ae)*.05);!L&&!te&&fe===k&&(ae*=.56),L&&(ae*=Ko(1,.14+$*2.8)),te&&!u&&(ae*=(1+.5*$*$*$)*(1-.89*Math.pow($,17)));let J=te?1+.49*Math.pow(1-$,7):1,K=(.55+Ko(1,Qs(0,(O.y-n)/s)*5)*.32)*Ko(1,.44+Qs(0,O.y-n)*3)*w;for(let q=0;q<=Y;q++){let T=q/Y*jo+Ae+$*(te?.63:.15),ne=1+(ar(5*T+$*.53)*.1+ea(3*T-$*1.31)*.07+ar(7*T)*.04)*(f?1.3:1),re=xe.clone().multiplyScalar(ea(T)).addScaledVector(G,ar(T)),oe=O.clone().addScaledVector(re,ae*J*ne),X=K*ne*g(.91,1.07);L&&(X*=.85);let we=i.point(oe,re,q/Y*se,Ae+pe*.5,[X*A,X,X*(f?1.14:1.02)]);fe&&q&&i.tri(we-Y-2,we-Y-1,we-1,we-1,we-Y-1,we)}}}function C(_,P,F,Y,k,te){let L=P.clone().normalize(),le=L.clone().cross(m);le.lengthSq()<.001&&le.set(1,0,0),le.normalize().applyAxisAngle(L,k);let ie=_.clone().sub(y);ie.y-=s*(u?.4:f?.45:.56),u&&(ie.y*=.14),ie.normalize().addScaledVector(L,.39).addScaledVector(m,.34).normalize();let xe=d?0:f?1:2,ge=p()>.5?1:0,Ae=g(.67,1.29)*w*te,se=p()>.5?1:-1,pe=g(-.32,.32),fe;for(let $=0;$<=1;$++){let O=_.clone().addScaledVector(L,Y*($-.035)),G=($?.99:.59)*Ae;for(let ae=0;ae<2;ae++){let J=ae-.5,B=O.clone().addScaledVector(le,J*F).addScaledVector(L,J*pe*Y*$),K=ie.clone().addScaledVector(le,J*.84).addScaledVector(L,($-.5)*.43).normalize(),q=e.point(B,K,(xe+.5+.99*J*se)/3,(ge+$*.986+.007)/2,[G*A,G,G*(f?1.04:1)]);!$&&!ae&&(fe=q)}}e.tri(fe,fe+1,fe+2,fe+2,fe+1,fe+3)}let D=p()*jo,V=v(D,0,-.04),R=v(D,g(.01,.051),f?.26:.328);if(u){let _=g(.072,.128)*s,P=v(D,.028,1);S([V,v(D,.008,.52),P],h,.004,9,10,!0);let F=c?92:168;for(let Y=0;Y<F;Y++){let k=D+2.39996*Y+p()*.34,te=(Y+p())/F,L=.065+.805*te,le=y.clone().lerp(P,L),ie=_*g(.79,1.13)*Math.pow(1-te*te,.53)*Ko(1,.74+te*2.5),xe=ui(k,ie*.67,s*.058).add(le),ge=ui(k,ie*.79,s*.115).add(le);Y%(c?4:2)===0&&S([le,xe,ge],.0035*s,4e-4*s,4,2);for(let Ae=0;Ae<4;Ae++){let se=le.clone().lerp(xe,Ae*.24),pe=ui(k+g(-.85,.85),g(.27,.72)*ie,g(.095,.186)*s);C(se,pe,g(.72,1.5)*ie*(c?1.14:1),pe.length(),g(-1.4,1.4),.76+.34*te)}}return}S([V,v(D+.4,.012,.046),v(D-.4,.021,.112),R,R.clone().add(ui(D,.003*s,.037*s))],h,h*.54,18,12,!0);for(let _=0;_<7;_++){let P=D+jo*_/7+g(-.25,.25);S([v(D-.4,.021,.112),v(D+.4,.012,.056).add(ui(P,.019*s)),v(P+.14,.054,.01),v(P+.17,g(.102,.147),-.017)],h*.84,.008,7,8,!1,!0)}for(let _=0;_<6;_++){let P=D+2.39996*_+g(-.25,.25),F=_===5,Y=F?.04:g(.14,.215)*(f?1.25:1),k=F?.68:f?g(.415,.585):g(.5,.64),te=v(P,Y,k),L=R.clone().lerp(te,.32).add(ui(P+.11,Y*.24*s,g(-.046,.055)*s)),le=L.clone().lerp(te,.58).add(ui(P+g(-1.6,1.6),.04*s,g(-.055,.04)*s));S([R.clone().add(Qo(0,(_-3)*s*.005,0)),L,le,te],h*g(.39,.59),h*.11,9,8);let ie=p()*jo;for(let xe=0;xe<4;xe++){let ge=F?P+xe*lh*.5:P+(xe-1.5)*.87+g(-.17,.17),Ae=[L,le,le,te][xe],se=F?.082:g(.069,.185),pe=F?.12:g(.057,.187),fe=Ae.clone().lerp(te,.41).add(ui(ge,s*pe,s*se)),$=Ae.clone().lerp(fe,.55).add(ui(ge+g(-1.6,1.6),.038*s,g(-.032,.039)*s));S([Ae,$,fe],h*.213,h*.047,6,4);for(let O=0;O<4;O++){let G=ge+(O-1.5)*1.27+ie*.15,ae=O===0?$:fe,J=ae.clone().add(ui(G,g(.048,.122)*s,g(-.025,.088)*s)),B=ae.clone().lerp(J,.54).add(ui(G+.3,.018*s,g(-.025,.02)*s));S([ae,B,J],h*.067,h*.012,4,3);let K=Ko(1,Qs(0,(J.y-n)/s));for(let q=0;q<(c?4:6);q++){let T=s*(c?1.12:1)*(f?g(.116,.196):g(.109,.188)),ne=B.clone().lerp(J,q*(c?.33:.2)),re=ui(G+2.39996*q,.88,g(-.5,1.31));K<.55&&(re.y-=.28),C(ne,re,T,T*g(.81,1.12),g(-1.47,1.47),.54+.69*K)}}}}}function Ud(i,e,t,n=!1){if(!t.length)return()=>{};let r=Ld(),s=Ld();t.forEach((f,p)=>W2(r,s,f,p,n));let o=e("treeBark.jpg");o.wrapS=o.wrapT=un,o.anisotropy=n?1:4;let a=new tt(r.geometry(),n?new yt({map:o,vertexColors:!0}):new cn({map:o,bumpMap:o,bumpScale:.038,roughness:.93,vertexColors:!0}));a.castShadow=a.receiveShadow=!0,a.name="Ulivi, querce e cipressi",i.add(a);let l=new yt({map:H2(n),side:ht,alphaTest:.27,vertexColors:!0}),c={value:0};function d(f){f.uniforms.uBreeze=c,f.vertexShader=`uniform float uBreeze;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float soft=fract(uv.y*2.0);
      float wave=position.x*0.81+position.z*0.69;
      float turn=sin(wave-uBreeze*1.37)*0.025 + sin(position.y*4.2+uBreeze*1.8+wave*2.1)*0.009;
      transformed += soft * vec3(turn, 0.008*cos(position.z*5.0+uBreeze*2.3),turn*0.58);
    `)}l.onBeforeCompile=f=>{if(d(f),n){f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb /= max(0.52, diffuseColor.a);`);return}f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
     `)};let u=new tt(s.geometry(),l);return u.castShadow=u.receiveShadow=!0,u.name="Chiome",u.customDepthMaterial=new Oi({map:l.map,depthPacking:Rr,alphaTest:l.alphaTest,side:ht}),u.customDepthMaterial.onBeforeCompile=d,i.add(u),f=>{c.value=f}}function Nd(i,e,t,n,r,s=!1){let o=de,a=new o(0,1,0),{sin:l,cos:c,PI:d}=Math,u=2*d,f=724516,p=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296,g=($,O)=>$+(O-$)*p(),y=()=>p()>.5?1:-1,m=$=>Math.max(0,Math.min(1,$)),h=new Ft;h.name="La siepe",h.position.set(t,n,r),i.add(h);let w={value:0};function A($){$.uniforms.htime=w,$.vertexShader=`uniform float htime;
`+$.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float canopy = smoothstep(.08,1.9,position.y);
  float gust = sin(htime*1.87+1.82*position.x+.6*position.z)+sin(.91*htime+.5*position.x);
  float flutter = sin(28.*position.z+10.*position.y+5.2*htime+2.*position.x);
  transformed.x+=canopy*(.009*gust+.0014*flutter);
  transformed.y+=canopy*(.0032*gust+.0018*flutter);
  transformed.z+=canopy*(.0048*gust+.0011*flutter);
  `)}function v(){let $=document.createElement("canvas"),O=1024;$.width=$.height=s?512:O;let G=$.getContext("2d");s&&G.scale(.5,.5);let ae=(K,q,T,ne,re,oe)=>{G.lineWidth=re,G.strokeStyle=oe,G.beginPath(),G.moveTo(K,q),G.lineTo(T,ne),G.stroke()};function J(K,q,T,ne,re){G.save(),G.translate(K,q),G.rotate(ne),G.scale(T/100,T/100),G.shadowBlur=s?0:7,G.shadowOffsetY=5,G.shadowColor="rgba(5,6,0,.6)",G.beginPath(),G.moveTo(0,0);let oe=ce=>"hsl("+re+","+g(27,53)+"%,"+ce+"%)",X=g(25,41),we=g(20,38)*(.65+.35*m(q/O)),ee=G.createLinearGradient(-X,0,X,0);ee.addColorStop(0,oe(we*.8)),ee.addColorStop(.48,oe(we*1.15)),ee.addColorStop(.52,oe(we*.68)),ee.addColorStop(1,oe(we*.9));for(let ce of[1,-1])for(let _e=0;_e<=30;_e++){let me=ce>0?_e/30:1-_e/30;G.lineTo(Math.pow(Math.max(0,l(me*d)),.75)*X*(1.26-.6*me)*ce*(_e%2?.95:1),me*100)}if(G.closePath(),G.fillStyle=ee,G.fill(),G.shadowBlur=0,G.shadowColor="transparent",ae(0,-4,0,96,1.5,"rgba(235,219,102,.44)"),!s)for(let ce=0;ce<4;ce++)for(let _e of[-1,1])ae(0,12+15*ce,X*_e*(.78-ce*.095),32+15*ce,1,"rgba(222,218,136,.26)");G.restore()}for(let K=0;K<44;K++){let q=g(100,O-100),T=g(100,O-100),ne=g(0,u),re=g(95,235),oe=g(62,97),X=Math.min(q,O-q),we=Math.min(T,O-T);re=Math.min(re,Math.min(X,we)*.82),ae(q,T,q+c(ne)*re,T+l(ne)*re,g(2,6),"#594831");for(let ee=0;ee<6;ee++){let ce=ee/6,_e=q+c(ne)*ce*re,me=T+l(ne)*ce*re,N=Math.min(_e,me,O-_e,O-me)*.93;J(_e,me,Math.min(N,g(66,158)),ne-d/2+(ee%2?1:-1)*g(.81,1.6),oe)}}let B=new Rn($);return B.colorSpace=Ht,B}function S(){return{p:[],i:[],uv:[],c:[]}}let C=S(),D=S(),V=S(),R=S();function _($,O,G,ae=0,J=0){$.p.push(O.x,O.y,O.z),$.c.push(G.r,G.g,G.b),$.uv.push(ae,J)}function P($,O,G=!0){let ae=new it;for(let[K,q,T]of[["position",$.p,3],["color",$.c,3],["uv",$.uv,2]])ae.setAttribute(K,new Xe(q,T));ae.setIndex($.i),ae.computeVertexNormals(),ae.computeBoundingSphere();let J=new tt(ae,O);J.castShadow=G,J.receiveShadow=!0;let B=new Oi({depthPacking:Rr,side:ht,map:O.map,alphaMap:O.alphaMap,alphaTest:O.alphaTest});B.onBeforeCompile=A,O.onBeforeCompile=A,J.customDepthMaterial=B,h.add(J)}let F=$=>1.655+.09*l($*3.4)+.084*l($*1.77+.36)+.038*c($*6.55)-.56*Math.pow(m((Math.abs($)-4.28)/.8),2),Y=$=>.09*l($*1.5-.1)+.033*l($*5.6),k=($,O)=>(.395+.06*l($*2.1+3.1*O)+.03*l(9*$))*(.75+.25*Math.sin(Math.PI*m(O/F($)))),te=[[451,16,701,403],[209,419,484,823],[727,401,950,787],[761,132,905,361],[57,79,206,307],[17,603,256,950]];function L($,O,G,ae,J){$.i.push(O,G,ae,ae,J,O)}function le($,O,G,ae,J,B=3){let K=D.p.length/3,q=O.clone().sub($).normalize(),T=new o(0,0,1).cross(q).normalize(),ne=q.clone().cross(T);for(let re=0;re<B;re++){let oe=T.clone().multiplyScalar(c(u*re/B)).addScaledVector(ne,l(u*re/B));_(D,$.clone().addScaledVector(oe,G),J),_(D,O.clone().addScaledVector(oe,ae),J);let X=K+2*re,we=K+2*((re+1)%B);L(D,X,we,we+1,X+1)}}function ie($,O,G,ae){let J=p()<.055?p()<.5?5:4:Math.floor(g(0,4)),[B,K,q,T]=te[J],ne=C.p.length/3,re=O.clone().cross(a).normalize().applyAxisAngle(O,g(-.9,.9)),oe=re.clone().cross(O).normalize(),X=G*(q-B)/(T-K)*g(.43,.59),we=g(.035,.205),ee=g(-.035,.24),ce=g(-.45,.45);for(let _e=0;_e<3;_e++){let me=_e*.5,N=re.clone().applyAxisAngle(O,me*ce),b=$.clone().addScaledVector(O,G*me).addScaledVector(oe,G*we*l(d*me)).addScaledVector(a,-G*ee*me*me);for(let H of[-1,1]){let E=J===1&&_e===0?303:B,x=J===5&&_e===2?152:J===3&&_e===2?845:q,M=H>0?x:E,U=b.clone().addScaledVector(N,X*(2*(M-B)/(q-B)-1));_(C,U,ae.clone().multiplyScalar(.65+.4*me),M/1024,1-(T+(K-T)*me)/1024)}if(_e<2){let H=ne+_e*2;L(C,H,H+1,H+3,H+2)}}}function xe($,O,G){let ae=V.p.length/3,J=s?4:7;for(let B=0;B<2;B++)for(let K=0;K<J;K++){let q=(K+.32*B)*u/J;_(V,$.clone().add(new o(.88*c(q)*O,(B-.5)*O,.88*l(q)*O)),G.clone().multiplyScalar(.72+B*.43))}_(V,$.clone().addScaledVector(a,O),G),_(V,$.clone().addScaledVector(a,-O),G);for(let B=0;B<J;B++){let K=ae+B,q=ae+(B+1)%J;V.i.push(q+J,K+J,ae+2*J,K,q,ae+2*J+1),L(V,K,K+J,q+J,q)}}for(let $=0;$<(s?690:1140);$++){let O=g(-4.85,4.85),G=g(-.05,F(O)-.15),ae=Y(O)+k(O,G)*g(-.58,.5),J=g(.39,.711)*(s?1.12:1),B=g(-1.46,1.46),K=g(-.93,.93),q=new o(c(B),0,l(B)),T=new o(-l(B)*l(K),c(K),c(B)*l(K)),ne=R.p.length/3,re=new He(.56,.57,.66).multiplyScalar(g(.54,1.31)*(.62+.52*m(G/F(O))));for(let[oe,X]of[[0,0],[1,0],[1,1],[0,1]])_(R,new o(O,G,ae).addScaledVector(q,(oe-.5)*J).addScaledVector(T,(X-.5)*J),re,oe,X);L(R,ne,ne+1,ne+2,ne+3)}let ge=s?47:82,Ae=s?9:16;for(let $=0;$<ge;$++){let O=-4.87+9.74*($+p())/ge,G=g(-.28,.28),ae=F(O)*g(.8,1.05),J=new o(O+G,-.24,Y(O)+g(-.14,.14)),B=g(0,u),K=new He(6244652).multiplyScalar(g(.52,1.08));for(let q=1;q<=9;q++){let T=q/9,ne=O+G*(1-T)+.078*l(T*6+B)+g(-.042,.042),re=ae*T,oe=new o(ne,re,Y(ne)+.096*c(B+T*4));if(le(J,oe,.005+.021*(1-T+.12),.005+.021*(1-T),K,s?3:5),J=oe,q===1&&p()<.63)continue;let X=q%2===0?$%5===0?-1:1:$%3===0?1:y(),we=g(-.21,.21),ee=T>.875,ce=k(ne,re)*g(.91,1.48),_e=oe.clone().add(new o(we,ee?g(.08,.31):g(-.21,.28),X*ce)),me=p()<.2,N=g(.78,1.08),b=g(.75,1.33),H=oe.clone().lerp(_e,.55).add(new o(g(-.065,.065),g(.03,.14),0));le(oe,H,.006,.0034,K),le(H,_e,.0035,.0017,K);let E=p()<.045;for(let x=0;x<Ae;x++){let M=(x+p())/Ae,U=M<.3?oe.clone().lerp(H,.46+1.8*M):H.clone().lerp(_e,(M-.3)/.7),I=new o((x%2?1:-1)*g(.35,1.25),g(-.96,1.22)-.21*M,X*g(-.4,1.12)).normalize(),z=new He((me?1.25:.79)*b,1.02,me?.88:1.24).multiplyScalar(N*g(.73,1.48)*(.42+.58*M)*(.61+.39*m(re/F(ne))));E&&z.multiply(new He(1.35,.69,.57)),ie(U,I,g(.082,.15)*(1-.17*M)*(s?1.22:1),z)}if(p()<.079){let x=_e.clone().add(new o(.027,-.082,X*.036));le(_e,x,.0022,.0011,K);for(let M=0;M<6;M++){let U=x.clone().add(new o(.013*l(2.15*M),.007*M,.014*c(2.15*M)));xe(U,g(.0095,.014),new He(p()<.28?9907233:p()<.33?6166326:2433078))}}}}P(R,new yt({map:v(),vertexColors:!0,alphaTest:.43,side:ht})),P(D,new yt({vertexColors:!0})),P(V,s?new yt({vertexColors:!0}):new cn({vertexColors:!0,roughness:.34}),!s);let se=e("hedgeA.jpg"),pe=s?null:e("hedgeN.jpg");se.colorSpace=Pn,pe&&(pe.colorSpace=Pn);let fe=new yt({vertexColors:!0,map:e("hedgeD.jpg"),alphaMap:se,normalMap:pe,normalScale:new $e(.58,.58),alphaTest:.5,side:ht});return P(C,fe),fe.onBeforeCompile=$=>{A($),$.fragmentShader=$.fragmentShader.replace("#include <opaque_fragment>",`
   float sunThrough=clamp(dot(normal,mat3(viewMatrix)*normalize(vec3(-.78,-.52,.55))),0.,1.);
   outgoingLight+=diffuseColor.rgb*vec3(.58,.48,.15)*sunThrough*(.4+.6*sunThrough)*smoothstep(0.0,1.0,vColor.g-.15);
   #include <opaque_fragment>`)},$=>{w.value=$}}var{sin:mn,cos:Zn,PI:ss,max:ch,min:Fd,hypot:X2}=Math,ta=ss*2,uh=i=>(e=0,t=1)=>e+(t-e)*((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296),Di=(i,e,t)=>new de(i,e,t),Bd=[[14.7,42.6,4.8,"olive"],[20.2,41.7,5.7,"olive"],[26.1,41.8,4.85,"olive"],[32.3,40.6,5.4,"olive"],[16.1,49.4,5.16,"olive"],[21.9,49,4.85,"olive"],[28.2,48.8,5.5,"olive"],[34.5,48.1,4.6,"olive"],[-14.3,36.7,6.5,"oak"],[-31.8,46.1,8.4,"cypress"],[-32.5,47.5,7.35,"cypress"],[-33.5,-6.5,7.79,"oak"],[34,4.65,7.12,"cypress"],[35.7,3.75,6.12,"cypress"]];function q2(i){let e=uh(55151),t=document.createElement("canvas"),n=t.getContext("2d"),r=i?256:512;t.width=r*3,t.height=r*2,n.scale(r/512,r/512);let s=(d,u,f,p=1)=>"rgb("+[d,u,f].map(g=>Math.round(g*p)).join(",")+")";function o(d,u,f,p,g,y){n.strokeStyle=y,n.lineWidth=g,n.beginPath(),n.moveTo(d,u),n.lineTo(f,p),n.stroke()}function a(d,u){for(let f=0;f<(u?44:37);f++){let p=u?e(136,367):e(33,476),g=u?e(-146,145):e(-61,74),y=Fd(479,ch(29,p+g)),m=u?e(67,335)+Math.abs(256-y)*.26:e(72,168),h=e(.66,1.21),w=u?s(124,135,57,h):s(182,146,66,h);n.save(),n.translate(y,m),n.rotate(Math.atan2(y-p,504-m));let A=X2(y-p,506-m);o(0,0,0,A,u?3.2:3.05,w);for(let v=0;v<3;v++){let S=A*(.25+.28*v),C=e(50,142),D=(f+v)%2?1:-1;n.beginPath(),n.moveTo(0,S),n.quadraticCurveTo(D*26,S-C,e(29,73)*D,S-C*.82),n.quadraticCurveTo(D*26,S-C*.85,0,S+11),n.fillStyle=w,n.fill()}if(!u||e()<.17){n.rotate(e(-.45,.46));let v=u?6:10;for(let S=0;S<v;S++){let C=S%2?1:-1,D=S*3.43,V=h*e(.91,1.16);n.fillStyle=u?s(188,166,81,V):s(234,195,109,V),n.beginPath(),n.ellipse(C*2.4,-D,3.05,6,C*.39,0,ta),n.fill(),o(C*3,-D,C*9,-D-18,e(.67,1.63),n.fillStyle)}}else if(d&&f%10===0){for(let v=0;v<5;v++)n.fillStyle=s(210,35,13,e(.6,1.26)),n.beginPath(),n.ellipse(9*Zn(v*1.26),5*mn(v*1.26),10,7,e(-1,1),0,ta),n.fill();n.fillStyle="#38231d",n.beginPath(),n.arc(0,0,4,0,ta),n.fill()}n.restore()}}function l(){for(let d=-1;d<=1;d++){let u=252,f=502;for(let p=0;p<10;p++){let g=257+d*(35+p*14)+e(-23,23),y=455-43*p+e(-14,13);o(u,f,g,y,6-p*.48,"#634a27"),u=g,f=y;let m=p%2?1:-1,h=Fd(452,ch(58,u+m*e(48,93))),w=ch(62,f-e(2,70));o(u,f,h,w,3,"#766735"),n.save(),n.translate(h,w),n.rotate(e(-1.3,1.3)),n.scale(e(.65,1.06),e(.72,1.14));let A=(1.1-f/907)*e(.81,1.26),v=e(-19,17);n.fillStyle=s(111+v,135,46,A),n.beginPath(),n.moveTo(0,8);for(let S=-24;S<=24;S++){let C=S*.109,D=(42+12*Zn(5.1*C)+e(-4,4))*(S%2?.87:1);n.lineTo(D*mn(C),-D*Zn(C))}n.closePath(),n.fill();for(let S=-2;S<=2;S++)o(0,7,39*mn(S*1.21),-39*Zn(S*1.21),1.35,"#c5ce766b");n.restore()}}}for(let d=0;d<6;d++)n.save(),n.translate(d%3*512,Math.floor(d/3)*512),n.beginPath(),n.rect(3,3,506,506),n.clip(),d===3||d===4?l():a(d===5,d===2||d===5),n.restore();let c=new Rn(t);return c.colorSpace=Ht,c.anisotropy=i?1:2,c}function Od(i,e,t,n){let r=uh(23894565),s=[],o={value:0},a=new yt({vertexColors:!0,side:ht,map:q2(t),alphaTest:.205});a.onBeforeCompile=k=>{k.uniforms.windTime=o,k.vertexShader=`uniform float windTime; attribute float yieldWind;
`+k.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   float wave=sin(1.49*windTime-position.x*1.36+position.z*.79);
   float gust=sin(2.97*windTime-position.x*2.8+position.z*.36);
   transformed.x+=yieldWind*(.023+.054*wave+.019*gust);
   transformed.z+=yieldWind*.038*sin(1.95*windTime+position.z*1.092);
   transformed.y-=yieldWind*.013*wave*wave;`),k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb/=max(.47,diffuseColor.a);`)};let l=[],c=[],d=[],u=[],f=[],p=[];function g(k,te,L,le,ie,xe,ge,Ae=1){let se=l.length/3,pe=Zn(ie)*xe/2,fe=mn(ie)*xe/2,$=r(-.115,.115)*ge,O=r(-.09,.09)*ge,G=k===3||k===4,ae=G?0:(n(te-pe,le-fe)-n(te+pe,le+fe))*.42;for(let J=0;J<=1;J++)for(let B=-1;B<=1;B+=2){l.push(te+pe*B+J*$,L+J*ge-ae*B*(1-.68*J),-le-B*fe+J*O),c.push(B*.14,.89,J*.21);let K=Ae*(J?1:G?.43:.14);u.push(K,K,K),d.push((k%3+.5+B*.496)/3,(1-Math.floor(k/3)+.005+J*.99)/2),f.push(J*ge*(G?.5:1))}p.push(se,se+1,se+2,se+2,se+1,se+3)}function y(k){let te=new it;for(let[le,ie,xe]of[["position",l,3],["normal",c,3],["uv",d,2],["color",u,3],["yieldWind",f,1]])te.setAttribute(le,new Xe(ie,xe)),ie.length=0;te.setIndex(p),p.length=0;let L=new tt(te,a);L.name=k,L.receiveShadow=!0,i.add(L),(k==="La vigna"||!t&&k==="Erbe di campo")&&(L.castShadow=!0,L.customDepthMaterial=new Oi({map:a.map,depthPacking:Rr,alphaTest:.44,side:ht}))}let m=t?.48:.379;for(let k=0;k<20/m;k++)for(let te=0;te<23/m;te++){let L=14.9+k*m+r(-.17,.17),le=te*m,ie=-11.8-le-.12*(L-21)-mn(L*.36)*.28+r(-.17,.17);if(Math.abs(le-11.3)<.78||Math.abs(L-28.86-.063*(ie+22))<.73||r()<.045)continue;let xe=1.11+r(-.1,.08)+.095*mn(L*.75+ie*.61)+.076*Zn(ie*.392-L*.24),ge=r(0,ta),Ae=r(.78,1.13)*(t?1.22:1);for(let se=0;se<2;se++)g(se,ie,n(ie,L)-.094,L,ge+se*1.57,Ae,xe,r(.73,1.04))}y("Il grano maturo");let h=[],w=[],A=[],v=[],S=Di(0,1,0);function C(k,te,L,le,ie){ie&&te.applyQuaternion(new ln().setFromUnitVectors(S,ie.normalize())),te.translate(le.x,le.y,le.z);let xe=new He(L),ge=new Float32Array(te.attributes.position.count*3),Ae=r(.72,1.15);for(let se=0;se<ge.length;se+=3){let pe=Ae*r(.89,1.06);ge[se]=xe.r*pe,ge[se+1]=xe.g*pe,ge[se+2]=xe.b*pe}te.setAttribute("color",new an(ge,3)),k.push(te)}function D(k,te,L,le=11504227,ie=L*.83,xe=h){let ge=te.clone().sub(k);C(xe,new Jt(ie,L,ge.length(),t?5:7),le,k.clone().lerp(te,.5),ge)}for(let k=0;k<8;k++){let te=le=>11.72+k*3.03+(le-16)*.29+.14*mn(.45*le),L=null;for(let le=0;le<=8;le++){let ie=15.25+le*2.59+r(-.17,.17),xe=te(ie),ge=n(xe,ie),Ae=Di(xe,ge-.18,-ie),se=Di(xe+r(-.12,.14),ge+.83,-ie-.07);if(D(Ae,se,.072,8148789,.04),D(Di(xe+.13,ge-.18,-ie),Di(xe+.12+r(-.12,.12),ge+r(1.49,1.77),-ie+.02),.045,12753010,.032),L&&le!==5){let pe=L.clone().lerp(se,.52);pe.y-=.18,D(L,pe,.036,9134139,.025),D(se,pe,.034,9856563,.021);for(let fe=0;fe<7;fe++){let $=fe/7,O=L.clone().lerp(se,$),G=r(.78,1.05)+mn(k*7+le+$)*.14,ae=r(1.05,2.76);for(let J=0;J<2;J++)g(3+J,O.x+r(-.17,.16),O.y-r(.27,.47),-O.z,ae+1.57*J,r(.83,1.13),G,r(.64,1.23))}}L=se}}y("La vigna");for(let k of[-1,1]){for(let te=0;te<(t?1380:2810);te++){let L=r(10,43)*k,le=r(13.6,61);if(te%6===0?(L=k*r(28,43),le=r(-35,14)):te%3===1&&(L=k*r(11,40),le=r(19,56),L+=.5*mn(.67*le)),L<0&&le<35&&le>14.6&&L<-11.3&&L>-36)continue;let ie=r(.17,.55)*(.74+.33*mn(.73*L+.48*le)*Zn(.4*L-.41*le)),xe=n(L,le)-.06,ge=r(0,ss),Ae=r()<.113?5:2;for(let se=0;se<2;se++)g(Ae,L,xe,le,ge+se*ss/2,ie*1.36,ie,r(.68,1.32))}y("Erbe di campo")}function V(k,te,L,le,ie){let xe=n(k,te),ge=ie?[[.88,-.35],[1,.12],[.96,.35],[.83,.56],[.58,.75],[.31,.925],[.08,.99],[.002,1]]:[[1,-.25],[.89,.06],[.59,.33],[.35,.52],[.365,.61],[.65,.88],[.59,.96],[.05,1]],Ae=new rr(ge.map(([O,G])=>new $e(O*L,G*le)),t?22:36),se=Ae.attributes.position;for(let O=0;O<se.count;O++){let G=se.getX(O),ae=se.getZ(O),J=Math.atan2(ae,G),B=se.getY(O)/le,K=1+.055*mn(J*5+B*3)+.02*mn(J*11+B*7);se.setXYZ(O,G*K+.05*B,se.getY(O)+.024*Zn(J*13+B*6),ae*K),Ae.attributes.uv.setXY(O,Ae.attributes.uv.getX(O)*Math.ceil(L*4),B*2)}if(Ae.computeVertexNormals(),C(A,Ae,ie?14926730:16569747,Di(k,xe,-te)),ie)D(Di(k,xe,-te),Di(k+.03,xe+le+.5,-te+.06),.087),s.push([k-L*.8,k+L*.8,te-L*.8,te+L*.8]);else{let O=new In(.38*L,.019,5,16).rotateX(ss*.5);C(w,O,7030819,Di(k+.028,xe+le*.54,-te))}let pe=[],fe=[];for(let O=0;O<(ie?t?415:1130:t?102:211);O++){let G=ie?1+Math.floor(r(0,5)):5,ae=r(0,ta),J=r(),[B,K]=ge[G],[q,T]=ge[G+1],ne=K+(T-K)*J,re=(B+(q-B)*J)*L*(1+.055*mn(ae*5+ne*3)+.02*mn(ae*11+ne*7)),oe=k+.05*ne+Zn(ae)*re,X=-te+mn(ae)*re,we=xe+ne*le,ee=r(.065,.27);pe.push(oe+.01*mn(ae),we,X-.01*Zn(ae),oe-.01*mn(ae),we,X+.01*Zn(ae),oe+Zn(ae)*ee*.94,we+(ie?-ee:ee),X+mn(ae)*ee);let ce=r(.2,.72);for(let _e=0;_e<3;_e++)fe.push(ce,ce*.62,ce*.28)}if(!ie){let O=uh(Math.round((te+k)*100));for(let G=0;G<(t?88:233);G++){let ae=2.39996*G,J=.59*L*Math.sqrt(O()),B=Math.cos(ae),K=Math.sin(ae),q=k+.045+J*B,T=-te+J*K,ne=xe+.85*le,re=le*O(.14,.29);pe.push(q-.014*K,ne,T+.014*B,q+.014*K,ne,T-.014*B,q+.1*J*B,ne+re,T+.1*J*K);let oe=O(.24,.86);for(let X=0;X<3;X++)fe.push(oe,oe*.68,oe*.31)}}let $=new it;$.setAttribute("position",new Xe(pe,3)),$.setAttribute("color",new Xe(fe,3)),$.computeVertexNormals(),v.push($)}V(-27.6,39,1.78,3.3,!0),V(-30.76,41.87,1.54,2.81,!0);for(let[k,te]of[[-24.8,37.22],[-24.1,37.5],[-24.47,38.14],[-18.61,36.6],[-17.85,36.1],[-18.67,35.76],[-23.3,44.87]])V(k,te,r(.32,.46),r(.94,1.31),!1);{let se=function(pe,fe,$,O,G,ae){let J=new rn(pe,fe,$).rotateX(ge).rotateZ(Math.atan(xe));C(h,J,14725244,Ae(O,G,ae))},L=n(-21.82,41.2),le=n(-21+.82,41.2),ie=(L+le)/2+.63,xe=(le-L)/1.64,ge=Math.atan2(n(-21,41.2+3.5)-ie-.22,3.5),Ae=(pe,fe,$)=>Di(-21+pe,ie+fe*Zn(ge)+$*mn(ge)+xe*pe,-41.2-$*Zn(ge)+fe*mn(ge));D(Ae(-1,0,0),Ae(1,0,0),.097,7230005,.097);for(let pe of[-1,1]){let fe=Ae(.82*pe,0,0);for(let $=0;$<6;$++){let O=$*ss/6,G=Di(0,.59*mn(O),.59*Zn(O));D(fe.clone().sub(G),fe.clone().add(G),.022,11766875,.023)}C(h,new In(.563,.056,6,30).rotateY(ss/2),13081448,fe),C(w,new In(.622,.019,5,30).rotateY(ss/2),4403753,fe),D(Ae(.74*pe,0,0),Ae(.96*pe,0,0),.123,10118717,.099);for(let $ of[-.99,.14,1.22])se(.068,.79,.073,.62*pe,.57,$);for(let $=0;$<3;$++)se(.062,.169,2.39,.573*pe,.347+.202*$,.11);se(.073,.12,4.58,.432*pe,.127,1.24)}for(let pe=0;pe<8;pe++)se(.142,.054,2.37,(pe-3.5)*.149,.2,.11);for(let pe=0;pe<3;pe++)se(1.1,.167,.044,0,.334+pe*.206,-1.03);s.push([-21-.89,-21+.89,41.2-1.12,41.2+1.29],[-21-.42,-21+.42,41.2+1.29,41.2+3.32])}function R(k,te,L=null){let le=new tt(Gi(k,!1),new yt({map:L,side:k===v?ht:Ii,vertexColors:!0}));le.name=te,le.castShadow=k!==v,le.receiveShadow=!0,i.add(le);for(let ie of k)ie.dispose()}let _=e("townWood.webp");R(h,"Castagno e rovere",_),R(w,"Ferro battuto e corda");let P=document.createElement("canvas");P.width=P.height=256;let F=P.getContext("2d");F.fillStyle="#a67a40",F.fillRect(0,0,256,256);for(let k=0;k<3e3;k++){let te=r(0,256),L=r(0,256),le=r(.53,1.38),ie=r(-8,8),xe=r(12,66);F.strokeStyle="rgb("+[201,177,132].map(ge=>Math.round(le*ge)).join(",")+")",F.lineWidth=r(.53,2.67);for(let ge of[0,-256])F.beginPath(),F.moveTo(te,L+ge),F.lineTo(te+ie,L+xe+ge),F.stroke()}let Y=new Rn(P);return Y.wrapS=Y.wrapT=un,Y.colorSpace=Ht,R(A,"Il pagliaio",Y),R(v,"Paglia"),{blocks:s,update(k){o.value=k}}}var na=new de;function xi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),d=1-na.angleTo(i)/l;return Math.sign(na[t])===1?d*c:a/(o+a)+c+c*(1-d)}var os=class i extends rn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new de,c=new de,d=new de(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,y=new de,m=.5/o;for(let h=0,w=0;h<u.length;h+=3,w+=2)switch(l.fromArray(u,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[h+0]=d.x*Math.sign(l.x)+c.x*s,u[h+1]=d.y*Math.sign(l.y)+c.y*s,u[h+2]=d.z*Math.sign(l.z)+c.z*s,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/g)){case 0:y.set(1,0,0),p[w+0]=xi(y,c,"z","y",s,n),p[w+1]=1-xi(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[w+0]=1-xi(y,c,"z","y",s,n),p[w+1]=1-xi(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[w+0]=1-xi(y,c,"x","z",s,e),p[w+1]=xi(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),p[w+0]=1-xi(y,c,"x","z",s,e),p[w+1]=1-xi(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),p[w+0]=1-xi(y,c,"x","y",s,e),p[w+1]=1-xi(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[w+0]=xi(y,c,"x","y",s,e),p[w+1]=1-xi(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Jn={x:-3.55,d:3.2195,width:1.39,bottom:1.175,top:2.74},ia=[{x:-3.55,d:.017,nx:1,nd:0,room:0},{x:3.55,d:-2.031,nx:-1,nd:0,room:1},{x:-10,d:-16.3,nx:1,nd:0,room:2},{x:10,d:-17.5,nx:-1,nd:0,room:3}],zd=[[-19.25,-13.23,-8.16,-.76,8.14,2],[-19.25,-13.23,-.76,5.34,6.92,5],[-25.83,-20.34,-28.66,-20.42,7.7,4],[-25.82,-20.34,-20.42,-13.91,6.45,0],[-24.41,-16.61,8.22,11.85,4.97,1],[13.49,19.46,-8.85,-3.16,6.72,1],[19.46,25.33,-8.85,-3.16,7.89,3],[19.21,25.89,-20.29,-13.44,7.29,0],[19.21,25.89,-27.93,-20.29,9.39,2]],ra=[[-9.65,-3.43,-9.14,12.29],[3.43,9.65,-9.14,.14],[-3.8,-2.33,8.31,9.69],[2.33,4.87,8.31,9.69],[3.46,4.08,0,12.01],[-3.46,-2.74,2.66,5.09],[-3.48,-2.9,-5.79,-5.28],[-3.48,-2.9,1.16,1.73],[2.9,3.48,-3.74,-3.2],[-15.63,-9.88,-20.85,-12.35],[9.88,15.63,-20.6,-12.68],[-9.88,-9.07,-14.79,-13.16],[9.03,9.88,-15.92,-13.63],[9.27,9.88,-16.31,-15.8],[-1.02,1.02,-17.59,-16.41],[-.59,.59,-18.01,-15.99],[-.83,.83,-17.8,-16.2],[-4.96,4.96,-30.88,-24.29],[-1.98,1.98,-24.31,-23.3],[-12.6,-4.96,-30.59,-24.4],[4.96,12.94,-30.69,-26.84],...[5.19,7.69,10.19,12.69].map(i=>[i-.24,i+.24,-24.86,-24.36]),[-11.86,-9,-24.42,-23.39],[-7.75,-7.08,-24.42,-23.73],[-20.17,-18.19,-17.14,-15.857],[-18.19,-16.82,-16.8,-16.179],[-19.97,-19.35,-15.702,-15.061],...zd.map(([i,e,t,n])=>[i-.12,e+.12,t-.12,n+.12])];function kd(i,e,t=!1){let n=Math.PI,r=n/2,s=[-1,1],o=de,a=Xe,l=1819;function c(){return l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296}let d=new lt,u=new Map;function f(E,x,M){d.makeRotationY(M).setPosition(E,0,x)}function p(E,x=!1){let M=e("town"+E+(x?"N":"")+".webp");return M.wrapS=M.wrapT=un,M.anisotropy=t?1:8,x&&(M.colorSpace=Pn),M.needsUpdate=!0,M}function g(E,x,M=0,U={}){let I={vertexColors:!0,roughness:.89,...U};E&&(I.map=p(E)),M&&!t&&(I.normalMap=p(E,!0),I.normalScale=new $e(M,M));let z=t?new yt({vertexColors:!0,map:I.map||null,emissive:I.emissive||0}):new cn(I);return z.unit=x,u.set(z,[]),z}let y=g("Brick",2.02,.83),m=g("Stucco",3.5,.65),h=g("Stone",1.8,.54),w=g("Wood",1.61,.51),A=g("Base",2.7),v=g("Louvre",1.22),S=g("Roof",2.45),C=g(null,0,0,{metalness:.28,roughness:.49}),D=g(null,0,0,{metalness:.45,roughness:.35}),V=g(null,0,0,{roughness:.12,metalness:.08}),R=g(null,0,0,{roughness:.31,emissive:4335636}),_=g(null,0),P=2827296,F=2170652,Y=16773078,k=14396517;V.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 dire=reflect(-normalize(vViewPosition),normal);
  float up=(vec4(dire,0.)*viewMatrix).y;
  float shine=smoothstep(-.6,.6,up);
  outgoingLight+=vec3(.115,.156,.18)*shine*(.14+.6*pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.));
  #include <opaque_fragment>`)};function te(E,x,M,U,I,z,j=0,Z=0,ue=0,Me=0,be=!1){if(!x.index){let De=[];for(let Oe=0;Oe<x.attributes.position.count;Oe++)De.push(Oe);x.setIndex(De)}let he=x.attributes.position,Le=x.attributes.uv,Q=x.attributes.normal,ve=new He(M),Ce=new Float32Array(he.count*3),Ue=E===A?0:c(),Ie=E===A?0:c(),ye=E.unit,Ne=E===m||E===y||E===A;for(let De=0;De<he.count;De++){let Oe=he.getX(De),ke=he.getY(De),at=he.getZ(De),ft=ke+I;if(ye&&!be){let dt=Math.abs(Q.getX(De)),Ve=Math.abs(Q.getY(De)),et=Math.abs(Q.getZ(De)),ct=dt>Ve&&dt>et?at+z:Oe+U,wt=Ve>dt&&Ve>et?at+z:ft;Le.setXY(De,ct/ye+(Ne?0:Ue),wt/ye+(Ne?0:Ie))}let Ct=(Me?.31+.69*Math.min(1,Math.max(0,ft/Me)):1)*(Q.getY(De)<-.5?.65:1);Ce[3*De]=ve.r*Ct,Ce[3*De+1]=ve.g*Ct,Ce[3*De+2]=ve.b*Ct}x.setAttribute("color",new an(Ce,3)),x.clearGroups(),(j||Z||ue)&&x.applyMatrix4(new lt().makeRotationFromEuler(new hn(j,Z,ue,"YXZ"))),x.translate(U,I,z),x.applyMatrix4(d),u.get(E).push(x)}function L(E,x,M,U,I,z,j,Z,ue=0,Me=0,be=0,he=0,Le=0){let Q=!t&&ue>=.008&&U<3.5&&E!==w?new os(z,j,Z,1,ue):new rn(z,j,Z,1,Le?Math.max(2,Math.ceil(j*3)):1,1);te(E,Q,x,M,U,I,he,be,Me,Le)}function le(E,x,M,U,I,z,j,Z,ue=0,Me=0,be=12){te(E,new Jt(z,j,Z,t?Math.max(4,Math.round(be*.62)):be),x,M,U,I,ue,0,Me)}function ie(E,x,M,U,I,z=.009,j=0,Z=C){te(Z,new In(I,z,t?3:5,t?10:14),E,x,M,U,0,j)}function xe(E,x,M,U,I,z){te(E,t?new mi(z,0):new qn(z,6,4),x,M,U,I)}function ge(E,x,M,U,I,z,j,Z,ue,Me,be=0){let he=[],Le=[],Q=[],ve=(Ct,dt,Ve,et)=>[M+Ct*Math.cos(dt),et||U+Ct*Math.sin(dt),I+Ve*Me/2];function Ce(Ct,dt,Ve,et,_t){let ct=he.length/3;for(let wt of[Ct,dt,Ve,et])he.push(...wt),Le.push((_t===0?wt[0]:wt[2])/(E.unit||1),(_t===1?z*Math.atan2(wt[1]-U,wt[0]-M):wt[1])/(E.unit||1));Q.push(ct,ct+1,ct+2,ct,ct+2,ct+3)}let Ue=ve(z,Z,1),Ie=ve(j,Z,1,be),ye=ve(j,ue,1,be),Ne=ve(z,ue,1),De=ve(z,Z,-1),Oe=ve(j,Z,-1,be),ke=ve(j,ue,-1,be),at=ve(z,ue,-1);Ce(Ue,Ie,ye,Ne,0),Ce(De,at,ke,Oe,0),Ce(Ue,Ne,at,De,1),Ce(Ie,Oe,ke,ye,1),be||(Ce(Ue,De,Oe,Ie,2),Ce(Ne,ye,ke,at,2));let ft=new it;ft.setAttribute("position",new a(he,3)),ft.setAttribute("uv",new a(Le,2)),ft.setIndex(Q),ft.computeVertexNormals(),te(E,ft,x,0,0,0,0,0,0,0,!0)}function Ae(E,x,M){L(C,P,E,x+.26,M+.03,.11,.47,.08,.015),L(C,F,E,x+.44,M+.29,.038,.04,.59),ie(P,E,x+.298,M+.21,.126,.014,r),ie(P,E,x+.37,M+.51,.06,.012,r);let U=M+.51;le(C,P,E,x+.24,U,.04,.21,.155,0,0,4),le(R,16178082,E,x,U,.166,.115,.34,0,0,4);for(let[I,z]of[[-1,0],[1,0],[0,-1],[0,1]])L(C,P,E+.141*I,x,U+.141*z,.021,.36,.021,0,-I*.15,0,z*.15);le(C,F,E,x-.2,U,.14,.055,.08,0,0,4),xe(D,P,E,x-.261,U,.04)}function se(){f(0,-9,0);let E=2.5,x=2.12,M=5.33,U=41;for(let I=0;I<U;I++){let z=n*I/U,j=n*(I+1)/U;ge(y,16777215,0,x,0,E,E,z,j,1.06,M);let Z=I===20,ue=Z?.51:.35;ge(h,Z?16774367:new He(15390133).multiplyScalar(.85+c()*.31),0,x,0,Z?E-.105:E-.036,E+ue,z+.001,j-.001,1.22+c()*.022+(Z?.12:0))}for(let I of s){let z=I===1?4.85:3.65,j=z-E;L(y,16777215,I*(E+j/2),(M-.08)/2,0,j,M+.08,1.06,0,0,0,0,.77);for(let Z=0;Z<8;Z++)L(h,new He(Y).multiplyScalar(.76+c()*.3),I*(E+.153),.132+Z*.259,0,.38,.258,1.221+c()*.01,.011);for(let[Z,ue,Me,be]of[[.09,.56,1.4,.22],[.25,.46,1.31,.1],[1.925,.456,1.28,.076],[2.025,.565,1.39,.14],[2.116,.6,1.43,.048]])L(h,Y,I*(E+.16),Z,0,ue,be,Me,.009)}for(let[I,z,j]of[[5.25,1.17,.076],[5.345,1.3,.12],[5.45,1.43,.12]])L(h,15259065,.6,I,0,8.65,j,z,.016);for(let I=0;I<49;I++)L(h,15698527,-3.62+I*.176,5.56,0,.175,.136,1.57,.024,0,0,(c()-.5)*.028);for(let I of s)Ae(I*3.155,2.76,.535),ie(F,0,4.756,I*.715,.07,.014)}function pe(E,x,M,U){let I=U,z=c(),j=z>.6?12214330:9586217;le(h,15895642,E,x+.42*I,M,.41*I,.257*I,.84*I,0,0,20),le(h,16758134,E,x+.82*I,M,.46*I,.454*I,.195*I,0,0,20),le(_,F,E,x+.92*I,M,.404*I,.402*I,.012*I),le(h,14914679,E,x+.065*I,M,.28*I,.291*I,.094*I);for(let Z=0;Z<(t?20:39);Z++){let ue=Z*2.399,Me=.08+c()*.51,be=-.13+c()*.61,he=Math.cos(ue),Le=Math.sin(ue),Q=E+he*Me*I,ve=M+Le*Me*I,Ce=x+I*(.98+be),Ue=new mi(1);if(Ue.scale(.144*I,.036*I,.286*I),te(_,Ue,[6121769,2636825,7767098,4214045][Z%4],Q,Ce,ve,-.54+be*.52,r-ue,c()*1.45),Z<39){let Ie=new o(E,x+.9*I,M),ye=new o(Q,Ce,ve),Ne=Ie.clone().lerp(ye,.5),De=new Jt(.009*I,.018*I,ye.distanceTo(Ie),3,1,!0);De.applyQuaternion(new ln().setFromUnitVectors(new o(0,1,0),ye.clone().sub(Ie).normalize())),te(_,De,4740387,Ne.x,Ne.y,Ne.z)}}for(let Z=0;Z<7;Z++){let ue=Z*2.4,Me=.1+c()*.34,be=E+Math.cos(ue)*Me*I,he=M+Math.sin(ue)*Me*I,Le=x+I*(1.23+c()*.43);le(_,4280613,be,(Le+x+.877*I)/2,he,.008*I,.01*I,Le-x-.877*I,0,0,4);for(let Q=0;Q<(t?7:14);Q++){let ve=Q*2.4,Ce=new mi(1);Ce.scale(.062*I,.021*I,.049*I),te(_,Ce,[10688787,14496803,8984085,16273986][Q%4],be+I*.063*Math.cos(ve),Le+.007*I*Q,he+I*.063*Math.sin(ve),-.52+c(),ve,c()*1.58)}}}function fe(E,x,M){let z=M===0?10649433:M===1?7618339:7837338;L(C,F,E,2.28/2,.016,2*x+.159,2.28,.043);for(let j=0;j<21;j++){let Z=j*n/21,ue=(j+1)*n/21;ge(V,2630173,E,2.28,.043,.001,x+.016,Z,ue,.039),ge(h,j===10?16771795:new He(15654599).multiplyScalar(.82+c()*.26),E,2.28,.058,j===10?x-.052:x,x+(j===10?.289:.196),Z+.002,ue-.002,j===10?.284:.194)}for(let j=1;j<8;j++){let Z=j*n/8;L(C,5195064,E+Math.cos(Z)*x*.5,2.28+Math.sin(Z)*x*.5,.092,x,.025,.034,0,Z)}for(let j of s){let Z=E+j*x*.5;L(w,z,Z,2.28*.5,.058,x-.023,2.28-.04,.055);for(let ue=0;ue<3;ue++){let Me=.414+.716*ue;L(w,z,Z,Me,.092,x-.19,.585,.051,.016);for(let be of s)L(w,13807754,Z+be*(x*.5-.121),Me,.123,.024,.524,.021),L(w,10053959,Z,Me+be*.26,.123,x-.223,.026,.021);for(let be of s)xe(D,k,Z+j*.39*x,Me+be*.245,.105,.015)}L(w,z,Z+.45*j*x,1.13,.096,.071,2.22,.052),L(w,z,Z-.45*j*x,1.13,.096,.067,2.22,.052),xe(D,k,E+j*.17,1.26,.147,.041),ie(k,E+j*.17,1.2,.153,.064,.011,0,D);for(let ue=0;ue<8;ue++)L(h,new He(15654599).multiplyScalar(.81+c()*.33),E+j*(x+.102),2.28*(ue+.5)/8,.063,.224,2.28/8-.003,.203,.007);L(h,Y,E+j*(x+.104),2.28-.04,.085,.316,.107,.282,.008)}L(C,4667952,E,2.28-.035,.094,2*x+.071,.098,.122),L(h,Y,E,.057,.206,2*x+.45,.13,.47,.018),L(h,12036757,E,.019,.49,2*x+.58,.061,.24,.009)}function $(E,x,M){L(h,11969936,E,x-.107,.42,M,.185,1.004,.015),L(h,Y,E,x-.031,.437,M+.073,.061,1.04,.009);for(let I of s){let z=E+I*(M/2-.18);L(h,14667700,z,x-.315,.301,.175,.259,.75,.018),L(h,13809554,z,x-.468,.16,.194,.19,.41,.02),ie(F,z,x-.411,.483,.196,.022,r)}for(let I of[.093,.785,.89]){L(C,F,E,x+I,.886,M-.14,.032,.032);for(let z of s)L(C,F,E+z*(M/2-.08),x+I,.443,.032,.032,.919)}let U=Math.round((M-.16)/.135);for(let I=0;I<=U;I++){let z=E+(I/U-.5)*(M-.16);le(C,F,z,x+.427,.886,.013,.013,.873,0,0,6),!t&&I%2===0&&(xe(C,P,z,x+.53,.886,.037),I<U&&ie(P,z+.065,x+.317,.886,.059,.008))}for(let I of s)for(let z=1;z<7;z++)L(C,F,E+I*(M/2-.08),x+.449,.886-z*.131,.021,.866,.021);for(let I of s)xe(D,k,E+I*(M*.5-.08),x+.927,.886,.044)}function O(E,x,M,U,I,z,j=!1){let Z=I===0,ue=I===2,Me=M*.5,be=x+U*.5;L(C,1446934,E,be,.007,M+.034,U+.038,.039),L(V,[3226428,3552044,2170137,3487544][Math.floor(4*c())],E,be,.031,M-.117,U-.12,.038);for(let he of s)L(h,15128771,E+he*(Me+.046),be,.054,.13,U+.098,.197,.006),L(w,12165514,E+he*(Me-.063),be,.069,.095,U,.075),L(w,10519399,E,be+he*(U/2-.042),.07,M,.067,.07);L(w,12624254,E,be,.079,.061,U,.062);for(let he=1;he<(ue?5:3);he++)L(w,12231815,E,x+U*he/(ue?5:3),.071,M,.031,.044);if(L(h,Y,E,x+U+.066,.099,M+.356,.164,.254,.01),L(h,15324860,E,x+U+.168,.121,M+.457,.076,.31,.005),L(h,16181198,E,x-.066,.115,M+.419,.134,.418,.012),Z){for(let he=1;he<8;he++)le(C,P,E+(he-4)*M/8,be,.124,.013,.013,U,0,0,6);for(let he of s)L(C,F,E,be+he*U*.29,.135,M,.034,.037)}else{let he=c()<.19&&!ue;for(let Le of s){let Q=E+Le*(he?Me*.5:1.5*Me+.075),ve=he?.139:.188,Ce=new He(z).multiplyScalar(.74+c()*.3);L(v,Ce,Q,be,ve,Me-.01,U,.06);for(let Ie of s)L(v,z,Q+Ie*(Me/2-.04),be,ve+.04,.073,U,.045),L(v,z,Q,be+Ie*(U/2-.044),ve+.04,Me,.086,.044),L(C,F,Q+(he?1:-1)*Le*Me*.33,be+Ie*U*.399,ve+.056,.148,.033,.049);L(v,z,Q,be,ve+.041,Me-.04,.062,.042);let Ue=Math.round(U/.081);if(!t)for(let Ie=2;Ie<Ue-1;Ie++)L(v,Ce,Q,x+Ie*U/Ue,ve+.045,Me-.131,.061,.038,0,0,0,.41)}}ue&&$(E,x,1.993),j&&pe(E-.21,x+.008,ue?.61:.203,ue?.358:.241)}function G(E,x,M,U){let I=(E+x)/2,z=x-E;for(let[ue,Me,be]of[[-.52,.132,.101],[-.36,.221,.223],[-.247,.293,.065],[-.179,.391,.117],[-.093,.522,.07]])L(h,13414027,I,M+ue,Me*.38,z+.031,be,Me);for(let ue=E+.15;ue<x-.1;ue+=.34)L(h,15848353,ue,M-.36,.162,.154,.187,.22);let j=.308,Z=Math.tan(j)*(U/4+.31);for(let ue of s){let Me=t?6:12;for(let be=0;be<Me;be++){let he=(be+.5)*U/Me,Le=(Math.min(he,U-he)+.46)*Math.tan(j);L(y,13346692,I+ue*(z*.5-.128),M+Le*.5-.084,-he,.244,Le+.148,U/Me+.006)}}if(L(S,16777215,I,M+Z,-U/4+.316,z+.03,.108,(U/2+.68)/Math.cos(j),0,0,0,j),L(S,16046796,I,M+Z,-3*U/4-.316,z+.03,.108,(U/2+.68)/Math.cos(j),0,0,0,-j),le(_,10835762,I,M+2*Z+.03,-U/2,.129,.129,z+.2,0,r),!t)for(let ue=E+.074;ue<x-.02;ue+=.177){let Me=new Jt(.084,.076,.68,7,1,!0,r,n);te(_,Me,new He(12348231).multiplyScalar(.71+c()*.33),ue,M+.13,.406,r+j,0,0)}L(y,16773091,I+z*.31,M+1.31,-1.77,.681,2.05,.727);for(let ue of s)L(y,16772831,I+z*.31,M+2.52,-1.77+ue*.256,.58,.462,.152);L(h,16763803,I+z*.31,M+2.757,-1.77,.828,.162,.862,.02),L(S,13597011,I+z*.31,M+2.89,-1.77,.899,.139,.945,.011)}function ae(E,x,M,U,I,z,j,Z,ue=6,Me=!1){let be=x-E,he=(x+E)/2,Le=Jn.d-Jn.width/2,Q=Le+Jn.width,{bottom:ve,top:Ce}=Jn;if(!Me)L(U,I,he,M/2-.135,-ue/2-.04,be,M+.27,ue+.066,0,0,0,0,1.79);else{let Ve=l,et=(_t,ct,wt,Lt,Wt,jt)=>L(U,I,(_t+ct)/2,(wt+Lt)/2,(Wt+jt)/2,ct-_t,Lt-wt,jt-Wt,0,0,0,0,1.79);et(E,x,-.27,M,-ue-.073,-2.36),et(E,Le,-.27,M,-2.36,-.007),et(Q,x,-.27,M,-2.36,-.007),et(Le,Q,-.27,ve,-2.36,-.007),et(Le,Q,Ce,M,-2.36,-.007),l=Ve,c(),c()}let Ue=[[Z,1.27,(z===0?1.01:.86)+.195,1.27,.2],[Z,2.425,1.027,.45,.12],[x-.174,M*.5,.068,M*.5,.24],[he,M-.36,be/2,.199,.27]];for(let Ve=0;Ve<(M>9?2:1);Ve++)Ue.push([he,3.713+Ve*3.248,be/2,.105,.16]);let Ie=z===1?.765:1.031;L(A,z===1?16573382:12891550,he,Ie/2-.071,.003,be-.007,Ie+.142,.012,0,0,0,0,.678),L(h,12365465,he,Ie,.021,be,.072,.021);for(let Ve of s){let et=he+Ve*(be/2-.175),_t=(M-.47)/19;for(let ct=0;ct<19;ct++){let wt=ct%2?.421:.315;L(h,new He(z?16768705:15784128).multiplyScalar(.77+c()*.24),et-(ct%2?Ve*.047:0),_t*(ct+.5),.045,wt,_t-.009,.125,.007)}}for(let Ve=0;Ve<(M>9?2:1);Ve++){let et=3.713+Ve*3.248;L(h,15190948,he,et,.059,be,.176,.139),L(h,16772560,he,et-.091,.079,be,.056,.174);let _t=be>7.1?3:2,ct=be/_t;for(let wt=0;wt<_t;wt++){let Lt=E+ct*(wt+.5),Wt=Ve===0&&wt===(Z>=he?_t-1:0);Ue.push([Lt,et+1.42,1.106,.993,.207],[Lt,et+(Wt?.118:.65),Wt?1:.728,.08,Wt?.73:.29],[Lt,et+2.54,.72,.107,.24]),O(Lt,et+(Wt?.24:.752),Wt?1.106:1.005,Wt?2.257:1.617,Wt?2:1,j,Wt||c()<.19)}}fe(Z,z===0?1.008:.858,z);let ye=Z-E>x-Z?E+.481:Z+1.273,Ne=Z-E>x-Z?Z-1.27:x-.477,De=Ne-ye>4.5?2:1;for(let Ve=0;Ve<De;Ve++){let et=ye+(Ne-ye)*(Ve+.5)/De;if(Ue.push([et,1.94,.657,.828,.225],[et,1.025,.709,.079,.32],[et,2.819,.745,.107,.25]),Me)for(let _t=0;_t<47;_t++)c();else O(et,1.135,1.047,1.588,0,j,z===1)}let Oe=Z<he?1:-1;Ae(Z+Oe*1.314,2.438,.173),z!==2&&pe(Z+Oe*1.445,.005,.432,.473);let ke=new fn(be,M,Math.ceil(be*(t?2.5:5)),Math.ceil(M*(t?2.5:5))),at=ke.attributes.position,ft=new Float32Array(at.count*3),Ct=new He(I);if(Me){let{widthSegments:Ve,heightSegments:et}=ke.parameters,_t=Math.round((Le-E)*Ve/be),ct=Math.round((Q-E)*Ve/be),wt=Math.round(et*(1-Ce/M)),Lt=Math.round(et*(1-ve/M)),Wt=[];for(let jt=0;jt<=et;jt++)for(let Xt=0;Xt<=Ve;Xt++){let Kt=jt*(Ve+1)+Xt;(Xt===_t||Xt===ct)&&at.setX(Kt,(Xt===_t?Le:Q)-he),(jt===wt||jt===Lt)&&at.setY(Kt,(jt===wt?Ce:ve)-M/2),!(jt===et||Xt===Ve||Xt>=_t&&Xt<ct&&jt>=wt&&jt<Lt)&&Wt.push(Kt,Kt+Ve+1,Kt+1,Kt+1,Kt+Ve+1,Kt+Ve+2)}ke.setIndex(Wt)}for(let Ve=0;Ve<at.count;Ve++){let et=at.getX(Ve)+he,_t=at.getY(Ve)+M*.5,ct=1-.44*Math.exp(-Math.min(x-et,et-E)*1.7)-.19*Math.exp(-_t*2.2);for(let wt=0;wt<Ue.length;wt++){let[Lt,Wt,jt,Xt,Kt]=Ue[wt],Hn=Math.max(0,Math.abs(Lt-et)-jt),Ee=Math.max(0,Math.abs(Wt-_t)-Xt);Hn>Kt*2.2||Ee>Kt*3||(ct*=1-.52*Math.exp(-Math.sqrt(Hn*Hn+Ee*Ee)*1.92/Kt))}ct*=.952+.045*Math.sin(et*3.143+_t*2.93)+.032*Math.sin(et*22.29+Math.cos(_t*.8)),ct*=1-.126*Math.cos(et*1.55+_t*.65)-.097*Math.cos(1.81*et+.67),ft.set([Ct.r*ct,Ct.g*ct,Ct.b*ct],Ve*3),ke.attributes.uv.setXY(Ve,et/U.unit,_t/U.unit)}ke.setAttribute("color",new an(ft,3)),ke.translate(he,M*.5,-.001).applyMatrix4(d),u.get(U).push(ke),G(E,x,M,ue);let dt=x-.174;le(C,5324075,dt,M/2-.344,.202,.052,.068,M-.58),le(C,3615266,dt,.631,.202,.079,.082,1.296);for(let Ve=.23;Ve<M-.25;Ve+=1.74)le(C,3616037,dt,Ve,.202,.084,.086,.063)}f(-3.55,0,r),ae(-9,-2.104,7.243,m,16564862,1,12705489,-6.983),ae(-2.096,5.626,10.655,y,16773866,0,12165492,.017,6,!0),ae(5.631,12.148,7.574,m,16772302,2,10331317,7.317),f(3.55,0,-r),ae(0,9,10.11,m,16766873,1,8949106,2.031),f(3.55,0,-r),L(y,16772309,-6,.21,-.212,12,.993,.424,0,0,0,0,.53),L(h,11640452,-6,.687,-.212,12,.062,.463);for(let E=0;E<27;E++)L(h,new He(16179900).multiplyScalar(.84+c()*.21),-12*(E+.5)/27,.78,-.211,12/27-.006,.138,.531,.012,(c()-.5)*.022,0,(c()-.5)*.032);for(let E of[-.358,-4.36,-8.48,-11.749])L(y,15847854,E,.398,-.226,.485,1.081,.501,0,0,0,0,.367),L(h,15850423,E,.987,-.226,.595,.121,.603,.009);pe(-.386,1.049,-.205,.464),pe(-4.357,1.049,-.198,.448),se();function J(E,x,M,U,I,z,j){t&&(j=Math.ceil(j*.44));let Z=[],ue=[],Me=[],be=[],he=[];for(let ve=0;ve<j;ve++){let Ce=c(),Ue=E+Ce*I,Ie=z*(.37+.63*c())*(.22+.78*Math.cos(Ce*1.47)),ye=Ue,Ne=x,De=M;for(let Oe=0;Oe<Ie/.061;Oe++){let ke=Oe*.062/Le(),at=ye+.046*(c()-.52)+.032*Math.sin(Ce*2.16+ke*4.1),ft=Ne-.057,Ct=M+U*(-(x>4?Math.min(.229,(x-Ne)*.541):0)+.025+.024*Math.sin(1.7+ve*4+Oe*.27)),dt=new o(ye,Ne,De),Ve=new o(at,ft,Ct),et=dt.clone().lerp(Ve,.5),_t=new Jt(.004,.007,Ve.distanceTo(dt)*1.3,3,1,!0);_t.applyQuaternion(new ln().setFromUnitVectors(new o(0,1,0),Ve.clone().sub(dt).normalize())),te(_,_t,4666400,et.x,et.y,et.z),ye=at,Ne=ft,De=Ct;for(let ct=0;ct<(t?2:4);ct++){let wt=.037+c()*.064,Lt=c()*5.9,Wt=ye+Math.cos(Lt)*wt,jt=Ne+Math.sin(Lt)*wt,Xt=De+U*c()*.071,Kt=c()*1.3-.78,Hn=he.length?Z.length/3:0,Ee=new o(Math.cos(Lt)*.52,Math.sin(Kt),Math.cos(Kt)*U).normalize(),We=new He([4215330,5856547,3097881,5794087,4609831][Math.floor(c()*5)]).multiplyScalar(.34+c()*.73),rt=0;for(let[W,Se,Pe]of[[-.53,0,0],[0,-.62,0],[1.15,0,.299],[0,.65,0],[0,0,.51]]){Z.push(Wt+wt*(Math.cos(Lt)*W-Math.sin(Lt)*Se),jt+wt*(Math.sin(Lt)*W+Math.cos(Lt)*Se),Xt+U*wt*(Pe+Se*Kt)),ue.push(Ee.x,Ee.y,Ee.z),Me.push(W,Se);let Re=[.56,.81,1.11,.92,1.15][rt++];be.push(We.r*Re,We.g*Re,We.b*Re)}for(let W=0;W<4;W++)he.push(Hn+W,Hn+(W+1)%4,Hn+4,Hn+W,Hn+4,Hn+(W+1)%4)}}}function Le(){return .89+.16*c()}let Q=new it;Q.setAttribute("position",new a(Z,3)),Q.setAttribute("normal",new a(ue,3)),Q.setAttribute("uv",new a(Me,2)),Q.setAttribute("color",new a(be,3)),Q.setIndex(he),Q.applyMatrix4(d),u.get(_).push(Q)}J(4.63,5.59,.786,1,-2.46,3.687,18),J(4.61,5.59,-.787,-1,-2.14,3.005,15),f(3.55,0,-r),J(-6.22,.806,.076,1,1.31,.78,9),J(-10.83,.806,.076,1,1.19,.76,7);function B(E,x,M){let U=.858*M,I=.31*M;for(let z=0;z<17;z++){let j=2*n*z/17,Z=I*.362,ue=new He(12818286).multiplyScalar(.69+c()*.39);L(w,ue,E+I*Math.sin(j),U*.277,x+I*Math.cos(j),Z,U*.476,.041,0,0,j,.167),L(w,ue,E+I*Math.sin(j),U*.748,x+I*Math.cos(j),Z,U*.499,.041,0,0,j,-.167)}le(w,8738868,E,U*.5,x,I*.912,I*.92,U*.939,0,0,17);for(let[z,j]of[[.097,.936],[.385,1.067],[.665,1.047],[.922,.925]]){let Z=new Jt(I*j+.026,I*j+.026,U*.061,17,1,!0);te(C,Z,4668466,E,U*z,x)}}f(-3.55,0,r),B(3.926,.467,.903),B(4.681,.453,1.064);for(let E=0;E<2;E++){let x=3.021-E*.19,M=.088+c()*.105;L(w,13803887,x,.452,.243,.201,.979,.047,0,M,.077,-.221)}let K=3.192,q=.52,T=.565;ie(7557430,K,q,T,.483,.041),ie(3288362,K,q,T,.518,.017),le(w,10844238,K,q,T,.113,.128,.228,r),le(C,P,K,q,T+.137,.065,.086,.057,r);for(let E=0;E<8;E++)L(w,13280114,K,q,T,.953,.038,.042,0,n*E/8);function ne(E,x){f(E,x,0),L(y,16772576,0,5.46,0,3.786,17.06,3.786,0,0,0,0,1.6);for(let M of s)for(let U of s)L(h,16771267,M*1.706,9.42,U*1.706,.474,9.27,.474),L(y,14988946,M*1.426,15.399,U*1.426,.835,3.045,.835),L(h,Y,M*1.426,15.8,U*1.426,.959,.202,.959);for(let[M,U,I]of[[10.47,3.998,.197],[13.44,4.116,.221],[13.623,4.27,.162],[13.85,4.002,.349],[17.08,3.99,.201],[17.31,4.267,.295],[17.52,4.46,.127]])L(h,16769459,0,M,0,U,I,U);for(let M=0;M<4;M++){f(E,x,M*r),le(h,16771782,0,11.96,1.937,1.053,1.053,.136,r,0,36),le(_,14667690,0,11.96,2.012,.916,.916,.056,r,0,36);for(let U=0;U<12;U++){let I=n*U/6;L(C,F,.811*Math.cos(I),11.96+.811*Math.sin(I),2.064,.134,.051,.053,0,I)}for(let[U,I]of[[2.277,.707],[-.375,.544]])L(C,F,I*.5*Math.cos(U),11.96+I*.5*Math.sin(U),2.075,I,.064,.065,0,U);for(let U=0;U<15;U++){let I=n*U/15,z=n*(U+1)/15;ge(y,15121056,0,15.901,1.575,1.008,1.008,I,z,.534,17.055),ge(h,16244140,0,15.901,1.575,.971,1.16,I+.002,z-.002,.654)}for(let U of s)L(h,16769203,U*1.337,15.026,1.822,.198,1.689,.221)}L(w,4403231,0,16.473,0,2.803,.221,.218),le(D,6968370,0,15.931,0,.313,.483,1.077),le(D,8478790,0,15.332,0,.47,.681,.246),le(C,F,0,14.978,0,.077,.118,.476);for(let[M,U,I,z]of[[17.874,2.285,3.07,.607],[19.759,.372,2.285,3.164],[21.46,.18,.399,.24]]){let j=new Jt(U,I,z,4);j.rotateY(.7854),te(_,j,5727315,0,M,0)}xe(D,k,0,21.656,0,.199),L(C,F,0,22.161,0,.062,1.072,.062),L(C,F,0,22.391,0,.677,.052,.064,0,0,r)}function re(E,x,M,U=1,I=1.538,z=!1){let j=[9878701,9336929,8627093,11775910][Math.floor(c()*4)];L(h,14866348,E,x,M+.032,U+.243,I+.229,.114),L(V,2498068,E,x,M+.093,U,I,.085),L(h,16771008,E,x-I*.5-.078,M+.128,U+.346,.137,.315),L(h,16701630,E,x+I*.5+.074,M+.105,U+.239,.118,.253);for(let Z of s)L(w,8939858,E,x+I*.171*Z,M+.154,U,.041,.042),L(v,j,E+U*(z?.25:.787)*Z,x,M+.193,U*.469,I,.081);L(w,9528137,E,x,M+.155,.043,I,.045)}let oe=[[-6.559,-12.159,7.574],[6.562,-.012,10.11]];for(let[E,x,M]of oe){f(E,x,n);let U=[-3.015,M-.116,0,3.015,M-.116,0,0,M+1.063,0],I=new it;I.setAttribute("position",new a(U,3)),I.setAttribute("uv",new a([0,0,1.71,0,.852,.343],2)),I.setIndex([0,1,2]),I.computeVertexNormals(),te(m,I,E<0?16772302:16766873,0,0,0,0,0,0,0,!0);for(let z=0;z<(E>0?3:2);z++){let j=M-1.892-z*3.041;for(let Z of s)re(Z*1.287,j,0,.951,1.606,z===0&&Z===-1);L(h,14796194,0,j-1.188,.045,6.017,.168,.164)}re(0,M-.072,0,.508,.611,!0);for(let z of s)L(h,13874586,z*2.788,M*.5,.034,.327,M,.144),L(h,Y,1.536*z,M+.522,.033,3.435,.134,.211,0,-z*.306);L(A,13284771,0,-.109,.019,6.009,1.505,.066),L(y,13283973,0,-2.186,-3,6,4.386,6)}ne(-7.39,4.121);function X(E,x,M,U,I,z=!1,j=!1){f(E,-x,M),L(A,14797228,0,.31,.025,U-.03,.79,.062,0,0,0,0,.476),L(h,14271914,0,.715,.044,U,.078,.124);let Z=Math.max(1,Math.floor(I/3.07)),ue=Math.max(1,Math.floor(U/2.55));for(let Me=0;Me<Z;Me++){let be=I-1.78-3.05*Me;if(be<1.14)break;for(let he=0;he<ue;he++){let Le=U*((he+.5)/ue-.5);re(Le,be,.01,.85,1.26,c()>.5)}Me===0&&!j&&L(h,15519391,0,be-.934,.049,U,.121,.146)}if(z&&re(0,I-.056,.022,.51,.68,!0),!j){for(let Me of s)L(h,14337444,(U/2-.126)*Me,I*.5,.021,.238,I,.098,0,0,0,0,1.4);L(h,15847322,0,I-.2,.07,U+.036,.223,.176)}}for(let[E,x,M]of[[-5.552,6.896,7.243],[1.765,7.718,10.655],[8.889,6.515,7.574]])X(-9.63,E,-r,x,M);X(9.63,-4.5,r,9,10.11),X(-6.55,-9.022,0,6,7.243,!0),X(6.55,-9.022,0,6,10.11,!0),H();function we(E,x,M,U){f(E,x,M),L(C,F,0,3.18,.043,.104,.68,.081),L(C,P,0,3.36,.639,.049,.049,1.309),ie(P,0,3.19,.249,.156,.017,r),xe(D,k,0,3.36,1.301,.048);let I=2.874,z=.817;for(let j of s)L(C,F,0,3.237,z+.284*j,.023,.315,.02);L(w,4664094,0,I,z,.082,.543,.814);for(let j of s)L(D,15187056,0,I+.24*j,z,.091,.016,.744),L(D,15187056,0,I,z+.362*j,.091,.473,.016);for(let j of s){let Z=function(ue,Me,be,he,Le=0,Q=15716505){L(_,Q,j*.053,I+Me,z+ue*j,.019,he,be,0,0,0,j*Le)};if(U===0)for(let ue of s){Z(.119*ue,0,.219,.303,-.163*ue);for(let Me=-2;Me<=2;Me++)Z(.119*ue,Me*.05,.146,.009,-.163*ue,8873794)}else if(U===1){Z(0,-.028,.343,.128),Z(0,.047,.445,.029),Z(0,.09,.296,.032),Z(0,.128,.056,.052);for(let ue of s)Z(.129*ue,-.136,.036,.104,.369*ue)}else if(U===2)Z(0,-.096,.465,.058),Z(-.135,-.014,.083,.126,.211),Z(.126,.035,.123,.241,.59),Z(.006,.01,.154,.059);else{Z(.004,.003,.194,.223),Z(.127,-.147,.302,.021);for(let ue of s)Z(0,ue*.142,.318,.04);for(let ue=-1;ue<=1;ue++)Z(0,.049*ue,.254,.016,-.21,10184531)}}}for(let E of ia){let x=E.nx;we(E.x,-E.d,x*r,E.room)}f(-10,0,r),ae(-20.85,-12.35,7.11,m,15846301,2,8888973,-16.3,5.45),f(10,0,-r),ae(12.68,20.6,9.96,y,15914171,1,12232562,17.5,5.45),X(-15.54,-16.6,-r,8.5,7.11),X(15.54,-16.64,r,7.92,9.96);for(let[E,x,M,U]of[[-12.74,-20.87,-12.33,7.11],[12.74,-20.62,-12.66,9.96]])X(E,x,0,5.47,U,!0),X(E,M,n,5.47,U,!0);function ee(E,x,M){for(let j of s){let Z=E+j*(x*.5-.08);L(w,9067580,Z,2.694,1.61*.5,.064,.064,1.85,0,0,0,.366),L(w,8475188,Z,2.319,.754,.065,.09,1.521,0,0,0,-.084)}L(w,6637106,E,2.382,1.61,x+.155,.081,.078);for(let j=0;j<11;j++){let Z=j%2?14929831:M,ue=x/11,Me=E+(j+.5-11*.5)*ue;L(_,Z,Me,2.787,.83,ue+.001,.029,1.785,0,0,0,.386),L(_,Z,Me,2.346,1.61+.06,ue+.001,.236+.015*Math.sin(j),.03,0,0,0,.09)}}function ce(E,x,M,U){for(let I=0;I<3;I++)L(w,10713166,E,U-.026,x+.191*(I-1),M,.061,.186);for(let I of s){L(w,8409651,E,U-.125,x+.264*I,M,.154,.045);for(let z of s)L(w,7951160,E+z*(M*.5-.09),U*.5,x+.218*I,.072,U,.069)}}f(-10,0,r),ee(-14.01,2.449,8291425),ce(-14,.572,1.67,.764);for(let E=0;E<8;E++)L(w,14592108,-13.95,.801+.071*Math.floor(E/2),.421+.221*(E%2),1.58-c()*.17,.069,.205,0,0,c()*.06);f(10,0,-r),ee(14.782,2.707,11816242),ce(14.74,.6,2.191,.831);let _e=[8863281,14200181,6783360,11099177,12488807,8142122,13282956,12498324,9266491];for(let E=0;E<_e.length;E++){let x=13.81+.23*E,M=.684+.058*Math.sin(E);le(_,_e[E],x,.941,M,.121,.114,.689,r,0,12),le(w,6440498,x,.941,M,.046,.046,.724,r,0,8),E%3===1&&L(_,_e[E],x,.619,M+.365,.216,.773,.029)}H(),f(0,17,0);function me(){le(h,11311750,0,.042,0,1.203,1.234,.1,0,0,20),le(h,14007968,0,.136,0,1.063,1.103,.102,0,0,20),le(C,1578772,0,.488,0,.68,.68,.626,0,0,24);for(let E=0;E<16;E++){let x=E*n/8,M=Math.sin(x),U=Math.cos(x);for(let[I,z,j,Z,ue,Me]of[[.25,.78,.332,.164,.27,12099202],[.55,.767,.302,.502,.16,13941146],[.81,.799,.327,.09,.227,14072471],[.936,.781,.341,.177,.287,15125414]])L(h,new He(Me).multiplyScalar(.81+.23*c()),z*M,I,z*U,j,Z,ue,.012,0,x)}for(let E of s){let x=E*.813;L(C,P,x,1.741,0,.081,1.561,.088);for(let M of[1.052,1.153,2.198,2.418])L(C,6309426,x,M,0,.131,.064,.147);ie(P,x*.745,2.267,0,.205,.022),ie(F,x*.573,2.324,0,.117,.013),ie(P,x*.911,2.637,0,.091,.014),xe(D,10910795,x,2.516,0,.071)}L(C,F,0,2.493,0,1.965,.067,.096),ie(11635292,0,2.276,0,.175,.023),le(C,6902081,0,2.276,0,.164,.164,.1,r,0,18),le(D,k,0,2.276,0,.053,.053,.129,r),le(w,13280375,-.176,1.68,0,.02,.019,1.192),le(w,11372626,.176,1.865,0,.02,.019,.814),ie(F,.176,1.246,0,.211,.013),le(w,8738354,.176,1.058,0,.212,.153,.372,0,0,14),le(C,F,.176,1.247,0,.214,.211,.035,0,0,14),le(C,4996654,.176,.917,0,.178,.171,.035,0,0,14);for(let[E,x]of[[2.6,.106],[2.41,.044]])for(let M=0;M<48;M++){let U=M*n/24;L(h,15916730,E*Math.sin(U),-.009,E*Math.cos(U),.129*E,.034,x,0,0,U)}}me();function N(){f(0,24.53,n),L(y,15386284,0,4.191,-3.14,9.84,8.5,6.313,0,0,0,0,1.88);for(let I of s){for(let Z of[2.288,4.501]){let ue=I*Z;L(h,14203289,ue,4.237,.105,.514,8.318,.226,0,0,0,0,1.74),L(h,15782567,ue,4.083,.237,.388,6.377,.072);for(let[Me,be,he,Le]of[[.174,.734,.374,.36],[.575,.63,.485,.28],[.86,.771,.123,.451],[1.028,.633,.154,.329],[7.151,.624,.077,.339],[7.336,.718,.273,.415],[7.493,.88,.128,.549]])L(h,16179647,ue,Me,.139,be,he,Le,.009)}L(A,12755589,I*3.414,.496,.078,2.912,1.083,.107),L(h,15583389,I*3.414,1.067,.109,2.959,.084,.193);let z=I*3.395,j=4.663;L(V,2630182,z,j-.917,.092,.87,1.835,.043);for(let Z=0;Z<13;Z++){let ue=Z*n/13,Me=ue+n/13;ge(V,2564642,z,j,.092,.002,.445,ue,Me,.044),ge(h,16768687,z,j,.14,.439,.597,ue+.002,Me-.002,.195)}for(let Z of s)L(h,15386790,z+Z*.517,j-.914,.14,.15,1.845,.195);for(let Z=-1;Z<2;Z++)L(C,P,z+Z*.233,j-.77,.153,.024,2.107,.044);for(let Z=0;Z<5;Z++)L(C,P,z,j-.338*Z,.153,.917,.027,.044);L(h,16767660,z,j-1.91,.171,1.343,.155,.346),Ae(z,2.109,.128)}for(let I=0;I<3;I++)L(h,13743509,0,.061+I*.114,.499-I*.115,3.927-.24*I,.138,1.359-.278*I,.024);let E=new lt().copy(d);d.multiply(new lt().makeTranslation(0,.341,.234)),fe(0,1.008,0),d.copy(E);for(let I of s)L(h,16767664,1.401*I,1.981,.154,.248,3.46,.377),L(h,13282699,1.401*I,.568,.165,.431,.515,.481),L(h,Y,1.401*I,3.61,.21,.522,.175,.56),L(h,16373943,.824*I,4.24,.337,1.886,.122,.448,.011,-I*.344);L(h,16768171,0,3.801,.187,3.637,.249,.695),L(h,Y,0,3.959,.219,3.747,.088,.711);let x=5.96;le(V,2629928,0,x,.108,1.02,1.02,.092,r,0,45);for(let I=0;I<24;I++){let z=I*n/12;ge(h,I%2?16438179:16176803,0,x,.153,.935,1.251,z+.005,z+n/12-.005,.244),I%2===0&&L(h,15652526,.537*Math.cos(z),x+.537*Math.sin(z),.18,.855,.073,.076,0,z)}for(let I of[.248,.902,1.226])te(h,new In(I,.051,5,32),Y,0,x,.279);for(let[I,z,j,Z]of[[7.648,9.91,.196,.329],[7.968,9.944,.529,.245],[8.281,10.063,.124,.52],[8.437,10.31,.167,.694]])L(h,15322527,0,I,.131,z,j,Z);for(let I=-16;I<=16;I++)L(h,Y,I*.294,8.128,.318,.128,.161,.172);let M=.372,U=8.47+4.91*Math.tan(M);for(let I=-19;I<=19;I++){let z=(4.973-.252*Math.abs(I))*Math.tan(M);L(m,15185550,.252*I,8.412+z*.5,-3.135,.253,z+.094,6.299)}for(let I of s){let z=8.477+2.35*Math.tan(M);L(S,16700838,I*2.559,z,-3.055,5.583,.224,7.008,0,-I*M),L(h,16768683,I*2.559,z,.428,5.663,.228,.49,0,-I*M),L(h,Y,I*2.559,z+.167,.455,5.715,.134,.664,0,-I*M)}ie(15057554,0,9.185,.101,.341,.063,0,h),le(h,15846037,0,9.185,.127,.299,.299,.122,r),L(C,P,0,U+.613,.189,.071,1.554,.082),L(C,P,0,U+.931,.19,.926,.08,.083);for(let I of s)X(I*4.958,-27.69,I*r,6.26,7.56);X(0,-30.86,0,9.81,8.54)}N(),f(0,24.55,n),ae(4.953,12.547,7.625,m,14196088,1,11384987,6.024,5.91),ee(10.41,3.52,9454635),ce(10.399,.661,2.806,.823);for(let E=-1;E<=1;E++){let x=10.42+E*.866;for(let M of s)L(w,12292963,x,.936,.662+M*.293,.829,.159,.03),L(w,13081451,x+M*.394,.938,.662,.035,.157,.599);for(let M=0;M<26;M++){let U=t?new mi(.085):new ii(.083),I=new He([12271394,14060570,10461770][E+1]).multiplyScalar(.7+c()*.55);te(_,U,I,x+(M%5-2)*.138+c()*.04,.993+c()*.061,.445+.106*Math.floor(M/5))}}X(-12.561,-27.54,-r,5.899,7.625,!0),X(-8.758,-30.54,0,7.561,7.625),f(0,26.98,n),L(y,15913145,-8.936,4.81,-1.806,7.91,9.787,3.63,0,0,0,0,.92),L(m,15120758,-8.936,6.798,.991,7.91,5.819,3.142),f(0,24.47,n),G(-12.913,-4.96,9.716,6.064),f(0,26.98,n);for(let E=0;E<3;E++){let x=-6.44-2.5*E;re(x,5.31,2.584,.875,1.543),re(x,7.934,2.584,.878,1.59,!0),re(x,1.734,.029,.944,1.313,!0);for(let M=0;M<15;M++){let U=M*n/15,I=(M+1)*n/15;ge(y,15781557,x,2.33,2.37,1.142,1.247,U,I,.423,3.997),ge(h,16112827,x,2.33,2.37,1.089,1.273,U+.002,I-.002,.495)}}for(let E=0;E<4;E++){let x=-5.19-2.5*E;L(h,14927779,x,1.169,2.37,.339,2.391,.461,0,0,0,0,.725),L(h,15651242,x,.176,2.37,.522,.391,.564,.015),L(h,Y,x,2.31,2.37,.516,.177,.569),L(w,6833714,x,3.757,1.11,.175,.277,2.233)}for(let E of[3.99,6.677])L(h,14729368,-8.935,E,2.636,7.992,.192,.213);Ae(-11.471,2.722,.029),X(8.937,-30.63,0,7.891,9.728),X(12.917,-28.713,r,3.542,9.73),H();for(let[E,[x,M,U,I,z,j]]of zd.entries()){let Z=(x+M)/2,ue=(U+I)/2,Me=M-x,be=I-U,he=E===4||E===5||E===6,Le=he?n:Z<0?r:-r,Q=he?Me:be,ve=he?be:Me,Ce=[m,y,m,m,m,y],Ue=[15707506,16772304,15128243,14723462,15781269,16044984];f(he?Z:Z<0?M:x,he?-I:-ue,Le),L(Ce[j],Ue[j],0,z/2-.146,-ve*.5,Q-.006,z+.292,ve,0,0,0,0,1.6),L(A,13807238,0,.339,.009,Q,.911,.062,0,0,0,0,.475),L(h,15782057,0,.855,.053,Q,.078,.113);for(let De of s)L(h,13545351,De*(Q*.5-.133),z*.5,.044,.261,z,.125,0,0,0,0,.733);let Ie=E%2?1:-1,ye=-Ie*Q*.223,Ne=[9592896,7357752,6584690,7702393];L(C,2169622,ye,1.176,.071,1.476,2.349,.066);for(let De=0;De<8;De++)L(w,Ne[(j+E)%4],ye-.588+.168*De,1.098,.119,.163,2.154,.052);for(let De of[.321,1.856])L(w,9528132,ye,De,.163,1.348,.149,.048);for(let De of s)L(h,14467484,ye+.788*De,1.154,.114,.176,2.299,.218);L(h,16243899,ye,2.372,.162,1.938,.202,.278),ie(k,ye+.377,1.206,.183,.072,.015,0,D),re(-ye,1.753,.012,.944,1.206,E%2===1);for(let De=z-1.644;De>3.267;De-=2.606){let Oe=Math.max(2,Math.floor(Q/2.422));for(let ke=0;ke<Oe;ke++)re(Q*((ke+.5)/Oe-.5),De,0,.857,1.445,c()>.7)}for(let[De,Oe]of[[z-.341,.124],[z-.077,.387]])L(h,16767398,0,De,-ve/2,Q+Oe,.197,ve+Oe);for(let De of s)L(S,16766649,0,z+.515,-ve*.5+De*(ve*.25+.14),Q+.384,.176,Math.hypot(1.142,ve*.5+.351),0,0,0,De*Math.atan2(1.123,ve*.5+.344));for(let De=-6;De<=6;De++){let Oe=(6.84-Math.abs(De))*.155;L(Ce[j],Ue[j],0,z+Oe*.5-.011,-ve*.5+De*ve/13,Q-.07,Oe+.118,ve/13+.004)}L(y,16242865,-Q*.297,z+.929,-ve*.652,.591,2.097,.563),L(S,16770510,-Q*.297,z+2.013,-ve*.652,.788,.188,.717),he?(X(Z,U,0,Me,z,!1,!0),E!==6&&X(x,ue,-r,be,z,!0,!0),E!==5&&X(M,ue,r,be,z,!0,!0)):(X(Z<0?x:M,ue,-Le,be,z,!1,!0),[1,3,7].includes(E)||X(Z,U,0,Me,z,!0,!0),[0,2,8].includes(E)||X(Z,I,n,Me,z,!0,!0))}function b(E,x,M,U,I){f(E,x,M);let z=Z=>I-.307*Math.sin(n*Z)+.218*Z;for(let Z=0;Z<12;Z++){let ue=U/12,Me=z((Z+1)/12)-z(Z/12);L(w,7623483,(Z+.5)*ue,.5*(z(Z/12)+z((Z+1)/12)),0,Math.hypot(ue,Me)+.004,.016,.016,0,Math.atan2(Me,ue))}let j=.38;for(;j<U-1.05;){let Z=Math.min(U-j-.25,.49+c()*.893),ue=.764+c()*.666,Me=c()*4,be=new fn(Z,ue,14,7),he=be.attributes.position,Le=[];for(let Ue=0;Ue<he.count;Ue++){let Ie=Ue%15/14,ye=Math.floor(Ue/15)/7,Ne=j+Ie*Z,De=.047*Math.cos(28*Ie+ye*1.04)+.026*Math.sin(17*Ie+ye),Oe=.97+1.36*De+.138*Math.sin(7*Ie+Me);ye>.82&&ye<.91&&(Oe*=.68),he.setXYZ(Ue,Ne,z(Ne/U)-ue*ye-.05*Math.sin(n*Ie)+.033*ye*Math.cos(7*Ie+ye),.033*Math.sin(8*Ie)+ye*(De+.115*Math.sin(3*Ie+Me)+.152)),Le.push(Oe,Oe,Oe)}be.computeVertexNormals();let Q=be.clone(),ve=Q.index.array;for(let Ue=0;Ue<ve.length;Ue+=3)[ve[Ue],ve[Ue+1]]=[ve[Ue+1],ve[Ue]];Q.computeVertexNormals();let Ce=[15853517,14468001,10729133,12621691,14209977,15852744][Math.floor(c()*6)];for(let Ue of[be,Q]){te(_,Ue,Ce,0,0,0);let Ie=Ue.attributes.color.array;for(let ye=0;ye<Ie.length;ye++)Ie[ye]*=Le[ye]}for(let Ue of[j+.069,j+Z-.069])L(w,14923907,Ue,z(Ue/U),.01,.033,.117,.039);j+=Z+.129+c()*.143}}b(-13.32,2.49,0,3.865,5.68),b(-13.76,12.541,r,4.511,5.147),b(14.91,8.722,-r,4.12,5.437),f(-10,0,r),J(-14.52,3.917,.878,1,1.56,1.162,9),f(10,0,-r),J(19.76,3.904,.879,1,-1.194,1.412,10),f(0,26.98,n);for(let E=0;E<3;E++)pe(-6.489-E*2.5,4.552,2.79,.299);f(0,24.55,n),J(5.594,3.919,.872,1,1.45,1.574,9),f(-19.94,16.482,0);for(let E=0;E<6;E++)L(w,11765588,.762,.612,.129*(E-2.5),1.931,.074,.123);for(let E of s){for(let x=0;x<4;x++)L(w,10843205,.765,.709+.124*x,E*(.38+.026*x),1.982,.114,.04,0,0,0,E*.164),L(w,11239504,.764+.958*E,.707+.124*x,0,.052,.118,.816+x*.048);for(let x of s)L(w,7492408,.767+.747*x,.871,E*.449,.072,.625,.054,0,0,0,E*.155);L(w,8675400,1.595,.452,E*.256,3.139,.066,.068,0,-.275),ie(8148789,.478,.483,E*.599,.46,.036),ie(2760986,.478,.483,E*.599,.486,.012);for(let x=0;x<6;x++)L(w,13083508,.478,.483,E*.599,.882,.039,.039,0,n*x/6)}le(w,8803378,.478,.483,0,.093,.098,1.341,r),B(.254,-1.098,.912),H();function H(){for(let[E,x]of u){if(!x.length)continue;let M=Gi(x,!1);if(!M)throw Error("Errore nella costruzione del borgo");let U=new tt(M,E);U.receiveShadow=!0,U.castShadow=!t||![_,V,D,R].includes(E),U.name="Borgo \xB7 "+(E.map?.name||"Recanati"),i.add(U);for(let I of x)I.dispose();x.length=0}}}var{sin:Rt,cos:lr,abs:Hi,pow:Hv,PI:hh,max:eo,min:fh,hypot:Vd}=Math,_c=hh*2,Y2=i=>eo(0,fh(1,i)),Pt=(i,e,t)=>{let n=Y2((t-i)/(e-i));return n*n*(3-2*n)},dh=87524,ot=()=>(dh=Math.imul(1664525,dh)+1013904223>>>0)/4294967296,_i=i=>Pt(12,20,i)*(1-Pt(37,47,i))*(2.34*Rt((i-14)*.227)+.52*Rt((i-16)*.38)),to=i=>3.35*Pt(12,46,i)+Pt(13,19,i)*(1-Pt(38,45,i))*.18*Rt(i*.42);function Ir(i,e){let t=Hi(i-_i(e)),n=Pt(11.95,21,e),r=Pt(26,42,Hi(i))+Pt(31,43,-e),s=.083*Rt(.71*i+.25*e)+.085*lr(.56*e-.24*i)+.39*Rt(.236*i+.173*e)+.035*Rt(1.1*i+.71*e)*Rt(.6*e-.56*i),o=.66*Rt(.14*i+.058*e)+.41*lr(.12*e-.096*i),a=Pt(3,22,t)*(.051*eo(t-3,0))*(1+.24*Rt(.13*e+.034*i));return to(e)+n*(Pt(1.38,5.7,t)*s+Pt(6,19,t)*o-a)-Pt(52,70,e)*eo(0,e-52)*.26+r*(1-n)*(.44*Rt(.24*i+.18*e)-.89)-Pt(41,57,Hi(i))*7.7-Pt(37,49,-e)*8.2}var sa=new de(.195,.485,-.95).normalize();function Gd(i,e,t=!1){dh=87524;let n=de,r=He,s=(T,ne=1,re=!1)=>{let oe=e(T+".jpg");return oe.wrapS=oe.wrapT=un,oe.repeat.set(ne,ne),oe.anisotropy=t?1:4,re&&(oe.colorSpace=Pn),oe};function o(T,ne,re=!0,oe=!0){let X=new tt(T,ne);return i.add(X),X.castShadow=re,X.receiveShadow=oe,X}let a=o(new qn(450,t?28:60,t?14:32),new Mn({side:Sn,depthWrite:!1,uniforms:{pan:{value:e("sky.jpg")},sunDir:{value:sa}},vertexShader:`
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
 }`}),!1,!1);a.renderOrder=t?10:-20,a.frustumCulled=!1;let l=new Tr(16767649,5.8);i.add(l,l.target),l.castShadow=!0;let c=l.shadow.camera;Object.assign(c,{left:-14,right:14,bottom:-14,top:14,near:.2,far:75}),c.updateProjectionMatrix(),l.shadow.mapSize.set(2048,2048),l.shadow.normalBias=.014,l.shadow.bias=-22e-5,l.shadow.radius=2.2,i.add(new Vo(15068415,16764589,1.04));let d=new Tr(16769989,.29);d.position.set(-2,.86,1),i.add(d),i.fog=new Lo(13615274,.0052);let u=s("cobblestone_floor_03",1/1.46),f=s("rocky_trail_02",1/3.3),p=s("grass_ground",1/3.2),g={value:new $e},y=t?new yt({map:u,vertexColors:!0}):new cn({roughness:.91,map:u,normalMap:s("cobblestone_floor_03N",1/1.46,!0),normalScale:new $e(.9,.9),vertexColors:!0});y.onBeforeCompile=T=>{Object.assign(T.uniforms,{actor:g,dirt:{value:f},turf:{value:p}}),t||Object.assign(T.uniforms,{nDirt:{value:s("rocky_trail_02N",1,!0)},nTurf:{value:s("grass_groundN",1,!0)}}),T.vertexShader=`attribute vec2 paths; varying vec2 pa;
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
 normal=normalize(tbn*vec3(mn.xy*normalScale,mn.z));`)};let m=new fn(1,1,t?176:308,t?244:420),h=m.attributes.position,w=m.attributes.uv,A=[],v=[];for(let T=0;T<h.count;T++){let ne=h.getX(T)*2,re=h.getY(T)*2,oe=ne*40+ne**9*21,X=12+re*52+re**11*25,we=Hi(oe),ee=Hi(oe-_i(X)),ce=.15*Rt(X*3+.6*oe)+.18*lr(X*1.7+oe)+.07*Rt(9*oe+2.2*X),_e=Pt(.45,1.63,ee+ce)+Pt(48.9,51,X),me=Pt(3.72,5.5,oe)*Pt(0,3,X),N=eo(0,X-11.65,we-23.5,-X-29.3),b=eo(Pt(0,2.65,N+ce),me);X<12&&(_e=fh(1,Pt(.3,3.5,N)+me));let E=1-.44*((1-Pt(7.65,9.2,-X))*(1-Pt(11,13,X))*Pt(2.44,3.56,we)*(1-Pt(3.56,4.34,we)))-.25*Pt(1.48,2.71,we)*(1-Pt(3,4,we))*(1-Pt(.08,1.15,Hi(X-9)))-.33*(1-Pt(.3,1.8,Hi(X-50.6)))*(1-Pt(4,6,we));if(X<14&&we<29)for(let M of ra){let U=eo(0,M[0]-oe,oe-M[1],M[2]-X,X-M[3]);U<1.3&&(E=fh(E,.62+.38*Pt(0,1.3,U)))}for(let[M,U]of[[4.72,6.6],[-4.4,14.7],[4.65,12.8],[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.25,39.6],[5.9,43],[0,48]])E*=.39+.61*Pt(.28,1.74,Vd(oe-M,X-U));let x=E*(.97+.064*Rt(X*1.57+.54*oe)+.055*Rt(.6*X+oe*1.38)+.045*ot());v.push(x,x,x),A.push(_e,b),h.setXYZ(T,oe,Ir(oe,X),-X),w.setXY(T,oe,X)}m.setAttribute("paths",new Xe(A,2)),m.setAttribute("color",new Xe(v,3)),m.computeVertexNormals(),o(m,y,!1),kd(i,e,t);let S=[[-4.4,14.7,9,"oak"],[4.72,6.6,6.9,"olive"],[4.65,12.8,7.4,"cypress"],[5.96,14.19,5.24,"cypress"],[-3.1,21,5.2,"olive"],[5.7,25,8,"oak"],[-6.4,27,6.25,"cypress"],[-7.9,28,8.4,"cypress"],[-8.45,29.4,5.85,"cypress"],[-5.4,32,7.48,"olive"],[1.39,34,5,"olive"],[-3.25,39.6,8.6,"oak"],[5.9,43,6.8,"olive"],[-4.48,49.2,7.25,"cypress"],[-5.78,49.5,5.85,"cypress"],[5.64,53.7,7.16,"oak"]];S.push(...Bd);let C=Od(i,e,t,Ir),D=[...ra,...C.blocks,[-4.95,4.95,50,51.32],[-.81,.81,47.59,48.22]];for(let[T,ne,re,oe]of S){let X=oe==="oak"?.34:oe==="olive"?.25:.19;D.push([T-X,T+X,ne-X,ne+X])}let V=Ud(i,e,S.map(([T,ne,re,oe],X)=>[T,Ir(T,ne)-.075,-ne,re,oe,17+X*47]),t),R=Nd(i,e,0,to(50),-50.68,t),_=t?new yt({map:s("mossy_rock",.67),color:16772563}):new cn({map:s("mossy_rock",.67),normalMap:s("mossy_rockN",.67,!0),color:16772563,roughness:.91}),P=new rn(1.6,.52,.55,18,6,8),F=P.attributes.position;for(let T=0;T<F.count;T++){let ne=new n().fromBufferAttribute(F,T),re=ne.clone().clamp(new n(-.71,-.17,-.19),new n(.71,.17,.19));ne.sub(re).normalize().multiplyScalar(.086+ot()*.007).add(re),F.setXYZ(T,...ne.toArray())}P.computeVertexNormals(),o(P,_).position.set(0,to(48)+.2,-47.91);let Y=t?new mi(1,0):new zo(1,0),k=new qr(Y,_,t?670:2300),te=new pn;for(let T=0;T<k.count;T++){let ne=12.2+ot()*41,re=_i(ne)+(ot()-.5)*8,oe=Hi(re-_i(ne)),X=ot()**2*(oe>2.6?.17:oe>1.1?.058:.021)+.006;te.position.set(re,Ir(re,ne)-X*.12,-ne),te.scale.set(X,X*(.18+.47*ot()),X*(.61+.63*ot())),te.rotation.set(.27*ot(),ot()*_c,ot()*.24),te.updateMatrix(),k.setMatrixAt(T,te.matrix),k.setColorAt(T,new r(.5+ot()*.5,.5+ot()*.38,.42+ot()*.24))}k.receiveShadow=!0,k.castShadow=!t,i.add(k);let L=[],le=[],ie=[],xe=[];function ge(T,ne,re,oe,X,we,ee,ce,_e){let me=L.length/3,N=oe*lr(ce),b=oe*Rt(ce);if(t){L.push(T+N,ne,re+b,T-N,ne,re-b,T+we,ne+X,re+ee),ie.push(me,me+1,me+2),xe.push(0,0,X);for(let H of[.19,.19,1.17])le.push(_e.r*H,_e.g*H,_e.b*H);return}L.push(T+N,ne,re+b,T-N,ne,re-b,T+we*.32+N*.58,ne+X*.64,re+ee*.32+b*.58,T+we*.32-N*.58,ne+X*.64,re+ee*.32-b*.58,T+we,ne+X,re+ee),ie.push(me,me+1,me+2,me+2,me+1,me+3,me+2,me+3,me+4),xe.push(0,0,X*.32,X*.32,X);for(let H of[.17,.17,.64,.67,1.08])le.push(_e.r*H,_e.g*H,_e.b*H)}let Ae=[],se=[];for(let T=0;T<(t?6650:15400);T++){let ne=12.1+ot()*47,re=_i(ne)+(ot()<.5?-1:1)*(.83+ot()**1.7*11.3),oe=Ir(re,ne)-.022,X=Hi(re-_i(ne))+.18*Rt(ne*2.4+re);if(X<.87&&ne<50||ne<12.4&&X<3.9)continue;let we=(.135+.152*Rt(re*.72+Rt(ne*.95))**2+.22*ot())*Pt(.74,1.84,X)*Pt(11.84,14,ne),ee=new r().setHSL(.164+.052*Rt(ne*.43-re*.61)+.026*ot(),.44+.24*ot(),.145+.155*ot());if(ot()<.19&&ee.setHSL(.107+.026*ot(),.51,.305+.153*ot()),ne<49.7&&X<4.7&&ot()<(t?.19:.105)&&we>.13){let _e=ot()<.38,me=we*1.53,N=.093*ot();ge(re,oe,-ne,.006,me,N,0,ot()*_c,ee),(_e?Ae:se).push([re+N,oe+me,-ne])}let ce=t?X>5?2:4:X>5?3:6;for(let _e=0;_e<ce;_e++){let me=_c*ot(),N=.15*ot(),b=lr(me),H=Rt(me);ge(re+N*b,oe,-ne+N*H,(t?2.15:1)*(.003+ot()*.008),we*(.48+.79*ot()),we*(.59*b+.16),we*.54*H,me+1.55+ot(),ee)}}let pe=new it;pe.setAttribute("position",new Xe(L,3)),pe.setAttribute("color",new Xe(le,3)),pe.setAttribute("bend",new Xe(xe,1)),pe.setIndex(ie);let fe={value:0},$=new yt({side:ht,vertexColors:!0});$.onBeforeCompile=T=>{T.uniforms.tick=fe,T.vertexShader=`uniform float tick;attribute float bend;
`+T.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec3 transformed=position;
  transformed.x+=bend*(.095*sin(2.53*tick+position.z*1.6+position.x)+.047*sin(3.65*tick+position.z*2.55));`),T.fragmentShader=T.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)},o(pe,$,!1);for(let[T,ne]of[[Ae,!0],[se,!1]]){let re=new qr(t?new mi(1,0):new ii(1,0),new yt({color:ne?14563612:15911541,emissive:ne?5574912:4205572}),T.length);T.forEach((oe,X)=>{te.position.set(...oe),te.scale.set(...ne?[.039,.019,.035]:[.009,.057,.012]),te.rotation.set(.45*ot(),ot(),.4*ot()-.47),te.updateMatrix(),re.setMatrixAt(X,te.matrix)}),re.receiveShadow=!0,i.add(re)}O();function O(){let T=new fn(1,1,t?84:172,t?84:172),ne=T.attributes.position,re=[];function oe(me,N){let b=Vd(me,N-23);return-7+Pt(36,92,b)*(4.7*Rt(.057*me+.018*N)+4*lr(N*.097+.038*me)+3.8*Rt(N*.054-me*.042)+1.2*Rt(N*.13-me*.115)+b*.045)}for(let me=0;me<ne.count;me++){let N=ne.getX(me)*482,b=ne.getY(me)*482+23,H=oe(N,b);ne.setXYZ(me,N,H,-b);let E=Math.floor((N+b*.24+Rt(b*.046)*6)/14),x=Math.floor((b-N*.09+3*Rt(.1*N))/19),M=Rt(E*374+x*3852),U=new r().setHSL(.138+.054*M,.37+.08*M,.302-.088*M+.032*Rt(N*1.6));re.push(U.r,U.g,U.b)}T.setAttribute("color",new Xe(re,3)),T.computeVertexNormals(),o(T,new yt({vertexColors:!0,side:ht,map:s("grass_ground",19),color:new r(4.6,4.63,4.18)}),!1,!1);let X=new qr(t?new mi(1,0):new ii(1,0),new yt,t?1450:5200);for(let me=0;me<X.count;me++){let N=ot()*_c,b=56+ot()*106,H=lr(N)*b,E=Rt(N)*b+23;E=Math.round((E-H*.09+3*Rt(.1*H))/19)*19+H*.09-3*Rt(.1*H)+ot()*2.5,te.position.set(H,oe(H,E),-E),te.scale.set(1.03+ot()*.92,.54+ot()**2*1.52,.91+ot()*.89),te.rotation.set(.08,ot()*5,.08),te.updateMatrix(),X.setMatrixAt(me,te.matrix),X.setColorAt(me,new r().setHSL(.2+ot()*.08,.34,.135+.072*ot()))}i.add(X);let we=[],ee=[],ce=[],_e=new Oo(1,1,4).rotateY(hh*.25).toNonIndexed();for(let me=0;me<16;me++){let N=me*.39+.093,b=69+ot()*40,H=lr(N)*b,E=Rt(N)*b+23;for(let x=0;x<3;x++){let M=H+6*x,U=E+ot()*6,I=oe(M,U),z=2.45+ot()*1.52,j=4+ot()*1.59;we.push(new rn(j,z+3,3.4).toNonIndexed().translate(M,I+(z-3)*.5,-U));for(let Z of[-1,1]){for(let ue of[-1,0,1])ce.push(new rn(.54,.87,.11).toNonIndexed().translate(M+ue*1.33,I+z-1.12,-U+Z*1.715));for(let ue of[-1,1])ce.push(new rn(.1,.87,.55).toNonIndexed().translate(M+Z*j*.5,I+z-1.12,-U+ue*.83));ce.push(new rn(.87,1.98,.13).toNonIndexed().translate(M,I+z-3.14,-U+Z*1.724))}ee.push(new rn(.43,.9,.48).toNonIndexed().translate(M-.26*j,I+z+.88,-U+.49)),ee.push(_e.clone().scale(j*.78,1.24,2.8).translate(M,I+z+.58,-U))}}o(Gi(ce),new yt({color:2432539}),!1,!1),o(Gi(we),new yt({color:13018752}),!1,!1),o(Gi(ee),new yt({color:8929322}),!1,!1)}let G=[];for(let T=0;T<(t?365:1350);T++)G.push(ot()*21-10,ot()*6,-ot()*63+6);let ae=new it;ae.setAttribute("position",new Xe(G,3));let J=new Yr(ae,new Mn({transparent:!0,blending:Ar,depthWrite:!1,uniforms:{tick:fe},vertexShader:`
 uniform float tick;varying float op;
 void main(){vec3 p=position;float k=position.z+position.x;
 p.y+=.18*sin(k*5.+tick*.81);p.x+=sin(tick*.43+k)*.43;
 p.y+=3.35*smoothstep(12.,46.,-p.z);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;gl_PointSize=clamp(8./-mv.z,1.,4.);
 op=.51*(.5+.5*sin(tick*1.4+k*19.))*(1.-smoothstep(2.,10.,-mv.z));}`,fragmentShader:`
 varying float op;void main(){gl_FragColor=vec4(1.,.834,.48,op*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`}));i.add(J);let B=[],K=new ai({color:2434852,side:ht});for(let T=0;T<6;T++){let ne=new it;ne.setAttribute("position",new Xe([0,0,.05,.25,0,.08,.107,0,-.04,0,0,.05,.107,0,-.04,0,0,-.032,0,0,.05,-.25,0,.08,-.107,0,-.04,0,0,.05,-.107,0,-.04,0,0,-.032],3));let re=o(ne,K,!1,!1);B.push(re)}let q=new n(100,100,100);return{sun:l,blocks:D,doors:ia,update(T,ne,re){C.update?.(T),g.value.set(re.x,-re.z),a.position.copy(ne.position),fe.value=T,V?.(T),R?.(T),B.forEach((oe,X)=>{let we=T*.18+X*.086+.3,ee=19+X*.47;oe.position.set(4+Rt(we)*ee,8.6+X*.49+Rt(we*1.67+X)*1.38,-41-lr(we)*ee),oe.rotation.y=hh*.5-we,oe.rotation.z=.3*Rt(we+.87*X);let ce=oe.geometry.attributes.position;for(let _e=0;_e<12;_e++)ce.setY(_e,Hi(ce.getX(_e))*(.12+.77*Rt(T*15+X)*Pt(-.35,.65,Rt(T*2.31+X))));ce.needsUpdate=!0}),(q.distanceToSquared(re)>3||!l.visible)&&(q.copy(re),l.position.copy(sa).multiplyScalar(39).add(re),l.target.position.copy(re))}}}var vc=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],Ln=[...ia.map(i=>[vc[i.room],i.x+i.nx*1.45,i.d+i.nd*1.45,i]),["Piazza del pozzo",.26,-10.8,null,Math.PI,.05,[.1,-15.7]],["Il gioco della campana",-3.24,-10.65,null,-2.91,.222,[-5,-12.1],59],["Rosa e Agnese sui gradini",-5.9,-21.51,null,-3.015,.15,[-6.3,-23.25],53],["La festa di domenica",6.73,-17.35,null,2.88,.01,[5.8,-22.3],56],["Silvia alla finestra",-1.96,3.04,null,-1.47,-.187,[-5.47,4.52],49],["Porta del borgo",0,8.8],["Il grano maturo",-21,24],["I covoni",-25,39],["La vigna",22,27],["L\u2019oliveto",23,46],["La siepe",0,46.65]],ph=Ln.length-1,Wd=(i,e)=>e>=49.8&&Math.abs(i)<7?"Oltre la siepe":e>43&&Math.abs(i)<7?"La siepe":e>12&&i<-10?e<34?"Il grano maturo":"I covoni":e>12&&i>10?e<36?"La vigna":"L\u2019oliveto":e>34?"L\u2019ermo colle":e>12?Math.abs(i-_i(e))<2?"Il sentiero":"Il prato":Math.abs(i)>26||e<-31?"Ai margini del borgo":i>4&&e>0?"Gli orti":e<-9&&Math.abs(i)<10?"Piazza del pozzo":e<-8||Math.abs(i)>10?"Le vie del borgo":e>7?"Porta del borgo":"Il borgo",Hd=i=>document.getElementById(i);function Xd(i){let e=p=>p[6]||p.slice(1,3),t=Hd("destinations"),n=Hd("plan"),r=n.getContext("2d"),s=p=>215+p*5,o=p=>317-p*5,a=Math.PI*2,l=(p,g,y,m=12,h="#5e563d",w=!0)=>{r.fillStyle=h,r.textAlign="center",r.textBaseline="middle",r.font=(w?"italic ":"")+m+"px "+(w?"Poeta, Georgia":"Voce, sans-serif"),r.fillText(y,s(p),o(g))};function c(p,g,y,m,h,w=1){r.beginPath(),r.arc(s(p),o(g),y,0,a),m&&(r.fillStyle=m,r.fill()),h&&(r.strokeStyle=h,r.lineWidth=w,r.stroke())}function d(p,g,y,m,h){r.fillStyle=h,r.fillRect(s(p),o(g),5*y,-5*m)}function u(p,g,y=1){r.beginPath(),r.lineWidth=y,r.lineJoin=r.lineCap="round",r.strokeStyle=g;for(let[m,h]of p)r.lineTo(s(m),o(h));r.stroke()}function f(p,g,y,m=[]){r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,430,516);let h=r.createRadialGradient(222,224,26,222,224,416);h.addColorStop(0,"#fff2d5"),h.addColorStop(1,"#d9c6a0"),d(-43,-40,86,104,h),r.strokeStyle="#8f734e",r.lineWidth=.7;for(let A of[7,10])r.strokeRect(A,A,430-2*A,516-2*A);r.save(),r.beginPath(),r.rect(12,12,406,492),r.clip();for(let A=-38;A<71;A+=3){let v=[];for(let S=-41;S<43;S++)v.push([S,A+Math.sin(S*.116+.69*A)+1.77*Math.sin(S*.178+A*.1)]);u(v,"#875c2821",.8)}for(let A=0;A<24;A++)u([[-37+A,16],[-33+A,34]],"#bb8c4260",2),u([[12+A,13],[16+A,35]],"#65683775",1.35);for(let A=0;A<5;A++)for(let v=0;v<4;v++){let S=13+5.4*A,C=40+4.1*v+.66*Math.sin(A);c(S,C,5,"#86936196","#616f49a1",.6),c(S-.4,C+.43,2,"#87905f")}for(let[A,v]of[[-25,44],[-30,42],[-20,45],[-26,38]])c(A,v,7,"#b78748a0","#836126");let w=Array.from({length:49},(A,v)=>[_i(v),v]);u(w,"#9d805d",8),u(w,"#f5e4be",6),u([[-4.9,50.7],[4.9,50.7]],"#57633b",6),d(-26,-31,52,43,"#e9d6b0");for(let[A,v,S,C]of ra)(v-A)*(C-S)<.4||(d(A+.24,S-.38,v-A,C-S,"#68462678"),d(A,S,v-A,C-S,"#b08463"),r.lineWidth=.65,r.strokeStyle="#754e37",r.strokeRect(s(A),o(C),5*(v-A),5*(C-S)));m.length&&(r.setLineDash([4,4]),u([[p,g],...m],"#984d2a",2),r.setLineDash([])),l(0,56,"Ermo colle",18),l(-23,51,"Campi",18),l(0,-34,"Recanati",22);for(let A=0;A<Ln.length;A++){let[v,S]=e(Ln[A]);c(v,S,10,A>=5&&A<=8?"#8d4426":"#362d20","#fff0ca",1.4),l(v,S-.06,A+1,11,"#fff0cf",!1)}r.translate(s(p),o(g)),r.rotate(y),r.beginPath(),r.moveTo(0,-14),r.lineTo(8,8),r.lineTo(0,5),r.lineTo(-8,8),r.closePath(),r.fillStyle="#b2391c",r.fill(),r.lineWidth=2,r.strokeStyle="#fff8dc",r.stroke(),r.restore()}for(let p=0;p<Ln.length;p++){let g=document.createElement("button");g.innerHTML="<b>"+(p+1)+"</b>"+Ln[p][0]+"<span>\u2192</span>",p>=5&&p<=8&&(g.className="encounter"),g.onclick=()=>i(p),t.appendChild(g)}return n.onclick=p=>{let g=n.getBoundingClientRect(),y=(p.clientX-g.left)*430/g.width,m=(p.clientY-g.top)*516/g.height,h=Ln.map(e).map(([A,v])=>Math.hypot(y-s(A),m-o(v))),w=Math.min(...h);w<17&&i(h.indexOf(w))},f}var Z2=[-39,39,-36,60],Zd=[-4,4,0,7],as=.305;var oa=(i,e)=>Math.abs(i)<1.27&&e>=45.88&&e<47.54,{min:no,max:ls,ceil:qd,floor:mh,hypot:gh,abs:Yd}=Math;function xh(i,e=Z2){let[t,n,r,s]=e;function o(S,C,D=as){if(S<t+D||S>n-D||C<r+D||C>s-D)return!1;for(let V=0;V<i.length;V++){let R=i[V];if(S>R[0]-D&&S<R[1]+D&&C>R[2]-D&&C<R[3]+D)return!1}return!0}function a(S,C,D,V){let R=ls(1,qd(gh(D,V)/.11));for(let _=0;_<R;_++){let P=S+D/R,F=C+V/R;if(o(P,F)){S=P,C=F;continue}o(P,C)&&(S=P),o(S,F)&&(C=F)}return[S,C]}function l(S,C,D,V,R=as+.032){if(!o(D,V,R))return!1;let _=D-S,P=V-C;for(let F=0;F<i.length;F++){let Y=i[F];if(ls(S,D)<Y[0]-R||no(S,D)>Y[1]+R||ls(C,V)<Y[2]-R||no(C,V)>Y[3]+R)continue;let k=0,te=1;if(_){let L=(Y[0]-R-S)/_,le=(Y[1]+R-S)/_;k=ls(k,no(L,le)),te=no(te,ls(L,le))}if(P){let L=(Y[2]-R-C)/P,le=(Y[3]+R-C)/P;k=ls(k,no(L,le)),te=no(te,ls(L,le))}if(k<te)return!1}return!0}let c,d,u,f,p,g,y=.35,m=S=>t+S%p*y,h=S=>r+mh(S/p)*y;function w(){p=mh((n-t)/y)+1,g=mh((s-r)/y)+1,c=new Uint8Array(p*g),d=new Uint16Array(p*g),u=new Int32Array(p*g),f=new Int32Array(p*g);for(let S=0;S<c.length;S++)c[S]=o(m(S),h(S),as+.099)?1:0}function A(S,C,D,V){if(!o(D,V))return[];if(l(S,C,D,V,as))return[[D,V]];c||w();let R=100,_=-1,P=Math.round((S-t)/y),F=Math.round((C-r)/y);for(let xe=-4;xe<=4;xe++)for(let ge=-4;ge<=4;ge++){let Ae=P+xe+(F+ge)*p;if(!c[Ae])continue;let se=gh(m(Ae)-S,h(Ae)-C);se<R&&l(S,C,m(Ae),h(Ae),as)&&(_=Ae,R=se)}if(_<0)return[];d.fill(0),d[_]=1,u[_]=-1,f[0]=_;let Y=0,k=1,te=-1,L=[1,-1,p,-p,1+p,1-p,-1+p,-1-p];for(;Y<k;){let xe=f[Y++];if(Yd(m(xe)-D)<.6&&Yd(h(xe)-V)<.6&&l(m(xe),h(xe),D,V)){te=xe;break}for(let ge=0;ge<L.length;ge++){let Ae=xe+L[ge];!c[Ae]||d[Ae]||ge>=4&&(!c[xe+(ge<6?1:-1)]||!c[xe+(ge%2===0?p:-p)])||(d[Ae]=d[xe]+1,u[Ae]=xe,f[k++]=Ae)}}if(te<0)return[];let le=[[D,V]];for(let xe=te;xe!==-1;xe=u[xe])le.push([m(xe),h(xe)]);let ie=[];for(let xe=le.length-1;xe>=0;){let ge=0;for(;ge<xe&&!l(S,C,...le[ge],ie.length?as+.078:as);)ge++;ie.push(le[ge]),[S,C]=le[ge],xe=ge-1}return ie}function v(S,C,D,V){let R=gh(D,V),_=qd(R/.085);for(let P=1;P<=_;P++)if(!o(S+D*P/_,C+V*P/_,.14))return(P-1)/_;return 1}return{free:o,slide:a,route:A,cameraReach:v,blocks:i,pointClear:(S,C,D,V)=>l(S,C,D,V,.035)}}var{abs:vi,PI:Pr,max:yc,min:Jd,sin:Dt,cos:An,pow:J2,sqrt:_h,exp:$2,asin:K2}=Math,bc=Pr*2,Bt=(i,e)=>$2(-(i*i)/(e*e)),gn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},sn=(i,e=1)=>new He(i).multiplyScalar(e),io=[[-103,1,71,72,70,0],[-100,16,69,81,56,0],[-96,26,58,87,32,0],[-89,35,47,91,5,0],[-80,43,34,91,-19,0],[-72,50,24,88,-35,0],[-65,54,18,89,-47,0],[-59,57,15,90,-57,0],[-55,59,12,91,-62,0],[-51,61,11,91,-66,0],[-46,62,10,90,-70,0],[-41,64,9,88,-74,0],[-35,65,8,86,-79,0],[-31,66,8,84,-84,3],[-27,67,7,84,-87,14],[-23,68,6,84,-90,20],[-19,69,5,83,-91,20],[-13,70,5,83,-93,15],[-8,70.5,4,82,-93,13],[-4,70,4,82,-94,12],[0,69,4,82,-94,11],[4,68,3,82,-94,10],[9,67,3,83,-95,8],[14,67,3,85,-96,5],[20,67,3,87,-97,3],[26,68,3,88,-97,1],[36,69,3,88,-97,0],[47,70,3,87,-96,0],[59,70,2,83,-93,0],[71,68,1,78,-88,0],[82,64,0,71,-80,0],[92,57,-1,62,-71,0],[101,48,-2,49,-58,0],[108,37,-3,36,-47,0],[113,24,-4,23,-32,0],[116,12,-4,9,-18,0],[117,.1,-4,-4,-4,0]];function $d(i){let e=0;for(;e<io.length-2&&io[e+1][0]<i;)e++;let t=io[e],n=io[e+1],r=(i-t[0])/(n[0]-t[0]);return t.map((s,o)=>s+r*(n[o]-s))}function j2(){let i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(d,u,f,p=!1){let g=i.length/3;for(let y=0;y<=u;y++)for(let m=0;m<=d;m++){let[h,w,A,v,S=0,C=0,D,V,R]=f(m/d,y/u,m,y);i.push(.001*h,.001*w,.001*A),t.push(S||.024,C||.016),e.push(v.r,v.g,v.b);for(let[_,P]of[[r,D],[s,V],[o,R]])P?_.push(.001*P[0],.001*P[1],.001*P[2]):_.push(0,0,0);if(m<d&&y<u){let _=g+y*(d+1)+m,P=_+1,F=_+d+1,Y=F+1;p?n.push(_,F,P,P,F,Y):n.push(_,P,F,P,Y,F)}}}function l(d,u,f,p,g,y,m,h=10,w=7,A=0,v=0,S=!1){a(h,w,(C,D)=>{let V=bc*(C-.5),R=Pr*(D-.5),_=p*An(R)*Dt(V),P=g*Dt(R),F=y*An(R)*An(V),Y=P*An(A)+_*Dt(A),k=_*An(A)-P*Dt(A);return[d+k*An(v)+F*Dt(v),u+Y,f+F*An(v)-k*Dt(v),sn(m,.72+.26*D+.04*Dt(V*5)),S?.1+.72*C:0,S?.075+.37*D:0]})}function c(d){let u=new it,f=(y,m=3)=>new Xe(y,m);u.setAttribute("position",f(i)),u.setAttribute("color",f(e)),u.setAttribute("uv",f(t,2)),u.setIndex(n),u.computeVertexNormals(),u.morphAttributes.position=[f(r),f(s),f(o)],u.morphTargetsRelative=!0;let p=new yt({vertexColors:!0,map:d,side:ht});p.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=outgoingLight*.71+diffuseColor.rgb*vec3(.29,.26,.24);
#include <opaque_fragment>`)};let g=new tt(u,p);return g.castShadow=g.receiveShadow=!0,g}return{grid:a,ball:l,finish:c}}function Q2(i,e,t,n,r,s,o){if(typeof document>"u")return null;let a=document.createElement("canvas"),l=a.getContext("2d");a.width=384,a.height=768,l.fillStyle="white",l.fillRect(0,0,a.width,a.height),l.save(),l.beginPath(),l.rect(0,0,384,384),l.clip(),l.translate(192,190.5),l.scale(2.1,-1.5);function c(y,m,h,w,A,v=1,S=0){l.save(),l.translate(y,m),l.rotate(S),l.scale(h,w);let C=l.createRadialGradient(0,0,0,0,0,1);C.addColorStop(0,A),C.addColorStop(1,A+"00"),l.fillStyle=C,l.globalAlpha=v,l.fillRect(-1,-1,2,2),l.restore()}function d(y,m,h,w,A,v,S,C,D){l.beginPath(),l.moveTo(y,m),l.quadraticCurveTo(h,w,A,v),l.lineWidth=S,l.globalAlpha=D,l.strokeStyle=C,l.stroke(),l.globalAlpha=1}l.lineCap="round";let u="#602d24",f="#7a463a",p=r&&i%2===1;for(let y of[-1,1]){l.save(),l.scale(y,1),c(67,-28,18,57,"#a46045",.19),c(12,-10,7,28,u,.35,.29),c(s,-1,30,26,u,.37),c(s,-9,24,7,"#723d4a",t?.45:.31,.08),c(s,7.8,24,7,f,.45),c(44,-24,24,20,"#ef4e53",n?.48:.31),c(49,-51,20,19,u,t?.24:.12),c(s-14,0,4,4,"#984637",.65),d(s-14,3,s-3,16,s+17,5,.9,u,.44),d(s-9,-6,s+4,-13,s+15,-3,.74,u,.26);let m=(t?19:r?13:17)+2*y*Dt(i);for(let h=0;h<68;h++){let w=e(),A=m+4.4*Dt(Pr*w)-3*w*w+e()*(r?6:t?3:4);d(s-18+37*w,A-1,s-16+38*w,A+2,s-14+38*w,A+3-w*7,r?1.27:.98,o,t?.34:.56)}c(s,18,24,6,o,.32),d(4,-30,10,-23,14,-29,1.8,u,.79),c(10,-27,6.8,3.8,"#35161b",.98,.14),c(14,-28,5,4,u,.67),d(16,-30,22,-23,14,-18,.9,u,.58),d(18,-29,27,-37,29,-56,t?1.75:1,u,t?.44:.18),c(22,-51,6,6,u,.38),d(2,-32,5,-37,4,-43,.9,u,.23),p&&c(23,-72,46,36,"#654734",.24);for(let h=0;h<32;h++)c(15+e()*39,-31+e()*18,.53+e(),1.1,"#853b29",.15+e()*.37);if(t){c(27,-43,6,22,"#774838",.36,.45),c(19,-61,18,13,u,.19);for(let h=0;h<4;h++)d(s+11,1-h*1.7,s+18,2-h*3.1,s+25,6-h*5.7,.76,u,.51);for(let h=0;h<3;h++)d(s-11,-8-h*2.7,s+3,-16-h*3,s+18,-8-h*1.8,.74,u,.35);for(let h=0;h<5;h++)d(4+h*4,-47,3+h*4,-43,3+h*4,-40,.69,u,.34);d(23,-50,21,-56,24,-63,1.14,u,.35);for(let h=0;h<25;h++)c(35+e()*29,-41+e()*77,1.1+e(),1.1+e()*1.5,"#803519",.35)}l.restore()}for(let y=0;y<(t?5:r?2:0);y++)d(-40,31+5*y,-1,34+5*y+2*Dt(y),39,33+5*y,.8,u,t?.33:.15);c(0,-29,20,6,"#7f4331",.53),c(0,-37,3,9,"#86443e",.27),c(0,-19,9,10,"#ee6d59",.32),c(0,-63,20,6,u,.34),c(0,-51,28,12,"#b52e37",.27),c(0,-91,52,10,u,.34);for(let y=0;y<1650;y++){let m=e()*130-65,h=e()*152-90;l.fillStyle=p&&h<-47&&vi(h+52)>7*yc(0,1-vi(m*.045))?"#39292634":"#80442316",l.fillRect(m,h,.23+e()*.55,.6)}l.restore(),l.beginPath(),l.rect(0,384,384,384),l.clip(),l.fillStyle="#dededf",l.fillRect(0,384,384,384);for(let y=0;y<870;y++){let m=e()*395-4,h=390+e()*53,w=2+5*e(),A=e()*4;l.strokeStyle=["#ffffff6c","#1d121430","#361d144d","#2d1f2325","#ffffff8e"][y%5],l.lineWidth=.25+e()*1.5,l.beginPath();for(let v=0;v<11;v++)l.lineTo(m+w*Dt(.84*v+A)+14*Dt(.02*m+1.6+v*.4),h-75+40*v);l.stroke()}l.fillStyle="white",l.fillRect(0,740,26,28);let g=new Rn(a);return g.colorSpace=Ht,g.anisotropy=1,g}function Kd(i={},e=!1){let t=i.kind||"silvia",n=i.id||4,r=t==="elder",s=t==="man",o=t==="boy",a=t==="girl",l=o||a,c=!o&&!s,d=n*2153+39,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,f=sn(i.skin??(r?14461833:s?13011562:15448729)),p=sn(i.hair??(r?n===5?11972263:9011059:l&&n===2?9197355:n===8?7488289:n===1?6964780:n===7?6175267:4532768)),g=l?28.7+n*.43:r?n===5?30.6:28.2:29+u()*2,y=(s?1.064:l?1.061:r&&n===5?1.03:.999)+.066*(u()-.5),m=s?n===7?.98:1.12:r?n===5?.96:1.13:l?.61+.075*(n-1):.84+u()*.13,h=l?n===1?.96:.92:r?n===5?1:.92:s?1.04:.979,w=-51+(l?6:r?n===5?1:-1:s?-2:1),A=(l?20:s?24:r&&n===5?23:21)+u(),{grid:v,ball:S,finish:C}=j2();function D($,O,G=!1){let[ae,J,B,K,q,T]=O,ne=An($),re=Dt($),oe=vi($),we=y*J*(1+(h-1)*gn(-20,-76,ae))*re,ee=vi(we),ce=ne>0?B+(K-B)*J2(ne,.81):B+(B-q)*ne;if(ce-=(l?7:4)*gn(-56,-90,ae),ne>0&&!G){let _e=Bt(ae+23,9);ce+=gn(0,.41,ne)*((T+1.9*_e)*m*Bt(ee,8.2+_e*2.7)+Bt(ee-12.5,5.9)*Bt(ae+23,6)*6.8*m-8.13*Bt(ee-g,17)*Bt(ae,13)+3.6*Bt(ee-g,12)*Bt(ae,5.4)+(s?6:3.3)*Bt(ee-g,22)*Bt(ae-19,10)+5.9*Bt(ee-44,18)*Bt(ae,16)+8.1*Bt(ee-39,22)*Bt(ae+20,17)-4.8*Bt(ee-38,17)*Bt(ae+49,22)+(l?7:r?n===5?1:-5:1)*Bt(ee-39,26)*Bt(ae+42,30)-2.7*Bt(ee-24,6.6)*Bt(ae-w,10)+2.6*Bt(ee-44,23)*Bt(ae+70,17)+3.7*Bt(ee-43,17)*Bt(ae-46,22)-2*Bt(ee-(15-.29*(ae+27)),4.6)*Bt(ae+48,20))}return[we,ae,ce]}function V($,O){let G=$d(O);return D(K2(yc(-.999,Jd(.999,$/(G[1]*y*(1+(h-1)*gn(-20,-76,O)))))),G)[2]}let R=e?6:7,_=e?12:14,P=$=>{let O=vi($);return Math.sign($)*(O<=_?O*.99/_:.99+(Pr-.99)*(O-_)/R)};v((_+R)*2,io.length-1,($,O,G,ae)=>{let J=P(G-_-R),[B,K,q]=D(J,io[ae]),T=.99-.35*gn(.96,1.9,vi(J))-.12*gn(-76,-103,K),ne=gn(-44,-72,K),re=[B,K,q,sn(f,T)];return re.push((192+B*2.1)/384,vi(J)>1.65?.99:1-(190.5-K*1.5)/768,null,[0,-ne*7,-ne*4],[0,2.4*Bt(vi(B)-32,20)*Bt(K+33,13),0]),re});let F=sn(r?11891303:s?11625811:13591640).lerp(f,.15);v(14,8,($,O,G,ae)=>{let J=2*$-1,B=1-J*J,K=_h(yc(0,B)),q=vi(J),T=Bt(q-.25,.2),ne=J*A,re=r?4:l?5:6,oe=w+1.7*J*J+1.24*Bt(J,.22),X=[-re*1.34,-re*.78,-1.55,-1.11,-.15,-.11,.84,re*.72+T*2,re*.85+T*2],we=[1.54,3.54,3.24,2.5,2.53,2.63,3.25,4.2,1.56],ce=[sn(F,.86),sn(F,1.12),sn(F,.74),sn(3610393),sn(3150356),sn(15851455,.71),sn(F,.63),sn(F,.88),sn(F,.91)][ae].lerp(f,.45*gn(.66,1,q)),_e=oe+X[ae]*K,me=V(ne,_e)+1.2+we[ae]*K,N=[-13,-13,-13,-13,-2.31,.84,1.2,1,.62][ae]*K,b=5.8*q*q+(l?1.2:1);return[ne,_e,me,ce,0,0,null,[-ne*(t==="silvia"?.22:.1),N,ae<4?-1.35*K:0],[ne*.084,b,-1.2*q]]});let Y=sn([5059360,6832177,7694152,4478802,3814448][n%5]);for(let $ of[-1,1]){let O=l?14.1:14.8,G=r?n===5?4.68:4.15:l?6.2:s?5.26:5.85;v(18,7,(ae,J,B,K)=>{let q=2*ae-1,T=Math.max(0,1-q*q)**.72,ne=q*O,re=$*(g+ne),oe=-G*.76*T+.77*q,X=G*T+.77*q,ee=[oe-1.6*T,oe-.36*T,oe,oe+(X-oe)*.25,oe+(X-oe)*.59,X,X+1.36*T,X+3.86*T][K],ce=V(re,ee)+1.29+T*[.68,1.86,2.5,3.38,3.5,3.25,3,1][K],_e=_h((ne+1)**2+ee*ee),me=sn(14337713).lerp(Y,1-gn(5.6,6.83,_e));me.lerp(sn(2102290),1-gn(2.9,4.32,_e)),(K===0||K===7)&&(me=sn(f,.87)),K===1&&(me=sn(f,.55)),(K===5||K===6)&&(me=sn(3152915,.64)),K===4&&vi(ne*$+2)<.83&&(me=sn(13621200,.58));let N=K>5?ee-X:0,b=oe+N;return[re,ee,ce,me,0,0,[0,K?b-ee:0,K===7?2.54:-.56*T]]},$<0),S($*y*69,-5,-3,10,26+(r?4:0),16,f,10,8,-.16*$,.14*$),S($*y*76,-5,2,4,15,9,sn(f,.63),7,5),S($*y*78,-9,6,3,7,5,sn(f,.43),6,4),S($*y*77,-12,10,3.8,5.6,4,f,6,4),S($*y*75,-17,8,4,7,5,f,6,5),c&&!l&&S($*y*75,-30,6,2.25,3.6,2.75,14134889,6,5)}let k=r?8:o?17:s?14:13,te=r?.1:o?.53:s?-.39:a?-.02:t==="silvia"?-.1:.31;function L($){let O=vi($);return(r?n===5?63:75:o?n===1?52:61:s?66:62)-3*Bt($-te,.14)-19*gn(.42,.98,O)-20*gn(.8,1.3,O)-78*gn(1.47,2.04,O)-8*Bt(O-1.07,.15)+2.7*Dt($*7+n)+2.3*An($*13)}function le($,O){let G=117+(L($)-117)*An(Pr*.5*O),[ae,,J]=D($,$d(G),!0),B=$*18+1.6*Dt($*4+O*5+n)+O*(o?12:5),K=.71+.13*An(B)+.08*Dt(B*2.7),q=k*(1-.5*Bt($-te,.055))*(1+.19*Dt(B)+.08*Dt(4*B))*gn(1,.77,O)+k*gn(.77,1,O),T=.42+.59*gn(0,.14,O),ne=An(O*Pr*.5),re=q*T*ne;return[ae+Dt($)*re,G+q*T*Dt(O*Pr*.5)-6*O**10,J+re*An($),sn(p,K*(.8+.49*O)),.09+.84*($/bc+.5),.05+.43*O]}v(e?32:44,e?9:11,($,O)=>le(bc*($-.5),O));function ie($,O){v(e?5:6,$,(ae,J)=>{let[B,K,q,T,ne,re]=O(J),oe=ae*bc;return[B+Dt(oe)*T,K,q+An(oe)*ne,sn(p,(re||1)*(.76+.18*Dt(3*oe+J*8)+.22*J)),.1+.72*ae,.075+.37*J]})}for(let $ of[-1,1]){let O=s?18:r?0:o?4:t==="silvia"?24:10;t==="silvia"&&ie(17,G=>[$*(70+5*Dt(14*G)+4*An(19*G)-12*G**5),-31+87*G,31+5*An(14*G)+8*G,1.8+3*G,2+2*G,1.38]),ie(9,G=>[$*(70*y+2+6*Dt(3*G)-19*G**5),6-O+G*(66+O),25+(o?3:7)*Dt(8*G+n+$)+6*G,(2+8*G+1.6*Dt(G*Pr*6))*gn(1,.74,G),(3+G*14)*gn(1,.74,G),1]),r||ie(8,G=>[$*(62*y+6*Dt(3*G)-14*G**4),23-O+G*69,42+7*An(G*5+$)-4*G,(1.2+G*10)*gn(1,.74,G),(1.5+G*11)*gn(1,.74,G),1.21])}if(c)if(a)for(let $ of[-1,1]){for(let O of[-1,1])ie(12,G=>[$*(52+17*G+O*6*Dt(G*16)),-85+116*G,-44-12*Dt(2.6*G)+O*3*An(16*G),7+3*G,7+2*G,.93]);S(55*$,-70,-46,14,5,14,i.accent??9780269,8,4)}else{let $=r?12:t==="silvia"?35:57;S(0,$,-90,49,39,39,p,14,9,0,0,!0);for(let O=0;O<3;O++)S(0,$-19+O*17,-91,40+11*Dt(O*1.4),16,39,p,8,5,.31*Dt(O*.73),0,!0)}else for(let $=0;$<6;$++){let O=-.98+$*.37,G=O<te?1:-1,ae=o?7+10*u():3+5*u(),J=.9+u()*.5;ie(8,B=>{let K=O+G*(.25*B+.12*Dt(6.2*B+n)),[q,T,ne]=le(K,.04+B*.49),re=12*_h(4*B*(1-B)),oe=4+3*Dt(6*B+n+$);return[q-oe*Dt(K),T-ae*(1-B),ne-oe*An(K),re*1.45,re,J]})}let xe=C(Q2(n,u,r,l,s,g,r?"#594638":"#2e170e"));xe.position.set(0,.109,.016),l&&(xe.scale.y=n===1?.944:.967),r&&n===5&&(xe.scale.y=.975);let ge=new Ft;ge.add(xe);let Ae=xe.morphTargetInfluences,se=3.82+n%5*.49,pe=$=>yc(0,Jd(1,$));function fe($,O={}){let G=($+.369*n)%se;Ae[0]=pe(O.blink??gn(.104,.025,vi(G-.26))),Ae[1]=pe(O.talk||0),Ae[2]=pe(O.smile??(l?.55:r?.24:.2))}return fe(0),{root:ge,pose:fe}}var{sin:ut,cos:mt,min:Sc,max:Xi,PI:qi,sqrt:ex,abs:la,pow:Mc}=Math,cr=2*qi,aa=[-1,1],ro=(i,e=0,t=1)=>Xi(e,Sc(i,t)),ur=i=>{let e=ro(i);return(3-2*e)*e*e},Dn=(i,e,t)=>i+(e-i)*t,cs=(...i)=>new de(...i),ri=i=>new He(i),Wi;function tx(){if(Wi)return Wi;let i=128,e=new Uint8Array(4*i*i),t=942;for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=4*(n*i+r),a=227+((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5)*36+11*mt(r*qi*.5)*mt(n*qi*.5)+5*ut((r+3*n)*cr/i)+4*mt(8*(r-2*n)*cr/i);e[s]=e[s+1]=e[s+2]=ro(a,115,255),e[s+3]=255}return Wi=new ir(e,i,i,Yn),Wi.wrapS=Wi.wrapT=un,Wi.magFilter=Xn,Wi.minFilter=ki,Wi.generateMipmaps=!0,Wi.needsUpdate=!0,Wi}function nx(){let i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[],l=[];function c(y,m,h,w,A){let v=a.length,S=new zs;return a.push(S),l.push(cs(m,h,w)),S.position.copy(l[v]),S.name=A,y!==null&&(S.position.sub(l[y]),a[y].add(S)),v}function d(y,m,h,w,A,v=!1,S=1,C=1){let D=i.length/3,V=typeof m=="function"?null:ri(m);for(let R=0;R<=w;R++){let _=R/w;for(let P=0;P<=h;P++){let F=P/h,Y=i.length/3,[k,te,L,le=1]=A(F,_,P,R),ie=V||ri(m(F,_,P,R));if(i.push(k,te,L),t.push(S*F,C*_),e.push(ie.r*le,ie.g*le,ie.b*le),typeof y=="function"){let[xe,ge,Ae]=y(k,te,L,F,_);r.push(xe,ge,0,0),s.push(1-Ae,Ae,0,0)}else r.push(y,0,0,0),s.push(1,0,0,0);P&&R&&n.push(Y-h-2,Y-h-1,Y,Y-h-2,Y,Y-1)}v&&o.push(D+R*(h+1),D+R*(h+1)+h)}}function u(y,m,h,w,A,v,S,C,D=1,V=10,R=6,_=0){d(y,m,V,R,(P,F)=>{let Y=cr*P,k=(F-.5)*qi,te=v*ut(Y)*mt(k),L=S*ut(k);return[h+te*mt(_)-L*ut(_),w+L*mt(_)+te*ut(_),A+C*mt(Y)*mt(k),D*(.863+.15*F)]},!0)}function f(y,m,h,w,A,v=1){d(y,m,w,h.length-1,(S,C,D,V)=>{let[R,_,P,F=0,Y=0]=h[V],k=S*cr;return A?A(k,R,_,P,Y,F,C,V):[Y+_*ut(k),R,F+P*mt(k)]},!0,v,v)}function p(y,m,h,w,A=1,v=5){let S=h.map(D=>cs(...D)),C=[];for(let D=0;D<S.length;D++){let V=S[Sc(S.length-1,D+1)].clone().sub(S[Xi(0,D-1)]).normalize(),R=(D?C[D-1][1].clone():la(V.z)<.86?cs(0,0,1):cs(0,1,0)).cross(V).normalize();C.push([R,V.clone().cross(R)])}d(y,m,v,S.length-1,(D,V,R,_)=>{let P=w*ut(cr*D),F=w*mt(cr*D),[Y,k]=C[_],te=S[_];return[te.x+P*Y.x+F*k.x,te.y+P*Y.y+F*k.y,te.z+P*Y.z+F*k.z,A*(.8+.2*mt(cr*D))]},!0)}function g(){let y=new it;y.setIndex(n);for(let[A,v,S]of[["position",i,3],["uv",t,2],["color",e,3],["skinWeight",s,4]])y.setAttribute(A,new Xe(v,S));y.setAttribute("skinIndex",new Xr(r,4)),y.computeVertexNormals();let m=y.getAttribute("normal");for(let A=0;A<o.length;A+=2){let v=o[A],S=o[A+1],C=cs().fromBufferAttribute(m,v).add(cs().fromBufferAttribute(m,S)).normalize();m.setXYZ(v,C.x,C.y,C.z),m.setXYZ(S,C.x,C.y,C.z)}let h=new yt({vertexColors:!0,map:tx(),side:ht}),w=new Do(y,h);return w.add(a[0]),w.bind(new Uo(a)),w.castShadow=!0,w.receiveShadow=!0,w.boundingSphere=new ni(cs(0,.84,0),1.53),w}return{bones:a,bone:c,ball:u,loft:f,sheet:d,cord:p,mesh:g}}function ix(i,e,t,n,r,s,o,a,l,c){let{loft:d,ball:u,cord:f}=i,p=a?8:12;d(e,n,[[-.093,.011,.029],[-.086,.017,.036],[-.067,.021,.039],[-.036,.022,.031],[-.016,.021,.026],[.014,.025,.031]].map(([g,y,m])=>[s+g,y*l,m*l,o,r]),p,(g,y,m,h,w,A,v)=>[w+m*ut(g),y,A+h*mt(g),.77+.2*ut(g)*t+.1*ut(v*qi)]);for(let g=0;g<4;g++){let y=s-.075-g*.003,m=[.057,.069,.073,.064][g],h=(g?.0085:.0075)*l,w=o+(-.027+g*.0178)*l;if(c){let A=g>0?.006:.002;f(e,n,[[r,s-.075,w],[r,s-.093-A,w],[r-t*.015,s-.106-A,w],[r-t*.037,s-.099-A,w],[r-t*.047,s-.076-A,w],[r-t*.04,s-.062,w]],h*1.12,1,p),u(e,n,r-t*.04,s-.062,w,h,h,h,1,p,4)}else d(e,n,[[-1,.1,-.027],[-.94,.76,-.022],[-.73,.88,-.012],[-.43,1.055,-.004],[0,1.08,.002]].map(([A,v,S])=>[y+A*m,h*v,h*v,w+A*.003,r+S*t]),a?5:7,(A,v,S,C,D,V,R)=>[D+S*ut(A),v,V+C*mt(A),.87+.16*t*ut(A)+.11*ut(R*qi)]);a||(u(e,n,r+t*.014,y-.006,w,.005,.008,.008,1.08,7,3),f(e,n,[[r+t*.021,s-.039,o+.55*(w-o)],[r+t*.018,s-.067,w],[r+t*.015,y,w]],.00135,.96,4))}c?f(e,n,[[r,s-.03,o+.021],[r-t*.018,s-.038,o+.039],[r-t*.044,s-.05,o+.036],[r-t*.052,s-.075,o+.022]],.013,1,p):d(e,n,[[-.106,.003,.04,-.026],[-.098,.009,.043,-.021],[-.076,.012,.042,-.011],[-.06,.013,.034,-.006],[-.05,.014,.026,-.003],[-.032,.008,.013,0]].map(([g,y,m,h])=>[s+g,y,y,o+m*l,r+h*t]),p)}function rx(i,e,t,n,r,s,o){let{loft:a,cord:l}=i,c=o?12:18,d=(u,f,p,g,y,m,h)=>[y+p*ut(u)*(1+.17*mt(u)),f+.006*Xi(0,mt(u))**4*Sc(1,p*50),m+g*Math.sign(mt(u))*Mc(la(mt(u)),.85),.6+.47*h];if(a(e,2301471,[[0,0,0,r+.054,t],[0,.039,.127,r+.054,t],[.012,.045,.138,r+.058,t],[.025,.046,.138,r+.057,t]],c,d),a(e,s,[[.019,.046,.135,r+.056,t],[.047,.046,.123,r+.057,t],[.059,.043,.114,r+.048,t],[.084,.038,.073,r+.015,t],[.102,.035,.044,r,t],[.125,.029,.037,r,t]],c,d),!o)for(let u=0;u<4;u++){let f=.067+.009*u,p=r+.14-.02*u;l(e,4995368,[[t-.026,f-.004,p-.011],[t,f,p],[t+.026,f+.004,p-.013]],.0022,1.2,5)}}var jd={boy:[7557432,4733489,12163178],girl:[10175795,6124421,13481873],elder:[4603196,4999491,9864314],woman:[3367788,9584435,15192743],silvia:[4283502,7617589,14136962],man:[5265730,5785144,12092489]};function vh(i,e,t,n){return(r,s)=>[i,e,ur(.5+(t-s)/n)]}function so(i={},e=!1){let t=i.kind||"man",n=i.id||1,r=t==="boy",s=t==="girl",o=r||s,a=t==="elder",l=t==="silvia",c=!(r||t==="man"),d=jd[t]||jd.man,u=i.coat??d[0],f=i.skirt??d[1],p=i.accent??d[2],g=i.skin??[14131587,13801844,14856079,13471847,15777184,12880232,13999479,13669744,15251608][n%9],y=a?14732975:16773335,m=o?5454381:3549990,h=11372103,w={kind:t,id:n,boy:r,girl:s,f:c,elder:a,silvia:l,child:o,coat:u,skirt:f,accent:p,skin:g,white:y,leather:m,bronze:h,lite:e},A=new Ft;A.name="Borgo \xB7 "+t+" "+n;let v=(i.height??(o?1.2:1.7))/1.7;A.scale.setScalar(v);let S=nx(),{bone:C,bones:D,loft:V,ball:R,cord:_,sheet:P}=S,F=.867,Y=.08,k=.476,te=o?1.3465:1.3685,L=c?.176:.184,le=te-.289,ie=le-.255,xe=C(null,0,F,0,"Anca"),ge=C(xe,0,F,0,"Busto"),Ae=o?1.279:a?1.163:1.101,se=1.7-.238*Ae,pe=C(ge,0,se,.029,"Collo"),fe=Kd({...i,skin:g},e);fe.root.scale.multiplyScalar(Ae),D[pe].add(fe.root);let $=[],O=.46/v+.084;for(let B of aa){let K=B*L,q=B*.077,T=B>0?"L":"R",ne=C(xe,q,F,0,"Coscia "+T),re=C(ne,q,k,0,"Gamba "+T),oe=C(re,q,Y,0,"Piede "+T),X=C(ge,K,te,.009,"Braccio "+T),we=C(X,K,le,.009,"Avambraccio "+T),ee=C(we,K,ie,.009,"Polso "+T),ce=new Ft;ce.position.set(-B*.008,-.069,.003),D[ee].add(ce),$.push({s:B,side:T,thigh:ne,shin:re,foot:oe,arm:X,forearm:we,wrist:ee,palm:ce}),ix(S,ee,B,g,K,ie,.009,e,c?.916:1.04,i["grip"+T]),rx(S,oe,q,Y,0,m,e);let _e=vh(ne,re,k,.132),me=o||c;me&&V(re,o?16377028:12759967,[[.088,.03,.032],[.156,.027,.037],[.22,.033,.042],[.305,.047,.05],[.361,.042,.044],[.458,.038,.045]].map(([M,U,I])=>[M,U,I,-.005,q]),e?8:12),(!c||s)&&V(_e,c?15193783:f,[...me?[[.357,.049,.048],[.37,.05,.052],[.384,.049,.051],[.4,.07,.07],[.42,.064,.071]]:[[.073,.052,.061],[.101,.054,.064],[.13,.052,.059],[.175,.057,.063],[.238,.057,.068],[.32,.058,.066],[.422,.057,.062]],[.46,.06,.062],[.495,.056,.069],[.524,.06,.064],[.56,.061,.071],[.635,.069,.076],[.74,.073,.085],[.811,.076,.085],[.876,.079,.094],[.909,.072,.088]].map(([M,U,I])=>[M,U,I,0,q]),e?11:16,(M,U,I,z,j,Z,ue)=>{let Me=.0029*ut(6*M+23*U)+.0022*ut(4*M-94*U)-.0012*mt(3*M+146*U);return[j+ut(M)*(I+Me),U+.004*mt(2*M),Z+mt(M)*(z+Me),.92+Me*43-.22*Xi(0,-B*ut(M))]},2.3),r&&R(re,h,q+B*.05,.37,0,.0056,.01,.01,1.15,7,4);let b=vh(X,we,le,.134),H=e?12:19,E=c&&!a||r||n===7?y:u,x=[[ie+.033,.042,.042],[ie+.048,.044,.05],[ie+.053,.049,.053],[ie+.082,.051,.056],[ie+.15,.05,.057],[le-.05,.054,.059],[le-.03,.055,.054],[le-.012,.053,.059],[le+.01,.06,.062],[le+.041,.055,.058],[te-.154,.059,.069],[te-.096,c?.068:.061,.073],[te-.052,c?.079:.069,.079],[te-.016,.073,.076],[te+.011,.062,.069],[te+.022,.049,.047],[te+.028,.022,.021],[te+.029,.001,.001]];V(b,E,x.map(([M,U,I])=>[M,U,I,.009,K]),H,(M,U,I,z,j,Z,ue)=>{let Me=(ut(9*M+28*U)*.002+mt(4*M-25*U)*.0019+.002*ut(94*U+4*ut(3*M)))*ur((te+.05-U)/.04);return[j+ut(M)*(I+Me),U-.004*mt(3*M),Z+mt(M)*(z+Me),.91-.33*Xi(-B*ut(M),0)+Me*42]},2),V(we,y,[[ie-.011,.021,.022,.009,K],[ie-.012,.034,.039,.009,K],[ie-.007,.038,.043,.009,K],[ie+.042,.049,.054,.009,K]],H),c&&!a&&V(we,p,[[ie+.012,.042,.045,.009,K],[ie+.044,.055,.059,.009,K]],H);for(let M=0;M<2;M++)R(we,h,K+B*.044,ie+.018+M*.016,.007,.004,.0065,.006,1.1,6,4)}sx(S,w,{body:ge,neck:pe,pelvis:xe,A:te,X:L,H:F,neckY:se,limbs:$,seatedHip:O});let G=S.mesh();A.add(G);let ae=Math.asin(ro((O-k)/(F-k),-.96,.96))-qi/2;function J(B,K={}){let q=ro(K.sit??0),T=ut(B*1.82+n*.41);D[xe].position.y=Dn(F,O,q)+(K.hip??0)/v,D[ge].rotation.set((K.lean??0)+.004*T,K.twist??0,K.sway??0,"YXZ"),D[ge].scale.y=1+.0028*T,D[pe].rotation.set((K.pitch??0)-.002*T,K.yaw??0,K.tilt??0,"YXZ");for(let{s:ne,side:re,thigh:oe,shin:X,foot:we,arm:ee,forearm:ce,wrist:_e}of $){let me=K["leg"+re],N=K["arm"+re];D[oe].rotation.set((me?.[0]??0)+ae*q,me?.[1]??0,me?.[2]??0,"XYZ"),D[X].rotation.x=(K["knee"+re]??0)-ae*q,D[we].rotation.set(K["foot"+re]??0,ne*.081,0,"YXZ"),D[ee].rotation.set(N?.[0]??Dn(.05,-.255,q),N?.[1]??-ne*.17*q,N?.[2]??ne*(.092+.015*q),"YXZ"),D[ce].rotation.x=-(K["elbow"+re]??Dn(.24,1.04,q)),D[_e].rotation.set(.08,-ne*Dn(.56,1.4,q),-.043*ne,"YXZ")}fe.pose(B,K)}return J(0),{root:A,pose:J,leftHand:$[1].palm,rightHand:$[0].palm}}function sx(i,e,t){let{body:n,neck:r,pelvis:s,A:o,X:a,H:l,neckY:c,limbs:d,seatedHip:u}=t,{f,kind:p,child:g,silvia:y,elder:m,girl:h,boy:w,coat:A,accent:v,skirt:S,skin:C,white:D,bronze:V,id:R,lite:_}=e,{sheet:P,loft:F,ball:Y,cord:k}=i,te=m?1.075:w?.98:1,L=m?1.031:h?1.082:y?1.092:f?1.097:1,le=ri(v).lerp(ri(D),.31),ie=ri(A).multiplyScalar(.5),xe=vh(r,n,c+.006,.081);F(xe,C,[[o-.039,.071,.074,.009],[o+.02,.068,.065,.016],[c+.044,.056,.059,.028]],16,(O,G,ae,J,B,K,q)=>[ae*ut(O),G,K+J*mt(O),.78-.14*q+.07*mt(3*O)]);let ge=m?.151:f?.124:w?.143:.139,Ae=[[.839,.144,.103,0],[.884,.168,.119,0],[.932,.16,.117,0],[.977,.149,.112,-.004],[1.028,ge,.104,-.004],[1.078,ge,.106,-.003],[1.124,.142,.112,.005],[1.169,.151,.117,.009],[1.215,.156,.122,.012],[1.26,.162,.116,.01],[o-.067,.184,.11,.004],[o-.028,.196,.103,.002],[o,.207,.097,.004],[o+.018,.186,.092,.009],[o+.03,.146,.082,.013],[o+.043,.088,.071,.016],[o+.051,.064,.063,.017]],se=O=>{let G=1;for(;G<Ae.length-1&&Ae[G][0]<O;)G++;let ae=Ae[G-1],J=Ae[G],B=ro((O-ae[0])/(J[0]-ae[0])),K=Dn(ae[1],J[1],B),q=Dn(ae[2],J[2],B),T=Dn(ae[3],J[3],B);return[K*(1+(te-1)*(1-ur((O-1.24)/.11))),q*te,T]};function pe(O,G,ae=.006){let[J,B,K]=se(G);return K+ex(Xi(.02,1-(O/J)**2))*B+ae}let fe=f?A:w||R===7?D:A,$=(O,G)=>[s,n,ur((G-.857)/.17)];if(F($,fe,Ae.slice(f?0:3),_?23:33,(O,G,ae,J,B,K,q)=>{let[T,ne,re]=se(G),oe=.0015*ut(7*O-3*G)+.0023*mt(18*O+5*G)+.0017*mt(3*O+77*G+2*ut(7*O));return[(T+oe)*ut(O),G,re+(ne+oe)*mt(O),.97+oe*35-.15*Xi(-mt(O),0)-.14*Mc(la(ut(O)),12)]},2.3),f){P(n,D,16,10,(ae,J)=>{let B=(ae*2-1)*(.04+.09*J),K=Dn(1.158,o+.022,J)+.048*la(ae-.5)*J;return K=Sc(o+.021,K),[B,K,pe(B,K,.012+.003*mt(33*ae+J)),.89+.14*mt(46*ae+J)]}),F(n,D,[[o+.018,.136,.111,.011],[o+.04,.121,.094,.014],[o+.056,.084,.085,.014],[o+.062,.059,.063,.017]],24,(ae,J,B,K,q,T,ne)=>[B*ut(ae),J-.006*Mc(Xi(0,mt(ae)),3),T+K*mt(ae),.97+.16*ut(ae*22)]);for(let ae of aa){let J=(K,q)=>{let T=Dn(L+.017,o+.022,q),ne=(m?.081:.069)+.013*ut(q*qi),re=ae*(q*.069+.036+K*ne-.037),oe=.023+.007*ut(11*K+q*2)+.002*mt(22*K+q*.78);return[re,T,pe(re,T,oe),.78+.18*ut(11*K+q*2)+.12*ut(2*qi*K)]},B=m?v:y?le:R%2?D:le;P(n,B,12,14,J),k(n,m?le:v,Array.from({length:11},(K,q)=>J(.06,q/10).slice(0,3)),.0032,.89),k(n,B,Array.from({length:11},(K,q)=>J(.98,q/10).slice(0,3)),.0025,1.31)}let G=L+.067;Y(n,V,.002,G,pe(0,G,.034),.011,.012,.008,1.2,9,5);for(let ae of aa)Y(n,v,ae*.028,L,-.121,.031,.015,.013,.78,9,4,ae*.24),k(n,v,[[0,L,-.119],[ae*.017,L-.057,-.147],[ae*.035,L-.13,-.151]],.009,.8);ox(i,e,t,L)}else{let ae=function(B,K,q){let T=Dn(.949,1.342,q)-.036*(1-q)**6*(1-K)**2,ne=(!w&&R!==7?.771:.962)-.125*q,re=.013+.446*ur((T-1.145)/.239),oe=B*Dn(re,ne,K),[X,we,ee]=se(T);return[(X+.017)*ut(oe),T,ee+(we+.019)*mt(oe)+.002*ut(1.7*K+q*27),.9+.083*ut(q*19+3*K)]};F($,S,[[.791,.001,.001],[.798,.046,.039],[.813,.109,.065],[.84,.143,.093],[.876,.157,.106],[.916,.158,.112],[.955,.154,.117],[.992,.15,.115,-.004]],20),F($,ri(S).multiplyScalar(.69),[[.956,.157,.121,-.004],[.963,.161,.124,-.004],[.993,.156,.121,-.004],[.997,.15,.117,-.004]],24);let O=w?A:v,G=ri(O).lerp(ri(D),.19);P(n,D,12,6,(B,K)=>{let q=(B-.5)*(.027+.161*K),T=Dn(1.136,o+.024,K);return[q,T,pe(q,T,.013),.94+.08*mt(B*24)]});for(let B of aa)P(n,O,11,14,(K,q)=>ae(B,K,q)),k(n,G,Array.from({length:9},(K,q)=>ae(B,.018,q/8).slice(0,3)),.0036),!w&&R!==7&&P(n,A,9,16,(K,q)=>{let T=Dn(.939,o+.018,q),[ne,re,oe]=se(T),X=B*Dn(.417+.044*q-.127*ut(qi*q),1.109,K),we=.013+.024*ur(1-K);return[ut(X)*(ne+we),T,oe+mt(X)*(re+we),.77+.22*ut(K*4)]}),P(n,D,7,8,(K,q)=>{let T=B*(.017+.054*K+.016*q),ne=o-.066+q*.092+.05*K-.031*q*K;return[T,ne,pe(T,ne,.047)-.009*q,.87+.11*K]});for(let B=0;B<6;B++){let K=.962+.042*B;Y(n,V,.011,K,pe(.011,K,.025),.0085,.0085,.0067,1.3,8,4)}let J=w?v:ie;F(n,J,[[o+.024,.15,.117,.012],[o+.043,.12,.099,.013],[o+.059,.078,.081,.014],[o+.06,.059,.061,.017]],21,(B,K,q,T,ne,re,oe)=>[q*ut(B),K-.014*Xi(0,mt(B)),re+T*mt(B),.76+.14*mt(B*3+12*oe)]);for(let B of aa)Y(n,J,B*.022,o-.029,.148,.029,.019,.018,.93,8,4,B*.078);Y(n,J,0,o-.033,.159,.016,.018,.018,.97,9,5)}}function ox(i,e,t,n){let{body:r,pelvis:s,limbs:o,H:a,seatedHip:l}=t,{elder:c,girl:d,silvia:u,skirt:f,accent:p,white:g,id:y,lite:m}=e,{sheet:h,loft:w,cord:A}=i,v=u||d?ri(g).lerp(ri(p),.31):c?ri(p).lerp(ri(g),.09):ri(g).lerp(ri(p),.44),S=d?.36:c?.108:.079,C=a-l,D=c?[[C+S,.292,.59,.19],[C+S+.018,.292,.59,.19],[C+.25,.267,.558,.2],[C+.392,.246,.529,.204],[C+.47,.24,.498,.156],[C+.521,.235,.466,-.028],[C+.55,.217,.35,-.118],[C+.573,.201,.225,-.139],[C+.611,.192,.172,-.126],[n-.02,.171,.144,-.116],[n+.014,.16,.134,-.116]]:[[S,d?.307:.333,.306,-.326],[S+.021,d?.301:.331,.302,-.321],[S+.086,d?.282:.315,.283,-.291],[.492,.271,.266,-.271],[.611,.239,.226,-.229],[.738,.214,.2,-.212],[.855,.195,.178,-.182],[.913,.182,.155,-.157],[.991,.161,.132,-.129],[n-.012,.15,.13,-.118],[n+.015,.14,.12,-.109]];function V(_,P,F=0){let Y=P*(D.length-1),k=ro(Math.floor(Y),0,D.length-2),te=Y-k,L=D[k],le=D[k+1],ie=Dn(L[1],le[1],te),xe=Dn(L[2],le[2],te),ge=Dn(L[3],le[3],te),Ae=.015*F,se=.58*mt(_*15+P*.8)+.39*ut(_*23+1.5*P)+.25*ut(34*_+P*2),pe=(.016-.008*P)*se,fe=ie+pe+Ae,$=(xe+ge)/2,O=(xe-ge)/2+pe+Ae,G=Dn(L[0],le[0],te)+(.009*ut(_*9)+.013*mt(_*5))*Mc(1-P,4);return[ut(_)*fe,G+Ae*.5,$+O*mt(_),.75+.11*P+.28*se-.13*Xi(0,-mt(_))]}let R=(_,P,F,Y,k)=>d&&P<.86?[s,o[_>0?1:0].thigh,(.49-.3*ur(1-la(_)/.18))*ur((.86-P)/.31)]:[s,r,ur((P-.873)/.146)];if(h(R,f,m?44:68,10,(_,P)=>V(cr*_,P),!0,3.8,2.1),h(R,p,m?44:68,2,(_,P)=>V(cr*_,.114+.024*P,.28),!0,3.8,.06),u||c||y%2===0||d){let _=d?.98:1.04,P=(F,Y)=>V((2*F-1)*_,.19+.805*Y,1.08);h(R,v,m?16:27,14,P,!1,2,2),h(R,p,m?16:27,2,(F,Y)=>V((2*F-1)*_,.207+Y*.023,1.31),!1,2,.08);for(let F of[.005,.995])A(R,g,Array.from({length:10},(Y,k)=>P(F,k/9).slice(0,3)),.0027,.81)}w(r,p,[[n-.017,.167,.147,.008],[n+.014,.158,.142,.007],[n+.024,.154,.139,.007]],28,(_,P,F,Y,k,te,L)=>[F*ut(_),P+.008*mt(_),te+Y*mt(_),.78+.13*ut(16*_)+.11*L])}var{abs:ua,sin:$t,cos:En,PI:Un,max:ds,min:Ac,hypot:us,floor:bh,atan2:hs,exp:Mh}=Math,fs=2*Un,da=i=>Ac(1,ds(0,i)),hi=(i,e,t)=>i+(e-i)*t;function en(i){let e=da(i);return e*e*(3-2*e)}var Qd=(i,e,t)=>i+hs($t(e-i),En(e-i))*t,fa=-4.85,Sh=15.46,ha=.425;function ax(i,e){let t=document.createElement("canvas"),n=t.getContext("2d"),r=t.width=384,s=t.height=1024,o=812;function a(v=0,S=1){return v+(S-v)*((o=Math.imul(o,1664525)+1013904223>>>0)/4294967296)}n.translate(r*.5,s-130),n.scale(118,118);function l(v,S,C,D,V="251,236,202",R=1){let _=Math.max(2,Math.ceil(us(v-C,S-D)*12)),P=v+a(-.026,.026),F=S+a(-.026,.026);for(let Y=1;Y<=_;Y++){let k=hi(v,C,Y/_)+a(-.016,.016),te=hi(S,D,Y/_)+a(-.016,.016);for(let L=0;L<4;L++){let le=a(-.019,.019),ie=a(-.019,.019);n.lineWidth=a(.014,.036)*R,n.strokeStyle="rgba("+V+","+a(.24,.83)+")",n.lineCap="round",n.beginPath(),n.moveTo(P+le,F+ie),n.lineTo(k+le,te+ie),n.stroke()}for(let L=0;L<10;L++)n.fillStyle="rgba("+V+","+a(.1,.45)+")",n.fillRect(k+a(-.047,.047),te+a(-.047,.047),a(.005,.02),.009);P=k,F=te}}let c="254,245,219",d="222,137,86",u=[[[-.14,-.12],[0,-.24],[0,.24]],[[-.14,-.12],[-.09,-.23],[.08,-.24],[.14,-.1],[-.14,.2],[.14,.2]],[[-.12,-.2],[.11,-.2],[-.02,0],[.12,.05],[.09,.2],[-.14,.21]],[[.025,-.22],[-.16,.06],[.16,.06],[.1,.06],[.1,-.18],[.1,.23]],[[.13,-.23],[-.1,-.23],[-.13,-.02],[.06,-.05],[.14,.04],[.06,.22],[-.1,.21]],[[.07,-.24],[-.14,.01],[-.1,.18],[.07,.2],[.15,.06],[.06,-.05],[-.12,.01]],[[-.13,-.23],[.14,-.23],[-.1,.23]],[[0,-.02],[-.13,-.13],[0,-.25],[.13,-.16],[-.14,.1],[0,.22],[.14,.12],[0,-.02]]];function f(v,S,C){let D=u[v];n.save(),n.translate(S,-C),n.rotate(a(-.16,.14));for(let V=1;V<D.length;V++)l(...D[V-1],...D[V],c,.77);n.restore()}let p=0,g=0,y=[1,1,2,1,2,1];for(let v=0;v<y.length;v++){let S=y[v],C=S/2;l(-ds(C,g),-v,ds(C,g),-v);for(let D=0;D<=S;D++)l(D-C,-v,D-C,-v-1),D<S&&f(p++,D+.5-C,v+.48);g=C}l(-.5,-6,.5,-6);for(let v=0;v<11;v++)l(.52*En(v*Un/11),-6-.47*$t(v*Un/11),.52*En((v+1)*Un/11),-6-.47*$t((v+1)*Un/11),d);for(let v=0;v<4;v++)l(.73+v*.082,-.1,.8+v*.082,-.35,d);l(.73,-.29,1.08,-.13,d),n.setTransform(1,0,0,1,0,0);let m=n.getImageData(0,0,r,s);for(let v=3;v<m.data.length;v+=4)m.data[v]*=a(.37,1);n.putImageData(m,0,0);let h=new Rn(t);h.colorSpace=Ht,h.anisotropy=e?2:6;let w=new tt(new fn(r*ha/118,s*ha/118),new yt({map:h,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));w.rotation.x=-Un/2,w.position.set(fa,.005,Sh-(s*.5-130)*ha/118),w.receiveShadow=!0,i.add(w);let A=new tt(new ii(.043,1),new yt({color:12084293}));return A.scale.set(.86,.42,1.18),A.castShadow=!0,A.receiveShadow=!0,i.add(A),A}var Tc=[[-2.04,3.98,7.94,.97,.92],[3.98,.59,4.78,1.65,.78],[.59,7.23,9.23,1.26,1.09],[7.23,2.77,6.34,2.53,.81],[2.77,6.54,5.25,.84,.71],[6.54,-2.04,11.67,1.73,1.05]],lx=Tc.reduce((i,e)=>i+e[2]+e[3],0);function ep(i){let e=(i+.91)%lx;for(let t=0;t<Tc.length;t++){let[n,r,s,o,a]=Tc[t];if(e>s+o&&t<Tc.length-1){e-=s+o;continue}let l=da(e/s),c=r>n?1:-1,d=Ac(.16,.93/s),u=(l<d?l*l/(2*d):l>1-d?1-d-(1-l)*(1-l)/(2*d):l-d*.5)/(1-d),f=u+.026*$t(fs*u)*$t(2.4*fs*u+t),p=hi(n,r,f),g=.112+a*.44*en(l*4.3)*en((1-l)*2.1)*(.87+.16*En(l*fs*1.6+t));return{ang:p,s:c,gap:g,k:t,at:e,n:s,rest:o,u:l}}}function yh(i,e){let t=i.ang+(e===0?1:-1)*i.gap,n=3.17+.27*$t(t*3+1.6)+.26*En(t*2)+.15*$t(t*4+i.k)*$t(Un*i.u),r=.26*$t(i.k+t*1.72)*(e?1:-1)*$t(Un*i.u);return[En(t)*(n+r+(En(t)>0?.57:.19)),17+$t(t)*(n+r)]}var wh=(i,e,t)=>ds(e,Ac(t,i));function cx(i,e,t,n,r=.76){let s=i[0]-e,o=i[1]-t,a=us(s,o);if(a>2.21){n.dodge=0;return}let l=us(i[0],i[1]-17),c=i[0]/l,d=(i[1]-17)/l,u=us(e,t-17);n.dodge||(n.dodge=u<3.24?1:-1);let f=n.dodge*en((2.21-a)/1.59)*ds(0,r+(u-l)*n.dodge);i[0]+=c*f,i[1]+=d*f}function ca(i,e,t,n){let r=i[0]-e,s=i[1]-t,o=us(r,s);if(!(o>=n)){if(o<.001){i[0]=e+n;return}i[0]=e+n*r/o,i[1]=t+n*s/o}}function tp(i,e,t,n,r=0,s=0){let o=.463+i.rise-n,a=Math.acos(wh((t*t+o*o-.23*.23-.233*.233)/(.46*.233),-.983,.999)),l=hs(-t,o)-hs(.233*$t(a),.23+.233*En(a));i["leg"+e]=[l,0,s],i["knee"+e]=a,i["foot"+e]=r-a-l}function ux(i,e,t,n,r,s,o,a,l){let c=i.ht,d=i.person.root,u=en((n-.35)/2.45),f=en(n/.67),p=.86+.59*u,g=bh(2*i.phase);i.phase+=e/(c*p),bh(2*i.phase)!==g&&f>.23&&d.userData.step++;let y=.475-.228*u,m=i.phase*fs,h=.5+.5*En(m*2-fs*y),w=(o===0?1:-1)*s.s<0,A=w?en((s.at-s.n+.75)/.8)*en((s.n+.62-s.at)/.4):0;A>.76&&i.tag!==s.k&&(i.tag=s.k,d.userData.tag++);let v=(1-f)*en((s.at-s.n+.43)/.48)*en((s.n+s.rest+.38-s.at)/.62),S={twist:-.13*f*En(m)+.23*A,lean:f*(.073+.14*u)+v*(.08+.078*$t(t*5.7+o))-.062*A,sway:s.s*f*(.04+u*.093)-.034*$t(m),pitch:-f*(.061+.15*u)-.09*v+.05*En(t*4+o),tilt:.057*$t(t*2+o)-.106*v,yaw:wh(hs($t(r-d.rotation.y),En(r-d.rotation.y)),-.62,.62)*(.23+.77*v)+.047*En(t*2.7),smile:.54+.34*v+.1*$t(t*2.2+o),talk:ds(a["child"+o]||0,.091+u*.124+.057*$t(t*12+o)),rise:(-.046-.02*(2*h-1)+.012*u*(1-h))*f-.023*v-.003};l>.28&&!w&&(S.yaw=hi(S.yaw,l*.45,v)),S.hip=S.rise*c;for(let C of[-1,1]){let D=C===1?"L":"R",V=(i.phase+(C===1?0:.5))%1,R=da((V-y)/(1-y)),_=p*.5*y,P=(V<y?_-V*p:-_*En(Un*R)-.096*$t(fs*R))*f,F=$t(Un*R)*(.084+(o?.067:.125)*u)*(.88+.36*En(Un*R))*f,Y=$t(Un*R)*(.34+.68*u)*(.53+.65*En(Un*R))*f;tp(S,D,P,F,Y,C*.018);let k=C===-1?A:0,te=C*f*En(m+.16);S["arm"+D]=[hi(.15+.65*te+.11*u,-1.34,k),0,C*(.14+.15*f+.08*$t(m+C)+.17*v)],S["elbow"+D]=hi(.27+f*.76+.24*u-.17*te+.1*v,.23,k)}i.person.pose(t,S)}var wc=[[0,-.55,1,0],[1.83,-.55,1,0],[2.34,.5,1,1],[2.96,2.5,1,2],[3.47,3.5,1,1],[4,4.5,1,2],[4.52,5.5,1,-1],[5.15,5.5,2,0],[5.9,5.5,2,0],[6.4,4.5,2,2],[6.91,3.5,2,-1],[7.43,2.5,2,2],[9.28,2.5,2,2],[9.82,1.5,2,-1],[10.33,.5,2,-1],[10.84,-.55,2,0],[11.74,-.55,2,0],[12.32,-.55,3,0],[14.25,-.55,3,0]];function hx(i){let e=i%14.25,t=0;for(;t<wc.length-2&&e>=wc[t+1][0];)t++;let[n,r,s,o]=wc[t],[a,l,c,d]=wc[t+1],u=(e-n)/(a-n),f=r!==l||s!==c,p=f?da((u-.17)/.73):0,g=f?en((u-.085)/.88):0,y=f?ua(l-r)>1.3?.185:.112:0,m=4*p*(1-p)*y,h=hi(r,l,g),w=D=>ua(D)===1?.049*D:0,A=hi(w(o),w(d),g),v=f?en((.245-u)/.15)*en(u/.14)+en((u-.75)/.16)*en((1-u)/.09):0,S=en((e-7.63)/.52)*en((9.18-e)/.56),C=en((e-.39)/.56)*en((1.68-e)/.46);return{t0:e,j:t,row:h,yaw:Un*hi(s,c,g),f0:o,f1:d,travel:g,fly:p,height:m,pick:S,cast:C,crouch:v,leap:f,pos:[fa+A,Sh-h*ha]}}function fx(i,e,t,n,r){let{t0:s,j:o,fly:a,row:l,height:c,pick:d,cast:u,crouch:f,leap:p,f0:g,f1:y,travel:m}=t,h=$t(Un*a),w=i.person.root,A=i.ht,v=en((s-12.31)/.36)*en((14.25-s)/.44),S=(R,_)=>en((s-R+.27)/.32)*en((_+.23-s)/.28),C=S(1.83,5.15)+S(5.9,7.43)+S(9.28,10.84)+S(11.74,12.32),D={smile:.36+.57*v,talk:ds(r.child2||0,.06+.065*$t(e*7.4)),lean:.082+1.15*d+.27*u+.065*f,twist:.23*d+.24*u,pitch:.38-.32*v+.072*En(e*2)-.28*d,yaw:.88*v+.072*$t(e*1.63)-.15*u,tilt:.14*v,sway:.083*En(o*Un)*h,rise:-.022-.068*f-.179*d-.04*u-.021*h};D.hip=D.rise*A;for(let R of[-1,1]){let _=R>0?"L":"R",P=ie=>ie===2?.296:ie===0?.025:0,F=ie=>ie===-R?1:0,Y=hi(F(g),F(y),m),k=hi(P(g),P(y),m),te=.084*Y+.041*h,L=-Y*.17+.042*$t(a*fs)-.044*d+.025*u;tp(D,_,L,te+.02*k,.43*Y+.35*h,R*k);let le=R<0?d:0;D["arm"+_]=[hi(.02-.27*h-.12*Y+.21*R*$t(e*3.32)-(R<0?.93*u:0),-1.37,le),0,R*(.29+.47*C+.26*h+.08*Y-.2*le)],D["elbow"+_]=.21+.18*$t(Un*m)+(R<0?.35*u:0)-.11*le}i.person.pose(e,D),p&&a>.76&&i.land!==o&&(w.userData.step++,i.land=o);let V=da((s-.89)/.62);!V||s>2.2?i.toss=0:V<1&&!i.toss?(i.toss=1,i.person.rightHand.getWorldPosition(i.throwFrom)):V===1&&i.toss!==2&&(w.userData.jump++,i.toss=2),n.position.set(fa-.065,.019,Sh-1.54*ha),V===0||s>=8.33?i.person.rightHand.getWorldPosition(n.position):V<1?(n.position.lerp(i.throwFrom,1-V),n.position.y+=1.885*V*(1-V)):s>8.14&&n.position.lerp(i.person.rightHand.getWorldPosition(i.throwFrom),en((s-8.14)/.19)),n.rotation.y=V*11}function dx(){let e=new Uint8Array(9216);for(let n=0;n<2304;n++){let r=(n%48+.5)/48-.5,s=(bh(n/48)+.5)/48-.5;e[n*4+3]=146*Mh(-17*(r*r+s*s))}let t=new ir(e,48,48);return t.magFilter=t.minFilter=Xn,t.needsUpdate=!0,t}function np(i,e,t=!1){let n=ax(i,t),r=dx(),s=new fn(.88,1.12),o=[{id:1,height:1.291,kind:"boy",coat:8409646,skirt:4798764,accent:11967339,hair:4861217},{id:2,height:1.253,kind:"girl",coat:9713707,skirt:4155767,accent:14267003,hair:3744027},{id:3,height:1.137,kind:"boy",coat:5793614,skirt:5588278,accent:13214061,hair:6964777}].map((d,u)=>{let f=so(d,t),p=new tt(s,new ai({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,map:r}));return p.rotateX(-Un*.5),i.add(f.root,p),Object.assign(f.root.userData,{step:0,jump:0,tag:0,speed:0}),{person:f,shadow:p,ht:d.height,phase:u*.32,tag:-1,land:-1,toss:0,dodge:0,throwFrom:new de}}),a=o.map(d=>d.person.root),l=-1;function c(d,u,f,p={}){let g=d-l,y=l<0||g>.33||g<0;l=d;let m=-f,h=ep(d),w=hx(d),A=[yh(h,0),yh(h,1),w.pos];for(let S=0;S<2;S++)cx(A[S],u,m,o[S]);let v=o[2];(ua(m-w.pos[1])>1.67||ua(fa-u)>1.04)&&(v.dodge=0),v.dodge||(v.dodge=fa>u?1:-1),w.pos[0]+=v.dodge*en((1.67-ua(m-w.pos[1]))/1.1)*wh(.7+(u-w.pos[0])*v.dodge,0,.79);for(let S=0;S<3;S++){ca(w.pos,u,m,.64);for(let C=0;C<2;C++){let D=A[C],V=A[1-C];ca(D,0,17,1.73),ca(D,w.pos[0],w.pos[1],.71),ca(D,V[0],V[1],.57),ca(D,u,m,.7)}}for(let S=0;S<o.length;S++){let C=o[S],D=a[S],[V,R]=A[S],_=V-D.position.x,P=R-D.position.z,F=y?0:us(_,P);D.position.set(V,S===2?w.height:0,R),C.shadow.position.set(V,.011,R),C.shadow.material.opacity=S===2?.79-2.25*w.height:.69;let Y=D.userData;if(y?Y.speed=0:g>0&&(Y.speed=hi(Y.speed,Ac(5.2,F/g),1-Mh(-21*g))),S===2)D.rotation.y=w.yaw,fx(C,d,w,n,p);else{let k=A[1-S],te=hs(k[0]-V,k[1]-R),L=yh(ep(d+.055),S),le=y?hs(L[0]-V,L[1]-R):hs(_,P),ie=Qd(te,le,en((Y.speed-.14)/.57));D.rotation.y=y?le:Qd(D.rotation.y,ie,1-Mh(-17*g)),ux(C,F,d,Y.speed,te,h,S,p,en((1.68-us(V-u,R-m))/1.1))}}}return c(0,0,0),{update:c,children:a}}var{sin:Mt,cos:$n,PI:hr,max:ao,min:lo,exp:px,abs:ip,atan2:Cc,hypot:rp}=Math,oo=2*hr,St=(i=0,e=0,t=0)=>new de(i,e,t),mx=St(0,1,0),Th=i=>(i=ao(0,lo(1,i)),i*i*(3-2*i)),yi=(i,e,t,n=.8)=>Th((i-e)/n)*Th((t-i)/n),sp=i=>Cc(Mt(i),$n(i)),Ec=15785915,pa=11353924,gx=15518633,xx=4610950,op=7690116;function ap(i,e,t=!1){let n=631381,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=[-1,1],o=new Ft;o.name="Il sabato \xB7 I preparativi",i.add(o);let a=new Ft,l=new Ft;o.add(a,l);let c=[[-7.3,-4.95,-24.39,-22.92],[6.22,7.88,-21.24,-19.94],[7.87,9.43,-20.77,-19.31]],d=new rn,u=new Jt(1,1,1,t?6:9),f=new qn(1,t?7:10,t?5:7),p=m("Stone"),g=m("Wood"),y=m();function m(x){let M;x&&(M=e("town"+x+".webp"),M.wrapS=M.wrapT=un,M.anisotropy=t?1:4,M.needsUpdate=!0);let U={map:M||null,vertexColors:!0,side:ht};return t?new yt(U):new cn({...U,roughness:.89})}function h(x,M,U){let I=[],z=[],j=[],Z=[],ue=[],Me=St(),be=St(),he=new He,Le=new ln,Q=new lt,ve=new pt,Ce=new hn;function Ue(Oe,ke,at,ft,Ct,dt=1,Ve=1,et=1,_t=0,ct=0,wt=0){let Lt=Oe.attributes.position,Wt=Oe.attributes.normal;_t.isQuaternion?Le.copy(_t):Le.setFromEuler(Ce.set(_t,ct,wt,"YXZ")),Q.compose(Me.set(at,ft,Ct),Le,be.set(dt,Ve,et)),ve.getNormalMatrix(Q);let jt=I.length/3;he.set(ke);for(let Xt=0;Xt<Lt.count;Xt++){Me.fromBufferAttribute(Lt,Xt).applyMatrix4(Q),be.fromBufferAttribute(Wt,Xt).applyNormalMatrix(ve),I.push(Me.x,Me.y,Me.z),z.push(be.x,be.y,be.z);let Kt=.9+.1*be.y;Z.push(he.r*Kt,he.g*Kt,he.b*Kt),M.map&&j.push((ip(be.x)>.7?Me.z:Me.x)*.83,(ip(be.y)>.7?Me.z:Me.y)*.83)}if(Oe.index)for(let Xt of Oe.index.array)ue.push(Xt+jt);else for(let Xt=0;Xt<Lt.count;Xt++)ue.push(jt+Xt)}let Ie=St(),ye=new ln;function Ne(Oe,ke,at,ft=.012,Ct=0){let dt=Ie.subVectors(at,ke).length();ye.setFromUnitVectors(mx,Ie.normalize()),Ue(Ct?d:u,Oe,(ke.x+at.x)*.5,(ke.y+at.y)*.5,(ke.z+at.z)*.5,ft,dt,Ct||ft,ye)}function De(){if(!ue.length)return;let Oe=new it;for(let[at,ft,Ct]of[["position",I,3],["normal",z,3],["color",Z,3],["uv",j,2]])ft.length&&Oe.setAttribute(at,new Xe(ft,Ct));Oe.setIndex(ue);let ke=new tt(Oe,M);return ke.name=U,ke.receiveShadow=ke.castShadow=!0,x.add(ke),I=z=j=Z=ue=null,ke}return{shape:Ue,rod:Ne,close:De,box:(...Oe)=>Ue(d,...Oe),oval:(...Oe)=>Ue(f,...Oe)}}let w=h(a,p,"Gradini consunti"),A=h(a,y,"Il lavoro interrotto"),v=h(l,g,"Cavalletti e sostegni"),S=h(l,y,"Fiori, fettucce e fronde");for(let[x,M]of[1.525,1.016,.87,.728].entries()){let U=2.36-x*.103,I=(x+1)*.152;w.shape(new os(U,.158,M,1,.012),[15320485,16111800,15717044,16770758][x],-6.176,I-.079,24.53-M/2),w.shape(new os(U+.021,.04,.103,1,.008),16574154,-6.176,I-.019,24.551-M);for(let z=0;z<=2;z++)w.box(10191213,-6.98+z*.719+x*.085,.15+x*.152,24.52-M/2,.006,.003,M-.137)}w.close();function C(x,M,U,I,z,j,Z=!0){let ue=t?16:24,Me=t?7:10;x.shape(new Jt(z*.96,z*.72,j,ue,1,!0),9593147,M,U+j*.5,I),x.shape(u,5715488,M,U+j*.53,I,.86*z,.02,.86*z);function be(he,Le){let Q=oo*he/ue,ve=z*(.75+.248*Le/Me)+.003*$n((he+Le)*hr);return St(M+Mt(Q)*ve,U+.009+(j-.01)*Le/Me,I+$n(Q)*ve)}for(let he=0;he<ue;he++)x.rod(7357479,be(he,0),be(he,Me),.0062);for(let he=0;he<=Me;he++)for(let Le=0;Le<ue;Le++){let Q=be(Le,he),ve=be(Le+1,he);x.rod([12158541,13144149,13739118,12090947][(Le+3*he)%4],Q,ve,he===Me?.011:.0075)}if(Z)for(let he=0;he<20;he++){let Le=Q=>St(M+$n(Q)*z,U+j+Mt(Q)*z*1.14,I);x.rod(11433029,Le(he*hr/20),Le((he+1)*hr/20),.012)}}C(A,-7.018,.152,23.315,.166,.178);for(let x=0;x<5;x++){let M=-7.02+.078*Mt(1.9*x),U=.288+x*.014,I=23.32+.076*$n(1.9*x);A.oval([9321782,Ec,9600088,14659707,10110270][x],M,U,I,.067,.067,.058,.17*x)}for(let x of s)A.rod(10186306,St(-7.015,.274,23.33),St(-7.1+x*.06,.578,23.333+.03*x),.004);let D=St(-7.02,.377,23.39);A.close();let V=15319693;function R(x,M,U,I,z){for(let j of s){for(let Z of s)v.rod(V,St(x+j*(U*.5-.035),0,M+Z*(I*.5-.035)),St(x+j*(U*.5-.09),z-.048,M+Z*(I*.5-.06)),.061,.058),S.shape(u,5650725,x+j*(U*.5-.072),z+.002,M+Z*(I*.5-.069),.008,.005,.008);v.box(13209702,x,z-.091,M+j*(I*.5-.064),U-.134,.093,.037),v.box(V,x+j*(U*.5-.064),.178,M,.04,.045,I-.077)}for(let j=-1;j<2;j++)v.box(V,x,z-.026,M+j*I/3,U,.052,I/3-.004)}R(6.65,20.36,.63,.54,.408),R(8.643,19.718,1.38,.607,.785),v.box(V,6.83,1.244,20.799,.083,2.489,.083);for(let x of s)x<0&&v.box(V,6.83,.046,20.799,.69,.092,.13),v.rod(V,St(6.83+x*.285,.078,20.799),St(6.83,.564,20.799),.051,.045),v.rod(V,St(6.83,.08,20.799+x*.365),St(6.83,.497,20.799),.049,.045);v.close(),C(S,9.004,.787,19.673,.215,.209),C(S,8.205,.787,19.711,.136,.146,!1);let _=new ii(1,0);function P(x,M,U,I,z,j,Z=!1){let ue=t?5:7;for(let Me=0;Me<ue;Me++){let be=Me*oo/ue,he=new He(j).multiplyScalar(.7+r()*.45);x.shape(_,he,M+.51*z*Mt(be),U+.21*z,I+.51*z*$n(be),z*.48,z*.27,z*.59,-.34-r()*.36,be,.32)}x.shape(_,Z?12752709:j,M,U+.31*z,I,.61*z,.55*z,.61*z)}function F(x,M,U,I,z){x.rod(6386242,M,U,.0034);for(let j of s){let Z=M.clone().lerp(U,.54+.14*j);x.shape(_,5007927,Z.x+.014*j,Z.y,Z.z,.042,.013,.024,0,r()*oo,.38*j)}P(x,U.x,U.y,U.z,I,z)}let Y=[pa,gx,12470356,15838610,op,6969470,15065790];for(let x=0;x<(t?23:37);x++){let M=x%4===0,U=M?8.21:9,I=(M?.128:.198)*Math.sqrt(r()),z=oo*r(),j=St(U+I*Mt(z),(M?1.048:1.168)-I*.53+.052*r(),19.68+I*$n(z));F(S,St(U,.904,19.671),j,M?.031:.044,Y[M?5:x%Y.length])}for(let x=0;x<7;x++)F(S,St(8.35,.796,19.73+.016*x),St(8.64,.821,19.48+r()*.41),.039,Y[x%Y.length]);let k=x=>St(6.83+x*3.13,2.312+.592*x-.403*Mt(x*hr),20.8-1.49*x);for(let x=0;x<36;x++){let M=k(x/36);S.rod(7361839,M,k((x+1)/36),.013);for(let U=0;U<(t?3:5);U++){let I=r()*oo;S.shape(_,[3692338,5598006,7636037,10003546][(U+x)%4],M.x,M.y+$n(I)*.04,M.z+Mt(I)*.04,.086,.011,.036,I,.38,.55*$n(I))}if(x%3===0)for(let U of s)P(S,M.x+U*.024,M.y-.061,M.z+U*.069,.053,Y[~~(r()*Y.length)])}for(let x=0;x<5;x++)S.shape(new In(.065,.008,5,11),11041350,6.83,2.282+x*.011,20.799,1,1,1,hr*.5);S.rod(3680802,St(9.73,2.9,19.42),St(9.989,2.9,19.32),.024);for(let[x,M]of[[.28,Ec],[.57,pa],[.83,Ec]]){let U=k(x);for(let I of s){let z=St(U.x+I*.077,U.y-.23-r()*.13,U.z+I*.035),j=St(U.x+I*.069,U.y-.17,U.z+.033);S.rod(M,U,j,.038,.007),S.rod(M,j,z,.037,.006),S.shape(new In(.045,.009,5,13),M,U.x+I*.055,U.y+.006,U.z-.04,1.48,.74,.72,.32,.28,I*.19)}S.oval(M,U.x,U.y,U.z-.051,.027,.039,.028)}S.close();function te(x,M){let U=[],I=[],z=[];for(let[ue,Me,be,he,Le,Q]of M){let ve=U.length/3;for(let Ce of[0,.38,.72,1])for(let Ue=0;Ue<=16;Ue++){let Ie=oo*Ue/16,ye=U.length/3;U.push(ue+he*Ce*Mt(Ie),Me+.004,be+Le*Ce*$n(Ie)),I.push(1,1,1,Q*(1-Ce*Ce)**3),Ce&&Ue&&z.push(ye-18,ye-17,ye,ye-18,ye,ye-1)}}let j=new it;j.setAttribute("position",new Xe(U,3)),j.setAttribute("color",new Xe(I,4)),j.setIndex(z);let Z=new tt(j,new ai({side:ht,color:2299662,transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));x.add(Z)}te(a,[[-7.018,.152,23.315,.286,.275,.82],[-6.445,.152,23.459,.381,.264,.81],[-5.756,.152,23.422,.383,.277,.82],[-6.65,.608,24.008,.547,.222,.76],[-5.73,.608,24.01,.571,.214,.74],[-6.218,0,23.17,1.749,.677,.68]]),te(l,[[6.65,0,20.36,.636,.525,.66],[6.609,.408,20.417,.333,.286,.84],[7.62,0,20.79,.552,.451,.66],[8.6,0,20.31,.545,.462,.59],[8.65,0,19.74,1.016,.674,.51],[6.83,0,20.8,.522,.461,.64],[9.004,.785,19.67,.334,.296,.86],[8.205,.785,19.711,.243,.252,.82],[8.5,.785,19.772,.336,.213,.48]]);function L(x,M,U,I=!1,z=!1){let j=z?44:14,Z=new it,ue=new an(new Float32Array(6*(j+1)),3),Me=[],be=[],he=new He(U);for(let Q=0;Q<=j;Q++){for(let ve=0;ve<2;ve++){let Ce=z?.77+.24*(Q%2):1+.22*Mt(Q*.91+ve*.7);z&&[4,5,34,35,38,39].includes(Q)?be.push(.4*Ce,.193*Ce,.084*Ce):be.push(he.r*Ce,he.g*Ce,he.b*Ce)}if(Q){let ve=Q*2;Me.push(ve-2,ve-1,ve,ve,ve-1,ve+1)}}Z.setIndex(Me),Z.setAttribute("position",ue),Z.setAttribute("color",new Xe(be,3));let Le=new tt(Z,y);return Le.frustumCulled=!1,Le.receiveShadow=!0,x.add(Le),(Q,ve,Ce,Ue=.035,Ie=.018)=>{let ye=Math.min(Q.y,ve.y)>.4?Ie:Ie*.5;for(let Ne=0;Ne<=j;Ne++){let De=Ne/j,Oe=Mt(hr*De),ke=Q.x+(ve.x-Q.x)*De+ye*Mt(Ce*2.35+6*De)*Oe,at=Q.z+(ve.z-Q.z)*De+ye*Mt(De*7-Ce*1.77)*Oe;if(z){let dt=.081*Oe;ke+=.52*dt,at-=.86*dt}let ft=Q.y+(ve.y-Q.y)*De-Ue*Oe,Ct=z?.54+.067*Mt(.43*Ne):I?1.31+.35*Mt(Ce+De*6):.4+.85*Mt(5*De+Ce*.42);for(let dt=0;dt<2;dt++){let Ve=M*(dt-.5)*(z?.99+.038*Mt(6.11*De):1);ue.setXYZ(Ne*2+dt,ke+Ve*$n(Ct),ft+Ve*.21*Mt(De*4),at+Ve*Mt(Ct))}}ue.needsUpdate=!0,Z.computeVertexNormals()}}let le=L(l,.033,pa),ie=L(l,.036,pa,!0),xe=L(l,.029,xx,!0),ge=L(l,.041,Ec),Ae=L(a,.147,8928050,!1,!0),se=L(a,.079,9930107),pe=L(a,.0053,10370870,!0);function fe(x,M="Mazzo di fiori"){let U=new Ft;return x.add(U),[U,h(U,y,M)]}let[$,O]=fe(l);for(let x=0;x<(t?10:17);x++){let M=x*2.3999,U=.105*Math.sqrt(r());F(O,St(-.18*U*Mt(M),-.118+.037*r(),-.18*U*$n(M)),St(U*Mt(M),.2-.61*U+.04*r(),U*$n(M)),.038,Y[(x+2)%7])}for(let x=0;x<5;x++)O.shape(u,13347696,0,.045+x*.006,0,.043,.005,.043);O.close();let[G,ae]=fe(l);F(ae,St(0,-.076,0),St(.002,.142,0),.044,pa),F(ae,St(.003,-.096,0),St(-.04,.105,.032),.026,op),ae.close();let[J,B]=fe(a,"Ferri da maglia");B.rod(9657652,St(-.17,-.017,.006),St(.084,.065,-.01),.0044),B.rod(12555361,St(.18,-.016,-.009),St(-.084,.062,-.004),.0044),B.close();function K(x,M,U,I,z,j){let Z=so(M,t);return Z.root.position.set(U,I,z),Z.root.rotation.y=j,x.add(Z.root),Z}let q=K(a,{id:5,gripL:1,gripR:1,kind:"elder",height:1.55,coat:6308929,skirt:3945782,accent:12102548,hair:10852484},-6.65,.152,23.859,2.6),T=K(a,{id:6,gripL:1,kind:"elder",height:1.6,coat:3622473,skirt:4408395,accent:9602686,hair:12760997},-5.73,.152,23.855,3.21),ne=K(l,{id:7,gripL:1,gripR:1,kind:"woman",height:1.617,coat:9847091,skirt:6699317,accent:15321500},7.62,0,20.79,-1.797),re=K(l,{id:8,gripL:1,gripR:1,kind:"man",height:1.743,coat:4675653,skirt:4799794,accent:9652526},6.597,.408,20.422,.089),oe=K(l,{id:9,gripL:1,gripR:1,kind:"woman",height:1.59,coat:4282478,skirt:4081241,accent:15848360},8.603,0,20.311,-2.62),X=q.root.getObjectByName("Collo")?.children[0];if(X){let x=[[.081,.223,.09,.079],[.077,.228,.091,.077],[.072,.232,.093,.076],[.069,.233,.094,.074],[.065,.234,.095,.073],[.057,.237,.097,.07],[.026,.249,.102,.056],[-.018,.251,.105,.043],[-.068,.235,.109,.032],[-.103,.204,.11,.029],[-.124,.171,.098,.019],[-.137,.128,.077,.014],[-.144,.101,.066,.007],[-.15,.058,.068,-.011],[-.162,-.035,.059,-.023]],M=[],U=[],I=[],z=28;x.forEach(([ue,Me,be,he],Le)=>{for(let Q=0;Q<=z;Q++){let ve=Q/z,Ce=Le/(x.length-1),Ue=ve*2-1,Ie=Mt(hr*ve),ye=$n(hr*ve),Ne=.0042*Mt(31*ve+3*Ce)+.0023*$n(18*ve-2.7*Ce),De=Ie**.72;M.push(-be*ye+.012*Ue*(1-De)+Ne,(Me-he)*De+he+Ne*Ie,ue-.065*(1-De)*(1-Ce)+Ne);let Oe=new He(Le===2||Le===3?11041357:15785920).multiplyScalar(.67+.21*Ie+30*Ne);U.push(Oe.r,Oe.g,Oe.b);let ke=M.length/3;Q&&Le&&I.push(ke-z-3,ke-z-2,ke-1,ke-z-3,ke-1,ke-2)}});let j=new it;j.setAttribute("position",new Xe(M,3)),j.setAttribute("color",new Xe(U,3)),j.setIndex(I),j.computeVertexNormals();let Z=new tt(j,y);Z.castShadow=Z.receiveShadow=!0,Z.name="Fazzoletto di lino",X.add(Z)}let we=-1,ee=0,ce=0,_e=0,me=(x,M,U)=>x+(M-x)*(1-px(-U*(M>x?4.7:.87))),N=(x,M)=>x[M+"Hand"].getWorldPosition(St()),b=St(6.822,2.324,20.74),H=St(6.87,2.29,20.78);function E(x,M,U,I={}){let z=we<0?0:lo(.25,ao(0,x-we));we=x;let j=I.elderA||0,Z=I.elderB||0,ue=I.youth||0;ee=me(ee,j,z),ce=me(ce,Z,z),_e=me(_e,ue,z);let Me=rp(M+6.22,U+23.8),be=rp(M-7.5,U+20.4);if(a.visible=Me<38,l.visible=be<38,a.visible){let he=x%37.7,Le=yi(he,0,6.7,1.3)+yi(he,28.7,36.85,1.8),Q=ao(yi(he,7.8,14.4,1.33),yi(he,21.8,26.8,1.2),lo(1,1.39*ee+1.32*ce)),ve=yi(he,13.2,23.6,1.4)*(1-Q),Ce=Th((2.72-Me)/1.07)*yi((x+4)%11,1,6.2,.87)*(1-Q),Ue=sp(Cc(M+6.65,-U-23.859)-2.6),Ie=sp(Cc(M+5.73,-U-23.855)-3.21),ye=Mt(1.11*x)*.111,Ne=Le*(1-Q)*(1-Ce),De=Mt(7.6*x)*Ne,Oe=Mt(4.4*x);q.pose(x,{sit:1,yaw:-.065-.637*Q-.49*ve+.19*Ne+ye*(1-Q-Ne)+Ce*.68*ao(-1,lo(1,Ue)),pitch:.032+.39*Ne+.054*Oe*ee+.057*Mt(x*1.3)-.099*Ce-.06*ve,tilt:.022+.078*Q+.026*Mt(x*.97),twist:-.12*Q-.19*ve,lean:.081+.135*Ne+.021*Mt(x*1.46),armR:[-.33-.021*De,.32,-.13],armL:[-.274+.034*De,-.33,.102],elbowL:1.055+.133*Ne+.039*De,elbowR:1.057+.122*Ne-.046*De,smile:.06+.21*ve+.15*Q,talk:j});let ke=yi(he,9.12,12.51,.91)+yi(he,24.09,26.34,.78),at=ao(ke,lo(1,1.31*ce));T.pose(x,{sit:1,yaw:1.554*Q-.672-.335*ve+.067*Mt(1.303*x)+Ce*.86*(.67+ao(-.8,lo(.92,Ie))),pitch:.051+.081*Oe*ce-.109*Ce+.086*Mt(x*.67)-.064*ve,tilt:.07*Mt(.69*x)+.06*ve-.109*Q,twist:-.16+.56*Q-.17*ve,lean:.065+.088*Q+.011*Mt(2*x),armL:[-.34,-.16,.057],armR:[-.31-.29*at,.141,-.078-.16*at],elbowL:1.08+.042*Mt(x*1.44),elbowR:1.07+.74*at+.058*at*Oe,smile:.055+.268*ve+.1*at,talk:Z});let ft=N(q,"left"),Ct=N(q,"right"),dt=N(T,"left");J.position.lerpVectors(ft,Ct,.5),J.rotation.set(-.073,-Cc(Ct.z-ft.z,Ct.x-ft.x)+.051*De,.031+.075*De);let Ve=q.root.localToWorld(St(.003,.396,.628));Ae(J.position.clone().add(St(.004,.031,-.001)),Ve,x*.17,-.006,.002),pe(D,ft,x*.08,.041,.002),se(dt,dt.clone().add(St(-.06,-.177,-.081)),x*.22,.009,.014)}if(l.visible){let he=(x+3.1)%13.9,Le=yi(he,1.28,7.4,1.79),Q=yi(he,8,12.7,1.28),ve=Mt(1.78*x),Ce=Mt(6.08*x)*Le,Ue=.5+.5*Mt(2.5*x);re.pose(x,{lean:.043+.024*Le,twist:.035+.122*Q,sway:.025*Mt(.87*x),yaw:.102+.766*Q+.054*ve,pitch:-.645+1.024*Q+.047*Ce,armL:[-2.202-.026*Ce,.021,.027],elbowL:.728+.047*Ce,armR:[-1.184-.827*Le-.064*Ce,.162+.216*Le,-.097+.161*Le],elbowR:.91+.131*Ue-.17*Le,talk:0,smile:.102+.26*Q}),ne.pose(x,{lean:.108+.024*Mt(x*1.9),twist:.23-.083*Q,yaw:-.14-.145*Q+.04*ve,pitch:-.767+.225*Q+.053*Mt(x*4.44)*_e,tilt:.082*Mt(x*.795),sway:.018*ve,armL:[-.495+.1*Ue,-.17,.109],elbowL:1.18+.115*Ue,armR:[-1.311-.532*Le,-.064,-.096],elbowR:.69+.069*Ce,smile:.076+.235*_e+.145*Q,talk:ue});let Ie=yi((x+2.6)%18.7,9.8,15.8,1.83),ye=yi((x+.7)%7.74,.65,4.55,1.47);oe.pose(x,{lean:.193-.165*Ie+.04*ye,twist:.209*Ie-.046*ye,yaw:.094+.794*Ie+.043*ve,pitch:.328-.494*Ie+.048*ye,tilt:-.043-.081*Ie,smile:.086+.24*Ie,armR:[-.35-.16*ye,.134+.193*ye,-.102+.145*ye],elbowR:1.048+.22*ye+.047*Ue,armL:[-.33-.047*Ue,-.274,.036],elbowL:1.25+.039*ve});let Ne=N(re,"right"),De=N(ne,"right"),Oe=N(ne,"left");le(b,Ne,x,.092,.008),ie(Ne,Ne.clone().add(St(-.098+.031*ve,-.333,.129)),x,.014,.028),xe(H,De,x+.7,.15+.046*Q),ge(De,Oe,x,.152,.036),$.position.copy(N(oe,"left")),$.rotation.set(-.295,.42+ve*.077,.25),G.position.copy(N(oe,"right")),G.rotation.set(-.135+.815*ye,.03,.064+.624*ye)}}return E(0,0,-12),{update:E,blocks:c}}var{PI:Lr,sin:Yt,cos:Kn,min:Ic,max:Pc,hypot:lp}=Math,cp=2*Lr,jn=(...i)=>new de(...i),Lc=i=>Ic(1,Pc(0,i)),Rc=i=>Lc(i)**2*(3-2*Lc(i));function up(i,e,t=!1){let n=new Ft;n.name="Silvia \xB7 il lavoro al davanzale",n.position.set(Jn.x,0,-Jn.d),n.rotation.y=Lr/2,i.add(n);let{width:r,top:s,bottom:o}=Jn,a=s-o,l=(s+o)/2,c=so({id:4,kind:"silvia",height:1.617,coat:3430505,accent:11629636,skirt:6960694},t);n.add(c.root),c.root.position.set(.031,.457,-.43),c.root.rotation.set(.174,-.086,0,"YXZ");let d=812;function u(){return(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296}let f=[];function p(ee,ce){let _e;ee&&(_e=e("town"+ee+".webp"),_e.wrapS=_e.wrapT=un,_e.needsUpdate=!0);let me={material:new yt({map:_e||null,vertexColors:!0,side:ht}),scale:ce,xyz:[],col:[],n:[],uv:[],index:[]};return f.push(me),me}let g=p(),y=p("Wood",1.31),m=p("Stone",1.9),h=p("Louvre",.79),w=new rn,A=jn(),v=jn(),S=new He,C=new ln,D=new lt,V=new pt,R=jn(0,1,0),_=new qn(1,t?5:7,t?3:4);function P(ee,ce,_e,me,N,b,H=1,E=1,x=1,M=0,U=0,I=0){let z=ee.xyz.length/3,j=_e.attributes;M?.isQuaternion?C.copy(M):C.setFromEuler(new hn(M,U,I,"YXZ")),D.compose(jn(me,N,b),C,jn(H,E,x)),V.getNormalMatrix(D),S.set(ce);for(let Z=0;Z<j.position.count;Z++){A.fromBufferAttribute(j.position,Z).applyMatrix4(D),v.fromBufferAttribute(j.normal,Z).applyMatrix3(V).normalize(),ee.xyz.push(A.x,A.y,A.z),ee.n.push(v.x,v.y,v.z);let ue=1-.59*Rc(-A.z/1.49);if(ee.col.push(S.r*ue,S.g*ue,S.b*ue),ee.scale){let Me=Math.abs(v.x)>.64?A.z:A.x,be=Math.abs(v.y)>.64?A.z:A.y;ee.uv.push(Me/ee.scale,be/ee.scale)}else ee.uv.push(0,0)}for(let Z=0;Z<_e.index.count;Z++)ee.index.push(z+_e.index.getX(Z))}let F=(ee,ce,..._e)=>P(ee,ce,w,..._e),Y=(ee,...ce)=>P(g,ee,_,...ce),k=new Jt(1,1,1,t?5:7);function te(ee,ce,_e,me=.004){let N=_e.clone().sub(ce),b=ce.clone().lerp(_e,.5),H=N.length();H>1e-5&&P(g,ee,k,b.x,b.y,b.z,me,H,me,new ln().setFromUnitVectors(R,N.normalize()))}function L(ee,ce,_e,me,N){let b=[[.001,0],[.65,.01],[.69,.13],[.9,1.08],[1,1.1],[1.01,1.32],[.935,1.35],[.87,1.34],[.84,1.2],[.02,1.128]].map(([H,E])=>new $e(H*me,E*me));P(g,N,new rr(b,t?14:23),ee,ce,_e),Y(3153944,ee,ce+1.23*me,_e,me*.84,me*.05,me*.84)}let le=[-1,1];for(let ee of le){let _e=function(N,b,H,E,x,M,U,I,z=0){F(N,b,ee*(r/2+.13+H*Kn(ce)-x*Yt(ce)),E,.129+H*Yt(ce)+x*Kn(ce),M,U,I,z,-ee*ce)};F(m,15651759,ee*(r/2+.058),l,.042,.14,a+.09,.166),F(m,14729625,ee*(r/2+.146),l,.058,.051,a+.014,.102),F(y,11765594,ee*(r/2-.022),l,-.065,.077,a,.214),F(y,7754042,ee*(r/2-.055),l,.045,.02,a,.022);let ce=ee>0?.16:-.042,me=ee>0?7509641:8232588;_e(h,me,.331,l,-.017,.65,a,.044);for(let N=0;N<20;N++)_e(h,me,.33,o+.1+N*.072,.025,.531,.063,.029,.42);for(let N of[.035,.629])_e(h,me,N,l,.019,.071,a,.085);for(let N of[o+.052,l-.07,s-.051])_e(h,me,.331,N,.023,.655,.091,.095);for(let N of[o+.216,s-.226])_e(g,3222569,.021,N,.072,.062,.157,.028),_e(g,3944747,.083,N,.082,.15,.044,.024);_e(g,4536113,.617,l+.077,.091,.042,.236,.026),F(y,9597007,0,l+ee*(a/2-.025),-.06,r,.048,.212),F(m,10385754,ee*.674,l,-1.211,.036,a,2.177)}F(m,15320734,0,s+.051,.085,r+.431,.128,.255),F(m,16639428,0,s+.153,.127,r+.541,.077,.343),F(m,16244413,0,o-.046,.025,r+.432,.128,.659),F(m,12424817,0,o-.112,.115,r+.34,.034,.34),F(y,6109477,0,o+.026,-.058,r-.106,.027,.257),F(m,10057309,0,l,-2.324,r,a,.062),F(m,8875862,0,2.718,-1.263,r,.037,2.136);for(let ee of[1.451,2.378]){F(y,15912861,0,ee,-2.148,r,.043,.436),F(y,16442041,0,ee-.043,-1.943,r,.052,.054);for(let ce of le)F(y,6766891,ce*.51,ee-.16,-2.198,.076,.279,.087)}for(let ee=0;ee<7;ee++){let ce=-.547+.166*ee,_e=2.402,me=-2.094;P(g,8146997,new Jt(.047,.063,.178,10),ce,_e+.089,me);for(let N of[_e+.007,_e+.173])P(g,13343585,new Jt(.08,.08,.019,10),ce,N,me);P(g,[9459784,14926481,5863046,12222279][ee%4],new Jt(.067,.067,.14,10),ce,_e+.09,me)}for(let ee of le)L(ee*.33,1.476,-2.15,ee<0?.154:.107,ee<0?11230779:12818788);for(let ee=0;ee<6;ee++)F(y,5257252,0,2.701,-.229-.39*ee,r,.074,.11);let ie=10188613,xe=4076074;te(ie,jn(-.62,s-.063,-.021),jn(.62,s-.063,-.021),.012);for(let ee of le){for(let ce=0;ce<5;ce++)P(g,ie,new In(.025,.003,4,10),ee*(.212+ce*.086),s-.07,-.021,1,1,1,0,Lr/2);te(xe,jn(.635*ee,l-.11,.016),jn(.515*ee,l-.11,.098),.009)}let ge=jn(.519,o+.02,.175);L(ge.x,ge.y,ge.z,.128,11228468),ge.y+=.157;for(let ee=0;ee<22;ee++){let ce=2.39996*ee,_e=(.102+.156*u())*(ee>16?.57:1),me=ge.clone().add(jn(_e*Kn(ce),.045+.189*u()+(ee>16?.23:0),_e*Yt(ce)*.69)),N=ge.clone().lerp(me,.58);if(N.y+=.037,te(4674345,ge,N,.0037),te(5661496,N,me,.0029),ee<=16)for(let b=0;b<4;b++){let H=ce+b*.65-1;Y([6450749,4547637,5531958,4675117][ee%4],me.x+.036*Kn(H),me.y+.016,me.z+.026*Yt(H),.056,.004,.03,.19,-H,.23+.43*Yt(H))}else for(let b=0;b<9;b++){let H=b*2.39,E=me.clone().add(jn(.035*Kn(H),.005*b,.033*Yt(H)));for(let x=0;x<4;x++){let M=x*1.57+H;Y(ee===21?9194033:[14631224,12857911,15952987][b%3],E.x+.01*Kn(M),E.y+.012*Yt(M),E.z+.006*Yt(M),.014,.011,.008,0,-H,M)}}}for(let ee=0;ee<3;ee++){let ce=-.473+.087*ee,_e=.231+.028*Kn(ee);for(let N of[o+.025,o+.157])P(g,11761226,new Jt(.043,.043,.013,12),ce,N,_e);let me=new He([9650485,11962182,5074029][ee]);for(let N=0;N<11;N++)P(g,me.clone().multiplyScalar(.69+.35*u()),new Jt(.034,.036,.012,12),ce,o+.037+.0108*N,_e);P(g,6503715,new Jt(.014,.014,.015,8),ce,o+.157,_e)}function Ae(ee,ce,_e,me=!0){let N=new tt(ce,_e);return N.castShadow=me,N.receiveShadow=!0,ee.add(N),N}for(let ee of f){let ce=new it;for(let[_e,me,N]of[["position",ee.xyz,3],["normal",ee.n,3],["color",ee.col,3],["uv",ee.uv,2]])ce.setAttribute(_e,new Xe(me,N));ce.setIndex(ee.index),Ae(n,ce,ee.material)}let se=[];function pe(ee){let ce=t?28:48,_e=t?25:38,me=new fn(1,1,ce,_e),N=me.attributes.position,b=[];for(let E=0;E<=_e;E++)for(let x=0;x<=ce;x++){let M=x/ce,U=E/_e,I=E*(ce+1)+x,z=Kn(cp*(M*5.13+ee*.11-U*.257+U*U*.25)),j=Math.exp(-((U-.603)**2)*31),Z=.209+.298*j+.021*U+.044*Yt(U*Lr*1.54),ue=ee*(Z+(.611-Z)*M),Me=s-.083-1.397*U+.016*Kn(cp*M)*U-.024*Yt(Lr*M),be=-.009+.046*z*(1-.65*j)+.012*Yt(U*7)+U**6*.077;N.setXYZ(I,ue,Me,be);let he=x===1||x===3||E===_e-1?9851452:Math.abs(U-.603)<.019?7815470:16375739;S.set(he).multiplyScalar((.73+.24*z)*(.86+.14*Yt(U*11))),b.push(S.r,S.g,S.b)}me.setAttribute("color",new Xe(b,3)),me.computeVertexNormals();let H=new yt({side:ht,vertexColors:!0});Ae(n,me,H),se.push({s:ee,p:N,base:N.array.slice(),cols:ce+1,rows:_e})}pe(-1),pe(1);let fe=new fn(1,1,24,24),$=[];for(let ee=0;ee<=24;ee++)for(let ce=0;ce<=24;ce++){let _e=ce/24,me=ee/24,N=-.111+_e*.44+.014*Yt(Lr*me),b=.062+Ic(.325,me*.975)+.013*Yt(_e*22)*me,H=o+.055-Pc(0,me-.334)*.526+.011*Kn(_e*18+me*3)-.033*me*Yt(Lr*_e);fe.attributes.position.setXYZ(ee*25+ce,N,H,b);let E=S.set(ee===20||ee===22||ce===2?8602406:14271128).multiplyScalar(.82+.18*Kn(_e*24));$.push(E.r,E.g,E.b)}fe.setAttribute("color",new Xe($,3)),fe.computeVertexNormals(),Ae(n,fe,new yt({side:ht,vertexColors:!0}));let O=new Ft;n.add(O);let G=new yt({color:11893054});Ae(O,new In(.107,.009,6,37),G);let ae=new yt({color:16047553,side:ht});if(typeof document<"u"){let _e=function(me,N,b){ce.strokeStyle=b,ce.lineWidth=2.2,ce.beginPath();for(let H of[-1,1])ce.moveTo(me*5-2,N*5-2*H),ce.lineTo(me*5+2,N*5+2*H);ce.stroke()},ee=document.createElement("canvas");ee.width=ee.height=160;let ce=ee.getContext("2d");ce.fillStyle="#fffbf6",ce.fillRect(0,0,160,160),ce.fillStyle="#64351b1a";for(let me=0;me<160;me+=2)ce.fillRect(0,me,160,1),ce.fillRect(me,0,1,160);ce.translate(79,74),ce.lineCap="round";for(let me=0;me<13;me++)_e(2-Math.floor(me*.415),8-me,"#446038");for(let me=0;me<5;me++)_e(me+1,3-me,"#495f41"),_e(-me-1,4-me,"#708348"),_e(me+1,2-me,"#738e52"),_e(-me-1,3-me,"#425d31");for(let me=-4;me<=4;me++)for(let N=-4;N<=4;N++){let b=lp(N,me);b<=3.5+Kn(5*Math.atan2(N,me))*.79&&_e(N-3,me-5,b<1.6?"#e4b54a":b<2.8?"#d54932":"#93251c")}ae.map=new Rn(ee),ae.map.colorSpace=Ht}Ae(O,new Bo(.107,36),ae);let J=new it,B=new Xe(new Float32Array(24),3);J.setAttribute("position",B);let K=new No(J,new Gs({color:10240818}));K.frustumCulled=!1,n.add(K);let q=jn(),T=jn(),ne=jn(),re=0,oe=0,X=-.02;function we(ee,ce,_e,me={}){let N=lp(Jn.x-ce,Jn.d-_e);if(ce<Jn.x-1.2){n.visible=!1;return}if(n.visible=!0,c.root.visible=O.visible=K.visible=N<=21,N>21)return;let b=Ic(.14,Pc(0,ee-X));X=ee;let H=Lc(me.silvia||0);re+=(H-re)*(1-Math.exp(-b*29)),oe+=(Lc(H*3)-oe)*(1-Math.exp(-b*(H>oe?5:1.4)));let E=Rc(.52-.63*Kn(ee*2.165+.59*Yt(.43*ee))),M=(1-(.5+.5*Yt(.479*ee+.12))**3)*(1-oe*.83),I=Rc(1-N/5)*Rc(.15+.85*Yt(.58*ee+1.05))*Pc(-.38,Ic(.38,Math.atan2(_e-Jn.d,ce-Jn.x)));c.pose(ee,{talk:re,smile:.055+.165*oe,pitch:-.167+.38*M-.075*oe+.023*Yt(1.7*ee),tilt:.046*Yt(.88*ee)-.047,yaw:-.102+.092*Yt(.86*ee)+I,lean:.114+.063*M+.01*Yt(ee*1.9),twist:-.022+.039*Yt(.9*ee),sway:.012*Yt(.67*ee),armL:[-.405+.034*Yt(1.18*ee),-.21,.034],elbowL:1.32+.061*Kn(1.22*ee),armR:[-.446-.078*E,.402-.36*E,-.074-.102*E],elbowR:1.34+.515*E}),c.leftHand.getWorldPosition(T),n.worldToLocal(T),c.rightHand.getWorldPosition(q),n.worldToLocal(q),O.position.copy(T),O.position.x-=.081,O.rotation.set(-1.164,.13,-.11+.081*Kn(1.22*ee)),ne.set(-.024,.033,.003).applyQuaternion(O.quaternion).add(O.position);for(let z=0;z<8;z++){let j=z/7;B.setXYZ(z,q.x*(1-j)+ne.x*j,q.y*(1-j)+ne.y*j-.011*Yt(Lr*j),q.z*(1-j)+ne.z*j)}B.needsUpdate=!0;for(let{s:z,p:j,base:Z,cols:ue,rows:Me}of se){for(let be=Math.floor(Me*.61);be<=Me;be++){let he=be/Me,Le=(he-.61)**2,Q=Le*(.31+.233*Yt(ee*2.23+he*6+z)+.104*Yt(3.43*ee+he*7));for(let ve=0;ve<ue;ve++){let Ce=be*ue+ve;j.setX(Ce,Z[Ce*3]+.025*Yt(ee*1.69+z)*Q),j.setZ(Ce,Z[Ce*3+2]+Q*(1-ve*.52/ue))}}j.needsUpdate=!0}}return we(0,0,0,{}),{x:Jn.x,d:Jn.d,y:1.91,update:we}}var Dc={a1:{line:"Guarda come le sta bene quel nastro.",duration:2.431,env:"046fff95ea3bffcbe716e99ddfd516fceecca550258642000"},a2:{line:"Me lo ricordo. Te lo legavo io.",duration:2.53,env:"07fefffad13bffb62ca1000004dedecd6dfa7ddbca666421000"},a3:{line:"Ti ricordi la prima volta che siamo andate al ballo?",duration:3.268,env:"02bfcf06ff86ecf817fffc5aedb409705a66adffdee9eda18ba67dcb9766630000"},a4:{line:"Non ha fatto in tempo a far buio, e gi\xE0 li chiamano.",duration:3.159,env:"06effd29f709efd2cffb4f922ec845deedbb811fb4aefcc823dedcaa98740000"},b1:{line:"Ne avevo uno anch\u2019io. Azzurro.",duration:2.681,env:"038ee9ff9cfc9da6123bfd7000000000004dfa543ef75fc2000000"},b2:{line:"E io ti dicevo, \xABPi\xF9 stretto, che devo ballare!\xBB",duration:3.792,env:"01cefff17bfa6bfdbca400000003fe624ee701995100000000af9afcec8ffffeb88786100000"},b3:{line:"Ho ancora le scarpe. Non mi entrano pi\xF9.",duration:3.114,env:"03bda73afffee8420499720058200000000003cfefffb5cfceb148fa4100000"},b4:{line:"Anche noi facevamo finta di non sentire.",duration:3.101,env:"04fd74dea987863000bf87ecffa9a517fb5ffeeded777fea23aab9b94100000"},c0:{line:"Tocca a te!",duration:1.049,env:"009fe24fec38fda864000"},c1:{line:"Non vale! Non mi hai preso!",duration:2.174,env:"0aeee6caa9a974310008ffffffed909ceda389752000"},c2:{line:"Uno, due... tre!",duration:1.698,env:"08ffffe89edfdca74000007deedcbcb100"},c3:{line:"Aspettami!",duration:1.146,env:"02e932efa06fdffca884000"},c4:{line:"Da capo!",duration:.805,env:"02fb3ffa088200000"},silvia0:{line:"",duration:13.869,env:"000000000cfeffffdffffffdfededccaa8998756665876554322100000006ceffec7bfdc785efffc765c9c989aaaaa877687876655432111100000000014addba85bfffffffdffffedceffffdb732558a8986543211000008ffdba66568ffffffb8efeeda75acbbabeeeebac88764432221000000000000000000000000000000000000000000000000000"},silvia1:{line:"",duration:14.046,env:"000000019ffffffffdcc99765334cfffffffceebb685633211100001aefa8638edcddcdcb998998644cffeb855dcbaaba97865655543210110000000000000006cddb76ffffffffeffffd889a876778865555436543332220000012ffdca64dffffffeebbdec98797a99aabba9645542210010000000000000000000000000000000000000000000000000000"},y1:{line:"Fallo un po\u2019 pi\xF9 lungo. Domani me lo metto fra i capelli.",duration:3.063,env:"001fcbefc2f804dcbfffa8840003ddfdfffcbacc05a15bb2680ac975431000"},y2:{line:"Aspetta! Manca un fiore da questa parte.",duration:2.29,env:"07d44cfb0aeffdfbbefa12efefaa1f91971bda41654000"}};var{cos:_x,sin:hp,hypot:Yi,min:ma,max:Eh,exp:hy,abs:fy}=Math,Uc=i=>ma(1,Eh(0,i)),Ah=i=>Uc(i)**2*(3-2*Uc(i)),vx=[[[.27,"Filo di lino,"],[2.75,"non ti spezzare."],[5.92,"C\u2019\xE8 ancora luce,"],[8.65,"lasciami cantare."],[11.55,""]],[[.23,"Vola, vola,"],[2.55,"lontano, lontano."],[6.15,"La sera scende"],[8.84,"sopra la mia mano."],[11.82,""]]],fp=[["a1","b1","a2","b2"],["a3","b3"],["a4","b4"]];function dp(i,e,t){let n=new Ft,r=new Ft;i.add(n,r);let s=np(n,e,t),o=ap(n,e,t),a=up(r,e,t),l={elderA:[-6.65,-23.859],elderB:[-5.73,-23.855],youth:[7.62,-20.79],silvia:[a.x,a.d]},c={elderA:0,elderB:0,youth:0,child0:0,child1:0,child2:0,silvia:0},d={},u={},f={},p=[],g=[],y=[],m=0,h=0,w=0,A=null,v=0,S=0,C="",D=0,V=0,R=0,_=0,P=0,F=.65,Y=0,k=0,te=0,L=[],le=null,ie=0,xe=(J,B)=>{let{env:K}=Dc[J];return K?.length?parseInt(K[Math.floor(B*20)]||"0",16)/15:Uc(.48+.42*hp(B*25))};function ge(J){if(u[J]||!A?.ctx)return;u[J]=!0;let B="voci/"+J+".mp3";fetch(B).then(K=>{if(!K.ok)throw Error(J);return K.arrayBuffer()}).then(K=>A.ctx.decodeAudioData(K)).then(K=>d[J]=K).catch(()=>{d[J]=null})}function Ae(J){if(l[J])return l[J];let B=s.children[+J.slice(-1)].position;return[B.x,-B.z]}function se(J,B){return .86*(_x(w)*(J-m)-hp(w)*(B-h))/Eh(1.7,Yi(J-m,B-h))}function pe(J,B){return Ah(1-(J-1.6)/(B-1.6))/(1+.018*J*J)}function fe(J,B,K,q,T){ge(B);let ne=d[B],re=A?.ctx;if(ne===void 0&&re&&v-(u["wait"+B]??=v)<2.5)return!1;let oe=f[J]={key:B,actor:K,time:v,dur:Dc[B].duration,radius:q,volume:T,tick:v,offset:0},[X,we]=Ae(K),ee=T*pe(Yi(X-m,we-h),q);if(ne&&re?.state==="running"&&re.createStereoPanner){let ce=re.createBufferSource(),_e=re.createGain(),me=re.createStereoPanner(),N=re.createBiquadFilter();N.type="lowpass",N.frequency.value=6700,N.Q.value=-.3,ce.buffer=ne,ce.connect(N),N.connect(me),me.connect(_e),_e.connect(A.world),_e.gain.value=ee,me.pan.value=se(X,we),ce.start(),Object.assign(oe,{src:ce,g:_e,pan:me,lp:N,begin:re.currentTime})}else A?.media&&(oe.media=A.media(B,ee));return!0}function $(J){let B=f[J];if(B){if(B.src){let K=B.g.context.currentTime;B.g.gain.setTargetAtTime(0,K,.045);try{B.src.stop(K+.23)}catch{}}B.media&&A.release(B.media),delete f[J]}}function O(J){let B=v-J.time;if(J.media){if(J.media.ended)return J.dur;if(J.media.currentTime>J.offset+.015&&(J.offset=J.media.currentTime,J.tick=v),v-J.tick<.81&&J.offset>.001)return J.offset}if(!J.src||J.noDevice)return B;let K=A.ctx.currentTime-J.begin;if(K>J.offset+.015&&(J.offset=K,J.tick=v),v-J.tick>1.3){J.noDevice=!0;try{J.src.stop()}catch{}return B}return K}function G(J){let B=f[J];if(!B)return null;let[K,q]=Ae(B.actor),T=Yi(K-m,q-h),ne=O(B);if(ne>=B.dur||T>B.radius+2)return $(J),null;let re=J==="song",oe=J==="kids",X=pe(T,B.radius);if(oe&&(f.women||f.young)&&(X*=.21),oe&&f.song&&(X*=.29),B.src){let we=A.ctx.currentTime;B.pan.pan.setTargetAtTime(se(K,q),we,.08),B.g.gain.setTargetAtTime(B.volume*X,we,.061),B.lp.frequency.setTargetAtTime(Eh(1350,8900-543*T),we,.09)}if(B.media&&(B.media.volume=Uc(B.volume*X)),c[B.actor]=xe(B.key,ne),X<(re?.087:oe?.075:.12))return null;if(re){let we="";for(let[ee,ce]of vx[+B.key.slice(-1)])ne>=ee&&(we=ce);return we?["Silvia",we]:null}return[oe?"In piazza":J==="young"?"I preparativi":B.actor==="elderA"?"Rosa":"Agnese",Dc[B.key].line]}function ae(J,B,K,q,T,ne,re){m=B,h=K,w=q,A=T;let oe=performance.now()*.001;re>0&&(v+=S?ma(.55,oe-S):0),S=oe,n.visible=ne&&Yi(m,h+17)<(t?34:49),r.visible=ne&&Yi(m-a.x,h-a.d)<(t?25:38);let X=Yi(m-a.x,h-a.d),we=Yi(m+6.23,h+23.78),ee=Yi(m-7.5,h+20.4),ce=Yi(m,h+16.8),_e=ne?X<9.5&&m>-3.64&&m<4.2?"song":we<5.64&&h>-24.68?"women":ee<5.16&&m<9.95?"young":ce<11.7?"kids":"":"";if(_e!==C&&(_e==="song"&&!f.song&&(te=ma(te,v+.65)),_e==="women"&&!f.women&&!L.length&&(Y=ma(Y,v+.73)),_e==="young"&&!f.young&&(k=ma(k,v+.8)),D=v,C=_e),!ne){for(let x of Object.keys(f))$(x);L=[],le=null;for(let x in c)c[x]=0;return null}if(ce<21)for(let x of["c0","c1","c2","c3","c4"])ge(x);if(we<11)for(let x of fp[R%3])ge(x);ee<12&&ge("y"+(1+_%2)),X<16&&ge("silvia"+V%2);for(let x in c)c[x]=0;let me=G("women")||null,N=G("song"),b=G("young"),H=G("kids"),E=me||N||b||H;if(_e==="song"&&!f.song&&v>=te&&v-D>.14&&fe("song","silvia"+V%2,"silvia",13.4,1.08)&&(V++,te=v+f.song.dur+(V%2?3.5:15)),_e==="women"&&!f.women&&v>=Y&&v-D>.34){L.length||(L=fp[R%3].slice());let x=L[0];fe("women",x,x[0]==="a"?"elderA":"elderB",8.4,.95)&&(L.shift(),Y=v+f.women.dur+(L.length?x[0]==="a"?.44:.89:6.41),L.length||R++)}else we>10&&L.length&&(L=[],R++,Y=v+1);if(_e==="young"&&!f.young&&v>=k&&v-D>.33&&fe("young","y"+(1+_%2),"youth",8.4,.91)&&(_++,k=v+f.young.dur+(_%2?8.23:21.75)),n.visible){s.update(J,m,h,c),o.update(J,m,h,c);for(let x=0;x<s.children.length;x++){let M=s.children[x],U=M.userData,[I,z]=Ae("child"+x),j=Yi(I-m,z-h);if(p[x]!==void 0&&p[x]!==U.step&&j<12){let Z=(x===2?.32:.18)*Ah(1-j/12)/(1+.05*j*j);A?.fx("passo"+(U.step+x)%4,Z,se(I,z),1.22+.047*x+Math.random()*.08,5800)}x===2&&y[x]!==void 0&&U.jump!==y[x]&&j<8&&(A?.fx("passo3",.2*Ah(1-j/8),se(I,z),2.6,7900),_e==="kids"&&j<5&&!f.kids&&v-ie>17&&(ie=v,F=v+.25,le="c2")),U.tag!==g[x]&&g[x]!==void 0&&_e==="kids"&&v>F-1.1&&!f.kids&&(F=v,le="c0"),p[x]=U.step,g[x]=U.tag,y[x]=U.jump}if(_e==="kids"&&!f.kids&&v>=F&&v-D>.18){let x=["c0","c1","c3","c2","c4","c3","c0","c1","c4","c2"],M=le||x[P%x.length],U={c0:0,c1:1,c2:2,c3:0,c4:2}[M];fe("kids",M,"child"+U,14.4,1.04)&&(le||P++,le=M==="c0"&&x[P%x.length]!=="c1"?"c1":null,F=v+f.kids.dur+(M==="c0"?.64:4+Math.random()*4.7))}}return r.visible&&a.update(J,m,h,c),E}return{update:ae,blocks:o.blocks}}function pp(i,e){let{box:t,cyl:n,rod:r,ring:s,block:o,wood:a,linen:l,metal:c}=i,d=Math.PI,u=[-1,1],f=14721386,p=16768939,g=9855811,y=4800052,m=12948297,h=15849647,w=10761766,A=2704982,v=14721096,S=7372892,C=[w,A,v,h,S];function D(R,_,P,F=.012){n(c,y,R,_,P,F,F,.026,0,d/2)}function V(R,_,P,F,Y){n(a,p,R,_+.5*F,P,.028,.028,F),n(l,Y,R,_+.51*F,P,.056,.056,F*.74);for(let k of[.11,.89])n(a,f,R,_+k*F,P,.062,.062,.019)}if(e===3){o(-2.31,-.26,3.52,5.7);for(let _ of u){let P=-1.3+_*.912;for(let F of[3.78,5.55]){t(a,f,P,1.03,F,.119,2.06,.137),t(a,g,P,.09,F,.151,.18,.165),t(a,p,P,2.018,F,.145,.045,.16);for(let Y of[.26,.936,1.936])D(P,Y,F-.071,.016)}for(let F of[.25,.936,1.91])t(a,F===.936?p:f,P,F,4.68,.109,.11,2.03);for(let F of[4.07,5.26])r(a,f,P,.28,F,P,.73,F<5?3.78:5.55,.04);t(a,g,P,1.3,4.06,.065,1.19,.056,0,0,-.067),t(a,f,-1.3+_*.245,.186,4.43,.094,.04,1.65,0,0,.119),r(l,h,-1.3+_*.245,.18,4.475,-1.3+_*.245,.716,4.475,.012)}for(let _ of[3.78,5.55])for(let P of[.263,1.918])t(a,f,-1.3,P,_,1.98,.096,.088);for(let[_,P]of[[3.75,.854],[5.55,.831],[4.475,1.824]]){r(a,p,-1.3-1.061,P,_,-1.3+1.061,P,_,.078);for(let F of u)r(a,g,-1.3+F*.969,P,_,-1.3+F*1.013,P,_,.115),r(c,y,-1.3+F*1.063,P,_,-1.3+F*1.078,P,_,.045);_===5.55&&r(l,h,-1.3-.705,P,_,-1.3+.705,P,_,.117)}for(let _=0;_<12;_++)t(c,y,-1.3+1,.854,3.75,.037,.032,.247,0,0,_*d/12);r(a,f,-1.3+1.02,.854,3.75,-1.3+1.02,.615,3.6,.022);for(let _ of u){let P=4.475+_*.086,F=.96+_*.072;for(let Y of u)r(l,h,-1.3+Y*.735,1.815,4.475,-1.3+Y*.735,F+.23,P,.008),t(a,p,-1.3,F+.23*Y,P,1.57,.037,.04);for(let Y=0;Y<26;Y++)t(l,h,-1.3-.68+Y*.0544,F,P,.006,.427,.007)}for(let _ of[.803,1.114])t(a,f,-1.3,_,4.034,1.829,.061,.074);for(let _=0;_<61;_++){let P=-1.99+_*.023;t(a,p,P,.954,4.034,.006,.278,.013);let F=_%2?.897:1.022,Y=_%12<2?A:_%12===3?w:h;for(let k of u){let te=k<0?3.942:5.55,L=(k<0?.937:.954)-F,le=te-4.475;t(l,Y,P,F+L/2,4.475+le/2,.011,.005,Math.hypot(le,L),0,0,Math.atan(L/le))}}t(l,h,-1.3,.938,3.843,1.402,.013,.243),t(l,h,-1.3,.653,3.656,1.402,.414,.022),r(l,h,-1.3-.7,.854,3.75,-1.3+.7,.854,3.75,.094);for(let[_,P,F]of[[.476,A,.025],[.511,w,.012],[.55,w,.028],[.611,A,.066],[.667,v,.009],[.697,A,.015],[.769,w,.013]])t(l,P,-1.3,_,3.642,1.4,F,.006);for(let _=0;_<19;_++)t(l,h,-1.3-.648+_*.072,.61,3.637,.025,.025,.005,.785);for(let _=0;_<38;_++)t(l,h,-1.3-.677+_*.0365,.421,3.655,.015,.059+.01*Math.sin(_),.013,.055*Math.sin(_));o(-2.03,-.99,3.025,3.39),t(a,f,-1.51,.447,3.208,1.045,.073,.337);for(let _ of u)t(a,p,-1.51+_*.389,.21,3.208,.071,.424,.276,.108*_),r(a,g,-1.99,.165,3.208,-1.03,.165,3.208,.032);o(1.795,3.43,3.03,3.94),t(a,f,2.54,.434,3.47,1.37,.107,.326);for(let _ of u){for(let P of u)r(a,f,2.54+_*.524,.45,3.47+P*.104,2.54+_*.61,.018,3.47+P*.275,.035);r(a,f,2.749,.435,3.47+_*.113,2.749,1.124,3.47+_*.113,.033)}for(let _ of[.456,.482])s(a,f,2.749,1.03,3.47,_,.019);n(a,g,2.749,1.03,3.47,.081,.081,.328,0,d/2);for(let _=0;_<14;_++){let P=Math.cos(_*d/7),F=Math.sin(_*d/7);r(a,f,2.749,1.03,3.47,2.749+P*.457,1.03+F*.457,3.47,.013),r(a,p,2.749+P*.21,1.03+F*.21,3.47,2.749+P*.29,1.03+F*.29,3.47,.021)}r(a,f,2.002,.462,3.47,2.002,1.786,3.47,.024),r(c,y,2.002,1.101,3.31,2.002,1.101,3.61,.022),n(l,w,2.002,1.101,3.47,.065,.065,.166,0,d/2);for(let _ of u)r(l,h,2.002,1.101+_*.059,3.47,2.494,1.03+_*.392,3.47,.006);n(l,h,2.002,1.526,3.47,.132,.053,.305),n(l,h,2.002,1.747,3.47,.022,.132,.139),n(l,w,2.002,1.49,3.47,.106,.093,.041),V(2.178,.486,3.402,.218,S),o(2.026,3.78,5.12,5.917),t(a,g,2.9,.326,5.52,1.735,.631,.777),t(a,f,2.9,.68,5.52,1.79,.089,.824);for(let _ of u)t(c,y,2.9+_*.593,.376,5.119,.063,.68,.027);t(c,m,2.9,.555,5.113,.13,.17,.034);for(let _=0;_<4;_++)t(l,C[_],3.285,.767+_*.086,5.48,.757,.086,.528,0,.063*Math.sin(_)),V(2.265+.149*_,.725,5.36+.087*(_%2),.16+.033*_,C[4-_])}else if(e===2){o(-2.785,.152,3.788,4.877);let R=-1.306;for(let _ of u){for(let P of u)t(a,f,R+1.091*_,.411,4.425+P*.302,.148,.822,.136),t(a,g,R+1.091*_,.047,4.425+P*.302,.163,.094,.149);t(a,f,R,.283,4.425+_*.302,2.463,.134,.086),t(a,p,R+1.091*_,.264,4.425,.102,.122,.779);for(let P of[.253,.307])D(R+1.091*_,P,4.052)}for(let _=0;_<4;_++)t(a,_===0?p:16369545,R,.866,4.104+_*.218,2.866,.138,.215);for(let _=0;_<10;_++)t(a,4993312,R-.95+.214*_,.936,4.083,.034,.005,.035);t(a,g,-.422,.772,3.883,.637,.228,.085);for(let _ of u)r(c,y,-.422+.21*_,.76,3.823,-.422+.21*_,.76,4.422,.021);n(a,f,-.422,.778,3.878,.07,.07,.355,0,d/2),r(a,p,-.486,.567,3.754,-.353,1.005,3.754,.017);for(let _ of u)r(a,g,-.422+_*.063,.778+_*.21,3.754,-.422+_*.07,.778+_*.233,3.754,.034);t(a,p,-1.244,.966,4.432,1.888,.06,.289,0,.024),t(a,g,-1.482,1.042,4.428,.363,.095,.087),t(c,y,-1.488,1.114,4.428,.024,.193,.079,.514),r(a,f,-1.37,1.053,4.428,-1.329,1.169,4.428,.023),r(a,f,-2.583,.962,4.135,-2.214,.962,4.376,.023),r(a,p,-2.264,1.003,4.244,-2.39,1.003,4.42,.068);for(let _=0;_<3;_++){let P=-.597+_*.129;r(a,f,P,.962,4.152,P,.962,4.281,.021),r(c,m,P,.962,4.254,P,.962,4.28,.022),t(c,y,P,.951,4.354,.019+_*.007,.013,.155)}for(let _=0;_<9;_++)s(l,14394721,-1.959+_*.112,.957,4.156+.044*Math.cos(_*4),.019,.004,_*.34);o(-3,-.743,5.605,5.879);for(let _=0;_<6;_++)t(a,_%2?f:p,-1.817,.095+.146*_,5.713,2.245,.142,.234);for(let _=0;_<6;_++)n(a,g,-2.801+.36*_,.095+.146*_,5.59,.018,.018,.01,0,d/2);t(a,f,-1.78,1.163,5.77,1.64,.058,.057),t(c,10065813,-1.78,.957,5.77,1.494,.104,.011);for(let _=0;_<36;_++)t(c,10065813,-2.45+.038*_,.912,5.77,.025,.025,.009,.781);for(let _ of u)t(a,g,-1.78+.692*_,1.189,5.77,.048,.559,.056,.065*_);r(l,h,-2.457,1.387,5.77,-1.103,1.387,5.77,.008),t(a,p,-1.774,1.332,5.77,.038,.281,.024,-.487),o(1.818,3.374,2.315,5.743);for(let _ of[3.039,4.99]){t(a,f,2.6,.726,_,1.41,.116,.116);for(let P of u){for(let F of u)r(a,p,2.6+P*.491,.711,_+F*.037,2.6+P*.522,.015,_+F*.288,.047);t(a,g,2.6+P*.484,.277,_,.073,.066,.48)}}for(let _=0;_<5;_++)t(a,_%2===0?p:f,2.342+_%2*.338,.813+Math.floor(_*.5)*.058,4+.054*Math.sin(_),.321,.058,3.273,0,.009*_);o(-3.99,-3.405,1.9,4.194);for(let _=0;_<8;_++){let P=1.867+.804*Math.abs(Math.sin(_*4.2));t(a,_%3?f:p,-3.72,.49*P,2.05+_*.276,.06,P,.243,.43/P)}}}var mp=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],Dr=Math.PI*.5,xn=[-1,1],{abs:Ch,min:Rh,max:ga,cos:xa,sin:ps,exp:co,hypot:yx}=Math,bx=(i,e,t)=>new de(i,e,-t);function gp(i,e,t){let n=new Ft;n.name="Interni",n.visible=!1,i.add(n);let r=[];return function(o){if(n.visible=o>=0,!(o<0)){r[o]||(r[o]=Mx(o,n,e,t));for(let a of r)a&&(a.room.visible=a===r[o]);return r[o]}}}function Mx(i,e,t,n){let r=new Ft;r.name=mp[i],e.add(r);let s=[],o=new Map,a=9821+i,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=b=>b[Math.floor(l()*b.length)];function d(b,H,E=1,x={}){let M={vertexColors:!0,...x};if(b){let I=z=>{let j=t("town"+b+z+".webp");return j.wrapS=j.wrapT=un,j.anisotropy=n?1:4,j.needsUpdate=!0,j};M.map=I(""),n||(M.normalMap=I("N"),M.normalMap.colorSpace=Pn,M.normalScale=new $e(.48,.48))}let U=n?new yt(M):new cn({roughness:.84,...M});return U.size=H,U.gain=E,o.set(U,{position:[],normal:[],color:[],uv:[],index:[]}),U}let u=d("Wood",1.48,1.9),f=d("Stone",1.52,3.1),p=d("Stucco",3.3,1.34),g=d(null,0,1),y=d(null,0,.92,{side:ht}),m=d(null,0,1,n?{}:{roughness:.32,metalness:.23}),h=d(null,0,1,{emissive:16746540,emissiveIntensity:3}),w=8738101,A=14194776,v=13404224,S=2629658,C=16770993,D=new rn,V=new de,R=new de,_=new ln,P=new ln,F=new hn;function Y(b,H,E,x,M,U,I=1,z=1,j=1,Z=0,ue=0,Me=0,be=null){let he=o.get(b),Le=he.position.length/3,Q=new He(H).multiplyScalar(b.gain),ve=U.attributes.position,Ce=U.attributes.normal,Ue=l(),Ie=l();be?_.copy(be):_.setFromEuler(F.set(Me,ue,Z,"YXZ"));for(let ye=0;ye<ve.count;ye++){if(V.fromBufferAttribute(ve,ye),V.x*=I,V.y*=z,V.z*=j,R.fromBufferAttribute(Ce,ye),b.size){let Ve=Ch(R.y)>.7,et=Ch(R.x)>.7?V.z:V.x,_t=Ve?V.z:V.y;b===u&&I>z&&I>j&&([et,_t]=[_t,et]),he.uv.push(Ue+et/b.size,Ie+_t/b.size)}else he.uv.push(0,0);V.applyQuaternion(_),R.applyQuaternion(_);let Ne=V.x+E,De=V.y+x,Oe=M-V.z;he.position.push(Ne,De,-Oe),he.normal.push(R.x,R.y,R.z);let ke=Rh(4-Ch(Ne),Oe,7-Oe),at=b===p||b===u?.86:1,ft=(1-.36*co(-ga(0,De)*5))*(1-.3*co(-ga(0,3.55-De)*3))*(1-.27*co(-ga(ke,0)*2.7)),Ct=.51+.55*co(-.22*((Ne-1)**2+(Oe-6.8)**2))+.3*co(-.28*((Ne-3.9)**2+(Oe-3.1)**2)),dt=ft*at*Ct*(R.y<-.5?.74:1.19);he.color.push(Q.r*dt,Q.g*dt,Q.b*dt)}if(U.index)for(let ye of U.index.array)he.index.push(ye+Le);else for(let ye=0;ye<ve.count;ye++)he.index.push(Le+ye)}let k=(b,H,E,x,M,U,I,z,j,Z,ue)=>Y(b,H,E,x,M,D,U,I,z,j,Z,ue),te=(b,H,E,x,M,U,I,z,j=0,Z=0)=>Y(b,H,E,x,M,new Jt(U,I,z,n?10:16),1,1,1,j,0,Z),L=(b,H,E,x,M,U,I,z=0,j=0)=>Y(b,H,E,x,M,new In(U,I,n?4:6,n?16:26),1,1,1,0,z,j),le=new de(0,1,0),ie=(b,H,E,x,M,U,I,z,j)=>{let Z=bx(U-E,I-x,z-M),ue=Z.length();Y(b,H,(E+U)*.5,(x+I)*.5,(M+z)*.5,new Jt(j,j,ue,n?6:10),1,1,1,0,0,0,P.setFromUnitVectors(le,Z.normalize()))},xe=(b,H,E,x,M,U,I=U,z=U)=>Y(b,H,E,x,M,new qn(1,n?9:16,n?6:10),U,I,z),ge=(...b)=>s.push(b),Ae=(b,H,E,x,M,U)=>{let I=new Go(x,M,U,1.7);return I.position.set(b,H,-E),r.add(I),I},se=(b,H,E,x,M,U)=>k(u,w,b,H,E,x,M,U),pe=[15521446,16769214,15518624,10342586][i],fe=(b,H,E,x,M,U)=>k(p,pe,b,H,E,x,M,U);k(u,12355677,0,3.62,3.5,8.2,.14,7.25);for(let b=0;b<8;b++){let H=b*.95+.17;se(0,3.435,H,8,.24,.145);for(let E of xn)se(E*3.8,3.26,H,.42,.111,.175),se(E*3.91,3.17,H,.26,.08,.15)}for(let b=0;b<4;b++){let H=b*1.75+.875,E=-3+b*2;for(let x=0;x<2;x++)fe(E,.89+x*1.78,-.09,2,1.78,.18),fe(-4.09,.89+x*1.78,H,.18,1.78,1.75)}for(let b of[0,1]){let H=(E,x,M,U,I,z,j,Z)=>b?k(E,x,4+I,U,3.2-M,Z,j,z):k(E,x,M+1,U,7+I,z,j,Z);for(let E of xn){let x=b?E>0?2.35:2.95:E>0?2.15:4.15;for(let M=0;M<2;M++)H(p,pe,E*(.85+x/2),.89+M*1.78,.1,x,1.78,.2)}H(p,pe,0,.455,.1,1.7,.91,.2),H(p,pe,0,3.27,.1,1.7,.58,.2),H(f,16769972,0,.907,-.055,2,.105,.39),H(u,w,0,3.016,-.026,1.96,.127,.15);for(let E of xn)H(u,A,.827*E,1.94,-.008,.112,2.06,.13),H(u,A,0,1.956+E*.98,.011,1.595,.08,.09),H(u,16763282,E*.414,1.93,.044,.023,1.925,.04);H(u,w,0,1.961,.013,.055,2,.095);for(let E=0;E<3;E++)H(u,A,0,1.48+E*.48,.045,1.58,.035,.048)}if(i===0||i===3){ie(m,v,-.21,3.081,6.766,2.21,3.081,6.766,.023);for(let b of xn){xe(m,v,1+b*1.21,3.081,6.766,.046);let H=new fn(1,1,31,23),E=H.attributes.position;for(let x=0;x<E.count;x++){let M=E.getX(x),U=E.getY(x)+.5,I=xa(26*M),z=1-co(-31*(U-.38)**2);E.setXYZ(x,1+b*(.926+M*(.135+.317*z)-.076*z),.279+U*2.788+.039*I*(1-U)**7,-6.752+(.03+.042*z)*I+.055*ps(6*U))}H.computeVertexNormals(),Y(y,i===0?10367009:15782290,0,0,0,H),L(m,v,1+b*.925,1.34,6.715,.112,.016,0,Dr),ie(m,v,1+b*1.014,1.36,6.662,1+b*1.096,1.106,6.641,.007),te(m,v,1+b*1.096,1.049,6.641,.013,.037,.122)}}let $=new it,O=[];for(let b=0;b<(n?380:750);b++){let H=l()*2;O.push(.22+l()*1.565-1.62*H,.985+l()*1.911-H,-7+H*2.147)}$.setAttribute("position",new Xe(O,3));let G=new Mn({transparent:!0,depthWrite:!1,blending:Ar,uniforms:{t:{value:0}},vertexShader:`
 uniform float t;varying float a;
 void main(){vec3 p=position;p.x+=.05*sin(.77*t+p.z*6.);p.y+=.08*sin(.37*t+p.x*7.);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(4./(-mv.z),.85,2.6);a=.37*abs(sin(t+position.y*3.))*smoothstep(.5,2.,-mv.z);}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.78,.44,a*(1.-smoothstep(.03,.5,length(gl_PointCoord-.5))));}"}),ae=new Yr($,G);ae.onBeforeRender=()=>G.uniforms.t.value=performance.now()*.001,r.add(ae),Ae(1,2.14,6.58,16768689,6.7,6.1),Ae(3.63,2.25,3.2,16772820,5.65,6.2);let J=new tt(new qn(25,32,16),new Mn({side:Sn,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float a=atan(d.x,-d.z);
  float h=d.y+.061*sin(10.*a)+.026*sin(19.*a);
  vec3 c=mix(vec3(3.4,2.84,2.22),vec3(1.24,1.86,2.39),smoothstep(0.,.3,d.y));
  c=mix(vec3(.94,.84,.50),c,smoothstep(-.074,-.066,h));
  c=mix(vec3(.44,.46,.232),c,smoothstep(-.09,-.08,h+.064*cos(a*13.)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));J.position.set(0,1.5,-3.5),r.add(J);let B=new Ft;r.add(B);let K=(b,H,E,x,M,U,I)=>{let z=new ai({color:I}),j=new tt(new ii(1,1),z);j.position.set(b,H,-E),j.scale.set(x,M,U),B.add(j)};for(let b=0;b<6;b++){let H=-6+b*2.32,E=13+l()*4;for(let x=0;x<3;x++)K(H+l()*.7,-.25+l()*.77,E+l(),.4,1.35+l()*1.36,.38,c([8816210,10719582,7565633]))}for(let b=0;b<9;b++)K(8+l()*4,-.25+l(),l()*14-2,.45,1.4+l()*.9,.38,7827524);for(let b of xn)k(u,w,b*3.975,.08,3.5,.06,.16,7),k(u,w,0,.08,3.5+b*3.47,8,.16,.061),k(u,A,b*.689,1.145,.083,.135,2.29,.172),k(u,w,b*.693,1.145,.184,.182,2.29,.054);let q=[10316604,14396272,12226149,8951941][i];for(let b of xn){for(let H of xn)se(3.971*b,1.75,3.5+H*3.47,.063,3.5,.062);k(u,q,b*3.975,.462,3.5,.037,.826,7),k(u,q,b*2.374,.462,.025,3.207,.826,.041);for(let H of[.171,.805,.874])k(u,H===.805?w:A,b*3.94,H,3.5,.082,.059,7),k(u,H===.805?w:A,b*2.412,H,.066,3.185,.057,.082);for(let H=0;H<8;H++)k(u,q,b*3.942,.493,.126+H*.963,.061,.632,.072);for(let H=0;H<4;H++)k(u,q,b*(1.009+H*.928),.493,.064,.071,.632,.057)}se(0,2.305,.119,1.655,.18,.207),se(0,2.41,.143,1.762,.055,.246),k(u,A,0,1.12,.048,1.24,2.24,.08);for(let b of xn)for(let H of[.57,1.661])se(b*.292,H,.095,.502,.891,.035),k(u,16038271,b*.292,H,.122,.427,.814,.038);k(m,S,.475,1.028,.154,.076,.248,.032),xe(m,v,.475,1.093,.202,.045);for(let b of[.42,1.86])k(m,S,-.443,b,.166,.368,.052,.024);function T(b,H,E){te(m,v,b,H+.017,E,.092,.074,.034),te(m,v,b,H+.106,E,.01,.031,.156),te(m,v,b,H+.197,E,.046,.031,.057),te(y,16770211,b,H+.312,E,.022,.024,.2),xe(h,16777164,b,H+.446,E,.013,.041,.013)}function ne(b,H,E,x,M){ge(b-E/2,b+E/2,H-x/2,H+x/2),k(u,A,b,M-.04,H,E,.08,x),se(b,M-.102,H,E-.059,.056,x-.06);for(let U of xn)for(let I of xn){let z=b+U*(E*.5-.119),j=H+I*(x*.5-.11);te(u,A,z,M*.4,j,.056,.034,M*.8),k(u,A,z,M-.18,j,.126,.209,.126);for(let Z of[.056,M-.3,M-.238])te(u,w,z,Z,j,.059,.062,.041)}}function re(b,H,E=0){if(ne(b,H,.45,.429,.454),E){for(let x of xn)se(b+.19*x,.717,H+.177*E,.05,.58,.04);for(let x of[.641,.83,.917])k(u,A,b,x,H+.177*E,.39,.059,.032)}}function oe(b,H,E,x=.23,M=12936761){let U=[[.002,0],[.23,0],[.29,.01],[.389,.47],[.33,.66],[.175,.82],[.172,.94],[.222,.991],[.14,.991],[.11,.84],[.01,.6]].map(([I,z])=>new $e(I*x,z*x));Y(g,M,b,H,E,new rr(U,16)),L(g,M,b+x*.348,H+x*.655,E,x*.209,x*.047);for(let I of[.51,.59])L(g,C,b,H+I*x,E,(.55-.354*I)*x,.013*x,0,Dr)}function X(b,H,E,x){k(u,A,b,E-.039,H,x,.078,.419);for(let M of xn)ie(u,w,b+M*x*.39,E-.296,H+.178,b+M*x*.39,E-.072,H-.117,.04)}function we(b,H,E,x){let M=b===1,U=b===2;function I(z,j,Z,ue,Me,be,he,Le){k(z,j,H+(M?Me:Z),ue,E+(M?Z:U?Me:-Me),M?Le:be,he,M?be:Le)}ge(H-(M?0:x/2),H+(M?.47:x/2),E-(M?x/2:U?0:.47),E+(M?x/2:U?.47:0)),I(u,5519910,0,1.435,.047,x,2.87,.072);for(let z of[.115,.56,2.93])I(u,A,0,z,.25,x+.066,.071,.498);I(u,w,0,.25,.245,x,.5,.42);for(let z of xn)I(u,A,z*.236*x,.325,.472,x*.44,.316,.031),I(u,w,z*.236*x,.325,.496,x*.389,.259,.024),I(m,v,z*.09,.371,.516,.036,.039,.046),I(u,11696466,z*(x-.09)/2,1.72,.249,.09,2.421,.4),I(u,A,z*(x-.09)*.5,1.72,.461,.048,2.27,.031);for(let z=0;z<6;z++){let j=.6+z*.386;I(u,13734738,0,j,.247,x,.041,.391);let Z=[8204833,9980718,10252354,4339497,3695971,5910060,11969650,9648436,4209202],ue=c(Z),Me=.235+l()*.089;for(let be=-x/2+.105;be<x/2-.15;){let he=.04+l()*.073;l()<.4&&(ue=c(Z),Me=.226+l()*.098);let Le=Me+.029*l(),Q=.38+l()*.051;if(be+he>=x/2-.086)break;I(y,ue,be+he/2,j+.021+Le*.5,Q-.125,he,Le,.25);for(let ve of[.186,.866])I(m,13410393,be+he/2,j+.021+Le*ve,Q+.003,he*.948,.008,.008);l()>.27&&(I(y,3679776,be+he/2,j+.021+Le*.67,Q+.002,he*.865,.049,.007),I(m,14988381,be+he/2,j+.021+Le*.67,Q+.007,he*.676,.007,.006)),be+=he+.004}}}if(i===0){for(let I=0;I<3;I++)we(1,-4,1.06+I*2.094,2.059);we(0,-2.667,7,1.62),we(0,-.975,7,1.65),we(0,2.968,7,1.68);for(let I of[-2.331,2.331])we(2,I,0,2.26);ne(-.829,4.504,2.314,1.146,.819),re(-.91,5.371,1);for(let I of[-1.53,-.126])k(u,w,I,.637,4.032,.59,.184,.143),k(u,A,I,.64,3.946,.523,.128,.038),xe(m,v,I,.64,3.901,.035);T(-1.66,.819,4.228),Ae(-1.661,1.274,4.24,16751946,.669,2.18);for(let I=0;I<4;I++){let z=.83+I*.072;k(y,C,.012,z+.031,4.284,.34,.055,.216);for(let j of xn)k(y,[8402218,11366465,3232588,5515288][I],.012,z+.031+j*.032,4.284,.352,.012,.232)}xe(m,3484965,-1.236,.875,4.664,.064,.068,.064),te(m,v,-1.236,.935,4.664,.041,.041,.022),ie(y,C,-1.236,.942,4.664,-1.413,1.331,4.73,.003);for(let I=0;I<19;I++){let z=I/18;ie(y,16773847,-1.301-.105*z,1.084+.23*z,4.694+.035*z,-1.308-.105*z-.03*ps(z*3.1415),1.111+.23*z,4.694+.035*z,.008)}for(let I of xn){k(y,7484196,-.848+I*.129,.849,4.67,.262,.059,.36,I*.089),k(y,C,-.848+I*.129,.876,4.67,.25,.021,.332,I*.089);for(let z=0;z<12;z++)k(y,8739896,-.848+I*.129,.889,4.57+z*.017,.139+.054*l(),.003,.003,I*.089)}let b=3,H=5.59;ge(2.584,3.416,5.174,6.006),te(u,A,b,.434,H,.086,.051,.765);for(let I of[.076,.754])te(u,w,b,I,H,.222,.272,.108);L(m,v,b,1.167,H,.431,.027,0,Dr),L(m,v,b,1.167,H,.39,.017,.335);let E=new qn(.354,86,48),x=E.attributes.position,M=[];for(let I=0;I<x.count;I++){let z=x.getX(I)*15,j=x.getY(I)*19,Z=x.getZ(I)*15,ue=ps(z+j*.49)+xa(j+ps(z*2)+Z*.6)+.52*xa(3*Z+j*1.94)+.44*ps(Z*6.09-z*4.37)+l()*.49,Me=new He(ue>.51?15252596:ue>.15?12492126:5146749);M.push(Me.r,Me.g,Me.b)}E.setAttribute("color",new Xe(M,3));let U=new tt(E,new yt({vertexColors:!0}));U.position.set(b,1.167,-H),U.castShadow=U.receiveShadow=!0,r.add(U);for(let I=-2;I<=2;I++)L(m,v,b,1.167+.355*ps(I*.383),H,.355*xa(I*.383),.003,0,Dr)}else if(i===1){ge(-3.48,-.45,5.863,7),k(f,13078884,-1.949,.134,6.477,3.04,.267,1.15),k(p,2365975,-1.949,.935,6.96,2.24,1.35,.105),Y(p,16767916,-1.949,2.688,6.678,new Jt(.74,1.958,1.67,4).rotateY(.7854),1,1,.286);for(let x of xn){k(f,13868915,-1.949+x*1.201,.942,6.605,.314,1.427,.759);for(let M of[.395,1.498])k(f,C,-1.949+x*1.201,M,6.608,.437,.172,.809)}se(-1.949,1.689,6.571,2.951,.226,.962),k(f,C,-1.949,1.864,6.516,3.103,.145,1.076);for(let x of xn)oe(-1.949+1.308*x,1.937,6.211,.346,13005633);ie(m,S,-1.949-1.23,1.426,6.422,-1.949+1.23,1.426,6.422,.023);for(let x of xn){let M=-1.949+.501*x;ie(m,S,M,1.447,6.426,M,.992,6.426,.012),xe(m,x>0?12014624:S,M,.798,6.426,.268,.191,.259),L(m,S,M,.889,6.426,.241,.024,0,Dr);for(let U of xn)ie(m,S,M+.229*U,.861,6.426,M,1.069,6.426,.015)}for(let x=0;x<12;x++){let M=-1.949+l()*1.726-.863,U=6.179+l()*.433;te(u,S,M,.343,U,.065,.052,.516,Dr,l()*.6),xe(g,14501155,M,.368,U,.073,.051,.067)}let H=Ae(-1.949,.549,6.038,16740392,3.78,3.691),E=new tt(new fn(1.829,.698),new Mn({transparent:!0,depthWrite:!1,side:ht,blending:Ar,uniforms:{time:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;
   float rand(vec2 u){return fract(sin(dot(u,vec2(115.57,93.39)))*3716.544);}
   float noise(vec2 uv){vec2 a=floor(uv),b=fract(uv);b=b*b*(3.-2.*b);return mix(mix(rand(a),rand(a+vec2(1.,0.)),b.x),mix(rand(a+vec2(0.,1.)),rand(a+1.),b.x),b.y);}
   void main(){
    vec2 q=vec2(p.x*19.+p.y*sin(p.y*8.+time*3.),p.y*2.-time*2.1);
    float n=noise(q+.4*noise(2.*q))+.45*noise(q*3.4)+.23*noise(5.2*q);
    float f=max(0.,n-.23-1.16*p.y)*smoothstep(.0,.12,p.y)*smoothstep(.0,.1,min(p.x,1.-p.x));
    gl_FragColor=vec4(vec3(1.82,.83*f,.112*f),smoothstep(.0,.81,f));
   }`}));E.position.set(-1.949,.687,-6.146),E.onBeforeRender=()=>{let x=performance.now()*.001;E.material.uniforms.time.value=x,H.intensity=3.62+.26*ps(9*x)+.32*xa(x*16.15)},r.add(E),ne(.416,3.815,2.135,.986,.787),re(-.237,3.058,-1),re(.998,4.618,1),re(1.881,3.857);for(let x=0;x<3;x++){let M=.107+x*.154;xe(g,x===2?13208391:15643249,M,.864,3.908,.098,.078,.216);for(let U=-1;U<=1;U++)ie(y,10047522,M-.048,.931,3.926+U*.073,M+.048,.931,3.883+U*.073,.006)}oe(-.348,.787,4.016,.344),oe(1.036,.787,3.82,.178,16768958);for(let x of xn)te(g,13998698,.581+x*.28,.812,3.53,.109,.089,.044);ge(-4,-3.38,1.701,5.466);for(let x of[.523,1.231,1.92]){k(u,A,-3.744,x,3.569,.489,.097,3.76);for(let M=0;M<7;M++)oe(-3.731,x+.049,2.078+M*.485,.294+.146*l(),c([11228980,14728845,4946292]))}for(let x of[1.782,5.356])se(-3.807,1,x,.19,2,.097);X(2.971,6.765,1.965,1.665);for(let x=0;x<3;x++){let M=2.483+.461*x;te(m,12869681,M,1.36,6.744,.208,.191,.112,0,Dr),L(m,v,M,1.36,6.68,.204,.013),te(m,7812113,M,1.36,6.676,.182,.182,.009,0,Dr),L(m,12869681,M,1.36,6.666,.141,.006),ie(m,S,M,1.569,6.75,M,1.905,6.75,.024)}}else{pp({box:k,cyl:te,rod:ie,ring:L,block:ge,wood:u,stone:f,clay:g,linen:y,metal:m},i);for(let b of[1.701,2.384]){X(-2.102,6.749,b,3.036);for(let H=0;H<7;H++){let E=-3.329+H*.397;i===3?(te(u,A,E,b+.165,6.774,.071,.071,.33),te(y,c([12931639,11893829,5207156,16770238]),E,b+.157,6.774,.132,.132,.249)):H%3===0?oe(E,b,6.772,.234):(k(u,A,E,b+.116,6.74,.366,.23,.332),k(m,S,E,b+.126,6.567,.063,.069,.021))}}for(let b of[-2.59,2.59]){se(b,.421,.395,1.99,.842,.77),ge(b-.995,b+.995,0,.784);for(let H of xn)k(u,A,b+H*.477,.454,.786,.882,.668,.048),xe(m,v,b+H*.152,.476,.827,.043);k(u,A,b,.861,.391,2.081,.084,.817),oe(b-.681,.903,.38,.313),T(b+.359,.903,.408)}}let ee=i===0||i===2;k(g,3679254,0,-.047,3.5,8,.081,7);let ce=ee?34:22,_e=ee?7:19,me=8/ce,N=7/_e;for(let b=0;b<ce;b++)for(let H=0;H<_e;H++){let E=-4+me*(b+.5),x=N*(H+.5),M=1;for(let[I,z,j,Z]of s)M=Rh(M,.56+.44*Rh(1,yx(ga(0,E-z,I-E),ga(0,x-Z,j-x))*1.35));let U=new He(ee?i===0?15509865:14069379:c([13272660,14914663,13269588,13930856])).multiplyScalar(M*(.84+.32*l()));k(ee?u:f,U,E,-.012,x,me-.005,.024,N-.004)}for(let[b,H]of o){if(!H.index.length){b.dispose();continue}let E=new it;E.setIndex(H.index);for(let M of["position","color","normal","uv"])E.setAttribute(M,new Xe(H[M],M==="uv"?2:3));let x=new tt(E,b);x.receiveShadow=!0,x.castShadow=b!==h,r.add(x)}return o.clear(),{room:r,blocks:s,name:mp[i]}}var ms=[[-104,1147,936,.2,92,92,92,0,0],[-102,1136,931,15,90,104,69,0,0],[-98,1122,921,24,85,110,53,0,0],[-92,1100,900,32,80,114,34,0,0],[-85,1076,878,40,69,114,12,0,0],[-78,1051,853,46,51,112,-12,0,0],[-71,1025,833,50,35,112,-50,0,0],[-65,1004,814,54,24,114,-60,0,0],[-60,987,801,56,18,118,-67,0,0],[-56,972,786,57,15,118,-70,0,0],[-53,960,773,58,13,116,-72,0,0],[-51,952,767,59,12,117,-73,0,0],[-47,938,753,60,10,120,-74,0,0],[-43,923,740,61,8,121,-75,0,0],[-39,909,724,62,7,120,-76,0,0],[-34,891,705,63,6,118,-77,0,0],[-30,875,689,64,6,116,-78,2,0],[-27,864,679,64.5,5,114,-79,14,0],[-23,849,665,65,5,113,-81,21,0],[-19,832,649,65.7,5,112,-82,23,0],[-15,816,632,66,6,111,-84,22,0],[-10,796,611,67,7,110,-86,20,0],[0,758,575,68,7,109,-89,15,0],[10,719,542,68,9,108,-91,9,0],[18,686,522,67,11,107,-92,4,0],[25,659,510,66,12,107,-93,2,0],[32,631,488,65,12,109,-94,1,1],[38,606,464,65,11,113,-94,1,6],[45,578,440,65,10,115,-94,0,12],[53,545,412,65.5,10,114,-93,0,16],[64,500,369,66.2,10,111,-91,0,20],[76,451,326,66,11,108,-88,0,23],[87,406,279,65,13,102,-83,0,25],[97,365,238,64,15,95,-78,0,25],[104,337,215,63,15,90,-74,0,26],[111,300,192,62,16,94,-69,0,25],[119,242,152,61,16,96,-60,0,23],[128,176,112,60,15,92,-51,0,19],[137,121,78,59,14,85,-37,0,10],[146,67,48,42,12,66,-19,0,5],[151,46,33,24,15,44,1,0,0],[154,40,28,.1,21,21,21,0,0]],{sin:_n,cos:fi,exp:Sx,abs:uo,max:Qn,min:Nc,PI:Ur,sqrt:xy}=Math,Ke=(i,e)=>Sx(-i*i/(e*e)),ze=(i,e,t)=>{let n=Qn(0,Nc(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Fc(i){let e=0;for(;e<ms.length-2&&ms[e+1][0]<i;)e++;let t=ms[Qn(0,e-1)],n=ms[e],r=ms[e+1],s=ms[Nc(ms.length-1,e+2)],o=r[0]-n[0],a=(i-n[0])/o;return n.map((l,c)=>l+a*a*(3-2*a)*(r[c]-l)+o*a*(1-a)*((1-a)*(r[c]-t[c])/(r[0]-t[0])-a*(s[c]-l)/(s[0]-n[0])))}function Ih(i,e){let[t,n,r,s,o,a,l,c,d]=e,u=_n(i),f=fi(i),p=uo(i),g=uo(u),y=ze(-103,-76,t)*ze(146,102,t),m=s+y*(4.3+3.25*Ke(t+53,24)),h=g*m,w=Ke(t-44,16),A=Ke(t+49,12),v=f>0?o+(a-o)*Math.pow(f,.91):o+(o-l)*f,S=ze(-47,-82,t)*ze(-104,-84,t)*ze(.7,1.92,p);v+=S*(36-o)*.34;let C=m*u+S*u*(2.8*Ke(t+80,17));if(f>0){let ne=Ke(h-31,18)*Ke(t-24,14),re=Ke(h-31,12.6)*Ke(t-25,6.4),oe=Ke(h-12,5.2)*Ke(t+21.6,6.4),X=Ke(t+20,8.4),we=Ke(h-43,10)*Ke(t-24,6),ee=Ke(h,21)*(1.9*Ke(t+47,3)+1.25*Ke(t+56,3)-1.5*Ke(t+51,1.65));v+=ze(0,.42,f)*((c+3*X)*Ke(h,7.3+2.4*X)+5.8*oe-1.5*Ke(h-10,2.9)*Ke(t+24,1.7)+7.3*Ke(h-43,19)*Ke(t-5,20)+5.2*Ke(h-47,16)*Ke(t-25,18)-8.6*ne+4.8*re-1.4*Ke(h-31,14)*Ke(t-33,2.4)+1.75*we+3.6*Ke(h-34,22)*w+1*Ke(h-27,9)*Ke(t-19,1.7)-4.45*Ke(h-36,24)*Ke(t+49,30)-3.65*Ke(h-24,6)*A+ee-1.25*Ke(h,2.3)*Ke(t+36,5)+4*Ke(h-39,24)*Ke(t-70,31)+3.5*Ke(h-42,19)*Ke(t+76,12)+1.8*Ke(h-18,15)*Ke(t+70,10)-1.1*Ke(h-(16-(t+25)*.34),3.5)*Ke(t+42,14))}let D=ze(97,117,t),V=ze(.72,1.4,p)*ze(27,79,t),R=ze(1.78,2.1,p)*ze(-70,-14,t),_=Qn(D,V,R),P=Qn(R*(29+24*ze(-39,46,t))*ze(133,43,t),V*(16+1.04*d)*ze(148,78,t)),F=ze(64,123,t)*ze(151,117,t),Y=Ke(t-117,15)*Ke(p,.85),k=_*ze(154,134,t)*(2.37*_n(i*14+1.75*_n(t*.12))+1.99*fi(i*16-t*.21)+1.45*_n(i*27-t*.22+2.8*_n(i*9+t*.07))+.64*_n(i*41+t*.38+_n(t*.18)*2.8)),te=(34+8*Ke(t-64,34))*ze(148,78,t)+3*Ke(p-1.8,.4),L=ze(.9,1.45,p)*ze(2.42,1.98,p)*ze(27,53,t)*ze(146,114,t);P+=L*(te-P),P+=5.7*Ke(p-1.96,.25)*Ke(t-41,15),P+=17.8*Ke(p-1.63,.24)*Ke(t-37,9),P-=3.55*Ke(p-1.34,.28)*Ke(t-67,26),C+=u*(P+k+F*4.3),v+=f*(_*6.2*ze(154,139,t)+k+F*1.42)-3.7*Y;let ie=534-16.3*Ke(t+19,30)-12*Ke(t+64,38)+10*ze(20,104,t)+C*(4.265+.15*Ke(t-28,26)-.17*ze(18,70,h)),xe=n-26*ze(18,104,t)*ze(148,108,t)+10*Ke(t+49,31);ie+=C*(.27*ze(30,57,t)*ze(126,98,t)+.08*ze(87,123,t)),ie-=C*(.33*ze(70,107,t)+.3*ze(108,133,t))*ze(.64,1.18,p);let ge=862-3.87*v,Ae=r,se=ze(-5,13,t)*ze(58,40,t);ge+=se*ze(1.41,1.05,p)*Qn(0,581+(p-.7)*196-ge);let pe=ze(36,12,v)*ze(-45,-23,v)*ze(58,24,t)*ze(-37,-18,t);ge+=(860-3.72*v-ge)*pe,Ae+=(621-t*3.47-Ae)*pe;let fe=ze(31,11,v)*ze(-52,-25,v)*ze(-11,-26,t)*ze(-62,-48,t);Ae+=(751-(t+26)*1.76-Ae)*fe,ge-=15*fe;let $=ze(-16,-52,t),O=ze(.69+.29*se-.24*$,1.26+.07*se-.265*$,p),G=ze(29,57,t)*ze(151,125,t),ae=ze(.58,.94,p);ge+=G*ae*(735+282*(p-1)-ge),t>33&&(ge+=21*ze(35,48,t)*ze(1.73,1.32,p)),O*=1-.94*G*ze(1.38,1.04,p);let J=ze(40,21,t)*ze(-48,-17,t)*ze(1.94,1.42,p);ge-=J*Qn(0,ge-780);let B=962+1.28*C+5*fi(.071*t)+8*_n(.061*C+.061*t),K=305-t*1.35+13*_n(.08*C+.036*t)+11*_n(.052*C-.041*t)+6*fi(.107*C+.039*t)+64*ze(55,104,t),q=Qn(ze(2.02,2.55,p)*ze(-87,-54,t),ze(1.4,2.05,p)*ze(68,114,t),ze(126,145,t));q=Qn(q,ze(1.68,1.94,p)*ze(-75,-32,t)*ze(45,22,t)),q=Qn(q,ze(949,1017,ge)*ze(-82,-64,t)*ze(46,13,t)),t<4&&(q*=ze(-90,-66,t)),t<34&&(q=Qn(q,ze(1.78,1.98,p)*ze(-72,-42,t)*ze(34,28,t)));let T=ze(18,32,t)*ze(63,47,t)*ze(1.36,1.7,p);return Ae-=T*62,ge+=ze(18,35,t)*ze(48,37,t)*ze(1.03,1.31,p)*ze(1.78,1.32,p)*71,q=Qn(q,ze(1.76,1.95,p)*ze(-62,-26,t)*ze(43,24,t)),{x:C,y:t,z:v,u:ie,v:xe,sx:ge,sv:Ae,bu:B,bv:K,w:O,w2:q,hair:_,a:p}}function xp(i,e,t,n){let r=new it,s=[],o=[],a=[],l=[],c=[];for(let d=0;d<=t;d++)for(let u=0;u<=e;u++){let{x:f,y:p,z:g,u:y,v:m,sx:h,sv:w,bu:A,bv:v,w:S,w2:C}=i(u/e,d/t);if(s.push(.001*f,.001*p,.001*g),o.push(y/1086,1-m/1448),a.push(h/1448,1-w/1086,S),l.push(A/1448,1-v/1086,C),u<e&&d<t){let D=u+d*(e+1);c.push(D,D+1,D+e+1,D+1,D+e+2,D+e+1)}}r.setIndex(c);for(let[d,u,f]of[["position",s,3],["uv",o,2],["sideProj",a,3],["rearProj",l,3]])r.setAttribute(d,new Xe(u,f));if(r.computeVertexNormals(),n){let d=r.attributes.normal;for(let u=0;u<=t;u++){let f=u*(e+1),p=new de().fromBufferAttribute(d,f).add(new de().fromBufferAttribute(d,f+e)).normalize();d.setXYZ(f,p.x,p.y,p.z),d.setXYZ(f+e,p.x,p.y,p.z)}}return r}function _p(i){let e=new Ft,t=i("headFront.webp"),n=i("headSide.webp");t.anisotropy=n.anisotropy=8;let r={value:new $e},s=new de,o=new cn({map:t,roughness:.83,metalness:0,side:ht});o.onBeforeCompile=u=>{u.uniforms.profileMap={value:n},u.uniforms.gaze=r,u.vertexShader=`attribute vec3 sideProj,rearProj; varying vec3 vSideProj,vRearProj;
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
#include <opaque_fragment>`)};function l(u,f){if(f==="Padiglione"){let{uv:g,sideProj:y}=u.attributes;for(let m=0;m<y.count;m++)g.setXY(m,y.getX(m),y.getY(m))}let p=new tt(u,f==="Padiglione"?a:o);p.name=f,p.castShadow=!0,p.receiveShadow=!0,e.add(p)}let c=159,d=Array.from({length:c+1},(u,f)=>Fc(-104+258*f/c));l(xp((u,f)=>Ih(Ur*(2*u-1),d[Math.round(f*c)]),176,c,!0),"Giacomo \xB7 volto"),e.children[0].onBeforeRender=(u,f,p)=>{p.getWorldPosition(s),e.worldToLocal(s);let g=ze(2.1,1.5,s.length())*ze(.21,.88,s.normalize().z);r.value.set(Qn(-18,Nc(18,s.x*43))*g,Qn(-3.5,Nc(3.5,-s.y*29))*g)};for(let u of[1,-1])l(xp((f,p)=>{let g=u*2*Ur*f,y=Ur*p-Ur/2,m=_n(y),h=1+31*m,w=-4.5-6.5*m+20*_n(g)*fi(y)*(1+.14*m),A=74-.31*w+12*fi(g)*fi(y)+1.2*m;if(fi(g)>0){let v=Math.hypot((w+5+6*m)/20,m);A+=fi(g)*(3.25*Ke(v-.8,.15)-3.8*Ke(v,.4)-2.9*Ke(w-11,6.5)*Ke(h,12))}return{x:u*A,y:h,z:w,u:530+u*A*4.6,v:760-4*h,sx:866-3.96*w,sv:613-h*3.68,bu:0,bv:0,w:1,w2:0}},40,28,!0),"Padiglione");return e.add(wx()),e.add(Tx(t)),e}function wx(){let i=217511,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=new it,n=[],r=[],s=[],o=[],a=12;for(let c=0;c<392;c++){let d=(2*e()-1)*Ur,u=uo(d),f=d>0?1:-1,p=u<1.27?121:u<1.99?44:-57,g=p+e()*(146-p),y=f*(.23+.36*e()),m=e()*6.28;u<1.16&&(y=-.45);let h=u<1.16?18*e()+5:(e()-.63)*46,w=1.88+e()*4.76;c%18===0&&(w+=2.5);let A=e();for(let v=0;v<3;v++){let S=n.length/3,C=g+e()*4,D=m+e()*.45,V=1.3+e()+1.45*ze(1.27,2.2,u),R=(.104+e()*.24)*(v===0?1.6:.78)*(1+.29*ze(1.64,2.28,u)),_=new He(2693393).lerp(new He(7820347),.15*e()+.8*A*A),P=e()*.37;for(let F=0;F<=a;F++){let Y=F/a,k=d+y*(Y-.5)+.03*fi(D+4*Y),te=Math.max(-60,Math.min(153.5,C+(h*(Y-.5)+V*2.24*_n(D+6.8*Y))*ze(155,126,C))),L=Ih(k,Fc(te)),le=_n(Y*Ur)*(w+1.74*_n(Y*5+D)+v*.5+1.92)-3,ie=new de(_n(k),.5*(te-60)/82+2.5*ze(128,155,te),fi(k)).normalize(),xe=new de().crossVectors(ie,new de(fi(k),.33,-_n(k))).normalize().multiplyScalar(R*_n(Ur*Y)),ge=.55+P+.24*_n(Y*6.28+D);for(let se of[-1,1])n.push((L.x+le*ie.x+se*xe.x)*.001,(L.y+le*ie.y+se*xe.y)*.001,(L.z+le*ie.z+se*xe.z)*.001),r.push(ie.x,ie.y,ie.z),s.push(_.r*ge,_.g*ge,_.b*ge);let Ae=S+2*F;F<a&&o.push(Ae,Ae+2,Ae+1,Ae+1,Ae+2,Ae+3)}}}t.setIndex(o);for(let[c,d]of[["position",n],["normal",r],["color",s]])t.setAttribute(c,new Xe(d,3));let l=new tt(t,new cn({roughness:.92,vertexColors:!0,side:ht}));return l.name="Riccioli",l.material.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.63+outgoingLight*.235;
#include <opaque_fragment>`)},l.receiveShadow=!0,l}function Tx(i){let e=new it,t=[],n=[],r=[],s=[],o=[];function a(p,g){let y=25+(659-g)*.25;for(let A=0;A<2;A++)y+=(Fc(y)[1]-g)*.25;let m=Fc(y),h=Math.asin((p-534)/275),w;for(let A=0;A<4;A++)w=Ih(h,m),h+=(p-w.u)/(240*fi(h));return w}let l=9,c=26;for(let p of[1,-1])for(let g=0;g<=l;g++)for(let y=0;y<=c;y++){let m=y/c*2-1,h=Math.pow(Qn(0,1-m*m),.88),w=(p===1?665:395)+73*m,A=667-3*p*m,v=A-35*h-2,S=A+17*h+2,C=g/l,D=a(w,v-8+8*C),V=a(w,v-8+(S-v+8)*C),R=.31+.88*_n(Ur*C)*h;t.push(.001*D.x,.001*D.y,.001*(D.z+R)),n.push(.001*V.x,.001*V.y,.001*(V.z+R)),r.push(w/1086,1-(v-14+15*C)/1448);let _=g===l?.23:g===l-1?.58:.75;o.push(_,_,_);let P=t.length/3-1;g<l&&y<c&&s.push(P,P+c+1,P+1,P+1,P+c+1,P+c+2)}for(let p of[1,-1])for(let g=0;g<46;g++){let y=(g/45*1.83-.88)*p,m=Math.pow(Qn(0,1-y*y),.88),h=(p===1?665:395)+73*y,w=667-3*p*y,A=a(h,w-35*m-2),v=a(h,w+17*m+2),S=(.65+.35*_n(g*57.73))*m,C=t.length/3;for(let D=0;D<3;D++){let V=D/2,R=.35+V*(2.4+2.1*S),_=V*(V*3.15-1.86)*S;for(let F of[-1,1]){let Y=(1-V)*F*.092+p*V*(1+.8*p*y);t.push((A.x+Y)*.001,(A.y+_)*.001,(A.z+R)*.001),n.push((v.x+Y)*.001,(v.y+_-2*V)*.001,(v.z+R)*.001),r.push(h/1086,1-631/1448),o.push(.109,.074,.061)}let P=C+D*2;D<2&&s.push(P,P+2,P+1,P+1,P+2,P+3)}}let d=new Xe(t,3),u=new Xe(n,3);e.setIndex(s),e.setAttribute("position",u),e.computeVertexNormals(),e.setAttribute("position",d),e.setAttribute("uv",new Xe(r,2)),e.setAttribute("color",new Xe(o,3)),e.morphAttributes.position=[u];let f=new tt(e,new cn({map:i,roughness:.83,vertexColors:!0,side:ht}));return f.name="Palpebre",f.receiveShadow=!0,f.material.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,diffuseColor.rgb*.76);
#include <opaque_fragment>`)},f.onBeforeRender=()=>{let p=performance.now()*.001%13.71,g=Math.min(uo(p-3.2),uo(p-7.8),uo(p-12.07));f.morphTargetInfluences[0]=1-ze(.017,.125,g)},f}var{sin:Be,cos:st,abs:Ui,PI:on,sqrt:vp,pow:ho,min:Oc,max:tn}=Math,Ni=on*2,gs=(...i)=>new de(...i),Ph=i=>Oc(1,tn(0,i)),gt=i=>(i=Ph(i),i*i*(3-2*i)),bt=(i,e,t)=>i+(e-i)*t,_a=.843;function Bc(i){return e=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],r=i[t+1],s=i[tn(0,t-1)],o=i[Oc(i.length-1,t+2)],a=r[0]-n[0],l=Ph((e-n[0])/a);return n.map((c,d)=>bt(c,r[d],gt(l))+a*l*(1-l)*((1-l)*(r[d]-s[d])/(r[0]-s[0])-l*(o[d]-c)/(o[0]-n[0])))}}function yp(i=!1){let e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d"),r=n.createImageData(t,t),s=37,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let l=0;l<t;l++)for(let c=0;c<t;c++){let d=4*(l*t+c),u=o()-.5,f=212+20*Be((c+l)*on*.5)+10*Be(l*on*.5)*st(c*on*.5)+44*u+3*Be((c*31+l*3)*Ni/t);r.data[d]=r.data[d+1]=r.data[d+2]=f,r.data[d+3]=255}if(!i)for(let l of[4,16,64]){let c=t/l,d=Float32Array.from({length:c*c},()=>o()-.5);for(let u=0;u<t;u++)for(let f=0;f<t;f++){let p=Math.floor(f/l),g=Math.floor(u/l),y=(p+1)%c,m=(g+1)%c,h=gt(f/l-p),w=gt(u/l-g),A=22*bt(bt(d[p+g*c],d[y+g*c],h),bt(d[p+m*c],d[y+m*c],h),w),v=4*(f+t*u);r.data[v]+=A,r.data[v+1]+=A,r.data[v+2]+=A}}if(n.putImageData(r,0,0),!i){n.strokeStyle="rgba(255,255,255,.29)";for(let l=0;l<3200;l++){let c=o()*512,d=o()*512,u=1.5+5*o(),f=o()*Ni;n.lineWidth=.5+o()*.71,n.beginPath(),n.moveTo(c,d),n.lineTo(c+st(f)*u,d+Be(f)*u),n.stroke()}}if(i){n.globalCompositeOperation="multiply";for(let l=-1;l<=8;l++)for(let c=-1;c<=4;c++){n.save(),n.translate(c*128+(l&1)*64,l*64),n.beginPath(),n.moveTo(0,-62);for(let d=0;d<4;d++)n.bezierCurveTo(4,-33,22,-25,35,-21),n.bezierCurveTo(62,-14,54,0,64,0),n.rotate(on/2);n.strokeStyle="#ad8455",n.lineWidth=4,n.stroke();for(let d=0;d<8;d++)n.rotate(on/4),n.fillStyle=d%2?"#b48d65":"#9c7346",n.beginPath(),n.ellipse(0,-17,4,d%2?9:14,.08,0,Ni),n.fill(),n.lineWidth=2,n.beginPath(),n.ellipse(0,-17,7,d%2?12:18,.08,0,Ni),n.stroke();for(let d=0;d<8;d++)n.rotate(on/4),n.beginPath(),n.moveTo(3,-19),n.bezierCurveTo(12,-35,18,-22,12,-17),n.bezierCurveTo(16,-24,9,-24,6,-14),n.fillStyle=d%2?"#bc9365":"#cfaa80",n.fill(),n.beginPath(),n.arc(0,-39,2.4,0,Ni),n.fill();n.restore()}}let a=new Rn(e);return a.wrapS=a.wrapT=un,a.colorSpace=Ht,a.anisotropy=4,a}function bp(i,e){let t=(se,pe=0,fe=0,$=0)=>{let O=new Ft;return se?.add(O),O.position.set(pe,fe,$),O},n=t(),r=t(n,0,_a),s=t(r,0,-_a),o=yp(),a=yp(!0);function l(se,pe=null,fe=.86,$=0){return new cn({map:pe,color:se,roughness:fe,metalness:$,side:ht,vertexColors:!0,bumpMap:pe,bumpScale:pe?45e-5:0})}let c=l(2043203,o,.78),d=l(3157296,o),u=l(16768935,a,.45,.12),f=l(1315610,null,.435),p=l(14919052,null,.71),g=l(16775402,o),y=l(12950112,null,.29,.56);function m(se,pe,fe,$,O,G=1,ae=1,J=!1,B=!1){let K=[],q=[],T=[],ne=[];for(let X=0;X<=$;X++)for(let we=0;we<=fe;we++){let ee=we/fe,ce=X/$,[_e,me,N,b=1,H=b,E=b]=O(ee,ce);if(K.push(_e,me,N),T.push(ee*G,ce*ae),q.push(b,H,E),we&&X){let x=X*(fe+1)+we;B?ne.push(x-fe-2,x,x-fe-1,x-fe-2,x-1,x):ne.push(x-fe-2,x-fe-1,x,x-fe-2,x,x-1)}}let re=new it;re.setIndex(ne);for(let[X,we,ee]of[["position",K,3],["uv",T,2],["color",q,3]])re.setAttribute(X,new Xe(we,ee));if(re.computeVertexNormals(),J){let X=re.attributes.normal;for(let we=0;we<=$;we++){let ee=we*(fe+1),ce=ee+fe,_e=gs().fromBufferAttribute(X,ee).add(gs().fromBufferAttribute(X,ce)).normalize();for(let me of[ee,ce])X.setXYZ(me,_e.x,_e.y,_e.z)}}let oe=new tt(re,pe);return oe.castShadow=oe.receiveShadow=!0,se.add(oe),oe}function h(se,pe,fe,$=32,O=30,G=null,ae=3){let J=Bc(fe);return m(se,pe,$,O,(B,K)=>{let q=Ni*B,[T,ne,re,oe,X]=J(bt(fe[0][0],fe.at(-1)[0],K));return G?G(q,T,ne,re,oe,X,K):[oe+ne*Be(q),T,X+re*st(q)]},ae,ae,!0)}function w(se,pe,fe,$,O,G,ae,J,B=1,K=0,q=16){return m(se,pe,q,Math.ceil(q*.72),(T,ne)=>{let re=T*Ni,oe=(ne-.5)*on,X=G*Be(re)*st(oe),we=ae*Be(oe);return[fe+X*st(K)-we*Be(K),$+we*st(K)+X*Be(K),O+J*st(re)*st(oe),B]},1,1,!0)}function A(se,pe,fe,$,O=.55,G=20){let ae=new Jr(fe.map(K=>gs(...K))),J=ae.computeFrenetFrames(G,!1),B=ae.getSpacedPoints(G);m(se,pe,6,G,(K,q)=>{let T=Math.round(q*G),ne=Ni*K;return[...B[T].clone().addScaledVector(J.normals[T],$*st(ne)).addScaledVector(J.binormals[T],$*Be(ne)).toArray(),O]},1,3,!0)}function v(se){let pe=new Map;for(let fe of[...se.children])if(fe.isMesh){let $=fe.material;pe.has($)||pe.set($,[]),pe.get($).push(fe.geometry),se.remove(fe)}for(let[fe,$]of pe){let O=new tt(Gi($),fe);O.castShadow=O.receiveShadow=!0,se.add(O),$.forEach(G=>G.dispose())}}let S=e.children[0]?.material?.map,C=S?l(16774635,S,.76):p;S&&(C.bumpMap=null);let D=h(s,C,[[1.32,.076,.069,0,.026],[1.39,.058,.059,0,.043],[1.47,.053,.054,0,.071],[1.537,.055,.054,0,.077]],32,14,(se,pe,fe,$,O,G,ae)=>{let J=.0015*st(6*se+4*ae)+7e-4*Be(ae*51+Be(se*6)),B=1.04-.31*gt((ae-.62)*2.6)-.22*tn(0,st(se))-.035*st(se*6+ae*3)-.2*gt((.45-ae)*8);return[O+(fe+J)*Be(se),pe,G+($+J)*st(se),B,B*.93,B*.88]});if(S){let{uv:se,position:pe}=D.geometry.attributes;for(let fe=0;fe<pe.count;fe++)se.setXY(fe,(539+3400*pe.getX(fe))/1086,1-(1242+1170*(1.419-pe.getY(fe)))/1448)}let V=Bc([[.84,.138,.096,.004],[.89,.15,.098,.005],[.98,.126,.093,.012],[1.045,.128,.088,.011],[1.155,.146,.095,.017],[1.217,.158,.103,.016],[1.28,.164,.101,.015],[1.335,.14,.08,.017],[1.385,.055,.056,.052]]);function R(se,pe){let[,fe,$,O]=V(pe),G=.0025*Be(102*pe+4*se)*gt((1.19-pe)*8);return[(fe+G)*Be(se),pe,($+G)*st(se)+O]}m(s,u,40,45,(se,pe)=>{let fe=bt(-on,on,se),[$,O,G]=R(fe,bt(.932,1.35,pe));return O+=(tn(0,.024-.071*Ui(fe))+.012*gt((Ui(fe)-.29)*4))*(1-pe)**8,G+=.0021*Be(O*135+Be(fe*3)*2)*tn(0,st(fe))*gt((1.16-O)*8),[$,O,G,.48+.65*tn(0,st(fe))-.17*gt((Ui(fe)-.29)*7)]},4.1,2.05,!0),m(s,g,24,24,(se,pe)=>{let fe=(2*se-1)*(.04+.46*pe),$=bt(1.172,1.368,pe),[O,,G]=R(fe,$);return[O,$,G+.004+Be(se*on*10)*8e-4,1.18+.09*Be(se*on*10)-.4*pe**3]},.85,1.5);for(let se of[-1,1])m(s,u,6,25,(pe,fe)=>{let $=bt(1.17,1.31,fe),O=se*(.028+.391*fe+.117*pe),[G,,ae]=R(O,$);return[G,$,ae+.007+.005*pe,1.25-.53*pe]},.18,1.32,!1,se<0);A(s,u,[[.008,.944,.106],[.008,.985,.111],[.008,1.04,.104],[.008,1.173,.117]],.0021,.55);for(let se=0;se<6;se++){let pe=.966+se*.037;w(s,y,0,pe,R(0,pe)[2]+.006,.006,.006,.004,1,0,12)}for(let se of[-1,1]){let pe=(fe,$)=>{let O=bt(1.174,1.31,$),G=se*(.029+.376*$+fe),[ae,,J]=R(G,O);return[ae,O,J+.008+.005*fe/.117]};A(s,u,Array.from({length:20},(fe,$)=>pe(.012,$/19)),.0015,1.39,24),A(s,u,Array.from({length:20},(fe,$)=>pe(.105,$/19)),.0013,.47,24),m(s,u,12,3,(fe,$)=>{let[O,G,ae]=R(se*(.138+.32*fe),1.009+.009*fe+.007*$);return[O,G,ae+.006,.4+.76*$]},.26,.033,!1,se<0)}h(s,g,[[1.325,.072,.069,0,.044],[1.377,.07,.065,0,.057],[1.398,.065,.069,0,.058]],44,16,(se,pe,fe,$,O,G,ae)=>[fe*Be(se),pe-.035*st(se)*ae**2,G+$*st(se),.78]);for(let se of[-1,1]){let pe=function(fe,$){let O=bt(.202,on,fe),G=1-gt(fe*3.6),ae=.068-.005*fe+.008*$+.008*$*G,J=1.374+.009*fe+(.041+.032*Be(on*fe)+.008*fe)*$+.007*fe**2,B=se*(ae*Be(O)+.01*G*$),K=.059+ae*st(O)+(.004+.03*$*$)*G;return[B,J,K,1.02+.33*$-.25*fe+.16*G]};m(s,g,25,13,pe,1.1,.62,!1,se<0),A(s,g,Array.from({length:25},(fe,$)=>pe($/24,1).slice(0,3)),85e-5,1.1,24)}let _=l(2434347,o,.37);_.bumpScale=19e-5,h(s,_,[[1.31,.069,.063,0,.054],[1.337,.091,.087,0,.052],[1.367,.083,.09,0,.054],[1.398,.084,.095,0,.055]],68,33,(se,pe,fe,$,O,G,ae)=>{let J=ae*25+2*Be(se*2+.9*ae)+1.47*Be(6*se+ae*5),B=(.003*Be(J)+.0015*st(5*se-ae))*(1-.6*ae**3);return[(fe+B)*Be(se),pe-.004*st(se)+8e-4*Be(se*5+ae*4)-.002*Be(2*se+.9),G+($+B)*st(se),.76+.47*Be(J)]});for(let se of[-1,1])for(let pe=0;pe<2;pe++)m(s,_,22,20,(fe,$)=>{let O=.006+.013*$+.003*Be($*on*2+pe),G=Ni*fe,ae=st(G)*O+.004*Be(G*3+pe),J=Be(G)*(.007+$*.007+.003*Be($*11+pe))+.005*Be(12*$+3*G);return[se*(.008+$*.049+.005*Be(G)*$+.006*Be(1.4*$*on)),1.331+ae+(.009-pe*.026)*$+.003*se,.155+J-.009*$-.009*pe,.86+.31*Be(G*3)]},1,1,!0,se>0);w(s,_,.001,1.33,.157,.017,.019,.014,.86,.2,24);for(let se=0;se<4;se++)A(s,_,[[-.012+se*.006,1.344,.162],[-.008+se*.006,1.329,.17],[-.003+se*.006,1.312,.161]],.0028,1.35,12);let P=Bc([[.442,.217,.166,-.033,.54],[.55,.213,.154,-.029,.528],[.72,.199,.152,-.013,.52],[.874,.178,.127,.001,.47],[.97,.151,.11,.008,.433],[1.04,.143,.104,.009,.424],[1.16,.167,.113,.012,.45],[1.255,.188,.113,.012,.437],[1.304,.196,.103,.008,.442],[1.332,.183,.096,.008,.5],[1.365,.136,.089,.018,.64],[1.392,.081,.077,.05,.58]]),F=(se,pe,fe)=>{let[,$,O,G,ae]=P(fe),J=bt(ae,on,pe),B=se*J,K=gt((.947-fe)*2.55),q=.0058*K*Be(J*19+.6*Be(fe*15+J))+.011*K*Be(10.45*J+1.1*fe)+.0015*Be(J*7+fe*56)*gt((1.3-fe)*10);q+=.0016*Be(11*J+Be(fe*5))-.006*tn(0,1-Ui(J-2.09)*15)*(1-gt((fe-1.2)*9)),q+=.004*gt((fe-1.11)*9)*Be(7*J+3*fe),q+=.0037*Be(fe*35+16*J+Be(J*7))*gt((fe-.96)*8)*gt((1.31-fe)*12),q+=.0038*Be((1.1-fe)*42-8*J+Be(fe*20))*gt((fe-.9)*8)*gt((1.24-fe)*11),q+=.0016*st(12*J+6*fe)*gt((1.35-fe)*12),q+=.0025*tn(0,1-Ui(J-2.7)*37)*K,q+=.0026*st(fe*69+6*J+Be(J*4.7))*gt((fe-1.17)*11)*gt((1.35-fe)*21);let T=fe+(.009*Be(J*8)+.005*Be(J*3))*gt((.55-fe)*9);return[($+q)*Be(B)+se*.0034*K,T,G+(O+q)*st(B),.91+13*q-.33*gt((fe-1.32)*10)-.25*ho(tn(0,Be(J)),7)-.16*ho(tn(0,-st(J)),950)]},Y=[];for(let se of[-1,1]){let K=function(T,ne,re,oe){let X=Array.from({length:28},(we,ee)=>{let ce=ee/27,_e=bt(.965,ne,ce),[me,N,b]=F(se,T+.065*Be(ce*3.08)+re,_e);return[me,N,b-83e-5]});A(s,c,X,oe?.0016:.0011,oe?.31:1.52,36)},pe=m(s,c,62,77,(T,ne)=>F(se,T,bt(.442,1.392,ne)),3.1,5,!1,se<0);Y.push([se,pe]),s.remove(pe);let fe=Bc([[1.081,.43,.431],[1.14,.434,.651],[1.235,.446,.882],[1.251,.452,.956],[1.263,.459,.637],[1.27,.463,.89],[1.325,.489,.802],[1.369,.62,.663]]),$=(T,ne)=>{let re=bt(1.081,1.369,ne),[,oe,X]=fe(re),we=bt(oe,X,T),ee=P(re)[4],[ce,,_e]=F(se,(we-ee)/(on-ee),re);return[ce,re,_e+.005+.011*Be(T*on*.96),1.41-.58*T]};m(s,c,20,66,$,.54,1.97,!1,se<0);let O=Array.from({length:64},(T,ne)=>$(.991,ne/63).slice(0,3));A(s,c,O,.0024,.55,64);let G=Array.from({length:64},(T,ne)=>$(.949,ne/63).slice(0,3));A(s,c,G,.0011,1.53,64);for(let T=0;T<4;T++){let ne=.978+T*.051,[re,,oe]=F(se,.101,ne);w(s,f,re,ne,oe+.001,.0109,.011,.004,.54,0,12),w(s,y,re,ne,oe+.004,.009,.0096,.005,.93,0,14)}let ae=(T,ne,re,oe,X=.0014,we=.5)=>A(T,c,Array.from({length:18},(ee,ce)=>F(se,ne,bt(re,oe,ce/17)).slice(0,3)),X,we,24);ae(s,.67,.905,1.322,.0014,.5),ae(s,.003,.891,1.35,.0018,1.16);let[J,,B]=F(se,.675,.966);K(.677,1.288,0,!0),K(.677,1.288,.008,!1),K(.677,1.288,-.008,!1);let q=Array.from({length:25},(T,ne)=>{let re=ne/24,[oe,X,we]=F(se,.995-.389*re,1.347-.067*re-.009*Be(on*re));return[oe,X,we-.0012]});A(s,c,q,.0017,.44,28),w(s,y,J,.966,B-.004,.009,.009,.004,.89),A(s,c,Array.from({length:12},(T,ne)=>F(se,.611+.389*ne/11,.962).slice(0,3)),.0021,.54),se===1&&ae(s,1,.96,1.348,.0017,.25),ae(s,.989,.96,1.348,.00115,1.57)}h(s,c,[[1.275,.108,.098,0,.022],[1.339,.11,.095,0,.028],[1.445,.095,.098,0,.049]],55,26,(se,pe,fe,$,O,G,ae)=>{let J=.654+se*(1-.654/on);return[fe*Be(J),pe-(.105*tn(0,st(J))+.018*tn(0,-st(J)))*ae,G+$*st(J),.68+.37*ae]},2),h(s,d,[[.816,.074,.065,0,.003],[.858,.115,.08,0,.004],[.895,.132,.094,0,.004],[.967,.122,.087,0,.012]],42,20,(se,pe,fe,$,O,G,ae)=>[fe*Be(se),pe,G+($+.0018*Be(se*12+3*pe))*st(se),.979-.06*ae+.1*Be(13*se+pe*.9)-.22*tn(0,st(se))**200]),v(s);let k=Y.map(([se,pe])=>{s.add(pe);let fe=pe.geometry.attributes.position;return[se,fe,fe.array.slice()]}),te=[],L=[];function le(se,pe,fe,$){let O=pe.geometry.attributes.position,G=pe.geometry.attributes.normal,ae=O.array.slice(),J=G.array.slice(),B=new Float32Array(O.count);for(let K=0;K<O.count;K++)B[K]=gt((fe+$*.5-ae[3*K+1])/$);return function(K,q){let T=K.elements,ne=q.elements;for(let re=0;re<O.count;re++){let oe=re*3,X=ae[oe],we=ae[oe+1],ee=ae[oe+2],ce=J[oe],_e=J[oe+1],me=J[oe+2],N=B[re];for(let b=0;b<3;b++){let H=bt(T[b],ne[b],N),E=bt(T[b+4],ne[b+4],N),x=bt(T[b+8],ne[b+8],N);O.array[oe+b]=H*X+E*we+x*ee+bt(T[b+12],ne[b+12],N),G.array[oe+b]=H*ce+E*_e+x*me}}O.needsUpdate=G.needsUpdate=!0}}for(let se of[-1,1]){let fe=function(q,T,ne,re,oe,X,we,ee){let ce=Math.sign(Be(q))*ho(Ui(Be(q)),.76);return[oe+ne*ce*(1+.15*st(q)),T+.006*tn(0,st(q))**8,X+re*Math.sign(st(q))*ho(Ui(st(q)),.84),ee]},pe=t(n);h(pe,f,[[0,.034,.038,0,-.038],[.004,.039,.042,0,-.038],[.021,.039,.042,0,-.037],[.025,.032,.039,0,-.037]],24,8,(...q)=>fe(...q,.42)),h(pe,f,[[.003,.042,.083,0,.103],[.009,.048,.091,0,.103],[.019,.047,.131,0,.059],[.023,.049,.136,0,.059],[.028,.047,.134,0,.059]],36,12,(...q)=>fe(...q,.58)),h(pe,f,[[.025,.046,.134,0,.059],[.04,.045,.13,0,.057],[.064,.041,.101,0,.035],[.09,.038,.073,0,.01],[.115,.032,.039,0,0],[.129,.023,.026,0,.004]],36,21,(...q)=>fe(...q,.92));for(let q=0;q<5;q++){let T=.066+.008*q,ne=.134-.013*q;A(pe,f,[[-.02,T-.005,ne-.012],[0,T+.002,ne],[.02,T+.004,ne-.012]],.00145,.83,6)}A(pe,f,Array.from({length:18},(q,T)=>{let ne=T/17*on;return[.044*st(ne),.034+.027*Be(ne),.121+.023*Be(ne)]}),.0011,.44,18);for(let q=0;q<4;q++){let T=.067+.008*q,ne=.136-.013*q;A(pe,f,[[.021,T-.004,ne-.013],[0,T+.006,ne-.003],[-.021,T+.011,ne-.027]],.0015,1.28,7)}v(pe);let $=t(n),O=h($,d,[[-.795,.055,.066,0,-.003],[-.752,.058,.069,0,-.002],[-.714,.054,.063,0,-.001],[-.573,.06,.062,0,-.005],[-.488,.061,.066,0,-.006],[-.414,.061,.067,0,.003],[-.365,.063,.067,0,.003],[-.257,.074,.081,0,0],[-.145,.078,.089,0,0],[-.055,.078,.095,0,0],[.014,.073,.09,0,0],[.055,.062,.077,0,0]],28,49,(q,T,ne,re,oe,X,we)=>{let ee=.0028*Be(6*q-4*T)+9e-4*Be(17*q+6*T);return ee+=(.0019+.0035*tn(gt((-T-.64)*9),gt((.08-Ui(T+.397))*14)))*Be(114*T+4*Be(q*2-T*8)),ee+=.0015*Be(T*161+5*Be(q-T*7)),ee*=.71,[(ne+ee)*Be(q),T+.005*Be(2*q+T*17),(re+ee)*st(q),.96+ee*13-.19*tn(0,-st(q))-.21*ho(tn(0,se*Be(q)),70)]},3),G=le($,O,-.399,.157);L.push({s:se,shoe:pe,pant:G});let ae=t(s),J=t(s),B=h(ae,c,[[-.551,.045,.052,0,0],[-.548,.047,.054,0,0],[-.537,.048,.055,0,0],[-.45,.048,.057,0,0],[-.369,.051,.062,0,0],[-.294,.051,.059,0,0],[-.249,.051,.057,0,0],[-.184,.053,.063,0,0],[-.111,.059,.071,0,0],[-.039,.065,.077,0,0],[.006,.06,.069,0,0],[.029,.048,.062,0,0],[.043,.024,.037,0,0],[.047,.001,.001,0,0]],32,47,(q,T,ne,re,oe,X,we)=>{let ee=gt((.119-Ui(T+.281))*10),ce=.0015*Be(9*q+4*T)+.0015*Be(3*q+24*T)+.0041*ee*Be(118*T+4*Be(q*2+T*4))+.0015*Be(51*T-3*q);return ce*=gt((T+.55)*19)*gt((.049-T)*19),[(ne+ce)*Be(q),T+.004*(1-se*Be(q)*gt(ne*17))*gt((T+.07)*8),(re+ce)*st(q),.97+16*ce-.22*tn(0,-se*Be(q))-.1*tn(0,-st(q))-.13*ho(tn(0,-st(q)),40)]},2.78);B.geometry.scale(.953,.932,.955);let K=le(ae,B,-.27,.137);h(J,g,[[-.015,.035,.043,0,0],[-.01,.038,.046,0,0],[.029,.038,.046,0,0]],24,5),h(J,p,[[-.121,.011,.031,0,-.003],[-.108,.018,.039,0,-.003],[-.085,.021,.043,0,-.001],[-.05,.023,.038,0,.001],[-.031,.02,.029,0,0],[.018,.025,.034,0,0]],22,15,(q,T,ne,re,oe,X,we)=>[ne*Be(q),T,X+re*st(q),.85-.3*we**6+.061*se*Be(q)]);for(let q=0;q<4;q++){let T=-.098+.005*tn(0,1-q),ne=[.075,.087,.094,.086][q],re=.016-q*.0016,oe=-.031+.0194*q,X=q===0?.008:.0094;h(J,p,[[-1,X*.2,X*.18,-se*.023,oe+.002],[-.95,X*.82,X*.86,-se*.021,oe+.001],[-.78,X*.9,X*.96,-se*.014,oe+.001],[-.57,X,X,-se*.004,oe+.001],[-.41,X,X,se*.001,oe],[-.17,X*1.13,X*1.06,se*.004,oe],[0,X*1.1,X*1.09,se*.004,oe]].map(([ce,..._e])=>[T+ce*ne,..._e]),12,15,(ce,_e,me,N,b,H,E)=>[b+me*Be(ce),_e,H+N*st(ce),.79-.055*st(2*ce)-.08*st(E*on*8)]),w(J,p,se*.012,T-.007,oe,.007,.013,X*.87,.91,0,10);let ee=w(J,p,-se*.007,T-ne*.823,oe,.002,.0065,X*.634,1.2,se*-.53,10).geometry.attributes.color;for(let ce=0;ce<ee.count;ce++)ee.setXYZ(ce,1.01,1.103,1.18);A(J,p,[[se*.02,-.043,.61*oe],[se*.021,-.063,.815*oe],[se*.016,-.098,oe]],.0018,.955,8)}h(J,p,[[-.131,.005,.006,-se*.023,.043],[-.121,.011,.01,-se*.021,.046],[-.099,.011,.012,-se*.018,.046],[-.08,.013,.013,-se*.014,.04],[-.059,.017,.017,-se*.01,.027],[-.046,.01,.015,-se*.003,.014]],16,16,(q,T,ne,re,oe,X,we)=>[oe+ne*Be(q),T,X+re*st(q),.83+.08*Be(we*on*3)]);for(let q=0;q<3;q++)w(J,y,se*(.041+q*4e-4),.033+.017*q,-.023,.003,.005,.005,.76,0,10);v(J),te.push({s:se,bend:K,hand:J})}let ie=t(s,0,1.525,.074);ie.add(e);let xe=(se,pe,fe,$,O=0)=>new lt().makeRotationFromEuler(new hn($,0,O,"ZXY")).setPosition(se,pe,fe),ge=(se,pe,fe)=>new lt().makeTranslation(se,pe,fe);function Ae(se,pe,fe,$,O=0){let G=fe*(1-O),ae=st(pe),J=Be(pe),B=Be(se*1.95),K=.011*G*J,q=bt(_a-.016*G*st(pe*2+.06)-.005*G+.001*B,.548,O);r.position.set(K,q,0),r.rotation.set(.016+.035*G+.006*B+.119*O,-.075*ae*G+.009*Be(se*.67),.017*J*G-.008*Be(se*.96),"YXZ"),ie.rotation.set(-.024+.028*Be(se*.91)-.008*Be(2*pe)*G-.108*O,$+.039*Be(.63*se)+.061*G*ae,-.019+.013*Be(1.08*se)-.01*G*J,"YXZ");let T={};for(let{s:ne,pant:re,shoe:oe}of L){let X=((pe/Ni+(ne===1?0:.5))%1+1)%1,we=.2976-1.24*X,ee=.076,ce=-.09*(1-gt(X/.1));if(X>.482){let he=gt((X-.482)/.118);ce=.665*he,ee+=.093*he,we+=.085*he}if(X>.6){let he=(X-.6)/.4;we=-.3614+.659*gt(he)-.496*he*(1-he)*(1-2*he),ee=.169+.032*Be(on*he)-.093*gt(he),ce=.665-.755*gt(he)+.066*Be(Ni*he)}ee=tn(ee,.076*st(ce)+.167*tn(0,Be(ce))+.075*tn(0,-Be(ce))),ee=bt(.076,ee,G),ce*=G,we=bt(bt(.026*ne,we,G),.41+.027*ne,O);let _e=bt(ne*(.094-.022*G+.004*G*Be(se*.62)),ne*.129,O);oe.position.set(_e,ee-.076*st(ce),we-.076*Be(ce)),oe.rotation.set(ce,ne*(.086-.051*G+.102*O),0,"YXZ");let me=ne*.073+K,N=.011*ne*G*ae,b=_e-me,H=q-ee,E=we-N,x=Math.atan2(-E,H),M=vp(b*b+H*H+E*E),U=Math.acos(Oc(.9996,M/bt(.769+.015*G,.805,O))),I=x-U,z=x+U,j=Math.atan2(b,H),Z=.5*M/st(U),ue=xe(me,q,N,I,j).scale(gs(1,Z/.399,1)),Me=gs(0,-.399,0).applyMatrix4(ue),be=xe(Me.x,Me.y,Me.z,z,j).scale(gs(1,Z/.399,1)).multiply(ge(0,.399,0));re(ue,be),T[ne]=[Math.tan(-I),N]}for(let{s:ne,bend:re,hand:oe}of te){let X=bt(.071+ne*(.287*ae+.071*J)*G+.017*Be(se*1.49+ne),-.175,O),we=bt(.084+.056*G+.01*ne*ae*G,.119,O),ee=X-bt(.311+(.038-.084*ne*ae)*G,X+1.091,O),ce=xe(ne*.181,1.303,.015,X,we*ne),_e=gs(0,-.27,0).applyMatrix4(ce),me=xe(_e.x,_e.y,_e.z,ee,bt(-.027+.043*G,-.99,O)*ne);me.clone().multiply(ge(0,-.256,0)).decompose(oe.position,oe.quaternion,oe.scale),oe.rotateY(-ne*bt(.77-.39*G+.075*Be(se*1.31+ne),1.44,O)),oe.rotateX(.093+O*.07+.047*G*ne*J),oe.scale.set(.95,.914,.954),re(ce,me.multiply(ge(0,.27,0)))}for(let[ne,re,oe]of k){let[X,we]=T[ne],ee=r.rotation.y;for(let ce=0;ce<oe.length;ce+=3){let _e=oe[ce],me=oe[ce+1],N=oe[ce+2];if(me>.954)continue;let b=Ph((.937-me)*2),H=gt(b),E=we+ee*_e+(_a-me)*r.rotation.x,x=gt((N+.092)*6),M=gt((.94-me)*9),U=bt(X,0,gt(O))*tn(0,_a-me)*(1-.25*H),I=.008*Be(se*2.6+13*_e+15*N)+.007*ae,z=N+M*(E+U*(U>0?.38+.78*x:1.05-.81*x))+H*(I*(.21+G)-.029*G),j=_e+ne*H*(.006+.009*Be(pe*ne)*G),Z=me+H*Ui(U)*.18,ue=(j-.075*ne)/.104,Me=.131-.029*b;if(Ui(ue)<1){let Oe=Me*vp(1-ue*ue)+.007,ke=E+U;z=bt(z,N>-.021?tn(z,ke+Oe):Oc(z,ke-Oe),M)}if(O===0){re.array[ce]=j,re.array[ce+1]=Z,re.array[ce+2]=z;continue}let be=gt((.934-me)*8),he=gt((N+.042)*7),Le=gt((.795-me)*3.45),Q=-.137-.207*Be(1.87*Le)+.012*Be(24*_e)*Le+.16*he,ve=.767-.166*gt((Le-.582)*2.34)+.007*Be(44*_e)*Le,Ce=.067+.24*Le,Ue=.941-.028*Le+.007*Be(4.9*Le+12*_e),Ie=ne*bt(.224+.021*Be(15*N+6*me),.153,gt((he-.61)*2.64)),ye=bt(_e,Ie,gt((N+.145)*10)*be),Ne=bt(N,bt(Q,Ce,he),be),De=bt(me,bt(ve,Ue,he),be);re.array[ce]=bt(j,ye,O),re.array[ce+1]=bt(Z,De,O),re.array[ce+2]=bt(z,Ne,O)}re.needsUpdate=!0}}return Ae(0,0,0,0),{root:n,pose:Ae}}async function Mp(i,e,t){let n=document.getElementById("view");await t(.05,"Verifica della grafica 3D");let r=n.getContext("webgl2",{alpha:!1,antialias:e,depth:!0,powerPreference:e?"default":"high-performance",preserveDrawingBuffer:!1});if(!r||r.isContextLost())throw new Error("WebGL 2 non \xE8 disponibile in questo browser.");let s=new gc({canvas:n,context:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!1});s.shadowMap.enabled=!0,s.shadowMap.type=e?Ho:xl;let o=!1;s.debug.onShaderError=()=>{o=!0};let a=new Os,l=new Bn(48,innerWidth/innerHeight,.055,560);e||(l.near=.037);let c={},d=Array.from(document.querySelectorAll("script[data-texture]"),R=>R.dataset.texture).filter(R=>!e||!R.match(/N[.](jpg|webp)$/)),u=0;async function f(R){let _=new Image;if(await new Promise((F,Y)=>{let k=setTimeout(()=>Y(new Error("Tempo esaurito per "+R)),16e3);_.onload=()=>{clearTimeout(k),F()},_.onerror=()=>{clearTimeout(k),Y(new Error("Immagine non leggibile \xB7 "+R))},_.src=i(R)}),e&&Math.max(_.width,_.height)>730&&!R.startsWith("head")){let F=document.createElement("canvas"),Y=(R==="sky.jpg"?1536:704)/Math.max(_.width,_.height);F.width=Math.round(_.width*Y),F.height=Math.round(_.height*Y),F.getContext("2d").drawImage(_,0,0,F.width,F.height),_=F}let P=c[R]=new On(_);P.colorSpace=Ht,P.anisotropy=e?1:4,P.needsUpdate=!0,u++}for(let R=0;R<d.length;R+=4)await Promise.all(d.slice(R,R+4).map(f)),await t(.08+.41*u/d.length,"Materiali \xB7 "+u+" di "+d.length);let p=R=>{if(!c[R])throw Error("Manca il materiale "+R);return c[R].clone()};await t(.54,"Costruzione del borgo e delle campagne");let g=Gd(a,p,e);g.village=dp(a,p,e),g.blocks.push(...g.village.blocks);let y=a.children.filter(R=>!R.isLight&&R!==g.sun.target),m=a.fog,h=gp(a,p,e),w=!1;g.inside=R=>{w=R>=0;for(let _ of y)_.visible=!w;return a.fog=w?null:m,h(R)},e&&(g.sun.shadow.mapSize.set(1024,1024),g.sun.shadow.normalBias=.024),await t(.72,"Preparazione del personaggio");let A=_p(p),v=bp(p,A);a.add(v.root);let S=new Tr(15004415,0);S.position.set(-1,.78,.11),a.add(S),await t(.82,"Illuminazione e ombre"),e&&(s.toneMapping=Al,s.toneMappingExposure=1.55,a.traverse(R=>{R.material&&R.material.isShaderMaterial&&R.material.uniforms.pan&&(R.material.fragmentShader=R.material.fragmentShader.replace("#include <colorspace_fragment>",`#include <tonemapping_fragment>
#include <colorspace_fragment>`))}));let C=e?null:Ax(s,l);function D(R=1){let _=Math.min(devicePixelRatio*(e?1:1.18),Math.sqrt((e?105e4:245e4)/(innerWidth*innerHeight)))*R;s.setPixelRatio(_),s.setSize(innerWidth,innerHeight,!1),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),C&&C.resize()}D();function V(R,_,P=0){if(S.intensity=P>0?.74:0,w?(g.sun.position.copy(sa).multiplyScalar(39).add(_),g.sun.target.position.copy(_)):g.update(R,l,_),C?C.show(a,P):s.render(a,l),o)throw new Error("Il driver grafico ha rifiutato un effetto 3D.");if(r.isContextLost())throw new Error("Il browser ha interrotto la grafica 3D.")}return await t(.92,"Prima inquadratura"),{body:v,camera:l,draw:V,resize:D,renderer:s,world:g,scene:a}}function Ax(i,e){let t=new pi(4,4,{depthTexture:new Zr(4,4),type:i.extensions.has("EXT_color_buffer_float")?Cr:ci}),n=new Os,r=new Kr(-1,1,1,-1,0,1),s={frame:{value:t.texture},dep:{value:t.depthTexture},px:{value:new $e},sun:{value:new de},focal:{value:0}},o=new Mn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`});return n.add(new tt(new fn(2,2),o)),{resize(){t.setSize(i.domElement.width,i.domElement.height),s.px.value.set(1/t.width,1/t.height)},show(a,l){let c=sa.clone().transformDirection(e.matrixWorldInverse),d=Math.max(0,Math.min(1,(-c.z-.34)*1.8));c.applyMatrix4(e.projectionMatrix),s.sun.value.set(.5+.5*c.x,.5+.5*c.y,d),s.focal.value=l,i.setRenderTarget(t),i.render(a,e),i.setRenderTarget(null),i.render(n,r)}}}var Sp=[[.48,"Sempre caro mi fu quest\u2019ermo colle,"],[3.04,"E questa siepe, che da tanta parte"],[5.27,"Dell\u2019ultimo orizzonte il guardo esclude."],[7.55,"Ma sedendo e mirando, interminati"],[9.57,"Spazi di l\xE0 da quella, e sovrumani"],[11.65,"Silenzi, e profondissima qu\xEFete"],[13.66,"Io nel pensier mi fingo; ove per poco"],[16,"Il cor non si spaura. E come il vento"],[18.22,"Odo stormir tra queste piante, io quello"],[20.71,"Infinito silenzio a questa voce"],[22.44,"Vo comparando: e mi sovvien l\u2019eterno,"],[25.35,"E le morte stagioni, e la presente"],[27.75,"E viva, e il suon di lei. Cos\xEC tra questa"],[30.89,"Immensit\xE0 s\u2019annega il pensier mio:"],[33.06,"E il naufragar m\u2019\xE8 dolce in questo mare."]],zc={prologo:[9.46,[.18,"La mia poetica nasce da una convinzione."],[2.89,`La poesia deve essere capace di stimolare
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
superare i confini di quella realt\xE0`],[8.85,"e provare il piacere dell\u2019indefinito."]]};function wp(i){let e=B=>i("sound-"+B+".mp3"),t=["aria","passo0","passo1","passo2","passo3","campane","rondini","fronde","poesia",...Object.keys(zc)],n={},r={},s,o,a,l,c=!1,d=!1,u=!1,f=null,p=-2,g=0,y=-1,m=-1,h=-1,w=4,A=13,v=1,S=0,C=null,D=.8,V=!1,R=(B,K=0,q=1)=>Math.min(q,Math.max(K,B)),_=()=>performance.now()*.001;function P(B,K){let q=s.createGain();return q.gain.value=K,q.connect(B),q}function F(B,K,q=.1){if(!B)return;let T=s.currentTime;B.gain.cancelScheduledValues(T),B.gain.setTargetAtTime(K,T,q)}function Y(B){return r[B]?r[B]:r[B]=Promise.resolve().then(async()=>{let K=e(B),q;if(K.startsWith("data:")){let T=atob(K.slice(K.indexOf(",")+1)),ne=new Uint8Array(T.length);for(let re=0;re<T.length;re++)ne[re]=T.charCodeAt(re);q=ne.buffer}else q=await(await fetch(K)).arrayBuffer();return n[B]=await s.decodeAudioData(q)}).catch(()=>null)}function k(B,K,q=0,T=1,ne=19e3,re=0,oe=q){if(!s||!n[B]||d||u)return;let X=s.createBufferSource();X.buffer=n[B],X.playbackRate.value=T;let we=P(a,K),ee=s.currentTime+re;if(s.createStereoPanner){let ce=s.createStereoPanner();ce.connect(we),ce.pan.setValueAtTime(q,ee),oe!==q&&ce.pan.linearRampToValueAtTime(oe,ee+X.buffer.duration/T),we=ce}if(ne<18e3){let ce=s.createBiquadFilter();ce.type="lowpass",ce.frequency.value=ne,ce.Q.value=.42,ce.connect(we),we=ce}X.connect(we),X.start(ee)}function te(){if(!c){c=!0;try{s=new(window.AudioContext||window.webkitAudioContext),o=P(s.destination,u?0:.93),a=P(o,0),l=P(a,1.52)}catch{V=!0,s=null}s&&(Y("aria").then(B=>{if(!B)return;let K=Math.round(B.sampleRate*.45);for(let T=0;T<B.numberOfChannels;T++){let ne=B.getChannelData(T);for(let re=0;re<K;re++){let oe=ne.length-K+re,X=re/K*Math.PI*.5;ne[oe]=ne[oe]*Math.cos(X)+ne[re]*Math.sin(X)}}let q=s.createBufferSource();q.buffer=B,q.loop=!0,q.loopStart=K/B.sampleRate,q.loopEnd=B.duration,q.connect(l),q.start(0,q.loopStart),F(a,f?.key==="poesia"?.14:f?.41:1,.48)}),t.forEach(Y))}s&&s.state!=="running"&&!d&&s.resume().catch(()=>{})}function L(B,K){let q=(y+1+Math.floor(Math.random()*3))%4;y=q;let T=.91+Math.random()*.12+.075*D,ne=B?-.13:.13,re=(.92+Math.random()*.26)*(.58+.74*K);if(k("passo"+q,re,ne,T,3700+10500*D),D>.02)k("passo"+q,re*.19*D,-.45,T,2800,.026),k("passo"+q,re*.11*D,.36,T,1900,.059);else if(n.fronde){let oe=s.createBufferSource();oe.buffer=n.fronde;let X=P(a,0),we=s.currentTime;X.gain.linearRampToValueAtTime(re*.2,we+.047),X.gain.linearRampToValueAtTime(0,we+.23),oe.playbackRate.value=1.28+Math.random()*.4,oe.connect(X),oe.start(we,1+Math.random()*2,.4)}}function le(B,K,q,T,ne=!1){if(!c||d)return;let re=m<0?0:R(B-m,0,.2);if(m=B,S+=re,f&&!f.done&&!f.virtual){let X=f,we=_(),ee=xe();if((!X.watch||ee>X.checkAt+.025)&&(X.watch=we,X.checkAt=ee),we-X.watch>(X.wait?6:2.2)){if(X.offset=ee,X.watch=we,X.node){X.node.onended=null;try{X.node.stop()}catch{}X.node=null}X.el?Ae(X):se(X)}}if(!s)return;D=1-R((q-.2)/.1),h!==(ne?-1:D)&&(F(l,ne?.18:1.79-.56*D,.4),h=ne?-1:D),f&&xe()>=f.duration&&!f.done&&(f.done=!0,F(a,1,.7));let oe=s.currentTime;if(K>.12&&f?.key!=="poesia"&&!u){g+=re*K*2.15;let X=Number.isFinite(T)?Math.floor(T/Math.PI):Math.floor(g);X!==C&&oe-p>.205&&(L(X&1,K),p=oe),C=X}else C=null;if(!ne&&!u&&(!f||f.done)){if(S>=A&&D>.55&&(k("campane",.33,-.31,.985,5200),A=S+65+Math.random()*26),S>=w){let X=(Math.random()-.5)*1.36;k("rondini",.55+Math.random()*.24,X,.88+Math.random()*.25,14900,0,-.8*X),w=S+12+Math.random()*14}S>=v&&D<.66&&(k("fronde",.73+Math.random()*.35,-.3+Math.random()*.61,.81+Math.random()*.28,17800,0,.28),v=S+7+Math.random()*7)}}function ie(){return f?.duration??39.32}function xe(){let B=f;if(!B)return 0;if(B.done)return B.duration;if(B.wait)return B.offset;if(B.el&&B.el.ended)return B.duration;let K=B.el&&!B.virtual?B.el.currentTime:B.clock?B.offset+(d&&B.virtual?B.hold:B.virtual?_():s.currentTime)-B.base:B.offset;return R(K,0,B.duration)}function ge(){if(!f)return;let B=f;if(f=null,B.el&&(B.el.pause(),B.el.removeAttribute("src"),B.el.load()),B.node){F(B.gain,0,.009);try{B.node.stop(s.currentTime+.045)}catch{}}F(a,1,.42)}function Ae(B){B!==f||B.virtual||(B.el&&(B.offset=Math.max(B.offset,B.el.currentTime||0),B.el.pause(),B.el.onerror=null,B.el=null),B.wait=!1,B.virtual=!0,B.clock=!0,B.hold=B.base=_())}function se(B){if(B!==f)return;B.wait=!1;let K=()=>Ae(B);try{B.el=new Audio(e(B.key)),B.el.muted=u,B.el.onerror=K,B.el.currentTime=B.offset,d||B.el.play().catch(K)}catch{K()}}function pe(B,K=0){te(),ge();let q=B==="poesia"?39.32:zc[B]?.[0];if(!q)return;let T=f={key:B,offset:R(K,0,q),duration:q,wait:!0};if(T.offset>=q){T.done=!0;return}if(V||s.state==="closed")return se(T);F(a,B==="poesia"?.14:.41,.18);let ne=re=>{if(T!==f||T.el||T.virtual)return;if(!re)return se(T);let oe=T.node=s.createBufferSource();oe.buffer=re,T.gain=P(o,0),oe.connect(T.gain),T.wait=!1,T.base=s.currentTime,T.clock=!0,F(T.gain,B==="poesia"?1:1.09,.005),oe.onended=()=>{f===T&&(T.done=!0,F(a,1,.75))};try{oe.start(0,T.offset)}catch{se(T)}};n[B]?ne(n[B]):Y(B).then(ne)}let fe=new Set;function $(B,K){let q=new Audio("voci/"+B+".mp3");return fe.add(q),q.muted=u,q.volume=R(K),d||q.play().catch(()=>{}),q}function O(B){fe.delete(B),B.pause(),B.removeAttribute("src"),B.load()}function G(B){if(d!==!!B){d=!!B,m=-1;for(let K of fe)d?K.pause():K.ended||K.play().catch(()=>{});s&&(d?s.suspend():s.resume()).catch(()=>{}),!(!f||f.done)&&(f.watch=0,f.virtual?d?f.hold=_():f.base+=_()-f.hold:f.el&&(d?f.el.pause():f.el.play().catch(()=>{})))}}function ae(){return!!f?.virtual}function J(B){u=!!B,!u&&c&&te(),F(o,u?0:.93,.025),f?.el&&(f.el.muted=u);for(let K of fe)K.muted=u}return{bus:()=>({ctx:s,world:a,fx:k,media:$,release:O}),start:te,update:le,mute:J,pause:G,silent:ae,recite:()=>pe("poesia"),memory:B=>pe(B),stop:ge,seek:B=>pe(f?.key??"poesia",B),time:xe,duration:ie}}var xt=i=>document.getElementById(i),Ap=i=>document.getElementById("raw-"+i).textContent.trim(),kt=wp(Ap),{min:_s,max:vs,atan2:Nr,sin:Nn,cos:Mi,exp:Ep,hypot:fr,PI:xs,abs:Zi}=Math,Si=(i,e=0,t=1)=>vs(e,_s(t,i)),kc=(i,e,t,n)=>i+(e-i)*(1-Ep(-n*t)),Lh=(i,e,t,n)=>i+Nr(Nn(e-i),Mi(e-i))*(1-Ep(-n*t)),fo=i=>Si(i)**2*(3-2*Si(i)),Tp=(i=0,e=0,t=0)=>new de(i,e,t),bi=(i,e)=>xt(i).hidden=!e,Dh=(i,e)=>xt(i).querySelector("use").setAttribute("href","#"+e),Fi=new Set;async function Ex(i,e,t){i!=="portrait"&&kt.start();let{camera:n,body:r,draw:s,resize:o,world:a,renderer:l}=await Mp(Ap,e,t),c=68,d=0,u="home",f=0,p=performance.now(),g=!1,y=!1,m=!1,h=!1,w=!1,A=!1,v=0,S=-2,C=0,D=0,V=3.08,R=0,_=0,P=0,F=0,Y=0,k=!1,te=0,L=0,le=-.38,ie=null,xe=0,ge=0,Ae=0,se=0,pe=0,fe=1,$=0,O="",G=!0,ae=0,J=0,B=0,K=0,q=r.root,T=Tp(),ne=xt("view"),re=()=>{Fi.clear(),xe=ge=0,ie=null,xt("stick").firstElementChild.style.transform=""};function oe(Ee){bi("doorTags",Ee==="walk"&&!N),u=document.body.dataset.mode=Ee;for(let[We,rt]of[["cover","home"],["foot","home"],["road","walk"],["loc","walk"],["end","end"],["closeup","portrait"],["recital","poem"]])bi(We,rt===u);bi("brand",u!=="walk"),xt("words").textContent="",xt("cue").textContent=""}function X(Ee,We=4){xt("cue").textContent=Ee,$=f+We}function we(Ee){y||(y=!0,xt("fade").style.opacity=1,re(),setTimeout(()=>{Ee(),p=performance.now(),Kt(0),requestAnimationFrame(()=>{y=!1,xt("fade").style.opacity=0})},345))}function ee(Ee){w=Ee,kt.pause(Ee||g),Dh("pauseBtn",Ee?"play":"pause"),xt("pauseBtn").setAttribute("aria-label",Ee?"Riprendi":"Pausa")}function ce(Ee){g=Ee,bi("curtain",Ee),re(),kt.pause(g||w),p=performance.now(),xt("mt").textContent=u==="home"?"Comandi":"Pausa",xt("resume").textContent=u==="home"?"Indietro":"Riprendi",g?(xt("resume").focus({preventScroll:!0}),xt("curtain").scrollTop=0):xt("resume").blur()}let _e=xh(a.blocks),me=_e,N=null,b=null,H=!1,E=!1,x=[],M=-1,U=0,I=new Set,z=0,j=Xd(Ne),Z=a.doors.map((Ee,We)=>{let rt=document.createElement("button");return rt.className="pin",rt.textContent=vc[Ee.room],rt.hidden=!0,rt.onclick=()=>{rt.blur(),be(Ee)?Ce(Ee):Ne(We)},xt("doorTags").appendChild(rt),rt}),ue=(Ee,We)=>{let rt=xt(Ee);rt.textContent!==We&&(rt.textContent=We)};function Me(Ee){ue("where",Ee),bi("where",!!Ee)}function be(Ee){return fr(v-Ee.x,S-Ee.d)<2.28&&(v-Ee.x)*Ee.nx+(S-Ee.d)*Ee.nd>0}function he(Ee){N||u!=="walk"||g||y||(E=Ee,bi("atlas",Ee),re(),kt.pause(Ee),p=performance.now(),Ee?(j(v,S,C,x),xt("atlas").scrollTop=0,xt("dismiss").focus({preventScroll:!0})):xt("dismiss").blur())}function Le(){let Ee=u==="walk"&&!N;if(bi("doorTags",Ee),bi("openMap",Ee),!Ee)return;let We=Tp();for(let rt=0;rt<a.doors.length;rt++){let W=a.doors[rt],Se=Z[rt],Pe=fr(v-W.x,S-W.d),Re=(v-W.x)*W.nx+(S-W.d)*W.nd;We.set(W.x+.26*W.nx,1.85,-W.d-.26*W.nd).project(n);let Te=Pe<5.4&&Re>.27&&Zi(We.x)<(innerWidth>690?.84:.67)&&Zi(We.y)<.6&&Zi(We.z)<1&&_e.pointClear(v,S,W.x+.44*W.nx,W.d+.44*W.nd);Te&&(Se.style.left=(We.x+1)*50+"%",Se.style.top=(1-We.y)*50+"%"),Se.hidden=!Te}}function Q(){N&&(N=null,a.inside(-1),me=_e),b=null,x=[],M=-1,U=0,Me(""),xt("words").textContent=""}function ve(Ee){d=0,c=68,C=P=Ee,D=F=Y=K=_=0,V=3.08,re()}function Ce(Ee){u!=="walk"||N||!Ee||!be(Ee)||(ye(!1),kt.stop(),O="",we(()=>{N={...a.inside(Ee.room),door:Ee},me=xh(N.blocks,Zd),H=k,k=!0,v=0,S=1.4,b=null,ve(0),xt("words").textContent="",X("Trascina per guardarti intorno.",3),Me("Interno")}))}function Ue(){let Ee=N.door;kt.stop(),O="",ye(!1),we(()=>{Q(),v=Ee.x+Ee.nx*1.46,S=Ee.d+Ee.nd*1.46,k=H,ve(Nr(Ee.nx,Ee.nd)),X("Di nuovo nel borgo.",2.3)})}function Ie(){u==="walk"&&(N?Ue():b?Ce(b):oa(v,S)?at():X("Avvicinati a una porta segnata sulla mappa.",3))}function ye(Ee){m=Ee,U=0,Ee||(x=[],M=-1,$=0),xt("auto").querySelector("span").textContent=Ee?"Fermati":"Verso la siepe",Dh("auto",Ee?"pause":"path"),Ee&&(D=0,V=3.08,d=0)}function Ne(Ee){if(E&&he(!1),N||u!=="walk")return;ye(!1);let[,We,rt,W]=Ln[Ee];if(W&&be(W)){Ce(W);return}let Se=_e.route(v,S,We,rt);if(!Se.length){X("Fai qualche passo in uno spazio aperto e riprova.");return}x=Se,M=Ee,ye(!0),X("Verso "+Ln[Ee][0],2.1)}function De(){let Ee=M,We=Ln[Ee]?.[3];ye(!1),Y=0,We?(C=P=Nr(-We.nx,-We.nd),X(matchMedia("(pointer: coarse)").matches?"Tocca Entra per aprire la porta.":"Premi E per entrare.",3.5)):Number.isFinite(Ln[Ee][4])?(C=P=Ln[Ee][4],D=Ln[Ee][5]||0,k=!0,d=Ln[Ee][7]||0,X("",0)):Ee===ph?X("Siediti sulla pietra per ascoltare L\u2019infinito."):X(Ln[Ee][0],2.4)}Ve("openMap",()=>he(!0)),Ve("dismiss",()=>he(!1)),Ve("use",Ie);for(let[Ee,We]of[["front",-.99],["angle",-.38],["profile",.57]])Ve(Ee,()=>{le=We,D=0,fe=1});function Oe(Ee=!1){Q(),ye(!1),kt.stop(),ee(!1),O="",oe(Ee?"portrait":"home"),S=29,v=_i(S),le=-.38,D=0,fe=1,se=0,F=0,J=0,q.visible=!0,k=!1,B=f}function ke(Ee=-10.8){Q(),I.clear(),A=!1,z=0,kt.start(),kt.stop(),ee(!1),oe("walk"),ye(!1),d=0,c=68,S=Ee,v=_i(S),Y=K=F=R=P=D=C=L=se=0,k=!1,V=3.08,Ee<-9&&(v=.26,C=P=xs,D=.025),te=S>38?3:S>25?2:S>10?1:0,O="",X(S>42?"Accomodati sulla pietra.":"\xC8 sabato. Si fa sera.",3.3)}function at(){u!=="walk"||N||!oa(v,S)||(re(),ye(!1),kt.stop(),O="",oe("poem"),Ae=pe=0,ae=S,B=v,J=0,se=0,k=!1,q.visible=!0,xt("time").value=0,ee(!1),kt.start())}function ft(){kt.recite(),J=1,ee(!1)}function Ct(){if(u==="home"){xt("start").click();return}if(u==="walk"){if(N)return;m?ye(!1):oa(v,S)?at():Ne(ph)}else u==="poem"?ee(!w):u==="end"&&xt("again").click()}function dt(){u==="walk"&&(k=!k,d=0,D=0,V=3.08,X(k?"In prima persona":"In terza persona",1.5))}function Ve(Ee,We){xt(Ee).onclick=rt=>{rt.currentTarget.blur(),We()}}Ve("start",()=>{kt.start(),we(()=>ke())}),Ve("portrait",()=>we(()=>Oe(!0)));function et(){Kt(0);let Ee=u==="portrait"||u==="home"?"Giacomo-Leopardi.png":"Recanati-1819.png";ne.toBlob(We=>{if(!We)return;let rt=document.createElement("a");rt.href=URL.createObjectURL(We),rt.download=Ee,document.body.appendChild(rt),rt.click(),rt.remove(),setTimeout(()=>URL.revokeObjectURL(rt.href),3e4)},"image/png")}Ve("photo",et),Ve("back",()=>we(()=>Oe())),Ve("home",()=>{ce(!1),we(()=>Oe())}),Ve("restart",()=>we(()=>ke())),Ve("summit",()=>{kt.start(),ce(!1),we(()=>ke(46.72))}),Ve("again",()=>{oe("poem"),Ae=3,pe=0,ft()}),Ve("stand",()=>we(()=>ke(46.35))),Ve("auto",Ct),Ve("sit",at),Ve("camera",dt),Ve("audio",()=>{h=!h,kt.mute(h),Dh("audio",h?"silent":"sound"),xt("audio").setAttribute("aria-label",h?"Attiva audio":"Disattiva audio")}),Ve("pauseBtn",()=>ee(!w)),Ve("options",()=>ce(!0)),Ve("resume",()=>ce(!1)),document.fullscreenEnabled||bi("expand",!1),Ve("expand",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>X("Schermo intero non disponibile"))}),xt("time").oninput=Ee=>{J||(Ae=3,ft()),kt.seek(+Ee.target.value)};function _t(){o(+xt("quality").value)}xt("quality").onchange=_t,window.addEventListener("resize",_t),document.addEventListener("visibilitychange",()=>{document.hidden&&u!=="home"&&!g&&!E&&ce(!0)}),window.addEventListener("blur",re),window.addEventListener("keydown",Ee=>{if(window.halted||Ee.altKey||Ee.metaKey||Ee.ctrlKey||y)return;let We=Ee.code;if(We==="Escape"){E?he(!1):u==="portrait"&&!g?xt("back").click():ce(!g);return}if(!g){if(u==="walk"&&We==="KeyM"&&!N){Ee.preventDefault(),Ee.repeat||he(!E);return}if(!E){if(u==="walk"&&We.startsWith("Arrow")&&Ee.preventDefault(),We==="KeyE"&&u==="walk"){Ee.preventDefault(),Ee.repeat||Ie();return}if(We==="KeyP"&&!Ee.repeat){et();return}if(!(["Space","Enter"].includes(We)&&document.activeElement?.tagName==="BUTTON")&&!(Ee.target.tagName==="INPUT"&&We.startsWith("Arrow"))){if(["Space","Enter","KeyV","KeyF","KeyC"].includes(We)){if(Ee.preventDefault(),Ee.repeat)return;We==="KeyC"?dt():We==="KeyV"?xt("audio").click():We==="KeyF"?xt("expand").click():Ct();return}Fi.add(We),u==="portrait"&&We.startsWith("Arrow")&&(le+=(We==="ArrowLeft"?-1:1)*.115)}}}}),window.addEventListener("keyup",Ee=>Fi.delete(Ee.code)),ne.onpointerdown=Ee=>{!g&&!y&&(ne.setPointerCapture(Ee.pointerId),ie=[Ee.pointerId,Ee.clientX,Ee.clientY])},ne.onpointermove=Ee=>{if(!ie||ie[0]!==Ee.pointerId)return;let We=(Ee.clientX-ie[1])/_s(innerHeight,innerWidth)*3.5,rt=(Ee.clientY-ie[2])/innerHeight;ie=[Ee.pointerId,Ee.clientX,Ee.clientY],u==="portrait"&&(le-=We,D=Si(D+rt,-.27,.29)),(u==="poem"||u==="end")&&(pe-=We),u==="walk"&&(Zi(We)+Zi(rt)>.001&&(d=0),C-=We,D=Si(D+rt*1.34,-.41,.55),L=0)},ne.onlostpointercapture=()=>ie=null,ne.onwheel=Ee=>{u==="portrait"?fe=Si(fe+Ee.deltaY*.001,.72,2.6):V=Si(V+Ee.deltaY*.0025,1.56,4.45)};let ct=xt("stick");function wt(Ee){let We=ct.getBoundingClientRect(),rt=(Ee.clientX-We.left)/We.width-.5,W=(Ee.clientY-We.top)/We.height-.5,Se=vs(.33,fr(rt,W));xe=rt/Se,ge=-W/Se,ct.firstElementChild.style.transform="translate("+xe*30+"px,"+-ge*30+"px)"}ct.onpointerdown=Ee=>{ct.setPointerCapture(Ee.pointerId),wt(Ee)},ct.onpointermove=Ee=>{ct.hasPointerCapture(Ee.pointerId)&&wt(Ee)},ct.onlostpointercapture=()=>{xe=ge=0,ct.firstElementChild.style.transform=""};let Lt=(Ee,We)=>+(Fi.has(Ee)||Fi.has(We)),Wt=(Ee,We,rt,W,Se,Pe,Re)=>{n.position.set(Ee,We,rt),n.lookAt(W,Se,Pe),n.fov=Re,n.updateProjectionMatrix(),n.updateMatrixWorld()};function jt(Ee,We,rt,W,Se){q.position.set(v,Ee,-S),q.rotation.y=We,r.pose(f,F,W,rt,Se),T.set(v,Ee+1,-S)}function Xt(Ee,We){let rt="";for(let W of Ee)We>=W[0]&&(rt=W[1]);!xt("subs").checked&&!kt.silent()&&(rt=""),xt("words").textContent!==rt&&(xt("words").textContent=rt)}function Kt(Ee){f+=Ee;let We=n.aspect<.8,rt=n.aspect,W=0;if(u==="home"||u==="portrait"){let Re=to(S),Te=u==="home",Fe=Te?-.32+.045*Nn((f-B)*.24):le,Ge=Te?1.61:fe*1.42,Ye=-1.12+.021*Nn(f*.94);jt(Re,Ye,.11+.018*Mi(f*.69),0,0);let Ze=v+Nn(Ye)*.09,je=-S+Mi(Ye)*.09,Qe=Te&&!We?Ge*_s(.174,rt*.092):!We&&rt>1.28?Ge*.057:0,Je=Te?1.422:1.475+vs(0,1-fe)*.134;Wt(Ze+Nn(Fe)*Ge,Re+1.54+D,je+Mi(Fe)*Ge,Ze-Qe*Mi(Fe),Re+Je,je+Qe*Nn(Fe),Te?We?32:22:We?_s(38,17.7/rt):18.5),W=Ge*.947}else if(u==="walk"){let Re=Lt("KeyD","ArrowRight")-Lt("KeyA","ArrowLeft")+xe,Te=Lt("KeyW","ArrowUp")-Lt("KeyS","ArrowDown")+ge,Fe=Si(fr(Re,Te)),Ge=Fi.has("ShiftLeft")||Fi.has("ShiftRight");Fe>.08&&m&&ye(!1),(Fe>.08||Fi.has("KeyL")||Fi.has("KeyJ"))&&(d=0),c=kc(c,k&&d?d:68,4.7,Ee);let Ye=v,Ze=S;if(m){let At=Ee*2.48;for(;At>0&&x.length;){let[vn,yn]=x[0],Qt=vn-v,dn=yn-S,dr=fr(Qt,dn);if(dr<.02){x.shift();continue}let Ti=_s(dr,At);At-=Ti,P=Lh(P,Nr(Qt,dn),10,Ee),ie||(C=Lh(C,Nr(Qt,dn),4.5,Ee)),[v,S]=_e.slide(v,S,Qt*Ti/dr,dn*Ti/dr),fr(vn-v,yn-S)<.025&&x.shift()}U=fr(Ye-v,Ze-S)<2e-4?U+Ee:0,x.length?U>1&&(ye(!1),X("Riprendi il cammino con le frecce.",3)):De()}else{C+=Ee*1.78*(+Fi.has("KeyL")-Fi.has("KeyJ"));let At=Mi(C)*Re+Nn(C)*Te,vn=Mi(C)*Te-Nn(C)*Re,yn=Nr(At,vn);if(Fe>.025&&(P=Lh(P,yn,16,Ee)),Y=kc(Y,Fe*(N?Ge?2.05:1.25:Ge?3.35:1.62),Fe>.04?13:24,Ee),Y>.012){let Qt=Fe>.025?yn:P;[v,S]=me.slide(v,S,Nn(Qt)*Y*Ee,Mi(Qt)*Y*Ee)}!N&&Fe>.1&&f>z&&(Zi(v)>38.48||S<-35.48||S>59.48)&&(X("Qui finisce la parte esplorabile di Recanati.",3),z=f+6)}let je=fr(v-Ye,S-Ze);K=kc(K,Si(je/vs(1e-4,Ee*1.3)),15,Ee),F+=je*xs*2/(Ge&&!N?1.68:m?1.55:1.31),_=kc(_,-Si(Nr(Nn(C-P),Mi(C-P)),-.5,.5),5,Ee);let Qe=N?0:Ir(v,S),Je=Nn(C),vt=Mi(C),Ot=k?68:We?58:52,Zt=V*(We?1.14:1),Vt=We?.05:.26,Gt=-Zt*Je+Vt*vt,nt=-Zt*vt-Vt*Je,Ut=k?0:me.cameraReach(v,S,Gt,nt);!k&&!N&&S<10.2&&S>7.8&&(Ut=_s(Ut,.83));let It=k||Ut*Zt<.68;if(q.visible=!It,jt(Qe,xs-P,_,K,0),It){let At=Qe+1.537+.014*K*Nn(2*F);Wt(v,At,-S,v+Je,At-.051-D,-S-vt,c+(We?(68-c)*.7:0))}else{let At=v+Gt*Ut,vn=S+nt*Ut,yn=fo(1-Si((Ut*Zt-.67)/1.68)),Qt=Qe+1.09+yn*.33,dn=vs((N?0:Ir(At,vn))+.34,_s(N?3.05:Qe+5,Qt+Ut*Zt*(.19+D)));Wt(At,dn,-vn,v+Je*.18+Ut*Vt*vt,Qt,-S-vt*.18+Ut*Vt*Je,Ot)}b=N?null:a.doors.find(be),Le();let Wn=N?N.name:Wd(v,S);ue("sceneName",Wn),N||Me(m?Ln[M][0]+" \xB7 "+Math.round(fr(v-Ln[M][1],S-Ln[M][2]))+" m":"");let wi=!N&&oa(v,S);bi("use",!!N||!!b&&!m),bi("sit",wi&&!m),bi("auto",!N&&(!b&&!wi||m));let Fn=N?"Esci":b?"Entra \xB7 "+vc[b.room]:"";Fn&&xt("use").lastElementChild.textContent!==Fn&&(xt("use").lastElementChild.textContent=Fn),wi&&!A&&(X("Siediti davanti alla siepe."),A=!0),wi||(A=!1);let Ji=N?["bambino","ricordo","sensi","canto"][N.door.room]:S>37&&Zi(v)<7?"vista":S>15&&Zi(v)<10?"sensi":S>15&&v<-10?"canto":S>15&&v>10?"desiderio":S>11.9&&S<15&&Zi(v)<3?"prologo":null;if(O&&!N&&S<9&&(kt.stop(),O="",ue("words","")),O){let At=kt.time();Xt(zc[O].slice(1),At),At>=kt.duration()-.02&&(xt("words").textContent="",O="",kt.stop())}Ji&&!O&&!I.has(Ji)&&(O=Ji,I.add(O),kt.memory(O)),kt.update(f,K,N?0:Si(vs(S+2,Zi(v)>26?28:0)/50),F,!!N)}else{w||(Ae+=Ee);let Re=fo(Ae/1.16);v=B*(1-Re),S=ae+(48-ae)*Re,se=fo((Ae-1.05)/1.22);let Te=kt.time();Ae>=2.78&&!J&&u==="poem"&&ft();let Fe=to(S),Ge=P+Nr(Nn(-P),Mi(-P))*Re;q.visible=!0,jt(Fe,xs-Ge,-.1*Nn(f*.54),.93*Nn(Re*xs),se),F+=Ee*9.4*Nn(Re*xs);let Ye=fo((Te-2.45)/30),Ze=pe+.21+1.9*fo((Ae+Te*.26)/10)+.31*Ye,je=(3.3-.98*fo(Ae/7)-.67*Ye)*(We?1.26:1),Qe=Fe+1.63-.45*se+.15*Nn(xs*Ye),Je=v-.12*se,vt=Fe+1.09-.16*se+.153*Ye,Ot=vs(-49.42,-S+Mi(Ze)*je);Wt(v+Nn(Ze)*je,Qe,Ot,Je,vt,-S-.05,49-16*Ye),W=je*.97,u==="poem"&&J&&(Xt(Sp,Te),xt("time").value=Te,Te>=39.29&&(oe("end"),kt.stop(),J=0,pe=0)),u==="end"&&(Wt(v+2.74,Fe+1.39,-49.08,v-.5,Fe+1.06,-47.45,39),W=2.94),kt.update(f,0,1,F)}xt("cue").style.opacity=f<$?"1":"0";let Se=a.village.update(f,v,S,C,kt.bus(),u==="walk"&&!N,Ee),Pe=xt("words");u==="walk"&&!N&&!O&&Se&&xt("subs").checked?(Pe.dataset.who!==Se[0]&&(Pe.dataset.who=Se[0]),ue("words",Se[1])):Pe.dataset.who&&(delete Pe.dataset.who,!O&&u==="walk"&&ue("words","")),s(f,T,W)}function Hn(Ee){if(window.halted){kt.pause(!0);return}let We=Si((Ee-p)/1e3,0,u==="poem"?.45:.15);p=Ee,!y&&!g&&!E&&!document.hidden&&!(w&&u==="poem"&&!ie)&&Kt(We),requestAnimationFrame(Hn)}if(i==="portrait"?Oe(!0):i==="silvia"?(ke(3.04),v=-1.96,ve(-1.47),D=-.187,k=!0,d=49,X("",0)):ke(i==="summit"?46.72:void 0),Kt(0),window.halted){kt.pause(!0);return}window.gameReady(e),p=performance.now(),requestAnimationFrame(Hn)}window.stopWorld=()=>{kt.stop(),kt.pause(!0)};window.runScene=Ex;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

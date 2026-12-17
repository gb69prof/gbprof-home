(()=>{var vu=0,jl=1,yu=2;var Gs=1,sa=2,ui=3,jn=0,en=1,Mt=2,wi=0,sr=1,Hi=2,Ql=3,ec=4,Mu=5,zi=100,bu=101,Su=102,Tu=103,wu=104,Au=200,Eu=201,Cu=202,Ru=203,Uo=204,No=205,Iu=206,Pu=207,Lu=208,Du=209,Uu=210,Nu=211,Fu=212,Bu=213,Ou=214,oa=0,aa=1,la=2,or=3,ca=4,ua=5,ha=6,fa=7,da=0,zu=1,ku=2,Ai=0,Vu=1,Gu=2,Hu=3,Wu=4,Xu=5,pa=6,qu=7;var tc=300,mr=301,gr=302,ma=303,ga=304,Hs=306,vn=1e3,Oi=1001,Fo=1002,Cn=1003,Yu=1004;var Ws=1005;var Qn=1006,xa=1007;var Wi=1008;var Dn=1009,nc=1010,ic=1011,es=1012,_a=1013,Xi=1014,ti=1015,qi=1016,va=1017,ya=1018,ts=1020,rc=35902,sc=35899,oc=1021,ac=1022,Vn=1023,Xr=1026,ns=1027,Ma=1028,ba=1029,lc=1030,Sa=1031;var Ta=1033,Xs=33776,qs=33777,Ys=33778,Zs=33779,wa=35840,Aa=35841,Ea=35842,Ca=35843,Ra=36196,Ia=37492,Pa=37496,La=37808,Da=37809,Ua=37810,Na=37811,Fa=37812,Ba=37813,Oa=37814,za=37815,ka=37816,Va=37817,Ga=37818,Ha=37819,Wa=37820,Xa=37821,qa=36492,Ya=36494,Za=36495,Ja=36283,$a=36284,Ka=36285,ja=36286;var Ts=2300,Bo=2301,Do=2302,Hl=2400,Wl=2401,Xl=2402;var Zu=3200,Yi=3201;var Qa=0,Ju=1,an="",Vt="srgb",ar="srgb-linear",ws="linear",It="srgb";var rr=7680;var ql=519,$u=512,Ku=513,ju=514,cc=515,Qu=516,eh=517,th=518,nh=519,Yl=35044;var uc="300 es",Kn=2e3,As=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Oo=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function mf(i,e){return(i%e+e)%e}function gl(i,e,t){return(1-t)*i+t*e}function gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],h=n[r+3],u=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=M;return}if(h!==M||c!==u||l!==p||f!==m){let x=1-a,d=c*u+l*p+f*m+h*M,v=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let D=Math.sqrt(T),I=Math.atan2(D,d*v);x=Math.sin(x*I)/D,a=Math.sin(a*I)/D}let S=a*v;if(c=c*x+u*S,l=l*x+p*S,f=f*x+m*S,h=h*x+M*S,x===1-a){let D=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=D,l*=D,f*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],h=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+f*h+c*p-l*u,e[t+1]=c*m+f*u+l*h-a*p,e[t+2]=l*m+f*p+a*u-c*h,e[t+3]=f*m-a*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),h=a(s/2),u=c(n/2),p=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*f*h+l*p*m,this._y=l*p*h-u*f*m,this._z=l*f*m+u*p*h,this._w=l*f*h-u*p*m;break;case"YXZ":this._x=u*f*h+l*p*m,this._y=l*p*h-u*f*m,this._z=l*f*m-u*p*h,this._w=l*f*h+u*p*m;break;case"ZXY":this._x=u*f*h-l*p*m,this._y=l*p*h+u*f*m,this._z=l*f*m+u*p*h,this._w=l*f*h-u*p*m;break;case"ZYX":this._x=u*f*h-l*p*m,this._y=l*p*h+u*f*m,this._z=l*f*m-u*p*h,this._w=l*f*h+u*p*m;break;case"YZX":this._x=u*f*h+l*p*m,this._y=l*p*h+u*f*m,this._z=l*f*m-u*p*h,this._w=l*f*h-u*p*m;break;case"XZY":this._x=u*f*h-l*p*m,this._y=l*p*h-u*f*m,this._z=l*f*m+u*p*h,this._w=l*f*h+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),f=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*f,this.y=n+c*f+a*l-s*h,this.z=r+c*h+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new se,Jc=new fn,lt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],p=n[5],m=n[8],M=r[0],x=r[3],d=r[6],v=r[1],T=r[4],S=r[7],D=r[2],I=r[5],U=r[8];return s[0]=o*M+a*v+c*D,s[3]=o*x+a*T+c*I,s[6]=o*d+a*S+c*U,s[1]=l*M+f*v+h*D,s[4]=l*x+f*T+h*I,s[7]=l*d+f*S+h*U,s[2]=u*M+p*v+m*D,s[5]=u*x+p*T+m*I,s[8]=u*d+p*S+m*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,u=a*c-f*s,p=l*s-o*c,m=t*h+n*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=h*M,e[1]=(r*l-f*n)*M,e[2]=(a*n-r*o)*M,e[3]=u*M,e[4]=(f*t-r*c)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new lt;function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){let i=Es("canvas");return i.style.display="block",i}var $c={};function qr(i){i in $c||($c[i]=!0,console.warn(i))}function rh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kc=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===It&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===an?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:Kc,fromXYZ:jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Kc,fromXYZ:jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var St=gf();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Es("canvas")),Pr.width=e.width,Pr.height=e.height;let r=Pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vl(r[o].image)):s.push(vl(r[o]))}else s=vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _f=0,yl=new se,dn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,r=Oi,s=Qn,o=Wi,a=Vn,c=Dn,l=i.DEFAULT_ANISOTROPY,f=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Js(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=tc;dn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],p=c[5],m=c[9],M=c[2],x=c[6],d=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+M)<.1&&Math.abs(m+x)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,S=(p+1)/2,D=(d+1)/2,I=(f+u)/4,U=(h+M)/4,H=(m+x)/4;return T>S&&T>D?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=I/n,s=U/n):S>D?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=I/r,s=H/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=U/s,r=H/s),this.set(n,r,s,t),this}let v=Math.sqrt((x-m)*(x-m)+(h-M)*(h-M)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(h-M)/v,this.z=(u-f)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new dn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(s,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),ho.subVectors(this.max,xs),Lr.subVectors(e.a,xs),Dr.subVectors(e.b,xs),Ur.subVectors(e.c,xs),Pi.subVectors(Dr,Lr),Li.subVectors(Ur,Dr),er.subVectors(Lr,Ur);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-er.z,er.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,er.z,0,-er.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-er.y,er.x,0];return!Ml(t,Lr,Dr,Ur,ho)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,Lr,Dr,Ur,ho))?!1:(fo.crossVectors(Pi,Li),t=[fo.x,fo.y,fo.z],Ml(t,Lr,Dr,Ur,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new se,new se,new se,new se,new se,new se,new se,new se],Zn=new se,uo=new oi,Lr=new se,Dr=new se,Ur=new se,Pi=new se,Li=new se,er=new se,xs=new se,ho=new se,fo=new se,tr=new se;function Ml(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){tr.fromArray(i,s);let a=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),c=e.dot(tr),l=t.dot(tr),f=n.dot(tr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var vf=new oi,_s=new se,bl=new se,Si=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(bl)),this.expandByPoint(_s.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new se,Sl=new se,po=new se,Di=new se,Tl=new se,mo=new se,wl=new se,Rs=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sl.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Sl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=Di.dot(this.direction),c=-Di.dot(po),l=Di.lengthSq(),f=Math.abs(1-o*o),h,u,p,m;if(f>0)if(h=o*c-a,u=o*a-c,m=s*f,h>=0)if(u>=-m)if(u<=m){let M=1/f;h*=M,u*=M,p=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Sl).addScaledVector(po,u),p}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),r=xi.dot(xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,r,s){Tl.subVectors(t,e),mo.subVectors(n,e),wl.crossVectors(Tl,mo);let o=this.direction.dot(wl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let c=a*this.direction.dot(mo.crossVectors(Di,mo));if(c<0)return null;let l=a*this.direction.dot(Tl.cross(Di));if(l<0||c+l>o)return null;let f=-a*Di.dot(wl);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,s,o,a,c,l,f,h,u,p,m,M,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,f,h,u,p,m,M,x)}set(e,t,n,r,s,o,a,c,l,f,h,u,p,m,M,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=m,d[11]=M,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Nr.setFromMatrixColumn(e,0).length(),s=1/Nr.setFromMatrixColumn(e,1).length(),o=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=o*f,p=o*h,m=a*f,M=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=u-M*l,t[9]=-a*c,t[2]=M-u*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*f,p=c*h,m=l*f,M=l*h;t[0]=u+M*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-m,t[6]=M+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*f,p=c*h,m=l*f,M=l*h;t[0]=u-M*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*f,t[9]=M-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*f,p=o*h,m=a*f,M=a*h;t[0]=c*f,t[4]=m*l-p,t[8]=u*l+M,t[1]=c*h,t[5]=M*l+u,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,m=a*c,M=a*l;t[0]=c*f,t[4]=M-u*h,t[8]=m*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*h+m,t[10]=u-M*h}else if(e.order==="XZY"){let u=o*c,p=o*l,m=a*c,M=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+M,t[5]=o*f,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*f,t[10]=M*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,Mf)}lookAt(e,t,n){let r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ui.crossVectors(n,In),Ui.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ui.crossVectors(n,In)),Ui.normalize(),go.crossVectors(In,Ui),r[0]=Ui.x,r[4]=go.x,r[8]=In.x,r[1]=Ui.y,r[5]=go.y,r[9]=In.y,r[2]=Ui.z,r[6]=go.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],p=n[13],m=n[2],M=n[6],x=n[10],d=n[14],v=n[3],T=n[7],S=n[11],D=n[15],I=r[0],U=r[4],H=r[8],E=r[12],g=r[1],L=r[5],B=r[9],K=r[13],k=r[2],Y=r[6],C=r[10],ne=r[14],$=r[3],fe=r[7],de=r[11],we=r[15];return s[0]=o*I+a*g+c*k+l*$,s[4]=o*U+a*L+c*Y+l*fe,s[8]=o*H+a*B+c*C+l*de,s[12]=o*E+a*K+c*ne+l*we,s[1]=f*I+h*g+u*k+p*$,s[5]=f*U+h*L+u*Y+p*fe,s[9]=f*H+h*B+u*C+p*de,s[13]=f*E+h*K+u*ne+p*we,s[2]=m*I+M*g+x*k+d*$,s[6]=m*U+M*L+x*Y+d*fe,s[10]=m*H+M*B+x*C+d*de,s[14]=m*E+M*K+x*ne+d*we,s[3]=v*I+T*g+S*k+D*$,s[7]=v*U+T*L+S*Y+D*fe,s[11]=v*H+T*B+S*C+D*de,s[15]=v*E+T*K+S*ne+D*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],p=e[14],m=e[3],M=e[7],x=e[11],d=e[15];return m*(+s*c*h-r*l*h-s*a*u+n*l*u+r*a*p-n*c*p)+M*(+t*c*p-t*l*u+s*o*u-r*o*p+r*l*f-s*c*f)+x*(+t*l*h-t*a*p-s*o*h+n*o*p+s*a*f-n*l*f)+d*(-r*a*f-t*c*h+t*a*u+r*o*h-n*o*u+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],p=e[11],m=e[12],M=e[13],x=e[14],d=e[15],v=h*x*l-M*u*l+M*c*p-a*x*p-h*c*d+a*u*d,T=m*u*l-f*x*l-m*c*p+o*x*p+f*c*d-o*u*d,S=f*M*l-m*h*l+m*a*p-o*M*p-f*a*d+o*h*d,D=m*h*c-f*M*c-m*a*u+o*M*u+f*a*x-o*h*x,I=t*v+n*T+r*S+s*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=v*U,e[1]=(M*u*s-h*x*s-M*r*p+n*x*p+h*r*d-n*u*d)*U,e[2]=(a*x*s-M*c*s+M*r*l-n*x*l-a*r*d+n*c*d)*U,e[3]=(h*c*s-a*u*s-h*r*l+n*u*l+a*r*p-n*c*p)*U,e[4]=T*U,e[5]=(f*x*s-m*u*s+m*r*p-t*x*p-f*r*d+t*u*d)*U,e[6]=(m*c*s-o*x*s-m*r*l+t*x*l+o*r*d-t*c*d)*U,e[7]=(o*u*s-f*c*s+f*r*l-t*u*l-o*r*p+t*c*p)*U,e[8]=S*U,e[9]=(m*h*s-f*M*s-m*n*p+t*M*p+f*n*d-t*h*d)*U,e[10]=(o*M*s-m*a*s+m*n*l-t*M*l-o*n*d+t*a*d)*U,e[11]=(f*a*s-o*h*s-f*n*l+t*h*l+o*n*p-t*a*p)*U,e[12]=D*U,e[13]=(f*M*r-m*h*r+m*n*u-t*M*u-f*n*x+t*h*x)*U,e[14]=(m*a*r-o*M*r-m*n*c+t*M*c+o*n*x-t*a*x)*U,e[15]=(o*h*r-f*a*r+f*n*c-t*h*c-o*n*u+t*a*u)*U,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,h=a+a,u=s*l,p=s*f,m=s*h,M=o*f,x=o*h,d=a*h,v=c*l,T=c*f,S=c*h,D=n.x,I=n.y,U=n.z;return r[0]=(1-(M+d))*D,r[1]=(p+S)*D,r[2]=(m-T)*D,r[3]=0,r[4]=(p-S)*I,r[5]=(1-(u+d))*I,r[6]=(x+v)*I,r[7]=0,r[8]=(m+T)*U,r[9]=(x-v)*U,r[10]=(1-(u+M))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Nr.set(r[0],r[1],r[2]).length(),o=Nr.set(r[4],r[5],r[6]).length(),a=Nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let l=1/s,f=1/o,h=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Kn,c=!1){let l=this.elements,f=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),m,M;if(c)m=s/(o-s),M=o*s/(o-s);else if(a===Kn)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===As)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Kn,c=!1){let l=this.elements,f=2/(t-e),h=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),m,M;if(c)m=1/(o-s),M=o/(o-s);else if(a===Kn)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===As)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nr=new se,Jn=new yt,yf=new se(0,0,0),Mf=new se(1,1,1),Ui=new se,go=new se,In=new se,Qc=new yt,eu=new fn,on=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bf=0,tu=new se,Fr=new fn,_i=new yt,xo=new se,vs=new se,Sf=new se,Tf=new fn,nu=new se(1,0,0),iu=new se(0,1,0),ru=new se(0,0,1),su={type:"added"},wf={type:"removed"},Br={type:"childadded",child:null},Al={type:"childremoved",child:null},Qt=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new on,n=new fn,r=new se(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new lt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(vs,xo,this.up):_i.lookAt(xo,vs,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Fr.setFromRotationMatrix(_i),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wf),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Qt.DEFAULT_UP=new se(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new se,vi=new se,El=new se,yi=new se,Or=new se,zr=new se,ou=new se,Cl=new se,Rl=new se,Il=new se,Pl=new Rt,Ll=new Rt,Dl=new Rt,Bi=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$n.subVectors(r,t),vi.subVectors(n,t),El.subVectors(e,t);let o=$n.dot($n),a=$n.dot(vi),c=$n.dot(El),l=vi.dot(vi),f=vi.dot(El),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,p=(l*c-a*f)*u,m=(o*f-a*c)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Pl,s.x),o.addScaledVector(Ll,s.y),o.addScaledVector(Dl,s.z),o}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),vi.subVectors(e,t),$n.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),$n.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Or.subVectors(r,n),zr.subVectors(s,n),Cl.subVectors(e,n);let c=Or.dot(Cl),l=zr.dot(Cl);if(c<=0&&l<=0)return t.copy(n);Rl.subVectors(e,r);let f=Or.dot(Rl),h=zr.dot(Rl);if(f>=0&&h<=f)return t.copy(r);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Or,o);Il.subVectors(e,s);let p=Or.dot(Il),m=zr.dot(Il);if(m>=0&&p<=m)return t.copy(s);let M=p*l-c*m;if(M<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(zr,a);let x=f*m-p*h;if(x<=0&&h-f>=0&&p-m>=0)return ou.subVectors(s,r),a=(h-f)/(h-f+(p-m)),t.copy(r).addScaledVector(ou,a);let d=1/(x+M+u);return o=M*d,a=u*d,t.copy(n).addScaledVector(Or,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=St.workingColorSpace){if(e=mf(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ul(o,s,e+1/3),this.g=Ul(o,s,e),this.b=Ul(o,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return St.workingToColorSpace(_n.copy(this),e),Math.round(gt(_n.r*255,0,255))*65536+Math.round(gt(_n.g*255,0,255))*256+Math.round(gt(_n.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vt){St.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(_o);let n=gl(Ni.h,_o.h,t),r=gl(Ni.s,_o.s,t),s=gl(Ni.l,_o.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new qe;qe.NAMES=sh;var Af=0,ai=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=sr,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=No,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new se,vo=new Ze,Ef=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),r=En(r,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yl&&(e.usage=this.usage),e}};var Ps=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cf=0,Fn=new yt,Nl=new Qt,kr=new se,Pn=new oi,ys=new oi,sn=new se,ft=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Ls:Ps)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Pn.min,ys.min),Pn.expandByPoint(sn),sn.addVectors(Pn.max,ys.max),Pn.expandByPoint(sn)):(Pn.expandByPoint(ys.min),Pn.expandByPoint(ys.max))}Pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)sn.fromBufferAttribute(a,l),c&&(kr.fromBufferAttribute(e,l),sn.add(kr)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let H=0;H<n.count;H++)a[H]=new se,c[H]=new se;let l=new se,f=new se,h=new se,u=new Ze,p=new Ze,m=new Ze,M=new se,x=new se;function d(H,E,g){l.fromBufferAttribute(n,H),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,g),u.fromBufferAttribute(s,H),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,g),f.sub(l),h.sub(l),p.sub(u),m.sub(u);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(M.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(L),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(L),a[H].add(M),a[E].add(M),a[g].add(M),c[H].add(x),c[E].add(x),c[g].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let H=0,E=v.length;H<E;++H){let g=v[H],L=g.start,B=g.count;for(let K=L,k=L+B;K<k;K+=3)d(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let T=new se,S=new se,D=new se,I=new se;function U(H){D.fromBufferAttribute(r,H),I.copy(D);let E=a[H];T.copy(E),T.sub(D.multiplyScalar(D.dot(E))).normalize(),S.crossVectors(I,E);let L=S.dot(c[H])<0?-1:1;o.setXYZW(H,T.x,T.y,T.z,L)}for(let H=0,E=v.length;H<E;++H){let g=v[H],L=g.start,B=g.count;for(let K=L,k=L+B;K<k;K+=3)U(e.getX(K+0)),U(e.getX(K+1)),U(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new se,s=new se,o=new se,a=new se,c=new se,l=new se,f=new se,h=new se;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),M=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(f),c.add(f),l.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),p=0,m=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*f;for(let d=0;d<f;d++)u[m++]=l[p++]}return new Wt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let p=l[h];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],h=s[l];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new yt,nr=new Rs,yo=new Si,lu=new se,Mo=new se,bo=new se,So=new se,Fl=new se,To=new se,cu=new se,wo=new se,ut=class extends Qt{constructor(e=new ft,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){To.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=a[c],h=s[c];f!==0&&(Fl.fromBufferAttribute(h,e),o?To.addScaledVector(Fl,f):To.addScaledVector(Fl.sub(t),f))}t.add(To)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(yo.containsPoint(nr.origin)===!1&&(nr.intersectSphere(yo,lu)===null||nr.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(au.copy(s).invert(),nr.copy(e.ray).applyMatrix4(au),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let x=u[m],d=o[x.materialIndex],v=Math.max(x.start,p.start),T=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let S=v,D=T;S<D;S+=3){let I=a.getX(S),U=a.getX(S+1),H=a.getX(S+2);r=Ao(this,d,e,n,l,f,h,I,U,H),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let x=m,d=M;x<d;x+=3){let v=a.getX(x),T=a.getX(x+1),S=a.getX(x+2);r=Ao(this,o,e,n,l,f,h,v,T,S),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let x=u[m],d=o[x.materialIndex],v=Math.max(x.start,p.start),T=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=v,D=T;S<D;S+=3){let I=S,U=S+1,H=S+2;r=Ao(this,d,e,n,l,f,h,I,U,H),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let x=m,d=M;x<d;x+=3){let v=x,T=x+1,S=x+2;r=Ao(this,o,e,n,l,f,h,v,T,S),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Rf(i,e,t,n,r,s,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===jn,a),c===null)return null;wo.copy(a),wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wo);return l<t.near||l>t.far?null:{distance:l,point:wo.clone(),object:i}}function Ao(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Mo),i.getVertexPosition(c,bo),i.getVertexPosition(l,So);let f=Rf(i,e,t,n,Mo,bo,So,cu);if(f){let h=new se;Bi.getBarycoord(cu,Mo,bo,So,h),r&&(f.uv=Bi.getInterpolatedAttribute(r,a,c,l,h,new Ze)),s&&(f.uv1=Bi.getInterpolatedAttribute(s,a,c,l,h,new Ze)),o&&(f.normal=Bi.getInterpolatedAttribute(o,a,c,l,h,new se),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new se,materialIndex:0};Bi.getNormal(Mo,bo,So,u.normal),f.face=u,f.barycoord=h}return f}var Xt=class i extends ft{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(h,2));function m(M,x,d,v,T,S,D,I,U,H,E){let g=S/U,L=D/H,B=S/2,K=D/2,k=I/2,Y=U+1,C=H+1,ne=0,$=0,fe=new se;for(let de=0;de<C;de++){let we=de*L-K;for(let X=0;X<Y;X++){let ue=X*g-B;fe[M]=ue*v,fe[x]=we*T,fe[d]=k,l.push(fe.x,fe.y,fe.z),fe[M]=0,fe[x]=0,fe[d]=I>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(X/U),h.push(1-de/H),ne+=1}}for(let de=0;de<H;de++)for(let we=0;we<U;we++){let X=u+we+Y*de,ue=u+we+Y*(de+1),ae=u+(we+1)+Y*(de+1),Q=u+(we+1)+Y*de;c.push(X,ue,Q),c.push(ue,ae,Q),$+=6}a.addGroup(p,$,E),p+=$,u+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let r in n)e[r]=n[r]}return e}function If(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var oh={clone:xr,merge:Mn},Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ds=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new se,uu=new Ze,hu=new Ze,un=class extends Ds{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,uu,hu),t.subVectors(hu,uu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ml*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vr=-90,Gr=1,Go=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(Vr,Gr,e,t);r.layers=this.layers,this.add(r);let s=new un(Vr,Gr,e,t);s.layers=this.layers,this.add(s);let o=new un(Vr,Gr,e,t);o.layers=this.layers,this.add(o);let a=new un(Vr,Gr,e,t);a.layers=this.layers,this.add(a);let c=new un(Vr,Gr,e,t);c.layers=this.layers,this.add(c);let l=new un(Vr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Us=class extends dn{constructor(e=[],t=mr,n,r,s,o,a,c,l,f){super(e,t,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ho=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:wi});s.uniforms.tEquirect.value=t;let o=new ut(r,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Qn),new Go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},hn=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,n),d=this._getHandJoint(l,M);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ns=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jr=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wo=class extends dn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Cn,f=Cn,h,u){super(null,o,a,c,l,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new yt,fu=new yt,Eo=[],du=new oi,Uf=new yt,Ms=new ut,bs=new Si,lr=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Uf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),du.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),bs.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hr),fu.multiplyMatrices(n,Hr),Ms.matrixWorld=fu,Ms.raycast(e,Eo);for(let o=0,a=Eo.length;o<a;o++){let c=Eo[o];c.instanceId=s,c.object=this,t.push(c)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(r*this.count),r,this.count,Ma,ti));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bl=new se,Nf=new se,Ff=new lt,si=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bl.subVectors(n,t).cross(Nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ff.getNormalMatrix(e),r=this.coplanarPoint(Bl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Si,Bf=new Ze(.5,.5),Co=new se,Kr=class{constructor(e=new si,t=new si,n=new si,r=new si,s=new si,o=new si){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],h=s[5],u=s[6],p=s[7],m=s[8],M=s[9],x=s[10],d=s[11],v=s[12],T=s[13],S=s[14],D=s[15];if(r[0].setComponents(l-o,p-f,d-m,D-v).normalize(),r[1].setComponents(l+o,p+f,d+m,D+v).normalize(),r[2].setComponents(l+a,p+h,d+M,D+T).normalize(),r[3].setComponents(l-a,p-h,d-M,D-T).normalize(),n)r[4].setComponents(c,u,x,S).normalize(),r[5].setComponents(l-c,p-u,d-x,D-S).normalize();else if(r[4].setComponents(l-c,p-u,d-x,D-S).normalize(),t===Kn)r[5].setComponents(l+c,p+u,d+x,D+S).normalize();else if(t===As)r[5].setComponents(c,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Bf.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Co.x=r.normal.x>0?e.max.x:e.min.x,Co.y=r.normal.y>0?e.max.y:e.min.y,Co.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xo=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pu=new yt,Zl=new Rs,Ro=new Si,Io=new se,cr=class extends Qt{constructor(e=new ft,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Ro.radius+=s,e.ray.intersectsSphere(Ro)===!1)return;pu.copy(r).invert(),Zl.copy(e.ray).applyMatrix4(pu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,M=p;m<M;m++){let x=l.getX(m);Io.fromBufferAttribute(h,x),mu(Io,x,c,r,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=u,M=p;m<M;m++)Io.fromBufferAttribute(h,m),mu(Io,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mu(i,e,t,n,r,s,o){let a=Zl.distanceSqToPoint(i);if(a<t){let c=new se;Zl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var On=class extends dn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ur=class extends dn{constructor(e,t,n=Xi,r,s,o,a=Cn,c=Cn,l,f=Xr,h=1){if(f!==Xr&&f!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fs=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pn=class i extends ft{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],h=[],u=[],p=[],m=0,M=[],x=n/2,d=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(p,2));function v(){let S=new se,D=new se,I=0,U=(t-e)/n;for(let H=0;H<=s;H++){let E=[],g=H/s,L=g*(t-e)+e;for(let B=0;B<=r;B++){let K=B/r,k=K*c+a,Y=Math.sin(k),C=Math.cos(k);D.x=L*Y,D.y=-g*n+x,D.z=L*C,h.push(D.x,D.y,D.z),S.set(Y,U,C).normalize(),u.push(S.x,S.y,S.z),p.push(K,1-g),E.push(m++)}M.push(E)}for(let H=0;H<r;H++)for(let E=0;E<s;E++){let g=M[E][H],L=M[E+1][H],B=M[E+1][H+1],K=M[E][H+1];(e>0||E!==0)&&(f.push(g,L,K),I+=3),(t>0||E!==s-1)&&(f.push(L,B,K),I+=3)}l.addGroup(d,I,0),d+=I}function T(S){let D=m,I=new Ze,U=new se,H=0,E=S===!0?e:t,g=S===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,x*g,0),u.push(0,g,0),p.push(.5,.5),m++;let L=m;for(let B=0;B<=r;B++){let k=B/r*c+a,Y=Math.cos(k),C=Math.sin(k);U.x=E*C,U.y=x*g,U.z=E*Y,h.push(U.x,U.y,U.z),u.push(0,g,0),I.x=Y*.5+.5,I.y=C*.5*g+.5,p.push(I.x,I.y),m++}for(let B=0;B<r;B++){let K=D+B,k=L+B;S===!0?f.push(k,k+1,K):f.push(k+1,k,K),H+=3}l.addGroup(d,H,S===!0?1:2),d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class i extends pn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends ft{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),f(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new se,S=new se,D=new se;for(let I=0;I<t.length;I+=3)p(t[I+0],T),p(t[I+1],S),p(t[I+2],D),c(T,S,D,v)}function c(v,T,S,D){let I=D+1,U=[];for(let H=0;H<=I;H++){U[H]=[];let E=v.clone().lerp(S,H/I),g=T.clone().lerp(S,H/I),L=I-H;for(let B=0;B<=L;B++)B===0&&H===I?U[H][B]=E:U[H][B]=E.clone().lerp(g,B/L)}for(let H=0;H<I;H++)for(let E=0;E<2*(I-H)-1;E++){let g=Math.floor(E/2);E%2===0?(u(U[H][g+1]),u(U[H+1][g]),u(U[H][g])):(u(U[H][g+1]),u(U[H+1][g+1]),u(U[H+1][g]))}}function l(v){let T=new se;for(let S=0;S<s.length;S+=3)T.x=s[S+0],T.y=s[S+1],T.z=s[S+2],T.normalize().multiplyScalar(v),s[S+0]=T.x,s[S+1]=T.y,s[S+2]=T.z}function f(){let v=new se;for(let T=0;T<s.length;T+=3){v.x=s[T+0],v.y=s[T+1],v.z=s[T+2];let S=x(v)/2/Math.PI+.5,D=d(v)/Math.PI+.5;o.push(S,1-D)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){let T=o[v+0],S=o[v+2],D=o[v+4],I=Math.max(T,S,D),U=Math.min(T,S,D);I>.9&&U<.1&&(T<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,T){let S=v*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function m(){let v=new se,T=new se,S=new se,D=new se,I=new Ze,U=new Ze,H=new Ze;for(let E=0,g=0;E<s.length;E+=9,g+=6){v.set(s[E+0],s[E+1],s[E+2]),T.set(s[E+3],s[E+4],s[E+5]),S.set(s[E+6],s[E+7],s[E+8]),I.set(o[g+0],o[g+1]),U.set(o[g+2],o[g+3]),H.set(o[g+4],o[g+5]),D.copy(v).add(T).add(S).divideScalar(3);let L=x(D);M(I,g+0,v,L),M(U,g+2,T,L),M(H,g+4,S,L)}}function M(v,T,S,D){D<0&&v.x===1&&(o[T]=v.x-1),S.x===0&&S.z===0&&(o[T]=D/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Os=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let f=n[r],u=n[r+1]-f,p=(o-f)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ze:new se);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new se,r=[],s=[],o=[],a=new se,c=new yt;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new se)}s[0]=new se,o[0]=new se;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(gt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(gt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function dc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,h){let u=(o-s)/l-(a-s)/(l+f)+(a-o)/f,p=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,p*=f,r(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Po=new se,Ol=new dc,zl=new dc,kl=new dc,hr=class extends qo{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new se){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Po.subVectors(r[0],r[1]).add(r[0]),l=Po);let h=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Po.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),Ol.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,m,M,x),zl.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,m,M,x),kl.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,m,M,x)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),zl.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),kl.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(Ol.calc(c),zl.calc(c),kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new se().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var li=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fr=class i extends ft{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],f=1/t,h=new se,u=new Ze,p=new se,m=new se,M=new se,x=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:x=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-x,p.z=d*0,M.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(M.x,M.y,M.z);break;default:x=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-x,p.z=d*0,m.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),c.push(p.x,p.y,p.z),M.copy(m)}for(let v=0;v<=t;v++){let T=n+v*f*r,S=Math.sin(T),D=Math.cos(T);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*S,h.y=e[I].y,h.z=e[I].x*D,o.push(h.x,h.y,h.z),u.x=v/t,u.y=I/(e.length-1),a.push(u.x,u.y);let U=c[3*I+0]*S,H=c[3*I+1],E=c[3*I+0]*D;l.push(U,H,E)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let S=T+v*e.length,D=S,I=S+e.length,U=S+e.length+1,H=S+1;s.push(D,I,H),s.push(U,H,I)}this.setIndex(s),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},zn=class i extends jr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yn=class i extends ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,h=e/a,u=t/c,p=[],m=[],M=[],x=[];for(let d=0;d<f;d++){let v=d*u-o;for(let T=0;T<l;T++){let S=T*h-s;m.push(S,-v,0),M.push(0,0,1),x.push(T/a),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let T=v+l*d,S=v+l*(d+1),D=v+1+l*(d+1),I=v+1+l*d;p.push(T,S,I),p.push(S,D,I)}this.setIndex(p),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ei=class i extends ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new se,u=new se,p=[],m=[],M=[],x=[];for(let d=0;d<=n;d++){let v=[],T=d/n,S=0;d===0&&o===0?S=.5/t:d===n&&c===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){let I=D/t;h.x=-e*Math.cos(r+I*s)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(r+I*s)*Math.sin(o+T*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),M.push(u.x,u.y,u.z),x.push(I+S,1-T),v.push(l++)}f.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let T=f[d][v+1],S=f[d][v],D=f[d+1][v],I=f[d+1][v+1];(d!==0||o>0)&&p.push(T,S,I),(d!==n-1||c<Math.PI)&&p.push(S,D,I)}this.setIndex(p),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kn=class i extends ft{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],f=new se,h=new se,u=new se;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let M=m/r*s,x=p/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(M),h.y=(e+t*Math.cos(x))*Math.sin(M),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let M=(r+1)*p+m-1,x=(r+1)*(p-1)+m-1,d=(r+1)*(p-1)+m,v=(r+1)*p+m;o.push(M,x,v),o.push(x,d,v)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qt=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pt=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wl:s=e,a=2*t-n;break;case Xl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wl:o=e,c=2*n-t;break;case Xl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),M=m*m,x=M*m,d=-u*x+2*u*M-u*m,v=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*m+1,T=(-1-p)*x+(1.5+p)*M+.5*m,S=p*x-p*M;for(let D=0;D!==a;++D)s[D]=d*o[f+D]+v*o[l+D]+T*o[c+D]+S*o[h+D];return s}},Jo=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(r-t),h=1-f;for(let u=0;u!==a;++u)s[u]=o[l+u]*h+o[c+u]*f;return s}},$o=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Of(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Do,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,u=h-n,p=h+n;for(let m=0;m!==n;++m){let M=t[h+m];if(M!==t[u+m]||M!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Bo;var ki=class extends Ln{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ts;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName="color";var jo=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};jo.prototype.ValueTypeName="number";var Qo=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let f=l+a;l!==f;l+=4)fn.slerpFlat(s,0,o,l-a,o,l,c);return s}},zs=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ts;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};ea.prototype.ValueTypeName="vector";var ta=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ah=new ta,na=class{constructor(e){this.manager=e!==void 0?e:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ks=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vl=new yt,gu=new se,xu=new se,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(gu),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _u=new yt,Ss=new se,Gl=new se,Jl=class extends ia{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new se(1,0,0),new se(-1,0,0),new se(0,0,1),new se(0,0,-1),new se(0,1,0),new se(0,-1,0)],this._cubeUps=[new se(0,1,0),new se(0,1,0),new se(0,1,0),new se(0,1,0),new se(0,0,1),new se(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ss),Gl.copy(n.position),Gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gl),n.updateMatrixWorld(),r.makeTranslation(-Ss.x,-Ss.y,-Ss.z),_u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,n.coordinateSystem,n.reversedDepth)}},Vs=class extends Qr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pr=class extends Ds{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$l=class extends ia{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ra=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pc="\\[\\]\\.:\\/",zf=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",kf="[^"+pc.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",mc),Gf=/(WCOD+)?/.source.replace("WCOD",kf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Xf=new RegExp("^"+Vf+Gf+Hf+Wf+"$"),qf=["material","materials","bones","map"],Kl=class{constructor(e,t,n){let r=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zf,"")}static parseTrackName(e){let t=Xf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Kl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G1=new Float32Array(1);function gc(i,e,t,n){let r=Yf(n);switch(t){case oc:return i*e;case Ma:return i*e/r.components*r.byteLength;case ba:return i*e/r.components*r.byteLength;case lc:return i*e*2/r.components*r.byteLength;case Sa:return i*e*2/r.components*r.byteLength;case ac:return i*e*3/r.components*r.byteLength;case Vn:return i*e*4/r.components*r.byteLength;case Ta:return i*e*4/r.components*r.byteLength;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Ea:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qa:case Ya:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ja:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yf(i){switch(i){case Dn:case nc:return{byteLength:1,components:1};case es:case ic:case qi:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case Xi:case _a:case ti:return{byteLength:4,components:1};case rc:case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ph(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ed(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<h.length;p++){let m=h[u],M=h[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++u,h[u]=M)}h.length=u+1;for(let p=0,m=h.length;p<m;p++){let M=h[p];i.bufferSubData(l,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cd=`#ifdef USE_BATCHING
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
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pd=`#ifdef USE_IRIDESCENCE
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
#endif`,md=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,Qd=`struct PhysicalMaterial {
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
}`,ep=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,S0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,A0=`#define TOON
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
}`,E0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:td,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:rd,alphatest_fragment:sd,alphatest_pars_fragment:od,aomap_fragment:ad,aomap_pars_fragment:ld,batching_pars_vertex:cd,batching_vertex:ud,begin_vertex:hd,beginnormal_vertex:fd,bsdfs:dd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:vd,color_fragment:yd,color_pars_fragment:Md,color_pars_vertex:bd,color_vertex:Sd,common:Td,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Ed,displacementmap_vertex:Cd,emissivemap_fragment:Rd,emissivemap_pars_fragment:Id,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Dd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Yd,envmap_vertex:Bd,fog_vertex:Od,fog_pars_vertex:zd,fog_fragment:kd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:jd,lights_physical_pars_fragment:Qd,lights_fragment_begin:ep,lights_fragment_maps:tp,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:op,map_fragment:ap,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:up,metalnessmap_fragment:hp,metalnessmap_pars_fragment:fp,morphinstance_vertex:dp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:xp,normal_fragment_begin:_p,normal_fragment_maps:vp,normal_pars_fragment:yp,normal_pars_vertex:Mp,normal_vertex:bp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Ep,opaque_fragment:Cp,packing:Rp,premultiplied_alpha_fragment:Ip,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Bp,shadowmap_vertex:Op,shadowmask_pars_fragment:zp,skinbase_vertex:kp,skinning_pars_vertex:Vp,skinning_vertex:Gp,skinnormal_vertex:Hp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:$p,uv_pars_vertex:Kp,uv_vertex:jp,worldpos_vertex:Qp,background_vert:e0,background_frag:t0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:r0,cube_frag:s0,depth_vert:o0,depth_frag:a0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:u0,equirect_frag:h0,linedashed_vert:f0,linedashed_frag:d0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:x0,meshmatcap_vert:_0,meshmatcap_frag:v0,meshnormal_vert:y0,meshnormal_frag:M0,meshphong_vert:b0,meshphong_frag:S0,meshphysical_vert:T0,meshphysical_frag:w0,meshtoon_vert:A0,meshtoon_frag:E0,points_vert:C0,points_frag:R0,shadow_vert:I0,shadow_frag:P0,sprite_vert:L0,sprite_frag:D0},Ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},hi={basic:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Mn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Mn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Mn([Ge.points,Ge.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Mn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Mn([Ge.common,Ge.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Mn([Ge.sprite,Ge.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Mn([Ge.common,Ge.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Mn([Ge.lights,Ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};hi.physical={uniforms:Mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var el={r:0,b:0,g:0},_r=new on,U0=new yt;function N0(i,e,t,n,r,s,o){let a=new qe(0),c=s===!0?0:1,l,f,h=null,u=0,p=null;function m(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function M(T){let S=!1,D=m(T);D===null?d(a,c):D&&D.isColor&&(d(D,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){let D=m(S);D&&(D.isCubeTexture||D.mapping===Hs)?(f===void 0&&(f=new ut(new Xt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:xr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,U,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),_r.copy(S.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),f.material.uniforms.envMap.value=D,f.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(_r)),f.material.toneMapped=St.getTransfer(D.colorSpace)!==It,(h!==D||u!==D.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=D,u=D.version,p=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new ut(new yn(2,2),new jt({name:"BackgroundMaterial",uniforms:xr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=St.getTransfer(D.colorSpace)!==It,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||u!==D.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=D,u=D.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,S){T.getRGB(el,fc(i)),n.buffers.color.setClear(el.r,el.g,el.b,S,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:M,addToRenderList:x,dispose:v}}function F0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(g,L,B,K,k){let Y=!1,C=h(K,B,L);s!==C&&(s=C,l(s.object)),Y=p(g,K,B,k),Y&&m(g,K,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(g,L,B,K),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function f(g){return i.deleteVertexArray(g)}function h(g,L,B){let K=B.wireframe===!0,k=n[g.id];k===void 0&&(k={},n[g.id]=k);let Y=k[L.id];Y===void 0&&(Y={},k[L.id]=Y);let C=Y[K];return C===void 0&&(C=u(c()),Y[K]=C),C}function u(g){let L=[],B=[],K=[];for(let k=0;k<t;k++)L[k]=0,B[k]=0,K[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:K,object:g,attributes:{},index:null}}function p(g,L,B,K){let k=s.attributes,Y=L.attributes,C=0,ne=B.getAttributes();for(let $ in ne)if(ne[$].location>=0){let de=k[$],we=Y[$];if(we===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(we=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(we=g.instanceColor)),de===void 0||de.attribute!==we||we&&de.data!==we.data)return!0;C++}return s.attributesNum!==C||s.index!==K}function m(g,L,B,K){let k={},Y=L.attributes,C=0,ne=B.getAttributes();for(let $ in ne)if(ne[$].location>=0){let de=Y[$];de===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(de=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(de=g.instanceColor));let we={};we.attribute=de,de&&de.data&&(we.data=de.data),k[$]=we,C++}s.attributes=k,s.attributesNum=C,s.index=K}function M(){let g=s.newAttributes;for(let L=0,B=g.length;L<B;L++)g[L]=0}function x(g){d(g,0)}function d(g,L){let B=s.newAttributes,K=s.enabledAttributes,k=s.attributeDivisors;B[g]=1,K[g]===0&&(i.enableVertexAttribArray(g),K[g]=1),k[g]!==L&&(i.vertexAttribDivisor(g,L),k[g]=L)}function v(){let g=s.newAttributes,L=s.enabledAttributes;for(let B=0,K=L.length;B<K;B++)L[B]!==g[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function T(g,L,B,K,k,Y,C){C===!0?i.vertexAttribIPointer(g,L,B,k,Y):i.vertexAttribPointer(g,L,B,K,k,Y)}function S(g,L,B,K){M();let k=K.attributes,Y=B.getAttributes(),C=L.defaultAttributeValues;for(let ne in Y){let $=Y[ne];if($.location>=0){let fe=k[ne];if(fe===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(fe=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(fe=g.instanceColor)),fe!==void 0){let de=fe.normalized,we=fe.itemSize,X=e.get(fe);if(X===void 0)continue;let ue=X.buffer,ae=X.type,Q=X.bytesPerElement,G=ae===i.INT||ae===i.UNSIGNED_INT||fe.gpuType===_a;if(fe.isInterleavedBufferAttribute){let P=fe.data,ee=P.stride,j=fe.offset;if(P.isInstancedInterleavedBuffer){for(let ce=0;ce<$.locationSize;ce++)d($.location+ce,P.meshPerAttribute);g.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ce=0;ce<$.locationSize;ce++)x($.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ce=0;ce<$.locationSize;ce++)T($.location+ce,we/$.locationSize,ae,de,ee*Q,(j+we/$.locationSize*ce)*Q,G)}else{if(fe.isInstancedBufferAttribute){for(let P=0;P<$.locationSize;P++)d($.location+P,fe.meshPerAttribute);g.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let P=0;P<$.locationSize;P++)x($.location+P);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let P=0;P<$.locationSize;P++)T($.location+P,we/$.locationSize,ae,de,we*Q,we/$.locationSize*P*Q,G)}}else if(C!==void 0){let de=C[ne];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv($.location,de);break;case 3:i.vertexAttrib3fv($.location,de);break;case 4:i.vertexAttrib4fv($.location,de);break;default:i.vertexAttrib1fv($.location,de)}}}}v()}function D(){H();for(let g in n){let L=n[g];for(let B in L){let K=L[B];for(let k in K)f(K[k].object),delete K[k];delete L[B]}delete n[g]}}function I(g){if(n[g.id]===void 0)return;let L=n[g.id];for(let B in L){let K=L[B];for(let k in K)f(K[k].object),delete K[k];delete L[B]}delete n[g.id]}function U(g){for(let L in n){let B=n[L];if(B[g.id]===void 0)continue;let K=B[g.id];for(let k in K)f(K[k].object),delete K[k];delete B[g.id]}}function H(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:H,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:x,disableUnusedAttributes:v}}function B0(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),t.update(f,n,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m];t.update(p,n,1)}function c(l,f,h,u){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],f[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let m=0;for(let M=0;M<h;M++)m+=f[M]*u[M];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function O0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(U){return!(U!==Vn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let H=U===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Dn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ti&&!H)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:D,maxSamples:I}}function z0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new si,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){let m=h.clippingPlanes,M=h.clipIntersection,x=h.clipShadows,d=i.get(h);if(!r||m===null||m.length===0||s&&!x)s?f(null):l();else{let v=s?0:n,T=v*4,S=d.clippingState||null;c.value=S,S=f(m,u,T,p);for(let D=0;D!==T;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,p,m){let M=h!==null?h.length:0,x=null;if(M!==0){if(x=c.value,m!==!0||x===null){let d=p+M*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<d)&&(x=new Float32Array(d));for(let T=0,S=p;T!==M;++T,S+=4)o.copy(h[T]).applyMatrix4(v,a),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function k0(i){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=mr:a===ga&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===ga)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ho(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var rs=4,lh=[.125,.215,.35,.446,.526,.582],Mr=20,xc=new pr,ch=new qe,_c=null,vc=0,yc=0,Mc=!1,yr=(1+Math.sqrt(5))/2,is=1/yr,uh=[new se(-yr,is,0),new se(yr,is,0),new se(-is,0,yr),new se(is,0,yr),new se(0,yr,-is),new se(0,yr,is),new se(-1,1,-1),new se(1,1,-1),new se(-1,1,1),new se(1,1,1)],V0=new se,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=V0}=s;_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,vc,yc),this._renderer.xr.enabled=Mc,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:qi,format:Vn,colorSpace:ar,depthBuffer:!1},r=hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(s)),this._blurMaterial=H0(s,e,t)}return r}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,xc)}_sceneToCubeUV(e,t,n,r,s){let c=new un(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(ch),h.toneMapping=Ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let M=new Ti({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new ut(new Xt,M),d=!1,v=e.background;v?v.isColor&&(M.color.copy(v),e.background=null,d=!0):(M.color.copy(ch),d=!0);for(let T=0;T<6;T++){let S=T%3;S===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[T],s.y,s.z)):S===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[T]));let D=this._cubeSize;tl(r,S*D,T>2?D:0,D,D),h.setRenderTarget(r),d&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===mr||e.mapping===gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=uh[(r-s-1)%uh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ut(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Mr-1),M=s/m,x=isFinite(s)?1+Math.floor(f*M):Mr;x>Mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Mr}`);let d=[],v=0;for(let U=0;U<Mr;++U){let H=U/M,E=Math.exp(-H*H/2);d.push(E),U===0?v+=E:U<x&&(v+=2*E)}for(let U=0;U<d.length;U++)d[U]=d[U]/v;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:T}=this;u.dTheta.value=m,u.mipInt.value=T-n;let S=this._sizeLods[r],D=3*S*(r>T-rs?r-T+rs:0),I=4*(this._cubeSize-S);tl(t,D,I,3*S,2*S),c.setRenderTarget(t),c.render(h,xc)}};function G0(i){let e=[],t=[],n=[],r=i,s=i-rs+1+lh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-rs?c=lh[o-i+rs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,m=6,M=3,x=2,d=1,v=new Float32Array(M*m*p),T=new Float32Array(x*m*p),S=new Float32Array(d*m*p);for(let I=0;I<p;I++){let U=I%3*2/3-1,H=I>2?0:-1,E=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];v.set(E,M*m*I),T.set(u,x*m*I);let g=[I,I,I,I,I,I];S.set(g,d*m*I)}let D=new ft;D.setAttribute("position",new Wt(v,M)),D.setAttribute("uv",new Wt(T,x)),D.setAttribute("faceIndex",new Wt(S,d)),e.push(D),r>rs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hh(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function H0(i,e,t){let n=new Float32Array(Mr),r=new se(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function fh(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function dh(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function W0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ma||c===ga,f=c===mr||c===gr;if(l||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new il(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new il(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function q0(i,e,t,n){let r={},s=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(h){let u=[],p=h.index,m=h.attributes.position,M=0;if(p!==null){let v=p.array;M=p.version;for(let T=0,S=v.length;T<S;T+=3){let D=v[T+0],I=v[T+1],U=v[T+2];u.push(D,I,I,U,U,D)}}else if(m!==void 0){let v=m.array;M=m.version;for(let T=0,S=v.length/3-1;T<S;T+=3){let D=T+0,I=T+1,U=T+2;u.push(D,I,I,U,U,D)}}else return;let x=new(hc(u)?Ls:Ps)(u,1);x.version=M;let d=s.get(h);d&&e.remove(d),s.set(h,x)}function f(h){let u=s.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function Y0(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*o),t.update(p,n,1)}function l(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,s,u*o,m),t.update(p,n,m))}function f(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,m);let x=0;for(let d=0;d<m;d++)x+=p[d];t.update(x,n,1)}function h(u,p,m,M){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],M[d]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,M,0,m);let d=0;for(let v=0;v<m;v++)d+=p[v]*M[v];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function J0(i,e,t){let n=new WeakMap,r=new Rt;function s(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==h){let E=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),M===!0&&(T=3);let S=a.attributes.position.count*T,D=1;S>e.maxTextureSize&&(D=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let I=new Float32Array(S*D*4*h),U=new Cs(I,S,D,h);U.type=ti,U.needsUpdate=!0;let H=T*4;for(let g=0;g<h;g++){let L=x[g],B=d[g],K=v[g],k=S*D*4*g;for(let Y=0;Y<L.count;Y++){let C=Y*H;p===!0&&(r.fromBufferAttribute(L,Y),I[k+C+0]=r.x,I[k+C+1]=r.y,I[k+C+2]=r.z,I[k+C+3]=0),m===!0&&(r.fromBufferAttribute(B,Y),I[k+C+4]=r.x,I[k+C+5]=r.y,I[k+C+6]=r.z,I[k+C+7]=0),M===!0&&(r.fromBufferAttribute(K,Y),I[k+C+8]=r.x,I[k+C+9]=r.y,I[k+C+10]=r.z,I[k+C+11]=K.itemSize===4?r.w:1)}}u={count:h,texture:U,size:new Ze(S,D)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function $0(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Lh=new dn,ph=new ur(1,1),Dh=new Cs,Uh=new Vo,Nh=new Us,mh=[],gh=[],xh=new Float32Array(16),_h=new Float32Array(9),vh=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=mh[r];if(s===void 0&&(s=new Float32Array(r),mh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function tm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),nn(t,n)}}function nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),nn(t,n)}}function im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),nn(t,n)}}function rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function fm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=cc,s=ph):s=Lh,t.setTexture2D(e||s,r)}function dm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Uh,r)}function pm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nh,r)}function mm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Dh,r)}function gm(i){switch(i){case 5126:return K0;case 35664:return j0;case 35665:return Q0;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return rm;case 35667:case 35671:return sm;case 35668:case 35672:return om;case 35669:case 35673:return am;case 5125:return lm;case 36294:return cm;case 36295:return um;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}function xm(i,e){i.uniform1fv(this.addr,e)}function _m(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function vm(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function ym(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function Mm(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bm(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sm(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tm(i,e){i.uniform1iv(this.addr,e)}function wm(i,e){i.uniform2iv(this.addr,e)}function Am(i,e){i.uniform3iv(this.addr,e)}function Em(i,e){i.uniform4iv(this.addr,e)}function Cm(i,e){i.uniform1uiv(this.addr,e)}function Rm(i,e){i.uniform2uiv(this.addr,e)}function Im(i,e){i.uniform3uiv(this.addr,e)}function Pm(i,e){i.uniform4uiv(this.addr,e)}function Lm(i,e,t){let n=this.cache,r=e.length,s=sl(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Lh,s[o])}function Dm(i,e,t){let n=this.cache,r=e.length,s=sl(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Uh,s[o])}function Um(i,e,t){let n=this.cache,r=e.length,s=sl(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Nh,s[o])}function Nm(i,e,t){let n=this.cache,r=e.length,s=sl(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Dh,s[o])}function Fm(i){switch(i){case 5126:return xm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return Mm;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return Tm;case 35667:case 35671:return wm;case 35668:case 35672:return Am;case 35669:case 35673:return Em;case 5125:return Cm;case 36294:return Rm;case 36295:return Im;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}var Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gm(t.type)}},Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fm(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function yh(i,e){i.seq.push(e),i.map[e.id]=e}function Bm(i,e,t){let n=i.name,r=n.length;for(bc.lastIndex=0;;){let s=bc.exec(n),o=bc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){yh(t,l===void 0?new Sc(a,i,e):new Tc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wc(a),yh(t,h)),t=h}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Bm(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Mh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Om=37297,zm=0;function km(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bh=new lt;function Vm(i){St._getMatrix(bh,St.workingColorSpace,i);let e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case ws:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+km(i.getShaderSource(e),a)}else return s}function Gm(i,e){let t=Vm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hm(i,e){let t;switch(e){case Vu:t="Linear";break;case Gu:t="Reinhard";break;case Hu:t="Cineon";break;case Wu:t="ACESFilmic";break;case pa:t="AgX";break;case qu:t="Neutral";break;case Xu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new se;function Wm(){St.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function qm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ym(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $s(i){return i!==""}function Th(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(Zm,$m)}var Jm=new Map;function $m(i,e){let t=dt[e];if(t===void 0){let n=Jm.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ac(t)}var Km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(Km,jm)}function jm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===sa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function e1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===gr&&(e="ENVMAP_MODE_REFRACTION"),e}function n1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case da:e="ENVMAP_BLENDING_MULTIPLY";break;case zu:e="ENVMAP_BLENDING_MIX";break;case ku:e="ENVMAP_BLENDING_ADD";break}return e}function i1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function r1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Qm(t),l=e1(t),f=t1(t),h=n1(t),u=i1(t),p=Xm(t),m=qm(s),M=r.createProgram(),x,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($s).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($s).join(`
`),d.length>0&&(d+=`
`)):(x=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),d=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Gm("linearToOutputTexel",t.outputColorSpace),Wm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=Ac(o),o=Th(o,t),o=wh(o,t),a=Ac(a),a=Th(a,t),a=wh(a,t),o=Ah(o),a=Ah(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=v+x+o,S=v+d+a,D=Mh(r,r.VERTEX_SHADER,T),I=Mh(r,r.FRAGMENT_SHADER,S);r.attachShader(M,D),r.attachShader(M,I),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function U(L){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(M)||"",K=r.getShaderInfoLog(D)||"",k=r.getShaderInfoLog(I)||"",Y=B.trim(),C=K.trim(),ne=k.trim(),$=!0,fe=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,D,I);else{let de=Sh(r,D,"vertex"),we=Sh(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+de+`
`+we)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(C===""||ne==="")&&(fe=!1);fe&&(L.diagnostics={runnable:$,programLog:Y,vertexShader:{log:C,prefix:x},fragmentShader:{log:ne,prefix:d}})}r.deleteShader(D),r.deleteShader(I),H=new ss(r,M),E=Ym(r,M)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(M,Om)),g},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zm++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=I,this}var s1=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};function o1(i,e,t,n,r,s,o){let a=new Is,c=new Ec,l=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return l.add(E),E===0?"uv":`uv${E}`}function x(E,g,L,B,K){let k=B.fog,Y=K.geometry,C=E.isMeshStandardMaterial?B.environment:null,ne=(E.isMeshStandardMaterial?t:e).get(E.envMap||C),$=ne&&ne.mapping===Hs?ne.image.height:null,fe=m[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let de=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,we=de!==void 0?de.length:0,X=0;Y.morphAttributes.position!==void 0&&(X=1),Y.morphAttributes.normal!==void 0&&(X=2),Y.morphAttributes.color!==void 0&&(X=3);let ue,ae,Q,G;if(fe){let Ve=hi[fe];ue=Ve.vertexShader,ae=Ve.fragmentShader}else ue=E.vertexShader,ae=E.fragmentShader,c.update(E),Q=c.getVertexShaderID(E),G=c.getFragmentShaderID(E);let P=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),j=K.isInstancedMesh===!0,ce=K.isBatchedMesh===!0,_e=!!E.map,oe=!!E.matcap,A=!!ne,Z=!!E.aoMap,ie=!!E.lightMap,re=!!E.bumpMap,q=!!E.normalMap,Re=!!E.displacementMap,ye=!!E.emissiveMap,Ae=!!E.metalnessMap,Ee=!!E.roughnessMap,Ie=E.anisotropy>0,O=E.clearcoat>0,_=E.dispersion>0,F=E.iridescence>0,y=E.sheen>0,b=E.transmission>0,w=Ie&&!!E.anisotropyMap,z=O&&!!E.clearcoatMap,R=O&&!!E.clearcoatNormalMap,V=O&&!!E.clearcoatRoughnessMap,te=F&&!!E.iridescenceMap,W=F&&!!E.iridescenceThicknessMap,le=y&&!!E.sheenColorMap,xe=y&&!!E.sheenRoughnessMap,ve=!!E.specularMap,pe=!!E.specularColorMap,Ne=!!E.specularIntensityMap,J=b&&!!E.transmissionMap,Te=b&&!!E.thicknessMap,Pe=!!E.gradientMap,Le=!!E.alphaMap,Ce=E.alphaTest>0,ge=!!E.alphaHash,Be=!!E.extensions,De=Ai;E.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(De=i.toneMapping);let We={shaderID:fe,shaderType:E.type,shaderName:E.name,vertexShader:ue,fragmentShader:ae,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:G,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ce,batchingColor:ce&&K._colorsTexture!==null,instancing:j,instancingColor:j&&K.instanceColor!==null,instancingMorph:j&&K.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ar,alphaToCoverage:!!E.alphaToCoverage,map:_e,matcap:oe,envMap:A,envMapMode:A&&ne.mapping,envMapCubeUVHeight:$,aoMap:Z,lightMap:ie,bumpMap:re,normalMap:q,displacementMap:u&&Re,emissiveMap:ye,normalMapObjectSpace:q&&E.normalMapType===Ju,normalMapTangentSpace:q&&E.normalMapType===Qa,metalnessMap:Ae,roughnessMap:Ee,anisotropy:Ie,anisotropyMap:w,clearcoat:O,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:V,dispersion:_,iridescence:F,iridescenceMap:te,iridescenceThicknessMap:W,sheen:y,sheenColorMap:le,sheenRoughnessMap:xe,specularMap:ve,specularColorMap:pe,specularIntensityMap:Ne,transmission:b,transmissionMap:J,thicknessMap:Te,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===sr&&E.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ce,alphaHash:ge,combine:E.combine,mapUv:_e&&M(E.map.channel),aoMapUv:Z&&M(E.aoMap.channel),lightMapUv:ie&&M(E.lightMap.channel),bumpMapUv:re&&M(E.bumpMap.channel),normalMapUv:q&&M(E.normalMap.channel),displacementMapUv:Re&&M(E.displacementMap.channel),emissiveMapUv:ye&&M(E.emissiveMap.channel),metalnessMapUv:Ae&&M(E.metalnessMap.channel),roughnessMapUv:Ee&&M(E.roughnessMap.channel),anisotropyMapUv:w&&M(E.anisotropyMap.channel),clearcoatMapUv:z&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:W&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:le&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&M(E.sheenRoughnessMap.channel),specularMapUv:ve&&M(E.specularMap.channel),specularColorMapUv:pe&&M(E.specularColorMap.channel),specularIntensityMapUv:Ne&&M(E.specularIntensityMap.channel),transmissionMapUv:J&&M(E.transmissionMap.channel),thicknessMapUv:Te&&M(E.thicknessMap.channel),alphaMapUv:Le&&M(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(q||Ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Y.attributes.uv&&(_e||Le),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:K.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:X,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:_e&&E.map.isVideoTexture===!0&&St.getTransfer(E.map.colorSpace)===It,decodeVideoTextureEmissive:ye&&E.emissiveMap.isVideoTexture===!0&&St.getTransfer(E.emissiveMap.colorSpace)===It,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Mt,flipSided:E.side===en,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Be&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&E.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function d(E){let g=[];if(E.shaderID?g.push(E.shaderID):(g.push(E.customVertexShaderID),g.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)g.push(L),g.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(g,E),T(g,E),g.push(i.outputColorSpace)),g.push(E.customProgramCacheKey),g.join()}function v(E,g){E.push(g.precision),E.push(g.outputColorSpace),E.push(g.envMapMode),E.push(g.envMapCubeUVHeight),E.push(g.mapUv),E.push(g.alphaMapUv),E.push(g.lightMapUv),E.push(g.aoMapUv),E.push(g.bumpMapUv),E.push(g.normalMapUv),E.push(g.displacementMapUv),E.push(g.emissiveMapUv),E.push(g.metalnessMapUv),E.push(g.roughnessMapUv),E.push(g.anisotropyMapUv),E.push(g.clearcoatMapUv),E.push(g.clearcoatNormalMapUv),E.push(g.clearcoatRoughnessMapUv),E.push(g.iridescenceMapUv),E.push(g.iridescenceThicknessMapUv),E.push(g.sheenColorMapUv),E.push(g.sheenRoughnessMapUv),E.push(g.specularMapUv),E.push(g.specularColorMapUv),E.push(g.specularIntensityMapUv),E.push(g.transmissionMapUv),E.push(g.thicknessMapUv),E.push(g.combine),E.push(g.fogExp2),E.push(g.sizeAttenuation),E.push(g.morphTargetsCount),E.push(g.morphAttributeCount),E.push(g.numDirLights),E.push(g.numPointLights),E.push(g.numSpotLights),E.push(g.numSpotLightMaps),E.push(g.numHemiLights),E.push(g.numRectAreaLights),E.push(g.numDirLightShadows),E.push(g.numPointLightShadows),E.push(g.numSpotLightShadows),E.push(g.numSpotLightShadowsWithMaps),E.push(g.numLightProbes),E.push(g.shadowMapType),E.push(g.toneMapping),E.push(g.numClippingPlanes),E.push(g.numClipIntersection),E.push(g.depthPacking)}function T(E,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),g.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),E.push(a.mask)}function S(E){let g=m[E.type],L;if(g){let B=hi[g];L=oh.clone(B.uniforms)}else L=E.uniforms;return L}function D(E,g){let L;for(let B=0,K=f.length;B<K;B++){let k=f[B];if(k.cacheKey===g){L=k,++L.usedTimes;break}}return L===void 0&&(L=new r1(i,g,E,s),f.push(L)),L}function I(E){if(--E.usedTimes===0){let g=f.indexOf(E);f[g]=f[f.length-1],f.pop(),E.destroy()}}function U(E){c.remove(E)}function H(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:I,releaseShaderCache:U,programs:f,dispose:H}}function a1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function l1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,u,p,m,M,x){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:m,renderOrder:h.renderOrder,z:M,group:x},i[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=M,d.group=x),e++,d}function a(h,u,p,m,M,x){let d=o(h,u,p,m,M,x);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(h,u,p,m,M,x){let d=o(h,u,p,m,M,x);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,u){t.length>1&&t.sort(h||l1),n.length>1&&n.sort(u||Ch),r.length>1&&r.sort(u||Ch)}function f(){for(let h=e,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function c1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Rh,i.set(n,[o])):r>=s.length?(o=new Rh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function u1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new qe};break;case"SpotLight":t={position:new se,direction:new se,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function h1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f1=0;function d1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p1(i){let e=new u1,t=h1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new se);let r=new se,s=new yt,o=new yt;function a(l){let f=0,h=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,m=0,M=0,x=0,d=0,v=0,T=0,S=0,D=0,I=0,U=0;l.sort(d1);for(let E=0,g=l.length;E<g;E++){let L=l[E],B=L.color,K=L.intensity,k=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=B.r*K,h+=B.g*K,u+=B.b*K;else if(L.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(L.sh.coefficients[C],K);U++}else if(L.isDirectionalLight){let C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ne=L.shadow,$=t.get(L);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=L.shadow.matrix,v++}n.directional[p]=C,p++}else if(L.isSpotLight){let C=e.get(L);C.position.setFromMatrixPosition(L.matrixWorld),C.color.copy(B).multiplyScalar(K),C.distance=k,C.coneCos=Math.cos(L.angle),C.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),C.decay=L.decay,n.spot[M]=C;let ne=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,ne.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[M]=ne.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=Y,S++}M++}else if(L.isRectAreaLight){let C=e.get(L);C.color.copy(B).multiplyScalar(K),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=C,x++}else if(L.isPointLight){let C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),C.distance=L.distance,C.decay=L.decay,L.castShadow){let ne=L.shadow,$=t.get(L);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,$.shadowCameraNear=ne.camera.near,$.shadowCameraFar=ne.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=L.shadow.matrix,T++}n.point[m]=C,m++}else if(L.isHemisphereLight){let C=e.get(L);C.skyColor.copy(L.color).multiplyScalar(K),C.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[d]=C,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let H=n.hash;(H.directionalLength!==p||H.pointLength!==m||H.spotLength!==M||H.rectAreaLength!==x||H.hemiLength!==d||H.numDirectionalShadows!==v||H.numPointShadows!==T||H.numSpotShadows!==S||H.numSpotMaps!==D||H.numLightProbes!==U)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=x,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=S+D-I,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,H.directionalLength=p,H.pointLength=m,H.spotLength=M,H.rectAreaLength=x,H.hemiLength=d,H.numDirectionalShadows=v,H.numPointShadows=T,H.numSpotShadows=S,H.numSpotMaps=D,H.numLightProbes=U,n.version=f1++)}function c(l,f){let h=0,u=0,p=0,m=0,M=0,x=f.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let T=l[d];if(T.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(x),h++}else if(T.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(x),p++}else if(T.isRectAreaLight){let S=n.rectArea[m];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(x),o.identity(),s.copy(T.matrixWorld),s.premultiply(x),o.extractRotation(s),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(x),u++}else if(T.isHemisphereLight){let S=n.hemi[M];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function Ih(i){let e=new p1(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function m1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ih(i),e.set(r,[a])):s>=o.length?(a=new Ih(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`;function _1(i,e,t){let n=new Kr,r=new Ze,s=new Ze,o=new Rt,a=new ci({depthPacking:Yi}),c=new Yo,l={},f=t.maxTextureSize,h={[jn]:en,[en]:jn,[Mt]:Mt},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:g1,fragmentShader:x1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ut(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let d=this.type;this.render=function(I,U,H){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),g=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(wi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let K=d!==ui&&this.type===ui,k=d===ui&&this.type!==ui;for(let Y=0,C=I.length;Y<C;Y++){let ne=I[Y],$=ne.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let fe=$.getFrameExtents();if(r.multiply(fe),s.copy($.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/fe.x),r.x=s.x*fe.x,$.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/fe.y),r.y=s.y*fe.y,$.mapSize.y=s.y)),$.map===null||K===!0||k===!0){let we=this.type!==ui?{minFilter:Cn,magFilter:Cn}:{};$.map!==null&&$.map.dispose(),$.map=new Bn(r.x,r.y,we),$.map.texture.name=ne.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let de=$.getViewportCount();for(let we=0;we<de;we++){let X=$.getViewport(we);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),B.viewport(o),$.updateMatrices(ne,we),n=$.getFrustum(),S(U,H,$.camera,ne,this.type)}$.isPointLightShadow!==!0&&this.type===ui&&v($,H),$.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(E,g,L)};function v(I,U){let H=e.update(M);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Bn(r.x,r.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(U,null,H,u,M,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(U,null,H,p,M,null)}function T(I,U,H,E){let g=null,L=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)g=L;else if(g=H.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let B=g.uuid,K=U.uuid,k=l[B];k===void 0&&(k={},l[B]=k);let Y=k[K];Y===void 0&&(Y=g.clone(),k[K]=Y,U.addEventListener("dispose",D)),g=Y}if(g.visible=U.visible,g.wireframe=U.wireframe,E===ui?g.side=U.shadowSide!==null?U.shadowSide:U.side:g.side=U.shadowSide!==null?U.shadowSide:h[U.side],g.alphaMap=U.alphaMap,g.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,g.map=U.map,g.clipShadows=U.clipShadows,g.clippingPlanes=U.clippingPlanes,g.clipIntersection=U.clipIntersection,g.displacementMap=U.displacementMap,g.displacementScale=U.displacementScale,g.displacementBias=U.displacementBias,g.wireframeLinewidth=U.wireframeLinewidth,g.linewidth=U.linewidth,H.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let B=i.properties.get(g);B.light=H}return g}function S(I,U,H,E,g){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&g===ui)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);let K=e.update(I),k=I.material;if(Array.isArray(k)){let Y=K.groups;for(let C=0,ne=Y.length;C<ne;C++){let $=Y[C],fe=k[$.materialIndex];if(fe&&fe.visible){let de=T(I,fe,E,g);I.onBeforeShadow(i,I,U,H,K,de,$),i.renderBufferDirect(H,null,K,de,I,$),I.onAfterShadow(i,I,U,H,K,de,$)}}}else if(k.visible){let Y=T(I,k,E,g);I.onBeforeShadow(i,I,U,H,K,Y,null),i.renderBufferDirect(H,null,K,Y,I,null),I.onAfterShadow(i,I,U,H,K,Y,null)}}let B=I.children;for(let K=0,k=B.length;K<k;K++)S(B[K],U,H,E,g)}function D(I){I.target.removeEventListener("dispose",D);for(let H in l){let E=l[H],g=I.target.uuid;g in E&&(E[g].dispose(),delete E[g])}}}var v1={[oa]:aa,[la]:ha,[ca]:fa,[or]:ua,[aa]:oa,[ha]:la,[fa]:ca,[ua]:or};function y1(i,e){function t(){let J=!1,Te=new Rt,Pe=null,Le=new Rt(0,0,0,0);return{setMask:function(Ce){Pe!==Ce&&!J&&(i.colorMask(Ce,Ce,Ce,Ce),Pe=Ce)},setLocked:function(Ce){J=Ce},setClear:function(Ce,ge,Be,De,We){We===!0&&(Ce*=De,ge*=De,Be*=De),Te.set(Ce,ge,Be,De),Le.equals(Te)===!1&&(i.clearColor(Ce,ge,Be,De),Le.copy(Te))},reset:function(){J=!1,Pe=null,Le.set(-1,0,0,0)}}}function n(){let J=!1,Te=!1,Pe=null,Le=null,Ce=null;return{setReversed:function(ge){if(Te!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Te=ge;let De=Ce;Ce=null,this.setClear(De)}},getReversed:function(){return Te},setTest:function(ge){ge?P(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(ge){Pe!==ge&&!J&&(i.depthMask(ge),Pe=ge)},setFunc:function(ge){if(Te&&(ge=v1[ge]),Le!==ge){switch(ge){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ge}},setLocked:function(ge){J=ge},setClear:function(ge){Ce!==ge&&(Te&&(ge=1-ge),i.clearDepth(ge),Ce=ge)},reset:function(){J=!1,Pe=null,Le=null,Ce=null,Te=!1}}}function r(){let J=!1,Te=null,Pe=null,Le=null,Ce=null,ge=null,Be=null,De=null,We=null;return{setTest:function(Ve){J||(Ve?P(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Ve){Te!==Ve&&!J&&(i.stencilMask(Ve),Te=Ve)},setFunc:function(Ve,rt,ct){(Pe!==Ve||Le!==rt||Ce!==ct)&&(i.stencilFunc(Ve,rt,ct),Pe=Ve,Le=rt,Ce=ct)},setOp:function(Ve,rt,ct){(ge!==Ve||Be!==rt||De!==ct)&&(i.stencilOp(Ve,rt,ct),ge=Ve,Be=rt,De=ct)},setLocked:function(Ve){J=Ve},setClear:function(Ve){We!==Ve&&(i.clearStencil(Ve),We=Ve)},reset:function(){J=!1,Te=null,Pe=null,Le=null,Ce=null,ge=null,Be=null,De=null,We=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,p=[],m=null,M=!1,x=null,d=null,v=null,T=null,S=null,D=null,I=null,U=new qe(0,0,0),H=0,E=!1,g=null,L=null,B=null,K=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,ne=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec($)[1]),C=ne>=1):$.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),C=ne>=2);let fe=null,de={},we=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),ue=new Rt().fromArray(we),ae=new Rt().fromArray(X);function Q(J,Te,Pe,Le){let Ce=new Uint8Array(4),ge=i.createTexture();i.bindTexture(J,ge),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Pe;Be++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Te+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ge}let G={};G[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(or),re(!1),q(jl),P(i.CULL_FACE),Z(wi);function P(J){f[J]!==!0&&(i.enable(J),f[J]=!0)}function ee(J){f[J]!==!1&&(i.disable(J),f[J]=!1)}function j(J,Te){return h[J]!==Te?(i.bindFramebuffer(J,Te),h[J]=Te,J===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Te),J===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function ce(J,Te){let Pe=p,Le=!1;if(J){Pe=u.get(Te),Pe===void 0&&(Pe=[],u.set(Te,Pe));let Ce=J.textures;if(Pe.length!==Ce.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Be=Ce.length;ge<Be;ge++)Pe[ge]=i.COLOR_ATTACHMENT0+ge;Pe.length=Ce.length,Le=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Pe)}function _e(J){return m!==J?(i.useProgram(J),m=J,!0):!1}let oe={[zi]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};oe[Tu]=i.MIN,oe[wu]=i.MAX;let A={[Au]:i.ZERO,[Eu]:i.ONE,[Cu]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[No]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(J,Te,Pe,Le,Ce,ge,Be,De,We,Ve){if(J===wi){M===!0&&(ee(i.BLEND),M=!1);return}if(M===!1&&(P(i.BLEND),M=!0),J!==Mu){if(J!==x||Ve!==E){if((d!==zi||S!==zi)&&(i.blendEquation(i.FUNC_ADD),d=zi,S=zi),Ve)switch(J){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}v=null,T=null,D=null,I=null,U.set(0,0,0),H=0,x=J,E=Ve}return}Ce=Ce||Te,ge=ge||Pe,Be=Be||Le,(Te!==d||Ce!==S)&&(i.blendEquationSeparate(oe[Te],oe[Ce]),d=Te,S=Ce),(Pe!==v||Le!==T||ge!==D||Be!==I)&&(i.blendFuncSeparate(A[Pe],A[Le],A[ge],A[Be]),v=Pe,T=Le,D=ge,I=Be),(De.equals(U)===!1||We!==H)&&(i.blendColor(De.r,De.g,De.b,We),U.copy(De),H=We),x=J,E=!1}function ie(J,Te){J.side===Mt?ee(i.CULL_FACE):P(i.CULL_FACE);let Pe=J.side===en;Te&&(Pe=!Pe),re(Pe),J.blending===sr&&J.transparent===!1?Z(wi):Z(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),s.setMask(J.colorWrite);let Le=J.stencilWrite;a.setTest(Le),Le&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),ye(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(J){g!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),g=J)}function q(J){J!==vu?(P(i.CULL_FACE),J!==L&&(J===jl?i.cullFace(i.BACK):J===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),L=J}function Re(J){J!==B&&(C&&i.lineWidth(J),B=J)}function ye(J,Te,Pe){J?(P(i.POLYGON_OFFSET_FILL),(K!==Te||k!==Pe)&&(i.polygonOffset(Te,Pe),K=Te,k=Pe)):ee(i.POLYGON_OFFSET_FILL)}function Ae(J){J?P(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Ee(J){J===void 0&&(J=i.TEXTURE0+Y-1),fe!==J&&(i.activeTexture(J),fe=J)}function Ie(J,Te,Pe){Pe===void 0&&(fe===null?Pe=i.TEXTURE0+Y-1:Pe=fe);let Le=de[Pe];Le===void 0&&(Le={type:void 0,texture:void 0},de[Pe]=Le),(Le.type!==J||Le.texture!==Te)&&(fe!==Pe&&(i.activeTexture(Pe),fe=Pe),i.bindTexture(J,Te||G[J]),Le.type=J,Le.texture=Te)}function O(){let J=de[fe];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function y(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function b(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function w(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function z(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function R(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function V(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function te(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function W(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function le(J){ue.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),ue.copy(J))}function xe(J){ae.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),ae.copy(J))}function ve(J,Te){let Pe=l.get(Te);Pe===void 0&&(Pe=new WeakMap,l.set(Te,Pe));let Le=Pe.get(J);Le===void 0&&(Le=i.getUniformBlockIndex(Te,J.name),Pe.set(J,Le))}function pe(J,Te){let Le=l.get(Te).get(J);c.get(Te)!==Le&&(i.uniformBlockBinding(Te,Le,J.__bindingPointIndex),c.set(Te,Le))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},fe=null,de={},h={},u=new WeakMap,p=[],m=null,M=!1,x=null,d=null,v=null,T=null,S=null,D=null,I=null,U=new qe(0,0,0),H=0,E=!1,g=null,L=null,B=null,K=null,k=null,ue.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:P,disable:ee,bindFramebuffer:j,drawBuffers:ce,useProgram:_e,setBlending:Z,setMaterial:ie,setFlipSided:re,setCullFace:q,setLineWidth:Re,setPolygonOffset:ye,setScissorTest:Ae,activeTexture:Ee,bindTexture:Ie,unbindTexture:O,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:te,texImage3D:W,updateUBOMapping:ve,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:V,texSubImage2D:y,texSubImage3D:b,compressedTexSubImage2D:w,compressedTexSubImage3D:z,scissor:le,viewport:xe,reset:Ne}}function M1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,_){return p?new OffscreenCanvas(O,_):Es("canvas")}function M(O,_,F){let y=1,b=Ie(O);if((b.width>F||b.height>F)&&(y=F/Math.max(b.width,b.height)),y<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let w=Math.floor(y*b.width),z=Math.floor(y*b.height);h===void 0&&(h=m(w,z));let R=_?m(w,z):h;return R.width=w,R.height=z,R.getContext("2d").drawImage(O,0,0,w,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+w+"x"+z+")."),R}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),O;return O}function x(O){return O.generateMipmaps}function d(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(O,_,F,y,b=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let w=_;if(_===i.RED&&(F===i.FLOAT&&(w=i.R32F),F===i.HALF_FLOAT&&(w=i.R16F),F===i.UNSIGNED_BYTE&&(w=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(w=i.R8UI),F===i.UNSIGNED_SHORT&&(w=i.R16UI),F===i.UNSIGNED_INT&&(w=i.R32UI),F===i.BYTE&&(w=i.R8I),F===i.SHORT&&(w=i.R16I),F===i.INT&&(w=i.R32I)),_===i.RG&&(F===i.FLOAT&&(w=i.RG32F),F===i.HALF_FLOAT&&(w=i.RG16F),F===i.UNSIGNED_BYTE&&(w=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(w=i.RG8UI),F===i.UNSIGNED_SHORT&&(w=i.RG16UI),F===i.UNSIGNED_INT&&(w=i.RG32UI),F===i.BYTE&&(w=i.RG8I),F===i.SHORT&&(w=i.RG16I),F===i.INT&&(w=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(w=i.RGB8UI),F===i.UNSIGNED_SHORT&&(w=i.RGB16UI),F===i.UNSIGNED_INT&&(w=i.RGB32UI),F===i.BYTE&&(w=i.RGB8I),F===i.SHORT&&(w=i.RGB16I),F===i.INT&&(w=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),F===i.UNSIGNED_INT&&(w=i.RGBA32UI),F===i.BYTE&&(w=i.RGBA8I),F===i.SHORT&&(w=i.RGBA16I),F===i.INT&&(w=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),_===i.RGBA){let z=b?ws:St.getTransfer(y);F===i.FLOAT&&(w=i.RGBA32F),F===i.HALF_FLOAT&&(w=i.RGBA16F),F===i.UNSIGNED_BYTE&&(w=z===It?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&e.get("EXT_color_buffer_float"),w}function S(O,_){let F;return O?_===null||_===Xi||_===ts?F=i.DEPTH24_STENCIL8:_===ti?F=i.DEPTH32F_STENCIL8:_===es&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xi||_===ts?F=i.DEPTH_COMPONENT24:_===ti?F=i.DEPTH_COMPONENT32F:_===es&&(F=i.DEPTH_COMPONENT16),F}function D(O,_){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==Cn&&O.minFilter!==Qn?Math.log2(Math.max(_.width,_.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?_.mipmaps.length:1}function I(O){let _=O.target;_.removeEventListener("dispose",I),H(_),_.isVideoTexture&&f.delete(_)}function U(O){let _=O.target;_.removeEventListener("dispose",U),g(_)}function H(O){let _=n.get(O);if(_.__webglInit===void 0)return;let F=O.source,y=u.get(F);if(y){let b=y[_.__cacheKey];b.usedTimes--,b.usedTimes===0&&E(O),Object.keys(y).length===0&&u.delete(F)}n.remove(O)}function E(O){let _=n.get(O);i.deleteTexture(_.__webglTexture);let F=O.source,y=u.get(F);delete y[_.__cacheKey],o.memory.textures--}function g(O){let _=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let y=0;y<6;y++){if(Array.isArray(_.__webglFramebuffer[y]))for(let b=0;b<_.__webglFramebuffer[y].length;b++)i.deleteFramebuffer(_.__webglFramebuffer[y][b]);else i.deleteFramebuffer(_.__webglFramebuffer[y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[y])}else{if(Array.isArray(_.__webglFramebuffer))for(let y=0;y<_.__webglFramebuffer.length;y++)i.deleteFramebuffer(_.__webglFramebuffer[y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let y=0;y<_.__webglColorRenderbuffer.length;y++)_.__webglColorRenderbuffer[y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=O.textures;for(let y=0,b=F.length;y<b;y++){let w=n.get(F[y]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove(F[y])}n.remove(O)}let L=0;function B(){L=0}function K(){let O=L;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),L+=1,O}function k(O){let _=[];return _.push(O.wrapS),_.push(O.wrapT),_.push(O.wrapR||0),_.push(O.magFilter),_.push(O.minFilter),_.push(O.anisotropy),_.push(O.internalFormat),_.push(O.format),_.push(O.type),_.push(O.generateMipmaps),_.push(O.premultiplyAlpha),_.push(O.flipY),_.push(O.unpackAlignment),_.push(O.colorSpace),_.join()}function Y(O,_){let F=n.get(O);if(O.isVideoTexture&&Ae(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&F.__version!==O.version){let y=O.image;if(y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(F,O,_);return}}else O.isExternalTexture&&(F.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function C(O,_){let F=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&F.__version!==O.version){G(F,O,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function ne(O,_){let F=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&F.__version!==O.version){G(F,O,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function $(O,_){let F=n.get(O);if(O.version>0&&F.__version!==O.version){P(F,O,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let fe={[vn]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},de={[Cn]:i.NEAREST,[Yu]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},we={[$u]:i.NEVER,[nh]:i.ALWAYS,[Ku]:i.LESS,[cc]:i.LEQUAL,[ju]:i.EQUAL,[th]:i.GEQUAL,[Qu]:i.GREATER,[eh]:i.NOTEQUAL};function X(O,_){if(_.type===ti&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Qn||_.magFilter===xa||_.magFilter===Ws||_.magFilter===Wi||_.minFilter===Qn||_.minFilter===xa||_.minFilter===Ws||_.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,fe[_.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,fe[_.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,fe[_.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,de[_.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,de[_.minFilter]),_.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,we[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Cn||_.minFilter!==Ws&&_.minFilter!==Wi||_.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ue(O,_){let F=!1;O.__webglInit===void 0&&(O.__webglInit=!0,_.addEventListener("dispose",I));let y=_.source,b=u.get(y);b===void 0&&(b={},u.set(y,b));let w=k(_);if(w!==O.__cacheKey){b[w]===void 0&&(b[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),b[w].usedTimes++;let z=b[O.__cacheKey];z!==void 0&&(b[O.__cacheKey].usedTimes--,z.usedTimes===0&&E(_)),O.__cacheKey=w,O.__webglTexture=b[w].texture}return F}function ae(O,_,F){return Math.floor(Math.floor(O/F)/_)}function Q(O,_,F,y){let w=O.updateRanges;if(w.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,y,_.data);else{w.sort((W,le)=>W.start-le.start);let z=0;for(let W=1;W<w.length;W++){let le=w[z],xe=w[W],ve=le.start+le.count,pe=ae(xe.start,_.width,4),Ne=ae(le.start,_.width,4);xe.start<=ve+1&&pe===Ne&&ae(xe.start+xe.count-1,_.width,4)===pe?le.count=Math.max(le.count,xe.start+xe.count-le.start):(++z,w[z]=xe)}w.length=z+1;let R=i.getParameter(i.UNPACK_ROW_LENGTH),V=i.getParameter(i.UNPACK_SKIP_PIXELS),te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let W=0,le=w.length;W<le;W++){let xe=w[W],ve=Math.floor(xe.start/4),pe=Math.ceil(xe.count/4),Ne=ve%_.width,J=Math.floor(ve/_.width),Te=pe,Pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,Ne,J,Te,Pe,F,y,_.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,R),i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function G(O,_,F){let y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(y=i.TEXTURE_3D);let b=ue(O,_),w=_.source;t.bindTexture(y,O.__webglTexture,i.TEXTURE0+F);let z=n.get(w);if(w.version!==z.__version||b===!0){t.activeTexture(i.TEXTURE0+F);let R=St.getPrimaries(St.workingColorSpace),V=_.colorSpace===an?null:St.getPrimaries(_.colorSpace),te=_.colorSpace===an||R===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let W=M(_.image,!1,r.maxTextureSize);W=Ee(_,W);let le=s.convert(_.format,_.colorSpace),xe=s.convert(_.type),ve=T(_.internalFormat,le,xe,_.colorSpace,_.isVideoTexture);X(y,_);let pe,Ne=_.mipmaps,J=_.isVideoTexture!==!0,Te=z.__version===void 0||b===!0,Pe=w.dataReady,Le=D(_,W);if(_.isDepthTexture)ve=S(_.format===ns,_.type),Te&&(J?t.texStorage2D(i.TEXTURE_2D,1,ve,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,ve,W.width,W.height,0,le,xe,null));else if(_.isDataTexture)if(Ne.length>0){J&&Te&&t.texStorage2D(i.TEXTURE_2D,Le,ve,Ne[0].width,Ne[0].height);for(let Ce=0,ge=Ne.length;Ce<ge;Ce++)pe=Ne[Ce],J?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,le,xe,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,ve,pe.width,pe.height,0,le,xe,pe.data);_.generateMipmaps=!1}else J?(Te&&t.texStorage2D(i.TEXTURE_2D,Le,ve,W.width,W.height),Pe&&Q(_,W,le,xe)):t.texImage2D(i.TEXTURE_2D,0,ve,W.width,W.height,0,le,xe,W.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){J&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ve,Ne[0].width,Ne[0].height,W.depth);for(let Ce=0,ge=Ne.length;Ce<ge;Ce++)if(pe=Ne[Ce],_.format!==Vn)if(le!==null)if(J){if(Pe)if(_.layerUpdates.size>0){let Be=gc(pe.width,pe.height,_.format,_.type);for(let De of _.layerUpdates){let We=pe.data.subarray(De*Be/pe.data.BYTES_PER_ELEMENT,(De+1)*Be/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,De,pe.width,pe.height,1,le,We)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,W.depth,le,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ve,pe.width,pe.height,W.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,W.depth,le,xe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ve,pe.width,pe.height,W.depth,0,le,xe,pe.data)}else{J&&Te&&t.texStorage2D(i.TEXTURE_2D,Le,ve,Ne[0].width,Ne[0].height);for(let Ce=0,ge=Ne.length;Ce<ge;Ce++)pe=Ne[Ce],_.format!==Vn?le!==null?J?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,le,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ve,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,le,xe,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,ve,pe.width,pe.height,0,le,xe,pe.data)}else if(_.isDataArrayTexture)if(J){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ve,W.width,W.height,W.depth),Pe)if(_.layerUpdates.size>0){let Ce=gc(W.width,W.height,_.format,_.type);for(let ge of _.layerUpdates){let Be=W.data.subarray(ge*Ce/W.data.BYTES_PER_ELEMENT,(ge+1)*Ce/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,W.width,W.height,1,le,xe,Be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,le,xe,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,W.width,W.height,W.depth,0,le,xe,W.data);else if(_.isData3DTexture)J?(Te&&t.texStorage3D(i.TEXTURE_3D,Le,ve,W.width,W.height,W.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,le,xe,W.data)):t.texImage3D(i.TEXTURE_3D,0,ve,W.width,W.height,W.depth,0,le,xe,W.data);else if(_.isFramebufferTexture){if(Te)if(J)t.texStorage2D(i.TEXTURE_2D,Le,ve,W.width,W.height);else{let Ce=W.width,ge=W.height;for(let Be=0;Be<Le;Be++)t.texImage2D(i.TEXTURE_2D,Be,ve,Ce,ge,0,le,xe,null),Ce>>=1,ge>>=1}}else if(Ne.length>0){if(J&&Te){let Ce=Ie(Ne[0]);t.texStorage2D(i.TEXTURE_2D,Le,ve,Ce.width,Ce.height)}for(let Ce=0,ge=Ne.length;Ce<ge;Ce++)pe=Ne[Ce],J?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,le,xe,pe):t.texImage2D(i.TEXTURE_2D,Ce,ve,le,xe,pe);_.generateMipmaps=!1}else if(J){if(Te){let Ce=Ie(W);t.texStorage2D(i.TEXTURE_2D,Le,ve,Ce.width,Ce.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,xe,W)}else t.texImage2D(i.TEXTURE_2D,0,ve,le,xe,W);x(_)&&d(y),z.__version=w.version,_.onUpdate&&_.onUpdate(_)}O.__version=_.version}function P(O,_,F){if(_.image.length!==6)return;let y=ue(O,_),b=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+F);let w=n.get(b);if(b.version!==w.__version||y===!0){t.activeTexture(i.TEXTURE0+F);let z=St.getPrimaries(St.workingColorSpace),R=_.colorSpace===an?null:St.getPrimaries(_.colorSpace),V=_.colorSpace===an||z===R?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let te=_.isCompressedTexture||_.image[0].isCompressedTexture,W=_.image[0]&&_.image[0].isDataTexture,le=[];for(let ge=0;ge<6;ge++)!te&&!W?le[ge]=M(_.image[ge],!0,r.maxCubemapSize):le[ge]=W?_.image[ge].image:_.image[ge],le[ge]=Ee(_,le[ge]);let xe=le[0],ve=s.convert(_.format,_.colorSpace),pe=s.convert(_.type),Ne=T(_.internalFormat,ve,pe,_.colorSpace),J=_.isVideoTexture!==!0,Te=w.__version===void 0||y===!0,Pe=b.dataReady,Le=D(_,xe);X(i.TEXTURE_CUBE_MAP,_);let Ce;if(te){J&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ne,xe.width,xe.height);for(let ge=0;ge<6;ge++){Ce=le[ge].mipmaps;for(let Be=0;Be<Ce.length;Be++){let De=Ce[Be];_.format!==Vn?ve!==null?J?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,De.width,De.height,ve,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,Ne,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,De.width,De.height,ve,pe,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,Ne,De.width,De.height,0,ve,pe,De.data)}}}else{if(Ce=_.mipmaps,J&&Te){Ce.length>0&&Le++;let ge=Ie(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ne,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(W){J?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le[ge].width,le[ge].height,ve,pe,le[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ne,le[ge].width,le[ge].height,0,ve,pe,le[ge].data);for(let Be=0;Be<Ce.length;Be++){let We=Ce[Be].image[ge].image;J?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,We.width,We.height,ve,pe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,Ne,We.width,We.height,0,ve,pe,We.data)}}else{J?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ve,pe,le[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ne,ve,pe,le[ge]);for(let Be=0;Be<Ce.length;Be++){let De=Ce[Be];J?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,ve,pe,De.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,Ne,ve,pe,De.image[ge])}}}x(_)&&d(i.TEXTURE_CUBE_MAP),w.__version=b.version,_.onUpdate&&_.onUpdate(_)}O.__version=_.version}function ee(O,_,F,y,b,w){let z=s.convert(F.format,F.colorSpace),R=s.convert(F.type),V=T(F.internalFormat,z,R,F.colorSpace),te=n.get(_),W=n.get(F);if(W.__renderTarget=_,!te.__hasExternalTextures){let le=Math.max(1,_.width>>w),xe=Math.max(1,_.height>>w);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?t.texImage3D(b,w,V,le,xe,_.depth,0,z,R,null):t.texImage2D(b,w,V,le,xe,0,z,R,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),ye(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,y,b,W.__webglTexture,0,Re(_)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,y,b,W.__webglTexture,w),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(O,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,O),_.depthBuffer){let y=_.depthTexture,b=y&&y.isDepthTexture?y.type:null,w=S(_.stencilBuffer,b),z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=Re(_);ye(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R,w,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,R,w,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,w,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,O)}else{let y=_.textures;for(let b=0;b<y.length;b++){let w=y[b],z=s.convert(w.format,w.colorSpace),R=s.convert(w.type),V=T(w.internalFormat,z,R,w.colorSpace),te=Re(_);F&&ye(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,V,_.width,_.height):ye(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,V,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,V,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(O,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let y=n.get(_.depthTexture);y.__renderTarget=_,(!y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let b=y.__webglTexture,w=Re(_);if(_.depthTexture.format===Xr)ye(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,b,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,b,0);else if(_.depthTexture.format===ns)ye(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,b,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,b,0);else throw new Error("Unknown depthTexture format")}function _e(O){let _=n.get(O),F=O.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==O.depthTexture){let y=O.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),y){let b=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,y.removeEventListener("dispose",b)};y.addEventListener("dispose",b),_.__depthDisposeCallback=b}_.__boundDepthTexture=y}if(O.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let y=O.texture.mipmaps;y&&y.length>0?ce(_.__webglFramebuffer[0],O):ce(_.__webglFramebuffer,O)}else if(F){_.__webglDepthbuffer=[];for(let y=0;y<6;y++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[y]),_.__webglDepthbuffer[y]===void 0)_.__webglDepthbuffer[y]=i.createRenderbuffer(),j(_.__webglDepthbuffer[y],O,!1);else{let b=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=_.__webglDepthbuffer[y];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,w)}}else{let y=O.texture.mipmaps;if(y&&y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),j(_.__webglDepthbuffer,O,!1);else{let b=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,w)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(O,_,F){let y=n.get(O);_!==void 0&&ee(y.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&_e(O)}function A(O){let _=O.texture,F=n.get(O),y=n.get(_);O.addEventListener("dispose",U);let b=O.textures,w=O.isWebGLCubeRenderTarget===!0,z=b.length>1;if(z||(y.__webglTexture===void 0&&(y.__webglTexture=i.createTexture()),y.__version=_.version,o.memory.textures++),w){F.__webglFramebuffer=[];for(let R=0;R<6;R++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[R]=[];for(let V=0;V<_.mipmaps.length;V++)F.__webglFramebuffer[R][V]=i.createFramebuffer()}else F.__webglFramebuffer[R]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let R=0;R<_.mipmaps.length;R++)F.__webglFramebuffer[R]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(z)for(let R=0,V=b.length;R<V;R++){let te=n.get(b[R]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&ye(O)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let R=0;R<b.length;R++){let V=b[R];F.__webglColorRenderbuffer[R]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[R]);let te=s.convert(V.format,V.colorSpace),W=s.convert(V.type),le=T(V.internalFormat,te,W,V.colorSpace,O.isXRRenderTarget===!0),xe=Re(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,le,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,F.__webglColorRenderbuffer[R])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),j(F.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture),X(i.TEXTURE_CUBE_MAP,_);for(let R=0;R<6;R++)if(_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)ee(F.__webglFramebuffer[R][V],O,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,V);else ee(F.__webglFramebuffer[R],O,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);x(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(z){for(let R=0,V=b.length;R<V;R++){let te=b[R],W=n.get(te),le=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(le=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,W.__webglTexture),X(le,te),ee(F.__webglFramebuffer,O,te,i.COLOR_ATTACHMENT0+R,le,0),x(te)&&d(le)}t.unbindTexture()}else{let R=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(R=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,y.__webglTexture),X(R,_),_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)ee(F.__webglFramebuffer[V],O,_,i.COLOR_ATTACHMENT0,R,V);else ee(F.__webglFramebuffer,O,_,i.COLOR_ATTACHMENT0,R,0);x(_)&&d(R),t.unbindTexture()}O.depthBuffer&&_e(O)}function Z(O){let _=O.textures;for(let F=0,y=_.length;F<y;F++){let b=_[F];if(x(b)){let w=v(O),z=n.get(b).__webglTexture;t.bindTexture(w,z),d(w),t.unbindTexture()}}}let ie=[],re=[];function q(O){if(O.samples>0){if(ye(O)===!1){let _=O.textures,F=O.width,y=O.height,b=i.COLOR_BUFFER_BIT,w=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(O),R=_.length>1;if(R)for(let te=0;te<_.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer);let V=O.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let te=0;te<_.length;te++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),R){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[te]);let W=n.get(_[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,F,y,0,0,F,y,b,i.NEAREST),c===!0&&(ie.length=0,re.length=0,ie.push(i.COLOR_ATTACHMENT0+te),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ie.push(w),re.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),R)for(let te=0;te<_.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,z.__webglColorRenderbuffer[te]);let W=n.get(_[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let _=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Re(O){return Math.min(r.maxSamples,O.samples)}function ye(O){let _=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ae(O){let _=o.render.frame;f.get(O)!==_&&(f.set(O,_),O.update())}function Ee(O,_){let F=O.colorSpace,y=O.format,b=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||F!==ar&&F!==an&&(St.getTransfer(F)===It?(y!==Vn||b!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Ie(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=C,this.setTexture3D=ne,this.setTextureCube=$,this.rebindTextures=oe,this.setupRenderTarget=A,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ye}function b1(i,e){function t(n,r=an){let s,o=St.getTransfer(r);if(n===Dn)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Vn)return i.RGBA;if(n===Xr)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Ma)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===lc)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Xs||n===qs||n===Ys||n===Zs)if(o===It)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ea||n===Ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ia||n===Pa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ra||n===Ia)return o===It?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Da||n===Ua||n===Na||n===Fa||n===Ba||n===Oa||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Ya||n===Za)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qa)return o===It?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===$a||n===Ka||n===ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:S1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends bi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,p=null,m=null,M=typeof XRWebGLBinding<"u",x=new Rc,d={},v=t.getContextAttributes(),T=null,S=null,D=[],I=[],U=new Ze,H=null,E=new un;E.viewport=new Rt;let g=new un;g.viewport=new Rt;let L=[E,g],B=new ra,K=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let P=D[G];return P===void 0&&(P=new Zr,D[G]=P),P.getTargetRaySpace()},this.getControllerGrip=function(G){let P=D[G];return P===void 0&&(P=new Zr,D[G]=P),P.getGripSpace()},this.getHand=function(G){let P=D[G];return P===void 0&&(P=new Zr,D[G]=P),P.getHandSpace()};function Y(G){let P=I.indexOf(G.inputSource);if(P===-1)return;let ee=D[P];ee!==void 0&&(ee.update(G.inputSource,G.frame,l||o),ee.dispatchEvent({type:G.type,data:G.inputSource}))}function C(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",ne);for(let G=0;G<D.length;G++){let P=I[G];P!==null&&(I[G]=null,D[G].disconnect(P))}K=null,k=null,x.reset();for(let G in d)delete d[G];e.setRenderTarget(T),p=null,u=null,h=null,r=null,S=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",C),r.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(U),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,j=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?ns:Xr,j=v.stencil?ts:Xi);let _e={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(_e),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Bn(u.textureWidth,u.textureHeight,{format:Vn,type:Dn,depthTexture:new ur(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Bn(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Q.setContext(r),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(G){for(let P=0;P<G.removed.length;P++){let ee=G.removed[P],j=I.indexOf(ee);j>=0&&(I[j]=null,D[j].disconnect(ee))}for(let P=0;P<G.added.length;P++){let ee=G.added[P],j=I.indexOf(ee);if(j===-1){for(let _e=0;_e<D.length;_e++)if(_e>=I.length){I.push(ee),j=_e;break}else if(I[_e]===null){I[_e]=ee,j=_e;break}if(j===-1)break}let ce=D[j];ce&&ce.connect(ee)}}let $=new se,fe=new se;function de(G,P,ee){$.setFromMatrixPosition(P.matrixWorld),fe.setFromMatrixPosition(ee.matrixWorld);let j=$.distanceTo(fe),ce=P.projectionMatrix.elements,_e=ee.projectionMatrix.elements,oe=ce[14]/(ce[10]-1),A=ce[14]/(ce[10]+1),Z=(ce[9]+1)/ce[5],ie=(ce[9]-1)/ce[5],re=(ce[8]-1)/ce[0],q=(_e[8]+1)/_e[0],Re=oe*re,ye=oe*q,Ae=j/(-re+q),Ee=Ae*-re;if(P.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ee),G.translateZ(Ae),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ce[10]===-1)G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let Ie=oe+Ae,O=A+Ae,_=Re-Ee,F=ye+(j-Ee),y=Z*A/O*Ie,b=ie*A/O*Ie;G.projectionMatrix.makePerspective(_,F,y,b,Ie,O),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function we(G,P){P===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(P.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let P=G.near,ee=G.far;x.texture!==null&&(x.depthNear>0&&(P=x.depthNear),x.depthFar>0&&(ee=x.depthFar)),B.near=g.near=E.near=P,B.far=g.far=E.far=ee,(K!==B.near||k!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),K=B.near,k=B.far),B.layers.mask=G.layers.mask|6,E.layers.mask=B.layers.mask&3,g.layers.mask=B.layers.mask&5;let j=G.parent,ce=B.cameras;we(B,j);for(let _e=0;_e<ce.length;_e++)we(ce[_e],j);ce.length===2?de(B,E,g):B.projectionMatrix.copy(E.projectionMatrix),X(G,B,j)};function X(G,P,ee){ee===null?G.matrix.copy(P.matrixWorld):(G.matrix.copy(ee.matrixWorld),G.matrix.invert(),G.matrix.multiply(P.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Oo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(G){return d[G]};let ue=null;function ae(G,P){if(f=P.getViewerPose(l||o),m=P,f!==null){let ee=f.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let j=!1;ee.length!==B.cameras.length&&(B.cameras.length=0,j=!0);for(let A=0;A<ee.length;A++){let Z=ee[A],ie=null;if(p!==null)ie=p.getViewport(Z);else{let q=h.getViewSubImage(u,Z);ie=q.viewport,A===0&&(e.setRenderTargetTextures(S,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(S))}let re=L[A];re===void 0&&(re=new un,re.layers.enable(A),re.viewport=new Rt,L[A]=re),re.matrix.fromArray(Z.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Z.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ie.x,ie.y,ie.width,ie.height),A===0&&(B.matrix.copy(re.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),j===!0&&B.cameras.push(re)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let A=h.getDepthInformation(ee[0]);A&&A.isValid&&A.texture&&x.init(A,r.renderState)}if(ce&&ce.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<ee.length;A++){let Z=ee[A].camera;if(Z){let ie=d[Z];ie||(ie=new Fs,d[Z]=ie);let re=h.getCameraImage(Z);ie.sourceTexture=re}}}}for(let ee=0;ee<D.length;ee++){let j=I[ee],ce=D[ee];j!==null&&ce!==void 0&&ce.update(j,P,l||o)}ue&&ue(G,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),m=null}let Q=new Ph;Q.setAnimationLoop(ae),this.setAnimationLoop=function(G){ue=G},this.dispose=function(){}}},vr=new on,w1=new yt;function A1(i,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,fc(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,v,T,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(x,d):d.isMeshToonMaterial?(s(x,d),h(x,d)):d.isMeshPhongMaterial?(s(x,d),f(x,d)):d.isMeshStandardMaterial?(s(x,d),u(x,d),d.isMeshPhysicalMaterial&&p(x,d,S)):d.isMeshMatcapMaterial?(s(x,d),m(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),M(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?c(x,d,v,T):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===en&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===en&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let v=e.get(d),T=v.envMap,S=v.envMapRotation;T&&(x.envMap.value=T,vr.copy(S),vr.x*=-1,vr.y*=-1,vr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),x.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(vr)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,v,T){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*v,x.scale.value=T*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function f(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function h(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function u(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,v){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,d){d.matcap&&(x.matcap.value=d.matcap)}function M(x,d){let v=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E1(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,T){let S=T.program;n.uniformBlockBinding(v,S)}function l(v,T){let S=r[v.id];S===void 0&&(m(v),S=f(v),r[v.id]=S,v.addEventListener("dispose",x));let D=T.program;n.updateUBOMapping(v,D);let I=e.render.frame;s[v.id]!==I&&(u(v),s[v.id]=I)}function f(v){let T=h();v.__bindingPointIndex=T;let S=i.createBuffer(),D=v.__size,I=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,D,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,S),S}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let T=r[v.id],S=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let I=0,U=S.length;I<U;I++){let H=Array.isArray(S[I])?S[I]:[S[I]];for(let E=0,g=H.length;E<g;E++){let L=H[E];if(p(L,I,E,D)===!0){let B=L.__offset,K=Array.isArray(L.value)?L.value:[L.value],k=0;for(let Y=0;Y<K.length;Y++){let C=K[Y],ne=M(C);typeof C=="number"||typeof C=="boolean"?(L.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,B+k,L.__data)):C.isMatrix3?(L.__data[0]=C.elements[0],L.__data[1]=C.elements[1],L.__data[2]=C.elements[2],L.__data[3]=0,L.__data[4]=C.elements[3],L.__data[5]=C.elements[4],L.__data[6]=C.elements[5],L.__data[7]=0,L.__data[8]=C.elements[6],L.__data[9]=C.elements[7],L.__data[10]=C.elements[8],L.__data[11]=0):(C.toArray(L.__data,k),k+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,T,S,D){let I=v.value,U=T+"_"+S;if(D[U]===void 0)return typeof I=="number"||typeof I=="boolean"?D[U]=I:D[U]=I.clone(),!0;{let H=D[U];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return D[U]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function m(v){let T=v.uniforms,S=0,D=16;for(let U=0,H=T.length;U<H;U++){let E=Array.isArray(T[U])?T[U]:[T[U]];for(let g=0,L=E.length;g<L;g++){let B=E[g],K=Array.isArray(B.value)?B.value:[B.value];for(let k=0,Y=K.length;k<Y;k++){let C=K[k],ne=M(C),$=S%D,fe=$%ne.boundary,de=$+fe;S+=fe,de!==0&&D-de<ne.storage&&(S+=D-de),B.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=ne.storage}}}let I=S%D;return I>0&&(S+=D-I),v.__size=S,v.__cache={},this}function M(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),T}function x(v){let T=v.target;T.removeEventListener("dispose",x);let S=o.indexOf(T.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function d(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var rl=class{constructor(e={}){let{canvas:t=ih(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),M=new Int32Array(4),x=null,d=null,v=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,D=!1;this._outputColorSpace=Vt;let I=0,U=0,H=null,E=-1,g=null,L=new Rt,B=new Rt,K=null,k=new qe(0),Y=0,C=t.width,ne=t.height,$=1,fe=null,de=null,we=new Rt(0,0,C,ne),X=new Rt(0,0,C,ne),ue=!1,ae=new Kr,Q=!1,G=!1,P=new yt,ee=new se,j=new Rt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function oe(){return H===null?$:1}let A=n;function Z(N,he){return t.getContext(N,he)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),A===null){let he="webgl2";if(A=Z(he,N),A===null)throw Z(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ie,re,q,Re,ye,Ae,Ee,Ie,O,_,F,y,b,w,z,R,V,te,W,le,xe,ve,pe,Ne;function J(){ie=new X0(A),ie.init(),ve=new b1(A,ie),re=new O0(A,ie,e,ve),q=new y1(A,ie),re.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),Re=new Z0(A),ye=new a1,Ae=new M1(A,ie,q,ye,re,ve,Re),Ee=new k0(S),Ie=new W0(S),O=new ed(A),pe=new F0(A,O),_=new q0(A,O,Re,pe),F=new $0(A,_,O,Re),W=new J0(A,re,Ae),R=new z0(ye),y=new o1(S,Ee,Ie,ie,re,pe,R),b=new A1(S,ye),w=new c1,z=new m1(ie),te=new N0(S,Ee,Ie,q,F,p,c),V=new _1(S,F,re),Ne=new E1(A,Re,re,q),le=new B0(A,ie,Re),xe=new Y0(A,ie,Re),Re.programs=y.programs,S.capabilities=re,S.extensions=ie,S.properties=ye,S.renderLists=w,S.shadowMap=V,S.state=q,S.info=Re}J();let Te=new Ic(S,A);this.xr=Te,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let N=ie.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ie.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(N){N!==void 0&&($=N,this.setSize(C,ne,!1))},this.getSize=function(N){return N.set(C,ne)},this.setSize=function(N,he,Me=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=N,ne=he,t.width=Math.floor(N*$),t.height=Math.floor(he*$),Me===!0&&(t.style.width=N+"px",t.style.height=he+"px"),this.setViewport(0,0,N,he)},this.getDrawingBufferSize=function(N){return N.set(C*$,ne*$).floor()},this.setDrawingBufferSize=function(N,he,Me){C=N,ne=he,$=Me,t.width=Math.floor(N*Me),t.height=Math.floor(he*Me),this.setViewport(0,0,N,he)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(we)},this.setViewport=function(N,he,Me,Se){N.isVector4?we.set(N.x,N.y,N.z,N.w):we.set(N,he,Me,Se),q.viewport(L.copy(we).multiplyScalar($).round())},this.getScissor=function(N){return N.copy(X)},this.setScissor=function(N,he,Me,Se){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,he,Me,Se),q.scissor(B.copy(X).multiplyScalar($).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(N){q.setScissorTest(ue=N)},this.setOpaqueSort=function(N){fe=N},this.setTransparentSort=function(N){de=N},this.getClearColor=function(N){return N.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(N=!0,he=!0,Me=!0){let Se=0;if(N){let me=!1;if(H!==null){let Fe=H.texture.format;me=Fe===Ta||Fe===Sa||Fe===ba}if(me){let Fe=H.texture.type,ke=Fe===Dn||Fe===Xi||Fe===es||Fe===ts||Fe===va||Fe===ya,Xe=te.getClearColor(),He=te.getClearAlpha(),et=Xe.r,tt=Xe.g,Je=Xe.b;ke?(m[0]=et,m[1]=tt,m[2]=Je,m[3]=He,A.clearBufferuiv(A.COLOR,0,m)):(M[0]=et,M[1]=tt,M[2]=Je,M[3]=He,A.clearBufferiv(A.COLOR,0,M))}else Se|=A.COLOR_BUFFER_BIT}he&&(Se|=A.DEPTH_BUFFER_BIT),Me&&(Se|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),te.dispose(),w.dispose(),z.dispose(),ye.dispose(),Ee.dispose(),Ie.dispose(),F.dispose(),pe.dispose(),Ne.dispose(),y.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",ct),Te.removeEventListener("sessionend",Qe),mt.stop()};function Pe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let N=Re.autoReset,he=V.enabled,Me=V.autoUpdate,Se=V.needsUpdate,me=V.type;J(),Re.autoReset=N,V.enabled=he,V.autoUpdate=Me,V.needsUpdate=Se,V.type=me}function Ce(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ge(N){let he=N.target;he.removeEventListener("dispose",ge),Be(he)}function Be(N){De(N),ye.remove(N)}function De(N){let he=ye.get(N).programs;he!==void 0&&(he.forEach(function(Me){y.releaseProgram(Me)}),N.isShaderMaterial&&y.releaseShaderCache(N))}this.renderBufferDirect=function(N,he,Me,Se,me,Fe){he===null&&(he=ce);let ke=me.isMesh&&me.matrixWorld.determinant()<0,Xe=Ir(N,he,Me,Se,me);q.setMaterial(Se,ke);let He=Me.index,et=1;if(Se.wireframe===!0){if(He=_.getWireframeAttribute(Me),He===void 0)return;et=2}let tt=Me.drawRange,Je=Me.attributes.position,pt=tt.start*et,At=(tt.start+tt.count)*et;Fe!==null&&(pt=Math.max(pt,Fe.start*et),At=Math.min(At,(Fe.start+Fe.count)*et)),He!==null?(pt=Math.max(pt,0),At=Math.min(At,He.count)):Je!=null&&(pt=Math.max(pt,0),At=Math.min(At,Je.count));let Tt=At-pt;if(Tt<0||Tt===1/0)return;pe.setup(me,Se,Xe,Me,He);let Dt,Ct=le;if(He!==null&&(Dt=O.get(He),Ct=xe,Ct.setIndex(Dt)),me.isMesh)Se.wireframe===!0?(q.setLineWidth(Se.wireframeLinewidth*oe()),Ct.setMode(A.LINES)):Ct.setMode(A.TRIANGLES);else if(me.isLine){let Ke=Se.linewidth;Ke===void 0&&(Ke=1),q.setLineWidth(Ke*oe()),me.isLineSegments?Ct.setMode(A.LINES):me.isLineLoop?Ct.setMode(A.LINE_LOOP):Ct.setMode(A.LINE_STRIP)}else me.isPoints?Ct.setMode(A.POINTS):me.isSprite&&Ct.setMode(A.TRIANGLES);if(me.isBatchedMesh)if(me._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount,me._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ct.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let Ke=me._multiDrawStarts,Bt=me._multiDrawCounts,_t=me._multiDrawCount,Ut=He?O.get(He).bytesPerElement:1,wn=ye.get(Se).currentProgram.getUniforms();for(let Ht=0;Ht<_t;Ht++)wn.setValue(A,"_gl_DrawID",Ht),Ct.render(Ke[Ht]/Ut,Bt[Ht])}else if(me.isInstancedMesh)Ct.renderInstances(pt,Tt,me.count);else if(Me.isInstancedBufferGeometry){let Ke=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,Bt=Math.min(Me.instanceCount,Ke);Ct.renderInstances(pt,Tt,Bt)}else Ct.render(pt,Tt)};function We(N,he,Me){N.transparent===!0&&N.side===Mt&&N.forceSinglePass===!1?(N.side=en,N.needsUpdate=!0,$t(N,he,Me),N.side=jn,N.needsUpdate=!0,$t(N,he,Me),N.side=Mt):$t(N,he,Me)}this.compile=function(N,he,Me=null){Me===null&&(Me=N),d=z.get(Me),d.init(he),T.push(d),Me.traverseVisible(function(me){me.isLight&&me.layers.test(he.layers)&&(d.pushLight(me),me.castShadow&&d.pushShadow(me))}),N!==Me&&N.traverseVisible(function(me){me.isLight&&me.layers.test(he.layers)&&(d.pushLight(me),me.castShadow&&d.pushShadow(me))}),d.setupLights();let Se=new Set;return N.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Fe=me.material;if(Fe)if(Array.isArray(Fe))for(let ke=0;ke<Fe.length;ke++){let Xe=Fe[ke];We(Xe,Me,me),Se.add(Xe)}else We(Fe,Me,me),Se.add(Fe)}),d=T.pop(),Se},this.compileAsync=function(N,he,Me=null){let Se=this.compile(N,he,Me);return new Promise(me=>{function Fe(){if(Se.forEach(function(ke){ye.get(ke).currentProgram.isReady()&&Se.delete(ke)}),Se.size===0){me(N);return}setTimeout(Fe,10)}ie.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ve=null;function rt(N){Ve&&Ve(N)}function ct(){mt.stop()}function Qe(){mt.start()}let mt=new Ph;mt.setAnimationLoop(rt),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(N){Ve=N,Te.setAnimationLoop(N),N===null?mt.stop():mt.start()},Te.addEventListener("sessionstart",ct),Te.addEventListener("sessionend",Qe),this.render=function(N,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(he),he=Te.getCamera()),N.isScene===!0&&N.onBeforeRender(S,N,he,H),d=z.get(N,T.length),d.init(he),T.push(d),P.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),ae.setFromProjectionMatrix(P,Kn,he.reversedDepth),G=this.localClippingEnabled,Q=R.init(this.clippingPlanes,G),x=w.get(N,v.length),x.init(),v.push(x),Te.enabled===!0&&Te.isPresenting===!0){let Fe=S.xr.getDepthSensingMesh();Fe!==null&&Nt(Fe,he,-1/0,S.sortObjects)}Nt(N,he,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(fe,de),_e=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,_e&&te.addToRenderList(x,N),this.info.render.frame++,Q===!0&&R.beginShadows();let Me=d.state.shadowsArray;V.render(Me,N,he),Q===!0&&R.endShadows(),this.info.autoReset===!0&&this.info.reset();let Se=x.opaque,me=x.transmissive;if(d.setupLights(),he.isArrayCamera){let Fe=he.cameras;if(me.length>0)for(let ke=0,Xe=Fe.length;ke<Xe;ke++){let He=Fe[ke];rn(Se,me,N,He)}_e&&te.render(N);for(let ke=0,Xe=Fe.length;ke<Xe;ke++){let He=Fe[ke];xt(x,N,He,He.viewport)}}else me.length>0&&rn(Se,me,N,he),_e&&te.render(N),xt(x,N,he);H!==null&&U===0&&(Ae.updateMultisampleRenderTarget(H),Ae.updateRenderTargetMipmap(H)),N.isScene===!0&&N.onAfterRender(S,N,he),pe.resetDefaultState(),E=-1,g=null,T.pop(),T.length>0?(d=T[T.length-1],Q===!0&&R.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Nt(N,he,Me,Se){if(N.visible===!1)return;if(N.layers.test(he.layers)){if(N.isGroup)Me=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(he);else if(N.isLight)d.pushLight(N),N.castShadow&&d.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ae.intersectsSprite(N)){Se&&j.setFromMatrixPosition(N.matrixWorld).applyMatrix4(P);let ke=F.update(N),Xe=N.material;Xe.visible&&x.push(N,ke,Xe,Me,j.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ae.intersectsObject(N))){let ke=F.update(N),Xe=N.material;if(Se&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),j.copy(N.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),j.copy(ke.boundingSphere.center)),j.applyMatrix4(N.matrixWorld).applyMatrix4(P)),Array.isArray(Xe)){let He=ke.groups;for(let et=0,tt=He.length;et<tt;et++){let Je=He[et],pt=Xe[Je.materialIndex];pt&&pt.visible&&x.push(N,ke,pt,Me,j.z,Je)}}else Xe.visible&&x.push(N,ke,Xe,Me,j.z,null)}}let Fe=N.children;for(let ke=0,Xe=Fe.length;ke<Xe;ke++)Nt(Fe[ke],he,Me,Se)}function xt(N,he,Me,Se){let me=N.opaque,Fe=N.transmissive,ke=N.transparent;d.setupLightsView(Me),Q===!0&&R.setGlobalState(S.clippingPlanes,Me),Se&&q.viewport(L.copy(Se)),me.length>0&&Gt(me,he,Me),Fe.length>0&&Gt(Fe,he,Me),ke.length>0&&Gt(ke,he,Me),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function rn(N,he,Me,Se){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Se.id]===void 0&&(d.state.transmissionRenderTarget[Se.id]=new Bn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?qi:Dn,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let Fe=d.state.transmissionRenderTarget[Se.id],ke=Se.viewport||L;Fe.setSize(ke.z*S.transmissionResolutionScale,ke.w*S.transmissionResolutionScale);let Xe=S.getRenderTarget(),He=S.getActiveCubeFace(),et=S.getActiveMipmapLevel();S.setRenderTarget(Fe),S.getClearColor(k),Y=S.getClearAlpha(),Y<1&&S.setClearColor(16777215,.5),S.clear(),_e&&te.render(Me);let tt=S.toneMapping;S.toneMapping=Ai;let Je=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),d.setupLightsView(Se),Q===!0&&R.setGlobalState(S.clippingPlanes,Se),Gt(N,Me,Se),Ae.updateMultisampleRenderTarget(Fe),Ae.updateRenderTargetMipmap(Fe),ie.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let At=0,Tt=he.length;At<Tt;At++){let Dt=he[At],Ct=Dt.object,Ke=Dt.geometry,Bt=Dt.material,_t=Dt.group;if(Bt.side===Mt&&Ct.layers.test(Se.layers)){let Ut=Bt.side;Bt.side=en,Bt.needsUpdate=!0,Ft(Ct,Me,Se,Ke,Bt,_t),Bt.side=Ut,Bt.needsUpdate=!0,pt=!0}}pt===!0&&(Ae.updateMultisampleRenderTarget(Fe),Ae.updateRenderTargetMipmap(Fe))}S.setRenderTarget(Xe,He,et),S.setClearColor(k,Y),Je!==void 0&&(Se.viewport=Je),S.toneMapping=tt}function Gt(N,he,Me){let Se=he.isScene===!0?he.overrideMaterial:null;for(let me=0,Fe=N.length;me<Fe;me++){let ke=N[me],Xe=ke.object,He=ke.geometry,et=ke.group,tt=ke.material;tt.allowOverride===!0&&Se!==null&&(tt=Se),Xe.layers.test(Me.layers)&&Ft(Xe,he,Me,He,tt,et)}}function Ft(N,he,Me,Se,me,Fe){N.onBeforeRender(S,he,Me,Se,me,Fe),N.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),me.onBeforeRender(S,he,Me,Se,N,Fe),me.transparent===!0&&me.side===Mt&&me.forceSinglePass===!1?(me.side=en,me.needsUpdate=!0,S.renderBufferDirect(Me,he,Se,me,N,Fe),me.side=jn,me.needsUpdate=!0,S.renderBufferDirect(Me,he,Se,me,N,Fe),me.side=Mt):S.renderBufferDirect(Me,he,Se,me,N,Fe),N.onAfterRender(S,he,Me,Se,me,Fe)}function $t(N,he,Me){he.isScene!==!0&&(he=ce);let Se=ye.get(N),me=d.state.lights,Fe=d.state.shadowsArray,ke=me.state.version,Xe=y.getParameters(N,me.state,Fe,he,Me),He=y.getProgramCacheKey(Xe),et=Se.programs;Se.environment=N.isMeshStandardMaterial?he.environment:null,Se.fog=he.fog,Se.envMap=(N.isMeshStandardMaterial?Ie:Ee).get(N.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&N.envMap===null?he.environmentRotation:N.envMapRotation,et===void 0&&(N.addEventListener("dispose",ge),et=new Map,Se.programs=et);let tt=et.get(He);if(tt!==void 0){if(Se.currentProgram===tt&&Se.lightsStateVersion===ke)return mi(N,Xe),tt}else Xe.uniforms=y.getUniforms(N),N.onBeforeCompile(Xe,S),tt=y.acquireProgram(Xe,He),et.set(He,tt),Se.uniforms=Xe.uniforms;let Je=Se.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Je.clippingPlanes=R.uniform),mi(N,Xe),Se.needsLights=ze(N),Se.lightsStateVersion=ke,Se.needsLights&&(Je.ambientLightColor.value=me.state.ambient,Je.lightProbe.value=me.state.probe,Je.directionalLights.value=me.state.directional,Je.directionalLightShadows.value=me.state.directionalShadow,Je.spotLights.value=me.state.spot,Je.spotLightShadows.value=me.state.spotShadow,Je.rectAreaLights.value=me.state.rectArea,Je.ltc_1.value=me.state.rectAreaLTC1,Je.ltc_2.value=me.state.rectAreaLTC2,Je.pointLights.value=me.state.point,Je.pointLightShadows.value=me.state.pointShadow,Je.hemisphereLights.value=me.state.hemi,Je.directionalShadowMap.value=me.state.directionalShadowMap,Je.directionalShadowMatrix.value=me.state.directionalShadowMatrix,Je.spotShadowMap.value=me.state.spotShadowMap,Je.spotLightMatrix.value=me.state.spotLightMatrix,Je.spotLightMap.value=me.state.spotLightMap,Je.pointShadowMap.value=me.state.pointShadowMap,Je.pointShadowMatrix.value=me.state.pointShadowMatrix),Se.currentProgram=tt,Se.uniformsList=null,tt}function Yn(N){if(N.uniformsList===null){let he=N.currentProgram.getUniforms();N.uniformsList=ss.seqWithValue(he.seq,N.uniforms)}return N.uniformsList}function mi(N,he){let Me=ye.get(N);Me.outputColorSpace=he.outputColorSpace,Me.batching=he.batching,Me.batchingColor=he.batchingColor,Me.instancing=he.instancing,Me.instancingColor=he.instancingColor,Me.instancingMorph=he.instancingMorph,Me.skinning=he.skinning,Me.morphTargets=he.morphTargets,Me.morphNormals=he.morphNormals,Me.morphColors=he.morphColors,Me.morphTargetsCount=he.morphTargetsCount,Me.numClippingPlanes=he.numClippingPlanes,Me.numIntersection=he.numClipIntersection,Me.vertexAlphas=he.vertexAlphas,Me.vertexTangents=he.vertexTangents,Me.toneMapping=he.toneMapping}function Ir(N,he,Me,Se,me){he.isScene!==!0&&(he=ce),Ae.resetTextureUnits();let Fe=he.fog,ke=Se.isMeshStandardMaterial?he.environment:null,Xe=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ar,He=(Se.isMeshStandardMaterial?Ie:Ee).get(Se.envMap||ke),et=Se.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,tt=!!Me.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),Je=!!Me.morphAttributes.position,pt=!!Me.morphAttributes.normal,At=!!Me.morphAttributes.color,Tt=Ai;Se.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Tt=S.toneMapping);let Dt=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,Ct=Dt!==void 0?Dt.length:0,Ke=ye.get(Se),Bt=d.state.lights;if(Q===!0&&(G===!0||N!==g)){let bn=N===g&&Se.id===E;R.setState(Se,N,bn)}let _t=!1;Se.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Bt.state.version||Ke.outputColorSpace!==Xe||me.isBatchedMesh&&Ke.batching===!1||!me.isBatchedMesh&&Ke.batching===!0||me.isBatchedMesh&&Ke.batchingColor===!0&&me.colorTexture===null||me.isBatchedMesh&&Ke.batchingColor===!1&&me.colorTexture!==null||me.isInstancedMesh&&Ke.instancing===!1||!me.isInstancedMesh&&Ke.instancing===!0||me.isSkinnedMesh&&Ke.skinning===!1||!me.isSkinnedMesh&&Ke.skinning===!0||me.isInstancedMesh&&Ke.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&Ke.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&Ke.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&Ke.instancingMorph===!1&&me.morphTexture!==null||Ke.envMap!==He||Se.fog===!0&&Ke.fog!==Fe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==R.numPlanes||Ke.numIntersection!==R.numIntersection)||Ke.vertexAlphas!==et||Ke.vertexTangents!==tt||Ke.morphTargets!==Je||Ke.morphNormals!==pt||Ke.morphColors!==At||Ke.toneMapping!==Tt||Ke.morphTargetsCount!==Ct)&&(_t=!0):(_t=!0,Ke.__version=Se.version);let Ut=Ke.currentProgram;_t===!0&&(Ut=$t(Se,he,me));let wn=!1,Ht=!1,mn=!1,Et=Ut.getUniforms(),cn=Ke.uniforms;if(q.useProgram(Ut.program)&&(wn=!0,Ht=!0,mn=!0),Se.id!==E&&(E=Se.id,Ht=!0),wn||g!==N){q.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Et.setValue(A,"projectionMatrix",N.projectionMatrix),Et.setValue(A,"viewMatrix",N.matrixWorldInverse);let An=Et.map.cameraPosition;An!==void 0&&An.setValue(A,ee.setFromMatrixPosition(N.matrixWorld)),re.logarithmicDepthBuffer&&Et.setValue(A,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&Et.setValue(A,"isOrthographic",N.isOrthographicCamera===!0),g!==N&&(g=N,Ht=!0,mn=!0)}if(me.isSkinnedMesh){Et.setOptional(A,me,"bindMatrix"),Et.setOptional(A,me,"bindMatrixInverse");let bn=me.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Et.setValue(A,"boneTexture",bn.boneTexture,Ae))}me.isBatchedMesh&&(Et.setOptional(A,me,"batchingTexture"),Et.setValue(A,"batchingTexture",me._matricesTexture,Ae),Et.setOptional(A,me,"batchingIdTexture"),Et.setValue(A,"batchingIdTexture",me._indirectTexture,Ae),Et.setOptional(A,me,"batchingColorTexture"),me._colorsTexture!==null&&Et.setValue(A,"batchingColorTexture",me._colorsTexture,Ae));let gn=Me.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&W.update(me,Me,Ut),(Ht||Ke.receiveShadow!==me.receiveShadow)&&(Ke.receiveShadow=me.receiveShadow,Et.setValue(A,"receiveShadow",me.receiveShadow)),Se.isMeshGouraudMaterial&&Se.envMap!==null&&(cn.envMap.value=He,cn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Se.isMeshStandardMaterial&&Se.envMap===null&&he.environment!==null&&(cn.envMapIntensity.value=he.environmentIntensity),Ht&&(Et.setValue(A,"toneMappingExposure",S.toneMappingExposure),Ke.needsLights&&be(cn,mn),Fe&&Se.fog===!0&&b.refreshFogUniforms(cn,Fe),b.refreshMaterialUniforms(cn,Se,$,ne,d.state.transmissionRenderTarget[N.id]),ss.upload(A,Yn(Ke),cn,Ae)),Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(ss.upload(A,Yn(Ke),cn,Ae),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&Et.setValue(A,"center",me.center),Et.setValue(A,"modelViewMatrix",me.modelViewMatrix),Et.setValue(A,"normalMatrix",me.normalMatrix),Et.setValue(A,"modelMatrix",me.matrixWorld),Se.isShaderMaterial||Se.isRawShaderMaterial){let bn=Se.uniformsGroups;for(let An=0,pl=bn.length;An<pl;An++){let Qi=bn[An];Ne.update(Qi,Ut),Ne.bind(Qi,Ut)}}return Ut}function be(N,he){N.ambientLightColor.needsUpdate=he,N.lightProbe.needsUpdate=he,N.directionalLights.needsUpdate=he,N.directionalLightShadows.needsUpdate=he,N.pointLights.needsUpdate=he,N.pointLightShadows.needsUpdate=he,N.spotLights.needsUpdate=he,N.spotLightShadows.needsUpdate=he,N.rectAreaLights.needsUpdate=he,N.hemisphereLights.needsUpdate=he}function ze(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,he,Me){let Se=ye.get(N);Se.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),ye.get(N.texture).__webglTexture=he,ye.get(N.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:Me,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,he){let Me=ye.get(N);Me.__webglFramebuffer=he,Me.__useDefaultFramebuffer=he===void 0};let je=A.createFramebuffer();this.setRenderTarget=function(N,he=0,Me=0){H=N,I=he,U=Me;let Se=!0,me=null,Fe=!1,ke=!1;if(N){let He=ye.get(N);if(He.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(A.FRAMEBUFFER,null),Se=!1;else if(He.__webglFramebuffer===void 0)Ae.setupRenderTarget(N);else if(He.__hasExternalTextures)Ae.rebindTextures(N,ye.get(N.texture).__webglTexture,ye.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Je=N.depthTexture;if(He.__boundDepthTexture!==Je){if(Je!==null&&ye.has(Je)&&(N.width!==Je.image.width||N.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(N)}}let et=N.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(ke=!0);let tt=ye.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(tt[he])?me=tt[he][Me]:me=tt[he],Fe=!0):N.samples>0&&Ae.useMultisampledRTT(N)===!1?me=ye.get(N).__webglMultisampledFramebuffer:Array.isArray(tt)?me=tt[Me]:me=tt,L.copy(N.viewport),B.copy(N.scissor),K=N.scissorTest}else L.copy(we).multiplyScalar($).floor(),B.copy(X).multiplyScalar($).floor(),K=ue;if(Me!==0&&(me=je),q.bindFramebuffer(A.FRAMEBUFFER,me)&&Se&&q.drawBuffers(N,me),q.viewport(L),q.scissor(B),q.setScissorTest(K),Fe){let He=ye.get(N.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+he,He.__webglTexture,Me)}else if(ke){let He=he;for(let et=0;et<N.textures.length;et++){let tt=ye.get(N.textures[et]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+et,tt.__webglTexture,Me,He)}}else if(N!==null&&Me!==0){let He=ye.get(N.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,He.__webglTexture,Me)}E=-1},this.readRenderTargetPixels=function(N,he,Me,Se,me,Fe,ke,Xe=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He){q.bindFramebuffer(A.FRAMEBUFFER,He);try{let et=N.textures[Xe],tt=et.format,Je=et.type;if(!re.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=N.width-Se&&Me>=0&&Me<=N.height-me&&(N.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Xe),A.readPixels(he,Me,Se,me,ve.convert(tt),ve.convert(Je),Fe))}finally{let et=H!==null?ye.get(H).__webglFramebuffer:null;q.bindFramebuffer(A.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(N,he,Me,Se,me,Fe,ke,Xe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He)if(he>=0&&he<=N.width-Se&&Me>=0&&Me<=N.height-me){q.bindFramebuffer(A.FRAMEBUFFER,He);let et=N.textures[Xe],tt=et.format,Je=et.type;if(!re.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,pt),A.bufferData(A.PIXEL_PACK_BUFFER,Fe.byteLength,A.STREAM_READ),N.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Xe),A.readPixels(he,Me,Se,me,ve.convert(tt),ve.convert(Je),0);let At=H!==null?ye.get(H).__webglFramebuffer:null;q.bindFramebuffer(A.FRAMEBUFFER,At);let Tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await rh(A,Tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,pt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Fe),A.deleteBuffer(pt),A.deleteSync(Tt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,he=null,Me=0){let Se=Math.pow(2,-Me),me=Math.floor(N.image.width*Se),Fe=Math.floor(N.image.height*Se),ke=he!==null?he.x:0,Xe=he!==null?he.y:0;Ae.setTexture2D(N,0),A.copyTexSubImage2D(A.TEXTURE_2D,Me,0,0,ke,Xe,me,Fe),q.unbindTexture()};let ht=A.createFramebuffer(),wt=A.createFramebuffer();this.copyTextureToTexture=function(N,he,Me=null,Se=null,me=0,Fe=null){Fe===null&&(me!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=me,me=0):Fe=0);let ke,Xe,He,et,tt,Je,pt,At,Tt,Dt=N.isCompressedTexture?N.mipmaps[Fe]:N.image;if(Me!==null)ke=Me.max.x-Me.min.x,Xe=Me.max.y-Me.min.y,He=Me.isBox3?Me.max.z-Me.min.z:1,et=Me.min.x,tt=Me.min.y,Je=Me.isBox3?Me.min.z:0;else{let gn=Math.pow(2,-me);ke=Math.floor(Dt.width*gn),Xe=Math.floor(Dt.height*gn),N.isDataArrayTexture?He=Dt.depth:N.isData3DTexture?He=Math.floor(Dt.depth*gn):He=1,et=0,tt=0,Je=0}Se!==null?(pt=Se.x,At=Se.y,Tt=Se.z):(pt=0,At=0,Tt=0);let Ct=ve.convert(he.format),Ke=ve.convert(he.type),Bt;he.isData3DTexture?(Ae.setTexture3D(he,0),Bt=A.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(Ae.setTexture2DArray(he,0),Bt=A.TEXTURE_2D_ARRAY):(Ae.setTexture2D(he,0),Bt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,he.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,he.unpackAlignment);let _t=A.getParameter(A.UNPACK_ROW_LENGTH),Ut=A.getParameter(A.UNPACK_IMAGE_HEIGHT),wn=A.getParameter(A.UNPACK_SKIP_PIXELS),Ht=A.getParameter(A.UNPACK_SKIP_ROWS),mn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Dt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Dt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,et),A.pixelStorei(A.UNPACK_SKIP_ROWS,tt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Je);let Et=N.isDataArrayTexture||N.isData3DTexture,cn=he.isDataArrayTexture||he.isData3DTexture;if(N.isDepthTexture){let gn=ye.get(N),bn=ye.get(he),An=ye.get(gn.__renderTarget),pl=ye.get(bn.__renderTarget);q.bindFramebuffer(A.READ_FRAMEBUFFER,An.__webglFramebuffer),q.bindFramebuffer(A.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let Qi=0;Qi<He;Qi++)Et&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,me,Je+Qi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.get(he).__webglTexture,Fe,Tt+Qi)),A.blitFramebuffer(et,tt,ke,Xe,pt,At,ke,Xe,A.DEPTH_BUFFER_BIT,A.NEAREST);q.bindFramebuffer(A.READ_FRAMEBUFFER,null),q.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(me!==0||N.isRenderTargetTexture||ye.has(N)){let gn=ye.get(N),bn=ye.get(he);q.bindFramebuffer(A.READ_FRAMEBUFFER,ht),q.bindFramebuffer(A.DRAW_FRAMEBUFFER,wt);for(let An=0;An<He;An++)Et?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gn.__webglTexture,me,Je+An):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,gn.__webglTexture,me),cn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,bn.__webglTexture,Fe,Tt+An):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,bn.__webglTexture,Fe),me!==0?A.blitFramebuffer(et,tt,ke,Xe,pt,At,ke,Xe,A.COLOR_BUFFER_BIT,A.NEAREST):cn?A.copyTexSubImage3D(Bt,Fe,pt,At,Tt+An,et,tt,ke,Xe):A.copyTexSubImage2D(Bt,Fe,pt,At,et,tt,ke,Xe);q.bindFramebuffer(A.READ_FRAMEBUFFER,null),q.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else cn?N.isDataTexture||N.isData3DTexture?A.texSubImage3D(Bt,Fe,pt,At,Tt,ke,Xe,He,Ct,Ke,Dt.data):he.isCompressedArrayTexture?A.compressedTexSubImage3D(Bt,Fe,pt,At,Tt,ke,Xe,He,Ct,Dt.data):A.texSubImage3D(Bt,Fe,pt,At,Tt,ke,Xe,He,Ct,Ke,Dt):N.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Fe,pt,At,ke,Xe,Ct,Ke,Dt.data):N.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Fe,pt,At,Dt.width,Dt.height,Ct,Dt.data):A.texSubImage2D(A.TEXTURE_2D,Fe,pt,At,ke,Xe,Ct,Ke,Dt);A.pixelStorei(A.UNPACK_ROW_LENGTH,_t),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ut),A.pixelStorei(A.UNPACK_SKIP_PIXELS,wn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ht),A.pixelStorei(A.UNPACK_SKIP_IMAGES,mn),Fe===0&&he.generateMipmaps&&A.generateMipmap(Bt),q.unbindTexture()},this.initRenderTarget=function(N){ye.get(N).__webglFramebuffer===void 0&&Ae.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ae.setTextureCube(N,0):N.isData3DTexture?Ae.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ae.setTexture2DArray(N,0):Ae.setTexture2D(N,0),q.unbindTexture()},this.resetState=function(){I=0,U=0,H=null,q.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function di(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ft,l=0;for(let f=0;f<i.length;++f){let h=i[f],u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,f),l+=p}}if(t){let f=0,h=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+f);f+=i[u].attributes.position.count}c.setIndex(h)}for(let f in s){let h=Fh(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){let p=[];for(let M=0;M<o[f].length;++M)p.push(o[f][M][u]);let m=Fh(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function Fh(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new Wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let f=i[l];if(f.isInterleavedBufferAttribute){let h=c/t;for(let u=0,p=f.count;u<p;u++)for(let m=0;m<t;m++){let M=f.getComponent(u,m);a.setComponent(u+h,m,M)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}var Qs=(i=0,e=0,t=0)=>new se(i,e,t),{sin:Ei,cos:eo,PI:Lc,min:Ks,max:as}=Math,js=2*Lc,Oh=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,Un=(i,e,t=0)=>Qs(e*eo(i),t,e*Ei(i));function Bh(){let i=[],e=[],t=[],n=[],r=[];return{point(s,o,a,c,l){return i.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z),e.push(a,c),n.push(...l),i.length/3-1},tri(...s){r.push(...s)},geometry(){let s=new ft;for(let[o,a,c]of[["position",i,3],["normal",t,3],["color",n,3],["uv",e,2]])s.setAttribute(o,new $e(a,c));return s.setIndex(r),s.computeBoundingSphere(),s}}}function C1(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=i?768:1536,e.height=i?512:1024,i&&t.scale(.5,.5);let n=Oh(3684523),r=(f,h)=>f+(h-f)*n(),s=(f,h,u,p)=>"rgb("+[f,h,u].map(m=>Math.round(m*p)).join(",")+")";function o(f,h,u,p,m,M){t.beginPath(),t.moveTo(f,h),t.lineTo(u,p),t.strokeStyle=M,t.lineWidth=m,t.stroke()}function a(f){function h(d,v,T,S,D){let I=S,U=I*(f?r(.058,.136):r(.12,.305)),H=n(),E=r(.69,1.27)*D,g=H<.027,[L,B,K]=g?[155,110,45]:f?H>.58?[152,163,119]:[89,107,66]:[79+H*36,97+H*22,45+H*9];t.save(),t.translate(d,v),t.rotate(T);let k=r(-.9,.9)*U;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-U,I*.25,k-U*1.2,I*.63,k,I),t.bezierCurveTo(U+k,I*.71,1.23*U,I*.27,0,0),t.fillStyle=s(L,B,K,E),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-U,I*.25,k-U*1.2,I*.63,k,I),t.lineTo(k*.55,I*.51),t.fillStyle=s(L,B,K,E*r(.65,1.49)),t.fill(),o(0,0,k,I*.88,.72,"#efe2a257"),t.restore()}let u=f?15:12,p=r(-36,36),m=394,M=255,x=508;for(let d=1;d<=u;d++){let v=d/u,T=255+v*p+r(-14,14),S=502-m*v;o(M,x,T,S,(1-v)*6+1.7,"#5d4a2b");let D=d%2?1:-1,I=D*r(115,190)*(1-.38*v*v),U=-r(65,174)*(1-.49*v),H=f?10:8,E=T,g=S;for(let L=1;L<=H;L++){let B=L/H,K=T+I*B+r(-5,5),k=S+U*B+Ei(B*Lc)*r(1,24);o(E,g,K,k,3.3-2.4*B,"#6a592c");let Y=L%2?1:-1,C=r(10,41)*D,ne=Y*r(18,55);o(K,k,K+C,k+ne,1.38,"#716132");for(let $=1;$<=4;$++){let fe=K+C*$*.25,de=k+ne*$*.25,we=r(20,49),X=$===4?Math.atan2(-C,ne):Math.atan2(-C,ne)+($%2?1:-1)*r(.43,1.85);h(fe,de,X,we,.73+B*.12+v*.21)}h(K,k,-D*r(1.3,3.4),r(19,44),.85+v*.18),E=K,g=k}M=T,x=S}}function c(){let f=260,h=505;for(let u=1;u<=22;u++){let p=u/22,m=246+Ei(u*.33)*10+r(-6,6),M=505-429*p;o(f,h,m,M,7-5*p,"#473d28");let x=u%2?1:-1,d=x*r(98,191)*(1-.7*p*p),v=-r(114,210)*(1-.77*p*p),T=r(.68,1.1);o(m,M,m+d,M+v,4,"#495125");for(let S=0;S<17;S+=i?2:1){let D=m+d*S/16,I=M+v*S/16,U=x*r(.11,1.65),H=r(38,85)*(1-.41*p),E=D+H*Ei(U),g=I-H*eo(U),L=T*r(.65,1.36);o(D,I,E,g,3.9,s(55,74,37,L));for(let B=0;B<21;B+=i?2:1){let K=D+(E-D)*B/21,k=I+(g-I)*B/21,Y=U+(B%2?1:-1)*r(.29,1.25),C=r(6,21)*(1-.58*B/21);o(K,k,K+C*Ei(Y),k-C*eo(Y),r(i?2.4:1.4,i?7:4.6),s(65+15*p,83+14*p,41+6*p,L*r(.63,1.51)))}}f=m,h=M}}for(let f=0;f<6;f++)t.save(),t.translate(f%3*512,Math.floor(f/3)*512),t.beginPath(),t.rect(1,1,510,510),t.clip(),t.translate(25,33),t.scale(.9,.94),f%3===2?c():a(f%3===1),t.restore();let l=new On(e);return l.colorSpace=Vt,l.anisotropy=i?1:2,l}function R1(i,e,[t,n,r,s,o,a],c,l){let f=o==="oak",h=o==="cypress",u=!f&&!h,p=Oh(Math.imul(+a||c+461,2654435769)>>>0),m=(g,L)=>g+p()*(L-g),M=Qs(t,n,r),x=Qs(0,1,0),d=(h?.016:u?.055:.039)*s*m(.79,1.13),v=m(.78,1.16),T=m(.9,1.16);function S(g,L,B){return Un(g,L*s,B*s).add(M)}function D(g,L,B,K,k,Y=!1,C=!1){l&&(K=as(3,Math.round(K*.66)),k=as(2,Math.round(k*.61)));let ne=new hr(g),$=ne.getTangent(0),fe=Qs(.4,.23,.9).cross($).normalize(),de=g[0],we=m(0,6),X=L>.13?as(1,Math.round(L*js)):1,ue=0;for(let ae=0;ae<=k;ae++){let Q=ae/k,G=ne.getPoint(Q);$=ne.getTangent(Q);let P=$.clone().cross(fe).normalize();fe=P.clone().cross($).normalize(),ue+=de.distanceTo(G),de=G;let ee=(L+(B-L)*Q)*(1+Ei(Q*17+we)*.05);!C&&!Y&&ae===k&&(ee*=.56),C&&(ee*=Ks(1,.14+Q*2.8)),Y&&!h&&(ee*=(1+.5*Q*Q*Q)*(1-.89*Math.pow(Q,17)));let j=Y?1+.49*Math.pow(1-Q,7):1,_e=(.55+Ks(1,as(0,(G.y-n)/s)*5)*.32)*Ks(1,.44+as(0,G.y-n)*3)*v;for(let oe=0;oe<=K;oe++){let A=oe/K*js+we+Q*(Y?.63:.15),Z=1+(Ei(5*A+Q*.53)*.1+eo(3*A-Q*1.31)*.07+Ei(7*A)*.04)*(u?1.3:1),ie=fe.clone().multiplyScalar(eo(A)).addScaledVector(P,Ei(A)),re=G.clone().addScaledVector(ie,ee*j*Z),q=_e*Z*m(.91,1.07);C&&(q*=.85);let Re=i.point(re,ie,oe/K*X,we+ue*.5,[q*T,q,q*(u?1.14:1.02)]);ae&&oe&&i.tri(Re-K-2,Re-K-1,Re-1,Re-1,Re-K-1,Re)}}}function I(g,L,B,K,k,Y){let C=L.clone().normalize(),ne=C.clone().cross(x);ne.lengthSq()<.001&&ne.set(1,0,0),ne.normalize().applyAxisAngle(C,k);let $=g.clone().sub(M);$.y-=s*(h?.4:u?.45:.56),h&&($.y*=.14),$.normalize().addScaledVector(C,.39).addScaledVector(x,.34).normalize();let fe=f?0:u?1:2,de=p()>.5?1:0,we=m(.67,1.29)*v*Y,X=p()>.5?1:-1,ue=m(-.32,.32),ae;for(let Q=0;Q<=1;Q++){let G=g.clone().addScaledVector(C,K*(Q-.035)),P=(Q?.99:.59)*we;for(let ee=0;ee<2;ee++){let j=ee-.5,ce=G.clone().addScaledVector(ne,j*B).addScaledVector(C,j*ue*K*Q),_e=$.clone().addScaledVector(ne,j*.84).addScaledVector(C,(Q-.5)*.43).normalize(),oe=e.point(ce,_e,(fe+.5+.99*j*X)/3,(de+Q*.986+.007)/2,[P*T,P,P*(u?1.04:1)]);!Q&&!ee&&(ae=oe)}}e.tri(ae,ae+1,ae+2,ae+2,ae+1,ae+3)}let U=p()*js,H=S(U,0,-.04),E=S(U,m(.01,.051),u?.26:.328);if(h){let g=m(.072,.128)*s,L=S(U,.028,1);D([H,S(U,.008,.52),L],d,.004,9,10,!0);let B=l?92:168;for(let K=0;K<B;K++){let k=U+2.39996*K+p()*.34,Y=(K+p())/B,C=.065+.805*Y,ne=M.clone().lerp(L,C),$=g*m(.79,1.13)*Math.pow(1-Y*Y,.53)*Ks(1,.74+Y*2.5),fe=Un(k,$*.67,s*.058).add(ne),de=Un(k,$*.79,s*.115).add(ne);K%(l?4:2)===0&&D([ne,fe,de],.0035*s,4e-4*s,4,2);for(let we=0;we<4;we++){let X=ne.clone().lerp(fe,we*.24),ue=Un(k+m(-.85,.85),m(.27,.72)*$,m(.095,.186)*s);I(X,ue,m(.72,1.5)*$*(l?1.14:1),ue.length(),m(-1.4,1.4),.76+.34*Y)}}return}D([H,S(U+.4,.012,.046),S(U-.4,.021,.112),E,E.clone().add(Un(U,.003*s,.037*s))],d,d*.54,18,12,!0);for(let g=0;g<7;g++){let L=U+js*g/7+m(-.25,.25);D([S(U-.4,.021,.112),S(U+.4,.012,.056).add(Un(L,.019*s)),S(L+.14,.054,.01),S(L+.17,m(.102,.147),-.017)],d*.84,.008,7,8,!1,!0)}for(let g=0;g<6;g++){let L=U+2.39996*g+m(-.25,.25),B=g===5,K=B?.04:m(.14,.215)*(u?1.25:1),k=B?.68:u?m(.415,.585):m(.5,.64),Y=S(L,K,k),C=E.clone().lerp(Y,.32).add(Un(L+.11,K*.24*s,m(-.046,.055)*s)),ne=C.clone().lerp(Y,.58).add(Un(L+m(-1.6,1.6),.04*s,m(-.055,.04)*s));D([E.clone().add(Qs(0,(g-3)*s*.005,0)),C,ne,Y],d*m(.39,.59),d*.11,9,8);let $=p()*js;for(let fe=0;fe<4;fe++){let de=B?L+fe*Lc*.5:L+(fe-1.5)*.87+m(-.17,.17),we=[C,ne,ne,Y][fe],X=B?.082:m(.069,.185),ue=B?.12:m(.057,.187),ae=we.clone().lerp(Y,.41).add(Un(de,s*ue,s*X)),Q=we.clone().lerp(ae,.55).add(Un(de+m(-1.6,1.6),.038*s,m(-.032,.039)*s));D([we,Q,ae],d*.213,d*.047,6,4);for(let G=0;G<4;G++){let P=de+(G-1.5)*1.27+$*.15,ee=G===0?Q:ae,j=ee.clone().add(Un(P,m(.048,.122)*s,m(-.025,.088)*s)),ce=ee.clone().lerp(j,.54).add(Un(P+.3,.018*s,m(-.025,.02)*s));D([ee,ce,j],d*.067,d*.012,4,3);let _e=Ks(1,as(0,(j.y-n)/s));for(let oe=0;oe<(l?4:6);oe++){let A=s*(l?1.12:1)*(u?m(.116,.196):m(.109,.188)),Z=ce.clone().lerp(j,oe*(l?.33:.2)),ie=Un(P+2.39996*oe,.88,m(-.5,1.31));_e<.55&&(ie.y-=.28),I(Z,ie,A,A*m(.81,1.12),m(-1.47,1.47),.54+.69*_e)}}}}}function zh(i,e,t,n=!1){if(!t.length)return()=>{};let r=Bh(),s=Bh();t.forEach((u,p)=>R1(r,s,u,p,n));let o=e("treeBark.jpg");o.wrapS=o.wrapT=vn,o.anisotropy=n?1:4;let a=new ut(r.geometry(),n?new Pt({map:o,vertexColors:!0}):new qt({map:o,bumpMap:o,bumpScale:.038,roughness:.93,vertexColors:!0}));a.castShadow=a.receiveShadow=!0,a.name="Ulivi, querce e cipressi",i.add(a);let c=new Pt({map:C1(n),side:Mt,alphaTest:.27,vertexColors:!0}),l={value:0};function f(u){u.uniforms.uBreeze=l,u.vertexShader=`uniform float uBreeze;
`+u.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float soft=fract(uv.y*2.0);
      float wave=position.x*0.81+position.z*0.69;
      float turn=sin(wave-uBreeze*1.37)*0.025 + sin(position.y*4.2+uBreeze*1.8+wave*2.1)*0.009;
      transformed += soft * vec3(turn, 0.008*cos(position.z*5.0+uBreeze*2.3),turn*0.58);
    `)}c.onBeforeCompile=u=>{if(f(u),n){u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb /= max(0.52, diffuseColor.a);`);return}u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
     `)};let h=new ut(s.geometry(),c);return h.castShadow=h.receiveShadow=!0,h.name="Chiome",h.customDepthMaterial=new ci({map:c.map,depthPacking:Yi,alphaTest:c.alphaTest,side:Mt}),h.customDepthMaterial.onBeforeCompile=f,i.add(h),u=>{l.value=u}}function kh(i,e,t,n,r,s=!1){let o=se,a=new o(0,1,0),{sin:c,cos:l,PI:f}=Math,h=2*f,u=724516,p=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296,m=(Q,G)=>Q+(G-Q)*p(),M=()=>p()>.5?1:-1,x=Q=>Math.max(0,Math.min(1,Q)),d=new hn;d.name="La siepe",d.position.set(t,n,r),i.add(d);let v={value:0};function T(Q){Q.uniforms.htime=v,Q.vertexShader=`uniform float htime;
`+Q.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float canopy = smoothstep(.08,1.9,position.y);
  float gust = sin(htime*1.87+1.82*position.x+.6*position.z)+sin(.91*htime+.5*position.x);
  float flutter = sin(28.*position.z+10.*position.y+5.2*htime+2.*position.x);
  transformed.x+=canopy*(.009*gust+.0014*flutter);
  transformed.y+=canopy*(.0032*gust+.0018*flutter);
  transformed.z+=canopy*(.0048*gust+.0011*flutter);
  `)}function S(){let Q=document.createElement("canvas"),G=1024;Q.width=Q.height=s?512:G;let P=Q.getContext("2d");s&&P.scale(.5,.5);let ee=(_e,oe,A,Z,ie,re)=>{P.lineWidth=ie,P.strokeStyle=re,P.beginPath(),P.moveTo(_e,oe),P.lineTo(A,Z),P.stroke()};function j(_e,oe,A,Z,ie){P.save(),P.translate(_e,oe),P.rotate(Z),P.scale(A/100,A/100),P.shadowBlur=s?0:7,P.shadowOffsetY=5,P.shadowColor="rgba(5,6,0,.6)",P.beginPath(),P.moveTo(0,0);let re=Ae=>"hsl("+ie+","+m(27,53)+"%,"+Ae+"%)",q=m(25,41),Re=m(20,38)*(.65+.35*x(oe/G)),ye=P.createLinearGradient(-q,0,q,0);ye.addColorStop(0,re(Re*.8)),ye.addColorStop(.48,re(Re*1.15)),ye.addColorStop(.52,re(Re*.68)),ye.addColorStop(1,re(Re*.9));for(let Ae of[1,-1])for(let Ee=0;Ee<=30;Ee++){let Ie=Ae>0?Ee/30:1-Ee/30;P.lineTo(Math.pow(Math.max(0,c(Ie*f)),.75)*q*(1.26-.6*Ie)*Ae*(Ee%2?.95:1),Ie*100)}if(P.closePath(),P.fillStyle=ye,P.fill(),P.shadowBlur=0,P.shadowColor="transparent",ee(0,-4,0,96,1.5,"rgba(235,219,102,.44)"),!s)for(let Ae=0;Ae<4;Ae++)for(let Ee of[-1,1])ee(0,12+15*Ae,q*Ee*(.78-Ae*.095),32+15*Ae,1,"rgba(222,218,136,.26)");P.restore()}for(let _e=0;_e<44;_e++){let oe=m(100,G-100),A=m(100,G-100),Z=m(0,h),ie=m(95,235),re=m(62,97),q=Math.min(oe,G-oe),Re=Math.min(A,G-A);ie=Math.min(ie,Math.min(q,Re)*.82),ee(oe,A,oe+l(Z)*ie,A+c(Z)*ie,m(2,6),"#594831");for(let ye=0;ye<6;ye++){let Ae=ye/6,Ee=oe+l(Z)*Ae*ie,Ie=A+c(Z)*Ae*ie,O=Math.min(Ee,Ie,G-Ee,G-Ie)*.93;j(Ee,Ie,Math.min(O,m(66,158)),Z-f/2+(ye%2?1:-1)*m(.81,1.6),re)}}let ce=new On(Q);return ce.colorSpace=Vt,ce}function D(){return{p:[],i:[],uv:[],c:[]}}let I=D(),U=D(),H=D(),E=D();function g(Q,G,P,ee=0,j=0){Q.p.push(G.x,G.y,G.z),Q.c.push(P.r,P.g,P.b),Q.uv.push(ee,j)}function L(Q,G,P=!0){let ee=new ft;for(let[_e,oe,A]of[["position",Q.p,3],["color",Q.c,3],["uv",Q.uv,2]])ee.setAttribute(_e,new $e(oe,A));ee.setIndex(Q.i),ee.computeVertexNormals(),ee.computeBoundingSphere();let j=new ut(ee,G);j.castShadow=P,j.receiveShadow=!0;let ce=new ci({depthPacking:Yi,side:Mt,map:G.map,alphaMap:G.alphaMap,alphaTest:G.alphaTest});ce.onBeforeCompile=T,G.onBeforeCompile=T,j.customDepthMaterial=ce,d.add(j)}let B=Q=>1.655+.09*c(Q*3.4)+.084*c(Q*1.77+.36)+.038*l(Q*6.55)-.56*Math.pow(x((Math.abs(Q)-4.28)/.8),2),K=Q=>.09*c(Q*1.5-.1)+.033*c(Q*5.6),k=(Q,G)=>(.395+.06*c(Q*2.1+3.1*G)+.03*c(9*Q))*(.75+.25*Math.sin(Math.PI*x(G/B(Q)))),Y=[[451,16,701,403],[209,419,484,823],[727,401,950,787],[761,132,905,361],[57,79,206,307],[17,603,256,950]];function C(Q,G,P,ee,j){Q.i.push(G,P,ee,ee,j,G)}function ne(Q,G,P,ee,j,ce=3){let _e=U.p.length/3,oe=G.clone().sub(Q).normalize(),A=new o(0,0,1).cross(oe).normalize(),Z=oe.clone().cross(A);for(let ie=0;ie<ce;ie++){let re=A.clone().multiplyScalar(l(h*ie/ce)).addScaledVector(Z,c(h*ie/ce));g(U,Q.clone().addScaledVector(re,P),j),g(U,G.clone().addScaledVector(re,ee),j);let q=_e+2*ie,Re=_e+2*((ie+1)%ce);C(U,q,Re,Re+1,q+1)}}function $(Q,G,P,ee){let j=p()<.055?p()<.5?5:4:Math.floor(m(0,4)),[ce,_e,oe,A]=Y[j],Z=I.p.length/3,ie=G.clone().cross(a).normalize().applyAxisAngle(G,m(-.9,.9)),re=ie.clone().cross(G).normalize(),q=P*(oe-ce)/(A-_e)*m(.43,.59),Re=m(.035,.205),ye=m(-.035,.24),Ae=m(-.45,.45);for(let Ee=0;Ee<3;Ee++){let Ie=Ee*.5,O=ie.clone().applyAxisAngle(G,Ie*Ae),_=Q.clone().addScaledVector(G,P*Ie).addScaledVector(re,P*Re*c(f*Ie)).addScaledVector(a,-P*ye*Ie*Ie);for(let F of[-1,1]){let y=j===1&&Ee===0?303:ce,b=j===5&&Ee===2?152:j===3&&Ee===2?845:oe,w=F>0?b:y,z=_.clone().addScaledVector(O,q*(2*(w-ce)/(oe-ce)-1));g(I,z,ee.clone().multiplyScalar(.65+.4*Ie),w/1024,1-(A+(_e-A)*Ie)/1024)}if(Ee<2){let F=Z+Ee*2;C(I,F,F+1,F+3,F+2)}}}function fe(Q,G,P){let ee=H.p.length/3,j=s?4:7;for(let ce=0;ce<2;ce++)for(let _e=0;_e<j;_e++){let oe=(_e+.32*ce)*h/j;g(H,Q.clone().add(new o(.88*l(oe)*G,(ce-.5)*G,.88*c(oe)*G)),P.clone().multiplyScalar(.72+ce*.43))}g(H,Q.clone().addScaledVector(a,G),P),g(H,Q.clone().addScaledVector(a,-G),P);for(let ce=0;ce<j;ce++){let _e=ee+ce,oe=ee+(ce+1)%j;H.i.push(oe+j,_e+j,ee+2*j,_e,oe,ee+2*j+1),C(H,_e,_e+j,oe+j,oe)}}for(let Q=0;Q<(s?690:1140);Q++){let G=m(-4.85,4.85),P=m(-.05,B(G)-.15),ee=K(G)+k(G,P)*m(-.58,.5),j=m(.39,.711)*(s?1.12:1),ce=m(-1.46,1.46),_e=m(-.93,.93),oe=new o(l(ce),0,c(ce)),A=new o(-c(ce)*c(_e),l(_e),l(ce)*c(_e)),Z=E.p.length/3,ie=new qe(.56,.57,.66).multiplyScalar(m(.54,1.31)*(.62+.52*x(P/B(G))));for(let[re,q]of[[0,0],[1,0],[1,1],[0,1]])g(E,new o(G,P,ee).addScaledVector(oe,(re-.5)*j).addScaledVector(A,(q-.5)*j),ie,re,q);C(E,Z,Z+1,Z+2,Z+3)}let de=s?47:82,we=s?9:16;for(let Q=0;Q<de;Q++){let G=-4.87+9.74*(Q+p())/de,P=m(-.28,.28),ee=B(G)*m(.8,1.05),j=new o(G+P,-.24,K(G)+m(-.14,.14)),ce=m(0,h),_e=new qe(6244652).multiplyScalar(m(.52,1.08));for(let oe=1;oe<=9;oe++){let A=oe/9,Z=G+P*(1-A)+.078*c(A*6+ce)+m(-.042,.042),ie=ee*A,re=new o(Z,ie,K(Z)+.096*l(ce+A*4));if(ne(j,re,.005+.021*(1-A+.12),.005+.021*(1-A),_e,s?3:5),j=re,oe===1&&p()<.63)continue;let q=oe%2===0?Q%5===0?-1:1:Q%3===0?1:M(),Re=m(-.21,.21),ye=A>.875,Ae=k(Z,ie)*m(.91,1.48),Ee=re.clone().add(new o(Re,ye?m(.08,.31):m(-.21,.28),q*Ae)),Ie=p()<.2,O=m(.78,1.08),_=m(.75,1.33),F=re.clone().lerp(Ee,.55).add(new o(m(-.065,.065),m(.03,.14),0));ne(re,F,.006,.0034,_e),ne(F,Ee,.0035,.0017,_e);let y=p()<.045;for(let b=0;b<we;b++){let w=(b+p())/we,z=w<.3?re.clone().lerp(F,.46+1.8*w):F.clone().lerp(Ee,(w-.3)/.7),R=new o((b%2?1:-1)*m(.35,1.25),m(-.96,1.22)-.21*w,q*m(-.4,1.12)).normalize(),V=new qe((Ie?1.25:.79)*_,1.02,Ie?.88:1.24).multiplyScalar(O*m(.73,1.48)*(.42+.58*w)*(.61+.39*x(ie/B(Z))));y&&V.multiply(new qe(1.35,.69,.57)),$(z,R,m(.082,.15)*(1-.17*w)*(s?1.22:1),V)}if(p()<.079){let b=Ee.clone().add(new o(.027,-.082,q*.036));ne(Ee,b,.0022,.0011,_e);for(let w=0;w<6;w++){let z=b.clone().add(new o(.013*c(2.15*w),.007*w,.014*l(2.15*w)));fe(z,m(.0095,.014),new qe(p()<.28?9907233:p()<.33?6166326:2433078))}}}}L(E,new Pt({map:S(),vertexColors:!0,alphaTest:.43,side:Mt})),L(U,new Pt({vertexColors:!0})),L(H,s?new Pt({vertexColors:!0}):new qt({vertexColors:!0,roughness:.34}),!s);let X=e("hedgeA.jpg"),ue=s?null:e("hedgeN.jpg");X.colorSpace=an,ue&&(ue.colorSpace=an);let ae=new Pt({vertexColors:!0,map:e("hedgeD.jpg"),alphaMap:X,normalMap:ue,normalScale:new Ze(.58,.58),alphaTest:.5,side:Mt});return L(I,ae),ae.onBeforeCompile=Q=>{T(Q),Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
   float sunThrough=clamp(dot(normal,mat3(viewMatrix)*normalize(vec3(-.78,-.52,.55))),0.,1.);
   outgoingLight+=diffuseColor.rgb*vec3(.58,.48,.15)*sunThrough*(.4+.6*sunThrough)*smoothstep(0.0,1.0,vColor.g-.15);
   #include <opaque_fragment>`)},Q=>{v.value=Q}}var{sin:Yt,cos:Sn,PI:br,max:Dc,min:Vh,hypot:I1}=Math,to=br*2,Uc=i=>(e=0,t=1)=>e+(t-e)*((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296),ni=(i,e,t)=>new se(i,e,t),Gh=[[14.7,42.6,4.8,"olive"],[20.2,41.7,5.7,"olive"],[26.1,41.8,4.85,"olive"],[32.3,40.6,5.4,"olive"],[16.1,49.4,5.16,"olive"],[21.9,49,4.85,"olive"],[28.2,48.8,5.5,"olive"],[34.5,48.1,4.6,"olive"],[-14.3,36.7,6.5,"oak"],[-31.8,46.1,8.4,"cypress"],[-32.5,47.5,7.35,"cypress"],[-33.5,-6.5,7.79,"oak"],[34,4.65,7.12,"cypress"],[35.7,3.75,6.12,"cypress"]];function P1(i){let e=Uc(55151),t=document.createElement("canvas"),n=t.getContext("2d"),r=i?256:512;t.width=r*3,t.height=r*2,n.scale(r/512,r/512);let s=(f,h,u,p=1)=>"rgb("+[f,h,u].map(m=>Math.round(m*p)).join(",")+")";function o(f,h,u,p,m,M){n.strokeStyle=M,n.lineWidth=m,n.beginPath(),n.moveTo(f,h),n.lineTo(u,p),n.stroke()}function a(f,h){for(let u=0;u<(h?44:37);u++){let p=h?e(136,367):e(33,476),m=h?e(-146,145):e(-61,74),M=Vh(479,Dc(29,p+m)),x=h?e(67,335)+Math.abs(256-M)*.26:e(72,168),d=e(.66,1.21),v=h?s(124,135,57,d):s(182,146,66,d);n.save(),n.translate(M,x),n.rotate(Math.atan2(M-p,504-x));let T=I1(M-p,506-x);o(0,0,0,T,h?3.2:3.05,v);for(let S=0;S<3;S++){let D=T*(.25+.28*S),I=e(50,142),U=(u+S)%2?1:-1;n.beginPath(),n.moveTo(0,D),n.quadraticCurveTo(U*26,D-I,e(29,73)*U,D-I*.82),n.quadraticCurveTo(U*26,D-I*.85,0,D+11),n.fillStyle=v,n.fill()}if(!h||e()<.17){n.rotate(e(-.45,.46));let S=h?6:10;for(let D=0;D<S;D++){let I=D%2?1:-1,U=D*3.43,H=d*e(.91,1.16);n.fillStyle=h?s(188,166,81,H):s(234,195,109,H),n.beginPath(),n.ellipse(I*2.4,-U,3.05,6,I*.39,0,to),n.fill(),o(I*3,-U,I*9,-U-18,e(.67,1.63),n.fillStyle)}}else if(f&&u%10===0){for(let S=0;S<5;S++)n.fillStyle=s(210,35,13,e(.6,1.26)),n.beginPath(),n.ellipse(9*Sn(S*1.26),5*Yt(S*1.26),10,7,e(-1,1),0,to),n.fill();n.fillStyle="#38231d",n.beginPath(),n.arc(0,0,4,0,to),n.fill()}n.restore()}}function c(){for(let f=-1;f<=1;f++){let h=252,u=502;for(let p=0;p<10;p++){let m=257+f*(35+p*14)+e(-23,23),M=455-43*p+e(-14,13);o(h,u,m,M,6-p*.48,"#634a27"),h=m,u=M;let x=p%2?1:-1,d=Vh(452,Dc(58,h+x*e(48,93))),v=Dc(62,u-e(2,70));o(h,u,d,v,3,"#766735"),n.save(),n.translate(d,v),n.rotate(e(-1.3,1.3)),n.scale(e(.65,1.06),e(.72,1.14));let T=(1.1-u/907)*e(.81,1.26),S=e(-19,17);n.fillStyle=s(111+S,135,46,T),n.beginPath(),n.moveTo(0,8);for(let D=-24;D<=24;D++){let I=D*.109,U=(42+12*Sn(5.1*I)+e(-4,4))*(D%2?.87:1);n.lineTo(U*Yt(I),-U*Sn(I))}n.closePath(),n.fill();for(let D=-2;D<=2;D++)o(0,7,39*Yt(D*1.21),-39*Sn(D*1.21),1.35,"#c5ce766b");n.restore()}}}for(let f=0;f<6;f++)n.save(),n.translate(f%3*512,Math.floor(f/3)*512),n.beginPath(),n.rect(3,3,506,506),n.clip(),f===3||f===4?c():a(f===5,f===2||f===5),n.restore();let l=new On(t);return l.colorSpace=Vt,l.anisotropy=i?1:2,l}function Hh(i,e,t,n){let r=Uc(23894565),s=[],o={value:0},a=new Pt({vertexColors:!0,side:Mt,map:P1(t),alphaTest:.205});a.onBeforeCompile=k=>{k.uniforms.windTime=o,k.vertexShader=`uniform float windTime; attribute float yieldWind;
`+k.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   float wave=sin(1.49*windTime-position.x*1.36+position.z*.79);
   float gust=sin(2.97*windTime-position.x*2.8+position.z*.36);
   transformed.x+=yieldWind*(.023+.054*wave+.019*gust);
   transformed.z+=yieldWind*.038*sin(1.95*windTime+position.z*1.092);
   transformed.y-=yieldWind*.013*wave*wave;`),k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb/=max(.47,diffuseColor.a);`)};let c=[],l=[],f=[],h=[],u=[],p=[];function m(k,Y,C,ne,$,fe,de,we=1){let X=c.length/3,ue=Sn($)*fe/2,ae=Yt($)*fe/2,Q=r(-.115,.115)*de,G=r(-.09,.09)*de,P=k===3||k===4,ee=P?0:(n(Y-ue,ne-ae)-n(Y+ue,ne+ae))*.42;for(let j=0;j<=1;j++)for(let ce=-1;ce<=1;ce+=2){c.push(Y+ue*ce+j*Q,C+j*de-ee*ce*(1-.68*j),-ne-ce*ae+j*G),l.push(ce*.14,.89,j*.21);let _e=we*(j?1:P?.43:.14);h.push(_e,_e,_e),f.push((k%3+.5+ce*.496)/3,(1-Math.floor(k/3)+.005+j*.99)/2),u.push(j*de*(P?.5:1))}p.push(X,X+1,X+2,X+2,X+1,X+3)}function M(k){let Y=new ft;for(let[ne,$,fe]of[["position",c,3],["normal",l,3],["uv",f,2],["color",h,3],["yieldWind",u,1]])Y.setAttribute(ne,new $e($,fe)),$.length=0;Y.setIndex(p),p.length=0;let C=new ut(Y,a);C.name=k,C.receiveShadow=!0,i.add(C),(k==="La vigna"||!t&&k==="Erbe di campo")&&(C.castShadow=!0,C.customDepthMaterial=new ci({map:a.map,depthPacking:Yi,alphaTest:.44,side:Mt}))}let x=t?.48:.379;for(let k=0;k<20/x;k++)for(let Y=0;Y<23/x;Y++){let C=14.9+k*x+r(-.17,.17),ne=Y*x,$=-11.8-ne-.12*(C-21)-Yt(C*.36)*.28+r(-.17,.17);if(Math.abs(ne-11.3)<.78||Math.abs(C-28.86-.063*($+22))<.73||r()<.045)continue;let fe=1.11+r(-.1,.08)+.095*Yt(C*.75+$*.61)+.076*Sn($*.392-C*.24),de=r(0,to),we=r(.78,1.13)*(t?1.22:1);for(let X=0;X<2;X++)m(X,$,n($,C)-.094,C,de+X*1.57,we,fe,r(.73,1.04))}M("Il grano maturo");let d=[],v=[],T=[],S=[],D=ni(0,1,0);function I(k,Y,C,ne,$){$&&Y.applyQuaternion(new fn().setFromUnitVectors(D,$.normalize())),Y.translate(ne.x,ne.y,ne.z);let fe=new qe(C),de=new Float32Array(Y.attributes.position.count*3),we=r(.72,1.15);for(let X=0;X<de.length;X+=3){let ue=we*r(.89,1.06);de[X]=fe.r*ue,de[X+1]=fe.g*ue,de[X+2]=fe.b*ue}Y.setAttribute("color",new Wt(de,3)),k.push(Y)}function U(k,Y,C,ne=11504227,$=C*.83,fe=d){let de=Y.clone().sub(k);I(fe,new pn($,C,de.length(),t?5:7),ne,k.clone().lerp(Y,.5),de)}for(let k=0;k<8;k++){let Y=ne=>11.72+k*3.03+(ne-16)*.29+.14*Yt(.45*ne),C=null;for(let ne=0;ne<=8;ne++){let $=15.25+ne*2.59+r(-.17,.17),fe=Y($),de=n(fe,$),we=ni(fe,de-.18,-$),X=ni(fe+r(-.12,.14),de+.83,-$-.07);if(U(we,X,.072,8148789,.04),U(ni(fe+.13,de-.18,-$),ni(fe+.12+r(-.12,.12),de+r(1.49,1.77),-$+.02),.045,12753010,.032),C&&ne!==5){let ue=C.clone().lerp(X,.52);ue.y-=.18,U(C,ue,.036,9134139,.025),U(X,ue,.034,9856563,.021);for(let ae=0;ae<7;ae++){let Q=ae/7,G=C.clone().lerp(X,Q),P=r(.78,1.05)+Yt(k*7+ne+Q)*.14,ee=r(1.05,2.76);for(let j=0;j<2;j++)m(3+j,G.x+r(-.17,.16),G.y-r(.27,.47),-G.z,ee+1.57*j,r(.83,1.13),P,r(.64,1.23))}}C=X}}M("La vigna");for(let k of[-1,1]){for(let Y=0;Y<(t?1380:2810);Y++){let C=r(10,43)*k,ne=r(13.6,61);if(Y%6===0?(C=k*r(28,43),ne=r(-35,14)):Y%3===1&&(C=k*r(11,40),ne=r(19,56),C+=.5*Yt(.67*ne)),C<0&&ne<35&&ne>14.6&&C<-11.3&&C>-36)continue;let $=r(.17,.55)*(.74+.33*Yt(.73*C+.48*ne)*Sn(.4*C-.41*ne)),fe=n(C,ne)-.06,de=r(0,br),we=r()<.113?5:2;for(let X=0;X<2;X++)m(we,C,fe,ne,de+X*br/2,$*1.36,$,r(.68,1.32))}M("Erbe di campo")}function H(k,Y,C,ne,$){let fe=n(k,Y),de=$?[[.88,-.35],[1,.12],[.96,.35],[.83,.56],[.58,.75],[.31,.925],[.08,.99],[.002,1]]:[[1,-.25],[.89,.06],[.59,.33],[.35,.52],[.365,.61],[.65,.88],[.59,.96],[.05,1]],we=new fr(de.map(([G,P])=>new Ze(G*C,P*ne)),t?22:36),X=we.attributes.position;for(let G=0;G<X.count;G++){let P=X.getX(G),ee=X.getZ(G),j=Math.atan2(ee,P),ce=X.getY(G)/ne,_e=1+.055*Yt(j*5+ce*3)+.02*Yt(j*11+ce*7);X.setXYZ(G,P*_e+.05*ce,X.getY(G)+.024*Sn(j*13+ce*6),ee*_e),we.attributes.uv.setXY(G,we.attributes.uv.getX(G)*Math.ceil(C*4),ce*2)}if(we.computeVertexNormals(),I(T,we,$?14926730:16569747,ni(k,fe,-Y)),$)U(ni(k,fe,-Y),ni(k+.03,fe+ne+.5,-Y+.06),.087),s.push([k-C*.8,k+C*.8,Y-C*.8,Y+C*.8]);else{let G=new kn(.38*C,.019,5,16).rotateX(br*.5);I(v,G,7030819,ni(k+.028,fe+ne*.54,-Y))}let ue=[],ae=[];for(let G=0;G<($?t?415:1130:t?102:211);G++){let P=$?1+Math.floor(r(0,5)):5,ee=r(0,to),j=r(),[ce,_e]=de[P],[oe,A]=de[P+1],Z=_e+(A-_e)*j,ie=(ce+(oe-ce)*j)*C*(1+.055*Yt(ee*5+Z*3)+.02*Yt(ee*11+Z*7)),re=k+.05*Z+Sn(ee)*ie,q=-Y+Yt(ee)*ie,Re=fe+Z*ne,ye=r(.065,.27);ue.push(re+.01*Yt(ee),Re,q-.01*Sn(ee),re-.01*Yt(ee),Re,q+.01*Sn(ee),re+Sn(ee)*ye*.94,Re+($?-ye:ye),q+Yt(ee)*ye);let Ae=r(.2,.72);for(let Ee=0;Ee<3;Ee++)ae.push(Ae,Ae*.62,Ae*.28)}if(!$){let G=Uc(Math.round((Y+k)*100));for(let P=0;P<(t?88:233);P++){let ee=2.39996*P,j=.59*C*Math.sqrt(G()),ce=Math.cos(ee),_e=Math.sin(ee),oe=k+.045+j*ce,A=-Y+j*_e,Z=fe+.85*ne,ie=ne*G(.14,.29);ue.push(oe-.014*_e,Z,A+.014*ce,oe+.014*_e,Z,A-.014*ce,oe+.1*j*ce,Z+ie,A+.1*j*_e);let re=G(.24,.86);for(let q=0;q<3;q++)ae.push(re,re*.68,re*.31)}}let Q=new ft;Q.setAttribute("position",new $e(ue,3)),Q.setAttribute("color",new $e(ae,3)),Q.computeVertexNormals(),S.push(Q)}H(-27.6,39,1.78,3.3,!0),H(-30.76,41.87,1.54,2.81,!0);for(let[k,Y]of[[-24.8,37.22],[-24.1,37.5],[-24.47,38.14],[-18.61,36.6],[-17.85,36.1],[-18.67,35.76],[-23.3,44.87]])H(k,Y,r(.32,.46),r(.94,1.31),!1);{let X=function(ue,ae,Q,G,P,ee){let j=new Xt(ue,ae,Q).rotateX(de).rotateZ(Math.atan(fe));I(d,j,14725244,we(G,P,ee))},C=n(-21.82,41.2),ne=n(-21+.82,41.2),$=(C+ne)/2+.63,fe=(ne-C)/1.64,de=Math.atan2(n(-21,41.2+3.5)-$-.22,3.5),we=(ue,ae,Q)=>ni(-21+ue,$+ae*Sn(de)+Q*Yt(de)+fe*ue,-41.2-Q*Sn(de)+ae*Yt(de));U(we(-1,0,0),we(1,0,0),.097,7230005,.097);for(let ue of[-1,1]){let ae=we(.82*ue,0,0);for(let Q=0;Q<6;Q++){let G=Q*br/6,P=ni(0,.59*Yt(G),.59*Sn(G));U(ae.clone().sub(P),ae.clone().add(P),.022,11766875,.023)}I(d,new kn(.563,.056,6,30).rotateY(br/2),13081448,ae),I(v,new kn(.622,.019,5,30).rotateY(br/2),4403753,ae),U(we(.74*ue,0,0),we(.96*ue,0,0),.123,10118717,.099);for(let Q of[-.99,.14,1.22])X(.068,.79,.073,.62*ue,.57,Q);for(let Q=0;Q<3;Q++)X(.062,.169,2.39,.573*ue,.347+.202*Q,.11);X(.073,.12,4.58,.432*ue,.127,1.24)}for(let ue=0;ue<8;ue++)X(.142,.054,2.37,(ue-3.5)*.149,.2,.11);for(let ue=0;ue<3;ue++)X(1.1,.167,.044,0,.334+ue*.206,-1.03);s.push([-21-.89,-21+.89,41.2-1.12,41.2+1.29],[-21-.42,-21+.42,41.2+1.29,41.2+3.32])}function E(k,Y,C=null){let ne=new ut(di(k,!1),new Pt({map:C,side:k===S?Mt:jn,vertexColors:!0}));ne.name=Y,ne.castShadow=k!==S,ne.receiveShadow=!0,i.add(ne);for(let $ of k)$.dispose()}let g=e("townWood.webp");E(d,"Castagno e rovere",g),E(v,"Ferro battuto e corda");let L=document.createElement("canvas");L.width=L.height=256;let B=L.getContext("2d");B.fillStyle="#a67a40",B.fillRect(0,0,256,256);for(let k=0;k<3e3;k++){let Y=r(0,256),C=r(0,256),ne=r(.53,1.38),$=r(-8,8),fe=r(12,66);B.strokeStyle="rgb("+[201,177,132].map(de=>Math.round(ne*de)).join(",")+")",B.lineWidth=r(.53,2.67);for(let de of[0,-256])B.beginPath(),B.moveTo(Y,C+de),B.lineTo(Y+$,C+fe+de),B.stroke()}let K=new On(L);return K.wrapS=K.wrapT=vn,K.colorSpace=Vt,E(T,"Il pagliaio",K),E(S,"Paglia"),{blocks:s,update(k){o.value=k}}}var no=new se;function Gn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;no.copy(e),no[n]=0,no.normalize();let l=.5*o/(o+a),f=1-no.angleTo(i)/c;return Math.sign(no[t])===1?f*l:a/(o+a)+l+l*(1-f)}var ol=class i extends Xt{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new se,l=new se,f=new se(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,M=new se,x=.5/o;for(let d=0,v=0;d<h.length;d+=3,v+=2)switch(c.fromArray(h,d),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[d+0]=f.x*Math.sign(c.x)+l.x*s,h[d+1]=f.y*Math.sign(c.y)+l.y*s,h[d+2]=f.z*Math.sign(c.z)+l.z*s,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/m)){case 0:M.set(1,0,0),p[v+0]=Gn(M,l,"z","y",s,n),p[v+1]=1-Gn(M,l,"y","z",s,t);break;case 1:M.set(-1,0,0),p[v+0]=1-Gn(M,l,"z","y",s,n),p[v+1]=1-Gn(M,l,"y","z",s,t);break;case 2:M.set(0,1,0),p[v+0]=1-Gn(M,l,"x","z",s,e),p[v+1]=Gn(M,l,"z","x",s,n);break;case 3:M.set(0,-1,0),p[v+0]=1-Gn(M,l,"x","z",s,e),p[v+1]=1-Gn(M,l,"z","x",s,n);break;case 4:M.set(0,0,1),p[v+0]=1-Gn(M,l,"x","y",s,e),p[v+1]=1-Gn(M,l,"y","x",s,t);break;case 5:M.set(0,0,-1),p[v+0]=Gn(M,l,"x","y",s,e),p[v+1]=1-Gn(M,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var io=[{x:-3.55,d:.017,nx:1,nd:0,room:0},{x:3.55,d:-2.031,nx:-1,nd:0,room:1},{x:-10,d:-16.3,nx:1,nd:0,room:2},{x:10,d:-17.5,nx:-1,nd:0,room:3}],Wh=[[-19.25,-13.23,-8.16,-.76,8.14,2],[-19.25,-13.23,-.76,5.34,6.92,5],[-25.83,-20.34,-28.66,-20.42,7.7,4],[-25.82,-20.34,-20.42,-13.91,6.45,0],[-24.41,-16.61,8.22,11.85,4.97,1],[13.49,19.46,-8.85,-3.16,6.72,1],[19.46,25.33,-8.85,-3.16,7.89,3],[19.21,25.89,-20.29,-13.44,7.29,0],[19.21,25.89,-27.93,-20.29,9.39,2]],ro=[[-9.65,-3.43,-9.14,12.29],[3.43,9.65,-9.14,.14],[-3.8,-2.33,8.31,9.69],[2.33,4.87,8.31,9.69],[3.46,4.08,0,12.01],[-3.46,-2.74,2.66,5.09],[-3.48,-2.9,-5.79,-5.28],[-3.48,-2.9,1.16,1.73],[2.9,3.48,-3.74,-3.2],[-15.63,-9.88,-20.85,-12.35],[9.88,15.63,-20.6,-12.68],[-9.88,-9.07,-14.79,-13.16],[9.03,9.88,-15.92,-13.63],[9.27,9.88,-16.31,-15.8],[-1.02,1.02,-17.59,-16.41],[-.59,.59,-18.01,-15.99],[-.83,.83,-17.8,-16.2],[-4.96,4.96,-30.88,-24.29],[-1.98,1.98,-24.31,-23.3],[-12.6,-4.96,-30.59,-24.4],[4.96,12.94,-30.69,-26.84],...[5.19,7.69,10.19,12.69].map(i=>[i-.24,i+.24,-24.86,-24.36]),[-11.86,-9,-24.42,-23.39],[-7.75,-7.08,-24.42,-23.73],[-20.17,-18.19,-17.14,-15.857],[-18.19,-16.82,-16.8,-16.179],[-19.97,-19.35,-15.702,-15.061],...Wh.map(([i,e,t,n])=>[i-.12,e+.12,t-.12,n+.12])];function Xh(i,e,t=!1){let n=Math.PI,r=n/2,s=[-1,1],o=se,a=$e,c=1819;function l(){return c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296}let f=new yt,h=new Map;function u(y,b,w){f.makeRotationY(w).setPosition(y,0,b)}function p(y,b=!1){let w=e("town"+y+(b?"N":"")+".webp");return w.wrapS=w.wrapT=vn,w.anisotropy=t?1:8,b&&(w.colorSpace=an),w.needsUpdate=!0,w}function m(y,b,w=0,z={}){let R={vertexColors:!0,roughness:.89,...z};y&&(R.map=p(y)),w&&!t&&(R.normalMap=p(y,!0),R.normalScale=new Ze(w,w));let V=t?new Pt({vertexColors:!0,map:R.map||null,emissive:R.emissive||0}):new qt(R);return V.unit=b,h.set(V,[]),V}let M=m("Brick",2.02,.83),x=m("Stucco",3.5,.65),d=m("Stone",1.8,.54),v=m("Wood",1.61,.51),T=m("Base",2.7),S=m("Louvre",1.22),D=m("Roof",2.45),I=m(null,0,0,{metalness:.28,roughness:.49}),U=m(null,0,0,{metalness:.45,roughness:.35}),H=m(null,0,0,{roughness:.12,metalness:.08}),E=m(null,0,0,{roughness:.31,emissive:4335636}),g=m(null,0),L=2827296,B=2170652,K=16773078,k=14396517;H.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 dire=reflect(-normalize(vViewPosition),normal);
  float up=(vec4(dire,0.)*viewMatrix).y;
  float shine=smoothstep(-.6,.6,up);
  outgoingLight+=vec3(.115,.156,.18)*shine*(.14+.6*pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.));
  #include <opaque_fragment>`)};function Y(y,b,w,z,R,V,te=0,W=0,le=0,xe=0,ve=!1){if(!b.index){let De=[];for(let We=0;We<b.attributes.position.count;We++)De.push(We);b.setIndex(De)}let pe=b.attributes.position,Ne=b.attributes.uv,J=b.attributes.normal,Te=new qe(w),Pe=new Float32Array(pe.count*3),Le=y===T?0:l(),Ce=y===T?0:l(),ge=y.unit,Be=y===x||y===M||y===T;for(let De=0;De<pe.count;De++){let We=pe.getX(De),Ve=pe.getY(De),rt=pe.getZ(De),ct=Ve+R;if(ge&&!ve){let mt=Math.abs(J.getX(De)),Nt=Math.abs(J.getY(De)),xt=Math.abs(J.getZ(De)),Gt=mt>Nt&&mt>xt?rt+V:We+z,Ft=Nt>mt&&Nt>xt?rt+V:ct;Ne.setXY(De,Gt/ge+(Be?0:Le),Ft/ge+(Be?0:Ce))}let Qe=(xe?.31+.69*Math.min(1,Math.max(0,ct/xe)):1)*(J.getY(De)<-.5?.65:1);Pe[3*De]=Te.r*Qe,Pe[3*De+1]=Te.g*Qe,Pe[3*De+2]=Te.b*Qe}b.setAttribute("color",new Wt(Pe,3)),b.clearGroups(),(te||W||le)&&b.applyMatrix4(new yt().makeRotationFromEuler(new on(te,W,le,"YXZ"))),b.translate(z,R,V),b.applyMatrix4(f),h.get(y).push(b)}function C(y,b,w,z,R,V,te,W,le=0,xe=0,ve=0,pe=0,Ne=0){let J=!t&&le>=.008&&z<3.5&&y!==v?new ol(V,te,W,1,le):new Xt(V,te,W,1,Ne?Math.max(2,Math.ceil(te*3)):1,1);Y(y,J,b,w,z,R,pe,ve,xe,Ne)}function ne(y,b,w,z,R,V,te,W,le=0,xe=0,ve=12){Y(y,new pn(V,te,W,t?Math.max(4,Math.round(ve*.62)):ve),b,w,z,R,le,0,xe)}function $(y,b,w,z,R,V=.009,te=0,W=I){Y(W,new kn(R,V,t?3:5,t?10:14),y,b,w,z,0,te)}function fe(y,b,w,z,R,V){Y(y,t?new zn(V,0):new ei(V,6,4),b,w,z,R)}function de(y,b,w,z,R,V,te,W,le,xe,ve=0){let pe=[],Ne=[],J=[],Te=(Qe,mt,Nt,xt)=>[w+Qe*Math.cos(mt),xt||z+Qe*Math.sin(mt),R+Nt*xe/2];function Pe(Qe,mt,Nt,xt,rn){let Gt=pe.length/3;for(let Ft of[Qe,mt,Nt,xt])pe.push(...Ft),Ne.push((rn===0?Ft[0]:Ft[2])/(y.unit||1),(rn===1?V*Math.atan2(Ft[1]-z,Ft[0]-w):Ft[1])/(y.unit||1));J.push(Gt,Gt+1,Gt+2,Gt,Gt+2,Gt+3)}let Le=Te(V,W,1),Ce=Te(te,W,1,ve),ge=Te(te,le,1,ve),Be=Te(V,le,1),De=Te(V,W,-1),We=Te(te,W,-1,ve),Ve=Te(te,le,-1,ve),rt=Te(V,le,-1);Pe(Le,Ce,ge,Be,0),Pe(De,rt,Ve,We,0),Pe(Le,Be,rt,De,1),Pe(Ce,We,Ve,ge,1),ve||(Pe(Le,De,We,Ce,2),Pe(Be,ge,Ve,rt,2));let ct=new ft;ct.setAttribute("position",new a(pe,3)),ct.setAttribute("uv",new a(Ne,2)),ct.setIndex(J),ct.computeVertexNormals(),Y(y,ct,b,0,0,0,0,0,0,0,!0)}function we(y,b,w){C(I,L,y,b+.26,w+.03,.11,.47,.08,.015),C(I,B,y,b+.44,w+.29,.038,.04,.59),$(L,y,b+.298,w+.21,.126,.014,r),$(L,y,b+.37,w+.51,.06,.012,r);let z=w+.51;ne(I,L,y,b+.24,z,.04,.21,.155,0,0,4),ne(E,16178082,y,b,z,.166,.115,.34,0,0,4);for(let[R,V]of[[-1,0],[1,0],[0,-1],[0,1]])C(I,L,y+.141*R,b,z+.141*V,.021,.36,.021,0,-R*.15,0,V*.15);ne(I,B,y,b-.2,z,.14,.055,.08,0,0,4),fe(U,L,y,b-.261,z,.04)}function X(){u(0,-9,0);let y=2.5,b=2.12,w=5.33,z=41;for(let R=0;R<z;R++){let V=n*R/z,te=n*(R+1)/z;de(M,16777215,0,b,0,y,y,V,te,1.06,w);let W=R===20,le=W?.51:.35;de(d,W?16774367:new qe(15390133).multiplyScalar(.85+l()*.31),0,b,0,W?y-.105:y-.036,y+le,V+.001,te-.001,1.22+l()*.022+(W?.12:0))}for(let R of s){let V=R===1?4.85:3.65,te=V-y;C(M,16777215,R*(y+te/2),(w-.08)/2,0,te,w+.08,1.06,0,0,0,0,.77);for(let W=0;W<8;W++)C(d,new qe(K).multiplyScalar(.76+l()*.3),R*(y+.153),.132+W*.259,0,.38,.258,1.221+l()*.01,.011);for(let[W,le,xe,ve]of[[.09,.56,1.4,.22],[.25,.46,1.31,.1],[1.925,.456,1.28,.076],[2.025,.565,1.39,.14],[2.116,.6,1.43,.048]])C(d,K,R*(y+.16),W,0,le,ve,xe,.009)}for(let[R,V,te]of[[5.25,1.17,.076],[5.345,1.3,.12],[5.45,1.43,.12]])C(d,15259065,.6,R,0,8.65,te,V,.016);for(let R=0;R<49;R++)C(d,15698527,-3.62+R*.176,5.56,0,.175,.136,1.57,.024,0,0,(l()-.5)*.028);for(let R of s)we(R*3.155,2.76,.535),$(B,0,4.756,R*.715,.07,.014)}function ue(y,b,w,z){let R=z,V=l(),te=V>.6?12214330:9586217;ne(d,15895642,y,b+.42*R,w,.41*R,.257*R,.84*R,0,0,20),ne(d,16758134,y,b+.82*R,w,.46*R,.454*R,.195*R,0,0,20),ne(g,B,y,b+.92*R,w,.404*R,.402*R,.012*R),ne(d,14914679,y,b+.065*R,w,.28*R,.291*R,.094*R);for(let W=0;W<(t?20:39);W++){let le=W*2.399,xe=.08+l()*.51,ve=-.13+l()*.61,pe=Math.cos(le),Ne=Math.sin(le),J=y+pe*xe*R,Te=w+Ne*xe*R,Pe=b+R*(.98+ve),Le=new zn(1);if(Le.scale(.144*R,.036*R,.286*R),Y(g,Le,[6121769,2636825,7767098,4214045][W%4],J,Pe,Te,-.54+ve*.52,r-le,l()*1.45),W<39){let Ce=new o(y,b+.9*R,w),ge=new o(J,Pe,Te),Be=Ce.clone().lerp(ge,.5),De=new pn(.009*R,.018*R,ge.distanceTo(Ce),3,1,!0);De.applyQuaternion(new fn().setFromUnitVectors(new o(0,1,0),ge.clone().sub(Ce).normalize())),Y(g,De,4740387,Be.x,Be.y,Be.z)}}for(let W=0;W<7;W++){let le=W*2.4,xe=.1+l()*.34,ve=y+Math.cos(le)*xe*R,pe=w+Math.sin(le)*xe*R,Ne=b+R*(1.23+l()*.43);ne(g,4280613,ve,(Ne+b+.877*R)/2,pe,.008*R,.01*R,Ne-b-.877*R,0,0,4);for(let J=0;J<(t?7:14);J++){let Te=J*2.4,Pe=new zn(1);Pe.scale(.062*R,.021*R,.049*R),Y(g,Pe,[10688787,14496803,8984085,16273986][J%4],ve+R*.063*Math.cos(Te),Ne+.007*R*J,pe+R*.063*Math.sin(Te),-.52+l(),Te,l()*1.58)}}}function ae(y,b,w){let V=w===0?10649433:w===1?7618339:7837338;C(I,B,y,2.28/2,.016,2*b+.159,2.28,.043);for(let te=0;te<21;te++){let W=te*n/21,le=(te+1)*n/21;de(H,2630173,y,2.28,.043,.001,b+.016,W,le,.039),de(d,te===10?16771795:new qe(15654599).multiplyScalar(.82+l()*.26),y,2.28,.058,te===10?b-.052:b,b+(te===10?.289:.196),W+.002,le-.002,te===10?.284:.194)}for(let te=1;te<8;te++){let W=te*n/8;C(I,5195064,y+Math.cos(W)*b*.5,2.28+Math.sin(W)*b*.5,.092,b,.025,.034,0,W)}for(let te of s){let W=y+te*b*.5;C(v,V,W,2.28*.5,.058,b-.023,2.28-.04,.055);for(let le=0;le<3;le++){let xe=.414+.716*le;C(v,V,W,xe,.092,b-.19,.585,.051,.016);for(let ve of s)C(v,13807754,W+ve*(b*.5-.121),xe,.123,.024,.524,.021),C(v,10053959,W,xe+ve*.26,.123,b-.223,.026,.021);for(let ve of s)fe(U,k,W+te*.39*b,xe+ve*.245,.105,.015)}C(v,V,W+.45*te*b,1.13,.096,.071,2.22,.052),C(v,V,W-.45*te*b,1.13,.096,.067,2.22,.052),fe(U,k,y+te*.17,1.26,.147,.041),$(k,y+te*.17,1.2,.153,.064,.011,0,U);for(let le=0;le<8;le++)C(d,new qe(15654599).multiplyScalar(.81+l()*.33),y+te*(b+.102),2.28*(le+.5)/8,.063,.224,2.28/8-.003,.203,.007);C(d,K,y+te*(b+.104),2.28-.04,.085,.316,.107,.282,.008)}C(I,4667952,y,2.28-.035,.094,2*b+.071,.098,.122),C(d,K,y,.057,.206,2*b+.45,.13,.47,.018),C(d,12036757,y,.019,.49,2*b+.58,.061,.24,.009)}function Q(y,b,w){C(d,11969936,y,b-.107,.42,w,.185,1.004,.015),C(d,K,y,b-.031,.437,w+.073,.061,1.04,.009);for(let R of s){let V=y+R*(w/2-.18);C(d,14667700,V,b-.315,.301,.175,.259,.75,.018),C(d,13809554,V,b-.468,.16,.194,.19,.41,.02),$(B,V,b-.411,.483,.196,.022,r)}for(let R of[.093,.785,.89]){C(I,B,y,b+R,.886,w-.14,.032,.032);for(let V of s)C(I,B,y+V*(w/2-.08),b+R,.443,.032,.032,.919)}let z=Math.round((w-.16)/.135);for(let R=0;R<=z;R++){let V=y+(R/z-.5)*(w-.16);ne(I,B,V,b+.427,.886,.013,.013,.873,0,0,6),!t&&R%2===0&&(fe(I,L,V,b+.53,.886,.037),R<z&&$(L,V+.065,b+.317,.886,.059,.008))}for(let R of s)for(let V=1;V<7;V++)C(I,B,y+R*(w/2-.08),b+.449,.886-V*.131,.021,.866,.021);for(let R of s)fe(U,k,y+R*(w*.5-.08),b+.927,.886,.044)}function G(y,b,w,z,R,V,te=!1){let W=R===0,le=R===2,xe=w*.5,ve=b+z*.5;C(I,1446934,y,ve,.007,w+.034,z+.038,.039),C(H,[3226428,3552044,2170137,3487544][Math.floor(4*l())],y,ve,.031,w-.117,z-.12,.038);for(let pe of s)C(d,15128771,y+pe*(xe+.046),ve,.054,.13,z+.098,.197,.006),C(v,12165514,y+pe*(xe-.063),ve,.069,.095,z,.075),C(v,10519399,y,ve+pe*(z/2-.042),.07,w,.067,.07);C(v,12624254,y,ve,.079,.061,z,.062);for(let pe=1;pe<(le?5:3);pe++)C(v,12231815,y,b+z*pe/(le?5:3),.071,w,.031,.044);if(C(d,K,y,b+z+.066,.099,w+.356,.164,.254,.01),C(d,15324860,y,b+z+.168,.121,w+.457,.076,.31,.005),C(d,16181198,y,b-.066,.115,w+.419,.134,.418,.012),W){for(let pe=1;pe<8;pe++)ne(I,L,y+(pe-4)*w/8,ve,.124,.013,.013,z,0,0,6);for(let pe of s)C(I,B,y,ve+pe*z*.29,.135,w,.034,.037)}else{let pe=l()<.19&&!le;for(let Ne of s){let J=y+Ne*(pe?xe*.5:1.5*xe+.075),Te=pe?.139:.188,Pe=new qe(V).multiplyScalar(.74+l()*.3);C(S,Pe,J,ve,Te,xe-.01,z,.06);for(let Ce of s)C(S,V,J+Ce*(xe/2-.04),ve,Te+.04,.073,z,.045),C(S,V,J,ve+Ce*(z/2-.044),Te+.04,xe,.086,.044),C(I,B,J+(pe?1:-1)*Ne*xe*.33,ve+Ce*z*.399,Te+.056,.148,.033,.049);C(S,V,J,ve,Te+.041,xe-.04,.062,.042);let Le=Math.round(z/.081);if(!t)for(let Ce=2;Ce<Le-1;Ce++)C(S,Pe,J,b+Ce*z/Le,Te+.045,xe-.131,.061,.038,0,0,0,.41)}}le&&Q(y,b,1.993),te&&ue(y-.21,b+.008,le?.61:.203,le?.358:.241)}function P(y,b,w,z){let R=(y+b)/2,V=b-y;for(let[le,xe,ve]of[[-.52,.132,.101],[-.36,.221,.223],[-.247,.293,.065],[-.179,.391,.117],[-.093,.522,.07]])C(d,13414027,R,w+le,xe*.38,V+.031,ve,xe);for(let le=y+.15;le<b-.1;le+=.34)C(d,15848353,le,w-.36,.162,.154,.187,.22);let te=.308,W=Math.tan(te)*(z/4+.31);for(let le of s){let xe=t?6:12;for(let ve=0;ve<xe;ve++){let pe=(ve+.5)*z/xe,Ne=(Math.min(pe,z-pe)+.46)*Math.tan(te);C(M,13346692,R+le*(V*.5-.128),w+Ne*.5-.084,-pe,.244,Ne+.148,z/xe+.006)}}if(C(D,16777215,R,w+W,-z/4+.316,V+.03,.108,(z/2+.68)/Math.cos(te),0,0,0,te),C(D,16046796,R,w+W,-3*z/4-.316,V+.03,.108,(z/2+.68)/Math.cos(te),0,0,0,-te),ne(g,10835762,R,w+2*W+.03,-z/2,.129,.129,V+.2,0,r),!t)for(let le=y+.074;le<b-.02;le+=.177){let xe=new pn(.084,.076,.68,7,1,!0,r,n);Y(g,xe,new qe(12348231).multiplyScalar(.71+l()*.33),le,w+.13,.406,r+te,0,0)}C(M,16773091,R+V*.31,w+1.31,-1.77,.681,2.05,.727);for(let le of s)C(M,16772831,R+V*.31,w+2.52,-1.77+le*.256,.58,.462,.152);C(d,16763803,R+V*.31,w+2.757,-1.77,.828,.162,.862,.02),C(D,13597011,R+V*.31,w+2.89,-1.77,.899,.139,.945,.011)}function ee(y,b,w,z,R,V,te,W,le=6){let xe=b-y,ve=(b+y)/2;C(z,R,ve,w/2-.135,-le/2-.04,xe,w+.27,le+.066,0,0,0,0,1.79);let pe=[[W,1.27,(V===0?1.01:.86)+.195,1.27,.2],[W,2.425,1.027,.45,.12],[b-.174,w*.5,.068,w*.5,.24],[ve,w-.36,xe/2,.199,.27]];for(let Ve=0;Ve<(w>9?2:1);Ve++)pe.push([ve,3.713+Ve*3.248,xe/2,.105,.16]);let Ne=V===1?.765:1.031;C(T,V===1?16573382:12891550,ve,Ne/2-.071,.003,xe-.007,Ne+.142,.012,0,0,0,0,.678),C(d,12365465,ve,Ne,.021,xe,.072,.021);for(let Ve of s){let rt=ve+Ve*(xe/2-.175),ct=(w-.47)/19;for(let Qe=0;Qe<19;Qe++){let mt=Qe%2?.421:.315;C(d,new qe(V?16768705:15784128).multiplyScalar(.77+l()*.24),rt-(Qe%2?Ve*.047:0),ct*(Qe+.5),.045,mt,ct-.009,.125,.007)}}for(let Ve=0;Ve<(w>9?2:1);Ve++){let rt=3.713+Ve*3.248;C(d,15190948,ve,rt,.059,xe,.176,.139),C(d,16772560,ve,rt-.091,.079,xe,.056,.174);let ct=xe>7.1?3:2,Qe=xe/ct;for(let mt=0;mt<ct;mt++){let Nt=y+Qe*(mt+.5),xt=Ve===0&&mt===(W>=ve?ct-1:0);pe.push([Nt,rt+1.42,1.106,.993,.207],[Nt,rt+(xt?.118:.65),xt?1:.728,.08,xt?.73:.29],[Nt,rt+2.54,.72,.107,.24]),G(Nt,rt+(xt?.24:.752),xt?1.106:1.005,xt?2.257:1.617,xt?2:1,te,xt||l()<.19)}}ae(W,V===0?1.008:.858,V);let J=W-y>b-W?y+.481:W+1.273,Te=W-y>b-W?W-1.27:b-.477,Pe=Te-J>4.5?2:1;for(let Ve=0;Ve<Pe;Ve++){let rt=J+(Te-J)*(Ve+.5)/Pe;pe.push([rt,1.94,.657,.828,.225],[rt,1.025,.709,.079,.32],[rt,2.819,.745,.107,.25]),G(rt,1.135,1.047,1.588,0,te,V===1)}let Le=W<ve?1:-1;we(W+Le*1.314,2.438,.173),V!==2&&ue(W+Le*1.445,.005,.432,.473);let Ce=new yn(xe,w,Math.ceil(xe*(t?2.5:5)),Math.ceil(w*(t?2.5:5))),ge=Ce.attributes.position,Be=new Float32Array(ge.count*3),De=new qe(R);for(let Ve=0;Ve<ge.count;Ve++){let rt=ge.getX(Ve)+ve,ct=ge.getY(Ve)+w*.5,Qe=1-.44*Math.exp(-Math.min(b-rt,rt-y)*1.7)-.19*Math.exp(-ct*2.2);for(let mt=0;mt<pe.length;mt++){let[Nt,xt,rn,Gt,Ft]=pe[mt],$t=Math.max(0,Math.abs(Nt-rt)-rn),Yn=Math.max(0,Math.abs(xt-ct)-Gt);$t>Ft*2.2||Yn>Ft*3||(Qe*=1-.52*Math.exp(-Math.sqrt($t*$t+Yn*Yn)*1.92/Ft))}Qe*=.952+.045*Math.sin(rt*3.143+ct*2.93)+.032*Math.sin(rt*22.29+Math.cos(ct*.8)),Qe*=1-.126*Math.cos(rt*1.55+ct*.65)-.097*Math.cos(1.81*rt+.67),Be.set([De.r*Qe,De.g*Qe,De.b*Qe],Ve*3),Ce.attributes.uv.setXY(Ve,rt/z.unit,ct/z.unit)}Ce.setAttribute("color",new Wt(Be,3)),Ce.translate(ve,w*.5,-.001).applyMatrix4(f),h.get(z).push(Ce),P(y,b,w,le);let We=b-.174;ne(I,5324075,We,w/2-.344,.202,.052,.068,w-.58),ne(I,3615266,We,.631,.202,.079,.082,1.296);for(let Ve=.23;Ve<w-.25;Ve+=1.74)ne(I,3616037,We,Ve,.202,.084,.086,.063)}u(-3.55,0,r),ee(-9,-2.104,7.243,x,16564862,1,12705489,-6.983),ee(-2.096,5.626,10.655,M,16773866,0,12165492,.017),ee(5.631,12.148,7.574,x,16772302,2,10331317,7.317),u(3.55,0,-r),ee(0,9,10.11,x,16766873,1,8949106,2.031),u(3.55,0,-r),C(M,16772309,-6,.21,-.212,12,.993,.424,0,0,0,0,.53),C(d,11640452,-6,.687,-.212,12,.062,.463);for(let y=0;y<27;y++)C(d,new qe(16179900).multiplyScalar(.84+l()*.21),-12*(y+.5)/27,.78,-.211,12/27-.006,.138,.531,.012,(l()-.5)*.022,0,(l()-.5)*.032);for(let y of[-.358,-4.36,-8.48,-11.749])C(M,15847854,y,.398,-.226,.485,1.081,.501,0,0,0,0,.367),C(d,15850423,y,.987,-.226,.595,.121,.603,.009);ue(-.386,1.049,-.205,.464),ue(-4.357,1.049,-.198,.448),X();function j(y,b,w,z,R,V,te){t&&(te=Math.ceil(te*.44));let W=[],le=[],xe=[],ve=[],pe=[];for(let Te=0;Te<te;Te++){let Pe=l(),Le=y+Pe*R,Ce=V*(.37+.63*l())*(.22+.78*Math.cos(Pe*1.47)),ge=Le,Be=b,De=w;for(let We=0;We<Ce/.061;We++){let Ve=We*.062/Ne(),rt=ge+.046*(l()-.52)+.032*Math.sin(Pe*2.16+Ve*4.1),ct=Be-.057,Qe=w+z*(-(b>4?Math.min(.229,(b-Be)*.541):0)+.025+.024*Math.sin(1.7+Te*4+We*.27)),mt=new o(ge,Be,De),Nt=new o(rt,ct,Qe),xt=mt.clone().lerp(Nt,.5),rn=new pn(.004,.007,Nt.distanceTo(mt)*1.3,3,1,!0);rn.applyQuaternion(new fn().setFromUnitVectors(new o(0,1,0),Nt.clone().sub(mt).normalize())),Y(g,rn,4666400,xt.x,xt.y,xt.z),ge=rt,Be=ct,De=Qe;for(let Gt=0;Gt<(t?2:4);Gt++){let Ft=.037+l()*.064,$t=l()*5.9,Yn=ge+Math.cos($t)*Ft,mi=Be+Math.sin($t)*Ft,Ir=De+z*l()*.071,be=l()*1.3-.78,ze=pe.length?W.length/3:0,je=new o(Math.cos($t)*.52,Math.sin(be),Math.cos(be)*z).normalize(),ht=new qe([4215330,5856547,3097881,5794087,4609831][Math.floor(l()*5)]).multiplyScalar(.34+l()*.73),wt=0;for(let[N,he,Me]of[[-.53,0,0],[0,-.62,0],[1.15,0,.299],[0,.65,0],[0,0,.51]]){W.push(Yn+Ft*(Math.cos($t)*N-Math.sin($t)*he),mi+Ft*(Math.sin($t)*N+Math.cos($t)*he),Ir+z*Ft*(Me+he*be)),le.push(je.x,je.y,je.z),xe.push(N,he);let Se=[.56,.81,1.11,.92,1.15][wt++];ve.push(ht.r*Se,ht.g*Se,ht.b*Se)}for(let N=0;N<4;N++)pe.push(ze+N,ze+(N+1)%4,ze+4,ze+N,ze+4,ze+(N+1)%4)}}}function Ne(){return .89+.16*l()}let J=new ft;J.setAttribute("position",new a(W,3)),J.setAttribute("normal",new a(le,3)),J.setAttribute("uv",new a(xe,2)),J.setAttribute("color",new a(ve,3)),J.setIndex(pe),J.applyMatrix4(f),h.get(g).push(J)}j(4.63,5.59,.786,1,-2.46,3.687,18),j(4.61,5.59,-.787,-1,-2.14,3.005,15),u(3.55,0,-r),j(-6.22,.806,.076,1,1.31,.78,9),j(-10.83,.806,.076,1,1.19,.76,7);function ce(y,b,w){let z=.858*w,R=.31*w;for(let V=0;V<17;V++){let te=2*n*V/17,W=R*.362,le=new qe(12818286).multiplyScalar(.69+l()*.39);C(v,le,y+R*Math.sin(te),z*.277,b+R*Math.cos(te),W,z*.476,.041,0,0,te,.167),C(v,le,y+R*Math.sin(te),z*.748,b+R*Math.cos(te),W,z*.499,.041,0,0,te,-.167)}ne(v,8738868,y,z*.5,b,R*.912,R*.92,z*.939,0,0,17);for(let[V,te]of[[.097,.936],[.385,1.067],[.665,1.047],[.922,.925]]){let W=new pn(R*te+.026,R*te+.026,z*.061,17,1,!0);Y(I,W,4668466,y,z*V,b)}}u(-3.55,0,r),ce(3.926,.467,.903),ce(4.681,.453,1.064);for(let y=0;y<2;y++){let b=3.021-y*.19,w=.088+l()*.105;C(v,13803887,b,.452,.243,.201,.979,.047,0,w,.077,-.221)}let _e=3.192,oe=.52,A=.565;$(7557430,_e,oe,A,.483,.041),$(3288362,_e,oe,A,.518,.017),ne(v,10844238,_e,oe,A,.113,.128,.228,r),ne(I,L,_e,oe,A+.137,.065,.086,.057,r);for(let y=0;y<8;y++)C(v,13280114,_e,oe,A,.953,.038,.042,0,n*y/8);function Z(y,b){u(y,b,0),C(M,16772576,0,5.46,0,3.786,17.06,3.786,0,0,0,0,1.6);for(let w of s)for(let z of s)C(d,16771267,w*1.706,9.42,z*1.706,.474,9.27,.474),C(M,14988946,w*1.426,15.399,z*1.426,.835,3.045,.835),C(d,K,w*1.426,15.8,z*1.426,.959,.202,.959);for(let[w,z,R]of[[10.47,3.998,.197],[13.44,4.116,.221],[13.623,4.27,.162],[13.85,4.002,.349],[17.08,3.99,.201],[17.31,4.267,.295],[17.52,4.46,.127]])C(d,16769459,0,w,0,z,R,z);for(let w=0;w<4;w++){u(y,b,w*r),ne(d,16771782,0,11.96,1.937,1.053,1.053,.136,r,0,36),ne(g,14667690,0,11.96,2.012,.916,.916,.056,r,0,36);for(let z=0;z<12;z++){let R=n*z/6;C(I,B,.811*Math.cos(R),11.96+.811*Math.sin(R),2.064,.134,.051,.053,0,R)}for(let[z,R]of[[2.277,.707],[-.375,.544]])C(I,B,R*.5*Math.cos(z),11.96+R*.5*Math.sin(z),2.075,R,.064,.065,0,z);for(let z=0;z<15;z++){let R=n*z/15,V=n*(z+1)/15;de(M,15121056,0,15.901,1.575,1.008,1.008,R,V,.534,17.055),de(d,16244140,0,15.901,1.575,.971,1.16,R+.002,V-.002,.654)}for(let z of s)C(d,16769203,z*1.337,15.026,1.822,.198,1.689,.221)}C(v,4403231,0,16.473,0,2.803,.221,.218),ne(U,6968370,0,15.931,0,.313,.483,1.077),ne(U,8478790,0,15.332,0,.47,.681,.246),ne(I,B,0,14.978,0,.077,.118,.476);for(let[w,z,R,V]of[[17.874,2.285,3.07,.607],[19.759,.372,2.285,3.164],[21.46,.18,.399,.24]]){let te=new pn(z,R,V,4);te.rotateY(.7854),Y(g,te,5727315,0,w,0)}fe(U,k,0,21.656,0,.199),C(I,B,0,22.161,0,.062,1.072,.062),C(I,B,0,22.391,0,.677,.052,.064,0,0,r)}function ie(y,b,w,z=1,R=1.538,V=!1){let te=[9878701,9336929,8627093,11775910][Math.floor(l()*4)];C(d,14866348,y,b,w+.032,z+.243,R+.229,.114),C(H,2498068,y,b,w+.093,z,R,.085),C(d,16771008,y,b-R*.5-.078,w+.128,z+.346,.137,.315),C(d,16701630,y,b+R*.5+.074,w+.105,z+.239,.118,.253);for(let W of s)C(v,8939858,y,b+R*.171*W,w+.154,z,.041,.042),C(S,te,y+z*(V?.25:.787)*W,b,w+.193,z*.469,R,.081);C(v,9528137,y,b,w+.155,.043,R,.045)}let re=[[-6.559,-12.159,7.574],[6.562,-.012,10.11]];for(let[y,b,w]of re){u(y,b,n);let z=[-3.015,w-.116,0,3.015,w-.116,0,0,w+1.063,0],R=new ft;R.setAttribute("position",new a(z,3)),R.setAttribute("uv",new a([0,0,1.71,0,.852,.343],2)),R.setIndex([0,1,2]),R.computeVertexNormals(),Y(x,R,y<0?16772302:16766873,0,0,0,0,0,0,0,!0);for(let V=0;V<(y>0?3:2);V++){let te=w-1.892-V*3.041;for(let W of s)ie(W*1.287,te,0,.951,1.606,V===0&&W===-1);C(d,14796194,0,te-1.188,.045,6.017,.168,.164)}ie(0,w-.072,0,.508,.611,!0);for(let V of s)C(d,13874586,V*2.788,w*.5,.034,.327,w,.144),C(d,K,1.536*V,w+.522,.033,3.435,.134,.211,0,-V*.306);C(T,13284771,0,-.109,.019,6.009,1.505,.066),C(M,13283973,0,-2.186,-3,6,4.386,6)}Z(-7.39,4.121);function q(y,b,w,z,R,V=!1,te=!1){u(y,-b,w),C(T,14797228,0,.31,.025,z-.03,.79,.062,0,0,0,0,.476),C(d,14271914,0,.715,.044,z,.078,.124);let W=Math.max(1,Math.floor(R/3.07)),le=Math.max(1,Math.floor(z/2.55));for(let xe=0;xe<W;xe++){let ve=R-1.78-3.05*xe;if(ve<1.14)break;for(let pe=0;pe<le;pe++){let Ne=z*((pe+.5)/le-.5);ie(Ne,ve,.01,.85,1.26,l()>.5)}xe===0&&!te&&C(d,15519391,0,ve-.934,.049,z,.121,.146)}if(V&&ie(0,R-.056,.022,.51,.68,!0),!te){for(let xe of s)C(d,14337444,(z/2-.126)*xe,R*.5,.021,.238,R,.098,0,0,0,0,1.4);C(d,15847322,0,R-.2,.07,z+.036,.223,.176)}}for(let[y,b,w]of[[-5.552,6.896,7.243],[1.765,7.718,10.655],[8.889,6.515,7.574]])q(-9.63,y,-r,b,w);q(9.63,-4.5,r,9,10.11),q(-6.55,-9.022,0,6,7.243,!0),q(6.55,-9.022,0,6,10.11,!0),F();function Re(y,b,w,z){u(y,b,w),C(I,B,0,3.18,.043,.104,.68,.081),C(I,L,0,3.36,.639,.049,.049,1.309),$(L,0,3.19,.249,.156,.017,r),fe(U,k,0,3.36,1.301,.048);let R=2.874,V=.817;for(let te of s)C(I,B,0,3.237,V+.284*te,.023,.315,.02);C(v,4664094,0,R,V,.082,.543,.814);for(let te of s)C(U,15187056,0,R+.24*te,V,.091,.016,.744),C(U,15187056,0,R,V+.362*te,.091,.473,.016);for(let te of s){let W=function(le,xe,ve,pe,Ne=0,J=15716505){C(g,J,te*.053,R+xe,V+le*te,.019,pe,ve,0,0,0,te*Ne)};if(z===0)for(let le of s){W(.119*le,0,.219,.303,-.163*le);for(let xe=-2;xe<=2;xe++)W(.119*le,xe*.05,.146,.009,-.163*le,8873794)}else if(z===1){W(0,-.028,.343,.128),W(0,.047,.445,.029),W(0,.09,.296,.032),W(0,.128,.056,.052);for(let le of s)W(.129*le,-.136,.036,.104,.369*le)}else if(z===2)W(0,-.096,.465,.058),W(-.135,-.014,.083,.126,.211),W(.126,.035,.123,.241,.59),W(.006,.01,.154,.059);else{W(.004,.003,.194,.223),W(.127,-.147,.302,.021);for(let le of s)W(0,le*.142,.318,.04);for(let le=-1;le<=1;le++)W(0,.049*le,.254,.016,-.21,10184531)}}}for(let y of io){let b=y.nx;Re(y.x,-y.d,b*r,y.room)}u(-10,0,r),ee(-20.85,-12.35,7.11,x,15846301,2,8888973,-16.3,5.45),u(10,0,-r),ee(12.68,20.6,9.96,M,15914171,1,12232562,17.5,5.45),q(-15.54,-16.6,-r,8.5,7.11),q(15.54,-16.64,r,7.92,9.96);for(let[y,b,w,z]of[[-12.74,-20.87,-12.33,7.11],[12.74,-20.62,-12.66,9.96]])q(y,b,0,5.47,z,!0),q(y,w,n,5.47,z,!0);function ye(y,b,w){for(let te of s){let W=y+te*(b*.5-.08);C(v,9067580,W,2.694,1.61*.5,.064,.064,1.85,0,0,0,.366),C(v,8475188,W,2.319,.754,.065,.09,1.521,0,0,0,-.084)}C(v,6637106,y,2.382,1.61,b+.155,.081,.078);for(let te=0;te<11;te++){let W=te%2?14929831:w,le=b/11,xe=y+(te+.5-11*.5)*le;C(g,W,xe,2.787,.83,le+.001,.029,1.785,0,0,0,.386),C(g,W,xe,2.346,1.61+.06,le+.001,.236+.015*Math.sin(te),.03,0,0,0,.09)}}function Ae(y,b,w,z){for(let R=0;R<3;R++)C(v,10713166,y,z-.026,b+.191*(R-1),w,.061,.186);for(let R of s){C(v,8409651,y,z-.125,b+.264*R,w,.154,.045);for(let V of s)C(v,7951160,y+V*(w*.5-.09),z*.5,b+.218*R,.072,z,.069)}}u(-10,0,r),ye(-14.01,2.449,8291425),Ae(-14,.572,1.67,.764);for(let y=0;y<8;y++)C(v,14592108,-13.95,.801+.071*Math.floor(y/2),.421+.221*(y%2),1.58-l()*.17,.069,.205,0,0,l()*.06);u(10,0,-r),ye(14.782,2.707,11816242),Ae(14.74,.6,2.191,.831);let Ee=[8863281,14200181,6783360,11099177,12488807,8142122,13282956,12498324,9266491];for(let y=0;y<Ee.length;y++){let b=13.81+.23*y,w=.684+.058*Math.sin(y);ne(g,Ee[y],b,.941,w,.121,.114,.689,r,0,12),ne(v,6440498,b,.941,w,.046,.046,.724,r,0,8),y%3===1&&C(g,Ee[y],b,.619,w+.365,.216,.773,.029)}F(),u(0,17,0);function Ie(){ne(d,11311750,0,.042,0,1.203,1.234,.1,0,0,20),ne(d,14007968,0,.136,0,1.063,1.103,.102,0,0,20),ne(I,1578772,0,.488,0,.68,.68,.626,0,0,24);for(let y=0;y<16;y++){let b=y*n/8,w=Math.sin(b),z=Math.cos(b);for(let[R,V,te,W,le,xe]of[[.25,.78,.332,.164,.27,12099202],[.55,.767,.302,.502,.16,13941146],[.81,.799,.327,.09,.227,14072471],[.936,.781,.341,.177,.287,15125414]])C(d,new qe(xe).multiplyScalar(.81+.23*l()),V*w,R,V*z,te,W,le,.012,0,b)}for(let y of s){let b=y*.813;C(I,L,b,1.741,0,.081,1.561,.088);for(let w of[1.052,1.153,2.198,2.418])C(I,6309426,b,w,0,.131,.064,.147);$(L,b*.745,2.267,0,.205,.022),$(B,b*.573,2.324,0,.117,.013),$(L,b*.911,2.637,0,.091,.014),fe(U,10910795,b,2.516,0,.071)}C(I,B,0,2.493,0,1.965,.067,.096),$(11635292,0,2.276,0,.175,.023),ne(I,6902081,0,2.276,0,.164,.164,.1,r,0,18),ne(U,k,0,2.276,0,.053,.053,.129,r),ne(v,13280375,-.176,1.68,0,.02,.019,1.192),ne(v,11372626,.176,1.865,0,.02,.019,.814),$(B,.176,1.246,0,.211,.013),ne(v,8738354,.176,1.058,0,.212,.153,.372,0,0,14),ne(I,B,.176,1.247,0,.214,.211,.035,0,0,14),ne(I,4996654,.176,.917,0,.178,.171,.035,0,0,14);for(let[y,b]of[[2.6,.106],[2.41,.044]])for(let w=0;w<48;w++){let z=w*n/24;C(d,15916730,y*Math.sin(z),-.009,y*Math.cos(z),.129*y,.034,b,0,0,z)}}Ie();function O(){u(0,24.53,n),C(M,15386284,0,4.191,-3.14,9.84,8.5,6.313,0,0,0,0,1.88);for(let R of s){for(let W of[2.288,4.501]){let le=R*W;C(d,14203289,le,4.237,.105,.514,8.318,.226,0,0,0,0,1.74),C(d,15782567,le,4.083,.237,.388,6.377,.072);for(let[xe,ve,pe,Ne]of[[.174,.734,.374,.36],[.575,.63,.485,.28],[.86,.771,.123,.451],[1.028,.633,.154,.329],[7.151,.624,.077,.339],[7.336,.718,.273,.415],[7.493,.88,.128,.549]])C(d,16179647,le,xe,.139,ve,pe,Ne,.009)}C(T,12755589,R*3.414,.496,.078,2.912,1.083,.107),C(d,15583389,R*3.414,1.067,.109,2.959,.084,.193);let V=R*3.395,te=4.663;C(H,2630182,V,te-.917,.092,.87,1.835,.043);for(let W=0;W<13;W++){let le=W*n/13,xe=le+n/13;de(H,2564642,V,te,.092,.002,.445,le,xe,.044),de(d,16768687,V,te,.14,.439,.597,le+.002,xe-.002,.195)}for(let W of s)C(d,15386790,V+W*.517,te-.914,.14,.15,1.845,.195);for(let W=-1;W<2;W++)C(I,L,V+W*.233,te-.77,.153,.024,2.107,.044);for(let W=0;W<5;W++)C(I,L,V,te-.338*W,.153,.917,.027,.044);C(d,16767660,V,te-1.91,.171,1.343,.155,.346),we(V,2.109,.128)}for(let R=0;R<3;R++)C(d,13743509,0,.061+R*.114,.499-R*.115,3.927-.24*R,.138,1.359-.278*R,.024);let y=new yt().copy(f);f.multiply(new yt().makeTranslation(0,.341,.234)),ae(0,1.008,0),f.copy(y);for(let R of s)C(d,16767664,1.401*R,1.981,.154,.248,3.46,.377),C(d,13282699,1.401*R,.568,.165,.431,.515,.481),C(d,K,1.401*R,3.61,.21,.522,.175,.56),C(d,16373943,.824*R,4.24,.337,1.886,.122,.448,.011,-R*.344);C(d,16768171,0,3.801,.187,3.637,.249,.695),C(d,K,0,3.959,.219,3.747,.088,.711);let b=5.96;ne(H,2629928,0,b,.108,1.02,1.02,.092,r,0,45);for(let R=0;R<24;R++){let V=R*n/12;de(d,R%2?16438179:16176803,0,b,.153,.935,1.251,V+.005,V+n/12-.005,.244),R%2===0&&C(d,15652526,.537*Math.cos(V),b+.537*Math.sin(V),.18,.855,.073,.076,0,V)}for(let R of[.248,.902,1.226])Y(d,new kn(R,.051,5,32),K,0,b,.279);for(let[R,V,te,W]of[[7.648,9.91,.196,.329],[7.968,9.944,.529,.245],[8.281,10.063,.124,.52],[8.437,10.31,.167,.694]])C(d,15322527,0,R,.131,V,te,W);for(let R=-16;R<=16;R++)C(d,K,R*.294,8.128,.318,.128,.161,.172);let w=.372,z=8.47+4.91*Math.tan(w);for(let R=-19;R<=19;R++){let V=(4.973-.252*Math.abs(R))*Math.tan(w);C(x,15185550,.252*R,8.412+V*.5,-3.135,.253,V+.094,6.299)}for(let R of s){let V=8.477+2.35*Math.tan(w);C(D,16700838,R*2.559,V,-3.055,5.583,.224,7.008,0,-R*w),C(d,16768683,R*2.559,V,.428,5.663,.228,.49,0,-R*w),C(d,K,R*2.559,V+.167,.455,5.715,.134,.664,0,-R*w)}$(15057554,0,9.185,.101,.341,.063,0,d),ne(d,15846037,0,9.185,.127,.299,.299,.122,r),C(I,L,0,z+.613,.189,.071,1.554,.082),C(I,L,0,z+.931,.19,.926,.08,.083);for(let R of s)q(R*4.958,-27.69,R*r,6.26,7.56);q(0,-30.86,0,9.81,8.54)}O(),u(0,24.55,n),ee(4.953,12.547,7.625,x,14196088,1,11384987,6.024,5.91),ye(10.41,3.52,9454635),Ae(10.399,.661,2.806,.823);for(let y=-1;y<=1;y++){let b=10.42+y*.866;for(let w of s)C(v,12292963,b,.936,.662+w*.293,.829,.159,.03),C(v,13081451,b+w*.394,.938,.662,.035,.157,.599);for(let w=0;w<26;w++){let z=t?new zn(.085):new li(.083),R=new qe([12271394,14060570,10461770][y+1]).multiplyScalar(.7+l()*.55);Y(g,z,R,b+(w%5-2)*.138+l()*.04,.993+l()*.061,.445+.106*Math.floor(w/5))}}q(-12.561,-27.54,-r,5.899,7.625,!0),q(-8.758,-30.54,0,7.561,7.625),u(0,26.98,n),C(M,15913145,-8.936,4.81,-1.806,7.91,9.787,3.63,0,0,0,0,.92),C(x,15120758,-8.936,6.798,.991,7.91,5.819,3.142),u(0,24.47,n),P(-12.913,-4.96,9.716,6.064),u(0,26.98,n);for(let y=0;y<3;y++){let b=-6.44-2.5*y;ie(b,5.31,2.584,.875,1.543),ie(b,7.934,2.584,.878,1.59,!0),ie(b,1.734,.029,.944,1.313,!0);for(let w=0;w<15;w++){let z=w*n/15,R=(w+1)*n/15;de(M,15781557,b,2.33,2.37,1.142,1.247,z,R,.423,3.997),de(d,16112827,b,2.33,2.37,1.089,1.273,z+.002,R-.002,.495)}}for(let y=0;y<4;y++){let b=-5.19-2.5*y;C(d,14927779,b,1.169,2.37,.339,2.391,.461,0,0,0,0,.725),C(d,15651242,b,.176,2.37,.522,.391,.564,.015),C(d,K,b,2.31,2.37,.516,.177,.569),C(v,6833714,b,3.757,1.11,.175,.277,2.233)}for(let y of[3.99,6.677])C(d,14729368,-8.935,y,2.636,7.992,.192,.213);we(-11.471,2.722,.029),q(8.937,-30.63,0,7.891,9.728),q(12.917,-28.713,r,3.542,9.73),F();for(let[y,[b,w,z,R,V,te]]of Wh.entries()){let W=(b+w)/2,le=(z+R)/2,xe=w-b,ve=R-z,pe=y===4||y===5||y===6,Ne=pe?n:W<0?r:-r,J=pe?xe:ve,Te=pe?ve:xe,Pe=[x,M,x,x,x,M],Le=[15707506,16772304,15128243,14723462,15781269,16044984];u(pe?W:W<0?w:b,pe?-R:-le,Ne),C(Pe[te],Le[te],0,V/2-.146,-Te*.5,J-.006,V+.292,Te,0,0,0,0,1.6),C(T,13807238,0,.339,.009,J,.911,.062,0,0,0,0,.475),C(d,15782057,0,.855,.053,J,.078,.113);for(let De of s)C(d,13545351,De*(J*.5-.133),V*.5,.044,.261,V,.125,0,0,0,0,.733);let Ce=y%2?1:-1,ge=-Ce*J*.223,Be=[9592896,7357752,6584690,7702393];C(I,2169622,ge,1.176,.071,1.476,2.349,.066);for(let De=0;De<8;De++)C(v,Be[(te+y)%4],ge-.588+.168*De,1.098,.119,.163,2.154,.052);for(let De of[.321,1.856])C(v,9528132,ge,De,.163,1.348,.149,.048);for(let De of s)C(d,14467484,ge+.788*De,1.154,.114,.176,2.299,.218);C(d,16243899,ge,2.372,.162,1.938,.202,.278),$(k,ge+.377,1.206,.183,.072,.015,0,U),ie(-ge,1.753,.012,.944,1.206,y%2===1);for(let De=V-1.644;De>3.267;De-=2.606){let We=Math.max(2,Math.floor(J/2.422));for(let Ve=0;Ve<We;Ve++)ie(J*((Ve+.5)/We-.5),De,0,.857,1.445,l()>.7)}for(let[De,We]of[[V-.341,.124],[V-.077,.387]])C(d,16767398,0,De,-Te/2,J+We,.197,Te+We);for(let De of s)C(D,16766649,0,V+.515,-Te*.5+De*(Te*.25+.14),J+.384,.176,Math.hypot(1.142,Te*.5+.351),0,0,0,De*Math.atan2(1.123,Te*.5+.344));for(let De=-6;De<=6;De++){let We=(6.84-Math.abs(De))*.155;C(Pe[te],Le[te],0,V+We*.5-.011,-Te*.5+De*Te/13,J-.07,We+.118,Te/13+.004)}C(M,16242865,-J*.297,V+.929,-Te*.652,.591,2.097,.563),C(D,16770510,-J*.297,V+2.013,-Te*.652,.788,.188,.717),pe?(q(W,z,0,xe,V,!1,!0),y!==6&&q(b,le,-r,ve,V,!0,!0),y!==5&&q(w,le,r,ve,V,!0,!0)):(q(W<0?b:w,le,-Ne,ve,V,!1,!0),[1,3,7].includes(y)||q(W,z,0,xe,V,!0,!0),[0,2,8].includes(y)||q(W,R,n,xe,V,!0,!0))}function _(y,b,w,z,R){u(y,b,w);let V=W=>R-.307*Math.sin(n*W)+.218*W;for(let W=0;W<12;W++){let le=z/12,xe=V((W+1)/12)-V(W/12);C(v,7623483,(W+.5)*le,.5*(V(W/12)+V((W+1)/12)),0,Math.hypot(le,xe)+.004,.016,.016,0,Math.atan2(xe,le))}let te=.38;for(;te<z-1.05;){let W=Math.min(z-te-.25,.49+l()*.893),le=.764+l()*.666,xe=l()*4,ve=new yn(W,le,14,7),pe=ve.attributes.position,Ne=[];for(let Le=0;Le<pe.count;Le++){let Ce=Le%15/14,ge=Math.floor(Le/15)/7,Be=te+Ce*W,De=.047*Math.cos(28*Ce+ge*1.04)+.026*Math.sin(17*Ce+ge),We=.97+1.36*De+.138*Math.sin(7*Ce+xe);ge>.82&&ge<.91&&(We*=.68),pe.setXYZ(Le,Be,V(Be/z)-le*ge-.05*Math.sin(n*Ce)+.033*ge*Math.cos(7*Ce+ge),.033*Math.sin(8*Ce)+ge*(De+.115*Math.sin(3*Ce+xe)+.152)),Ne.push(We,We,We)}ve.computeVertexNormals();let J=ve.clone(),Te=J.index.array;for(let Le=0;Le<Te.length;Le+=3)[Te[Le],Te[Le+1]]=[Te[Le+1],Te[Le]];J.computeVertexNormals();let Pe=[15853517,14468001,10729133,12621691,14209977,15852744][Math.floor(l()*6)];for(let Le of[ve,J]){Y(g,Le,Pe,0,0,0);let Ce=Le.attributes.color.array;for(let ge=0;ge<Ce.length;ge++)Ce[ge]*=Ne[ge]}for(let Le of[te+.069,te+W-.069])C(v,14923907,Le,V(Le/z),.01,.033,.117,.039);te+=W+.129+l()*.143}}_(-13.32,2.49,0,3.865,5.68),_(-13.76,12.541,r,4.511,5.147),_(14.91,8.722,-r,4.12,5.437),u(-10,0,r),j(-14.52,3.917,.878,1,1.56,1.162,9),u(10,0,-r),j(19.76,3.904,.879,1,-1.194,1.412,10),u(0,26.98,n);for(let y=0;y<3;y++)ue(-6.489-y*2.5,4.552,2.79,.299);u(0,24.55,n),j(5.594,3.919,.872,1,1.45,1.574,9),u(-19.94,16.482,0);for(let y=0;y<6;y++)C(v,11765588,.762,.612,.129*(y-2.5),1.931,.074,.123);for(let y of s){for(let b=0;b<4;b++)C(v,10843205,.765,.709+.124*b,y*(.38+.026*b),1.982,.114,.04,0,0,0,y*.164),C(v,11239504,.764+.958*y,.707+.124*b,0,.052,.118,.816+b*.048);for(let b of s)C(v,7492408,.767+.747*b,.871,y*.449,.072,.625,.054,0,0,0,y*.155);C(v,8675400,1.595,.452,y*.256,3.139,.066,.068,0,-.275),$(8148789,.478,.483,y*.599,.46,.036),$(2760986,.478,.483,y*.599,.486,.012);for(let b=0;b<6;b++)C(v,13083508,.478,.483,y*.599,.882,.039,.039,0,n*b/6)}ne(v,8803378,.478,.483,0,.093,.098,1.341,r),ce(.254,-1.098,.912),F();function F(){for(let[y,b]of h){if(!b.length)continue;let w=di(b,!1);if(!w)throw Error("Errore nella costruzione del borgo");let z=new ut(w,y);z.receiveShadow=!0,z.castShadow=!t||![g,H,U,E].includes(y),z.name="Borgo \xB7 "+(y.map?.name||"Recanati"),i.add(z);for(let R of b)R.dispose();b.length=0}}}var{sin:vt,cos:Ci,abs:pi,pow:hv,PI:Nc,max:ls,min:Fc,hypot:qh}=Math,al=Nc*2,L1=i=>ls(0,Fc(1,i)),bt=(i,e,t)=>{let n=L1((t-i)/(e-i));return n*n*(3-2*n)},Bc=87524,it=()=>(Bc=Math.imul(1664525,Bc)+1013904223>>>0)/4294967296,Hn=i=>bt(12,20,i)*(1-bt(37,47,i))*(2.34*vt((i-14)*.227)+.52*vt((i-16)*.38)),cs=i=>3.35*bt(12,46,i)+bt(13,19,i)*(1-bt(38,45,i))*.18*vt(i*.42);function Zi(i,e){let t=pi(i-Hn(e)),n=bt(11.95,21,e),r=bt(26,42,pi(i))+bt(31,43,-e),s=.083*vt(.71*i+.25*e)+.085*Ci(.56*e-.24*i)+.39*vt(.236*i+.173*e)+.035*vt(1.1*i+.71*e)*vt(.6*e-.56*i),o=.66*vt(.14*i+.058*e)+.41*Ci(.12*e-.096*i),a=bt(3,22,t)*(.051*ls(t-3,0))*(1+.24*vt(.13*e+.034*i));return cs(e)+n*(bt(1.38,5.7,t)*s+bt(6,19,t)*o-a)-bt(52,70,e)*ls(0,e-52)*.26+r*(1-n)*(.44*vt(.24*i+.18*e)-.89)-bt(41,57,pi(i))*7.7-bt(37,49,-e)*8.2}var so=new se(.625,.385,-.826).normalize();function Yh(i,e,t=!1){Bc=87524;let n=se,r=qe,s=(A,Z=1,ie=!1)=>{let re=e(A+".jpg");return re.wrapS=re.wrapT=vn,re.repeat.set(Z,Z),re.anisotropy=t?1:4,ie&&(re.colorSpace=an),re};function o(A,Z,ie=!0,re=!0){let q=new ut(A,Z);return i.add(q),q.castShadow=ie,q.receiveShadow=re,q}let a=o(new ei(450,t?28:60,t?14:32),new jt({side:en,depthWrite:!1,uniforms:{pan:{value:e("sky.jpg")},sunDir:{value:so}},vertexShader:`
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
 }`}),!1,!1);a.renderOrder=t?10:-20,a.frustumCulled=!1;let c=new Gi(16767649,5.8);i.add(c,c.target),c.castShadow=!0;let l=c.shadow.camera;Object.assign(l,{left:-14,right:14,bottom:-14,top:14,near:.2,far:75}),l.updateProjectionMatrix(),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.014,c.shadow.bias=-22e-5,c.shadow.radius=2.2,i.add(new ks(15068415,16764589,1.04));let f=new Gi(16769989,.29);f.position.set(-2,.86,1),i.add(f),i.fog=new Ns(13615274,.0052);let h=s("cobblestone_floor_03",1/1.46),u=s("rocky_trail_02",1/3.3),p=s("grass_ground",1/3.2),m={value:new Ze},M=t?new Pt({map:h,vertexColors:!0}):new qt({roughness:.91,map:h,normalMap:s("cobblestone_floor_03N",1/1.46,!0),normalScale:new Ze(.9,.9),vertexColors:!0});M.onBeforeCompile=A=>{Object.assign(A.uniforms,{actor:m,dirt:{value:u},turf:{value:p}}),t||Object.assign(A.uniforms,{nDirt:{value:s("rocky_trail_02N",1,!0)},nTurf:{value:s("grass_groundN",1,!0)}}),A.vertexShader=`attribute vec2 paths; varying vec2 pa;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pa=paths;`),A.fragmentShader=`uniform vec2 actor;uniform sampler2D dirt,turf,nDirt,nTurf;varying vec2 pa;
`+A.fragmentShader.replace("#include <map_fragment>",`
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
 normal=normalize(tbn*vec3(mn.xy*normalScale,mn.z));`)};let x=new yn(1,1,t?176:308,t?244:420),d=x.attributes.position,v=x.attributes.uv,T=[],S=[];for(let A=0;A<d.count;A++){let Z=d.getX(A)*2,ie=d.getY(A)*2,re=Z*40+Z**9*21,q=12+ie*52+ie**11*25,Re=pi(re),ye=pi(re-Hn(q)),Ae=.15*vt(q*3+.6*re)+.18*Ci(q*1.7+re)+.07*vt(9*re+2.2*q),Ee=bt(.45,1.63,ye+Ae)+bt(48.9,51,q),Ie=bt(3.72,5.5,re)*bt(0,3,q),O=ls(0,q-11.65,Re-23.5,-q-29.3),_=ls(bt(0,2.65,O+Ae),Ie);q<12&&(Ee=Fc(1,bt(.3,3.5,O)+Ie));let y=1-.44*((1-bt(7.65,9.2,-q))*(1-bt(11,13,q))*bt(2.44,3.56,Re)*(1-bt(3.56,4.34,Re)))-.25*bt(1.48,2.71,Re)*(1-bt(3,4,Re))*(1-bt(.08,1.15,pi(q-9)))-.33*(1-bt(.3,1.8,pi(q-50.6)))*(1-bt(4,6,Re));if(q<14&&Re<29)for(let w of ro){let z=ls(0,w[0]-re,re-w[1],w[2]-q,q-w[3]);z<1.3&&(y=Fc(y,.62+.38*bt(0,1.3,z)))}for(let[w,z]of[[4.72,6.6],[-4.4,14.7],[4.65,12.8],[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.25,39.6],[5.9,43],[0,48]])y*=.39+.61*bt(.28,1.74,qh(re-w,q-z));let b=y*(.97+.064*vt(q*1.57+.54*re)+.055*vt(.6*q+re*1.38)+.045*it());S.push(b,b,b),T.push(Ee,_),d.setXYZ(A,re,Zi(re,q),-q),v.setXY(A,re,q)}x.setAttribute("paths",new $e(T,2)),x.setAttribute("color",new $e(S,3)),x.computeVertexNormals(),o(x,M,!1),Xh(i,e,t);let D=[[-4.4,14.7,9,"oak"],[4.72,6.6,6.9,"olive"],[4.65,12.8,7.4,"cypress"],[5.96,14.19,5.24,"cypress"],[-3.1,21,5.2,"olive"],[5.7,25,8,"oak"],[-6.4,27,6.25,"cypress"],[-7.9,28,8.4,"cypress"],[-8.45,29.4,5.85,"cypress"],[-5.4,32,7.48,"olive"],[1.39,34,5,"olive"],[-3.25,39.6,8.6,"oak"],[5.9,43,6.8,"olive"],[-4.48,49.2,7.25,"cypress"],[-5.78,49.5,5.85,"cypress"],[5.64,53.7,7.16,"oak"]];D.push(...Gh);let I=Hh(i,e,t,Zi),U=[...ro,...I.blocks,[-4.95,4.95,50,51.32],[-.81,.81,47.59,48.22]];for(let[A,Z,ie,re]of D){let q=re==="oak"?.34:re==="olive"?.25:.19;U.push([A-q,A+q,Z-q,Z+q])}let H=zh(i,e,D.map(([A,Z,ie,re],q)=>[A,Zi(A,Z)-.075,-Z,ie,re,17+q*47]),t),E=kh(i,e,0,cs(50),-50.68,t),g=t?new Pt({map:s("mossy_rock",.67),color:16772563}):new qt({map:s("mossy_rock",.67),normalMap:s("mossy_rockN",.67,!0),color:16772563,roughness:.91}),L=new Xt(1.6,.52,.55,18,6,8),B=L.attributes.position;for(let A=0;A<B.count;A++){let Z=new n().fromBufferAttribute(B,A),ie=Z.clone().clamp(new n(-.71,-.17,-.19),new n(.71,.17,.19));Z.sub(ie).normalize().multiplyScalar(.086+it()*.007).add(ie),B.setXYZ(A,...Z.toArray())}L.computeVertexNormals(),o(L,g).position.set(0,cs(48)+.2,-47.91);let K=t?new zn(1,0):new Os(1,0),k=new lr(K,g,t?670:2300),Y=new Qt;for(let A=0;A<k.count;A++){let Z=12.2+it()*41,ie=Hn(Z)+(it()-.5)*8,re=pi(ie-Hn(Z)),q=it()**2*(re>2.6?.17:re>1.1?.058:.021)+.006;Y.position.set(ie,Zi(ie,Z)-q*.12,-Z),Y.scale.set(q,q*(.18+.47*it()),q*(.61+.63*it())),Y.rotation.set(.27*it(),it()*al,it()*.24),Y.updateMatrix(),k.setMatrixAt(A,Y.matrix),k.setColorAt(A,new r(.5+it()*.5,.5+it()*.38,.42+it()*.24))}k.receiveShadow=!0,k.castShadow=!t,i.add(k);let C=[],ne=[],$=[],fe=[];function de(A,Z,ie,re,q,Re,ye,Ae,Ee){let Ie=C.length/3,O=re*Ci(Ae),_=re*vt(Ae);if(t){C.push(A+O,Z,ie+_,A-O,Z,ie-_,A+Re,Z+q,ie+ye),$.push(Ie,Ie+1,Ie+2),fe.push(0,0,q);for(let F of[.19,.19,1.17])ne.push(Ee.r*F,Ee.g*F,Ee.b*F);return}C.push(A+O,Z,ie+_,A-O,Z,ie-_,A+Re*.32+O*.58,Z+q*.64,ie+ye*.32+_*.58,A+Re*.32-O*.58,Z+q*.64,ie+ye*.32-_*.58,A+Re,Z+q,ie+ye),$.push(Ie,Ie+1,Ie+2,Ie+2,Ie+1,Ie+3,Ie+2,Ie+3,Ie+4),fe.push(0,0,q*.32,q*.32,q);for(let F of[.17,.17,.64,.67,1.08])ne.push(Ee.r*F,Ee.g*F,Ee.b*F)}let we=[],X=[];for(let A=0;A<(t?6650:15400);A++){let Z=12.1+it()*47,ie=Hn(Z)+(it()<.5?-1:1)*(.83+it()**1.7*11.3),re=Zi(ie,Z)-.022,q=pi(ie-Hn(Z))+.18*vt(Z*2.4+ie);if(q<.87&&Z<50||Z<12.4&&q<3.9)continue;let Re=(.135+.152*vt(ie*.72+vt(Z*.95))**2+.22*it())*bt(.74,1.84,q)*bt(11.84,14,Z),ye=new r().setHSL(.164+.052*vt(Z*.43-ie*.61)+.026*it(),.44+.24*it(),.145+.155*it());if(it()<.19&&ye.setHSL(.107+.026*it(),.51,.305+.153*it()),Z<49.7&&q<4.7&&it()<(t?.19:.105)&&Re>.13){let Ee=it()<.38,Ie=Re*1.53,O=.093*it();de(ie,re,-Z,.006,Ie,O,0,it()*al,ye),(Ee?we:X).push([ie+O,re+Ie,-Z])}let Ae=t?q>5?2:4:q>5?3:6;for(let Ee=0;Ee<Ae;Ee++){let Ie=al*it(),O=.15*it(),_=Ci(Ie),F=vt(Ie);de(ie+O*_,re,-Z+O*F,(t?2.15:1)*(.003+it()*.008),Re*(.48+.79*it()),Re*(.59*_+.16),Re*.54*F,Ie+1.55+it(),ye)}}let ue=new ft;ue.setAttribute("position",new $e(C,3)),ue.setAttribute("color",new $e(ne,3)),ue.setAttribute("bend",new $e(fe,1)),ue.setIndex($);let ae={value:0},Q=new Pt({side:Mt,vertexColors:!0});Q.onBeforeCompile=A=>{A.uniforms.tick=ae,A.vertexShader=`uniform float tick;attribute float bend;
`+A.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec3 transformed=position;
  transformed.x+=bend*(.095*sin(2.53*tick+position.z*1.6+position.x)+.047*sin(3.65*tick+position.z*2.55));`),A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)},o(ue,Q,!1);for(let[A,Z]of[[we,!0],[X,!1]]){let ie=new lr(t?new zn(1,0):new li(1,0),new Pt({color:Z?14563612:15911541,emissive:Z?5574912:4205572}),A.length);A.forEach((re,q)=>{Y.position.set(...re),Y.scale.set(...Z?[.039,.019,.035]:[.009,.057,.012]),Y.rotation.set(.45*it(),it(),.4*it()-.47),Y.updateMatrix(),ie.setMatrixAt(q,Y.matrix)}),ie.receiveShadow=!0,i.add(ie)}G();function G(){let A=new yn(1,1,t?84:172,t?84:172),Z=A.attributes.position,ie=[];function re(Ie,O){let _=qh(Ie,O-23);return-7+bt(36,92,_)*(4.7*vt(.057*Ie+.018*O)+4*Ci(O*.097+.038*Ie)+3.8*vt(O*.054-Ie*.042)+1.2*vt(O*.13-Ie*.115)+_*.045)}for(let Ie=0;Ie<Z.count;Ie++){let O=Z.getX(Ie)*482,_=Z.getY(Ie)*482+23,F=re(O,_);Z.setXYZ(Ie,O,F,-_);let y=Math.floor((O+_*.24+vt(_*.046)*6)/14),b=Math.floor((_-O*.09+3*vt(.1*O))/19),w=vt(y*374+b*3852),z=new r().setHSL(.138+.054*w,.37+.08*w,.302-.088*w+.032*vt(O*1.6));ie.push(z.r,z.g,z.b)}A.setAttribute("color",new $e(ie,3)),A.computeVertexNormals(),o(A,new Pt({vertexColors:!0,side:Mt,map:s("grass_ground",19),color:new r(4.6,4.63,4.18)}),!1,!1);let q=new lr(t?new zn(1,0):new li(1,0),new Pt,t?1450:5200);for(let Ie=0;Ie<q.count;Ie++){let O=it()*al,_=56+it()*106,F=Ci(O)*_,y=vt(O)*_+23;y=Math.round((y-F*.09+3*vt(.1*F))/19)*19+F*.09-3*vt(.1*F)+it()*2.5,Y.position.set(F,re(F,y),-y),Y.scale.set(1.03+it()*.92,.54+it()**2*1.52,.91+it()*.89),Y.rotation.set(.08,it()*5,.08),Y.updateMatrix(),q.setMatrixAt(Ie,Y.matrix),q.setColorAt(Ie,new r().setHSL(.2+it()*.08,.34,.135+.072*it()))}i.add(q);let Re=[],ye=[],Ae=[],Ee=new Bs(1,1,4).rotateY(Nc*.25).toNonIndexed();for(let Ie=0;Ie<16;Ie++){let O=Ie*.39+.093,_=69+it()*40,F=Ci(O)*_,y=vt(O)*_+23;for(let b=0;b<3;b++){let w=F+6*b,z=y+it()*6,R=re(w,z),V=2.45+it()*1.52,te=4+it()*1.59;Re.push(new Xt(te,V+3,3.4).toNonIndexed().translate(w,R+(V-3)*.5,-z));for(let W of[-1,1]){for(let le of[-1,0,1])Ae.push(new Xt(.54,.87,.11).toNonIndexed().translate(w+le*1.33,R+V-1.12,-z+W*1.715));for(let le of[-1,1])Ae.push(new Xt(.1,.87,.55).toNonIndexed().translate(w+W*te*.5,R+V-1.12,-z+le*.83));Ae.push(new Xt(.87,1.98,.13).toNonIndexed().translate(w,R+V-3.14,-z+W*1.724))}ye.push(new Xt(.43,.9,.48).toNonIndexed().translate(w-.26*te,R+V+.88,-z+.49)),ye.push(Ee.clone().scale(te*.78,1.24,2.8).translate(w,R+V+.58,-z))}}o(di(Ae),new Pt({color:2432539}),!1,!1),o(di(Re),new Pt({color:13018752}),!1,!1),o(di(ye),new Pt({color:8929322}),!1,!1)}let P=[];for(let A=0;A<(t?365:1350);A++)P.push(it()*21-10,it()*6,-it()*63+6);let ee=new ft;ee.setAttribute("position",new $e(P,3));let j=new cr(ee,new jt({transparent:!0,blending:Hi,depthWrite:!1,uniforms:{tick:ae},vertexShader:`
 uniform float tick;varying float op;
 void main(){vec3 p=position;float k=position.z+position.x;
 p.y+=.18*sin(k*5.+tick*.81);p.x+=sin(tick*.43+k)*.43;
 p.y+=3.35*smoothstep(12.,46.,-p.z);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;gl_PointSize=clamp(8./-mv.z,1.,4.);
 op=.51*(.5+.5*sin(tick*1.4+k*19.))*(1.-smoothstep(2.,10.,-mv.z));}`,fragmentShader:`
 varying float op;void main(){gl_FragColor=vec4(1.,.834,.48,op*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`}));i.add(j);let ce=[],_e=new Ti({color:2434852,side:Mt});for(let A=0;A<6;A++){let Z=new ft;Z.setAttribute("position",new $e([0,0,.05,.25,0,.08,.107,0,-.04,0,0,.05,.107,0,-.04,0,0,-.032,0,0,.05,-.25,0,.08,-.107,0,-.04,0,0,.05,-.107,0,-.04,0,0,-.032],3));let ie=o(Z,_e,!1,!1);ce.push(ie)}let oe=new n(100,100,100);return{sun:c,blocks:U,doors:io,update(A,Z,ie){I.update?.(A),m.value.set(ie.x,-ie.z),a.position.copy(Z.position),ae.value=A,H?.(A),E?.(A),ce.forEach((re,q)=>{let Re=A*.18+q*.086+.3,ye=19+q*.47;re.position.set(4+vt(Re)*ye,8.6+q*.49+vt(Re*1.67+q)*1.38,-41-Ci(Re)*ye),re.rotation.y=Nc*.5-Re,re.rotation.z=.3*vt(Re+.87*q);let Ae=re.geometry.attributes.position;for(let Ee=0;Ee<12;Ee++)Ae.setY(Ee,pi(Ae.getX(Ee))*(.12+.77*vt(A*15+q)*bt(-.35,.65,vt(A*2.31+q))));Ae.needsUpdate=!0}),(oe.distanceToSquared(ie)>3||!c.visible)&&(oe.copy(ie),c.position.copy(so).multiplyScalar(39).add(ie),c.target.position.copy(ie))}}}var ll=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],Rn=[...io.map(i=>[ll[i.room],i.x+i.nx*1.45,i.d+i.nd*1.45,i]),["Piazza del pozzo",0,-13.8],["Porta del borgo",0,8.8],["Il grano maturo",-21,24],["I covoni",-25,39],["La vigna",22,27],["L\u2019oliveto",23,46],["La siepe",0,46.65]],Oc=Rn.length-1,Jh=(i,e)=>e>=49.8&&Math.abs(i)<7?"Oltre la siepe":e>43&&Math.abs(i)<7?"La siepe":e>12&&i<-10?e<34?"Il grano maturo":"I covoni":e>12&&i>10?e<36?"La vigna":"L\u2019oliveto":e>34?"L\u2019ermo colle":e>12?Math.abs(i-Hn(e))<2?"Il sentiero":"Il prato":Math.abs(i)>26||e<-31?"Ai margini del borgo":i>4&&e>0?"Gli orti":e<-9&&Math.abs(i)<10?"Piazza del pozzo":e<-8||Math.abs(i)>10?"Le vie del borgo":e>7?"Porta del borgo":"Il borgo",Zh=i=>document.getElementById(i);function $h(i){let e=Zh("destinations"),t=Zh("plan"),n=t.getContext("2d"),r=u=>215+u*5,s=u=>317-u*5,o=Math.PI*2,a=(u,p,m,M=12,x="#5e563d",d=!0)=>{n.fillStyle=x,n.textAlign="center",n.textBaseline="middle",n.font=(d?"italic ":"")+M+"px "+(d?"Poeta, Georgia":"Voce, sans-serif"),n.fillText(m,r(u),s(p))};function c(u,p,m,M,x,d=1){n.beginPath(),n.arc(r(u),s(p),m,0,o),M&&(n.fillStyle=M,n.fill()),x&&(n.strokeStyle=x,n.lineWidth=d,n.stroke())}function l(u,p,m,M,x){n.fillStyle=x,n.fillRect(r(u),s(p),5*m,-5*M)}function f(u,p,m=1){n.beginPath(),n.lineWidth=m,n.lineJoin=n.lineCap="round",n.strokeStyle=p;for(let[M,x]of u)n.lineTo(r(M),s(x));n.stroke()}function h(u,p,m,M=[]){n.setTransform(2,0,0,2,0,0),n.clearRect(0,0,430,516);let x=n.createRadialGradient(222,224,26,222,224,416);x.addColorStop(0,"#fff2d5"),x.addColorStop(1,"#d9c6a0"),l(-43,-40,86,104,x),n.strokeStyle="#8f734e",n.lineWidth=.7;for(let v of[7,10])n.strokeRect(v,v,430-2*v,516-2*v);n.save(),n.beginPath(),n.rect(12,12,406,492),n.clip();for(let v=-38;v<71;v+=3){let T=[];for(let S=-41;S<43;S++)T.push([S,v+Math.sin(S*.116+.69*v)+1.77*Math.sin(S*.178+v*.1)]);f(T,"#875c2821",.8)}for(let v=0;v<24;v++)f([[-37+v,16],[-33+v,34]],"#bb8c4260",2),f([[12+v,13],[16+v,35]],"#65683775",1.35);for(let v=0;v<5;v++)for(let T=0;T<4;T++){let S=13+5.4*v,D=40+4.1*T+.66*Math.sin(v);c(S,D,5,"#86936196","#616f49a1",.6),c(S-.4,D+.43,2,"#87905f")}for(let[v,T]of[[-25,44],[-30,42],[-20,45],[-26,38]])c(v,T,7,"#b78748a0","#836126");let d=Array.from({length:49},(v,T)=>[Hn(T),T]);f(d,"#9d805d",8),f(d,"#f5e4be",6),f([[-4.9,50.7],[4.9,50.7]],"#57633b",6),l(-26,-31,52,43,"#e9d6b0");for(let[v,T,S,D]of ro)(T-v)*(D-S)<.4||(l(v+.24,S-.38,T-v,D-S,"#68462678"),l(v,S,T-v,D-S,"#b08463"),n.lineWidth=.65,n.strokeStyle="#754e37",n.strokeRect(r(v),s(D),5*(T-v),5*(D-S)));M.length&&(n.setLineDash([4,4]),f([[u,p],...M],"#984d2a",2),n.setLineDash([])),a(0,56,"Ermo colle",18),a(-23,51,"Campi",18),a(0,-34,"Recanati",22);for(let v=0;v<Rn.length;v++){let[T,S,D]=Rn[v];c(S,D,10,"#362d20","#fff0ca",1.4),a(S,D-.06,v+1,11,"#fff0cf",!1)}n.translate(r(u),s(p)),n.rotate(m),n.beginPath(),n.moveTo(0,-14),n.lineTo(8,8),n.lineTo(0,5),n.lineTo(-8,8),n.closePath(),n.fillStyle="#b2391c",n.fill(),n.lineWidth=2,n.strokeStyle="#fff8dc",n.stroke(),n.restore()}for(let u=0;u<Rn.length;u++){let p=document.createElement("button");p.innerHTML="<b>"+(u+1)+"</b>"+Rn[u][0]+"<span>\u2192</span>",p.onclick=()=>i(u),e.appendChild(p)}return t.onclick=u=>{let p=t.getBoundingClientRect(),m=(u.clientX-p.left)*430/p.width,M=(u.clientY-p.top)*516/p.height,x=Rn.map(([,v,T])=>Math.hypot(m-r(v),M-s(T))),d=Math.min(...x);d<17&&i(x.indexOf(d))},h}var D1=[-39,39,-36,60],Qh=[-4,4,0,7],Sr=.305;var oo=(i,e)=>Math.abs(i)<1.27&&e>=45.88&&e<47.54,{min:us,max:Tr,ceil:Kh,floor:zc,hypot:kc,abs:jh}=Math;function Vc(i,e=D1){let[t,n,r,s]=e;function o(D,I,U=Sr){if(D<t+U||D>n-U||I<r+U||I>s-U)return!1;for(let H=0;H<i.length;H++){let E=i[H];if(D>E[0]-U&&D<E[1]+U&&I>E[2]-U&&I<E[3]+U)return!1}return!0}function a(D,I,U,H){let E=Tr(1,Kh(kc(U,H)/.11));for(let g=0;g<E;g++){let L=D+U/E,B=I+H/E;if(o(L,B)){D=L,I=B;continue}o(L,I)&&(D=L),o(D,B)&&(I=B)}return[D,I]}function c(D,I,U,H,E=Sr+.032){if(!o(U,H,E))return!1;let g=U-D,L=H-I;for(let B=0;B<i.length;B++){let K=i[B];if(Tr(D,U)<K[0]-E||us(D,U)>K[1]+E||Tr(I,H)<K[2]-E||us(I,H)>K[3]+E)continue;let k=0,Y=1;if(g){let C=(K[0]-E-D)/g,ne=(K[1]+E-D)/g;k=Tr(k,us(C,ne)),Y=us(Y,Tr(C,ne))}if(L){let C=(K[2]-E-I)/L,ne=(K[3]+E-I)/L;k=Tr(k,us(C,ne)),Y=us(Y,Tr(C,ne))}if(k<Y)return!1}return!0}let l,f,h,u,p,m,M=.35,x=D=>t+D%p*M,d=D=>r+zc(D/p)*M;function v(){p=zc((n-t)/M)+1,m=zc((s-r)/M)+1,l=new Uint8Array(p*m),f=new Uint16Array(p*m),h=new Int32Array(p*m),u=new Int32Array(p*m);for(let D=0;D<l.length;D++)l[D]=o(x(D),d(D),Sr+.099)?1:0}function T(D,I,U,H){if(!o(U,H))return[];if(c(D,I,U,H,Sr))return[[U,H]];l||v();let E=100,g=-1,L=Math.round((D-t)/M),B=Math.round((I-r)/M);for(let fe=-4;fe<=4;fe++)for(let de=-4;de<=4;de++){let we=L+fe+(B+de)*p;if(!l[we])continue;let X=kc(x(we)-D,d(we)-I);X<E&&c(D,I,x(we),d(we),Sr)&&(g=we,E=X)}if(g<0)return[];f.fill(0),f[g]=1,h[g]=-1,u[0]=g;let K=0,k=1,Y=-1,C=[1,-1,p,-p,1+p,1-p,-1+p,-1-p];for(;K<k;){let fe=u[K++];if(jh(x(fe)-U)<.6&&jh(d(fe)-H)<.6&&c(x(fe),d(fe),U,H)){Y=fe;break}for(let de=0;de<C.length;de++){let we=fe+C[de];!l[we]||f[we]||de>=4&&(!l[fe+(de<6?1:-1)]||!l[fe+(de%2===0?p:-p)])||(f[we]=f[fe]+1,h[we]=fe,u[k++]=we)}}if(Y<0)return[];let ne=[[U,H]];for(let fe=Y;fe!==-1;fe=h[fe])ne.push([x(fe),d(fe)]);let $=[];for(let fe=ne.length-1;fe>=0;){let de=0;for(;de<fe&&!c(D,I,...ne[de],$.length?Sr+.078:Sr);)de++;$.push(ne[de]),[D,I]=ne[de],fe=de-1}return $}function S(D,I,U,H){let E=kc(U,H),g=Kh(E/.085);for(let L=1;L<=g;L++)if(!o(D+U*L/g,I+H*L/g,.14))return(L-1)/g;return 1}return{free:o,slide:a,route:T,cameraReach:S,blocks:i,pointClear:(D,I,U,H)=>c(D,I,U,H,.035)}}function ef(i,e){let{box:t,cyl:n,rod:r,ring:s,block:o,wood:a,linen:c,metal:l}=i,f=Math.PI,h=[-1,1],u=14721386,p=16768939,m=9855811,M=4800052,x=12948297,d=15849647,v=10761766,T=2704982,S=14721096,D=7372892,I=[v,T,S,d,D];function U(E,g,L,B=.012){n(l,M,E,g,L,B,B,.026,0,f/2)}function H(E,g,L,B,K){n(a,p,E,g+.5*B,L,.028,.028,B),n(c,K,E,g+.51*B,L,.056,.056,B*.74);for(let k of[.11,.89])n(a,u,E,g+k*B,L,.062,.062,.019)}if(e===3){o(-2.31,-.26,3.52,5.7);for(let g of h){let L=-1.3+g*.912;for(let B of[3.78,5.55]){t(a,u,L,1.03,B,.119,2.06,.137),t(a,m,L,.09,B,.151,.18,.165),t(a,p,L,2.018,B,.145,.045,.16);for(let K of[.26,.936,1.936])U(L,K,B-.071,.016)}for(let B of[.25,.936,1.91])t(a,B===.936?p:u,L,B,4.68,.109,.11,2.03);for(let B of[4.07,5.26])r(a,u,L,.28,B,L,.73,B<5?3.78:5.55,.04);t(a,m,L,1.3,4.06,.065,1.19,.056,0,0,-.067),t(a,u,-1.3+g*.245,.186,4.43,.094,.04,1.65,0,0,.119),r(c,d,-1.3+g*.245,.18,4.475,-1.3+g*.245,.716,4.475,.012)}for(let g of[3.78,5.55])for(let L of[.263,1.918])t(a,u,-1.3,L,g,1.98,.096,.088);for(let[g,L]of[[3.75,.854],[5.55,.831],[4.475,1.824]]){r(a,p,-1.3-1.061,L,g,-1.3+1.061,L,g,.078);for(let B of h)r(a,m,-1.3+B*.969,L,g,-1.3+B*1.013,L,g,.115),r(l,M,-1.3+B*1.063,L,g,-1.3+B*1.078,L,g,.045);g===5.55&&r(c,d,-1.3-.705,L,g,-1.3+.705,L,g,.117)}for(let g=0;g<12;g++)t(l,M,-1.3+1,.854,3.75,.037,.032,.247,0,0,g*f/12);r(a,u,-1.3+1.02,.854,3.75,-1.3+1.02,.615,3.6,.022);for(let g of h){let L=4.475+g*.086,B=.96+g*.072;for(let K of h)r(c,d,-1.3+K*.735,1.815,4.475,-1.3+K*.735,B+.23,L,.008),t(a,p,-1.3,B+.23*K,L,1.57,.037,.04);for(let K=0;K<26;K++)t(c,d,-1.3-.68+K*.0544,B,L,.006,.427,.007)}for(let g of[.803,1.114])t(a,u,-1.3,g,4.034,1.829,.061,.074);for(let g=0;g<61;g++){let L=-1.99+g*.023;t(a,p,L,.954,4.034,.006,.278,.013);let B=g%2?.897:1.022,K=g%12<2?T:g%12===3?v:d;for(let k of h){let Y=k<0?3.942:5.55,C=(k<0?.937:.954)-B,ne=Y-4.475;t(c,K,L,B+C/2,4.475+ne/2,.011,.005,Math.hypot(ne,C),0,0,Math.atan(C/ne))}}t(c,d,-1.3,.938,3.843,1.402,.013,.243),t(c,d,-1.3,.653,3.656,1.402,.414,.022),r(c,d,-1.3-.7,.854,3.75,-1.3+.7,.854,3.75,.094);for(let[g,L,B]of[[.476,T,.025],[.511,v,.012],[.55,v,.028],[.611,T,.066],[.667,S,.009],[.697,T,.015],[.769,v,.013]])t(c,L,-1.3,g,3.642,1.4,B,.006);for(let g=0;g<19;g++)t(c,d,-1.3-.648+g*.072,.61,3.637,.025,.025,.005,.785);for(let g=0;g<38;g++)t(c,d,-1.3-.677+g*.0365,.421,3.655,.015,.059+.01*Math.sin(g),.013,.055*Math.sin(g));o(-2.03,-.99,3.025,3.39),t(a,u,-1.51,.447,3.208,1.045,.073,.337);for(let g of h)t(a,p,-1.51+g*.389,.21,3.208,.071,.424,.276,.108*g),r(a,m,-1.99,.165,3.208,-1.03,.165,3.208,.032);o(1.795,3.43,3.03,3.94),t(a,u,2.54,.434,3.47,1.37,.107,.326);for(let g of h){for(let L of h)r(a,u,2.54+g*.524,.45,3.47+L*.104,2.54+g*.61,.018,3.47+L*.275,.035);r(a,u,2.749,.435,3.47+g*.113,2.749,1.124,3.47+g*.113,.033)}for(let g of[.456,.482])s(a,u,2.749,1.03,3.47,g,.019);n(a,m,2.749,1.03,3.47,.081,.081,.328,0,f/2);for(let g=0;g<14;g++){let L=Math.cos(g*f/7),B=Math.sin(g*f/7);r(a,u,2.749,1.03,3.47,2.749+L*.457,1.03+B*.457,3.47,.013),r(a,p,2.749+L*.21,1.03+B*.21,3.47,2.749+L*.29,1.03+B*.29,3.47,.021)}r(a,u,2.002,.462,3.47,2.002,1.786,3.47,.024),r(l,M,2.002,1.101,3.31,2.002,1.101,3.61,.022),n(c,v,2.002,1.101,3.47,.065,.065,.166,0,f/2);for(let g of h)r(c,d,2.002,1.101+g*.059,3.47,2.494,1.03+g*.392,3.47,.006);n(c,d,2.002,1.526,3.47,.132,.053,.305),n(c,d,2.002,1.747,3.47,.022,.132,.139),n(c,v,2.002,1.49,3.47,.106,.093,.041),H(2.178,.486,3.402,.218,D),o(2.026,3.78,5.12,5.917),t(a,m,2.9,.326,5.52,1.735,.631,.777),t(a,u,2.9,.68,5.52,1.79,.089,.824);for(let g of h)t(l,M,2.9+g*.593,.376,5.119,.063,.68,.027);t(l,x,2.9,.555,5.113,.13,.17,.034);for(let g=0;g<4;g++)t(c,I[g],3.285,.767+g*.086,5.48,.757,.086,.528,0,.063*Math.sin(g)),H(2.265+.149*g,.725,5.36+.087*(g%2),.16+.033*g,I[4-g])}else if(e===2){o(-2.785,.152,3.788,4.877);let E=-1.306;for(let g of h){for(let L of h)t(a,u,E+1.091*g,.411,4.425+L*.302,.148,.822,.136),t(a,m,E+1.091*g,.047,4.425+L*.302,.163,.094,.149);t(a,u,E,.283,4.425+g*.302,2.463,.134,.086),t(a,p,E+1.091*g,.264,4.425,.102,.122,.779);for(let L of[.253,.307])U(E+1.091*g,L,4.052)}for(let g=0;g<4;g++)t(a,g===0?p:16369545,E,.866,4.104+g*.218,2.866,.138,.215);for(let g=0;g<10;g++)t(a,4993312,E-.95+.214*g,.936,4.083,.034,.005,.035);t(a,m,-.422,.772,3.883,.637,.228,.085);for(let g of h)r(l,M,-.422+.21*g,.76,3.823,-.422+.21*g,.76,4.422,.021);n(a,u,-.422,.778,3.878,.07,.07,.355,0,f/2),r(a,p,-.486,.567,3.754,-.353,1.005,3.754,.017);for(let g of h)r(a,m,-.422+g*.063,.778+g*.21,3.754,-.422+g*.07,.778+g*.233,3.754,.034);t(a,p,-1.244,.966,4.432,1.888,.06,.289,0,.024),t(a,m,-1.482,1.042,4.428,.363,.095,.087),t(l,M,-1.488,1.114,4.428,.024,.193,.079,.514),r(a,u,-1.37,1.053,4.428,-1.329,1.169,4.428,.023),r(a,u,-2.583,.962,4.135,-2.214,.962,4.376,.023),r(a,p,-2.264,1.003,4.244,-2.39,1.003,4.42,.068);for(let g=0;g<3;g++){let L=-.597+g*.129;r(a,u,L,.962,4.152,L,.962,4.281,.021),r(l,x,L,.962,4.254,L,.962,4.28,.022),t(l,M,L,.951,4.354,.019+g*.007,.013,.155)}for(let g=0;g<9;g++)s(c,14394721,-1.959+g*.112,.957,4.156+.044*Math.cos(g*4),.019,.004,g*.34);o(-3,-.743,5.605,5.879);for(let g=0;g<6;g++)t(a,g%2?u:p,-1.817,.095+.146*g,5.713,2.245,.142,.234);for(let g=0;g<6;g++)n(a,m,-2.801+.36*g,.095+.146*g,5.59,.018,.018,.01,0,f/2);t(a,u,-1.78,1.163,5.77,1.64,.058,.057),t(l,10065813,-1.78,.957,5.77,1.494,.104,.011);for(let g=0;g<36;g++)t(l,10065813,-2.45+.038*g,.912,5.77,.025,.025,.009,.781);for(let g of h)t(a,m,-1.78+.692*g,1.189,5.77,.048,.559,.056,.065*g);r(c,d,-2.457,1.387,5.77,-1.103,1.387,5.77,.008),t(a,p,-1.774,1.332,5.77,.038,.281,.024,-.487),o(1.818,3.374,2.315,5.743);for(let g of[3.039,4.99]){t(a,u,2.6,.726,g,1.41,.116,.116);for(let L of h){for(let B of h)r(a,p,2.6+L*.491,.711,g+B*.037,2.6+L*.522,.015,g+B*.288,.047);t(a,m,2.6+L*.484,.277,g,.073,.066,.48)}}for(let g=0;g<5;g++)t(a,g%2===0?p:u,2.342+g%2*.338,.813+Math.floor(g*.5)*.058,4+.054*Math.sin(g),.321,.058,3.273,0,.009*g);o(-3.99,-3.405,1.9,4.194);for(let g=0;g<8;g++){let L=1.867+.804*Math.abs(Math.sin(g*4.2));t(a,g%3?u:p,-3.72,.49*L,2.05+g*.276,.06,L,.243,.43/L)}}}var tf=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],Ji=Math.PI*.5,Zt=[-1,1],{abs:Gc,min:Hc,max:ao,cos:lo,sin:wr,exp:hs,hypot:U1}=Math,N1=(i,e,t)=>new se(i,e,-t);function nf(i,e,t){let n=new hn;n.name="Interni",n.visible=!1,i.add(n);let r=[];return function(o){if(n.visible=o>=0,!(o<0)){r[o]||(r[o]=F1(o,n,e,t));for(let a of r)a&&(a.room.visible=a===r[o]);return r[o]}}}function F1(i,e,t,n){let r=new hn;r.name=tf[i],e.add(r);let s=[],o=new Map,a=9821+i,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=_=>_[Math.floor(c()*_.length)];function f(_,F,y=1,b={}){let w={vertexColors:!0,...b};if(_){let R=V=>{let te=t("town"+_+V+".webp");return te.wrapS=te.wrapT=vn,te.anisotropy=n?1:4,te.needsUpdate=!0,te};w.map=R(""),n||(w.normalMap=R("N"),w.normalMap.colorSpace=an,w.normalScale=new Ze(.48,.48))}let z=n?new Pt(w):new qt({roughness:.84,...w});return z.size=F,z.gain=y,o.set(z,{position:[],normal:[],color:[],uv:[],index:[]}),z}let h=f("Wood",1.48,1.9),u=f("Stone",1.52,3.1),p=f("Stucco",3.3,1.34),m=f(null,0,1),M=f(null,0,.92,{side:Mt}),x=f(null,0,1,n?{}:{roughness:.32,metalness:.23}),d=f(null,0,1,{emissive:16746540,emissiveIntensity:3}),v=8738101,T=14194776,S=13404224,D=2629658,I=16770993,U=new Xt,H=new se,E=new se,g=new fn,L=new fn,B=new on;function K(_,F,y,b,w,z,R=1,V=1,te=1,W=0,le=0,xe=0,ve=null){let pe=o.get(_),Ne=pe.position.length/3,J=new qe(F).multiplyScalar(_.gain),Te=z.attributes.position,Pe=z.attributes.normal,Le=c(),Ce=c();ve?g.copy(ve):g.setFromEuler(B.set(xe,le,W,"YXZ"));for(let ge=0;ge<Te.count;ge++){if(H.fromBufferAttribute(Te,ge),H.x*=R,H.y*=V,H.z*=te,E.fromBufferAttribute(Pe,ge),_.size){let Nt=Gc(E.y)>.7,xt=Gc(E.x)>.7?H.z:H.x,rn=Nt?H.z:H.y;_===h&&R>V&&R>te&&([xt,rn]=[rn,xt]),pe.uv.push(Le+xt/_.size,Ce+rn/_.size)}else pe.uv.push(0,0);H.applyQuaternion(g),E.applyQuaternion(g);let Be=H.x+y,De=H.y+b,We=w-H.z;pe.position.push(Be,De,-We),pe.normal.push(E.x,E.y,E.z);let Ve=Hc(4-Gc(Be),We,7-We),rt=_===p||_===h?.86:1,ct=(1-.36*hs(-ao(0,De)*5))*(1-.3*hs(-ao(0,3.55-De)*3))*(1-.27*hs(-ao(Ve,0)*2.7)),Qe=.51+.55*hs(-.22*((Be-1)**2+(We-6.8)**2))+.3*hs(-.28*((Be-3.9)**2+(We-3.1)**2)),mt=ct*rt*Qe*(E.y<-.5?.74:1.19);pe.color.push(J.r*mt,J.g*mt,J.b*mt)}if(z.index)for(let ge of z.index.array)pe.index.push(ge+Ne);else for(let ge=0;ge<Te.count;ge++)pe.index.push(Ne+ge)}let k=(_,F,y,b,w,z,R,V,te,W,le)=>K(_,F,y,b,w,U,z,R,V,te,W,le),Y=(_,F,y,b,w,z,R,V,te=0,W=0)=>K(_,F,y,b,w,new pn(z,R,V,n?10:16),1,1,1,te,0,W),C=(_,F,y,b,w,z,R,V=0,te=0)=>K(_,F,y,b,w,new kn(z,R,n?4:6,n?16:26),1,1,1,0,V,te),ne=new se(0,1,0),$=(_,F,y,b,w,z,R,V,te)=>{let W=N1(z-y,R-b,V-w),le=W.length();K(_,F,(y+z)*.5,(b+R)*.5,(w+V)*.5,new pn(te,te,le,n?6:10),1,1,1,0,0,0,L.setFromUnitVectors(ne,W.normalize()))},fe=(_,F,y,b,w,z,R=z,V=z)=>K(_,F,y,b,w,new ei(1,n?9:16,n?6:10),z,R,V),de=(..._)=>s.push(_),we=(_,F,y,b,w,z)=>{let R=new Vs(b,w,z,1.7);return R.position.set(_,F,-y),r.add(R),R},X=(_,F,y,b,w,z)=>k(h,v,_,F,y,b,w,z),ue=[15521446,16769214,15518624,10342586][i],ae=(_,F,y,b,w,z)=>k(p,ue,_,F,y,b,w,z);k(h,12355677,0,3.62,3.5,8.2,.14,7.25);for(let _=0;_<8;_++){let F=_*.95+.17;X(0,3.435,F,8,.24,.145);for(let y of Zt)X(y*3.8,3.26,F,.42,.111,.175),X(y*3.91,3.17,F,.26,.08,.15)}for(let _=0;_<4;_++){let F=_*1.75+.875,y=-3+_*2;for(let b=0;b<2;b++)ae(y,.89+b*1.78,-.09,2,1.78,.18),ae(-4.09,.89+b*1.78,F,.18,1.78,1.75)}for(let _ of[0,1]){let F=(y,b,w,z,R,V,te,W)=>_?k(y,b,4+R,z,3.2-w,W,te,V):k(y,b,w+1,z,7+R,V,te,W);for(let y of Zt){let b=_?y>0?2.35:2.95:y>0?2.15:4.15;for(let w=0;w<2;w++)F(p,ue,y*(.85+b/2),.89+w*1.78,.1,b,1.78,.2)}F(p,ue,0,.455,.1,1.7,.91,.2),F(p,ue,0,3.27,.1,1.7,.58,.2),F(u,16769972,0,.907,-.055,2,.105,.39),F(h,v,0,3.016,-.026,1.96,.127,.15);for(let y of Zt)F(h,T,.827*y,1.94,-.008,.112,2.06,.13),F(h,T,0,1.956+y*.98,.011,1.595,.08,.09),F(h,16763282,y*.414,1.93,.044,.023,1.925,.04);F(h,v,0,1.961,.013,.055,2,.095);for(let y=0;y<3;y++)F(h,T,0,1.48+y*.48,.045,1.58,.035,.048)}if(i===0||i===3){$(x,S,-.21,3.081,6.766,2.21,3.081,6.766,.023);for(let _ of Zt){fe(x,S,1+_*1.21,3.081,6.766,.046);let F=new yn(1,1,31,23),y=F.attributes.position;for(let b=0;b<y.count;b++){let w=y.getX(b),z=y.getY(b)+.5,R=lo(26*w),V=1-hs(-31*(z-.38)**2);y.setXYZ(b,1+_*(.926+w*(.135+.317*V)-.076*V),.279+z*2.788+.039*R*(1-z)**7,-6.752+(.03+.042*V)*R+.055*wr(6*z))}F.computeVertexNormals(),K(M,i===0?10367009:15782290,0,0,0,F),C(x,S,1+_*.925,1.34,6.715,.112,.016,0,Ji),$(x,S,1+_*1.014,1.36,6.662,1+_*1.096,1.106,6.641,.007),Y(x,S,1+_*1.096,1.049,6.641,.013,.037,.122)}}let Q=new ft,G=[];for(let _=0;_<(n?380:750);_++){let F=c()*2;G.push(.22+c()*1.565-1.62*F,.985+c()*1.911-F,-7+F*2.147)}Q.setAttribute("position",new $e(G,3));let P=new jt({transparent:!0,depthWrite:!1,blending:Hi,uniforms:{t:{value:0}},vertexShader:`
 uniform float t;varying float a;
 void main(){vec3 p=position;p.x+=.05*sin(.77*t+p.z*6.);p.y+=.08*sin(.37*t+p.x*7.);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(4./(-mv.z),.85,2.6);a=.37*abs(sin(t+position.y*3.))*smoothstep(.5,2.,-mv.z);}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.78,.44,a*(1.-smoothstep(.03,.5,length(gl_PointCoord-.5))));}"}),ee=new cr(Q,P);ee.onBeforeRender=()=>P.uniforms.t.value=performance.now()*.001,r.add(ee),we(1,2.14,6.58,16768689,6.7,6.1),we(3.63,2.25,3.2,16772820,5.65,6.2);let j=new ut(new ei(25,32,16),new jt({side:en,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float a=atan(d.x,-d.z);
  float h=d.y+.061*sin(10.*a)+.026*sin(19.*a);
  vec3 c=mix(vec3(3.4,2.84,2.22),vec3(1.24,1.86,2.39),smoothstep(0.,.3,d.y));
  c=mix(vec3(.94,.84,.50),c,smoothstep(-.074,-.066,h));
  c=mix(vec3(.44,.46,.232),c,smoothstep(-.09,-.08,h+.064*cos(a*13.)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));j.position.set(0,1.5,-3.5),r.add(j);let ce=new hn;r.add(ce);let _e=(_,F,y,b,w,z,R)=>{let V=new Ti({color:R}),te=new ut(new li(1,1),V);te.position.set(_,F,-y),te.scale.set(b,w,z),ce.add(te)};for(let _=0;_<6;_++){let F=-6+_*2.32,y=13+c()*4;for(let b=0;b<3;b++)_e(F+c()*.7,-.25+c()*.77,y+c(),.4,1.35+c()*1.36,.38,l([8816210,10719582,7565633]))}for(let _=0;_<9;_++)_e(8+c()*4,-.25+c(),c()*14-2,.45,1.4+c()*.9,.38,7827524);for(let _ of Zt)k(h,v,_*3.975,.08,3.5,.06,.16,7),k(h,v,0,.08,3.5+_*3.47,8,.16,.061),k(h,T,_*.689,1.145,.083,.135,2.29,.172),k(h,v,_*.693,1.145,.184,.182,2.29,.054);let oe=[10316604,14396272,12226149,8951941][i];for(let _ of Zt){for(let F of Zt)X(3.971*_,1.75,3.5+F*3.47,.063,3.5,.062);k(h,oe,_*3.975,.462,3.5,.037,.826,7),k(h,oe,_*2.374,.462,.025,3.207,.826,.041);for(let F of[.171,.805,.874])k(h,F===.805?v:T,_*3.94,F,3.5,.082,.059,7),k(h,F===.805?v:T,_*2.412,F,.066,3.185,.057,.082);for(let F=0;F<8;F++)k(h,oe,_*3.942,.493,.126+F*.963,.061,.632,.072);for(let F=0;F<4;F++)k(h,oe,_*(1.009+F*.928),.493,.064,.071,.632,.057)}X(0,2.305,.119,1.655,.18,.207),X(0,2.41,.143,1.762,.055,.246),k(h,T,0,1.12,.048,1.24,2.24,.08);for(let _ of Zt)for(let F of[.57,1.661])X(_*.292,F,.095,.502,.891,.035),k(h,16038271,_*.292,F,.122,.427,.814,.038);k(x,D,.475,1.028,.154,.076,.248,.032),fe(x,S,.475,1.093,.202,.045);for(let _ of[.42,1.86])k(x,D,-.443,_,.166,.368,.052,.024);function A(_,F,y){Y(x,S,_,F+.017,y,.092,.074,.034),Y(x,S,_,F+.106,y,.01,.031,.156),Y(x,S,_,F+.197,y,.046,.031,.057),Y(M,16770211,_,F+.312,y,.022,.024,.2),fe(d,16777164,_,F+.446,y,.013,.041,.013)}function Z(_,F,y,b,w){de(_-y/2,_+y/2,F-b/2,F+b/2),k(h,T,_,w-.04,F,y,.08,b),X(_,w-.102,F,y-.059,.056,b-.06);for(let z of Zt)for(let R of Zt){let V=_+z*(y*.5-.119),te=F+R*(b*.5-.11);Y(h,T,V,w*.4,te,.056,.034,w*.8),k(h,T,V,w-.18,te,.126,.209,.126);for(let W of[.056,w-.3,w-.238])Y(h,v,V,W,te,.059,.062,.041)}}function ie(_,F,y=0){if(Z(_,F,.45,.429,.454),y){for(let b of Zt)X(_+.19*b,.717,F+.177*y,.05,.58,.04);for(let b of[.641,.83,.917])k(h,T,_,b,F+.177*y,.39,.059,.032)}}function re(_,F,y,b=.23,w=12936761){let z=[[.002,0],[.23,0],[.29,.01],[.389,.47],[.33,.66],[.175,.82],[.172,.94],[.222,.991],[.14,.991],[.11,.84],[.01,.6]].map(([R,V])=>new Ze(R*b,V*b));K(m,w,_,F,y,new fr(z,16)),C(m,w,_+b*.348,F+b*.655,y,b*.209,b*.047);for(let R of[.51,.59])C(m,I,_,F+R*b,y,(.55-.354*R)*b,.013*b,0,Ji)}function q(_,F,y,b){k(h,T,_,y-.039,F,b,.078,.419);for(let w of Zt)$(h,v,_+w*b*.39,y-.296,F+.178,_+w*b*.39,y-.072,F-.117,.04)}function Re(_,F,y,b){let w=_===1,z=_===2;function R(V,te,W,le,xe,ve,pe,Ne){k(V,te,F+(w?xe:W),le,y+(w?W:z?xe:-xe),w?Ne:ve,pe,w?ve:Ne)}de(F-(w?0:b/2),F+(w?.47:b/2),y-(w?b/2:z?0:.47),y+(w?b/2:z?.47:0)),R(h,5519910,0,1.435,.047,b,2.87,.072);for(let V of[.115,.56,2.93])R(h,T,0,V,.25,b+.066,.071,.498);R(h,v,0,.25,.245,b,.5,.42);for(let V of Zt)R(h,T,V*.236*b,.325,.472,b*.44,.316,.031),R(h,v,V*.236*b,.325,.496,b*.389,.259,.024),R(x,S,V*.09,.371,.516,.036,.039,.046),R(h,11696466,V*(b-.09)/2,1.72,.249,.09,2.421,.4),R(h,T,V*(b-.09)*.5,1.72,.461,.048,2.27,.031);for(let V=0;V<6;V++){let te=.6+V*.386;R(h,13734738,0,te,.247,b,.041,.391);let W=[8204833,9980718,10252354,4339497,3695971,5910060,11969650,9648436,4209202],le=l(W),xe=.235+c()*.089;for(let ve=-b/2+.105;ve<b/2-.15;){let pe=.04+c()*.073;c()<.4&&(le=l(W),xe=.226+c()*.098);let Ne=xe+.029*c(),J=.38+c()*.051;if(ve+pe>=b/2-.086)break;R(M,le,ve+pe/2,te+.021+Ne*.5,J-.125,pe,Ne,.25);for(let Te of[.186,.866])R(x,13410393,ve+pe/2,te+.021+Ne*Te,J+.003,pe*.948,.008,.008);c()>.27&&(R(M,3679776,ve+pe/2,te+.021+Ne*.67,J+.002,pe*.865,.049,.007),R(x,14988381,ve+pe/2,te+.021+Ne*.67,J+.007,pe*.676,.007,.006)),ve+=pe+.004}}}if(i===0){for(let R=0;R<3;R++)Re(1,-4,1.06+R*2.094,2.059);Re(0,-2.667,7,1.62),Re(0,-.975,7,1.65),Re(0,2.968,7,1.68);for(let R of[-2.331,2.331])Re(2,R,0,2.26);Z(-.829,4.504,2.314,1.146,.819),ie(-.91,5.371,1);for(let R of[-1.53,-.126])k(h,v,R,.637,4.032,.59,.184,.143),k(h,T,R,.64,3.946,.523,.128,.038),fe(x,S,R,.64,3.901,.035);A(-1.66,.819,4.228),we(-1.661,1.274,4.24,16751946,.669,2.18);for(let R=0;R<4;R++){let V=.83+R*.072;k(M,I,.012,V+.031,4.284,.34,.055,.216);for(let te of Zt)k(M,[8402218,11366465,3232588,5515288][R],.012,V+.031+te*.032,4.284,.352,.012,.232)}fe(x,3484965,-1.236,.875,4.664,.064,.068,.064),Y(x,S,-1.236,.935,4.664,.041,.041,.022),$(M,I,-1.236,.942,4.664,-1.413,1.331,4.73,.003);for(let R=0;R<19;R++){let V=R/18;$(M,16773847,-1.301-.105*V,1.084+.23*V,4.694+.035*V,-1.308-.105*V-.03*wr(V*3.1415),1.111+.23*V,4.694+.035*V,.008)}for(let R of Zt){k(M,7484196,-.848+R*.129,.849,4.67,.262,.059,.36,R*.089),k(M,I,-.848+R*.129,.876,4.67,.25,.021,.332,R*.089);for(let V=0;V<12;V++)k(M,8739896,-.848+R*.129,.889,4.57+V*.017,.139+.054*c(),.003,.003,R*.089)}let _=3,F=5.59;de(2.584,3.416,5.174,6.006),Y(h,T,_,.434,F,.086,.051,.765);for(let R of[.076,.754])Y(h,v,_,R,F,.222,.272,.108);C(x,S,_,1.167,F,.431,.027,0,Ji),C(x,S,_,1.167,F,.39,.017,.335);let y=new ei(.354,86,48),b=y.attributes.position,w=[];for(let R=0;R<b.count;R++){let V=b.getX(R)*15,te=b.getY(R)*19,W=b.getZ(R)*15,le=wr(V+te*.49)+lo(te+wr(V*2)+W*.6)+.52*lo(3*W+te*1.94)+.44*wr(W*6.09-V*4.37)+c()*.49,xe=new qe(le>.51?15252596:le>.15?12492126:5146749);w.push(xe.r,xe.g,xe.b)}y.setAttribute("color",new $e(w,3));let z=new ut(y,new Pt({vertexColors:!0}));z.position.set(_,1.167,-F),z.castShadow=z.receiveShadow=!0,r.add(z);for(let R=-2;R<=2;R++)C(x,S,_,1.167+.355*wr(R*.383),F,.355*lo(R*.383),.003,0,Ji)}else if(i===1){de(-3.48,-.45,5.863,7),k(u,13078884,-1.949,.134,6.477,3.04,.267,1.15),k(p,2365975,-1.949,.935,6.96,2.24,1.35,.105),K(p,16767916,-1.949,2.688,6.678,new pn(.74,1.958,1.67,4).rotateY(.7854),1,1,.286);for(let b of Zt){k(u,13868915,-1.949+b*1.201,.942,6.605,.314,1.427,.759);for(let w of[.395,1.498])k(u,I,-1.949+b*1.201,w,6.608,.437,.172,.809)}X(-1.949,1.689,6.571,2.951,.226,.962),k(u,I,-1.949,1.864,6.516,3.103,.145,1.076);for(let b of Zt)re(-1.949+1.308*b,1.937,6.211,.346,13005633);$(x,D,-1.949-1.23,1.426,6.422,-1.949+1.23,1.426,6.422,.023);for(let b of Zt){let w=-1.949+.501*b;$(x,D,w,1.447,6.426,w,.992,6.426,.012),fe(x,b>0?12014624:D,w,.798,6.426,.268,.191,.259),C(x,D,w,.889,6.426,.241,.024,0,Ji);for(let z of Zt)$(x,D,w+.229*z,.861,6.426,w,1.069,6.426,.015)}for(let b=0;b<12;b++){let w=-1.949+c()*1.726-.863,z=6.179+c()*.433;Y(h,D,w,.343,z,.065,.052,.516,Ji,c()*.6),fe(m,14501155,w,.368,z,.073,.051,.067)}let F=we(-1.949,.549,6.038,16740392,3.78,3.691),y=new ut(new yn(1.829,.698),new jt({transparent:!0,depthWrite:!1,side:Mt,blending:Hi,uniforms:{time:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;
   float rand(vec2 u){return fract(sin(dot(u,vec2(115.57,93.39)))*3716.544);}
   float noise(vec2 uv){vec2 a=floor(uv),b=fract(uv);b=b*b*(3.-2.*b);return mix(mix(rand(a),rand(a+vec2(1.,0.)),b.x),mix(rand(a+vec2(0.,1.)),rand(a+1.),b.x),b.y);}
   void main(){
    vec2 q=vec2(p.x*19.+p.y*sin(p.y*8.+time*3.),p.y*2.-time*2.1);
    float n=noise(q+.4*noise(2.*q))+.45*noise(q*3.4)+.23*noise(5.2*q);
    float f=max(0.,n-.23-1.16*p.y)*smoothstep(.0,.12,p.y)*smoothstep(.0,.1,min(p.x,1.-p.x));
    gl_FragColor=vec4(vec3(1.82,.83*f,.112*f),smoothstep(.0,.81,f));
   }`}));y.position.set(-1.949,.687,-6.146),y.onBeforeRender=()=>{let b=performance.now()*.001;y.material.uniforms.time.value=b,F.intensity=3.62+.26*wr(9*b)+.32*lo(b*16.15)},r.add(y),Z(.416,3.815,2.135,.986,.787),ie(-.237,3.058,-1),ie(.998,4.618,1),ie(1.881,3.857);for(let b=0;b<3;b++){let w=.107+b*.154;fe(m,b===2?13208391:15643249,w,.864,3.908,.098,.078,.216);for(let z=-1;z<=1;z++)$(M,10047522,w-.048,.931,3.926+z*.073,w+.048,.931,3.883+z*.073,.006)}re(-.348,.787,4.016,.344),re(1.036,.787,3.82,.178,16768958);for(let b of Zt)Y(m,13998698,.581+b*.28,.812,3.53,.109,.089,.044);de(-4,-3.38,1.701,5.466);for(let b of[.523,1.231,1.92]){k(h,T,-3.744,b,3.569,.489,.097,3.76);for(let w=0;w<7;w++)re(-3.731,b+.049,2.078+w*.485,.294+.146*c(),l([11228980,14728845,4946292]))}for(let b of[1.782,5.356])X(-3.807,1,b,.19,2,.097);q(2.971,6.765,1.965,1.665);for(let b=0;b<3;b++){let w=2.483+.461*b;Y(x,12869681,w,1.36,6.744,.208,.191,.112,0,Ji),C(x,S,w,1.36,6.68,.204,.013),Y(x,7812113,w,1.36,6.676,.182,.182,.009,0,Ji),C(x,12869681,w,1.36,6.666,.141,.006),$(x,D,w,1.569,6.75,w,1.905,6.75,.024)}}else{ef({box:k,cyl:Y,rod:$,ring:C,block:de,wood:h,stone:u,clay:m,linen:M,metal:x},i);for(let _ of[1.701,2.384]){q(-2.102,6.749,_,3.036);for(let F=0;F<7;F++){let y=-3.329+F*.397;i===3?(Y(h,T,y,_+.165,6.774,.071,.071,.33),Y(M,l([12931639,11893829,5207156,16770238]),y,_+.157,6.774,.132,.132,.249)):F%3===0?re(y,_,6.772,.234):(k(h,T,y,_+.116,6.74,.366,.23,.332),k(x,D,y,_+.126,6.567,.063,.069,.021))}}for(let _ of[-2.59,2.59]){X(_,.421,.395,1.99,.842,.77),de(_-.995,_+.995,0,.784);for(let F of Zt)k(h,T,_+F*.477,.454,.786,.882,.668,.048),fe(x,S,_+F*.152,.476,.827,.043);k(h,T,_,.861,.391,2.081,.084,.817),re(_-.681,.903,.38,.313),A(_+.359,.903,.408)}}let ye=i===0||i===2;k(m,3679254,0,-.047,3.5,8,.081,7);let Ae=ye?34:22,Ee=ye?7:19,Ie=8/Ae,O=7/Ee;for(let _=0;_<Ae;_++)for(let F=0;F<Ee;F++){let y=-4+Ie*(_+.5),b=O*(F+.5),w=1;for(let[R,V,te,W]of s)w=Hc(w,.56+.44*Hc(1,U1(ao(0,y-V,R-y),ao(0,b-W,te-b))*1.35));let z=new qe(ye?i===0?15509865:14069379:l([13272660,14914663,13269588,13930856])).multiplyScalar(w*(.84+.32*c()));k(ye?h:u,z,y,-.012,b,Ie-.005,.024,O-.004)}for(let[_,F]of o){if(!F.index.length){_.dispose();continue}let y=new ft;y.setIndex(F.index);for(let w of["position","color","normal","uv"])y.setAttribute(w,new $e(F[w],w==="uv"?2:3));let b=new ut(y,_);b.receiveShadow=!0,b.castShadow=_!==d,r.add(b)}return o.clear(),{room:r,blocks:s,name:tf[i]}}var Ar=[[-104,1147,936,.2,92,92,92,0,0],[-102,1136,931,15,90,104,69,0,0],[-98,1122,921,24,85,110,53,0,0],[-92,1100,900,32,80,114,34,0,0],[-85,1076,878,40,69,114,12,0,0],[-78,1051,853,46,51,112,-12,0,0],[-71,1025,833,50,35,112,-50,0,0],[-65,1004,814,54,24,114,-60,0,0],[-60,987,801,56,18,118,-67,0,0],[-56,972,786,57,15,118,-70,0,0],[-53,960,773,58,13,116,-72,0,0],[-51,952,767,59,12,117,-73,0,0],[-47,938,753,60,10,120,-74,0,0],[-43,923,740,61,8,121,-75,0,0],[-39,909,724,62,7,120,-76,0,0],[-34,891,705,63,6,118,-77,0,0],[-30,875,689,64,6,116,-78,2,0],[-27,864,679,64.5,5,114,-79,14,0],[-23,849,665,65,5,113,-81,21,0],[-19,832,649,65.7,5,112,-82,23,0],[-15,816,632,66,6,111,-84,22,0],[-10,796,611,67,7,110,-86,20,0],[0,758,575,68,7,109,-89,15,0],[10,719,542,68,9,108,-91,9,0],[18,686,522,67,11,107,-92,4,0],[25,659,510,66,12,107,-93,2,0],[32,631,488,65,12,109,-94,1,1],[38,606,464,65,11,113,-94,1,6],[45,578,440,65,10,115,-94,0,12],[53,545,412,65.5,10,114,-93,0,16],[64,500,369,66.2,10,111,-91,0,20],[76,451,326,66,11,108,-88,0,23],[87,406,279,65,13,102,-83,0,25],[97,365,238,64,15,95,-78,0,25],[104,337,215,63,15,90,-74,0,26],[111,300,192,62,16,94,-69,0,25],[119,242,152,61,16,96,-60,0,23],[128,176,112,60,15,92,-51,0,19],[137,121,78,59,14,85,-37,0,10],[146,67,48,42,12,66,-19,0,5],[151,46,33,24,15,44,1,0,0],[154,40,28,.1,21,21,21,0,0]],{sin:Jt,cos:Nn,exp:B1,abs:fs,max:Tn,min:cl,PI:$i,sqrt:yv}=Math,Ye=(i,e)=>B1(-i*i/(e*e)),Oe=(i,e,t)=>{let n=Tn(0,cl(1,(t-i)/(e-i)));return n*n*(3-2*n)};function ul(i){let e=0;for(;e<Ar.length-2&&Ar[e+1][0]<i;)e++;let t=Ar[Tn(0,e-1)],n=Ar[e],r=Ar[e+1],s=Ar[cl(Ar.length-1,e+2)],o=r[0]-n[0],a=(i-n[0])/o;return n.map((c,l)=>c+a*a*(3-2*a)*(r[l]-c)+o*a*(1-a)*((1-a)*(r[l]-t[l])/(r[0]-t[0])-a*(s[l]-c)/(s[0]-n[0])))}function Wc(i,e){let[t,n,r,s,o,a,c,l,f]=e,h=Jt(i),u=Nn(i),p=fs(i),m=fs(h),M=Oe(-103,-76,t)*Oe(146,102,t),x=s+M*(4.3+3.25*Ye(t+53,24)),d=m*x,v=Ye(t-44,16),T=Ye(t+49,12),S=u>0?o+(a-o)*Math.pow(u,.91):o+(o-c)*u,D=Oe(-47,-82,t)*Oe(-104,-84,t)*Oe(.7,1.92,p);S+=D*(36-o)*.34;let I=x*h+D*h*(2.8*Ye(t+80,17));if(u>0){let Z=Ye(d-31,18)*Ye(t-24,14),ie=Ye(d-31,12.6)*Ye(t-25,6.4),re=Ye(d-12,5.2)*Ye(t+21.6,6.4),q=Ye(t+20,8.4),Re=Ye(d-43,10)*Ye(t-24,6),ye=Ye(d,21)*(1.9*Ye(t+47,3)+1.25*Ye(t+56,3)-1.5*Ye(t+51,1.65));S+=Oe(0,.42,u)*((l+3*q)*Ye(d,7.3+2.4*q)+5.8*re-1.5*Ye(d-10,2.9)*Ye(t+24,1.7)+7.3*Ye(d-43,19)*Ye(t-5,20)+5.2*Ye(d-47,16)*Ye(t-25,18)-8.6*Z+4.8*ie-1.4*Ye(d-31,14)*Ye(t-33,2.4)+1.75*Re+3.6*Ye(d-34,22)*v+1*Ye(d-27,9)*Ye(t-19,1.7)-4.45*Ye(d-36,24)*Ye(t+49,30)-3.65*Ye(d-24,6)*T+ye-1.25*Ye(d,2.3)*Ye(t+36,5)+4*Ye(d-39,24)*Ye(t-70,31)+3.5*Ye(d-42,19)*Ye(t+76,12)+1.8*Ye(d-18,15)*Ye(t+70,10)-1.1*Ye(d-(16-(t+25)*.34),3.5)*Ye(t+42,14))}let U=Oe(97,117,t),H=Oe(.72,1.4,p)*Oe(27,79,t),E=Oe(1.78,2.1,p)*Oe(-70,-14,t),g=Tn(U,H,E),L=Tn(E*(29+24*Oe(-39,46,t))*Oe(133,43,t),H*(16+1.04*f)*Oe(148,78,t)),B=Oe(64,123,t)*Oe(151,117,t),K=Ye(t-117,15)*Ye(p,.85),k=g*Oe(154,134,t)*(2.37*Jt(i*14+1.75*Jt(t*.12))+1.99*Nn(i*16-t*.21)+1.45*Jt(i*27-t*.22+2.8*Jt(i*9+t*.07))+.64*Jt(i*41+t*.38+Jt(t*.18)*2.8)),Y=(34+8*Ye(t-64,34))*Oe(148,78,t)+3*Ye(p-1.8,.4),C=Oe(.9,1.45,p)*Oe(2.42,1.98,p)*Oe(27,53,t)*Oe(146,114,t);L+=C*(Y-L),L+=5.7*Ye(p-1.96,.25)*Ye(t-41,15),L+=17.8*Ye(p-1.63,.24)*Ye(t-37,9),L-=3.55*Ye(p-1.34,.28)*Ye(t-67,26),I+=h*(L+k+B*4.3),S+=u*(g*6.2*Oe(154,139,t)+k+B*1.42)-3.7*K;let $=534-16.3*Ye(t+19,30)-12*Ye(t+64,38)+10*Oe(20,104,t)+I*(4.265+.15*Ye(t-28,26)-.17*Oe(18,70,d)),fe=n-26*Oe(18,104,t)*Oe(148,108,t)+10*Ye(t+49,31);$+=I*(.27*Oe(30,57,t)*Oe(126,98,t)+.08*Oe(87,123,t)),$-=I*(.33*Oe(70,107,t)+.3*Oe(108,133,t))*Oe(.64,1.18,p);let de=862-3.87*S,we=r,X=Oe(-5,13,t)*Oe(58,40,t);de+=X*Oe(1.41,1.05,p)*Tn(0,581+(p-.7)*196-de);let ue=Oe(36,12,S)*Oe(-45,-23,S)*Oe(58,24,t)*Oe(-37,-18,t);de+=(860-3.72*S-de)*ue,we+=(621-t*3.47-we)*ue;let ae=Oe(31,11,S)*Oe(-52,-25,S)*Oe(-11,-26,t)*Oe(-62,-48,t);we+=(751-(t+26)*1.76-we)*ae,de-=15*ae;let Q=Oe(-16,-52,t),G=Oe(.69+.29*X-.24*Q,1.26+.07*X-.265*Q,p),P=Oe(29,57,t)*Oe(151,125,t),ee=Oe(.58,.94,p);de+=P*ee*(735+282*(p-1)-de),t>33&&(de+=21*Oe(35,48,t)*Oe(1.73,1.32,p)),G*=1-.94*P*Oe(1.38,1.04,p);let j=Oe(40,21,t)*Oe(-48,-17,t)*Oe(1.94,1.42,p);de-=j*Tn(0,de-780);let ce=962+1.28*I+5*Nn(.071*t)+8*Jt(.061*I+.061*t),_e=305-t*1.35+13*Jt(.08*I+.036*t)+11*Jt(.052*I-.041*t)+6*Nn(.107*I+.039*t)+64*Oe(55,104,t),oe=Tn(Oe(2.02,2.55,p)*Oe(-87,-54,t),Oe(1.4,2.05,p)*Oe(68,114,t),Oe(126,145,t));oe=Tn(oe,Oe(1.68,1.94,p)*Oe(-75,-32,t)*Oe(45,22,t)),oe=Tn(oe,Oe(949,1017,de)*Oe(-82,-64,t)*Oe(46,13,t)),t<4&&(oe*=Oe(-90,-66,t)),t<34&&(oe=Tn(oe,Oe(1.78,1.98,p)*Oe(-72,-42,t)*Oe(34,28,t)));let A=Oe(18,32,t)*Oe(63,47,t)*Oe(1.36,1.7,p);return we-=A*62,de+=Oe(18,35,t)*Oe(48,37,t)*Oe(1.03,1.31,p)*Oe(1.78,1.32,p)*71,oe=Tn(oe,Oe(1.76,1.95,p)*Oe(-62,-26,t)*Oe(43,24,t)),{x:I,y:t,z:S,u:$,v:fe,sx:de,sv:we,bu:ce,bv:_e,w:G,w2:oe,hair:g,a:p}}function rf(i,e,t,n){let r=new ft,s=[],o=[],a=[],c=[],l=[];for(let f=0;f<=t;f++)for(let h=0;h<=e;h++){let{x:u,y:p,z:m,u:M,v:x,sx:d,sv:v,bu:T,bv:S,w:D,w2:I}=i(h/e,f/t);if(s.push(.001*u,.001*p,.001*m),o.push(M/1086,1-x/1448),a.push(d/1448,1-v/1086,D),c.push(T/1448,1-S/1086,I),h<e&&f<t){let U=h+f*(e+1);l.push(U,U+1,U+e+1,U+1,U+e+2,U+e+1)}}r.setIndex(l);for(let[f,h,u]of[["position",s,3],["uv",o,2],["sideProj",a,3],["rearProj",c,3]])r.setAttribute(f,new $e(h,u));if(r.computeVertexNormals(),n){let f=r.attributes.normal;for(let h=0;h<=t;h++){let u=h*(e+1),p=new se().fromBufferAttribute(f,u).add(new se().fromBufferAttribute(f,u+e)).normalize();f.setXYZ(u,p.x,p.y,p.z),f.setXYZ(u+e,p.x,p.y,p.z)}}return r}function sf(i){let e=new hn,t=i("headFront.webp"),n=i("headSide.webp");t.anisotropy=n.anisotropy=8;let r={value:new Ze},s=new se,o=new qt({map:t,roughness:.83,metalness:0,side:Mt});o.onBeforeCompile=h=>{h.uniforms.profileMap={value:n},h.uniforms.gaze=r,h.vertexShader=`attribute vec3 sideProj,rearProj; varying vec3 vSideProj,vRearProj;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vSideProj=sideProj;vRearProj=rearProj;`),h.fragmentShader=`uniform sampler2D profileMap;uniform vec2 gaze; varying vec3 vSideProj,vRearProj;
`+h.fragmentShader.replace("#include <map_fragment>",`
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
     `)};let a=new qt({map:n,roughness:.82,side:Mt});a.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.27+outgoingLight*.61;
#include <opaque_fragment>`)};function c(h,u){if(u==="Padiglione"){let{uv:m,sideProj:M}=h.attributes;for(let x=0;x<M.count;x++)m.setXY(x,M.getX(x),M.getY(x))}let p=new ut(h,u==="Padiglione"?a:o);p.name=u,p.castShadow=!0,p.receiveShadow=!0,e.add(p)}let l=159,f=Array.from({length:l+1},(h,u)=>ul(-104+258*u/l));c(rf((h,u)=>Wc($i*(2*h-1),f[Math.round(u*l)]),176,l,!0),"Giacomo \xB7 volto"),e.children[0].onBeforeRender=(h,u,p)=>{p.getWorldPosition(s),e.worldToLocal(s);let m=Oe(2.1,1.5,s.length())*Oe(.21,.88,s.normalize().z);r.value.set(Tn(-18,cl(18,s.x*43))*m,Tn(-3.5,cl(3.5,-s.y*29))*m)};for(let h of[1,-1])c(rf((u,p)=>{let m=h*2*$i*u,M=$i*p-$i/2,x=Jt(M),d=1+31*x,v=-4.5-6.5*x+20*Jt(m)*Nn(M)*(1+.14*x),T=74-.31*v+12*Nn(m)*Nn(M)+1.2*x;if(Nn(m)>0){let S=Math.hypot((v+5+6*x)/20,x);T+=Nn(m)*(3.25*Ye(S-.8,.15)-3.8*Ye(S,.4)-2.9*Ye(v-11,6.5)*Ye(d,12))}return{x:h*T,y:d,z:v,u:530+h*T*4.6,v:760-4*d,sx:866-3.96*v,sv:613-d*3.68,bu:0,bv:0,w:1,w2:0}},40,28,!0),"Padiglione");return e.add(O1()),e.add(z1(t)),e}function O1(){let i=217511,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=new ft,n=[],r=[],s=[],o=[],a=12;for(let l=0;l<392;l++){let f=(2*e()-1)*$i,h=fs(f),u=f>0?1:-1,p=h<1.27?121:h<1.99?44:-57,m=p+e()*(146-p),M=u*(.23+.36*e()),x=e()*6.28;h<1.16&&(M=-.45);let d=h<1.16?18*e()+5:(e()-.63)*46,v=1.88+e()*4.76;l%18===0&&(v+=2.5);let T=e();for(let S=0;S<3;S++){let D=n.length/3,I=m+e()*4,U=x+e()*.45,H=1.3+e()+1.45*Oe(1.27,2.2,h),E=(.104+e()*.24)*(S===0?1.6:.78)*(1+.29*Oe(1.64,2.28,h)),g=new qe(2693393).lerp(new qe(7820347),.15*e()+.8*T*T),L=e()*.37;for(let B=0;B<=a;B++){let K=B/a,k=f+M*(K-.5)+.03*Nn(U+4*K),Y=Math.max(-60,Math.min(153.5,I+(d*(K-.5)+H*2.24*Jt(U+6.8*K))*Oe(155,126,I))),C=Wc(k,ul(Y)),ne=Jt(K*$i)*(v+1.74*Jt(K*5+U)+S*.5+1.92)-3,$=new se(Jt(k),.5*(Y-60)/82+2.5*Oe(128,155,Y),Nn(k)).normalize(),fe=new se().crossVectors($,new se(Nn(k),.33,-Jt(k))).normalize().multiplyScalar(E*Jt($i*K)),de=.55+L+.24*Jt(K*6.28+U);for(let X of[-1,1])n.push((C.x+ne*$.x+X*fe.x)*.001,(C.y+ne*$.y+X*fe.y)*.001,(C.z+ne*$.z+X*fe.z)*.001),r.push($.x,$.y,$.z),s.push(g.r*de,g.g*de,g.b*de);let we=D+2*B;B<a&&o.push(we,we+2,we+1,we+1,we+2,we+3)}}}t.setIndex(o);for(let[l,f]of[["position",n],["normal",r],["color",s]])t.setAttribute(l,new $e(f,3));let c=new ut(t,new qt({roughness:.92,vertexColors:!0,side:Mt}));return c.name="Riccioli",c.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.63+outgoingLight*.235;
#include <opaque_fragment>`)},c.receiveShadow=!0,c}function z1(i){let e=new ft,t=[],n=[],r=[],s=[],o=[];function a(p,m){let M=25+(659-m)*.25;for(let T=0;T<2;T++)M+=(ul(M)[1]-m)*.25;let x=ul(M),d=Math.asin((p-534)/275),v;for(let T=0;T<4;T++)v=Wc(d,x),d+=(p-v.u)/(240*Nn(d));return v}let c=9,l=26;for(let p of[1,-1])for(let m=0;m<=c;m++)for(let M=0;M<=l;M++){let x=M/l*2-1,d=Math.pow(Tn(0,1-x*x),.88),v=(p===1?665:395)+73*x,T=667-3*p*x,S=T-35*d-2,D=T+17*d+2,I=m/c,U=a(v,S-8+8*I),H=a(v,S-8+(D-S+8)*I),E=.31+.88*Jt($i*I)*d;t.push(.001*U.x,.001*U.y,.001*(U.z+E)),n.push(.001*H.x,.001*H.y,.001*(H.z+E)),r.push(v/1086,1-(S-14+15*I)/1448);let g=m===c?.23:m===c-1?.58:.75;o.push(g,g,g);let L=t.length/3-1;m<c&&M<l&&s.push(L,L+l+1,L+1,L+1,L+l+1,L+l+2)}for(let p of[1,-1])for(let m=0;m<46;m++){let M=(m/45*1.83-.88)*p,x=Math.pow(Tn(0,1-M*M),.88),d=(p===1?665:395)+73*M,v=667-3*p*M,T=a(d,v-35*x-2),S=a(d,v+17*x+2),D=(.65+.35*Jt(m*57.73))*x,I=t.length/3;for(let U=0;U<3;U++){let H=U/2,E=.35+H*(2.4+2.1*D),g=H*(H*3.15-1.86)*D;for(let B of[-1,1]){let K=(1-H)*B*.092+p*H*(1+.8*p*M);t.push((T.x+K)*.001,(T.y+g)*.001,(T.z+E)*.001),n.push((S.x+K)*.001,(S.y+g-2*H)*.001,(S.z+E)*.001),r.push(d/1086,1-631/1448),o.push(.109,.074,.061)}let L=I+U*2;U<2&&s.push(L,L+2,L+1,L+1,L+2,L+3)}}let f=new $e(t,3),h=new $e(n,3);e.setIndex(s),e.setAttribute("position",h),e.computeVertexNormals(),e.setAttribute("position",f),e.setAttribute("uv",new $e(r,2)),e.setAttribute("color",new $e(o,3)),e.morphAttributes.position=[h];let u=new ut(e,new qt({map:i,roughness:.83,vertexColors:!0,side:Mt}));return u.name="Palpebre",u.receiveShadow=!0,u.material.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,diffuseColor.rgb*.76);
#include <opaque_fragment>`)},u.onBeforeRender=()=>{let p=performance.now()*.001%13.71,m=Math.min(fs(p-3.2),fs(p-7.8),fs(p-12.07));u.morphTargetInfluences[0]=1-Oe(.017,.125,m)},u}var{sin:Ue,cos:nt,abs:ii,PI:kt,sqrt:of,pow:ds,min:fl,max:Ot}=Math,ri=kt*2,Er=(...i)=>new se(...i),Xc=i=>fl(1,Ot(0,i)),st=i=>(i=Xc(i),i*i*(3-2*i)),ot=(i,e,t)=>i+(e-i)*t,co=.843;function hl(i){return e=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],r=i[t+1],s=i[Ot(0,t-1)],o=i[fl(i.length-1,t+2)],a=r[0]-n[0],c=Xc((e-n[0])/a);return n.map((l,f)=>ot(l,r[f],st(c))+a*c*(1-c)*((1-c)*(r[f]-s[f])/(r[0]-s[0])-c*(o[f]-l)/(o[0]-n[0])))}}function af(i=!1){let e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d"),r=n.createImageData(t,t),s=37,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let c=0;c<t;c++)for(let l=0;l<t;l++){let f=4*(c*t+l),h=o()-.5,u=212+20*Ue((l+c)*kt*.5)+10*Ue(c*kt*.5)*nt(l*kt*.5)+44*h+3*Ue((l*31+c*3)*ri/t);r.data[f]=r.data[f+1]=r.data[f+2]=u,r.data[f+3]=255}if(!i)for(let c of[4,16,64]){let l=t/c,f=Float32Array.from({length:l*l},()=>o()-.5);for(let h=0;h<t;h++)for(let u=0;u<t;u++){let p=Math.floor(u/c),m=Math.floor(h/c),M=(p+1)%l,x=(m+1)%l,d=st(u/c-p),v=st(h/c-m),T=22*ot(ot(f[p+m*l],f[M+m*l],d),ot(f[p+x*l],f[M+x*l],d),v),S=4*(u+t*h);r.data[S]+=T,r.data[S+1]+=T,r.data[S+2]+=T}}if(n.putImageData(r,0,0),!i){n.strokeStyle="rgba(255,255,255,.29)";for(let c=0;c<3200;c++){let l=o()*512,f=o()*512,h=1.5+5*o(),u=o()*ri;n.lineWidth=.5+o()*.71,n.beginPath(),n.moveTo(l,f),n.lineTo(l+nt(u)*h,f+Ue(u)*h),n.stroke()}}if(i){n.globalCompositeOperation="multiply";for(let c=-1;c<=8;c++)for(let l=-1;l<=4;l++){n.save(),n.translate(l*128+(c&1)*64,c*64),n.beginPath(),n.moveTo(0,-62);for(let f=0;f<4;f++)n.bezierCurveTo(4,-33,22,-25,35,-21),n.bezierCurveTo(62,-14,54,0,64,0),n.rotate(kt/2);n.strokeStyle="#ad8455",n.lineWidth=4,n.stroke();for(let f=0;f<8;f++)n.rotate(kt/4),n.fillStyle=f%2?"#b48d65":"#9c7346",n.beginPath(),n.ellipse(0,-17,4,f%2?9:14,.08,0,ri),n.fill(),n.lineWidth=2,n.beginPath(),n.ellipse(0,-17,7,f%2?12:18,.08,0,ri),n.stroke();for(let f=0;f<8;f++)n.rotate(kt/4),n.beginPath(),n.moveTo(3,-19),n.bezierCurveTo(12,-35,18,-22,12,-17),n.bezierCurveTo(16,-24,9,-24,6,-14),n.fillStyle=f%2?"#bc9365":"#cfaa80",n.fill(),n.beginPath(),n.arc(0,-39,2.4,0,ri),n.fill();n.restore()}}let a=new On(e);return a.wrapS=a.wrapT=vn,a.colorSpace=Vt,a.anisotropy=4,a}function lf(i,e){let t=(X,ue=0,ae=0,Q=0)=>{let G=new hn;return X?.add(G),G.position.set(ue,ae,Q),G},n=t(),r=t(n,0,co),s=t(r,0,-co),o=af(),a=af(!0);function c(X,ue=null,ae=.86,Q=0){return new qt({map:ue,color:X,roughness:ae,metalness:Q,side:Mt,vertexColors:!0,bumpMap:ue,bumpScale:ue?45e-5:0})}let l=c(2043203,o,.78),f=c(3157296,o),h=c(16768935,a,.45,.12),u=c(1315610,null,.435),p=c(14919052,null,.71),m=c(16775402,o),M=c(12950112,null,.29,.56);function x(X,ue,ae,Q,G,P=1,ee=1,j=!1,ce=!1){let _e=[],oe=[],A=[],Z=[];for(let q=0;q<=Q;q++)for(let Re=0;Re<=ae;Re++){let ye=Re/ae,Ae=q/Q,[Ee,Ie,O,_=1,F=_,y=_]=G(ye,Ae);if(_e.push(Ee,Ie,O),A.push(ye*P,Ae*ee),oe.push(_,F,y),Re&&q){let b=q*(ae+1)+Re;ce?Z.push(b-ae-2,b,b-ae-1,b-ae-2,b-1,b):Z.push(b-ae-2,b-ae-1,b,b-ae-2,b,b-1)}}let ie=new ft;ie.setIndex(Z);for(let[q,Re,ye]of[["position",_e,3],["uv",A,2],["color",oe,3]])ie.setAttribute(q,new $e(Re,ye));if(ie.computeVertexNormals(),j){let q=ie.attributes.normal;for(let Re=0;Re<=Q;Re++){let ye=Re*(ae+1),Ae=ye+ae,Ee=Er().fromBufferAttribute(q,ye).add(Er().fromBufferAttribute(q,Ae)).normalize();for(let Ie of[ye,Ae])q.setXYZ(Ie,Ee.x,Ee.y,Ee.z)}}let re=new ut(ie,ue);return re.castShadow=re.receiveShadow=!0,X.add(re),re}function d(X,ue,ae,Q=32,G=30,P=null,ee=3){let j=hl(ae);return x(X,ue,Q,G,(ce,_e)=>{let oe=ri*ce,[A,Z,ie,re,q]=j(ot(ae[0][0],ae.at(-1)[0],_e));return P?P(oe,A,Z,ie,re,q,_e):[re+Z*Ue(oe),A,q+ie*nt(oe)]},ee,ee,!0)}function v(X,ue,ae,Q,G,P,ee,j,ce=1,_e=0,oe=16){return x(X,ue,oe,Math.ceil(oe*.72),(A,Z)=>{let ie=A*ri,re=(Z-.5)*kt,q=P*Ue(ie)*nt(re),Re=ee*Ue(re);return[ae+q*nt(_e)-Re*Ue(_e),Q+Re*nt(_e)+q*Ue(_e),G+j*nt(ie)*nt(re),ce]},1,1,!0)}function T(X,ue,ae,Q,G=.55,P=20){let ee=new hr(ae.map(_e=>Er(..._e))),j=ee.computeFrenetFrames(P,!1),ce=ee.getSpacedPoints(P);x(X,ue,6,P,(_e,oe)=>{let A=Math.round(oe*P),Z=ri*_e;return[...ce[A].clone().addScaledVector(j.normals[A],Q*nt(Z)).addScaledVector(j.binormals[A],Q*Ue(Z)).toArray(),G]},1,3,!0)}function S(X){let ue=new Map;for(let ae of[...X.children])if(ae.isMesh){let Q=ae.material;ue.has(Q)||ue.set(Q,[]),ue.get(Q).push(ae.geometry),X.remove(ae)}for(let[ae,Q]of ue){let G=new ut(di(Q),ae);G.castShadow=G.receiveShadow=!0,X.add(G),Q.forEach(P=>P.dispose())}}let D=e.children[0]?.material?.map,I=D?c(16774635,D,.76):p;D&&(I.bumpMap=null);let U=d(s,I,[[1.32,.076,.069,0,.026],[1.39,.058,.059,0,.043],[1.47,.053,.054,0,.071],[1.537,.055,.054,0,.077]],32,14,(X,ue,ae,Q,G,P,ee)=>{let j=.0015*nt(6*X+4*ee)+7e-4*Ue(ee*51+Ue(X*6)),ce=1.04-.31*st((ee-.62)*2.6)-.22*Ot(0,nt(X))-.035*nt(X*6+ee*3)-.2*st((.45-ee)*8);return[G+(ae+j)*Ue(X),ue,P+(Q+j)*nt(X),ce,ce*.93,ce*.88]});if(D){let{uv:X,position:ue}=U.geometry.attributes;for(let ae=0;ae<ue.count;ae++)X.setXY(ae,(539+3400*ue.getX(ae))/1086,1-(1242+1170*(1.419-ue.getY(ae)))/1448)}let H=hl([[.84,.138,.096,.004],[.89,.15,.098,.005],[.98,.126,.093,.012],[1.045,.128,.088,.011],[1.155,.146,.095,.017],[1.217,.158,.103,.016],[1.28,.164,.101,.015],[1.335,.14,.08,.017],[1.385,.055,.056,.052]]);function E(X,ue){let[,ae,Q,G]=H(ue),P=.0025*Ue(102*ue+4*X)*st((1.19-ue)*8);return[(ae+P)*Ue(X),ue,(Q+P)*nt(X)+G]}x(s,h,40,45,(X,ue)=>{let ae=ot(-kt,kt,X),[Q,G,P]=E(ae,ot(.932,1.35,ue));return G+=(Ot(0,.024-.071*ii(ae))+.012*st((ii(ae)-.29)*4))*(1-ue)**8,P+=.0021*Ue(G*135+Ue(ae*3)*2)*Ot(0,nt(ae))*st((1.16-G)*8),[Q,G,P,.48+.65*Ot(0,nt(ae))-.17*st((ii(ae)-.29)*7)]},4.1,2.05,!0),x(s,m,24,24,(X,ue)=>{let ae=(2*X-1)*(.04+.46*ue),Q=ot(1.172,1.368,ue),[G,,P]=E(ae,Q);return[G,Q,P+.004+Ue(X*kt*10)*8e-4,1.18+.09*Ue(X*kt*10)-.4*ue**3]},.85,1.5);for(let X of[-1,1])x(s,h,6,25,(ue,ae)=>{let Q=ot(1.17,1.31,ae),G=X*(.028+.391*ae+.117*ue),[P,,ee]=E(G,Q);return[P,Q,ee+.007+.005*ue,1.25-.53*ue]},.18,1.32,!1,X<0);T(s,h,[[.008,.944,.106],[.008,.985,.111],[.008,1.04,.104],[.008,1.173,.117]],.0021,.55);for(let X=0;X<6;X++){let ue=.966+X*.037;v(s,M,0,ue,E(0,ue)[2]+.006,.006,.006,.004,1,0,12)}for(let X of[-1,1]){let ue=(ae,Q)=>{let G=ot(1.174,1.31,Q),P=X*(.029+.376*Q+ae),[ee,,j]=E(P,G);return[ee,G,j+.008+.005*ae/.117]};T(s,h,Array.from({length:20},(ae,Q)=>ue(.012,Q/19)),.0015,1.39,24),T(s,h,Array.from({length:20},(ae,Q)=>ue(.105,Q/19)),.0013,.47,24),x(s,h,12,3,(ae,Q)=>{let[G,P,ee]=E(X*(.138+.32*ae),1.009+.009*ae+.007*Q);return[G,P,ee+.006,.4+.76*Q]},.26,.033,!1,X<0)}d(s,m,[[1.325,.072,.069,0,.044],[1.377,.07,.065,0,.057],[1.398,.065,.069,0,.058]],44,16,(X,ue,ae,Q,G,P,ee)=>[ae*Ue(X),ue-.035*nt(X)*ee**2,P+Q*nt(X),.78]);for(let X of[-1,1]){let ue=function(ae,Q){let G=ot(.202,kt,ae),P=1-st(ae*3.6),ee=.068-.005*ae+.008*Q+.008*Q*P,j=1.374+.009*ae+(.041+.032*Ue(kt*ae)+.008*ae)*Q+.007*ae**2,ce=X*(ee*Ue(G)+.01*P*Q),_e=.059+ee*nt(G)+(.004+.03*Q*Q)*P;return[ce,j,_e,1.02+.33*Q-.25*ae+.16*P]};x(s,m,25,13,ue,1.1,.62,!1,X<0),T(s,m,Array.from({length:25},(ae,Q)=>ue(Q/24,1).slice(0,3)),85e-5,1.1,24)}let g=c(2434347,o,.37);g.bumpScale=19e-5,d(s,g,[[1.31,.069,.063,0,.054],[1.337,.091,.087,0,.052],[1.367,.083,.09,0,.054],[1.398,.084,.095,0,.055]],68,33,(X,ue,ae,Q,G,P,ee)=>{let j=ee*25+2*Ue(X*2+.9*ee)+1.47*Ue(6*X+ee*5),ce=(.003*Ue(j)+.0015*nt(5*X-ee))*(1-.6*ee**3);return[(ae+ce)*Ue(X),ue-.004*nt(X)+8e-4*Ue(X*5+ee*4)-.002*Ue(2*X+.9),P+(Q+ce)*nt(X),.76+.47*Ue(j)]});for(let X of[-1,1])for(let ue=0;ue<2;ue++)x(s,g,22,20,(ae,Q)=>{let G=.006+.013*Q+.003*Ue(Q*kt*2+ue),P=ri*ae,ee=nt(P)*G+.004*Ue(P*3+ue),j=Ue(P)*(.007+Q*.007+.003*Ue(Q*11+ue))+.005*Ue(12*Q+3*P);return[X*(.008+Q*.049+.005*Ue(P)*Q+.006*Ue(1.4*Q*kt)),1.331+ee+(.009-ue*.026)*Q+.003*X,.155+j-.009*Q-.009*ue,.86+.31*Ue(P*3)]},1,1,!0,X>0);v(s,g,.001,1.33,.157,.017,.019,.014,.86,.2,24);for(let X=0;X<4;X++)T(s,g,[[-.012+X*.006,1.344,.162],[-.008+X*.006,1.329,.17],[-.003+X*.006,1.312,.161]],.0028,1.35,12);let L=hl([[.442,.217,.166,-.033,.54],[.55,.213,.154,-.029,.528],[.72,.199,.152,-.013,.52],[.874,.178,.127,.001,.47],[.97,.151,.11,.008,.433],[1.04,.143,.104,.009,.424],[1.16,.167,.113,.012,.45],[1.255,.188,.113,.012,.437],[1.304,.196,.103,.008,.442],[1.332,.183,.096,.008,.5],[1.365,.136,.089,.018,.64],[1.392,.081,.077,.05,.58]]),B=(X,ue,ae)=>{let[,Q,G,P,ee]=L(ae),j=ot(ee,kt,ue),ce=X*j,_e=st((.947-ae)*2.55),oe=.0058*_e*Ue(j*19+.6*Ue(ae*15+j))+.011*_e*Ue(10.45*j+1.1*ae)+.0015*Ue(j*7+ae*56)*st((1.3-ae)*10);oe+=.0016*Ue(11*j+Ue(ae*5))-.006*Ot(0,1-ii(j-2.09)*15)*(1-st((ae-1.2)*9)),oe+=.004*st((ae-1.11)*9)*Ue(7*j+3*ae),oe+=.0037*Ue(ae*35+16*j+Ue(j*7))*st((ae-.96)*8)*st((1.31-ae)*12),oe+=.0038*Ue((1.1-ae)*42-8*j+Ue(ae*20))*st((ae-.9)*8)*st((1.24-ae)*11),oe+=.0016*nt(12*j+6*ae)*st((1.35-ae)*12),oe+=.0025*Ot(0,1-ii(j-2.7)*37)*_e,oe+=.0026*nt(ae*69+6*j+Ue(j*4.7))*st((ae-1.17)*11)*st((1.35-ae)*21);let A=ae+(.009*Ue(j*8)+.005*Ue(j*3))*st((.55-ae)*9);return[(Q+oe)*Ue(ce)+X*.0034*_e,A,P+(G+oe)*nt(ce),.91+13*oe-.33*st((ae-1.32)*10)-.25*ds(Ot(0,Ue(j)),7)-.16*ds(Ot(0,-nt(j)),950)]},K=[];for(let X of[-1,1]){let _e=function(A,Z,ie,re){let q=Array.from({length:28},(Re,ye)=>{let Ae=ye/27,Ee=ot(.965,Z,Ae),[Ie,O,_]=B(X,A+.065*Ue(Ae*3.08)+ie,Ee);return[Ie,O,_-83e-5]});T(s,l,q,re?.0016:.0011,re?.31:1.52,36)},ue=x(s,l,62,77,(A,Z)=>B(X,A,ot(.442,1.392,Z)),3.1,5,!1,X<0);K.push([X,ue]),s.remove(ue);let ae=hl([[1.081,.43,.431],[1.14,.434,.651],[1.235,.446,.882],[1.251,.452,.956],[1.263,.459,.637],[1.27,.463,.89],[1.325,.489,.802],[1.369,.62,.663]]),Q=(A,Z)=>{let ie=ot(1.081,1.369,Z),[,re,q]=ae(ie),Re=ot(re,q,A),ye=L(ie)[4],[Ae,,Ee]=B(X,(Re-ye)/(kt-ye),ie);return[Ae,ie,Ee+.005+.011*Ue(A*kt*.96),1.41-.58*A]};x(s,l,20,66,Q,.54,1.97,!1,X<0);let G=Array.from({length:64},(A,Z)=>Q(.991,Z/63).slice(0,3));T(s,l,G,.0024,.55,64);let P=Array.from({length:64},(A,Z)=>Q(.949,Z/63).slice(0,3));T(s,l,P,.0011,1.53,64);for(let A=0;A<4;A++){let Z=.978+A*.051,[ie,,re]=B(X,.101,Z);v(s,u,ie,Z,re+.001,.0109,.011,.004,.54,0,12),v(s,M,ie,Z,re+.004,.009,.0096,.005,.93,0,14)}let ee=(A,Z,ie,re,q=.0014,Re=.5)=>T(A,l,Array.from({length:18},(ye,Ae)=>B(X,Z,ot(ie,re,Ae/17)).slice(0,3)),q,Re,24);ee(s,.67,.905,1.322,.0014,.5),ee(s,.003,.891,1.35,.0018,1.16);let[j,,ce]=B(X,.675,.966);_e(.677,1.288,0,!0),_e(.677,1.288,.008,!1),_e(.677,1.288,-.008,!1);let oe=Array.from({length:25},(A,Z)=>{let ie=Z/24,[re,q,Re]=B(X,.995-.389*ie,1.347-.067*ie-.009*Ue(kt*ie));return[re,q,Re-.0012]});T(s,l,oe,.0017,.44,28),v(s,M,j,.966,ce-.004,.009,.009,.004,.89),T(s,l,Array.from({length:12},(A,Z)=>B(X,.611+.389*Z/11,.962).slice(0,3)),.0021,.54),X===1&&ee(s,1,.96,1.348,.0017,.25),ee(s,.989,.96,1.348,.00115,1.57)}d(s,l,[[1.275,.108,.098,0,.022],[1.339,.11,.095,0,.028],[1.445,.095,.098,0,.049]],55,26,(X,ue,ae,Q,G,P,ee)=>{let j=.654+X*(1-.654/kt);return[ae*Ue(j),ue-(.105*Ot(0,nt(j))+.018*Ot(0,-nt(j)))*ee,P+Q*nt(j),.68+.37*ee]},2),d(s,f,[[.816,.074,.065,0,.003],[.858,.115,.08,0,.004],[.895,.132,.094,0,.004],[.967,.122,.087,0,.012]],42,20,(X,ue,ae,Q,G,P,ee)=>[ae*Ue(X),ue,P+(Q+.0018*Ue(X*12+3*ue))*nt(X),.979-.06*ee+.1*Ue(13*X+ue*.9)-.22*Ot(0,nt(X))**200]),S(s);let k=K.map(([X,ue])=>{s.add(ue);let ae=ue.geometry.attributes.position;return[X,ae,ae.array.slice()]}),Y=[],C=[];function ne(X,ue,ae,Q){let G=ue.geometry.attributes.position,P=ue.geometry.attributes.normal,ee=G.array.slice(),j=P.array.slice(),ce=new Float32Array(G.count);for(let _e=0;_e<G.count;_e++)ce[_e]=st((ae+Q*.5-ee[3*_e+1])/Q);return function(_e,oe){let A=_e.elements,Z=oe.elements;for(let ie=0;ie<G.count;ie++){let re=ie*3,q=ee[re],Re=ee[re+1],ye=ee[re+2],Ae=j[re],Ee=j[re+1],Ie=j[re+2],O=ce[ie];for(let _=0;_<3;_++){let F=ot(A[_],Z[_],O),y=ot(A[_+4],Z[_+4],O),b=ot(A[_+8],Z[_+8],O);G.array[re+_]=F*q+y*Re+b*ye+ot(A[_+12],Z[_+12],O),P.array[re+_]=F*Ae+y*Ee+b*Ie}}G.needsUpdate=P.needsUpdate=!0}}for(let X of[-1,1]){let ae=function(oe,A,Z,ie,re,q,Re,ye){let Ae=Math.sign(Ue(oe))*ds(ii(Ue(oe)),.76);return[re+Z*Ae*(1+.15*nt(oe)),A+.006*Ot(0,nt(oe))**8,q+ie*Math.sign(nt(oe))*ds(ii(nt(oe)),.84),ye]},ue=t(n);d(ue,u,[[0,.034,.038,0,-.038],[.004,.039,.042,0,-.038],[.021,.039,.042,0,-.037],[.025,.032,.039,0,-.037]],24,8,(...oe)=>ae(...oe,.42)),d(ue,u,[[.003,.042,.083,0,.103],[.009,.048,.091,0,.103],[.019,.047,.131,0,.059],[.023,.049,.136,0,.059],[.028,.047,.134,0,.059]],36,12,(...oe)=>ae(...oe,.58)),d(ue,u,[[.025,.046,.134,0,.059],[.04,.045,.13,0,.057],[.064,.041,.101,0,.035],[.09,.038,.073,0,.01],[.115,.032,.039,0,0],[.129,.023,.026,0,.004]],36,21,(...oe)=>ae(...oe,.92));for(let oe=0;oe<5;oe++){let A=.066+.008*oe,Z=.134-.013*oe;T(ue,u,[[-.02,A-.005,Z-.012],[0,A+.002,Z],[.02,A+.004,Z-.012]],.00145,.83,6)}T(ue,u,Array.from({length:18},(oe,A)=>{let Z=A/17*kt;return[.044*nt(Z),.034+.027*Ue(Z),.121+.023*Ue(Z)]}),.0011,.44,18);for(let oe=0;oe<4;oe++){let A=.067+.008*oe,Z=.136-.013*oe;T(ue,u,[[.021,A-.004,Z-.013],[0,A+.006,Z-.003],[-.021,A+.011,Z-.027]],.0015,1.28,7)}S(ue);let Q=t(n),G=d(Q,f,[[-.795,.055,.066,0,-.003],[-.752,.058,.069,0,-.002],[-.714,.054,.063,0,-.001],[-.573,.06,.062,0,-.005],[-.488,.061,.066,0,-.006],[-.414,.061,.067,0,.003],[-.365,.063,.067,0,.003],[-.257,.074,.081,0,0],[-.145,.078,.089,0,0],[-.055,.078,.095,0,0],[.014,.073,.09,0,0],[.055,.062,.077,0,0]],28,49,(oe,A,Z,ie,re,q,Re)=>{let ye=.0028*Ue(6*oe-4*A)+9e-4*Ue(17*oe+6*A);return ye+=(.0019+.0035*Ot(st((-A-.64)*9),st((.08-ii(A+.397))*14)))*Ue(114*A+4*Ue(oe*2-A*8)),ye+=.0015*Ue(A*161+5*Ue(oe-A*7)),ye*=.71,[(Z+ye)*Ue(oe),A+.005*Ue(2*oe+A*17),(ie+ye)*nt(oe),.96+ye*13-.19*Ot(0,-nt(oe))-.21*ds(Ot(0,X*Ue(oe)),70)]},3),P=ne(Q,G,-.399,.157);C.push({s:X,shoe:ue,pant:P});let ee=t(s),j=t(s),ce=d(ee,l,[[-.551,.045,.052,0,0],[-.548,.047,.054,0,0],[-.537,.048,.055,0,0],[-.45,.048,.057,0,0],[-.369,.051,.062,0,0],[-.294,.051,.059,0,0],[-.249,.051,.057,0,0],[-.184,.053,.063,0,0],[-.111,.059,.071,0,0],[-.039,.065,.077,0,0],[.006,.06,.069,0,0],[.029,.048,.062,0,0],[.043,.024,.037,0,0],[.047,.001,.001,0,0]],32,47,(oe,A,Z,ie,re,q,Re)=>{let ye=st((.119-ii(A+.281))*10),Ae=.0015*Ue(9*oe+4*A)+.0015*Ue(3*oe+24*A)+.0041*ye*Ue(118*A+4*Ue(oe*2+A*4))+.0015*Ue(51*A-3*oe);return Ae*=st((A+.55)*19)*st((.049-A)*19),[(Z+Ae)*Ue(oe),A+.004*(1-X*Ue(oe)*st(Z*17))*st((A+.07)*8),(ie+Ae)*nt(oe),.97+16*Ae-.22*Ot(0,-X*Ue(oe))-.1*Ot(0,-nt(oe))-.13*ds(Ot(0,-nt(oe)),40)]},2.78);ce.geometry.scale(.953,.932,.955);let _e=ne(ee,ce,-.27,.137);d(j,m,[[-.015,.035,.043,0,0],[-.01,.038,.046,0,0],[.029,.038,.046,0,0]],24,5),d(j,p,[[-.121,.011,.031,0,-.003],[-.108,.018,.039,0,-.003],[-.085,.021,.043,0,-.001],[-.05,.023,.038,0,.001],[-.031,.02,.029,0,0],[.018,.025,.034,0,0]],22,15,(oe,A,Z,ie,re,q,Re)=>[Z*Ue(oe),A,q+ie*nt(oe),.85-.3*Re**6+.061*X*Ue(oe)]);for(let oe=0;oe<4;oe++){let A=-.098+.005*Ot(0,1-oe),Z=[.075,.087,.094,.086][oe],ie=.016-oe*.0016,re=-.031+.0194*oe,q=oe===0?.008:.0094;d(j,p,[[-1,q*.2,q*.18,-X*.023,re+.002],[-.95,q*.82,q*.86,-X*.021,re+.001],[-.78,q*.9,q*.96,-X*.014,re+.001],[-.57,q,q,-X*.004,re+.001],[-.41,q,q,X*.001,re],[-.17,q*1.13,q*1.06,X*.004,re],[0,q*1.1,q*1.09,X*.004,re]].map(([Ae,...Ee])=>[A+Ae*Z,...Ee]),12,15,(Ae,Ee,Ie,O,_,F,y)=>[_+Ie*Ue(Ae),Ee,F+O*nt(Ae),.79-.055*nt(2*Ae)-.08*nt(y*kt*8)]),v(j,p,X*.012,A-.007,re,.007,.013,q*.87,.91,0,10);let ye=v(j,p,-X*.007,A-Z*.823,re,.002,.0065,q*.634,1.2,X*-.53,10).geometry.attributes.color;for(let Ae=0;Ae<ye.count;Ae++)ye.setXYZ(Ae,1.01,1.103,1.18);T(j,p,[[X*.02,-.043,.61*re],[X*.021,-.063,.815*re],[X*.016,-.098,re]],.0018,.955,8)}d(j,p,[[-.131,.005,.006,-X*.023,.043],[-.121,.011,.01,-X*.021,.046],[-.099,.011,.012,-X*.018,.046],[-.08,.013,.013,-X*.014,.04],[-.059,.017,.017,-X*.01,.027],[-.046,.01,.015,-X*.003,.014]],16,16,(oe,A,Z,ie,re,q,Re)=>[re+Z*Ue(oe),A,q+ie*nt(oe),.83+.08*Ue(Re*kt*3)]);for(let oe=0;oe<3;oe++)v(j,M,X*(.041+oe*4e-4),.033+.017*oe,-.023,.003,.005,.005,.76,0,10);S(j),Y.push({s:X,bend:_e,hand:j})}let $=t(s,0,1.525,.074);$.add(e);let fe=(X,ue,ae,Q,G=0)=>new yt().makeRotationFromEuler(new on(Q,0,G,"ZXY")).setPosition(X,ue,ae),de=(X,ue,ae)=>new yt().makeTranslation(X,ue,ae);function we(X,ue,ae,Q,G=0){let P=ae*(1-G),ee=nt(ue),j=Ue(ue),ce=Ue(X*1.95),_e=.011*P*j,oe=ot(co-.016*P*nt(ue*2+.06)-.005*P+.001*ce,.548,G);r.position.set(_e,oe,0),r.rotation.set(.016+.035*P+.006*ce+.119*G,-.075*ee*P+.009*Ue(X*.67),.017*j*P-.008*Ue(X*.96),"YXZ"),$.rotation.set(-.024+.028*Ue(X*.91)-.008*Ue(2*ue)*P-.108*G,Q+.039*Ue(.63*X)+.061*P*ee,-.019+.013*Ue(1.08*X)-.01*P*j,"YXZ");let A={};for(let{s:Z,pant:ie,shoe:re}of C){let q=((ue/ri+(Z===1?0:.5))%1+1)%1,Re=.2976-1.24*q,ye=.076,Ae=-.09*(1-st(q/.1));if(q>.482){let pe=st((q-.482)/.118);Ae=.665*pe,ye+=.093*pe,Re+=.085*pe}if(q>.6){let pe=(q-.6)/.4;Re=-.3614+.659*st(pe)-.496*pe*(1-pe)*(1-2*pe),ye=.169+.032*Ue(kt*pe)-.093*st(pe),Ae=.665-.755*st(pe)+.066*Ue(ri*pe)}ye=Ot(ye,.076*nt(Ae)+.167*Ot(0,Ue(Ae))+.075*Ot(0,-Ue(Ae))),ye=ot(.076,ye,P),Ae*=P,Re=ot(ot(.026*Z,Re,P),.41+.027*Z,G);let Ee=ot(Z*(.094-.022*P+.004*P*Ue(X*.62)),Z*.129,G);re.position.set(Ee,ye-.076*nt(Ae),Re-.076*Ue(Ae)),re.rotation.set(Ae,Z*(.086-.051*P+.102*G),0,"YXZ");let Ie=Z*.073+_e,O=.011*Z*P*ee,_=Ee-Ie,F=oe-ye,y=Re-O,b=Math.atan2(-y,F),w=of(_*_+F*F+y*y),z=Math.acos(fl(.9996,w/ot(.769+.015*P,.805,G))),R=b-z,V=b+z,te=Math.atan2(_,F),W=.5*w/nt(z),le=fe(Ie,oe,O,R,te).scale(Er(1,W/.399,1)),xe=Er(0,-.399,0).applyMatrix4(le),ve=fe(xe.x,xe.y,xe.z,V,te).scale(Er(1,W/.399,1)).multiply(de(0,.399,0));ie(le,ve),A[Z]=[Math.tan(-R),O]}for(let{s:Z,bend:ie,hand:re}of Y){let q=ot(.071+Z*(.287*ee+.071*j)*P+.017*Ue(X*1.49+Z),-.175,G),Re=ot(.084+.056*P+.01*Z*ee*P,.119,G),ye=q-ot(.311+(.038-.084*Z*ee)*P,q+1.091,G),Ae=fe(Z*.181,1.303,.015,q,Re*Z),Ee=Er(0,-.27,0).applyMatrix4(Ae),Ie=fe(Ee.x,Ee.y,Ee.z,ye,ot(-.027+.043*P,-.99,G)*Z);Ie.clone().multiply(de(0,-.256,0)).decompose(re.position,re.quaternion,re.scale),re.rotateY(-Z*ot(.77-.39*P+.075*Ue(X*1.31+Z),1.44,G)),re.rotateX(.093+G*.07+.047*P*Z*j),re.scale.set(.95,.914,.954),ie(Ae,Ie.multiply(de(0,.27,0)))}for(let[Z,ie,re]of k){let[q,Re]=A[Z],ye=r.rotation.y;for(let Ae=0;Ae<re.length;Ae+=3){let Ee=re[Ae],Ie=re[Ae+1],O=re[Ae+2];if(Ie>.954)continue;let _=Xc((.937-Ie)*2),F=st(_),y=Re+ye*Ee+(co-Ie)*r.rotation.x,b=st((O+.092)*6),w=st((.94-Ie)*9),z=ot(q,0,st(G))*Ot(0,co-Ie)*(1-.25*F),R=.008*Ue(X*2.6+13*Ee+15*O)+.007*ee,V=O+w*(y+z*(z>0?.38+.78*b:1.05-.81*b))+F*(R*(.21+P)-.029*P),te=Ee+Z*F*(.006+.009*Ue(ue*Z)*P),W=Ie+F*ii(z)*.18,le=(te-.075*Z)/.104,xe=.131-.029*_;if(ii(le)<1){let We=xe*of(1-le*le)+.007,Ve=y+z;V=ot(V,O>-.021?Ot(V,Ve+We):fl(V,Ve-We),w)}if(G===0){ie.array[Ae]=te,ie.array[Ae+1]=W,ie.array[Ae+2]=V;continue}let ve=st((.934-Ie)*8),pe=st((O+.042)*7),Ne=st((.795-Ie)*3.45),J=-.137-.207*Ue(1.87*Ne)+.012*Ue(24*Ee)*Ne+.16*pe,Te=.767-.166*st((Ne-.582)*2.34)+.007*Ue(44*Ee)*Ne,Pe=.067+.24*Ne,Le=.941-.028*Ne+.007*Ue(4.9*Ne+12*Ee),Ce=Z*ot(.224+.021*Ue(15*O+6*Ie),.153,st((pe-.61)*2.64)),ge=ot(Ee,Ce,st((O+.145)*10)*ve),Be=ot(O,ot(J,Pe,pe),ve),De=ot(Ie,ot(Te,Le,pe),ve);ie.array[Ae]=ot(te,ge,G),ie.array[Ae+1]=ot(W,De,G),ie.array[Ae+2]=ot(V,Be,G)}ie.needsUpdate=!0}}return we(0,0,0,0),{root:n,pose:we}}async function cf(i,e,t){let n=document.getElementById("view");await t(.05,"Verifica della grafica 3D");let r=n.getContext("webgl2",{alpha:!1,antialias:e,depth:!0,powerPreference:e?"default":"high-performance",preserveDrawingBuffer:!1});if(!r||r.isContextLost())throw new Error("WebGL 2 non \xE8 disponibile in questo browser.");let s=new rl({canvas:n,context:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!1});s.shadowMap.enabled=!0,s.shadowMap.type=e?Gs:sa;let o=!1;s.debug.onShaderError=()=>{o=!0};let a=new Jr,c=new un(48,innerWidth/innerHeight,.055,560);e||(c.near=.037);let l={},f=Array.from(document.querySelectorAll("script[data-texture]"),E=>E.dataset.texture).filter(E=>!e||!E.match(/N[.](jpg|webp)$/)),h=0;async function u(E){let g=new Image;if(await new Promise((B,K)=>{let k=setTimeout(()=>K(new Error("Tempo esaurito per "+E)),16e3);g.onload=()=>{clearTimeout(k),B()},g.onerror=()=>{clearTimeout(k),K(new Error("Immagine non leggibile \xB7 "+E))},g.src=i(E)}),e&&Math.max(g.width,g.height)>730&&!E.startsWith("head")){let B=document.createElement("canvas"),K=(E==="sky.jpg"?1536:704)/Math.max(g.width,g.height);B.width=Math.round(g.width*K),B.height=Math.round(g.height*K),B.getContext("2d").drawImage(g,0,0,B.width,B.height),g=B}let L=l[E]=new dn(g);L.colorSpace=Vt,L.anisotropy=e?1:4,L.needsUpdate=!0,h++}for(let E=0;E<f.length;E+=4)await Promise.all(f.slice(E,E+4).map(u)),await t(.08+.41*h/f.length,"Materiali \xB7 "+h+" di "+f.length);let p=E=>{if(!l[E])throw Error("Manca il materiale "+E);return l[E].clone()};await t(.54,"Costruzione del borgo e delle campagne");let m=Yh(a,p,e),M=a.children.filter(E=>!E.isLight&&E!==m.sun.target),x=a.fog,d=nf(a,p,e),v=!1;m.inside=E=>{v=E>=0;for(let g of M)g.visible=!v;return a.fog=v?null:x,d(E)},e&&(m.sun.shadow.mapSize.set(1024,1024),m.sun.shadow.normalBias=.024),await t(.72,"Preparazione del personaggio");let T=sf(p),S=lf(p,T);a.add(S.root);let D=new Gi(15004415,0);D.position.set(-1,.78,.11),a.add(D),await t(.82,"Illuminazione e ombre"),e&&(s.toneMapping=pa,s.toneMappingExposure=1.55,a.traverse(E=>{E.material&&E.material.isShaderMaterial&&E.material.uniforms.pan&&(E.material.fragmentShader=E.material.fragmentShader.replace("#include <colorspace_fragment>",`#include <tonemapping_fragment>
#include <colorspace_fragment>`))}));let I=e?null:k1(s,c);function U(E=1){let g=Math.min(devicePixelRatio*(e?1:1.18),Math.sqrt((e?105e4:245e4)/(innerWidth*innerHeight)))*E;s.setPixelRatio(g),s.setSize(innerWidth,innerHeight,!1),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),I&&I.resize()}U();function H(E,g,L=0){if(D.intensity=L>0?.74:0,v?(m.sun.position.copy(so).multiplyScalar(39).add(g),m.sun.target.position.copy(g)):m.update(E,c,g),I?I.show(a,L):s.render(a,c),o)throw new Error("Il driver grafico ha rifiutato un effetto 3D.");if(r.isContextLost())throw new Error("Il browser ha interrotto la grafica 3D.")}return await t(.92,"Prima inquadratura"),{body:S,camera:c,draw:H,resize:U,renderer:s,world:m,scene:a}}function k1(i,e){let t=new Bn(4,4,{depthTexture:new ur(4,4),type:i.extensions.has("EXT_color_buffer_float")?qi:Dn}),n=new Jr,r=new pr(-1,1,1,-1,0,1),s={frame:{value:t.texture},dep:{value:t.depthTexture},px:{value:new Ze},sun:{value:new se},focal:{value:0}},o=new jt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`});return n.add(new ut(new yn(2,2),o)),{resize(){t.setSize(i.domElement.width,i.domElement.height),s.px.value.set(1/t.width,1/t.height)},show(a,c){let l=so.clone().transformDirection(e.matrixWorldInverse),f=Math.max(0,Math.min(1,(-l.z-.34)*1.8));l.applyMatrix4(e.projectionMatrix),s.sun.value.set(.5+.5*l.x,.5+.5*l.y,f),s.focal.value=c,i.setRenderTarget(t),i.render(a,e),i.setRenderTarget(null),i.render(n,r)}}}var uf=[[.48,"Sempre caro mi fu quest\u2019ermo colle,"],[3.04,"E questa siepe, che da tanta parte"],[5.27,"Dell\u2019ultimo orizzonte il guardo esclude."],[7.55,"Ma sedendo e mirando, interminati"],[9.57,"Spazi di l\xE0 da quella, e sovrumani"],[11.65,"Silenzi, e profondissima qu\xEFete"],[13.66,"Io nel pensier mi fingo; ove per poco"],[16,"Il cor non si spaura. E come il vento"],[18.22,"Odo stormir tra queste piante, io quello"],[20.71,"Infinito silenzio a questa voce"],[22.44,"Vo comparando: e mi sovvien l\u2019eterno,"],[25.35,"E le morte stagioni, e la presente"],[27.75,"E viva, e il suon di lei. Cos\xEC tra questa"],[30.89,"Immensit\xE0 s\u2019annega il pensier mio:"],[33.06,"E il naufragar m\u2019\xE8 dolce in questo mare."]],dl={prologo:[9.46,[.18,"La mia poetica nasce da una convinzione."],[2.89,`La poesia deve essere capace di stimolare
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
superare i confini di quella realt\xE0`],[8.85,"e provare il piacere dell\u2019indefinito."]]};function hf(i){let e=P=>i("sound-"+P+".mp3"),t=["aria","passo0","passo1","passo2","passo3","campane","rondini","fronde","poesia",...Object.keys(dl)],n={},r={},s,o,a,c,l=!1,f=!1,h=!1,u=null,p=-2,m=0,M=-1,x=-1,d=-1,v=4,T=1.2,S=1,D=0,I=null,U=.8,H=!1,E=(P,ee=0,j=1)=>Math.min(j,Math.max(ee,P)),g=()=>performance.now()*.001;function L(P,ee){let j=s.createGain();return j.gain.value=ee,j.connect(P),j}function B(P,ee,j=.1){if(!P)return;let ce=s.currentTime;P.gain.cancelScheduledValues(ce),P.gain.setTargetAtTime(ee,ce,j)}function K(P){return r[P]?r[P]:r[P]=Promise.resolve().then(async()=>{let ee=e(P),j;if(ee.startsWith("data:")){let ce=atob(ee.slice(ee.indexOf(",")+1)),_e=new Uint8Array(ce.length);for(let oe=0;oe<ce.length;oe++)_e[oe]=ce.charCodeAt(oe);j=_e.buffer}else j=await(await fetch(ee)).arrayBuffer();return n[P]=await s.decodeAudioData(j)}).catch(()=>null)}function k(P,ee,j=0,ce=1,_e=19e3,oe=0,A=j){if(!s||!n[P]||f||h)return;let Z=s.createBufferSource();Z.buffer=n[P],Z.playbackRate.value=ce;let ie=L(a,ee),re=s.currentTime+oe;if(s.createStereoPanner){let q=s.createStereoPanner();q.connect(ie),q.pan.setValueAtTime(j,re),A!==j&&q.pan.linearRampToValueAtTime(A,re+Z.buffer.duration/ce),ie=q}if(_e<18e3){let q=s.createBiquadFilter();q.type="lowpass",q.frequency.value=_e,q.Q.value=.42,q.connect(ie),ie=q}Z.connect(ie),Z.start(re)}function Y(){if(!l){l=!0;try{s=new(window.AudioContext||window.webkitAudioContext),o=L(s.destination,h?0:.93),a=L(o,0),c=L(a,1.52)}catch{H=!0,s=null}s&&(K("aria").then(P=>{if(!P)return;let ee=Math.round(P.sampleRate*.45);for(let ce=0;ce<P.numberOfChannels;ce++){let _e=P.getChannelData(ce);for(let oe=0;oe<ee;oe++){let A=_e.length-ee+oe,Z=oe/ee*Math.PI*.5;_e[A]=_e[A]*Math.cos(Z)+_e[oe]*Math.sin(Z)}}let j=s.createBufferSource();j.buffer=P,j.loop=!0,j.loopStart=ee/P.sampleRate,j.loopEnd=P.duration,j.connect(c),j.start(0,j.loopStart),B(a,u?.key==="poesia"?.14:u?.41:1,.48)}),t.forEach(K))}s&&s.state!=="running"&&!f&&s.resume().catch(()=>{})}function C(P,ee){let j=(M+1+Math.floor(Math.random()*3))%4;M=j;let ce=.91+Math.random()*.12+.075*U,_e=P?-.13:.13,oe=(.92+Math.random()*.26)*(.58+.74*ee);if(k("passo"+j,oe,_e,ce,3700+10500*U),U>.02)k("passo"+j,oe*.19*U,-.45,ce,2800,.026),k("passo"+j,oe*.11*U,.36,ce,1900,.059);else if(n.fronde){let A=s.createBufferSource();A.buffer=n.fronde;let Z=L(a,0),ie=s.currentTime;Z.gain.linearRampToValueAtTime(oe*.2,ie+.047),Z.gain.linearRampToValueAtTime(0,ie+.23),A.playbackRate.value=1.28+Math.random()*.4,A.connect(Z),A.start(ie,1+Math.random()*2,.4)}}function ne(P,ee,j,ce,_e=!1){if(!l||f)return;let oe=x<0?0:E(P-x,0,.2);if(x=P,D+=oe,u&&!u.done&&!u.virtual){let Z=u,ie=g(),re=fe();if((!Z.watch||re>Z.checkAt+.025)&&(Z.watch=ie,Z.checkAt=re),ie-Z.watch>(Z.wait?6:2.2)){if(Z.offset=re,Z.watch=ie,Z.node){Z.node.onended=null;try{Z.node.stop()}catch{}Z.node=null}Z.el?we(Z):X(Z)}}if(!s)return;U=1-E((j-.2)/.1),d!==(_e?-1:U)&&(B(c,_e?.18:1.79-.56*U,.4),d=_e?-1:U),u&&fe()>=u.duration&&!u.done&&(u.done=!0,B(a,1,.7));let A=s.currentTime;if(ee>.12&&u?.key!=="poesia"&&!h){m+=oe*ee*2.15;let Z=Number.isFinite(ce)?Math.floor(ce/Math.PI):Math.floor(m);Z!==I&&A-p>.205&&(C(Z&1,ee),p=A),I=Z}else I=null;if(!_e&&!h&&(!u||u.done)){if(D>=T&&U>.55&&(k("campane",.59,-.31,.985,5200),T=D+65+Math.random()*26),D>=v){let Z=(Math.random()-.5)*1.36;k("rondini",.55+Math.random()*.24,Z,.88+Math.random()*.25,14900,0,-.8*Z),v=D+12+Math.random()*14}D>=S&&U<.66&&(k("fronde",.73+Math.random()*.35,-.3+Math.random()*.61,.81+Math.random()*.28,17800,0,.28),S=D+7+Math.random()*7)}}function $(){return u?.duration??39.32}function fe(){let P=u;if(!P)return 0;if(P.done)return P.duration;if(P.wait)return P.offset;if(P.el&&P.el.ended)return P.duration;let ee=P.el&&!P.virtual?P.el.currentTime:P.clock?P.offset+(f&&P.virtual?P.hold:P.virtual?g():s.currentTime)-P.base:P.offset;return E(ee,0,P.duration)}function de(){if(!u)return;let P=u;if(u=null,P.el&&(P.el.pause(),P.el.removeAttribute("src"),P.el.load()),P.node){B(P.gain,0,.009);try{P.node.stop(s.currentTime+.045)}catch{}}B(a,1,.42)}function we(P){P!==u||P.virtual||(P.el&&(P.offset=Math.max(P.offset,P.el.currentTime||0),P.el.pause(),P.el.onerror=null,P.el=null),P.wait=!1,P.virtual=!0,P.clock=!0,P.hold=P.base=g())}function X(P){if(P!==u)return;P.wait=!1;let ee=()=>we(P);try{P.el=new Audio(e(P.key)),P.el.muted=h,P.el.onerror=ee,P.el.currentTime=P.offset,f||P.el.play().catch(ee)}catch{ee()}}function ue(P,ee=0){Y(),de();let j=P==="poesia"?39.32:dl[P]?.[0];if(!j)return;let ce=u={key:P,offset:E(ee,0,j),duration:j,wait:!0};if(ce.offset>=j){ce.done=!0;return}if(H||s.state==="closed")return X(ce);B(a,P==="poesia"?.14:.41,.18);let _e=oe=>{if(ce!==u||ce.el||ce.virtual)return;if(!oe)return X(ce);let A=ce.node=s.createBufferSource();A.buffer=oe,ce.gain=L(o,0),A.connect(ce.gain),ce.wait=!1,ce.base=s.currentTime,ce.clock=!0,B(ce.gain,P==="poesia"?1:1.09,.005),A.onended=()=>{u===ce&&(ce.done=!0,B(a,1,.75))};try{A.start(0,ce.offset)}catch{X(ce)}};n[P]?_e(n[P]):K(P).then(_e)}function ae(P){f!==!!P&&(f=!!P,x=-1,s&&(f?s.suspend():s.resume()).catch(()=>{}),!(!u||u.done)&&(u.watch=0,u.virtual?f?u.hold=g():u.base+=g()-u.hold:u.el&&(f?u.el.pause():u.el.play().catch(()=>{}))))}function Q(){return!!u?.virtual}function G(P){h=!!P,!h&&l&&Y(),B(o,h?0:.93,.025),u?.el&&(u.el.muted=h)}return{start:Y,update:ne,mute:G,pause:ae,silent:Q,recite:()=>ue("poesia"),memory:P=>ue(P),stop:de,seek:P=>ue(u?.key??"poesia",P),time:fe,duration:$}}var at=i=>document.getElementById(i),df=i=>document.getElementById("raw-"+i).textContent.trim(),Lt=hf(df),{min:Cr,max:Rr,atan2:ji,sin:ln,cos:Xn,exp:pf,hypot:Ri,PI:ps,abs:Ki}=Math,qn=(i,e=0,t=1)=>Rr(e,Cr(t,i)),qc=(i,e,t,n)=>i+(e-i)*(1-pf(-n*t)),Yc=(i,e,t,n)=>i+ji(ln(e-i),Xn(e-i))*(1-pf(-n*t)),ms=i=>qn(i)**2*(3-2*qn(i)),ff=(i=0,e=0,t=0)=>new se(i,e,t),Wn=(i,e)=>at(i).hidden=!e,Zc=(i,e)=>at(i).querySelector("use").setAttribute("href","#"+e),Ii=new Set;async function V1(i,e,t){i!=="portrait"&&Lt.start();let{camera:n,body:r,draw:s,resize:o,world:a,renderer:c}=await cf(df,e,t),l="home",f=0,h=performance.now(),u=!1,p=!1,m=!1,M=!1,x=!1,d=!1,v=0,T=-2,S=0,D=0,I=3.08,U=0,H=0,E=0,g=0,L=0,B=!1,K=0,k=0,Y=-.38,C=null,ne=0,$=0,fe=0,de=0,we=0,X=1,ue=0,ae="",Q=!0,G=0,P=0,ee=0,j=0,ce=r.root,_e=ff(),oe=at("view"),A=()=>{Ii.clear(),ne=$=0,C=null,at("stick").firstElementChild.style.transform=""};function Z(be){Wn("doorTags",be==="walk"&&!Ee),l=document.body.dataset.mode=be;for(let[ze,je]of[["cover","home"],["foot","home"],["road","walk"],["loc","walk"],["end","end"],["closeup","portrait"],["recital","poem"]])Wn(ze,je===l);Wn("brand",l!=="walk"),at("words").textContent="",at("cue").textContent=""}function ie(be,ze=4){at("cue").textContent=be,ue=f+ze}function re(be){p||(p=!0,at("fade").style.opacity=1,A(),setTimeout(()=>{be(),h=performance.now(),mi(0),requestAnimationFrame(()=>{p=!1,at("fade").style.opacity=0})},345))}function q(be){x=be,Lt.pause(be||u),Zc("pauseBtn",be?"play":"pause"),at("pauseBtn").setAttribute("aria-label",be?"Riprendi":"Pausa")}function Re(be){u=be,Wn("curtain",be),A(),Lt.pause(u||x),h=performance.now(),at("mt").textContent=l==="home"?"Comandi":"Pausa",at("resume").textContent=l==="home"?"Indietro":"Riprendi",u?(at("resume").focus({preventScroll:!0}),at("curtain").scrollTop=0):at("resume").blur()}let ye=Vc(a.blocks),Ae=ye,Ee=null,Ie=null,O=!1,_=!1,F=[],y=-1,b=0,w=new Set,z=0,R=$h(Ce),V=a.doors.map((be,ze)=>{let je=document.createElement("button");return je.className="pin",je.textContent=ll[be.room],je.hidden=!0,je.onclick=()=>{je.blur(),le(be)?J(be):Ce(ze)},at("doorTags").appendChild(je),je}),te=(be,ze)=>{let je=at(be);je.textContent!==ze&&(je.textContent=ze)};function W(be){te("where",be),Wn("where",!!be)}function le(be){return Ri(v-be.x,T-be.d)<2.28&&(v-be.x)*be.nx+(T-be.d)*be.nd>0}function xe(be){Ee||l!=="walk"||u||p||(_=be,Wn("atlas",be),A(),Lt.pause(be),h=performance.now(),be?(R(v,T,S,F),at("atlas").scrollTop=0,at("dismiss").focus({preventScroll:!0})):at("dismiss").blur())}function ve(){let be=l==="walk"&&!Ee;if(Wn("doorTags",be),Wn("openMap",be),!be)return;let ze=ff();for(let je=0;je<a.doors.length;je++){let ht=a.doors[je],wt=V[je],N=Ri(v-ht.x,T-ht.d),he=(v-ht.x)*ht.nx+(T-ht.d)*ht.nd;ze.set(ht.x+.26*ht.nx,1.85,-ht.d-.26*ht.nd).project(n);let Me=N<12&&he>.27&&Ki(ze.x)<(innerWidth>690?.84:.67)&&Ki(ze.y)<.6&&Ki(ze.z)<1&&ye.pointClear(v,T,ht.x+.44*ht.nx,ht.d+.44*ht.nd);Me&&(wt.style.left=(ze.x+1)*50+"%",wt.style.top=(1-ze.y)*50+"%"),wt.hidden=!Me}}function pe(){Ee&&(Ee=null,a.inside(-1),Ae=ye),Ie=null,F=[],y=-1,b=0,W(""),at("words").textContent=""}function Ne(be){S=E=be,D=g=L=j=H=0,I=3.08,A()}function J(be){l!=="walk"||Ee||!be||!le(be)||(Le(!1),Lt.stop(),ae="",re(()=>{Ee={...a.inside(be.room),door:be},Ae=Vc(Ee.blocks,Qh),O=B,B=!0,v=0,T=1.4,Ie=null,Ne(0),at("words").textContent="",ie("Trascina per guardarti intorno.",3),W("Interno")}))}function Te(){let be=Ee.door;Lt.stop(),ae="",Le(!1),re(()=>{pe(),v=be.x+be.nx*1.46,T=be.d+be.nd*1.46,B=O,Ne(ji(be.nx,be.nd)),ie("Di nuovo nel borgo.",2.3)})}function Pe(){l==="walk"&&(Ee?Te():Ie?J(Ie):oo(v,T)?We():ie("Avvicinati a una porta segnata sulla mappa.",3))}function Le(be){m=be,b=0,be||(F=[],y=-1,ue=0),at("auto").querySelector("span").textContent=be?"Fermati":"Verso la siepe",Zc("auto",be?"pause":"path"),be&&(D=0,I=3.08)}function Ce(be){if(_&&xe(!1),Ee||l!=="walk")return;Le(!1);let[,ze,je,ht]=Rn[be];if(ht&&le(ht)){J(ht);return}let wt=ye.route(v,T,ze,je);if(!wt.length){ie("Fai qualche passo in uno spazio aperto e riprova.");return}F=wt,y=be,Le(!0),ie("Verso "+Rn[be][0],2.1)}function ge(){let be=y,ze=Rn[be]?.[3];Le(!1),L=0,ze?(S=E=ji(-ze.nx,-ze.nd),ie(matchMedia("(pointer: coarse)").matches?"Tocca Entra per aprire la porta.":"Premi E per entrare.",3.5)):be===Oc?ie("Siediti sulla pietra per ascoltare L\u2019infinito."):ie(Rn[be][0],2.4)}Qe("openMap",()=>xe(!0)),Qe("dismiss",()=>xe(!1)),Qe("use",Pe);for(let[be,ze]of[["front",-.99],["angle",-.38],["profile",.57]])Qe(be,()=>{Y=ze,D=0,X=1});function Be(be=!1){pe(),Le(!1),Lt.stop(),q(!1),ae="",Z(be?"portrait":"home"),T=29,v=Hn(T),Y=-.38,D=0,X=1,de=0,g=0,P=0,ce.visible=!0,B=!1,ee=f}function De(be=-4.8){pe(),w.clear(),d=!1,z=0,Lt.start(),Lt.stop(),q(!1),Z("walk"),Le(!1),T=be,v=Hn(T),L=j=g=U=E=D=S=k=de=0,B=!1,I=3.08,K=T>38?3:T>25?2:T>10?1:0,ae="",ie(T>42?"Accomodati sulla pietra.":"Oltre l\u2019arco, i campi. Alle tue spalle, la piazza.",5.8)}function We(){l!=="walk"||Ee||!oo(v,T)||(A(),Le(!1),Lt.stop(),ae="",Z("poem"),fe=we=0,G=T,ee=v,P=0,de=0,B=!1,ce.visible=!0,at("time").value=0,q(!1),Lt.start())}function Ve(){Lt.recite(),P=1,q(!1)}function rt(){if(l==="home"){at("start").click();return}if(l==="walk"){if(Ee)return;m?Le(!1):oo(v,T)?We():Ce(Oc)}else l==="poem"?q(!x):l==="end"&&at("again").click()}function ct(){l==="walk"&&(B=!B,D=0,I=3.08,ie(B?"In prima persona":"In terza persona",1.5))}function Qe(be,ze){at(be).onclick=je=>{je.currentTarget.blur(),ze()}}Qe("start",()=>{Lt.start(),re(()=>De())}),Qe("portrait",()=>re(()=>Be(!0)));function mt(){mi(0);let be=l==="portrait"||l==="home"?"Giacomo-Leopardi.png":"Recanati-1819.png";oe.toBlob(ze=>{if(!ze)return;let je=document.createElement("a");je.href=URL.createObjectURL(ze),je.download=be,document.body.appendChild(je),je.click(),je.remove(),setTimeout(()=>URL.revokeObjectURL(je.href),3e4)},"image/png")}Qe("photo",mt),Qe("back",()=>re(()=>Be())),Qe("home",()=>{Re(!1),re(()=>Be())}),Qe("restart",()=>re(()=>De())),Qe("summit",()=>{Lt.start(),Re(!1),re(()=>De(46.72))}),Qe("again",()=>{Z("poem"),fe=3,we=0,Ve()}),Qe("stand",()=>re(()=>De(46.35))),Qe("auto",rt),Qe("sit",We),Qe("camera",ct),Qe("audio",()=>{M=!M,Lt.mute(M),Zc("audio",M?"silent":"sound"),at("audio").setAttribute("aria-label",M?"Attiva audio":"Disattiva audio")}),Qe("pauseBtn",()=>q(!x)),Qe("options",()=>Re(!0)),Qe("resume",()=>Re(!1)),document.fullscreenEnabled||Wn("expand",!1),Qe("expand",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>ie("Schermo intero non disponibile"))}),at("time").oninput=be=>{P||(fe=3,Ve()),Lt.seek(+be.target.value)};function Nt(){o(+at("quality").value)}at("quality").onchange=Nt,window.addEventListener("resize",Nt),document.addEventListener("visibilitychange",()=>{document.hidden&&l!=="home"&&!u&&!_&&Re(!0)}),window.addEventListener("blur",A),window.addEventListener("keydown",be=>{if(window.halted||be.altKey||be.metaKey||be.ctrlKey||p)return;let ze=be.code;if(ze==="Escape"){_?xe(!1):l==="portrait"&&!u?at("back").click():Re(!u);return}if(!u){if(l==="walk"&&ze==="KeyM"&&!Ee){be.preventDefault(),be.repeat||xe(!_);return}if(!_){if(l==="walk"&&ze.startsWith("Arrow")&&be.preventDefault(),ze==="KeyE"&&l==="walk"){be.preventDefault(),be.repeat||Pe();return}if(ze==="KeyP"&&!be.repeat){mt();return}if(!(["Space","Enter"].includes(ze)&&document.activeElement?.tagName==="BUTTON")&&!(be.target.tagName==="INPUT"&&ze.startsWith("Arrow"))){if(["Space","Enter","KeyV","KeyF","KeyC"].includes(ze)){if(be.preventDefault(),be.repeat)return;ze==="KeyC"?ct():ze==="KeyV"?at("audio").click():ze==="KeyF"?at("expand").click():rt();return}Ii.add(ze),l==="portrait"&&ze.startsWith("Arrow")&&(Y+=(ze==="ArrowLeft"?-1:1)*.115)}}}}),window.addEventListener("keyup",be=>Ii.delete(be.code)),oe.onpointerdown=be=>{!u&&!p&&(oe.setPointerCapture(be.pointerId),C=[be.pointerId,be.clientX,be.clientY])},oe.onpointermove=be=>{if(!C||C[0]!==be.pointerId)return;let ze=(be.clientX-C[1])/Cr(innerHeight,innerWidth)*3.5,je=(be.clientY-C[2])/innerHeight;C=[be.pointerId,be.clientX,be.clientY],l==="portrait"&&(Y-=ze,D=qn(D+je,-.27,.29)),(l==="poem"||l==="end")&&(we-=ze),l==="walk"&&(S-=ze,D=qn(D+je*1.34,-.41,.55),k=0)},oe.onlostpointercapture=()=>C=null,oe.onwheel=be=>{l==="portrait"?X=qn(X+be.deltaY*.001,.72,2.6):I=qn(I+be.deltaY*.0025,1.56,4.45)};let xt=at("stick");function rn(be){let ze=xt.getBoundingClientRect(),je=(be.clientX-ze.left)/ze.width-.5,ht=(be.clientY-ze.top)/ze.height-.5,wt=Rr(.33,Ri(je,ht));ne=je/wt,$=-ht/wt,xt.firstElementChild.style.transform="translate("+ne*30+"px,"+-$*30+"px)"}xt.onpointerdown=be=>{xt.setPointerCapture(be.pointerId),rn(be)},xt.onpointermove=be=>{xt.hasPointerCapture(be.pointerId)&&rn(be)},xt.onlostpointercapture=()=>{ne=$=0,xt.firstElementChild.style.transform=""};let Gt=(be,ze)=>+(Ii.has(be)||Ii.has(ze)),Ft=(be,ze,je,ht,wt,N,he)=>{n.position.set(be,ze,je),n.lookAt(ht,wt,N),n.fov=he,n.updateProjectionMatrix(),n.updateMatrixWorld()};function $t(be,ze,je,ht,wt){ce.position.set(v,be,-T),ce.rotation.y=ze,r.pose(f,g,ht,je,wt),_e.set(v,be+1,-T)}function Yn(be,ze){let je="";for(let ht of be)ze>=ht[0]&&(je=ht[1]);!at("subs").checked&&!Lt.silent()&&(je=""),at("words").textContent!==je&&(at("words").textContent=je)}function mi(be){f+=be;let ze=n.aspect<.8,je=n.aspect,ht=0;if(l==="home"||l==="portrait"){let wt=cs(T),N=l==="home",he=N?-.32+.045*ln((f-ee)*.24):Y,Me=N?1.61:X*1.42,Se=-1.12+.021*ln(f*.94);$t(wt,Se,.11+.018*Xn(f*.69),0,0);let me=v+ln(Se)*.09,Fe=-T+Xn(Se)*.09,ke=N&&!ze?Me*Cr(.174,je*.092):!ze&&je>1.28?Me*.057:0,Xe=N?1.422:1.475+Rr(0,1-X)*.134;Ft(me+ln(he)*Me,wt+1.54+D,Fe+Xn(he)*Me,me-ke*Xn(he),wt+Xe,Fe+ke*ln(he),N?ze?32:22:ze?Cr(38,17.7/je):18.5),ht=Me*.947}else if(l==="walk"){let wt=Gt("KeyD","ArrowRight")-Gt("KeyA","ArrowLeft")+ne,N=Gt("KeyW","ArrowUp")-Gt("KeyS","ArrowDown")+$,he=qn(Ri(wt,N)),Me=Ii.has("ShiftLeft")||Ii.has("ShiftRight");he>.08&&m&&Le(!1);let Se=v,me=T;if(m){let Ut=be*2.48;for(;Ut>0&&F.length;){let[wn,Ht]=F[0],mn=wn-v,Et=Ht-T,cn=Ri(mn,Et);if(cn<.02){F.shift();continue}let gn=Cr(cn,Ut);Ut-=gn,E=Yc(E,ji(mn,Et),10,be),C||(S=Yc(S,ji(mn,Et),4.5,be)),[v,T]=ye.slide(v,T,mn*gn/cn,Et*gn/cn),Ri(wn-v,Ht-T)<.025&&F.shift()}b=Ri(Se-v,me-T)<2e-4?b+be:0,F.length?b>1&&(Le(!1),ie("Riprendi il cammino con le frecce.",3)):ge()}else{S+=be*1.78*(+Ii.has("KeyL")-Ii.has("KeyJ"));let Ut=Xn(S)*wt+ln(S)*N,wn=Xn(S)*N-ln(S)*wt,Ht=ji(Ut,wn);if(he>.025&&(E=Yc(E,Ht,16,be)),L=qc(L,he*(Ee?Me?2.05:1.25:Me?3.35:1.62),he>.04?13:24,be),L>.012){let mn=he>.025?Ht:E;[v,T]=Ae.slide(v,T,ln(mn)*L*be,Xn(mn)*L*be)}!Ee&&he>.1&&f>z&&(Ki(v)>38.48||T<-35.48||T>59.48)&&(ie("Qui finisce la parte esplorabile di Recanati.",3),z=f+6)}let Fe=Ri(v-Se,T-me);j=qc(j,qn(Fe/Rr(1e-4,be*1.3)),15,be),g+=Fe*ps*2/(Me&&!Ee?1.68:m?1.55:1.31),H=qc(H,-qn(ji(ln(S-E),Xn(S-E)),-.5,.5),5,be);let ke=Ee?0:Zi(v,T),Xe=ln(S),He=Xn(S),et=B?68:ze?58:52,tt=I*(ze?1.14:1),Je=ze?.05:.26,pt=-tt*Xe+Je*He,At=-tt*He-Je*Xe,Tt=B?0:Ae.cameraReach(v,T,pt,At);!B&&!Ee&&T<10.2&&T>7.8&&(Tt=Cr(Tt,.83));let Dt=B||Tt*tt<.68;if(ce.visible=!Dt,$t(ke,ps-E,H,j,0),Dt){let Ut=ke+1.537+.014*j*ln(2*g);Ft(v,Ut,-T,v+Xe,Ut-.051-D,-T-He,68)}else{let Ut=v+pt*Tt,wn=T+At*Tt,Ht=ms(1-qn((Tt*tt-.67)/1.68)),mn=ke+1.09+Ht*.33,Et=Rr((Ee?0:Zi(Ut,wn))+.34,Cr(Ee?3.05:ke+5,mn+Tt*tt*(.19+D)));Ft(Ut,Et,-wn,v+Xe*.18+Tt*Je*He,mn,-T-He*.18+Tt*Je*Xe,et)}Ie=Ee?null:a.doors.find(le),ve();let Ct=Ee?Ee.name:Jh(v,T);te("sceneName",Ct),Ee||W(m?Rn[y][0]+" \xB7 "+Math.round(Ri(v-Rn[y][1],T-Rn[y][2]))+" m":"");let Ke=!Ee&&oo(v,T);Wn("use",!!Ee||!!Ie&&!m),Wn("sit",Ke&&!m),Wn("auto",!Ee&&(!Ie&&!Ke||m));let Bt=Ee?"Esci":Ie?"Entra \xB7 "+ll[Ie.room]:"";Bt&&at("use").lastElementChild.textContent!==Bt&&(at("use").lastElementChild.textContent=Bt),Ke&&!d&&(ie("Siediti davanti alla siepe."),d=!0),Ke||(d=!1);let _t=Ee?["bambino","ricordo","sensi","canto"][Ee.door.room]:T>37&&Ki(v)<7?"vista":T>15&&Ki(v)<10?"sensi":T>15&&v<-10?"canto":T>15&&v>10?"desiderio":T>.15&&T<8&&Ki(v)<3?"prologo":null;if(ae){let Ut=Lt.time();Yn(dl[ae].slice(1),Ut),Ut>=Lt.duration()-.02&&(at("words").textContent="",ae="",Lt.stop())}_t&&!ae&&!w.has(_t)&&(ae=_t,w.add(ae),Lt.memory(ae)),Lt.update(f,j,Ee?0:qn(Rr(T+2,Ki(v)>26?28:0)/50),g,!!Ee)}else{x||(fe+=be);let wt=ms(fe/1.16);v=ee*(1-wt),T=G+(48-G)*wt,de=ms((fe-1.05)/1.22);let N=Lt.time();fe>=2.78&&!P&&l==="poem"&&Ve();let he=cs(T),Me=E+ji(ln(-E),Xn(-E))*wt;ce.visible=!0,$t(he,ps-Me,-.1*ln(f*.54),.93*ln(wt*ps),de),g+=be*9.4*ln(wt*ps);let Se=ms((N-2.45)/30),me=we+.21+1.9*ms((fe+N*.26)/10)+.31*Se,Fe=(3.3-.98*ms(fe/7)-.67*Se)*(ze?1.26:1),ke=he+1.63-.45*de+.15*ln(ps*Se),Xe=v-.12*de,He=he+1.09-.16*de+.153*Se,et=Rr(-49.42,-T+Xn(me)*Fe);Ft(v+ln(me)*Fe,ke,et,Xe,He,-T-.05,49-16*Se),ht=Fe*.97,l==="poem"&&P&&(Yn(uf,N),at("time").value=N,N>=39.29&&(Z("end"),Lt.stop(),P=0,we=0)),l==="end"&&(Ft(v+2.74,he+1.39,-49.08,v-.5,he+1.06,-47.45,39),ht=2.94),Lt.update(f,0,1,g)}at("cue").style.opacity=f<ue?"1":"0",s(f,_e,ht)}function Ir(be){if(window.halted){Lt.pause(!0);return}let ze=qn((be-h)/1e3,0,l==="poem"?.45:.15);h=be,!p&&!u&&!_&&!document.hidden&&!(x&&l==="poem"&&!C)&&mi(ze),requestAnimationFrame(Ir)}if(i==="portrait"?Be(!0):De(i==="summit"?46.72:-4.8),mi(0),window.halted){Lt.pause(!0);return}window.gameReady(e),h=performance.now(),requestAnimationFrame(Ir)}window.stopWorld=()=>{Lt.stop(),Lt.pause(!0)};window.runScene=V1;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

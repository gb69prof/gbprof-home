(()=>{var Bc=0,El=1,Oc=2;var xs=1,Io=2,Xn=3,ti=0,Ht=1,gt=2,si=0,Ni=1,vs=2,Al=3,Cl=4,zc=5,_i=100,kc=101,Vc=102,Gc=103,Hc=104,Wc=200,Xc=201,qc=202,Yc=203,so=204,oo=205,Zc=206,Jc=207,$c=208,Kc=209,jc=210,Qc=211,eh=212,th=213,nh=214,Po=0,Do=1,Lo=2,Fi=3,Uo=4,No=5,Fo=6,Bo=7,Oo=0,ih=1,rh=2,oi=0,sh=1,oh=2,ah=3,lh=4,ch=5,zo=6,hh=7;var Rl=300,Xi=301,qi=302,ko=303,Vo=304,ys=306,wn=1e3,gi=1001,ao=1002,on=1003,uh=1004;var Ms=1005;var Fn=1006,Go=1007;var Mi=1008;var gn=1009,Il=1010,Pl=1011,Rr=1012,Ho=1013,Si=1014,zn=1015,bi=1016,Wo=1017,Xo=1018,Ir=1020,Dl=35902,Ll=35899,Ul=1021,Nl=1022,Rn=1023,vr=1026,Pr=1027,qo=1028,Yo=1029,Fl=1030,Zo=1031;var Jo=1033,Ss=33776,bs=33777,Ts=33778,ws=33779,$o=35840,Ko=35841,jo=35842,Qo=35843,ea=36196,ta=37492,na=37496,ia=37808,ra=37809,sa=37810,oa=37811,aa=37812,la=37813,ca=37814,ha=37815,ua=37816,fa=37817,da=37818,pa=37819,ma=37820,ga=37821,_a=36492,xa=36494,va=36495,ya=36283,Ma=36284,Sa=36285,ba=36286;var jr=2300,lo=2301,ro=2302,_l=2400,xl=2401,vl=2402;var fh=3200,Dr=3201;var Ta=0,dh=1,Kt="",Pt="srgb",Bi="srgb-linear",Qr="linear",pt="srgb";var Ui=7680;var yl=519,ph=512,mh=513,gh=514,Bl=515,_h=516,xh=517,vh=518,yh=519,Ml=35044;var Ol="300 es",Nn=2e3,es=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,co=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function Xa(i,e,t){return(1-t)*i+t*e}function Xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3],u=s[o+0],p=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==u||l!==p||h!==m){let g=1-a,f=c*u+l*p+h*m+d*v,b=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let C=Math.sqrt(T),E=Math.atan2(C,f*b);g=Math.sin(g*E)/C,a=Math.sin(a*E)/C}let y=a*b;if(c=c*g+u*y,l=l*g+p*y,h=h*g+m*y,d=d*g+v*y,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=C,l*=C,h*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-a*p,e[t+2]=l*m+h*p+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),d=a(s/2),u=c(n/2),p=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=r+c*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new j,pc=new En,Qe=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],v=r[0],g=r[3],f=r[6],b=r[1],T=r[4],y=r[7],C=r[2],E=r[5],R=r[8];return s[0]=o*v+a*b+c*C,s[3]=o*g+a*T+c*E,s[6]=o*f+a*y+c*R,s[1]=l*v+h*b+d*C,s[4]=l*g+h*T+d*E,s[7]=l*f+h*y+d*R,s[2]=u*v+p*b+m*C,s[5]=u*g+p*T+m*E,s[8]=u*f+p*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,p=l*s-o*c,m=t*d+n*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new Qe;function zl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mh(){let i=ts("canvas");return i.style.display="block",i}var mc={};function yr(i){i in mc||(mc[i]=!0,console.warn(i))}function Sh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var gc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mu(){let i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kt?Qr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var lt=Mu();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=ts("canvas")),sr.width=e.width,sr.height=e.height;let r=sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Su=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Za(r[o].image)):s.push(Za(r[o]))}else s=Za(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bu=0,Ja=new j,Vt=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,r=gi,s=Fn,o=Mi,a=Rn,c=gn,l=i.DEFAULT_ANISOTROPY,h=Kt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Es(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Rl;Vt.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,y=(p+1)/2,C=(f+1)/2,E=(h+u)/4,R=(d+v)/4,X=(m+g)/4;return T>y&&T>C?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=E/n,s=R/n):y>C?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=X/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=R/s,r=X/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Vt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ns=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),Bs.subVectors(this.max,qr),or.subVectors(e.a,qr),ar.subVectors(e.b,qr),lr.subVectors(e.c,qr),ci.subVectors(ar,or),hi.subVectors(lr,ar),Ii.subVectors(or,lr);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!$a(t,or,ar,lr,Bs)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,or,ar,lr,Bs))?!1:(Os.crossVectors(ci,hi),t=[Os.x,Os.y,Os.z],$a(t,or,ar,lr,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new j,new j,new j,new j,new j,new j,new j,new j],Dn=new j,Fs=new Hn,or=new j,ar=new j,lr=new j,ci=new j,hi=new j,Ii=new j,qr=new j,Bs=new j,Os=new j,Pi=new j;function $a(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Pi.fromArray(i,s);let a=r.x*Math.abs(Pi.x)+r.y*Math.abs(Pi.y)+r.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Tu=new Hn,Yr=new j,Ka=new j,ii=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Yr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Ka)),this.expandByPoint(Yr.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$n=new j,ja=new j,zs=new j,ui=new j,Qa=new j,ks=new j,el=new j,is=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ja.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ja);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zs),a=ui.dot(this.direction),c=-ui.dot(zs),l=ui.lengthSq(),h=Math.abs(1-o*o),d,u,p,m;if(h>0)if(d=o*c-a,u=o*a-c,m=s*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ja).addScaledVector(zs,u),p}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),r=$n.dot($n)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,r,s){Qa.subVectors(t,e),ks.subVectors(n,e),el.crossVectors(Qa,ks);let o=this.direction.dot(el),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let c=a*this.direction.dot(ks.crossVectors(ui,ks));if(c<0)return null;let l=a*this.direction.dot(Qa.cross(ui));if(l<0||c+l>o)return null;let h=-a*ui.dot(el);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,o,a,c,l,h,d,u,p,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,d,u,p,m,v,g)}set(e,t,n,r,s,o,a,c,l,h,d,u,p,m,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,p=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,v=l*d;t[0]=u+v*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*c,p=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Eu)}lookAt(e,t,n){let r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),fi.crossVectors(n,fn),fi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),fi.crossVectors(n,fn)),fi.normalize(),Vs.crossVectors(fn,fi),r[0]=fi.x,r[4]=Vs.x,r[8]=fn.x,r[1]=fi.y,r[5]=Vs.y,r[9]=fn.y,r[2]=fi.z,r[6]=Vs.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],v=n[6],g=n[10],f=n[14],b=n[3],T=n[7],y=n[11],C=n[15],E=r[0],R=r[4],X=r[8],w=r[12],S=r[1],I=r[5],G=r[9],$=r[13],Q=r[2],se=r[6],N=r[10],ue=r[14],te=r[3],be=r[7],Ee=r[11],Z=r[15];return s[0]=o*E+a*S+c*Q+l*te,s[4]=o*R+a*I+c*se+l*be,s[8]=o*X+a*G+c*N+l*Ee,s[12]=o*w+a*$+c*ue+l*Z,s[1]=h*E+d*S+u*Q+p*te,s[5]=h*R+d*I+u*se+p*be,s[9]=h*X+d*G+u*N+p*Ee,s[13]=h*w+d*$+u*ue+p*Z,s[2]=m*E+v*S+g*Q+f*te,s[6]=m*R+v*I+g*se+f*be,s[10]=m*X+v*G+g*N+f*Ee,s[14]=m*w+v*$+g*ue+f*Z,s[3]=b*E+T*S+y*Q+C*te,s[7]=b*R+T*I+y*se+C*be,s[11]=b*X+T*G+y*N+C*Ee,s[15]=b*w+T*$+y*ue+C*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],m=e[3],v=e[7],g=e[11],f=e[15];return m*(+s*c*d-r*l*d-s*a*u+n*l*u+r*a*p-n*c*p)+v*(+t*c*p-t*l*u+s*o*u-r*o*p+r*l*h-s*c*h)+g*(+t*l*d-t*a*p-s*o*d+n*o*p+s*a*h-n*l*h)+f*(-r*a*h-t*c*d+t*a*u+r*o*d-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],v=e[13],g=e[14],f=e[15],b=d*g*l-v*u*l+v*c*p-a*g*p-d*c*f+a*u*f,T=m*u*l-h*g*l-m*c*p+o*g*p+h*c*f-o*u*f,y=h*v*l-m*d*l+m*a*p-o*v*p-h*a*f+o*d*f,C=m*d*c-h*v*c-m*a*u+o*v*u+h*a*g-o*d*g,E=t*b+n*T+r*y+s*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=b*R,e[1]=(v*u*s-d*g*s-v*r*p+n*g*p+d*r*f-n*u*f)*R,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*f+n*c*f)*R,e[3]=(d*c*s-a*u*s-d*r*l+n*u*l+a*r*p-n*c*p)*R,e[4]=T*R,e[5]=(h*g*s-m*u*s+m*r*p-t*g*p-h*r*f+t*u*f)*R,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*f-t*c*f)*R,e[7]=(o*u*s-h*c*s+h*r*l-t*u*l-o*r*p+t*c*p)*R,e[8]=y*R,e[9]=(m*d*s-h*v*s-m*n*p+t*v*p+h*n*f-t*d*f)*R,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*f+t*a*f)*R,e[11]=(h*a*s-o*d*s-h*n*l+t*d*l+o*n*p-t*a*p)*R,e[12]=C*R,e[13]=(h*v*r-m*d*r+m*n*u-t*v*u-h*n*g+t*d*g)*R,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*R,e[15]=(o*d*r-h*a*r+h*n*c-t*d*c-o*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,p=s*h,m=s*d,v=o*h,g=o*d,f=a*d,b=c*l,T=c*h,y=c*d,C=n.x,E=n.y,R=n.z;return r[0]=(1-(v+f))*C,r[1]=(p+y)*C,r[2]=(m-T)*C,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(u+f))*E,r[6]=(g+b)*E,r[7]=0,r[8]=(m+T)*R,r[9]=(g-b)*R,r[10]=(1-(u+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),a=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);let l=1/s,h=1/o,d=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,t.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Nn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),m,v;if(c)m=s/(o-s),v=o*s/(o-s);else if(a===Nn)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===es)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Nn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),m,v;if(c)m=1/(o-s),v=o/(o-s);else if(a===Nn)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===es)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new j,Ln=new ft,wu=new j(0,0,0),Eu=new j(1,1,1),fi=new j,Vs=new j,fn=new j,xc=new ft,vc=new En,Jt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Au=0,yc=new j,hr=new En,Kn=new ft,Gs=new j,Zr=new j,Cu=new j,Ru=new En,Mc=new j(1,0,0),Sc=new j(0,1,0),bc=new j(0,0,1),Tc={type:"added"},Iu={type:"removed"},ur={type:"childadded",child:null},tl={type:"childremoved",child:null},Nt=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Jt,n=new En,r=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Qe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Zr,Gs,this.up):Kn.lookAt(Gs,Zr,this.up),this.quaternion.setFromRotationMatrix(Kn),r&&(Kn.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(Kn),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Iu),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new j(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new j,jn=new j,nl=new j,Qn=new j,fr=new j,dr=new j,wc=new j,il=new j,rl=new j,sl=new j,ol=new Et,al=new Et,ll=new Et,mi=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),jn.subVectors(n,t),nl.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(jn),c=Un.dot(nl),l=jn.dot(jn),h=jn.dot(nl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(l*c-a*h)*u,m=(o*h-a*c)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ol,s.x),o.addScaledVector(al,s.y),o.addScaledVector(ll,s.z),o}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),jn.subVectors(e,t),Un.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Un.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;fr.subVectors(r,n),dr.subVectors(s,n),il.subVectors(e,n);let c=fr.dot(il),l=dr.dot(il);if(c<=0&&l<=0)return t.copy(n);rl.subVectors(e,r);let h=fr.dot(rl),d=dr.dot(rl);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(fr,o);sl.subVectors(e,s);let p=fr.dot(sl),m=dr.dot(sl);if(m>=0&&p<=m)return t.copy(s);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(dr,a);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return wc.subVectors(s,r),a=(d-h)/(d-h+(p-m)),t.copy(r).addScaledVector(wc,a);let f=1/(g+v+u);return o=v*f,a=u*f,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=yu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=cl(o,s,e+1/3),this.g=cl(o,s,e),this.b=cl(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return lt.workingToColorSpace(Yt.copy(this),e),Math.round(it(Yt.r*255,0,255))*65536+Math.round(it(Yt.g*255,0,255))*256+Math.round(it(Yt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Pt){lt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,r=Yt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Hs);let n=Xa(di.h,Hs.h,t),r=Xa(di.s,Hs.s,t),s=Xa(di.l,Hs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new ke;ke.NAMES=bh;var Pu=0,Wn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ni,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=oo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new j,Ws=new Je,Du=0,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Du++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ml&&(e.usage=this.usage),e}};var ss=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lu=0,Tn=new ft,hl=new Nt,pr=new j,dn=new Hn,Jr=new Hn,kt=new j,ct=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zl(e)?os:ss)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(dn.min,Jr.min),dn.expandByPoint(kt),kt.addVectors(dn.max,Jr.max),dn.expandByPoint(kt)):(dn.expandByPoint(Jr.min),dn.expandByPoint(Jr.max))}dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kt.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),kt.add(pr)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let X=0;X<n.count;X++)a[X]=new j,c[X]=new j;let l=new j,h=new j,d=new j,u=new Je,p=new Je,m=new Je,v=new j,g=new j;function f(X,w,S){l.fromBufferAttribute(n,X),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),u.fromBufferAttribute(s,X),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,S),h.sub(l),d.sub(l),p.sub(u),m.sub(u);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),a[X].add(v),a[w].add(v),a[S].add(v),c[X].add(g),c[w].add(g),c[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let X=0,w=b.length;X<w;++X){let S=b[X],I=S.start,G=S.count;for(let $=I,Q=I+G;$<Q;$+=3)f(e.getX($+0),e.getX($+1),e.getX($+2))}let T=new j,y=new j,C=new j,E=new j;function R(X){C.fromBufferAttribute(r,X),E.copy(C);let w=a[X];T.copy(w),T.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(E,w);let I=y.dot(c[X])<0?-1:1;o.setXYZW(X,T.x,T.y,T.z,I)}for(let X=0,w=b.length;X<w;++X){let S=b[X],I=S.start,G=S.count;for(let $=I,Q=I+G;$<Q;$+=3)R(e.getX($+0)),R(e.getX($+1)),R(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new j,s=new j,o=new j,a=new j,c=new j,l=new j,h=new j,d=new j;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let f=0;f<h;f++)u[m++]=l[p++]}return new Ut(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=new ft,Di=new is,Xs=new ii,Ac=new j,qs=new j,Ys=new j,Zs=new j,ul=new j,Js=new j,Cc=new j,$s=new j,dt=class extends Nt{constructor(e=new ct,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Js.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(ul.fromBufferAttribute(d,e),o?Js.addScaledVector(ul,h):Js.addScaledVector(ul.sub(t),h))}t.add(Js)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(s),Di.copy(e.ray).recast(e.near),!(Xs.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Xs,Ac)===null||Di.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Ec.copy(s).invert(),Di.copy(e.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],f=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,C=T;y<C;y+=3){let E=a.getX(y),R=a.getX(y+1),X=a.getX(y+2);r=Ks(this,f,e,n,l,h,d,E,R,X),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let b=a.getX(g),T=a.getX(g+1),y=a.getX(g+2);r=Ks(this,o,e,n,l,h,d,b,T,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],f=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,C=T;y<C;y+=3){let E=y,R=y+1,X=y+2;r=Ks(this,f,e,n,l,h,d,E,R,X),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let b=g,T=g+1,y=g+2;r=Ks(this,o,e,n,l,h,d,b,T,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Uu(i,e,t,n,r,s,o,a){let c;if(e.side===Ht?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===ti,a),c===null)return null;$s.copy(a),$s.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($s);return l<t.near||l>t.far?null:{distance:l,point:$s.clone(),object:i}}function Ks(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,qs),i.getVertexPosition(c,Ys),i.getVertexPosition(l,Zs);let h=Uu(i,e,t,n,qs,Ys,Zs,Cc);if(h){let d=new j;mi.getBarycoord(Cc,qs,Ys,Zs,d),r&&(h.uv=mi.getInterpolatedAttribute(r,a,c,l,d,new Je)),s&&(h.uv1=mi.getInterpolatedAttribute(s,a,c,l,d,new Je)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,c,l,d,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new j,materialIndex:0};mi.getNormal(qs,Ys,Zs,u.normal),h.face=u,h.barycoord=d}return h}var Gt=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function m(v,g,f,b,T,y,C,E,R,X,w){let S=y/R,I=C/X,G=y/2,$=C/2,Q=E/2,se=R+1,N=X+1,ue=0,te=0,be=new j;for(let Ee=0;Ee<N;Ee++){let Z=Ee*I-$;for(let le=0;le<se;le++){let ce=le*S-G;be[v]=ce*b,be[g]=Z*T,be[f]=Q,l.push(be.x,be.y,be.z),be[v]=0,be[g]=0,be[f]=E>0?1:-1,h.push(be.x,be.y,be.z),d.push(le/R),d.push(1-Ee/X),ue+=1}}for(let Ee=0;Ee<X;Ee++)for(let Z=0;Z<R;Z++){let le=u+Z+se*Ee,ce=u+Z+se*(Ee+1),Me=u+(Z+1)+se*(Ee+1),D=u+(Z+1)+se*Ee;c.push(le,ce,D),c.push(ce,Me,D),te+=6}a.addGroup(p,te,w),p+=te,u+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let r in n)e[r]=n[r]}return e}function Nu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Th={clone:Yi,merge:jt},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Nu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},as=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new j,Rc=new Je,Ic=new Je,Zt=class extends as{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Ic),t.subVectors(Ic,Rc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,po=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(mr,gr,e,t);r.layers=this.layers,this.add(r);let s=new Zt(mr,gr,e,t);s.layers=this.layers,this.add(s);let o=new Zt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new Zt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new Zt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ls=class extends Vt{constructor(e=[],t=Xi,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mo=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ls(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gt(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:si});s.uniforms.tEquirect.value=t;let o=new dt(r,s),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Fn),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},pn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ou={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var br=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var go=class extends Vt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=on,h=on,d,u){super(null,o,a,c,l,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends Ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new ft,Pc=new ft,js=[],Dc=new Hn,zu=new ft,$r=new dt,Kr=new ii,zi=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,zu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Dc.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Kr.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),Pc.multiplyMatrices(n,_r),$r.matrixWorld=Pc,$r.raycast(e,js);for(let o=0,a=js.length;o<a;o++){let c=js[o];c.instanceId=s,c.object=this,t.push(c)}js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(r*this.count),r,this.count,qo,zn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fl=new j,ku=new j,Vu=new Qe,Gn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fl.subVectors(n,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vu.getNormalMatrix(e),r=this.coplanarPoint(fl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new ii,Gu=new Je(.5,.5),Qs=new j,wr=class{constructor(e=new Gn,t=new Gn,n=new Gn,r=new Gn,s=new Gn,o=new Gn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],p=s[7],m=s[8],v=s[9],g=s[10],f=s[11],b=s[12],T=s[13],y=s[14],C=s[15];if(r[0].setComponents(l-o,p-h,f-m,C-b).normalize(),r[1].setComponents(l+o,p+h,f+m,C+b).normalize(),r[2].setComponents(l+a,p+d,f+v,C+T).normalize(),r[3].setComponents(l-a,p-d,f-v,C-T).normalize(),n)r[4].setComponents(c,u,g,y).normalize(),r[5].setComponents(l-c,p-u,f-g,C-y).normalize();else if(r[4].setComponents(l-c,p-u,f-g,C-y).normalize(),t===Nn)r[5].setComponents(l+c,p+u,f+g,C+y).normalize();else if(t===es)r[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);let t=Gu.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Qs.x=r.normal.x>0?e.max.x:e.min.x,Qs.y=r.normal.y>0?e.max.y:e.min.y,Qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _o=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lc=new ft,Sl=new is,eo=new ii,to=new j,hs=class extends Nt{constructor(e=new ct,t=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),eo.radius+=s,e.ray.intersectsSphere(eo)===!1)return;Lc.copy(r).invert(),Sl.copy(e.ray).applyMatrix4(Lc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,v=p;m<v;m++){let g=l.getX(m);to.fromBufferAttribute(d,g),Uc(to,g,c,r,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,v=p;m<v;m++)to.fromBufferAttribute(d,m),Uc(to,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Uc(i,e,t,n,r,s,o){let a=Sl.distanceSqToPoint(i);if(a<t){let c=new j;Sl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ri=class extends Vt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ki=class extends Vt{constructor(e,t,n=Si,r,s,o,a=on,c=on,l,h=vr,d=1){if(h!==vr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},us=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bn=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,v=[],g=n/2,f=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(p,2));function b(){let y=new j,C=new j,E=0,R=(t-e)/n;for(let X=0;X<=s;X++){let w=[],S=X/s,I=S*(t-e)+e;for(let G=0;G<=r;G++){let $=G/r,Q=$*c+a,se=Math.sin(Q),N=Math.cos(Q);C.x=I*se,C.y=-S*n+g,C.z=I*N,d.push(C.x,C.y,C.z),y.set(se,R,N).normalize(),u.push(y.x,y.y,y.z),p.push($,1-S),w.push(m++)}v.push(w)}for(let X=0;X<r;X++)for(let w=0;w<s;w++){let S=v[w][X],I=v[w+1][X],G=v[w+1][X+1],$=v[w][X+1];(e>0||w!==0)&&(h.push(S,I,$),E+=3),(t>0||w!==s-1)&&(h.push(I,G,$),E+=3)}l.addGroup(f,E,0),f+=E}function T(y){let C=m,E=new Je,R=new j,X=0,w=y===!0?e:t,S=y===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;let I=m;for(let G=0;G<=r;G++){let Q=G/r*c+a,se=Math.cos(Q),N=Math.sin(Q);R.x=w*N,R.y=g*S,R.z=w*se,d.push(R.x,R.y,R.z),u.push(0,S,0),E.x=se*.5+.5,E.y=N*.5*S+.5,p.push(E.x,E.y),m++}for(let G=0;G<r;G++){let $=C+G,Q=I+G;y===!0?h.push(Q,Q+1,$):h.push(Q+1,Q,$),X+=3}l.addGroup(f,X,y===!0?1:2),f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fs=class i extends Bn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class i extends ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new j,y=new j,C=new j;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],y),p(t[E+2],C),c(T,y,C,b)}function c(b,T,y,C){let E=C+1,R=[];for(let X=0;X<=E;X++){R[X]=[];let w=b.clone().lerp(y,X/E),S=T.clone().lerp(y,X/E),I=E-X;for(let G=0;G<=I;G++)G===0&&X===E?R[X][G]=w:R[X][G]=w.clone().lerp(S,G/I)}for(let X=0;X<E;X++)for(let w=0;w<2*(E-X)-1;w++){let S=Math.floor(w/2);w%2===0?(u(R[X][S+1]),u(R[X+1][S]),u(R[X][S])):(u(R[X][S+1]),u(R[X+1][S+1]),u(R[X+1][S]))}}function l(b){let T=new j;for(let y=0;y<s.length;y+=3)T.x=s[y+0],T.y=s[y+1],T.z=s[y+2],T.normalize().multiplyScalar(b),s[y+0]=T.x,s[y+1]=T.y,s[y+2]=T.z}function h(){let b=new j;for(let T=0;T<s.length;T+=3){b.x=s[T+0],b.y=s[T+1],b.z=s[T+2];let y=g(b)/2/Math.PI+.5,C=f(b)/Math.PI+.5;o.push(y,1-C)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){let T=o[b+0],y=o[b+2],C=o[b+4],E=Math.max(T,y,C),R=Math.min(T,y,C);E>.9&&R<.1&&(T<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function p(b,T){let y=b*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function m(){let b=new j,T=new j,y=new j,C=new j,E=new Je,R=new Je,X=new Je;for(let w=0,S=0;w<s.length;w+=9,S+=6){b.set(s[w+0],s[w+1],s[w+2]),T.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),E.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),X.set(o[S+4],o[S+5]),C.copy(b).add(T).add(y).divideScalar(3);let I=g(C);v(E,S+0,b,I),v(R,S+2,T,I),v(X,S+4,y,I)}}function v(b,T,y,C){C<0&&b.x===1&&(o[T]=b.x-1),y.x===0&&y.z===0&&(o[T]=C/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ds=class i extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],u=n[r+1]-h,p=(o-h)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Je:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,r=[],s=[],o=[],a=new j,c=new ft;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new j)}s[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(it(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Vl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,p*=h,r(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var no=new j,dl=new Vl,pl=new Vl,ml=new Vl,Vi=class extends xo{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(no.subVectors(r[0],r[1]).add(r[0]),l=no);let d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(no.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=no),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),dl.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,g),pl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,g),ml.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),pl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),ml.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(dl.calc(c),pl.calc(c),ml.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ar=class i extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class i extends Er{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Cn=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,d=e/a,u=t/c,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){let b=f*u-o;for(let T=0;T<l;T++){let y=T*d-s;m.push(y,-b,0),v.push(0,0,1),g.push(T/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<a;b++){let T=b+l*f,y=b+l*(f+1),C=b+1+l*(f+1),E=b+1+l*f;p.push(T,y,E),p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new j,u=new j,p=[],m=[],v=[],g=[];for(let f=0;f<=n;f++){let b=[],T=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let E=C/t;d.x=-e*Math.cos(r+E*s)*Math.sin(o+T*a),d.y=e*Math.cos(o+T*a),d.z=e*Math.sin(r+E*s)*Math.sin(o+T*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(E+y,1-T),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let T=h[f][b+1],y=h[f][b],C=h[f+1][b],E=h[f+1][b+1];(f!==0||o>0)&&p.push(T,y,E),(f!==n-1||c<Math.PI)&&p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ps=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new j,d=new j,u=new j;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let v=m/r*s,g=p/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,f=(r+1)*(p-1)+m,b=(r+1)*p+m;o.push(v,g,b),o.push(g,f,b)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ft=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var At=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Hi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xl:s=e,a=2*t-n;break;case vl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xl:o=e,c=2*n-t;break;case vl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,f=-u*g+2*u*v-u*m,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,T=(-1-p)*g+(1.5+p)*v+.5*m,y=p*g-p*v;for(let C=0;C!==a;++C)s[C]=f*o[h+C]+b*o[l+C]+T*o[c+C]+y*o[d+C];return s}},Mo=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},So=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Hu(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ro,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[u+m]||v!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=lo;var vi=class extends mn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=jr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};bo.prototype.ValueTypeName="color";var To=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};To.prototype.ValueTypeName="number";var wo=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(s,0,o,l-a,o,l,c);return s}},ms=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends mn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=jr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};Eo.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wh=new Ao,Co=class{constructor(e){this.manager=e!==void 0?e:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_s=class extends gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gl=new ft,Nc=new j,Fc=new j,bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nc),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wi=class extends as{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tl=class extends bl{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Tl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ro=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gl="\\[\\]\\.:\\/",Wu=new RegExp("["+Gl+"]","g"),Hl="[^"+Gl+"]",Xu="[^"+Gl.replace("\\.","")+"]",qu=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Yu=/(WCOD+)?/.source.replace("WCOD",Xu),Zu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),Ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),$u=new RegExp("^"+qu+Yu+Zu+Ju+"$"),Ku=["material","materials","bones","map"],wl=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wu,"")}static parseTrackName(e){let t=$u.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ku.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=wl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W0=new Float32Array(1);function Wl(i,e,t,n){let r=ju(n);switch(t){case Ul:return i*e;case qo:return i*e/r.components*r.byteLength;case Yo:return i*e/r.components*r.byteLength;case Fl:return i*e*2/r.components*r.byteLength;case Zo:return i*e*2/r.components*r.byteLength;case Nl:return i*e*3/r.components*r.byteLength;case Rn:return i*e*4/r.components*r.byteLength;case Jo:return i*e*4/r.components*r.byteLength;case Ss:case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ts:case ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Qo:return Math.max(i,16)*Math.max(e,8)/4;case $o:case jo:return Math.max(i,8)*Math.max(e,8)/2;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _a:case xa:case va:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ju(i){switch(i){case gn:case Il:return{byteLength:1,components:1};case Rr:case Pl:case bi:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case Si:case Ho:case zn:return{byteLength:4,components:1};case Dl:case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function of(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){let m=d[u],v=d[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){let v=d[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Df=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,Jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rd=`PhysicalMaterial material;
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
#endif`,sd=`struct PhysicalMaterial {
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
}`,od=`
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ud=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gd=`#if defined( USE_POINTS_UV )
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
#endif`,_d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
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
#endif`,bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rd=`#ifdef USE_NORMALMAP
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
#endif`,Id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Od=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xd=`float getShadowMask() {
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
}`,qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,$d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ap=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,mp=`#define DISTANCE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Dp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:af,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:ff,aomap_fragment:df,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:_f,beginnormal_vertex:xf,bsdfs:vf,iridescence_fragment:yf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:wf,color_fragment:Ef,color_pars_fragment:Af,color_pars_vertex:Cf,color_vertex:Rf,common:If,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Lf,displacementmap_vertex:Uf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:Bf,colorspace_pars_fragment:Of,envmap_fragment:zf,envmap_common_pars_fragment:kf,envmap_pars_fragment:Vf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:Qf,envmap_vertex:Hf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:qf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:Jf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Kf,lights_pars_begin:jf,lights_toon_fragment:ed,lights_toon_pars_fragment:td,lights_phong_fragment:nd,lights_phong_pars_fragment:id,lights_physical_fragment:rd,lights_physical_pars_fragment:sd,lights_fragment_begin:od,lights_fragment_maps:ad,lights_fragment_end:ld,logdepthbuf_fragment:cd,logdepthbuf_pars_fragment:hd,logdepthbuf_pars_vertex:ud,logdepthbuf_vertex:fd,map_fragment:dd,map_pars_fragment:pd,map_particle_fragment:md,map_particle_pars_fragment:gd,metalnessmap_fragment:_d,metalnessmap_pars_fragment:xd,morphinstance_vertex:vd,morphcolor_vertex:yd,morphnormal_vertex:Md,morphtarget_pars_vertex:Sd,morphtarget_vertex:bd,normal_fragment_begin:Td,normal_fragment_maps:wd,normal_pars_fragment:Ed,normal_pars_vertex:Ad,normal_vertex:Cd,normalmap_pars_fragment:Rd,clearcoat_normal_fragment_begin:Id,clearcoat_normal_fragment_maps:Pd,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Ld,opaque_fragment:Ud,packing:Nd,premultiplied_alpha_fragment:Fd,project_vertex:Bd,dithering_fragment:Od,dithering_pars_fragment:zd,roughnessmap_fragment:kd,roughnessmap_pars_fragment:Vd,shadowmap_pars_fragment:Gd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Xd,skinbase_vertex:qd,skinning_pars_vertex:Yd,skinning_vertex:Zd,skinnormal_vertex:Jd,specularmap_fragment:$d,specularmap_pars_fragment:Kd,tonemapping_fragment:jd,tonemapping_pars_fragment:Qd,transmission_fragment:ep,transmission_pars_fragment:tp,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:rp,worldpos_vertex:sp,background_vert:op,background_frag:ap,backgroundCube_vert:lp,backgroundCube_frag:cp,cube_vert:hp,cube_frag:up,depth_vert:fp,depth_frag:dp,distanceRGBA_vert:pp,distanceRGBA_frag:mp,equirect_vert:gp,equirect_frag:_p,linedashed_vert:xp,linedashed_frag:vp,meshbasic_vert:yp,meshbasic_frag:Mp,meshlambert_vert:Sp,meshlambert_frag:bp,meshmatcap_vert:Tp,meshmatcap_frag:wp,meshnormal_vert:Ep,meshnormal_frag:Ap,meshphong_vert:Cp,meshphong_frag:Rp,meshphysical_vert:Ip,meshphysical_frag:Pp,meshtoon_vert:Dp,meshtoon_frag:Lp,points_vert:Up,points_frag:Np,shadow_vert:Fp,shadow_frag:Bp,sprite_vert:Op,sprite_frag:zp},Be={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},qn={basic:{uniforms:jt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:jt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:jt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:jt([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:jt([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:jt([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:jt([Be.points,Be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:jt([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:jt([Be.common,Be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:jt([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:jt([Be.sprite,Be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:jt([Be.common,Be.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:jt([Be.lights,Be.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};qn.physical={uniforms:jt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var wa={r:0,b:0,g:0},Zi=new Jt,kp=new ft;function Vp(i,e,t,n,r,s,o){let a=new ke(0),c=s===!0?0:1,l,h,d=null,u=0,p=null;function m(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function v(T){let y=!1,C=m(T);C===null?f(a,c):C&&C.isColor&&(f(C,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,y){let C=m(y);C&&(C.isCubeTexture||C.mapping===ys)?(h===void 0&&(h=new dt(new Gt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Yi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(Zi)),h.material.toneMapped=lt.getTransfer(C.colorSpace)!==pt,(d!==C||u!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new dt(new Cn(2,2),new $t({name:"BackgroundMaterial",uniforms:Yi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(C.colorSpace)!==pt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,y){T.getRGB(wa,kl(i)),n.buffers.color.setClear(wa.r,wa.g,wa.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(a,c)},render:v,addToRenderList:g,dispose:b}}function Gp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(S,I,G,$,Q){let se=!1,N=d($,G,I);s!==N&&(s=N,l(s.object)),se=p(S,$,G,Q),se&&m(S,$,G,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,y(S,I,G,$),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,I,G){let $=G.wireframe===!0,Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let se=Q[I.id];se===void 0&&(se={},Q[I.id]=se);let N=se[$];return N===void 0&&(N=u(c()),se[$]=N),N}function u(S){let I=[],G=[],$=[];for(let Q=0;Q<t;Q++)I[Q]=0,G[Q]=0,$[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:$,object:S,attributes:{},index:null}}function p(S,I,G,$){let Q=s.attributes,se=I.attributes,N=0,ue=G.getAttributes();for(let te in ue)if(ue[te].location>=0){let Ee=Q[te],Z=se[te];if(Z===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Ee===void 0||Ee.attribute!==Z||Z&&Ee.data!==Z.data)return!0;N++}return s.attributesNum!==N||s.index!==$}function m(S,I,G,$){let Q={},se=I.attributes,N=0,ue=G.getAttributes();for(let te in ue)if(ue[te].location>=0){let Ee=se[te];Ee===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(Ee=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(Ee=S.instanceColor));let Z={};Z.attribute=Ee,Ee&&Ee.data&&(Z.data=Ee.data),Q[te]=Z,N++}s.attributes=Q,s.attributesNum=N,s.index=$}function v(){let S=s.newAttributes;for(let I=0,G=S.length;I<G;I++)S[I]=0}function g(S){f(S,0)}function f(S,I){let G=s.newAttributes,$=s.enabledAttributes,Q=s.attributeDivisors;G[S]=1,$[S]===0&&(i.enableVertexAttribArray(S),$[S]=1),Q[S]!==I&&(i.vertexAttribDivisor(S,I),Q[S]=I)}function b(){let S=s.newAttributes,I=s.enabledAttributes;for(let G=0,$=I.length;G<$;G++)I[G]!==S[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function T(S,I,G,$,Q,se,N){N===!0?i.vertexAttribIPointer(S,I,G,Q,se):i.vertexAttribPointer(S,I,G,$,Q,se)}function y(S,I,G,$){v();let Q=$.attributes,se=G.getAttributes(),N=I.defaultAttributeValues;for(let ue in se){let te=se[ue];if(te.location>=0){let be=Q[ue];if(be===void 0&&(ue==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),ue==="instanceColor"&&S.instanceColor&&(be=S.instanceColor)),be!==void 0){let Ee=be.normalized,Z=be.itemSize,le=e.get(be);if(le===void 0)continue;let ce=le.buffer,Me=le.type,D=le.bytesPerElement,L=Me===i.INT||Me===i.UNSIGNED_INT||be.gpuType===Ho;if(be.isInterleavedBufferAttribute){let k=be.data,K=k.stride,de=be.offset;if(k.isInstancedInterleavedBuffer){for(let ae=0;ae<te.locationSize;ae++)f(te.location+ae,k.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ae=0;ae<te.locationSize;ae++)g(te.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ae=0;ae<te.locationSize;ae++)T(te.location+ae,Z/te.locationSize,Me,Ee,K*D,(de+Z/te.locationSize*ae)*D,L)}else{if(be.isInstancedBufferAttribute){for(let k=0;k<te.locationSize;k++)f(te.location+k,be.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let k=0;k<te.locationSize;k++)g(te.location+k);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let k=0;k<te.locationSize;k++)T(te.location+k,Z/te.locationSize,Me,Ee,Z*D,Z/te.locationSize*k*D,L)}}else if(N!==void 0){let Ee=N[ue];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(te.location,Ee);break;case 3:i.vertexAttrib3fv(te.location,Ee);break;case 4:i.vertexAttrib4fv(te.location,Ee);break;default:i.vertexAttrib1fv(te.location,Ee)}}}}b()}function C(){X();for(let S in n){let I=n[S];for(let G in I){let $=I[G];for(let Q in $)h($[Q].object),delete $[Q];delete I[G]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let G in I){let $=I[G];for(let Q in $)h($[Q].object),delete $[Q];delete I[G]}delete n[S.id]}function R(S){for(let I in n){let G=n[I];if(G[S.id]===void 0)continue;let $=G[S.id];for(let Q in $)h($[Q].object),delete $[Q];delete G[S.id]}}function X(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:X,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Hp(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let m=0;m<d;m++)p+=h[m];t.update(p,n,1)}function c(l,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let X=R===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==zn&&!X)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function Xp(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Gn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||r;return r=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let b=s?0:n,T=b*4,y=f.clippingState||null;c.value=y,y=h(m,u,T,p);for(let C=0;C!==T;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let f=p+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,y=p;T!==v;++T,y+=4)o.copy(d[T]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function qp(i){let e=new WeakMap;function t(o,a){return a===ko?o.mapping=Xi:a===Vo&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ko||a===Vo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ur=4,Eh=[.125,.215,.35,.446,.526,.582],Ki=20,Xl=new Wi,Ah=new ke,ql=null,Yl=0,Zl=0,Jl=!1,$i=(1+Math.sqrt(5))/2,Lr=1/$i,Ch=[new j(-$i,Lr,0),new j($i,Lr,0),new j(-Lr,0,$i),new j(Lr,0,$i),new j(0,$i,-Lr),new j(0,$i,Lr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Yp=new j,Ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Yp}=s;ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,Yl,Zl),this._renderer.xr.enabled=Jl,e.scissorTest=!1,Ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:bi,format:Rn,colorSpace:Bi,depthBuffer:!1},r=Rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(s)),this._blurMaterial=Jp(s,e,t)}return r}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,r,s){let c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Ah),d.toneMapping=oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let v=new Oi({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new dt(new Gt,v),f=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,f=!0):(v.color.copy(Ah),f=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[T],s.y,s.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[T]));let C=this._cubeSize;Ea(r,y*C,T>2?C:0,C,C),d.setRenderTarget(r),f&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Xi||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ea(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(r-s-1)%Ch.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new dt(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Ki;g>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);let f=[],b=0;for(let R=0;R<Ki;++R){let X=R/v,w=Math.exp(-X*X/2);f.push(w),R===0?b+=w:R<g&&(b+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:T}=this;u.dTheta.value=m,u.mipInt.value=T-n;let y=this._sizeLods[r],C=3*y*(r>T-Ur?r-T+Ur:0),E=4*(this._cubeSize-y);Ea(t,C,E,3*y,2*y),c.setRenderTarget(t),c.render(d,Xl)}};function Zp(i){let e=[],t=[],n=[],r=i,s=i-Ur+1+Eh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ur?c=Eh[o-i+Ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,m=6,v=3,g=2,f=1,b=new Float32Array(v*m*p),T=new Float32Array(g*m*p),y=new Float32Array(f*m*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,X=E>2?0:-1,w=[R,X,0,R+2/3,X,0,R+2/3,X+1,0,R,X,0,R+2/3,X+1,0,R,X+1,0];b.set(w,v*m*E),T.set(u,g*m*E);let S=[E,E,E,E,E,E];y.set(S,f*m*E)}let C=new ct;C.setAttribute("position",new Ut(b,v)),C.setAttribute("uv",new Ut(T,g)),C.setAttribute("faceIndex",new Ut(y,f)),e.push(C),r>Ur&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rh(i,e,t){let n=new An(i,e,t);return n.texture.mapping=ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ea(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Jp(i,e,t){let n=new Float32Array(Ki),r=new j(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ih(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ph(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function $p(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ko||c===Vo,h=c===Xi||c===qi;if(l||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Ca(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Ca(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function jp(i,e,t,n){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,m=d.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let T=0,y=b.length;T<y;T+=3){let C=b[T+0],E=b[T+1],R=b[T+2];u.push(C,E,E,R,R,C)}}else if(m!==void 0){let b=m.array;v=m.version;for(let T=0,y=b.length/3-1;T<y;T+=3){let C=T+0,E=T+1,R=T+2;u.push(C,E,E,R,R,C)}}else return;let g=new(zl(u)?os:ss)(u,1);g.version=v;let f=s.get(d);f&&e.remove(f),s.set(d,g)}function h(d){let u=s.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Qp(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*o),t.update(p,n,1)}function l(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,s,u*o,m),t.update(p,n,m))}function h(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,n,1)}function d(u,p,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)l(u[f]/o,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,v,0,m);let f=0;for(let b=0;b<m;b++)f+=p[b]*v[b];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function em(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function tm(i,e,t){let n=new WeakMap,r=new Et;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let y=a.attributes.position.count*T,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*C*4*d),R=new ns(E,y,C,d);R.type=zn,R.needsUpdate=!0;let X=T*4;for(let S=0;S<d;S++){let I=g[S],G=f[S],$=b[S],Q=y*C*4*S;for(let se=0;se<I.count;se++){let N=se*X;p===!0&&(r.fromBufferAttribute(I,se),E[Q+N+0]=r.x,E[Q+N+1]=r.y,E[Q+N+2]=r.z,E[Q+N+3]=0),m===!0&&(r.fromBufferAttribute(G,se),E[Q+N+4]=r.x,E[Q+N+5]=r.y,E[Q+N+6]=r.z,E[Q+N+7]=0),v===!0&&(r.fromBufferAttribute($,se),E[Q+N+8]=r.x,E[Q+N+9]=r.y,E[Q+N+10]=r.z,E[Q+N+11]=$.itemSize===4?r.w:1)}}u={count:d,texture:R,size:new Je(y,C)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function nm(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var $h=new Vt,Dh=new ki(1,1),Kh=new ns,jh=new fo,Qh=new ls,Lh=[],Uh=[],Nh=new Float32Array(16),Fh=new Float32Array(9),Bh=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Lh[r];if(s===void 0&&(s=new Float32Array(r),Lh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ia(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Ot(t,n)}}function lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),Ot(t,n)}}function cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Ot(t,n)}}function hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function xm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=Bl,s=Dh):s=$h,t.setTexture2D(e||s,r)}function vm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||jh,r)}function ym(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Qh,r)}function Mm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kh,r)}function Sm(i){switch(i){case 5126:return im;case 35664:return rm;case 35665:return sm;case 35666:return om;case 35674:return am;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return dm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}function bm(i,e){i.uniform1fv(this.addr,e)}function Tm(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function wm(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function Em(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function Am(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cm(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rm(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Im(i,e){i.uniform1iv(this.addr,e)}function Pm(i,e){i.uniform2iv(this.addr,e)}function Dm(i,e){i.uniform3iv(this.addr,e)}function Lm(i,e){i.uniform4iv(this.addr,e)}function Um(i,e){i.uniform1uiv(this.addr,e)}function Nm(i,e){i.uniform2uiv(this.addr,e)}function Fm(i,e){i.uniform3uiv(this.addr,e)}function Bm(i,e){i.uniform4uiv(this.addr,e)}function Om(i,e,t){let n=this.cache,r=e.length,s=Ia(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||$h,s[o])}function zm(i,e,t){let n=this.cache,r=e.length,s=Ia(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||jh,s[o])}function km(i,e,t){let n=this.cache,r=e.length,s=Ia(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Qh,s[o])}function Vm(i,e,t){let n=this.cache,r=e.length,s=Ia(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Kh,s[o])}function Gm(i){switch(i){case 5126:return bm;case 35664:return Tm;case 35665:return wm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Dm;case 35669:case 35673:return Lm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Vm}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sm(t.type)}},jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gm(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function Hm(i,e,t){let n=i.name,r=n.length;for($l.lastIndex=0;;){let s=$l.exec(n),o=$l.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Oh(t,l===void 0?new Kl(a,i,e):new jl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ql(a),Oh(t,d)),t=d}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Hm(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wm=37297,Xm=0;function qm(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kh=new Qe;function Ym(i){lt._getMatrix(kh,lt.workingColorSpace,i);let e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qm(i.getShaderSource(e),a)}else return s}function Zm(i,e){let t=Ym(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jm(i,e){let t;switch(e){case sh:t="Linear";break;case oh:t="Reinhard";break;case ah:t="Cineon";break;case lh:t="ACESFilmic";break;case zo:t="AgX";break;case hh:t="Neutral";break;case ch:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Aa=new j;function $m(){lt.getLuminanceCoefficients(Aa);let i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function As(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(e0,n0)}var t0=new Map;function n0(i,e){let t=et[e];if(t===void 0){let n=t0.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ec(t)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(i0,r0)}function r0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qi&&(e="ENVMAP_MODE_REFRACTION"),e}function l0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oo:e="ENVMAP_BLENDING_MULTIPLY";break;case ih:e="ENVMAP_BLENDING_MIX";break;case rh:e="ENVMAP_BLENDING_ADD";break}return e}function c0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h0(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=s0(t),l=o0(t),h=a0(t),d=l0(t),u=c0(t),p=Km(t),m=jm(s),v=r.createProgram(),g,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(As).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(As).join(`
`),f.length>0&&(f+=`
`)):(g=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),f=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?et.tonemapping_pars_fragment:"",t.toneMapping!==oi?Jm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Zm("linearToOutputTexel",t.outputColorSpace),$m(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),o=ec(o),o=Gh(o,t),o=Hh(o,t),a=ec(a),a=Gh(a,t),a=Hh(a,t),o=Wh(o),a=Wh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=b+g+o,y=b+f+a,C=zh(r,r.VERTEX_SHADER,T),E=zh(r,r.FRAGMENT_SHADER,y);r.attachShader(v,C),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(I){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(v)||"",$=r.getShaderInfoLog(C)||"",Q=r.getShaderInfoLog(E)||"",se=G.trim(),N=$.trim(),ue=Q.trim(),te=!0,be=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,C,E);else{let Ee=Vh(r,C,"vertex"),Z=Vh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+se+`
`+Ee+`
`+Z)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(N===""||ue==="")&&(be=!1);be&&(I.diagnostics={runnable:te,programLog:se,vertexShader:{log:N,prefix:g},fragmentShader:{log:ue,prefix:f}})}r.deleteShader(C),r.deleteShader(E),X=new Nr(r,v),w=Qm(r,v)}let X;this.getUniforms=function(){return X===void 0&&R(this),X};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,Wm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var u0=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nc(e),t.set(e,n)),n}},nc=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function f0(i,e,t,n,r,s,o){let a=new rs,c=new tc,l=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,I,G,$){let Q=G.fog,se=$.geometry,N=w.isMeshStandardMaterial?G.environment:null,ue=(w.isMeshStandardMaterial?t:e).get(w.envMap||N),te=ue&&ue.mapping===ys?ue.image.height:null,be=m[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Ee=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Z=Ee!==void 0?Ee.length:0,le=0;se.morphAttributes.position!==void 0&&(le=1),se.morphAttributes.normal!==void 0&&(le=2),se.morphAttributes.color!==void 0&&(le=3);let ce,Me,D,L;if(be){let We=qn[be];ce=We.vertexShader,Me=We.fragmentShader}else ce=w.vertexShader,Me=w.fragmentShader,c.update(w),D=c.getVertexShaderID(w),L=c.getFragmentShaderID(w);let k=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),de=$.isInstancedMesh===!0,ae=$.isBatchedMesh===!0,O=!!w.map,Y=!!w.matcap,M=!!ue,he=!!w.aoMap,J=!!w.lightMap,ie=!!w.bumpMap,fe=!!w.normalMap,B=!!w.displacementMap,P=!!w.emissiveMap,U=!!w.metalnessMap,H=!!w.roughnessMap,z=w.anisotropy>0,x=w.clearcoat>0,_=w.dispersion>0,F=w.iridescence>0,V=w.sheen>0,ee=w.transmission>0,q=z&&!!w.anisotropyMap,ye=x&&!!w.clearcoatMap,Te=x&&!!w.clearcoatNormalMap,Ae=x&&!!w.clearcoatRoughnessMap,Re=F&&!!w.iridescenceMap,Se=F&&!!w.iridescenceThicknessMap,Ie=V&&!!w.sheenColorMap,Ne=V&&!!w.sheenRoughnessMap,Pe=!!w.specularMap,ne=!!w.specularColorMap,we=!!w.specularIntensityMap,W=ee&&!!w.transmissionMap,me=ee&&!!w.thicknessMap,ve=!!w.gradientMap,Ce=!!w.alphaMap,xe=w.alphaTest>0,ge=!!w.alphaHash,De=!!w.extensions,Fe=oi;w.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let je={shaderID:be,shaderType:w.type,shaderName:w.name,vertexShader:ce,fragmentShader:Me,defines:w.defines,customVertexShaderID:D,customFragmentShaderID:L,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:ae,batchingColor:ae&&$._colorsTexture!==null,instancing:de,instancingColor:de&&$.instanceColor!==null,instancingMorph:de&&$.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Bi,alphaToCoverage:!!w.alphaToCoverage,map:O,matcap:Y,envMap:M,envMapMode:M&&ue.mapping,envMapCubeUVHeight:te,aoMap:he,lightMap:J,bumpMap:ie,normalMap:fe,displacementMap:u&&B,emissiveMap:P,normalMapObjectSpace:fe&&w.normalMapType===dh,normalMapTangentSpace:fe&&w.normalMapType===Ta,metalnessMap:U,roughnessMap:H,anisotropy:z,anisotropyMap:q,clearcoat:x,clearcoatMap:ye,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ae,dispersion:_,iridescence:F,iridescenceMap:Re,iridescenceThicknessMap:Se,sheen:V,sheenColorMap:Ie,sheenRoughnessMap:Ne,specularMap:Pe,specularColorMap:ne,specularIntensityMap:we,transmission:ee,transmissionMap:W,thicknessMap:me,gradientMap:ve,opaque:w.transparent===!1&&w.blending===Ni&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:xe,alphaHash:ge,combine:w.combine,mapUv:O&&v(w.map.channel),aoMapUv:he&&v(w.aoMap.channel),lightMapUv:J&&v(w.lightMap.channel),bumpMapUv:ie&&v(w.bumpMap.channel),normalMapUv:fe&&v(w.normalMap.channel),displacementMapUv:B&&v(w.displacementMap.channel),emissiveMapUv:P&&v(w.emissiveMap.channel),metalnessMapUv:U&&v(w.metalnessMap.channel),roughnessMapUv:H&&v(w.roughnessMap.channel),anisotropyMapUv:q&&v(w.anisotropyMap.channel),clearcoatMapUv:ye&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Te&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(w.sheenRoughnessMap.channel),specularMapUv:Pe&&v(w.specularMap.channel),specularColorMapUv:ne&&v(w.specularColorMap.channel),specularIntensityMapUv:we&&v(w.specularIntensityMap.channel),transmissionMapUv:W&&v(w.transmissionMap.channel),thicknessMapUv:me&&v(w.thicknessMap.channel),alphaMapUv:Ce&&v(w.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(fe||z),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!se.attributes.uv&&(O||Ce),fog:!!Q,useFog:w.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:$.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:O&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:P&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===gt,flipSided:w.side===Ht,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function f(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(b(S,w),T(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function b(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function T(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let S=m[w.type],I;if(S){let G=qn[S];I=Th.clone(G.uniforms)}else I=w.uniforms;return I}function C(w,S){let I;for(let G=0,$=h.length;G<$;G++){let Q=h[G];if(Q.cacheKey===S){I=Q,++I.usedTimes;break}}return I===void 0&&(I=new h0(i,S,w,s),h.push(I)),I}function E(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function X(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:X}}function d0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function p0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,u,p,m,v,g){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=v,f.group=g),e++,f}function a(d,u,p,m,v,g){let f=o(d,u,p,m,v,g);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,u,p,m,v,g){let f=o(d,u,p,m,v,g);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,u){t.length>1&&t.sort(d||p0),n.length>1&&n.sort(u||qh),r.length>1&&r.sort(u||qh)}function h(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function m0(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Yh,i.set(n,[o])):r>=s.length?(o=new Yh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function g0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new ke};break;case"SpotLight":t={position:new j,direction:new j,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function _0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x0=0;function v0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y0(i){let e=new g0,t=_0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let r=new j,s=new ft,o=new ft;function a(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,b=0,T=0,y=0,C=0,E=0,R=0;l.sort(v0);for(let w=0,S=l.length;w<S;w++){let I=l[w],G=I.color,$=I.intensity,Q=I.distance,se=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=G.r*$,d+=G.g*$,u+=G.b*$;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],$);R++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ue=I.shadow,te=t.get(I);te.shadowIntensity=ue.intensity,te.shadowBias=ue.bias,te.shadowNormalBias=ue.normalBias,te.shadowRadius=ue.radius,te.shadowMapSize=ue.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=se,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(G).multiplyScalar($),N.distance=Q,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[v]=N;let ue=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,ue.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=ue.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=ue.intensity,te.shadowBias=ue.bias,te.shadowNormalBias=ue.normalBias,te.shadowRadius=ue.radius,te.shadowMapSize=ue.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=se,y++}v++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(G).multiplyScalar($),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=N,g++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let ue=I.shadow,te=t.get(I);te.shadowIntensity=ue.intensity,te.shadowBias=ue.bias,te.shadowNormalBias=ue.normalBias,te.shadowRadius=ue.radius,te.shadowMapSize=ue.mapSize,te.shadowCameraNear=ue.camera.near,te.shadowCameraFar=ue.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=se,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar($),N.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[f]=N,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let X=n.hash;(X.directionalLength!==p||X.pointLength!==m||X.spotLength!==v||X.rectAreaLength!==g||X.hemiLength!==f||X.numDirectionalShadows!==b||X.numPointShadows!==T||X.numSpotShadows!==y||X.numSpotMaps!==C||X.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,X.directionalLength=p,X.pointLength=m,X.spotLength=v,X.rectAreaLength=g,X.hemiLength=f,X.numDirectionalShadows=b,X.numPointShadows=T,X.numSpotShadows=y,X.numSpotMaps=C,X.numLightProbes=R,n.version=x0++)}function c(l,h){let d=0,u=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let T=l[f];if(T.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(T.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(T.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),u++}else if(T.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Zh(i){let e=new y0(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function M0(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Zh(i),e.set(r,[a])):s>=o.length?(a=new Zh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`;function T0(i,e,t){let n=new wr,r=new Je,s=new Je,o=new Et,a=new xi({depthPacking:Dr}),c=new vo,l={},h=t.maxTextureSize,d={[ti]:Ht,[Ht]:ti,[gt]:gt},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:S0,fragmentShader:b0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let f=this.type;this.render=function(E,R,X){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(si),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let $=f!==Xn&&this.type===Xn,Q=f===Xn&&this.type!==Xn;for(let se=0,N=E.length;se<N;se++){let ue=E[se],te=ue.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);let be=te.getFrameExtents();if(r.multiply(be),s.copy(te.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/be.x),r.x=s.x*be.x,te.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/be.y),r.y=s.y*be.y,te.mapSize.y=s.y)),te.map===null||$===!0||Q===!0){let Z=this.type!==Xn?{minFilter:on,magFilter:on}:{};te.map!==null&&te.map.dispose(),te.map=new An(r.x,r.y,Z),te.map.texture.name=ue.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let Ee=te.getViewportCount();for(let Z=0;Z<Ee;Z++){let le=te.getViewport(Z);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),G.viewport(o),te.updateMatrices(ue,Z),n=te.getFrustum(),y(R,X,te.camera,ue,this.type)}te.isPointLightShadow!==!0&&this.type===Xn&&b(te,X),te.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,I)};function b(E,R){let X=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new An(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,X,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,X,p,v,null)}function T(E,R,X,w){let S=null,I=X.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=X.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let G=S.uuid,$=R.uuid,Q=l[G];Q===void 0&&(Q={},l[G]=Q);let se=Q[$];se===void 0&&(se=S.clone(),Q[$]=se,R.addEventListener("dispose",C)),S=se}if(S.visible=R.visible,S.wireframe=R.wireframe,w===Xn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,X.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=X}return S}function y(E,R,X,w,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld);let $=e.update(E),Q=E.material;if(Array.isArray(Q)){let se=$.groups;for(let N=0,ue=se.length;N<ue;N++){let te=se[N],be=Q[te.materialIndex];if(be&&be.visible){let Ee=T(E,be,w,S);E.onBeforeShadow(i,E,R,X,$,Ee,te),i.renderBufferDirect(X,null,$,Ee,E,te),E.onAfterShadow(i,E,R,X,$,Ee,te)}}}else if(Q.visible){let se=T(E,Q,w,S);E.onBeforeShadow(i,E,R,X,$,se,null),i.renderBufferDirect(X,null,$,se,E,null),E.onAfterShadow(i,E,R,X,$,se,null)}}let G=E.children;for(let $=0,Q=G.length;$<Q;$++)y(G[$],R,X,w,S)}function C(E){E.target.removeEventListener("dispose",C);for(let X in l){let w=l[X],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var w0={[Po]:Do,[Lo]:Fo,[Uo]:Bo,[Fi]:No,[Do]:Po,[Fo]:Lo,[Bo]:Uo,[No]:Fi};function E0(i,e){function t(){let W=!1,me=new Et,ve=null,Ce=new Et(0,0,0,0);return{setMask:function(xe){ve!==xe&&!W&&(i.colorMask(xe,xe,xe,xe),ve=xe)},setLocked:function(xe){W=xe},setClear:function(xe,ge,De,Fe,je){je===!0&&(xe*=Fe,ge*=Fe,De*=Fe),me.set(xe,ge,De,Fe),Ce.equals(me)===!1&&(i.clearColor(xe,ge,De,Fe),Ce.copy(me))},reset:function(){W=!1,ve=null,Ce.set(-1,0,0,0)}}}function n(){let W=!1,me=!1,ve=null,Ce=null,xe=null;return{setReversed:function(ge){if(me!==ge){let De=e.get("EXT_clip_control");ge?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),me=ge;let Fe=xe;xe=null,this.setClear(Fe)}},getReversed:function(){return me},setTest:function(ge){ge?k(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(ge){ve!==ge&&!W&&(i.depthMask(ge),ve=ge)},setFunc:function(ge){if(me&&(ge=w0[ge]),Ce!==ge){switch(ge){case Po:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ge}},setLocked:function(ge){W=ge},setClear:function(ge){xe!==ge&&(me&&(ge=1-ge),i.clearDepth(ge),xe=ge)},reset:function(){W=!1,ve=null,Ce=null,xe=null,me=!1}}}function r(){let W=!1,me=null,ve=null,Ce=null,xe=null,ge=null,De=null,Fe=null,je=null;return{setTest:function(We){W||(We?k(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(We){me!==We&&!W&&(i.stencilMask(We),me=We)},setFunc:function(We,ht,_t){(ve!==We||Ce!==ht||xe!==_t)&&(i.stencilFunc(We,ht,_t),ve=We,Ce=ht,xe=_t)},setOp:function(We,ht,_t){(ge!==We||De!==ht||Fe!==_t)&&(i.stencilOp(We,ht,_t),ge=We,De=ht,Fe=_t)},setLocked:function(We){W=We},setClear:function(We){je!==We&&(i.clearStencil(We),je=We)},reset:function(){W=!1,me=null,ve=null,Ce=null,xe=null,ge=null,De=null,Fe=null,je=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],m=null,v=!1,g=null,f=null,b=null,T=null,y=null,C=null,E=null,R=new ke(0,0,0),X=0,w=!1,S=null,I=null,G=null,$=null,Q=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ue=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ue>=1):te.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ue>=2);let be=null,Ee={},Z=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ce=new Et().fromArray(Z),Me=new Et().fromArray(le);function D(W,me,ve,Ce){let xe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(W,ge),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ve;De++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(me+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ge}let L={};L[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(Fi),ie(!1),fe(El),k(i.CULL_FACE),he(si);function k(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function K(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function de(W,me){return d[W]!==me?(i.bindFramebuffer(W,me),d[W]=me,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=me),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ae(W,me){let ve=p,Ce=!1;if(W){ve=u.get(me),ve===void 0&&(ve=[],u.set(me,ve));let xe=W.textures;if(ve.length!==xe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,De=xe.length;ge<De;ge++)ve[ge]=i.COLOR_ATTACHMENT0+ge;ve.length=xe.length,Ce=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ve)}function O(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let Y={[_i]:i.FUNC_ADD,[kc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};Y[Gc]=i.MIN,Y[Hc]=i.MAX;let M={[Wc]:i.ZERO,[Xc]:i.ONE,[qc]:i.SRC_COLOR,[so]:i.SRC_ALPHA,[jc]:i.SRC_ALPHA_SATURATE,[$c]:i.DST_COLOR,[Zc]:i.DST_ALPHA,[Yc]:i.ONE_MINUS_SRC_COLOR,[oo]:i.ONE_MINUS_SRC_ALPHA,[Kc]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function he(W,me,ve,Ce,xe,ge,De,Fe,je,We){if(W===si){v===!0&&(K(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),W!==zc){if(W!==g||We!==w){if((f!==_i||y!==_i)&&(i.blendEquation(i.FUNC_ADD),f=_i,y=_i),We)switch(W){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,T=null,C=null,E=null,R.set(0,0,0),X=0,g=W,w=We}return}xe=xe||me,ge=ge||ve,De=De||Ce,(me!==f||xe!==y)&&(i.blendEquationSeparate(Y[me],Y[xe]),f=me,y=xe),(ve!==b||Ce!==T||ge!==C||De!==E)&&(i.blendFuncSeparate(M[ve],M[Ce],M[ge],M[De]),b=ve,T=Ce,C=ge,E=De),(Fe.equals(R)===!1||je!==X)&&(i.blendColor(Fe.r,Fe.g,Fe.b,je),R.copy(Fe),X=je),g=W,w=!1}function J(W,me){W.side===gt?K(i.CULL_FACE):k(i.CULL_FACE);let ve=W.side===Ht;me&&(ve=!ve),ie(ve),W.blending===Ni&&W.transparent===!1?he(si):he(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let Ce=W.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),P(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(W){S!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),S=W)}function fe(W){W!==Bc?(k(i.CULL_FACE),W!==I&&(W===El?i.cullFace(i.BACK):W===Oc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),I=W}function B(W){W!==G&&(N&&i.lineWidth(W),G=W)}function P(W,me,ve){W?(k(i.POLYGON_OFFSET_FILL),($!==me||Q!==ve)&&(i.polygonOffset(me,ve),$=me,Q=ve)):K(i.POLYGON_OFFSET_FILL)}function U(W){W?k(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function H(W){W===void 0&&(W=i.TEXTURE0+se-1),be!==W&&(i.activeTexture(W),be=W)}function z(W,me,ve){ve===void 0&&(be===null?ve=i.TEXTURE0+se-1:ve=be);let Ce=Ee[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},Ee[ve]=Ce),(Ce.type!==W||Ce.texture!==me)&&(be!==ve&&(i.activeTexture(ve),be=ve),i.bindTexture(W,me||L[W]),Ce.type=W,Ce.texture=me)}function x(){let W=Ee[be];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function V(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(W){ce.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ce.copy(W))}function Ne(W){Me.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Me.copy(W))}function Pe(W,me){let ve=l.get(me);ve===void 0&&(ve=new WeakMap,l.set(me,ve));let Ce=ve.get(W);Ce===void 0&&(Ce=i.getUniformBlockIndex(me,W.name),ve.set(W,Ce))}function ne(W,me){let Ce=l.get(me).get(W);c.get(me)!==Ce&&(i.uniformBlockBinding(me,Ce,W.__bindingPointIndex),c.set(me,Ce))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},be=null,Ee={},d={},u=new WeakMap,p=[],m=null,v=!1,g=null,f=null,b=null,T=null,y=null,C=null,E=null,R=new ke(0,0,0),X=0,w=!1,S=null,I=null,G=null,$=null,Q=null,ce.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:K,bindFramebuffer:de,drawBuffers:ae,useProgram:O,setBlending:he,setMaterial:J,setFlipSided:ie,setCullFace:fe,setLineWidth:B,setPolygonOffset:P,setScissorTest:U,activeTexture:H,bindTexture:z,unbindTexture:x,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Re,texImage3D:Se,updateUBOMapping:Pe,uniformBlockBinding:ne,texStorage2D:Te,texStorage3D:Ae,texSubImage2D:V,texSubImage3D:ee,compressedTexSubImage2D:q,compressedTexSubImage3D:ye,scissor:Ie,viewport:Ne,reset:we}}function A0(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(x,_){return p?new OffscreenCanvas(x,_):ts("canvas")}function v(x,_,F){let V=1,ee=z(x);if((ee.width>F||ee.height>F)&&(V=F/Math.max(ee.width,ee.height)),V<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let q=Math.floor(V*ee.width),ye=Math.floor(V*ee.height);d===void 0&&(d=m(q,ye));let Te=_?m(q,ye):d;return Te.width=q,Te.height=ye,Te.getContext("2d").drawImage(x,0,0,q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+ye+")."),Te}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),x;return x}function g(x){return x.generateMipmaps}function f(x){i.generateMipmap(x)}function b(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(x,_,F,V,ee=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let q=_;if(_===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let ye=ee?Qr:lt.getTransfer(V);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=ye===pt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(x,_){let F;return x?_===null||_===Si||_===Ir?F=i.DEPTH24_STENCIL8:_===zn?F=i.DEPTH32F_STENCIL8:_===Rr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Si||_===Ir?F=i.DEPTH_COMPONENT24:_===zn?F=i.DEPTH_COMPONENT32F:_===Rr&&(F=i.DEPTH_COMPONENT16),F}function C(x,_){return g(x)===!0||x.isFramebufferTexture&&x.minFilter!==on&&x.minFilter!==Fn?Math.log2(Math.max(_.width,_.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?_.mipmaps.length:1}function E(x){let _=x.target;_.removeEventListener("dispose",E),X(_),_.isVideoTexture&&h.delete(_)}function R(x){let _=x.target;_.removeEventListener("dispose",R),S(_)}function X(x){let _=n.get(x);if(_.__webglInit===void 0)return;let F=x.source,V=u.get(F);if(V){let ee=V[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(x),Object.keys(V).length===0&&u.delete(F)}n.remove(x)}function w(x){let _=n.get(x);i.deleteTexture(_.__webglTexture);let F=x.source,V=u.get(F);delete V[_.__cacheKey],o.memory.textures--}function S(x){let _=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let ee=0;ee<_.__webglFramebuffer[V].length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[V][ee]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=x.textures;for(let V=0,ee=F.length;V<ee;V++){let q=n.get(F[V]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[V])}n.remove(x)}let I=0;function G(){I=0}function $(){let x=I;return x>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+r.maxTextures),I+=1,x}function Q(x){let _=[];return _.push(x.wrapS),_.push(x.wrapT),_.push(x.wrapR||0),_.push(x.magFilter),_.push(x.minFilter),_.push(x.anisotropy),_.push(x.internalFormat),_.push(x.format),_.push(x.type),_.push(x.generateMipmaps),_.push(x.premultiplyAlpha),_.push(x.flipY),_.push(x.unpackAlignment),_.push(x.colorSpace),_.join()}function se(x,_){let F=n.get(x);if(x.isVideoTexture&&U(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&F.__version!==x.version){let V=x.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(F,x,_);return}}else x.isExternalTexture&&(F.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function N(x,_){let F=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&F.__version!==x.version){L(F,x,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function ue(x,_){let F=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&F.__version!==x.version){L(F,x,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function te(x,_){let F=n.get(x);if(x.version>0&&F.__version!==x.version){k(F,x,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let be={[wn]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Ee={[on]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Z={[ph]:i.NEVER,[yh]:i.ALWAYS,[mh]:i.LESS,[Bl]:i.LEQUAL,[gh]:i.EQUAL,[vh]:i.GEQUAL,[_h]:i.GREATER,[xh]:i.NOTEQUAL};function le(x,_){if(_.type===zn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Fn||_.magFilter===Go||_.magFilter===Ms||_.magFilter===Mi||_.minFilter===Fn||_.minFilter===Go||_.minFilter===Ms||_.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,be[_.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,be[_.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,be[_.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,Ee[_.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,Ee[_.minFilter]),_.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,Z[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==Ms&&_.minFilter!==Mi||_.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ce(x,_){let F=!1;x.__webglInit===void 0&&(x.__webglInit=!0,_.addEventListener("dispose",E));let V=_.source,ee=u.get(V);ee===void 0&&(ee={},u.set(V,ee));let q=Q(_);if(q!==x.__cacheKey){ee[q]===void 0&&(ee[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ee[q].usedTimes++;let ye=ee[x.__cacheKey];ye!==void 0&&(ee[x.__cacheKey].usedTimes--,ye.usedTimes===0&&w(_)),x.__cacheKey=q,x.__webglTexture=ee[q].texture}return F}function Me(x,_,F){return Math.floor(Math.floor(x/F)/_)}function D(x,_,F,V){let q=x.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,V,_.data);else{q.sort((Se,Ie)=>Se.start-Ie.start);let ye=0;for(let Se=1;Se<q.length;Se++){let Ie=q[ye],Ne=q[Se],Pe=Ie.start+Ie.count,ne=Me(Ne.start,_.width,4),we=Me(Ie.start,_.width,4);Ne.start<=Pe+1&&ne===we&&Me(Ne.start+Ne.count-1,_.width,4)===ne?Ie.count=Math.max(Ie.count,Ne.start+Ne.count-Ie.start):(++ye,q[ye]=Ne)}q.length=ye+1;let Te=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Se=0,Ie=q.length;Se<Ie;Se++){let Ne=q[Se],Pe=Math.floor(Ne.start/4),ne=Math.ceil(Ne.count/4),we=Pe%_.width,W=Math.floor(Pe/_.width),me=ne,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,we,W,me,ve,F,V,_.data)}x.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function L(x,_,F){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let ee=ce(x,_),q=_.source;t.bindTexture(V,x.__webglTexture,i.TEXTURE0+F);let ye=n.get(q);if(q.version!==ye.__version||ee===!0){t.activeTexture(i.TEXTURE0+F);let Te=lt.getPrimaries(lt.workingColorSpace),Ae=_.colorSpace===Kt?null:lt.getPrimaries(_.colorSpace),Re=_.colorSpace===Kt||Te===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Se=v(_.image,!1,r.maxTextureSize);Se=H(_,Se);let Ie=s.convert(_.format,_.colorSpace),Ne=s.convert(_.type),Pe=T(_.internalFormat,Ie,Ne,_.colorSpace,_.isVideoTexture);le(V,_);let ne,we=_.mipmaps,W=_.isVideoTexture!==!0,me=ye.__version===void 0||ee===!0,ve=q.dataReady,Ce=C(_,Se);if(_.isDepthTexture)Pe=y(_.format===Pr,_.type),me&&(W?t.texStorage2D(i.TEXTURE_2D,1,Pe,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Pe,Se.width,Se.height,0,Ie,Ne,null));else if(_.isDataTexture)if(we.length>0){W&&me&&t.texStorage2D(i.TEXTURE_2D,Ce,Pe,we[0].width,we[0].height);for(let xe=0,ge=we.length;xe<ge;xe++)ne=we[xe],W?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ie,Ne,ne.data):t.texImage2D(i.TEXTURE_2D,xe,Pe,ne.width,ne.height,0,Ie,Ne,ne.data);_.generateMipmaps=!1}else W?(me&&t.texStorage2D(i.TEXTURE_2D,Ce,Pe,Se.width,Se.height),ve&&D(_,Se,Ie,Ne)):t.texImage2D(i.TEXTURE_2D,0,Pe,Se.width,Se.height,0,Ie,Ne,Se.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){W&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Pe,we[0].width,we[0].height,Se.depth);for(let xe=0,ge=we.length;xe<ge;xe++)if(ne=we[xe],_.format!==Rn)if(Ie!==null)if(W){if(ve)if(_.layerUpdates.size>0){let De=Wl(ne.width,ne.height,_.format,_.type);for(let Fe of _.layerUpdates){let je=ne.data.subarray(Fe*De/ne.data.BYTES_PER_ELEMENT,(Fe+1)*De/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Fe,ne.width,ne.height,1,Ie,je)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,Se.depth,Ie,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Pe,ne.width,ne.height,Se.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,Se.depth,Ie,Ne,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Pe,ne.width,ne.height,Se.depth,0,Ie,Ne,ne.data)}else{W&&me&&t.texStorage2D(i.TEXTURE_2D,Ce,Pe,we[0].width,we[0].height);for(let xe=0,ge=we.length;xe<ge;xe++)ne=we[xe],_.format!==Rn?Ie!==null?W?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ie,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ie,Ne,ne.data):t.texImage2D(i.TEXTURE_2D,xe,Pe,ne.width,ne.height,0,Ie,Ne,ne.data)}else if(_.isDataArrayTexture)if(W){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Pe,Se.width,Se.height,Se.depth),ve)if(_.layerUpdates.size>0){let xe=Wl(Se.width,Se.height,_.format,_.type);for(let ge of _.layerUpdates){let De=Se.data.subarray(ge*xe/Se.data.BYTES_PER_ELEMENT,(ge+1)*xe/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,Se.width,Se.height,1,Ie,Ne,De)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ie,Ne,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,Se.width,Se.height,Se.depth,0,Ie,Ne,Se.data);else if(_.isData3DTexture)W?(me&&t.texStorage3D(i.TEXTURE_3D,Ce,Pe,Se.width,Se.height,Se.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ie,Ne,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,Se.width,Se.height,Se.depth,0,Ie,Ne,Se.data);else if(_.isFramebufferTexture){if(me)if(W)t.texStorage2D(i.TEXTURE_2D,Ce,Pe,Se.width,Se.height);else{let xe=Se.width,ge=Se.height;for(let De=0;De<Ce;De++)t.texImage2D(i.TEXTURE_2D,De,Pe,xe,ge,0,Ie,Ne,null),xe>>=1,ge>>=1}}else if(we.length>0){if(W&&me){let xe=z(we[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Pe,xe.width,xe.height)}for(let xe=0,ge=we.length;xe<ge;xe++)ne=we[xe],W?ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie,Ne,ne):t.texImage2D(i.TEXTURE_2D,xe,Pe,Ie,Ne,ne);_.generateMipmaps=!1}else if(W){if(me){let xe=z(Se);t.texStorage2D(i.TEXTURE_2D,Ce,Pe,xe.width,xe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ne,Se)}else t.texImage2D(i.TEXTURE_2D,0,Pe,Ie,Ne,Se);g(_)&&f(V),ye.__version=q.version,_.onUpdate&&_.onUpdate(_)}x.__version=_.version}function k(x,_,F){if(_.image.length!==6)return;let V=ce(x,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+F);let q=n.get(ee);if(ee.version!==q.__version||V===!0){t.activeTexture(i.TEXTURE0+F);let ye=lt.getPrimaries(lt.workingColorSpace),Te=_.colorSpace===Kt?null:lt.getPrimaries(_.colorSpace),Ae=_.colorSpace===Kt||ye===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,Se=_.image[0]&&_.image[0].isDataTexture,Ie=[];for(let ge=0;ge<6;ge++)!Re&&!Se?Ie[ge]=v(_.image[ge],!0,r.maxCubemapSize):Ie[ge]=Se?_.image[ge].image:_.image[ge],Ie[ge]=H(_,Ie[ge]);let Ne=Ie[0],Pe=s.convert(_.format,_.colorSpace),ne=s.convert(_.type),we=T(_.internalFormat,Pe,ne,_.colorSpace),W=_.isVideoTexture!==!0,me=q.__version===void 0||V===!0,ve=ee.dataReady,Ce=C(_,Ne);le(i.TEXTURE_CUBE_MAP,_);let xe;if(Re){W&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,we,Ne.width,Ne.height);for(let ge=0;ge<6;ge++){xe=Ie[ge].mipmaps;for(let De=0;De<xe.length;De++){let Fe=xe[De];_.format!==Rn?Pe!==null?W?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,0,0,Fe.width,Fe.height,Pe,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,we,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,0,0,Fe.width,Fe.height,Pe,ne,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,we,Fe.width,Fe.height,0,Pe,ne,Fe.data)}}}else{if(xe=_.mipmaps,W&&me){xe.length>0&&Ce++;let ge=z(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,we,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ie[ge].width,Ie[ge].height,Pe,ne,Ie[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,we,Ie[ge].width,Ie[ge].height,0,Pe,ne,Ie[ge].data);for(let De=0;De<xe.length;De++){let je=xe[De].image[ge].image;W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,0,0,je.width,je.height,Pe,ne,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,we,je.width,je.height,0,Pe,ne,je.data)}}else{W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Pe,ne,Ie[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,we,Pe,ne,Ie[ge]);for(let De=0;De<xe.length;De++){let Fe=xe[De];W?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,0,0,Pe,ne,Fe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,we,Pe,ne,Fe.image[ge])}}}g(_)&&f(i.TEXTURE_CUBE_MAP),q.__version=ee.version,_.onUpdate&&_.onUpdate(_)}x.__version=_.version}function K(x,_,F,V,ee,q){let ye=s.convert(F.format,F.colorSpace),Te=s.convert(F.type),Ae=T(F.internalFormat,ye,Te,F.colorSpace),Re=n.get(_),Se=n.get(F);if(Se.__renderTarget=_,!Re.__hasExternalTextures){let Ie=Math.max(1,_.width>>q),Ne=Math.max(1,_.height>>q);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,q,Ae,Ie,Ne,_.depth,0,ye,Te,null):t.texImage2D(ee,q,Ae,Ie,Ne,0,ye,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),P(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,ee,Se.__webglTexture,0,B(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,ee,Se.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(x,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,x),_.depthBuffer){let V=_.depthTexture,ee=V&&V.isDepthTexture?V.type:null,q=y(_.stencilBuffer,ee),ye=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=B(_);P(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,q,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,x)}else{let V=_.textures;for(let ee=0;ee<V.length;ee++){let q=V[ee],ye=s.convert(q.format,q.colorSpace),Te=s.convert(q.type),Ae=T(q.internalFormat,ye,Te,q.colorSpace),Re=B(_);F&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ae,_.width,_.height):P(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(x,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(_.depthTexture);V.__renderTarget=_,(!V.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),se(_.depthTexture,0);let ee=V.__webglTexture,q=B(_);if(_.depthTexture.format===vr)P(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(_.depthTexture.format===Pr)P(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function O(x){let _=n.get(x),F=x.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==x.depthTexture){let V=x.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",ee)};V.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=V}if(x.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let V=x.texture.mipmaps;V&&V.length>0?ae(_.__webglFramebuffer[0],x):ae(_.__webglFramebuffer,x)}else if(F){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),de(_.__webglDepthbuffer[V],x,!1);else{let ee=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,q)}}else{let V=x.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),de(_.__webglDepthbuffer,x,!1);else{let ee=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(x,_,F){let V=n.get(x);_!==void 0&&K(V.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&O(x)}function M(x){let _=x.texture,F=n.get(x),V=n.get(_);x.addEventListener("dispose",R);let ee=x.textures,q=x.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[Te]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)F.__webglFramebuffer[Te][Ae]=i.createFramebuffer()}else F.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let Te=0;Te<_.mipmaps.length;Te++)F.__webglFramebuffer[Te]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Te=0,Ae=ee.length;Te<Ae;Te++){let Re=n.get(ee[Te]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&P(x)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Te=0;Te<ee.length;Te++){let Ae=ee[Te];F.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Te]);let Re=s.convert(Ae.format,Ae.colorSpace),Se=s.convert(Ae.type),Ie=T(Ae.internalFormat,Re,Se,Ae.colorSpace,x.isXRRenderTarget===!0),Ne=B(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ie,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,F.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),de(F.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),le(i.TEXTURE_CUBE_MAP,_);for(let Te=0;Te<6;Te++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)K(F.__webglFramebuffer[Te][Ae],x,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ae);else K(F.__webglFramebuffer[Te],x,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let Te=0,Ae=ee.length;Te<Ae;Te++){let Re=ee[Te],Se=n.get(Re),Ie=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(Ie=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,Se.__webglTexture),le(Ie,Re),K(F.__webglFramebuffer,x,Re,i.COLOR_ATTACHMENT0+Te,Ie,0),g(Re)&&f(Ie)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(Te=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,V.__webglTexture),le(Te,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)K(F.__webglFramebuffer[Ae],x,_,i.COLOR_ATTACHMENT0,Te,Ae);else K(F.__webglFramebuffer,x,_,i.COLOR_ATTACHMENT0,Te,0);g(_)&&f(Te),t.unbindTexture()}x.depthBuffer&&O(x)}function he(x){let _=x.textures;for(let F=0,V=_.length;F<V;F++){let ee=_[F];if(g(ee)){let q=b(x),ye=n.get(ee).__webglTexture;t.bindTexture(q,ye),f(q),t.unbindTexture()}}}let J=[],ie=[];function fe(x){if(x.samples>0){if(P(x)===!1){let _=x.textures,F=x.width,V=x.height,ee=i.COLOR_BUFFER_BIT,q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(x),Te=_.length>1;if(Te)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let Ae=x.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Re]);let Se=n.get(_[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,ee,i.NEAREST),c===!0&&(J.length=0,ie.length=0,J.push(i.COLOR_ATTACHMENT0+Re),x.depthBuffer&&x.resolveDepthBuffer===!1&&(J.push(q),ie.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Re]);let Se=n.get(_[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){let _=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function B(x){return Math.min(r.maxSamples,x.samples)}function P(x){let _=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function U(x){let _=o.render.frame;h.get(x)!==_&&(h.set(x,_),x.update())}function H(x,_){let F=x.colorSpace,V=x.format,ee=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||F!==Bi&&F!==Kt&&(lt.getTransfer(F)===pt?(V!==Rn||ee!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function z(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=G,this.setTexture2D=se,this.setTexture2DArray=N,this.setTexture3D=ue,this.setTextureCube=te,this.rebindTextures=Y,this.setupRenderTarget=M,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=K,this.useMultisampledRTT=P}function C0(i,e){function t(n,r=Kt){let s,o=lt.getTransfer(r);if(n===gn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Il)return i.BYTE;if(n===Pl)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Ul)return i.ALPHA;if(n===Nl)return i.RGB;if(n===Rn)return i.RGBA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Fl)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===Ss||n===bs||n===Ts||n===ws)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ss)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ss)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Ko||n===jo||n===Qo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===ta||n===na)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ea||n===ta)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===na)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===ra||n===sa||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ia)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===xa||n===va)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_a)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===Ma||n===Sa||n===ba)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ya)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:R0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends ni{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new ic,f={},b=t.getContextAttributes(),T=null,y=null,C=[],E=[],R=new Je,X=null,w=new Zt;w.viewport=new Et;let S=new Zt;S.viewport=new Et;let I=[w,S],G=new Ro,$=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let k=C[L];return k===void 0&&(k=new Sr,C[L]=k),k.getTargetRaySpace()},this.getControllerGrip=function(L){let k=C[L];return k===void 0&&(k=new Sr,C[L]=k),k.getGripSpace()},this.getHand=function(L){let k=C[L];return k===void 0&&(k=new Sr,C[L]=k),k.getHandSpace()};function se(L){let k=E.indexOf(L.inputSource);if(k===-1)return;let K=C[k];K!==void 0&&(K.update(L.inputSource,L.frame,l||o),K.dispatchEvent({type:L.type,data:L.inputSource}))}function N(){r.removeEventListener("select",se),r.removeEventListener("selectstart",se),r.removeEventListener("selectend",se),r.removeEventListener("squeeze",se),r.removeEventListener("squeezestart",se),r.removeEventListener("squeezeend",se),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",ue);for(let L=0;L<C.length;L++){let k=E[L];k!==null&&(E[L]=null,C[L].disconnect(k))}$=null,Q=null,g.reset();for(let L in f)delete f[L];e.setRenderTarget(T),p=null,u=null,d=null,r=null,y=null,D.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",se),r.addEventListener("selectstart",se),r.addEventListener("selectend",se),r.addEventListener("squeeze",se),r.addEventListener("squeezestart",se),r.addEventListener("squeezeend",se),r.addEventListener("end",N),r.addEventListener("inputsourceschange",ue),b.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,de=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=b.stencil?Pr:vr,de=b.stencil?Ir:Si);let O={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(O),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new An(u.textureWidth,u.textureHeight,{format:Rn,type:gn,depthTexture:new ki(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let K={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new An(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),D.setContext(r),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ue(L){for(let k=0;k<L.removed.length;k++){let K=L.removed[k],de=E.indexOf(K);de>=0&&(E[de]=null,C[de].disconnect(K))}for(let k=0;k<L.added.length;k++){let K=L.added[k],de=E.indexOf(K);if(de===-1){for(let O=0;O<C.length;O++)if(O>=E.length){E.push(K),de=O;break}else if(E[O]===null){E[O]=K,de=O;break}if(de===-1)break}let ae=C[de];ae&&ae.connect(K)}}let te=new j,be=new j;function Ee(L,k,K){te.setFromMatrixPosition(k.matrixWorld),be.setFromMatrixPosition(K.matrixWorld);let de=te.distanceTo(be),ae=k.projectionMatrix.elements,O=K.projectionMatrix.elements,Y=ae[14]/(ae[10]-1),M=ae[14]/(ae[10]+1),he=(ae[9]+1)/ae[5],J=(ae[9]-1)/ae[5],ie=(ae[8]-1)/ae[0],fe=(O[8]+1)/O[0],B=Y*ie,P=Y*fe,U=de/(-ie+fe),H=U*-ie;if(k.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(H),L.translateZ(U),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ae[10]===-1)L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let z=Y+U,x=M+U,_=B-H,F=P+(de-H),V=he*M/x*z,ee=J*M/x*z;L.projectionMatrix.makePerspective(_,F,V,ee,z,x),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function Z(L,k){k===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(k.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let k=L.near,K=L.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(K=g.depthFar)),G.near=S.near=w.near=k,G.far=S.far=w.far=K,($!==G.near||Q!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),$=G.near,Q=G.far),G.layers.mask=L.layers.mask|6,w.layers.mask=G.layers.mask&3,S.layers.mask=G.layers.mask&5;let de=L.parent,ae=G.cameras;Z(G,de);for(let O=0;O<ae.length;O++)Z(ae[O],de);ae.length===2?Ee(G,w,S):G.projectionMatrix.copy(w.projectionMatrix),le(L,G,de)};function le(L,k,K){K===null?L.matrix.copy(k.matrixWorld):(L.matrix.copy(K.matrixWorld),L.matrix.invert(),L.matrix.multiply(k.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=co*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(L){c=L,u!==null&&(u.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(L){return f[L]};let ce=null;function Me(L,k){if(h=k.getViewerPose(l||o),m=k,h!==null){let K=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let de=!1;K.length!==G.cameras.length&&(G.cameras.length=0,de=!0);for(let M=0;M<K.length;M++){let he=K[M],J=null;if(p!==null)J=p.getViewport(he);else{let fe=d.getViewSubImage(u,he);J=fe.viewport,M===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let ie=I[M];ie===void 0&&(ie=new Zt,ie.layers.enable(M),ie.viewport=new Et,I[M]=ie),ie.matrix.fromArray(he.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(he.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(J.x,J.y,J.width,J.height),M===0&&(G.matrix.copy(ie.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),de===!0&&G.cameras.push(ie)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let M=d.getDepthInformation(K[0]);M&&M.isValid&&M.texture&&g.init(M,r.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let M=0;M<K.length;M++){let he=K[M].camera;if(he){let J=f[he];J||(J=new us,f[he]=J);let ie=d.getCameraImage(he);J.sourceTexture=ie}}}}for(let K=0;K<C.length;K++){let de=E[K],ae=C[K];de!==null&&ae!==void 0&&ae.update(de,k,l||o)}ce&&ce(L,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}let D=new Jh;D.setAnimationLoop(Me),this.setAnimationLoop=function(L){ce=L},this.dispose=function(){}}},Ji=new Jt,P0=new ft;function D0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,kl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,b,T,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),h(g,f)):f.isMeshStandardMaterial?(s(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,b,T):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ht&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ht&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=e.get(f),T=b.envMap,y=b.envMapRotation;T&&(g.envMap.value=T,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(Ji)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,b,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ht&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let b=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function L0(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let y=T.program;n.uniformBlockBinding(b,y)}function l(b,T){let y=r[b.id];y===void 0&&(m(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",g));let C=T.program;n.updateUBOMapping(b,C);let E=e.render.frame;s[b.id]!==E&&(u(b),s[b.id]=E)}function h(b){let T=d();b.__bindingPointIndex=T;let y=i.createBuffer(),C=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let T=r[b.id],y=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,R=y.length;E<R;E++){let X=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,S=X.length;w<S;w++){let I=X[w];if(p(I,E,w,C)===!0){let G=I.__offset,$=Array.isArray(I.value)?I.value:[I.value],Q=0;for(let se=0;se<$.length;se++){let N=$[se],ue=v(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,G+Q,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,Q),Q+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,y,C){let E=b.value,R=T+"_"+y;if(C[R]===void 0)return typeof E=="number"||typeof E=="boolean"?C[R]=E:C[R]=E.clone(),!0;{let X=C[R];if(typeof E=="number"||typeof E=="boolean"){if(X!==E)return C[R]=E,!0}else if(X.equals(E)===!1)return X.copy(E),!0}return!1}function m(b){let T=b.uniforms,y=0,C=16;for(let R=0,X=T.length;R<X;R++){let w=Array.isArray(T[R])?T[R]:[T[R]];for(let S=0,I=w.length;S<I;S++){let G=w[S],$=Array.isArray(G.value)?G.value:[G.value];for(let Q=0,se=$.length;Q<se;Q++){let N=$[Q],ue=v(N),te=y%C,be=te%ue.boundary,Ee=te+be;y+=be,Ee!==0&&C-Ee<ue.storage&&(y+=C-Ee),G.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ue.storage}}}let E=y%C;return E>0&&(y+=C-E),b.__size=y,b.__cache={},this}function v(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function g(b){let T=b.target;T.removeEventListener("dispose",g);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function f(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Ra=class{constructor(e={}){let{canvas:t=Mh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Pt;let E=0,R=0,X=null,w=-1,S=null,I=new Et,G=new Et,$=null,Q=new ke(0),se=0,N=t.width,ue=t.height,te=1,be=null,Ee=null,Z=new Et(0,0,N,ue),le=new Et(0,0,N,ue),ce=!1,Me=new wr,D=!1,L=!1,k=new ft,K=new j,de=new Et,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function Y(){return X===null?te:1}let M=n;function he(A,re){return t.getContext(A,re)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),M===null){let re="webgl2";if(M=he(re,A),M===null)throw he(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let J,ie,fe,B,P,U,H,z,x,_,F,V,ee,q,ye,Te,Ae,Re,Se,Ie,Ne,Pe,ne,we;function W(){J=new Kp(M),J.init(),Pe=new C0(M,J),ie=new Wp(M,J,e,Pe),fe=new E0(M,J),ie.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),B=new em(M),P=new d0,U=new A0(M,J,fe,P,ie,Pe,B),H=new qp(y),z=new $p(y),x=new of(M),ne=new Gp(M,x),_=new jp(M,x,B,ne),F=new nm(M,_,x,B),Se=new tm(M,ie,U),Te=new Xp(P),V=new f0(y,H,z,J,ie,ne,Te),ee=new D0(y,P),q=new m0,ye=new M0(J),Re=new Vp(y,H,z,fe,F,p,c),Ae=new T0(y,F,ie),we=new L0(M,B,ie,fe),Ie=new Hp(M,J,B),Ne=new Qp(M,J,B),B.programs=V.programs,y.capabilities=ie,y.extensions=J,y.properties=P,y.renderLists=q,y.shadowMap=Ae,y.state=fe,y.info=B}W();let me=new rc(y,M);this.xr=me,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let A=J.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=J.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(N,ue,!1))},this.getSize=function(A){return A.set(N,ue)},this.setSize=function(A,re,pe=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,ue=re,t.width=Math.floor(A*te),t.height=Math.floor(re*te),pe===!0&&(t.style.width=A+"px",t.style.height=re+"px"),this.setViewport(0,0,A,re)},this.getDrawingBufferSize=function(A){return A.set(N*te,ue*te).floor()},this.setDrawingBufferSize=function(A,re,pe){N=A,ue=re,te=pe,t.width=Math.floor(A*pe),t.height=Math.floor(re*pe),this.setViewport(0,0,A,re)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,re,pe,_e){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,re,pe,_e),fe.viewport(I.copy(Z).multiplyScalar(te).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,re,pe,_e){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,re,pe,_e),fe.scissor(G.copy(le).multiplyScalar(te).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){fe.setScissorTest(ce=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){Ee=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,re=!0,pe=!0){let _e=0;if(A){let oe=!1;if(X!==null){let Le=X.texture.format;oe=Le===Jo||Le===Zo||Le===Yo}if(oe){let Le=X.texture.type,Oe=Le===gn||Le===Si||Le===Rr||Le===Ir||Le===Wo||Le===Xo,Ve=Re.getClearColor(),ze=Re.getClearAlpha(),Ye=Ve.r,Ze=Ve.g,He=Ve.b;Oe?(m[0]=Ye,m[1]=Ze,m[2]=He,m[3]=ze,M.clearBufferuiv(M.COLOR,0,m)):(v[0]=Ye,v[1]=Ze,v[2]=He,v[3]=ze,M.clearBufferiv(M.COLOR,0,v))}else _e|=M.COLOR_BUFFER_BIT}re&&(_e|=M.DEPTH_BUFFER_BIT),pe&&(_e|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Re.dispose(),q.dispose(),ye.dispose(),P.dispose(),H.dispose(),z.dispose(),F.dispose(),ne.dispose(),we.dispose(),V.dispose(),me.dispose(),me.removeEventListener("sessionstart",_t),me.removeEventListener("sessionend",cn),vn.stop()};function ve(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=B.autoReset,re=Ae.enabled,pe=Ae.autoUpdate,_e=Ae.needsUpdate,oe=Ae.type;W(),B.autoReset=A,Ae.enabled=re,Ae.autoUpdate=pe,Ae.needsUpdate=_e,Ae.type=oe}function xe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let re=A.target;re.removeEventListener("dispose",ge),De(re)}function De(A){Fe(A),P.remove(A)}function Fe(A){let re=P.get(A).programs;re!==void 0&&(re.forEach(function(pe){V.releaseProgram(pe)}),A.isShaderMaterial&&V.releaseShaderCache(A))}this.renderBufferDirect=function(A,re,pe,_e,oe,Le){re===null&&(re=ae);let Oe=oe.isMesh&&oe.matrixWorld.determinant()<0,Ve=Mn(A,re,pe,_e,oe);fe.setMaterial(_e,Oe);let ze=pe.index,Ye=1;if(_e.wireframe===!0){if(ze=_.getWireframeAttribute(pe),ze===void 0)return;Ye=2}let Ze=pe.drawRange,He=pe.attributes.position,ot=Ze.start*Ye,mt=(Ze.start+Ze.count)*Ye;Le!==null&&(ot=Math.max(ot,Le.start*Ye),mt=Math.min(mt,(Le.start+Le.count)*Ye)),ze!==null?(ot=Math.max(ot,0),mt=Math.min(mt,ze.count)):He!=null&&(ot=Math.max(ot,0),mt=Math.min(mt,He.count));let It=mt-ot;if(It<0||It===1/0)return;ne.setup(oe,_e,Ve,pe,ze);let yt,vt=Ie;if(ze!==null&&(yt=x.get(ze),vt=Ne,vt.setIndex(yt)),oe.isMesh)_e.wireframe===!0?(fe.setLineWidth(_e.wireframeLinewidth*Y()),vt.setMode(M.LINES)):vt.setMode(M.TRIANGLES);else if(oe.isLine){let Xe=_e.linewidth;Xe===void 0&&(Xe=1),fe.setLineWidth(Xe*Y()),oe.isLineSegments?vt.setMode(M.LINES):oe.isLineLoop?vt.setMode(M.LINE_LOOP):vt.setMode(M.LINE_STRIP)}else oe.isPoints?vt.setMode(M.POINTS):oe.isSprite&&vt.setMode(M.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))vt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Xe=oe._multiDrawStarts,Tt=oe._multiDrawCounts,ut=oe._multiDrawCount,hn=ze?x.get(ze).bytesPerElement:1,rr=P.get(_e).currentProgram.getUniforms();for(let un=0;un<ut;un++)rr.setValue(M,"_gl_DrawID",un),vt.render(Xe[un]/hn,Tt[un])}else if(oe.isInstancedMesh)vt.renderInstances(ot,It,oe.count);else if(pe.isInstancedBufferGeometry){let Xe=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Tt=Math.min(pe.instanceCount,Xe);vt.renderInstances(ot,It,Tt)}else vt.render(ot,It)};function je(A,re,pe){A.transparent===!0&&A.side===gt&&A.forceSinglePass===!1?(A.side=Ht,A.needsUpdate=!0,Vn(A,re,pe),A.side=ti,A.needsUpdate=!0,Vn(A,re,pe),A.side=gt):Vn(A,re,pe)}this.compile=function(A,re,pe=null){pe===null&&(pe=A),f=ye.get(pe),f.init(re),T.push(f),pe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),A!==pe&&A.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),f.setupLights();let _e=new Set;return A.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Le=oe.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){let Ve=Le[Oe];je(Ve,pe,oe),_e.add(Ve)}else je(Le,pe,oe),_e.add(Le)}),f=T.pop(),_e},this.compileAsync=function(A,re,pe=null){let _e=this.compile(A,re,pe);return new Promise(oe=>{function Le(){if(_e.forEach(function(Oe){P.get(Oe).currentProgram.isReady()&&_e.delete(Oe)}),_e.size===0){oe(A);return}setTimeout(Le,10)}J.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let We=null;function ht(A){We&&We(A)}function _t(){vn.stop()}function cn(){vn.start()}let vn=new Jh;vn.setAnimationLoop(ht),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(A){We=A,me.setAnimationLoop(A),A===null?vn.stop():vn.start()},me.addEventListener("sessionstart",_t),me.addEventListener("sessionend",cn),this.render=function(A,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(re),re=me.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,re,X),f=ye.get(A,T.length),f.init(re),T.push(f),k.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Me.setFromProjectionMatrix(k,Nn,re.reversedDepth),L=this.localClippingEnabled,D=Te.init(this.clippingPlanes,L),g=q.get(A,b.length),g.init(),b.push(g),me.enabled===!0&&me.isPresenting===!0){let Le=y.xr.getDepthSensingMesh();Le!==null&&kn(Le,re,-1/0,y.sortObjects)}kn(A,re,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(be,Ee),O=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,O&&Re.addToRenderList(g,A),this.info.render.frame++,D===!0&&Te.beginShadows();let pe=f.state.shadowsArray;Ae.render(pe,A,re),D===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=g.opaque,oe=g.transmissive;if(f.setupLights(),re.isArrayCamera){let Le=re.cameras;if(oe.length>0)for(let Oe=0,Ve=Le.length;Oe<Ve;Oe++){let ze=Le[Oe];Qt(_e,oe,A,ze)}O&&Re.render(A);for(let Oe=0,Ve=Le.length;Oe<Ve;Oe++){let ze=Le[Oe];yn(g,A,ze,ze.viewport)}}else oe.length>0&&Qt(_e,oe,A,re),O&&Re.render(A),yn(g,A,re);X!==null&&R===0&&(U.updateMultisampleRenderTarget(X),U.updateRenderTargetMipmap(X)),A.isScene===!0&&A.onAfterRender(y,A,re),ne.resetDefaultState(),w=-1,S=null,T.pop(),T.length>0?(f=T[T.length-1],D===!0&&Te.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function kn(A,re,pe,_e){if(A.visible===!1)return;if(A.layers.test(re.layers)){if(A.isGroup)pe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(re);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Me.intersectsSprite(A)){_e&&de.setFromMatrixPosition(A.matrixWorld).applyMatrix4(k);let Oe=F.update(A),Ve=A.material;Ve.visible&&g.push(A,Oe,Ve,pe,de.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Me.intersectsObject(A))){let Oe=F.update(A),Ve=A.material;if(_e&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),de.copy(A.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),de.copy(Oe.boundingSphere.center)),de.applyMatrix4(A.matrixWorld).applyMatrix4(k)),Array.isArray(Ve)){let ze=Oe.groups;for(let Ye=0,Ze=ze.length;Ye<Ze;Ye++){let He=ze[Ye],ot=Ve[He.materialIndex];ot&&ot.visible&&g.push(A,Oe,ot,pe,de.z,He)}}else Ve.visible&&g.push(A,Oe,Ve,pe,de.z,null)}}let Le=A.children;for(let Oe=0,Ve=Le.length;Oe<Ve;Oe++)kn(Le[Oe],re,pe,_e)}function yn(A,re,pe,_e){let oe=A.opaque,Le=A.transmissive,Oe=A.transparent;f.setupLightsView(pe),D===!0&&Te.setGlobalState(y.clippingPlanes,pe),_e&&fe.viewport(I.copy(_e)),oe.length>0&&Pn(oe,re,pe),Le.length>0&&Pn(Le,re,pe),Oe.length>0&&Pn(Oe,re,pe),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Qt(A,re,pe,_e){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[_e.id]===void 0&&(f.state.transmissionRenderTarget[_e.id]=new An(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?bi:gn,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Le=f.state.transmissionRenderTarget[_e.id],Oe=_e.viewport||I;Le.setSize(Oe.z*y.transmissionResolutionScale,Oe.w*y.transmissionResolutionScale);let Ve=y.getRenderTarget(),ze=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(Le),y.getClearColor(Q),se=y.getClearAlpha(),se<1&&y.setClearColor(16777215,.5),y.clear(),O&&Re.render(pe);let Ze=y.toneMapping;y.toneMapping=oi;let He=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),f.setupLightsView(_e),D===!0&&Te.setGlobalState(y.clippingPlanes,_e),Pn(A,pe,_e),U.updateMultisampleRenderTarget(Le),U.updateRenderTargetMipmap(Le),J.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let mt=0,It=re.length;mt<It;mt++){let yt=re[mt],vt=yt.object,Xe=yt.geometry,Tt=yt.material,ut=yt.group;if(Tt.side===gt&&vt.layers.test(_e.layers)){let hn=Tt.side;Tt.side=Ht,Tt.needsUpdate=!0,Zn(vt,pe,_e,Xe,Tt,ut),Tt.side=hn,Tt.needsUpdate=!0,ot=!0}}ot===!0&&(U.updateMultisampleRenderTarget(Le),U.updateRenderTargetMipmap(Le))}y.setRenderTarget(Ve,ze,Ye),y.setClearColor(Q,se),He!==void 0&&(_e.viewport=He),y.toneMapping=Ze}function Pn(A,re,pe){let _e=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Le=A.length;oe<Le;oe++){let Oe=A[oe],Ve=Oe.object,ze=Oe.geometry,Ye=Oe.group,Ze=Oe.material;Ze.allowOverride===!0&&_e!==null&&(Ze=_e),Ve.layers.test(pe.layers)&&Zn(Ve,re,pe,ze,Ze,Ye)}}function Zn(A,re,pe,_e,oe,Le){A.onBeforeRender(y,re,pe,_e,oe,Le),A.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),oe.onBeforeRender(y,re,pe,_e,A,Le),oe.transparent===!0&&oe.side===gt&&oe.forceSinglePass===!1?(oe.side=Ht,oe.needsUpdate=!0,y.renderBufferDirect(pe,re,_e,oe,A,Le),oe.side=ti,oe.needsUpdate=!0,y.renderBufferDirect(pe,re,_e,oe,A,Le),oe.side=gt):y.renderBufferDirect(pe,re,_e,oe,A,Le),A.onAfterRender(y,re,pe,_e,oe,Le)}function Vn(A,re,pe){re.isScene!==!0&&(re=ae);let _e=P.get(A),oe=f.state.lights,Le=f.state.shadowsArray,Oe=oe.state.version,Ve=V.getParameters(A,oe.state,Le,re,pe),ze=V.getProgramCacheKey(Ve),Ye=_e.programs;_e.environment=A.isMeshStandardMaterial?re.environment:null,_e.fog=re.fog,_e.envMap=(A.isMeshStandardMaterial?z:H).get(A.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&A.envMap===null?re.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",ge),Ye=new Map,_e.programs=Ye);let Ze=Ye.get(ze);if(Ze!==void 0){if(_e.currentProgram===Ze&&_e.lightsStateVersion===Oe)return en(A,Ve),Ze}else Ve.uniforms=V.getUniforms(A),A.onBeforeCompile(Ve,y),Ze=V.acquireProgram(Ve,ze),Ye.set(ze,Ze),_e.uniforms=Ve.uniforms;let He=_e.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=Te.uniform),en(A,Ve),_e.needsLights=ka(A),_e.lightsStateVersion=Oe,_e.needsLights&&(He.ambientLightColor.value=oe.state.ambient,He.lightProbe.value=oe.state.probe,He.directionalLights.value=oe.state.directional,He.directionalLightShadows.value=oe.state.directionalShadow,He.spotLights.value=oe.state.spot,He.spotLightShadows.value=oe.state.spotShadow,He.rectAreaLights.value=oe.state.rectArea,He.ltc_1.value=oe.state.rectAreaLTC1,He.ltc_2.value=oe.state.rectAreaLTC2,He.pointLights.value=oe.state.point,He.pointLightShadows.value=oe.state.pointShadow,He.hemisphereLights.value=oe.state.hemi,He.directionalShadowMap.value=oe.state.directionalShadowMap,He.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,He.spotShadowMap.value=oe.state.spotShadowMap,He.spotLightMatrix.value=oe.state.spotLightMatrix,He.spotLightMap.value=oe.state.spotLightMap,He.pointShadowMap.value=oe.state.pointShadowMap,He.pointShadowMatrix.value=oe.state.pointShadowMatrix),_e.currentProgram=Ze,_e.uniformsList=null,Ze}function xt(A){if(A.uniformsList===null){let re=A.currentProgram.getUniforms();A.uniformsList=Nr.seqWithValue(re.seq,A.uniforms)}return A.uniformsList}function en(A,re){let pe=P.get(A);pe.outputColorSpace=re.outputColorSpace,pe.batching=re.batching,pe.batchingColor=re.batchingColor,pe.instancing=re.instancing,pe.instancingColor=re.instancingColor,pe.instancingMorph=re.instancingMorph,pe.skinning=re.skinning,pe.morphTargets=re.morphTargets,pe.morphNormals=re.morphNormals,pe.morphColors=re.morphColors,pe.morphTargetsCount=re.morphTargetsCount,pe.numClippingPlanes=re.numClippingPlanes,pe.numIntersection=re.numClipIntersection,pe.vertexAlphas=re.vertexAlphas,pe.vertexTangents=re.vertexTangents,pe.toneMapping=re.toneMapping}function Mn(A,re,pe,_e,oe){re.isScene!==!0&&(re=ae),U.resetTextureUnits();let Le=re.fog,Oe=_e.isMeshStandardMaterial?re.environment:null,Ve=X===null?y.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Bi,ze=(_e.isMeshStandardMaterial?z:H).get(_e.envMap||Oe),Ye=_e.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Ze=!!pe.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),He=!!pe.morphAttributes.position,ot=!!pe.morphAttributes.normal,mt=!!pe.morphAttributes.color,It=oi;_e.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(It=y.toneMapping);let yt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,vt=yt!==void 0?yt.length:0,Xe=P.get(_e),Tt=f.state.lights;if(D===!0&&(L===!0||A!==S)){let tn=A===S&&_e.id===w;Te.setState(_e,A,tn)}let ut=!1;_e.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Tt.state.version||Xe.outputColorSpace!==Ve||oe.isBatchedMesh&&Xe.batching===!1||!oe.isBatchedMesh&&Xe.batching===!0||oe.isBatchedMesh&&Xe.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&Xe.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&Xe.instancing===!1||!oe.isInstancedMesh&&Xe.instancing===!0||oe.isSkinnedMesh&&Xe.skinning===!1||!oe.isSkinnedMesh&&Xe.skinning===!0||oe.isInstancedMesh&&Xe.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Xe.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Xe.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Xe.instancingMorph===!1&&oe.morphTexture!==null||Xe.envMap!==ze||_e.fog===!0&&Xe.fog!==Le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Te.numPlanes||Xe.numIntersection!==Te.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==Ze||Xe.morphTargets!==He||Xe.morphNormals!==ot||Xe.morphColors!==mt||Xe.toneMapping!==It||Xe.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,Xe.__version=_e.version);let hn=Xe.currentProgram;ut===!0&&(hn=Vn(_e,re,oe));let rr=!1,un=!1,Wr=!1,wt=hn.getUniforms(),Sn=Xe.uniforms;if(fe.useProgram(hn.program)&&(rr=!0,un=!0,Wr=!0),_e.id!==w&&(w=_e.id,un=!0),rr||S!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(M,"projectionMatrix",A.projectionMatrix),wt.setValue(M,"viewMatrix",A.matrixWorldInverse);let rn=wt.map.cameraPosition;rn!==void 0&&rn.setValue(M,K.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&wt.setValue(M,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&wt.setValue(M,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,un=!0,Wr=!0)}if(oe.isSkinnedMesh){wt.setOptional(M,oe,"bindMatrix"),wt.setOptional(M,oe,"bindMatrixInverse");let tn=oe.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),wt.setValue(M,"boneTexture",tn.boneTexture,U))}oe.isBatchedMesh&&(wt.setOptional(M,oe,"batchingTexture"),wt.setValue(M,"batchingTexture",oe._matricesTexture,U),wt.setOptional(M,oe,"batchingIdTexture"),wt.setValue(M,"batchingIdTexture",oe._indirectTexture,U),wt.setOptional(M,oe,"batchingColorTexture"),oe._colorsTexture!==null&&wt.setValue(M,"batchingColorTexture",oe._colorsTexture,U));let bn=pe.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Se.update(oe,pe,hn),(un||Xe.receiveShadow!==oe.receiveShadow)&&(Xe.receiveShadow=oe.receiveShadow,wt.setValue(M,"receiveShadow",oe.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(Sn.envMap.value=ze,Sn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&re.environment!==null&&(Sn.envMapIntensity.value=re.environmentIntensity),un&&(wt.setValue(M,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Xt(Sn,Wr),Le&&_e.fog===!0&&ee.refreshFogUniforms(Sn,Le),ee.refreshMaterialUniforms(Sn,_e,te,ue,f.state.transmissionRenderTarget[A.id]),Nr.upload(M,xt(Xe),Sn,U)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(Nr.upload(M,xt(Xe),Sn,U),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&wt.setValue(M,"center",oe.center),wt.setValue(M,"modelViewMatrix",oe.modelViewMatrix),wt.setValue(M,"normalMatrix",oe.normalMatrix),wt.setValue(M,"modelMatrix",oe.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let tn=_e.uniformsGroups;for(let rn=0,Ha=tn.length;rn<Ha;rn++){let Ri=tn[rn];we.update(Ri,hn),we.bind(Ri,hn)}}return hn}function Xt(A,re){A.ambientLightColor.needsUpdate=re,A.lightProbe.needsUpdate=re,A.directionalLights.needsUpdate=re,A.directionalLightShadows.needsUpdate=re,A.pointLights.needsUpdate=re,A.pointLightShadows.needsUpdate=re,A.spotLights.needsUpdate=re,A.spotLightShadows.needsUpdate=re,A.rectAreaLights.needsUpdate=re,A.hemisphereLights.needsUpdate=re}function ka(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,re,pe){let _e=P.get(A);_e.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),P.get(A.texture).__webglTexture=re,P.get(A.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:pe,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,re){let pe=P.get(A);pe.__webglFramebuffer=re,pe.__useDefaultFramebuffer=re===void 0};let Va=M.createFramebuffer();this.setRenderTarget=function(A,re=0,pe=0){X=A,E=re,R=pe;let _e=!0,oe=null,Le=!1,Oe=!1;if(A){let ze=P.get(A);if(ze.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(M.FRAMEBUFFER,null),_e=!1;else if(ze.__webglFramebuffer===void 0)U.setupRenderTarget(A);else if(ze.__hasExternalTextures)U.rebindTextures(A,P.get(A.texture).__webglTexture,P.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(ze.__boundDepthTexture!==He){if(He!==null&&P.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(A)}}let Ye=A.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Oe=!0);let Ze=P.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[re])?oe=Ze[re][pe]:oe=Ze[re],Le=!0):A.samples>0&&U.useMultisampledRTT(A)===!1?oe=P.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?oe=Ze[pe]:oe=Ze,I.copy(A.viewport),G.copy(A.scissor),$=A.scissorTest}else I.copy(Z).multiplyScalar(te).floor(),G.copy(le).multiplyScalar(te).floor(),$=ce;if(pe!==0&&(oe=Va),fe.bindFramebuffer(M.FRAMEBUFFER,oe)&&_e&&fe.drawBuffers(A,oe),fe.viewport(I),fe.scissor(G),fe.setScissorTest($),Le){let ze=P.get(A.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze.__webglTexture,pe)}else if(Oe){let ze=re;for(let Ye=0;Ye<A.textures.length;Ye++){let Ze=P.get(A.textures[Ye]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,pe,ze)}}else if(A!==null&&pe!==0){let ze=P.get(A.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ze.__webglTexture,pe)}w=-1},this.readRenderTargetPixels=function(A,re,pe,_e,oe,Le,Oe,Ve=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze){fe.bindFramebuffer(M.FRAMEBUFFER,ze);try{let Ye=A.textures[Ve],Ze=Ye.format,He=Ye.type;if(!ie.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=A.width-_e&&pe>=0&&pe<=A.height-oe&&(A.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Ve),M.readPixels(re,pe,_e,oe,Pe.convert(Ze),Pe.convert(He),Le))}finally{let Ye=X!==null?P.get(X).__webglFramebuffer:null;fe.bindFramebuffer(M.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,re,pe,_e,oe,Le,Oe,Ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze)if(re>=0&&re<=A.width-_e&&pe>=0&&pe<=A.height-oe){fe.bindFramebuffer(M.FRAMEBUFFER,ze);let Ye=A.textures[Ve],Ze=Ye.format,He=Ye.type;if(!ie.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,ot),M.bufferData(M.PIXEL_PACK_BUFFER,Le.byteLength,M.STREAM_READ),A.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Ve),M.readPixels(re,pe,_e,oe,Pe.convert(Ze),Pe.convert(He),0);let mt=X!==null?P.get(X).__webglFramebuffer:null;fe.bindFramebuffer(M.FRAMEBUFFER,mt);let It=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Sh(M,It,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,ot),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Le),M.deleteBuffer(ot),M.deleteSync(It),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,re=null,pe=0){let _e=Math.pow(2,-pe),oe=Math.floor(A.image.width*_e),Le=Math.floor(A.image.height*_e),Oe=re!==null?re.x:0,Ve=re!==null?re.y:0;U.setTexture2D(A,0),M.copyTexSubImage2D(M.TEXTURE_2D,pe,0,0,Oe,Ve,oe,Le),fe.unbindTexture()};let Ga=M.createFramebuffer(),Ns=M.createFramebuffer();this.copyTextureToTexture=function(A,re,pe=null,_e=null,oe=0,Le=null){Le===null&&(oe!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=oe,oe=0):Le=0);let Oe,Ve,ze,Ye,Ze,He,ot,mt,It,yt=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(pe!==null)Oe=pe.max.x-pe.min.x,Ve=pe.max.y-pe.min.y,ze=pe.isBox3?pe.max.z-pe.min.z:1,Ye=pe.min.x,Ze=pe.min.y,He=pe.isBox3?pe.min.z:0;else{let bn=Math.pow(2,-oe);Oe=Math.floor(yt.width*bn),Ve=Math.floor(yt.height*bn),A.isDataArrayTexture?ze=yt.depth:A.isData3DTexture?ze=Math.floor(yt.depth*bn):ze=1,Ye=0,Ze=0,He=0}_e!==null?(ot=_e.x,mt=_e.y,It=_e.z):(ot=0,mt=0,It=0);let vt=Pe.convert(re.format),Xe=Pe.convert(re.type),Tt;re.isData3DTexture?(U.setTexture3D(re,0),Tt=M.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(U.setTexture2DArray(re,0),Tt=M.TEXTURE_2D_ARRAY):(U.setTexture2D(re,0),Tt=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,re.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,re.unpackAlignment);let ut=M.getParameter(M.UNPACK_ROW_LENGTH),hn=M.getParameter(M.UNPACK_IMAGE_HEIGHT),rr=M.getParameter(M.UNPACK_SKIP_PIXELS),un=M.getParameter(M.UNPACK_SKIP_ROWS),Wr=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,yt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,yt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ye),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ze),M.pixelStorei(M.UNPACK_SKIP_IMAGES,He);let wt=A.isDataArrayTexture||A.isData3DTexture,Sn=re.isDataArrayTexture||re.isData3DTexture;if(A.isDepthTexture){let bn=P.get(A),tn=P.get(re),rn=P.get(bn.__renderTarget),Ha=P.get(tn.__renderTarget);fe.bindFramebuffer(M.READ_FRAMEBUFFER,rn.__webglFramebuffer),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let Ri=0;Ri<ze;Ri++)wt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(A).__webglTexture,oe,He+Ri),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(re).__webglTexture,Le,It+Ri)),M.blitFramebuffer(Ye,Ze,Oe,Ve,ot,mt,Oe,Ve,M.DEPTH_BUFFER_BIT,M.NEAREST);fe.bindFramebuffer(M.READ_FRAMEBUFFER,null),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(oe!==0||A.isRenderTargetTexture||P.has(A)){let bn=P.get(A),tn=P.get(re);fe.bindFramebuffer(M.READ_FRAMEBUFFER,Ga),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,Ns);for(let rn=0;rn<ze;rn++)wt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,bn.__webglTexture,oe,He+rn):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,bn.__webglTexture,oe),Sn?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,tn.__webglTexture,Le,It+rn):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,tn.__webglTexture,Le),oe!==0?M.blitFramebuffer(Ye,Ze,Oe,Ve,ot,mt,Oe,Ve,M.COLOR_BUFFER_BIT,M.NEAREST):Sn?M.copyTexSubImage3D(Tt,Le,ot,mt,It+rn,Ye,Ze,Oe,Ve):M.copyTexSubImage2D(Tt,Le,ot,mt,Ye,Ze,Oe,Ve);fe.bindFramebuffer(M.READ_FRAMEBUFFER,null),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Sn?A.isDataTexture||A.isData3DTexture?M.texSubImage3D(Tt,Le,ot,mt,It,Oe,Ve,ze,vt,Xe,yt.data):re.isCompressedArrayTexture?M.compressedTexSubImage3D(Tt,Le,ot,mt,It,Oe,Ve,ze,vt,yt.data):M.texSubImage3D(Tt,Le,ot,mt,It,Oe,Ve,ze,vt,Xe,yt):A.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Le,ot,mt,Oe,Ve,vt,Xe,yt.data):A.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Le,ot,mt,yt.width,yt.height,vt,yt.data):M.texSubImage2D(M.TEXTURE_2D,Le,ot,mt,Oe,Ve,vt,Xe,yt);M.pixelStorei(M.UNPACK_ROW_LENGTH,ut),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,hn),M.pixelStorei(M.UNPACK_SKIP_PIXELS,rr),M.pixelStorei(M.UNPACK_SKIP_ROWS,un),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Wr),Le===0&&re.generateMipmaps&&M.generateMipmap(Tt),fe.unbindTexture()},this.initRenderTarget=function(A){P.get(A).__webglFramebuffer===void 0&&U.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?U.setTextureCube(A,0):A.isData3DTexture?U.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?U.setTexture2DArray(A,0):U.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){E=0,R=0,X=null,fe.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ji=[[-104,1147,936,.2,92,92,92,0,0],[-102,1136,931,15,90,104,69,0,0],[-98,1122,921,24,85,110,53,0,0],[-92,1100,900,32,80,114,34,0,0],[-85,1076,878,40,69,114,12,0,0],[-78,1051,853,46,51,112,-12,0,0],[-71,1025,833,50,35,112,-50,0,0],[-65,1004,814,54,24,114,-60,0,0],[-60,987,801,56,18,118,-67,0,0],[-56,972,786,57,15,118,-70,0,0],[-53,960,773,58,13,116,-72,0,0],[-51,952,767,59,12,117,-73,0,0],[-47,938,753,60,10,120,-74,0,0],[-43,923,740,61,8,121,-75,0,0],[-39,909,724,62,7,120,-76,0,0],[-34,891,705,63,6,118,-77,0,0],[-30,875,689,64,6,116,-78,2,0],[-27,864,679,64.5,5,114,-79,14,0],[-23,849,665,65,5,113,-81,21,0],[-19,832,649,65.7,5,112,-82,23,0],[-15,816,632,66,6,111,-84,22,0],[-10,796,611,67,7,110,-86,20,0],[0,758,575,68,7,109,-89,15,0],[10,719,542,68,9,108,-91,9,0],[18,686,522,67,11,107,-92,4,0],[25,659,510,66,12,107,-93,2,0],[32,631,488,65,12,109,-94,1,1],[38,606,464,65,11,113,-94,1,6],[45,578,440,65,10,115,-94,0,12],[53,545,412,65.5,10,114,-93,0,16],[64,500,369,66.2,10,111,-91,0,20],[76,451,326,66,11,108,-88,0,23],[87,406,279,65,13,102,-83,0,25],[97,365,238,64,15,95,-78,0,25],[104,337,215,63,15,90,-74,0,26],[111,300,192,62,16,94,-69,0,25],[119,242,152,61,16,96,-60,0,23],[128,176,112,60,15,92,-51,0,19],[137,121,78,59,14,85,-37,0,10],[146,67,48,42,12,66,-19,0,5],[151,46,33,24,15,44,1,0,0],[154,40,28,.1,21,21,21,0,0]],{sin:Lt,cos:_n,exp:U0,abs:Qi,max:Yn,min:tu,PI:wi,sqrt:Qx}=Math,tt=(i,e)=>U0(-i*i/(e*e)),Ge=(i,e,t)=>{let n=Yn(0,tu(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Pa(i){let e=0;for(;e<ji.length-2&&ji[e+1][0]<i;)e++;let t=ji[Yn(0,e-1)],n=ji[e],r=ji[e+1],s=ji[tu(ji.length-1,e+2)],o=r[0]-n[0],a=(i-n[0])/o;return n.map((c,l)=>c+a*a*(3-2*a)*(r[l]-c)+o*a*(1-a)*((1-a)*(r[l]-t[l])/(r[0]-t[0])-a*(s[l]-c)/(s[0]-n[0])))}function oc(i,e){let[t,n,r,s,o,a,c,l,h]=e,d=Lt(i),u=_n(i),p=Qi(d),m=Math.acos(u),v=Yn(0,u),g=Ge(1.27,2.4,m),f=Yn(Ge(96,119,t),Ge(1.86,2.28,m)*Ge(-86,-54,t),Ge(.76,1.5,m)*Ge(23,57,t)),b=Ge(154,142,t),T=f*b,y=Ge(-80,-14,t)*Ge(117,67,t)*Ge(1.47,2.3,m),C=Qi(d*s),E=u>0?o+(a-o)*Math.pow(v,.89):o+(o-c)*u,R=(s+h*Ge(.58,1.44,m)+y*24+9*Ge(.76,1.45,m)*Ge(8,30,t)*Ge(63,32,t))*d;if(u>0){let Ee=tt(C-30,15)*tt(t-25,10),Z=tt(C-30,20)*tt(t-24,14),le=tt(C-30,11)*tt(t-25,6),ce=tt(C-12,5.1)*tt(t+22,6.4);E+=Ge(0,.5,u)*(l*tt(C,7.8+tt(t+20,9)*1.58)+6*ce+6*tt(C-43,19)*tt(t-4,22)+8.8*tt(C-47,15)*tt(t-24,18)-9.6*Z+2.5*Ee+2.2*le-1.5*tt(C-31,14)*tt(t-33,2.25)+5*tt(C-33,23)*tt(t-45,9)-5.4*tt(C-36,24)*tt(t+49,30)-2.6*tt(C-22,6)*tt(t+50,8)-1.25*tt(C,2.3)*tt(t+36,5)+4.8*tt(C-39,24)*tt(t-70,31)+4.5*tt(C-42,19)*tt(t+76,12)+1.8*tt(C-18,15)*tt(t+70,10)-1.3*tt(C-(16-(t+25)*.34),2.7)*tt(t+42,14)-1.25*tt(C,16)*tt(t+53,1.5))}let X=T*(2.65*Lt(i*15+1.6*Lt(t*.13))+1.8*_n(i*21-t*.21)+1.25*Lt(i*28-t*.22+2.8*Lt(i*10+t*.07))+.78*Lt(i*47+t*.46+Lt(t*.16)*2.8));E+=u*X,R+=d*X;let w=1-Ge(.76,1.14,m),S=534+R*(4.32-.43*Ge(0,69,C))-15*tt(t+19,32)-8*tt(t+64,38)+12*Ge(20,104,t);S+=R*(.63*Ge(30,57,t)*Ge(126,98,t)+.49*Ge(87,123,t));let I=852-4*E+61*Ge(25,54,t)*Ge(119,87,t)*Ge(.74,1,m);t>40&&(I=Math.min(I,1090)),t>24&&(S=534+(S-534)*(1-.2*Ge(113,150,t)));let G=Ge(-1,11,t)*Ge(58,40,t),$=570+(m-.7)*211;if(I+=G*Ge(1.41,1.06,m)*($-I),t<33&&t>-45&&I>783&&I<975){let Ee=1-Ge(14,34,Qi(t+3));I-=Ee*Yn(0,I-797)*Ge(981,831,I)}t>28&&(I+=59*Ge(30,55,t)*Ge(.87,1.19,m)*Ge(1.62,1.33,m));let Q=r,se=Ge(39,12,E)*Ge(-40,-23,E)*Ge(57,24,t)*Ge(-37,-18,t);I+=(860-3.72*E-I)*se,Q+=(621-t*3.47-Q)*se;let N=Ge(31,11,E)*Ge(-52,-25,E)*Ge(-11,-26,t)*Ge(-62,-48,t);Q+=(751-(t+26)*1.76-Q)*N,I-=15*N;let ue=Yn(Ge(2.11,2.7,m)*Ge(-88,-52,t),Ge(120,149,t)*Ge(.31,2,m));t<8&&I>968&&(ue=Yn(ue,Ge(980,1040,I)*Ge(-87,-67,t)));let te=937+R*1.46+14*_n(t*.04)+13*Lt(.073*R+.043*t),be=339-t*1.24+31*Lt(.037*R+.021*t)+26*Lt(.055*R-.019*t)+7*_n(.083*R+.023*t)+1.15*Yn(-22,E)*Ge(106,137,t);return ue=Yn(ue,Ge(1,1.51,m)*Ge(70,103,t),Ge(1.42,1.98,m)*Ge(25,59,t),Ge(118,135,t)),{x:R,y:t,z:E,u:S,v:n,sx:I,sv:Q,bu:te,bv:be,w:1-w,w2:ue,hair:f,a:m}}function eu(i,e,t,n){let r=new ct,s=[],o=[],a=[],c=[],l=[];for(let h=0;h<=t;h++)for(let d=0;d<=e;d++){let{x:u,y:p,z:m,u:v,v:g,sx:f,sv:b,bu:T,bv:y,w:C,w2:E}=i(d/e,h/t);if(s.push(.001*u,.001*p,.001*m),o.push(v/1086,1-g/1448),a.push(f/1448,1-b/1086,C),c.push(T/1448,1-y/1086,E),d<e&&h<t){let R=d+h*(e+1);l.push(R,R+1,R+e+1,R+1,R+e+2,R+e+1)}}r.setIndex(l);for(let[h,d,u]of[["position",s,3],["uv",o,2],["sideProj",a,3],["rearProj",c,3]])r.setAttribute(h,new $e(d,u));if(r.computeVertexNormals(),n){let h=r.attributes.normal;for(let d=0;d<=t;d++){let u=d*(e+1),p=new j().fromBufferAttribute(h,u).add(new j().fromBufferAttribute(h,u+e)).normalize();h.setXYZ(u,p.x,p.y,p.z),h.setXYZ(u+e,p.x,p.y,p.z)}}return r}function nu(i){let e=new pn,t=i("headFront.webp"),n=i("headSide.webp");t.anisotropy=n.anisotropy=4;let r=new Ft({map:t,roughness:.76,metalness:0,side:gt});r.onBeforeCompile=l=>{l.uniforms.profileMap={value:n},l.vertexShader=`attribute vec3 sideProj,rearProj; varying vec3 vSideProj,vRearProj;
`+l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vSideProj=sideProj;vRearProj=rearProj;`),l.fragmentShader=`uniform sampler2D profileMap; varying vec3 vSideProj,vRearProj;
`+l.fragmentShader.replace("#include <map_fragment>",`
     vec3 skinFront=texture2D(map,vMapUv).rgb,skinSide=texture2D(profileMap,vSideProj.xy).rgb;
     vec3 skinBack=texture2D(profileMap,vRearProj.xy).rgb;
     vec3 skin=mix(mix(skinFront,skinSide,vSideProj.z),skinBack,vRearProj.z);
     diffuseColor.rgb*=skin;`)};let s=new Ft({map:n,roughness:.76,side:gt});function o(l,h){if(h==="Padiglione"){let{uv:u,sideProj:p}=l.attributes;for(let m=0;m<p.count;m++)u.setXY(m,p.getX(m),p.getY(m))}let d=new dt(l,h==="Padiglione"?s:r);d.name=h,d.castShadow=!0,d.receiveShadow=!0,e.add(d)}let a=129,c=Array.from({length:a+1},(l,h)=>Pa(-104+258*h/a));o(eu((l,h)=>oc(wi*(2*l-1),c[Math.round(h*a)]),144,a,!0),"Giacomo \xB7 volto");for(let l of[1,-1])o(eu((h,d)=>{let u=l*2*wi*h,p=wi*d-wi/2,m=Lt(p),v=2+32*m,g=-5+6*m*-1+20*Lt(u)*_n(p)*(1+.14*m),f=67-.34*g+11*_n(u)*_n(p)+3*m;if(_n(u)>0){let b=Math.hypot((g+5+6*m)/20,m);f+=_n(u)*(4*tt(b-.76,.15)-4*tt(b,.4)-3.4*tt(g-11,6.5)*tt(v,12))}return{x:l*f,y:v,z:g,u:530+l*f*4.6,v:760-4*v,sx:860-3.72*g,sv:621-v*3.47,bu:0,bv:0,w:1,w2:0}},40,28,!0),"Padiglione");return e.add(N0()),e.add(F0(t)),e}function N0(){let i=217511,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=new ct,n=[],r=[],s=[],o=[],a=10;for(let l=0;l<210;l++){let h=(2*e()-1)*wi,d=Qi(h),u=h>0?1:-1,p=d<1.27?121:d<1.99?44:-57,m=p+e()*(146-p),v=u*(.23+.36*e()),g=e()*6.28;d<1.16&&(v=-.45);let f=d<1.16?18*e()+5:(e()-.71)*42,b=1.7+e()*3.35;l%18===0&&(b+=2.5);let T=e();for(let y=0;y<3;y++){let C=n.length/3,E=m+e()*4,R=g+e()*.45,X=1.3+e(),w=(.18+e()*.33)*(y===0?1.55:.74),S=new ke(2693393).lerp(new ke(7820347),.15*e()+.8*T*T),I=e()*.37;for(let G=0;G<=a;G++){let $=G/a,Q=h+v*($-.5)+.03*_n(R+4*$),se=Math.max(-60,E+(f*($-.5)+X*2.24*Lt(R+6.8*$))*Ge(155,126,E)),N=oc(Q,Pa(se)),ue=Lt($*wi)*(b+1.5*Lt($*5+R)+y*.5+1.8)-3,te=new j(Lt(Q),.5*(se-60)/82+2.5*Ge(128,155,se),_n(Q)).normalize(),be=new j().crossVectors(te,new j(_n(Q),.33,-Lt(Q))).normalize().multiplyScalar(w*Lt(wi*$)),Ee=.55+I+.24*Lt($*6.28+R);for(let le of[-1,1])n.push((N.x+ue*te.x+le*be.x)*.001,(N.y+ue*te.y+le*be.y)*.001,(N.z+ue*te.z+le*be.z)*.001),r.push(te.x,te.y,te.z),s.push(S.r*Ee,S.g*Ee,S.b*Ee);let Z=C+2*G;G<a&&o.push(Z,Z+2,Z+1,Z+1,Z+2,Z+3)}}}t.setIndex(o);for(let[l,h]of[["position",n],["normal",r],["color",s]])t.setAttribute(l,new $e(h,3));let c=new dt(t,new Ft({roughness:.73,vertexColors:!0,side:gt}));return c.name="Riccioli",c.receiveShadow=!0,c}function F0(i){let e=new ct,t=[],n=[],r=[],s=[],o=[];function a(p,m){let v=25+(659-m)*.25;for(let T=0;T<2;T++)v+=(Pa(v)[1]-m)*.25;let g=Pa(v),f=Math.asin((p-534)/275),b;for(let T=0;T<4;T++)b=oc(f,g),f+=(p-b.u)/(240*_n(f));return b}let c=9,l=26;for(let p of[1,-1])for(let m=0;m<=c;m++)for(let v=0;v<=l;v++){let g=v/l*2-1,f=Math.pow(Yn(0,1-g*g),.88),b=(p===1?665:395)+73*g,T=667-3*p*g,y=T-35*f-2,C=T+17*f+2,E=m/c,R=a(b,y-8+8*E),X=a(b,y-8+(C-y+8)*E),w=.56+.75*Lt(wi*E)*f;t.push(.001*R.x,.001*R.y,.001*(R.z+w)),n.push(.001*X.x,.001*X.y,.001*(X.z+w)),r.push(b/1086,1-(y-14+15*E)/1448);let S=m===c?.19:m===c-1?.6:1.04;o.push(S,S,S);let I=t.length/3-1;m<c&&v<l&&s.push(I,I+l+1,I+1,I+1,I+l+1,I+l+2)}let h=new $e(t,3),d=new $e(n,3);e.setIndex(s),e.setAttribute("position",d),e.computeVertexNormals(),e.setAttribute("position",h),e.setAttribute("uv",new $e(r,2)),e.setAttribute("color",new $e(o,3)),e.morphAttributes.position=[d];let u=new dt(e,new Ft({map:i,roughness:.83,vertexColors:!0,side:gt}));return u.name="Palpebre",u.receiveShadow=!0,u.material.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,diffuseColor.rgb*.76);
#include <opaque_fragment>`)},u.onBeforeRender=()=>{let p=performance.now()*.001%13.71,m=Math.min(Qi(p-3.2),Qi(p-7.8),Qi(p-12.07));u.morphTargetInfluences[0]=1-Ge(.017,.122,m)},u}function Ei(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ct,l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in s){let d=iu(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][u]);let m=iu(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function iu(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Ut(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);a.setComponent(u+d,m,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var{sin:Ue,cos:Ke,abs:ai,PI:Rt,sqrt:ru,pow:Br,min:La,max:Ct}=Math,an=Rt*2,er=(...i)=>new j(...i),Ua=i=>La(1,Ct(0,i)),rt=i=>(i=Ua(i),i*i*(3-2*i)),nt=(i,e,t)=>i+(e-i)*t,Cs=.843;function Da(i){return e=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],r=i[t+1],s=i[Ct(0,t-1)],o=i[La(i.length-1,t+2)],a=r[0]-n[0],c=Ua((e-n[0])/a);return n.map((l,h)=>nt(l,r[h],rt(c))+a*c*(1-c)*((1-c)*(r[h]-s[h])/(r[0]-s[0])-c*(o[h]-l)/(o[0]-n[0])))}}function su(i=!1){let e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d"),r=n.createImageData(t,t),s=37,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let c=0;c<t;c++)for(let l=0;l<t;l++){let h=4*(c*t+l),d=o()-.5,u=212+20*Ue((l+c)*Rt*.5)+10*Ue(c*Rt*.5)*Ke(l*Rt*.5)+44*d+3*Ue((l*31+c*3)*an/t);r.data[h]=r.data[h+1]=r.data[h+2]=u,r.data[h+3]=255}if(!i)for(let c of[4,16,64]){let l=t/c,h=Float32Array.from({length:l*l},()=>o()-.5);for(let d=0;d<t;d++)for(let u=0;u<t;u++){let p=Math.floor(u/c),m=Math.floor(d/c),v=(p+1)%l,g=(m+1)%l,f=rt(u/c-p),b=rt(d/c-m),T=22*nt(nt(h[p+m*l],h[v+m*l],f),nt(h[p+g*l],h[v+g*l],f),b),y=4*(u+t*d);r.data[y]+=T,r.data[y+1]+=T,r.data[y+2]+=T}}if(n.putImageData(r,0,0),!i){n.strokeStyle="rgba(255,255,255,.29)";for(let c=0;c<3200;c++){let l=o()*512,h=o()*512,d=1.5+5*o(),u=o()*an;n.lineWidth=.5+o()*.71,n.beginPath(),n.moveTo(l,h),n.lineTo(l+Ke(u)*d,h+Ue(u)*d),n.stroke()}}if(i){n.globalCompositeOperation="multiply";for(let c=-1;c<=8;c++)for(let l=-1;l<=4;l++){n.save(),n.translate(l*128+(c&1)*64,c*64),n.beginPath(),n.moveTo(0,-62);for(let h=0;h<4;h++)n.bezierCurveTo(4,-33,22,-25,35,-21),n.bezierCurveTo(62,-14,54,0,64,0),n.rotate(Rt/2);n.strokeStyle="#ad8455",n.lineWidth=4,n.stroke();for(let h=0;h<8;h++)n.rotate(Rt/4),n.fillStyle=h%2?"#b48d65":"#9c7346",n.beginPath(),n.ellipse(0,-17,4,h%2?9:14,.08,0,an),n.fill(),n.lineWidth=2,n.beginPath(),n.ellipse(0,-17,7,h%2?12:18,.08,0,an),n.stroke();n.restore()}}let a=new ri(e);return a.wrapS=a.wrapT=wn,a.colorSpace=Pt,a.anisotropy=4,a}function ou(i,e){let t=(Z,le=0,ce=0,Me=0)=>{let D=new pn;return Z?.add(D),D.position.set(le,ce,Me),D},n=t(),r=t(n,0,Cs),s=t(r,0,-Cs),o=su(),a=su(!0);function c(Z,le=null,ce=.86,Me=0){return new Ft({map:le,color:Z,roughness:ce,metalness:Me,side:gt,vertexColors:!0,bumpMap:le,bumpScale:le?45e-5:0})}let l=c(2437958,o),h=c(3617334,o),d=c(16767642,a,.57,.07),u=c(1644058,null,.47),p=c(14787464,null,.71),m=c(16775402,o),v=c(11829570,null,.31,.55);function g(Z,le,ce,Me,D,L=1,k=1,K=!1,de=!1){let ae=[],O=[],Y=[],M=[];for(let ie=0;ie<=Me;ie++)for(let fe=0;fe<=ce;fe++){let B=fe/ce,P=ie/Me,[U,H,z,x=1,_=x,F=x]=D(B,P);if(ae.push(U,H,z),Y.push(B*L,P*k),O.push(x,_,F),fe&&ie){let V=ie*(ce+1)+fe;de?M.push(V-ce-2,V,V-ce-1,V-ce-2,V-1,V):M.push(V-ce-2,V-ce-1,V,V-ce-2,V,V-1)}}let he=new ct;he.setIndex(M);for(let[ie,fe,B]of[["position",ae,3],["uv",Y,2],["color",O,3]])he.setAttribute(ie,new $e(fe,B));if(he.computeVertexNormals(),K){let ie=he.attributes.normal;for(let fe=0;fe<=Me;fe++){let B=fe*(ce+1),P=B+ce,U=er().fromBufferAttribute(ie,B).add(er().fromBufferAttribute(ie,P)).normalize();for(let H of[B,P])ie.setXYZ(H,U.x,U.y,U.z)}}let J=new dt(he,le);return J.castShadow=J.receiveShadow=!0,Z.add(J),J}function f(Z,le,ce,Me=32,D=30,L=null,k=3){let K=Da(ce);return g(Z,le,Me,D,(de,ae)=>{let O=an*de,[Y,M,he,J,ie]=K(nt(ce[0][0],ce.at(-1)[0],ae));return L?L(O,Y,M,he,J,ie,ae):[J+M*Ue(O),Y,ie+he*Ke(O)]},k,k,!0)}function b(Z,le,ce,Me,D,L,k,K,de=1,ae=0,O=16){return g(Z,le,O,Math.ceil(O*.72),(Y,M)=>{let he=Y*an,J=(M-.5)*Rt,ie=L*Ue(he)*Ke(J),fe=k*Ue(J);return[ce+ie*Ke(ae)-fe*Ue(ae),Me+fe*Ke(ae)+ie*Ue(ae),D+K*Ke(he)*Ke(J),de]},1,1,!0)}function T(Z,le,ce,Me,D=.55,L=20){let k=new Vi(ce.map(ae=>er(...ae))),K=k.computeFrenetFrames(L,!1),de=k.getSpacedPoints(L);g(Z,le,6,L,(ae,O)=>{let Y=Math.round(O*L),M=an*ae;return[...de[Y].clone().addScaledVector(K.normals[Y],Me*Ke(M)).addScaledVector(K.binormals[Y],Me*Ue(M)).toArray(),D]},1,3,!0)}function y(Z){let le=new Map;for(let ce of[...Z.children])if(ce.isMesh){let Me=ce.material;le.has(Me)||le.set(Me,[]),le.get(Me).push(ce.geometry),Z.remove(ce)}for(let[ce,Me]of le){let D=new dt(Ei(Me),ce);D.castShadow=D.receiveShadow=!0,Z.add(D),Me.forEach(L=>L.dispose())}}let C=e.children[0]?.material?.map,E=C?c(16774635,C,.76):p;C&&(E.bumpMap=null);let R=f(s,E,[[1.32,.076,.069,0,.026],[1.39,.058,.059,0,.043],[1.47,.053,.054,0,.071],[1.537,.055,.054,0,.077]],32,14,(Z,le,ce,Me,D,L,k)=>{let K=.0015*Ke(6*Z+4*k)+7e-4*Ue(k*51+Ue(Z*6)),de=.83-.36*rt((k-.56)*2.7)-.19*Ct(0,Ke(Z))-.076*Ke(Z*6+k*3);return[D+(ce+K)*Ue(Z),le,L+(Me+K)*Ke(Z),de,de*.93,de*.88]});if(C){let{uv:Z,position:le}=R.geometry.attributes;for(let ce=0;ce<le.count;ce++)Z.setXY(ce,(539+3400*le.getX(ce))/1086,1-(1242+1170*(1.419-le.getY(ce)))/1448)}let X=Da([[.84,.138,.096,.004],[.89,.15,.098,.005],[.98,.126,.093,.012],[1.045,.128,.088,.011],[1.155,.146,.095,.017],[1.217,.158,.103,.016],[1.28,.164,.101,.015],[1.335,.14,.08,.017],[1.385,.055,.056,.052]]);function w(Z,le){let[,ce,Me,D]=X(le),L=.0025*Ue(102*le+4*Z)*rt((1.19-le)*8);return[(ce+L)*Ue(Z),le,(Me+L)*Ke(Z)+D]}g(s,d,40,45,(Z,le)=>{let ce=nt(-Rt,Rt,Z),[Me,D,L]=w(ce,nt(.886,1.35,le));return D+=Ct(0,.029-.05*ai(ce))*(1-le)**8,[Me,D,L,.5+.54*Ct(0,Ke(ce))]},5.1,3,!0),g(s,m,24,24,(Z,le)=>{let ce=(2*Z-1)*(.05+.57*le),Me=nt(1.139,1.368,le),[D,,L]=w(ce,Me);return[D,Me,L+.002+Ue(Z*Rt*12)*.0012,.89+.12*Ue(Z*Rt*12)]},.85,1.5);for(let Z of[-1,1])g(s,d,6,25,(le,ce)=>{let Me=nt(1.137,1.309,ce),D=Z*(.036+.478*ce+.136*le),[L,,k]=w(D,Me);return[L,Me,k+.005+.005*le,.99+.22*le]},.18,1.32,!1,Z<0);T(s,d,[[.008,.903,.107],[.008,.985,.108],[.008,1.04,.102],[.008,1.145,.114]],.0021,.55);for(let Z=0;Z<6;Z++){let le=.929+Z*.039;b(s,v,0,le,w(0,le)[2]+.002,.0065,.0065,.004,1,0,12)}f(s,m,[[1.315,.076,.073,0,.043],[1.372,.069,.066,0,.055],[1.412,.062,.066,0,.058]],40,16,(Z,le,ce,Me,D,L,k)=>[ce*Ue(Z),le+.021*(0-Ke(Z))*k**2,L+Me*Ke(Z),1.1]),f(s,u,[[1.305,.065,.06,0,.05],[1.328,.082,.078,0,.05],[1.37,.077,.073,0,.052],[1.4,.072,.074,0,.055]],52,28,(Z,le,ce,Me,D,L,k)=>{let K=Z+k*3,de=.003*Ue(19*k+2*Ue(Z*3+.8*k))+.0015*Ke(6*K);return[(ce+de)*Ue(Z),le-.018*Ke(Z),L+(Me+de)*Ke(Z),.6+.58*Ue(19*k+2*Ue(3*Z+.8*k))**2]});for(let Z of[-1,1]){g(s,m,16,14,(le,ce)=>{let Me=Z*nt(.133+.108*ce,2.81,le),D=.079+.005*ce+.011*(1-le)-.009*le;return[D*Ue(Me),1.347+.041*le+.051*ce+.012*ce*le+.011*Ue(le*Rt)-.013*le**3,.058+D*Ke(Me)+.006*ce,1.35-.32*le]},1,1,!1,Z<0);for(let le=0;le<2;le++)g(s,u,12,16,(ce,Me)=>{let D=.009+.01*Me+.0028*Ue(Me*Rt*3+le),L=Ke(an*ce)*D+.004*Ue(ce*an*3+le),k=Ue(an*ce)*(.006+Me*.006+.003*Ue(Me*11+le))+.003*Ue(10*Me+4*ce);return[Z*(.008+Me*.047+.005*Ue(an*ce)*Me+.006*Ue(1.4*Me*Rt)),1.314+L+(.011-le*.028)*Me,.139+k-.011*Me-.008*le,.73+.2*Ue(ce*an*3)]},1,1,!0,Z>0)}b(s,u,.001,1.313,.144,.019,.022,.014,.86,.2,24);for(let Z=0;Z<3;Z++)T(s,u,[[-.009+Z*.006,1.325,.145],[-.008+Z*.006,1.309,.158],[-.003+Z*.006,1.295,.148]],.0019,1,10);let S=Da([[.442,.217,.166,-.033,.54],[.55,.213,.154,-.029,.528],[.72,.199,.152,-.013,.52],[.874,.178,.127,.001,.47],[.97,.151,.11,.008,.406],[1.04,.143,.104,.009,.396],[1.16,.167,.113,.012,.45],[1.255,.188,.113,.012,.437],[1.304,.204,.103,.008,.457],[1.332,.189,.096,.008,.52],[1.365,.131,.082,.018,.64],[1.392,.081,.077,.05,.58]]),I=(Z,le,ce)=>{let[,Me,D,L,k]=S(ce),K=nt(k,Rt,le),de=Z*K,ae=rt((.947-ce)*2.55),O=.0058*ae*Ue(K*19+.6*Ue(ce*15+K))+.011*ae*Ue(10.45*K+1.1*ce)+.0015*Ue(K*7+ce*56)*rt((1.3-ce)*10);O+=.0016*Ue(11*K+Ue(ce*5))-.006*Ct(0,1-ai(K-2.09)*15)*(1-rt((ce-1.2)*9)),O+=.004*rt((ce-1.11)*9)*Ue(7*K+3*ce),O+=.0037*Ue(ce*35+16*K+Ue(K*7))*rt((ce-.96)*8)*rt((1.31-ce)*12),O+=.0038*Ue((1.1-ce)*42-8*K+Ue(ce*20))*rt((ce-.9)*8)*rt((1.24-ce)*11),O+=.0016*Ke(12*K+6*ce)*rt((1.35-ce)*12),O+=.0025*Ct(0,1-ai(K-2.7)*37)*ae;let Y=ce+(.009*Ue(K*8)+.005*Ue(K*3))*rt((.55-ce)*9);return[(Me+O)*Ue(de)+Z*.0034*ae,Y,L+(D+O)*Ke(de),.91+13*O-.33*rt((ce-1.32)*10)-.25*Br(Ct(0,Ue(K)),7)-.16*Br(Ct(0,-Ke(K)),950)]},G=[];for(let Z of[-1,1]){let ae=function(Y,M,he,J){let ie=Array.from({length:28},(fe,B)=>{let P=B/27,U=nt(.965,M,P),[H,z,x]=I(Z,Y+.065*Ue(P*3.08)+he,U);return[H,z,x-83e-5]});T(s,l,ie,J?.0016:.0011,J?.31:1.52,36)},le=g(s,l,62,77,(Y,M)=>I(Z,Y,nt(.442,1.392,M)),3.1,5,!1,Z<0);G.push([Z,le]),s.remove(le);let ce=Da([[1.036,.395,.397],[1.113,.431,.647],[1.22,.443,.849],[1.249,.453,.951],[1.27,.467,.605],[1.283,.47,.923],[1.325,.516,.742],[1.369,.62,.647]]),Me=(Y,M)=>{let he=nt(1.036,1.369,M),[,J,ie]=ce(he),fe=nt(J,ie,Y),B=S(he)[4],[P,,U]=I(Z,(fe-B)/(Rt-B),he);return[P,he,U+.009+.011*Ue(Y*Rt*.88),1.34-.49*Y]};g(s,l,20,66,Me,.54,1.97,!1,Z<0);let D=Array.from({length:64},(Y,M)=>Me(.991,M/63).slice(0,3));T(s,l,D,.0024,.55,64);let L=Array.from({length:64},(Y,M)=>Me(.949,M/63).slice(0,3));T(s,l,L,.0011,1.53,64);for(let Y=0;Y<4;Y++){let M=.922+Y*.054,[he,,J]=I(Z,.089,M);b(s,u,he,M,J+.001,.0109,.011,.004,.54,0,12),b(s,v,he,M,J+.004,.009,.0096,.005,.93,0,14)}let k=(Y,M,he,J,ie=.0014,fe=.5)=>T(Y,l,Array.from({length:18},(B,P)=>I(Z,M,nt(he,J,P/17)).slice(0,3)),ie,fe,24);k(s,.67,.905,1.322,.0014,.5),k(s,.003,.891,1.35,.0018,1.16);let[K,,de]=I(Z,.675,.966);ae(.677,1.288,0,!0),ae(.677,1.288,.008,!1),ae(.677,1.288,-.008,!1);let O=Array.from({length:25},(Y,M)=>{let he=M/24,[J,ie,fe]=I(Z,.995-.389*he,1.347-.067*he-.009*Ue(Rt*he));return[J,ie,fe-.0012]});T(s,l,O,.0017,.44,28),b(s,v,K,.966,de-.004,.009,.009,.004,.89),T(s,l,Array.from({length:12},(Y,M)=>I(Z,.611+.389*M/11,.962).slice(0,3)),.0021,.54),Z===1&&k(s,1,.96,1.348,.0017,.25),k(s,.989,.96,1.348,.00115,1.57)}f(s,l,[[1.275,.108,.098,0,.022],[1.339,.11,.095,0,.028],[1.416,.083,.086,0,.048]],55,26,(Z,le,ce,Me,D,L,k)=>{let K=.69+Z*(1-.69/Rt);return[ce*Ue(K),le-.108*Ct(0,Ke(K))*k,L+Me*Ke(K),.68+.37*k]},2),y(s);let $=G.map(([Z,le])=>{s.add(le);let ce=le.geometry.attributes.position;return[Z,ce,ce.array.slice()]}),Q=[],se=[];function N(Z,le,ce,Me){let D=le.geometry.attributes.position,L=le.geometry.attributes.normal,k=D.array.slice(),K=L.array.slice(),de=new Float32Array(D.count);for(let ae=0;ae<D.count;ae++)de[ae]=rt((ce+Me*.5-k[3*ae+1])/Me);return function(ae,O){let Y=ae.elements,M=O.elements;for(let he=0;he<D.count;he++){let J=he*3,ie=k[J],fe=k[J+1],B=k[J+2],P=K[J],U=K[J+1],H=K[J+2],z=de[he];for(let x=0;x<3;x++){let _=nt(Y[x],M[x],z),F=nt(Y[x+4],M[x+4],z),V=nt(Y[x+8],M[x+8],z);D.array[J+x]=_*ie+F*fe+V*B+nt(Y[x+12],M[x+12],z),L.array[J+x]=_*P+F*U+V*H}}D.needsUpdate=L.needsUpdate=!0}}for(let Z of[-1,1]){let ce=function(O,Y,M,he,J,ie,fe,B){let P=Math.sign(Ue(O))*Br(ai(Ue(O)),.76);return[J+M*P*(1+.15*Ke(O)),Y+.006*Ct(0,Ke(O))**8,ie+he*Math.sign(Ke(O))*Br(ai(Ke(O)),.84),B]},le=t(n);f(le,u,[[0,.034,.038,0,-.038],[.004,.039,.042,0,-.038],[.021,.039,.042,0,-.037],[.025,.032,.039,0,-.037]],24,8,(...O)=>ce(...O,.42)),f(le,u,[[.003,.042,.083,0,.103],[.009,.048,.091,0,.103],[.019,.047,.131,0,.059],[.023,.049,.136,0,.059],[.028,.047,.134,0,.059]],36,12,(...O)=>ce(...O,.58)),f(le,u,[[.025,.046,.134,0,.059],[.04,.045,.13,0,.057],[.064,.041,.101,0,.035],[.09,.038,.073,0,.01],[.115,.032,.039,0,0],[.129,.023,.026,0,.004]],36,21,(...O)=>ce(...O,.92));for(let O=0;O<5;O++){let Y=.066+.008*O,M=.134-.013*O;T(le,u,[[-.02,Y-.005,M-.012],[0,Y+.002,M],[.02,Y+.004,M-.012]],.00145,.83,6)}y(le);let Me=t(n),D=f(Me,h,[[-.795,.055,.066,0,-.003],[-.752,.058,.069,0,-.002],[-.714,.054,.063,0,-.001],[-.573,.06,.062,0,-.005],[-.488,.061,.066,0,-.006],[-.414,.061,.067,0,.003],[-.365,.063,.067,0,.003],[-.257,.074,.081,0,0],[-.145,.078,.089,0,0],[-.055,.078,.095,0,0],[.014,.077,.1,0,0],[.066,.069,.094,0,0]],28,49,(O,Y,M,he,J,ie,fe)=>{let B=.0028*Ue(6*O-4*Y)+9e-4*Ue(17*O+6*Y);return B+=(.0019+.0035*Ct(rt((-Y-.64)*9),rt((.08-ai(Y+.397))*14)))*Ue(114*Y+4*Ue(O*2-Y*8)),B+=.0015*Ue(Y*161+5*Ue(O-Y*7)),B*=.67,[(M+B)*Ue(O),Y+.005*Ue(2*O+Y*17),(he+B)*Ke(O),.96+B*13-.19*Ct(0,-Ke(O))-.21*Br(Ct(0,Z*Ue(O)),70)]},3),L=N(Me,D,-.399,.157);se.push({s:Z,shoe:le,pant:L});let k=t(s),K=t(s),de=f(k,l,[[-.551,.045,.052,0,0],[-.548,.047,.054,0,0],[-.537,.048,.055,0,0],[-.45,.048,.057,0,0],[-.369,.051,.062,0,0],[-.294,.051,.059,0,0],[-.249,.051,.057,0,0],[-.184,.053,.063,0,0],[-.111,.059,.071,0,0],[-.039,.065,.077,0,0],[.006,.06,.069,0,0],[.029,.048,.062,0,0],[.043,.024,.037,0,0],[.047,.001,.001,0,0]],32,47,(O,Y,M,he,J,ie,fe)=>{let B=rt((.119-ai(Y+.281))*10),P=.0015*Ue(9*O+4*Y)+.0015*Ue(3*O+24*Y)+.0041*B*Ue(118*Y+4*Ue(O*2+Y*4))+.0015*Ue(51*Y-3*O);return P*=rt((Y+.55)*19)*rt((.049-Y)*19),[(M+P)*Ue(O),Y,(he+P)*Ke(O),.97+16*P-.22*Ct(0,-Z*Ue(O))-.1*Ct(0,-Ke(O))-.13*Br(Ct(0,-Ke(O)),40)]},2.78),ae=N(k,de,-.288,.147);f(K,m,[[-.015,.035,.043,0,0],[-.01,.038,.046,0,0],[.029,.038,.046,0,0]],24,5),f(K,p,[[-.121,.011,.031,0,-.003],[-.108,.018,.039,0,-.003],[-.085,.021,.043,0,-.001],[-.05,.023,.038,0,.001],[-.031,.02,.029,0,0],[.018,.025,.034,0,0]],22,15,(O,Y,M,he,J,ie,fe)=>[M*Ue(O),Y,ie+he*Ke(O),.85-.3*fe**6+.061*Z*Ue(O)]);for(let O=0;O<4;O++){let Y=-.098+.005*Ct(0,1-O),M=[.075,.087,.094,.086][O],he=.016-O*.0016,J=-.031+.0194*O,ie=O===0?.008:.0094;f(K,p,[[-1,ie*.2,ie*.18,-Z*.023,J+.002],[-.95,ie*.82,ie*.86,-Z*.021,J+.001],[-.78,ie*.9,ie*.96,-Z*.014,J+.001],[-.57,ie,ie,-Z*.004,J+.001],[-.41,ie,ie,Z*.001,J],[-.17,ie*1.13,ie*1.06,Z*.004,J],[0,ie*1.1,ie*1.09,Z*.004,J]].map(([fe,...B])=>[Y+fe*M,...B]),12,15,(fe,B,P,U,H,z,x)=>[H+P*Ue(fe),B,z+U*Ke(fe),.79-.055*Ke(2*fe)-.08*Ke(x*Rt*8)]),b(K,p,Z*.012,Y-.007,J,.007,.013,ie*.87,.91,0,10)}f(K,p,[[-.131,.005,.006,-Z*.023,.043],[-.121,.011,.01,-Z*.021,.046],[-.099,.011,.012,-Z*.018,.046],[-.08,.013,.013,-Z*.014,.04],[-.059,.017,.017,-Z*.01,.027],[-.046,.01,.015,-Z*.003,.014]],16,16,(O,Y,M,he,J,ie,fe)=>[J+M*Ue(O),Y,ie+he*Ke(O),.83+.08*Ue(fe*Rt*3)]);for(let O=0;O<3;O++)b(K,v,Z*(.041+O*4e-4),.033+.017*O,-.023,.003,.005,.005,.76,0,10);y(K),Q.push({s:Z,bend:ae,hand:K})}let ue=t(s,0,1.525,.074);ue.add(e);let te=(Z,le,ce,Me,D=0)=>new ft().makeRotationFromEuler(new Jt(Me,0,D,"ZXY")).setPosition(Z,le,ce),be=(Z,le,ce)=>new ft().makeTranslation(Z,le,ce);function Ee(Z,le,ce,Me,D=0){let L=ce*(1-D),k=Ke(le),K=Ue(le),de=Ue(Z*1.95),ae=.011*L*K,O=nt(Cs-.018*L*Ke(le*2+.06)-.005*L+.001*de,.548,D);r.position.set(ae,O,0),r.rotation.set(.041*L+.006*de+.135*D,-.075*k*L+.009*Ue(Z*.67),.017*K*L-.008*Ue(Z*.96),"YXZ"),ue.rotation.set(-.018+.028*Ue(Z*.91)-.008*Ue(2*le)*L-.108*D,Me+.039*Ue(.63*Z)+.061*L*k,-.019+.013*Ue(1.08*Z)-.01*L*K,"YXZ");let Y={};for(let{s:M,pant:he,shoe:J}of se){let ie=((le/an+(M===1?0:.5))%1+1)%1,fe=.2976-1.24*ie,B=.076,P=-.092*(1-rt(ie/.1));if(ie>.482){let Pe=Ua((ie-.482)/.148);P=.708*rt(Pe),B+=.082*rt(Pe),fe+=.099*rt(Pe)}if(ie>.6){let Pe=(ie-.6)/.4;fe=-.364+.657*rt(Pe)+.029*Ue(Pe*Rt),B=.15+.064*Ue(Rt*Pe)-.074*rt(Pe),P=.704-.834*rt(Pe)+.09*Ue(an*Pe)}B=Ct(B,.076*Ke(P)+.167*Ct(0,Ue(P))+.075*Ct(0,-Ue(P))),B=nt(.076,B,L),P*=L,fe=nt(nt(.026*M,fe,L),.41+.027*M,D);let U=nt(M*(.096-.025*L+.005*Ue(Z*.62)),M*.129,D);J.position.set(U,B-.076*Ke(P),fe-.076*Ue(P)),J.rotation.set(P,M*(.086-.051*L+.102*D),0,"YXZ");let H=M*.073+ae,z=.011*M*L*k,x=U-H,_=O-B,F=fe-z,V=Math.atan2(-F,_),ee=ru(x*x+_*_+F*F),q=Math.acos(La(.9996,ee/nt(.769+.015*L,.805,D))),ye=V-q,Te=V+q,Ae=Math.atan2(x,_),Re=.5*ee/Ke(q),Se=te(H,O,z,ye,Ae).scale(er(1,Re/.399,1)),Ie=er(0,-.399,0).applyMatrix4(Se),Ne=te(Ie.x,Ie.y,Ie.z,Te,Ae).scale(er(1,Re/.399,1)).multiply(be(0,.399,0));he(Se,Ne),Y[M]=[Math.tan(-ye),z]}for(let{s:M,bend:he,hand:J}of Q){let ie=nt(.126+M*(.294*k+.034*K)*L+.018*Ue(Z*1.49+M),-.175,D),fe=nt(.148+.01*M*k*L,.119,D),B=ie-nt(.206+(.113-.112*M*k)*L,ie+1.183,D),P=te(M*.188,1.286,.008,ie,fe*M),U=er(0,-.288,0).applyMatrix4(P),H=te(U.x,U.y,U.z,B,nt(.016,-.99,D)*M);H.clone().multiply(be(0,-.277,0)).decompose(J.position,J.quaternion,J.scale),J.rotateY(-M*nt(.21,1.44,D)),J.rotateX(.072+D*.15),he(P,H.multiply(be(0,.288,0)))}for(let[M,he,J]of $){let[ie,fe]=Y[M],B=r.rotation.y;for(let P=0;P<J.length;P+=3){let U=J[P],H=J[P+1],z=J[P+2];if(H>.954)continue;let x=Ua((.937-H)*2),_=rt(x),F=fe+B*U+(Cs-H)*r.rotation.x,V=rt((z+.092)*6),ee=rt((.94-H)*9),q=nt(ie,0,rt(D))*Ct(0,Cs-H)*(1-.25*_),ye=.008*Ue(Z*2.6+13*U+15*z)+.007*k,Te=z+ee*(F+q*(q>0?.38+.78*V:1.05-.81*V))+_*(ye*(.21+L)-.029*L),Ae=U+M*_*(.006+.009*Ue(le*M)*L),Re=H+_*ai(q)*.18,Se=(Ae-.075*M)/.104,Ie=.131-.029*x;if(ai(Se)<1){let W=Ie*ru(1-Se*Se)+.007,me=F+q;Te=nt(Te,z>-.021?Ct(Te,me+W):La(Te,me-W),ee)}let Ne=rt((.91-H)*6.37),Pe=rt((.675-H)*4.31),ne=nt(z,-.166+.43*z,Ne)-.172*Pe,we=nt(H,.803+.082*ne-.164*Pe+.012*V,Ne);if(Ne>.25){let W=rt((.73-H)/.27);ne-=.029*W,we=Math.max(we,.769+.009*V-.106*rt((-ne-.387)*17))}he.array[P]=nt(Ae,U+M*Ne*(.012+.051*V),D),he.array[P+1]=nt(Re,we,D),he.array[P+2]=nt(Te,ne,D)}he.needsUpdate=!0}}return Ee(0,0,0,0),{root:n,pose:Ee}}var Ps=(i=0,e=0,t=0)=>new j(i,e,t),{sin:li,cos:Ds,PI:ac,min:Rs,max:Or}=Math,Is=2*ac,lu=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,xn=(i,e,t=0)=>Ps(e*Ds(i),t,e*li(i));function au(){let i=[],e=[],t=[],n=[],r=[];return{point(s,o,a,c,l){return i.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z),e.push(a,c),n.push(...l),i.length/3-1},tri(...s){r.push(...s)},geometry(){let s=new ct;for(let[o,a,c]of[["position",i,3],["normal",t,3],["color",n,3],["uv",e,2]])s.setAttribute(o,new $e(a,c));return s.setIndex(r),s.computeBoundingSphere(),s}}}function B0(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=i?768:1536,e.height=i?512:1024,i&&t.scale(.5,.5);let n=lu(3684523),r=(h,d)=>h+(d-h)*n(),s=(h,d,u,p)=>"rgb("+[h,d,u].map(m=>Math.round(m*p)).join(",")+")";function o(h,d,u,p,m,v){t.beginPath(),t.moveTo(h,d),t.lineTo(u,p),t.strokeStyle=v,t.lineWidth=m,t.stroke()}function a(h){function d(f,b,T,y,C){let E=y,R=E*(h?r(.058,.136):r(.12,.305)),X=n(),w=r(.69,1.27)*C,S=X<.027,[I,G,$]=S?[155,110,45]:h?X>.58?[152,163,119]:[89,107,66]:[79+X*36,97+X*22,45+X*9];t.save(),t.translate(f,b),t.rotate(T);let Q=r(-.9,.9)*R;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-R,E*.25,Q-R*1.2,E*.63,Q,E),t.bezierCurveTo(R+Q,E*.71,1.23*R,E*.27,0,0),t.fillStyle=s(I,G,$,w),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-R,E*.25,Q-R*1.2,E*.63,Q,E),t.lineTo(Q*.55,E*.51),t.fillStyle=s(I,G,$,w*r(.65,1.49)),t.fill(),o(0,0,Q,E*.88,.72,"#efe2a257"),t.restore()}let u=h?15:12,p=r(-36,36),m=394,v=255,g=508;for(let f=1;f<=u;f++){let b=f/u,T=255+b*p+r(-14,14),y=502-m*b;o(v,g,T,y,(1-b)*6+1.7,"#5d4a2b");let C=f%2?1:-1,E=C*r(115,190)*(1-.38*b*b),R=-r(65,174)*(1-.49*b),X=h?10:8,w=T,S=y;for(let I=1;I<=X;I++){let G=I/X,$=T+E*G+r(-5,5),Q=y+R*G+li(G*ac)*r(1,24);o(w,S,$,Q,3.3-2.4*G,"#6a592c");let se=I%2?1:-1,N=r(10,41)*C,ue=se*r(18,55);o($,Q,$+N,Q+ue,1.38,"#716132");for(let te=1;te<=4;te++){let be=$+N*te*.25,Ee=Q+ue*te*.25,Z=r(20,49),le=te===4?Math.atan2(-N,ue):Math.atan2(-N,ue)+(te%2?1:-1)*r(.43,1.85);d(be,Ee,le,Z,.73+G*.12+b*.21)}d($,Q,-C*r(1.3,3.4),r(19,44),.85+b*.18),w=$,S=Q}v=T,g=y}}function c(){let h=260,d=505;for(let u=1;u<=22;u++){let p=u/22,m=246+li(u*.33)*10+r(-6,6),v=505-429*p;o(h,d,m,v,7-5*p,"#473d28");let g=u%2?1:-1,f=g*r(98,191)*(1-.7*p*p),b=-r(114,210)*(1-.77*p*p),T=r(.68,1.1);o(m,v,m+f,v+b,4,"#495125");for(let y=0;y<17;y+=i?2:1){let C=m+f*y/16,E=v+b*y/16,R=g*r(.11,1.65),X=r(38,85)*(1-.41*p),w=C+X*li(R),S=E-X*Ds(R),I=T*r(.65,1.36);o(C,E,w,S,3.9,s(55,74,37,I));for(let G=0;G<21;G+=i?2:1){let $=C+(w-C)*G/21,Q=E+(S-E)*G/21,se=R+(G%2?1:-1)*r(.29,1.25),N=r(6,21)*(1-.58*G/21);o($,Q,$+N*li(se),Q-N*Ds(se),r(i?2.4:1.4,i?7:4.6),s(65+15*p,83+14*p,41+6*p,I*r(.63,1.51)))}}h=m,d=v}}for(let h=0;h<6;h++)t.save(),t.translate(h%3*512,Math.floor(h/3)*512),t.beginPath(),t.rect(1,1,510,510),t.clip(),t.translate(25,33),t.scale(.9,.94),h%3===2?c():a(h%3===1),t.restore();let l=new ri(e);return l.colorSpace=Pt,l.anisotropy=i?1:2,l}function O0(i,e,[t,n,r,s,o,a],c,l){let h=o==="oak",d=o==="cypress",u=!h&&!d,p=lu(Math.imul(+a||c+461,2654435769)>>>0),m=(S,I)=>S+p()*(I-S),v=Ps(t,n,r),g=Ps(0,1,0),f=(d?.016:u?.055:.039)*s*m(.79,1.13),b=m(.78,1.16),T=m(.9,1.16);function y(S,I,G){return xn(S,I*s,G*s).add(v)}function C(S,I,G,$,Q,se=!1,N=!1){l&&($=Or(3,Math.round($*.66)),Q=Or(2,Math.round(Q*.61)));let ue=new Vi(S),te=ue.getTangent(0),be=Ps(.4,.23,.9).cross(te).normalize(),Ee=S[0],Z=m(0,6),le=I>.13?Or(1,Math.round(I*Is)):1,ce=0;for(let Me=0;Me<=Q;Me++){let D=Me/Q,L=ue.getPoint(D);te=ue.getTangent(D);let k=te.clone().cross(be).normalize();be=k.clone().cross(te).normalize(),ce+=Ee.distanceTo(L),Ee=L;let K=(I+(G-I)*D)*(1+li(D*17+Z)*.05);!N&&!se&&Me===Q&&(K*=.56),N&&(K*=Rs(1,.14+D*2.8)),se&&!d&&(K*=(1+.5*D*D*D)*(1-.89*Math.pow(D,17)));let de=se?1+.49*Math.pow(1-D,7):1,O=(.55+Rs(1,Or(0,(L.y-n)/s)*5)*.32)*Rs(1,.44+Or(0,L.y-n)*3)*b;for(let Y=0;Y<=$;Y++){let M=Y/$*Is+Z+D*(se?.63:.15),he=1+(li(5*M+D*.53)*.1+Ds(3*M-D*1.31)*.07+li(7*M)*.04)*(u?1.3:1),J=be.clone().multiplyScalar(Ds(M)).addScaledVector(k,li(M)),ie=L.clone().addScaledVector(J,K*de*he),fe=O*he*m(.91,1.07);N&&(fe*=.85);let B=i.point(ie,J,Y/$*le,Z+ce*.5,[fe*T,fe,fe*(u?1.14:1.02)]);Me&&Y&&i.tri(B-$-2,B-$-1,B-1,B-1,B-$-1,B)}}}function E(S,I,G,$,Q,se){let N=I.clone().normalize(),ue=N.clone().cross(g);ue.lengthSq()<.001&&ue.set(1,0,0),ue.normalize().applyAxisAngle(N,Q);let te=S.clone().sub(v);te.y-=s*(d?.4:u?.45:.56),d&&(te.y*=.14),te.normalize().addScaledVector(N,.39).addScaledVector(g,.34).normalize();let be=h?0:u?1:2,Ee=p()>.5?1:0,Z=m(.67,1.29)*b*se,le=p()>.5?1:-1,ce=m(-.32,.32),Me;for(let D=0;D<=1;D++){let L=S.clone().addScaledVector(N,$*(D-.035)),k=(D?.99:.59)*Z;for(let K=0;K<2;K++){let de=K-.5,ae=L.clone().addScaledVector(ue,de*G).addScaledVector(N,de*ce*$*D),O=te.clone().addScaledVector(ue,de*.84).addScaledVector(N,(D-.5)*.43).normalize(),Y=e.point(ae,O,(be+.5+.99*de*le)/3,(Ee+D*.986+.007)/2,[k*T,k,k*(u?1.04:1)]);!D&&!K&&(Me=Y)}}e.tri(Me,Me+1,Me+2,Me+2,Me+1,Me+3)}let R=p()*Is,X=y(R,0,-.04),w=y(R,m(.01,.051),u?.26:.328);if(d){let S=m(.072,.128)*s,I=y(R,.028,1);C([X,y(R,.008,.52),I],f,.004,9,10,!0);let G=l?92:168;for(let $=0;$<G;$++){let Q=R+2.39996*$+p()*.34,se=($+p())/G,N=.065+.805*se,ue=v.clone().lerp(I,N),te=S*m(.79,1.13)*Math.pow(1-se*se,.53)*Rs(1,.74+se*2.5),be=xn(Q,te*.67,s*.058).add(ue),Ee=xn(Q,te*.79,s*.115).add(ue);$%(l?4:2)===0&&C([ue,be,Ee],.0035*s,4e-4*s,4,2);for(let Z=0;Z<4;Z++){let le=ue.clone().lerp(be,Z*.24),ce=xn(Q+m(-.85,.85),m(.27,.72)*te,m(.095,.186)*s);E(le,ce,m(.72,1.5)*te*(l?1.14:1),ce.length(),m(-1.4,1.4),.76+.34*se)}}return}C([X,y(R+.4,.012,.046),y(R-.4,.021,.112),w,w.clone().add(xn(R,.003*s,.037*s))],f,f*.54,18,12,!0);for(let S=0;S<7;S++){let I=R+Is*S/7+m(-.25,.25);C([y(R-.4,.021,.112),y(R+.4,.012,.056).add(xn(I,.019*s)),y(I+.14,.054,.01),y(I+.17,m(.102,.147),-.017)],f*.84,.008,7,8,!1,!0)}for(let S=0;S<6;S++){let I=R+2.39996*S+m(-.25,.25),G=S===5,$=G?.04:m(.14,.215)*(u?1.25:1),Q=G?.68:u?m(.415,.585):m(.5,.64),se=y(I,$,Q),N=w.clone().lerp(se,.32).add(xn(I+.11,$*.24*s,m(-.046,.055)*s)),ue=N.clone().lerp(se,.58).add(xn(I+m(-1.6,1.6),.04*s,m(-.055,.04)*s));C([w.clone().add(Ps(0,(S-3)*s*.005,0)),N,ue,se],f*m(.39,.59),f*.11,9,8);let te=p()*Is;for(let be=0;be<4;be++){let Ee=G?I+be*ac*.5:I+(be-1.5)*.87+m(-.17,.17),Z=[N,ue,ue,se][be],le=G?.082:m(.069,.185),ce=G?.12:m(.057,.187),Me=Z.clone().lerp(se,.41).add(xn(Ee,s*ce,s*le)),D=Z.clone().lerp(Me,.55).add(xn(Ee+m(-1.6,1.6),.038*s,m(-.032,.039)*s));C([Z,D,Me],f*.213,f*.047,6,4);for(let L=0;L<4;L++){let k=Ee+(L-1.5)*1.27+te*.15,K=L===0?D:Me,de=K.clone().add(xn(k,m(.048,.122)*s,m(-.025,.088)*s)),ae=K.clone().lerp(de,.54).add(xn(k+.3,.018*s,m(-.025,.02)*s));C([K,ae,de],f*.067,f*.012,4,3);let O=Rs(1,Or(0,(de.y-n)/s));for(let Y=0;Y<(l?4:6);Y++){let M=s*(l?1.12:1)*(u?m(.116,.196):m(.109,.188)),he=ae.clone().lerp(de,Y*(l?.33:.2)),J=xn(k+2.39996*Y,.88,m(-.5,1.31));O<.55&&(J.y-=.28),E(he,J,M,M*m(.81,1.12),m(-1.47,1.47),.54+.69*O)}}}}}function cu(i,e,t,n=!1){if(!t.length)return()=>{};let r=au(),s=au();t.forEach((u,p)=>O0(r,s,u,p,n));let o=e("treeBark.jpg");o.wrapS=o.wrapT=wn,o.anisotropy=n?1:4;let a=new dt(r.geometry(),n?new At({map:o,vertexColors:!0}):new Ft({map:o,bumpMap:o,bumpScale:.038,roughness:.93,vertexColors:!0}));a.castShadow=a.receiveShadow=!0,a.name="Ulivi, querce e cipressi",i.add(a);let c=new At({map:B0(n),side:gt,alphaTest:.27,vertexColors:!0}),l={value:0};function h(u){u.uniforms.uBreeze=l,u.vertexShader=`uniform float uBreeze;
`+u.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float soft=fract(uv.y*2.0);
      float wave=position.x*0.81+position.z*0.69;
      float turn=sin(wave-uBreeze*1.37)*0.025 + sin(position.y*4.2+uBreeze*1.8+wave*2.1)*0.009;
      transformed += soft * vec3(turn, 0.008*cos(position.z*5.0+uBreeze*2.3),turn*0.58);
    `)}c.onBeforeCompile=u=>{if(h(u),n){u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
     `)};let d=new dt(s.geometry(),c);return d.castShadow=d.receiveShadow=!0,d.name="Chiome",d.customDepthMaterial=new xi({map:c.map,depthPacking:Dr,alphaTest:c.alphaTest,side:gt}),d.customDepthMaterial.onBeforeCompile=h,i.add(d),u=>{l.value=u}}function hu(i,e,t,n,r,s=!1){let o=j,a=new o(0,1,0),{sin:c,cos:l,PI:h}=Math,d=2*h,u=724516,p=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296,m=(D,L)=>D+(L-D)*p(),v=()=>p()>.5?1:-1,g=D=>Math.max(0,Math.min(1,D)),f=new pn;f.name="La siepe",f.position.set(t,n,r),i.add(f);let b={value:0};function T(D){D.uniforms.htime=b,D.vertexShader=`uniform float htime;
`+D.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float canopy = smoothstep(.08,1.9,position.y);
  float gust = sin(htime*1.87+1.82*position.x+.6*position.z)+sin(.91*htime+.5*position.x);
  float flutter = sin(28.*position.z+10.*position.y+5.2*htime+2.*position.x);
  transformed.x+=canopy*(.009*gust+.0014*flutter);
  transformed.y+=canopy*(.0032*gust+.0018*flutter);
  transformed.z+=canopy*(.0048*gust+.0011*flutter);
  `)}function y(){let D=document.createElement("canvas"),L=1024;D.width=D.height=s?512:L;let k=D.getContext("2d");s&&k.scale(.5,.5);let K=(O,Y,M,he,J,ie)=>{k.lineWidth=J,k.strokeStyle=ie,k.beginPath(),k.moveTo(O,Y),k.lineTo(M,he),k.stroke()};function de(O,Y,M,he,J){k.save(),k.translate(O,Y),k.rotate(he),k.scale(M/100,M/100),k.shadowBlur=s?0:7,k.shadowOffsetY=5,k.shadowColor="rgba(5,6,0,.6)",k.beginPath(),k.moveTo(0,0);let ie=U=>"hsl("+J+","+m(27,53)+"%,"+U+"%)",fe=m(25,41),B=m(20,38)*(.65+.35*g(Y/L)),P=k.createLinearGradient(-fe,0,fe,0);P.addColorStop(0,ie(B*.8)),P.addColorStop(.48,ie(B*1.15)),P.addColorStop(.52,ie(B*.68)),P.addColorStop(1,ie(B*.9));for(let U of[1,-1])for(let H=0;H<=30;H++){let z=U>0?H/30:1-H/30;k.lineTo(Math.pow(Math.max(0,c(z*h)),.75)*fe*(1.26-.6*z)*U*(H%2?.95:1),z*100)}if(k.closePath(),k.fillStyle=P,k.fill(),k.shadowBlur=0,k.shadowColor="transparent",K(0,-4,0,96,1.5,"rgba(235,219,102,.44)"),!s)for(let U=0;U<4;U++)for(let H of[-1,1])K(0,12+15*U,fe*H*(.78-U*.095),32+15*U,1,"rgba(222,218,136,.26)");k.restore()}for(let O=0;O<44;O++){let Y=m(100,L-100),M=m(100,L-100),he=m(0,d),J=m(95,235),ie=m(62,97),fe=Math.min(Y,L-Y),B=Math.min(M,L-M);J=Math.min(J,Math.min(fe,B)*.82),K(Y,M,Y+l(he)*J,M+c(he)*J,m(2,6),"#594831");for(let P=0;P<6;P++){let U=P/6,H=Y+l(he)*U*J,z=M+c(he)*U*J,x=Math.min(H,z,L-H,L-z)*.93;de(H,z,Math.min(x,m(66,158)),he-h/2+(P%2?1:-1)*m(.81,1.6),ie)}}let ae=new ri(D);return ae.colorSpace=Pt,ae}function C(){return{p:[],i:[],uv:[],c:[]}}let E=C(),R=C(),X=C(),w=C();function S(D,L,k,K=0,de=0){D.p.push(L.x,L.y,L.z),D.c.push(k.r,k.g,k.b),D.uv.push(K,de)}function I(D,L,k=!0){let K=new ct;for(let[O,Y,M]of[["position",D.p,3],["color",D.c,3],["uv",D.uv,2]])K.setAttribute(O,new $e(Y,M));K.setIndex(D.i),K.computeVertexNormals(),K.computeBoundingSphere();let de=new dt(K,L);de.castShadow=k,de.receiveShadow=!0;let ae=new xi({depthPacking:Dr,side:gt,map:L.map,alphaMap:L.alphaMap,alphaTest:L.alphaTest});ae.onBeforeCompile=T,L.onBeforeCompile=T,de.customDepthMaterial=ae,f.add(de)}let G=D=>1.655+.09*c(D*3.4)+.084*c(D*1.77+.36)+.038*l(D*6.55)-.56*Math.pow(g((Math.abs(D)-4.28)/.8),2),$=D=>.09*c(D*1.5-.1)+.033*c(D*5.6),Q=(D,L)=>(.395+.06*c(D*2.1+3.1*L)+.03*c(9*D))*(.75+.25*Math.sin(Math.PI*g(L/G(D)))),se=[[451,16,701,403],[209,419,484,823],[727,401,950,787],[761,132,905,361],[57,79,206,307],[17,603,256,950]];function N(D,L,k,K,de){D.i.push(L,k,K,K,de,L)}function ue(D,L,k,K,de,ae=3){let O=R.p.length/3,Y=L.clone().sub(D).normalize(),M=new o(0,0,1).cross(Y).normalize(),he=Y.clone().cross(M);for(let J=0;J<ae;J++){let ie=M.clone().multiplyScalar(l(d*J/ae)).addScaledVector(he,c(d*J/ae));S(R,D.clone().addScaledVector(ie,k),de),S(R,L.clone().addScaledVector(ie,K),de);let fe=O+2*J,B=O+2*((J+1)%ae);N(R,fe,B,B+1,fe+1)}}function te(D,L,k,K){let de=p()<.055?p()<.5?5:4:Math.floor(m(0,4)),[ae,O,Y,M]=se[de],he=E.p.length/3,J=L.clone().cross(a).normalize().applyAxisAngle(L,m(-.9,.9)),ie=J.clone().cross(L).normalize(),fe=k*(Y-ae)/(M-O)*m(.43,.59),B=m(.035,.205),P=m(-.035,.24),U=m(-.45,.45);for(let H=0;H<3;H++){let z=H*.5,x=J.clone().applyAxisAngle(L,z*U),_=D.clone().addScaledVector(L,k*z).addScaledVector(ie,k*B*c(h*z)).addScaledVector(a,-k*P*z*z);for(let F of[-1,1]){let V=de===1&&H===0?303:ae,ee=de===5&&H===2?152:de===3&&H===2?845:Y,q=F>0?ee:V,ye=_.clone().addScaledVector(x,fe*(2*(q-ae)/(Y-ae)-1));S(E,ye,K.clone().multiplyScalar(.65+.4*z),q/1024,1-(M+(O-M)*z)/1024)}if(H<2){let F=he+H*2;N(E,F,F+1,F+3,F+2)}}}function be(D,L,k){let K=X.p.length/3,de=s?4:7;for(let ae=0;ae<2;ae++)for(let O=0;O<de;O++){let Y=(O+.32*ae)*d/de;S(X,D.clone().add(new o(.88*l(Y)*L,(ae-.5)*L,.88*c(Y)*L)),k.clone().multiplyScalar(.72+ae*.43))}S(X,D.clone().addScaledVector(a,L),k),S(X,D.clone().addScaledVector(a,-L),k);for(let ae=0;ae<de;ae++){let O=K+ae,Y=K+(ae+1)%de;X.i.push(Y+de,O+de,K+2*de,O,Y,K+2*de+1),N(X,O,O+de,Y+de,Y)}}for(let D=0;D<(s?690:1140);D++){let L=m(-4.85,4.85),k=m(-.05,G(L)-.15),K=$(L)+Q(L,k)*m(-.58,.5),de=m(.39,.711)*(s?1.12:1),ae=m(-1.46,1.46),O=m(-.93,.93),Y=new o(l(ae),0,c(ae)),M=new o(-c(ae)*c(O),l(O),l(ae)*c(O)),he=w.p.length/3,J=new ke(.56,.57,.66).multiplyScalar(m(.54,1.31)*(.62+.52*g(k/G(L))));for(let[ie,fe]of[[0,0],[1,0],[1,1],[0,1]])S(w,new o(L,k,K).addScaledVector(Y,(ie-.5)*de).addScaledVector(M,(fe-.5)*de),J,ie,fe);N(w,he,he+1,he+2,he+3)}let Ee=s?47:82,Z=s?9:16;for(let D=0;D<Ee;D++){let L=-4.87+9.74*(D+p())/Ee,k=m(-.28,.28),K=G(L)*m(.8,1.05),de=new o(L+k,-.24,$(L)+m(-.14,.14)),ae=m(0,d),O=new ke(6244652).multiplyScalar(m(.52,1.08));for(let Y=1;Y<=9;Y++){let M=Y/9,he=L+k*(1-M)+.078*c(M*6+ae)+m(-.042,.042),J=K*M,ie=new o(he,J,$(he)+.096*l(ae+M*4));if(ue(de,ie,.005+.021*(1-M+.12),.005+.021*(1-M),O,s?3:5),de=ie,Y===1&&p()<.63)continue;let fe=Y%2===0?D%5===0?-1:1:D%3===0?1:v(),B=m(-.21,.21),P=M>.875,U=Q(he,J)*m(.91,1.48),H=ie.clone().add(new o(B,P?m(.08,.31):m(-.21,.28),fe*U)),z=p()<.2,x=m(.78,1.08),_=m(.75,1.33),F=ie.clone().lerp(H,.55).add(new o(m(-.065,.065),m(.03,.14),0));ue(ie,F,.006,.0034,O),ue(F,H,.0035,.0017,O);let V=p()<.045;for(let ee=0;ee<Z;ee++){let q=(ee+p())/Z,ye=q<.3?ie.clone().lerp(F,.46+1.8*q):F.clone().lerp(H,(q-.3)/.7),Te=new o((ee%2?1:-1)*m(.35,1.25),m(-.96,1.22)-.21*q,fe*m(-.4,1.12)).normalize(),Ae=new ke((z?1.25:.79)*_,1.02,z?.88:1.24).multiplyScalar(x*m(.73,1.48)*(.42+.58*q)*(.61+.39*g(J/G(he))));V&&Ae.multiply(new ke(1.35,.69,.57)),te(ye,Te,m(.082,.15)*(1-.17*q)*(s?1.22:1),Ae)}if(p()<.079){let ee=H.clone().add(new o(.027,-.082,fe*.036));ue(H,ee,.0022,.0011,O);for(let q=0;q<6;q++){let ye=ee.clone().add(new o(.013*c(2.15*q),.007*q,.014*l(2.15*q)));be(ye,m(.0095,.014),new ke(p()<.28?9907233:p()<.33?6166326:2433078))}}}}I(w,new At({map:y(),vertexColors:!0,alphaTest:.43,side:gt})),I(R,new At({vertexColors:!0})),I(X,s?new At({vertexColors:!0}):new Ft({vertexColors:!0,roughness:.34}),!s);let le=e("hedgeA.jpg"),ce=s?null:e("hedgeN.jpg");le.colorSpace=Kt,ce&&(ce.colorSpace=Kt);let Me=new At({vertexColors:!0,map:e("hedgeD.jpg"),alphaMap:le,normalMap:ce,normalScale:new Je(.58,.58),alphaTest:.5,side:gt});return I(E,Me),Me.onBeforeCompile=D=>{T(D),D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`
   float sunThrough=clamp(dot(normal,mat3(viewMatrix)*normalize(vec3(-.78,-.52,.55))),0.,1.);
   outgoingLight+=diffuseColor.rgb*vec3(.58,.48,.15)*sunThrough*(.4+.6*sunThrough)*smoothstep(0.0,1.0,vColor.g-.15);
   #include <opaque_fragment>`)},D=>{b.value=D}}var Ls=new j;function In(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ls.copy(e),Ls[n]=0,Ls.normalize();let l=.5*o/(o+a),h=1-Ls.angleTo(i)/c;return Math.sign(Ls[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Na=class i extends Gt{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new j,l=new j,h=new j(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,v=new j,g=.5/o;for(let f=0,b=0;f<d.length;f+=3,b+=2)switch(c.fromArray(d,f),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[f+0]=h.x*Math.sign(c.x)+l.x*s,d[f+1]=h.y*Math.sign(c.y)+l.y*s,d[f+2]=h.z*Math.sign(c.z)+l.z*s,u[f+0]=l.x,u[f+1]=l.y,u[f+2]=l.z,Math.floor(f/m)){case 0:v.set(1,0,0),p[b+0]=In(v,l,"z","y",s,n),p[b+1]=1-In(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),p[b+0]=1-In(v,l,"z","y",s,n),p[b+1]=1-In(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),p[b+0]=1-In(v,l,"x","z",s,e),p[b+1]=In(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),p[b+0]=1-In(v,l,"x","z",s,e),p[b+1]=1-In(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),p[b+0]=1-In(v,l,"x","y",s,e),p[b+1]=1-In(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),p[b+0]=In(v,l,"x","y",s,e),p[b+1]=1-In(v,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function uu(i,e,t=!1){let n=Math.PI,r=n/2,s=[-1,1],o=j,a=$e,c=1819;function l(){return c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296}let h=new ft,d=new Map;function u(B,P,U){h.makeRotationY(U).setPosition(B,0,P)}function p(B,P=!1){let U=e("town"+B+(P?"N":"")+".webp");return U.wrapS=U.wrapT=wn,U.anisotropy=t?1:8,P&&(U.colorSpace=Kt),U.needsUpdate=!0,U}function m(B,P,U=0,H={}){let z={vertexColors:!0,roughness:.89,...H};B&&(z.map=p(B)),U&&!t&&(z.normalMap=p(B,!0),z.normalScale=new Je(U,U));let x=t?new At({vertexColors:!0,map:z.map||null,emissive:z.emissive||0}):new Ft(z);return x.unit=P,d.set(x,[]),x}let v=m("Brick",2.02,.83),g=m("Stucco",3.5,.65),f=m("Stone",1.8,.54),b=m("Wood",1.61,.51),T=m("Base",2.7),y=m("Louvre",1.22),C=m("Roof",2.45),E=m(null,0,0,{metalness:.28,roughness:.49}),R=m(null,0,0,{metalness:.45,roughness:.35}),X=m(null,0,0,{roughness:.12,metalness:.08}),w=m(null,0,0,{roughness:.31,emissive:4335636}),S=m(null,0),I=2827296,G=2170652,$=16773078,Q=14396517;X.onBeforeCompile=B=>{B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 dire=reflect(-normalize(vViewPosition),normal);
  float up=(vec4(dire,0.)*viewMatrix).y;
  float shine=smoothstep(-.6,.6,up);
  outgoingLight+=vec3(.115,.156,.18)*shine*(.14+.6*pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.));
  #include <opaque_fragment>`)};function se(B,P,U,H,z,x,_=0,F=0,V=0,ee=0,q=!1){if(!P.index){let we=[];for(let W=0;W<P.attributes.position.count;W++)we.push(W);P.setIndex(we)}let ye=P.attributes.position,Te=P.attributes.uv,Ae=P.attributes.normal,Re=new ke(U),Se=new Float32Array(ye.count*3),Ie=B===T?0:l(),Ne=B===T?0:l(),Pe=B.unit,ne=B===g||B===v||B===T;for(let we=0;we<ye.count;we++){let W=ye.getX(we),me=ye.getY(we),ve=ye.getZ(we),Ce=me+z;if(Pe&&!q){let ge=Math.abs(Ae.getX(we)),De=Math.abs(Ae.getY(we)),Fe=Math.abs(Ae.getZ(we)),We=ge>De&&ge>Fe?ve+x:W+H,ht=De>ge&&De>Fe?ve+x:Ce;Te.setXY(we,We/Pe+(ne?0:Ie),ht/Pe+(ne?0:Ne))}let xe=(ee?.31+.69*Math.min(1,Math.max(0,Ce/ee)):1)*(Ae.getY(we)<-.5?.65:1);Se[3*we]=Re.r*xe,Se[3*we+1]=Re.g*xe,Se[3*we+2]=Re.b*xe}P.setAttribute("color",new Ut(Se,3)),P.clearGroups(),(_||F||V)&&P.applyMatrix4(new ft().makeRotationFromEuler(new Jt(_,F,V,"YXZ"))),P.translate(H,z,x),P.applyMatrix4(h),d.get(B).push(P)}function N(B,P,U,H,z,x,_,F,V=0,ee=0,q=0,ye=0,Te=0){let Ae=!t&&V>=.008&&H<3.5&&B!==b?new Na(x,_,F,1,V):new Gt(x,_,F,1,Te?Math.max(2,Math.ceil(_*3)):1,1);se(B,Ae,P,U,H,z,ye,q,ee,Te)}function ue(B,P,U,H,z,x,_,F,V=0,ee=0,q=12){se(B,new Bn(x,_,F,t?Math.max(4,Math.round(q*.62)):q),P,U,H,z,V,0,ee)}function te(B,P,U,H,z,x=.009,_=0,F=E){se(F,new ps(z,x,t?3:5,t?10:14),B,P,U,H,0,_)}function be(B,P,U,H,z,x){se(B,t?new On(x,0):new Gi(x,6,4),P,U,H,z)}function Ee(B,P,U,H,z,x,_,F,V,ee,q=0){let ye=[],Te=[],Ae=[],Re=(xe,ge,De,Fe)=>[U+xe*Math.cos(ge),Fe||H+xe*Math.sin(ge),z+De*ee/2];function Se(xe,ge,De,Fe,je){let We=ye.length/3;for(let ht of[xe,ge,De,Fe])ye.push(...ht),Te.push((je===0?ht[0]:ht[2])/(B.unit||1),(je===1?x*Math.atan2(ht[1]-H,ht[0]-U):ht[1])/(B.unit||1));Ae.push(We,We+1,We+2,We,We+2,We+3)}let Ie=Re(x,F,1),Ne=Re(_,F,1,q),Pe=Re(_,V,1,q),ne=Re(x,V,1),we=Re(x,F,-1),W=Re(_,F,-1,q),me=Re(_,V,-1,q),ve=Re(x,V,-1);Se(Ie,Ne,Pe,ne,0),Se(we,ve,me,W,0),Se(Ie,ne,ve,we,1),Se(Ne,W,me,Pe,1),q||(Se(Ie,we,W,Ne,2),Se(ne,Pe,me,ve,2));let Ce=new ct;Ce.setAttribute("position",new a(ye,3)),Ce.setAttribute("uv",new a(Te,2)),Ce.setIndex(Ae),Ce.computeVertexNormals(),se(B,Ce,P,0,0,0,0,0,0,0,!0)}function Z(B,P,U){N(E,I,B,P+.26,U+.03,.11,.47,.08,.015),N(E,G,B,P+.44,U+.29,.038,.04,.59),te(I,B,P+.298,U+.21,.126,.014,r),te(I,B,P+.37,U+.51,.06,.012,r);let H=U+.51;ue(E,I,B,P+.24,H,.04,.21,.155,0,0,4),ue(w,16178082,B,P,H,.166,.115,.34,0,0,4);for(let[z,x]of[[-1,0],[1,0],[0,-1],[0,1]])N(E,I,B+.141*z,P,H+.141*x,.021,.36,.021,0,-z*.15,0,x*.15);ue(E,G,B,P-.2,H,.14,.055,.08,0,0,4),be(R,I,B,P-.261,H,.04)}function le(){u(0,-9,0);let B=2.5,P=2.12,U=5.33,H=41;for(let z=0;z<H;z++){let x=n*z/H,_=n*(z+1)/H;Ee(v,16777215,0,P,0,B,B,x,_,1.06,U);let F=z===20,V=F?.51:.35;Ee(f,F?16774367:new ke(15390133).multiplyScalar(.85+l()*.31),0,P,0,F?B-.105:B-.036,B+V,x+.001,_-.001,1.22+l()*.022+(F?.12:0))}for(let z of s){let x=z===1?4.85:3.65,_=x-B;N(v,16777215,z*(B+_/2),(U-.08)/2,0,_,U+.08,1.06,0,0,0,0,.77);for(let F=0;F<8;F++)N(f,new ke($).multiplyScalar(.76+l()*.3),z*(B+.153),.132+F*.259,0,.38,.258,1.221+l()*.01,.011);for(let[F,V,ee,q]of[[.09,.56,1.4,.22],[.25,.46,1.31,.1],[1.925,.456,1.28,.076],[2.025,.565,1.39,.14],[2.116,.6,1.43,.048]])N(f,$,z*(B+.16),F,0,V,q,ee,.009)}for(let[z,x,_]of[[5.25,1.17,.076],[5.345,1.3,.12],[5.45,1.43,.12]])N(f,15259065,.6,z,0,8.65,_,x,.016);for(let z=0;z<49;z++)N(f,15698527,-3.62+z*.176,5.56,0,.175,.136,1.57,.024,0,0,(l()-.5)*.028);for(let z of s)Z(z*3.155,2.76,.535),te(G,0,4.756,z*.715,.07,.014)}function ce(B,P,U,H){let z=H,x=l(),_=x>.6?12214330:9586217;ue(f,15895642,B,P+.42*z,U,.41*z,.257*z,.84*z,0,0,20),ue(f,16758134,B,P+.82*z,U,.46*z,.454*z,.195*z,0,0,20),ue(S,G,B,P+.92*z,U,.404*z,.402*z,.012*z),ue(f,14914679,B,P+.065*z,U,.28*z,.291*z,.094*z);for(let F=0;F<(t?20:39);F++){let V=F*2.399,ee=.08+l()*.51,q=-.13+l()*.61,ye=Math.cos(V),Te=Math.sin(V),Ae=B+ye*ee*z,Re=U+Te*ee*z,Se=P+z*(.98+q),Ie=new On(1);if(Ie.scale(.144*z,.036*z,.286*z),se(S,Ie,[6121769,2636825,7767098,4214045][F%4],Ae,Se,Re,-.54+q*.52,r-V,l()*1.45),F<39){let Ne=new o(B,P+.9*z,U),Pe=new o(Ae,Se,Re),ne=Ne.clone().lerp(Pe,.5),we=new Bn(.009*z,.018*z,Pe.distanceTo(Ne),3,1,!0);we.applyQuaternion(new En().setFromUnitVectors(new o(0,1,0),Pe.clone().sub(Ne).normalize())),se(S,we,4740387,ne.x,ne.y,ne.z)}}for(let F=0;F<7;F++){let V=F*2.4,ee=.1+l()*.34,q=B+Math.cos(V)*ee*z,ye=U+Math.sin(V)*ee*z,Te=P+z*(1.23+l()*.43);ue(S,4280613,q,(Te+P+.877*z)/2,ye,.008*z,.01*z,Te-P-.877*z,0,0,4);for(let Ae=0;Ae<(t?7:14);Ae++){let Re=Ae*2.4,Se=new On(1);Se.scale(.062*z,.021*z,.049*z),se(S,Se,[10688787,14496803,8984085,16273986][Ae%4],q+z*.063*Math.cos(Re),Te+.007*z*Ae,ye+z*.063*Math.sin(Re),-.52+l(),Re,l()*1.58)}}}function Me(B,P,U){let x=U===0?10649433:U===1?7618339:7837338;N(E,G,B,2.28/2,.016,2*P+.159,2.28,.043);for(let _=0;_<21;_++){let F=_*n/21,V=(_+1)*n/21;Ee(X,2630173,B,2.28,.043,.001,P+.016,F,V,.039),Ee(f,_===10?16771795:new ke(15654599).multiplyScalar(.82+l()*.26),B,2.28,.058,_===10?P-.052:P,P+(_===10?.289:.196),F+.002,V-.002,_===10?.284:.194)}for(let _=1;_<8;_++){let F=_*n/8;N(E,5195064,B+Math.cos(F)*P*.5,2.28+Math.sin(F)*P*.5,.092,P,.025,.034,0,F)}for(let _ of s){let F=B+_*P*.5;N(b,x,F,2.28*.5,.058,P-.023,2.28-.04,.055);for(let V=0;V<3;V++){let ee=.414+.716*V;N(b,x,F,ee,.092,P-.19,.585,.051,.016);for(let q of s)N(b,13807754,F+q*(P*.5-.121),ee,.123,.024,.524,.021),N(b,10053959,F,ee+q*.26,.123,P-.223,.026,.021);for(let q of s)be(R,Q,F+_*.39*P,ee+q*.245,.105,.015)}N(b,x,F+.45*_*P,1.13,.096,.071,2.22,.052),N(b,x,F-.45*_*P,1.13,.096,.067,2.22,.052),be(R,Q,B+_*.17,1.26,.147,.041),te(Q,B+_*.17,1.2,.153,.064,.011,0,R);for(let V=0;V<8;V++)N(f,new ke(15654599).multiplyScalar(.81+l()*.33),B+_*(P+.102),2.28*(V+.5)/8,.063,.224,2.28/8-.003,.203,.007);N(f,$,B+_*(P+.104),2.28-.04,.085,.316,.107,.282,.008)}N(E,4667952,B,2.28-.035,.094,2*P+.071,.098,.122),N(f,$,B,.057,.206,2*P+.45,.13,.47,.018),N(f,12036757,B,.019,.49,2*P+.58,.061,.24,.009)}function D(B,P,U){N(f,11969936,B,P-.107,.42,U,.185,1.004,.015),N(f,$,B,P-.031,.437,U+.073,.061,1.04,.009);for(let z of s){let x=B+z*(U/2-.18);N(f,14667700,x,P-.315,.301,.175,.259,.75,.018),N(f,13809554,x,P-.468,.16,.194,.19,.41,.02),te(G,x,P-.411,.483,.196,.022,r)}for(let z of[.093,.785,.89]){N(E,G,B,P+z,.886,U-.14,.032,.032);for(let x of s)N(E,G,B+x*(U/2-.08),P+z,.443,.032,.032,.919)}let H=Math.round((U-.16)/.135);for(let z=0;z<=H;z++){let x=B+(z/H-.5)*(U-.16);ue(E,G,x,P+.427,.886,.013,.013,.873,0,0,6),!t&&z%2===0&&(be(E,I,x,P+.53,.886,.037),z<H&&te(I,x+.065,P+.317,.886,.059,.008))}for(let z of s)for(let x=1;x<7;x++)N(E,G,B+z*(U/2-.08),P+.449,.886-x*.131,.021,.866,.021);for(let z of s)be(R,Q,B+z*(U*.5-.08),P+.927,.886,.044)}function L(B,P,U,H,z,x,_=!1){let F=z===0,V=z===2,ee=U*.5,q=P+H*.5;N(E,1446934,B,q,.007,U+.034,H+.038,.039),N(X,[3226428,3552044,2170137,3487544][Math.floor(4*l())],B,q,.031,U-.117,H-.12,.038);for(let ye of s)N(f,15128771,B+ye*(ee+.046),q,.054,.13,H+.098,.197,.006),N(b,12165514,B+ye*(ee-.063),q,.069,.095,H,.075),N(b,10519399,B,q+ye*(H/2-.042),.07,U,.067,.07);N(b,12624254,B,q,.079,.061,H,.062);for(let ye=1;ye<(V?5:3);ye++)N(b,12231815,B,P+H*ye/(V?5:3),.071,U,.031,.044);if(N(f,$,B,P+H+.066,.099,U+.356,.164,.254,.01),N(f,15324860,B,P+H+.168,.121,U+.457,.076,.31,.005),N(f,16181198,B,P-.066,.115,U+.419,.134,.418,.012),F){for(let ye=1;ye<8;ye++)ue(E,I,B+(ye-4)*U/8,q,.124,.013,.013,H,0,0,6);for(let ye of s)N(E,G,B,q+ye*H*.29,.135,U,.034,.037)}else{let ye=l()<.19&&!V;for(let Te of s){let Ae=B+Te*(ye?ee*.5:1.5*ee+.075),Re=ye?.139:.188,Se=new ke(x).multiplyScalar(.74+l()*.3);N(y,Se,Ae,q,Re,ee-.01,H,.06);for(let Ne of s)N(y,x,Ae+Ne*(ee/2-.04),q,Re+.04,.073,H,.045),N(y,x,Ae,q+Ne*(H/2-.044),Re+.04,ee,.086,.044),N(E,G,Ae+(ye?1:-1)*Te*ee*.33,q+Ne*H*.399,Re+.056,.148,.033,.049);N(y,x,Ae,q,Re+.041,ee-.04,.062,.042);let Ie=Math.round(H/.081);if(!t)for(let Ne=2;Ne<Ie-1;Ne++)N(y,Se,Ae,P+Ne*H/Ie,Re+.045,ee-.131,.061,.038,0,0,0,.41)}}V&&D(B,P,1.993),_&&ce(B-.21,P+.008,V?.61:.203,V?.358:.241)}function k(B,P,U,H){let z=(B+P)/2,x=P-B;for(let[V,ee,q]of[[-.52,.132,.101],[-.36,.221,.223],[-.247,.293,.065],[-.179,.391,.117],[-.093,.522,.07]])N(f,13414027,z,U+V,ee*.38,x+.031,q,ee);for(let V=B+.15;V<P-.1;V+=.34)N(f,15848353,V,U-.36,.162,.154,.187,.22);let _=.308,F=Math.tan(_)*(H/4+.31);for(let V of s){let ee=t?6:12;for(let q=0;q<ee;q++){let ye=(q+.5)*H/ee,Te=(Math.min(ye,H-ye)+.46)*Math.tan(_);N(v,13346692,z+V*(x*.5-.128),U+Te*.5-.084,-ye,.244,Te+.148,H/ee+.006)}}if(N(C,16777215,z,U+F,-H/4+.316,x+.03,.108,(H/2+.68)/Math.cos(_),0,0,0,_),N(C,16046796,z,U+F,-3*H/4-.316,x+.03,.108,(H/2+.68)/Math.cos(_),0,0,0,-_),ue(S,10835762,z,U+2*F+.03,-H/2,.129,.129,x+.2,0,r),!t)for(let V=B+.074;V<P-.02;V+=.177){let ee=new Bn(.084,.076,.68,7,1,!0,r,n);se(S,ee,new ke(12348231).multiplyScalar(.71+l()*.33),V,U+.13,.406,r+_,0,0)}N(v,16773091,z+x*.31,U+1.31,-1.77,.681,2.05,.727);for(let V of s)N(v,16772831,z+x*.31,U+2.52,-1.77+V*.256,.58,.462,.152);N(f,16763803,z+x*.31,U+2.757,-1.77,.828,.162,.862,.02),N(C,13597011,z+x*.31,U+2.89,-1.77,.899,.139,.945,.011)}function K(B,P,U,H,z,x,_,F,V=6){let ee=P-B,q=(P+B)/2;N(H,z,q,U/2-.135,-V/2-.04,ee,U+.27,V+.066,0,0,0,0,1.79);let ye=[[F,1.27,(x===0?1.01:.86)+.195,1.27,.2],[F,2.425,1.027,.45,.12],[P-.174,U*.5,.068,U*.5,.24],[q,U-.36,ee/2,.199,.27]];for(let me=0;me<(U>9?2:1);me++)ye.push([q,3.713+me*3.248,ee/2,.105,.16]);let Te=x===1?.765:1.031;N(T,x===1?16573382:12891550,q,Te/2-.071,.003,ee-.007,Te+.142,.012,0,0,0,0,.678),N(f,12365465,q,Te,.021,ee,.072,.021);for(let me of s){let ve=q+me*(ee/2-.175),Ce=(U-.47)/19;for(let xe=0;xe<19;xe++){let ge=xe%2?.421:.315;N(f,new ke(x?16768705:15784128).multiplyScalar(.77+l()*.24),ve-(xe%2?me*.047:0),Ce*(xe+.5),.045,ge,Ce-.009,.125,.007)}}for(let me=0;me<(U>9?2:1);me++){let ve=3.713+me*3.248;N(f,15190948,q,ve,.059,ee,.176,.139),N(f,16772560,q,ve-.091,.079,ee,.056,.174);let Ce=ee>7.1?3:2,xe=ee/Ce;for(let ge=0;ge<Ce;ge++){let De=B+xe*(ge+.5),Fe=me===0&&ge===(F>=q?Ce-1:0);ye.push([De,ve+1.42,1.106,.993,.207],[De,ve+(Fe?.118:.65),Fe?1:.728,.08,Fe?.73:.29],[De,ve+2.54,.72,.107,.24]),L(De,ve+(Fe?.24:.752),Fe?1.106:1.005,Fe?2.257:1.617,Fe?2:1,_,Fe||l()<.19)}}Me(F,x===0?1.008:.858,x);let Ae=F-B>P-F?B+.481:F+1.273,Re=F-B>P-F?F-1.27:P-.477,Se=Re-Ae>4.5?2:1;for(let me=0;me<Se;me++){let ve=Ae+(Re-Ae)*(me+.5)/Se;ye.push([ve,1.94,.657,.828,.225],[ve,1.025,.709,.079,.32],[ve,2.819,.745,.107,.25]),L(ve,1.135,1.047,1.588,0,_,x===1)}let Ie=F<q?1:-1;Z(F+Ie*1.314,2.438,.173),x!==2&&ce(F+Ie*1.445,.005,.432,.473);let Ne=new Cn(ee,U,Math.ceil(ee*(t?2.5:5)),Math.ceil(U*(t?2.5:5))),Pe=Ne.attributes.position,ne=new Float32Array(Pe.count*3),we=new ke(z);for(let me=0;me<Pe.count;me++){let ve=Pe.getX(me)+q,Ce=Pe.getY(me)+U*.5,xe=1-.44*Math.exp(-Math.min(P-ve,ve-B)*1.7)-.19*Math.exp(-Ce*2.2);for(let ge=0;ge<ye.length;ge++){let[De,Fe,je,We,ht]=ye[ge],_t=Math.max(0,Math.abs(De-ve)-je),cn=Math.max(0,Math.abs(Fe-Ce)-We);_t>ht*2.2||cn>ht*3||(xe*=1-.52*Math.exp(-Math.sqrt(_t*_t+cn*cn)*1.92/ht))}xe*=.952+.045*Math.sin(ve*3.143+Ce*2.93)+.032*Math.sin(ve*22.29+Math.cos(Ce*.8)),xe*=1-.126*Math.cos(ve*1.55+Ce*.65)-.097*Math.cos(1.81*ve+.67),ne.set([we.r*xe,we.g*xe,we.b*xe],me*3),Ne.attributes.uv.setXY(me,ve/H.unit,Ce/H.unit)}Ne.setAttribute("color",new Ut(ne,3)),Ne.translate(q,U*.5,-.001).applyMatrix4(h),d.get(H).push(Ne),k(B,P,U,V);let W=P-.174;ue(E,5324075,W,U/2-.344,.202,.052,.068,U-.58),ue(E,3615266,W,.631,.202,.079,.082,1.296);for(let me=.23;me<U-.25;me+=1.74)ue(E,3616037,W,me,.202,.084,.086,.063)}u(-3.55,0,r),K(-9,-2.104,7.243,g,16564862,1,12705489,-6.983),K(-2.096,5.626,10.655,v,16773866,0,12165492,.017),K(5.631,12.148,7.574,g,16772302,2,10331317,7.317),u(3.55,0,-r),K(0,9,10.11,g,16766873,1,8949106,2.031),u(0,9,n),K(-3.55,3.55,10.568,v,15521209,0,9086115,-1.603),u(3.55,0,-r),N(v,16772309,-6,.21,-.212,12,.993,.424,0,0,0,0,.53),N(f,11640452,-6,.687,-.212,12,.062,.463);for(let B=0;B<27;B++)N(f,new ke(16179900).multiplyScalar(.84+l()*.21),-12*(B+.5)/27,.78,-.211,12/27-.006,.138,.531,.012,(l()-.5)*.022,0,(l()-.5)*.032);for(let B of[-.358,-4.36,-8.48,-11.749])N(v,15847854,B,.398,-.226,.485,1.081,.501,0,0,0,0,.367),N(f,15850423,B,.987,-.226,.595,.121,.603,.009);ce(-.386,1.049,-.205,.464),ce(-4.357,1.049,-.198,.448),le();function de(B,P,U,H,z,x,_){t&&(_=Math.ceil(_*.44));let F=[],V=[],ee=[],q=[],ye=[];for(let Re=0;Re<_;Re++){let Se=l(),Ie=B+Se*z,Ne=x*(.37+.63*l())*(.22+.78*Math.cos(Se*1.47)),Pe=Ie,ne=P,we=U;for(let W=0;W<Ne/.061;W++){let me=W*.062/Te(),ve=Pe+.046*(l()-.52)+.032*Math.sin(Se*2.16+me*4.1),Ce=ne-.057,xe=U+H*(-(P>4?Math.min(.229,(P-ne)*.541):0)+.025+.024*Math.sin(1.7+Re*4+W*.27)),ge=new o(Pe,ne,we),De=new o(ve,Ce,xe),Fe=ge.clone().lerp(De,.5),je=new Bn(.004,.007,De.distanceTo(ge)*1.3,3,1,!0);je.applyQuaternion(new En().setFromUnitVectors(new o(0,1,0),De.clone().sub(ge).normalize())),se(S,je,4666400,Fe.x,Fe.y,Fe.z),Pe=ve,ne=Ce,we=xe;for(let We=0;We<(t?2:4);We++){let ht=.037+l()*.064,_t=l()*5.9,cn=Pe+Math.cos(_t)*ht,vn=ne+Math.sin(_t)*ht,kn=we+H*l()*.071,yn=l()*1.3-.78,Qt=ye.length?F.length/3:0,Pn=new o(Math.cos(_t)*.52,Math.sin(yn),Math.cos(yn)*H).normalize(),Zn=new ke([4215330,5856547,3097881,5794087,4609831][Math.floor(l()*5)]).multiplyScalar(.34+l()*.73),Vn=0;for(let[xt,en,Mn]of[[-.53,0,0],[0,-.62,0],[1.15,0,.299],[0,.65,0],[0,0,.51]]){F.push(cn+ht*(Math.cos(_t)*xt-Math.sin(_t)*en),vn+ht*(Math.sin(_t)*xt+Math.cos(_t)*en),kn+H*ht*(Mn+en*yn)),V.push(Pn.x,Pn.y,Pn.z),ee.push(xt,en);let Xt=[.56,.81,1.11,.92,1.15][Vn++];q.push(Zn.r*Xt,Zn.g*Xt,Zn.b*Xt)}for(let xt=0;xt<4;xt++)ye.push(Qt+xt,Qt+(xt+1)%4,Qt+4,Qt+xt,Qt+4,Qt+(xt+1)%4)}}}function Te(){return .89+.16*l()}let Ae=new ct;Ae.setAttribute("position",new a(F,3)),Ae.setAttribute("normal",new a(V,3)),Ae.setAttribute("uv",new a(ee,2)),Ae.setAttribute("color",new a(q,3)),Ae.setIndex(ye),Ae.applyMatrix4(h),d.get(S).push(Ae)}de(4.63,5.59,.786,1,-2.46,3.687,18),de(4.61,5.59,-.787,-1,-2.14,3.005,15),u(3.55,0,-r),de(-6.22,.806,.076,1,1.31,.78,9),de(-10.83,.806,.076,1,1.19,.76,7);function ae(B,P,U){let H=.858*U,z=.31*U;for(let x=0;x<17;x++){let _=2*n*x/17,F=z*.362,V=new ke(12818286).multiplyScalar(.69+l()*.39);N(b,V,B+z*Math.sin(_),H*.277,P+z*Math.cos(_),F,H*.476,.041,0,0,_,.167),N(b,V,B+z*Math.sin(_),H*.748,P+z*Math.cos(_),F,H*.499,.041,0,0,_,-.167)}ue(b,8738868,B,H*.5,P,z*.912,z*.92,H*.939,0,0,17);for(let[x,_]of[[.097,.936],[.385,1.067],[.665,1.047],[.922,.925]]){let F=new Bn(z*_+.026,z*_+.026,H*.061,17,1,!0);se(E,F,4668466,B,H*x,P)}}u(-3.55,0,r),ae(3.926,.467,.903),ae(4.681,.453,1.064);for(let B=0;B<2;B++){let P=3.021-B*.19,U=.088+l()*.105;N(b,13803887,P,.452,.243,.201,.979,.047,0,U,.077,-.221)}let O=3.192,Y=.52,M=.565;te(7557430,O,Y,M,.483,.041),te(3288362,O,Y,M,.518,.017),ue(b,10844238,O,Y,M,.113,.128,.228,r),ue(E,I,O,Y,M+.137,.065,.086,.057,r);for(let B=0;B<8;B++)N(b,13280114,O,Y,M,.953,.038,.042,0,n*B/8);function he(B,P){u(B,P,0),N(v,16772576,0,5.46,0,3.786,17.06,3.786,0,0,0,0,1.6);for(let U of s)for(let H of s)N(f,16771267,U*1.706,9.42,H*1.706,.474,9.27,.474),N(v,14988946,U*1.426,15.399,H*1.426,.835,3.045,.835),N(f,$,U*1.426,15.8,H*1.426,.959,.202,.959);for(let[U,H,z]of[[10.47,3.998,.197],[13.44,4.116,.221],[13.623,4.27,.162],[13.85,4.002,.349],[17.08,3.99,.201],[17.31,4.267,.295],[17.52,4.46,.127]])N(f,16769459,0,U,0,H,z,H);for(let U=0;U<4;U++){u(B,P,U*r),ue(f,16771782,0,11.96,1.937,1.053,1.053,.136,r,0,36),ue(S,14667690,0,11.96,2.012,.916,.916,.056,r,0,36);for(let H=0;H<12;H++){let z=n*H/6;N(E,G,.811*Math.cos(z),11.96+.811*Math.sin(z),2.064,.134,.051,.053,0,z)}for(let[H,z]of[[2.277,.707],[-.375,.544]])N(E,G,z*.5*Math.cos(H),11.96+z*.5*Math.sin(H),2.075,z,.064,.065,0,H);for(let H=0;H<15;H++){let z=n*H/15,x=n*(H+1)/15;Ee(v,15121056,0,15.901,1.575,1.008,1.008,z,x,.534,17.055),Ee(f,16244140,0,15.901,1.575,.971,1.16,z+.002,x-.002,.654)}for(let H of s)N(f,16769203,H*1.337,15.026,1.822,.198,1.689,.221)}N(b,4403231,0,16.473,0,2.803,.221,.218),ue(R,6968370,0,15.931,0,.313,.483,1.077),ue(R,8478790,0,15.332,0,.47,.681,.246),ue(E,G,0,14.978,0,.077,.118,.476);for(let[U,H,z,x]of[[17.874,2.285,3.07,.607],[19.759,.372,2.285,3.164],[21.46,.18,.399,.24]]){let _=new Bn(H,z,x,4);_.rotateY(.7854),se(S,_,5727315,0,U,0)}be(R,Q,0,21.656,0,.199),N(E,G,0,22.161,0,.062,1.072,.062),N(E,G,0,22.391,0,.677,.052,.064,0,0,r)}function J(B,P,U,H=1,z=1.538,x=!1){let _=[9878701,9336929,8627093,11775910][Math.floor(l()*4)];N(f,14866348,B,P,U+.032,H+.243,z+.229,.114),N(X,2498068,B,P,U+.093,H,z,.085),N(f,16771008,B,P-z*.5-.078,U+.128,H+.346,.137,.315),N(f,16701630,B,P+z*.5+.074,U+.105,H+.239,.118,.253);for(let F of s)N(b,8939858,B,P+z*.171*F,U+.154,H,.041,.042),N(y,_,B+H*(x?.25:.787)*F,P,U+.193,H*.469,z,.081);N(b,9528137,B,P,U+.155,.043,z,.045)}function ie(B,P,U,H,z,x=0){u(B,P,n);let _=[14588252,16773078,12499366,16764043,15450747,16765880][x];N(x===1||x===5?v:g,_,0,(H-8)*.5,-z*.5,U,H+8,z,0,0,0,0,2.5);for(let V=H-1.74;V>=-1.34;V-=2.718){let ee=Math.max(1,Math.floor(U/2.526));for(let q=0;q<ee;q++)J(U*((q+.5)/ee-.5),V,0,.832,1.277,l()>.57)}for(let[V,ee]of[[H-.323,.185],[H-.102,.433]])N(f,16768179,0,V,-z/2,U+ee,.191,z+ee);for(let V of s)N(C,16570032,0,H+.594,-z*.5+V*(z*.25+.14),U+.614,.168,Math.hypot(1.151,z*.5+.33),0,0,0,V*Math.atan2(1.149,z*.5+.33));N(v,15058100,-U*.295,H+.898,-z*.642,.583,2.087,.622),N(C,16767932,-U*.295,H+2.066,-z*.642,.786,.216,.793)}let fe=[[-6.559,-12.159,7.574],[6.562,-.012,10.11]];for(let[B,P,U]of fe){u(B,P,n);let H=[-3.015,U-.116,0,3.015,U-.116,0,0,U+1.063,0],z=new ct;z.setAttribute("position",new a(H,3)),z.setAttribute("uv",new a([0,0,1.71,0,.852,.343],2)),z.setIndex([0,1,2]),z.computeVertexNormals(),se(g,z,B<0?16772302:16766873,0,0,0,0,0,0,0,!0);for(let x=0;x<(B>0?3:2);x++){let _=U-1.892-x*3.041;for(let F of s)J(F*1.287,_,0,.951,1.606,x===0&&F===-1);N(f,14796194,0,_-1.188,.045,6.017,.168,.164)}J(0,U-.072,0,.508,.611,!0);for(let x of s)N(f,13874586,x*2.788,U*.5,.034,.327,U,.144),N(f,$,1.536*x,U+.522,.033,3.435,.134,.211,0,-x*.306);N(T,13284771,0,-.109,.019,6.009,1.505,.066),N(v,13283973,0,-2.186,-3,6,4.386,6)}ie(-12.862,-11.379,6.78,8.77,6,1),ie(-18.669,-9.59,5.271,7.007,4.568,0),ie(-24.489,-6.99,6.92,4.41,7.1,3),ie(-13.699,-3.892,7.84,10.198,7.56,4),ie(-8.559,7.819,8.899,10.08,7.584,0),ie(6.528,9.017,6.557,8.969,6.381,1),ie(11.729,1.246,5.947,6.662,6,2),ie(18.125,3.18,7.004,4.588,6,5),ie(23.371,6.62,5.399,2.956,6,4),u(0,-9.009,n);for(let B=0;B<6;B++){let P=[2.482,1.284,.386,-.322,-.982,-1.49][B],U=-6.152-B*3.01;N(v,15383973,U,(P-7)*.5,-.16,3.012,P+7,.588),N(f,16768705,U,P+.108,-.16,3.154,.242,.772),N(v,16769728,U-1.317,(P-6.64)*.5,-.16,.42,P+7.345,.832),N(f,16176024,U-1.317,P+.464,-.16,.59,.158,1.007)}he(-7.39,4.121);for(let[B,P]of d){if(!P.length)continue;let U=Ei(P,!1);if(!U)throw Error("Errore nella costruzione del borgo");let H=new dt(U,B);H.receiveShadow=!0,H.castShadow=!t||![S,X,R,w].includes(B),H.name="Borgo \xB7 "+(B.map?.name||"Recanati"),i.add(H);for(let z of P)z.dispose()}}var{sin:at,cos:Ai,abs:tr,pow:g1,PI:lc,max:cc,min:z0,hypot:fu}=Math,Fa=lc*2,k0=i=>cc(0,z0(1,i)),bt=(i,e,t)=>{let n=k0((t-i)/(e-i));return n*n*(3-2*n)},hc=87524,qe=()=>(hc=Math.imul(1664525,hc)+1013904223>>>0)/4294967296,nn=i=>bt(12,20,i)*(1-bt(37,47,i))*(2.34*at((i-14)*.227)+.52*at((i-16)*.38)),Ci=i=>3.35*bt(12,46,i)+bt(13,19,i)*(1-bt(38,45,i))*.18*at(i*.42);function nr(i,e){let t=i-nn(e),n=tr(t),r=cc(n-3.8,e-54,0),s=.19*at(.71*i+.25*e)+.186*Ai(.56*e-.24*i)+.55*at(.29*i+.213*e)+.06*at(i*1.78+e*1.1)*at(.76*e-.9*i);return Ci(e)+bt(1.2,5.6,n)*bt(9,18,e)*s-bt(0,9,r)*r*(.204+.107*at(.23*e+.073*i))*(t>0?1:.66)-bt(54,70,e)*cc(0,e-54)*.23}var Ba=new j(.625,.385,-.826).normalize();function du(i,e,t=!1){hc=87524;let n=j,r=ke,s=(O,Y=1,M=!1)=>{let he=e(O+".jpg");return he.wrapS=he.wrapT=wn,he.repeat.set(Y,Y),he.anisotropy=t?1:4,M&&(he.colorSpace=Kt),he};function o(O,Y,M=!0,he=!0){let J=new dt(O,Y);return i.add(J),J.castShadow=M,J.receiveShadow=he,J}let a=o(new Gi(450,t?28:60,t?14:32),new $t({side:Ht,depthWrite:!1,uniforms:{pan:{value:e("sky.jpg")},sunDir:{value:Ba}},vertexShader:`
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
 }`}),!1,!1);a.renderOrder=t?10:-20,a.frustumCulled=!1;let c=new Cr(16767649,5.8);i.add(c,c.target),c.castShadow=!0;let l=c.shadow.camera;Object.assign(l,{left:-14,right:14,bottom:-14,top:14,near:.2,far:75}),l.updateProjectionMatrix(),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.014,c.shadow.bias=-22e-5,c.shadow.radius=2.2,i.add(new _s(15068415,16764589,1.04));let h=new Cr(16769989,.29);h.position.set(-2,.86,1),i.add(h),i.fog=new cs(13615274,.0052);let d=s("cobblestone_floor_03",1/1.46),u=s("rocky_trail_02",1/3.3),p=s("grass_ground",1/3.2),m={value:new Je},v=t?new At({map:d,vertexColors:!0}):new Ft({roughness:.91,map:d,normalMap:s("cobblestone_floor_03N",1/1.46,!0),normalScale:new Je(.9,.9),vertexColors:!0});v.onBeforeCompile=O=>{Object.assign(O.uniforms,{actor:m,dirt:{value:u},turf:{value:p}}),t||Object.assign(O.uniforms,{nDirt:{value:s("rocky_trail_02N",1,!0)},nTurf:{value:s("grass_groundN",1,!0)}}),O.vertexShader=`attribute vec2 paths; varying vec2 pa;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pa=paths;`),O.fragmentShader=`uniform vec2 actor;uniform sampler2D dirt,turf,nDirt,nTurf;varying vec2 pa;
`+O.fragmentShader.replace("#include <map_fragment>",`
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
 normal=normalize(tbn*vec3(mn.xy*normalScale,mn.z));`)};let g=new Cn(1,1,t?84:242,t?184:428),f=g.attributes.position,b=g.attributes.uv,T=[],y=[];for(let O=0;O<f.count;O++){let Y=f.getX(O)*2,M=f.getY(O)*2,he=Y*12+Y**9*40,J=25+M*39+M**13*32,ie=tr(he),fe=tr(he-nn(J)),B=.15*at(J*3+.6*he)+.18*Ai(J*1.7+he)+.07*at(9*he+2.2*J),P=bt(.45,1.63,fe+B)+bt(48.9,51,J),U=bt(11.65,14.45,J+B)+bt(3.26,4.1,ie),H=1-.48*bt(2.39,3.55,ie)*(1-bt(11,13,J))-.32*bt(1.39,2.63,ie)*(1-bt(.08,1.2,tr(J-9)))-.24*bt(7,9,-J)-.4*bt(49,50,J);for(let[x,_]of[[4.72,6.6],[-4.4,14.7],[4.65,12.8],[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.25,39.6],[5.9,43],[0,48]])H*=.39+.61*bt(.28,1.74,fu(he-x,J-_));let z=H*(.97+.064*at(J*1.57+.54*he)+.055*at(.6*J+he*1.38)+.045*qe());y.push(z,z,z),T.push(P,U),f.setXYZ(O,he,nr(he,J),-J),b.setXY(O,he,J)}g.setAttribute("paths",new $e(T,2)),g.setAttribute("color",new $e(y,3)),g.computeVertexNormals(),o(g,v,!1),uu(i,e,t);let E=cu(i,e,[[-4.4,14.7,9,"oak"],[4.72,6.6,6.9,"olive"],[4.65,12.8,7.4,"cypress"],[5.96,14.19,5.24,"cypress"],[-3.1,21,5.2,"olive"],[5.7,25,8,"oak"],[-6.4,27,6.25,"cypress"],[-7.9,28,8.4,"cypress"],[-8.45,29.4,5.85,"cypress"],[-5.4,32,7.48,"olive"],[1.39,34,5,"olive"],[-3.25,39.6,8.6,"oak"],[5.9,43,6.8,"olive"],[-4.48,49.2,7.25,"cypress"],[-5.78,49.5,5.85,"cypress"],[5.64,53.7,7.16,"oak"]].map(([O,Y,M,he],J)=>[O,nr(O,Y)-.075,-Y,M,he,17+J*47]),t),R=hu(i,e,0,Ci(50),-50.68,t),X=t?new At({map:s("mossy_rock",.67),color:16772563}):new Ft({map:s("mossy_rock",.67),normalMap:s("mossy_rockN",.67,!0),color:16772563,roughness:.91}),w=new Gt(1.6,.52,.55,18,6,8),S=w.attributes.position;for(let O=0;O<S.count;O++){let Y=new n().fromBufferAttribute(S,O),M=Y.clone().clamp(new n(-.71,-.17,-.19),new n(.71,.17,.19));Y.sub(M).normalize().multiplyScalar(.086+qe()*.007).add(M),S.setXYZ(O,...Y.toArray())}w.computeVertexNormals(),o(w,X).position.set(0,Ci(48)+.2,-47.91);let I=t?new On(1,0):new ds(1,0),G=new zi(I,X,t?670:2300),$=new Nt;for(let O=0;O<G.count;O++){let Y=12.2+qe()*41,M=nn(Y)+(qe()-.5)*8,he=tr(M-nn(Y)),J=qe()**2*(he>2.6?.17:he>1.1?.058:.021)+.006;$.position.set(M,nr(M,Y)-J*.12,-Y),$.scale.set(J,J*(.18+.47*qe()),J*(.61+.63*qe())),$.rotation.set(.27*qe(),qe()*Fa,qe()*.24),$.updateMatrix(),G.setMatrixAt(O,$.matrix),G.setColorAt(O,new r(.5+qe()*.5,.5+qe()*.38,.42+qe()*.24))}G.receiveShadow=!0,G.castShadow=!t,i.add(G);let Q=[],se=[],N=[],ue=[];function te(O,Y,M,he,J,ie,fe,B,P){let U=Q.length/3,H=he*Ai(B),z=he*at(B);if(t){Q.push(O+H,Y,M+z,O-H,Y,M-z,O+ie,Y+J,M+fe),N.push(U,U+1,U+2),ue.push(0,0,J);for(let x of[.19,.19,1.17])se.push(P.r*x,P.g*x,P.b*x);return}Q.push(O+H,Y,M+z,O-H,Y,M-z,O+ie*.32+H*.58,Y+J*.64,M+fe*.32+z*.58,O+ie*.32-H*.58,Y+J*.64,M+fe*.32-z*.58,O+ie,Y+J,M+fe),N.push(U,U+1,U+2,U+2,U+1,U+3,U+2,U+3,U+4),ue.push(0,0,J*.32,J*.32,J);for(let x of[.17,.17,.64,.67,1.08])se.push(P.r*x,P.g*x,P.b*x)}let be=[],Ee=[];for(let O=0;O<(t?6650:15400);O++){let Y=12.1+qe()*47,M=nn(Y)+(qe()<.5?-1:1)*(.83+qe()**1.7*11.3),he=nr(M,Y)-.022,J=tr(M-nn(Y))+.18*at(Y*2.4+M);if(J<.87&&Y<50||Y<12.4&&J<3.9)continue;let ie=(.135+.152*at(M*.72+at(Y*.95))**2+.22*qe())*bt(.74,1.84,J)*bt(11.84,14,Y),fe=new r().setHSL(.164+.052*at(Y*.43-M*.61)+.026*qe(),.44+.24*qe(),.145+.155*qe());if(qe()<.19&&fe.setHSL(.107+.026*qe(),.51,.305+.153*qe()),Y<49.7&&J<4.7&&qe()<(t?.19:.105)&&ie>.13){let P=qe()<.38,U=ie*1.53,H=.093*qe();te(M,he,-Y,.006,U,H,0,qe()*Fa,fe),(P?be:Ee).push([M+H,he+U,-Y])}let B=t?J>5?2:4:J>5?3:6;for(let P=0;P<B;P++){let U=Fa*qe(),H=.15*qe(),z=Ai(U),x=at(U);te(M+H*z,he,-Y+H*x,(t?2.15:1)*(.003+qe()*.008),ie*(.48+.79*qe()),ie*(.59*z+.16),ie*.54*x,U+1.55+qe(),fe)}}let Z=new ct;Z.setAttribute("position",new $e(Q,3)),Z.setAttribute("color",new $e(se,3)),Z.setAttribute("bend",new $e(ue,1)),Z.setIndex(N);let le={value:0},ce=new At({side:gt,vertexColors:!0});ce.onBeforeCompile=O=>{O.uniforms.tick=le,O.vertexShader=`uniform float tick;attribute float bend;
`+O.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec3 transformed=position;
  transformed.x+=bend*(.095*sin(2.53*tick+position.z*1.6+position.x)+.047*sin(3.65*tick+position.z*2.55));`),O.fragmentShader=O.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)},o(Z,ce,!1);for(let[O,Y]of[[be,!0],[Ee,!1]]){let M=new zi(t?new On(1,0):new Ar(1,0),new At({color:Y?14563612:15911541,emissive:Y?5574912:4205572}),O.length);O.forEach((he,J)=>{$.position.set(...he),$.scale.set(...Y?[.039,.019,.035]:[.009,.057,.012]),$.rotation.set(.45*qe(),qe(),.4*qe()-.47),$.updateMatrix(),M.setMatrixAt(J,$.matrix)}),M.receiveShadow=!0,i.add(M)}Me();function Me(){let O=new Cn(1,1,t?84:172,t?84:172),Y=O.attributes.position,M=[];function he(U,H){let z=fu(U,H-23);return-7+bt(36,92,z)*(4.7*at(.057*U+.018*H)+4*Ai(H*.097+.038*U)+3.8*at(H*.054-U*.042)+1.2*at(H*.13-U*.115)+z*.045)}for(let U=0;U<Y.count;U++){let H=Y.getX(U)*482,z=Y.getY(U)*482+23,x=he(H,z);Y.setXYZ(U,H,x,-z);let _=Math.floor((H+z*.24+at(z*.046)*6)/14),F=Math.floor((z-H*.09+3*at(.1*H))/19),V=at(_*374+F*3852),ee=new r().setHSL(.138+.054*V,.37+.08*V,.302-.088*V+.032*at(H*1.6));M.push(ee.r,ee.g,ee.b)}O.setAttribute("color",new $e(M,3)),O.computeVertexNormals(),o(O,new At({vertexColors:!0,side:gt,map:s("grass_ground",19),color:new r(4.6,4.63,4.18)}),!1,!1);let J=new zi(t?new On(1,0):new Ar(1,0),new At,t?1450:5200);for(let U=0;U<J.count;U++){let H=qe()*Fa,z=40+qe()*106,x=Ai(H)*z,_=at(H)*z+23;_=Math.round((_-x*.09+3*at(.1*x))/19)*19+x*.09-3*at(.1*x)+qe()*2.5,$.position.set(x,he(x,_),-_),$.scale.set(1.03+qe()*.92,.54+qe()**2*1.52,.91+qe()*.89),$.rotation.set(.08,qe()*5,.08),$.updateMatrix(),J.setMatrixAt(U,$.matrix),J.setColorAt(U,new r().setHSL(.2+qe()*.08,.34,.135+.072*qe()))}i.add(J);let ie=[],fe=[],B=[],P=new fs(1,1,4).rotateY(lc*.25).toNonIndexed();for(let U=0;U<16;U++){let H=U*.39+.093,z=69+qe()*40,x=Ai(H)*z,_=at(H)*z+23;for(let F=0;F<3;F++){let V=x+6*F,ee=_+qe()*6,q=he(V,ee),ye=2.45+qe()*1.52,Te=4+qe()*1.59;ie.push(new Gt(Te,ye+3,3.4).toNonIndexed().translate(V,q+(ye-3)*.5,-ee));for(let Ae of[-1,1]){for(let Re of[-1,0,1])B.push(new Gt(.54,.87,.11).toNonIndexed().translate(V+Re*1.33,q+ye-1.12,-ee+Ae*1.715));for(let Re of[-1,1])B.push(new Gt(.1,.87,.55).toNonIndexed().translate(V+Ae*Te*.5,q+ye-1.12,-ee+Re*.83));B.push(new Gt(.87,1.98,.13).toNonIndexed().translate(V,q+ye-3.14,-ee+Ae*1.724))}fe.push(new Gt(.43,.9,.48).toNonIndexed().translate(V-.26*Te,q+ye+.88,-ee+.49)),fe.push(P.clone().scale(Te*.78,1.24,2.8).translate(V,q+ye+.58,-ee))}}o(Ei(B),new At({color:2432539}),!1,!1),o(Ei(ie),new At({color:13018752}),!1,!1),o(Ei(fe),new At({color:8929322}),!1,!1)}let D=[];for(let O=0;O<(t?365:1350);O++)D.push(qe()*21-10,qe()*6,-qe()*63+6);let L=new ct;L.setAttribute("position",new $e(D,3));let k=new hs(L,new $t({transparent:!0,blending:vs,depthWrite:!1,uniforms:{tick:le},vertexShader:`
 uniform float tick;varying float op;
 void main(){vec3 p=position;float k=position.z+position.x;
 p.y+=.18*sin(k*5.+tick*.81);p.x+=sin(tick*.43+k)*.43;
 p.y+=3.35*smoothstep(12.,46.,-p.z);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;gl_PointSize=clamp(8./-mv.z,1.,4.);
 op=.51*(.5+.5*sin(tick*1.4+k*19.))*(1.-smoothstep(2.,10.,-mv.z));}`,fragmentShader:`
 varying float op;void main(){gl_FragColor=vec4(1.,.834,.48,op*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`}));i.add(k);let K=[],de=new Oi({color:2434852,side:gt});for(let O=0;O<6;O++){let Y=new ct;Y.setAttribute("position",new $e([0,0,.05,.25,0,.08,.107,0,-.04,0,0,.05,.107,0,-.04,0,0,-.032,0,0,.05,-.25,0,.08,-.107,0,-.04,0,0,.05,-.107,0,-.04,0,0,-.032],3));let M=o(Y,de,!1,!1);K.push(M)}let ae=new n(100,100,100);return{sun:c,update(O,Y,M){m.value.set(M.x,-M.z),a.position.copy(Y.position),le.value=O,E?.(O),R?.(O),K.forEach((he,J)=>{let ie=O*.18+J*.086+.3,fe=19+J*.47;he.position.set(4+at(ie)*fe,8.6+J*.49+at(ie*1.67+J)*1.38,-41-Ai(ie)*fe),he.rotation.y=lc*.5-ie,he.rotation.z=.3*at(ie+.87*J);let B=he.geometry.attributes.position;for(let P=0;P<12;P++)B.setY(P,tr(B.getX(P))*(.12+.77*at(O*15+J)*bt(-.35,.65,at(O*2.31+J))));B.needsUpdate=!0}),ae.distanceToSquared(M)>3&&(ae.copy(M),c.position.copy(Ba).multiplyScalar(39).add(M),c.target.position.copy(M))}}}async function pu(i,e,t){let n=document.getElementById("view");await t(.05,"Verifica della grafica 3D");let r=n.getContext("webgl2",{alpha:!1,antialias:e,depth:!0,powerPreference:e?"default":"high-performance",preserveDrawingBuffer:!1});if(!r||r.isContextLost())throw new Error("WebGL 2 non \xE8 disponibile in questo browser.");let s=new Ra({canvas:n,context:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!1});s.shadowMap.enabled=!0,s.shadowMap.type=e?xs:Io;let o=!1;s.debug.onShaderError=()=>{o=!0};let a=new br,c=new Zt(48,innerWidth/innerHeight,.055,560);e||(c.near=.037);let l={},h=Array.from(document.querySelectorAll("script[data-texture]"),y=>y.dataset.texture).filter(y=>!e||!y.match(/N[.](jpg|webp)$/)),d=0;async function u(y){let C=new Image;if(await new Promise((R,X)=>{let w=setTimeout(()=>X(new Error("Tempo esaurito per "+y)),9e3);C.onload=()=>{clearTimeout(w),R()},C.onerror=()=>{clearTimeout(w),X(new Error("Immagine non leggibile \xB7 "+y))},C.src=i(y)}),e&&Math.max(C.width,C.height)>730&&!y.startsWith("head")){let R=document.createElement("canvas"),X=(y==="sky.jpg"?1536:704)/Math.max(C.width,C.height);R.width=Math.round(C.width*X),R.height=Math.round(C.height*X),R.getContext("2d").drawImage(C,0,0,R.width,R.height),C=R}let E=l[y]=new Vt(C);E.colorSpace=Pt,E.anisotropy=e?1:4,E.needsUpdate=!0,d++}for(let y=0;y<h.length;y+=4)await Promise.all(h.slice(y,y+4).map(u)),await t(.08+.41*d/h.length,"Materiali \xB7 "+d+" di "+h.length);let p=y=>{if(!l[y])throw Error("Manca il materiale "+y);return l[y].clone()};await t(.54,"Costruzione del borgo e del sentiero");let m=du(a,p,e);e&&(m.sun.shadow.mapSize.set(1024,1024),m.sun.shadow.normalBias=.024),await t(.72,"Preparazione del personaggio");let v=nu(p),g=ou(p,v);a.add(g.root),await t(.82,"Illuminazione e ombre"),e&&(s.toneMapping=zo,s.toneMappingExposure=1.55,a.traverse(y=>{y.material&&y.material.isShaderMaterial&&y.material.uniforms.pan&&(y.material.fragmentShader=y.material.fragmentShader.replace("#include <colorspace_fragment>",`#include <tonemapping_fragment>
#include <colorspace_fragment>`))}));let f=e?null:V0(s,c);function b(y=1){let C=Math.min(devicePixelRatio*(e?1:1.18),Math.sqrt((e?105e4:245e4)/(innerWidth*innerHeight)))*y;s.setPixelRatio(C),s.setSize(innerWidth,innerHeight,!1),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),f&&f.resize()}b();function T(y,C,E=0){if(m.update(y,c,C),f?f.show(a,E):s.render(a,c),o)throw new Error("Il driver grafico ha rifiutato un effetto 3D.");if(r.isContextLost())throw new Error("Il browser ha interrotto la grafica 3D.")}return await t(.92,"Prima inquadratura"),{body:g,camera:c,draw:T,resize:b,renderer:s,world:m,scene:a}}function V0(i,e){let t=new An(4,4,{depthTexture:new ki(4,4),type:i.extensions.has("EXT_color_buffer_float")?bi:gn}),n=new br,r=new Wi(-1,1,1,-1,0,1),s={frame:{value:t.texture},dep:{value:t.depthTexture},px:{value:new Je},sun:{value:new j},focal:{value:0}},o=new $t({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`});return n.add(new dt(new Cn(2,2),o)),{resize(){t.setSize(i.domElement.width,i.domElement.height),s.px.value.set(1/t.width,1/t.height)},show(a,c){let l=Ba.clone().transformDirection(e.matrixWorldInverse),h=Math.max(0,Math.min(1,(-l.z-.34)*1.8));l.applyMatrix4(e.projectionMatrix),s.sun.value.set(.5+.5*l.x,.5+.5*l.y,h),s.focal.value=c,i.setRenderTarget(t),i.render(a,e),i.setRenderTarget(null),i.render(n,r)}}}var mu=[[.48,"Sempre caro mi fu quest\u2019ermo colle,"],[3.04,"E questa siepe, che da tanta parte"],[5.27,"Dell\u2019ultimo orizzonte il guardo esclude."],[7.55,"Ma sedendo e mirando, interminati"],[9.57,"Spazi di l\xE0 da quella, e sovrumani"],[11.65,"Silenzi, e profondissima qu\xEFete"],[13.66,"Io nel pensier mi fingo; ove per poco"],[16,"Il cor non si spaura. E come il vento"],[18.22,"Odo stormir tra queste piante, io quello"],[20.71,"Infinito silenzio a questa voce"],[22.44,"Vo comparando: e mi sovvien l\u2019eterno,"],[25.35,"E le morte stagioni, e la presente"],[27.75,"E viva, e il suon di lei. Cos\xEC tra questa"],[30.89,"Immensit\xE0 s\u2019annega il pensier mio:"],[33.06,"E il naufragar m\u2019\xE8 dolce in questo mare."]],Oa={prologo:[9.46,[.18,"La mia poetica nasce da una convinzione."],[2.89,`La poesia deve essere capace di stimolare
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
superare i confini di quella realt\xE0`],[8.85,"e provare il piacere dell\u2019indefinito."]]};function gu(i){let e=D=>i("sound-"+D+".mp3"),t=["aria","passo0","passo1","passo2","passo3","campane","rondini","fronde","poesia",...Object.keys(Oa)],n={},r={},s,o,a,c,l=!1,h=!1,d=!1,u=null,p=-2,m=0,v=-1,g=-1,f=-1,b=4,T=1.2,y=1,C=0,E=null,R=.8,X=!1,w=(D,L=0,k=1)=>Math.min(k,Math.max(L,D)),S=()=>performance.now()*.001;function I(D,L){let k=s.createGain();return k.gain.value=L,k.connect(D),k}function G(D,L,k=.1){if(!D)return;let K=s.currentTime;D.gain.cancelScheduledValues(K),D.gain.setTargetAtTime(L,K,k)}function $(D){return r[D]?r[D]:r[D]=Promise.resolve().then(async()=>{let L=e(D),k;if(L.startsWith("data:")){let K=atob(L.slice(L.indexOf(",")+1)),de=new Uint8Array(K.length);for(let ae=0;ae<K.length;ae++)de[ae]=K.charCodeAt(ae);k=de.buffer}else k=await(await fetch(L)).arrayBuffer();return n[D]=await s.decodeAudioData(k)}).catch(()=>null)}function Q(D,L,k=0,K=1,de=19e3,ae=0,O=k){if(!s||!n[D]||h||d)return;let Y=s.createBufferSource();Y.buffer=n[D],Y.playbackRate.value=K;let M=I(a,L),he=s.currentTime+ae;if(s.createStereoPanner){let J=s.createStereoPanner();J.connect(M),J.pan.setValueAtTime(k,he),O!==k&&J.pan.linearRampToValueAtTime(O,he+Y.buffer.duration/K),M=J}if(de<18e3){let J=s.createBiquadFilter();J.type="lowpass",J.frequency.value=de,J.Q.value=.42,J.connect(M),M=J}Y.connect(M),Y.start(he)}function se(){if(!l){l=!0;try{s=new(window.AudioContext||window.webkitAudioContext),o=I(s.destination,d?0:.93),a=I(o,0),c=I(a,1.52)}catch{X=!0,s=null}s&&($("aria").then(D=>{if(!D)return;let L=Math.round(D.sampleRate*.45);for(let K=0;K<D.numberOfChannels;K++){let de=D.getChannelData(K);for(let ae=0;ae<L;ae++){let O=de.length-L+ae,Y=ae/L*Math.PI*.5;de[O]=de[O]*Math.cos(Y)+de[ae]*Math.sin(Y)}}let k=s.createBufferSource();k.buffer=D,k.loop=!0,k.loopStart=L/D.sampleRate,k.loopEnd=D.duration,k.connect(c),k.start(0,k.loopStart),G(a,u?.key==="poesia"?.14:u?.41:1,.48)}),t.forEach($))}s&&s.state!=="running"&&!h&&s.resume().catch(()=>{})}function N(D,L){let k=(v+1+Math.floor(Math.random()*3))%4;v=k;let K=.91+Math.random()*.12+.075*R,de=D?-.13:.13,ae=(.92+Math.random()*.26)*(.58+.74*L);if(Q("passo"+k,ae,de,K,3700+10500*R),R>.02)Q("passo"+k,ae*.19*R,-.45,K,2800,.026),Q("passo"+k,ae*.11*R,.36,K,1900,.059);else if(n.fronde){let O=s.createBufferSource();O.buffer=n.fronde;let Y=I(a,0),M=s.currentTime;Y.gain.linearRampToValueAtTime(ae*.2,M+.047),Y.gain.linearRampToValueAtTime(0,M+.23),O.playbackRate.value=1.28+Math.random()*.4,O.connect(Y),O.start(M,1+Math.random()*2,.4)}}function ue(D,L,k,K){if(!l||h)return;let de=g<0?0:w(D-g,0,.2);if(g=D,C+=de,!s)return;R=1-w((k-.2)/.1),f!==R&&(G(c,1.79-.56*R,.4),f=R),u&&be()>=u.duration&&!u.done&&(u.done=!0,G(a,1,.7));let ae=s.currentTime;if(L>.12&&u?.key!=="poesia"&&!d){m+=de*L*2.15;let O=Number.isFinite(K)?Math.floor(K/Math.PI):Math.floor(m);O!==E&&ae-p>.205&&(N(O&1,L),p=ae),E=O}else E=null;if(!d&&(!u||u.done)){if(C>=T&&R>.55&&(Q("campane",.59,-.31,.985,5200),T=C+65+Math.random()*26),C>=b){let O=(Math.random()-.5)*1.36;Q("rondini",.55+Math.random()*.24,O,.88+Math.random()*.25,14900,0,-.8*O),b=C+12+Math.random()*14}C>=y&&R<.66&&(Q("fronde",.73+Math.random()*.35,-.3+Math.random()*.61,.81+Math.random()*.28,17800,0,.28),y=C+7+Math.random()*7)}}function te(){return u?.duration??39.32}function be(){let D=u;if(!D)return 0;if(D.done)return D.duration;if(D.wait)return D.offset;if(D.el&&D.el.ended)return D.duration;let L=D.el&&!D.virtual?D.el.currentTime:D.clock?D.offset+(h&&D.virtual?D.hold:D.virtual?S():s.currentTime)-D.base:D.offset;return w(L,0,D.duration)}function Ee(){if(!u)return;let D=u;if(u=null,D.el&&(D.el.pause(),D.el.removeAttribute("src"),D.el.load()),D.node){G(D.gain,0,.009);try{D.node.stop(s.currentTime+.045)}catch{}}G(a,1,.42)}function Z(D){if(D!==u)return;D.wait=!1;let L=()=>{D!==u||D.virtual||(D.virtual=!0,D.clock=!0,D.hold=D.base=S())};try{D.el=new Audio(e(D.key)),D.el.muted=d,D.el.onerror=L,D.el.currentTime=D.offset,h||D.el.play().catch(L)}catch{L()}}function le(D,L=0){se(),Ee();let k=D==="poesia"?39.32:Oa[D]?.[0];if(!k)return;let K=u={key:D,offset:w(L,0,k),duration:k,wait:!0};if(K.offset>=k){K.done=!0;return}if(X||s.state==="closed")return Z(K);G(a,D==="poesia"?.14:.41,.18);let de=ae=>{if(K!==u)return;if(!ae)return Z(K);let O=K.node=s.createBufferSource();O.buffer=ae,K.gain=I(o,0),O.connect(K.gain),K.wait=!1,K.base=s.currentTime,K.clock=!0,G(K.gain,D==="poesia"?1:1.09,.005),O.onended=()=>{u===K&&(K.done=!0,G(a,1,.75))};try{O.start(0,K.offset)}catch{Z(K)}};n[D]?de(n[D]):$(D).then(de)}function ce(D){h!==!!D&&(h=!!D,g=-1,s&&(h?s.suspend():s.resume()).catch(()=>{}),!(!u||u.done)&&(u.virtual?h?u.hold=S():u.base+=S()-u.hold:u.el&&(h?u.el.pause():u.el.play().catch(()=>{}))))}function Me(D){d=!!D,!d&&l&&se(),G(o,d?0:.93,.025),u?.el&&(u.el.muted=d)}return{start:se,update:ue,mute:Me,pause:ce,recite:()=>le("poesia"),memory:D=>le(D),stop:Ee,seek:D=>le(u?.key??"poesia",D),time:be,duration:te}}var st=i=>document.getElementById(i),xu=i=>document.getElementById("raw-"+i).textContent.trim(),St=gu(xu),{min:za,max:Gr,atan2:Hr,sin:zt,cos:ln,exp:vu,hypot:zr,PI:kr,abs:uc}=Math,Wt=(i,e=0,t=1)=>Gr(e,za(t,i)),fc=(i,e,t,n)=>i+(e-i)*(1-vu(-n*t)),_u=(i,e,t,n)=>i+Hr(zt(e-i),ln(e-i))*(1-vu(-n*t)),Us=i=>Wt(i)**2*(3-2*Wt(i)),G0=(i=0,e=0,t=0)=>new j(i,e,t),Vr=(i,e)=>st(i).hidden=!e,dc=(i,e)=>st(i).querySelector("use").setAttribute("href","#"+e),ir=new Set;async function H0(i,e,t){i!=="portrait"&&St.start();let{camera:n,body:r,draw:s,resize:o,world:a,renderer:c}=await pu(xu,e,t),l="home",h=0,d=performance.now(),u=!1,p=!1,m=!1,v=!1,g=!1,f=!1,b=0,T=-2,y=0,C=0,E=3.08,R=0,X=0,w=0,S=0,I=0,G=!1,$=0,Q=0,se=-.61,N=null,ue=0,te=0,be=0,Ee=0,Z=0,le=1,ce=0,Me="",D=!0,L=0,k=0,K=0,de=0,ae=r.root,O=G0(),Y=st("view"),M=()=>{ir.clear(),ue=te=0,N=null,st("stick").firstElementChild.style.transform=""};function he(ne){l=document.body.dataset.mode=ne;for(let[we,W]of[["cover","home"],["foot","home"],["road","walk"],["loc","walk"],["end","end"],["closeup","portrait"],["recital","poem"]])Vr(we,W===l);Vr("brand",l!=="walk"),st("words").textContent="",st("cue").textContent=""}function J(ne,we=4){st("cue").textContent=ne,ce=h+we}function ie(ne){p||(p=!0,st("fade").style.opacity=1,M(),setTimeout(()=>{ne(),d=performance.now(),Ne(0),requestAnimationFrame(()=>{p=!1,st("fade").style.opacity=0})},345))}function fe(ne){g=ne,St.pause(ne||u),dc("pauseBtn",ne?"play":"pause"),st("pauseBtn").setAttribute("aria-label",ne?"Riprendi":"Pausa")}function B(ne){u=ne,Vr("curtain",ne),M(),St.pause(u||g),d=performance.now(),st("mt").textContent=l==="home"?"Comandi":"Pausa",st("resume").textContent=l==="home"?"Indietro":"Riprendi",u?(st("resume").focus({preventScroll:!0}),st("curtain").scrollTop=0):st("resume").blur()}function P(ne){m=ne,st("auto").querySelector("span").textContent=ne?"Fermati":"Segui il sentiero",dc("auto",ne?"pause":"path"),ne&&(Q=5,C=0,E=3.08)}function U(ne=!1){St.stop(),fe(!1),Me="",he(ne?"portrait":"home"),T=29,b=nn(T),se=-.61,C=0,le=1,Ee=0,S=0,k=0,ae.visible=!0,G=!1,K=h}function H(ne=-2){St.start(),St.stop(),fe(!1),he("walk"),P(!1),T=ne,b=nn(T),I=de=S=R=w=C=y=Q=Ee=0,G=!1,E=3.08,$=T>38?3:T>25?2:T>10?1:0,Me="",J(T>42?"Accomodati sulla pietra.":"Attraversa l\u2019arco e raggiungi la siepe.",4.8)}function z(){l!=="walk"||T<46||(M(),P(!1),St.stop(),Me="",he("poem"),be=Z=0,L=T,K=b,k=0,Ee=0,G=!1,ae.visible=!0,st("time").value=0,fe(!1),St.start())}function x(){St.recite(),k=1,fe(!1)}function _(){if(l==="home"){st("start").click();return}l==="walk"?T>=46?z():P(!m):l==="poem"?fe(!g):l==="end"&&st("again").click()}function F(){l==="walk"&&(G=!G,C=0,E=3.08,J(G?"In prima persona":"In terza persona",1.5))}function V(ne,we){st(ne).onclick=W=>{W.currentTarget.blur(),we()}}V("start",()=>{St.start(),ie(()=>H())}),V("portrait",()=>ie(()=>U(!0)));function ee(){Ne(0);let ne=l==="portrait"||l==="home"?"Giacomo-Leopardi.png":"Recanati-1819.png";Y.toBlob(we=>{if(!we)return;let W=document.createElement("a");W.href=URL.createObjectURL(we),W.download=ne,document.body.appendChild(W),W.click(),W.remove(),setTimeout(()=>URL.revokeObjectURL(W.href),3e4)},"image/png")}V("photo",ee),V("back",()=>ie(()=>U())),V("home",()=>{B(!1),ie(()=>U())}),V("restart",()=>ie(()=>H())),V("summit",()=>{St.start(),B(!1),ie(()=>H(46.72))}),V("again",()=>{he("poem"),be=3,Z=0,x()}),V("stand",()=>ie(()=>H(46.35))),V("auto",_),V("sit",z),V("camera",F),V("audio",()=>{v=!v,St.mute(v),dc("audio",v?"silent":"sound"),st("audio").setAttribute("aria-label",v?"Attiva audio":"Disattiva audio")}),V("pauseBtn",()=>fe(!g)),V("options",()=>B(!0)),V("resume",()=>B(!1)),document.fullscreenEnabled||Vr("expand",!1),V("expand",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>J("Schermo intero non disponibile"))}),st("time").oninput=ne=>{k||(be=3,x()),St.seek(+ne.target.value)};function q(){o(+st("quality").value)}st("quality").onchange=q,window.addEventListener("resize",q),document.addEventListener("visibilitychange",()=>{document.hidden&&l!=="home"&&!u&&B(!0)}),window.addEventListener("blur",M),window.addEventListener("keydown",ne=>{if(window.halted||ne.altKey||ne.metaKey||ne.ctrlKey||p)return;let we=ne.code;if(we==="Escape"){l==="portrait"&&!u?st("back").click():B(!u);return}if(!u){if(we==="KeyP"&&!ne.repeat){ee();return}if(!(["Space","Enter"].includes(we)&&document.activeElement?.tagName==="BUTTON")&&!(ne.target.tagName==="INPUT"&&we.startsWith("Arrow"))){if(["Space","Enter","KeyM","KeyF","KeyC"].includes(we)){if(ne.preventDefault(),ne.repeat)return;we==="KeyC"?F():we==="KeyM"?st("audio").click():we==="KeyF"?st("expand").click():_();return}ir.add(we),l==="portrait"&&we.startsWith("Arrow")&&(se+=(we==="ArrowLeft"?-1:1)*.115)}}}),window.addEventListener("keyup",ne=>ir.delete(ne.code)),Y.onpointerdown=ne=>{!u&&!p&&(Y.setPointerCapture(ne.pointerId),N=[ne.pointerId,ne.clientX,ne.clientY])},Y.onpointermove=ne=>{if(!N||N[0]!==ne.pointerId)return;let we=(ne.clientX-N[1])/za(innerHeight,innerWidth)*3.5,W=(ne.clientY-N[2])/innerHeight;N=[ne.pointerId,ne.clientX,ne.clientY],l==="portrait"&&(se-=we,C=Wt(C+W,-.27,.29)),(l==="poem"||l==="end")&&(Z-=we),l==="walk"&&(y-=we,C=Wt(C+W*1.34,-.41,.55),Q=0)},Y.onlostpointercapture=()=>N=null,Y.onwheel=ne=>{l==="portrait"?le=Wt(le+ne.deltaY*.001,.72,1.8):E=Wt(E+ne.deltaY*.0025,1.56,4.45)};let ye=st("stick");function Te(ne){let we=ye.getBoundingClientRect(),W=(ne.clientX-we.left)/we.width-.5,me=(ne.clientY-we.top)/we.height-.5,ve=Gr(.33,zr(W,me));ue=W/ve,te=-me/ve,ye.firstElementChild.style.transform="translate("+ue*30+"px,"+-te*30+"px)"}ye.onpointerdown=ne=>{ye.setPointerCapture(ne.pointerId),Te(ne)},ye.onpointermove=ne=>{ye.hasPointerCapture(ne.pointerId)&&Te(ne)},ye.onlostpointercapture=()=>{ue=te=0,ye.firstElementChild.style.transform=""};let Ae=(ne,we)=>+(ir.has(ne)||ir.has(we)),Re=(ne,we,W,me,ve,Ce,xe)=>{n.position.set(ne,we,W),n.lookAt(me,ve,Ce),n.fov=xe,n.updateProjectionMatrix(),n.updateMatrixWorld()};function Se(ne,we,W,me,ve){ae.position.set(b,ne,-T),ae.rotation.y=we,r.pose(h,S,me,W,ve),O.set(b,ne+1,-T)}function Ie(ne,we){let W="";for(let me of ne)we>=me[0]&&(W=me[1]);st("subs").checked||(W=""),st("words").textContent!==W&&(st("words").textContent=W)}function Ne(ne){h+=ne;let we=n.aspect<.8,W=n.aspect,me=0;if(l==="home"||l==="portrait"){let ve=Ci(T),Ce=l==="home",xe=Ce?-.64+.06*zt((h-K)*.28):se,ge=Ce?1.21:le*1.04,De=-1.12+.037*zt(h*.94);Se(ve,De,.07+.033*ln(h*.69),0,0);let Fe=b+zt(De)*.085,je=-T+ln(De)*.085,We=Ce&&!we?ge*za(.287,W*.13):0;Re(Fe+zt(xe)*ge,ve+1.537+C,je+ln(xe)*ge,Fe-We*ln(xe),ve+(we?Ce?1.318:1.426:Ce?1.431:1.445),je+We*zt(xe),we?Ce?43:39:Ce?32:31),me=ge*.952}else if(l==="walk"){let ve=Ae("KeyD","ArrowRight")-Ae("KeyA","ArrowLeft")+ue,Ce=Ae("KeyW","ArrowUp")-Ae("KeyS","ArrowDown")+te,xe=Wt(zr(ve,Ce)),ge=ir.has("ShiftLeft")||ir.has("ShiftRight");xe>.08&&m&&P(!1),Q+=ne;let De=0,Fe=0,je=b,We=T;m?(De=nn(T+1.16)-b,Fe=1.16,xe=1,T>=46.82&&(P(!1),xe=0)):xe>.08&&(De=ln(y)*ve+zt(y)*Ce,Fe=ln(y)*Ce-zt(y)*ve,!N&&Q>1.68&&Ce>.5&&uc(ve)<.04&&uc(Hr(zt(y),ln(y)))<.8&&(De=nn(T+1.8)-b,Fe=1.8));let ht=Hr(De,Fe);zr(De,Fe)>.01&&(w=_u(w,ht,10,ne)),I=fc(I,xe*(ge?2.35:1.33),xe>.1?8:13,ne),T=Wt(T+ln(w)*I*ne,-5.3,47.19);let _t=T<7.5?2.29:T<11.9?1.85:T>44?1.5:2.12;b=nn(T)+Wt(b+zt(w)*I*ne-nn(T),-_t,_t);for(let[xt,en]of[[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.25,39.6],[5.9,43]])zr(xt-b,en-T)<.76&&(b=xt+Math.sign(nn(T)-xt)*Math.sqrt(.76**2-(en-T)**2));let cn=zr(b-je,T-We);de=fc(de,Wt(cn/Gr(1e-4,ne*1.21)),15,ne),S+=cn*kr*2/1.24,!N&&Q>1.38&&(m||Ce>.4&&uc(ve)<.1&&ln(y)>.68)&&(y=_u(y,Hr(nn(T+3.2)-b,3.2),3.2,ne));let vn=y-w;X=fc(X,-Wt(Hr(zt(vn),ln(vn)),-.52,.52),5,ne);let kn=nr(b,T);ae.visible=!G,Se(kn,kr-w,X,de,0);let yn=zt(y),Qt=ln(y),Pn=G?67:we?58:51;if(G){let xt=kn+1.53+.019*de*zt(2*S);Re(b,xt,-T,b+yn,xt-.071-C,-T-Qt,Pn)}else{let xt=E*(we?1.13:1),en=we?.06:.34,Mn=b-xt*yn+en*Qt,Xt=T-xt*Qt-en*yn;Xt<12.2&&(Mn=Wt(Mn,-2.39,2.54)),Xt<-7.67&&(Xt=-7.67),Xt<10.1&&T>7.9&&(Mn=Wt(Mn,-1.93,1.93)),Xt>49.25&&(Xt=49.25);let ka=[[-4.4,14.7],[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.25,39.6],[5.9,43]];for(let[Ns,A]of ka){let re=Mn-b,pe=Xt-T,_e=re*re+pe*pe,oe=Wt(((Ns-b)*re+(A-T)*pe)/Math.max(.01,_e));if(zr(b+oe*re-Ns,T+oe*pe-A)<.52){let Le=Gr(.17,oe-.55/Math.sqrt(_e));Mn=b+re*Le,Xt=T+pe*Le}}let Va=kn+1.02+za(.12,Ci(T+2.74)-Ci(T))*.79,Ga=Gr(nr(Mn,Xt)+.32,kn+1.02+xt*(.222+C));Re(Mn,Ga,-Xt,b+yn*.24+en*Qt,Va,-T-Qt*.24+en*yn,Pn)}let Zn=T<11?"Il borgo":T<30?"Il sentiero":T<43?"L\u2019ermo colle":"La siepe";st("sceneName").textContent!==Zn&&(st("sceneName").textContent=Zn),st("progress").style.width=Wt((T+2)/48)*100+"%",Vr("sit",T>=46),Vr("auto",T<46),T>46&&!f&&(J("Siediti davanti alla siepe."),f=!0),T<45&&(f=!1);let Vn=[[.15,"prologo"],[15,"sensi"],[31,"vista"]];if(Me){let xt=St.time();Ie(Oa[Me].slice(1),xt),xt>=St.duration()-.02&&(st("words").textContent="",Me="",St.stop())}!Me&&$<Vn.length&&T>Vn[$][0]&&(Me=Vn[$++][1],St.memory(Me)),St.update(h,de,Wt((T+2)/50),S)}else{g||(be+=ne);let ve=Us(be/1.16);b=K*(1-ve),T=L+(48-L)*ve,Ee=Us((be-1.05)/1.22);let Ce=St.time();be>=2.78&&!k&&l==="poem"&&x();let xe=Ci(T),ge=w+Hr(zt(-w),ln(-w))*ve;ae.visible=!0,Se(xe,kr-ge,-.1*zt(h*.54),.93*zt(ve*kr),Ee),S+=ne*9.4*zt(ve*kr);let De=Us((Ce-2.45)/30),Fe=Z+.21+1.9*Us((be+Ce*.26)/10)+.31*De,je=(3.3-.98*Us(be/7)-.67*De)*(we?1.26:1),We=xe+1.63-.45*Ee+.15*zt(kr*De),ht=b-.12*Ee,_t=xe+1.09-.16*Ee+.153*De,cn=Gr(-49.42,-T+ln(Fe)*je);Re(b+zt(Fe)*je,We,cn,ht,_t,-T-.05,49-16*De),me=je*.97,l==="poem"&&k&&(Ie(mu,Ce),st("time").value=Ce,Ce>=39.29&&(he("end"),St.stop(),k=0,Z=0)),l==="end"&&(Re(b+2.74,xe+1.39,-49.08,b-.5,xe+1.06,-47.45,39),me=2.94),St.update(h,0,1,S)}st("cue").style.opacity=h<ce?"1":"0",s(h,O,me)}function Pe(ne){if(window.halted){St.pause(!0);return}let we=Wt((ne-d)/1e3,0,.125);d=ne,!p&&!u&&!document.hidden&&!(g&&l==="poem"&&!N)&&Ne(we),requestAnimationFrame(Pe)}if(i==="portrait"?U(!0):H(i==="summit"?46.72:-2),Ne(0),window.halted){St.pause(!0);return}window.gameReady(e),d=performance.now(),requestAnimationFrame(Pe)}window.stopWorld=()=>{St.stop(),St.pause(!0)};window.runScene=H0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

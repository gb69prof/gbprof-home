(()=>{var zf=0,Zu=1,kf=2;var ta=1,Ll=2,qi=3,Ui=0,Mn=1,ut=2,ur=0,$r=1,Dr=2,Ju=3,$u=4,Vf=5,Cr=100,Gf=101,Hf=102,Wf=103,Xf=104,qf=200,Yf=201,Zf=202,Jf=203,ol=204,al=205,$f=206,Kf=207,jf=208,Qf=209,ed=210,td=211,nd=212,id=213,rd=214,Dl=0,Ul=1,Nl=2,Kr=3,Fl=4,Bl=5,Ol=6,zl=7,kl=0,sd=1,od=2,hr=0,ad=1,ld=2,cd=3,ud=4,hd=5,Vl=6,fd=7,Ou="attached",dd="detached",Ku=300,as=301,ls=302,Gl=303,Hl=304,na=306,un=1e3,Er=1001,ll=1002,ii=1003,pd=1004;var ia=1005;var qn=1006,Wl=1007;var Yi=1008;var hi=1009,ju=1010,Qu=1011,io=1012,Xl=1013,Ur=1014,bi=1015,Nr=1016,ql=1017,Yl=1018,ro=1020,eh=35902,th=35899,nh=1021,ih=1022,Jn=1023,Ys=1026,so=1027,Zl=1028,Jl=1029,rh=1030,$l=1031;var Kl=1033,ra=33776,sa=33777,oa=33778,aa=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,rc=37496,sc=37808,oc=37809,ac=37810,lc=37811,cc=37812,uc=37813,hc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,yc=36494,bc=36495,Mc=36283,Sc=36284,wc=36285,Tc=36286;var Fo=2300,cl=2301,sl=2302,zu=2400,ku=2401,Vu=2402;var md=3200,Fr=3201;var Ac=0,gd=1,In="",Gt="srgb",jr="srgb-linear",Bo="linear",Wt="srgb";var Jr=7680;var Gu=519,xd=512,_d=513,vd=514,sh=515,yd=516,bd=517,Md=518,Sd=519,Hu=35044;var oh="300 es",Di=2e3,Oo=2001;var or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var au=Math.PI/180,ul=180/Math.PI;function oo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function a0(i,e){return(i%e+e)%e}function lu(i,e,t){return(1-t)*i+t*e}function Eo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],p=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==p||c!==f||d!==m){let g=1-a,h=l*p+c*f+d*m+u*_,w=h>=0?1:-1,A=1-h*h;if(A>Number.EPSILON){let b=Math.sqrt(A),M=Math.atan2(b,h*w);g=Math.sin(g*M)/b,a=Math.sin(a*M)/b}let y=a*w;if(l=l*g+p*y,c=c*g+f*y,d=d*g+m*y,u=u*g+_*y,g===1-a){let b=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=b,c*=b,d*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[o],p=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+d*u+l*f-c*p,e[t+1]=l*m+d*p+c*u-a*f,e[t+2]=c*m+d*f+a*p-l*u,e[t+3]=d*m-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(r/2),u=a(s/2),p=l(n/2),f=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=p*d*u+c*f*m,this._y=c*f*u-p*d*m,this._z=c*d*m+p*f*u,this._w=c*d*u-p*f*m;break;case"YXZ":this._x=p*d*u+c*f*m,this._y=c*f*u-p*d*m,this._z=c*d*m-p*f*u,this._w=c*d*u+p*f*m;break;case"ZXY":this._x=p*d*u-c*f*m,this._y=c*f*u+p*d*m,this._z=c*d*m+p*f*u,this._w=c*d*u-p*f*m;break;case"ZYX":this._x=p*d*u-c*f*m,this._y=c*f*u+p*d*m,this._z=c*d*m-p*f*u,this._w=c*d*u+p*f*m;break;case"YZX":this._x=p*d*u+c*f*m,this._y=c*f*u+p*d*m,this._z=c*d*m-p*f*u,this._w=c*d*u-p*f*m;break;case"XZY":this._x=p*d*u-c*f*m,this._y=c*f*u-p*d*m,this._z=c*d*m+p*f*u,this._w=c*d*u+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-r*a,this._w=o*d-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,p=Math.sin(t*d)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xe=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),d=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new xe,af=new an,dt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],p=n[2],f=n[5],m=n[8],_=r[0],g=r[3],h=r[6],w=r[1],A=r[4],y=r[7],b=r[2],M=r[5],N=r[8];return s[0]=o*_+a*w+l*b,s[3]=o*g+a*A+l*M,s[6]=o*h+a*y+l*N,s[1]=c*_+d*w+u*b,s[4]=c*g+d*A+u*M,s[7]=c*h+d*y+u*N,s[2]=p*_+f*w+m*b,s[5]=p*g+f*A+m*M,s[8]=p*h+f*y+m*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*s*d+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,p=a*l-d*s,f=c*s-o*l,m=t*u+n*p+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(r*c-d*n)*_,e[2]=(a*n-r*o)*_,e[3]=p*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uu.makeScale(e,t)),this}rotate(e){return this.premultiply(uu.makeRotation(-e)),this}translate(e,t){return this.premultiply(uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uu=new dt;function ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=zo("canvas");return i.style.display="block",i}var lf={};function Zs(i){i in lf||(lf[i]=!0,console.warn(i))}function Td(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var cf=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Wt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===In?Bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var Dt=l0();function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=zo("canvas")),Ds.width=e.width,Ds.height=e.height;let r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,Js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hu(r[o].image)):s.push(hu(r[o]))}else s=hu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,fu=new xe,Fn=class i extends or{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Er,r=Er,s=qn,o=Yi,a=Jn,l=hi,c=i.DEFAULT_ANISOTROPY,d=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=oo(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Ku;Fn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],p=l[1],f=l[5],m=l[9],_=l[2],g=l[6],h=l[10];if(Math.abs(d-p)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,y=(f+1)/2,b=(h+1)/2,M=(d+p)/4,N=(u+_)/4,B=(m+g)/4;return A>y&&A>b?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=M/n,s=N/n):y>b?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=M/r,s=B/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=N/s,r=B/s),this.set(n,r,s,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(p-d)*(p-d));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-_)/w,this.z=(p-d)/w,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Fn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(e=new xe(1/0,1/0,1/0),t=new xe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(s,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),Na.subVectors(this.max,Co),Us.subVectors(e.a,Co),Ns.subVectors(e.b,Co),Fs.subVectors(e.c,Co),yr.subVectors(Ns,Us),br.subVectors(Fs,Ns),Xr.subVectors(Us,Fs);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-Xr.z,Xr.y,yr.z,0,-yr.x,br.z,0,-br.x,Xr.z,0,-Xr.x,-yr.y,yr.x,0,-br.y,br.x,0,-Xr.y,Xr.x,0];return!du(t,Us,Ns,Fs,Na)||(t=[1,0,0,0,1,0,0,0,1],!du(t,Us,Ns,Fs,Na))?!1:(Fa.crossVectors(yr,br),t=[Fa.x,Fa.y,Fa.z],du(t,Us,Ns,Fs,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new xe,new xe,new xe,new xe,new xe,new xe,new xe,new xe],Ii=new xe,Ua=new Ni,Us=new xe,Ns=new xe,Fs=new xe,yr=new xe,br=new xe,Xr=new xe,Co=new xe,Na=new xe,Fa=new xe,qr=new xe;function du(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){qr.fromArray(i,s);let a=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=t.dot(qr),d=n.dot(qr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var h0=new Ni,Ro=new xe,pu=new xe,ri=class{constructor(e=new xe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):h0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ro,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(pu)),this.expandByPoint(Ro.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tr=new xe,mu=new xe,Ba=new xe,Mr=new xe,gu=new xe,Oa=new xe,xu=new xe,Qr=class{constructor(e=new xe,t=new xe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mu.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(mu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=Mr.dot(this.direction),l=-Mr.dot(Ba),c=Mr.lengthSq(),d=Math.abs(1-o*o),u,p,f,m;if(d>0)if(u=o*l-a,p=o*a-l,m=s*d,u>=0)if(p>=-m)if(p<=m){let _=1/d;u*=_,p*=_,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mu).addScaledVector(Ba,p),f}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),d>=0?(s=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,r,s){gu.subVectors(t,e),Oa.subVectors(n,e),xu.crossVectors(gu,Oa);let o=this.direction.dot(xu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mr.subVectors(this.origin,e);let l=a*this.direction.dot(Oa.crossVectors(Mr,Oa));if(l<0)return null;let c=a*this.direction.dot(gu.cross(Mr));if(c<0||l+c>o)return null;let d=-a*Mr.dot(xu);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,r,s,o,a,l,c,d,u,p,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,d,u,p,f,m,_,g)}set(e,t,n,r,s,o,a,l,c,d,u,p,f,m,_,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=p,h[3]=f,h[7]=m,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*d,f=o*u,m=a*d,_=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*d,f=l*u,m=c*d,_=c*u;t[0]=p+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-m,t[6]=_+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*d,f=l*u,m=c*d,_=c*u;t[0]=p-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*d,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*d,f=o*u,m=a*d,_=a*u;t[0]=l*d,t[4]=m*c-f,t[8]=p*c+_,t[1]=l*u,t[5]=_*c+p,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*d,t[4]=_-p*u,t[8]=m*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+m,t[10]=p-_*u}else if(e.order==="XZY"){let p=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=p*u+_,t[5]=o*d,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*d,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,d0)}lookAt(e,t,n){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Sr.crossVectors(n,li),Sr.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Sr.crossVectors(n,li)),Sr.normalize(),za.crossVectors(li,Sr),r[0]=Sr.x,r[4]=za.x,r[8]=li.x,r[1]=Sr.y,r[5]=za.y,r[9]=li.y,r[2]=Sr.z,r[6]=za.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],p=n[9],f=n[13],m=n[2],_=n[6],g=n[10],h=n[14],w=n[3],A=n[7],y=n[11],b=n[15],M=r[0],N=r[4],B=r[8],E=r[12],x=r[1],P=r[5],F=r[9],W=r[13],k=r[2],X=r[6],D=r[10],re=r[14],j=r[3],pe=r[7],me=r[11],Te=r[15];return s[0]=o*M+a*x+l*k+c*j,s[4]=o*N+a*P+l*X+c*pe,s[8]=o*B+a*F+l*D+c*me,s[12]=o*E+a*W+l*re+c*Te,s[1]=d*M+u*x+p*k+f*j,s[5]=d*N+u*P+p*X+f*pe,s[9]=d*B+u*F+p*D+f*me,s[13]=d*E+u*W+p*re+f*Te,s[2]=m*M+_*x+g*k+h*j,s[6]=m*N+_*P+g*X+h*pe,s[10]=m*B+_*F+g*D+h*me,s[14]=m*E+_*W+g*re+h*Te,s[3]=w*M+A*x+y*k+b*j,s[7]=w*N+A*P+y*X+b*pe,s[11]=w*B+A*F+y*D+b*me,s[15]=w*E+A*W+y*re+b*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],p=e[10],f=e[14],m=e[3],_=e[7],g=e[11],h=e[15];return m*(+s*l*u-r*c*u-s*a*p+n*c*p+r*a*f-n*l*f)+_*(+t*l*f-t*c*p+s*o*p-r*o*f+r*c*d-s*l*d)+g*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*d-n*c*d)+h*(-r*a*d-t*l*u+t*a*p+r*o*u-n*o*p+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],p=e[10],f=e[11],m=e[12],_=e[13],g=e[14],h=e[15],w=u*g*c-_*p*c+_*l*f-a*g*f-u*l*h+a*p*h,A=m*p*c-d*g*c-m*l*f+o*g*f+d*l*h-o*p*h,y=d*_*c-m*u*c+m*a*f-o*_*f-d*a*h+o*u*h,b=m*u*l-d*_*l-m*a*p+o*_*p+d*a*g-o*u*g,M=t*w+n*A+r*y+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/M;return e[0]=w*N,e[1]=(_*p*s-u*g*s-_*r*f+n*g*f+u*r*h-n*p*h)*N,e[2]=(a*g*s-_*l*s+_*r*c-n*g*c-a*r*h+n*l*h)*N,e[3]=(u*l*s-a*p*s-u*r*c+n*p*c+a*r*f-n*l*f)*N,e[4]=A*N,e[5]=(d*g*s-m*p*s+m*r*f-t*g*f-d*r*h+t*p*h)*N,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*h-t*l*h)*N,e[7]=(o*p*s-d*l*s+d*r*c-t*p*c-o*r*f+t*l*f)*N,e[8]=y*N,e[9]=(m*u*s-d*_*s-m*n*f+t*_*f+d*n*h-t*u*h)*N,e[10]=(o*_*s-m*a*s+m*n*c-t*_*c-o*n*h+t*a*h)*N,e[11]=(d*a*s-o*u*s-d*n*c+t*u*c+o*n*f-t*a*f)*N,e[12]=b*N,e[13]=(d*_*r-m*u*r+m*n*p-t*_*p-d*n*g+t*u*g)*N,e[14]=(m*a*r-o*_*r-m*n*l+t*_*l+o*n*g-t*a*g)*N,e[15]=(o*u*r-d*a*r+d*n*l-t*u*l-o*n*p+t*a*p)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+n,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,p=s*c,f=s*d,m=s*u,_=o*d,g=o*u,h=a*u,w=l*c,A=l*d,y=l*u,b=n.x,M=n.y,N=n.z;return r[0]=(1-(_+h))*b,r[1]=(f+y)*b,r[2]=(m-A)*b,r[3]=0,r[4]=(f-y)*M,r[5]=(1-(p+h))*M,r[6]=(g+w)*M,r[7]=0,r[8]=(m+A)*N,r[9]=(g-w)*N,r[10]=(1-(p+_))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Bs.set(r[0],r[1],r[2]).length(),o=Bs.set(r[4],r[5],r[6]).length(),a=Bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pi.copy(this);let c=1/s,d=1/o,u=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=d,Pi.elements[5]*=d,Pi.elements[6]*=d,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Di,l=!1){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Di)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Oo)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Di,l=!1){let c=this.elements,d=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Di)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Oo)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bs=new xe,Pi=new ot,f0=new xe(0,0,0),d0=new xe(1,1,1),Sr=new xe,za=new xe,li=new xe,hf=new ot,ff=new an,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p0=0,df=new xe,Os=new an,nr=new ot,ka=new xe,Io=new xe,m0=new xe,g0=new an,pf=new xe(1,0,0),mf=new xe(0,1,0),gf=new xe(0,0,1),xf={type:"added"},x0={type:"removed"},zs={type:"childadded",child:null},_u={type:"childremoved",child:null},dn=class i extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new xe,t=new hn,n=new an,r=new xe(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new dt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Io,ka,this.up):nr.lookAt(ka,Io,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Os.setFromRotationMatrix(nr),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x0),_u.child=e,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,m0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,g0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};dn.DEFAULT_UP=new xe(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new xe,ir=new xe,vu=new xe,rr=new xe,ks=new xe,Vs=new xe,_f=new xe,yu=new xe,bu=new xe,Mu=new xe,Su=new Ot,wu=new Ot,Tu=new Ot,Ar=class i{constructor(e=new xe,t=new xe,n=new xe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Li.subVectors(e,t),r.cross(Li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Li.subVectors(r,t),ir.subVectors(n,t),vu.subVectors(e,t);let o=Li.dot(Li),a=Li.dot(ir),l=Li.dot(vu),c=ir.dot(ir),d=ir.dot(vu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(c*l-a*d)*p,m=(o*d-a*l)*p;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Su.setScalar(0),wu.setScalar(0),Tu.setScalar(0),Su.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,n),Tu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Su,s.x),o.addScaledVector(wu,s.y),o.addScaledVector(Tu,s.z),o}static isFrontFacing(e,t,n,r){return Li.subVectors(n,t),ir.subVectors(e,t),Li.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Li.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ks.subVectors(r,n),Vs.subVectors(s,n),yu.subVectors(e,n);let l=ks.dot(yu),c=Vs.dot(yu);if(l<=0&&c<=0)return t.copy(n);bu.subVectors(e,r);let d=ks.dot(bu),u=Vs.dot(bu);if(d>=0&&u<=d)return t.copy(r);let p=l*u-d*c;if(p<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(ks,o);Mu.subVectors(e,s);let f=ks.dot(Mu),m=Vs.dot(Mu);if(m>=0&&f<=m)return t.copy(s);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Vs,a);let g=d*m-f*u;if(g<=0&&u-d>=0&&f-m>=0)return _f.subVectors(s,r),a=(u-d)/(u-d+(f-m)),t.copy(r).addScaledVector(_f,a);let h=1/(g+_+p);return o=_*h,a=p*h,t.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Au(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=a0(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Au(o,s,e+1/3),this.g=Au(o,s,e),this.b=Au(o,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Dt.workingToColorSpace(Wn.copy(this),e),Math.round(Tt(Wn.r*255,0,255))*65536+Math.round(Tt(Wn.g*255,0,255))*256+Math.round(Tt(Wn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Gt){Dt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,r=Wn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Va);let n=lu(wr.h,Va.h,t),r=lu(wr.s,Va.s,t),s=lu(wr.l,Va.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ke;ke.NAMES=Ad;var _0=0,Fi=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=$r,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==Cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yn=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _n=new xe,Ga=new Ze,v0=0,on=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Eo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ni(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),n=ni(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),n=ni(n,this.array),r=ni(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),n=ni(n,this.array),r=ni(r,this.array),s=ni(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hu&&(e.usage=this.usage),e}};var ar=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},y0=0,_i=new ot,Eu=new dn,Gs=new xe,ci=new Ni,Po=new Ni,Cn=new xe,nt=class i extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?Go:ar)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new dt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new xe(-1/0,-1/0,-1/0),new xe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new xe,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ci.min,Po.min),ci.expandByPoint(Cn),Cn.addVectors(ci.max,Po.max),ci.expandByPoint(Cn)):(ci.expandByPoint(Po.min),ci.expandByPoint(Po.max))}ci.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Cn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Cn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),Cn.add(Gs)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new xe,l[B]=new xe;let c=new xe,d=new xe,u=new xe,p=new Ze,f=new Ze,m=new Ze,_=new xe,g=new xe;function h(B,E,x){c.fromBufferAttribute(n,B),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,x),p.fromBufferAttribute(s,B),f.fromBufferAttribute(s,E),m.fromBufferAttribute(s,x),d.sub(c),u.sub(c),f.sub(p),m.sub(p);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(P),a[B].add(_),a[E].add(_),a[x].add(_),l[B].add(g),l[E].add(g),l[x].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,E=w.length;B<E;++B){let x=w[B],P=x.start,F=x.count;for(let W=P,k=P+F;W<k;W+=3)h(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let A=new xe,y=new xe,b=new xe,M=new xe;function N(B){b.fromBufferAttribute(r,B),M.copy(b);let E=a[B];A.copy(E),A.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(M,E);let P=y.dot(l[B])<0?-1:1;o.setXYZW(B,A.x,A.y,A.z,P)}for(let B=0,E=w.length;B<E;++B){let x=w[B],P=x.start,F=x.count;for(let W=P,k=P+F;W<k;W+=3)N(e.getX(W+0)),N(e.getX(W+1)),N(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new xe,s=new xe,o=new xe,a=new xe,l=new xe,c=new xe,d=new xe,u=new xe;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,p=new c.constructor(l.length*d),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let h=0;h<d;h++)p[m++]=c[f++]}return new on(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let p=c[d],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let p=0,f=u.length;p<f;p++)d.push(u[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new ot,Yr=new Qr,Ha=new ri,yf=new xe,Wa=new xe,Xa=new xe,qa=new xe,Cu=new xe,Ya=new xe,bf=new xe,Za=new xe,et=class extends dn{constructor(e=new nt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(Cu.fromBufferAttribute(u,e),o?Ya.addScaledVector(Cu,d):Ya.addScaledVector(Cu.sub(t),d))}t.add(Ya)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),!(Ha.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Ha,yf)===null||Yr.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let g=p[m],h=o[g.materialIndex],w=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=w,b=A;y<b;y+=3){let M=a.getX(y),N=a.getX(y+1),B=a.getX(y+2);r=Ja(this,h,e,n,c,d,u,M,N,B),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,h=_;g<h;g+=3){let w=a.getX(g),A=a.getX(g+1),y=a.getX(g+2);r=Ja(this,o,e,n,c,d,u,w,A,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let g=p[m],h=o[g.materialIndex],w=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=w,b=A;y<b;y+=3){let M=y,N=y+1,B=y+2;r=Ja(this,h,e,n,c,d,u,M,N,B),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,h=_;g<h;g+=3){let w=g,A=g+1,y=g+2;r=Ja(this,o,e,n,c,d,u,w,A,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function b0(i,e,t,n,r,s,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ui,a),l===null)return null;Za.copy(a),Za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:i}}function Ja(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Wa),i.getVertexPosition(l,Xa),i.getVertexPosition(c,qa);let d=b0(i,e,t,n,Wa,Xa,qa,bf);if(d){let u=new xe;Ar.getBarycoord(bf,Wa,Xa,qa,u),r&&(d.uv=Ar.getInterpolatedAttribute(r,a,l,c,u,new Ze)),s&&(d.uv1=Ar.getInterpolatedAttribute(s,a,l,c,u,new Ze)),o&&(d.normal=Ar.getInterpolatedAttribute(o,a,l,c,u,new xe),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new xe,materialIndex:0};Ar.getNormal(Wa,Xa,qa,p.normal),d.face=p,d.barycoord=u}return d}var tn=class i extends nt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function m(_,g,h,w,A,y,b,M,N,B,E){let x=y/N,P=b/B,F=y/2,W=b/2,k=M/2,X=N+1,D=B+1,re=0,j=0,pe=new xe;for(let me=0;me<D;me++){let Te=me*P-W;for(let se=0;se<X;se++){let ge=se*x-F;pe[_]=ge*w,pe[g]=Te*A,pe[h]=k,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[g]=0,pe[h]=M>0?1:-1,d.push(pe.x,pe.y,pe.z),u.push(se/N),u.push(1-me/B),re+=1}}for(let me=0;me<B;me++)for(let Te=0;Te<N;Te++){let se=p+Te+X*me,ge=p+Te+X*(me+1),_e=p+(Te+1)+X*(me+1),J=p+(Te+1)+X*me;l.push(se,ge,J),l.push(ge,_e,J),j+=6}a.addGroup(f,j,E),f+=j,p+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let r in n)e[r]=n[r]}return e}function M0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Ed={clone:cs,merge:Xn},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ho=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tr=new xe,Mf=new Ze,Sf=new Ze,Nn=class extends Ho{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(au*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Ws=1,pl=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nn(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let s=new Nn(Hs,Ws,e,t);s.layers=this.layers,this.add(s);let o=new Nn(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new Nn(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let l=new Nn(Hs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Hs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,p,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wo=class extends Fn{constructor(e=[],t=as,n,r,s,o,a,l,c,d){super(e,t,n,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tn(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ur});s.uniforms.tEquirect.value=t;let o=new et(r,s),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=qn),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Rt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new xe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new xe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new xe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new xe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),h=this._getHandJoint(c,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=d.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wf=new xe,Tf=new Ot,Af=new Ot,A0=new xe,Ef=new ot,$a=new xe,Ru=new ri,Cf=new ot,Iu=new Qr,qo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$a),this.boundingSphere.expandByPoint($a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(r),e.ray.intersectsSphere(Ru)!==!1&&(Cf.copy(r).invert(),Iu.copy(e.ray).applyMatrix4(Cf),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Tf.fromBufferAttribute(r.attributes.skinIndex,e),Af.fromBufferAttribute(r.attributes.skinWeight,e),wf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Af.getComponent(s);if(o!==0){let a=Tf.getComponent(s);Ef.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(A0.copy(wf).applyMatrix4(Ef),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},lr=class extends Fn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=ii,d=ii,u,p){super(null,o,a,l,c,d,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new ot,E0=new ot,es=class i{constructor(e=[],t=[]){this.uuid=oo(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:E0;Rf.multiplyMatrices(a,t[s]),Rf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new lr(t,e,e,Jn,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Rr),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},js=class extends on{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new ot,If=new ot,Ka=[],Pf=new Ni,C0=new ot,Lo=new et,Do=new ri,ts=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Pf.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Do.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),e.ray.intersectsSphere(Do)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),If.multiplyMatrices(n,Xs),Lo.matrixWorld=If,Lo.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=s,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(r*this.count),r,this.count,Zl,bi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pu=new xe,R0=new xe,I0=new dt,Wi=class{constructor(e=new xe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pu.subVectors(n,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I0.getNormalMatrix(e),r=this.coplanarPoint(Pu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new ri,P0=new Ze(.5,.5),ja=new xe,Qs=class{constructor(e=new Wi,t=new Wi,n=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],d=s[4],u=s[5],p=s[6],f=s[7],m=s[8],_=s[9],g=s[10],h=s[11],w=s[12],A=s[13],y=s[14],b=s[15];if(r[0].setComponents(c-o,f-d,h-m,b-w).normalize(),r[1].setComponents(c+o,f+d,h+m,b+w).normalize(),r[2].setComponents(c+a,f+u,h+_,b+A).normalize(),r[3].setComponents(c-a,f-u,h-_,b-A).normalize(),n)r[4].setComponents(l,p,g,y).normalize(),r[5].setComponents(c-l,f-p,h-g,b-y).normalize();else if(r[4].setComponents(c-l,f-p,h-g,b-y).normalize(),t===Di)r[5].setComponents(c+l,f+p,h+g,b+y).normalize();else if(t===Oo)r[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=P0.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new xe,xl=new xe,Lf=new ot,Uo=new Qr,Qa=new ri,Lu=new xe,Df=new xe,Yo=class extends dn{constructor(e=new nt,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)gl.fromBufferAttribute(t,r-1),xl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Qa.radius+=s,e.ray.intersectsSphere(Qa)===!1)return;Lf.copy(r).invert(),Uo.copy(e.ray).applyMatrix4(Lf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let h=d.getX(_),w=d.getX(_+1),A=el(this,e,Uo,l,h,w,_);A&&t.push(A)}if(this.isLineLoop){let _=d.getX(m-1),g=d.getX(f),h=el(this,e,Uo,l,_,g,m-1);h&&t.push(h)}}else{let f=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let h=el(this,e,Uo,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=el(this,e,Uo,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function el(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(gl.fromBufferAttribute(a,r),xl.fromBufferAttribute(a,s),t.distanceSqToSegment(gl,xl,Lu,Df)>n)return;Lu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lu);if(!(c<e.near||c>e.far))return{distance:c,point:Df.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _l=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uf=new ot,Wu=new Qr,tl=new ri,nl=new xe,ns=class extends dn{constructor(e=new nt,t=new _l){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=s,e.ray.intersectsSphere(tl)===!1)return;Uf.copy(r).invert(),Wu.copy(e.ray).applyMatrix4(Uf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=p,_=f;m<_;m++){let g=c.getX(m);nl.fromBufferAttribute(u,g),Nf(nl,g,l,r,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=p,_=f;m<_;m++)nl.fromBufferAttribute(u,m),Nf(nl,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nf(i,e,t,n,r,s,o){let a=Wu.distanceSqToPoint(i);if(a<t){let l=new xe;Wu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yn=class extends Fn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},is=class extends Fn{constructor(e,t,n=Ur,r,s,o,a=ii,l=ii,c,d=Ys,u=1){if(d!==Ys&&d!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zo=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Jo=class i extends nt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new xe,d=new Ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends nt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],p=[],f=[],m=0,_=[],g=n/2,h=0;w(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(f,2));function w(){let y=new xe,b=new xe,M=0,N=(t-e)/n;for(let B=0;B<=s;B++){let E=[],x=B/s,P=x*(t-e)+e;for(let F=0;F<=r;F++){let W=F/r,k=W*l+a,X=Math.sin(k),D=Math.cos(k);b.x=P*X,b.y=-x*n+g,b.z=P*D,u.push(b.x,b.y,b.z),y.set(X,N,D).normalize(),p.push(y.x,y.y,y.z),f.push(W,1-x),E.push(m++)}_.push(E)}for(let B=0;B<r;B++)for(let E=0;E<s;E++){let x=_[E][B],P=_[E+1][B],F=_[E+1][B+1],W=_[E][B+1];(e>0||E!==0)&&(d.push(x,P,W),M+=3),(t>0||E!==s-1)&&(d.push(P,F,W),M+=3)}c.addGroup(h,M,0),h+=M}function A(y){let b=m,M=new Ze,N=new xe,B=0,E=y===!0?e:t,x=y===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,g*x,0),p.push(0,x,0),f.push(.5,.5),m++;let P=m;for(let F=0;F<=r;F++){let k=F/r*l+a,X=Math.cos(k),D=Math.sin(k);N.x=E*D,N.y=g*x,N.z=E*X,u.push(N.x,N.y,N.z),p.push(0,x,0),M.x=X*.5+.5,M.y=D*.5*x+.5,f.push(M.x,M.y),m++}for(let F=0;F<r;F++){let W=b+F,k=P+F;y===!0?d.push(k,k+1,W):d.push(k+1,k,W),B+=3}c.addGroup(h,B,y===!0?1:2),h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class i extends Jt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class i extends nt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),d(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let A=new xe,y=new xe,b=new xe;for(let M=0;M<t.length;M+=3)f(t[M+0],A),f(t[M+1],y),f(t[M+2],b),l(A,y,b,w)}function l(w,A,y,b){let M=b+1,N=[];for(let B=0;B<=M;B++){N[B]=[];let E=w.clone().lerp(y,B/M),x=A.clone().lerp(y,B/M),P=M-B;for(let F=0;F<=P;F++)F===0&&B===M?N[B][F]=E:N[B][F]=E.clone().lerp(x,F/P)}for(let B=0;B<M;B++)for(let E=0;E<2*(M-B)-1;E++){let x=Math.floor(E/2);E%2===0?(p(N[B][x+1]),p(N[B+1][x]),p(N[B][x])):(p(N[B][x+1]),p(N[B+1][x+1]),p(N[B+1][x]))}}function c(w){let A=new xe;for(let y=0;y<s.length;y+=3)A.x=s[y+0],A.y=s[y+1],A.z=s[y+2],A.normalize().multiplyScalar(w),s[y+0]=A.x,s[y+1]=A.y,s[y+2]=A.z}function d(){let w=new xe;for(let A=0;A<s.length;A+=3){w.x=s[A+0],w.y=s[A+1],w.z=s[A+2];let y=g(w)/2/Math.PI+.5,b=h(w)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){let A=o[w+0],y=o[w+2],b=o[w+4],M=Math.max(A,y,b),N=Math.min(A,y,b);M>.9&&N<.1&&(A<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),b<.2&&(o[w+4]+=1))}}function p(w){s.push(w.x,w.y,w.z)}function f(w,A){let y=w*3;A.x=e[y+0],A.y=e[y+1],A.z=e[y+2]}function m(){let w=new xe,A=new xe,y=new xe,b=new xe,M=new Ze,N=new Ze,B=new Ze;for(let E=0,x=0;E<s.length;E+=9,x+=6){w.set(s[E+0],s[E+1],s[E+2]),A.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),M.set(o[x+0],o[x+1]),N.set(o[x+2],o[x+3]),B.set(o[x+4],o[x+5]),b.copy(w).add(A).add(y).divideScalar(3);let P=g(b);_(M,x+0,w,P),_(N,x+2,A,P),_(B,x+4,y,P)}}function _(w,A,y,b){b<0&&w.x===1&&(o[A]=w.x-1),y.x===0&&y.z===0&&(o[A]=b/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function h(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ko=class i extends to{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var vl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let d=n[r],p=n[r+1]-d,f=(o-d)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ze:new xe);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new xe,r=[],s=[],o=[],a=new xe,l=new ot;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new xe)}s[0]=new xe,o[0]=new xe;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Tt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Tt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function ch(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let p=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;p*=d,f*=d,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var il=new xe,Du=new ch,Uu=new ch,Nu=new ch,rs=class extends vl{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new xe){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(il.subVectors(r[0],r[1]).add(r[0]),c=il);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(il.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=il),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(d),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Du.initNonuniformCatmullRom(c.x,u.x,p.x,d.x,m,_,g),Uu.initNonuniformCatmullRom(c.y,u.y,p.y,d.y,m,_,g),Nu.initNonuniformCatmullRom(c.z,u.z,p.z,d.z,m,_,g)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(c.x,u.x,p.x,d.x,this.tension),Uu.initCatmullRom(c.y,u.y,p.y,d.y,this.tension),Nu.initCatmullRom(c.z,u.z,p.z,d.z,this.tension));return n.set(Du.calc(l),Uu.calc(l),Nu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var si=class i extends to{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cr=class i extends nt{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Tt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new xe,p=new Ze,f=new xe,m=new xe,_=new xe,g=0,h=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,h=e[w+1].y-e[w].y,f.x=h*1,f.y=-g,f.z=h*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[w+1].x-e[w].x,h=e[w+1].y-e[w].y,f.x=h*1,f.y=-g,f.z=h*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let w=0;w<=t;w++){let A=n+w*d*r,y=Math.sin(A),b=Math.cos(A);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*b,o.push(u.x,u.y,u.z),p.x=w/t,p.y=M/(e.length-1),a.push(p.x,p.y);let N=l[3*M+0]*y,B=l[3*M+1],E=l[3*M+0]*b;c.push(N,B,E)}}for(let w=0;w<t;w++)for(let A=0;A<e.length-1;A++){let y=A+w*e.length,b=y,M=y+e.length,N=y+e.length+1,B=y+1;s.push(b,M,B),s.push(N,B,M)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},yi=class i extends to{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sn=class i extends nt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,d=l+1,u=e/a,p=t/l,f=[],m=[],_=[],g=[];for(let h=0;h<d;h++){let w=h*p-o;for(let A=0;A<c;A++){let y=A*u-s;m.push(y,-w,0),_.push(0,0,1),g.push(A/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){let A=w+c*h,y=w+c*(h+1),b=w+1+c*(h+1),M=w+1+c*h;f.push(A,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class i extends nt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new xe,p=new xe,f=[],m=[],_=[],g=[];for(let h=0;h<=n;h++){let w=[],A=h/n,y=0;h===0&&o===0?y=.5/t:h===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+A*a),u.y=e*Math.cos(o+A*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+A*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),g.push(M+y,1-A),w.push(c++)}d.push(w)}for(let h=0;h<n;h++)for(let w=0;w<t;w++){let A=d[h][w+1],y=d[h][w],b=d[h+1][w],M=d[h+1][w+1];(h!==0||o>0)&&f.push(A,y,M),(h!==n-1||l<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rn=class i extends nt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new xe,u=new xe,p=new xe;for(let f=0;f<=n;f++)for(let m=0;m<=r;m++){let _=m/r*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(u,d).normalize(),l.push(p.x,p.y,p.z),c.push(m/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=r;m++){let _=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,h=(r+1)*(f-1)+m,w=(r+1)*f+m;o.push(_,g,w),o.push(g,h,w)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ln=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xt=class extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xi=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function L0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends ss{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:s=e,a=2*t-n;break;case Vu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:o=e,l=2*n-t;break;case Vu:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),_=m*m,g=_*m,h=-p*g+2*p*_-p*m,w=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*m+1,A=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let b=0;b!==a;++b)s[b]=h*o[d+b]+w*o[c+b]+A*o[l+b]+y*o[u+b];return s}},Ml=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(r-t),u=1-d;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*d;return s}},Sl=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fo:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&L0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[p+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=cl;var Ir=class extends ui{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Fo;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName="color";var Tl=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName="number";var Al=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)an.slerpFlat(s,0,o,c-a,o,c,l);return s}},jo=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends ui{constructor(e,t,n){super(e,t,n)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Fo;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};El.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new Cl,Rl=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qo=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fu=new ot,Ff=new xe,Bf=new xe,Il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Of=new ot,No=new xe,Bu=new xe,Xu=class extends Il{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new xe(1,0,0),new xe(-1,0,0),new xe(0,0,1),new xe(0,0,-1),new xe(0,1,0),new xe(0,-1,0)],this._cubeUps=[new xe(0,1,0),new xe(0,1,0),new xe(0,1,0),new xe(0,1,0),new xe(0,0,1),new xe(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),No.setFromMatrixPosition(e.matrixWorld),n.position.copy(No),Bu.copy(n.position),Bu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bu),n.updateMatrixWorld(),r.makeTranslation(-No.x,-No.y,-No.z),Of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of,n.coordinateSystem,n.reversedDepth)}},ea=class extends no{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},os=class extends Ho{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends Il{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pl=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var uh="\\[\\]\\.:\\/",D0=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",U0="[^"+uh.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",hh),F0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),z0=new RegExp("^"+N0+F0+B0+O0+"$"),k0=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let r=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);k0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Yu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);function fh(i,e,t,n){let r=V0(n);switch(t){case nh:return i*e;case Zl:return i*e/r.components*r.byteLength;case Jl:return i*e/r.components*r.byteLength;case rh:return i*e*2/r.components*r.byteLength;case $l:return i*e*2/r.components*r.byteLength;case ih:return i*e*3/r.components*r.byteLength;case Jn:return i*e*4/r.components*r.byteLength;case Kl:return i*e*4/r.components*r.byteLength;case ra:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case yc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V0(i){switch(i){case hi:case ju:return{byteLength:1,components:1};case io:case Qu:case Nr:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Ur:case Xl:case bi:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Z0(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){let m=u[p],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++p,u[p]=_)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:J0,alphahash_pars_fragment:$0,alphamap_fragment:K0,alphamap_pars_fragment:j0,alphatest_fragment:Q0,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:rm,begin_vertex:sm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:um,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:xm,common:_m,cube_uv_reflection_fragment:vm,defaultnormal_vertex:ym,displacementmap_pars_vertex:bm,displacementmap_vertex:Mm,emissivemap_fragment:Sm,emissivemap_pars_fragment:wm,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Em,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Rm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Vm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Bm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:zm,lights_pars_begin:km,lights_toon_fragment:Gm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:$m,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:r1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:u1,morphtarget_vertex:h1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:b1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:w1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:E1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:U1,skinning_pars_vertex:N1,skinning_vertex:F1,skinnormal_vertex:B1,specularmap_fragment:O1,specularmap_pars_fragment:z1,tonemapping_fragment:k1,tonemapping_pars_fragment:V1,transmission_fragment:G1,transmission_pars_fragment:H1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:q1,worldpos_vertex:Y1,background_vert:Z1,background_frag:J1,backgroundCube_vert:$1,backgroundCube_frag:K1,cube_vert:j1,cube_frag:Q1,depth_vert:eg,depth_frag:tg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:rg,equirect_frag:sg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:ug,meshlambert_frag:hg,meshmatcap_vert:fg,meshmatcap_frag:dg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:xg,meshphysical_vert:_g,meshphysical_frag:vg,meshtoon_vert:yg,meshtoon_frag:bg,points_vert:Mg,points_frag:Sg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Eg},Xe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Xn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ke(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Xn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Xn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Xn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new ke(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Xn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Xn([Xe.points,Xe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Xn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Xn([Xe.common,Xe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Xn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Xn([Xe.sprite,Xe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Xn([Xe.common,Xe.displacementmap,{referencePosition:{value:new xe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Xn([Xe.lights,Xe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Ec={r:0,b:0,g:0},us=new hn,Cg=new ot;function Rg(i,e,t,n,r,s,o){let a=new ke(0),l=s===!0?0:1,c,d,u=null,p=0,f=null;function m(A){let y=A.isScene===!0?A.background:null;return y&&y.isTexture&&(y=(A.backgroundBlurriness>0?t:e).get(y)),y}function _(A){let y=!1,b=m(A);b===null?h(a,l):b&&b.isColor&&(h(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===na)?(d===void 0&&(d=new et(new tn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:cs(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,N,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(us)),d.material.toneMapped=Dt.getTransfer(b.colorSpace)!==Wt,(u!==b||p!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=b,p=b.version,f=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new et(new sn(2,2),new vn({name:"BackgroundMaterial",uniforms:cs(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(b.colorSpace)!==Wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,p=b.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function h(A,y){A.getRGB(Ec,lh(i)),n.buffers.color.setClear(Ec.r,Ec.g,Ec.b,y,o)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,h(a,l)},render:_,addToRenderList:g,dispose:w}}function Ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(x,P,F,W,k){let X=!1,D=u(W,F,P);s!==D&&(s=D,c(s.object)),X=f(x,W,F,k),X&&m(x,W,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(x,P,F,W),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function u(x,P,F){let W=F.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let X=k[P.id];X===void 0&&(X={},k[P.id]=X);let D=X[W];return D===void 0&&(D=p(l()),X[W]=D),D}function p(x){let P=[],F=[],W=[];for(let k=0;k<t;k++)P[k]=0,F[k]=0,W[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:W,object:x,attributes:{},index:null}}function f(x,P,F,W){let k=s.attributes,X=P.attributes,D=0,re=F.getAttributes();for(let j in re)if(re[j].location>=0){let me=k[j],Te=X[j];if(Te===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(Te=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(Te=x.instanceColor)),me===void 0||me.attribute!==Te||Te&&me.data!==Te.data)return!0;D++}return s.attributesNum!==D||s.index!==W}function m(x,P,F,W){let k={},X=P.attributes,D=0,re=F.getAttributes();for(let j in re)if(re[j].location>=0){let me=X[j];me===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(me=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(me=x.instanceColor));let Te={};Te.attribute=me,me&&me.data&&(Te.data=me.data),k[j]=Te,D++}s.attributes=k,s.attributesNum=D,s.index=W}function _(){let x=s.newAttributes;for(let P=0,F=x.length;P<F;P++)x[P]=0}function g(x){h(x,0)}function h(x,P){let F=s.newAttributes,W=s.enabledAttributes,k=s.attributeDivisors;F[x]=1,W[x]===0&&(i.enableVertexAttribArray(x),W[x]=1),k[x]!==P&&(i.vertexAttribDivisor(x,P),k[x]=P)}function w(){let x=s.newAttributes,P=s.enabledAttributes;for(let F=0,W=P.length;F<W;F++)P[F]!==x[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function A(x,P,F,W,k,X,D){D===!0?i.vertexAttribIPointer(x,P,F,k,X):i.vertexAttribPointer(x,P,F,W,k,X)}function y(x,P,F,W){_();let k=W.attributes,X=F.getAttributes(),D=P.defaultAttributeValues;for(let re in X){let j=X[re];if(j.location>=0){let pe=k[re];if(pe===void 0&&(re==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),re==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor)),pe!==void 0){let me=pe.normalized,Te=pe.itemSize,se=e.get(pe);if(se===void 0)continue;let ge=se.buffer,_e=se.type,J=se.bytesPerElement,G=_e===i.INT||_e===i.UNSIGNED_INT||pe.gpuType===Xl;if(pe.isInterleavedBufferAttribute){let H=pe.data,ae=H.stride,ce=pe.offset;if(H.isInstancedInterleavedBuffer){for(let te=0;te<j.locationSize;te++)h(j.location+te,H.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let te=0;te<j.locationSize;te++)g(j.location+te);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let te=0;te<j.locationSize;te++)A(j.location+te,Te/j.locationSize,_e,me,ae*J,(ce+Te/j.locationSize*te)*J,G)}else{if(pe.isInstancedBufferAttribute){for(let H=0;H<j.locationSize;H++)h(j.location+H,pe.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let H=0;H<j.locationSize;H++)g(j.location+H);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let H=0;H<j.locationSize;H++)A(j.location+H,Te/j.locationSize,_e,me,Te*J,Te/j.locationSize*H*J,G)}}else if(D!==void 0){let me=D[re];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(j.location,me);break;case 3:i.vertexAttrib3fv(j.location,me);break;case 4:i.vertexAttrib4fv(j.location,me);break;default:i.vertexAttrib1fv(j.location,me)}}}}w()}function b(){B();for(let x in n){let P=n[x];for(let F in P){let W=P[F];for(let k in W)d(W[k].object),delete W[k];delete P[F]}delete n[x]}}function M(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let F in P){let W=P[F];for(let k in W)d(W[k].object),delete W[k];delete P[F]}delete n[x.id]}function N(x){for(let P in n){let F=n[P];if(F[x.id]===void 0)continue;let W=F[x.id];for(let k in W)d(W[k].object),delete W[k];delete F[x.id]}}function B(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:B,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function Pg(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let m=0;m<u;m++)f+=d[m];t.update(f,n,1)}function l(c,d,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],d[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,p,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_]*p[_];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(N){return!(N!==Jn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let B=N===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==hi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==bi&&!B)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function Dg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Wi,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||r;return r=p,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=d(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,h=i.get(u);if(!r||m===null||m.length===0||s&&!g)s?d(null):c();else{let w=s?0:n,A=w*4,y=h.clippingState||null;l.value=y,y=d(m,p,A,f);for(let b=0;b!==A;++b)y[b]=t[b];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,p,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let h=f+_*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<h)&&(g=new Float32Array(h));for(let A=0,y=f;A!==_;++A,y+=4)o.copy(u[A]).applyMatrix4(w,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Ug(i){let e=new WeakMap;function t(o,a){return a===Gl?o.mapping=as:a===Hl&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gl||a===Hl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var lo=4,Rd=[.125,.215,.35,.446,.526,.582],ds=20,dh=new os,Id=new ke,ph=null,mh=0,gh=0,xh=!1,fs=(1+Math.sqrt(5))/2,ao=1/fs,Pd=[new xe(-fs,ao,0),new xe(fs,ao,0),new xe(-ao,0,fs),new xe(ao,0,fs),new xe(0,fs,-ao),new xe(0,fs,ao),new xe(-1,1,-1),new xe(1,1,-1),new xe(-1,1,1),new xe(1,1,1)],Ng=new xe,Ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ng}=s;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=xh,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Nr,format:Jn,colorSpace:jr,depthBuffer:!1},r=Ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(s)),this._blurMaterial=Bg(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,dh)}_sceneToCubeUV(e,t,n,r,s){let l=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Id),u.toneMapping=hr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new Yn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new et(new tn,_),h=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,h=!0):(_.color.copy(Id),h=!0);for(let A=0;A<6;A++){let y=A%3;y===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[A],s.y,s.z)):y===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[A]));let b=this._cubeSize;Cc(r,y*b,A>2?b:0,b,b),u.setRenderTarget(r),h&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===as||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Cc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Pd[(r-s-1)%Pd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new et(this._lodPlanes[r],c),p=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ds-1),_=s/m,g=isFinite(s)?1+Math.floor(d*_):ds;g>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);let h=[],w=0;for(let N=0;N<ds;++N){let B=N/_,E=Math.exp(-B*B/2);h.push(E),N===0?w+=E:N<g&&(w+=2*E)}for(let N=0;N<h.length;N++)h[N]=h[N]/w;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:A}=this;p.dTheta.value=m,p.mipInt.value=A-n;let y=this._sizeLods[r],b=3*y*(r>A-lo?r-A+lo:0),M=4*(this._cubeSize-y);Cc(t,b,M,3*y,2*y),l.setRenderTarget(t),l.render(u,dh)}};function Fg(i){let e=[],t=[],n=[],r=i,s=i-lo+1+Rd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-lo?l=Rd[o-i+lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,u=1+c,p=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,m=6,_=3,g=2,h=1,w=new Float32Array(_*m*f),A=new Float32Array(g*m*f),y=new Float32Array(h*m*f);for(let M=0;M<f;M++){let N=M%3*2/3-1,B=M>2?0:-1,E=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];w.set(E,_*m*M),A.set(p,g*m*M);let x=[M,M,M,M,M,M];y.set(x,h*m*M)}let b=new nt;b.setAttribute("position",new on(w,_)),b.setAttribute("uv",new on(A,g)),b.setAttribute("faceIndex",new on(y,h)),e.push(b),r>lo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ld(i,e,t){let n=new vi(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Bg(i,e,t){let n=new Float32Array(ds),r=new xe(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Dd(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Ud(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Og(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gl||l===Hl,d=l===as||l===ls;if(c||d){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ic(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Ic(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function kg(i,e,t,n){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(e.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let A=0,y=w.length;A<y;A+=3){let b=w[A+0],M=w[A+1],N=w[A+2];p.push(b,M,M,N,N,b)}}else if(m!==void 0){let w=m.array;_=m.version;for(let A=0,y=w.length/3-1;A<y;A+=3){let b=A+0,M=A+1,N=A+2;p.push(b,M,M,N,N,b)}}else return;let g=new(ah(p)?Go:ar)(p,1);g.version=_;let h=s.get(u);h&&e.remove(h),s.set(u,g)}function d(u){let p=s.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Vg(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,s,p*o),t.update(f,n,1)}function c(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,p*o,m),t.update(f,n,m))}function d(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,m);let g=0;for(let h=0;h<m;h++)g+=f[h];t.update(g,n,1)}function u(p,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<p.length;h++)c(p[h]/o,f[h],_[h]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,_,0,m);let h=0;for(let w=0;w<m;w++)h+=f[w]*_[w];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Hg(i,e,t){let n=new WeakMap,r=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==u){let E=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),_===!0&&(A=3);let y=a.attributes.position.count*A,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*b*4*u),N=new ko(M,y,b,u);N.type=bi,N.needsUpdate=!0;let B=A*4;for(let x=0;x<u;x++){let P=g[x],F=h[x],W=w[x],k=y*b*4*x;for(let X=0;X<P.count;X++){let D=X*B;f===!0&&(r.fromBufferAttribute(P,X),M[k+D+0]=r.x,M[k+D+1]=r.y,M[k+D+2]=r.z,M[k+D+3]=0),m===!0&&(r.fromBufferAttribute(F,X),M[k+D+4]=r.x,M[k+D+5]=r.y,M[k+D+6]=r.z,M[k+D+7]=0),_===!0&&(r.fromBufferAttribute(W,X),M[k+D+8]=r.x,M[k+D+9]=r.y,M[k+D+10]=r.z,M[k+D+11]=W.itemSize===4?r.w:1)}}p={count:u,texture:N,size:new Ze(y,b)},n.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Wg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Qd=new Fn,Nd=new is(1,1),ep=new ko,tp=new dl,np=new Wo,Fd=[],Bd=[],Od=new Float32Array(16),zd=new Float32Array(9),kd=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Fd[r];if(s===void 0&&(s=new Float32Array(r),Fd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),wn(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),wn(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),wn(t,n)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function n2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function r2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function s2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function o2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Nd.compareFunction=sh,s=Nd):s=Qd,t.setTexture2D(e||s,r)}function a2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||tp,r)}function l2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||np,r)}function c2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ep,r)}function u2(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return Jg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return r2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return c2}}function h2(i,e){i.uniform1fv(this.addr,e)}function f2(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function d2(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function p2(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function m2(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g2(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x2(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _2(i,e){i.uniform1iv(this.addr,e)}function v2(i,e){i.uniform2iv(this.addr,e)}function y2(i,e){i.uniform3iv(this.addr,e)}function b2(i,e){i.uniform4iv(this.addr,e)}function M2(i,e){i.uniform1uiv(this.addr,e)}function S2(i,e){i.uniform2uiv(this.addr,e)}function w2(i,e){i.uniform3uiv(this.addr,e)}function T2(i,e){i.uniform4uiv(this.addr,e)}function A2(i,e,t){let n=this.cache,r=e.length,s=Lc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Qd,s[o])}function E2(i,e,t){let n=this.cache,r=e.length,s=Lc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||tp,s[o])}function C2(i,e,t){let n=this.cache,r=e.length,s=Lc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||np,s[o])}function R2(i,e,t){let n=this.cache,r=e.length,s=Lc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ep,s[o])}function I2(i){switch(i){case 5126:return h2;case 35664:return f2;case 35665:return d2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return _2;case 35667:case 35671:return v2;case 35668:case 35672:return y2;case 35669:case 35673:return b2;case 5125:return M2;case 36294:return S2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return R2}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u2(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I2(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Vd(i,e){i.seq.push(e),i.map[e.id]=e}function P2(i,e,t){let n=i.name,r=n.length;for(_h.lastIndex=0;;){let s=_h.exec(n),o=_h.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Vd(t,c===void 0?new vh(a,i,e):new yh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new bh(a),Vd(t,u)),t=u}}}var co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);P2(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L2=37297,D2=0;function U2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hd=new dt;function N2(i){Dt._getMatrix(Hd,Dt.workingColorSpace,i);let e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+U2(i.getShaderSource(e),a)}else return s}function F2(i,e){let t=N2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B2(i,e){let t;switch(e){case ad:t="Linear";break;case ld:t="Reinhard";break;case cd:t="Cineon";break;case ud:t="ACESFilmic";break;case Vl:t="AgX";break;case fd:t="Neutral";break;case hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new xe;function O2(){Dt.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function k2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function Xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(G2,W2)}var H2=new Map;function W2(i,e){let t=St[e];if(t===void 0){let n=H2.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mh(t)}var X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(X2,q2)}function q2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Y2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ta?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Z2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ls&&(e="ENVMAP_MODE_REFRACTION"),e}function $2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kl:e="ENVMAP_BLENDING_MULTIPLY";break;case sd:e="ENVMAP_BLENDING_MIX";break;case od:e="ENVMAP_BLENDING_ADD";break}return e}function K2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Y2(t),c=Z2(t),d=J2(t),u=$2(t),p=K2(t),f=z2(t),m=k2(s),_=r.createProgram(),g,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),h.length>0&&(h+=`
`)):(g=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),h=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?St.tonemapping_pars_fragment:"",t.toneMapping!==hr?B2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,F2("linearToOutputTexel",t.outputColorSpace),O2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=Mh(o),o=Xd(o,t),o=qd(o,t),a=Mh(a),a=Xd(a,t),a=qd(a,t),o=Yd(o),a=Yd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let A=w+g+o,y=w+h+a,b=Gd(r,r.VERTEX_SHADER,A),M=Gd(r,r.FRAGMENT_SHADER,y);r.attachShader(_,b),r.attachShader(_,M),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function N(P){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(_)||"",W=r.getShaderInfoLog(b)||"",k=r.getShaderInfoLog(M)||"",X=F.trim(),D=W.trim(),re=k.trim(),j=!0,pe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,b,M);else{let me=Wd(r,b,"vertex"),Te=Wd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+me+`
`+Te)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(D===""||re==="")&&(pe=!1);pe&&(P.diagnostics={runnable:j,programLog:X,vertexShader:{log:D,prefix:g},fragmentShader:{log:re,prefix:h}})}r.deleteShader(b),r.deleteShader(M),B=new co(r,_),E=V2(r,_)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,L2)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var Q2=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=Q2++,this.code=e,this.usedTimes=0}};function ex(i,e,t,n,r,s,o){let a=new Vo,l=new Sh,c=new Set,d=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,x,P,F,W){let k=F.fog,X=W.geometry,D=E.isMeshStandardMaterial?F.environment:null,re=(E.isMeshStandardMaterial?t:e).get(E.envMap||D),j=re&&re.mapping===na?re.image.height:null,pe=m[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=me!==void 0?me.length:0,se=0;X.morphAttributes.position!==void 0&&(se=1),X.morphAttributes.normal!==void 0&&(se=2),X.morphAttributes.color!==void 0&&(se=3);let ge,_e,J,G;if(pe){let Ge=Zi[pe];ge=Ge.vertexShader,_e=Ge.fragmentShader}else ge=E.vertexShader,_e=E.fragmentShader,l.update(E),J=l.getVertexShaderID(E),G=l.getFragmentShaderID(E);let H=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ce=W.isInstancedMesh===!0,te=W.isBatchedMesh===!0,ne=!!E.map,O=!!E.matcap,R=!!re,K=!!E.aoMap,ie=!!E.lightMap,oe=!!E.bumpMap,ee=!!E.normalMap,Se=!!E.displacementMap,Y=!!E.emissiveMap,le=!!E.metalnessMap,ve=!!E.roughnessMap,de=E.anisotropy>0,z=E.clearcoat>0,S=E.dispersion>0,q=E.iridescence>0,C=E.sheen>0,v=E.transmission>0,T=de&&!!E.anisotropyMap,U=z&&!!E.clearcoatMap,I=z&&!!E.clearcoatNormalMap,V=z&&!!E.clearcoatRoughnessMap,$=q&&!!E.iridescenceMap,Z=q&&!!E.iridescenceThicknessMap,ue=C&&!!E.sheenColorMap,be=C&&!!E.sheenRoughnessMap,Me=!!E.specularMap,fe=!!E.specularColorMap,Pe=!!E.specularIntensityMap,Q=v&&!!E.transmissionMap,ye=v&&!!E.thicknessMap,Re=!!E.gradientMap,De=!!E.alphaMap,Ie=E.alphaTest>0,we=!!E.alphaHash,Ue=!!E.extensions,Le=hr;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Ne={shaderID:pe,shaderType:E.type,shaderName:E.name,vertexShader:ge,fragmentShader:_e,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:G,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:te,batchingColor:te&&W._colorsTexture!==null,instancing:ce,instancingColor:ce&&W.instanceColor!==null,instancingMorph:ce&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:jr,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:O,envMap:R,envMapMode:R&&re.mapping,envMapCubeUVHeight:j,aoMap:K,lightMap:ie,bumpMap:oe,normalMap:ee,displacementMap:p&&Se,emissiveMap:Y,normalMapObjectSpace:ee&&E.normalMapType===gd,normalMapTangentSpace:ee&&E.normalMapType===Ac,metalnessMap:le,roughnessMap:ve,anisotropy:de,anisotropyMap:T,clearcoat:z,clearcoatMap:U,clearcoatNormalMap:I,clearcoatRoughnessMap:V,dispersion:S,iridescence:q,iridescenceMap:$,iridescenceThicknessMap:Z,sheen:C,sheenColorMap:ue,sheenRoughnessMap:be,specularMap:Me,specularColorMap:fe,specularIntensityMap:Pe,transmission:v,transmissionMap:Q,thicknessMap:ye,gradientMap:Re,opaque:E.transparent===!1&&E.blending===$r&&E.alphaToCoverage===!1,alphaMap:De,alphaTest:Ie,alphaHash:we,combine:E.combine,mapUv:ne&&_(E.map.channel),aoMapUv:K&&_(E.aoMap.channel),lightMapUv:ie&&_(E.lightMap.channel),bumpMapUv:oe&&_(E.bumpMap.channel),normalMapUv:ee&&_(E.normalMap.channel),displacementMapUv:Se&&_(E.displacementMap.channel),emissiveMapUv:Y&&_(E.emissiveMap.channel),metalnessMapUv:le&&_(E.metalnessMap.channel),roughnessMapUv:ve&&_(E.roughnessMap.channel),anisotropyMapUv:T&&_(E.anisotropyMap.channel),clearcoatMapUv:U&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:I&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(E.sheenRoughnessMap.channel),specularMapUv:Me&&_(E.specularMap.channel),specularColorMapUv:fe&&_(E.specularColorMap.channel),specularIntensityMapUv:Pe&&_(E.specularIntensityMap.channel),transmissionMapUv:Q&&_(E.transmissionMap.channel),thicknessMapUv:ye&&_(E.thicknessMap.channel),alphaMapUv:De&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ee||de),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(ne||De),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:W.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:se,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&Dt.getTransfer(E.map.colorSpace)===Wt,decodeVideoTextureEmissive:Y&&E.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(E.emissiveMap.colorSpace)===Wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ut,flipSided:E.side===Mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&E.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(E){let x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)x.push(P),x.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(w(x,E),A(x,E),x.push(i.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function w(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function A(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let x=m[E.type],P;if(x){let F=Zi[x];P=Ed.clone(F.uniforms)}else P=E.uniforms;return P}function b(E,x){let P;for(let F=0,W=d.length;F<W;F++){let k=d[F];if(k.cacheKey===x){P=k,++P.usedTimes;break}}return P===void 0&&(P=new j2(i,x,E,s),d.push(P)),P}function M(E){if(--E.usedTimes===0){let x=d.indexOf(E);d[x]=d[d.length-1],d.pop(),E.destroy()}}function N(E){l.remove(E)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:N,programs:d,dispose:B}}function tx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function nx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,p,f,m,_,g){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[e]=h):(h.id=u.id,h.object=u,h.geometry=p,h.material=f,h.groupOrder=m,h.renderOrder=u.renderOrder,h.z=_,h.group=g),e++,h}function a(u,p,f,m,_,g){let h=o(u,p,f,m,_,g);f.transmission>0?n.push(h):f.transparent===!0?r.push(h):t.push(h)}function l(u,p,f,m,_,g){let h=o(u,p,f,m,_,g);f.transmission>0?n.unshift(h):f.transparent===!0?r.unshift(h):t.unshift(h)}function c(u,p){t.length>1&&t.sort(u||nx),n.length>1&&n.sort(p||Jd),r.length>1&&r.sort(p||Jd)}function d(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function ix(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new $d,i.set(n,[o])):r>=s.length?(o=new $d,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new xe,color:new ke};break;case"SpotLight":t={position:new xe,direction:new xe,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new xe,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new xe,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new xe,halfWidth:new xe,halfHeight:new xe};break}return i[e.id]=t,t}}}function sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ox=0;function ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lx(i){let e=new rx,t=sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new xe);let r=new xe,s=new ot,o=new ot;function a(c){let d=0,u=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,h=0,w=0,A=0,y=0,b=0,M=0,N=0;c.sort(ax);for(let E=0,x=c.length;E<x;E++){let P=c[E],F=P.color,W=P.intensity,k=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=F.r*W,u+=F.g*W,p+=F.b*W;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],W);N++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,j=t.get(P);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=D,f++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(F).multiplyScalar(W),D.distance=k,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[_]=D;let re=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,re.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[_]=re.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=X,y++}_++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(F).multiplyScalar(W),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=D,g++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let re=P.shadow,j=t.get(P);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,j.shadowCameraNear=re.camera.near,j.shadowCameraFar=re.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=P.shadow.matrix,A++}n.point[m]=D,m++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(W),D.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[h]=D,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;let B=n.hash;(B.directionalLength!==f||B.pointLength!==m||B.spotLength!==_||B.rectAreaLength!==g||B.hemiLength!==h||B.numDirectionalShadows!==w||B.numPointShadows!==A||B.numSpotShadows!==y||B.numSpotMaps!==b||B.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=N,B.directionalLength=f,B.pointLength=m,B.spotLength=_,B.rectAreaLength=g,B.hemiLength=h,B.numDirectionalShadows=w,B.numPointShadows=A,B.numSpotShadows=y,B.numSpotMaps=b,B.numLightProbes=N,n.version=ox++)}function l(c,d){let u=0,p=0,f=0,m=0,_=0,g=d.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){let A=c[h];if(A.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),u++}else if(A.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(A.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(A.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(A.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Kd(i){let e=new lx(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function cx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Kd(i),e.set(r,[a])):s>=o.length?(a=new Kd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function fx(i,e,t){let n=new Qs,r=new Ze,s=new Ze,o=new Ot,a=new Xi({depthPacking:Fr}),l=new yl,c={},d=t.maxTextureSize,u={[Ui]:Mn,[Mn]:Ui,[ut]:ut},p=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:ux,fragmentShader:hx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new nt;m.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let h=this.type;this.render=function(M,N,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let E=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ur),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=h!==qi&&this.type===qi,k=h===qi&&this.type!==qi;for(let X=0,D=M.length;X<D;X++){let re=M[X],j=re.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let pe=j.getFrameExtents();if(r.multiply(pe),s.copy(j.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/pe.x),r.x=s.x*pe.x,j.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/pe.y),r.y=s.y*pe.y,j.mapSize.y=s.y)),j.map===null||W===!0||k===!0){let Te=this.type!==qi?{minFilter:ii,magFilter:ii}:{};j.map!==null&&j.map.dispose(),j.map=new vi(r.x,r.y,Te),j.map.texture.name=re.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let me=j.getViewportCount();for(let Te=0;Te<me;Te++){let se=j.getViewport(Te);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),F.viewport(o),j.updateMatrices(re,Te),n=j.getFrustum(),y(N,B,j.camera,re,this.type)}j.isPointLightShadow!==!0&&this.type===qi&&w(j,B),j.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(E,x,P)};function w(M,N){let B=e.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new vi(r.x,r.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(N,null,B,p,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(N,null,B,f,_,null)}function A(M,N,B,E){let x=null,P=B.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)x=P;else if(x=B.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let F=x.uuid,W=N.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let X=k[W];X===void 0&&(X=x.clone(),k[W]=X,N.addEventListener("dispose",b)),x=X}if(x.visible=N.visible,x.wireframe=N.wireframe,E===qi?x.side=N.shadowSide!==null?N.shadowSide:N.side:x.side=N.shadowSide!==null?N.shadowSide:u[N.side],x.alphaMap=N.alphaMap,x.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,x.map=N.map,x.clipShadows=N.clipShadows,x.clippingPlanes=N.clippingPlanes,x.clipIntersection=N.clipIntersection,x.displacementMap=N.displacementMap,x.displacementScale=N.displacementScale,x.displacementBias=N.displacementBias,x.wireframeLinewidth=N.wireframeLinewidth,x.linewidth=N.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=i.properties.get(x);F.light=B}return x}function y(M,N,B,E,x){if(M.visible===!1)return;if(M.layers.test(N.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===qi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld);let W=e.update(M),k=M.material;if(Array.isArray(k)){let X=W.groups;for(let D=0,re=X.length;D<re;D++){let j=X[D],pe=k[j.materialIndex];if(pe&&pe.visible){let me=A(M,pe,E,x);M.onBeforeShadow(i,M,N,B,W,me,j),i.renderBufferDirect(B,null,W,me,M,j),M.onAfterShadow(i,M,N,B,W,me,j)}}}else if(k.visible){let X=A(M,k,E,x);M.onBeforeShadow(i,M,N,B,W,X,null),i.renderBufferDirect(B,null,W,X,M,null),M.onAfterShadow(i,M,N,B,W,X,null)}}let F=M.children;for(let W=0,k=F.length;W<k;W++)y(F[W],N,B,E,x)}function b(M){M.target.removeEventListener("dispose",b);for(let B in c){let E=c[B],x=M.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}var dx={[Dl]:Ul,[Nl]:Ol,[Fl]:zl,[Kr]:Bl,[Ul]:Dl,[Ol]:Nl,[zl]:Fl,[Bl]:Kr};function px(i,e){function t(){let Q=!1,ye=new Ot,Re=null,De=new Ot(0,0,0,0);return{setMask:function(Ie){Re!==Ie&&!Q&&(i.colorMask(Ie,Ie,Ie,Ie),Re=Ie)},setLocked:function(Ie){Q=Ie},setClear:function(Ie,we,Ue,Le,Ne){Ne===!0&&(Ie*=Le,we*=Le,Ue*=Le),ye.set(Ie,we,Ue,Le),De.equals(ye)===!1&&(i.clearColor(Ie,we,Ue,Le),De.copy(ye))},reset:function(){Q=!1,Re=null,De.set(-1,0,0,0)}}}function n(){let Q=!1,ye=!1,Re=null,De=null,Ie=null;return{setReversed:function(we){if(ye!==we){let Ue=e.get("EXT_clip_control");we?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ye=we;let Le=Ie;Ie=null,this.setClear(Le)}},getReversed:function(){return ye},setTest:function(we){we?H(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(we){Re!==we&&!Q&&(i.depthMask(we),Re=we)},setFunc:function(we){if(ye&&(we=dx[we]),De!==we){switch(we){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=we}},setLocked:function(we){Q=we},setClear:function(we){Ie!==we&&(ye&&(we=1-we),i.clearDepth(we),Ie=we)},reset:function(){Q=!1,Re=null,De=null,Ie=null,ye=!1}}}function r(){let Q=!1,ye=null,Re=null,De=null,Ie=null,we=null,Ue=null,Le=null,Ne=null;return{setTest:function(Ge){Q||(Ge?H(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Ge){ye!==Ge&&!Q&&(i.stencilMask(Ge),ye=Ge)},setFunc:function(Ge,st,lt){(Re!==Ge||De!==st||Ie!==lt)&&(i.stencilFunc(Ge,st,lt),Re=Ge,De=st,Ie=lt)},setOp:function(Ge,st,lt){(we!==Ge||Ue!==st||Le!==lt)&&(i.stencilOp(Ge,st,lt),we=Ge,Ue=st,Le=lt)},setLocked:function(Ge){Q=Ge},setClear:function(Ge){Ne!==Ge&&(i.clearStencil(Ge),Ne=Ge)},reset:function(){Q=!1,ye=null,Re=null,De=null,Ie=null,we=null,Ue=null,Le=null,Ne=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},p=new WeakMap,f=[],m=null,_=!1,g=null,h=null,w=null,A=null,y=null,b=null,M=null,N=new ke(0,0,0),B=0,E=!1,x=null,P=null,F=null,W=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,re=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),D=re>=1):j.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),D=re>=2);let pe=null,me={},Te=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),ge=new Ot().fromArray(Te),_e=new Ot().fromArray(se);function J(Q,ye,Re,De){let Ie=new Uint8Array(4),we=i.createTexture();i.bindTexture(Q,we),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Re;Ue++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ye+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return we}let G={};G[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Kr),oe(!1),ee(Zu),H(i.CULL_FACE),K(ur);function H(Q){d[Q]!==!0&&(i.enable(Q),d[Q]=!0)}function ae(Q){d[Q]!==!1&&(i.disable(Q),d[Q]=!1)}function ce(Q,ye){return u[Q]!==ye?(i.bindFramebuffer(Q,ye),u[Q]=ye,Q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),Q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function te(Q,ye){let Re=f,De=!1;if(Q){Re=p.get(ye),Re===void 0&&(Re=[],p.set(ye,Re));let Ie=Q.textures;if(Re.length!==Ie.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ue=Ie.length;we<Ue;we++)Re[we]=i.COLOR_ATTACHMENT0+we;Re.length=Ie.length,De=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,De=!0);De&&i.drawBuffers(Re)}function ne(Q){return m!==Q?(i.useProgram(Q),m=Q,!0):!1}let O={[Cr]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};O[Wf]=i.MIN,O[Xf]=i.MAX;let R={[qf]:i.ZERO,[Yf]:i.ONE,[Zf]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function K(Q,ye,Re,De,Ie,we,Ue,Le,Ne,Ge){if(Q===ur){_===!0&&(ae(i.BLEND),_=!1);return}if(_===!1&&(H(i.BLEND),_=!0),Q!==Vf){if(Q!==g||Ge!==E){if((h!==Cr||y!==Cr)&&(i.blendEquation(i.FUNC_ADD),h=Cr,y=Cr),Ge)switch(Q){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $u:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}w=null,A=null,b=null,M=null,N.set(0,0,0),B=0,g=Q,E=Ge}return}Ie=Ie||ye,we=we||Re,Ue=Ue||De,(ye!==h||Ie!==y)&&(i.blendEquationSeparate(O[ye],O[Ie]),h=ye,y=Ie),(Re!==w||De!==A||we!==b||Ue!==M)&&(i.blendFuncSeparate(R[Re],R[De],R[we],R[Ue]),w=Re,A=De,b=we,M=Ue),(Le.equals(N)===!1||Ne!==B)&&(i.blendColor(Le.r,Le.g,Le.b,Ne),N.copy(Le),B=Ne),g=Q,E=!1}function ie(Q,ye){Q.side===ut?ae(i.CULL_FACE):H(i.CULL_FACE);let Re=Q.side===Mn;ye&&(Re=!Re),oe(Re),Q.blending===$r&&Q.transparent===!1?K(ur):K(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let De=Q.stencilWrite;a.setTest(De),De&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Y(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(Q){x!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),x=Q)}function ee(Q){Q!==zf?(H(i.CULL_FACE),Q!==P&&(Q===Zu?i.cullFace(i.BACK):Q===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),P=Q}function Se(Q){Q!==F&&(D&&i.lineWidth(Q),F=Q)}function Y(Q,ye,Re){Q?(H(i.POLYGON_OFFSET_FILL),(W!==ye||k!==Re)&&(i.polygonOffset(ye,Re),W=ye,k=Re)):ae(i.POLYGON_OFFSET_FILL)}function le(Q){Q?H(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function ve(Q){Q===void 0&&(Q=i.TEXTURE0+X-1),pe!==Q&&(i.activeTexture(Q),pe=Q)}function de(Q,ye,Re){Re===void 0&&(pe===null?Re=i.TEXTURE0+X-1:Re=pe);let De=me[Re];De===void 0&&(De={type:void 0,texture:void 0},me[Re]=De),(De.type!==Q||De.texture!==ye)&&(pe!==Re&&(i.activeTexture(Re),pe=Re),i.bindTexture(Q,ye||G[Q]),De.type=Q,De.texture=ye)}function z(){let Q=me[pe];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function C(){try{i.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function v(){try{i.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function T(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function U(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function I(){try{i.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function V(){try{i.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $(){try{i.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Z(){try{i.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ue(Q){ge.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),ge.copy(Q))}function be(Q){_e.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),_e.copy(Q))}function Me(Q,ye){let Re=c.get(ye);Re===void 0&&(Re=new WeakMap,c.set(ye,Re));let De=Re.get(Q);De===void 0&&(De=i.getUniformBlockIndex(ye,Q.name),Re.set(Q,De))}function fe(Q,ye){let De=c.get(ye).get(Q);l.get(ye)!==De&&(i.uniformBlockBinding(ye,De,Q.__bindingPointIndex),l.set(ye,De))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},pe=null,me={},u={},p=new WeakMap,f=[],m=null,_=!1,g=null,h=null,w=null,A=null,y=null,b=null,M=null,N=new ke(0,0,0),B=0,E=!1,x=null,P=null,F=null,W=null,k=null,ge.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:ae,bindFramebuffer:ce,drawBuffers:te,useProgram:ne,setBlending:K,setMaterial:ie,setFlipSided:oe,setCullFace:ee,setLineWidth:Se,setPolygonOffset:Y,setScissorTest:le,activeTexture:ve,bindTexture:de,unbindTexture:z,compressedTexImage2D:S,compressedTexImage3D:q,texImage2D:$,texImage3D:Z,updateUBOMapping:Me,uniformBlockBinding:fe,texStorage2D:I,texStorage3D:V,texSubImage2D:C,texSubImage3D:v,compressedTexSubImage2D:T,compressedTexSubImage3D:U,scissor:ue,viewport:be,reset:Pe}}function mx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,S){return f?new OffscreenCanvas(z,S):zo("canvas")}function _(z,S,q){let C=1,v=de(z);if((v.width>q||v.height>q)&&(C=q/Math.max(v.width,v.height)),C<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let T=Math.floor(C*v.width),U=Math.floor(C*v.height);u===void 0&&(u=m(T,U));let I=S?m(T,U):u;return I.width=T,I.height=U,I.getContext("2d").drawImage(z,0,0,T,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+T+"x"+U+")."),I}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),z;return z}function g(z){return z.generateMipmaps}function h(z){i.generateMipmap(z)}function w(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(z,S,q,C,v=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let T=S;if(S===i.RED&&(q===i.FLOAT&&(T=i.R32F),q===i.HALF_FLOAT&&(T=i.R16F),q===i.UNSIGNED_BYTE&&(T=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.R8UI),q===i.UNSIGNED_SHORT&&(T=i.R16UI),q===i.UNSIGNED_INT&&(T=i.R32UI),q===i.BYTE&&(T=i.R8I),q===i.SHORT&&(T=i.R16I),q===i.INT&&(T=i.R32I)),S===i.RG&&(q===i.FLOAT&&(T=i.RG32F),q===i.HALF_FLOAT&&(T=i.RG16F),q===i.UNSIGNED_BYTE&&(T=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.RG8UI),q===i.UNSIGNED_SHORT&&(T=i.RG16UI),q===i.UNSIGNED_INT&&(T=i.RG32UI),q===i.BYTE&&(T=i.RG8I),q===i.SHORT&&(T=i.RG16I),q===i.INT&&(T=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.RGB8UI),q===i.UNSIGNED_SHORT&&(T=i.RGB16UI),q===i.UNSIGNED_INT&&(T=i.RGB32UI),q===i.BYTE&&(T=i.RGB8I),q===i.SHORT&&(T=i.RGB16I),q===i.INT&&(T=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(T=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(T=i.RGBA16UI),q===i.UNSIGNED_INT&&(T=i.RGBA32UI),q===i.BYTE&&(T=i.RGBA8I),q===i.SHORT&&(T=i.RGBA16I),q===i.INT&&(T=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(T=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(T=i.R11F_G11F_B10F)),S===i.RGBA){let U=v?Bo:Dt.getTransfer(C);q===i.FLOAT&&(T=i.RGBA32F),q===i.HALF_FLOAT&&(T=i.RGBA16F),q===i.UNSIGNED_BYTE&&(T=U===Wt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(T=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(T=i.RGB5_A1)}return(T===i.R16F||T===i.R32F||T===i.RG16F||T===i.RG32F||T===i.RGBA16F||T===i.RGBA32F)&&e.get("EXT_color_buffer_float"),T}function y(z,S){let q;return z?S===null||S===Ur||S===ro?q=i.DEPTH24_STENCIL8:S===bi?q=i.DEPTH32F_STENCIL8:S===io&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ur||S===ro?q=i.DEPTH_COMPONENT24:S===bi?q=i.DEPTH_COMPONENT32F:S===io&&(q=i.DEPTH_COMPONENT16),q}function b(z,S){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==ii&&z.minFilter!==qn?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function M(z){let S=z.target;S.removeEventListener("dispose",M),B(S),S.isVideoTexture&&d.delete(S)}function N(z){let S=z.target;S.removeEventListener("dispose",N),x(S)}function B(z){let S=n.get(z);if(S.__webglInit===void 0)return;let q=z.source,C=p.get(q);if(C){let v=C[S.__cacheKey];v.usedTimes--,v.usedTimes===0&&E(z),Object.keys(C).length===0&&p.delete(q)}n.remove(z)}function E(z){let S=n.get(z);i.deleteTexture(S.__webglTexture);let q=z.source,C=p.get(q);delete C[S.__cacheKey],o.memory.textures--}function x(z){let S=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(S.__webglFramebuffer[C]))for(let v=0;v<S.__webglFramebuffer[C].length;v++)i.deleteFramebuffer(S.__webglFramebuffer[C][v]);else i.deleteFramebuffer(S.__webglFramebuffer[C]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[C])}else{if(Array.isArray(S.__webglFramebuffer))for(let C=0;C<S.__webglFramebuffer.length;C++)i.deleteFramebuffer(S.__webglFramebuffer[C]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let C=0;C<S.__webglColorRenderbuffer.length;C++)S.__webglColorRenderbuffer[C]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[C]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=z.textures;for(let C=0,v=q.length;C<v;C++){let T=n.get(q[C]);T.__webglTexture&&(i.deleteTexture(T.__webglTexture),o.memory.textures--),n.remove(q[C])}n.remove(z)}let P=0;function F(){P=0}function W(){let z=P;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),P+=1,z}function k(z){let S=[];return S.push(z.wrapS),S.push(z.wrapT),S.push(z.wrapR||0),S.push(z.magFilter),S.push(z.minFilter),S.push(z.anisotropy),S.push(z.internalFormat),S.push(z.format),S.push(z.type),S.push(z.generateMipmaps),S.push(z.premultiplyAlpha),S.push(z.flipY),S.push(z.unpackAlignment),S.push(z.colorSpace),S.join()}function X(z,S){let q=n.get(z);if(z.isVideoTexture&&le(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&q.__version!==z.version){let C=z.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,z,S);return}}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function D(z,S){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){G(q,z,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function re(z,S){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){G(q,z,S);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function j(z,S){let q=n.get(z);if(z.version>0&&q.__version!==z.version){H(q,z,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let pe={[un]:i.REPEAT,[Er]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},me={[ii]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Wl]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Te={[xd]:i.NEVER,[Sd]:i.ALWAYS,[_d]:i.LESS,[sh]:i.LEQUAL,[vd]:i.EQUAL,[Md]:i.GEQUAL,[yd]:i.GREATER,[bd]:i.NOTEQUAL};function se(z,S){if(S.type===bi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qn||S.magFilter===Wl||S.magFilter===ia||S.magFilter===Yi||S.minFilter===qn||S.minFilter===Wl||S.minFilter===ia||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,pe[S.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,pe[S.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,pe[S.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,me[S.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,me[S.minFilter]),S.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ii||S.minFilter!==ia&&S.minFilter!==Yi||S.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ge(z,S){let q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,S.addEventListener("dispose",M));let C=S.source,v=p.get(C);v===void 0&&(v={},p.set(C,v));let T=k(S);if(T!==z.__cacheKey){v[T]===void 0&&(v[T]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),v[T].usedTimes++;let U=v[z.__cacheKey];U!==void 0&&(v[z.__cacheKey].usedTimes--,U.usedTimes===0&&E(S)),z.__cacheKey=T,z.__webglTexture=v[T].texture}return q}function _e(z,S,q){return Math.floor(Math.floor(z/q)/S)}function J(z,S,q,C){let T=z.updateRanges;if(T.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,C,S.data);else{T.sort((Z,ue)=>Z.start-ue.start);let U=0;for(let Z=1;Z<T.length;Z++){let ue=T[U],be=T[Z],Me=ue.start+ue.count,fe=_e(be.start,S.width,4),Pe=_e(ue.start,S.width,4);be.start<=Me+1&&fe===Pe&&_e(be.start+be.count-1,S.width,4)===fe?ue.count=Math.max(ue.count,be.start+be.count-ue.start):(++U,T[U]=be)}T.length=U+1;let I=i.getParameter(i.UNPACK_ROW_LENGTH),V=i.getParameter(i.UNPACK_SKIP_PIXELS),$=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Z=0,ue=T.length;Z<ue;Z++){let be=T[Z],Me=Math.floor(be.start/4),fe=Math.ceil(be.count/4),Pe=Me%S.width,Q=Math.floor(Me/S.width),ye=fe,Re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Q,ye,Re,q,C,S.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,I),i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,$)}}function G(z,S,q){let C=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(C=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(C=i.TEXTURE_3D);let v=ge(z,S),T=S.source;t.bindTexture(C,z.__webglTexture,i.TEXTURE0+q);let U=n.get(T);if(T.version!==U.__version||v===!0){t.activeTexture(i.TEXTURE0+q);let I=Dt.getPrimaries(Dt.workingColorSpace),V=S.colorSpace===In?null:Dt.getPrimaries(S.colorSpace),$=S.colorSpace===In||I===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Z=_(S.image,!1,r.maxTextureSize);Z=ve(S,Z);let ue=s.convert(S.format,S.colorSpace),be=s.convert(S.type),Me=A(S.internalFormat,ue,be,S.colorSpace,S.isVideoTexture);se(C,S);let fe,Pe=S.mipmaps,Q=S.isVideoTexture!==!0,ye=U.__version===void 0||v===!0,Re=T.dataReady,De=b(S,Z);if(S.isDepthTexture)Me=y(S.format===so,S.type),ye&&(Q?t.texStorage2D(i.TEXTURE_2D,1,Me,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,Me,Z.width,Z.height,0,ue,be,null));else if(S.isDataTexture)if(Pe.length>0){Q&&ye&&t.texStorage2D(i.TEXTURE_2D,De,Me,Pe[0].width,Pe[0].height);for(let Ie=0,we=Pe.length;Ie<we;Ie++)fe=Pe[Ie],Q?Re&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,fe.width,fe.height,ue,be,fe.data):t.texImage2D(i.TEXTURE_2D,Ie,Me,fe.width,fe.height,0,ue,be,fe.data);S.generateMipmaps=!1}else Q?(ye&&t.texStorage2D(i.TEXTURE_2D,De,Me,Z.width,Z.height),Re&&J(S,Z,ue,be)):t.texImage2D(i.TEXTURE_2D,0,Me,Z.width,Z.height,0,ue,be,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Q&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Me,Pe[0].width,Pe[0].height,Z.depth);for(let Ie=0,we=Pe.length;Ie<we;Ie++)if(fe=Pe[Ie],S.format!==Jn)if(ue!==null)if(Q){if(Re)if(S.layerUpdates.size>0){let Ue=fh(fe.width,fe.height,S.format,S.type);for(let Le of S.layerUpdates){let Ne=fe.data.subarray(Le*Ue/fe.data.BYTES_PER_ELEMENT,(Le+1)*Ue/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,Le,fe.width,fe.height,1,ue,Ne)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,fe.width,fe.height,Z.depth,ue,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,Me,fe.width,fe.height,Z.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,fe.width,fe.height,Z.depth,ue,be,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,Me,fe.width,fe.height,Z.depth,0,ue,be,fe.data)}else{Q&&ye&&t.texStorage2D(i.TEXTURE_2D,De,Me,Pe[0].width,Pe[0].height);for(let Ie=0,we=Pe.length;Ie<we;Ie++)fe=Pe[Ie],S.format!==Jn?ue!==null?Q?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,Me,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Re&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,fe.width,fe.height,ue,be,fe.data):t.texImage2D(i.TEXTURE_2D,Ie,Me,fe.width,fe.height,0,ue,be,fe.data)}else if(S.isDataArrayTexture)if(Q){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Me,Z.width,Z.height,Z.depth),Re)if(S.layerUpdates.size>0){let Ie=fh(Z.width,Z.height,S.format,S.type);for(let we of S.layerUpdates){let Ue=Z.data.subarray(we*Ie/Z.data.BYTES_PER_ELEMENT,(we+1)*Ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,Z.width,Z.height,1,ue,be,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,be,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,Z.width,Z.height,Z.depth,0,ue,be,Z.data);else if(S.isData3DTexture)Q?(ye&&t.texStorage3D(i.TEXTURE_3D,De,Me,Z.width,Z.height,Z.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,be,Z.data)):t.texImage3D(i.TEXTURE_3D,0,Me,Z.width,Z.height,Z.depth,0,ue,be,Z.data);else if(S.isFramebufferTexture){if(ye)if(Q)t.texStorage2D(i.TEXTURE_2D,De,Me,Z.width,Z.height);else{let Ie=Z.width,we=Z.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Me,Ie,we,0,ue,be,null),Ie>>=1,we>>=1}}else if(Pe.length>0){if(Q&&ye){let Ie=de(Pe[0]);t.texStorage2D(i.TEXTURE_2D,De,Me,Ie.width,Ie.height)}for(let Ie=0,we=Pe.length;Ie<we;Ie++)fe=Pe[Ie],Q?Re&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ue,be,fe):t.texImage2D(i.TEXTURE_2D,Ie,Me,ue,be,fe);S.generateMipmaps=!1}else if(Q){if(ye){let Ie=de(Z);t.texStorage2D(i.TEXTURE_2D,De,Me,Ie.width,Ie.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,be,Z)}else t.texImage2D(i.TEXTURE_2D,0,Me,ue,be,Z);g(S)&&h(C),U.__version=T.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function H(z,S,q){if(S.image.length!==6)return;let C=ge(z,S),v=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+q);let T=n.get(v);if(v.version!==T.__version||C===!0){t.activeTexture(i.TEXTURE0+q);let U=Dt.getPrimaries(Dt.workingColorSpace),I=S.colorSpace===In?null:Dt.getPrimaries(S.colorSpace),V=S.colorSpace===In||U===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let $=S.isCompressedTexture||S.image[0].isCompressedTexture,Z=S.image[0]&&S.image[0].isDataTexture,ue=[];for(let we=0;we<6;we++)!$&&!Z?ue[we]=_(S.image[we],!0,r.maxCubemapSize):ue[we]=Z?S.image[we].image:S.image[we],ue[we]=ve(S,ue[we]);let be=ue[0],Me=s.convert(S.format,S.colorSpace),fe=s.convert(S.type),Pe=A(S.internalFormat,Me,fe,S.colorSpace),Q=S.isVideoTexture!==!0,ye=T.__version===void 0||C===!0,Re=v.dataReady,De=b(S,be);se(i.TEXTURE_CUBE_MAP,S);let Ie;if($){Q&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Pe,be.width,be.height);for(let we=0;we<6;we++){Ie=ue[we].mipmaps;for(let Ue=0;Ue<Ie.length;Ue++){let Le=Ie[Ue];S.format!==Jn?Me!==null?Q?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,0,0,Le.width,Le.height,Me,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,Pe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,0,0,Le.width,Le.height,Me,fe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,Pe,Le.width,Le.height,0,Me,fe,Le.data)}}}else{if(Ie=S.mipmaps,Q&&ye){Ie.length>0&&De++;let we=de(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Pe,we.width,we.height)}for(let we=0;we<6;we++)if(Z){Q?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ue[we].width,ue[we].height,Me,fe,ue[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Pe,ue[we].width,ue[we].height,0,Me,fe,ue[we].data);for(let Ue=0;Ue<Ie.length;Ue++){let Ne=Ie[Ue].image[we].image;Q?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,0,0,Ne.width,Ne.height,Me,fe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,Pe,Ne.width,Ne.height,0,Me,fe,Ne.data)}}else{Q?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Me,fe,ue[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Pe,Me,fe,ue[we]);for(let Ue=0;Ue<Ie.length;Ue++){let Le=Ie[Ue];Q?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,0,0,Me,fe,Le.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,Pe,Me,fe,Le.image[we])}}}g(S)&&h(i.TEXTURE_CUBE_MAP),T.__version=v.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function ae(z,S,q,C,v,T){let U=s.convert(q.format,q.colorSpace),I=s.convert(q.type),V=A(q.internalFormat,U,I,q.colorSpace),$=n.get(S),Z=n.get(q);if(Z.__renderTarget=S,!$.__hasExternalTextures){let ue=Math.max(1,S.width>>T),be=Math.max(1,S.height>>T);v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?t.texImage3D(v,T,V,ue,be,S.depth,0,U,I,null):t.texImage2D(v,T,V,ue,be,0,U,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Y(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,C,v,Z.__webglTexture,0,Se(S)):(v===i.TEXTURE_2D||v>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&v<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,C,v,Z.__webglTexture,T),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(z,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,z),S.depthBuffer){let C=S.depthTexture,v=C&&C.isDepthTexture?C.type:null,T=y(S.stencilBuffer,v),U=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=Se(S);Y(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,T,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,T,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,T,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,z)}else{let C=S.textures;for(let v=0;v<C.length;v++){let T=C[v],U=s.convert(T.format,T.colorSpace),I=s.convert(T.type),V=A(T.internalFormat,U,I,T.colorSpace),$=Se(S);q&&Y(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,V,S.width,S.height):Y(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,V,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,V,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(z,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=n.get(S.depthTexture);C.__renderTarget=S,(!C.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let v=C.__webglTexture,T=Se(S);if(S.depthTexture.format===Ys)Y(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,v,0,T):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,v,0);else if(S.depthTexture.format===so)Y(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,v,0,T):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,v,0);else throw new Error("Unknown depthTexture format")}function ne(z){let S=n.get(z),q=z.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==z.depthTexture){let C=z.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),C){let v=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,C.removeEventListener("dispose",v)};C.addEventListener("dispose",v),S.__depthDisposeCallback=v}S.__boundDepthTexture=C}if(z.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let C=z.texture.mipmaps;C&&C.length>0?te(S.__webglFramebuffer[0],z):te(S.__webglFramebuffer,z)}else if(q){S.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[C]),S.__webglDepthbuffer[C]===void 0)S.__webglDepthbuffer[C]=i.createRenderbuffer(),ce(S.__webglDepthbuffer[C],z,!1);else{let v=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,T=S.__webglDepthbuffer[C];i.bindRenderbuffer(i.RENDERBUFFER,T),i.framebufferRenderbuffer(i.FRAMEBUFFER,v,i.RENDERBUFFER,T)}}else{let C=z.texture.mipmaps;if(C&&C.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ce(S.__webglDepthbuffer,z,!1);else{let v=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,T=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,T),i.framebufferRenderbuffer(i.FRAMEBUFFER,v,i.RENDERBUFFER,T)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(z,S,q){let C=n.get(z);S!==void 0&&ae(C.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ne(z)}function R(z){let S=z.texture,q=n.get(z),C=n.get(S);z.addEventListener("dispose",N);let v=z.textures,T=z.isWebGLCubeRenderTarget===!0,U=v.length>1;if(U||(C.__webglTexture===void 0&&(C.__webglTexture=i.createTexture()),C.__version=S.version,o.memory.textures++),T){q.__webglFramebuffer=[];for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[I]=[];for(let V=0;V<S.mipmaps.length;V++)q.__webglFramebuffer[I][V]=i.createFramebuffer()}else q.__webglFramebuffer[I]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let I=0;I<S.mipmaps.length;I++)q.__webglFramebuffer[I]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(U)for(let I=0,V=v.length;I<V;I++){let $=n.get(v[I]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Y(z)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let I=0;I<v.length;I++){let V=v[I];q.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[I]);let $=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),ue=A(V.internalFormat,$,Z,V.colorSpace,z.isXRRenderTarget===!0),be=Se(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ue,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,q.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(q.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(T){t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture),se(i.TEXTURE_CUBE_MAP,S);for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0)for(let V=0;V<S.mipmaps.length;V++)ae(q.__webglFramebuffer[I][V],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V);else ae(q.__webglFramebuffer[I],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);g(S)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let I=0,V=v.length;I<V;I++){let $=v[I],Z=n.get($),ue=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ue=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),se(ue,$),ae(q.__webglFramebuffer,z,$,i.COLOR_ATTACHMENT0+I,ue,0),g($)&&h(ue)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(I=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,C.__webglTexture),se(I,S),S.mipmaps&&S.mipmaps.length>0)for(let V=0;V<S.mipmaps.length;V++)ae(q.__webglFramebuffer[V],z,S,i.COLOR_ATTACHMENT0,I,V);else ae(q.__webglFramebuffer,z,S,i.COLOR_ATTACHMENT0,I,0);g(S)&&h(I),t.unbindTexture()}z.depthBuffer&&ne(z)}function K(z){let S=z.textures;for(let q=0,C=S.length;q<C;q++){let v=S[q];if(g(v)){let T=w(z),U=n.get(v).__webglTexture;t.bindTexture(T,U),h(T),t.unbindTexture()}}}let ie=[],oe=[];function ee(z){if(z.samples>0){if(Y(z)===!1){let S=z.textures,q=z.width,C=z.height,v=i.COLOR_BUFFER_BIT,T=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(z),I=S.length>1;if(I)for(let $=0;$<S.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let V=z.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let $=0;$<S.length;$++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(v|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(v|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let Z=n.get(S[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,q,C,0,0,q,C,v,i.NEAREST),l===!0&&(ie.length=0,oe.length=0,ie.push(i.COLOR_ATTACHMENT0+$),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ie.push(T),oe.push(T),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let $=0;$<S.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let Z=n.get(S[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let S=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Se(z){return Math.min(r.maxSamples,z.samples)}function Y(z){let S=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(z){let S=o.render.frame;d.get(z)!==S&&(d.set(z,S),z.update())}function ve(z,S){let q=z.colorSpace,C=z.format,v=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||q!==jr&&q!==In&&(Dt.getTransfer(q)===Wt?(C!==Jn||v!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function de(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=re,this.setTextureCube=j,this.rebindTextures=O,this.setupRenderTarget=R,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Y}function gx(i,e){function t(n,r=In){let s,o=Dt.getTransfer(r);if(n===hi)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===Ur)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===so)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===rh)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===ra||n===sa||n===oa||n===aa)if(o===Wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Ql||n===ec||n===tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===jl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===rc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nc||n===ic)return o===Wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===yc||n===bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vc)return o===Wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===wc||n===Tc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Mc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends or{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,p=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Th,h={},w=t.getContextAttributes(),A=null,y=null,b=[],M=[],N=new Ze,B=null,E=new Nn;E.viewport=new Ot;let x=new Nn;x.viewport=new Ot;let P=[E,x],F=new Pl,W=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let H=b[G];return H===void 0&&(H=new $s,b[G]=H),H.getTargetRaySpace()},this.getControllerGrip=function(G){let H=b[G];return H===void 0&&(H=new $s,b[G]=H),H.getGripSpace()},this.getHand=function(G){let H=b[G];return H===void 0&&(H=new $s,b[G]=H),H.getHandSpace()};function X(G){let H=M.indexOf(G.inputSource);if(H===-1)return;let ae=b[H];ae!==void 0&&(ae.update(G.inputSource,G.frame,c||o),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",re);for(let G=0;G<b.length;G++){let H=M[G];H!==null&&(M[G]=null,b[G].disconnect(H))}W=null,k=null,g.reset();for(let G in h)delete h[G];e.setRenderTarget(A),f=null,p=null,u=null,r=null,y=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",D),r.addEventListener("inputsourceschange",re),w.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(N),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ce=null,te=null;w.depth&&(te=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=w.stencil?so:Ys,ce=w.stencil?ro:Ur);let ne={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new vi(p.textureWidth,p.textureHeight,{format:Jn,type:hi,depthTexture:new is(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vi(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(G){for(let H=0;H<G.removed.length;H++){let ae=G.removed[H],ce=M.indexOf(ae);ce>=0&&(M[ce]=null,b[ce].disconnect(ae))}for(let H=0;H<G.added.length;H++){let ae=G.added[H],ce=M.indexOf(ae);if(ce===-1){for(let ne=0;ne<b.length;ne++)if(ne>=M.length){M.push(ae),ce=ne;break}else if(M[ne]===null){M[ne]=ae,ce=ne;break}if(ce===-1)break}let te=b[ce];te&&te.connect(ae)}}let j=new xe,pe=new xe;function me(G,H,ae){j.setFromMatrixPosition(H.matrixWorld),pe.setFromMatrixPosition(ae.matrixWorld);let ce=j.distanceTo(pe),te=H.projectionMatrix.elements,ne=ae.projectionMatrix.elements,O=te[14]/(te[10]-1),R=te[14]/(te[10]+1),K=(te[9]+1)/te[5],ie=(te[9]-1)/te[5],oe=(te[8]-1)/te[0],ee=(ne[8]+1)/ne[0],Se=O*oe,Y=O*ee,le=ce/(-oe+ee),ve=le*-oe;if(H.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ve),G.translateZ(le),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),te[10]===-1)G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let de=O+le,z=R+le,S=Se-ve,q=Y+(ce-ve),C=K*R/z*de,v=ie*R/z*de;G.projectionMatrix.makePerspective(S,q,C,v,de,z),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Te(G,H){H===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(H.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let H=G.near,ae=G.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),F.near=x.near=E.near=H,F.far=x.far=E.far=ae,(W!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,k=F.far),F.layers.mask=G.layers.mask|6,E.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;let ce=G.parent,te=F.cameras;Te(F,ce);for(let ne=0;ne<te.length;ne++)Te(te[ne],ce);te.length===2?me(F,E,x):F.projectionMatrix.copy(E.projectionMatrix),se(G,F,ce)};function se(G,H,ae){ae===null?G.matrix.copy(H.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(H.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ul*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(G){return h[G]};let ge=null;function _e(G,H){if(d=H.getViewerPose(c||o),m=H,d!==null){let ae=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ce=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,ce=!0);for(let R=0;R<ae.length;R++){let K=ae[R],ie=null;if(f!==null)ie=f.getViewport(K);else{let ee=u.getViewSubImage(p,K);ie=ee.viewport,R===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let oe=P[R];oe===void 0&&(oe=new Nn,oe.layers.enable(R),oe.viewport=new Ot,P[R]=oe),oe.matrix.fromArray(K.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(K.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ie.x,ie.y,ie.width,ie.height),R===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ce===!0&&F.cameras.push(oe)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let R=u.getDepthInformation(ae[0]);R&&R.isValid&&R.texture&&g.init(R,r.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<ae.length;R++){let K=ae[R].camera;if(K){let ie=h[K];ie||(ie=new Zo,h[K]=ie);let oe=u.getCameraImage(K);ie.sourceTexture=oe}}}}for(let ae=0;ae<b.length;ae++){let ce=M[ae],te=b[ae];ce!==null&&te!==void 0&&te.update(ce,H,c||o)}ge&&ge(G,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let J=new jd;J.setAnimationLoop(_e),this.setAnimationLoop=function(G){ge=G},this.dispose=function(){}}},hs=new hn,vx=new ot;function yx(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,lh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,w,A,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),u(g,h)):h.isMeshPhongMaterial?(s(g,h),d(g,h)):h.isMeshStandardMaterial?(s(g,h),p(g,h),h.isMeshPhysicalMaterial&&f(g,h,y)):h.isMeshMatcapMaterial?(s(g,h),m(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),_(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,w,A):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Mn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Mn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let w=e.get(h),A=w.envMap,y=w.envMapRotation;A&&(g.envMap.value=A,hs.copy(y),hs.x*=-1,hs.y*=-1,hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),g.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(hs)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,w,A){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*w,g.scale.value=A*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function u(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function f(g,h,w){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){let w=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){let y=A.program;n.uniformBlockBinding(w,y)}function c(w,A){let y=r[w.id];y===void 0&&(m(w),y=d(w),r[w.id]=y,w.addEventListener("dispose",g));let b=A.program;n.updateUBOMapping(w,b);let M=e.render.frame;s[w.id]!==M&&(p(w),s[w.id]=M)}function d(w){let A=u();w.__bindingPointIndex=A;let y=i.createBuffer(),b=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let A=r[w.id],y=w.uniforms,b=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,N=y.length;M<N;M++){let B=Array.isArray(y[M])?y[M]:[y[M]];for(let E=0,x=B.length;E<x;E++){let P=B[E];if(f(P,M,E,b)===!0){let F=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],k=0;for(let X=0;X<W.length;X++){let D=W[X],re=_(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+k,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,k),k+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,A,y,b){let M=w.value,N=A+"_"+y;if(b[N]===void 0)return typeof M=="number"||typeof M=="boolean"?b[N]=M:b[N]=M.clone(),!0;{let B=b[N];if(typeof M=="number"||typeof M=="boolean"){if(B!==M)return b[N]=M,!0}else if(B.equals(M)===!1)return B.copy(M),!0}return!1}function m(w){let A=w.uniforms,y=0,b=16;for(let N=0,B=A.length;N<B;N++){let E=Array.isArray(A[N])?A[N]:[A[N]];for(let x=0,P=E.length;x<P;x++){let F=E[x],W=Array.isArray(F.value)?F.value:[F.value];for(let k=0,X=W.length;k<X;k++){let D=W[k],re=_(D),j=y%b,pe=j%re.boundary,me=j+pe;y+=pe,me!==0&&b-me<re.storage&&(y+=b-me),F.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=re.storage}}}let M=y%b;return M>0&&(y+=b-M),w.__size=y,w.__cache={},this}function _(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function g(w){let A=w.target;A.removeEventListener("dispose",g);let y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function h(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var Pc=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,h=null,w=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Gt;let M=0,N=0,B=null,E=-1,x=null,P=new Ot,F=new Ot,W=null,k=new ke(0),X=0,D=t.width,re=t.height,j=1,pe=null,me=null,Te=new Ot(0,0,D,re),se=new Ot(0,0,D,re),ge=!1,_e=new Qs,J=!1,G=!1,H=new ot,ae=new xe,ce=new Ot,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function O(){return B===null?j:1}let R=n;function K(L,he){return t.getContext(L,he)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),R===null){let he="webgl2";if(R=K(he,L),R===null)throw K(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ie,oe,ee,Se,Y,le,ve,de,z,S,q,C,v,T,U,I,V,$,Z,ue,be,Me,fe,Pe;function Q(){ie=new zg(R),ie.init(),Me=new gx(R,ie),oe=new Lg(R,ie,e,Me),ee=new px(R,ie),oe.reversedDepthBuffer&&p&&ee.buffers.depth.setReversed(!0),Se=new Gg(R),Y=new tx,le=new mx(R,ie,ee,Y,oe,Me,Se),ve=new Ug(y),de=new Og(y),z=new Z0(R),fe=new Ig(R,z),S=new kg(R,z,Se,fe),q=new Wg(R,S,z,Se),Z=new Hg(R,oe,le),I=new Dg(Y),C=new ex(y,ve,de,ie,oe,fe,I),v=new yx(y,Y),T=new ix,U=new cx(ie),$=new Rg(y,ve,de,ee,q,f,l),V=new fx(y,q,oe),Pe=new bx(R,Se,oe,ee),ue=new Pg(R,ie,Se),be=new Vg(R,ie,Se),Se.programs=C.programs,y.capabilities=oe,y.extensions=ie,y.properties=Y,y.renderLists=T,y.shadowMap=V,y.state=ee,y.info=Se}Q();let ye=new Ah(y,R);this.xr=ye,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let L=ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(L){L!==void 0&&(j=L,this.setSize(D,re,!1))},this.getSize=function(L){return L.set(D,re)},this.setSize=function(L,he,Ae=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,re=he,t.width=Math.floor(L*j),t.height=Math.floor(he*j),Ae===!0&&(t.style.width=L+"px",t.style.height=he+"px"),this.setViewport(0,0,L,he)},this.getDrawingBufferSize=function(L){return L.set(D*j,re*j).floor()},this.setDrawingBufferSize=function(L,he,Ae){D=L,re=he,j=Ae,t.width=Math.floor(L*Ae),t.height=Math.floor(he*Ae),this.setViewport(0,0,L,he)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(Te)},this.setViewport=function(L,he,Ae,Ce){L.isVector4?Te.set(L.x,L.y,L.z,L.w):Te.set(L,he,Ae,Ce),ee.viewport(P.copy(Te).multiplyScalar(j).round())},this.getScissor=function(L){return L.copy(se)},this.setScissor=function(L,he,Ae,Ce){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,he,Ae,Ce),ee.scissor(F.copy(se).multiplyScalar(j).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(L){ee.setScissorTest(ge=L)},this.setOpaqueSort=function(L){pe=L},this.setTransparentSort=function(L){me=L},this.getClearColor=function(L){return L.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(L=!0,he=!0,Ae=!0){let Ce=0;if(L){let Ee=!1;if(B!==null){let Be=B.texture.format;Ee=Be===Kl||Be===$l||Be===Jl}if(Ee){let Be=B.texture.type,Oe=Be===hi||Be===Ur||Be===io||Be===ro||Be===ql||Be===Yl,He=$.getClearColor(),Ve=$.getClearAlpha(),$e=He.r,Ke=He.g,Ye=He.b;Oe?(m[0]=$e,m[1]=Ke,m[2]=Ye,m[3]=Ve,R.clearBufferuiv(R.COLOR,0,m)):(_[0]=$e,_[1]=Ke,_[2]=Ye,_[3]=Ve,R.clearBufferiv(R.COLOR,0,_))}else Ce|=R.COLOR_BUFFER_BIT}he&&(Ce|=R.DEPTH_BUFFER_BIT),Ae&&(Ce|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),$.dispose(),T.dispose(),U.dispose(),Y.dispose(),ve.dispose(),de.dispose(),q.dispose(),fe.dispose(),Pe.dispose(),C.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",lt),ye.removeEventListener("sessionend",vt),ct.stop()};function Re(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=Se.autoReset,he=V.enabled,Ae=V.autoUpdate,Ce=V.needsUpdate,Ee=V.type;Q(),Se.autoReset=L,V.enabled=he,V.autoUpdate=Ae,V.needsUpdate=Ce,V.type=Ee}function Ie(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function we(L){let he=L.target;he.removeEventListener("dispose",we),Ue(he)}function Ue(L){Le(L),Y.remove(L)}function Le(L){let he=Y.get(L).programs;he!==void 0&&(he.forEach(function(Ae){C.releaseProgram(Ae)}),L.isShaderMaterial&&C.releaseShaderCache(L))}this.renderBufferDirect=function(L,he,Ae,Ce,Ee,Be){he===null&&(he=te);let Oe=Ee.isMesh&&Ee.matrixWorld.determinant()<0,He=zt(L,he,Ae,Ce,Ee);ee.setMaterial(Ce,Oe);let Ve=Ae.index,$e=1;if(Ce.wireframe===!0){if(Ve=S.getWireframeAttribute(Ae),Ve===void 0)return;$e=2}let Ke=Ae.drawRange,Ye=Ae.attributes.position,ft=Ke.start*$e,wt=(Ke.start+Ke.count)*$e;Be!==null&&(ft=Math.max(ft,Be.start*$e),wt=Math.min(wt,(Be.start+Be.count)*$e)),Ve!==null?(ft=Math.max(ft,0),wt=Math.min(wt,Ve.count)):Ye!=null&&(ft=Math.max(ft,0),wt=Math.min(wt,Ye.count));let Bt=wt-ft;if(Bt<0||Bt===1/0)return;fe.setup(Ee,Ce,He,Ae,Ve);let Lt,kt=ue;if(Ve!==null&&(Lt=z.get(Ve),kt=be,kt.setIndex(Lt)),Ee.isMesh)Ce.wireframe===!0?(ee.setLineWidth(Ce.wireframeLinewidth*O()),kt.setMode(R.LINES)):kt.setMode(R.TRIANGLES);else if(Ee.isLine){let Qe=Ce.linewidth;Qe===void 0&&(Qe=1),ee.setLineWidth(Qe*O()),Ee.isLineSegments?kt.setMode(R.LINES):Ee.isLineLoop?kt.setMode(R.LINE_LOOP):kt.setMode(R.LINE_STRIP)}else Ee.isPoints?kt.setMode(R.POINTS):Ee.isSprite&&kt.setMode(R.TRIANGLES);if(Ee.isBatchedMesh)if(Ee._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount,Ee._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))kt.renderMultiDraw(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount);else{let Qe=Ee._multiDrawStarts,Yt=Ee._multiDrawCounts,Ct=Ee._multiDrawCount,On=Ve?z.get(Ve).bytesPerElement:1,zn=Y.get(Ce).currentProgram.getUniforms();for(let kn=0;kn<Ct;kn++)zn.setValue(R,"_gl_DrawID",kn),kt.render(Qe[kn]/On,Yt[kn])}else if(Ee.isInstancedMesh)kt.renderInstances(ft,Bt,Ee.count);else if(Ae.isInstancedBufferGeometry){let Qe=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,Yt=Math.min(Ae.instanceCount,Qe);kt.renderInstances(ft,Bt,Yt)}else kt.render(ft,Bt)};function Ne(L,he,Ae){L.transparent===!0&&L.side===ut&&L.forceSinglePass===!1?(L.side=Mn,L.needsUpdate=!0,Nt(L,he,Ae),L.side=Ui,L.needsUpdate=!0,Nt(L,he,Ae),L.side=ut):Nt(L,he,Ae)}this.compile=function(L,he,Ae=null){Ae===null&&(Ae=L),h=U.get(Ae),h.init(he),A.push(h),Ae.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(he.layers)&&(h.pushLight(Ee),Ee.castShadow&&h.pushShadow(Ee))}),L!==Ae&&L.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(he.layers)&&(h.pushLight(Ee),Ee.castShadow&&h.pushShadow(Ee))}),h.setupLights();let Ce=new Set;return L.traverse(function(Ee){if(!(Ee.isMesh||Ee.isPoints||Ee.isLine||Ee.isSprite))return;let Be=Ee.material;if(Be)if(Array.isArray(Be))for(let Oe=0;Oe<Be.length;Oe++){let He=Be[Oe];Ne(He,Ae,Ee),Ce.add(He)}else Ne(Be,Ae,Ee),Ce.add(Be)}),h=A.pop(),Ce},this.compileAsync=function(L,he,Ae=null){let Ce=this.compile(L,he,Ae);return new Promise(Ee=>{function Be(){if(Ce.forEach(function(Oe){Y.get(Oe).currentProgram.isReady()&&Ce.delete(Oe)}),Ce.size===0){Ee(L);return}setTimeout(Be,10)}ie.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ge=null;function st(L){Ge&&Ge(L)}function lt(){ct.stop()}function vt(){ct.start()}let ct=new jd;ct.setAnimationLoop(st),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(L){Ge=L,ye.setAnimationLoop(L),L===null?ct.stop():ct.start()},ye.addEventListener("sessionstart",lt),ye.addEventListener("sessionend",vt),this.render=function(L,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(he),he=ye.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,he,B),h=U.get(L,A.length),h.init(he),A.push(h),H.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),_e.setFromProjectionMatrix(H,Di,he.reversedDepth),G=this.localClippingEnabled,J=I.init(this.clippingPlanes,G),g=T.get(L,w.length),g.init(),w.push(g),ye.enabled===!0&&ye.isPresenting===!0){let Be=y.xr.getDepthSensingMesh();Be!==null&&qe(Be,he,-1/0,y.sortObjects)}qe(L,he,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(pe,me),ne=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ne&&$.addToRenderList(g,L),this.info.render.frame++,J===!0&&I.beginShadows();let Ae=h.state.shadowsArray;V.render(Ae,L,he),J===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ce=g.opaque,Ee=g.transmissive;if(h.setupLights(),he.isArrayCamera){let Be=he.cameras;if(Ee.length>0)for(let Oe=0,He=Be.length;Oe<He;Oe++){let Ve=Be[Oe];gt(Ce,Ee,L,Ve)}ne&&$.render(L);for(let Oe=0,He=Be.length;Oe<He;Oe++){let Ve=Be[Oe];tt(g,L,Ve,Ve.viewport)}}else Ee.length>0&&gt(Ce,Ee,L,he),ne&&$.render(L),tt(g,L,he);B!==null&&N===0&&(le.updateMultisampleRenderTarget(B),le.updateRenderTargetMipmap(B)),L.isScene===!0&&L.onAfterRender(y,L,he),fe.resetDefaultState(),E=-1,x=null,A.pop(),A.length>0?(h=A[A.length-1],J===!0&&I.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function qe(L,he,Ae,Ce){if(L.visible===!1)return;if(L.layers.test(he.layers)){if(L.isGroup)Ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(he);else if(L.isLight)h.pushLight(L),L.castShadow&&h.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||_e.intersectsSprite(L)){Ce&&ce.setFromMatrixPosition(L.matrixWorld).applyMatrix4(H);let Oe=q.update(L),He=L.material;He.visible&&g.push(L,Oe,He,Ae,ce.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||_e.intersectsObject(L))){let Oe=q.update(L),He=L.material;if(Ce&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ce.copy(L.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ce.copy(Oe.boundingSphere.center)),ce.applyMatrix4(L.matrixWorld).applyMatrix4(H)),Array.isArray(He)){let Ve=Oe.groups;for(let $e=0,Ke=Ve.length;$e<Ke;$e++){let Ye=Ve[$e],ft=He[Ye.materialIndex];ft&&ft.visible&&g.push(L,Oe,ft,Ae,ce.z,Ye)}}else He.visible&&g.push(L,Oe,He,Ae,ce.z,null)}}let Be=L.children;for(let Oe=0,He=Be.length;Oe<He;Oe++)qe(Be[Oe],he,Ae,Ce)}function tt(L,he,Ae,Ce){let Ee=L.opaque,Be=L.transmissive,Oe=L.transparent;h.setupLightsView(Ae),J===!0&&I.setGlobalState(y.clippingPlanes,Ae),Ce&&ee.viewport(P.copy(Ce)),Ee.length>0&&Je(Ee,he,Ae),Be.length>0&&Je(Be,he,Ae),Oe.length>0&&Je(Oe,he,Ae),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function gt(L,he,Ae,Ce){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Ce.id]===void 0&&(h.state.transmissionRenderTarget[Ce.id]=new vi(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Nr:hi,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let Be=h.state.transmissionRenderTarget[Ce.id],Oe=Ce.viewport||P;Be.setSize(Oe.z*y.transmissionResolutionScale,Oe.w*y.transmissionResolutionScale);let He=y.getRenderTarget(),Ve=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(Be),y.getClearColor(k),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),ne&&$.render(Ae);let Ke=y.toneMapping;y.toneMapping=hr;let Ye=Ce.viewport;if(Ce.viewport!==void 0&&(Ce.viewport=void 0),h.setupLightsView(Ce),J===!0&&I.setGlobalState(y.clippingPlanes,Ce),Je(L,Ae,Ce),le.updateMultisampleRenderTarget(Be),le.updateRenderTargetMipmap(Be),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let wt=0,Bt=he.length;wt<Bt;wt++){let Lt=he[wt],kt=Lt.object,Qe=Lt.geometry,Yt=Lt.material,Ct=Lt.group;if(Yt.side===ut&&kt.layers.test(Ce.layers)){let On=Yt.side;Yt.side=Mn,Yt.needsUpdate=!0,Mt(kt,Ae,Ce,Qe,Yt,Ct),Yt.side=On,Yt.needsUpdate=!0,ft=!0}}ft===!0&&(le.updateMultisampleRenderTarget(Be),le.updateRenderTargetMipmap(Be))}y.setRenderTarget(He,Ve,$e),y.setClearColor(k,X),Ye!==void 0&&(Ce.viewport=Ye),y.toneMapping=Ke}function Je(L,he,Ae){let Ce=he.isScene===!0?he.overrideMaterial:null;for(let Ee=0,Be=L.length;Ee<Be;Ee++){let Oe=L[Ee],He=Oe.object,Ve=Oe.geometry,$e=Oe.group,Ke=Oe.material;Ke.allowOverride===!0&&Ce!==null&&(Ke=Ce),He.layers.test(Ae.layers)&&Mt(He,he,Ae,Ve,Ke,$e)}}function Mt(L,he,Ae,Ce,Ee,Be){L.onBeforeRender(y,he,Ae,Ce,Ee,Be),L.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Ee.onBeforeRender(y,he,Ae,Ce,L,Be),Ee.transparent===!0&&Ee.side===ut&&Ee.forceSinglePass===!1?(Ee.side=Mn,Ee.needsUpdate=!0,y.renderBufferDirect(Ae,he,Ce,Ee,L,Be),Ee.side=Ui,Ee.needsUpdate=!0,y.renderBufferDirect(Ae,he,Ce,Ee,L,Be),Ee.side=ut):y.renderBufferDirect(Ae,he,Ce,Ee,L,Be),L.onAfterRender(y,he,Ae,Ce,Ee,Be)}function Nt(L,he,Ae){he.isScene!==!0&&(he=te);let Ce=Y.get(L),Ee=h.state.lights,Be=h.state.shadowsArray,Oe=Ee.state.version,He=C.getParameters(L,Ee.state,Be,he,Ae),Ve=C.getProgramCacheKey(He),$e=Ce.programs;Ce.environment=L.isMeshStandardMaterial?he.environment:null,Ce.fog=he.fog,Ce.envMap=(L.isMeshStandardMaterial?de:ve).get(L.envMap||Ce.environment),Ce.envMapRotation=Ce.environment!==null&&L.envMap===null?he.environmentRotation:L.envMapRotation,$e===void 0&&(L.addEventListener("dispose",we),$e=new Map,Ce.programs=$e);let Ke=$e.get(Ve);if(Ke!==void 0){if(Ce.currentProgram===Ke&&Ce.lightsStateVersion===Oe)return Qt(L,He),Ke}else He.uniforms=C.getUniforms(L),L.onBeforeCompile(He,y),Ke=C.acquireProgram(He,Ve),$e.set(Ve,Ke),Ce.uniforms=He.uniforms;let Ye=Ce.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ye.clippingPlanes=I.uniform),Qt(L,He),Ce.needsLights=Bn(L),Ce.lightsStateVersion=Oe,Ce.needsLights&&(Ye.ambientLightColor.value=Ee.state.ambient,Ye.lightProbe.value=Ee.state.probe,Ye.directionalLights.value=Ee.state.directional,Ye.directionalLightShadows.value=Ee.state.directionalShadow,Ye.spotLights.value=Ee.state.spot,Ye.spotLightShadows.value=Ee.state.spotShadow,Ye.rectAreaLights.value=Ee.state.rectArea,Ye.ltc_1.value=Ee.state.rectAreaLTC1,Ye.ltc_2.value=Ee.state.rectAreaLTC2,Ye.pointLights.value=Ee.state.point,Ye.pointLightShadows.value=Ee.state.pointShadow,Ye.hemisphereLights.value=Ee.state.hemi,Ye.directionalShadowMap.value=Ee.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Ee.state.directionalShadowMatrix,Ye.spotShadowMap.value=Ee.state.spotShadowMap,Ye.spotLightMatrix.value=Ee.state.spotLightMatrix,Ye.spotLightMap.value=Ee.state.spotLightMap,Ye.pointShadowMap.value=Ee.state.pointShadowMap,Ye.pointShadowMatrix.value=Ee.state.pointShadowMatrix),Ce.currentProgram=Ke,Ce.uniformsList=null,Ke}function Ft(L){if(L.uniformsList===null){let he=L.currentProgram.getUniforms();L.uniformsList=co.seqWithValue(he.seq,L.uniforms)}return L.uniformsList}function Qt(L,he){let Ae=Y.get(L);Ae.outputColorSpace=he.outputColorSpace,Ae.batching=he.batching,Ae.batchingColor=he.batchingColor,Ae.instancing=he.instancing,Ae.instancingColor=he.instancingColor,Ae.instancingMorph=he.instancingMorph,Ae.skinning=he.skinning,Ae.morphTargets=he.morphTargets,Ae.morphNormals=he.morphNormals,Ae.morphColors=he.morphColors,Ae.morphTargetsCount=he.morphTargetsCount,Ae.numClippingPlanes=he.numClippingPlanes,Ae.numIntersection=he.numClipIntersection,Ae.vertexAlphas=he.vertexAlphas,Ae.vertexTangents=he.vertexTangents,Ae.toneMapping=he.toneMapping}function zt(L,he,Ae,Ce,Ee){he.isScene!==!0&&(he=te),le.resetTextureUnits();let Be=he.fog,Oe=Ce.isMeshStandardMaterial?he.environment:null,He=B===null?y.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:jr,Ve=(Ce.isMeshStandardMaterial?de:ve).get(Ce.envMap||Oe),$e=Ce.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,Ke=!!Ae.attributes.tangent&&(!!Ce.normalMap||Ce.anisotropy>0),Ye=!!Ae.morphAttributes.position,ft=!!Ae.morphAttributes.normal,wt=!!Ae.morphAttributes.color,Bt=hr;Ce.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let Lt=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,kt=Lt!==void 0?Lt.length:0,Qe=Y.get(Ce),Yt=h.state.lights;if(J===!0&&(G===!0||L!==x)){let Vt=L===x&&Ce.id===E;I.setState(Ce,L,Vt)}let Ct=!1;Ce.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Yt.state.version||Qe.outputColorSpace!==He||Ee.isBatchedMesh&&Qe.batching===!1||!Ee.isBatchedMesh&&Qe.batching===!0||Ee.isBatchedMesh&&Qe.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&Qe.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&Qe.instancing===!1||!Ee.isInstancedMesh&&Qe.instancing===!0||Ee.isSkinnedMesh&&Qe.skinning===!1||!Ee.isSkinnedMesh&&Qe.skinning===!0||Ee.isInstancedMesh&&Qe.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Qe.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Qe.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Qe.instancingMorph===!1&&Ee.morphTexture!==null||Qe.envMap!==Ve||Ce.fog===!0&&Qe.fog!==Be||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==I.numPlanes||Qe.numIntersection!==I.numIntersection)||Qe.vertexAlphas!==$e||Qe.vertexTangents!==Ke||Qe.morphTargets!==Ye||Qe.morphNormals!==ft||Qe.morphColors!==wt||Qe.toneMapping!==Bt||Qe.morphTargetsCount!==kt)&&(Ct=!0):(Ct=!0,Qe.__version=Ce.version);let On=Qe.currentProgram;Ct===!0&&(On=Nt(Ce,he,Ee));let zn=!1,kn=!1,Wr=!1,Zt=On.getUniforms(),Vn=Qe.uniforms;if(ee.useProgram(On.program)&&(zn=!0,kn=!0,Wr=!0),Ce.id!==E&&(E=Ce.id,kn=!0),zn||x!==L){ee.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Zt.setValue(R,"projectionMatrix",L.projectionMatrix),Zt.setValue(R,"viewMatrix",L.matrixWorldInverse);let cn=Zt.map.cameraPosition;cn!==void 0&&cn.setValue(R,ae.setFromMatrixPosition(L.matrixWorld)),oe.logarithmicDepthBuffer&&Zt.setValue(R,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Ce.isMeshPhongMaterial||Ce.isMeshToonMaterial||Ce.isMeshLambertMaterial||Ce.isMeshBasicMaterial||Ce.isMeshStandardMaterial||Ce.isShaderMaterial)&&Zt.setValue(R,"isOrthographic",L.isOrthographicCamera===!0),x!==L&&(x=L,kn=!0,Wr=!0)}if(Ee.isSkinnedMesh){Zt.setOptional(R,Ee,"bindMatrix"),Zt.setOptional(R,Ee,"bindMatrixInverse");let Vt=Ee.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Zt.setValue(R,"boneTexture",Vt.boneTexture,le))}Ee.isBatchedMesh&&(Zt.setOptional(R,Ee,"batchingTexture"),Zt.setValue(R,"batchingTexture",Ee._matricesTexture,le),Zt.setOptional(R,Ee,"batchingIdTexture"),Zt.setValue(R,"batchingIdTexture",Ee._indirectTexture,le),Zt.setOptional(R,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&Zt.setValue(R,"batchingColorTexture",Ee._colorsTexture,le));let Gn=Ae.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&Z.update(Ee,Ae,On),(kn||Qe.receiveShadow!==Ee.receiveShadow)&&(Qe.receiveShadow=Ee.receiveShadow,Zt.setValue(R,"receiveShadow",Ee.receiveShadow)),Ce.isMeshGouraudMaterial&&Ce.envMap!==null&&(Vn.envMap.value=Ve,Vn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Ce.isMeshStandardMaterial&&Ce.envMap===null&&he.environment!==null&&(Vn.envMapIntensity.value=he.environmentIntensity),kn&&(Zt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Qe.needsLights&&qt(Vn,Wr),Be&&Ce.fog===!0&&v.refreshFogUniforms(Vn,Be),v.refreshMaterialUniforms(Vn,Ce,j,re,h.state.transmissionRenderTarget[L.id]),co.upload(R,Ft(Qe),Vn,le)),Ce.isShaderMaterial&&Ce.uniformsNeedUpdate===!0&&(co.upload(R,Ft(Qe),Vn,le),Ce.uniformsNeedUpdate=!1),Ce.isSpriteMaterial&&Zt.setValue(R,"center",Ee.center),Zt.setValue(R,"modelViewMatrix",Ee.modelViewMatrix),Zt.setValue(R,"normalMatrix",Ee.normalMatrix),Zt.setValue(R,"modelMatrix",Ee.matrixWorld),Ce.isShaderMaterial||Ce.isRawShaderMaterial){let Vt=Ce.uniformsGroups;for(let cn=0,Ri=Vt.length;cn<Ri;cn++){let En=Vt[cn];Pe.update(En,On),Pe.bind(En,On)}}return On}function qt(L,he){L.ambientLightColor.needsUpdate=he,L.lightProbe.needsUpdate=he,L.directionalLights.needsUpdate=he,L.directionalLightShadows.needsUpdate=he,L.pointLights.needsUpdate=he,L.pointLightShadows.needsUpdate=he,L.spotLights.needsUpdate=he,L.spotLightShadows.needsUpdate=he,L.rectAreaLights.needsUpdate=he,L.hemisphereLights.needsUpdate=he}function Bn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,he,Ae){let Ce=Y.get(L);Ce.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Ce.__autoAllocateDepthBuffer===!1&&(Ce.__useRenderToTexture=!1),Y.get(L.texture).__webglTexture=he,Y.get(L.depthTexture).__webglTexture=Ce.__autoAllocateDepthBuffer?void 0:Ae,Ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,he){let Ae=Y.get(L);Ae.__webglFramebuffer=he,Ae.__useDefaultFramebuffer=he===void 0};let Ci=R.createFramebuffer();this.setRenderTarget=function(L,he=0,Ae=0){B=L,M=he,N=Ae;let Ce=!0,Ee=null,Be=!1,Oe=!1;if(L){let Ve=Y.get(L);if(Ve.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(R.FRAMEBUFFER,null),Ce=!1;else if(Ve.__webglFramebuffer===void 0)le.setupRenderTarget(L);else if(Ve.__hasExternalTextures)le.rebindTextures(L,Y.get(L.texture).__webglTexture,Y.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ye=L.depthTexture;if(Ve.__boundDepthTexture!==Ye){if(Ye!==null&&Y.has(Ye)&&(L.width!==Ye.image.width||L.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(L)}}let $e=L.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Oe=!0);let Ke=Y.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ke[he])?Ee=Ke[he][Ae]:Ee=Ke[he],Be=!0):L.samples>0&&le.useMultisampledRTT(L)===!1?Ee=Y.get(L).__webglMultisampledFramebuffer:Array.isArray(Ke)?Ee=Ke[Ae]:Ee=Ke,P.copy(L.viewport),F.copy(L.scissor),W=L.scissorTest}else P.copy(Te).multiplyScalar(j).floor(),F.copy(se).multiplyScalar(j).floor(),W=ge;if(Ae!==0&&(Ee=Ci),ee.bindFramebuffer(R.FRAMEBUFFER,Ee)&&Ce&&ee.drawBuffers(L,Ee),ee.viewport(P),ee.scissor(F),ee.setScissorTest(W),Be){let Ve=Y.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve.__webglTexture,Ae)}else if(Oe){let Ve=he;for(let $e=0;$e<L.textures.length;$e++){let Ke=Y.get(L.textures[$e]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+$e,Ke.__webglTexture,Ae,Ve)}}else if(L!==null&&Ae!==0){let Ve=Y.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ve.__webglTexture,Ae)}E=-1},this.readRenderTargetPixels=function(L,he,Ae,Ce,Ee,Be,Oe,He=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){ee.bindFramebuffer(R.FRAMEBUFFER,Ve);try{let $e=L.textures[He],Ke=$e.format,Ye=$e.type;if(!oe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=L.width-Ce&&Ae>=0&&Ae<=L.height-Ee&&(L.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+He),R.readPixels(he,Ae,Ce,Ee,Me.convert(Ke),Me.convert(Ye),Be))}finally{let $e=B!==null?Y.get(B).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(L,he,Ae,Ce,Ee,Be,Oe,He=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(he>=0&&he<=L.width-Ce&&Ae>=0&&Ae<=L.height-Ee){ee.bindFramebuffer(R.FRAMEBUFFER,Ve);let $e=L.textures[He],Ke=$e.format,Ye=$e.type;if(!oe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ft),R.bufferData(R.PIXEL_PACK_BUFFER,Be.byteLength,R.STREAM_READ),L.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+He),R.readPixels(he,Ae,Ce,Ee,Me.convert(Ke),Me.convert(Ye),0);let wt=B!==null?Y.get(B).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,wt);let Bt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Td(R,Bt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ft),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Be),R.deleteBuffer(ft),R.deleteSync(Bt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,he=null,Ae=0){let Ce=Math.pow(2,-Ae),Ee=Math.floor(L.image.width*Ce),Be=Math.floor(L.image.height*Ce),Oe=he!==null?he.x:0,He=he!==null?he.y:0;le.setTexture2D(L,0),R.copyTexSubImage2D(R.TEXTURE_2D,Ae,0,0,Oe,He,Ee,Be),ee.unbindTexture()};let Hi=R.createFramebuffer(),Ps=R.createFramebuffer();this.copyTextureToTexture=function(L,he,Ae=null,Ce=null,Ee=0,Be=null){Be===null&&(Ee!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=Ee,Ee=0):Be=0);let Oe,He,Ve,$e,Ke,Ye,ft,wt,Bt,Lt=L.isCompressedTexture?L.mipmaps[Be]:L.image;if(Ae!==null)Oe=Ae.max.x-Ae.min.x,He=Ae.max.y-Ae.min.y,Ve=Ae.isBox3?Ae.max.z-Ae.min.z:1,$e=Ae.min.x,Ke=Ae.min.y,Ye=Ae.isBox3?Ae.min.z:0;else{let Gn=Math.pow(2,-Ee);Oe=Math.floor(Lt.width*Gn),He=Math.floor(Lt.height*Gn),L.isDataArrayTexture?Ve=Lt.depth:L.isData3DTexture?Ve=Math.floor(Lt.depth*Gn):Ve=1,$e=0,Ke=0,Ye=0}Ce!==null?(ft=Ce.x,wt=Ce.y,Bt=Ce.z):(ft=0,wt=0,Bt=0);let kt=Me.convert(he.format),Qe=Me.convert(he.type),Yt;he.isData3DTexture?(le.setTexture3D(he,0),Yt=R.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(le.setTexture2DArray(he,0),Yt=R.TEXTURE_2D_ARRAY):(le.setTexture2D(he,0),Yt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,he.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,he.unpackAlignment);let Ct=R.getParameter(R.UNPACK_ROW_LENGTH),On=R.getParameter(R.UNPACK_IMAGE_HEIGHT),zn=R.getParameter(R.UNPACK_SKIP_PIXELS),kn=R.getParameter(R.UNPACK_SKIP_ROWS),Wr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$e),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ye);let Zt=L.isDataArrayTexture||L.isData3DTexture,Vn=he.isDataArrayTexture||he.isData3DTexture;if(L.isDepthTexture){let Gn=Y.get(L),Vt=Y.get(he),cn=Y.get(Gn.__renderTarget),Ri=Y.get(Vt.__renderTarget);ee.bindFramebuffer(R.READ_FRAMEBUFFER,cn.__webglFramebuffer),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let En=0;En<Ve;En++)Zt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Y.get(L).__webglTexture,Ee,Ye+En),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Y.get(he).__webglTexture,Be,Bt+En)),R.blitFramebuffer($e,Ke,Oe,He,ft,wt,Oe,He,R.DEPTH_BUFFER_BIT,R.NEAREST);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Ee!==0||L.isRenderTargetTexture||Y.has(L)){let Gn=Y.get(L),Vt=Y.get(he);ee.bindFramebuffer(R.READ_FRAMEBUFFER,Hi),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ps);for(let cn=0;cn<Ve;cn++)Zt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gn.__webglTexture,Ee,Ye+cn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gn.__webglTexture,Ee),Vn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.__webglTexture,Be,Bt+cn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Vt.__webglTexture,Be),Ee!==0?R.blitFramebuffer($e,Ke,Oe,He,ft,wt,Oe,He,R.COLOR_BUFFER_BIT,R.NEAREST):Vn?R.copyTexSubImage3D(Yt,Be,ft,wt,Bt+cn,$e,Ke,Oe,He):R.copyTexSubImage2D(Yt,Be,ft,wt,$e,Ke,Oe,He);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Vn?L.isDataTexture||L.isData3DTexture?R.texSubImage3D(Yt,Be,ft,wt,Bt,Oe,He,Ve,kt,Qe,Lt.data):he.isCompressedArrayTexture?R.compressedTexSubImage3D(Yt,Be,ft,wt,Bt,Oe,He,Ve,kt,Lt.data):R.texSubImage3D(Yt,Be,ft,wt,Bt,Oe,He,Ve,kt,Qe,Lt):L.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Be,ft,wt,Oe,He,kt,Qe,Lt.data):L.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Be,ft,wt,Lt.width,Lt.height,kt,Lt.data):R.texSubImage2D(R.TEXTURE_2D,Be,ft,wt,Oe,He,kt,Qe,Lt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ct),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,On),R.pixelStorei(R.UNPACK_SKIP_PIXELS,zn),R.pixelStorei(R.UNPACK_SKIP_ROWS,kn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wr),Be===0&&he.generateMipmaps&&R.generateMipmap(Yt),ee.unbindTexture()},this.initRenderTarget=function(L){Y.get(L).__webglFramebuffer===void 0&&le.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?le.setTextureCube(L,0):L.isData3DTexture?le.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?le.setTexture2DArray(L,0):le.setTexture2D(L,0),ee.unbindTexture()},this.resetState=function(){M=0,N=0,B=null,ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};function Mi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new nt,c=0;for(let d=0;d<i.length;++d){let u=i[d],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+d);d+=i[p].attributes.position.count}l.setIndex(u)}for(let d in s){let u=ip(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let p=0;p<u;++p){let f=[];for(let _=0;_<o[d].length;++_)f.push(o[d][_][p]);let m=ip(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}return l}function ip(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new on(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=d.count;p<f;p++)for(let m=0;m<t;m++){let _=d.getComponent(p,m);a.setComponent(p+u,m,_)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}var ha=(i=0,e=0,t=0)=>new xe(i,e,t),{sin:fr,cos:fa,PI:Ch,min:ca,max:ho}=Math,ua=2*Ch,sp=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,fi=(i,e,t=0)=>ha(e*fa(i),t,e*fr(i));function rp(){let i=[],e=[],t=[],n=[],r=[];return{point(s,o,a,l,c){return i.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z),e.push(a,l),n.push(...c),i.length/3-1},tri(...s){r.push(...s)},geometry(){let s=new nt;for(let[o,a,l]of[["position",i,3],["normal",t,3],["color",n,3],["uv",e,2]])s.setAttribute(o,new We(a,l));return s.setIndex(r),s.computeBoundingSphere(),s}}}function Mx(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=i?768:1536,e.height=i?512:1024,i&&t.scale(.5,.5);let n=sp(3684523),r=(d,u)=>d+(u-d)*n(),s=(d,u,p,f)=>"rgb("+[d,u,p].map(m=>Math.round(m*f)).join(",")+")";function o(d,u,p,f,m,_){t.beginPath(),t.moveTo(d,u),t.lineTo(p,f),t.strokeStyle=_,t.lineWidth=m,t.stroke()}function a(d){function u(h,w,A,y,b){let M=y,N=M*(d?r(.058,.136):r(.12,.305)),B=n(),E=r(.69,1.27)*b,x=B<.027,[P,F,W]=x?[155,110,45]:d?B>.58?[152,163,119]:[89,107,66]:[79+B*36,97+B*22,45+B*9];t.save(),t.translate(h,w),t.rotate(A);let k=r(-.9,.9)*N;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-N,M*.25,k-N*1.2,M*.63,k,M),t.bezierCurveTo(N+k,M*.71,1.23*N,M*.27,0,0),t.fillStyle=s(P,F,W,E),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-N,M*.25,k-N*1.2,M*.63,k,M),t.lineTo(k*.55,M*.51),t.fillStyle=s(P,F,W,E*r(.65,1.49)),t.fill(),o(0,0,k,M*.88,.72,"#efe2a257"),t.restore()}let p=d?15:12,f=r(-36,36),m=394,_=255,g=508;for(let h=1;h<=p;h++){let w=h/p,A=255+w*f+r(-14,14),y=502-m*w;o(_,g,A,y,(1-w)*6+1.7,"#5d4a2b");let b=h%2?1:-1,M=b*r(115,190)*(1-.38*w*w),N=-r(65,174)*(1-.49*w),B=d?10:8,E=A,x=y;for(let P=1;P<=B;P++){let F=P/B,W=A+M*F+r(-5,5),k=y+N*F+fr(F*Ch)*r(1,24);o(E,x,W,k,3.3-2.4*F,"#6a592c");let X=P%2?1:-1,D=r(10,41)*b,re=X*r(18,55);o(W,k,W+D,k+re,1.38,"#716132");for(let j=1;j<=4;j++){let pe=W+D*j*.25,me=k+re*j*.25,Te=r(20,49),se=j===4?Math.atan2(-D,re):Math.atan2(-D,re)+(j%2?1:-1)*r(.43,1.85);u(pe,me,se,Te,.73+F*.12+w*.21)}u(W,k,-b*r(1.3,3.4),r(19,44),.85+w*.18),E=W,x=k}_=A,g=y}}function l(){let d=260,u=505;for(let p=1;p<=22;p++){let f=p/22,m=246+fr(p*.33)*10+r(-6,6),_=505-429*f;o(d,u,m,_,7-5*f,"#473d28");let g=p%2?1:-1,h=g*r(98,191)*(1-.7*f*f),w=-r(114,210)*(1-.77*f*f),A=r(.68,1.1);o(m,_,m+h,_+w,4,"#495125");for(let y=0;y<17;y+=i?2:1){let b=m+h*y/16,M=_+w*y/16,N=g*r(.11,1.65),B=r(38,85)*(1-.41*f),E=b+B*fr(N),x=M-B*fa(N),P=A*r(.65,1.36);o(b,M,E,x,3.9,s(55,74,37,P));for(let F=0;F<21;F+=i?2:1){let W=b+(E-b)*F/21,k=M+(x-M)*F/21,X=N+(F%2?1:-1)*r(.29,1.25),D=r(6,21)*(1-.58*F/21);o(W,k,W+D*fr(X),k-D*fa(X),r(i?2.4:1.4,i?7:4.6),s(65+15*f,83+14*f,41+6*f,P*r(.63,1.51)))}}d=m,u=_}}for(let d=0;d<6;d++)t.save(),t.translate(d%3*512,Math.floor(d/3)*512),t.beginPath(),t.rect(1,1,510,510),t.clip(),t.translate(25,33),t.scale(.9,.94),d%3===2?l():a(d%3===1),t.restore();let c=new yn(e);return c.colorSpace=Gt,c.anisotropy=i?1:2,c}function Sx(i,e,[t,n,r,s,o,a],l,c){let d=o==="oak",u=o==="cypress",p=!d&&!u,f=sp(Math.imul(+a||l+461,2654435769)>>>0),m=(x,P)=>x+f()*(P-x),_=ha(t,n,r),g=ha(0,1,0),h=(u?.016:p?.055:.039)*s*m(.79,1.13),w=m(.78,1.16),A=m(.9,1.16);function y(x,P,F){return fi(x,P*s,F*s).add(_)}function b(x,P,F,W,k,X=!1,D=!1){c&&(W=ho(3,Math.round(W*.66)),k=ho(2,Math.round(k*.61)));let re=new rs(x),j=re.getTangent(0),pe=ha(.4,.23,.9).cross(j).normalize(),me=x[0],Te=m(0,6),se=P>.13?ho(1,Math.round(P*ua)):1,ge=0;for(let _e=0;_e<=k;_e++){let J=_e/k,G=re.getPoint(J);j=re.getTangent(J);let H=j.clone().cross(pe).normalize();pe=H.clone().cross(j).normalize(),ge+=me.distanceTo(G),me=G;let ae=(P+(F-P)*J)*(1+fr(J*17+Te)*.05);!D&&!X&&_e===k&&(ae*=.56),D&&(ae*=ca(1,.14+J*2.8)),X&&!u&&(ae*=(1+.5*J*J*J)*(1-.89*Math.pow(J,17)));let ce=X?1+.49*Math.pow(1-J,7):1,ne=(.55+ca(1,ho(0,(G.y-n)/s)*5)*.32)*ca(1,.44+ho(0,G.y-n)*3)*w;for(let O=0;O<=W;O++){let R=O/W*ua+Te+J*(X?.63:.15),K=1+(fr(5*R+J*.53)*.1+fa(3*R-J*1.31)*.07+fr(7*R)*.04)*(p?1.3:1),ie=pe.clone().multiplyScalar(fa(R)).addScaledVector(H,fr(R)),oe=G.clone().addScaledVector(ie,ae*ce*K),ee=ne*K*m(.91,1.07);D&&(ee*=.85);let Se=i.point(oe,ie,O/W*se,Te+ge*.5,[ee*A,ee,ee*(p?1.14:1.02)]);_e&&O&&i.tri(Se-W-2,Se-W-1,Se-1,Se-1,Se-W-1,Se)}}}function M(x,P,F,W,k,X){let D=P.clone().normalize(),re=D.clone().cross(g);re.lengthSq()<.001&&re.set(1,0,0),re.normalize().applyAxisAngle(D,k);let j=x.clone().sub(_);j.y-=s*(u?.4:p?.45:.56),u&&(j.y*=.14),j.normalize().addScaledVector(D,.39).addScaledVector(g,.34).normalize();let pe=d?0:p?1:2,me=f()>.5?1:0,Te=m(.67,1.29)*w*X,se=f()>.5?1:-1,ge=m(-.32,.32),_e;for(let J=0;J<=1;J++){let G=x.clone().addScaledVector(D,W*(J-.035)),H=(J?.99:.59)*Te;for(let ae=0;ae<2;ae++){let ce=ae-.5,te=G.clone().addScaledVector(re,ce*F).addScaledVector(D,ce*ge*W*J),ne=j.clone().addScaledVector(re,ce*.84).addScaledVector(D,(J-.5)*.43).normalize(),O=e.point(te,ne,(pe+.5+.99*ce*se)/3,(me+J*.986+.007)/2,[H*A,H,H*(p?1.04:1)]);!J&&!ae&&(_e=O)}}e.tri(_e,_e+1,_e+2,_e+2,_e+1,_e+3)}let N=f()*ua,B=y(N,0,-.04),E=y(N,m(.01,.051),p?.26:.328);if(u){let x=m(.072,.128)*s,P=y(N,.028,1);b([B,y(N,.008,.52),P],h,.004,9,10,!0);let F=c?92:168;for(let W=0;W<F;W++){let k=N+2.39996*W+f()*.34,X=(W+f())/F,D=.065+.805*X,re=_.clone().lerp(P,D),j=x*m(.79,1.13)*Math.pow(1-X*X,.53)*ca(1,.74+X*2.5),pe=fi(k,j*.67,s*.058).add(re),me=fi(k,j*.79,s*.115).add(re);W%(c?4:2)===0&&b([re,pe,me],.0035*s,4e-4*s,4,2);for(let Te=0;Te<4;Te++){let se=re.clone().lerp(pe,Te*.24),ge=fi(k+m(-.85,.85),m(.27,.72)*j,m(.095,.186)*s);M(se,ge,m(.72,1.5)*j*(c?1.14:1),ge.length(),m(-1.4,1.4),.76+.34*X)}}return}b([B,y(N+.4,.012,.046),y(N-.4,.021,.112),E,E.clone().add(fi(N,.003*s,.037*s))],h,h*.54,18,12,!0);for(let x=0;x<7;x++){let P=N+ua*x/7+m(-.25,.25);b([y(N-.4,.021,.112),y(N+.4,.012,.056).add(fi(P,.019*s)),y(P+.14,.054,.01),y(P+.17,m(.102,.147),-.017)],h*.84,.008,7,8,!1,!0)}for(let x=0;x<6;x++){let P=N+2.39996*x+m(-.25,.25),F=x===5,W=F?.04:m(.14,.215)*(p?1.25:1),k=F?.68:p?m(.415,.585):m(.5,.64),X=y(P,W,k),D=E.clone().lerp(X,.32).add(fi(P+.11,W*.24*s,m(-.046,.055)*s)),re=D.clone().lerp(X,.58).add(fi(P+m(-1.6,1.6),.04*s,m(-.055,.04)*s));b([E.clone().add(ha(0,(x-3)*s*.005,0)),D,re,X],h*m(.39,.59),h*.11,9,8);let j=f()*ua;for(let pe=0;pe<4;pe++){let me=F?P+pe*Ch*.5:P+(pe-1.5)*.87+m(-.17,.17),Te=[D,re,re,X][pe],se=F?.082:m(.069,.185),ge=F?.12:m(.057,.187),_e=Te.clone().lerp(X,.41).add(fi(me,s*ge,s*se)),J=Te.clone().lerp(_e,.55).add(fi(me+m(-1.6,1.6),.038*s,m(-.032,.039)*s));b([Te,J,_e],h*.213,h*.047,6,4);for(let G=0;G<4;G++){let H=me+(G-1.5)*1.27+j*.15,ae=G===0?J:_e,ce=ae.clone().add(fi(H,m(.048,.122)*s,m(-.025,.088)*s)),te=ae.clone().lerp(ce,.54).add(fi(H+.3,.018*s,m(-.025,.02)*s));b([ae,te,ce],h*.067,h*.012,4,3);let ne=ca(1,ho(0,(ce.y-n)/s));for(let O=0;O<(c?4:6);O++){let R=s*(c?1.12:1)*(p?m(.116,.196):m(.109,.188)),K=te.clone().lerp(ce,O*(c?.33:.2)),ie=fi(H+2.39996*O,.88,m(-.5,1.31));ne<.55&&(ie.y-=.28),M(K,ie,R,R*m(.81,1.12),m(-1.47,1.47),.54+.69*ne)}}}}}function op(i,e,t,n=!1){if(!t.length)return()=>{};let r=rp(),s=rp();
t.forEach((p,f)=>Sx(r,s,p,f,n));
{
 const seed=sp(24725755);
 for(const [x,d,spread,high] of [
   [-1.34,17.92,1.21,.66],[-2.2,21.35,1.88,.8],[-1.88,23.85,1.12,.51],
   [-5.81,19.69,2.38,1.21],[-6.33,24.12,2.16,.97],[-7.82,27.88,1.48,.61],
   [6.92,18.59,1.68,.78],[6.58,21.65,2.26,1.03],[6.89,25.69,2.57,.96],
   [4.85,25.44,1.24,.52],[4.62,28.59,1.12,.58],[-4.82,29.03,1.28,.45],
   [-3.61,39.27,1.22,.55]
 ]){
  const count=Math.floor((n?18:30)*spread);
  for(let k=0;k<count;k++){
   const a=seed()*ua,rad=seed(),px=x+fr(a)*spread*rad,pd=d+fa(a)*spread*rad;
   if(Math.abs(px-di(pd))<1.83||Math.hypot(px-di(28),pd-28)<2.78||Math.hypot(px-di(40),pd-40)<2.78)continue;
   const foot=ha(px,Br(px,pd)-.043,-pd),height=high*(1.09-.38*rad)*(.43+.61*seed());
   const tone=.61+seed()*.63;
   for(let j=0;j<(n?7:10);j++){
    let dir=a+2.4*j,span=.18+.49*seed();
    let top=foot.clone().add(fi(dir,span*height,(1.13-span*.56)*height));
    let sideways=fi(dir+Ch*.5,.48*height+.14,0);
    sideways.applyAxisAngle(top.clone().sub(foot).normalize(),seed()*2.2-1.1);
    let atlas=seed()>.65?1:0, normal=fi(dir,.52,.86).normalize(), flipped=seed()>.5?1:-1;
    let offset;
    for(let row=0;row<2;row++)for(let side=0;side<2;side++){
      const branch=(row?top:foot).clone().addScaledVector(sideways,(side-.5)*(row?1:.71));
      const light=tone*(row?1.12:.45);
      const idx=s.point(branch,normal,(.5+.989*(side-.5)*flipped)/3,(atlas+row*.986+.007)/2,[light*.91,light*1.04,light*.74]);
      if(!row&&!side)offset=idx;
    }
    s.tri(offset,offset+1,offset+2,offset+2,offset+1,offset+3);
   }
  }
 }
}
let o=e("treeBark.jpg");o.wrapS=o.wrapT=un,o.anisotropy=n?1:4;let a=new et(r.geometry(),n?new xt({map:o,vertexColors:!0}):new ln({map:o,bumpMap:o,bumpScale:.038,roughness:.93,vertexColors:!0}));a.castShadow=a.receiveShadow=!0,a.name="Ulivi, querce e cipressi",i.add(a);let l=new xt({map:Mx(n),side:ut,alphaTest:.27,vertexColors:!0}),c={value:0};function d(p){p.uniforms.uBreeze=c,p.vertexShader=`uniform float uBreeze;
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
     `)};let u=new et(s.geometry(),l);return u.castShadow=u.receiveShadow=!0,u.name="Chiome",u.customDepthMaterial=new Xi({map:l.map,depthPacking:Fr,alphaTest:l.alphaTest,side:ut}),u.customDepthMaterial.onBeforeCompile=d,i.add(u),p=>{c.value=p}}function ap(i,e,t,n,r,s=!1){let o=xe,a=new o(0,1,0),{sin:l,cos:c,PI:d}=Math,u=2*d,p=724516,f=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,m=(J,G)=>J+(G-J)*f(),_=()=>f()>.5?1:-1,g=J=>Math.max(0,Math.min(1,J)),h=new Rt;h.name="La siepe",h.position.set(t,n,r),i.add(h);let w={value:0};function A(J){J.uniforms.htime=w,J.vertexShader=`uniform float htime;
`+J.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float canopy = smoothstep(.08,1.9,position.y);
  float gust = sin(htime*1.87+1.82*position.x+.6*position.z)+sin(.91*htime+.5*position.x);
  float flutter = sin(28.*position.z+10.*position.y+5.2*htime+2.*position.x);
  transformed.x+=canopy*(.009*gust+.0014*flutter);
  transformed.y+=canopy*(.0032*gust+.0018*flutter);
  transformed.z+=canopy*(.0048*gust+.0011*flutter);
  `)}function y(){let J=document.createElement("canvas"),G=1024;J.width=J.height=s?512:G;let H=J.getContext("2d");s&&H.scale(.5,.5);let ae=(ne,O,R,K,ie,oe)=>{H.lineWidth=ie,H.strokeStyle=oe,H.beginPath(),H.moveTo(ne,O),H.lineTo(R,K),H.stroke()};function ce(ne,O,R,K,ie){H.save(),H.translate(ne,O),H.rotate(K),H.scale(R/100,R/100),H.shadowBlur=s?0:7,H.shadowOffsetY=5,H.shadowColor="rgba(5,6,0,.6)",H.beginPath(),H.moveTo(0,0);let oe=le=>"hsl("+ie+","+m(27,53)+"%,"+le+"%)",ee=m(25,41),Se=m(20,38)*(.65+.35*g(O/G)),Y=H.createLinearGradient(-ee,0,ee,0);Y.addColorStop(0,oe(Se*.8)),Y.addColorStop(.48,oe(Se*1.15)),Y.addColorStop(.52,oe(Se*.68)),Y.addColorStop(1,oe(Se*.9));for(let le of[1,-1])for(let ve=0;ve<=30;ve++){let de=le>0?ve/30:1-ve/30;H.lineTo(Math.pow(Math.max(0,l(de*d)),.75)*ee*(1.26-.6*de)*le*(ve%2?.95:1),de*100)}if(H.closePath(),H.fillStyle=Y,H.fill(),H.shadowBlur=0,H.shadowColor="transparent",ae(0,-4,0,96,1.5,"rgba(235,219,102,.44)"),!s)for(let le=0;le<4;le++)for(let ve of[-1,1])ae(0,12+15*le,ee*ve*(.78-le*.095),32+15*le,1,"rgba(222,218,136,.26)");H.restore()}for(let ne=0;ne<44;ne++){let O=m(100,G-100),R=m(100,G-100),K=m(0,u),ie=m(95,235),oe=m(62,97),ee=Math.min(O,G-O),Se=Math.min(R,G-R);ie=Math.min(ie,Math.min(ee,Se)*.82),ae(O,R,O+c(K)*ie,R+l(K)*ie,m(2,6),"#594831");for(let Y=0;Y<6;Y++){let le=Y/6,ve=O+c(K)*le*ie,de=R+l(K)*le*ie,z=Math.min(ve,de,G-ve,G-de)*.93;ce(ve,de,Math.min(z,m(66,158)),K-d/2+(Y%2?1:-1)*m(.81,1.6),oe)}}let te=new yn(J);return te.colorSpace=Gt,te}function b(){return{p:[],i:[],uv:[],c:[]}}let M=b(),N=b(),B=b(),E=b();function x(J,G,H,ae=0,ce=0){J.p.push(G.x,G.y,G.z),J.c.push(H.r,H.g,H.b),J.uv.push(ae,ce)}function P(J,G,H=!0){let ae=new nt;for(let[ne,O,R]of[["position",J.p,3],["color",J.c,3],["uv",J.uv,2]])ae.setAttribute(ne,new We(O,R));ae.setIndex(J.i),ae.computeVertexNormals(),ae.computeBoundingSphere();let ce=new et(ae,G);ce.castShadow=H,ce.receiveShadow=!0;let te=new Xi({depthPacking:Fr,side:ut,map:G.map,alphaMap:G.alphaMap,alphaTest:G.alphaTest});te.onBeforeCompile=A,G.onBeforeCompile=A,ce.customDepthMaterial=te,h.add(ce)}let F=J=>1.655+.09*l(J*3.4)+.084*l(J*1.77+.36)+.038*c(J*6.55)-.56*Math.pow(g((Math.abs(J)-4.28)/.8),2),W=J=>.09*l(J*1.5-.1)+.033*l(J*5.6),k=(J,G)=>(.395+.06*l(J*2.1+3.1*G)+.03*l(9*J))*(.75+.25*Math.sin(Math.PI*g(G/F(J)))),X=[[451,16,701,403],[209,419,484,823],[727,401,950,787],[761,132,905,361],[57,79,206,307],[17,603,256,950]];function D(J,G,H,ae,ce){J.i.push(G,H,ae,ae,ce,G)}function re(J,G,H,ae,ce,te=3){let ne=N.p.length/3,O=G.clone().sub(J).normalize(),R=new o(0,0,1).cross(O).normalize(),K=O.clone().cross(R);for(let ie=0;ie<te;ie++){let oe=R.clone().multiplyScalar(c(u*ie/te)).addScaledVector(K,l(u*ie/te));x(N,J.clone().addScaledVector(oe,H),ce),x(N,G.clone().addScaledVector(oe,ae),ce);let ee=ne+2*ie,Se=ne+2*((ie+1)%te);D(N,ee,Se,Se+1,ee+1)}}function j(J,G,H,ae){let ce=f()<.055?f()<.5?5:4:Math.floor(m(0,4)),[te,ne,O,R]=X[ce],K=M.p.length/3,ie=G.clone().cross(a).normalize().applyAxisAngle(G,m(-.9,.9)),oe=ie.clone().cross(G).normalize(),ee=H*(O-te)/(R-ne)*m(.43,.59),Se=m(.035,.205),Y=m(-.035,.24),le=m(-.45,.45);for(let ve=0;ve<3;ve++){let de=ve*.5,z=ie.clone().applyAxisAngle(G,de*le),S=J.clone().addScaledVector(G,H*de).addScaledVector(oe,H*Se*l(d*de)).addScaledVector(a,-H*Y*de*de);for(let q of[-1,1]){let C=ce===1&&ve===0?303:te,v=ce===5&&ve===2?152:ce===3&&ve===2?845:O,T=q>0?v:C,U=S.clone().addScaledVector(z,ee*(2*(T-te)/(O-te)-1));x(M,U,ae.clone().multiplyScalar(.65+.4*de),T/1024,1-(R+(ne-R)*de)/1024)}if(ve<2){let q=K+ve*2;D(M,q,q+1,q+3,q+2)}}}function pe(J,G,H){let ae=B.p.length/3,ce=s?4:7;for(let te=0;te<2;te++)for(let ne=0;ne<ce;ne++){let O=(ne+.32*te)*u/ce;x(B,J.clone().add(new o(.88*c(O)*G,(te-.5)*G,.88*l(O)*G)),H.clone().multiplyScalar(.72+te*.43))}x(B,J.clone().addScaledVector(a,G),H),x(B,J.clone().addScaledVector(a,-G),H);for(let te=0;te<ce;te++){let ne=ae+te,O=ae+(te+1)%ce;B.i.push(O+ce,ne+ce,ae+2*ce,ne,O,ae+2*ce+1),D(B,ne,ne+ce,O+ce,O)}}for(let J=0;J<(s?690:1140);J++){let G=m(-4.85,4.85),H=m(-.05,F(G)-.15),ae=W(G)+k(G,H)*m(-.58,.5),ce=m(.39,.711)*(s?1.12:1),te=m(-1.46,1.46),ne=m(-.93,.93),O=new o(c(te),0,l(te)),R=new o(-l(te)*l(ne),c(ne),c(te)*l(ne)),K=E.p.length/3,ie=new ke(.56,.57,.66).multiplyScalar(m(.54,1.31)*(.62+.52*g(H/F(G))));for(let[oe,ee]of[[0,0],[1,0],[1,1],[0,1]])x(E,new o(G,H,ae).addScaledVector(O,(oe-.5)*ce).addScaledVector(R,(ee-.5)*ce),ie,oe,ee);D(E,K,K+1,K+2,K+3)}let me=s?47:82,Te=s?9:16;for(let J=0;J<me;J++){let G=-4.87+9.74*(J+f())/me,H=m(-.28,.28),ae=F(G)*m(.8,1.05),ce=new o(G+H,-.24,W(G)+m(-.14,.14)),te=m(0,u),ne=new ke(6244652).multiplyScalar(m(.52,1.08));for(let O=1;O<=9;O++){let R=O/9,K=G+H*(1-R)+.078*l(R*6+te)+m(-.042,.042),ie=ae*R,oe=new o(K,ie,W(K)+.096*c(te+R*4));if(re(ce,oe,.005+.021*(1-R+.12),.005+.021*(1-R),ne,s?3:5),ce=oe,O===1&&f()<.63)continue;let ee=O%2===0?J%5===0?-1:1:J%3===0?1:_(),Se=m(-.21,.21),Y=R>.875,le=k(K,ie)*m(.91,1.48),ve=oe.clone().add(new o(Se,Y?m(.08,.31):m(-.21,.28),ee*le)),de=f()<.2,z=m(.78,1.08),S=m(.75,1.33),q=oe.clone().lerp(ve,.55).add(new o(m(-.065,.065),m(.03,.14),0));re(oe,q,.006,.0034,ne),re(q,ve,.0035,.0017,ne);let C=f()<.045;for(let v=0;v<Te;v++){let T=(v+f())/Te,U=T<.3?oe.clone().lerp(q,.46+1.8*T):q.clone().lerp(ve,(T-.3)/.7),I=new o((v%2?1:-1)*m(.35,1.25),m(-.96,1.22)-.21*T,ee*m(-.4,1.12)).normalize(),V=new ke((de?1.25:.79)*S,1.02,de?.88:1.24).multiplyScalar(z*m(.73,1.48)*(.42+.58*T)*(.61+.39*g(ie/F(K))));C&&V.multiply(new ke(1.35,.69,.57)),j(U,I,m(.082,.15)*(1-.17*T)*(s?1.22:1),V)}if(f()<.079){let v=ve.clone().add(new o(.027,-.082,ee*.036));re(ve,v,.0022,.0011,ne);for(let T=0;T<6;T++){let U=v.clone().add(new o(.013*l(2.15*T),.007*T,.014*c(2.15*T)));pe(U,m(.0095,.014),new ke(f()<.28?9907233:f()<.33?6166326:2433078))}}}}P(E,new xt({map:y(),vertexColors:!0,alphaTest:.43,side:ut})),P(N,new xt({vertexColors:!0})),P(B,s?new xt({vertexColors:!0}):new ln({vertexColors:!0,roughness:.34}),!s);let se=e("hedgeA.jpg"),ge=s?null:e("hedgeN.jpg");se.colorSpace=In,ge&&(ge.colorSpace=In);let _e=new xt({vertexColors:!0,map:e("hedgeD.jpg"),alphaMap:se,normalMap:ge,normalScale:new Ze(.58,.58),alphaTest:.5,side:ut});return P(M,_e),_e.onBeforeCompile=J=>{A(J),J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`
   float sunThrough=clamp(dot(normal,mat3(viewMatrix)*normalize(vec3(-.78,-.52,.55))),0.,1.);
   outgoingLight+=diffuseColor.rgb*vec3(.58,.48,.15)*sunThrough*(.4+.6*sunThrough)*smoothstep(0.0,1.0,vColor.g-.15);
   #include <opaque_fragment>`)},J=>{w.value=J}}var{sin:pn,cos:$n,PI:ps,max:Rh,min:lp,hypot:wx}=Math,da=ps*2,Ih=i=>(e=0,t=1)=>e+(t-e)*((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296),Bi=(i,e,t)=>new xe(i,e,t),cp=[[14.7,42.6,4.8,"olive"],[20.2,41.7,5.7,"olive"],[26.1,41.8,4.85,"olive"],[32.3,40.6,5.4,"olive"],[16.1,49.4,5.16,"olive"],[21.9,49,4.85,"olive"],[28.2,48.8,5.5,"olive"],[34.5,48.1,4.6,"olive"],[-14.3,36.7,6.5,"oak"],[-31.8,46.1,8.4,"cypress"],[-32.5,47.5,7.35,"cypress"],[-33.5,-6.5,7.79,"oak"],[34,4.65,7.12,"cypress"],[35.7,3.75,6.12,"cypress"]];function Tx(i){let e=Ih(55151),t=document.createElement("canvas"),n=t.getContext("2d"),r=i?256:512;t.width=r*3,t.height=r*2,n.scale(r/512,r/512);let s=(d,u,p,f=1)=>"rgb("+[d,u,p].map(m=>Math.round(m*f)).join(",")+")";function o(d,u,p,f,m,_){n.strokeStyle=_,n.lineWidth=m,n.beginPath(),n.moveTo(d,u),n.lineTo(p,f),n.stroke()}function a(d,u){for(let p=0;p<(u?44:37);p++){let f=u?e(136,367):e(33,476),m=u?e(-146,145):e(-61,74),_=lp(479,Rh(29,f+m)),g=u?e(67,335)+Math.abs(256-_)*.26:e(72,168),h=e(.66,1.21),w=u?s(124,135,57,h):s(182,146,66,h);n.save(),n.translate(_,g),n.rotate(Math.atan2(_-f,504-g));let A=wx(_-f,506-g);o(0,0,0,A,u?3.2:3.05,w);for(let y=0;y<3;y++){let b=A*(.25+.28*y),M=e(50,142),N=(p+y)%2?1:-1;n.beginPath(),n.moveTo(0,b),n.quadraticCurveTo(N*26,b-M,e(29,73)*N,b-M*.82),n.quadraticCurveTo(N*26,b-M*.85,0,b+11),n.fillStyle=w,n.fill()}if(!u||e()<.17){n.rotate(e(-.45,.46));let y=u?6:10;for(let b=0;b<y;b++){let M=b%2?1:-1,N=b*3.43,B=h*e(.91,1.16);n.fillStyle=u?s(188,166,81,B):s(234,195,109,B),n.beginPath(),n.ellipse(M*2.4,-N,3.05,6,M*.39,0,da),n.fill(),o(M*3,-N,M*9,-N-18,e(.67,1.63),n.fillStyle)}}else if(d&&p%10===0){for(let y=0;y<5;y++)n.fillStyle=s(210,35,13,e(.6,1.26)),n.beginPath(),n.ellipse(9*$n(y*1.26),5*pn(y*1.26),10,7,e(-1,1),0,da),n.fill();n.fillStyle="#38231d",n.beginPath(),n.arc(0,0,4,0,da),n.fill()}n.restore()}}function l(){for(let d=-1;d<=1;d++){let u=252,p=502;for(let f=0;f<10;f++){let m=257+d*(35+f*14)+e(-23,23),_=455-43*f+e(-14,13);o(u,p,m,_,6-f*.48,"#634a27"),u=m,p=_;let g=f%2?1:-1,h=lp(452,Rh(58,u+g*e(48,93))),w=Rh(62,p-e(2,70));o(u,p,h,w,3,"#766735"),n.save(),n.translate(h,w),n.rotate(e(-1.3,1.3)),n.scale(e(.65,1.06),e(.72,1.14));let A=(1.1-p/907)*e(.81,1.26),y=e(-19,17);n.fillStyle=s(111+y,135,46,A),n.beginPath(),n.moveTo(0,8);for(let b=-24;b<=24;b++){let M=b*.109,N=(42+12*$n(5.1*M)+e(-4,4))*(b%2?.87:1);n.lineTo(N*pn(M),-N*$n(M))}n.closePath(),n.fill();for(let b=-2;b<=2;b++)o(0,7,39*pn(b*1.21),-39*$n(b*1.21),1.35,"#c5ce766b");n.restore()}}}for(let d=0;d<6;d++)n.save(),n.translate(d%3*512,Math.floor(d/3)*512),n.beginPath(),n.rect(3,3,506,506),n.clip(),d===3||d===4?l():a(d===5,d===2||d===5),n.restore();let c=new yn(t);return c.colorSpace=Gt,c.anisotropy=i?1:2,c}function up(i,e,t,n){let r=Ih(23894565),s=[],o={value:0},a=new xt({vertexColors:!0,side:ut,map:Tx(t),alphaTest:.205});a.onBeforeCompile=k=>{k.uniforms.windTime=o,k.vertexShader=`uniform float windTime; attribute float yieldWind;
`+k.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   float wave=sin(1.49*windTime-position.x*1.36+position.z*.79);
   float gust=sin(2.97*windTime-position.x*2.8+position.z*.36);
   transformed.x+=yieldWind*(.023+.054*wave+.019*gust);
   transformed.z+=yieldWind*.038*sin(1.95*windTime+position.z*1.092);
   transformed.y-=yieldWind*.013*wave*wave;`),k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb/=max(.47,diffuseColor.a);`)};let l=[],c=[],d=[],u=[],p=[],f=[];function m(k,X,D,re,j,pe,me,Te=1){let se=l.length/3,ge=$n(j)*pe/2,_e=pn(j)*pe/2,J=r(-.115,.115)*me,G=r(-.09,.09)*me,H=k===3||k===4,ae=H?0:(n(X-ge,re-_e)-n(X+ge,re+_e))*.42;for(let ce=0;ce<=1;ce++)for(let te=-1;te<=1;te+=2){l.push(X+ge*te+ce*J,D+ce*me-ae*te*(1-.68*ce),-re-te*_e+ce*G),c.push(te*.14,.89,ce*.21);let ne=Te*(ce?1:H?.43:.14);u.push(ne,ne,ne),d.push((k%3+.5+te*.496)/3,(1-Math.floor(k/3)+.005+ce*.99)/2),p.push(ce*me*(H?.5:1))}f.push(se,se+1,se+2,se+2,se+1,se+3)}function _(k){let X=new nt;for(let[re,j,pe]of[["position",l,3],["normal",c,3],["uv",d,2],["color",u,3],["yieldWind",p,1]])X.setAttribute(re,new We(j,pe)),j.length=0;X.setIndex(f),f.length=0;let D=new et(X,a);D.name=k,D.receiveShadow=!0,i.add(D),(k==="La vigna"||!t&&k==="Erbe di campo")&&(D.castShadow=!0,D.customDepthMaterial=new Xi({map:a.map,depthPacking:Fr,alphaTest:.44,side:ut}))}let g=t?.48:.379;for(let k=0;k<20/g;k++)for(let X=0;X<23/g;X++){let D=14.9+k*g+r(-.17,.17),re=X*g,j=-11.8-re-.12*(D-21)-pn(D*.36)*.28+r(-.17,.17);if(Math.abs(re-11.3)<.78||Math.abs(D-28.86-.063*(j+22))<.73||r()<.045)continue;let pe=1.11+r(-.1,.08)+.095*pn(D*.75+j*.61)+.076*$n(j*.392-D*.24),me=r(0,da),Te=r(.78,1.13)*(t?1.22:1);for(let se=0;se<2;se++)m(se,j,n(j,D)-.094,D,me+se*1.57,Te,pe,r(.73,1.04))}_("Il grano maturo");let h=[],w=[],A=[],y=[],b=Bi(0,1,0);function M(k,X,D,re,j){j&&X.applyQuaternion(new an().setFromUnitVectors(b,j.normalize())),X.translate(re.x,re.y,re.z);let pe=new ke(D),me=new Float32Array(X.attributes.position.count*3),Te=r(.72,1.15);for(let se=0;se<me.length;se+=3){let ge=Te*r(.89,1.06);me[se]=pe.r*ge,me[se+1]=pe.g*ge,me[se+2]=pe.b*ge}X.setAttribute("color",new on(me,3)),k.push(X)}function N(k,X,D,re=11504227,j=D*.83,pe=h){let me=X.clone().sub(k);M(pe,new Jt(j,D,me.length(),t?5:7),re,k.clone().lerp(X,.5),me)}for(let k=0;k<8;k++){let X=re=>11.72+k*3.03+(re-16)*.29+.14*pn(.45*re),D=null;for(let re=0;re<=8;re++){let j=15.25+re*2.59+r(-.17,.17),pe=X(j),me=n(pe,j),Te=Bi(pe,me-.18,-j),se=Bi(pe+r(-.12,.14),me+.83,-j-.07);if(N(Te,se,.072,8148789,.04),N(Bi(pe+.13,me-.18,-j),Bi(pe+.12+r(-.12,.12),me+r(1.49,1.77),-j+.02),.045,12753010,.032),D&&re!==5){let ge=D.clone().lerp(se,.52);ge.y-=.18,N(D,ge,.036,9134139,.025),N(se,ge,.034,9856563,.021);for(let _e=0;_e<7;_e++){let J=_e/7,G=D.clone().lerp(se,J),H=r(.78,1.05)+pn(k*7+re+J)*.14,ae=r(1.05,2.76);for(let ce=0;ce<2;ce++)m(3+ce,G.x+r(-.17,.16),G.y-r(.27,.47),-G.z,ae+1.57*ce,r(.83,1.13),H,r(.64,1.23))}}D=se}}_("La vigna");for(let k of[-1,1]){for(let X=0;X<(t?1380:2810);X++){let D=r(10,43)*k,re=r(13.6,61);if(X%6===0?(D=k*r(28,43),re=r(-35,14)):X%3===1&&(D=k*r(11,40),re=r(19,56),D+=.5*pn(.67*re)),D<0&&re<35&&re>14.6&&D<-11.3&&D>-36)continue;let j=r(.17,.55)*(.74+.33*pn(.73*D+.48*re)*$n(.4*D-.41*re)),pe=n(D,re)-.06,me=r(0,ps),Te=r()<.113?5:2;for(let se=0;se<2;se++)m(Te,D,pe,re,me+se*ps/2,j*1.36,j,r(.68,1.32))}_("Erbe di campo")}function B(k,X,D,re,j){let pe=n(k,X),me=j?[[.88,-.35],[1,.12],[.96,.35],[.83,.56],[.58,.75],[.31,.925],[.08,.99],[.002,1]]:[[1,-.25],[.89,.06],[.59,.33],[.35,.52],[.365,.61],[.65,.88],[.59,.96],[.05,1]],Te=new cr(me.map(([G,H])=>new Ze(G*D,H*re)),t?22:36),se=Te.attributes.position;for(let G=0;G<se.count;G++){let H=se.getX(G),ae=se.getZ(G),ce=Math.atan2(ae,H),te=se.getY(G)/re,ne=1+.055*pn(ce*5+te*3)+.02*pn(ce*11+te*7);se.setXYZ(G,H*ne+.05*te,se.getY(G)+.024*$n(ce*13+te*6),ae*ne),Te.attributes.uv.setXY(G,Te.attributes.uv.getX(G)*Math.ceil(D*4),te*2)}if(Te.computeVertexNormals(),M(A,Te,j?14926730:16569747,Bi(k,pe,-X)),j)N(Bi(k,pe,-X),Bi(k+.03,pe+re+.5,-X+.06),.087),s.push([k-D*.8,k+D*.8,X-D*.8,X+D*.8]);else{let G=new Rn(.38*D,.019,5,16).rotateX(ps*.5);M(w,G,7030819,Bi(k+.028,pe+re*.54,-X))}let ge=[],_e=[];for(let G=0;G<(j?t?415:1130:t?102:211);G++){let H=j?1+Math.floor(r(0,5)):5,ae=r(0,da),ce=r(),[te,ne]=me[H],[O,R]=me[H+1],K=ne+(R-ne)*ce,ie=(te+(O-te)*ce)*D*(1+.055*pn(ae*5+K*3)+.02*pn(ae*11+K*7)),oe=k+.05*K+$n(ae)*ie,ee=-X+pn(ae)*ie,Se=pe+K*re,Y=r(.065,.27);ge.push(oe+.01*pn(ae),Se,ee-.01*$n(ae),oe-.01*pn(ae),Se,ee+.01*$n(ae),oe+$n(ae)*Y*.94,Se+(j?-Y:Y),ee+pn(ae)*Y);let le=r(.2,.72);for(let ve=0;ve<3;ve++)_e.push(le,le*.62,le*.28)}if(!j){let G=Ih(Math.round((X+k)*100));for(let H=0;H<(t?88:233);H++){let ae=2.39996*H,ce=.59*D*Math.sqrt(G()),te=Math.cos(ae),ne=Math.sin(ae),O=k+.045+ce*te,R=-X+ce*ne,K=pe+.85*re,ie=re*G(.14,.29);ge.push(O-.014*ne,K,R+.014*te,O+.014*ne,K,R-.014*te,O+.1*ce*te,K+ie,R+.1*ce*ne);let oe=G(.24,.86);for(let ee=0;ee<3;ee++)_e.push(oe,oe*.68,oe*.31)}}let J=new nt;J.setAttribute("position",new We(ge,3)),J.setAttribute("color",new We(_e,3)),J.computeVertexNormals(),y.push(J)}B(-27.6,39,1.78,3.3,!0),B(-30.76,41.87,1.54,2.81,!0);for(let[k,X]of[[-24.8,37.22],[-24.1,37.5],[-24.47,38.14],[-18.61,36.6],[-17.85,36.1],[-18.67,35.76],[-23.3,44.87]])B(k,X,r(.32,.46),r(.94,1.31),!1);{let se=function(ge,_e,J,G,H,ae){let ce=new tn(ge,_e,J).rotateX(me).rotateZ(Math.atan(pe));M(h,ce,14725244,Te(G,H,ae))},D=n(-21.82,41.2),re=n(-21+.82,41.2),j=(D+re)/2+.63,pe=(re-D)/1.64,me=Math.atan2(n(-21,41.2+3.5)-j-.22,3.5),Te=(ge,_e,J)=>Bi(-21+ge,j+_e*$n(me)+J*pn(me)+pe*ge,-41.2-J*$n(me)+_e*pn(me));N(Te(-1,0,0),Te(1,0,0),.097,7230005,.097);for(let ge of[-1,1]){let _e=Te(.82*ge,0,0);for(let J=0;J<6;J++){let G=J*ps/6,H=Bi(0,.59*pn(G),.59*$n(G));N(_e.clone().sub(H),_e.clone().add(H),.022,11766875,.023)}M(h,new Rn(.563,.056,6,30).rotateY(ps/2),13081448,_e),M(w,new Rn(.622,.019,5,30).rotateY(ps/2),4403753,_e),N(Te(.74*ge,0,0),Te(.96*ge,0,0),.123,10118717,.099);for(let J of[-.99,.14,1.22])se(.068,.79,.073,.62*ge,.57,J);for(let J=0;J<3;J++)se(.062,.169,2.39,.573*ge,.347+.202*J,.11);se(.073,.12,4.58,.432*ge,.127,1.24)}for(let ge=0;ge<8;ge++)se(.142,.054,2.37,(ge-3.5)*.149,.2,.11);for(let ge=0;ge<3;ge++)se(1.1,.167,.044,0,.334+ge*.206,-1.03);s.push([-21-.89,-21+.89,41.2-1.12,41.2+1.29],[-21-.42,-21+.42,41.2+1.29,41.2+3.32])}function E(k,X,D=null){let re=new et(Mi(k,!1),new xt({map:D,side:k===y?ut:Ui,vertexColors:!0}));re.name=X,re.castShadow=k!==y,re.receiveShadow=!0,i.add(re);for(let j of k)j.dispose()}let x=e("townWood.webp");E(h,"Castagno e rovere",x),E(w,"Ferro battuto e corda");let P=document.createElement("canvas");P.width=P.height=256;let F=P.getContext("2d");F.fillStyle="#a67a40",F.fillRect(0,0,256,256);for(let k=0;k<3e3;k++){let X=r(0,256),D=r(0,256),re=r(.53,1.38),j=r(-8,8),pe=r(12,66);F.strokeStyle="rgb("+[201,177,132].map(me=>Math.round(re*me)).join(",")+")",F.lineWidth=r(.53,2.67);for(let me of[0,-256])F.beginPath(),F.moveTo(X,D+me),F.lineTo(X+j,D+pe+me),F.stroke()}let W=new yn(P);return W.wrapS=W.wrapT=un,W.colorSpace=Gt,E(A,"Il pagliaio",W),E(y,"Paglia"),{blocks:s,update(k){o.value=k}}}var pa=new xe;function Si(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;pa.copy(e),pa[n]=0,pa.normalize();let c=.5*o/(o+a),d=1-pa.angleTo(i)/l;return Math.sign(pa[t])===1?d*c:a/(o+a)+c+c*(1-d)}var ms=class i extends tn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new xe,c=new xe,d=new xe(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new xe,g=.5/o;for(let h=0,w=0;h<u.length;h+=3,w+=2)switch(l.fromArray(u,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[h+0]=d.x*Math.sign(l.x)+c.x*s,u[h+1]=d.y*Math.sign(l.y)+c.y*s,u[h+2]=d.z*Math.sign(l.z)+c.z*s,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/m)){case 0:_.set(1,0,0),f[w+0]=Si(_,c,"z","y",s,n),f[w+1]=1-Si(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),f[w+0]=1-Si(_,c,"z","y",s,n),f[w+1]=1-Si(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),f[w+0]=1-Si(_,c,"x","z",s,e),f[w+1]=Si(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),f[w+0]=1-Si(_,c,"x","z",s,e),f[w+1]=1-Si(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),f[w+0]=1-Si(_,c,"x","y",s,e),f[w+1]=1-Si(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),f[w+0]=Si(_,c,"x","y",s,e),f[w+1]=1-Si(_,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Kn={x:-3.55,d:3.2195,width:1.39,bottom:1.175,top:2.74},ma=[{x:-3.55,d:.017,nx:1,nd:0,room:0},{x:3.55,d:-2.031,nx:-1,nd:0,room:1},{x:-10,d:-16.3,nx:1,nd:0,room:2},{x:10,d:-17.5,nx:-1,nd:0,room:3}],hp=[[-19.25,-13.23,-8.16,-.76,8.14,2],[-19.25,-13.23,-.76,5.34,6.92,5],[-25.83,-20.34,-28.66,-20.42,7.7,4],[-25.82,-20.34,-20.42,-13.91,6.45,0],[-24.41,-16.61,8.22,11.85,4.97,1],[13.49,19.46,-8.85,-3.16,6.72,1],[19.46,25.33,-8.85,-3.16,7.89,3],[19.21,25.89,-20.29,-13.44,7.29,0],[19.21,25.89,-27.93,-20.29,9.39,2]],ga=[[-9.65,-3.43,-9.14,12.29],[3.43,9.65,-9.14,.14],[-3.8,-2.33,8.31,9.69],[2.33,4.87,8.31,9.69],[3.46,4.08,0,12.01],[-3.46,-2.74,2.66,5.09],[-3.48,-2.9,-5.79,-5.28],[-3.48,-2.9,1.16,1.73],[2.9,3.48,-3.74,-3.2],[-15.63,-9.88,-20.85,-12.35],[9.88,15.63,-20.6,-12.68],[-9.88,-9.07,-14.79,-13.16],[9.03,9.88,-15.92,-13.63],[9.27,9.88,-16.31,-15.8],[-1.02,1.02,-17.59,-16.41],[-.59,.59,-18.01,-15.99],[-.83,.83,-17.8,-16.2],[-4.96,4.96,-30.88,-24.29],[-1.98,1.98,-24.31,-23.3],[-12.6,-4.96,-30.59,-24.4],[4.96,12.94,-30.69,-26.84],...[5.19,7.69,10.19,12.69].map(i=>[i-.24,i+.24,-24.86,-24.36]),[-11.86,-9,-24.42,-23.39],[-7.75,-7.08,-24.42,-23.73],[-20.17,-18.19,-17.14,-15.857],[-18.19,-16.82,-16.8,-16.179],[-19.97,-19.35,-15.702,-15.061],...hp.map(([i,e,t,n])=>[i-.12,e+.12,t-.12,n+.12])];function fp(i,e,t=!1){let n=Math.PI,r=n/2,s=[-1,1],o=xe,a=We,l=1819;function c(){return l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296}let d=new ot,u=new Map;function p(C,v,T){d.makeRotationY(T).setPosition(C,0,v)}function f(C,v=!1){let T=e("town"+C+(v?"N":"")+".webp");return T.wrapS=T.wrapT=un,T.anisotropy=t?1:8,v&&(T.colorSpace=In),T.needsUpdate=!0,T}function m(C,v,T=0,U={}){let I={vertexColors:!0,roughness:.89,...U};C&&(I.map=f(C)),T&&!t&&(I.normalMap=f(C,!0),I.normalScale=new Ze(T,T));let V=t?new xt({vertexColors:!0,map:I.map||null,emissive:I.emissive||0}):new ln(I);return V.unit=v,u.set(V,[]),V}let _=m("Brick",2.02,.83),g=m("Stucco",3.5,.65),h=m("Stone",1.8,.54),w=m("Wood",1.61,.51),A=m("Base",2.7),y=m("Louvre",1.22),b=m("Roof",2.45),M=m(null,0,0,{metalness:.28,roughness:.49}),N=m(null,0,0,{metalness:.45,roughness:.35}),B=m(null,0,0,{roughness:.12,metalness:.08}),E=m(null,0,0,{roughness:.31,emissive:4335636}),x=m(null,0),P=2827296,F=2170652,W=16773078,k=14396517;B.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 dire=reflect(-normalize(vViewPosition),normal);
  float up=(vec4(dire,0.)*viewMatrix).y;
  float shine=smoothstep(-.6,.6,up);
  outgoingLight+=vec3(.115,.156,.18)*shine*(.14+.6*pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.));
  #include <opaque_fragment>`)};function X(C,v,T,U,I,V,$=0,Z=0,ue=0,be=0,Me=!1){if(!v.index){let Le=[];for(let Ne=0;Ne<v.attributes.position.count;Ne++)Le.push(Ne);v.setIndex(Le)}let fe=v.attributes.position,Pe=v.attributes.uv,Q=v.attributes.normal,ye=new ke(T),Re=new Float32Array(fe.count*3),De=C===A?0:c(),Ie=C===A?0:c(),we=C.unit,Ue=C===g||C===_||C===A;for(let Le=0;Le<fe.count;Le++){let Ne=fe.getX(Le),Ge=fe.getY(Le),st=fe.getZ(Le),lt=Ge+I;if(we&&!Me){let ct=Math.abs(Q.getX(Le)),qe=Math.abs(Q.getY(Le)),tt=Math.abs(Q.getZ(Le)),Je=ct>qe&&ct>tt?st+V:Ne+U,Mt=qe>ct&&qe>tt?st+V:lt;Pe.setXY(Le,Je/we+(Ue?0:De),Mt/we+(Ue?0:Ie))}let vt=(be?.31+.69*Math.min(1,Math.max(0,lt/be)):1)*(Q.getY(Le)<-.5?.65:1);Re[3*Le]=ye.r*vt,Re[3*Le+1]=ye.g*vt,Re[3*Le+2]=ye.b*vt}v.setAttribute("color",new on(Re,3)),v.clearGroups(),($||Z||ue)&&v.applyMatrix4(new ot().makeRotationFromEuler(new hn($,Z,ue,"YXZ"))),v.translate(U,I,V),v.applyMatrix4(d),u.get(C).push(v)}function D(C,v,T,U,I,V,$,Z,ue=0,be=0,Me=0,fe=0,Pe=0){let Q=!t&&ue>=.008&&U<3.5&&C!==w?new ms(V,$,Z,1,ue):new tn(V,$,Z,1,Pe?Math.max(2,Math.ceil($*3)):1,1);X(C,Q,v,T,U,I,fe,Me,be,Pe)}function re(C,v,T,U,I,V,$,Z,ue=0,be=0,Me=12){X(C,new Jt(V,$,Z,t?Math.max(4,Math.round(Me*.62)):Me),v,T,U,I,ue,0,be)}function j(C,v,T,U,I,V=.009,$=0,Z=M){X(Z,new Rn(I,V,t?3:5,t?10:14),C,v,T,U,0,$)}function pe(C,v,T,U,I,V){X(C,t?new yi(V,0):new Zn(V,6,4),v,T,U,I)}function me(C,v,T,U,I,V,$,Z,ue,be,Me=0){let fe=[],Pe=[],Q=[],ye=(vt,ct,qe,tt)=>[T+vt*Math.cos(ct),tt||U+vt*Math.sin(ct),I+qe*be/2];function Re(vt,ct,qe,tt,gt){let Je=fe.length/3;for(let Mt of[vt,ct,qe,tt])fe.push(...Mt),Pe.push((gt===0?Mt[0]:Mt[2])/(C.unit||1),(gt===1?V*Math.atan2(Mt[1]-U,Mt[0]-T):Mt[1])/(C.unit||1));Q.push(Je,Je+1,Je+2,Je,Je+2,Je+3)}let De=ye(V,Z,1),Ie=ye($,Z,1,Me),we=ye($,ue,1,Me),Ue=ye(V,ue,1),Le=ye(V,Z,-1),Ne=ye($,Z,-1,Me),Ge=ye($,ue,-1,Me),st=ye(V,ue,-1);Re(De,Ie,we,Ue,0),Re(Le,st,Ge,Ne,0),Re(De,Ue,st,Le,1),Re(Ie,Ne,Ge,we,1),Me||(Re(De,Le,Ne,Ie,2),Re(Ue,we,Ge,st,2));let lt=new nt;lt.setAttribute("position",new a(fe,3)),lt.setAttribute("uv",new a(Pe,2)),lt.setIndex(Q),lt.computeVertexNormals(),X(C,lt,v,0,0,0,0,0,0,0,!0)}function Te(C,v,T){D(M,P,C,v+.26,T+.03,.11,.47,.08,.015),D(M,F,C,v+.44,T+.29,.038,.04,.59),j(P,C,v+.298,T+.21,.126,.014,r),j(P,C,v+.37,T+.51,.06,.012,r);let U=T+.51;re(M,P,C,v+.24,U,.04,.21,.155,0,0,4),re(E,16178082,C,v,U,.166,.115,.34,0,0,4);for(let[I,V]of[[-1,0],[1,0],[0,-1],[0,1]])D(M,P,C+.141*I,v,U+.141*V,.021,.36,.021,0,-I*.15,0,V*.15);re(M,F,C,v-.2,U,.14,.055,.08,0,0,4),pe(N,P,C,v-.261,U,.04)}function se(){p(0,-9,0);let C=2.5,v=2.12,T=5.33,U=41;for(let I=0;I<U;I++){let V=n*I/U,$=n*(I+1)/U;me(_,16777215,0,v,0,C,C,V,$,1.06,T);let Z=I===20,ue=Z?.51:.35;me(h,Z?16774367:new ke(15390133).multiplyScalar(.85+c()*.31),0,v,0,Z?C-.105:C-.036,C+ue,V+.001,$-.001,1.22+c()*.022+(Z?.12:0))}for(let I of s){let V=I===1?4.85:3.65,$=V-C;D(_,16777215,I*(C+$/2),(T-.08)/2,0,$,T+.08,1.06,0,0,0,0,.77);for(let Z=0;Z<8;Z++)D(h,new ke(W).multiplyScalar(.76+c()*.3),I*(C+.153),.132+Z*.259,0,.38,.258,1.221+c()*.01,.011);for(let[Z,ue,be,Me]of[[.09,.56,1.4,.22],[.25,.46,1.31,.1],[1.925,.456,1.28,.076],[2.025,.565,1.39,.14],[2.116,.6,1.43,.048]])D(h,W,I*(C+.16),Z,0,ue,Me,be,.009)}for(let[I,V,$]of[[5.25,1.17,.076],[5.345,1.3,.12],[5.45,1.43,.12]])D(h,15259065,.6,I,0,8.65,$,V,.016);for(let I=0;I<49;I++)D(h,15698527,-3.62+I*.176,5.56,0,.175,.136,1.57,.024,0,0,(c()-.5)*.028);for(let I of s)Te(I*3.155,2.76,.535),j(F,0,4.756,I*.715,.07,.014)}function ge(C,v,T,U){let I=U,V=c(),$=V>.6?12214330:9586217;re(h,15895642,C,v+.42*I,T,.41*I,.257*I,.84*I,0,0,20),re(h,16758134,C,v+.82*I,T,.46*I,.454*I,.195*I,0,0,20),re(x,F,C,v+.92*I,T,.404*I,.402*I,.012*I),re(h,14914679,C,v+.065*I,T,.28*I,.291*I,.094*I);for(let Z=0;Z<(t?20:39);Z++){let ue=Z*2.399,be=.08+c()*.51,Me=-.13+c()*.61,fe=Math.cos(ue),Pe=Math.sin(ue),Q=C+fe*be*I,ye=T+Pe*be*I,Re=v+I*(.98+Me),De=new yi(1);if(De.scale(.144*I,.036*I,.286*I),X(x,De,[6121769,2636825,7767098,4214045][Z%4],Q,Re,ye,-.54+Me*.52,r-ue,c()*1.45),Z<39){let Ie=new o(C,v+.9*I,T),we=new o(Q,Re,ye),Ue=Ie.clone().lerp(we,.5),Le=new Jt(.009*I,.018*I,we.distanceTo(Ie),3,1,!0);Le.applyQuaternion(new an().setFromUnitVectors(new o(0,1,0),we.clone().sub(Ie).normalize())),X(x,Le,4740387,Ue.x,Ue.y,Ue.z)}}for(let Z=0;Z<7;Z++){let ue=Z*2.4,be=.1+c()*.34,Me=C+Math.cos(ue)*be*I,fe=T+Math.sin(ue)*be*I,Pe=v+I*(1.23+c()*.43);re(x,4280613,Me,(Pe+v+.877*I)/2,fe,.008*I,.01*I,Pe-v-.877*I,0,0,4);for(let Q=0;Q<(t?7:14);Q++){let ye=Q*2.4,Re=new yi(1);Re.scale(.062*I,.021*I,.049*I),X(x,Re,[10688787,14496803,8984085,16273986][Q%4],Me+I*.063*Math.cos(ye),Pe+.007*I*Q,fe+I*.063*Math.sin(ye),-.52+c(),ye,c()*1.58)}}}function _e(C,v,T){let V=T===0?10649433:T===1?7618339:7837338;D(M,F,C,2.28/2,.016,2*v+.159,2.28,.043);for(let $=0;$<21;$++){let Z=$*n/21,ue=($+1)*n/21;me(B,2630173,C,2.28,.043,.001,v+.016,Z,ue,.039),me(h,$===10?16771795:new ke(15654599).multiplyScalar(.82+c()*.26),C,2.28,.058,$===10?v-.052:v,v+($===10?.289:.196),Z+.002,ue-.002,$===10?.284:.194)}for(let $=1;$<8;$++){let Z=$*n/8;D(M,5195064,C+Math.cos(Z)*v*.5,2.28+Math.sin(Z)*v*.5,.092,v,.025,.034,0,Z)}for(let $ of s){let Z=C+$*v*.5;D(w,V,Z,2.28*.5,.058,v-.023,2.28-.04,.055);for(let ue=0;ue<3;ue++){let be=.414+.716*ue;D(w,V,Z,be,.092,v-.19,.585,.051,.016);for(let Me of s)D(w,13807754,Z+Me*(v*.5-.121),be,.123,.024,.524,.021),D(w,10053959,Z,be+Me*.26,.123,v-.223,.026,.021);for(let Me of s)pe(N,k,Z+$*.39*v,be+Me*.245,.105,.015)}D(w,V,Z+.45*$*v,1.13,.096,.071,2.22,.052),D(w,V,Z-.45*$*v,1.13,.096,.067,2.22,.052),pe(N,k,C+$*.17,1.26,.147,.041),j(k,C+$*.17,1.2,.153,.064,.011,0,N);for(let ue=0;ue<8;ue++)D(h,new ke(15654599).multiplyScalar(.81+c()*.33),C+$*(v+.102),2.28*(ue+.5)/8,.063,.224,2.28/8-.003,.203,.007);D(h,W,C+$*(v+.104),2.28-.04,.085,.316,.107,.282,.008)}D(M,4667952,C,2.28-.035,.094,2*v+.071,.098,.122),D(h,W,C,.057,.206,2*v+.45,.13,.47,.018),D(h,12036757,C,.019,.49,2*v+.58,.061,.24,.009)}function J(C,v,T){D(h,11969936,C,v-.107,.42,T,.185,1.004,.015),D(h,W,C,v-.031,.437,T+.073,.061,1.04,.009);for(let I of s){let V=C+I*(T/2-.18);D(h,14667700,V,v-.315,.301,.175,.259,.75,.018),D(h,13809554,V,v-.468,.16,.194,.19,.41,.02),j(F,V,v-.411,.483,.196,.022,r)}for(let I of[.093,.785,.89]){D(M,F,C,v+I,.886,T-.14,.032,.032);for(let V of s)D(M,F,C+V*(T/2-.08),v+I,.443,.032,.032,.919)}let U=Math.round((T-.16)/.135);for(let I=0;I<=U;I++){let V=C+(I/U-.5)*(T-.16);re(M,F,V,v+.427,.886,.013,.013,.873,0,0,6),!t&&I%2===0&&(pe(M,P,V,v+.53,.886,.037),I<U&&j(P,V+.065,v+.317,.886,.059,.008))}for(let I of s)for(let V=1;V<7;V++)D(M,F,C+I*(T/2-.08),v+.449,.886-V*.131,.021,.866,.021);for(let I of s)pe(N,k,C+I*(T*.5-.08),v+.927,.886,.044)}function G(C,v,T,U,I,V,$=!1){let Z=I===0,ue=I===2,be=T*.5,Me=v+U*.5;D(M,1446934,C,Me,.007,T+.034,U+.038,.039),D(B,[3226428,3552044,2170137,3487544][Math.floor(4*c())],C,Me,.031,T-.117,U-.12,.038);for(let fe of s)D(h,15128771,C+fe*(be+.046),Me,.054,.13,U+.098,.197,.006),D(w,12165514,C+fe*(be-.063),Me,.069,.095,U,.075),D(w,10519399,C,Me+fe*(U/2-.042),.07,T,.067,.07);D(w,12624254,C,Me,.079,.061,U,.062);for(let fe=1;fe<(ue?5:3);fe++)D(w,12231815,C,v+U*fe/(ue?5:3),.071,T,.031,.044);if(D(h,W,C,v+U+.066,.099,T+.356,.164,.254,.01),D(h,15324860,C,v+U+.168,.121,T+.457,.076,.31,.005),D(h,16181198,C,v-.066,.115,T+.419,.134,.418,.012),Z){for(let fe=1;fe<8;fe++)re(M,P,C+(fe-4)*T/8,Me,.124,.013,.013,U,0,0,6);for(let fe of s)D(M,F,C,Me+fe*U*.29,.135,T,.034,.037)}else{let fe=c()<.19&&!ue;for(let Pe of s){let Q=C+Pe*(fe?be*.5:1.5*be+.075),ye=fe?.139:.188,Re=new ke(V).multiplyScalar(.74+c()*.3);D(y,Re,Q,Me,ye,be-.01,U,.06);for(let Ie of s)D(y,V,Q+Ie*(be/2-.04),Me,ye+.04,.073,U,.045),D(y,V,Q,Me+Ie*(U/2-.044),ye+.04,be,.086,.044),D(M,F,Q+(fe?1:-1)*Pe*be*.33,Me+Ie*U*.399,ye+.056,.148,.033,.049);D(y,V,Q,Me,ye+.041,be-.04,.062,.042);let De=Math.round(U/.081);if(!t)for(let Ie=2;Ie<De-1;Ie++)D(y,Re,Q,v+Ie*U/De,ye+.045,be-.131,.061,.038,0,0,0,.41)}}ue&&J(C,v,1.993),$&&ge(C-.21,v+.008,ue?.61:.203,ue?.358:.241)}function H(C,v,T,U){let I=(C+v)/2,V=v-C;for(let[ue,be,Me]of[[-.52,.132,.101],[-.36,.221,.223],[-.247,.293,.065],[-.179,.391,.117],[-.093,.522,.07]])D(h,13414027,I,T+ue,be*.38,V+.031,Me,be);for(let ue=C+.15;ue<v-.1;ue+=.34)D(h,15848353,ue,T-.36,.162,.154,.187,.22);let $=.308,Z=Math.tan($)*(U/4+.31);for(let ue of s){let be=t?6:12;for(let Me=0;Me<be;Me++){let fe=(Me+.5)*U/be,Pe=(Math.min(fe,U-fe)+.46)*Math.tan($);D(_,13346692,I+ue*(V*.5-.128),T+Pe*.5-.084,-fe,.244,Pe+.148,U/be+.006)}}if(D(b,16777215,I,T+Z,-U/4+.316,V+.03,.108,(U/2+.68)/Math.cos($),0,0,0,$),D(b,16046796,I,T+Z,-3*U/4-.316,V+.03,.108,(U/2+.68)/Math.cos($),0,0,0,-$),re(x,10835762,I,T+2*Z+.03,-U/2,.129,.129,V+.2,0,r),!t)for(let ue=C+.074;ue<v-.02;ue+=.177){let be=new Jt(.084,.076,.68,7,1,!0,r,n);X(x,be,new ke(12348231).multiplyScalar(.71+c()*.33),ue,T+.13,.406,r+$,0,0)}D(_,16773091,I+V*.31,T+1.31,-1.77,.681,2.05,.727);for(let ue of s)D(_,16772831,I+V*.31,T+2.52,-1.77+ue*.256,.58,.462,.152);D(h,16763803,I+V*.31,T+2.757,-1.77,.828,.162,.862,.02),D(b,13597011,I+V*.31,T+2.89,-1.77,.899,.139,.945,.011)}function ae(C,v,T,U,I,V,$,Z,ue=6,be=!1){let Me=v-C,fe=(v+C)/2,Pe=Kn.d-Kn.width/2,Q=Pe+Kn.width,{bottom:ye,top:Re}=Kn;if(!be)D(U,I,fe,T/2-.135,-ue/2-.04,Me,T+.27,ue+.066,0,0,0,0,1.79);else{let qe=l,tt=(gt,Je,Mt,Nt,Ft,Qt)=>D(U,I,(gt+Je)/2,(Mt+Nt)/2,(Ft+Qt)/2,Je-gt,Nt-Mt,Qt-Ft,0,0,0,0,1.79);tt(C,v,-.27,T,-ue-.073,-2.36),tt(C,Pe,-.27,T,-2.36,-.007),tt(Q,v,-.27,T,-2.36,-.007),tt(Pe,Q,-.27,ye,-2.36,-.007),tt(Pe,Q,Re,T,-2.36,-.007),l=qe,c(),c()}let De=[[Z,1.27,(V===0?1.01:.86)+.195,1.27,.2],[Z,2.425,1.027,.45,.12],[v-.174,T*.5,.068,T*.5,.24],[fe,T-.36,Me/2,.199,.27]];for(let qe=0;qe<(T>9?2:1);qe++)De.push([fe,3.713+qe*3.248,Me/2,.105,.16]);let Ie=V===1?.765:1.031;D(A,V===1?16573382:12891550,fe,Ie/2-.071,.003,Me-.007,Ie+.142,.012,0,0,0,0,.678),D(h,12365465,fe,Ie,.021,Me,.072,.021);for(let qe of s){let tt=fe+qe*(Me/2-.175),gt=(T-.47)/19;for(let Je=0;Je<19;Je++){let Mt=Je%2?.421:.315;D(h,new ke(V?16768705:15784128).multiplyScalar(.77+c()*.24),tt-(Je%2?qe*.047:0),gt*(Je+.5),.045,Mt,gt-.009,.125,.007)}}for(let qe=0;qe<(T>9?2:1);qe++){let tt=3.713+qe*3.248;D(h,15190948,fe,tt,.059,Me,.176,.139),D(h,16772560,fe,tt-.091,.079,Me,.056,.174);let gt=Me>7.1?3:2,Je=Me/gt;for(let Mt=0;Mt<gt;Mt++){let Nt=C+Je*(Mt+.5),Ft=qe===0&&Mt===(Z>=fe?gt-1:0);De.push([Nt,tt+1.42,1.106,.993,.207],[Nt,tt+(Ft?.118:.65),Ft?1:.728,.08,Ft?.73:.29],[Nt,tt+2.54,.72,.107,.24]),G(Nt,tt+(Ft?.24:.752),Ft?1.106:1.005,Ft?2.257:1.617,Ft?2:1,$,Ft||c()<.19)}}_e(Z,V===0?1.008:.858,V);let we=Z-C>v-Z?C+.481:Z+1.273,Ue=Z-C>v-Z?Z-1.27:v-.477,Le=Ue-we>4.5?2:1;for(let qe=0;qe<Le;qe++){let tt=we+(Ue-we)*(qe+.5)/Le;if(De.push([tt,1.94,.657,.828,.225],[tt,1.025,.709,.079,.32],[tt,2.819,.745,.107,.25]),be)for(let gt=0;gt<47;gt++)c();else G(tt,1.135,1.047,1.588,0,$,V===1)}let Ne=Z<fe?1:-1;Te(Z+Ne*1.314,2.438,.173),V!==2&&ge(Z+Ne*1.445,.005,.432,.473);let Ge=new sn(Me,T,Math.ceil(Me*(t?2.5:5)),Math.ceil(T*(t?2.5:5))),st=Ge.attributes.position,lt=new Float32Array(st.count*3),vt=new ke(I);if(be){let{widthSegments:qe,heightSegments:tt}=Ge.parameters,gt=Math.round((Pe-C)*qe/Me),Je=Math.round((Q-C)*qe/Me),Mt=Math.round(tt*(1-Re/T)),Nt=Math.round(tt*(1-ye/T)),Ft=[];for(let Qt=0;Qt<=tt;Qt++)for(let zt=0;zt<=qe;zt++){let qt=Qt*(qe+1)+zt;(zt===gt||zt===Je)&&st.setX(qt,(zt===gt?Pe:Q)-fe),(Qt===Mt||Qt===Nt)&&st.setY(qt,(Qt===Mt?Re:ye)-T/2),!(Qt===tt||zt===qe||zt>=gt&&zt<Je&&Qt>=Mt&&Qt<Nt)&&Ft.push(qt,qt+qe+1,qt+1,qt+1,qt+qe+1,qt+qe+2)}Ge.setIndex(Ft)}for(let qe=0;qe<st.count;qe++){let tt=st.getX(qe)+fe,gt=st.getY(qe)+T*.5,Je=1-.44*Math.exp(-Math.min(v-tt,tt-C)*1.7)-.19*Math.exp(-gt*2.2);for(let Mt=0;Mt<De.length;Mt++){let[Nt,Ft,Qt,zt,qt]=De[Mt],Bn=Math.max(0,Math.abs(Nt-tt)-Qt),Ci=Math.max(0,Math.abs(Ft-gt)-zt);Bn>qt*2.2||Ci>qt*3||(Je*=1-.52*Math.exp(-Math.sqrt(Bn*Bn+Ci*Ci)*1.92/qt))}Je*=.952+.045*Math.sin(tt*3.143+gt*2.93)+.032*Math.sin(tt*22.29+Math.cos(gt*.8)),Je*=1-.126*Math.cos(tt*1.55+gt*.65)-.097*Math.cos(1.81*tt+.67),lt.set([vt.r*Je,vt.g*Je,vt.b*Je],qe*3),Ge.attributes.uv.setXY(qe,tt/U.unit,gt/U.unit)}Ge.setAttribute("color",new on(lt,3)),Ge.translate(fe,T*.5,-.001).applyMatrix4(d),u.get(U).push(Ge),H(C,v,T,ue);let ct=v-.174;re(M,5324075,ct,T/2-.344,.202,.052,.068,T-.58),re(M,3615266,ct,.631,.202,.079,.082,1.296);for(let qe=.23;qe<T-.25;qe+=1.74)re(M,3616037,ct,qe,.202,.084,.086,.063)}p(-3.55,0,r),ae(-9,-2.104,7.243,g,16564862,1,12705489,-6.983),ae(-2.096,5.626,10.655,_,16773866,0,12165492,.017,6,!0),ae(5.631,12.148,7.574,g,16772302,2,10331317,7.317),p(3.55,0,-r),ae(0,9,10.11,g,16766873,1,8949106,2.031),p(3.55,0,-r),D(_,16772309,-6,.21,-.212,12,.993,.424,0,0,0,0,.53),D(h,11640452,-6,.687,-.212,12,.062,.463);for(let C=0;C<27;C++)D(h,new ke(16179900).multiplyScalar(.84+c()*.21),-12*(C+.5)/27,.78,-.211,12/27-.006,.138,.531,.012,(c()-.5)*.022,0,(c()-.5)*.032);for(let C of[-.358,-4.36,-8.48,-11.749])D(_,15847854,C,.398,-.226,.485,1.081,.501,0,0,0,0,.367),D(h,15850423,C,.987,-.226,.595,.121,.603,.009);ge(-.386,1.049,-.205,.464),ge(-4.357,1.049,-.198,.448),se();function ce(C,v,T,U,I,V,$){t&&($=Math.ceil($*.44));let Z=[],ue=[],be=[],Me=[],fe=[];for(let ye=0;ye<$;ye++){let Re=c(),De=C+Re*I,Ie=V*(.37+.63*c())*(.22+.78*Math.cos(Re*1.47)),we=De,Ue=v,Le=T;for(let Ne=0;Ne<Ie/.061;Ne++){let Ge=Ne*.062/Pe(),st=we+.046*(c()-.52)+.032*Math.sin(Re*2.16+Ge*4.1),lt=Ue-.057,vt=T+U*(-(v>4?Math.min(.229,(v-Ue)*.541):0)+.025+.024*Math.sin(1.7+ye*4+Ne*.27)),ct=new o(we,Ue,Le),qe=new o(st,lt,vt),tt=ct.clone().lerp(qe,.5),gt=new Jt(.004,.007,qe.distanceTo(ct)*1.3,3,1,!0);gt.applyQuaternion(new an().setFromUnitVectors(new o(0,1,0),qe.clone().sub(ct).normalize())),X(x,gt,4666400,tt.x,tt.y,tt.z),we=st,Ue=lt,Le=vt;for(let Je=0;Je<(t?2:4);Je++){let Mt=.037+c()*.064,Nt=c()*5.9,Ft=we+Math.cos(Nt)*Mt,Qt=Ue+Math.sin(Nt)*Mt,zt=Le+U*c()*.071,qt=c()*1.3-.78,Bn=fe.length?Z.length/3:0,Ci=new o(Math.cos(Nt)*.52,Math.sin(qt),Math.cos(qt)*U).normalize(),Hi=new ke([4215330,5856547,3097881,5794087,4609831][Math.floor(c()*5)]).multiplyScalar(.34+c()*.73),Ps=0;for(let[L,he,Ae]of[[-.53,0,0],[0,-.62,0],[1.15,0,.299],[0,.65,0],[0,0,.51]]){Z.push(Ft+Mt*(Math.cos(Nt)*L-Math.sin(Nt)*he),Qt+Mt*(Math.sin(Nt)*L+Math.cos(Nt)*he),zt+U*Mt*(Ae+he*qt)),ue.push(Ci.x,Ci.y,Ci.z),be.push(L,he);let Ce=[.56,.81,1.11,.92,1.15][Ps++];Me.push(Hi.r*Ce,Hi.g*Ce,Hi.b*Ce)}for(let L=0;L<4;L++)fe.push(Bn+L,Bn+(L+1)%4,Bn+4,Bn+L,Bn+4,Bn+(L+1)%4)}}}function Pe(){return .89+.16*c()}let Q=new nt;Q.setAttribute("position",new a(Z,3)),Q.setAttribute("normal",new a(ue,3)),Q.setAttribute("uv",new a(be,2)),Q.setAttribute("color",new a(Me,3)),Q.setIndex(fe),Q.applyMatrix4(d),u.get(x).push(Q)}ce(4.63,5.59,.786,1,-2.46,3.687,18),ce(4.61,5.59,-.787,-1,-2.14,3.005,15),p(3.55,0,-r),ce(-6.22,.806,.076,1,1.31,.78,9),ce(-10.83,.806,.076,1,1.19,.76,7);function te(C,v,T){let U=.858*T,I=.31*T;for(let V=0;V<17;V++){let $=2*n*V/17,Z=I*.362,ue=new ke(12818286).multiplyScalar(.69+c()*.39);D(w,ue,C+I*Math.sin($),U*.277,v+I*Math.cos($),Z,U*.476,.041,0,0,$,.167),D(w,ue,C+I*Math.sin($),U*.748,v+I*Math.cos($),Z,U*.499,.041,0,0,$,-.167)}re(w,8738868,C,U*.5,v,I*.912,I*.92,U*.939,0,0,17);for(let[V,$]of[[.097,.936],[.385,1.067],[.665,1.047],[.922,.925]]){let Z=new Jt(I*$+.026,I*$+.026,U*.061,17,1,!0);X(M,Z,4668466,C,U*V,v)}}p(-3.55,0,r),te(3.926,.467,.903),te(4.681,.453,1.064);for(let C=0;C<2;C++){let v=3.021-C*.19,T=.088+c()*.105;D(w,13803887,v,.452,.243,.201,.979,.047,0,T,.077,-.221)}let ne=3.192,O=.52,R=.565;j(7557430,ne,O,R,.483,.041),j(3288362,ne,O,R,.518,.017),re(w,10844238,ne,O,R,.113,.128,.228,r),re(M,P,ne,O,R+.137,.065,.086,.057,r);for(let C=0;C<8;C++)D(w,13280114,ne,O,R,.953,.038,.042,0,n*C/8);function K(C,v){p(C,v,0),D(_,16772576,0,5.46,0,3.786,17.06,3.786,0,0,0,0,1.6);for(let T of s)for(let U of s)D(h,16771267,T*1.706,9.42,U*1.706,.474,9.27,.474),D(_,14988946,T*1.426,15.399,U*1.426,.835,3.045,.835),D(h,W,T*1.426,15.8,U*1.426,.959,.202,.959);for(let[T,U,I]of[[10.47,3.998,.197],[13.44,4.116,.221],[13.623,4.27,.162],[13.85,4.002,.349],[17.08,3.99,.201],[17.31,4.267,.295],[17.52,4.46,.127]])D(h,16769459,0,T,0,U,I,U);for(let T=0;T<4;T++){p(C,v,T*r),re(h,16771782,0,11.96,1.937,1.053,1.053,.136,r,0,36),re(x,14667690,0,11.96,2.012,.916,.916,.056,r,0,36);for(let U=0;U<12;U++){let I=n*U/6;D(M,F,.811*Math.cos(I),11.96+.811*Math.sin(I),2.064,.134,.051,.053,0,I)}for(let[U,I]of[[2.277,.707],[-.375,.544]])D(M,F,I*.5*Math.cos(U),11.96+I*.5*Math.sin(U),2.075,I,.064,.065,0,U);for(let U=0;U<15;U++){let I=n*U/15,V=n*(U+1)/15;me(_,15121056,0,15.901,1.575,1.008,1.008,I,V,.534,17.055),me(h,16244140,0,15.901,1.575,.971,1.16,I+.002,V-.002,.654)}for(let U of s)D(h,16769203,U*1.337,15.026,1.822,.198,1.689,.221)}D(w,4403231,0,16.473,0,2.803,.221,.218),re(N,6968370,0,15.931,0,.313,.483,1.077),re(N,8478790,0,15.332,0,.47,.681,.246),re(M,F,0,14.978,0,.077,.118,.476);for(let[T,U,I,V]of[[17.874,2.285,3.07,.607],[19.759,.372,2.285,3.164],[21.46,.18,.399,.24]]){let $=new Jt(U,I,V,4);$.rotateY(.7854),X(x,$,5727315,0,T,0)}pe(N,k,0,21.656,0,.199),D(M,F,0,22.161,0,.062,1.072,.062),D(M,F,0,22.391,0,.677,.052,.064,0,0,r)}function ie(C,v,T,U=1,I=1.538,V=!1){let $=[9878701,9336929,8627093,11775910][Math.floor(c()*4)];D(h,14866348,C,v,T+.032,U+.243,I+.229,.114),D(B,2498068,C,v,T+.093,U,I,.085),D(h,16771008,C,v-I*.5-.078,T+.128,U+.346,.137,.315),D(h,16701630,C,v+I*.5+.074,T+.105,U+.239,.118,.253);for(let Z of s)D(w,8939858,C,v+I*.171*Z,T+.154,U,.041,.042),D(y,$,C+U*(V?.25:.787)*Z,v,T+.193,U*.469,I,.081);D(w,9528137,C,v,T+.155,.043,I,.045)}let oe=[[-6.559,-12.159,7.574],[6.562,-.012,10.11]];for(let[C,v,T]of oe){p(C,v,n);let U=[-3.015,T-.116,0,3.015,T-.116,0,0,T+1.063,0],I=new nt;I.setAttribute("position",new a(U,3)),I.setAttribute("uv",new a([0,0,1.71,0,.852,.343],2)),I.setIndex([0,1,2]),I.computeVertexNormals(),X(g,I,C<0?16772302:16766873,0,0,0,0,0,0,0,!0);for(let V=0;V<(C>0?3:2);V++){let $=T-1.892-V*3.041;for(let Z of s)ie(Z*1.287,$,0,.951,1.606,V===0&&Z===-1);D(h,14796194,0,$-1.188,.045,6.017,.168,.164)}ie(0,T-.072,0,.508,.611,!0);for(let V of s)D(h,13874586,V*2.788,T*.5,.034,.327,T,.144),D(h,W,1.536*V,T+.522,.033,3.435,.134,.211,0,-V*.306);D(A,13284771,0,-.109,.019,6.009,1.505,.066),D(_,13283973,0,-2.186,-3,6,4.386,6)}K(-7.39,4.121);function ee(C,v,T,U,I,V=!1,$=!1){p(C,-v,T),D(A,14797228,0,.31,.025,U-.03,.79,.062,0,0,0,0,.476),D(h,14271914,0,.715,.044,U,.078,.124);let Z=Math.max(1,Math.floor(I/3.07)),ue=Math.max(1,Math.floor(U/2.55));for(let be=0;be<Z;be++){let Me=I-1.78-3.05*be;if(Me<1.14)break;for(let fe=0;fe<ue;fe++){let Pe=U*((fe+.5)/ue-.5);ie(Pe,Me,.01,.85,1.26,c()>.5)}be===0&&!$&&D(h,15519391,0,Me-.934,.049,U,.121,.146)}if(V&&ie(0,I-.056,.022,.51,.68,!0),!$){for(let be of s)D(h,14337444,(U/2-.126)*be,I*.5,.021,.238,I,.098,0,0,0,0,1.4);D(h,15847322,0,I-.2,.07,U+.036,.223,.176)}}for(let[C,v,T]of[[-5.552,6.896,7.243],[1.765,7.718,10.655],[8.889,6.515,7.574]])ee(-9.63,C,-r,v,T);ee(9.63,-4.5,r,9,10.11),ee(-6.55,-9.022,0,6,7.243,!0),ee(6.55,-9.022,0,6,10.11,!0),q();function Se(C,v,T,U){p(C,v,T),D(M,F,0,3.18,.043,.104,.68,.081),D(M,P,0,3.36,.639,.049,.049,1.309),j(P,0,3.19,.249,.156,.017,r),pe(N,k,0,3.36,1.301,.048);let I=2.874,V=.817;for(let $ of s)D(M,F,0,3.237,V+.284*$,.023,.315,.02);D(w,4664094,0,I,V,.082,.543,.814);for(let $ of s)D(N,15187056,0,I+.24*$,V,.091,.016,.744),D(N,15187056,0,I,V+.362*$,.091,.473,.016);for(let $ of s){let Z=function(ue,be,Me,fe,Pe=0,Q=15716505){D(x,Q,$*.053,I+be,V+ue*$,.019,fe,Me,0,0,0,$*Pe)};if(U===0)for(let ue of s){Z(.119*ue,0,.219,.303,-.163*ue);for(let be=-2;be<=2;be++)Z(.119*ue,be*.05,.146,.009,-.163*ue,8873794)}else if(U===1){Z(0,-.028,.343,.128),Z(0,.047,.445,.029),Z(0,.09,.296,.032),Z(0,.128,.056,.052);for(let ue of s)Z(.129*ue,-.136,.036,.104,.369*ue)}else if(U===2)Z(0,-.096,.465,.058),Z(-.135,-.014,.083,.126,.211),Z(.126,.035,.123,.241,.59),Z(.006,.01,.154,.059);else{Z(.004,.003,.194,.223),Z(.127,-.147,.302,.021);for(let ue of s)Z(0,ue*.142,.318,.04);for(let ue=-1;ue<=1;ue++)Z(0,.049*ue,.254,.016,-.21,10184531)}}}for(let C of ma){let v=C.nx;Se(C.x,-C.d,v*r,C.room)}p(-10,0,r),ae(-20.85,-12.35,7.11,g,15846301,2,8888973,-16.3,5.45),p(10,0,-r),ae(12.68,20.6,9.96,_,15914171,1,12232562,17.5,5.45),ee(-15.54,-16.6,-r,8.5,7.11),ee(15.54,-16.64,r,7.92,9.96);for(let[C,v,T,U]of[[-12.74,-20.87,-12.33,7.11],[12.74,-20.62,-12.66,9.96]])ee(C,v,0,5.47,U,!0),ee(C,T,n,5.47,U,!0);function Y(C,v,T){for(let $ of s){let Z=C+$*(v*.5-.08);D(w,9067580,Z,2.694,1.61*.5,.064,.064,1.85,0,0,0,.366),D(w,8475188,Z,2.319,.754,.065,.09,1.521,0,0,0,-.084)}D(w,6637106,C,2.382,1.61,v+.155,.081,.078);for(let $=0;$<11;$++){let Z=$%2?14929831:T,ue=v/11,be=C+($+.5-11*.5)*ue;D(x,Z,be,2.787,.83,ue+.001,.029,1.785,0,0,0,.386),D(x,Z,be,2.346,1.61+.06,ue+.001,.236+.015*Math.sin($),.03,0,0,0,.09)}}function le(C,v,T,U){for(let I=0;I<3;I++)D(w,10713166,C,U-.026,v+.191*(I-1),T,.061,.186);for(let I of s){D(w,8409651,C,U-.125,v+.264*I,T,.154,.045);for(let V of s)D(w,7951160,C+V*(T*.5-.09),U*.5,v+.218*I,.072,U,.069)}}p(-10,0,r),Y(-14.01,2.449,8291425),le(-14,.572,1.67,.764);for(let C=0;C<8;C++)D(w,14592108,-13.95,.801+.071*Math.floor(C/2),.421+.221*(C%2),1.58-c()*.17,.069,.205,0,0,c()*.06);p(10,0,-r),Y(14.782,2.707,11816242),le(14.74,.6,2.191,.831);let ve=[8863281,14200181,6783360,11099177,12488807,8142122,13282956,12498324,9266491];for(let C=0;C<ve.length;C++){let v=13.81+.23*C,T=.684+.058*Math.sin(C);re(x,ve[C],v,.941,T,.121,.114,.689,r,0,12),re(w,6440498,v,.941,T,.046,.046,.724,r,0,8),C%3===1&&D(x,ve[C],v,.619,T+.365,.216,.773,.029)}q(),p(0,17,0);function de(){re(h,11311750,0,.042,0,1.203,1.234,.1,0,0,20),re(h,14007968,0,.136,0,1.063,1.103,.102,0,0,20),re(M,1578772,0,.488,0,.68,.68,.626,0,0,24);for(let C=0;C<16;C++){let v=C*n/8,T=Math.sin(v),U=Math.cos(v);for(let[I,V,$,Z,ue,be]of[[.25,.78,.332,.164,.27,12099202],[.55,.767,.302,.502,.16,13941146],[.81,.799,.327,.09,.227,14072471],[.936,.781,.341,.177,.287,15125414]])D(h,new ke(be).multiplyScalar(.81+.23*c()),V*T,I,V*U,$,Z,ue,.012,0,v)}for(let C of s){let v=C*.813;D(M,P,v,1.741,0,.081,1.561,.088);for(let T of[1.052,1.153,2.198,2.418])D(M,6309426,v,T,0,.131,.064,.147);j(P,v*.745,2.267,0,.205,.022),j(F,v*.573,2.324,0,.117,.013),j(P,v*.911,2.637,0,.091,.014),pe(N,10910795,v,2.516,0,.071)}D(M,F,0,2.493,0,1.965,.067,.096),j(11635292,0,2.276,0,.175,.023),re(M,6902081,0,2.276,0,.164,.164,.1,r,0,18),re(N,k,0,2.276,0,.053,.053,.129,r),re(w,13280375,-.176,1.68,0,.02,.019,1.192),re(w,11372626,.176,1.865,0,.02,.019,.814),j(F,.176,1.246,0,.211,.013),re(w,8738354,.176,1.058,0,.212,.153,.372,0,0,14),re(M,F,.176,1.247,0,.214,.211,.035,0,0,14),re(M,4996654,.176,.917,0,.178,.171,.035,0,0,14);for(let[C,v]of[[2.6,.106],[2.41,.044]])for(let T=0;T<48;T++){let U=T*n/24;D(h,15916730,C*Math.sin(U),-.009,C*Math.cos(U),.129*C,.034,v,0,0,U)}}de();function z(){p(0,24.53,n),D(_,15386284,0,4.191,-3.14,9.84,8.5,6.313,0,0,0,0,1.88);for(let I of s){for(let Z of[2.288,4.501]){let ue=I*Z;D(h,14203289,ue,4.237,.105,.514,8.318,.226,0,0,0,0,1.74),D(h,15782567,ue,4.083,.237,.388,6.377,.072);for(let[be,Me,fe,Pe]of[[.174,.734,.374,.36],[.575,.63,.485,.28],[.86,.771,.123,.451],[1.028,.633,.154,.329],[7.151,.624,.077,.339],[7.336,.718,.273,.415],[7.493,.88,.128,.549]])D(h,16179647,ue,be,.139,Me,fe,Pe,.009)}D(A,12755589,I*3.414,.496,.078,2.912,1.083,.107),D(h,15583389,I*3.414,1.067,.109,2.959,.084,.193);let V=I*3.395,$=4.663;D(B,2630182,V,$-.917,.092,.87,1.835,.043);for(let Z=0;Z<13;Z++){let ue=Z*n/13,be=ue+n/13;me(B,2564642,V,$,.092,.002,.445,ue,be,.044),me(h,16768687,V,$,.14,.439,.597,ue+.002,be-.002,.195)}for(let Z of s)D(h,15386790,V+Z*.517,$-.914,.14,.15,1.845,.195);for(let Z=-1;Z<2;Z++)D(M,P,V+Z*.233,$-.77,.153,.024,2.107,.044);for(let Z=0;Z<5;Z++)D(M,P,V,$-.338*Z,.153,.917,.027,.044);D(h,16767660,V,$-1.91,.171,1.343,.155,.346),Te(V,2.109,.128)}for(let I=0;I<3;I++)D(h,13743509,0,.061+I*.114,.499-I*.115,3.927-.24*I,.138,1.359-.278*I,.024);let C=new ot().copy(d);d.multiply(new ot().makeTranslation(0,.341,.234)),_e(0,1.008,0),d.copy(C);for(let I of s)D(h,16767664,1.401*I,1.981,.154,.248,3.46,.377),D(h,13282699,1.401*I,.568,.165,.431,.515,.481),D(h,W,1.401*I,3.61,.21,.522,.175,.56),D(h,16373943,.824*I,4.24,.337,1.886,.122,.448,.011,-I*.344);D(h,16768171,0,3.801,.187,3.637,.249,.695),D(h,W,0,3.959,.219,3.747,.088,.711);let v=5.96;re(B,2629928,0,v,.108,1.02,1.02,.092,r,0,45);for(let I=0;I<24;I++){let V=I*n/12;me(h,I%2?16438179:16176803,0,v,.153,.935,1.251,V+.005,V+n/12-.005,.244),I%2===0&&D(h,15652526,.537*Math.cos(V),v+.537*Math.sin(V),.18,.855,.073,.076,0,V)}for(let I of[.248,.902,1.226])X(h,new Rn(I,.051,5,32),W,0,v,.279);for(let[I,V,$,Z]of[[7.648,9.91,.196,.329],[7.968,9.944,.529,.245],[8.281,10.063,.124,.52],[8.437,10.31,.167,.694]])D(h,15322527,0,I,.131,V,$,Z);for(let I=-16;I<=16;I++)D(h,W,I*.294,8.128,.318,.128,.161,.172);let T=.372,U=8.47+4.91*Math.tan(T);for(let I=-19;I<=19;I++){let V=(4.973-.252*Math.abs(I))*Math.tan(T);D(g,15185550,.252*I,8.412+V*.5,-3.135,.253,V+.094,6.299)}for(let I of s){let V=8.477+2.35*Math.tan(T);D(b,16700838,I*2.559,V,-3.055,5.583,.224,7.008,0,-I*T),D(h,16768683,I*2.559,V,.428,5.663,.228,.49,0,-I*T),D(h,W,I*2.559,V+.167,.455,5.715,.134,.664,0,-I*T)}j(15057554,0,9.185,.101,.341,.063,0,h),re(h,15846037,0,9.185,.127,.299,.299,.122,r),D(M,P,0,U+.613,.189,.071,1.554,.082),D(M,P,0,U+.931,.19,.926,.08,.083);for(let I of s)ee(I*4.958,-27.69,I*r,6.26,7.56);ee(0,-30.86,0,9.81,8.54)}z(),p(0,24.55,n),ae(4.953,12.547,7.625,g,14196088,1,11384987,6.024,5.91),Y(10.41,3.52,9454635),le(10.399,.661,2.806,.823);for(let C=-1;C<=1;C++){let v=10.42+C*.866;for(let T of s)D(w,12292963,v,.936,.662+T*.293,.829,.159,.03),D(w,13081451,v+T*.394,.938,.662,.035,.157,.599);for(let T=0;T<26;T++){let U=t?new yi(.085):new si(.083),I=new ke([12271394,14060570,10461770][C+1]).multiplyScalar(.7+c()*.55);X(x,U,I,v+(T%5-2)*.138+c()*.04,.993+c()*.061,.445+.106*Math.floor(T/5))}}ee(-12.561,-27.54,-r,5.899,7.625,!0),ee(-8.758,-30.54,0,7.561,7.625),p(0,26.98,n),D(_,15913145,-8.936,4.81,-1.806,7.91,9.787,3.63,0,0,0,0,.92),D(g,15120758,-8.936,6.798,.991,7.91,5.819,3.142),p(0,24.47,n),H(-12.913,-4.96,9.716,6.064),p(0,26.98,n);for(let C=0;C<3;C++){let v=-6.44-2.5*C;ie(v,5.31,2.584,.875,1.543),ie(v,7.934,2.584,.878,1.59,!0),ie(v,1.734,.029,.944,1.313,!0);for(let T=0;T<15;T++){let U=T*n/15,I=(T+1)*n/15;me(_,15781557,v,2.33,2.37,1.142,1.247,U,I,.423,3.997),me(h,16112827,v,2.33,2.37,1.089,1.273,U+.002,I-.002,.495)}}for(let C=0;C<4;C++){let v=-5.19-2.5*C;D(h,14927779,v,1.169,2.37,.339,2.391,.461,0,0,0,0,.725),D(h,15651242,v,.176,2.37,.522,.391,.564,.015),D(h,W,v,2.31,2.37,.516,.177,.569),D(w,6833714,v,3.757,1.11,.175,.277,2.233)}for(let C of[3.99,6.677])D(h,14729368,-8.935,C,2.636,7.992,.192,.213);Te(-11.471,2.722,.029),ee(8.937,-30.63,0,7.891,9.728),ee(12.917,-28.713,r,3.542,9.73),q();for(let[C,[v,T,U,I,V,$]]of hp.entries()){let Z=(v+T)/2,ue=(U+I)/2,be=T-v,Me=I-U,fe=C===4||C===5||C===6,Pe=fe?n:Z<0?r:-r,Q=fe?be:Me,ye=fe?Me:be,Re=[g,_,g,g,g,_],De=[15707506,16772304,15128243,14723462,15781269,16044984];p(fe?Z:Z<0?T:v,fe?-I:-ue,Pe),D(Re[$],De[$],0,V/2-.146,-ye*.5,Q-.006,V+.292,ye,0,0,0,0,1.6),D(A,13807238,0,.339,.009,Q,.911,.062,0,0,0,0,.475),D(h,15782057,0,.855,.053,Q,.078,.113);for(let Le of s)D(h,13545351,Le*(Q*.5-.133),V*.5,.044,.261,V,.125,0,0,0,0,.733);let Ie=C%2?1:-1,we=-Ie*Q*.223,Ue=[9592896,7357752,6584690,7702393];D(M,2169622,we,1.176,.071,1.476,2.349,.066);for(let Le=0;Le<8;Le++)D(w,Ue[($+C)%4],we-.588+.168*Le,1.098,.119,.163,2.154,.052);for(let Le of[.321,1.856])D(w,9528132,we,Le,.163,1.348,.149,.048);for(let Le of s)D(h,14467484,we+.788*Le,1.154,.114,.176,2.299,.218);D(h,16243899,we,2.372,.162,1.938,.202,.278),j(k,we+.377,1.206,.183,.072,.015,0,N),ie(-we,1.753,.012,.944,1.206,C%2===1);for(let Le=V-1.644;Le>3.267;Le-=2.606){let Ne=Math.max(2,Math.floor(Q/2.422));for(let Ge=0;Ge<Ne;Ge++)ie(Q*((Ge+.5)/Ne-.5),Le,0,.857,1.445,c()>.7)}for(let[Le,Ne]of[[V-.341,.124],[V-.077,.387]])D(h,16767398,0,Le,-ye/2,Q+Ne,.197,ye+Ne);for(let Le of s)D(b,16766649,0,V+.515,-ye*.5+Le*(ye*.25+.14),Q+.384,.176,Math.hypot(1.142,ye*.5+.351),0,0,0,Le*Math.atan2(1.123,ye*.5+.344));for(let Le=-6;Le<=6;Le++){let Ne=(6.84-Math.abs(Le))*.155;D(Re[$],De[$],0,V+Ne*.5-.011,-ye*.5+Le*ye/13,Q-.07,Ne+.118,ye/13+.004)}D(_,16242865,-Q*.297,V+.929,-ye*.652,.591,2.097,.563),D(b,16770510,-Q*.297,V+2.013,-ye*.652,.788,.188,.717),fe?(ee(Z,U,0,be,V,!1,!0),C!==6&&ee(v,ue,-r,Me,V,!0,!0),C!==5&&ee(T,ue,r,Me,V,!0,!0)):(ee(Z<0?v:T,ue,-Pe,Me,V,!1,!0),[1,3,7].includes(C)||ee(Z,U,0,be,V,!0,!0),[0,2,8].includes(C)||ee(Z,I,n,be,V,!0,!0))}function S(C,v,T,U,I){p(C,v,T);let V=Z=>I-.307*Math.sin(n*Z)+.218*Z;for(let Z=0;Z<12;Z++){let ue=U/12,be=V((Z+1)/12)-V(Z/12);D(w,7623483,(Z+.5)*ue,.5*(V(Z/12)+V((Z+1)/12)),0,Math.hypot(ue,be)+.004,.016,.016,0,Math.atan2(be,ue))}let $=.38;for(;$<U-1.05;){let Z=Math.min(U-$-.25,.49+c()*.893),ue=.764+c()*.666,be=c()*4,Me=new sn(Z,ue,14,7),fe=Me.attributes.position,Pe=[];for(let De=0;De<fe.count;De++){let Ie=De%15/14,we=Math.floor(De/15)/7,Ue=$+Ie*Z,Le=.047*Math.cos(28*Ie+we*1.04)+.026*Math.sin(17*Ie+we),Ne=.97+1.36*Le+.138*Math.sin(7*Ie+be);we>.82&&we<.91&&(Ne*=.68),fe.setXYZ(De,Ue,V(Ue/U)-ue*we-.05*Math.sin(n*Ie)+.033*we*Math.cos(7*Ie+we),.033*Math.sin(8*Ie)+we*(Le+.115*Math.sin(3*Ie+be)+.152)),Pe.push(Ne,Ne,Ne)}Me.computeVertexNormals();let Q=Me.clone(),ye=Q.index.array;for(let De=0;De<ye.length;De+=3)[ye[De],ye[De+1]]=[ye[De+1],ye[De]];Q.computeVertexNormals();let Re=[15853517,14468001,10729133,12621691,14209977,15852744][Math.floor(c()*6)];for(let De of[Me,Q]){X(x,De,Re,0,0,0);let Ie=De.attributes.color.array;for(let we=0;we<Ie.length;we++)Ie[we]*=Pe[we]}for(let De of[$+.069,$+Z-.069])D(w,14923907,De,V(De/U),.01,.033,.117,.039);$+=Z+.129+c()*.143}}S(-13.32,2.49,0,3.865,5.68),S(-13.76,12.541,r,4.511,5.147),S(14.91,8.722,-r,4.12,5.437),p(-10,0,r),ce(-14.52,3.917,.878,1,1.56,1.162,9),p(10,0,-r),ce(19.76,3.904,.879,1,-1.194,1.412,10),p(0,26.98,n);for(let C=0;C<3;C++)ge(-6.489-C*2.5,4.552,2.79,.299);p(0,24.55,n),ce(5.594,3.919,.872,1,1.45,1.574,9),p(-19.94,16.482,0);for(let C=0;C<6;C++)D(w,11765588,.762,.612,.129*(C-2.5),1.931,.074,.123);for(let C of s){for(let v=0;v<4;v++)D(w,10843205,.765,.709+.124*v,C*(.38+.026*v),1.982,.114,.04,0,0,0,C*.164),D(w,11239504,.764+.958*C,.707+.124*v,0,.052,.118,.816+v*.048);for(let v of s)D(w,7492408,.767+.747*v,.871,C*.449,.072,.625,.054,0,0,0,C*.155);D(w,8675400,1.595,.452,C*.256,3.139,.066,.068,0,-.275),j(8148789,.478,.483,C*.599,.46,.036),j(2760986,.478,.483,C*.599,.486,.012);for(let v=0;v<6;v++)D(w,13083508,.478,.483,C*.599,.882,.039,.039,0,n*v/6)}re(w,8803378,.478,.483,0,.093,.098,1.341,r),te(.254,-1.098,.912),q();function q(){for(let[C,v]of u){if(!v.length)continue;let T=Mi(v,!1);if(!T)throw Error("Errore nella costruzione del borgo");let U=new et(T,C);U.receiveShadow=!0,U.castShadow=!t||![x,B,N,E].includes(C),U.name="Borgo \xB7 "+(C.map?.name||"Recanati"),i.add(U);for(let I of v)I.dispose();v.length=0}}}var{sin:Et,cos:dr,abs:Ji,pow:Ly,PI:Ph,max:fo,min:Lh,hypot:dp}=Math,Dc=Ph*2,Ax=i=>fo(0,Lh(1,i)),It=(i,e,t)=>{let n=Ax((t-i)/(e-i));return n*n*(3-2*n)},Dh=87524,rt=()=>(Dh=Math.imul(1664525,Dh)+1013904223>>>0)/4294967296,di=i=>It(12,20,i)*(1-It(37,47,i))*(2.34*Et((i-14)*.227)+.52*Et((i-16)*.38)),po=i=>3.35*It(12,46,i)+It(13,19,i)*(1-It(38,45,i))*.18*Et(i*.42);function Br(i,e){let t=Ji(i-di(e)),n=It(11.95,21,e),r=It(26,42,Ji(i))+It(31,43,-e),s=.083*Et(.71*i+.25*e)+.085*dr(.56*e-.24*i)+.39*Et(.236*i+.173*e)+.035*Et(1.1*i+.71*e)*Et(.6*e-.56*i),o=.66*Et(.14*i+.058*e)+.41*dr(.12*e-.096*i),a=It(3,22,t)*(.051*fo(t-3,0))*(1+.24*Et(.13*e+.034*i));return po(e)+n*(It(1.38,5.7,t)*s+It(6,19,t)*o-a)-It(52,70,e)*fo(0,e-52)*.26+r*(1-n)*(.44*Et(.24*i+.18*e)-.89)-It(41,57,Ji(i))*7.7-It(37,49,-e)*8.2}var xa=new xe(.195,.485,-.95).normalize();function pp(i,e,t=!1){Dh=87524;let n=xe,r=ke,s=(R,K=1,ie=!1)=>{let oe=e(R+".jpg");return oe.wrapS=oe.wrapT=un,oe.repeat.set(K,K),oe.anisotropy=t?1:4,ie&&(oe.colorSpace=In),oe};function o(R,K,ie=!0,oe=!0){let ee=new et(R,K);return i.add(ee),ee.castShadow=ie,ee.receiveShadow=oe,ee}let a=o(new Zn(450,t?28:60,t?14:32),new vn({side:Mn,depthWrite:!1,uniforms:{pan:{value:e("sky.jpg")},sunDir:{value:xa}},vertexShader:`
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
 }`}),!1,!1);a.renderOrder=t?10:-20,a.frustumCulled=!1;let l=new Lr(16767649,5.8);i.add(l,l.target),l.castShadow=!0;let c=l.shadow.camera;Object.assign(c,{left:-14,right:14,bottom:-14,top:14,near:.2,far:75}),c.updateProjectionMatrix(),l.shadow.mapSize.set(2048,2048),l.shadow.normalBias=.014,l.shadow.bias=-22e-5,l.shadow.radius=2.2,i.add(new Qo(15068415,16764589,1.04));let d=new Lr(16769989,.29);d.position.set(-2,.86,1),i.add(d),i.fog=new Xo(13615274,.0052);let u=s("cobblestone_floor_03",1/1.46),p=s("rocky_trail_02",1/3.3),f=s("grass_ground",1/3.2),m={value:new Ze},_=t?new xt({map:u,vertexColors:!0}):new ln({roughness:.91,map:u,normalMap:s("cobblestone_floor_03N",1/1.46,!0),normalScale:new Ze(.9,.9),vertexColors:!0});_.onBeforeCompile=R=>{Object.assign(R.uniforms,{actor:m,dirt:{value:p},turf:{value:f}}),t||Object.assign(R.uniforms,{nDirt:{value:s("rocky_trail_02N",1,!0)},nTurf:{value:s("grass_groundN",1,!0)}}),R.vertexShader=`attribute vec2 paths; varying vec2 pa;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pa=paths;`),R.fragmentShader=`uniform vec2 actor;uniform sampler2D dirt,turf,nDirt,nTurf;varying vec2 pa;
`+R.fragmentShader.replace("#include <map_fragment>",`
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
 normal=normalize(tbn*vec3(mn.xy*normalScale,mn.z));`)};
const groveTrees=[
 [-1.13,18.48,7.36,"oak"],[5.87,18.82,8.69,"oak"],
 [-.16,22.36,8.17,"oak"],[5.07,21.52,6.11,"oak"],
 [-2.68,24.94,8.52,"oak"],[4.15,27.29,8.3,"oak"],
 [-4.26,29.24,7.46,"oak"],[2.39,30.34,7.3,"oak"],
 [-6.4,20.56,5.75,"olive"],[-4.99,23.87,7.48,"cypress"],
 [8.14,24.73,6.41,"olive"],[7.94,20.78,8.25,"cypress"]
];
if(!t)groveTrees.push([-7.8,24.4,8.45,"oak"],[8,28.76,8.3,"oak"],[-3.6,17.92,5.4,"olive"],[9.05,17.31,7.41,"oak"]);
const waysideStones=[[di(28)+3.13,28.84,-.38],[di(40)+3.11,40.46,.44]];
let g=new sn(1,1,t?176:308,t?244:420),h=g.attributes.position,w=g.attributes.uv,A=[],y=[];for(let R=0;R<h.count;R++){let K=h.getX(R)*2,ie=h.getY(R)*2,oe=K*40+K**9*21,ee=12+ie*52+ie**11*25,Se=Ji(oe),Y=Ji(oe-di(ee)),le=.15*Et(ee*3+.6*oe)+.18*dr(ee*1.7+oe)+.07*Et(9*oe+2.2*ee),ve=It(.45,1.63,Y+le)+It(48.9,51,ee),de=It(3.72,5.5,oe)*It(0,3,ee),z=fo(0,ee-11.65,Se-23.5,-ee-29.3),S=fo(It(0,2.65,z+le),de);ee<12&&(ve=Lh(1,It(.3,3.5,z)+de));let C=1-.44*((1-It(7.65,9.2,-ee))*(1-It(11,13,ee))*It(2.44,3.56,Se)*(1-It(3.56,4.34,Se)))-.25*It(1.48,2.71,Se)*(1-It(3,4,Se))*(1-It(.08,1.15,Ji(ee-9)))-.33*(1-It(.3,1.8,Ji(ee-50.6)))*(1-It(4,6,Se));if(ee<14&&Se<29)for(let T of ga){let U=fo(0,T[0]-oe,oe-T[1],T[2]-ee,ee-T[3]);U<1.3&&(C=Lh(C,.62+.38*It(0,1.3,U)))}for(let[T,U]of[[4.72,6.6],[-4.4,14.7],[4.65,12.8],[-3.1,21],[5.7,25],[-5.4,32],[1.39,34],[-3.77,39.6],[5.9,43],[0,48]])C*=.39+.61*It(.28,1.74,dp(oe-T,ee-U));
if(ee>15&&ee<43&&Se<12){
  for(const [gx,gd] of groveTrees){
    let d2=(oe-gx)**2+(ee-gd)**2;
    if(d2<4)C*=.33+.67*It(.08,3.98,d2);
  }
  for(const [gx,gd] of waysideStones)C*=.36+.64*It(.02,1.19,(oe-gx)**2+(ee-gd)**2);
  C*=1-.14*It(16,19,ee)*(1-It(26,30,ee))*(1-It(3.92,9.85,Y));
}
let v=C*(.97+.064*Et(ee*1.57+.54*oe)+.055*Et(.6*ee+oe*1.38)+.045*rt());y.push(v,v,v),A.push(ve,S),h.setXYZ(R,oe,Br(oe,ee),-ee),w.setXY(R,oe,ee)}g.setAttribute("paths",new We(A,2)),g.setAttribute("color",new We(y,3)),g.computeVertexNormals(),o(g,_,!1),fp(i,e,t);let b=[[-4.4,14.7,9,"oak"],[4.72,6.6,6.9,"olive"],[4.65,12.8,7.4,"cypress"],[5.96,14.19,5.24,"cypress"],[-3.1,21,5.2,"olive"],[5.7,25,8,"oak"],[-6.4,27,6.25,"cypress"],[-7.9,28,8.4,"cypress"],[-8.45,29.4,5.85,"cypress"],[-5.4,32,7.48,"olive"],[1.39,34,5,"olive"],[-3.77,39.6,8.6,"oak"],[5.9,43,6.8,"olive"],[-4.48,49.2,7.25,"cypress"],[-5.78,49.5,5.85,"cypress"],[5.64,53.7,7.16,"oak"]];b.push(...cp,...groveTrees);let M=up(i,e,t,Br),N=[...ga,...M.blocks,[-4.95,4.95,50,51.32],[-.81,.81,47.59,48.22]];for(let[R,K,ie,oe]of b){let ee=oe==="oak"?.34:oe==="olive"?.25:.19;N.push([R-ee,R+ee,K-ee,K+ee])}let B=op(i,e,b.map(([R,K,ie,oe],ee)=>[R,Br(R,K)-.075,-K,ie,oe,17+ee*47]),t),E=ap(i,e,0,po(50),-50.68,t),x=t?new xt({map:s("mossy_rock",.67),color:16772563}):new ln({map:s("mossy_rock",.67),normalMap:s("mossy_rockN",.67,!0),color:16772563,roughness:.91}),P=new tn(1.6,.52,.55,18,6,8),F=P.attributes.position;for(let R=0;R<F.count;R++){let K=new n().fromBufferAttribute(F,R),ie=K.clone().clamp(new n(-.71,-.17,-.19),new n(.71,.17,.19));K.sub(ie).normalize().multiplyScalar(.086+rt()*.007).add(ie),F.setXYZ(R,...K.toArray())}P.computeVertexNormals(),o(P,x).position.set(0,po(48)+.2,-47.91);
// Eroded slabs of the same stone as the seat at the hedge.
for(const [gx,gd,bearing] of waysideStones){
  const stone=P.clone(),pos=stone.attributes.position;
  for(let k=0;k<pos.count;k++){
    const u=pos.getX(k),v=pos.getY(k),w=pos.getZ(k);
    const grain=.022*Et(14*u+9*v)*dr(24*w+6*v)+.012*Et(35*v+9*w);
    pos.setXYZ(k,u*(.57-.19*v)+.21*v+grain,v*1.41+.082*u-.21*u*u+grain,w*(1.34-.72*v)+grain);
  }
  stone.computeVertexNormals();
  const rock=o(stone,x);
  rock.name="Pietra lungo il sentiero";rock.position.set(gx,Br(gx,gd)+.209,-gd);rock.rotation.y=bearing;
  N.push([gx-.47,gx+.47,gd-.42,gd+.42]);
}
let W=t?new yi(1,0):new Ko(1,0),k=new ts(W,x,t?670:2300),X=new dn;for(let R=0;R<k.count;R++){let K=12.2+rt()*41,ie=di(K)+(rt()-.5)*8,oe=Ji(ie-di(K)),ee=rt()**2*(oe>2.6?.17:oe>1.1?.058:.021)+.006;X.position.set(ie,Br(ie,K)-ee*.12,-K),X.scale.set(ee,ee*(.18+.47*rt()),ee*(.61+.63*rt())),X.rotation.set(.27*rt(),rt()*Dc,rt()*.24),X.updateMatrix(),k.setMatrixAt(R,X.matrix),k.setColorAt(R,new r(.5+rt()*.5,.5+rt()*.38,.42+rt()*.24))}k.receiveShadow=!0,k.castShadow=!t,i.add(k);let D=[],re=[],j=[],pe=[];function me(R,K,ie,oe,ee,Se,Y,le,ve){let de=D.length/3,z=oe*dr(le),S=oe*Et(le);if(t){D.push(R+z,K,ie+S,R-z,K,ie-S,R+Se,K+ee,ie+Y),j.push(de,de+1,de+2),pe.push(0,0,ee);for(let q of[.19,.19,1.17])re.push(ve.r*q,ve.g*q,ve.b*q);return}D.push(R+z,K,ie+S,R-z,K,ie-S,R+Se*.32+z*.58,K+ee*.64,ie+Y*.32+S*.58,R+Se*.32-z*.58,K+ee*.64,ie+Y*.32-S*.58,R+Se,K+ee,ie+Y),j.push(de,de+1,de+2,de+2,de+1,de+3,de+2,de+3,de+4),pe.push(0,0,ee*.32,ee*.32,ee);for(let q of[.17,.17,.64,.67,1.08])re.push(ve.r*q,ve.g*q,ve.b*q)}let Te=[],se=[];for(let R=0;R<(t?6650:15400);R++){let K=12.1+rt()*47,ie=di(K)+(rt()<.5?-1:1)*(.83+rt()**1.7*11.3),oe=Br(ie,K)-.022,ee=Ji(ie-di(K))+.18*Et(K*2.4+ie);if(ee<.87&&K<50||K<12.4&&ee<3.9)continue;let Se=(.135+.152*Et(ie*.72+Et(K*.95))**2+.22*rt())*It(.74,1.84,ee)*It(11.84,14,K),Y=new r().setHSL(.164+.052*Et(K*.43-ie*.61)+.026*rt(),.44+.24*rt(),.145+.155*rt());if(rt()<.19&&Y.setHSL(.107+.026*rt(),.51,.305+.153*rt()),K<49.7&&ee<4.7&&rt()<(t?.19:.105)&&Se>.13){let ve=rt()<.38,de=Se*1.53,z=.093*rt();me(ie,oe,-K,.006,de,z,0,rt()*Dc,Y),(ve?Te:se).push([ie+z,oe+de,-K])}let le=t?ee>5?2:4:ee>5?3:6;for(let ve=0;ve<le;ve++){let de=Dc*rt(),z=.15*rt(),S=dr(de),q=Et(de);me(ie+z*S,oe,-K+z*q,(t?2.15:1)*(.003+rt()*.008),Se*(.48+.79*rt()),Se*(.59*S+.16),Se*.54*q,de+1.55+rt(),Y)}}
{
 const seed=sp(76515);
 for(const [gx,gd] of waysideStones) {
   for(let j=0;j<(t?56:78);j++){
     const arc=1.36+3.77*seed(),radius=.59+.51*seed();
     const qx=gx+dr(arc)*radius,qd=gd+Et(arc)*radius;
     if(Ji(qx-di(qd))<1.34)continue;
     const height=.24+.36*seed(),xoff=.1*(seed()-.39),zoff=.12*(seed()-.51);
     const color=new r().setHSL(.198+.04*seed(),.51,.1+.14*seed()),base=Br(qx,qd)-.016;
     me(qx,base,-qd,.0056,height,xoff,zoff,seed()*Dc,color);
     (seed()<.6?Te:se).push([qx+xoff,base+height,-qd+zoff]);
   }
 }
}
let ge=new nt;ge.setAttribute("position",new We(D,3)),ge.setAttribute("color",new We(re,3)),ge.setAttribute("bend",new We(pe,1)),ge.setIndex(j);let _e={value:0},J=new xt({side:ut,vertexColors:!0});J.onBeforeCompile=R=>{R.uniforms.tick=_e,R.vertexShader=`uniform float tick;attribute float bend;
`+R.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec3 transformed=position;
  transformed.x+=bend*(.095*sin(2.53*tick+position.z*1.6+position.x)+.047*sin(3.65*tick+position.z*2.55));`),R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)},o(ge,J,!1);for(let[R,K]of[[Te,!0],[se,!1]]){let ie=new ts(t?new yi(1,0):new si(1,0),new xt({color:K?14563612:15911541,emissive:K?5574912:4205572}),R.length);R.forEach((oe,ee)=>{X.position.set(...oe),X.scale.set(...K?[.039,.019,.035]:[.009,.057,.012]),X.rotation.set(.45*rt(),rt(),.4*rt()-.47),X.updateMatrix(),ie.setMatrixAt(ee,X.matrix)}),ie.receiveShadow=!0,i.add(ie)}G();function G(){let R=new sn(1,1,t?84:172,t?84:172),K=R.attributes.position,ie=[];function oe(de,z){let S=dp(de,z-23);return-7+It(36,92,S)*(4.7*Et(.057*de+.018*z)+4*dr(z*.097+.038*de)+3.8*Et(z*.054-de*.042)+1.2*Et(z*.13-de*.115)+S*.045)}for(let de=0;de<K.count;de++){let z=K.getX(de)*482,S=K.getY(de)*482+23,q=oe(z,S);K.setXYZ(de,z,q,-S);let C=Math.floor((z+S*.24+Et(S*.046)*6)/14),v=Math.floor((S-z*.09+3*Et(.1*z))/19),T=Et(C*374+v*3852),U=new r().setHSL(.138+.054*T,.37+.08*T,.302-.088*T+.032*Et(z*1.6));ie.push(U.r,U.g,U.b)}R.setAttribute("color",new We(ie,3)),R.computeVertexNormals(),o(R,new xt({vertexColors:!0,side:ut,map:s("grass_ground",19),color:new r(4.6,4.63,4.18)}),!1,!1);let ee=new ts(t?new yi(1,0):new si(1,0),new xt,t?1450:5200);for(let de=0;de<ee.count;de++){let z=rt()*Dc,S=56+rt()*106,q=dr(z)*S,C=Et(z)*S+23;C=Math.round((C-q*.09+3*Et(.1*q))/19)*19+q*.09-3*Et(.1*q)+rt()*2.5,X.position.set(q,oe(q,C),-C),X.scale.set(1.03+rt()*.92,.54+rt()**2*1.52,.91+rt()*.89),X.rotation.set(.08,rt()*5,.08),X.updateMatrix(),ee.setMatrixAt(de,X.matrix),ee.setColorAt(de,new r().setHSL(.2+rt()*.08,.34,.135+.072*rt()))}i.add(ee);let Se=[],Y=[],le=[],ve=new $o(1,1,4).rotateY(Ph*.25).toNonIndexed();for(let de=0;de<16;de++){let z=de*.39+.093,S=69+rt()*40,q=dr(z)*S,C=Et(z)*S+23;for(let v=0;v<3;v++){let T=q+6*v,U=C+rt()*6,I=oe(T,U),V=2.45+rt()*1.52,$=4+rt()*1.59;Se.push(new tn($,V+3,3.4).toNonIndexed().translate(T,I+(V-3)*.5,-U));for(let Z of[-1,1]){for(let ue of[-1,0,1])le.push(new tn(.54,.87,.11).toNonIndexed().translate(T+ue*1.33,I+V-1.12,-U+Z*1.715));for(let ue of[-1,1])le.push(new tn(.1,.87,.55).toNonIndexed().translate(T+Z*$*.5,I+V-1.12,-U+ue*.83));le.push(new tn(.87,1.98,.13).toNonIndexed().translate(T,I+V-3.14,-U+Z*1.724))}Y.push(new tn(.43,.9,.48).toNonIndexed().translate(T-.26*$,I+V+.88,-U+.49)),Y.push(ve.clone().scale($*.78,1.24,2.8).translate(T,I+V+.58,-U))}}o(Mi(le),new xt({color:2432539}),!1,!1),o(Mi(Se),new xt({color:13018752}),!1,!1),o(Mi(Y),new xt({color:8929322}),!1,!1)}let H=[];for(let R=0;R<(t?365:1350);R++)H.push(rt()*21-10,rt()*6,-rt()*63+6);let ae=new nt;ae.setAttribute("position",new We(H,3));let ce=new ns(ae,new vn({transparent:!0,blending:Dr,depthWrite:!1,uniforms:{tick:_e},vertexShader:`
 uniform float tick;varying float op;
 void main(){vec3 p=position;float k=position.z+position.x;
 p.y+=.18*sin(k*5.+tick*.81);p.x+=sin(tick*.43+k)*.43;
 p.y+=3.35*smoothstep(12.,46.,-p.z);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;gl_PointSize=clamp(8./-mv.z,1.,4.);
 op=.51*(.5+.5*sin(tick*1.4+k*19.))*(1.-smoothstep(2.,10.,-mv.z));}`,fragmentShader:`
 varying float op;void main(){gl_FragColor=vec4(1.,.834,.48,op*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`}));i.add(ce);let te=[],ne=new Yn({color:2434852,side:ut});for(let R=0;R<6;R++){let K=new nt;K.setAttribute("position",new We([0,0,.05,.25,0,.08,.107,0,-.04,0,0,.05,.107,0,-.04,0,0,-.032,0,0,.05,-.25,0,.08,-.107,0,-.04,0,0,.05,-.107,0,-.04,0,0,-.032],3));let ie=o(K,ne,!1,!1);te.push(ie)}let O=new n(100,100,100);return{sun:l,blocks:N,doors:ma,update(R,K,ie){M.update?.(R),m.value.set(ie.x,-ie.z),a.position.copy(K.position),_e.value=R,B?.(R),E?.(R),te.forEach((oe,ee)=>{let Se=R*.18+ee*.086+.3,Y=19+ee*.47;oe.position.set(4+Et(Se)*Y,8.6+ee*.49+Et(Se*1.67+ee)*1.38,-41-dr(Se)*Y),oe.rotation.y=Ph*.5-Se,oe.rotation.z=.3*Et(Se+.87*ee);let le=oe.geometry.attributes.position;for(let ve=0;ve<12;ve++)le.setY(ve,Ji(le.getX(ve))*(.12+.77*Et(R*15+ee)*It(-.35,.65,Et(R*2.31+ee))));le.needsUpdate=!0}),(O.distanceToSquared(ie)>3||!l.visible)&&(O.copy(ie),l.position.copy(xa).multiplyScalar(39).add(ie),l.target.position.copy(ie))}}}var Uc=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],bn=[...ma.map(i=>[Uc[i.room],i.x+i.nx*1.45,i.d+i.nd*1.45,i]),["Piazza del pozzo",.26,-10.8,null,Math.PI,.05,[.1,-15.7]],["Il gioco della campana",-3.24,-10.65,null,-2.91,.222,[-5,-12.1],59],["Rosa e Agnese sui gradini",-5.9,-21.51,null,-3.015,.15,[-6.3,-23.25],53],["I preparativi della festa",6.73,-17.35,null,2.88,.01,[5.8,-22.3],56],["La passeggiata",0,-9.6,null,0,.09,[0,-6.76],49],["Silvia alla finestra",-1.96,3.04,null,-1.47,-.187,[-5.47,4.52],49],["Porta del borgo",0,8.8],["Il grano maturo",-21,24],["I covoni",-25,39],["La vigna",22,27],["L\u2019oliveto",23,46],["Bosco · Pessimismo storico",di(28),28],["La poetica",di(40),40],["La siepe",0,46.65]],Uh=bn.length-1,gp=8,xp=7,Nh=(i,e)=>Math.abs(i)<3.42&&e>=-9.92&&e<-1.98,Fh=(i,e)=>i>8.04&&i<10&&e<-18.38&&e>-21.52,Bh=(i,e)=>i<=10&&Math.hypot(i-7.5,e+20.4)<5.05,_p=(i,e)=>e>=49.8&&Math.abs(i)<7?"Oltre la siepe":e>43&&Math.abs(i)<7?"La siepe":e>12&&i<-10?e<34?"Il grano maturo":"I covoni":e>12&&i>10?e<36?"La vigna":"L\u2019oliveto":e>34?"L\u2019ermo colle":e>12?Math.abs(i-di(e))<2?"Il sentiero":"Il prato":Nh(i,e)?"La passeggiata":Fh(i,e)?"Rose e viole":Bh(i,e)?"I preparativi":Math.abs(i)>26||e<-31?"Ai margini del borgo":i>4&&e>0?"Gli orti":e<-9&&Math.abs(i)<10?"Piazza del pozzo":e<-8||Math.abs(i)>10?"Le vie del borgo":e>7?"Porta del borgo":"Il borgo",mp=i=>document.getElementById(i);function vp(i){let e=f=>f[6]||f.slice(1,3),t=mp("destinations"),n=mp("plan"),r=n.getContext("2d"),s=f=>215+f*5,o=f=>317-f*5,a=Math.PI*2,l=(f,m,_,g=12,h="#5e563d",w=!0)=>{r.fillStyle=h,r.textAlign="center",r.textBaseline="middle",r.font=(w?"italic ":"")+g+"px "+(w?"Poeta, Georgia":"Voce, sans-serif"),r.fillText(_,s(f),o(m))};function c(f,m,_,g,h,w=1){r.beginPath(),r.arc(s(f),o(m),_,0,a),g&&(r.fillStyle=g,r.fill()),h&&(r.strokeStyle=h,r.lineWidth=w,r.stroke())}function d(f,m,_,g,h){r.fillStyle=h,r.fillRect(s(f),o(m),5*_,-5*g)}function u(f,m,_=1){r.beginPath(),r.lineWidth=_,r.lineJoin=r.lineCap="round",r.strokeStyle=m;for(let[g,h]of f)r.lineTo(s(g),o(h));r.stroke()}function p(f,m,_,g=[]){r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,430,516);let h=r.createRadialGradient(222,224,26,222,224,416);h.addColorStop(0,"#fff2d5"),h.addColorStop(1,"#d9c6a0"),d(-43,-40,86,104,h),r.strokeStyle="#8f734e",r.lineWidth=.7;for(let A of[7,10])r.strokeRect(A,A,430-2*A,516-2*A);r.save(),r.beginPath(),r.rect(12,12,406,492),r.clip();for(let A=-38;A<71;A+=3){let y=[];for(let b=-41;b<43;b++)y.push([b,A+Math.sin(b*.116+.69*A)+1.77*Math.sin(b*.178+A*.1)]);u(y,"#875c2821",.8)}for(let A=0;A<24;A++)u([[-37+A,16],[-33+A,34]],"#bb8c4260",2),u([[12+A,13],[16+A,35]],"#65683775",1.35);for(let A=0;A<5;A++)for(let y=0;y<4;y++){let b=13+5.4*A,M=40+4.1*y+.66*Math.sin(A);c(b,M,5,"#86936196","#616f49a1",.6),c(b-.4,M+.43,2,"#87905f")}for(let[A,y]of[[-25,44],[-30,42],[-20,45],[-26,38]])c(A,y,7,"#b78748a0","#836126");let w=Array.from({length:49},(A,y)=>[di(y),y]);u(w,"#9d805d",8),u(w,"#f5e4be",6),u([[-4.9,50.7],[4.9,50.7]],"#57633b",6),d(-26,-31,52,43,"#e9d6b0");for(let[A,y,b,M]of ga)(y-A)*(M-b)<.4||(d(A+.24,b-.38,y-A,M-b,"#68462678"),d(A,b,y-A,M-b,"#b08463"),r.lineWidth=.65,r.strokeStyle="#754e37",r.strokeRect(s(A),o(M),5*(y-A),5*(M-b)));g.length&&(r.setLineDash([4,4]),u([[f,m],...g],"#984d2a",2),r.setLineDash([])),l(0,56,"Ermo colle",18),l(-23,51,"Campi",18),l(0,-34,"Recanati",22);for(let j of [-1,1])for(let q=0;q<7;q++)c(di(19+q*1.65)+j*(3.52+(q%2)*2.1),19+q*1.65,7+(q%3),"#728044a1","#4b6024a6",.75);for(let A=0;A<bn.length;A++){let[y,b]=e(bn[A]);c(y,b,10,(A>=5&&A<=9||A===1||A===15||A===16)?"#8d4426":"#362d20","#fff0ca",1.4),l(y,b-.06,A+1,11,"#fff0cf",!1)}r.translate(s(f),o(m)),r.rotate(_),r.beginPath(),r.moveTo(0,-14),r.lineTo(8,8),r.lineTo(0,5),r.lineTo(-8,8),r.closePath(),r.fillStyle="#b2391c",r.fill(),r.lineWidth=2,r.strokeStyle="#fff8dc",r.stroke(),r.restore()}for(let f=0;f<bn.length;f++){let m=document.createElement("button");m.innerHTML="<b>"+(f+1)+"</b>"+(f===1?"La cucina · Sensismo":bn[f][0])+"<span>\u2192</span>",(f>=5&&f<=9||f===1||f===15||f===16)&&(m.className="encounter"),m.onclick=()=>i(f),t.appendChild(m)}return n.onclick=f=>{let m=n.getBoundingClientRect(),_=(f.clientX-m.left)*430/m.width,g=(f.clientY-m.top)*516/m.height,h=bn.map(e).map(([A,y])=>Math.hypot(_-s(A),g-o(y))),w=Math.min(...h);w<17&&i(h.indexOf(w))},p}var Ex=[-39,39,-36,60],Mp=[-4,4,0,7],gs=.305;var _a=(i,e)=>Math.abs(i)<1.27&&e>=45.88&&e<47.54,{min:mo,max:xs,ceil:yp,floor:Oh,hypot:zh,abs:bp}=Math;function kh(i,e=Ex){let[t,n,r,s]=e;function o(b,M,N=gs){if(b<t+N||b>n-N||M<r+N||M>s-N)return!1;for(let B=0;B<i.length;B++){let E=i[B];if(b>E[0]-N&&b<E[1]+N&&M>E[2]-N&&M<E[3]+N)return!1}return!0}function a(b,M,N,B){let E=xs(1,yp(zh(N,B)/.11));for(let x=0;x<E;x++){let P=b+N/E,F=M+B/E;if(o(P,F)){b=P,M=F;continue}o(P,M)&&(b=P),o(b,F)&&(M=F)}return[b,M]}function l(b,M,N,B,E=gs+.032){if(!o(N,B,E))return!1;let x=N-b,P=B-M;for(let F=0;F<i.length;F++){let W=i[F];if(xs(b,N)<W[0]-E||mo(b,N)>W[1]+E||xs(M,B)<W[2]-E||mo(M,B)>W[3]+E)continue;let k=0,X=1;if(x){let D=(W[0]-E-b)/x,re=(W[1]+E-b)/x;k=xs(k,mo(D,re)),X=mo(X,xs(D,re))}if(P){let D=(W[2]-E-M)/P,re=(W[3]+E-M)/P;k=xs(k,mo(D,re)),X=mo(X,xs(D,re))}if(k<X)return!1}return!0}let c,d,u,p,f,m,_=.35,g=b=>t+b%f*_,h=b=>r+Oh(b/f)*_;function w(){f=Oh((n-t)/_)+1,m=Oh((s-r)/_)+1,c=new Uint8Array(f*m),d=new Uint16Array(f*m),u=new Int32Array(f*m),p=new Int32Array(f*m);for(let b=0;b<c.length;b++)c[b]=o(g(b),h(b),gs+.099)?1:0}function A(b,M,N,B){if(!o(N,B))return[];if(l(b,M,N,B,gs))return[[N,B]];c||w();let E=100,x=-1,P=Math.round((b-t)/_),F=Math.round((M-r)/_);for(let pe=-4;pe<=4;pe++)for(let me=-4;me<=4;me++){let Te=P+pe+(F+me)*f;if(!c[Te])continue;let se=zh(g(Te)-b,h(Te)-M);se<E&&l(b,M,g(Te),h(Te),gs)&&(x=Te,E=se)}if(x<0)return[];d.fill(0),d[x]=1,u[x]=-1,p[0]=x;let W=0,k=1,X=-1,D=[1,-1,f,-f,1+f,1-f,-1+f,-1-f];for(;W<k;){let pe=p[W++];if(bp(g(pe)-N)<.6&&bp(h(pe)-B)<.6&&l(g(pe),h(pe),N,B)){X=pe;break}for(let me=0;me<D.length;me++){let Te=pe+D[me];!c[Te]||d[Te]||me>=4&&(!c[pe+(me<6?1:-1)]||!c[pe+(me%2===0?f:-f)])||(d[Te]=d[pe]+1,u[Te]=pe,p[k++]=Te)}}if(X<0)return[];let re=[[N,B]];for(let pe=X;pe!==-1;pe=u[pe])re.push([g(pe),h(pe)]);let j=[];for(let pe=re.length-1;pe>=0;){let me=0;for(;me<pe&&!l(b,M,...re[me],j.length?gs+.078:gs);)me++;j.push(re[me]),[b,M]=re[me],pe=me-1}return j}function y(b,M,N,B){let E=zh(N,B),x=yp(E/.085);for(let P=1;P<=x;P++)if(!o(b+N*P/x,M+B*P/x,.14))return(P-1)/x;return 1}return{free:o,slide:a,route:A,cameraReach:y,blocks:i,pointClear:(b,M,N,B)=>l(b,M,N,B,.035)}}var{abs:wi,PI:Or,max:Nc,min:Sp,sin:Pt,cos:Tn,pow:Cx,sqrt:Vh,exp:Rx,asin:Ix}=Math,Fc=Or*2,Ut=(i,e)=>Rx(-(i*i)/(e*e)),mn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},nn=(i,e=1)=>new ke(i).multiplyScalar(e),go=[[-103,1,71,72,70,0],[-100,16,69,81,56,0],[-96,26,58,87,32,0],[-89,35,47,91,5,0],[-80,43,34,91,-19,0],[-72,50,24,88,-35,0],[-65,54,18,89,-47,0],[-59,57,15,90,-57,0],[-55,59,12,91,-62,0],[-51,61,11,91,-66,0],[-46,62,10,90,-70,0],[-41,64,9,88,-74,0],[-35,65,8,86,-79,0],[-31,66,8,84,-84,3],[-27,67,7,84,-87,14],[-23,68,6,84,-90,20],[-19,69,5,83,-91,20],[-13,70,5,83,-93,15],[-8,70.5,4,82,-93,13],[-4,70,4,82,-94,12],[0,69,4,82,-94,11],[4,68,3,82,-94,10],[9,67,3,83,-95,8],[14,67,3,85,-96,5],[20,67,3,87,-97,3],[26,68,3,88,-97,1],[36,69,3,88,-97,0],[47,70,3,87,-96,0],[59,70,2,83,-93,0],[71,68,1,78,-88,0],[82,64,0,71,-80,0],[92,57,-1,62,-71,0],[101,48,-2,49,-58,0],[108,37,-3,36,-47,0],[113,24,-4,23,-32,0],[116,12,-4,9,-18,0],[117,.1,-4,-4,-4,0]];function wp(i){let e=0;for(;e<go.length-2&&go[e+1][0]<i;)e++;let t=go[e],n=go[e+1],r=(i-t[0])/(n[0]-t[0]);return t.map((s,o)=>s+r*(n[o]-s))}function Px(){let i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(d,u,p,f=!1){let m=i.length/3;for(let _=0;_<=u;_++)for(let g=0;g<=d;g++){let[h,w,A,y,b=0,M=0,N,B,E]=p(g/d,_/u,g,_);i.push(.001*h,.001*w,.001*A),t.push(b||.024,M||.016),e.push(y.r,y.g,y.b);for(let[x,P]of[[r,N],[s,B],[o,E]])P?x.push(.001*P[0],.001*P[1],.001*P[2]):x.push(0,0,0);if(g<d&&_<u){let x=m+_*(d+1)+g,P=x+1,F=x+d+1,W=F+1;f?n.push(x,F,P,P,F,W):n.push(x,P,F,P,W,F)}}}function l(d,u,p,f,m,_,g,h=10,w=7,A=0,y=0,b=!1){a(h,w,(M,N)=>{let B=Fc*(M-.5),E=Or*(N-.5),x=f*Tn(E)*Pt(B),P=m*Pt(E),F=_*Tn(E)*Tn(B),W=P*Tn(A)+x*Pt(A),k=x*Tn(A)-P*Pt(A);return[d+k*Tn(y)+F*Pt(y),u+W,p+F*Tn(y)-k*Pt(y),nn(g,.72+.26*N+.04*Pt(B*5)),b?.1+.72*M:0,b?.075+.37*N:0]})}function c(d){let u=new nt,p=(_,g=3)=>new We(_,g);u.setAttribute("position",p(i)),u.setAttribute("color",p(e)),u.setAttribute("uv",p(t,2)),u.setIndex(n),u.computeVertexNormals(),u.morphAttributes.position=[p(r),p(s),p(o)],u.morphTargetsRelative=!0;let f=new xt({vertexColors:!0,map:d,side:ut});f.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=outgoingLight*.71+diffuseColor.rgb*vec3(.29,.26,.24);
#include <opaque_fragment>`)};let m=new et(u,f);return m.castShadow=m.receiveShadow=!0,m}return{grid:a,ball:l,finish:c}}function Lx(i,e,t,n,r,s,o){if(typeof document>"u")return null;let a=document.createElement("canvas"),l=a.getContext("2d");a.width=384,a.height=768,l.fillStyle="white",l.fillRect(0,0,a.width,a.height),l.save(),l.beginPath(),l.rect(0,0,384,384),l.clip(),l.translate(192,190.5),l.scale(2.1,-1.5);function c(_,g,h,w,A,y=1,b=0){l.save(),l.translate(_,g),l.rotate(b),l.scale(h,w);let M=l.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,A),M.addColorStop(1,A+"00"),l.fillStyle=M,l.globalAlpha=y,l.fillRect(-1,-1,2,2),l.restore()}function d(_,g,h,w,A,y,b,M,N){l.beginPath(),l.moveTo(_,g),l.quadraticCurveTo(h,w,A,y),l.lineWidth=b,l.globalAlpha=N,l.strokeStyle=M,l.stroke(),l.globalAlpha=1}l.lineCap="round";let u="#602d24",p="#7a463a",f=r&&i%2===1;for(let _ of[-1,1]){l.save(),l.scale(_,1),c(67,-28,18,57,"#a46045",.19),c(12,-10,7,28,u,.35,.29),c(s,-1,30,26,u,.37),c(s,-9,24,7,"#723d4a",t?.45:.31,.08),c(s,7.8,24,7,p,.45),c(44,-24,24,20,"#ef4e53",n?.48:.31),c(49,-51,20,19,u,t?.24:.12),c(s-14,0,4,4,"#984637",.65),d(s-14,3,s-3,16,s+17,5,.9,u,.44),d(s-9,-6,s+4,-13,s+15,-3,.74,u,.26);let g=(t?19:r?13:17)+2*_*Pt(i);for(let h=0;h<68;h++){let w=e(),A=g+4.4*Pt(Or*w)-3*w*w+e()*(r?6:t?3:4);d(s-18+37*w,A-1,s-16+38*w,A+2,s-14+38*w,A+3-w*7,r?1.27:.98,o,t?.34:.56)}c(s,18,24,6,o,.32),d(4,-30,10,-23,14,-29,1.8,u,.79),c(10,-27,6.8,3.8,"#35161b",.98,.14),c(14,-28,5,4,u,.67),d(16,-30,22,-23,14,-18,.9,u,.58),d(18,-29,27,-37,29,-56,t?1.75:1,u,t?.44:.18),c(22,-51,6,6,u,.38),d(2,-32,5,-37,4,-43,.9,u,.23),f&&c(23,-72,46,36,"#654734",.24);for(let h=0;h<32;h++)c(15+e()*39,-31+e()*18,.53+e(),1.1,"#853b29",.15+e()*.37);if(t){c(27,-43,6,22,"#774838",.36,.45),c(19,-61,18,13,u,.19);for(let h=0;h<4;h++)d(s+11,1-h*1.7,s+18,2-h*3.1,s+25,6-h*5.7,.76,u,.51);for(let h=0;h<3;h++)d(s-11,-8-h*2.7,s+3,-16-h*3,s+18,-8-h*1.8,.74,u,.35);for(let h=0;h<5;h++)d(4+h*4,-47,3+h*4,-43,3+h*4,-40,.69,u,.34);d(23,-50,21,-56,24,-63,1.14,u,.35);for(let h=0;h<25;h++)c(35+e()*29,-41+e()*77,1.1+e(),1.1+e()*1.5,"#803519",.35)}l.restore()}for(let _=0;_<(t?5:r?2:0);_++)d(-40,31+5*_,-1,34+5*_+2*Pt(_),39,33+5*_,.8,u,t?.33:.15);c(0,-29,20,6,"#7f4331",.53),c(0,-37,3,9,"#86443e",.27),c(0,-19,9,10,"#ee6d59",.32),c(0,-63,20,6,u,.34),c(0,-51,28,12,"#b52e37",.27),c(0,-91,52,10,u,.34);for(let _=0;_<1650;_++){let g=e()*130-65,h=e()*152-90;l.fillStyle=f&&h<-47&&wi(h+52)>7*Nc(0,1-wi(g*.045))?"#39292634":"#80442316",l.fillRect(g,h,.23+e()*.55,.6)}l.restore(),l.beginPath(),l.rect(0,384,384,384),l.clip(),l.fillStyle="#dededf",l.fillRect(0,384,384,384);for(let _=0;_<870;_++){let g=e()*395-4,h=390+e()*53,w=2+5*e(),A=e()*4;l.strokeStyle=["#ffffff6c","#1d121430","#361d144d","#2d1f2325","#ffffff8e"][_%5],l.lineWidth=.25+e()*1.5,l.beginPath();for(let y=0;y<11;y++)l.lineTo(g+w*Pt(.84*y+A)+14*Pt(.02*g+1.6+y*.4),h-75+40*y);l.stroke()}l.fillStyle="white",l.fillRect(0,740,26,28);let m=new yn(a);return m.colorSpace=Gt,m.anisotropy=1,m}function Tp(i={},e=!1){let t=i.kind||"silvia",n=i.id||4,r=t==="elder",s=t==="man",o=t==="boy",a=t==="girl",l=o||a,c=!o&&!s,d=n*2153+39,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=nn(i.skin??(r?14461833:s?13011562:15448729)),f=nn(i.hair??(r?n===5?11972263:9011059:l&&n===2?9197355:n===8?7488289:n===1?6964780:n===7?6175267:4532768)),m=l?28.7+n*.43:r?n===5?30.6:28.2:29+u()*2,_=(s?1.064:l?1.061:r&&n===5?1.03:.999)+.066*(u()-.5),g=s?n===7?.98:1.12:r?n===5?.96:1.13:l?.61+.075*(n-1):.84+u()*.13,h=l?n===1?.96:.92:r?n===5?1:.92:s?1.04:.979,w=-51+(l?6:r?n===5?1:-1:s?-2:1),A=(l?20:s?24:r&&n===5?23:21)+u(),{grid:y,ball:b,finish:M}=Px();function N(J,G,H=!1){let[ae,ce,te,ne,O,R]=G,K=Tn(J),ie=Pt(J),oe=wi(J),Se=_*ce*(1+(h-1)*mn(-20,-76,ae))*ie,Y=wi(Se),le=K>0?te+(ne-te)*Cx(K,.81):te+(te-O)*K;if(le-=(l?7:4)*mn(-56,-90,ae),K>0&&!H){let ve=Ut(ae+23,9);le+=mn(0,.41,K)*((R+1.9*ve)*g*Ut(Y,8.2+ve*2.7)+Ut(Y-12.5,5.9)*Ut(ae+23,6)*6.8*g-8.13*Ut(Y-m,17)*Ut(ae,13)+3.6*Ut(Y-m,12)*Ut(ae,5.4)+(s?6:3.3)*Ut(Y-m,22)*Ut(ae-19,10)+5.9*Ut(Y-44,18)*Ut(ae,16)+8.1*Ut(Y-39,22)*Ut(ae+20,17)-4.8*Ut(Y-38,17)*Ut(ae+49,22)+(l?7:r?n===5?1:-5:1)*Ut(Y-39,26)*Ut(ae+42,30)-2.7*Ut(Y-24,6.6)*Ut(ae-w,10)+2.6*Ut(Y-44,23)*Ut(ae+70,17)+3.7*Ut(Y-43,17)*Ut(ae-46,22)-2*Ut(Y-(15-.29*(ae+27)),4.6)*Ut(ae+48,20))}return[Se,ae,le]}function B(J,G){let H=wp(G);return N(Ix(Nc(-.999,Sp(.999,J/(H[1]*_*(1+(h-1)*mn(-20,-76,G)))))),H)[2]}let E=e?6:7,x=e?12:14,P=J=>{let G=wi(J);return Math.sign(J)*(G<=x?G*.99/x:.99+(Or-.99)*(G-x)/E)};y((x+E)*2,go.length-1,(J,G,H,ae)=>{let ce=P(H-x-E),[te,ne,O]=N(ce,go[ae]),R=.99-.35*mn(.96,1.9,wi(ce))-.12*mn(-76,-103,ne),K=mn(-44,-72,ne),ie=[te,ne,O,nn(p,R)];return ie.push((192+te*2.1)/384,wi(ce)>1.65?.99:1-(190.5-ne*1.5)/768,null,[0,-K*7,-K*4],[0,2.4*Ut(wi(te)-32,20)*Ut(ne+33,13),0]),ie});let F=nn(r?11891303:s?11625811:13591640).lerp(p,.15);y(14,8,(J,G,H,ae)=>{let ce=2*J-1,te=1-ce*ce,ne=Vh(Nc(0,te)),O=wi(ce),R=Ut(O-.25,.2),K=ce*A,ie=r?4:l?5:6,oe=w+1.7*ce*ce+1.24*Ut(ce,.22),ee=[-ie*1.34,-ie*.78,-1.55,-1.11,-.15,-.11,.84,ie*.72+R*2,ie*.85+R*2],Se=[1.54,3.54,3.24,2.5,2.53,2.63,3.25,4.2,1.56],le=[nn(F,.86),nn(F,1.12),nn(F,.74),nn(3610393),nn(3150356),nn(15851455,.71),nn(F,.63),nn(F,.88),nn(F,.91)][ae].lerp(p,.45*mn(.66,1,O)),ve=oe+ee[ae]*ne,de=B(K,ve)+1.2+Se[ae]*ne,z=[-13,-13,-13,-13,-2.31,.84,1.2,1,.62][ae]*ne,S=5.8*O*O+(l?1.2:1);return[K,ve,de,le,0,0,null,[-K*(t==="silvia"?.22:.1),z,ae<4?-1.35*ne:0],[K*.084,S,-1.2*O]]});let W=nn([5059360,6832177,7694152,4478802,3814448][n%5]);for(let J of[-1,1]){let G=l?14.1:14.8,H=r?n===5?4.68:4.15:l?6.2:s?5.26:5.85;y(18,7,(ae,ce,te,ne)=>{let O=2*ae-1,R=Math.max(0,1-O*O)**.72,K=O*G,ie=J*(m+K),oe=-H*.76*R+.77*O,ee=H*R+.77*O,Y=[oe-1.6*R,oe-.36*R,oe,oe+(ee-oe)*.25,oe+(ee-oe)*.59,ee,ee+1.36*R,ee+3.86*R][ne],le=B(ie,Y)+1.29+R*[.68,1.86,2.5,3.38,3.5,3.25,3,1][ne],ve=Vh((K+1)**2+Y*Y),de=nn(14337713).lerp(W,1-mn(5.6,6.83,ve));de.lerp(nn(2102290),1-mn(2.9,4.32,ve)),(ne===0||ne===7)&&(de=nn(p,.87)),ne===1&&(de=nn(p,.55)),(ne===5||ne===6)&&(de=nn(3152915,.64)),ne===4&&wi(K*J+2)<.83&&(de=nn(13621200,.58));let z=ne>5?Y-ee:0,S=oe+z;return[ie,Y,le,de,0,0,[0,ne?S-Y:0,ne===7?2.54:-.56*R]]},J<0),b(J*_*69,-5,-3,10,26+(r?4:0),16,p,10,8,-.16*J,.14*J),b(J*_*76,-5,2,4,15,9,nn(p,.63),7,5),b(J*_*78,-9,6,3,7,5,nn(p,.43),6,4),b(J*_*77,-12,10,3.8,5.6,4,p,6,4),b(J*_*75,-17,8,4,7,5,p,6,5),c&&!l&&b(J*_*75,-30,6,2.25,3.6,2.75,14134889,6,5)}let k=r?8:o?17:s?14:13,X=r?.1:o?.53:s?-.39:a?-.02:t==="silvia"?-.1:.31;function D(J){let G=wi(J);return(r?n===5?63:75:o?n===1?52:61:s?66:62)-3*Ut(J-X,.14)-19*mn(.42,.98,G)-20*mn(.8,1.3,G)-78*mn(1.47,2.04,G)-8*Ut(G-1.07,.15)+2.7*Pt(J*7+n)+2.3*Tn(J*13)}function re(J,G){let H=117+(D(J)-117)*Tn(Or*.5*G),[ae,,ce]=N(J,wp(H),!0),te=J*18+1.6*Pt(J*4+G*5+n)+G*(o?12:5),ne=.71+.13*Tn(te)+.08*Pt(te*2.7),O=k*(1-.5*Ut(J-X,.055))*(1+.19*Pt(te)+.08*Pt(4*te))*mn(1,.77,G)+k*mn(.77,1,G),R=.42+.59*mn(0,.14,G),K=Tn(G*Or*.5),ie=O*R*K;return[ae+Pt(J)*ie,H+O*R*Pt(G*Or*.5)-6*G**10,ce+ie*Tn(J),nn(f,ne*(.8+.49*G)),.09+.84*(J/Fc+.5),.05+.43*G]}y(e?32:44,e?9:11,(J,G)=>re(Fc*(J-.5),G));function j(J,G){y(e?5:6,J,(ae,ce)=>{let[te,ne,O,R,K,ie]=G(ce),oe=ae*Fc;return[te+Pt(oe)*R,ne,O+Tn(oe)*K,nn(f,(ie||1)*(.76+.18*Pt(3*oe+ce*8)+.22*ce)),.1+.72*ae,.075+.37*ce]})}for(let J of[-1,1]){let G=s?18:r?0:o?4:t==="silvia"?24:10;t==="silvia"&&j(17,H=>[J*(70+5*Pt(14*H)+4*Tn(19*H)-12*H**5),-31+87*H,31+5*Tn(14*H)+8*H,1.8+3*H,2+2*H,1.38]),j(9,H=>[J*(70*_+2+6*Pt(3*H)-19*H**5),6-G+H*(66+G),25+(o?3:7)*Pt(8*H+n+J)+6*H,(2+8*H+1.6*Pt(H*Or*6))*mn(1,.74,H),(3+H*14)*mn(1,.74,H),1]),r||j(8,H=>[J*(62*_+6*Pt(3*H)-14*H**4),23-G+H*69,42+7*Tn(H*5+J)-4*H,(1.2+H*10)*mn(1,.74,H),(1.5+H*11)*mn(1,.74,H),1.21])}if(c)if(a)for(let J of[-1,1]){for(let G of[-1,1])j(12,H=>[J*(52+17*H+G*6*Pt(H*16)),-85+116*H,-44-12*Pt(2.6*H)+G*3*Tn(16*H),7+3*H,7+2*H,.93]);b(55*J,-70,-46,14,5,14,i.accent??9780269,8,4)}else{let J=r?12:t==="silvia"?35:57;b(0,J,-90,49,39,39,f,14,9,0,0,!0);for(let G=0;G<3;G++)b(0,J-19+G*17,-91,40+11*Pt(G*1.4),16,39,f,8,5,.31*Pt(G*.73),0,!0)}else for(let J=0;J<6;J++){let G=-.98+J*.37,H=G<X?1:-1,ae=o?7+10*u():3+5*u(),ce=.9+u()*.5;j(8,te=>{let ne=G+H*(.25*te+.12*Pt(6.2*te+n)),[O,R,K]=re(ne,.04+te*.49),ie=12*Vh(4*te*(1-te)),oe=4+3*Pt(6*te+n+J);return[O-oe*Pt(ne),R-ae*(1-te),K-oe*Tn(ne),ie*1.45,ie,ce]})}let pe=M(Lx(n,u,r,l,s,m,r?"#594638":"#2e170e"));pe.position.set(0,.109,.016),l&&(pe.scale.y=n===1?.944:.967),r&&n===5&&(pe.scale.y=.975);let me=new Rt;me.add(pe);let Te=pe.morphTargetInfluences,se=3.82+n%5*.49,ge=J=>Nc(0,Sp(1,J));function _e(J,G={}){let H=(J+.369*n)%se;Te[0]=ge(G.blink??mn(.104,.025,wi(H-.26))),Te[1]=ge(G.talk||0),Te[2]=ge(G.smile??(l?.55:r?.24:.2))}return _e(0),{root:me,pose:_e}}var{sin:at,cos:pt,min:Oc,max:Ki,PI:ji,sqrt:Dx,abs:ya,pow:Bc}=Math,pr=2*ji,va=[-1,1],xo=(i,e=0,t=1)=>Ki(e,Oc(i,t)),mr=i=>{let e=xo(i);return(3-2*e)*e*e},Ln=(i,e,t)=>i+(e-i)*t,_s=(...i)=>new xe(...i),oi=i=>new ke(i),$i;function Ux(){if($i)return $i;let i=128,e=new Uint8Array(4*i*i),t=942;for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=4*(n*i+r),a=227+((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5)*36+11*pt(r*ji*.5)*pt(n*ji*.5)+5*at((r+3*n)*pr/i)+4*pt(8*(r-2*n)*pr/i);e[s]=e[s+1]=e[s+2]=xo(a,115,255),e[s+3]=255}return $i=new lr(e,i,i,Jn),$i.wrapS=$i.wrapT=un,$i.magFilter=qn,$i.minFilter=Yi,$i.generateMipmaps=!0,$i.needsUpdate=!0,$i}function Nx(){let i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[],l=[];function c(_,g,h,w,A){let y=a.length,b=new Rr;return a.push(b),l.push(_s(g,h,w)),b.position.copy(l[y]),b.name=A,_!==null&&(b.position.sub(l[_]),a[_].add(b)),y}function d(_,g,h,w,A,y=!1,b=1,M=1){let N=i.length/3,B=typeof g=="function"?null:oi(g);for(let E=0;E<=w;E++){let x=E/w;for(let P=0;P<=h;P++){let F=P/h,W=i.length/3,[k,X,D,re=1]=A(F,x,P,E),j=B||oi(g(F,x,P,E));if(i.push(k,X,D),t.push(b*F,M*x),e.push(j.r*re,j.g*re,j.b*re),typeof _=="function"){let[pe,me,Te]=_(k,X,D,F,x);r.push(pe,me,0,0),s.push(1-Te,Te,0,0)}else r.push(_,0,0,0),s.push(1,0,0,0);P&&E&&n.push(W-h-2,W-h-1,W,W-h-2,W,W-1)}y&&o.push(N+E*(h+1),N+E*(h+1)+h)}}function u(_,g,h,w,A,y,b,M,N=1,B=10,E=6,x=0){d(_,g,B,E,(P,F)=>{let W=pr*P,k=(F-.5)*ji,X=y*at(W)*pt(k),D=b*at(k);return[h+X*pt(x)-D*at(x),w+D*pt(x)+X*at(x),A+M*pt(W)*pt(k),N*(.863+.15*F)]},!0)}function p(_,g,h,w,A,y=1){d(_,g,w,h.length-1,(b,M,N,B)=>{let[E,x,P,F=0,W=0]=h[B],k=b*pr;return A?A(k,E,x,P,W,F,M,B):[W+x*at(k),E,F+P*pt(k)]},!0,y,y)}function f(_,g,h,w,A=1,y=5){let b=h.map(N=>_s(...N)),M=[];for(let N=0;N<b.length;N++){let B=b[Oc(b.length-1,N+1)].clone().sub(b[Ki(0,N-1)]).normalize(),E=(N?M[N-1][1].clone():ya(B.z)<.86?_s(0,0,1):_s(0,1,0)).cross(B).normalize();M.push([E,B.clone().cross(E)])}d(_,g,y,b.length-1,(N,B,E,x)=>{let P=w*at(pr*N),F=w*pt(pr*N),[W,k]=M[x],X=b[x];return[X.x+P*W.x+F*k.x,X.y+P*W.y+F*k.y,X.z+P*W.z+F*k.z,A*(.8+.2*pt(pr*N))]},!0)}function m(){let _=new nt;_.setIndex(n);for(let[A,y,b]of[["position",i,3],["uv",t,2],["color",e,3],["skinWeight",s,4]])_.setAttribute(A,new We(y,b));_.setAttribute("skinIndex",new ar(r,4)),_.computeVertexNormals();let g=_.getAttribute("normal");for(let A=0;A<o.length;A+=2){let y=o[A],b=o[A+1],M=_s().fromBufferAttribute(g,y).add(_s().fromBufferAttribute(g,b)).normalize();g.setXYZ(y,M.x,M.y,M.z),g.setXYZ(b,M.x,M.y,M.z)}let h=new xt({vertexColors:!0,map:Ux(),side:ut}),w=new qo(_,h);return w.add(a[0]),w.bind(new es(a)),w.castShadow=!0,w.receiveShadow=!0,w.boundingSphere=new ri(_s(0,.84,0),1.53),w}return{bones:a,bone:c,ball:u,loft:p,sheet:d,cord:f,mesh:m}}function Fx(i,e,t,n,r,s,o,a,l,c){let{loft:d,ball:u,cord:p}=i,f=a?8:12;d(e,n,[[-.093,.011,.029],[-.086,.017,.036],[-.067,.021,.039],[-.036,.022,.031],[-.016,.021,.026],[.014,.025,.031]].map(([m,_,g])=>[s+m,_*l,g*l,o,r]),f,(m,_,g,h,w,A,y)=>[w+g*at(m),_,A+h*pt(m),.77+.2*at(m)*t+.1*at(y*ji)]);for(let m=0;m<4;m++){let _=s-.075-m*.003,g=[.057,.069,.073,.064][m],h=(m?.0085:.0075)*l,w=o+(-.027+m*.0178)*l;if(c){let A=m>0?.006:.002;p(e,n,[[r,s-.075,w],[r,s-.093-A,w],[r-t*.015,s-.106-A,w],[r-t*.037,s-.099-A,w],[r-t*.047,s-.076-A,w],[r-t*.04,s-.062,w]],h*1.12,1,f),u(e,n,r-t*.04,s-.062,w,h,h,h,1,f,4)}else d(e,n,[[-1,.1,-.027],[-.94,.76,-.022],[-.73,.88,-.012],[-.43,1.055,-.004],[0,1.08,.002]].map(([A,y,b])=>[_+A*g,h*y,h*y,w+A*.003,r+b*t]),a?5:7,(A,y,b,M,N,B,E)=>[N+b*at(A),y,B+M*pt(A),.87+.16*t*at(A)+.11*at(E*ji)]);a||(u(e,n,r+t*.014,_-.006,w,.005,.008,.008,1.08,7,3),p(e,n,[[r+t*.021,s-.039,o+.55*(w-o)],[r+t*.018,s-.067,w],[r+t*.015,_,w]],.00135,.96,4))}c?p(e,n,[[r,s-.03,o+.021],[r-t*.018,s-.038,o+.039],[r-t*.044,s-.05,o+.036],[r-t*.052,s-.075,o+.022]],.013,1,f):d(e,n,[[-.106,.003,.04,-.026],[-.098,.009,.043,-.021],[-.076,.012,.042,-.011],[-.06,.013,.034,-.006],[-.05,.014,.026,-.003],[-.032,.008,.013,0]].map(([m,_,g,h])=>[s+m,_,_,o+g*l,r+h*t]),f)}function Bx(i,e,t,n,r,s,o){let{loft:a,cord:l}=i,c=o?12:18,d=(u,p,f,m,_,g,h)=>[_+f*at(u)*(1+.17*pt(u)),p+.006*Ki(0,pt(u))**4*Oc(1,f*50),g+m*Math.sign(pt(u))*Bc(ya(pt(u)),.85),.6+.47*h];if(a(e,2301471,[[0,0,0,r+.054,t],[0,.039,.127,r+.054,t],[.012,.045,.138,r+.058,t],[.025,.046,.138,r+.057,t]],c,d),a(e,s,[[.019,.046,.135,r+.056,t],[.047,.046,.123,r+.057,t],[.059,.043,.114,r+.048,t],[.084,.038,.073,r+.015,t],[.102,.035,.044,r,t],[.125,.029,.037,r,t]],c,d),!o)for(let u=0;u<4;u++){let p=.067+.009*u,f=r+.14-.02*u;l(e,4995368,[[t-.026,p-.004,f-.011],[t,p,f],[t+.026,p+.004,f-.013]],.0022,1.2,5)}}var Ap={boy:[7557432,4733489,12163178],girl:[10175795,6124421,13481873],elder:[4603196,4999491,9864314],woman:[3367788,9584435,15192743],silvia:[4283502,7617589,14136962],man:[5265730,5785144,12092489]};function Gh(i,e,t,n){return(r,s)=>[i,e,mr(.5+(t-s)/n)]}function zr(i={},e=!1){let t=i.kind||"man",n=i.id||1,r=t==="boy",s=t==="girl",o=r||s,a=t==="elder",l=t==="silvia",c=!(r||t==="man"),d=Ap[t]||Ap.man,u=i.coat??d[0],p=i.skirt??d[1],f=i.accent??d[2],m=i.skin??[14131587,13801844,14856079,13471847,15777184,12880232,13999479,13669744,15251608][n%9],_=a?14732975:16773335,g=o?5454381:3549990,h=11372103,w={kind:t,id:n,boy:r,girl:s,f:c,elder:a,silvia:l,child:o,coat:u,skirt:p,accent:f,skin:m,white:_,leather:g,bronze:h,lite:e},A=new Rt;A.name="Borgo \xB7 "+t+" "+n;let y=(i.height??(o?1.2:1.7))/1.7;A.scale.setScalar(y);let b=Nx(),{bone:M,bones:N,loft:B,ball:E,cord:x,sheet:P}=b,F=.867,W=.08,k=.476,X=o?1.3465:1.3685,D=c?.176:.184,re=X-.289,j=re-.255,pe=M(null,0,F,0,"Anca"),me=M(pe,0,F,0,"Busto"),Te=o?1.279:a?1.163:1.101,se=1.7-.238*Te,ge=M(me,0,se,.029,"Collo"),_e=Tp({...i,skin:m},e);_e.root.scale.multiplyScalar(Te),N[ge].add(_e.root);let J=[],G=.46/y+.084;for(let te of va){let ne=te*D,O=te*.077,R=te>0?"L":"R",K=M(pe,O,F,0,"Coscia "+R),ie=M(K,O,k,0,"Gamba "+R),oe=M(ie,O,W,0,"Piede "+R),ee=M(me,ne,X,.009,"Braccio "+R),Se=M(ee,ne,re,.009,"Avambraccio "+R),Y=M(Se,ne,j,.009,"Polso "+R),le=new Rt;le.position.set(-te*.008,-.069,.003),N[Y].add(le),J.push({s:te,side:R,thigh:K,shin:ie,foot:oe,arm:ee,forearm:Se,wrist:Y,palm:le}),Fx(b,Y,te,m,ne,j,.009,e,c?.916:1.04,i["grip"+R]),Bx(b,oe,O,W,0,g,e);let ve=Gh(K,ie,k,.132),de=o||c;de&&B(ie,o?16377028:12759967,[[.088,.03,.032],[.156,.027,.037],[.22,.033,.042],[.305,.047,.05],[.361,.042,.044],[.458,.038,.045]].map(([T,U,I])=>[T,U,I,-.005,O]),e?8:12),(!c||s)&&B(ve,c?15193783:p,[...de?[[.357,.049,.048],[.37,.05,.052],[.384,.049,.051],[.4,.07,.07],[.42,.064,.071]]:[[.073,.052,.061],[.101,.054,.064],[.13,.052,.059],[.175,.057,.063],[.238,.057,.068],[.32,.058,.066],[.422,.057,.062]],[.46,.06,.062],[.495,.056,.069],[.524,.06,.064],[.56,.061,.071],[.635,.069,.076],[.74,.073,.085],[.811,.076,.085],[.876,.079,.094],[.909,.072,.088]].map(([T,U,I])=>[T,U,I,0,O]),e?11:16,(T,U,I,V,$,Z,ue)=>{let be=.0029*at(6*T+23*U)+.0022*at(4*T-94*U)-.0012*pt(3*T+146*U);return[$+at(T)*(I+be),U+.004*pt(2*T),Z+pt(T)*(V+be),.92+be*43-.22*Ki(0,-te*at(T))]},2.3),r&&E(ie,h,O+te*.05,.37,0,.0056,.01,.01,1.15,7,4);let S=Gh(ee,Se,re,.134),q=e?12:19,C=c&&!a||r||n===7?_:u,v=[[j+.033,.042,.042],[j+.048,.044,.05],[j+.053,.049,.053],[j+.082,.051,.056],[j+.15,.05,.057],[re-.05,.054,.059],[re-.03,.055,.054],[re-.012,.053,.059],[re+.01,.06,.062],[re+.041,.055,.058],[X-.154,.059,.069],[X-.096,c?.068:.061,.073],[X-.052,c?.079:.069,.079],[X-.016,.073,.076],[X+.011,.062,.069],[X+.022,.049,.047],[X+.028,.022,.021],[X+.029,.001,.001]];B(S,C,v.map(([T,U,I])=>[T,U,I,.009,ne]),q,(T,U,I,V,$,Z,ue)=>{let be=(at(9*T+28*U)*.002+pt(4*T-25*U)*.0019+.002*at(94*U+4*at(3*T)))*mr((X+.05-U)/.04);return[$+at(T)*(I+be),U-.004*pt(3*T),Z+pt(T)*(V+be),.91-.33*Ki(-te*at(T),0)+be*42]},2),B(Se,_,[[j-.011,.021,.022,.009,ne],[j-.012,.034,.039,.009,ne],[j-.007,.038,.043,.009,ne],[j+.042,.049,.054,.009,ne]],q),c&&!a&&B(Se,f,[[j+.012,.042,.045,.009,ne],[j+.044,.055,.059,.009,ne]],q);for(let T=0;T<2;T++)E(Se,h,ne+te*.044,j+.018+T*.016,.007,.004,.0065,.006,1.1,6,4)}Ox(b,w,{body:me,neck:ge,pelvis:pe,A:X,X:D,H:F,neckY:se,limbs:J,seatedHip:G});let H=b.mesh();A.add(H);let ae=Math.asin(xo((G-k)/(F-k),-.96,.96))-ji/2;function ce(te,ne={}){let O=xo(ne.sit??0),R=at(te*1.82+n*.41);N[pe].position.y=Ln(F,G,O)+(ne.hip??0)/y,N[me].rotation.set((ne.lean??0)+.004*R,ne.twist??0,ne.sway??0,"YXZ"),N[me].scale.y=1+.0028*R,N[ge].rotation.set((ne.pitch??0)-.002*R,ne.yaw??0,ne.tilt??0,"YXZ");for(let{s:K,side:ie,thigh:oe,shin:ee,foot:Se,arm:Y,forearm:le,wrist:ve}of J){let de=ne["leg"+ie],z=ne["arm"+ie];N[oe].rotation.set((de?.[0]??0)+ae*O,de?.[1]??0,de?.[2]??0,"XYZ"),N[ee].rotation.x=(ne["knee"+ie]??0)-ae*O,N[Se].rotation.set(ne["foot"+ie]??0,K*.081,0,"YXZ"),N[Y].rotation.set(z?.[0]??Ln(.05,-.255,O),z?.[1]??-K*.17*O,z?.[2]??K*(.092+.015*O),"YXZ"),N[le].rotation.x=-(ne["elbow"+ie]??Ln(.24,1.04,O)),N[ve].rotation.set(.08,-K*Ln(.56,1.4,O),-.043*K,"YXZ")}_e.pose(te,ne)}return ce(0),{root:A,pose:ce,leftHand:J[1].palm,rightHand:J[0].palm}}function Ox(i,e,t){let{body:n,neck:r,pelvis:s,A:o,X:a,H:l,neckY:c,limbs:d,seatedHip:u}=t,{f:p,kind:f,child:m,silvia:_,elder:g,girl:h,boy:w,coat:A,accent:y,skirt:b,skin:M,white:N,bronze:B,id:E,lite:x}=e,{sheet:P,loft:F,ball:W,cord:k}=i,X=g?1.075:w?.98:1,D=g?1.031:h?1.082:_?1.092:p?1.097:1,re=oi(y).lerp(oi(N),.31),j=oi(A).multiplyScalar(.5),pe=Gh(r,n,c+.006,.081);F(pe,M,[[o-.039,.071,.074,.009],[o+.02,.068,.065,.016],[c+.044,.056,.059,.028]],16,(G,H,ae,ce,te,ne,O)=>[ae*at(G),H,ne+ce*pt(G),.78-.14*O+.07*pt(3*G)]);let me=g?.151:p?.124:w?.143:.139,Te=[[.839,.144,.103,0],[.884,.168,.119,0],[.932,.16,.117,0],[.977,.149,.112,-.004],[1.028,me,.104,-.004],[1.078,me,.106,-.003],[1.124,.142,.112,.005],[1.169,.151,.117,.009],[1.215,.156,.122,.012],[1.26,.162,.116,.01],[o-.067,.184,.11,.004],[o-.028,.196,.103,.002],[o,.207,.097,.004],[o+.018,.186,.092,.009],[o+.03,.146,.082,.013],[o+.043,.088,.071,.016],[o+.051,.064,.063,.017]],se=G=>{let H=1;for(;H<Te.length-1&&Te[H][0]<G;)H++;let ae=Te[H-1],ce=Te[H],te=xo((G-ae[0])/(ce[0]-ae[0])),ne=Ln(ae[1],ce[1],te),O=Ln(ae[2],ce[2],te),R=Ln(ae[3],ce[3],te);return[ne*(1+(X-1)*(1-mr((G-1.24)/.11))),O*X,R]};function ge(G,H,ae=.006){let[ce,te,ne]=se(H);return ne+Dx(Ki(.02,1-(G/ce)**2))*te+ae}let _e=p?A:w||E===7?N:A,J=(G,H)=>[s,n,mr((H-.857)/.17)];if(F(J,_e,Te.slice(p?0:3),x?23:33,(G,H,ae,ce,te,ne,O)=>{let[R,K,ie]=se(H),oe=.0015*at(7*G-3*H)+.0023*pt(18*G+5*H)+.0017*pt(3*G+77*H+2*at(7*G));return[(R+oe)*at(G),H,ie+(K+oe)*pt(G),.97+oe*35-.15*Ki(-pt(G),0)-.14*Bc(ya(at(G)),12)]},2.3),p){P(n,N,16,10,(ae,ce)=>{let te=(ae*2-1)*(.04+.09*ce),ne=Ln(1.158,o+.022,ce)+.048*ya(ae-.5)*ce;return ne=Oc(o+.021,ne),[te,ne,ge(te,ne,.012+.003*pt(33*ae+ce)),.89+.14*pt(46*ae+ce)]}),F(n,N,[[o+.018,.136,.111,.011],[o+.04,.121,.094,.014],[o+.056,.084,.085,.014],[o+.062,.059,.063,.017]],24,(ae,ce,te,ne,O,R,K)=>[te*at(ae),ce-.006*Bc(Ki(0,pt(ae)),3),R+ne*pt(ae),.97+.16*at(ae*22)]);for(let ae of va){let ce=(ne,O)=>{let R=Ln(D+.017,o+.022,O),K=(g?.081:.069)+.013*at(O*ji),ie=ae*(O*.069+.036+ne*K-.037),oe=.023+.007*at(11*ne+O*2)+.002*pt(22*ne+O*.78);return[ie,R,ge(ie,R,oe),.78+.18*at(11*ne+O*2)+.12*at(2*ji*ne)]},te=g?y:_?re:E%2?N:re;P(n,te,12,14,ce),k(n,g?re:y,Array.from({length:11},(ne,O)=>ce(.06,O/10).slice(0,3)),.0032,.89),k(n,te,Array.from({length:11},(ne,O)=>ce(.98,O/10).slice(0,3)),.0025,1.31)}let H=D+.067;W(n,B,.002,H,ge(0,H,.034),.011,.012,.008,1.2,9,5);for(let ae of va)W(n,y,ae*.028,D,-.121,.031,.015,.013,.78,9,4,ae*.24),k(n,y,[[0,D,-.119],[ae*.017,D-.057,-.147],[ae*.035,D-.13,-.151]],.009,.8);zx(i,e,t,D)}else{let ae=function(te,ne,O){let R=Ln(.949,1.342,O)-.036*(1-O)**6*(1-ne)**2,K=(!w&&E!==7?.771:.962)-.125*O,ie=.013+.446*mr((R-1.145)/.239),oe=te*Ln(ie,K,ne),[ee,Se,Y]=se(R);return[(ee+.017)*at(oe),R,Y+(Se+.019)*pt(oe)+.002*at(1.7*ne+O*27),.9+.083*at(O*19+3*ne)]};F(J,b,[[.791,.001,.001],[.798,.046,.039],[.813,.109,.065],[.84,.143,.093],[.876,.157,.106],[.916,.158,.112],[.955,.154,.117],[.992,.15,.115,-.004]],20),F(J,oi(b).multiplyScalar(.69),[[.956,.157,.121,-.004],[.963,.161,.124,-.004],[.993,.156,.121,-.004],[.997,.15,.117,-.004]],24);let G=w?A:y,H=oi(G).lerp(oi(N),.19);P(n,N,12,6,(te,ne)=>{let O=(te-.5)*(.027+.161*ne),R=Ln(1.136,o+.024,ne);return[O,R,ge(O,R,.013),.94+.08*pt(te*24)]});for(let te of va)P(n,G,11,14,(ne,O)=>ae(te,ne,O)),k(n,H,Array.from({length:9},(ne,O)=>ae(te,.018,O/8).slice(0,3)),.0036),!w&&E!==7&&P(n,A,9,16,(ne,O)=>{let R=Ln(.939,o+.018,O),[K,ie,oe]=se(R),ee=te*Ln(.417+.044*O-.127*at(ji*O),1.109,ne),Se=.013+.024*mr(1-ne);return[at(ee)*(K+Se),R,oe+pt(ee)*(ie+Se),.77+.22*at(ne*4)]}),P(n,N,7,8,(ne,O)=>{let R=te*(.017+.054*ne+.016*O),K=o-.066+O*.092+.05*ne-.031*O*ne;return[R,K,ge(R,K,.047)-.009*O,.87+.11*ne]});for(let te=0;te<6;te++){let ne=.962+.042*te;W(n,B,.011,ne,ge(.011,ne,.025),.0085,.0085,.0067,1.3,8,4)}let ce=w?y:j;F(n,ce,[[o+.024,.15,.117,.012],[o+.043,.12,.099,.013],[o+.059,.078,.081,.014],[o+.06,.059,.061,.017]],21,(te,ne,O,R,K,ie,oe)=>[O*at(te),ne-.014*Ki(0,pt(te)),ie+R*pt(te),.76+.14*pt(te*3+12*oe)]);for(let te of va)W(n,ce,te*.022,o-.029,.148,.029,.019,.018,.93,8,4,te*.078);W(n,ce,0,o-.033,.159,.016,.018,.018,.97,9,5)}}function zx(i,e,t,n){let{body:r,pelvis:s,limbs:o,H:a,seatedHip:l}=t,{elder:c,girl:d,silvia:u,skirt:p,accent:f,white:m,id:_,lite:g}=e,{sheet:h,loft:w,cord:A}=i,y=u||d?oi(m).lerp(oi(f),.31):c?oi(f).lerp(oi(m),.09):oi(m).lerp(oi(f),.44),b=d?.36:c?.108:.079,M=a-l,N=c?[[M+b,.292,.59,.19],[M+b+.018,.292,.59,.19],[M+.25,.267,.558,.2],[M+.392,.246,.529,.204],[M+.47,.24,.498,.156],[M+.521,.235,.466,-.028],[M+.55,.217,.35,-.118],[M+.573,.201,.225,-.139],[M+.611,.192,.172,-.126],[n-.02,.171,.144,-.116],[n+.014,.16,.134,-.116]]:[[b,d?.307:.333,.306,-.326],[b+.021,d?.301:.331,.302,-.321],[b+.086,d?.282:.315,.283,-.291],[.492,.271,.266,-.271],[.611,.239,.226,-.229],[.738,.214,.2,-.212],[.855,.195,.178,-.182],[.913,.182,.155,-.157],[.991,.161,.132,-.129],[n-.012,.15,.13,-.118],[n+.015,.14,.12,-.109]];function B(x,P,F=0){let W=P*(N.length-1),k=xo(Math.floor(W),0,N.length-2),X=W-k,D=N[k],re=N[k+1],j=Ln(D[1],re[1],X),pe=Ln(D[2],re[2],X),me=Ln(D[3],re[3],X),Te=.015*F,se=.58*pt(x*15+P*.8)+.39*at(x*23+1.5*P)+.25*at(34*x+P*2),ge=(.016-.008*P)*se,_e=j+ge+Te,J=(pe+me)/2,G=(pe-me)/2+ge+Te,H=Ln(D[0],re[0],X)+(.009*at(x*9)+.013*pt(x*5))*Bc(1-P,4);return[at(x)*_e,H+Te*.5,J+G*pt(x),.75+.11*P+.28*se-.13*Ki(0,-pt(x))]}let E=(x,P,F,W,k)=>d&&P<.86?[s,o[x>0?1:0].thigh,(.49-.3*mr(1-ya(x)/.18))*mr((.86-P)/.31)]:[s,r,mr((P-.873)/.146)];if(h(E,p,g?44:68,10,(x,P)=>B(pr*x,P),!0,3.8,2.1),h(E,f,g?44:68,2,(x,P)=>B(pr*x,.114+.024*P,.28),!0,3.8,.06),u||c||_%2===0||d){let x=d?.98:1.04,P=(F,W)=>B((2*F-1)*x,.19+.805*W,1.08);h(E,y,g?16:27,14,P,!1,2,2),h(E,f,g?16:27,2,(F,W)=>B((2*F-1)*x,.207+W*.023,1.31),!1,2,.08);for(let F of[.005,.995])A(E,m,Array.from({length:10},(W,k)=>P(F,k/9).slice(0,3)),.0027,.81)}w(r,f,[[n-.017,.167,.147,.008],[n+.014,.158,.142,.007],[n+.024,.154,.139,.007]],28,(x,P,F,W,k,X,D)=>[F*at(x),P+.008*pt(x),X+W*pt(x),.78+.13*at(16*x)+.11*D])}var{sin:Ht,cos:fn,max:zc,min:ba,PI:gr,abs:Hy}=Math,Hh=2*gr,Ep=i=>zc(0,ba(1,i)),_o=i=>Ep(i)**2*(3-2*Ep(i)),kx=[{id:11,kind:"woman",name:"Lucia",height:1.63,coat:9644088,skirt:9582915,accent:15250803,hair:4072221,skin:15050629},{id:12,kind:"woman",name:"Costanza",height:1.58,coat:2578022,skirt:3433843,accent:10404534,hair:7881511,skin:15647390},{id:14,kind:"man",name:"Carlo",height:1.75,coat:2504779,skirt:5325881,accent:13737046,hair:6766375,skin:14261884},{id:15,kind:"man",name:"Pietro",height:1.69,coat:5849908,skirt:3552823,accent:8227169,hair:3744026,skin:12222561}];function Vx(i,e){let t=e.skeleton.bones,n=e.skeleton.boneInverses,r=t[0],s=[];for(let d=0;d<4;d++){let u=new Rr;r.add(u),s.push(u)}e.bind(new es([...t,...s],[...n,...s.map(()=>n[0].clone())]),e.bindMatrix.clone());let{skinIndex:o,skinWeight:a,position:l}=e.geometry.attributes;for(let d=0;d<l.count;d++){let u=l.getY(d);if(o.getX(d)!==0||o.getY(d)!==1||u>=.866)continue;let p=l.getX(d),f=l.getZ(d),m=_o(.5+p/.224),_=_o((.864-u)/.55),g=t.length+(f>=0?0:2);o.setXYZW(d,0,g,g+1,0),a.setXYZW(d,1-_,_*(1-m),_*m,0);let h=_o((.48-u)/.4);l.setY(d,u+h*.037),l.setZ(d,f*(1+h*.081))}let c=i.pose;i.pose=(d,u={})=>{c(d,u);function p(f,m=0,_=0){let g=m+_,h=-.391*Ht(m)-.396*Ht(g),w=.391*(1-fn(m))+.396*(1-fn(g)),A=zc(0,h),y=zc(0,-h),b=s[f],M=s[f+2];b.rotation.x=-ba(.195,A*.37+zc(0,A-.16)*.32+w*.2),M.rotation.x=ba(.124,y*.32+w*.14),b.position.y=A*.036+ba(.047,w*.52),M.position.y=ba(.03,w*.28)}p(0,u.legR?.[0],u.kneeR),p(1,u.legL?.[0],u.kneeL)}}function Cp(i,e,t=!1){return kx.map((n,r)=>{let s=zr(n,t);s.root.name="La passeggiata \xB7 "+n.name;let o=s.root.children.find(a=>a.isSkinnedMesh);return r<2&&Vx(s,o),Gx(o,n,r,t),i.add(s.root),s})}function Gx(i,e,t,n){let{bones:r}=i.skeleton,s=r[2].children[0];s.scale.x*=[.961,1.047,.973,1.019][t],s.scale.y*=[1.007,.948,1.043,.98][t];let o=r[0].position.y+r[2].position.y,a=[],l=[],c=[],d=[],u=[],p=[],f=15119464,m=16772819,_=5334072,g=new ke,h=2;function w(B,E,x,P){let F=a.length/3;g.set(B);for(let W=0;W<=x;W++)for(let k=0;k<=E;k++){let X=k/E,D=W/x,[re,j,pe,me=1]=P(X,D,k,W);h===2&&(re*=s.scale.x,j=1e3*o+s.scale.y*(j+109),pe=29+s.scale.z*(pe+16)),a.push(.001*re,.001*j,.001*pe),c.push(.42*X,.53*D),l.push(g.r*me,g.g*me,g.b*me);let Te=h===0?_o((j-873)/146):0;if(d.push(h,1,0,0),u.push(1-Te,Te,0,0),k&&W){let se=F+W*(E+1)+k;p.push(se-E-2,se-E-1,se,se-E-2,se,se-1)}}}function A(B,E,x,P,F,W,k,X=0,D=n?5:7){w(B,D,n?3:5,(re,j)=>{let pe=re*Hh,me=(j-.5)*gr,Te=F*fn(me)*Ht(pe),se=W*Ht(me);return[E+Te*fn(X)-se*Ht(X),x+Te*Ht(X)+se*fn(X),P+k*fn(me)*fn(pe),.78+.54*j]})}function y(B,E,x,P,F,W=0){let k=n?5:8;for(let X=0;X<k;X++){let D=X*2.39996,re=1-X/k;w(F,n?3:4,2,(j,pe)=>{let me=D+(j-.5)*(1.56+.61*pe),Te=P*re*(.31+.8*pe),se=P*(.33+.53*pe-.44*pe*pe+.29*(1-re)-.51*(j-.5)**2),ge=Te*Ht(me);return[B+ge*fn(W)+se*Ht(W),E+Te*fn(me),x+se*fn(W)-ge*Ht(W),.46+.76*pe+.15*Ht(j*gr)]})}A(F,B+.46*P*Ht(W),E,x+.46*P*fn(W),.34*P,.32*P,.31*P)}function b(B,E,x,P,F,W=0){for(let k of[-1,1])w(B,3,n?5:9,(X,D)=>{let re=D*gr,j=.45*F*(X-.5);return[E+k*F*Ht(re)+k*j*.24,x+j*(.29+Ht(re))+.15*F*Ht(2*re)+k*W*F*Ht(re),P-F*.28*fn(re)+.11*j,.65+.43*X+.29*fn(re)]});A(B,E,x,P,F*.28,F*.25,F*.31)}if(t<2){let B=t===0,E=B?12136259:4287354;w(B?14991756:4617863,n?16:26,3,(F,W)=>{let k=(F-.5)*3.49;return[85*Ht(k),112*fn(k)+19-7*(W-.5),-11+16*W+17*fn(k),.77+.34*Ht(gr*W)]}),b(E,0,64,-132,B?53:38,.19);for(let F of[-1,1])w(E,3,n?5:9,(W,k)=>{let X=(W-.5)*19;return[F*(9+25*k+X+5*Ht(k*7)),60-(B?99:129)*k+X*.51,-142+37*k*k+7*fn(k*5),.64+.44*Ht(gr*W)]}),A(f,77*F,-34,6,2.1,5,2),A(B?m:f,77*F,-41,6,4.7,6,5);let x=B?-1:1;A(_,x*74,54,10,9,24,7,x*.54),A(_,x*79,24,18,8,19,6,x*.1),y(x*76,41,20,20,B?12131637:m,x*.96),y(x*81,29,6,11,B?16625548:9324388,x*1.08),h=1,A(f,0,1164,157,13,16,6),A(B?6365482:2379863,0,1164,163,9,12,4),A(m,1,1165,167,5,7,2),b(E,B?-44:42,1103,150,40,.16);let P=B?84:-86;A(_,P-14,1268,138,9,23,4,.74),A(_,P+12,1270,138,8,21,5,-.51),y(P,1251,142,23,B?12069701:16770748),y(P+9,1226,147,13,B?16366995:12148076)}else{if(t===2){let E=(x,P)=>w(x,n?18:28,P.length-1,(F,W,k,X)=>{let[D,re,j,pe=1]=P[X],me=Hh*F,Te=Ht(me)*re;return[Te,D+.053*Te+.044*j*fn(me)+6*Ht(me)**2*_o((re-93)/32),j*fn(me)-4,pe-.12*Ht(me)]});E(4471607,[[52,81,93,.7],[53,128,143,.71],[57,129,144,.89],[60,99,111,.98],[114,92,103,.95],[162,96,109],[168,92,105],[171,1,1]]),E(2629923,[[59,100,113],[62,102,114],[84,100,112],[88,96,108]]),A(f,-100,72,8,5,7,6)}else for(let B of[-1,1])for(let E=0;E<3;E++)w(e.hair,n?5:7,n?6:11,(x,P)=>{let F=x*Hh,W=(6+E*2)*Ht(P*gr);return[B*(71-18*P*P+4*Ht(8*P+E)+W*Ht(F)),103*P-22+E*13,14+14*E-19*P+12*fn(P*6+E)+W*fn(F),.78+.24*P+.14*Ht(F*3+P*6)]});for(let B of[-1,1])h=0,w(e.coat,n?8:13,6,(E,x)=>{let P=.015+.088*(1-x)+E*(1.73+.37*x),F=1-x,W=_o((x-.67)/.33),k=5*Ht(17*P+x*2)+4*fn(11*P-x*2);return[B*Ht(P)*(169+12*F+k-47*W),636+421*x+201*F*E**5+24*F,-45*F-6-(122+64*F+k-37*W)*fn(P),.83+.027*k]}),h=1,A(f,B*49,982,-124,7,8,5),A(f,B*65,1190,156,6,7,6),A(f,B*67,1120,139,6,7,6),A(f,B*71,1050,123,6,7,6);b(t===2?5645875:2374461,0,1338,165,48,-.062),t===2?w(f,2,14,(B,E)=>[6+92*E,1118-64*Ht(gr*E)+B*3-8*E,139-37*E**3+7*Ht(E*gr),.77+.48*B]):(A(_,96,1253,142,7,25,5,-.39),y(84,1236,150,18,11874620))}let M=new nt;for(let[B,E,x]of[["position",a,3],["uv",c,2],["color",l,3],["skinWeight",u,4]])M.setAttribute(B,new We(E,x));M.setAttribute("skinIndex",new ar(d,4)),M.setIndex(p),M.computeVertexNormals();let N=i.geometry;i.geometry=Mi([N,M]),N.dispose(),M.dispose()}var{PI:xr,abs:Wh,sin:pi,cos:Oi,min:Rp,max:Vc,hypot:Xh,floor:qh,atan2:kc,acos:Hx}=Math,Ip=xr*2,ys=(i,e=0,t=1)=>Vc(e,Rp(t,i)),_r=i=>(i=ys(i),i*i*(3-2*i)),vo=(i,e,t,n,r)=>_r((i-e)/(t-e))*_r((r-i)/(r-n)),Wx=(i,e)=>kc(i,e),Xx=i=>kc(pi(i),Oi(i)),vs=6.8,Ma=.86,Pp=5.17;function qx(i,e,t,n,r){let s=e<2,o=e%2,a=s?-1:1,l=i+.68-[0,.36,.067,.51][e],c=qh(l/vs),d=l-c*vs,u=(c%2?-1:1)*(s?1:-1),p=[5.55,5.21,5.63,5.47][e],f=p/(vs-Ma),m=Rp(d,vs-d),_=ys(m/Ma),g=(m>=Ma?m-Ma*.5:Ma*_*_*_*(1-.5*_))*f,h=Pp+u*(d<vs*.5?g-p*.5:p*.5-g),w=_r(_)*f,A=1-_r((d+.67)/1.34)+_r((d-vs+.67)/1.34),y=a*(o?-1:1),b=(u<0?xr:0)+y*u*xr*A,M=a*((o?1.405:.555)+.075*pi(.89*l+e*.38)+.083*Oi(.47*l+e)),N=Wh(r+h),B=M;return N<1.6?(t.avoid==null&&(t.avoid=n<M?1:-1),B+=t.avoid*Vc(0,.77-t.avoid*(M-n))*_r((1.6-N)/1.15)*_r((1.12-Wh(n-M))/.44)):t.avoid=null,{x:B,z:h,yaw:b,pace:w,base:M,direction:u,v:d,outer:o,girl:s}}function Yx(i,e,t){let n=[i[1],i[0],i[2],i[3]];for(let r=0;r<4;r++){for(let s=0;s<3;s++){let o=n[s],a=n[s+1],l=s===0?.81:s===1?.774:.716,c=a.z-o.z;if(Wh(c)>l)continue;let d=Math.sqrt(l*l-c*c)-(a.x-o.x);if(d>0){let u=Xh(o.x-e,o.z+t)<Xh(a.x-e,a.z+t)?.15:.85;o.x-=d*u,a.x+=d*(1-u)}}for(let s of n)s.x=ys(s.x,-2.36,2.38)}}function Zx(i,e,t,n,r,s,o){let l=ys((t-.557)/.44299999999999995),c=n*.5*.557,d=(t<.557?c-n*t:-c*Oi(xr*l)-.039*pi(Ip*l))*r,u=pi(xr*l)*(.113+.199*Oi(l*xr))*r,p=pi(xr*l)*(o?.047:.065)*(.91+.3*Oi(l*xr))*r,f=.787+i.drop-p,m=Hx(ys((f*f+d*d-.391**2-.396**2)/(2*.391*.396),-.99,.9999)),_=kc(-d,f)-kc(.396*pi(m),.391+.396*Oi(m));o&&(_=Vc(_,-.424)),i["leg"+e]=[_,0,s*.018],i["knee"+e]=m,i["foot"+e]=u-_-m}function Jx(i,e,t,n,r,s,o){let{root:a,pose:l}=i.actor,{x:c,z:d,girl:u,v:p,outer:f}=e,m=a.scale.x,_=t[r^1],g=t[r^2],h=[.926,.907,1.087,1.042][r],w=e.pace/m,A=qh(2*i.phase);i.phase+=s*(w/h+.43*(1-_r(w/.4)));let y=_r(.85*w+.11),b=Ip*i.phase;s>0&&y>.35&&A!==qh(i.phase*2)&&o(r,c,-d);let M=.014*pi(b+.19)*y;a.position.set(c+Oi(e.yaw)*M,.003,d-pi(e.yaw)*M),a.rotation.y=e.yaw;let N=p-vs*.5,B=(f?.61:1)*vo(N,-2.09,-.85,.34,.98),E=.63*(1-B)*Vc(vo(p,.03,.62,1.26,1.99),vo(p,4.27,5.02,6.04,6.71)),x=X=>ys(Xx(Wx(X.x-c,X.z-d)-e.yaw),-1.32,1.32),P=B*x(g)+E*x(_)+.035*pi(1.76*n+r),F=vo(N,-.68,-.15,.023,.55),W=vo(N,-1.24,.05,1.47,2.78),k={twist:.255*P-.078*Oi(b+.07)*y,lean:.028*y+F*(u?.012:.052),sway:-.024*pi(b)*y+.015*Oi(n+r),pitch:(u?-.06:.062)*B+.023*pi(n*2.9+r)+F*(u?.033:.11)+.038*W,tilt:(u?-.077:.043)*W+.033*pi(n*1.6+r),yaw:.79*P,smile:.12+.58*W+.13*E,drop:-.006-(.011+.028*(.5+.5*Oi(b*2-.36)))*y};k.hip=k.drop*m;for(let X of[-1,1]){let D=X>0?"L":"R",re=(i.phase+(X>0?0:.5))%1;Zx(k,D,re,h,y,X,u);let j=X*y*Oi(b+.17),pe=r===2&&X===-1?vo(N,-1.64,-.75,-.12,.99):0,me=u&&(r===1?X<0:X>0)?.79:0;k["arm"+D]=[.038+(u?.148:.24)*j*(1-.68*me)-pe*.33-.09*me,-X*(.047+pe*.68+me*.51),X*((u?.159:.12)+pe*.19+.029*pi(b+r))],k["elbow"+D]=.221-.07*j+me*.94+.97*pe}l(n,k)}function Lp(i,e,t){let n=new Rt;n.name="La passeggiata",i.add(n);let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),o=s.createRadialGradient(32,32,1,32,32,31);o.addColorStop(0,"#1c130acc"),o.addColorStop(.4,"#1c130a74"),o.addColorStop(1,"#1c130a00"),s.fillStyle=o,s.fillRect(0,0,64,64);let a=new Yn({map:new yn(r),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),l=new sn(1.03,1.18),c=Cp(n,e,t).map((u,p)=>{let f=new et(l,a);return f.rotation.x=-xr*.5,n.add(f),{actor:u,phase:[.05,.41,.13,.8][p],shade:f}}),d;return(u,p,f,m,_)=>{n.visible=m&&Xh(p,f+Pp)<(t?22:34);let g=d==null?0:ys(u-d,0,.2);if(d=u,!n.visible)return;let h=c.map((w,A)=>qx(u,A,w,p,f));Yx(h,p,f),c.forEach((w,A)=>{let y=h[A];w.shade.position.set(y.x,.013,y.z),Jx(w,y,h,u,A,g,_)})}}var{abs:wa,sin:$t,cos:An,PI:Dn,max:ws,min:Wc,hypot:bs,floor:Zh,atan2:Ms,exp:Jh}=Math,Ss=2*Dn,Ea=i=>Wc(1,ws(0,i)),mi=(i,e,t)=>i+(e-i)*t;function Kt(i){let e=Ea(i);return e*e*(3-2*e)}var Dp=(i,e,t)=>i+Ms($t(e-i),An(e-i))*t,Aa=-4.85,$h=15.46,Ta=.425;function $x(i,e){let t=document.createElement("canvas"),n=t.getContext("2d"),r=t.width=384,s=t.height=1024,o=812;function a(y=0,b=1){return y+(b-y)*((o=Math.imul(o,1664525)+1013904223>>>0)/4294967296)}n.translate(r*.5,s-130),n.scale(118,118);function l(y,b,M,N,B="251,236,202",E=1){let x=Math.max(2,Math.ceil(bs(y-M,b-N)*12)),P=y+a(-.026,.026),F=b+a(-.026,.026);for(let W=1;W<=x;W++){let k=mi(y,M,W/x)+a(-.016,.016),X=mi(b,N,W/x)+a(-.016,.016);for(let D=0;D<4;D++){let re=a(-.019,.019),j=a(-.019,.019);n.lineWidth=a(.014,.036)*E,n.strokeStyle="rgba("+B+","+a(.24,.83)+")",n.lineCap="round",n.beginPath(),n.moveTo(P+re,F+j),n.lineTo(k+re,X+j),n.stroke()}for(let D=0;D<10;D++)n.fillStyle="rgba("+B+","+a(.1,.45)+")",n.fillRect(k+a(-.047,.047),X+a(-.047,.047),a(.005,.02),.009);P=k,F=X}}let c="254,245,219",d="222,137,86",u=[[[-.14,-.12],[0,-.24],[0,.24]],[[-.14,-.12],[-.09,-.23],[.08,-.24],[.14,-.1],[-.14,.2],[.14,.2]],[[-.12,-.2],[.11,-.2],[-.02,0],[.12,.05],[.09,.2],[-.14,.21]],[[.025,-.22],[-.16,.06],[.16,.06],[.1,.06],[.1,-.18],[.1,.23]],[[.13,-.23],[-.1,-.23],[-.13,-.02],[.06,-.05],[.14,.04],[.06,.22],[-.1,.21]],[[.07,-.24],[-.14,.01],[-.1,.18],[.07,.2],[.15,.06],[.06,-.05],[-.12,.01]],[[-.13,-.23],[.14,-.23],[-.1,.23]],[[0,-.02],[-.13,-.13],[0,-.25],[.13,-.16],[-.14,.1],[0,.22],[.14,.12],[0,-.02]]];function p(y,b,M){let N=u[y];n.save(),n.translate(b,-M),n.rotate(a(-.16,.14));for(let B=1;B<N.length;B++)l(...N[B-1],...N[B],c,.77);n.restore()}let f=0,m=0,_=[1,1,2,1,2,1];for(let y=0;y<_.length;y++){let b=_[y],M=b/2;l(-ws(M,m),-y,ws(M,m),-y);for(let N=0;N<=b;N++)l(N-M,-y,N-M,-y-1),N<b&&p(f++,N+.5-M,y+.48);m=M}l(-.5,-6,.5,-6);for(let y=0;y<11;y++)l(.52*An(y*Dn/11),-6-.47*$t(y*Dn/11),.52*An((y+1)*Dn/11),-6-.47*$t((y+1)*Dn/11),d);for(let y=0;y<4;y++)l(.73+y*.082,-.1,.8+y*.082,-.35,d);l(.73,-.29,1.08,-.13,d),n.setTransform(1,0,0,1,0,0);let g=n.getImageData(0,0,r,s);for(let y=3;y<g.data.length;y+=4)g.data[y]*=a(.37,1);n.putImageData(g,0,0);let h=new yn(t);h.colorSpace=Gt,h.anisotropy=e?2:6;let w=new et(new sn(r*Ta/118,s*Ta/118),new xt({map:h,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));w.rotation.x=-Dn/2,w.position.set(Aa,.005,$h-(s*.5-130)*Ta/118),w.receiveShadow=!0,i.add(w);let A=new et(new si(.043,1),new xt({color:12084293}));return A.scale.set(.86,.42,1.18),A.castShadow=!0,A.receiveShadow=!0,i.add(A),A}var Hc=[[-2.04,3.98,7.94,.97,.92],[3.98,.59,4.78,1.65,.78],[.59,7.23,9.23,1.26,1.09],[7.23,2.77,6.34,2.53,.81],[2.77,6.54,5.25,.84,.71],[6.54,-2.04,11.67,1.73,1.05]],Kx=Hc.reduce((i,e)=>i+e[2]+e[3],0);function Up(i){let e=(i+.91)%Kx;for(let t=0;t<Hc.length;t++){let[n,r,s,o,a]=Hc[t];if(e>s+o&&t<Hc.length-1){e-=s+o;continue}let l=Ea(e/s),c=r>n?1:-1,d=Wc(.16,.93/s),u=(l<d?l*l/(2*d):l>1-d?1-d-(1-l)*(1-l)/(2*d):l-d*.5)/(1-d),p=u+.026*$t(Ss*u)*$t(2.4*Ss*u+t),f=mi(n,r,p),m=.112+a*.44*Kt(l*4.3)*Kt((1-l)*2.1)*(.87+.16*An(l*Ss*1.6+t));return{ang:f,s:c,gap:m,k:t,at:e,n:s,rest:o,u:l}}}function Yh(i,e){let t=i.ang+(e===0?1:-1)*i.gap,n=3.17+.27*$t(t*3+1.6)+.26*An(t*2)+.15*$t(t*4+i.k)*$t(Dn*i.u),r=.26*$t(i.k+t*1.72)*(e?1:-1)*$t(Dn*i.u);return[An(t)*(n+r+(An(t)>0?.57:.19)),17+$t(t)*(n+r)]}var Kh=(i,e,t)=>ws(e,Wc(t,i));function jx(i,e,t,n,r=.76){let s=i[0]-e,o=i[1]-t,a=bs(s,o);if(a>2.21){n.dodge=0;return}let l=bs(i[0],i[1]-17),c=i[0]/l,d=(i[1]-17)/l,u=bs(e,t-17);n.dodge||(n.dodge=u<3.24?1:-1);let p=n.dodge*Kt((2.21-a)/1.59)*ws(0,r+(u-l)*n.dodge);i[0]+=c*p,i[1]+=d*p}function Sa(i,e,t,n){let r=i[0]-e,s=i[1]-t,o=bs(r,s);if(!(o>=n)){if(o<.001){i[0]=e+n;return}i[0]=e+n*r/o,i[1]=t+n*s/o}}function Np(i,e,t,n,r=0,s=0){let o=.463+i.rise-n,a=Math.acos(Kh((t*t+o*o-.23*.23-.233*.233)/(.46*.233),-.983,.999)),l=Ms(-t,o)-Ms(.233*$t(a),.23+.233*An(a));i["leg"+e]=[l,0,s],i["knee"+e]=a,i["foot"+e]=r-a-l}function Qx(i,e,t,n,r,s,o,a,l){let c=i.ht,d=i.person.root,u=Kt((n-.35)/2.45),p=Kt(n/.67),f=.86+.59*u,m=Zh(2*i.phase);i.phase+=e/(c*f),Zh(2*i.phase)!==m&&p>.23&&d.userData.step++;let _=.475-.228*u,g=i.phase*Ss,h=.5+.5*An(g*2-Ss*_),w=(o===0?1:-1)*s.s<0,A=w?Kt((s.at-s.n+.75)/.8)*Kt((s.n+.62-s.at)/.4):0;A>.76&&i.tag!==s.k&&(i.tag=s.k,d.userData.tag++);let y=(1-p)*Kt((s.at-s.n+.43)/.48)*Kt((s.n+s.rest+.38-s.at)/.62),b={twist:-.13*p*An(g)+.23*A,lean:p*(.073+.14*u)+y*(.08+.078*$t(t*5.7+o))-.062*A,sway:s.s*p*(.04+u*.093)-.034*$t(g),pitch:-p*(.061+.15*u)-.09*y+.05*An(t*4+o),tilt:.057*$t(t*2+o)-.106*y,yaw:Kh(Ms($t(r-d.rotation.y),An(r-d.rotation.y)),-.62,.62)*(.23+.77*y)+.047*An(t*2.7),smile:.54+.34*y+.1*$t(t*2.2+o),talk:ws(a["child"+o]||0,.091+u*.124+.057*$t(t*12+o)),rise:(-.046-.02*(2*h-1)+.012*u*(1-h))*p-.023*y-.003};l>.28&&!w&&(b.yaw=mi(b.yaw,l*.45,y)),b.hip=b.rise*c;for(let M of[-1,1]){let N=M===1?"L":"R",B=(i.phase+(M===1?0:.5))%1,E=Ea((B-_)/(1-_)),x=f*.5*_,P=(B<_?x-B*f:-x*An(Dn*E)-.096*$t(Ss*E))*p,F=$t(Dn*E)*(.084+(o?.067:.125)*u)*(.88+.36*An(Dn*E))*p,W=$t(Dn*E)*(.34+.68*u)*(.53+.65*An(Dn*E))*p;Np(b,N,P,F,W,M*.018);let k=M===-1?A:0,X=M*p*An(g+.16);b["arm"+N]=[mi(.15+.65*X+.11*u,-1.34,k),0,M*(.14+.15*p+.08*$t(g+M)+.17*y)],b["elbow"+N]=mi(.27+p*.76+.24*u-.17*X+.1*y,.23,k)}i.person.pose(t,b)}var Gc=[[0,-.55,1,0],[1.83,-.55,1,0],[2.34,.5,1,1],[2.96,2.5,1,2],[3.47,3.5,1,1],[4,4.5,1,2],[4.52,5.5,1,-1],[5.15,5.5,2,0],[5.9,5.5,2,0],[6.4,4.5,2,2],[6.91,3.5,2,-1],[7.43,2.5,2,2],[9.28,2.5,2,2],[9.82,1.5,2,-1],[10.33,.5,2,-1],[10.84,-.55,2,0],[11.74,-.55,2,0],[12.32,-.55,3,0],[14.25,-.55,3,0]];function e_(i){let e=i%14.25,t=0;for(;t<Gc.length-2&&e>=Gc[t+1][0];)t++;let[n,r,s,o]=Gc[t],[a,l,c,d]=Gc[t+1],u=(e-n)/(a-n),p=r!==l||s!==c,f=p?Ea((u-.17)/.73):0,m=p?Kt((u-.085)/.88):0,_=p?wa(l-r)>1.3?.185:.112:0,g=4*f*(1-f)*_,h=mi(r,l,m),w=N=>wa(N)===1?.049*N:0,A=mi(w(o),w(d),m),y=p?Kt((.245-u)/.15)*Kt(u/.14)+Kt((u-.75)/.16)*Kt((1-u)/.09):0,b=Kt((e-7.63)/.52)*Kt((9.18-e)/.56),M=Kt((e-.39)/.56)*Kt((1.68-e)/.46);return{t0:e,j:t,row:h,yaw:Dn*mi(s,c,m),f0:o,f1:d,travel:m,fly:f,height:g,pick:b,cast:M,crouch:y,leap:p,pos:[Aa+A,$h-h*Ta]}}function t_(i,e,t,n,r){let{t0:s,j:o,fly:a,row:l,height:c,pick:d,cast:u,crouch:p,leap:f,f0:m,f1:_,travel:g}=t,h=$t(Dn*a),w=i.person.root,A=i.ht,y=Kt((s-12.31)/.36)*Kt((14.25-s)/.44),b=(E,x)=>Kt((s-E+.27)/.32)*Kt((x+.23-s)/.28),M=b(1.83,5.15)+b(5.9,7.43)+b(9.28,10.84)+b(11.74,12.32),N={smile:.36+.57*y,talk:ws(r.child2||0,.06+.065*$t(e*7.4)),lean:.082+1.15*d+.27*u+.065*p,twist:.23*d+.24*u,pitch:.38-.32*y+.072*An(e*2)-.28*d,yaw:.88*y+.072*$t(e*1.63)-.15*u,tilt:.14*y,sway:.083*An(o*Dn)*h,rise:-.022-.068*p-.179*d-.04*u-.021*h};N.hip=N.rise*A;for(let E of[-1,1]){let x=E>0?"L":"R",P=j=>j===2?.296:j===0?.025:0,F=j=>j===-E?1:0,W=mi(F(m),F(_),g),k=mi(P(m),P(_),g),X=.084*W+.041*h,D=-W*.17+.042*$t(a*Ss)-.044*d+.025*u;Np(N,x,D,X+.02*k,.43*W+.35*h,E*k);let re=E<0?d:0;N["arm"+x]=[mi(.02-.27*h-.12*W+.21*E*$t(e*3.32)-(E<0?.93*u:0),-1.37,re),0,E*(.29+.47*M+.26*h+.08*W-.2*re)],N["elbow"+x]=.21+.18*$t(Dn*g)+(E<0?.35*u:0)-.11*re}i.person.pose(e,N),f&&a>.76&&i.land!==o&&(w.userData.step++,i.land=o);let B=Ea((s-.89)/.62);!B||s>2.2?i.toss=0:B<1&&!i.toss?(i.toss=1,i.person.rightHand.getWorldPosition(i.throwFrom)):B===1&&i.toss!==2&&(w.userData.jump++,i.toss=2),n.position.set(Aa-.065,.019,$h-1.54*Ta),B===0||s>=8.33?i.person.rightHand.getWorldPosition(n.position):B<1?(n.position.lerp(i.throwFrom,1-B),n.position.y+=1.885*B*(1-B)):s>8.14&&n.position.lerp(i.person.rightHand.getWorldPosition(i.throwFrom),Kt((s-8.14)/.19)),n.rotation.y=B*11}function n_(){let e=new Uint8Array(9216);for(let n=0;n<2304;n++){let r=(n%48+.5)/48-.5,s=(Zh(n/48)+.5)/48-.5;e[n*4+3]=146*Jh(-17*(r*r+s*s))}let t=new lr(e,48,48);return t.magFilter=t.minFilter=qn,t.needsUpdate=!0,t}function Fp(i,e,t=!1){let n=$x(i,t),r=n_(),s=new sn(.88,1.12),o=[{id:1,height:1.291,kind:"boy",coat:8409646,skirt:4798764,accent:11967339,hair:4861217},{id:2,height:1.253,kind:"girl",coat:9713707,skirt:4155767,accent:14267003,hair:3744027},{id:3,height:1.137,kind:"boy",coat:5793614,skirt:5588278,accent:13214061,hair:6964777}].map((d,u)=>{let p=zr(d,t),f=new et(s,new Yn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,map:r}));return f.rotateX(-Dn*.5),i.add(p.root,f),Object.assign(p.root.userData,{step:0,jump:0,tag:0,speed:0}),{person:p,shadow:f,ht:d.height,phase:u*.32,tag:-1,land:-1,toss:0,dodge:0,throwFrom:new xe}}),a=o.map(d=>d.person.root),l=-1;function c(d,u,p,f={}){let m=d-l,_=l<0||m>.33||m<0;l=d;let g=-p,h=Up(d),w=e_(d),A=[Yh(h,0),Yh(h,1),w.pos];for(let b=0;b<2;b++)jx(A[b],u,g,o[b]);let y=o[2];(wa(g-w.pos[1])>1.67||wa(Aa-u)>1.04)&&(y.dodge=0),y.dodge||(y.dodge=Aa>u?1:-1),w.pos[0]+=y.dodge*Kt((1.67-wa(g-w.pos[1]))/1.1)*Kh(.7+(u-w.pos[0])*y.dodge,0,.79);for(let b=0;b<3;b++){Sa(w.pos,u,g,.64);for(let M=0;M<2;M++){let N=A[M],B=A[1-M];Sa(N,0,17,1.73),Sa(N,w.pos[0],w.pos[1],.71),Sa(N,B[0],B[1],.57),Sa(N,u,g,.7)}}for(let b=0;b<o.length;b++){let M=o[b],N=a[b],[B,E]=A[b],x=B-N.position.x,P=E-N.position.z,F=_?0:bs(x,P);N.position.set(B,b===2?w.height:0,E),M.shadow.position.set(B,.011,E),M.shadow.material.opacity=b===2?.79-2.25*w.height:.69;let W=N.userData;if(_?W.speed=0:m>0&&(W.speed=mi(W.speed,Wc(5.2,F/m),1-Jh(-21*m))),b===2)N.rotation.y=w.yaw,t_(M,d,w,n,f);else{let k=A[1-b],X=Ms(k[0]-B,k[1]-E),D=Yh(Up(d+.055),b),re=_?Ms(D[0]-B,D[1]-E):Ms(x,P),j=Dp(X,re,Kt((W.speed-.14)/.57));N.rotation.y=_?re:Dp(N.rotation.y,j,1-Jh(-17*m)),Qx(M,F,d,W.speed,X,h,b,f,Kt((1.68-bs(B-u,E-g))/1.1))}}}return c(0,0,0),{update:c,children:a}}var{sin:yt,cos:jn,PI:vr,max:bo,min:Mo,exp:i_,abs:Bp,atan2:qc,hypot:Op}=Math,yo=2*vr,bt=(i=0,e=0,t=0)=>new xe(i,e,t),r_=bt(0,1,0),jh=i=>(i=bo(0,Mo(1,i)),i*i*(3-2*i)),Ti=(i,e,t,n=.8)=>jh((i-e)/n)*jh((t-i)/n),zp=i=>qc(yt(i),jn(i)),Xc=15785915,Ca=11353924,s_=15518633,o_=4610950,kp=7690116;function Vp(i,e,t=!1){let n=631381,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=[-1,1],o=new Rt;o.name="Il sabato \xB7 I preparativi",i.add(o);let a=new Rt,l=new Rt;o.add(a,l);let c=[[-7.3,-4.95,-24.39,-22.92],[6.22,7.88,-21.24,-19.94],[7.87,9.43,-20.77,-19.31]],d=new tn,u=new Jt(1,1,1,t?6:9),p=new Zn(1,t?7:10,t?5:7),f=g("Stone"),m=g("Wood"),_=g();function g(v){let T;v&&(T=e("town"+v+".webp"),T.wrapS=T.wrapT=un,T.anisotropy=t?1:4,T.needsUpdate=!0);let U={map:T||null,vertexColors:!0,side:ut};return t?new xt(U):new ln({...U,roughness:.89})}function h(v,T,U){let I=[],V=[],$=[],Z=[],ue=[],be=bt(),Me=bt(),fe=new ke,Pe=new an,Q=new ot,ye=new dt,Re=new hn;function De(Ne,Ge,st,lt,vt,ct=1,qe=1,tt=1,gt=0,Je=0,Mt=0){let Nt=Ne.attributes.position,Ft=Ne.attributes.normal;gt.isQuaternion?Pe.copy(gt):Pe.setFromEuler(Re.set(gt,Je,Mt,"YXZ")),Q.compose(be.set(st,lt,vt),Pe,Me.set(ct,qe,tt)),ye.getNormalMatrix(Q);let Qt=I.length/3;fe.set(Ge);for(let zt=0;zt<Nt.count;zt++){be.fromBufferAttribute(Nt,zt).applyMatrix4(Q),Me.fromBufferAttribute(Ft,zt).applyNormalMatrix(ye),I.push(be.x,be.y,be.z),V.push(Me.x,Me.y,Me.z);let qt=.9+.1*Me.y;Z.push(fe.r*qt,fe.g*qt,fe.b*qt),T.map&&$.push((Bp(Me.x)>.7?be.z:be.x)*.83,(Bp(Me.y)>.7?be.z:be.y)*.83)}if(Ne.index)for(let zt of Ne.index.array)ue.push(zt+Qt);else for(let zt=0;zt<Nt.count;zt++)ue.push(Qt+zt)}let Ie=bt(),we=new an;function Ue(Ne,Ge,st,lt=.012,vt=0){let ct=Ie.subVectors(st,Ge).length();we.setFromUnitVectors(r_,Ie.normalize()),De(vt?d:u,Ne,(Ge.x+st.x)*.5,(Ge.y+st.y)*.5,(Ge.z+st.z)*.5,lt,ct,vt||lt,we)}function Le(){if(!ue.length)return;let Ne=new nt;for(let[st,lt,vt]of[["position",I,3],["normal",V,3],["color",Z,3],["uv",$,2]])lt.length&&Ne.setAttribute(st,new We(lt,vt));Ne.setIndex(ue);let Ge=new et(Ne,T);return Ge.name=U,Ge.receiveShadow=Ge.castShadow=!0,v.add(Ge),I=V=$=Z=ue=null,Ge}return{shape:De,rod:Ue,close:Le,box:(...Ne)=>De(d,...Ne),oval:(...Ne)=>De(p,...Ne)}}let w=h(a,f,"Gradini consunti"),A=h(a,_,"Il lavoro interrotto"),y=h(l,m,"Cavalletti e sostegni"),b=h(l,_,"Fiori, fettucce e fronde");for(let[v,T]of[1.525,1.016,.87,.728].entries()){let U=2.36-v*.103,I=(v+1)*.152;w.shape(new ms(U,.158,T,1,.012),[15320485,16111800,15717044,16770758][v],-6.176,I-.079,24.53-T/2),w.shape(new ms(U+.021,.04,.103,1,.008),16574154,-6.176,I-.019,24.551-T);for(let V=0;V<=2;V++)w.box(10191213,-6.98+V*.719+v*.085,.15+v*.152,24.52-T/2,.006,.003,T-.137)}w.close();function M(v,T,U,I,V,$,Z=!0){let ue=t?16:24,be=t?7:10;v.shape(new Jt(V*.96,V*.72,$,ue,1,!0),9593147,T,U+$*.5,I),v.shape(u,5715488,T,U+$*.53,I,.86*V,.02,.86*V);function Me(fe,Pe){let Q=yo*fe/ue,ye=V*(.75+.248*Pe/be)+.003*jn((fe+Pe)*vr);return bt(T+yt(Q)*ye,U+.009+($-.01)*Pe/be,I+jn(Q)*ye)}for(let fe=0;fe<ue;fe++)v.rod(7357479,Me(fe,0),Me(fe,be),.0062);for(let fe=0;fe<=be;fe++)for(let Pe=0;Pe<ue;Pe++){let Q=Me(Pe,fe),ye=Me(Pe+1,fe);v.rod([12158541,13144149,13739118,12090947][(Pe+3*fe)%4],Q,ye,fe===be?.011:.0075)}if(Z)for(let fe=0;fe<20;fe++){let Pe=Q=>bt(T+jn(Q)*V,U+$+yt(Q)*V*1.14,I);v.rod(11433029,Pe(fe*vr/20),Pe((fe+1)*vr/20),.012)}}M(A,-7.018,.152,23.315,.166,.178);for(let v=0;v<5;v++){let T=-7.02+.078*yt(1.9*v),U=.288+v*.014,I=23.32+.076*jn(1.9*v);A.oval([9321782,Xc,9600088,14659707,10110270][v],T,U,I,.067,.067,.058,.17*v)}for(let v of s)A.rod(10186306,bt(-7.015,.274,23.33),bt(-7.1+v*.06,.578,23.333+.03*v),.004);let N=bt(-7.02,.377,23.39);A.close();let B=15319693;function E(v,T,U,I,V){for(let $ of s){for(let Z of s)y.rod(B,bt(v+$*(U*.5-.035),0,T+Z*(I*.5-.035)),bt(v+$*(U*.5-.09),V-.048,T+Z*(I*.5-.06)),.061,.058),b.shape(u,5650725,v+$*(U*.5-.072),V+.002,T+Z*(I*.5-.069),.008,.005,.008);y.box(13209702,v,V-.091,T+$*(I*.5-.064),U-.134,.093,.037),y.box(B,v+$*(U*.5-.064),.178,T,.04,.045,I-.077)}for(let $=-1;$<2;$++)y.box(B,v,V-.026,T+$*I/3,U,.052,I/3-.004)}E(6.65,20.36,.63,.54,.408),E(8.643,19.718,1.38,.607,.785),y.box(B,6.83,1.244,20.799,.083,2.489,.083);for(let v of s)v<0&&y.box(B,6.83,.046,20.799,.69,.092,.13),y.rod(B,bt(6.83+v*.285,.078,20.799),bt(6.83,.564,20.799),.051,.045),y.rod(B,bt(6.83,.08,20.799+v*.365),bt(6.83,.497,20.799),.049,.045);y.close(),M(b,9.004,.787,19.673,.215,.209),M(b,8.205,.787,19.711,.136,.146,!1);let x=new si(1,0);function P(v,T,U,I,V,$,Z=!1){let ue=t?5:7;for(let be=0;be<ue;be++){let Me=be*yo/ue,fe=new ke($).multiplyScalar(.7+r()*.45);v.shape(x,fe,T+.51*V*yt(Me),U+.21*V,I+.51*V*jn(Me),V*.48,V*.27,V*.59,-.34-r()*.36,Me,.32)}v.shape(x,Z?12752709:$,T,U+.31*V,I,.61*V,.55*V,.61*V)}function F(v,T,U,I,V){v.rod(6386242,T,U,.0034);for(let $ of s){let Z=T.clone().lerp(U,.54+.14*$);v.shape(x,5007927,Z.x+.014*$,Z.y,Z.z,.042,.013,.024,0,r()*yo,.38*$)}P(v,U.x,U.y,U.z,I,V)}let W=[Ca,s_,12470356,15838610,kp,6969470,15065790];for(let v=0;v<(t?23:37);v++){let T=v%4===0,U=T?8.21:9,I=(T?.128:.198)*Math.sqrt(r()),V=yo*r(),$=bt(U+I*yt(V),(T?1.048:1.168)-I*.53+.052*r(),19.68+I*jn(V));F(b,bt(U,.904,19.671),$,T?.031:.044,W[T?5:v%W.length])}for(let v=0;v<7;v++)F(b,bt(8.35,.796,19.73+.016*v),bt(8.64,.821,19.48+r()*.41),.039,W[v%W.length]);let k=v=>bt(6.83+v*3.13,2.312+.592*v-.403*yt(v*vr),20.8-1.49*v);for(let v=0;v<36;v++){let T=k(v/36);b.rod(7361839,T,k((v+1)/36),.013);for(let U=0;U<(t?3:5);U++){let I=r()*yo;b.shape(x,[3692338,5598006,7636037,10003546][(U+v)%4],T.x,T.y+jn(I)*.04,T.z+yt(I)*.04,.086,.011,.036,I,.38,.55*jn(I))}if(v%3===0)for(let U of s)P(b,T.x+U*.024,T.y-.061,T.z+U*.069,.053,W[~~(r()*W.length)])}for(let v=0;v<5;v++)b.shape(new Rn(.065,.008,5,11),11041350,6.83,2.282+v*.011,20.799,1,1,1,vr*.5);b.rod(3680802,bt(9.73,2.9,19.42),bt(9.989,2.9,19.32),.024);for(let[v,T]of[[.28,Xc],[.57,Ca],[.83,Xc]]){let U=k(v);for(let I of s){let V=bt(U.x+I*.077,U.y-.23-r()*.13,U.z+I*.035),$=bt(U.x+I*.069,U.y-.17,U.z+.033);b.rod(T,U,$,.038,.007),b.rod(T,$,V,.037,.006),b.shape(new Rn(.045,.009,5,13),T,U.x+I*.055,U.y+.006,U.z-.04,1.48,.74,.72,.32,.28,I*.19)}b.oval(T,U.x,U.y,U.z-.051,.027,.039,.028)}b.close();function X(v,T){let U=[],I=[],V=[];for(let[ue,be,Me,fe,Pe,Q]of T){let ye=U.length/3;for(let Re of[0,.38,.72,1])for(let De=0;De<=16;De++){let Ie=yo*De/16,we=U.length/3;U.push(ue+fe*Re*yt(Ie),be+.004,Me+Pe*Re*jn(Ie)),I.push(1,1,1,Q*(1-Re*Re)**3),Re&&De&&V.push(we-18,we-17,we,we-18,we,we-1)}}let $=new nt;$.setAttribute("position",new We(U,3)),$.setAttribute("color",new We(I,4)),$.setIndex(V);let Z=new et($,new Yn({side:ut,color:2299662,transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));v.add(Z)}X(a,[[-7.018,.152,23.315,.286,.275,.82],[-6.445,.152,23.459,.381,.264,.81],[-5.756,.152,23.422,.383,.277,.82],[-6.65,.608,24.008,.547,.222,.76],[-5.73,.608,24.01,.571,.214,.74],[-6.218,0,23.17,1.749,.677,.68]]),X(l,[[6.65,0,20.36,.636,.525,.66],[6.609,.408,20.417,.333,.286,.84],[7.62,0,20.79,.552,.451,.66],[8.6,0,20.31,.545,.462,.59],[8.65,0,19.74,1.016,.674,.51],[6.83,0,20.8,.522,.461,.64],[9.004,.785,19.67,.334,.296,.86],[8.205,.785,19.711,.243,.252,.82],[8.5,.785,19.772,.336,.213,.48]]);function D(v,T,U,I=!1,V=!1){let $=V?44:14,Z=new nt,ue=new on(new Float32Array(6*($+1)),3),be=[],Me=[],fe=new ke(U);for(let Q=0;Q<=$;Q++){for(let ye=0;ye<2;ye++){let Re=V?.77+.24*(Q%2):1+.22*yt(Q*.91+ye*.7);V&&[4,5,34,35,38,39].includes(Q)?Me.push(.4*Re,.193*Re,.084*Re):Me.push(fe.r*Re,fe.g*Re,fe.b*Re)}if(Q){let ye=Q*2;be.push(ye-2,ye-1,ye,ye,ye-1,ye+1)}}Z.setIndex(be),Z.setAttribute("position",ue),Z.setAttribute("color",new We(Me,3));let Pe=new et(Z,_);return Pe.frustumCulled=!1,Pe.receiveShadow=!0,v.add(Pe),(Q,ye,Re,De=.035,Ie=.018)=>{let we=Math.min(Q.y,ye.y)>.4?Ie:Ie*.5;for(let Ue=0;Ue<=$;Ue++){let Le=Ue/$,Ne=yt(vr*Le),Ge=Q.x+(ye.x-Q.x)*Le+we*yt(Re*2.35+6*Le)*Ne,st=Q.z+(ye.z-Q.z)*Le+we*yt(Le*7-Re*1.77)*Ne;if(V){let ct=.081*Ne;Ge+=.52*ct,st-=.86*ct}let lt=Q.y+(ye.y-Q.y)*Le-De*Ne,vt=V?.54+.067*yt(.43*Ue):I?1.31+.35*yt(Re+Le*6):.4+.85*yt(5*Le+Re*.42);for(let ct=0;ct<2;ct++){let qe=T*(ct-.5)*(V?.99+.038*yt(6.11*Le):1);ue.setXYZ(Ue*2+ct,Ge+qe*jn(vt),lt+qe*.21*yt(Le*4),st+qe*yt(vt))}}ue.needsUpdate=!0,Z.computeVertexNormals()}}let re=D(l,.033,Ca),j=D(l,.036,Ca,!0),pe=D(l,.029,o_,!0),me=D(l,.041,Xc),Te=D(a,.147,8928050,!1,!0),se=D(a,.079,9930107),ge=D(a,.0053,10370870,!0);function _e(v,T="Mazzo di fiori"){let U=new Rt;return v.add(U),[U,h(U,_,T)]}let[J,G]=_e(l);for(let v=0;v<(t?10:17);v++){let T=v*2.3999,U=.105*Math.sqrt(r());F(G,bt(-.18*U*yt(T),-.118+.037*r(),-.18*U*jn(T)),bt(U*yt(T),.2-.61*U+.04*r(),U*jn(T)),.038,W[(v+2)%7])}for(let v=0;v<5;v++)G.shape(u,13347696,0,.045+v*.006,0,.043,.005,.043);G.close();let[H,ae]=_e(l);F(ae,bt(0,-.076,0),bt(.002,.142,0),.044,Ca),F(ae,bt(.003,-.096,0),bt(-.04,.105,.032),.026,kp),ae.close();let[ce,te]=_e(a,"Ferri da maglia");te.rod(9657652,bt(-.17,-.017,.006),bt(.084,.065,-.01),.0044),te.rod(12555361,bt(.18,-.016,-.009),bt(-.084,.062,-.004),.0044),te.close();function ne(v,T,U,I,V,$){let Z=zr(T,t);return Z.root.position.set(U,I,V),Z.root.rotation.y=$,v.add(Z.root),Z}let O=ne(a,{id:5,gripL:1,gripR:1,kind:"elder",height:1.55,coat:6308929,skirt:3945782,accent:12102548,hair:10852484},-6.65,.152,23.859,2.6),R=ne(a,{id:6,gripL:1,kind:"elder",height:1.6,coat:3622473,skirt:4408395,accent:9602686,hair:12760997},-5.73,.152,23.855,3.21),K=ne(l,{id:7,gripL:1,gripR:1,kind:"woman",height:1.617,coat:9847091,skirt:6699317,accent:15321500},7.62,0,20.79,-1.797),ie=ne(l,{id:8,gripL:1,gripR:1,kind:"man",height:1.743,coat:4675653,skirt:4799794,accent:9652526},6.597,.408,20.422,.089),oe=ne(l,{id:9,gripL:1,gripR:1,kind:"woman",height:1.59,coat:4282478,skirt:4081241,accent:15848360},8.603,0,20.311,-2.62),ee=O.root.getObjectByName("Collo")?.children[0];if(ee){let v=[[.081,.223,.09,.079],[.077,.228,.091,.077],[.072,.232,.093,.076],[.069,.233,.094,.074],[.065,.234,.095,.073],[.057,.237,.097,.07],[.026,.249,.102,.056],[-.018,.251,.105,.043],[-.068,.235,.109,.032],[-.103,.204,.11,.029],[-.124,.171,.098,.019],[-.137,.128,.077,.014],[-.144,.101,.066,.007],[-.15,.058,.068,-.011],[-.162,-.035,.059,-.023]],T=[],U=[],I=[],V=28;v.forEach(([ue,be,Me,fe],Pe)=>{for(let Q=0;Q<=V;Q++){let ye=Q/V,Re=Pe/(v.length-1),De=ye*2-1,Ie=yt(vr*ye),we=jn(vr*ye),Ue=.0042*yt(31*ye+3*Re)+.0023*jn(18*ye-2.7*Re),Le=Ie**.72;T.push(-Me*we+.012*De*(1-Le)+Ue,(be-fe)*Le+fe+Ue*Ie,ue-.065*(1-Le)*(1-Re)+Ue);let Ne=new ke(Pe===2||Pe===3?11041357:15785920).multiplyScalar(.67+.21*Ie+30*Ue);U.push(Ne.r,Ne.g,Ne.b);let Ge=T.length/3;Q&&Pe&&I.push(Ge-V-3,Ge-V-2,Ge-1,Ge-V-3,Ge-1,Ge-2)}});let $=new nt;$.setAttribute("position",new We(T,3)),$.setAttribute("color",new We(U,3)),$.setIndex(I),$.computeVertexNormals();let Z=new et($,_);Z.castShadow=Z.receiveShadow=!0,Z.name="Fazzoletto di lino",ee.add(Z)}let Se=-1,Y=0,le=0,ve=0,de=(v,T,U)=>v+(T-v)*(1-i_(-U*(T>v?4.7:.87))),z=(v,T)=>v[T+"Hand"].getWorldPosition(bt()),S=bt(6.822,2.324,20.74),q=bt(6.87,2.29,20.78);function C(v,T,U,I={}){let V=Se<0?0:Mo(.25,bo(0,v-Se));Se=v;let $=I.elderA||0,Z=I.elderB||0,ue=I.youth||0;Y=de(Y,$,V),le=de(le,Z,V),ve=de(ve,ue,V);let be=Op(T+6.22,U+23.8),Me=Op(T-7.5,U+20.4);if(a.visible=be<38,l.visible=Me<38,a.visible){let fe=v%37.7,Pe=Ti(fe,0,6.7,1.3)+Ti(fe,28.7,36.85,1.8),Q=bo(Ti(fe,7.8,14.4,1.33),Ti(fe,21.8,26.8,1.2),Mo(1,1.39*Y+1.32*le)),ye=Ti(fe,13.2,23.6,1.4)*(1-Q),Re=jh((2.72-be)/1.07)*Ti((v+4)%11,1,6.2,.87)*(1-Q),De=zp(qc(T+6.65,-U-23.859)-2.6),Ie=zp(qc(T+5.73,-U-23.855)-3.21),we=yt(1.11*v)*.111,Ue=Pe*(1-Q)*(1-Re),Le=yt(7.6*v)*Ue,Ne=yt(4.4*v);O.pose(v,{sit:1,yaw:-.065-.637*Q-.49*ye+.19*Ue+we*(1-Q-Ue)+Re*.68*bo(-1,Mo(1,De)),pitch:.032+.39*Ue+.054*Ne*Y+.057*yt(v*1.3)-.099*Re-.06*ye,tilt:.022+.078*Q+.026*yt(v*.97),twist:-.12*Q-.19*ye,lean:.081+.135*Ue+.021*yt(v*1.46),armR:[-.33-.021*Le,.32,-.13],armL:[-.274+.034*Le,-.33,.102],elbowL:1.055+.133*Ue+.039*Le,elbowR:1.057+.122*Ue-.046*Le,smile:.06+.21*ye+.15*Q,talk:$});let Ge=Ti(fe,9.12,12.51,.91)+Ti(fe,24.09,26.34,.78),st=bo(Ge,Mo(1,1.31*le));R.pose(v,{sit:1,yaw:1.554*Q-.672-.335*ye+.067*yt(1.303*v)+Re*.86*(.67+bo(-.8,Mo(.92,Ie))),pitch:.051+.081*Ne*le-.109*Re+.086*yt(v*.67)-.064*ye,tilt:.07*yt(.69*v)+.06*ye-.109*Q,twist:-.16+.56*Q-.17*ye,lean:.065+.088*Q+.011*yt(2*v),armL:[-.34,-.16,.057],armR:[-.31-.29*st,.141,-.078-.16*st],elbowL:1.08+.042*yt(v*1.44),elbowR:1.07+.74*st+.058*st*Ne,smile:.055+.268*ye+.1*st,talk:Z});let lt=z(O,"left"),vt=z(O,"right"),ct=z(R,"left");ce.position.lerpVectors(lt,vt,.5),ce.rotation.set(-.073,-qc(vt.z-lt.z,vt.x-lt.x)+.051*Le,.031+.075*Le);let qe=O.root.localToWorld(bt(.003,.396,.628));Te(ce.position.clone().add(bt(.004,.031,-.001)),qe,v*.17,-.006,.002),ge(N,lt,v*.08,.041,.002),se(ct,ct.clone().add(bt(-.06,-.177,-.081)),v*.22,.009,.014)}if(l.visible){let fe=(v+3.1)%13.9,Pe=Ti(fe,1.28,7.4,1.79),Q=Ti(fe,8,12.7,1.28),ye=yt(1.78*v),Re=yt(6.08*v)*Pe,De=.5+.5*yt(2.5*v);ie.pose(v,{lean:.043+.024*Pe,twist:.035+.122*Q,sway:.025*yt(.87*v),yaw:.102+.766*Q+.054*ye,pitch:-.645+1.024*Q+.047*Re,armL:[-2.202-.026*Re,.021,.027],elbowL:.728+.047*Re,armR:[-1.184-.827*Pe-.064*Re,.162+.216*Pe,-.097+.161*Pe],elbowR:.91+.131*De-.17*Pe,talk:0,smile:.102+.26*Q}),K.pose(v,{lean:.108+.024*yt(v*1.9),twist:.23-.083*Q,yaw:-.14-.145*Q+.04*ye,pitch:-.767+.225*Q+.053*yt(v*4.44)*ve,tilt:.082*yt(v*.795),sway:.018*ye,armL:[-.495+.1*De,-.17,.109],elbowL:1.18+.115*De,armR:[-1.311-.532*Pe,-.064,-.096],elbowR:.69+.069*Re,smile:.076+.235*ve+.145*Q,talk:ue});let Ie=Ti((v+2.6)%18.7,9.8,15.8,1.83),we=Ti((v+.7)%7.74,.65,4.55,1.47);oe.pose(v,{lean:.193-.165*Ie+.04*we,twist:.209*Ie-.046*we,yaw:.094+.794*Ie+.043*ye,pitch:.328-.494*Ie+.048*we,tilt:-.043-.081*Ie,smile:.086+.24*Ie,armR:[-.35-.16*we,.134+.193*we,-.102+.145*we],elbowR:1.048+.22*we+.047*De,armL:[-.33-.047*De,-.274,.036],elbowL:1.25+.039*ye});let Ue=z(ie,"right"),Le=z(K,"right"),Ne=z(K,"left");re(S,Ue,v,.092,.008),j(Ue,Ue.clone().add(bt(-.098+.031*ye,-.333,.129)),v,.014,.028),pe(q,Le,v+.7,.15+.046*Q),me(Le,Ne,v,.152,.036),J.position.copy(z(oe,"left")),J.rotation.set(-.295,.42+ye*.077,.25),H.position.copy(z(oe,"right")),H.rotation.set(-.135+.815*we,.03,.064+.624*we)}}return C(0,0,-12),{update:C,blocks:c}}var{PI:kr,sin:Xt,cos:Qn,min:Zc,max:Jc,hypot:Gp}=Math,Hp=2*kr,ei=(...i)=>new xe(...i),$c=i=>Zc(1,Jc(0,i)),Yc=i=>$c(i)**2*(3-2*$c(i));function Wp(i,e,t=!1){let n=new Rt;n.name="Silvia \xB7 il lavoro al davanzale",n.position.set(Kn.x,0,-Kn.d),n.rotation.y=kr/2,i.add(n);let{width:r,top:s,bottom:o}=Kn,a=s-o,l=(s+o)/2,c=zr({id:4,kind:"silvia",height:1.617,coat:3430505,accent:11629636,skirt:6960694},t);n.add(c.root),c.root.position.set(.031,.457,-.43),c.root.rotation.set(.174,-.086,0,"YXZ");let d=812;function u(){return(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296}let p=[];function f(Y,le){let ve;Y&&(ve=e("town"+Y+".webp"),ve.wrapS=ve.wrapT=un,ve.needsUpdate=!0);let de={material:new xt({map:ve||null,vertexColors:!0,side:ut}),scale:le,xyz:[],col:[],n:[],uv:[],index:[]};return p.push(de),de}let m=f(),_=f("Wood",1.31),g=f("Stone",1.9),h=f("Louvre",.79),w=new tn,A=ei(),y=ei(),b=new ke,M=new an,N=new ot,B=new dt,E=ei(0,1,0),x=new Zn(1,t?5:7,t?3:4);function P(Y,le,ve,de,z,S,q=1,C=1,v=1,T=0,U=0,I=0){let V=Y.xyz.length/3,$=ve.attributes;T?.isQuaternion?M.copy(T):M.setFromEuler(new hn(T,U,I,"YXZ")),N.compose(ei(de,z,S),M,ei(q,C,v)),B.getNormalMatrix(N),b.set(le);for(let Z=0;Z<$.position.count;Z++){A.fromBufferAttribute($.position,Z).applyMatrix4(N),y.fromBufferAttribute($.normal,Z).applyMatrix3(B).normalize(),Y.xyz.push(A.x,A.y,A.z),Y.n.push(y.x,y.y,y.z);let ue=1-.59*Yc(-A.z/1.49);if(Y.col.push(b.r*ue,b.g*ue,b.b*ue),Y.scale){let be=Math.abs(y.x)>.64?A.z:A.x,Me=Math.abs(y.y)>.64?A.z:A.y;Y.uv.push(be/Y.scale,Me/Y.scale)}else Y.uv.push(0,0)}for(let Z=0;Z<ve.index.count;Z++)Y.index.push(V+ve.index.getX(Z))}let F=(Y,le,...ve)=>P(Y,le,w,...ve),W=(Y,...le)=>P(m,Y,x,...le),k=new Jt(1,1,1,t?5:7);function X(Y,le,ve,de=.004){let z=ve.clone().sub(le),S=le.clone().lerp(ve,.5),q=z.length();q>1e-5&&P(m,Y,k,S.x,S.y,S.z,de,q,de,new an().setFromUnitVectors(E,z.normalize()))}function D(Y,le,ve,de,z){let S=[[.001,0],[.65,.01],[.69,.13],[.9,1.08],[1,1.1],[1.01,1.32],[.935,1.35],[.87,1.34],[.84,1.2],[.02,1.128]].map(([q,C])=>new Ze(q*de,C*de));P(m,z,new cr(S,t?14:23),Y,le,ve),W(3153944,Y,le+1.23*de,ve,de*.84,de*.05,de*.84)}let re=[-1,1];for(let Y of re){let ve=function(z,S,q,C,v,T,U,I,V=0){F(z,S,Y*(r/2+.13+q*Qn(le)-v*Xt(le)),C,.129+q*Xt(le)+v*Qn(le),T,U,I,V,-Y*le)};F(g,15651759,Y*(r/2+.058),l,.042,.14,a+.09,.166),F(g,14729625,Y*(r/2+.146),l,.058,.051,a+.014,.102),F(_,11765594,Y*(r/2-.022),l,-.065,.077,a,.214),F(_,7754042,Y*(r/2-.055),l,.045,.02,a,.022);let le=Y>0?.16:-.042,de=Y>0?7509641:8232588;ve(h,de,.331,l,-.017,.65,a,.044);for(let z=0;z<20;z++)ve(h,de,.33,o+.1+z*.072,.025,.531,.063,.029,.42);for(let z of[.035,.629])ve(h,de,z,l,.019,.071,a,.085);for(let z of[o+.052,l-.07,s-.051])ve(h,de,.331,z,.023,.655,.091,.095);for(let z of[o+.216,s-.226])ve(m,3222569,.021,z,.072,.062,.157,.028),ve(m,3944747,.083,z,.082,.15,.044,.024);ve(m,4536113,.617,l+.077,.091,.042,.236,.026),F(_,9597007,0,l+Y*(a/2-.025),-.06,r,.048,.212),F(g,10385754,Y*.674,l,-1.211,.036,a,2.177)}F(g,15320734,0,s+.051,.085,r+.431,.128,.255),F(g,16639428,0,s+.153,.127,r+.541,.077,.343),F(g,16244413,0,o-.046,.025,r+.432,.128,.659),F(g,12424817,0,o-.112,.115,r+.34,.034,.34),F(_,6109477,0,o+.026,-.058,r-.106,.027,.257),F(g,10057309,0,l,-2.324,r,a,.062),F(g,8875862,0,2.718,-1.263,r,.037,2.136);for(let Y of[1.451,2.378]){F(_,15912861,0,Y,-2.148,r,.043,.436),F(_,16442041,0,Y-.043,-1.943,r,.052,.054);for(let le of re)F(_,6766891,le*.51,Y-.16,-2.198,.076,.279,.087)}for(let Y=0;Y<7;Y++){let le=-.547+.166*Y,ve=2.402,de=-2.094;P(m,8146997,new Jt(.047,.063,.178,10),le,ve+.089,de);for(let z of[ve+.007,ve+.173])P(m,13343585,new Jt(.08,.08,.019,10),le,z,de);P(m,[9459784,14926481,5863046,12222279][Y%4],new Jt(.067,.067,.14,10),le,ve+.09,de)}for(let Y of re)D(Y*.33,1.476,-2.15,Y<0?.154:.107,Y<0?11230779:12818788);for(let Y=0;Y<6;Y++)F(_,5257252,0,2.701,-.229-.39*Y,r,.074,.11);let j=10188613,pe=4076074;X(j,ei(-.62,s-.063,-.021),ei(.62,s-.063,-.021),.012);for(let Y of re){for(let le=0;le<5;le++)P(m,j,new Rn(.025,.003,4,10),Y*(.212+le*.086),s-.07,-.021,1,1,1,0,kr/2);X(pe,ei(.635*Y,l-.11,.016),ei(.515*Y,l-.11,.098),.009)}let me=ei(.519,o+.02,.175);D(me.x,me.y,me.z,.128,11228468),me.y+=.157;for(let Y=0;Y<22;Y++){let le=2.39996*Y,ve=(.102+.156*u())*(Y>16?.57:1),de=me.clone().add(ei(ve*Qn(le),.045+.189*u()+(Y>16?.23:0),ve*Xt(le)*.69)),z=me.clone().lerp(de,.58);if(z.y+=.037,X(4674345,me,z,.0037),X(5661496,z,de,.0029),Y<=16)for(let S=0;S<4;S++){let q=le+S*.65-1;W([6450749,4547637,5531958,4675117][Y%4],de.x+.036*Qn(q),de.y+.016,de.z+.026*Xt(q),.056,.004,.03,.19,-q,.23+.43*Xt(q))}else for(let S=0;S<9;S++){let q=S*2.39,C=de.clone().add(ei(.035*Qn(q),.005*S,.033*Xt(q)));for(let v=0;v<4;v++){let T=v*1.57+q;W(Y===21?9194033:[14631224,12857911,15952987][S%3],C.x+.01*Qn(T),C.y+.012*Xt(T),C.z+.006*Xt(T),.014,.011,.008,0,-q,T)}}}for(let Y=0;Y<3;Y++){let le=-.473+.087*Y,ve=.231+.028*Qn(Y);for(let z of[o+.025,o+.157])P(m,11761226,new Jt(.043,.043,.013,12),le,z,ve);let de=new ke([9650485,11962182,5074029][Y]);for(let z=0;z<11;z++)P(m,de.clone().multiplyScalar(.69+.35*u()),new Jt(.034,.036,.012,12),le,o+.037+.0108*z,ve);P(m,6503715,new Jt(.014,.014,.015,8),le,o+.157,ve)}function Te(Y,le,ve,de=!0){let z=new et(le,ve);return z.castShadow=de,z.receiveShadow=!0,Y.add(z),z}for(let Y of p){let le=new nt;for(let[ve,de,z]of[["position",Y.xyz,3],["normal",Y.n,3],["color",Y.col,3],["uv",Y.uv,2]])le.setAttribute(ve,new We(de,z));le.setIndex(Y.index),Te(n,le,Y.material)}let se=[];function ge(Y){let le=t?28:48,ve=t?25:38,de=new sn(1,1,le,ve),z=de.attributes.position,S=[];for(let C=0;C<=ve;C++)for(let v=0;v<=le;v++){let T=v/le,U=C/ve,I=C*(le+1)+v,V=Qn(Hp*(T*5.13+Y*.11-U*.257+U*U*.25)),$=Math.exp(-((U-.603)**2)*31),Z=.209+.298*$+.021*U+.044*Xt(U*kr*1.54),ue=Y*(Z+(.611-Z)*T),be=s-.083-1.397*U+.016*Qn(Hp*T)*U-.024*Xt(kr*T),Me=-.009+.046*V*(1-.65*$)+.012*Xt(U*7)+U**6*.077;z.setXYZ(I,ue,be,Me);let fe=v===1||v===3||C===ve-1?9851452:Math.abs(U-.603)<.019?7815470:16375739;b.set(fe).multiplyScalar((.73+.24*V)*(.86+.14*Xt(U*11))),S.push(b.r,b.g,b.b)}de.setAttribute("color",new We(S,3)),de.computeVertexNormals();let q=new xt({side:ut,vertexColors:!0});Te(n,de,q),se.push({s:Y,p:z,base:z.array.slice(),cols:le+1,rows:ve})}ge(-1),ge(1);let _e=new sn(1,1,24,24),J=[];for(let Y=0;Y<=24;Y++)for(let le=0;le<=24;le++){let ve=le/24,de=Y/24,z=-.111+ve*.44+.014*Xt(kr*de),S=.062+Zc(.325,de*.975)+.013*Xt(ve*22)*de,q=o+.055-Jc(0,de-.334)*.526+.011*Qn(ve*18+de*3)-.033*de*Xt(kr*ve);_e.attributes.position.setXYZ(Y*25+le,z,q,S);let C=b.set(Y===20||Y===22||le===2?8602406:14271128).multiplyScalar(.82+.18*Qn(ve*24));J.push(C.r,C.g,C.b)}_e.setAttribute("color",new We(J,3)),_e.computeVertexNormals(),Te(n,_e,new xt({side:ut,vertexColors:!0}));let G=new Rt;n.add(G);let H=new xt({color:11893054});Te(G,new Rn(.107,.009,6,37),H);let ae=new xt({color:16047553,side:ut});if(typeof document<"u"){let ve=function(de,z,S){le.strokeStyle=S,le.lineWidth=2.2,le.beginPath();for(let q of[-1,1])le.moveTo(de*5-2,z*5-2*q),le.lineTo(de*5+2,z*5+2*q);le.stroke()},Y=document.createElement("canvas");Y.width=Y.height=160;let le=Y.getContext("2d");le.fillStyle="#fffbf6",le.fillRect(0,0,160,160),le.fillStyle="#64351b1a";for(let de=0;de<160;de+=2)le.fillRect(0,de,160,1),le.fillRect(de,0,1,160);le.translate(79,74),le.lineCap="round";for(let de=0;de<13;de++)ve(2-Math.floor(de*.415),8-de,"#446038");for(let de=0;de<5;de++)ve(de+1,3-de,"#495f41"),ve(-de-1,4-de,"#708348"),ve(de+1,2-de,"#738e52"),ve(-de-1,3-de,"#425d31");for(let de=-4;de<=4;de++)for(let z=-4;z<=4;z++){let S=Gp(z,de);S<=3.5+Qn(5*Math.atan2(z,de))*.79&&ve(z-3,de-5,S<1.6?"#e4b54a":S<2.8?"#d54932":"#93251c")}ae.map=new yn(Y),ae.map.colorSpace=Gt}Te(G,new Jo(.107,36),ae);let ce=new nt,te=new We(new Float32Array(24),3);ce.setAttribute("position",te);let ne=new Yo(ce,new eo({color:10240818}));ne.frustumCulled=!1,n.add(ne);let O=ei(),R=ei(),K=ei(),ie=0,oe=0,ee=-.02;function Se(Y,le,ve,de={}){let z=Gp(Kn.x-le,Kn.d-ve);if(le<Kn.x-1.2){n.visible=!1;return}if(n.visible=!0,c.root.visible=G.visible=ne.visible=z<=21,z>21)return;let S=Zc(.14,Jc(0,Y-ee));ee=Y;let q=$c(de.silvia||0);ie+=(q-ie)*(1-Math.exp(-S*29)),oe+=($c(q*3)-oe)*(1-Math.exp(-S*(q>oe?5:1.4)));let C=Yc(.52-.63*Qn(Y*2.165+.59*Xt(.43*Y))),T=(1-(.5+.5*Xt(.479*Y+.12))**3)*(1-oe*.83),I=Yc(1-z/5)*Yc(.15+.85*Xt(.58*Y+1.05))*Jc(-.38,Zc(.38,Math.atan2(ve-Kn.d,le-Kn.x)));c.pose(Y,{talk:ie,smile:.055+.165*oe,pitch:-.167+.38*T-.075*oe+.023*Xt(1.7*Y),tilt:.046*Xt(.88*Y)-.047,yaw:-.102+.092*Xt(.86*Y)+I,lean:.114+.063*T+.01*Xt(Y*1.9),twist:-.022+.039*Xt(.9*Y),sway:.012*Xt(.67*Y),armL:[-.405+.034*Xt(1.18*Y),-.21,.034],elbowL:1.32+.061*Qn(1.22*Y),armR:[-.446-.078*C,.402-.36*C,-.074-.102*C],elbowR:1.34+.515*C}),c.leftHand.getWorldPosition(R),n.worldToLocal(R),c.rightHand.getWorldPosition(O),n.worldToLocal(O),G.position.copy(R),G.position.x-=.081,G.rotation.set(-1.164,.13,-.11+.081*Qn(1.22*Y)),K.set(-.024,.033,.003).applyQuaternion(G.quaternion).add(G.position);for(let V=0;V<8;V++){let $=V/7;te.setXYZ(V,O.x*(1-$)+K.x*$,O.y*(1-$)+K.y*$-.011*Xt(kr*$),O.z*(1-$)+K.z*$)}te.needsUpdate=!0;for(let{s:V,p:$,base:Z,cols:ue,rows:be}of se){for(let Me=Math.floor(be*.61);Me<=be;Me++){let fe=Me/be,Pe=(fe-.61)**2,Q=Pe*(.31+.233*Xt(Y*2.23+fe*6+V)+.104*Xt(3.43*Y+fe*7));for(let ye=0;ye<ue;ye++){let Re=Me*ue+ye;$.setX(Re,Z[Re*3]+.025*Xt(Y*1.69+V)*Q),$.setZ(Re,Z[Re*3+2]+Q*(1-ye*.52/ue))}}$.needsUpdate=!0}}return Se(0,0,0,{}),{x:Kn.x,d:Kn.d,y:1.91,update:Se}}var Kc={a1:{line:"Guarda come le sta bene quel nastro.",duration:2.431,env:"046fff95ea3bffcbe716e99ddfd516fceecca550258642000"},a2:{line:"Me lo ricordo. Te lo legavo io.",duration:2.53,env:"07fefffad13bffb62ca1000004dedecd6dfa7ddbca666421000"},a3:{line:"Ti ricordi la prima volta che siamo andate al ballo?",duration:3.268,env:"02bfcf06ff86ecf817fffc5aedb409705a66adffdee9eda18ba67dcb9766630000"},a4:{line:"Non ha fatto in tempo a far buio, e gi\xE0 li chiamano.",duration:3.159,env:"06effd29f709efd2cffb4f922ec845deedbb811fb4aefcc823dedcaa98740000"},b1:{line:"Ne avevo uno anch\u2019io. Azzurro.",duration:2.681,env:"038ee9ff9cfc9da6123bfd7000000000004dfa543ef75fc2000000"},b2:{line:"E io ti dicevo, \xABPi\xF9 stretto, che devo ballare!\xBB",duration:3.792,env:"01cefff17bfa6bfdbca400000003fe624ee701995100000000af9afcec8ffffeb88786100000"},b3:{line:"Ho ancora le scarpe. Non mi entrano pi\xF9.",duration:3.114,env:"03bda73afffee8420499720058200000000003cfefffb5cfceb148fa4100000"},b4:{line:"Anche noi facevamo finta di non sentire.",duration:3.101,env:"04fd74dea987863000bf87ecffa9a517fb5ffeeded777fea23aab9b94100000"},c0:{line:"Tocca a te!",duration:1.049,env:"009fe24fec38fda864000"},c1:{line:"Non vale! Non mi hai preso!",duration:2.174,env:"0aeee6caa9a974310008ffffffed909ceda389752000"},c2:{line:"Uno, due... tre!",duration:1.698,env:"08ffffe89edfdca74000007deedcbcb100"},c3:{line:"Aspettami!",duration:1.146,env:"02e932efa06fdffca884000"},c4:{line:"Da capo!",duration:.805,env:"02fb3ffa088200000"},silvia0:{line:"",duration:13.869,env:"000000000cfeffffdffffffdfededccaa8998756665876554322100000006ceffec7bfdc785efffc765c9c989aaaaa877687876655432111100000000014addba85bfffffffdffffedceffffdb732558a8986543211000008ffdba66568ffffffb8efeeda75acbbabeeeebac88764432221000000000000000000000000000000000000000000000000000"},silvia1:{line:"",duration:14.046,env:"000000019ffffffffdcc99765334cfffffffceebb685633211100001aefa8638edcddcdcb998998644cffeb855dcbaaba97865655543210110000000000000006cddb76ffffffffeffffd889a876778865555436543332220000012ffdca64dffffffeebbdec98797a99aabba9645542210010000000000000000000000000000000000000000000000000000"},y1:{line:"Fallo un po\u2019 pi\xF9 lungo. Domani me lo metto fra i capelli.",duration:3.063,env:"001fcbefc2f804dcbfffa8840003ddfdfffcbacc05a15bb2680ac975431000"},y2:{line:"Aspetta! Manca un fiore da questa parte.",duration:2.29,env:"07d44cfb0aeffdfbbefa12efefaa1f91971bda41654000"}};var{cos:a_,sin:Xp,hypot:zi,min:Ra,max:Qh,exp:ab,abs:lb}=Math,Qc=i=>Ra(1,Qh(0,i)),jc=i=>Qc(i)**2*(3-2*Qc(i)),l_=[[[.27,"Filo di lino,"],[2.75,"non ti spezzare."],[5.92,"C\u2019\xE8 ancora luce,"],[8.65,"lasciami cantare."],[11.55,""]],[[.23,"Vola, vola,"],[2.55,"lontano, lontano."],[6.15,"La sera scende"],[8.84,"sopra la mia mano."],[11.82,""]]],qp=[["a1","b1","a2","b2"],["a3","b3"],["a4","b4"]];function Yp(i,e,t){let n=new Rt,r=new Rt;i.add(n,r);let s=Fp(n,e,t),o=Vp(n,e,t),a=Wp(r,e,t),l=Lp(i,e,t),c={elderA:[-6.65,-23.859],elderB:[-5.73,-23.855],youth:[7.62,-20.79],silvia:[a.x,a.d]},d={elderA:0,elderB:0,youth:0,child0:0,child1:0,child2:0,silvia:0},u={},p={},f={},m=[],_=[],g=[],h=0,w=0,A=0,y=null,b=0,M=0,N="",B=0,E=0,x=0,P=0,F=0,W=.65,k=0,X=0,D=0,re=[],j=null,pe=0,me=(te,ne)=>{let{env:O}=Kc[te];return O?.length?parseInt(O[Math.floor(ne*20)]||"0",16)/15:Qc(.48+.42*Xp(ne*25))};function Te(te){if(p[te]||!y?.ctx)return;p[te]=!0;let ne="voci/"+te+".mp3";fetch(ne).then(O=>{if(!O.ok)throw Error(te);return O.arrayBuffer()}).then(O=>y.ctx.decodeAudioData(O)).then(O=>u[te]=O).catch(()=>{u[te]=null})}function se(te){if(c[te])return c[te];let ne=s.children[+te.slice(-1)].position;return[ne.x,-ne.z]}function ge(te,ne){return .86*(a_(A)*(te-h)-Xp(A)*(ne-w))/Qh(1.7,zi(te-h,ne-w))}function _e(te,ne){return jc(1-(te-1.6)/(ne-1.6))/(1+.018*te*te)}function J(te,ne,O,R,K){Te(ne);let ie=u[ne],oe=y?.ctx;if(ie===void 0&&oe&&b-(p["wait"+ne]??=b)<2.5)return!1;let ee=f[te]={key:ne,actor:O,time:b,dur:Kc[ne].duration,radius:R,volume:K,tick:b,offset:0},[Se,Y]=se(O),le=K*_e(zi(Se-h,Y-w),R);if(ie&&oe?.state==="running"&&oe.createStereoPanner){let ve=oe.createBufferSource(),de=oe.createGain(),z=oe.createStereoPanner(),S=oe.createBiquadFilter();S.type="lowpass",S.frequency.value=6700,S.Q.value=-.3,ve.buffer=ie,ve.connect(S),S.connect(z),z.connect(de),de.connect(y.world),de.gain.value=le,z.pan.value=ge(Se,Y),ve.start(),Object.assign(ee,{src:ve,g:de,pan:z,lp:S,begin:oe.currentTime})}else y?.media&&(ee.media=y.media(ne,le));return!0}function G(te){let ne=f[te];if(ne){if(ne.src){let O=ne.g.context.currentTime;ne.g.gain.setTargetAtTime(0,O,.045);try{ne.src.stop(O+.23)}catch{}}ne.media&&y.release(ne.media),delete f[te]}}function H(te){let ne=b-te.time;if(te.media){if(te.media.ended)return te.dur;if(te.media.currentTime>te.offset+.015&&(te.offset=te.media.currentTime,te.tick=b),b-te.tick<.81&&te.offset>.001)return te.offset}if(!te.src||te.noDevice)return ne;let O=y.ctx.currentTime-te.begin;if(O>te.offset+.015&&(te.offset=O,te.tick=b),b-te.tick>1.3){te.noDevice=!0;try{te.src.stop()}catch{}return ne}return O}function ae(te){let ne=f[te];if(!ne)return null;let[O,R]=se(ne.actor),K=zi(O-h,R-w),ie=H(ne);if(ie>=ne.dur||K>ne.radius+2)return G(te),null;let oe=te==="song",ee=te==="kids",Se=_e(K,ne.radius);if(ee&&(f.women||f.young)&&(Se*=.21),ee&&f.song&&(Se*=.29),ne.src){let Y=y.ctx.currentTime;ne.pan.pan.setTargetAtTime(ge(O,R),Y,.08),ne.g.gain.setTargetAtTime(ne.volume*Se,Y,.061),ne.lp.frequency.setTargetAtTime(Qh(1350,8900-543*K),Y,.09)}if(ne.media&&(ne.media.volume=Qc(ne.volume*Se)),d[ne.actor]=me(ne.key,ie),Se<(oe?.087:ee?.075:.12))return null;if(oe){let Y="";for(let[le,ve]of l_[+ne.key.slice(-1)])ie>=le&&(Y=ve);return Y?["Silvia",Y]:null}return[ee?"In piazza":te==="young"?"I preparativi":ne.actor==="elderA"?"Rosa":"Agnese",Kc[ne.key].line]}function ce(te,ne,O,R,K,ie,oe,ee=!1){h=ne,w=O,A=R,y=K;let Se=performance.now()*.001;oe>0&&(b+=M?Ra(.55,Se-M):0),M=Se,n.visible=ie&&zi(h,w+17)<(t?34:49),r.visible=ie&&zi(h-a.x,w-a.d)<(t?25:38),l(te,h,w,ie,(U,I,V)=>{let $=zi(I-h,V-w);$<9&&!ee&&y?.fx("passo"+(U+Math.floor(2*te))%4,.24*jc(1-$/9)/(1+.05*$*$),ge(I,V),U<2?1.12-.04*U:.955+.028*(U-2),6500)});let Y=zi(h-a.x,w-a.d),le=zi(h+6.23,w+23.78),ve=zi(h-7.5,w+20.4),de=zi(h,w+16.8),z=!ie||ee?"":Y<9.5&&h>-3.64&&h<4.2?"song":le<5.64&&w>-24.68?"women":ve<5.16&&h<9.95?"young":de<11.7?"kids":"";if(z!==N&&(z==="song"&&!f.song&&(D=Ra(D,b+.65)),z==="women"&&!f.women&&!re.length&&(k=Ra(k,b+.73)),z==="young"&&!f.young&&(X=Ra(X,b+.8)),B=b,N=z),!ie||ee){for(let U of Object.keys(f))G(U);re=[],j=null;for(let U in d)d[U]=typeof ee==="object"&&ee?ee[U]||0:0;return ie&&(n.visible&&(s.update(te,h,w,d),o.update(te,h,w,d)),r.visible&&a.update(te,h,w,d)),null}if(de<21)for(let U of["c0","c1","c2","c3","c4"])Te(U);if(le<11)for(let U of qp[x%3])Te(U);ve<12&&Te("y"+(1+P%2)),Y<16&&Te("silvia"+E%2);for(let U in d)d[U]=0;let S=ae("women")||null,q=ae("song"),C=ae("young"),v=ae("kids"),T=S||q||C||v;if(z==="song"&&!f.song&&b>=D&&b-B>.14&&J("song","silvia"+E%2,"silvia",13.4,1.08)&&(E++,D=b+f.song.dur+(E%2?3.5:15)),z==="women"&&!f.women&&b>=k&&b-B>.34){re.length||(re=qp[x%3].slice());let U=re[0];J("women",U,U[0]==="a"?"elderA":"elderB",8.4,.95)&&(re.shift(),k=b+f.women.dur+(re.length?U[0]==="a"?.44:.89:6.41),re.length||x++)}else le>10&&re.length&&(re=[],x++,k=b+1);if(z==="young"&&!f.young&&b>=X&&b-B>.33&&J("young","y"+(1+P%2),"youth",8.4,.91)&&(P++,X=b+f.young.dur+(P%2?8.23:21.75)),n.visible){s.update(te,h,w,d),o.update(te,h,w,d);for(let U=0;U<s.children.length;U++){let I=s.children[U],V=I.userData,[$,Z]=se("child"+U),ue=zi($-h,Z-w);if(m[U]!==void 0&&m[U]!==V.step&&ue<12){let be=(U===2?.32:.18)*jc(1-ue/12)/(1+.05*ue*ue);y?.fx("passo"+(V.step+U)%4,be,ge($,Z),1.22+.047*U+Math.random()*.08,5800)}U===2&&g[U]!==void 0&&V.jump!==g[U]&&ue<8&&(y?.fx("passo3",.2*jc(1-ue/8),ge($,Z),2.6,7900),z==="kids"&&ue<5&&!f.kids&&b-pe>17&&(pe=b,W=b+.25,j="c2")),V.tag!==_[U]&&_[U]!==void 0&&z==="kids"&&b>W-1.1&&!f.kids&&(W=b,j="c0"),m[U]=V.step,_[U]=V.tag,g[U]=V.jump}if(z==="kids"&&!f.kids&&b>=W&&b-B>.18){let U=["c0","c1","c3","c2","c4","c3","c0","c1","c4","c2"],I=j||U[F%U.length],V={c0:0,c1:1,c2:2,c3:0,c4:2}[I];J("kids",I,"child"+V,14.4,1.04)&&(j||F++,j=I==="c0"&&U[F%U.length]!=="c1"?"c1":null,W=b+f.kids.dur+(I==="c0"?.64:4+Math.random()*4.7))}}return r.visible&&a.update(te,h,w,d),T}return{update:ce,blocks:o.blocks,cantora(t,u){r.visible=true;n.visible=false;a.update(t,-1.96,3.04,{silvia:me("silvia0",u)})}}}function Zp(i,e){let{box:t,cyl:n,rod:r,ring:s,block:o,wood:a,linen:l,metal:c}=i,d=Math.PI,u=[-1,1],p=14721386,f=16768939,m=9855811,_=4800052,g=12948297,h=15849647,w=10761766,A=2704982,y=14721096,b=7372892,M=[w,A,y,h,b];function N(E,x,P,F=.012){n(c,_,E,x,P,F,F,.026,0,d/2)}function B(E,x,P,F,W){n(a,f,E,x+.5*F,P,.028,.028,F),n(l,W,E,x+.51*F,P,.056,.056,F*.74);for(let k of[.11,.89])n(a,p,E,x+k*F,P,.062,.062,.019)}if(e===3){o(-2.31,-.26,3.52,5.7);for(let x of u){let P=-1.3+x*.912;for(let F of[3.78,5.55]){t(a,p,P,1.03,F,.119,2.06,.137),t(a,m,P,.09,F,.151,.18,.165),t(a,f,P,2.018,F,.145,.045,.16);for(let W of[.26,.936,1.936])N(P,W,F-.071,.016)}for(let F of[.25,.936,1.91])t(a,F===.936?f:p,P,F,4.68,.109,.11,2.03);for(let F of[4.07,5.26])r(a,p,P,.28,F,P,.73,F<5?3.78:5.55,.04);t(a,m,P,1.3,4.06,.065,1.19,.056,0,0,-.067),t(a,p,-1.3+x*.245,.186,4.43,.094,.04,1.65,0,0,.119),r(l,h,-1.3+x*.245,.18,4.475,-1.3+x*.245,.716,4.475,.012)}for(let x of[3.78,5.55])for(let P of[.263,1.918])t(a,p,-1.3,P,x,1.98,.096,.088);for(let[x,P]of[[3.75,.854],[5.55,.831],[4.475,1.824]]){r(a,f,-1.3-1.061,P,x,-1.3+1.061,P,x,.078);for(let F of u)r(a,m,-1.3+F*.969,P,x,-1.3+F*1.013,P,x,.115),r(c,_,-1.3+F*1.063,P,x,-1.3+F*1.078,P,x,.045);x===5.55&&r(l,h,-1.3-.705,P,x,-1.3+.705,P,x,.117)}for(let x=0;x<12;x++)t(c,_,-1.3+1,.854,3.75,.037,.032,.247,0,0,x*d/12);r(a,p,-1.3+1.02,.854,3.75,-1.3+1.02,.615,3.6,.022);for(let x of u){let P=4.475+x*.086,F=.96+x*.072;for(let W of u)r(l,h,-1.3+W*.735,1.815,4.475,-1.3+W*.735,F+.23,P,.008),t(a,f,-1.3,F+.23*W,P,1.57,.037,.04);for(let W=0;W<26;W++)t(l,h,-1.3-.68+W*.0544,F,P,.006,.427,.007)}for(let x of[.803,1.114])t(a,p,-1.3,x,4.034,1.829,.061,.074);for(let x=0;x<61;x++){let P=-1.99+x*.023;t(a,f,P,.954,4.034,.006,.278,.013);let F=x%2?.897:1.022,W=x%12<2?A:x%12===3?w:h;for(let k of u){let X=k<0?3.942:5.55,D=(k<0?.937:.954)-F,re=X-4.475;t(l,W,P,F+D/2,4.475+re/2,.011,.005,Math.hypot(re,D),0,0,Math.atan(D/re))}}t(l,h,-1.3,.938,3.843,1.402,.013,.243),t(l,h,-1.3,.653,3.656,1.402,.414,.022),r(l,h,-1.3-.7,.854,3.75,-1.3+.7,.854,3.75,.094);for(let[x,P,F]of[[.476,A,.025],[.511,w,.012],[.55,w,.028],[.611,A,.066],[.667,y,.009],[.697,A,.015],[.769,w,.013]])t(l,P,-1.3,x,3.642,1.4,F,.006);for(let x=0;x<19;x++)t(l,h,-1.3-.648+x*.072,.61,3.637,.025,.025,.005,.785);for(let x=0;x<38;x++)t(l,h,-1.3-.677+x*.0365,.421,3.655,.015,.059+.01*Math.sin(x),.013,.055*Math.sin(x));o(-2.03,-.99,3.025,3.39),t(a,p,-1.51,.447,3.208,1.045,.073,.337);for(let x of u)t(a,f,-1.51+x*.389,.21,3.208,.071,.424,.276,.108*x),r(a,m,-1.99,.165,3.208,-1.03,.165,3.208,.032);o(1.795,3.43,3.03,3.94),t(a,p,2.54,.434,3.47,1.37,.107,.326);for(let x of u){for(let P of u)r(a,p,2.54+x*.524,.45,3.47+P*.104,2.54+x*.61,.018,3.47+P*.275,.035);r(a,p,2.749,.435,3.47+x*.113,2.749,1.124,3.47+x*.113,.033)}for(let x of[.456,.482])s(a,p,2.749,1.03,3.47,x,.019);n(a,m,2.749,1.03,3.47,.081,.081,.328,0,d/2);for(let x=0;x<14;x++){let P=Math.cos(x*d/7),F=Math.sin(x*d/7);r(a,p,2.749,1.03,3.47,2.749+P*.457,1.03+F*.457,3.47,.013),r(a,f,2.749+P*.21,1.03+F*.21,3.47,2.749+P*.29,1.03+F*.29,3.47,.021)}r(a,p,2.002,.462,3.47,2.002,1.786,3.47,.024),r(c,_,2.002,1.101,3.31,2.002,1.101,3.61,.022),n(l,w,2.002,1.101,3.47,.065,.065,.166,0,d/2);for(let x of u)r(l,h,2.002,1.101+x*.059,3.47,2.494,1.03+x*.392,3.47,.006);n(l,h,2.002,1.526,3.47,.132,.053,.305),n(l,h,2.002,1.747,3.47,.022,.132,.139),n(l,w,2.002,1.49,3.47,.106,.093,.041),B(2.178,.486,3.402,.218,b),o(2.026,3.78,5.12,5.917),t(a,m,2.9,.326,5.52,1.735,.631,.777),t(a,p,2.9,.68,5.52,1.79,.089,.824);for(let x of u)t(c,_,2.9+x*.593,.376,5.119,.063,.68,.027);t(c,g,2.9,.555,5.113,.13,.17,.034);for(let x=0;x<4;x++)t(l,M[x],3.285,.767+x*.086,5.48,.757,.086,.528,0,.063*Math.sin(x)),B(2.265+.149*x,.725,5.36+.087*(x%2),.16+.033*x,M[4-x])}else if(e===2){o(-2.785,.152,3.788,4.877);let E=-1.306;for(let x of u){for(let P of u)t(a,p,E+1.091*x,.411,4.425+P*.302,.148,.822,.136),t(a,m,E+1.091*x,.047,4.425+P*.302,.163,.094,.149);t(a,p,E,.283,4.425+x*.302,2.463,.134,.086),t(a,f,E+1.091*x,.264,4.425,.102,.122,.779);for(let P of[.253,.307])N(E+1.091*x,P,4.052)}for(let x=0;x<4;x++)t(a,x===0?f:16369545,E,.866,4.104+x*.218,2.866,.138,.215);for(let x=0;x<10;x++)t(a,4993312,E-.95+.214*x,.936,4.083,.034,.005,.035);t(a,m,-.422,.772,3.883,.637,.228,.085);for(let x of u)r(c,_,-.422+.21*x,.76,3.823,-.422+.21*x,.76,4.422,.021);n(a,p,-.422,.778,3.878,.07,.07,.355,0,d/2),r(a,f,-.486,.567,3.754,-.353,1.005,3.754,.017);for(let x of u)r(a,m,-.422+x*.063,.778+x*.21,3.754,-.422+x*.07,.778+x*.233,3.754,.034);t(a,f,-1.244,.966,4.432,1.888,.06,.289,0,.024),t(a,m,-1.482,1.042,4.428,.363,.095,.087),t(c,_,-1.488,1.114,4.428,.024,.193,.079,.514),r(a,p,-1.37,1.053,4.428,-1.329,1.169,4.428,.023),r(a,p,-2.583,.962,4.135,-2.214,.962,4.376,.023),r(a,f,-2.264,1.003,4.244,-2.39,1.003,4.42,.068);for(let x=0;x<3;x++){let P=-.597+x*.129;r(a,p,P,.962,4.152,P,.962,4.281,.021),r(c,g,P,.962,4.254,P,.962,4.28,.022),t(c,_,P,.951,4.354,.019+x*.007,.013,.155)}for(let x=0;x<9;x++)s(l,14394721,-1.959+x*.112,.957,4.156+.044*Math.cos(x*4),.019,.004,x*.34);o(-3,-.743,5.605,5.879);for(let x=0;x<6;x++)t(a,x%2?p:f,-1.817,.095+.146*x,5.713,2.245,.142,.234);for(let x=0;x<6;x++)n(a,m,-2.801+.36*x,.095+.146*x,5.59,.018,.018,.01,0,d/2);t(a,p,-1.78,1.163,5.77,1.64,.058,.057),t(c,10065813,-1.78,.957,5.77,1.494,.104,.011);for(let x=0;x<36;x++)t(c,10065813,-2.45+.038*x,.912,5.77,.025,.025,.009,.781);for(let x of u)t(a,m,-1.78+.692*x,1.189,5.77,.048,.559,.056,.065*x);r(l,h,-2.457,1.387,5.77,-1.103,1.387,5.77,.008),t(a,f,-1.774,1.332,5.77,.038,.281,.024,-.487),o(1.818,3.374,2.315,5.743);for(let x of[3.039,4.99]){t(a,p,2.6,.726,x,1.41,.116,.116);for(let P of u){for(let F of u)r(a,f,2.6+P*.491,.711,x+F*.037,2.6+P*.522,.015,x+F*.288,.047);t(a,m,2.6+P*.484,.277,x,.073,.066,.48)}}for(let x=0;x<5;x++)t(a,x%2===0?f:p,2.342+x%2*.338,.813+Math.floor(x*.5)*.058,4+.054*Math.sin(x),.321,.058,3.273,0,.009*x);o(-3.99,-3.405,1.9,4.194);for(let x=0;x<8;x++){let P=1.867+.804*Math.abs(Math.sin(x*4.2));t(a,x%3?p:f,-3.72,.49*P,2.05+x*.276,.06,P,.243,.43/P)}}}var Jp=["Biblioteca di famiglia","La cucina","Bottega del falegname","Stanza del telaio"],Vr=Math.PI*.5,gn=[-1,1],{abs:ef,min:tf,max:Ia,cos:Pa,sin:Ts,exp:So,hypot:c_}=Math,u_=(i,e,t)=>new xe(i,e,-t);function $p(i,e,t){let n=new Rt;n.name="Interni",n.visible=!1,i.add(n);let r=[];return function(o){if(n.visible=o>=0,!(o<0)){r[o]||(r[o]=h_(o,n,e,t));for(let a of r)a&&(a.room.visible=a===r[o]);return r[o]}}}function h_(i,e,t,n){let r=new Rt;r.name=Jp[i],e.add(r);let s=[],o=new Map,a=9821+i,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=S=>S[Math.floor(l()*S.length)];function d(S,q,C=1,v={}){let T={vertexColors:!0,...v};if(S){let I=V=>{let $=t("town"+S+V+".webp");return $.wrapS=$.wrapT=un,$.anisotropy=n?1:4,$.needsUpdate=!0,$};T.map=I(""),n||(T.normalMap=I("N"),T.normalMap.colorSpace=In,T.normalScale=new Ze(.48,.48))}let U=n?new xt(T):new ln({roughness:.84,...T});return U.size=q,U.gain=C,o.set(U,{position:[],normal:[],color:[],uv:[],index:[]}),U}let u=d("Wood",1.48,1.9),p=d("Stone",1.52,3.1),f=d("Stucco",3.3,1.34),m=d(null,0,1),_=d(null,0,.92,{side:ut}),g=d(null,0,1,n?{}:{roughness:.32,metalness:.23}),h=d(null,0,1,{emissive:16746540,emissiveIntensity:3}),w=8738101,A=14194776,y=13404224,b=2629658,M=16770993,N=new tn,B=new xe,E=new xe,x=new an,P=new an,F=new hn;function W(S,q,C,v,T,U,I=1,V=1,$=1,Z=0,ue=0,be=0,Me=null){let fe=o.get(S),Pe=fe.position.length/3,Q=new ke(q).multiplyScalar(S.gain),ye=U.attributes.position,Re=U.attributes.normal,De=l(),Ie=l();Me?x.copy(Me):x.setFromEuler(F.set(be,ue,Z,"YXZ"));for(let we=0;we<ye.count;we++){if(B.fromBufferAttribute(ye,we),B.x*=I,B.y*=V,B.z*=$,E.fromBufferAttribute(Re,we),S.size){let qe=ef(E.y)>.7,tt=ef(E.x)>.7?B.z:B.x,gt=qe?B.z:B.y;S===u&&I>V&&I>$&&([tt,gt]=[gt,tt]),fe.uv.push(De+tt/S.size,Ie+gt/S.size)}else fe.uv.push(0,0);B.applyQuaternion(x),E.applyQuaternion(x);let Ue=B.x+C,Le=B.y+v,Ne=T-B.z;fe.position.push(Ue,Le,-Ne),fe.normal.push(E.x,E.y,E.z);let Ge=tf(4-ef(Ue),Ne,7-Ne),st=S===f||S===u?.86:1,lt=(1-.36*So(-Ia(0,Le)*5))*(1-.3*So(-Ia(0,3.55-Le)*3))*(1-.27*So(-Ia(Ge,0)*2.7)),vt=.51+.55*So(-.22*((Ue-1)**2+(Ne-6.8)**2))+.3*So(-.28*((Ue-3.9)**2+(Ne-3.1)**2)),ct=lt*st*vt*(E.y<-.5?.74:1.19);fe.color.push(Q.r*ct,Q.g*ct,Q.b*ct)}if(U.index)for(let we of U.index.array)fe.index.push(we+Pe);else for(let we=0;we<ye.count;we++)fe.index.push(Pe+we)}let k=(S,q,C,v,T,U,I,V,$,Z,ue)=>W(S,q,C,v,T,N,U,I,V,$,Z,ue),X=(S,q,C,v,T,U,I,V,$=0,Z=0)=>W(S,q,C,v,T,new Jt(U,I,V,n?10:16),1,1,1,$,0,Z),D=(S,q,C,v,T,U,I,V=0,$=0)=>W(S,q,C,v,T,new Rn(U,I,n?4:6,n?16:26),1,1,1,0,V,$),re=new xe(0,1,0),j=(S,q,C,v,T,U,I,V,$)=>{let Z=u_(U-C,I-v,V-T),ue=Z.length();W(S,q,(C+U)*.5,(v+I)*.5,(T+V)*.5,new Jt($,$,ue,n?6:10),1,1,1,0,0,0,P.setFromUnitVectors(re,Z.normalize()))},pe=(S,q,C,v,T,U,I=U,V=U)=>W(S,q,C,v,T,new Zn(1,n?9:16,n?6:10),U,I,V),me=(...S)=>s.push(S),Te=(S,q,C,v,T,U)=>{let I=new ea(v,T,U,1.7);return I.position.set(S,q,-C),r.add(I),I},se=(S,q,C,v,T,U)=>k(u,w,S,q,C,v,T,U),ge=[15521446,16769214,15518624,10342586][i],_e=(S,q,C,v,T,U)=>k(f,ge,S,q,C,v,T,U);k(u,12355677,0,3.62,3.5,8.2,.14,7.25);for(let S=0;S<8;S++){let q=S*.95+.17;se(0,3.435,q,8,.24,.145);for(let C of gn)se(C*3.8,3.26,q,.42,.111,.175),se(C*3.91,3.17,q,.26,.08,.15)}for(let S=0;S<4;S++){let q=S*1.75+.875,C=-3+S*2;for(let v=0;v<2;v++)_e(C,.89+v*1.78,-.09,2,1.78,.18),_e(-4.09,.89+v*1.78,q,.18,1.78,1.75)}for(let S of[0,1]){let q=(C,v,T,U,I,V,$,Z)=>S?k(C,v,4+I,U,3.2-T,Z,$,V):k(C,v,T+1,U,7+I,V,$,Z);for(let C of gn){let v=S?C>0?2.35:2.95:C>0?2.15:4.15;for(let T=0;T<2;T++)q(f,ge,C*(.85+v/2),.89+T*1.78,.1,v,1.78,.2)}q(f,ge,0,.455,.1,1.7,.91,.2),q(f,ge,0,3.27,.1,1.7,.58,.2),q(p,16769972,0,.907,-.055,2,.105,.39),q(u,w,0,3.016,-.026,1.96,.127,.15);for(let C of gn)q(u,A,.827*C,1.94,-.008,.112,2.06,.13),q(u,A,0,1.956+C*.98,.011,1.595,.08,.09),q(u,16763282,C*.414,1.93,.044,.023,1.925,.04);q(u,w,0,1.961,.013,.055,2,.095);for(let C=0;C<3;C++)q(u,A,0,1.48+C*.48,.045,1.58,.035,.048)}if(i===0||i===3){j(g,y,-.21,3.081,6.766,2.21,3.081,6.766,.023);for(let S of gn){pe(g,y,1+S*1.21,3.081,6.766,.046);let q=new sn(1,1,31,23),C=q.attributes.position;for(let v=0;v<C.count;v++){let T=C.getX(v),U=C.getY(v)+.5,I=Pa(26*T),V=1-So(-31*(U-.38)**2);C.setXYZ(v,1+S*(.926+T*(.135+.317*V)-.076*V),.279+U*2.788+.039*I*(1-U)**7,-6.752+(.03+.042*V)*I+.055*Ts(6*U))}q.computeVertexNormals(),W(_,i===0?10367009:15782290,0,0,0,q),D(g,y,1+S*.925,1.34,6.715,.112,.016,0,Vr),j(g,y,1+S*1.014,1.36,6.662,1+S*1.096,1.106,6.641,.007),X(g,y,1+S*1.096,1.049,6.641,.013,.037,.122)}}let J=new nt,G=[];for(let S=0;S<(n?380:750);S++){let q=l()*2;G.push(.22+l()*1.565-1.62*q,.985+l()*1.911-q,-7+q*2.147)}J.setAttribute("position",new We(G,3));let H=new vn({transparent:!0,depthWrite:!1,blending:Dr,uniforms:{t:{value:0}},vertexShader:`
 uniform float t;varying float a;
 void main(){vec3 p=position;p.x+=.05*sin(.77*t+p.z*6.);p.y+=.08*sin(.37*t+p.x*7.);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(4./(-mv.z),.85,2.6);a=.37*abs(sin(t+position.y*3.))*smoothstep(.5,2.,-mv.z);}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.78,.44,a*(1.-smoothstep(.03,.5,length(gl_PointCoord-.5))));}"}),ae=new ns(J,H);ae.onBeforeRender=()=>H.uniforms.t.value=performance.now()*.001,r.add(ae),Te(1,2.14,6.58,16768689,6.7,6.1),Te(3.63,2.25,3.2,16772820,5.65,6.2);let ce=new et(new Zn(25,32,16),new vn({side:Mn,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){vec3 d=normalize(dir);float a=atan(d.x,-d.z);
  float h=d.y+.061*sin(10.*a)+.026*sin(19.*a);
  vec3 c=mix(vec3(3.4,2.84,2.22),vec3(1.24,1.86,2.39),smoothstep(0.,.3,d.y));
  c=mix(vec3(.94,.84,.50),c,smoothstep(-.074,-.066,h));
  c=mix(vec3(.44,.46,.232),c,smoothstep(-.09,-.08,h+.064*cos(a*13.)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));ce.position.set(0,1.5,-3.5),r.add(ce);let te=new Rt;r.add(te);let ne=(S,q,C,v,T,U,I)=>{let V=new Yn({color:I}),$=new et(new si(1,1),V);$.position.set(S,q,-C),$.scale.set(v,T,U),te.add($)};for(let S=0;S<6;S++){let q=-6+S*2.32,C=13+l()*4;for(let v=0;v<3;v++)ne(q+l()*.7,-.25+l()*.77,C+l(),.4,1.35+l()*1.36,.38,c([8816210,10719582,7565633]))}for(let S=0;S<9;S++)ne(8+l()*4,-.25+l(),l()*14-2,.45,1.4+l()*.9,.38,7827524);for(let S of gn)k(u,w,S*3.975,.08,3.5,.06,.16,7),k(u,w,0,.08,3.5+S*3.47,8,.16,.061),k(u,A,S*.689,1.145,.083,.135,2.29,.172),k(u,w,S*.693,1.145,.184,.182,2.29,.054);let O=[10316604,14396272,12226149,8951941][i];for(let S of gn){for(let q of gn)se(3.971*S,1.75,3.5+q*3.47,.063,3.5,.062);k(u,O,S*3.975,.462,3.5,.037,.826,7),k(u,O,S*2.374,.462,.025,3.207,.826,.041);for(let q of[.171,.805,.874])k(u,q===.805?w:A,S*3.94,q,3.5,.082,.059,7),k(u,q===.805?w:A,S*2.412,q,.066,3.185,.057,.082);for(let q=0;q<8;q++)k(u,O,S*3.942,.493,.126+q*.963,.061,.632,.072);for(let q=0;q<4;q++)k(u,O,S*(1.009+q*.928),.493,.064,.071,.632,.057)}se(0,2.305,.119,1.655,.18,.207),se(0,2.41,.143,1.762,.055,.246),k(u,A,0,1.12,.048,1.24,2.24,.08);for(let S of gn)for(let q of[.57,1.661])se(S*.292,q,.095,.502,.891,.035),k(u,16038271,S*.292,q,.122,.427,.814,.038);k(g,b,.475,1.028,.154,.076,.248,.032),pe(g,y,.475,1.093,.202,.045);for(let S of[.42,1.86])k(g,b,-.443,S,.166,.368,.052,.024);function R(S,q,C){X(g,y,S,q+.017,C,.092,.074,.034),X(g,y,S,q+.106,C,.01,.031,.156),X(g,y,S,q+.197,C,.046,.031,.057),X(_,16770211,S,q+.312,C,.022,.024,.2),pe(h,16777164,S,q+.446,C,.013,.041,.013)}function K(S,q,C,v,T){me(S-C/2,S+C/2,q-v/2,q+v/2),k(u,A,S,T-.04,q,C,.08,v),se(S,T-.102,q,C-.059,.056,v-.06);for(let U of gn)for(let I of gn){let V=S+U*(C*.5-.119),$=q+I*(v*.5-.11);X(u,A,V,T*.4,$,.056,.034,T*.8),k(u,A,V,T-.18,$,.126,.209,.126);for(let Z of[.056,T-.3,T-.238])X(u,w,V,Z,$,.059,.062,.041)}}function ie(S,q,C=0){if(K(S,q,.45,.429,.454),C){for(let v of gn)se(S+.19*v,.717,q+.177*C,.05,.58,.04);for(let v of[.641,.83,.917])k(u,A,S,v,q+.177*C,.39,.059,.032)}}function oe(S,q,C,v=.23,T=12936761){let U=[[.002,0],[.23,0],[.29,.01],[.389,.47],[.33,.66],[.175,.82],[.172,.94],[.222,.991],[.14,.991],[.11,.84],[.01,.6]].map(([I,V])=>new Ze(I*v,V*v));W(m,T,S,q,C,new cr(U,16)),D(m,T,S+v*.348,q+v*.655,C,v*.209,v*.047);for(let I of[.51,.59])D(m,M,S,q+I*v,C,(.55-.354*I)*v,.013*v,0,Vr)}function ee(S,q,C,v){k(u,A,S,C-.039,q,v,.078,.419);for(let T of gn)j(u,w,S+T*v*.39,C-.296,q+.178,S+T*v*.39,C-.072,q-.117,.04)}function Se(S,q,C,v){let T=S===1,U=S===2;function I(V,$,Z,ue,be,Me,fe,Pe){k(V,$,q+(T?be:Z),ue,C+(T?Z:U?be:-be),T?Pe:Me,fe,T?Me:Pe)}me(q-(T?0:v/2),q+(T?.47:v/2),C-(T?v/2:U?0:.47),C+(T?v/2:U?.47:0)),I(u,5519910,0,1.435,.047,v,2.87,.072);for(let V of[.115,.56,2.93])I(u,A,0,V,.25,v+.066,.071,.498);I(u,w,0,.25,.245,v,.5,.42);for(let V of gn)I(u,A,V*.236*v,.325,.472,v*.44,.316,.031),I(u,w,V*.236*v,.325,.496,v*.389,.259,.024),I(g,y,V*.09,.371,.516,.036,.039,.046),I(u,11696466,V*(v-.09)/2,1.72,.249,.09,2.421,.4),I(u,A,V*(v-.09)*.5,1.72,.461,.048,2.27,.031);for(let V=0;V<6;V++){let $=.6+V*.386;I(u,13734738,0,$,.247,v,.041,.391);let Z=[8204833,9980718,10252354,4339497,3695971,5910060,11969650,9648436,4209202],ue=c(Z),be=.235+l()*.089;for(let Me=-v/2+.105;Me<v/2-.15;){let fe=.04+l()*.073;l()<.4&&(ue=c(Z),be=.226+l()*.098);let Pe=be+.029*l(),Q=.38+l()*.051;if(Me+fe>=v/2-.086)break;I(_,ue,Me+fe/2,$+.021+Pe*.5,Q-.125,fe,Pe,.25);for(let ye of[.186,.866])I(g,13410393,Me+fe/2,$+.021+Pe*ye,Q+.003,fe*.948,.008,.008);l()>.27&&(I(_,3679776,Me+fe/2,$+.021+Pe*.67,Q+.002,fe*.865,.049,.007),I(g,14988381,Me+fe/2,$+.021+Pe*.67,Q+.007,fe*.676,.007,.006)),Me+=fe+.004}}}if(i===0){for(let I=0;I<3;I++)Se(1,-4,1.06+I*2.094,2.059);Se(0,-2.667,7,1.62),Se(0,-.975,7,1.65),Se(0,2.968,7,1.68);for(let I of[-2.331,2.331])Se(2,I,0,2.26);K(-.829,4.504,2.314,1.146,.819),ie(-.91,5.371,1);for(let I of[-1.53,-.126])k(u,w,I,.637,4.032,.59,.184,.143),k(u,A,I,.64,3.946,.523,.128,.038),pe(g,y,I,.64,3.901,.035);R(-1.66,.819,4.228),Te(-1.661,1.274,4.24,16751946,.669,2.18);for(let I=0;I<4;I++){let V=.83+I*.072;k(_,M,.012,V+.031,4.284,.34,.055,.216);for(let $ of gn)k(_,[8402218,11366465,3232588,5515288][I],.012,V+.031+$*.032,4.284,.352,.012,.232)}pe(g,3484965,-1.236,.875,4.664,.064,.068,.064),X(g,y,-1.236,.935,4.664,.041,.041,.022),j(_,M,-1.236,.942,4.664,-1.413,1.331,4.73,.003);for(let I=0;I<19;I++){let V=I/18;j(_,16773847,-1.301-.105*V,1.084+.23*V,4.694+.035*V,-1.308-.105*V-.03*Ts(V*3.1415),1.111+.23*V,4.694+.035*V,.008)}for(let I of gn){k(_,7484196,-.848+I*.129,.849,4.67,.262,.059,.36,I*.089),k(_,M,-.848+I*.129,.876,4.67,.25,.021,.332,I*.089);for(let V=0;V<36;V++)l()}let S=3,q=5.59;me(2.584,3.416,5.174,6.006),X(u,A,S,.434,q,.086,.051,.765);for(let I of[.076,.754])X(u,w,S,I,q,.222,.272,.108);D(g,y,S,1.167,q,.431,.027,0,Vr),D(g,y,S,1.167,q,.39,.017,.335);let C=new Zn(.354,86,48),v=C.attributes.position,T=[];for(let I=0;I<v.count;I++){let V=v.getX(I)*15,$=v.getY(I)*19,Z=v.getZ(I)*15,ue=Ts(V+$*.49)+Pa($+Ts(V*2)+Z*.6)+.52*Pa(3*Z+$*1.94)+.44*Ts(Z*6.09-V*4.37)+l()*.49,be=new ke(ue>.51?15252596:ue>.15?12492126:5146749);T.push(be.r,be.g,be.b)}C.setAttribute("color",new We(T,3));let U=new et(C,new xt({vertexColors:!0}));U.position.set(S,1.167,-q),U.castShadow=U.receiveShadow=!0,r.add(U);for(let I=-2;I<=2;I++)D(g,y,S,1.167+.355*Ts(I*.383),q,.355*Pa(I*.383),.003,0,Vr)}else if(i===1){me(-3.48,-.45,5.863,7),k(p,13078884,-1.949,.134,6.477,3.04,.267,1.15),k(f,2365975,-1.949,.935,6.96,2.24,1.35,.105),W(f,16767916,-1.949,2.688,6.678,new Jt(.74,1.958,1.67,4).rotateY(.7854),1,1,.286);for(let v of gn){k(p,13868915,-1.949+v*1.201,.942,6.605,.314,1.427,.759);for(let T of[.395,1.498])k(p,M,-1.949+v*1.201,T,6.608,.437,.172,.809)}se(-1.949,1.689,6.571,2.951,.226,.962),k(p,M,-1.949,1.864,6.516,3.103,.145,1.076);for(let v of gn)oe(-1.949+1.308*v,1.937,6.211,.346,13005633);j(g,b,-1.949-1.23,1.426,6.422,-1.949+1.23,1.426,6.422,.023);for(let v of gn){let T=-1.949+.501*v;j(g,b,T,1.447,6.426,T,.992,6.426,.012),pe(g,v>0?12014624:b,T,.798,6.426,.268,.191,.259),D(g,b,T,.889,6.426,.241,.024,0,Vr);for(let U of gn)j(g,b,T+.229*U,.861,6.426,T,1.069,6.426,.015)}for(let v=0;v<12;v++){let T=-1.949+l()*1.726-.863,U=6.179+l()*.433;X(u,b,T,.343,U,.065,.052,.516,Vr,l()*.6),pe(m,14501155,T,.368,U,.073,.051,.067)}let q=Te(-1.949,.549,6.038,16740392,3.78,3.691),C=new et(new sn(1.829,.698),new vn({transparent:!0,depthWrite:!1,side:ut,blending:Dr,uniforms:{time:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;
   float rand(vec2 u){return fract(sin(dot(u,vec2(115.57,93.39)))*3716.544);}
   float noise(vec2 uv){vec2 a=floor(uv),b=fract(uv);b=b*b*(3.-2.*b);return mix(mix(rand(a),rand(a+vec2(1.,0.)),b.x),mix(rand(a+vec2(0.,1.)),rand(a+1.),b.x),b.y);}
   void main(){
    vec2 q=vec2(p.x*19.+p.y*sin(p.y*8.+time*3.),p.y*2.-time*2.1);
    float n=noise(q+.4*noise(2.*q))+.45*noise(q*3.4)+.23*noise(5.2*q);
    float f=max(0.,n-.23-1.16*p.y)*smoothstep(.0,.12,p.y)*smoothstep(.0,.1,min(p.x,1.-p.x));
    gl_FragColor=vec4(vec3(1.82,.83*f,.112*f),smoothstep(.0,.81,f));
   }`}));C.position.set(-1.949,.687,-6.146),C.onBeforeRender=()=>{let v=performance.now()*.001;C.material.uniforms.time.value=v,q.intensity=3.62+.26*Ts(9*v)+.32*Pa(v*16.15)},r.add(C),K(.416,3.815,2.135,.986,.787),ie(-.237,3.058,-1),ie(.998,4.618,1),ie(1.881,3.857);oe(-.348,.787,4.016,.344),oe(1.036,.787,3.82,.178,16768958);for(let v of gn)X(m,13998698,.581+v*.28,.812,3.53,.109,.089,.044);me(-4,-3.38,1.701,5.466);for(let v of[.523,1.231,1.92]){k(u,A,-3.744,v,3.569,.489,.097,3.76);for(let T=0;T<7;T++)oe(-3.731,v+.049,2.078+T*.485,.294+.146*l(),c([11228980,14728845,4946292]))}for(let v of[1.782,5.356])se(-3.807,1,v,.19,2,.097);ee(2.971,6.765,1.965,1.665);for(let v=0;v<3;v++){let T=2.483+.461*v;X(g,12869681,T,1.36,6.744,.208,.191,.112,0,Vr),D(g,y,T,1.36,6.68,.204,.013),X(g,7812113,T,1.36,6.676,.182,.182,.009,0,Vr),D(g,12869681,T,1.36,6.666,.141,.006),j(g,b,T,1.569,6.75,T,1.905,6.75,.024)}}else{Zp({box:k,cyl:X,rod:j,ring:D,block:me,wood:u,stone:p,clay:m,linen:_,metal:g},i);for(let S of[1.701,2.384]){ee(-2.102,6.749,S,3.036);for(let q=0;q<7;q++){let C=-3.329+q*.397;i===3?(X(u,A,C,S+.165,6.774,.071,.071,.33),X(_,c([12931639,11893829,5207156,16770238]),C,S+.157,6.774,.132,.132,.249)):q%3===0?oe(C,S,6.772,.234):(k(u,A,C,S+.116,6.74,.366,.23,.332),k(g,b,C,S+.126,6.567,.063,.069,.021))}}for(let S of[-2.59,2.59]){se(S,.421,.395,1.99,.842,.77),me(S-.995,S+.995,0,.784);for(let q of gn)k(u,A,S+q*.477,.454,.786,.882,.668,.048),pe(g,y,S+q*.152,.476,.827,.043);k(u,A,S,.861,.391,2.081,.084,.817),oe(S-.681,.903,.38,.313),R(S+.359,.903,.408)}}let Y=i===0||i===2;k(m,3679254,0,-.047,3.5,8,.081,7);let le=Y?34:22,ve=Y?7:19,de=8/le,z=7/ve;for(let S=0;S<le;S++)for(let q=0;q<ve;q++){let C=-4+de*(S+.5),v=z*(q+.5),T=1;for(let[I,V,$,Z]of s)T=tf(T,.56+.44*tf(1,c_(Ia(0,C-V,I-C),Ia(0,v-Z,$-v))*1.35));let U=new ke(Y?i===0?15509865:14069379:c([13272660,14914663,13269588,13930856])).multiplyScalar(T*(.84+.32*l()));k(Y?u:p,U,C,-.012,v,de-.005,.024,z-.004)}for(let[S,q]of o){if(!q.index.length){S.dispose();continue}let C=new nt;C.setIndex(q.index);for(let T of["position","color","normal","uv"])C.setAttribute(T,new We(q[T],T==="uv"?2:3));let v=new et(C,S);v.receiveShadow=!0,v.castShadow=S!==h,r.add(v)}if(i===0||i===1){
 // Vedute del borgo riprese dalla stessa scena tridimensionale.
 for(const right of [false,true]){
   const img=new Image()
   img.onload=()=>{
      const tex=new yn(img);tex.colorSpace=Gt
      const sky=new et(new sn(8.16,6.8),new Yn({map:tex,color:0xfff6e2,side:ut}))
      if(right){sky.position.set(6.7,1.63,-3.3);sky.rotation.y=-Math.PI*.5}
      else sky.position.set(1,1.58,-9.6)
      sky.material.color.multiplyScalar(2.35);sky.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\n diffuseColor.rgb+=vec3(.11,.085,.055);")}
      r.add(sky)
   }
   img.src='studio/'+(right?'vicolo':'colline')+'.webp'
 }
 te.visible=false
 if(i===0){const paper=document.createElement('canvas')
 paper.width=768;paper.height=520
 const pen=paper.getContext('2d')
 const g=pen.createLinearGradient(0,0,768,0)
 for(const [x,c] of [[0,'#e1c797'],[.26,'#ffefcf'],[.45,'#ead2a9'],[.5,'#916843'],[.55,'#eed5a9'],[.8,'#ffefcf'],[1,'#eed5a9']])g.addColorStop(x,c)
 pen.fillStyle=g;pen.fillRect(0,0,768,520)
 let z=1998
 const rng=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296)
 pen.fillStyle='#965d2910'
 for(let i=0;i<13000;i++)pen.fillRect(768*rng(),520*rng(),rng()*2,rng()*2)
 pen.strokeStyle='#4d2e20b3';pen.lineWidth=1.28
 pen.beginPath()
 for(let n=0;n<2;n++){
  for(let row=0; row<17-n*3;row++){
   let x=43+384*n+(row%6===0?32:0),y=55+25*row
   let end=338+384*n-rng()*(row%6===5?128:23)
   while(x<end){
    let a=15+37*rng()
    pen.moveTo(x,y)
    for(let j=0;j<a;j+=5){
     const l=rng()>.8?12:6
     pen.bezierCurveTo(x+10,y-l*1.7,x-5,y+5,x+5,y-2*rng());x+=5
    }
    x+=5+9*rng()
   }
  }
 }
 pen.stroke()
 const tex=new yn(paper);tex.colorSpace=Gt;tex.anisotropy=4
 const writing=new et(new sn(.512,.328),new ln({map:tex,roughness:.94}))
 writing.position.set(-.848,.891,-4.67)
 writing.rotation.set(-Math.PI*.5,0,Math.PI)
 writing.receiveShadow=true;r.add(writing)}
}
return o.clear(),{room:r,blocks:s,name:Jp[i]}}var As=[[-104,1147,936,.2,92,92,92,0,0],[-102,1136,931,15,90,104,69,0,0],[-98,1122,921,24,85,110,53,0,0],[-92,1100,900,32,80,114,34,0,0],[-85,1076,878,40,69,114,12,0,0],[-78,1051,853,46,51,112,-12,0,0],[-71,1025,833,50,35,112,-50,0,0],[-65,1004,814,54,24,114,-60,0,0],[-60,987,801,56,18,118,-67,0,0],[-56,972,786,57,15,118,-70,0,0],[-53,960,773,58,13,116,-72,0,0],[-51,952,767,59,12,117,-73,0,0],[-47,938,753,60,10,120,-74,0,0],[-43,923,740,61,8,121,-75,0,0],[-39,909,724,62,7,120,-76,0,0],[-34,891,705,63,6,118,-77,0,0],[-30,875,689,64,6,116,-78,2,0],[-27,864,679,64.5,5,114,-79,14,0],[-23,849,665,65,5,113,-81,21,0],[-19,832,649,65.7,5,112,-82,23,0],[-15,816,632,66,6,111,-84,22,0],[-10,796,611,67,7,110,-86,20,0],[0,758,575,68,7,109,-89,15,0],[10,719,542,68,9,108,-91,9,0],[18,686,522,67,11,107,-92,4,0],[25,659,510,66,12,107,-93,2,0],[32,631,488,65,12,109,-94,1,1],[38,606,464,65,11,113,-94,1,6],[45,578,440,65,10,115,-94,0,12],[53,545,412,65.5,10,114,-93,0,16],[64,500,369,66.2,10,111,-91,0,20],[76,451,326,66,11,108,-88,0,23],[87,406,279,65,13,102,-83,0,25],[97,365,238,64,15,95,-78,0,25],[104,337,215,63,15,90,-74,0,26],[111,300,192,62,16,94,-69,0,25],[119,242,152,61,16,96,-60,0,23],[128,176,112,60,15,92,-51,0,19],[137,121,78,59,14,85,-37,0,10],[146,67,48,42,12,66,-19,0,5],[151,46,33,24,15,44,1,0,0],[154,40,28,.1,21,21,21,0,0]],{sin:xn,cos:gi,exp:f_,abs:wo,max:ti,min:eu,PI:Gr,sqrt:db}=Math,je=(i,e)=>f_(-i*i/(e*e)),ze=(i,e,t)=>{let n=ti(0,eu(1,(t-i)/(e-i)));return n*n*(3-2*n)};function tu(i){let e=0;for(;e<As.length-2&&As[e+1][0]<i;)e++;let t=As[ti(0,e-1)],n=As[e],r=As[e+1],s=As[eu(As.length-1,e+2)],o=r[0]-n[0],a=(i-n[0])/o;return n.map((l,c)=>l+a*a*(3-2*a)*(r[c]-l)+o*a*(1-a)*((1-a)*(r[c]-t[c])/(r[0]-t[0])-a*(s[c]-l)/(s[0]-n[0])))}function nf(i,e){let[t,n,r,s,o,a,l,c,d]=e,u=xn(i),p=gi(i),f=wo(i),m=wo(u),_=ze(-103,-76,t)*ze(146,102,t),g=s+_*(4.3+3.25*je(t+53,24)),h=m*g,w=je(t-44,16),A=je(t+49,12),y=p>0?o+(a-o)*Math.pow(p,.91):o+(o-l)*p,b=ze(-47,-82,t)*ze(-104,-84,t)*ze(.7,1.92,f);y+=b*(36-o)*.34;let M=g*u+b*u*(2.8*je(t+80,17));if(p>0){let K=je(h-31,18)*je(t-24,14),ie=je(h-31,12.6)*je(t-25,6.4),oe=je(h-12,5.2)*je(t+21.6,6.4),ee=je(t+20,8.4),Se=je(h-43,10)*je(t-24,6),Y=je(h,21)*(1.9*je(t+47,3)+1.25*je(t+56,3)-1.5*je(t+51,1.65));y+=ze(0,.42,p)*((c+3*ee)*je(h,7.3+2.4*ee)+5.8*oe-1.5*je(h-10,2.9)*je(t+24,1.7)+7.3*je(h-43,19)*je(t-5,20)+5.2*je(h-47,16)*je(t-25,18)-8.6*K+4.8*ie-1.4*je(h-31,14)*je(t-33,2.4)+1.75*Se+3.6*je(h-34,22)*w+1*je(h-27,9)*je(t-19,1.7)-4.45*je(h-36,24)*je(t+49,30)-3.65*je(h-24,6)*A+Y-1.25*je(h,2.3)*je(t+36,5)+4*je(h-39,24)*je(t-70,31)+3.5*je(h-42,19)*je(t+76,12)+1.8*je(h-18,15)*je(t+70,10)-1.1*je(h-(16-(t+25)*.34),3.5)*je(t+42,14))}let N=ze(97,117,t),B=ze(.72,1.4,f)*ze(27,79,t),E=ze(1.78,2.1,f)*ze(-70,-14,t),x=ti(N,B,E),P=ti(E*(29+24*ze(-39,46,t))*ze(133,43,t),B*(16+1.04*d)*ze(148,78,t)),F=ze(64,123,t)*ze(151,117,t),W=je(t-117,15)*je(f,.85),k=x*ze(154,134,t)*(2.37*xn(i*14+1.75*xn(t*.12))+1.99*gi(i*16-t*.21)+1.45*xn(i*27-t*.22+2.8*xn(i*9+t*.07))+.64*xn(i*41+t*.38+xn(t*.18)*2.8)),X=(34+8*je(t-64,34))*ze(148,78,t)+3*je(f-1.8,.4),D=ze(.9,1.45,f)*ze(2.42,1.98,f)*ze(27,53,t)*ze(146,114,t);P+=D*(X-P),P+=5.7*je(f-1.96,.25)*je(t-41,15),P+=17.8*je(f-1.63,.24)*je(t-37,9),P-=3.55*je(f-1.34,.28)*je(t-67,26),M+=u*(P+k+F*4.3),y+=p*(x*6.2*ze(154,139,t)+k+F*1.42)-3.7*W;let j=534-16.3*je(t+19,30)-12*je(t+64,38)+10*ze(20,104,t)+M*(4.265+.15*je(t-28,26)-.17*ze(18,70,h)),pe=n-26*ze(18,104,t)*ze(148,108,t)+10*je(t+49,31);j+=M*(.27*ze(30,57,t)*ze(126,98,t)+.08*ze(87,123,t)),j-=M*(.33*ze(70,107,t)+.3*ze(108,133,t))*ze(.64,1.18,f);let me=862-3.87*y,Te=r,se=ze(-5,13,t)*ze(58,40,t);me+=se*ze(1.41,1.05,f)*ti(0,581+(f-.7)*196-me);let ge=ze(36,12,y)*ze(-45,-23,y)*ze(58,24,t)*ze(-37,-18,t);me+=(860-3.72*y-me)*ge,Te+=(621-t*3.47-Te)*ge;let _e=ze(31,11,y)*ze(-52,-25,y)*ze(-11,-26,t)*ze(-62,-48,t);Te+=(751-(t+26)*1.76-Te)*_e,me-=15*_e;let J=ze(-16,-52,t),G=ze(.69+.29*se-.24*J,1.26+.07*se-.265*J,f),H=ze(29,57,t)*ze(151,125,t),ae=ze(.58,.94,f);me+=H*ae*(735+282*(f-1)-me),t>33&&(me+=21*ze(35,48,t)*ze(1.73,1.32,f)),G*=1-.94*H*ze(1.38,1.04,f);let ce=ze(40,21,t)*ze(-48,-17,t)*ze(1.94,1.42,f);me-=ce*ti(0,me-780);let te=962+1.28*M+5*gi(.071*t)+8*xn(.061*M+.061*t),ne=305-t*1.35+13*xn(.08*M+.036*t)+11*xn(.052*M-.041*t)+6*gi(.107*M+.039*t)+64*ze(55,104,t),O=ti(ze(2.02,2.55,f)*ze(-87,-54,t),ze(1.4,2.05,f)*ze(68,114,t),ze(126,145,t));O=ti(O,ze(1.68,1.94,f)*ze(-75,-32,t)*ze(45,22,t)),O=ti(O,ze(949,1017,me)*ze(-82,-64,t)*ze(46,13,t)),t<4&&(O*=ze(-90,-66,t)),t<34&&(O=ti(O,ze(1.78,1.98,f)*ze(-72,-42,t)*ze(34,28,t)));let R=ze(18,32,t)*ze(63,47,t)*ze(1.36,1.7,f);return Te-=R*62,me+=ze(18,35,t)*ze(48,37,t)*ze(1.03,1.31,f)*ze(1.78,1.32,f)*71,O=ti(O,ze(1.76,1.95,f)*ze(-62,-26,t)*ze(43,24,t)),{x:M,y:t,z:y,u:j,v:pe,sx:me,sv:Te,bu:te,bv:ne,w:G,w2:O,hair:x,a:f}}function Kp(i,e,t,n){let r=new nt,s=[],o=[],a=[],l=[],c=[];for(let d=0;d<=t;d++)for(let u=0;u<=e;u++){let{x:p,y:f,z:m,u:_,v:g,sx:h,sv:w,bu:A,bv:y,w:b,w2:M}=i(u/e,d/t);if(s.push(.001*p,.001*f,.001*m),o.push(_/1086,1-g/1448),a.push(h/1448,1-w/1086,b),l.push(A/1448,1-y/1086,M),u<e&&d<t){let N=u+d*(e+1);c.push(N,N+1,N+e+1,N+1,N+e+2,N+e+1)}}r.setIndex(c);for(let[d,u,p]of[["position",s,3],["uv",o,2],["sideProj",a,3],["rearProj",l,3]])r.setAttribute(d,new We(u,p));if(r.computeVertexNormals(),n){let d=r.attributes.normal;for(let u=0;u<=t;u++){let p=u*(e+1),f=new xe().fromBufferAttribute(d,p).add(new xe().fromBufferAttribute(d,p+e)).normalize();d.setXYZ(p,f.x,f.y,f.z),d.setXYZ(p+e,f.x,f.y,f.z)}}return r}function jp(i){let e=new Rt,t=i("headFront.webp"),n=i("headSide.webp");t.anisotropy=n.anisotropy=8;let r={value:new Ze},s=new xe,o=new ln({map:t,roughness:.83,metalness:0,side:ut});o.onBeforeCompile=u=>{u.uniforms.profileMap={value:n},u.uniforms.gaze=r,u.vertexShader=`attribute vec3 sideProj,rearProj; varying vec3 vSideProj,vRearProj;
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
     `)};let a=new ln({map:n,roughness:.82,side:ut});a.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.27+outgoingLight*.61;
#include <opaque_fragment>`)};function l(u,p){if(p==="Padiglione"){let{uv:m,sideProj:_}=u.attributes;for(let g=0;g<_.count;g++)m.setXY(g,_.getX(g),_.getY(g))}let f=new et(u,p==="Padiglione"?a:o);f.name=p,f.castShadow=!0,f.receiveShadow=!0,e.add(f)}let c=159,d=Array.from({length:c+1},(u,p)=>tu(-104+258*p/c));l(Kp((u,p)=>nf(Gr*(2*u-1),d[Math.round(p*c)]),176,c,!0),"Giacomo \xB7 volto"),e.children[0].onBeforeRender=(u,p,f)=>{f.getWorldPosition(s),e.worldToLocal(s);let m=ze(2.1,1.5,s.length())*ze(.21,.88,s.normalize().z);e.userData.reading?r.value.set(...e.userData.reading):r.value.set(ti(-18,eu(18,s.x*43))*m,ti(-3.5,eu(3.5,-s.y*29))*m)};for(let u of[1,-1])l(Kp((p,f)=>{let m=u*2*Gr*p,_=Gr*f-Gr/2,g=xn(_),h=1+31*g,w=-4.5-6.5*g+20*xn(m)*gi(_)*(1+.14*g),A=74-.31*w+12*gi(m)*gi(_)+1.2*g;if(gi(m)>0){let y=Math.hypot((w+5+6*g)/20,g);A+=gi(m)*(3.25*je(y-.8,.15)-3.8*je(y,.4)-2.9*je(w-11,6.5)*je(h,12))}return{x:u*A,y:h,z:w,u:530+u*A*4.6,v:760-4*h,sx:866-3.96*w,sv:613-h*3.68,bu:0,bv:0,w:1,w2:0}},40,28,!0),"Padiglione");return e.add(d_()),e.add(p_(t)),e}function d_(){let i=217511,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=new nt,n=[],r=[],s=[],o=[],a=12;for(let c=0;c<392;c++){let d=(2*e()-1)*Gr,u=wo(d),p=d>0?1:-1,f=u<1.27?121:u<1.99?44:-57,m=f+e()*(146-f),_=p*(.23+.36*e()),g=e()*6.28;u<1.16&&(_=-.45);let h=u<1.16?18*e()+5:(e()-.63)*46,w=1.88+e()*4.76;c%18===0&&(w+=2.5);let A=e();for(let y=0;y<3;y++){let b=n.length/3,M=m+e()*4,N=g+e()*.45,B=1.3+e()+1.45*ze(1.27,2.2,u),E=(.104+e()*.24)*(y===0?1.6:.78)*(1+.29*ze(1.64,2.28,u)),x=new ke(2693393).lerp(new ke(7820347),.15*e()+.8*A*A),P=e()*.37;for(let F=0;F<=a;F++){let W=F/a,k=d+_*(W-.5)+.03*gi(N+4*W),X=Math.max(-60,Math.min(153.5,M+(h*(W-.5)+B*2.24*xn(N+6.8*W))*ze(155,126,M))),D=nf(k,tu(X)),re=xn(W*Gr)*(w+1.74*xn(W*5+N)+y*.5+1.92)-3,j=new xe(xn(k),.5*(X-60)/82+2.5*ze(128,155,X),gi(k)).normalize(),pe=new xe().crossVectors(j,new xe(gi(k),.33,-xn(k))).normalize().multiplyScalar(E*xn(Gr*W)),me=.55+P+.24*xn(W*6.28+N);for(let se of[-1,1])n.push((D.x+re*j.x+se*pe.x)*.001,(D.y+re*j.y+se*pe.y)*.001,(D.z+re*j.z+se*pe.z)*.001),r.push(j.x,j.y,j.z),s.push(x.r*me,x.g*me,x.b*me);let Te=b+2*F;F<a&&o.push(Te,Te+2,Te+1,Te+1,Te+2,Te+3)}}}t.setIndex(o);for(let[c,d]of[["position",n],["normal",r],["color",s]])t.setAttribute(c,new We(d,3));let l=new et(t,new ln({roughness:.92,vertexColors:!0,side:ut}));return l.name="Riccioli",l.material.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.63+outgoingLight*.235;
#include <opaque_fragment>`)},l.receiveShadow=!0,l}function p_(i){let e=new nt,t=[],n=[],r=[],s=[],o=[];function a(f,m){let _=25+(659-m)*.25;for(let A=0;A<2;A++)_+=(tu(_)[1]-m)*.25;let g=tu(_),h=Math.asin((f-534)/275),w;for(let A=0;A<4;A++)w=nf(h,g),h+=(f-w.u)/(240*gi(h));return w}let l=9,c=26;for(let f of[1,-1])for(let m=0;m<=l;m++)for(let _=0;_<=c;_++){let g=_/c*2-1,h=Math.pow(ti(0,1-g*g),.88),w=(f===1?665:395)+73*g,A=667-3*f*g,y=A-35*h-2,b=A+17*h+2,M=m/l,N=a(w,y-8+8*M),B=a(w,y-8+(b-y+8)*M),E=.31+.88*xn(Gr*M)*h;t.push(.001*N.x,.001*N.y,.001*(N.z+E)),n.push(.001*B.x,.001*B.y,.001*(B.z+E)),r.push(w/1086,1-(y-14+15*M)/1448);let x=m===l?.23:m===l-1?.58:.75;o.push(x,x,x);let P=t.length/3-1;m<l&&_<c&&s.push(P,P+c+1,P+1,P+1,P+c+1,P+c+2)}for(let f of[1,-1])for(let m=0;m<46;m++){let _=(m/45*1.83-.88)*f,g=Math.pow(ti(0,1-_*_),.88),h=(f===1?665:395)+73*_,w=667-3*f*_,A=a(h,w-35*g-2),y=a(h,w+17*g+2),b=(.65+.35*xn(m*57.73))*g,M=t.length/3;for(let N=0;N<3;N++){let B=N/2,E=.35+B*(2.4+2.1*b),x=B*(B*3.15-1.86)*b;for(let F of[-1,1]){let W=(1-B)*F*.092+f*B*(1+.8*f*_);t.push((A.x+W)*.001,(A.y+x)*.001,(A.z+E)*.001),n.push((y.x+W)*.001,(y.y+x-2*B)*.001,(y.z+E)*.001),r.push(h/1086,1-631/1448),o.push(.109,.074,.061)}let P=M+N*2;N<2&&s.push(P,P+2,P+1,P+1,P+2,P+3)}}let d=new We(t,3),u=new We(n,3);e.setIndex(s),e.setAttribute("position",u),e.computeVertexNormals(),e.setAttribute("position",d),e.setAttribute("uv",new We(r,2)),e.setAttribute("color",new We(o,3)),e.morphAttributes.position=[u];let p=new et(e,new ln({map:i,roughness:.83,vertexColors:!0,side:ut}));return p.name="Palpebre",p.receiveShadow=!0,p.material.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,diffuseColor.rgb*.76);
#include <opaque_fragment>`)},p.onBeforeRender=()=>{let f=performance.now()*.001%13.71,m=Math.min(wo(f-3.2),wo(f-7.8),wo(f-12.07));p.morphTargetInfluences[0]=1-ze(.017,.125,m)},p}var{sin:Fe,cos:it,abs:ki,PI:rn,sqrt:Qp,pow:To,min:iu,max:jt}=Math,Vi=rn*2,Es=(...i)=>new xe(...i),rf=i=>iu(1,jt(0,i)),mt=i=>(i=rf(i),i*i*(3-2*i)),_t=(i,e,t)=>i+(e-i)*t,La=.843;function nu(i){return e=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],r=i[t+1],s=i[jt(0,t-1)],o=i[iu(i.length-1,t+2)],a=r[0]-n[0],l=rf((e-n[0])/a);return n.map((c,d)=>_t(c,r[d],mt(l))+a*l*(1-l)*((1-l)*(r[d]-s[d])/(r[0]-s[0])-l*(o[d]-c)/(o[0]-n[0])))}}function e0(i=!1){let e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d"),r=n.createImageData(t,t),s=37,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let l=0;l<t;l++)for(let c=0;c<t;c++){let d=4*(l*t+c),u=o()-.5,p=212+20*Fe((c+l)*rn*.5)+10*Fe(l*rn*.5)*it(c*rn*.5)+44*u+3*Fe((c*31+l*3)*Vi/t);r.data[d]=r.data[d+1]=r.data[d+2]=p,r.data[d+3]=255}if(!i)for(let l of[4,16,64]){let c=t/l,d=Float32Array.from({length:c*c},()=>o()-.5);for(let u=0;u<t;u++)for(let p=0;p<t;p++){let f=Math.floor(p/l),m=Math.floor(u/l),_=(f+1)%c,g=(m+1)%c,h=mt(p/l-f),w=mt(u/l-m),A=22*_t(_t(d[f+m*c],d[_+m*c],h),_t(d[f+g*c],d[_+g*c],h),w),y=4*(p+t*u);r.data[y]+=A,r.data[y+1]+=A,r.data[y+2]+=A}}if(n.putImageData(r,0,0),!i){n.strokeStyle="rgba(255,255,255,.29)";for(let l=0;l<3200;l++){let c=o()*512,d=o()*512,u=1.5+5*o(),p=o()*Vi;n.lineWidth=.5+o()*.71,n.beginPath(),n.moveTo(c,d),n.lineTo(c+it(p)*u,d+Fe(p)*u),n.stroke()}}if(i){n.globalCompositeOperation="multiply";for(let l=-1;l<=8;l++)for(let c=-1;c<=4;c++){n.save(),n.translate(c*128+(l&1)*64,l*64),n.beginPath(),n.moveTo(0,-62);for(let d=0;d<4;d++)n.bezierCurveTo(4,-33,22,-25,35,-21),n.bezierCurveTo(62,-14,54,0,64,0),n.rotate(rn/2);n.strokeStyle="#ad8455",n.lineWidth=4,n.stroke();for(let d=0;d<8;d++)n.rotate(rn/4),n.fillStyle=d%2?"#b48d65":"#9c7346",n.beginPath(),n.ellipse(0,-17,4,d%2?9:14,.08,0,Vi),n.fill(),n.lineWidth=2,n.beginPath(),n.ellipse(0,-17,7,d%2?12:18,.08,0,Vi),n.stroke();for(let d=0;d<8;d++)n.rotate(rn/4),n.beginPath(),n.moveTo(3,-19),n.bezierCurveTo(12,-35,18,-22,12,-17),n.bezierCurveTo(16,-24,9,-24,6,-14),n.fillStyle=d%2?"#bc9365":"#cfaa80",n.fill(),n.beginPath(),n.arc(0,-39,2.4,0,Vi),n.fill();n.restore()}}let a=new yn(e);return a.wrapS=a.wrapT=un,a.colorSpace=Gt,a.anisotropy=4,a}function t0(i,e){let t=(se,ge=0,_e=0,J=0)=>{let G=new Rt;return se?.add(G),G.position.set(ge,_e,J),G},n=t(),r=t(n,0,La),s=t(r,0,-La),o=e0(),a=e0(!0);function l(se,ge=null,_e=.86,J=0){return new ln({map:ge,color:se,roughness:_e,metalness:J,side:ut,vertexColors:!0,bumpMap:ge,bumpScale:ge?45e-5:0})}let c=l(2043203,o,.78),d=l(3157296,o),u=l(16768935,a,.45,.12),p=l(1315610,null,.435),f=l(14919052,null,.71),m=l(16775402,o),_=l(12950112,null,.29,.56);function g(se,ge,_e,J,G,H=1,ae=1,ce=!1,te=!1){let ne=[],O=[],R=[],K=[];for(let ee=0;ee<=J;ee++)for(let Se=0;Se<=_e;Se++){let Y=Se/_e,le=ee/J,[ve,de,z,S=1,q=S,C=S]=G(Y,le);if(ne.push(ve,de,z),R.push(Y*H,le*ae),O.push(S,q,C),Se&&ee){let v=ee*(_e+1)+Se;te?K.push(v-_e-2,v,v-_e-1,v-_e-2,v-1,v):K.push(v-_e-2,v-_e-1,v,v-_e-2,v,v-1)}}let ie=new nt;ie.setIndex(K);for(let[ee,Se,Y]of[["position",ne,3],["uv",R,2],["color",O,3]])ie.setAttribute(ee,new We(Se,Y));if(ie.computeVertexNormals(),ce){let ee=ie.attributes.normal;for(let Se=0;Se<=J;Se++){let Y=Se*(_e+1),le=Y+_e,ve=Es().fromBufferAttribute(ee,Y).add(Es().fromBufferAttribute(ee,le)).normalize();for(let de of[Y,le])ee.setXYZ(de,ve.x,ve.y,ve.z)}}let oe=new et(ie,ge);return oe.castShadow=oe.receiveShadow=!0,se.add(oe),oe}function h(se,ge,_e,J=32,G=30,H=null,ae=3){let ce=nu(_e);return g(se,ge,J,G,(te,ne)=>{let O=Vi*te,[R,K,ie,oe,ee]=ce(_t(_e[0][0],_e.at(-1)[0],ne));return H?H(O,R,K,ie,oe,ee,ne):[oe+K*Fe(O),R,ee+ie*it(O)]},ae,ae,!0)}function w(se,ge,_e,J,G,H,ae,ce,te=1,ne=0,O=16){return g(se,ge,O,Math.ceil(O*.72),(R,K)=>{let ie=R*Vi,oe=(K-.5)*rn,ee=H*Fe(ie)*it(oe),Se=ae*Fe(oe);return[_e+ee*it(ne)-Se*Fe(ne),J+Se*it(ne)+ee*Fe(ne),G+ce*it(ie)*it(oe),te]},1,1,!0)}function A(se,ge,_e,J,G=.55,H=20){let ae=new rs(_e.map(ne=>Es(...ne))),ce=ae.computeFrenetFrames(H,!1),te=ae.getSpacedPoints(H);g(se,ge,6,H,(ne,O)=>{let R=Math.round(O*H),K=Vi*ne;return[...te[R].clone().addScaledVector(ce.normals[R],J*it(K)).addScaledVector(ce.binormals[R],J*Fe(K)).toArray(),G]},1,3,!0)}function y(se){let ge=new Map;for(let _e of[...se.children])if(_e.isMesh){let J=_e.material;ge.has(J)||ge.set(J,[]),ge.get(J).push(_e.geometry),se.remove(_e)}for(let[_e,J]of ge){let G=new et(Mi(J),_e);G.castShadow=G.receiveShadow=!0,se.add(G),J.forEach(H=>H.dispose())}}let b=e.children[0]?.material?.map,M=b?l(16774635,b,.76):f;b&&(M.bumpMap=null);let N=h(s,M,[[1.32,.076,.069,0,.026],[1.39,.058,.059,0,.043],[1.47,.053,.054,0,.071],[1.537,.055,.054,0,.077]],32,14,(se,ge,_e,J,G,H,ae)=>{let ce=.0015*it(6*se+4*ae)+7e-4*Fe(ae*51+Fe(se*6)),te=1.04-.31*mt((ae-.62)*2.6)-.22*jt(0,it(se))-.035*it(se*6+ae*3)-.2*mt((.45-ae)*8);return[G+(_e+ce)*Fe(se),ge,H+(J+ce)*it(se),te,te*.93,te*.88]});if(b){let{uv:se,position:ge}=N.geometry.attributes;for(let _e=0;_e<ge.count;_e++)se.setXY(_e,(539+3400*ge.getX(_e))/1086,1-(1242+1170*(1.419-ge.getY(_e)))/1448)}let B=nu([[.84,.138,.096,.004],[.89,.15,.098,.005],[.98,.126,.093,.012],[1.045,.128,.088,.011],[1.155,.146,.095,.017],[1.217,.158,.103,.016],[1.28,.164,.101,.015],[1.335,.14,.08,.017],[1.385,.055,.056,.052]]);function E(se,ge){let[,_e,J,G]=B(ge),H=.0025*Fe(102*ge+4*se)*mt((1.19-ge)*8);return[(_e+H)*Fe(se),ge,(J+H)*it(se)+G]}g(s,u,40,45,(se,ge)=>{let _e=_t(-rn,rn,se),[J,G,H]=E(_e,_t(.932,1.35,ge));return G+=(jt(0,.024-.071*ki(_e))+.012*mt((ki(_e)-.29)*4))*(1-ge)**8,H+=.0021*Fe(G*135+Fe(_e*3)*2)*jt(0,it(_e))*mt((1.16-G)*8),[J,G,H,.48+.65*jt(0,it(_e))-.17*mt((ki(_e)-.29)*7)]},4.1,2.05,!0),g(s,m,24,24,(se,ge)=>{let _e=(2*se-1)*(.04+.46*ge),J=_t(1.172,1.368,ge),[G,,H]=E(_e,J);return[G,J,H+.004+Fe(se*rn*10)*8e-4,1.18+.09*Fe(se*rn*10)-.4*ge**3]},.85,1.5);for(let se of[-1,1])g(s,u,6,25,(ge,_e)=>{let J=_t(1.17,1.31,_e),G=se*(.028+.391*_e+.117*ge),[H,,ae]=E(G,J);return[H,J,ae+.007+.005*ge,1.25-.53*ge]},.18,1.32,!1,se<0);A(s,u,[[.008,.944,.106],[.008,.985,.111],[.008,1.04,.104],[.008,1.173,.117]],.0021,.55);for(let se=0;se<6;se++){let ge=.966+se*.037;w(s,_,0,ge,E(0,ge)[2]+.006,.006,.006,.004,1,0,12)}for(let se of[-1,1]){let ge=(_e,J)=>{let G=_t(1.174,1.31,J),H=se*(.029+.376*J+_e),[ae,,ce]=E(H,G);return[ae,G,ce+.008+.005*_e/.117]};A(s,u,Array.from({length:20},(_e,J)=>ge(.012,J/19)),.0015,1.39,24),A(s,u,Array.from({length:20},(_e,J)=>ge(.105,J/19)),.0013,.47,24),g(s,u,12,3,(_e,J)=>{let[G,H,ae]=E(se*(.138+.32*_e),1.009+.009*_e+.007*J);return[G,H,ae+.006,.4+.76*J]},.26,.033,!1,se<0)}h(s,m,[[1.325,.072,.069,0,.044],[1.377,.07,.065,0,.057],[1.398,.065,.069,0,.058]],44,16,(se,ge,_e,J,G,H,ae)=>[_e*Fe(se),ge-.035*it(se)*ae**2,H+J*it(se),.78]);for(let se of[-1,1]){let ge=function(_e,J){let G=_t(.202,rn,_e),H=1-mt(_e*3.6),ae=.068-.005*_e+.008*J+.008*J*H,ce=1.374+.009*_e+(.041+.032*Fe(rn*_e)+.008*_e)*J+.007*_e**2,te=se*(ae*Fe(G)+.01*H*J),ne=.059+ae*it(G)+(.004+.03*J*J)*H;return[te,ce,ne,1.02+.33*J-.25*_e+.16*H]};g(s,m,25,13,ge,1.1,.62,!1,se<0),A(s,m,Array.from({length:25},(_e,J)=>ge(J/24,1).slice(0,3)),85e-5,1.1,24)}let x=l(2434347,o,.37);x.bumpScale=19e-5,h(s,x,[[1.31,.069,.063,0,.054],[1.337,.091,.087,0,.052],[1.367,.083,.09,0,.054],[1.398,.084,.095,0,.055]],68,33,(se,ge,_e,J,G,H,ae)=>{let ce=ae*25+2*Fe(se*2+.9*ae)+1.47*Fe(6*se+ae*5),te=(.003*Fe(ce)+.0015*it(5*se-ae))*(1-.6*ae**3);return[(_e+te)*Fe(se),ge-.004*it(se)+8e-4*Fe(se*5+ae*4)-.002*Fe(2*se+.9),H+(J+te)*it(se),.76+.47*Fe(ce)]});for(let se of[-1,1])for(let ge=0;ge<2;ge++)g(s,x,22,20,(_e,J)=>{let G=.006+.013*J+.003*Fe(J*rn*2+ge),H=Vi*_e,ae=it(H)*G+.004*Fe(H*3+ge),ce=Fe(H)*(.007+J*.007+.003*Fe(J*11+ge))+.005*Fe(12*J+3*H);return[se*(.008+J*.049+.005*Fe(H)*J+.006*Fe(1.4*J*rn)),1.331+ae+(.009-ge*.026)*J+.003*se,.155+ce-.009*J-.009*ge,.86+.31*Fe(H*3)]},1,1,!0,se>0);w(s,x,.001,1.33,.157,.017,.019,.014,.86,.2,24);for(let se=0;se<4;se++)A(s,x,[[-.012+se*.006,1.344,.162],[-.008+se*.006,1.329,.17],[-.003+se*.006,1.312,.161]],.0028,1.35,12);let P=nu([[.442,.217,.166,-.033,.54],[.55,.213,.154,-.029,.528],[.72,.199,.152,-.013,.52],[.874,.178,.127,.001,.47],[.97,.151,.11,.008,.433],[1.04,.143,.104,.009,.424],[1.16,.167,.113,.012,.45],[1.255,.188,.113,.012,.437],[1.304,.196,.103,.008,.442],[1.332,.183,.096,.008,.5],[1.365,.136,.089,.018,.64],[1.392,.081,.077,.05,.58]]),F=(se,ge,_e)=>{let[,J,G,H,ae]=P(_e),ce=_t(ae,rn,ge),te=se*ce,ne=mt((.947-_e)*2.55),O=.0058*ne*Fe(ce*19+.6*Fe(_e*15+ce))+.011*ne*Fe(10.45*ce+1.1*_e)+.0015*Fe(ce*7+_e*56)*mt((1.3-_e)*10);O+=.0016*Fe(11*ce+Fe(_e*5))-.006*jt(0,1-ki(ce-2.09)*15)*(1-mt((_e-1.2)*9)),O+=.004*mt((_e-1.11)*9)*Fe(7*ce+3*_e),O+=.0037*Fe(_e*35+16*ce+Fe(ce*7))*mt((_e-.96)*8)*mt((1.31-_e)*12),O+=.0038*Fe((1.1-_e)*42-8*ce+Fe(_e*20))*mt((_e-.9)*8)*mt((1.24-_e)*11),O+=.0016*it(12*ce+6*_e)*mt((1.35-_e)*12),O+=.0025*jt(0,1-ki(ce-2.7)*37)*ne,O+=.0026*it(_e*69+6*ce+Fe(ce*4.7))*mt((_e-1.17)*11)*mt((1.35-_e)*21);let R=_e+(.009*Fe(ce*8)+.005*Fe(ce*3))*mt((.55-_e)*9);return[(J+O)*Fe(te)+se*.0034*ne,R,H+(G+O)*it(te),.91+13*O-.33*mt((_e-1.32)*10)-.25*To(jt(0,Fe(ce)),7)-.16*To(jt(0,-it(ce)),950)]},W=[];for(let se of[-1,1]){let ne=function(R,K,ie,oe){let ee=Array.from({length:28},(Se,Y)=>{let le=Y/27,ve=_t(.965,K,le),[de,z,S]=F(se,R+.065*Fe(le*3.08)+ie,ve);return[de,z,S-83e-5]});A(s,c,ee,oe?.0016:.0011,oe?.31:1.52,36)},ge=g(s,c,62,77,(R,K)=>F(se,R,_t(.442,1.392,K)),3.1,5,!1,se<0);W.push([se,ge]),s.remove(ge);let _e=nu([[1.081,.43,.431],[1.14,.434,.651],[1.235,.446,.882],[1.251,.452,.956],[1.263,.459,.637],[1.27,.463,.89],[1.325,.489,.802],[1.369,.62,.663]]),J=(R,K)=>{let ie=_t(1.081,1.369,K),[,oe,ee]=_e(ie),Se=_t(oe,ee,R),Y=P(ie)[4],[le,,ve]=F(se,(Se-Y)/(rn-Y),ie);return[le,ie,ve+.005+.011*Fe(R*rn*.96),1.41-.58*R]};g(s,c,20,66,J,.54,1.97,!1,se<0);let G=Array.from({length:64},(R,K)=>J(.991,K/63).slice(0,3));A(s,c,G,.0024,.55,64);let H=Array.from({length:64},(R,K)=>J(.949,K/63).slice(0,3));A(s,c,H,.0011,1.53,64);for(let R=0;R<4;R++){let K=.978+R*.051,[ie,,oe]=F(se,.101,K);w(s,p,ie,K,oe+.001,.0109,.011,.004,.54,0,12),w(s,_,ie,K,oe+.004,.009,.0096,.005,.93,0,14)}let ae=(R,K,ie,oe,ee=.0014,Se=.5)=>A(R,c,Array.from({length:18},(Y,le)=>F(se,K,_t(ie,oe,le/17)).slice(0,3)),ee,Se,24);ae(s,.67,.905,1.322,.0014,.5),ae(s,.003,.891,1.35,.0018,1.16);let[ce,,te]=F(se,.675,.966);ne(.677,1.288,0,!0),ne(.677,1.288,.008,!1),ne(.677,1.288,-.008,!1);let O=Array.from({length:25},(R,K)=>{let ie=K/24,[oe,ee,Se]=F(se,.995-.389*ie,1.347-.067*ie-.009*Fe(rn*ie));return[oe,ee,Se-.0012]});A(s,c,O,.0017,.44,28),w(s,_,ce,.966,te-.004,.009,.009,.004,.89),A(s,c,Array.from({length:12},(R,K)=>F(se,.611+.389*K/11,.962).slice(0,3)),.0021,.54),se===1&&ae(s,1,.96,1.348,.0017,.25),ae(s,.989,.96,1.348,.00115,1.57)}h(s,c,[[1.275,.108,.098,0,.022],[1.339,.11,.095,0,.028],[1.445,.095,.098,0,.049]],55,26,(se,ge,_e,J,G,H,ae)=>{let ce=.654+se*(1-.654/rn);return[_e*Fe(ce),ge-(.105*jt(0,it(ce))+.018*jt(0,-it(ce)))*ae,H+J*it(ce),.68+.37*ae]},2),h(s,d,[[.816,.074,.065,0,.003],[.858,.115,.08,0,.004],[.895,.132,.094,0,.004],[.967,.122,.087,0,.012]],42,20,(se,ge,_e,J,G,H,ae)=>[_e*Fe(se),ge,H+(J+.0018*Fe(se*12+3*ge))*it(se),.979-.06*ae+.1*Fe(13*se+ge*.9)-.22*jt(0,it(se))**200]),y(s);let k=W.map(([se,ge])=>{s.add(ge);let _e=ge.geometry.attributes.position;return[se,_e,_e.array.slice()]}),X=[],D=[];function re(se,ge,_e,J){let G=ge.geometry.attributes.position,H=ge.geometry.attributes.normal,ae=G.array.slice(),ce=H.array.slice(),te=new Float32Array(G.count);for(let ne=0;ne<G.count;ne++)te[ne]=mt((_e+J*.5-ae[3*ne+1])/J);return function(ne,O){let R=ne.elements,K=O.elements;for(let ie=0;ie<G.count;ie++){let oe=ie*3,ee=ae[oe],Se=ae[oe+1],Y=ae[oe+2],le=ce[oe],ve=ce[oe+1],de=ce[oe+2],z=te[ie];for(let S=0;S<3;S++){let q=_t(R[S],K[S],z),C=_t(R[S+4],K[S+4],z),v=_t(R[S+8],K[S+8],z);G.array[oe+S]=q*ee+C*Se+v*Y+_t(R[S+12],K[S+12],z),H.array[oe+S]=q*le+C*ve+v*de}}G.needsUpdate=H.needsUpdate=!0}}for(let se of[-1,1]){let _e=function(O,R,K,ie,oe,ee,Se,Y){let le=Math.sign(Fe(O))*To(ki(Fe(O)),.76);return[oe+K*le*(1+.15*it(O)),R+.006*jt(0,it(O))**8,ee+ie*Math.sign(it(O))*To(ki(it(O)),.84),Y]},ge=t(n);h(ge,p,[[0,.034,.038,0,-.038],[.004,.039,.042,0,-.038],[.021,.039,.042,0,-.037],[.025,.032,.039,0,-.037]],24,8,(...O)=>_e(...O,.42)),h(ge,p,[[.003,.042,.083,0,.103],[.009,.048,.091,0,.103],[.019,.047,.131,0,.059],[.023,.049,.136,0,.059],[.028,.047,.134,0,.059]],36,12,(...O)=>_e(...O,.58)),h(ge,p,[[.025,.046,.134,0,.059],[.04,.045,.13,0,.057],[.064,.041,.101,0,.035],[.09,.038,.073,0,.01],[.115,.032,.039,0,0],[.129,.023,.026,0,.004]],36,21,(...O)=>_e(...O,.92));for(let O=0;O<5;O++){let R=.066+.008*O,K=.134-.013*O;A(ge,p,[[-.02,R-.005,K-.012],[0,R+.002,K],[.02,R+.004,K-.012]],.00145,.83,6)}A(ge,p,Array.from({length:18},(O,R)=>{let K=R/17*rn;return[.044*it(K),.034+.027*Fe(K),.121+.023*Fe(K)]}),.0011,.44,18);for(let O=0;O<4;O++){let R=.067+.008*O,K=.136-.013*O;A(ge,p,[[.021,R-.004,K-.013],[0,R+.006,K-.003],[-.021,R+.011,K-.027]],.0015,1.28,7)}y(ge);let J=t(n),G=h(J,d,[[-.795,.055,.066,0,-.003],[-.752,.058,.069,0,-.002],[-.714,.054,.063,0,-.001],[-.573,.06,.062,0,-.005],[-.488,.061,.066,0,-.006],[-.414,.061,.067,0,.003],[-.365,.063,.067,0,.003],[-.257,.074,.081,0,0],[-.145,.078,.089,0,0],[-.055,.078,.095,0,0],[.014,.073,.09,0,0],[.055,.062,.077,0,0]],28,49,(O,R,K,ie,oe,ee,Se)=>{let Y=.0028*Fe(6*O-4*R)+9e-4*Fe(17*O+6*R);return Y+=(.0019+.0035*jt(mt((-R-.64)*9),mt((.08-ki(R+.397))*14)))*Fe(114*R+4*Fe(O*2-R*8)),Y+=.0015*Fe(R*161+5*Fe(O-R*7)),Y*=.71,[(K+Y)*Fe(O),R+.005*Fe(2*O+R*17),(ie+Y)*it(O),.96+Y*13-.19*jt(0,-it(O))-.21*To(jt(0,se*Fe(O)),70)]},3),H=re(J,G,-.399,.157);D.push({s:se,shoe:ge,pant:H});let ae=t(s),ce=t(s),te=h(ae,c,[[-.551,.045,.052,0,0],[-.548,.047,.054,0,0],[-.537,.048,.055,0,0],[-.45,.048,.057,0,0],[-.369,.051,.062,0,0],[-.294,.051,.059,0,0],[-.249,.051,.057,0,0],[-.184,.053,.063,0,0],[-.111,.059,.071,0,0],[-.039,.065,.077,0,0],[.006,.06,.069,0,0],[.029,.048,.062,0,0],[.043,.024,.037,0,0],[.047,.001,.001,0,0]],32,47,(O,R,K,ie,oe,ee,Se)=>{let Y=mt((.119-ki(R+.281))*10),le=.0015*Fe(9*O+4*R)+.0015*Fe(3*O+24*R)+.0041*Y*Fe(118*R+4*Fe(O*2+R*4))+.0015*Fe(51*R-3*O);return le*=mt((R+.55)*19)*mt((.049-R)*19),[(K+le)*Fe(O),R+.004*(1-se*Fe(O)*mt(K*17))*mt((R+.07)*8),(ie+le)*it(O),.97+16*le-.22*jt(0,-se*Fe(O))-.1*jt(0,-it(O))-.13*To(jt(0,-it(O)),40)]},2.78);te.geometry.scale(.953,.932,.955);let ne=re(ae,te,-.27,.137);h(ce,m,[[-.015,.035,.043,0,0],[-.01,.038,.046,0,0],[.029,.038,.046,0,0]],24,5),h(ce,f,[[-.121,.011,.031,0,-.003],[-.108,.018,.039,0,-.003],[-.085,.021,.043,0,-.001],[-.05,.023,.038,0,.001],[-.031,.02,.029,0,0],[.018,.025,.034,0,0]],22,15,(O,R,K,ie,oe,ee,Se)=>[K*Fe(O),R,ee+ie*it(O),.85-.3*Se**6+.061*se*Fe(O)]);for(let O=0;O<4;O++){let R=-.098+.005*jt(0,1-O),K=[.075,.087,.094,.086][O],ie=.016-O*.0016,oe=-.031+.0194*O,ee=O===0?.008:.0094;h(ce,f,[[-1,ee*.2,ee*.18,-se*.023,oe+.002],[-.95,ee*.82,ee*.86,-se*.021,oe+.001],[-.78,ee*.9,ee*.96,-se*.014,oe+.001],[-.57,ee,ee,-se*.004,oe+.001],[-.41,ee,ee,se*.001,oe],[-.17,ee*1.13,ee*1.06,se*.004,oe],[0,ee*1.1,ee*1.09,se*.004,oe]].map(([le,...ve])=>[R+le*K,...ve]),12,15,(le,ve,de,z,S,q,C)=>[S+de*Fe(le),ve,q+z*it(le),.79-.055*it(2*le)-.08*it(C*rn*8)]),w(ce,f,se*.012,R-.007,oe,.007,.013,ee*.87,.91,0,10);let Y=w(ce,f,-se*.007,R-K*.823,oe,.002,.0065,ee*.634,1.2,se*-.53,10).geometry.attributes.color;for(let le=0;le<Y.count;le++)Y.setXYZ(le,1.01,1.103,1.18);A(ce,f,[[se*.02,-.043,.61*oe],[se*.021,-.063,.815*oe],[se*.016,-.098,oe]],.0018,.955,8)}h(ce,f,[[-.131,.005,.006,-se*.023,.043],[-.121,.011,.01,-se*.021,.046],[-.099,.011,.012,-se*.018,.046],[-.08,.013,.013,-se*.014,.04],[-.059,.017,.017,-se*.01,.027],[-.046,.01,.015,-se*.003,.014]],16,16,(O,R,K,ie,oe,ee,Se)=>[oe+K*Fe(O),R,ee+ie*it(O),.83+.08*Fe(Se*rn*3)]);for(let O=0;O<3;O++)w(ce,_,se*(.041+O*4e-4),.033+.017*O,-.023,.003,.005,.005,.76,0,10);y(ce),X.push({s:se,bend:ne,hand:ce})}let j=t(s,0,1.525,.074);j.add(e);let pe=(se,ge,_e,J,G=0)=>new ot().makeRotationFromEuler(new hn(J,0,G,"ZXY")).setPosition(se,ge,_e),me=(se,ge,_e)=>new ot().makeTranslation(se,ge,_e);function Te(se,ge,_e,J,G=0,lib=null){let H=_e*(1-G),ae=it(ge),ce=Fe(ge),te=Fe(se*1.95),ne=.011*H*ce,O=_t(La-.016*H*it(ge*2+.06)-.005*H+.001*te,.548,G);r.position.set(ne,O,0),r.rotation.set(.016+.035*H+.006*te+.119*G,-.075*ae*H+.009*Fe(se*.67),.017*ce*H-.008*Fe(se*.96),"YXZ"),j.rotation.set(-.024+.028*Fe(se*.91)-.008*Fe(2*ge)*H-.108*G,J+.039*Fe(.63*se)+.061*H*ae,-.019+.013*Fe(1.08*se)-.01*H*ce,"YXZ");let R={};for(let{s:K,pant:ie,shoe:oe}of D){let ee=((ge/Vi+(K===1?0:.5))%1+1)%1,Se=.2976-1.24*ee,Y=.076,le=-.09*(1-mt(ee/.1));if(ee>.482){let fe=mt((ee-.482)/.118);le=.665*fe,Y+=.093*fe,Se+=.085*fe}if(ee>.6){let fe=(ee-.6)/.4;Se=-.3614+.659*mt(fe)-.496*fe*(1-fe)*(1-2*fe),Y=.169+.032*Fe(rn*fe)-.093*mt(fe),le=.665-.755*mt(fe)+.066*Fe(Vi*fe)}Y=jt(Y,.076*it(le)+.167*jt(0,Fe(le))+.075*jt(0,-Fe(le))),Y=_t(.076,Y,H),le*=H,Se=_t(_t(.026*K,Se,H),.41+.027*K,G);let ve=_t(K*(.094-.022*H+.004*H*Fe(se*.62)),K*.129,G);oe.position.set(ve,Y-.076*it(le),Se-.076*Fe(le)),oe.rotation.set(le,K*(.086-.051*H+.102*G),0,"YXZ");let de=K*.073+ne,z=.011*K*H*ae,S=ve-de,q=O-Y,C=Se-z,v=Math.atan2(-C,q),T=Qp(S*S+q*q+C*C),U=Math.acos(iu(.9996,T/_t(.769+.015*H,.805,G))),I=v-U,V=v+U,$=Math.atan2(S,q),Z=.5*T/it(U),ue=pe(de,O,z,I,$).scale(Es(1,Z/.399,1)),be=Es(0,-.399,0).applyMatrix4(ue),Me=pe(be.x,be.y,be.z,V,$).scale(Es(1,Z/.399,1)).multiply(me(0,.399,0));ie(ue,Me),R[K]=[Math.tan(-I),z]}for(let{s:K,bend:ie,hand:oe}of X){let ee=_t(.071+K*(.287*ae+.071*ce)*H+.017*Fe(se*1.49+K),-.175,G),Se=_t(.084+.056*H+.01*K*ae*H,.119,G),Y=ee-_t(.311+(.038-.084*K*ae)*H,ee+1.091,G),le=pe(K*.181,1.303,.015,lib?_t(ee,lib.upper,lib.hold):ee,(lib&&lib.az!=null?_t(Se,lib.az,lib.hold):Se)*K),ve=Es(0,-.27,0).applyMatrix4(le),de=pe(ve.x,ve.y,ve.z,lib?_t(Y,lib.lower,lib.hold):Y,_t(_t(-.027+.043*H,-.99,G),lib?.elbow??0,lib?.elbow!=null?lib.hold:0)*K);de.clone().multiply(me(0,-.256,0)).decompose(oe.position,oe.quaternion,oe.scale),oe.rotateY(-K*_t(.77-.39*H+.075*Fe(se*1.31+K),1.44,G)+(lib?K*(lib.roll??-.54)*lib.hold:0)),oe.rotateX(.093+G*.07+.047*H*K*ce-(lib?(lib.wrist??.535)*lib.hold:0)),oe.scale.set(.95,.914,.954),ie(le,de.multiply(me(0,.27,0)))}for(let[K,ie,oe]of k){let[ee,Se]=R[K],Y=r.rotation.y;for(let le=0;le<oe.length;le+=3){let ve=oe[le],de=oe[le+1],z=oe[le+2];if(de>.954)continue;let S=rf((.937-de)*2),q=mt(S),C=Se+Y*ve+(La-de)*r.rotation.x,v=mt((z+.092)*6),T=mt((.94-de)*9),U=_t(ee,0,mt(G))*jt(0,La-de)*(1-.25*q),I=.008*Fe(se*2.6+13*ve+15*z)+.007*ae,V=z+T*(C+U*(U>0?.38+.78*v:1.05-.81*v))+q*(I*(.21+H)-.029*H),$=ve+K*q*(.006+.009*Fe(ge*K)*H),Z=de+q*ki(U)*.18,ue=($-.075*K)/.104,be=.131-.029*S;if(ki(ue)<1){let Ne=be*Qp(1-ue*ue)+.007,Ge=C+U;V=_t(V,z>-.021?jt(V,Ge+Ne):iu(V,Ge-Ne),T)}if(G===0){ie.array[le]=$,ie.array[le+1]=Z,ie.array[le+2]=V;continue}let Me=mt((.934-de)*8),fe=mt((z+.042)*7),Pe=mt((.795-de)*3.45),Q=-.137-.207*Fe(1.87*Pe)+.012*Fe(24*ve)*Pe+.16*fe,ye=.767-.166*mt((Pe-.582)*2.34)+.007*Fe(44*ve)*Pe,Re=.067+.24*Pe,De=.941-.028*Pe+.007*Fe(4.9*Pe+12*ve),Ie=K*_t(.224+.021*Fe(15*z+6*de),.153,mt((fe-.61)*2.64)),we=_t(ve,Ie,mt((z+.145)*10)*Me),Ue=_t(z,_t(Q,Re,fe),Me),Le=_t(de,_t(ye,De,fe),Me);ie.array[le]=_t($,we,G),ie.array[le+1]=_t(Z,Le,G),ie.array[le+2]=_t(V,Ue,G)}ie.needsUpdate=!0}}return Te(0,0,0,0),{root:n,pose:Te,head:j,torso:r,chest:s,face:e}}async function n0(i,e,t,quadro){let n=quadro||document.getElementById("view");await t(.05,"Verifica della grafica 3D");let r=n.getContext("webgl2",{alpha:!1,antialias:e,depth:!0,powerPreference:e?"default":"high-performance",preserveDrawingBuffer:!1});if(!r||r.isContextLost())throw new Error("WebGL 2 non \xE8 disponibile in questo browser.");let s=new Pc({canvas:n,context:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!1});s.shadowMap.enabled=!0,s.shadowMap.type=e?ta:Ll;let o=!1;s.debug.onShaderError=()=>{o=!0};let a=new Ks,l=new Nn(48,innerWidth/innerHeight,.055,560);e||(l.near=.037);let c={},d=Array.from(document.querySelectorAll("script[data-texture]"),E=>E.dataset.texture).filter(E=>!e||!E.match(/N[.](jpg|webp)$/)),u=0;async function p(E){let x=new Image;if(await new Promise((F,W)=>{let k=setTimeout(()=>W(new Error("Tempo esaurito per "+E)),16e3);x.onload=()=>{clearTimeout(k),F()},x.onerror=()=>{clearTimeout(k),W(new Error("Immagine non leggibile \xB7 "+E))},x.src=i(E)}),e&&Math.max(x.width,x.height)>730&&!E.startsWith("head")){let F=document.createElement("canvas"),W=(E==="sky.jpg"?1536:704)/Math.max(x.width,x.height);F.width=Math.round(x.width*W),F.height=Math.round(x.height*W),F.getContext("2d").drawImage(x,0,0,F.width,F.height),x=F}let P=c[E]=new Fn(x);P.colorSpace=Gt,P.anisotropy=e?1:4,P.needsUpdate=!0,u++}for(let E=0;E<d.length;E+=4)await Promise.all(d.slice(E,E+4).map(p)),await t(.08+.41*u/d.length,"Materiali \xB7 "+u+" di "+d.length);let f=E=>{if(!c[E])throw Error("Manca il materiale "+E);return c[E].clone()};await t(.54,"Costruzione del borgo e delle campagne");let m=pp(a,f,e);m.village=Yp(a,f,e),m.blocks.push(...m.village.blocks);let _=a.children.filter(E=>!E.isLight&&E!==m.sun.target),g=a.fog,h=$p(a,f,e),w=!1;m.inside=E=>{w=E>=0;for(let x of _)x.visible=!w;return a.fog=w?null:g,h(E)},e&&(m.sun.shadow.mapSize.set(1024,1024),m.sun.shadow.normalBias=.024),await t(.72,"Preparazione del personaggio");let A=jp(f),y=t0(f,A);a.add(y.root);let b=new Lr(15004415,0);b.position.set(-1,.78,.11),a.add(b),await t(.82,"Illuminazione e ombre"),e&&(s.toneMapping=Vl,s.toneMappingExposure=1.55,a.traverse(E=>{E.material&&E.material.isShaderMaterial&&E.material.uniforms.pan&&(E.material.fragmentShader=E.material.fragmentShader.replace("#include <colorspace_fragment>",`#include <tonemapping_fragment>
#include <colorspace_fragment>`))}));let M=e?null:m_(s,l);function N(E=1){let x=Math.min(devicePixelRatio*(e?1:1.18),Math.sqrt((e?105e4:245e4)/(innerWidth*innerHeight)))*E;s.setPixelRatio(x),s.setSize(innerWidth,innerHeight,!1),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),M&&M.resize()}N();function B(E,x,P=0){if(b.intensity=P>0?.74:0,w?(m.sun.position.copy(xa).multiplyScalar(39).add(x),m.sun.target.position.copy(x)):m.update(E,l,x),M?M.show(a,P):s.render(a,l),o)throw new Error("Il driver grafico ha rifiutato un effetto 3D.");if(r.isContextLost())throw new Error("Il browser ha interrotto la grafica 3D.")}return await t(.92,"Prima inquadratura"),{body:y,camera:l,draw:B,resize:N,renderer:s,world:m,scene:a}}function m_(i,e){let t=new vi(4,4,{depthTexture:new is(4,4),type:i.extensions.has("EXT_color_buffer_float")?Nr:hi}),n=new Ks,r=new os(-1,1,1,-1,0,1),s={frame:{value:t.texture},dep:{value:t.depthTexture},px:{value:new Ze},sun:{value:new xe},focal:{value:0}},o=new vn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`});return n.add(new et(new sn(2,2),o)),{resize(){t.setSize(i.domElement.width,i.domElement.height),s.px.value.set(1/t.width,1/t.height)},show(a,l){let c=xa.clone().transformDirection(e.matrixWorldInverse),d=Math.max(0,Math.min(1,(-c.z-.34)*1.8));c.applyMatrix4(e.projectionMatrix),s.sun.value.set(.5+.5*c.x,.5+.5*c.y,d),s.focal.value=l,i.setRenderTarget(t),i.render(a,e),i.setRenderTarget(null),i.render(n,r)}}}var ru={prologo:[9.46,[.18,"La mia poetica nasce da una convinzione."],[2.89,`La poesia deve essere capace di stimolare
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
superare i confini di quella realt\xE0`],[8.85,"e provare il piacere dell\u2019indefinito."]]};function i0(i){let e=O=>i("sound-"+O+".mp3"),t=["aria","passo0","passo1","passo2","passo3","campane","rondini","fronde","poesia",...Object.keys(ru)],n={},r={},s=!1,o,a,l,c,d=!1,u=!1,p=!1,f=null,m=-2,_=0,g=-1,h=-1,w=-1,A=4,y=13,b=1,M=0,N=null,B=.8,E=!1,x=(O,R=0,K=1)=>Math.min(K,Math.max(R,O)),P=()=>performance.now()*.001;function F(O,R){let K=o.createGain();return K.gain.value=R,K.connect(O),K}function W(O,R,K=.1){if(!O)return;let ie=o.currentTime;O.gain.cancelScheduledValues(ie),O.gain.setTargetAtTime(R,ie,K)}function k(O){return r[O]?r[O]:r[O]=Promise.resolve().then(async()=>{let R=e(O),K;if(R.startsWith("data:")){let ie=atob(R.slice(R.indexOf(",")+1)),oe=new Uint8Array(ie.length);for(let ee=0;ee<ie.length;ee++)oe[ee]=ie.charCodeAt(ee);K=oe.buffer}else K=await(await fetch(R)).arrayBuffer();return n[O]=await o.decodeAudioData(K)}).catch(()=>null)}function X(O,R,K=0,ie=1,oe=19e3,ee=0,Se=K){if(!o||!n[O]||u||p)return;let Y=o.createBufferSource();Y.buffer=n[O],Y.playbackRate.value=ie;let le=F(l,R),ve=o.currentTime+ee;if(o.createStereoPanner){let de=o.createStereoPanner();de.connect(le),de.pan.setValueAtTime(K,ve),Se!==K&&de.pan.linearRampToValueAtTime(Se,ve+Y.buffer.duration/ie),le=de}if(oe<18e3){let de=o.createBiquadFilter();de.type="lowpass",de.frequency.value=oe,de.Q.value=.42,de.connect(le),le=de}Y.connect(le),Y.start(ve)}function D(){if(!d){d=!0;try{o=new(window.AudioContext||window.webkitAudioContext),a=F(o.destination,p?0:s?.115:.93),l=F(a,0),c=F(l,1.52)}catch{E=!0,o=null}o&&(k("aria").then(O=>{if(!O)return;let R=Math.round(O.sampleRate*.45);for(let ie=0;ie<O.numberOfChannels;ie++){let oe=O.getChannelData(ie);for(let ee=0;ee<R;ee++){let Se=oe.length-R+ee,Y=ee/R*Math.PI*.5;oe[Se]=oe[Se]*Math.cos(Y)+oe[ee]*Math.sin(Y)}}let K=o.createBufferSource();K.buffer=O,K.loop=!0,K.loopStart=R/O.sampleRate,K.loopEnd=O.duration,K.connect(c),K.start(0,K.loopStart),W(l,f?.key==="poesia"?.14:f?.41:1,.48)}),t.forEach(k))}o&&o.state!=="running"&&!u&&o.resume().catch(()=>{})}function re(O,R){let K=(g+1+Math.floor(Math.random()*3))%4;g=K;let ie=.91+Math.random()*.12+.075*B,oe=O?-.13:.13,ee=(.92+Math.random()*.26)*(.58+.74*R);if(X("passo"+K,ee,oe,ie,3700+10500*B),B>.02)X("passo"+K,ee*.19*B,-.45,ie,2800,.026),X("passo"+K,ee*.11*B,.36,ie,1900,.059);else if(n.fronde){let Se=o.createBufferSource();Se.buffer=n.fronde;let Y=F(l,0),le=o.currentTime;Y.gain.linearRampToValueAtTime(ee*.2,le+.047),Y.gain.linearRampToValueAtTime(0,le+.23),Se.playbackRate.value=1.28+Math.random()*.4,Se.connect(Y),Se.start(le,1+Math.random()*2,.4)}}function j(O,R,K,ie,oe=!1){if(!d||u)return;let ee=h<0?0:x(O-h,0,.2);if(h=O,M+=ee,f&&!f.done&&!f.virtual){let Y=f,le=P(),ve=me();if((!Y.watch||ve>Y.checkAt+.025)&&(Y.watch=le,Y.checkAt=ve),le-Y.watch>(Y.wait?6:2.2)){if(Y.offset=ve,Y.watch=le,Y.node){Y.node.onended=null;try{Y.node.stop()}catch{}Y.node=null}Y.el?se(Y):ge(Y)}}if(!o)return;B=1-x((K-.2)/.1),w!==(oe?-1:B)&&(W(c,oe?.18:1.79-.56*B,.4),w=oe?-1:B),f&&me()>=f.duration&&!f.done&&(f.done=!0,W(l,1,.7));let Se=o.currentTime;if(R>.12&&f?.key!=="poesia"&&!p){_+=ee*R*2.15;let Y=Number.isFinite(ie)?Math.floor(ie/Math.PI):Math.floor(_);Y!==N&&Se-m>.205&&(re(Y&1,R),m=Se),N=Y}else N=null;if(!oe&&!p&&(!f||f.done)){if(M>=y&&B>.55&&(X("campane",.33,-.31,.985,5200),y=M+65+Math.random()*26),M>=A){let Y=(Math.random()-.5)*1.36;X("rondini",.55+Math.random()*.24,Y,.88+Math.random()*.25,14900,0,-.8*Y),A=M+12+Math.random()*14}M>=b&&B<.66&&(X("fronde",.73+Math.random()*.35,-.3+Math.random()*.61,.81+Math.random()*.28,17800,0,.28),b=M+7+Math.random()*7)}}function pe(){return f?.duration??39.32}function me(){let O=f;if(!O)return 0;if(O.done)return O.duration;if(O.wait)return O.offset;if(O.el&&O.el.ended)return O.duration;let R=O.el&&!O.virtual?O.el.currentTime:O.clock?O.offset+(u&&O.virtual?O.hold:O.virtual?P():o.currentTime)-O.base:O.offset;return x(R,0,O.duration)}function Te(){if(!f)return;let O=f;if(f=null,O.el&&(O.el.pause(),O.el.removeAttribute("src"),O.el.load()),O.node){W(O.gain,0,.009);try{O.node.stop(o.currentTime+.045)}catch{}}W(l,1,.42)}function se(O){O!==f||O.virtual||(O.el&&(O.offset=Math.max(O.offset,O.el.currentTime||0),O.el.pause(),O.el.onerror=null,O.el=null),O.wait=!1,O.virtual=!0,O.clock=!0,O.hold=O.base=P())}function ge(O){if(O!==f)return;O.wait=!1;let R=()=>se(O);try{O.el=new Audio(e(O.key)),O.el.muted=p,O.el.onerror=R,O.el.currentTime=O.offset,u||O.el.play().catch(R)}catch{R()}}function _e(O,R=0){D(),Te();let K=O==="poesia"?39.32:ru[O]?.[0];if(!K)return;let ie=f={key:O,offset:x(R,0,K),duration:K,wait:!0};if(ie.offset>=K){ie.done=!0;return}if(E||o.state==="closed")return ge(ie);W(l,O==="poesia"?.14:.41,.18);let oe=ee=>{if(ie!==f||ie.el||ie.virtual)return;if(!ee)return ge(ie);let Se=ie.node=o.createBufferSource();Se.buffer=ee,ie.gain=F(a,0),Se.connect(ie.gain),ie.wait=!1,ie.base=o.currentTime,ie.clock=!0,W(ie.gain,O==="poesia"?1:1.09,.005),Se.onended=()=>{f===ie&&(ie.done=!0,W(l,1,.75))};try{Se.start(0,ie.offset)}catch{ge(ie)}};n[O]?oe(n[O]):k(O).then(oe)}let J=new Set;function G(O,R){let K=new Audio("voci/"+O+".mp3");return J.add(K),K.muted=p,K.volume=x(R),u||K.play().catch(()=>{}),K}function H(O){J.delete(O),O.pause(),O.removeAttribute("src"),O.load()}function ae(O){if(u!==!!O){u=!!O,h=-1;for(let R of J)u?R.pause():R.ended||R.play().catch(()=>{});o&&(u?o.suspend():o.resume()).catch(()=>{}),!(!f||f.done)&&(f.watch=0,f.virtual?u?f.hold=P():f.base+=P()-f.hold:f.el&&(u?f.el.pause():f.el.play().catch(()=>{})))}}function ce(){return!!f?.virtual}function te(O){p=!!O,!p&&d&&D(),W(a,p?0:s?.115:.93,.025),f?.el&&(f.el.muted=p);for(let R of J)R.muted=p}function ne(O){s=O,W(a,p?0:O?.115:.93,O?.08:.36)}return{reading:ne,bus:()=>({ctx:o,world:l,fx:X,media:G,release:H}),start:D,update:j,mute:te,pause:ae,silent:ce,recite:()=>_e("poesia"),memory:O=>_e(O),stop:Te,seek:O=>_e(f?.key??"poesia",O),time:me,duration:pe}}var ht=i=>document.getElementById(i),s0=i=>document.getElementById("raw-"+i).textContent.trim(),At=i0(s0),{min:Rs,max:Is,atan2:Hr,sin:Un,cos:xi,exp:o0,hypot:Qi,PI:Cs,abs:ai}=Math,Ei=(i,e=0,t=1)=>Is(e,Rs(t,i)),su=(i,e,t,n)=>i+(e-i)*(1-o0(-n*t)),sf=(i,e,t,n)=>i+Hr(Un(e-i),xi(e-i))*(1-o0(-n*t)),Ao=i=>Ei(i)**2*(3-2*Ei(i)),r0=(i=0,e=0,t=0)=>new xe(i,e,t),Ai=(i,e)=>ht(i).hidden=!e,of=(i,e)=>ht(i).querySelector("use").setAttribute("href","#"+e),Gi=new Set;async function g_(i,e,t){i!=="portrait"&&At.start();let n=()=>At.start();for(let L of["pointerdown","keydown"])window.addEventListener(L,n,{once:!0});let{camera:r,body:s,draw:o,resize:a,world:l,renderer:c}=await n0(s0,e,t),d=68,u=0,p="home",f=0,m=performance.now(),_=!1,g=!1,h=!1,w=!1,A=!1,y=!1,b=0,M=-2,N=0,B=0,E=3.08,x=0,P=0,F=0,W=0,k=0,X=!1,D=0,re=0,j=-.38,pe=null,me=0,Te=0,se=0,ge=0,_e=0,J=1,G=0,H="",ae=!0,ce=0,te=0,ne=0,O=0,R=window.canti;function K(){return C?["biblioteca","casa","falegname","telaio"][C.door.room]:Nh(b,M)?"vie":M<-9?M>-24.65&&Qi(b+6.23,M+23.78)<5.4?"gradini":Fh(b,M)?"festa":Bh(b,M)?"sabato":b<-2.52&&b>-7.7&&M>-16.8&&M<-9.56?"campana":ai(b)<10.3&&M>-24.67?"piazza":"borgo":M<12.1?ai(b)>8.9?"borgo":b>-3.64&&b<2.8&&M>.86&&M<6.35?"silvia":b>-3.64&&b<3.64&&M>-.61&&M<=.86?"rimembri":b>4&&M>0?"orti":M>=6.35?"porta":"borgo":b<-10?M<34?"grano":"covoni":b>10?M<36?"vigna":"oliveto":M>43&&ai(b)<7?"infinito":M>=34?"colle":M>19&&xi(N)<-.54?"sguardo":ai(b-di(M))<2.15?"sentiero":"prato"}R.connect({position:At.time,finalToggle(){w&&(ht("audio").click(),!A)||de(!A)},unmute(){w&&ht("audio").click()},mix(L){L&&H&&(At.stop(),H="",fe("words","")),At.reading(L)}});let ie=s.root,oe=r0(),ee=ht("view"),Se=()=>{Gi.clear(),me=Te=0,pe=null,ht("stick").firstElementChild.style.transform=""};function Y(L){Ai("doorTags",L==="walk"&&!C),p=document.body.dataset.mode=L;for(let[he,Ae]of[["cover","home"],["foot","home"],["road","walk"],["loc","walk"],["end","end"],["closeup","portrait"],["recital","poem"]])Ai(he,Ae===p);Ai("brand",p!=="walk"),ht("words").textContent="",ht("cue").textContent=""}function le(L,he=4){ht("cue").textContent=L,G=f+he}function ve(L){g||(g=!0,ht("fade").style.opacity=1,Se(),setTimeout(()=>{L(),m=performance.now(),Hi(0),requestAnimationFrame(()=>{g=!1,ht("fade").style.opacity=0})},345))}function de(L){A=L,At.pause(L||_),p==="poem"&&R.external(At.time(),39.32,!L,!1,w),of("pauseBtn",L?"play":"pause"),ht("pauseBtn").setAttribute("aria-label",L?"Riprendi":"Pausa")}function z(L){_=L,Ai("curtain",L),Se(),At.pause(_||A),R.pause(_),m=performance.now(),ht("mt").textContent=p==="home"?"Comandi":"Pausa",ht("resume").textContent=p==="home"?"Indietro":"Riprendi",_?(ht("resume").focus({preventScroll:!0}),ht("curtain").scrollTop=0):ht("resume").blur()}let S=kh(l.blocks),q=S,C=null,v=null,T=!1,U=!1,I=[],V=-1,$=0,Z=new Set,ue=0,be=vp(Ge),Me=l.doors.map((L,he)=>{let Ae=document.createElement("button");return Ae.className="pin",Ae.textContent=Uc[L.room],Ae.hidden=!0,Ae.onclick=()=>{Ae.blur(),Q(L)?we(L):Ge(he)},ht("doorTags").appendChild(Ae),Ae}),fe=(L,he)=>{let Ae=ht(L);Ae.textContent!==he&&(Ae.textContent=he)};function Pe(L){fe("where",L),Ai("where",!!L)}function Q(L){return Qi(b-L.x,M-L.d)<2.28&&(b-L.x)*L.nx+(M-L.d)*L.nd>0}function ye(L){C||p!=="walk"||_||g||(U=L,Ai("atlas",L),Se(),At.pause(L),R.pause(L),m=performance.now(),L?(be(b,M,N,I),ht("atlas").scrollTop=0,ht("dismiss").focus({preventScroll:!0})):ht("dismiss").blur())}function Re(){let L=p==="walk"&&!C;if(Ai("doorTags",L),Ai("openMap",L),!L)return;let he=r0();for(let Ae=0;Ae<l.doors.length;Ae++){let Ce=l.doors[Ae],Ee=Me[Ae],Be=Qi(b-Ce.x,M-Ce.d),Oe=(b-Ce.x)*Ce.nx+(M-Ce.d)*Ce.nd;he.set(Ce.x+.26*Ce.nx,1.85,-Ce.d-.26*Ce.nd).project(r);let He=Be<5.4&&Oe>.27&&ai(he.x)<(innerWidth>690?.84:.67)&&ai(he.y)<.6&&ai(he.z)<1&&S.pointClear(b,M,Ce.x+.44*Ce.nx,Ce.d+.44*Ce.nd);He&&(Ee.style.left=(he.x+1)*50+"%",Ee.style.top=(1-he.y)*50+"%"),Ee.hidden=!He}}function De(){stops.clear();film.leave();C&&(C=null,l.inside(-1),q=S),v=null,I=[],V=-1,$=0,Pe(""),ht("words").textContent=""}function Ie(L){u=0,d=68,N=F=L,B=W=k=O=P=0,E=3.08,Se()}function we(L){p!=="walk"||C||!L||!Q(L)||(Ne(!1),At.stop(),H="",ve(()=>{C={...l.inside(L.room),door:L},q=kh(C.blocks,Mp),T=X,X=!0,b=0,M=1.4,v=null,Ie(0),ht("words").textContent="",le("Trascina per guardarti intorno.",3),Pe("Interno"),L.room===0?film.enter():L.room===1&&stops.enter("cucina")}))}function Ue(uphill=false){let L=C.door;At.stop(),H="",Ne(!1),ve(()=>{De(),b=L.x+L.nx*1.46,M=L.d+L.nd*1.46,X=T,Ie(Hr(L.nx,L.nd)),le("Di nuovo nel borgo.",2.3),uphill&&Ge(stops.next())})}function Le(){p==="walk"&&(C?Ue():v?we(v):_a(b,M)?ct():stops.near()?stops.replay():le("Avvicinati a una porta segnata sulla mappa.",3))}function Ne(L){h=L,$=0,L||(I=[],V=-1,G=0),ht("auto").querySelector("span").textContent=L?"Fermati":"Verso la siepe",of("auto",L?"pause":"path"),L&&(B=0,E=3.08,u=0)}function Ge(L){if(U&&ye(!1),C||p!=="walk")return;Ne(!1);let[,he,Ae,Ce]=bn[L];if(Ce&&Q(Ce)){we(Ce);return}let Ee=S.route(b,M,he,Ae);if(!Ee.length){le("Fai qualche passo in uno spazio aperto e riprova.");return}I=Ee,V=L,Ne(!0),le("Verso "+bn[L][0],2.1)}function st(){let L=V,he=bn[L]?.[3];Ne(!1);k=0;if(stops.arrive(L))return;he?(N=F=Hr(-he.nx,-he.nd),le(matchMedia("(pointer: coarse)").matches?"Tocca Entra per aprire la porta.":"Premi E per entrare.",3.5)):Number.isFinite(bn[L][4])?(N=F=bn[L][4],B=bn[L][5]||0,X=!0,u=bn[L][7]||0,le("",0)):L===Uh?le("Siediti sulla pietra per ascoltare L\u2019infinito."):le(bn[L][0],2.4)}Je("openMap",()=>ye(!0)),Je("dismiss",()=>ye(!1)),Je("use",Le);for(let[L,he]of[["front",-.99],["angle",-.38],["profile",.57]])Je(L,()=>{j=he,B=0,J=1});function lt(L=!1){De(),Ne(!1),At.stop(),de(!1),H="",Y(L?"portrait":"home"),M=29,b=di(M),j=-.38,B=0,J=1,ge=0,W=0,te=0,ie.visible=!0,X=!1,ne=f}function vt(L=-10.8){De(),stops.reset(L),Z.clear(),y=!1,ue=0,At.start(),At.stop(),de(!1),Y("walk"),Ne(!1),u=0,d=68,M=L,b=di(M),k=O=W=x=F=B=N=re=ge=0,X=!1,E=3.08,L<-9&&(b=.26,N=F=Cs,B=.025),D=M>38?3:M>25?2:M>10?1:0,H="",le(M>42?"Accomodati sulla pietra.":"\xC8 sabato. Si fa sera.",3.3)}function ct(){p!=="walk"||C||!_a(b,M)||(Se(),Ne(!1),At.stop(),H="",Y("poem"),se=_e=0,ce=M,ne=b,te=0,ge=0,X=!1,ie.visible=!0,ht("time").value=0,de(!1),At.start())}function qe(){At.recite(),te=1,de(!1)}function tt(){if(p==="home"){ht("start").click();return}if(p==="walk"){if(C){if(C.door.room===1)Ue(true);return}h?Ne(!1):_a(b,M)?ct():Ge(stops.next())}else p==="poem"?de(!A):p==="end"&&ht("again").click()}function gt(){p==="walk"&&(X=!X,u=0,B=0,E=3.08,le(X?"In prima persona":"In terza persona",1.5))}function Je(L,he){ht(L).onclick=Ae=>{Ae.currentTarget.blur(),he()}}Je("start",()=>{At.start(),ve(()=>vt())}),Je("portrait",()=>ve(()=>lt(!0)));function Mt(){Hi(0);let L=p==="portrait"||p==="home"?"Giacomo-Leopardi.png":"Recanati-1819.png";ee.toBlob(he=>{if(!he)return;let Ae=document.createElement("a");Ae.href=URL.createObjectURL(he),Ae.download=L,document.body.appendChild(Ae),Ae.click(),Ae.remove(),setTimeout(()=>URL.revokeObjectURL(Ae.href),3e4)},"image/png")}Je("photo",Mt),Je("back",()=>ve(()=>lt())),Je("home",()=>{z(!1),ve(()=>lt())}),Je("restart",()=>ve(()=>vt())),Je("summit",()=>{At.start(),z(!1),ve(()=>vt(46.72))}),Je("again",()=>{Y("poem"),se=3,_e=0,qe()}),Je("stand",()=>ve(()=>vt(46.35))),Je("auto",tt),Je("sit",ct),Je("camera",gt),Je("audio",()=>{w=!w,w&&R.mute(),At.mute(w),of("audio",w?"silent":"sound"),ht("audio").setAttribute("aria-label",w?"Attiva audio":"Disattiva audio")}),Je("pauseBtn",()=>de(!A)),Je("options",()=>z(!0)),Je("resume",()=>z(!1)),document.fullscreenEnabled||Ai("expand",!1),Je("expand",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>le("Schermo intero non disponibile"))}),ht("time").oninput=L=>{te||(se=3,qe()),At.seek(+L.target.value)};function Nt(){a(+ht("quality").value)}ht("quality").onchange=Nt,window.addEventListener("resize",Nt),document.addEventListener("visibilitychange",()=>{document.hidden&&!window.studio.active&&p!=="home"&&!_&&!U&&z(!0)}),window.addEventListener("blur",Se),window.addEventListener("keydown",L=>{if(window.halted||L.altKey||L.metaKey||L.ctrlKey||g)return;let he=L.code;if(he==="Escape"){U?ye(!1):p==="portrait"&&!_?ht("back").click():z(!_);return}if(!_){if(p==="walk"&&he==="KeyM"&&!C){L.preventDefault(),L.repeat||ye(!U);return}if(!U){if(p==="walk"&&he.startsWith("Arrow")&&L.preventDefault(),he==="KeyE"&&p==="walk"){L.preventDefault(),L.repeat||Le();return}if(he==="KeyP"&&!L.repeat){Mt();return}if(!(["Space","Enter"].includes(he)&&document.activeElement?.tagName==="BUTTON")&&!(L.target.tagName==="INPUT"&&he.startsWith("Arrow"))){if(["Space","Enter","KeyV","KeyF","KeyC"].includes(he)){if(L.preventDefault(),L.repeat)return;he==="KeyC"?gt():he==="KeyV"?ht("audio").click():he==="KeyF"?ht("expand").click():tt();return}Gi.add(he),p==="portrait"&&he.startsWith("Arrow")&&(j+=(he==="ArrowLeft"?-1:1)*.115)}}}}),window.addEventListener("keyup",L=>Gi.delete(L.code)),ee.onpointerdown=L=>{!_&&!g&&(ee.setPointerCapture(L.pointerId),pe=[L.pointerId,L.clientX,L.clientY])},ee.onpointermove=L=>{if(!pe||pe[0]!==L.pointerId)return;let he=(L.clientX-pe[1])/Rs(innerHeight,innerWidth)*3.5,Ae=(L.clientY-pe[2])/innerHeight;pe=[L.pointerId,L.clientX,L.clientY],p==="portrait"&&(j-=he,B=Ei(B+Ae,-.27,.29)),(p==="poem"||p==="end")&&(_e-=he),p==="walk"&&(ai(he)+ai(Ae)>.001&&(u=0),N-=he,B=Ei(B+Ae*1.34,-.41,.55),re=0)},ee.onlostpointercapture=()=>pe=null,ee.onwheel=L=>{p==="portrait"?J=Ei(J+L.deltaY*.001,.72,2.6):E=Ei(E+L.deltaY*.0025,1.56,4.45)};let Ft=ht("stick");function Qt(L){let he=Ft.getBoundingClientRect(),Ae=(L.clientX-he.left)/he.width-.5,Ce=(L.clientY-he.top)/he.height-.5,Ee=Is(.33,Qi(Ae,Ce));me=Ae/Ee,Te=-Ce/Ee,Ft.firstElementChild.style.transform="translate("+me*30+"px,"+-Te*30+"px)"}Ft.onpointerdown=L=>{Ft.setPointerCapture(L.pointerId),Qt(L)},Ft.onpointermove=L=>{Ft.hasPointerCapture(L.pointerId)&&Qt(L)},Ft.onlostpointercapture=()=>{me=Te=0,Ft.firstElementChild.style.transform=""};let zt=(L,he)=>+(Gi.has(L)||Gi.has(he)),qt=(L,he,Ae,Ce,Ee,Be,Oe)=>{r.position.set(L,he,Ae),r.lookAt(Ce,Ee,Be),r.fov=Oe,r.updateProjectionMatrix(),r.updateMatrixWorld()};function Bn(L,he,Ae,Ce,Ee){ie.position.set(b,L,-M),ie.rotation.y=he,s.pose(f,W,Ce,Ae,Ee),oe.set(b,L+1,-M)}function Ci(L,he){let Ae="";for(let Ce of L)he>=Ce[0]&&(Ae=Ce[1]);!ht("subs").checked&&!At.silent()&&(Ae=""),ht("words").textContent!==Ae&&(ht("words").textContent=Ae)}const film=(()=>{
 const ctl=window.studio, {song,poem,pages}=ctl.mix
 const pi=Math.PI,sin=Math.sin
 const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),between=(t,a,b)=>ease((t-a)/(b-a))
 const box=(x,y,z)=>new tn(x,y,z),mat=color=>new ln({color,roughness:.82,side:ut})
 function buildBook(){
   const book=new Rt(),leather=mat(0x592819),bands=mat(0xba8645),paper=mat(0xdab980),edge=mat(0x957144)
   const mesh=(parent,geometry,material,x,y,z)=>{
    const part=new et(geometry,material)
    part.position.set(x,y,z);parent.add(part);part.castShadow=true;part.receiveShadow=true;return part
   }
   function typeset(right){
    const sheet=document.createElement('canvas');sheet.width=512;sheet.height=768
    const ctx=sheet.getContext('2d')
    const fade=ctx.createLinearGradient(right?0:512,0,right?512:0,0)
    for(const [x,c] of [[0,'#846441'],[.17,'#eed7a9'],[.48,'#fff2cf'],[1,'#e5cd99']])fade.addColorStop(x,c)
    ctx.fillStyle=fade;ctx.fillRect(0,0,512,768)
    let noise=417
    const random=()=>((noise=Math.imul(1664525,noise)+1013904223>>>0)/4294967296)
    ctx.fillStyle='rgba(113,64,10,.055)'
    for(let i=0;i<4600;i++)ctx.fillRect(random()*512,random()*768,random()*2,random()*3)
    ctx.fillStyle='#563416';ctx.textAlign='center';ctx.font='italic 22px serif'
    ctx.fillText(right?'I L I A D I S':'H O M E R I',256,64)
    ctx.fillRect(65,79,382,2);ctx.fillRect(65,84,382,1)
    ctx.font='20px serif';ctx.fillText(right?'1':'',256,716)
    if(!right){
      ctx.font='bold 34px serif';ctx.fillText('Ο Μ Η Ρ Ο Υ',256,266)
      ctx.font='bold 48px serif';ctx.fillText('Ι Λ Ι Α Σ',256,354)
      ctx.fillRect(161,406,190,2)
      ctx.font='italic 22px serif';ctx.fillText('I L I A S',256,473)
    }else{
      ctx.font='bold 27px serif';ctx.fillText('Α',256,151)
      ctx.textAlign='left';ctx.font='20px serif'
      const verses=['Μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος','οὐλομένην, ἣ μυρί᾽ Ἀχαιοῖς ἄλγε᾽ ἔθηκε,','πολλὰς δ᾽ ἰφθίμους ψυχὰς Ἄϊδι προΐαψεν','ἡρώων, αὐτοὺς δὲ ἑλώρια τεῦχε κύνεσσιν','οἰωνοῖσί τε πᾶσι, Διὸς δ᾽ ἐτελείετο βουλή,','ἐξ οὗ δὴ τὰ πρῶτα διαστήτην ἐρίσαντε','Ἀτρεΐδης τε ἄναξ ἀνδρῶν καὶ δῖος Ἀχιλλεύς.','Τίς τ᾽ ἄρ σφωε θεῶν ἔριδι ξυνέηκε μάχεσθαι;','Λητοῦς καὶ Διὸς υἱός· ὃ γὰρ βασιλῆϊ χολωθεὶς','νοῦσον ἀνὰ στρατὸν ὦρσε κακήν, ὀλέκοντο δὲ λαοί,','οὕνεκα τὸν Χρύσην ἠτίμασεν ἀρητῆρα','Ἀτρεΐδης· ὃ γὰρ ἦλθε θοὰς ἐπὶ νῆας Ἀχαιῶν']
      verses.forEach((v,j)=>ctx.fillText(v,70,211+j*35,389))
    }

    // The spine faces away from the reader along local +Z.
    const flip=document.createElement('canvas');flip.width=512;flip.height=768
    const front=flip.getContext('2d');front.translate(512,768);front.rotate(Math.PI);front.drawImage(sheet,0,0)
    const tex=new yn(flip);tex.colorSpace=Gt;tex.anisotropy=4
    return new ln({map:tex,roughness:.98,side:ut})
   }
   const ink=[typeset(false),typeset(true)]
   for(const side of [-1,1]){
    const page=new Rt();book.add(page);page.rotation.z=side*.095
    mesh(page,box(.188,.011,.274),leather,side*.094,-.021,0)
    mesh(page,box(.178,.033,.252),paper,side*.09,0,0)
    for(let k=0;k<4;k++)mesh(page,box(.179,.00064,.253),edge,side*.0905,-.009+k*.006,0)
    mesh(page,new sn(.178,.252),ink[+(side<0)],side*.09,.0168,0).rotation.x=-pi/2
   }
   mesh(book,box(.022,.031,.272),leather,0,-.013,0)
   for(let z of [-.118,-.09,.09,.118])mesh(book,box(.023,.032,.006),bands,0,-.013,z)
   const leaf=new Rt();book.add(leaf);leaf.position.y=.018
   const sheetGeo=new sn(.178,.252,28,5)
   sheetGeo.translate(.089,0,0);sheetGeo.rotateX(-pi/2)
   const sheet=mesh(leaf,sheetGeo,ink[1],0,0,0)
   const buffer=sheetGeo.attributes.position,original=buffer.array.slice()
   function turn(p){
    leaf.visible=p>0&&p<1
    if(!leaf.visible)return
    leaf.rotation.z=pi-.104-(pi-.208)*ease(p)
    sheet.material=ink[+(p<.5)]
    for(let i=0;i<buffer.count;i++){
      const ratio=original[3*i]/.178
      buffer.setY(i,sin(p*pi)*(.024*sin(pi*ratio)+original[3*i+2]*ratio*.15))
    }
    buffer.needsUpdate=true;sheetGeo.computeVertexNormals()
   }
   return {book,turn}
 }
 let bound=null,out=false
 function back(){
   if(out){l.inside(0);out=false}
   l.village.update(f,b,M,N,At.bus(),false,0,true)
 }
 function leave(){
   ht('libReplay').hidden=true
   if(ctl.active)ctl.reset()
   if(out)back()
   if(bound)bound.book.visible=false
   s.face.userData.reading=null
 }
 function finish(){
   back()
   if(bound)bound.book.visible=false
   s.face.userData.reading=null
   ie.visible=false;G=0;Se();At.pause(false)
   ht('libReplay').hidden=false
   le("Trascina per guardarti intorno.",2.5)
 }
 function enter(){
   if(ctl.active||C?.door.room!==0||_)return
   if(!bound)bound=buildBook()
   R.close();At.stop();Se();H="";fe("words","");back();At.pause(true);le("",0)
   ht('libReplay').hidden=true;ctl.open(finish,w,false)
 }
 ht('libReplay').onclick=()=>{ht('libReplay').blur();enter()}
 function draw(t){
   const u=t-song,v=t-poem
   const outside=(u>=8.22&&u<13.45)||(v>=11.17&&v<18.6)
   if(outside){
     if(!out){l.inside(-1);out=true}
     ie.visible=false
     l.village.cantora(t, u<13.45?u:20)
     const zoom=between(u,8.22,13.45)
     qt(-1.96,1.537,-3.04,-2.955,1.63,-3.141, (v>0?42:49-7*zoom)*(r.aspect<.82?1.2:1))
     oe.set(-3.55,1.8,-3.22);o(t,oe,1.54);return
   }
   if(out)back()
   ie.visible=true
   const setDown=between(u,1.95,3.15),hold=1-between(u,3.17,4.05),pivot=between(u,3.52,4.61)
   const speed=between(u,4,4.76)*(1-between(u,8.05,8.88))
   const stride=(n,a)=>n<=0?0:n>=a?n-a*.5:(n**3/a**2)*(1-n/(2*a))
   const travel=Math.min(4.05,(stride(u-4,.76)-stride(u-8.05,.83))*4.05/4.085)
   const x=-.77+travel,z=-3.72+travel*.09
   ie.position.set(x,0,z);ie.rotation.y=pi-pivot*1.48-.08*between(u,8.05,9.3)+.09*between(v,7,10)
   const gaze=between(u,.64,1.97)
   const read=(1-gaze)*(1-.69*(between(t,28,30)-between(t,33,36))-.36*(between(t,43.2,45.4)-between(t,54,57))-.71*(between(t,69,72)-between(t,76,80))-.87*(between(t,90,92)-between(t,96,98)))
   const headTurn=-.56*(between(u,.97,2.4)-pivot)-.17*sin(t*.31)*read+.065*sin(t*.37)
   s.pose(t,travel*2*pi/1.26,speed,headTurn,0,{upper:-.55+.32*setDown,lower:-1.6+.63*setDown,hold})
   s.torso.rotation.x+=.115*setDown*hold
   s.head.rotation.x+=.554*read-.082*gaze+.025*sin(1.37*t)+.07*(between(v,3.2,6)-between(v,8.2,11))
   s.face.userData.reading=[2.5*sin(t*1.85)*read-1.6*gaze,read*3.4-gaze*1.1]
   const {book,turn}=bound
   book.visible=true
   if(u<3.15){
     if(book.parent!==s.chest)s.chest.add(book)
     book.position.set(0,1.108-.207*setDown,.454-.039*setDown)
     book.rotation.set(-.31+.44*setDown,0,.013*sin(t*.83)*(1-setDown))
   }else{
     if(book.parent!==C.room)C.room.add(book)
     book.position.set(-.77,.85,-4.14);book.rotation.set(0,pi,0)
   }
   turn(pages.reduce((p,n)=>t>=n?(t-n)/1.16:p,0))
   const narrow=r.aspect<.87
   function shot(cx,cy,cz,tx,ty,tz,fov,depth=0){
      qt(cx,cy,cz,tx,ty,tz,Math.min(78,fov*(narrow?1.3:1)))
      oe.set(tx,ty,tz);o(t,oe,depth||r.position.distanceTo(oe))
   }
   function portrait(q,rev=1){
     shot(x+rev*(.55-.16*q),1.57+.025*q,z-.75+.14*q,x,1.495,z-.11,37-q*3)
   }
   function paper(q){
     shot(x+.33-.13*q,1.65,z-.16,x,1.078,z-.44,43-4*q)
   }
   function mid(q){
     shot(x+1.26-.35*q,1.53+.07*q,z-1.53+.38*q,x,1.244,z-.155,37+3*q)
   }
   if(t<8)mid(between(t,0,8))
   else if(t<19.92)shot(2.62-.65*between(t,8,20),1.88,-1.69,x,1.28,z-.14,45)
   else if(t<28.9)paper(between(t,19.92,29))
   else if(t<37.13)portrait(between(t,29,37))
   else if(t<44.85)shot(-2.87+.34*between(t,37,45),1.66,-3.05,x,1.32,z-.16,46)
   else if(t<57.2)portrait(between(t,45,57),-1)
   else if(t<61.45)paper(1-between(t,57,62))
   else if(t<71.7)shot(1.91+.26*between(t,61,72),1.58,-5.04,2.94,1.28,-5.67,48)
   else if(t<80.45)shot(2.04-.45*between(t,72,80),1.92,-5.52,x,1.32,z-.14,40)
   else if(t<89.82)mid(1-between(t,80,90))
   else if(t<97.3)portrait(between(t,90,97))
   else if(u<.36)shot(-2.57+.4*between(t,97,111),1.48,-4.18,x,1.26,z-.18,45)
   else if(u<3.52)mid(.85-between(u,.36,3.52)*.3)
   else if(u<8.22)shot(.58,1.67,-6.25,x,1.22,z,46)
   else if(v<4.64)shot(1.32,1.64,-2.49,x,1.37,z,35)
   else if(v<11.17)shot(x+.46,1.59,z+.88-.14*between(v,4.64,11),x+.1,1.5,z,35)
   else shot(-.96,1.53+.26*between(v,18.6,21),-3.63,x,1.38,z,39)
 }
 return {draw,enter,leave}
})()
;
const stops=(()=>{
 const ctl=window.studio, seen=new Set(),again=ht('libReplay'),stepButton=ht('auto')
 const {sin,cos,PI:pi}=Math, clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),segment=(t,a,b)=>ease((t-a)/(b-a))
 const point={bosco:28,poetica:40}
 let name='',loaf=null,stage=null
 function reset(depth){
   seen.clear()
   if(depth>30.45)seen.add('bosco')
   if(depth>42.45)seen.add('poetica')
 }
 function clear(){
   if(name)ctl.reset()
   stage=null;name='';
   s.face.userData.reading=null;again.hidden=true
 }
 function near(){
   if(C)return C.door.room===1?'cucina':''
   for(const scene of ['bosco','poetica']){
     const depth=point[scene]
     if(Math.hypot(b-di(depth),M-depth)<2.78)return scene
   }
   return ''
 }
 function label(){
   if(C)return ''
   if(M>=17&&M<30.6&&Math.abs(b-di(M))<8)return M>=26?'La radura':'Il bosco'
   if(M>37.5&&M<42.6&&Math.abs(b-di(M))<4)return 'Prima della siepe'
   return ''
 }
 function next(){
   if(!seen.has('bosco')&&M<30.6)return Uh-2
   if(!seen.has('poetica')&&M<42.4)return Uh-1
   return Uh
 }
 function buttons(seat){
   const here=near()
   if(C?.door.room===0){
     again.hidden=false
     if(again.lastElementChild.textContent!=='Il racconto')again.lastElementChild.textContent='Il racconto'
   }else{
     again.hidden=!here||h||seat
     if(here){
       const word=seen.has(here)?'Riascolta':'Ascolta'
       if(again.lastElementChild.textContent!==word)again.lastElementChild.textContent=word
     }
   }
   const label=h?'Fermati':C?.door.room===1?'Sali al colle':next()===Uh-2?'Verso il bosco':next()===Uh-1?'Verso la poetica':'Verso la siepe'
   if(stepButton.lastElementChild.textContent!==label)stepButton.lastElementChild.textContent=label
 }
 function finish(){
   const place=name
   name='';s.face.userData.reading=null;ie.visible=!X
   if(loaf&&place==='cucina')loaf.animate(1,0)
   Se();At.pause(false);G=0;fe("words","")
   N=F=0;B=0;O=k=P=W=u=0;d=68
   if(!C){X=false;le(place==='bosco'?'La poetica ti aspetta più avanti.':'Ancora pochi passi fino alla siepe.',3.1)}
   else le("Puoi esplorare la cucina o salire al colle.",3.1)
   buttons(false);m=performance.now()
 }
 function enter(key){
    if(ctl.active||p!=='walk'||_||U)return
    if(key==='cucina'&&C?.door.room!==1)return
    name=key;stage=ctl.catalog[name];seen.add(name)
    R.close();At.stop();H="";fe("words","");le("",0)
    Ne(false);Se();O=k=P=W=0;v=null
    if(name!=='cucina'){M=point[name];b=di(M)}
    else if(!loaf)loaf=bake(C.room)
    l.village.update(f,b,M,N,At.bus(),false,0,true)
    At.pause(true);again.hidden=true;ctl.open(finish,w,false,false,name)
 }
 function replay(){
   if(C?.door.room===0)film.enter()
   else if(near())enter(near())
 }
 again.onclick=()=>{again.blur();replay()}
 function arrive(dest){
    if(dest===Uh-2||dest===Uh-1){
      enter(dest===Uh-2?'bosco':'poetica');return true
    }
    return false
 }
 function check(){
    if(name)return true
    if(C||h||R.isReading()||p!=='walk')return false
    const here=near()
    if(here&&!seen.has(here)&&Math.abs(M-point[here])<.56&&Math.abs(b-di(M))<2.32){
      enter(here);return !!name
    }
    return false
 }
 function bake(room){
    const baked=new Rt();room.add(baked);baked.position.set(.256,.868,-3.96)
    let seed=2107
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    const mesh=(parent,geo,material,x,y,z)=>{
      const part=new et(geo,material);parent.add(part)
      part.position.set(x,y,z);part.receiveShadow=true;part.castShadow=true;return part
    }
    const oak=document.createElement('canvas');oak.width=512;oak.height=256
    const wood=oak.getContext('2d')
    wood.fillStyle='#b68751';wood.fillRect(0,0,512,256)
    for(let i=0;i<1500;i++){
      const xx=rand()*512,yy=rand()*256
      wood.strokeStyle=rand()<.72?'rgba(75,35,13,.11)':'rgba(249,202,123,.2)';wood.lineWidth=rand()+.3
      wood.beginPath();wood.moveTo(xx-112,yy)
      wood.bezierCurveTo(xx-64,yy+3,xx+73,yy-5,xx+145,yy+.7);wood.stroke()
    }
    const grain=new yn(oak);grain.colorSpace=Gt
    mesh(baked,new tn(.588,.021,.347),new ln({map:grain,roughness:.89}),0,-.07,0)
    const halves=[]
    const texture=document.createElement('canvas');texture.width=texture.height=512
    const paint=texture.getContext('2d')
    paint.fillStyle='#ffe2bc';paint.fillRect(0,0,512,512)
    for(let i=0;i<44550;i++){
       const x=512*rand(),y=512*rand(),size=rand()**3*1.8+.28
       paint.fillStyle=rand()<.52?'#71230854':'#fefbe799'
       paint.beginPath();paint.ellipse(x,y,size,size*(.71+.56*rand()),0,0,7);paint.fill()
    }
    const crustMap=new yn(texture);crustMap.colorSpace=Gt;crustMap.anisotropy=4
    const canvas=document.createElement('canvas');canvas.width=canvas.height=512
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#ffdfa8';ctx.fillRect(0,0,512,512)
    for(let i=0;i<6300;i++){
      const radius=.45+rand()**6*7
      ctx.fillStyle=rand()<.52?'#8f572b95':'#ad772e60'
      ctx.beginPath();ctx.ellipse(512*rand(),512*rand(),radius,radius*.81,rand()*3,0,pi*2);ctx.fill()
    }
    const crumb=new yn(canvas);crumb.colorSpace=Gt
    const bread=new ln({side:ut,map:crumb,bumpMap:crumb,bumpScale:.0015,roughness:.99})
    for(const side of [-1,1]){
      const group=new Rt();baked.add(group);halves.push(group)
      const geo=new Zn(1,84,38,side===-1?-pi*.5:pi*.5,pi)
      const vert=geo.attributes.position,cols=[]
      for(let j=0;j<vert.count;j++){
        const X=vert.getX(j),Y=vert.getY(j),Z=vert.getZ(j),groove=Y>0?Math.pow(Math.max(0,cos(14*X-3.4*Z)),12):0
        const fleck=.0016*sin(X*32+Y*43)+.0012*sin(Z*39)+.001*(rand()-.5)
        vert.setXYZ(j,.166*X+fleck,Y*(Y<0?.06:.082)-.008*groove+fleck,.122*Z+fleck)
        const flour=Math.max(0,.09*sin(X*18+Z*17)+.2*rand()+.08*cos(25*Y)),heat=.49+.47*rand()-.26*Y+.28*groove
        cols.push(.76*heat+flour,.21*heat+.32*groove+.66*flour,.04*heat+.17*groove+.38*flour)
      }
      geo.setAttribute("color",new We(cols,3));geo.computeVertexNormals()
      mesh(group,geo,new ln({map:crustMap,bumpMap:crustMap,bumpScale:.0011,vertexColors:true,side:ut,roughness:.92}),0,0,0)
      const cut=mesh(group,new Zn(1,38,21),bread,.002*side,.009,0)
      cut.scale.set(.008,.066,.116)
    }
    const crumbs=new Rt();baked.add(crumbs)
    const crust=new ln({color:0xd9a25c,roughness:.96})
    for(let j=0;j<20;j++)mesh(crumbs,new Zn(.0008+.0025*rand(),5,4),crust,(rand()-.5)*.24,-.055,(rand()-.5)*.28)
    return {animate(split,lift){
       halves.forEach((g,i)=>{const a=i===0?-1:1;g.position.set(a*.074*split,lift,0);g.rotation.set(-lift*.5,.14*split*a,-.033*a*split-lift*a*.83)})
       crumbs.visible=split>.31
    }}
 }
 function draw(t){
    if(!name)return
    let j=0,shots=stage.shots
    while(j+1<shots.length&&shots[j+1][0]<=t)j++
    const start=shots[j][0],end=shots[j+1]?.[0]??stage.duration,
      part=segment(t,start,end),at=i=>shots[i]?.[0]??stage.duration,
      phase=(i,k)=>segment(t,at(i),at(k)),narrow=r.aspect<.87
    ie.visible=true
    const kitchen=name==='cucina',grove=name==='bosco'
    let x=b,z=-M,y=kitchen?0:Br(x,M)
    const eye=(down=0,yaw=0)=>{s.head.rotation.x+=down;s.head.rotation.y+=yaw;s.face.userData.reading=[1.6*sin(.61*t),Math.min(3,down*7)]}
    function camera(cx,cy,cz,tx,ty,tz,fov,depth){
       qt(cx,cy,cz,tx,ty,tz,Math.min(80,fov*(narrow?1.32:1)))
       oe.set(tx,ty,tz)
       o(t,oe,depth??r.position.distanceTo(oe))
    }
    function rel(dx,dy,dz,tx,ty,tz,fov,depth){camera(x+dx,y+dy,z+dz,x+tx,y+ty,z+tz,fov,depth)}
    const close=(q,rev=1,wide=0)=>rel(rev*(.54-.1*q),1.6,-.98+.11*q-wide,0,1.465,-.09,33.5+wide*3)
    const half=(q,rev=1)=>rel(rev*(.67+.55*q),1.53+.04*q,-1.69+.22*q,0,1.277,0,42)
    if(kitchen){
      const crack=stage.crack,split=segment(t,crack-.055,crack+.58),
         reach=segment(t,at(4)-1.4,at(4)+1.85)*(1-segment(t,at(6)-.9,at(6)+1.66)),
         lift=segment(t,at(4)+1.44,crack-.58)*(1-segment(t,at(5)+.37,at(6)-.2))
      const walk=segment(t,at(2)-.2,at(2)+3.6),walkBack=segment(t,at(3)+.1,at(4)-.2)
      const path=walk-walkBack,travel=2.24*(walk+walkBack),speed=sin(walk*pi)+sin(walkBack*pi)
      x=.256-2.14*path;z=-4.425-.93*path
      const towards=segment(t,at(2)-1.5,at(2)+.55)-segment(t,at(3)-.2,at(3)+.85)
      const facing=-2.11*towards-.79*segment(t,at(2)+2.64,at(2)+3.8)*(1-walkBack)+.92*sin(walkBack*pi)
      ie.position.set(x,0,z);ie.rotation.y=facing
      const fire=segment(t,at(2)+3.85,at(3)+.16)*(1-segment(t,at(3)+.25,at(3)+1.5))
      const arms=reach>0?{hold:reach,upper:-.38,lower:-1.04-.308*lift,az:-.027+.135*split,elbow:-.037+.128*split,roll:.48,wrist:.65-.18*lift}
       :{hold:fire,upper:-.5,lower:-1.19,az:.04,elbow:-.05,roll:.28,wrist:.04}
      s.pose(t,travel*2*pi/1.26,speed,0,0,arms)
      s.torso.rotation.x+=reach*.15+.04*path
      eye(.16+.27*reach+.21*path-.15*(phase(6,7)-phase(8,9))-.148*phase(10,11),(.16*sin(t*.4)+.09)*(1-reach))
      loaf.animate(split,.074*lift)
      switch(j){
        case 0:return rel(.98-.4*part,1.56,2.38-.36*part,0,1.19,.1,41)
        case 1:return camera(-1.6+.42*part,1.564,-2.14,.216,1.16,-4.32,43)
        case 2:return camera(-3.17+.26*part,1.55,-3.22,x,1.21,z-.12,47)
        case 3:return camera(-.93,.75,-5.22,-1.98,.745,-6.32,40)
        case 4:return camera(.84-.18*part,1.344,-3.51,.256,.863,-3.96,45)
        case 5:return camera(.17+.07*part,1.196,-3.397,.256,.889,-3.96,42)
        case 6:return rel(1.11-.19*part,1.51,1.49,0,1.21,.17,42)
        case 7:return rel(.46-.15*part,1.589,1.03,0,1.472,.098,35)
        case 8:return camera(2.61-.49*part,1.48,-3.13,.27,1.235,-4.32,40)
        case 9:return camera(-.8,1.34+.16*part,-3.11,.26,1.31,-4.36,44)
        case 10:return camera(-1.18,1.38,-4.8,0,1.44,-.13,38-4*part)
        default:return rel(.46-.21*part,1.53,1.3-.22*part,0,1.425,.08,34)
      }
    }
    const turn=grove?(phase(0,1)-phase(1,2))*.67+.23*(phase(3,4)-phase(5,6))-.26*phase(9,11):
     -.45*(1-phase(1,3))-.12+.27*phase(9,11)
    const progress=phase(0,1)
    const approach=clamp(t/2.55),pace=1-ease(approach)
    let delta=t<2.55?2.55*(.5-approach+approach**3-.5*approach**4):0
    z+=delta;y=Br(x,-z)
    ie.position.set(x,y,z);ie.rotation.y=pi+turn
    const gesture=grove?(phase(3,4)-phase(4,5))*.74+(phase(8,9)-phase(9,10))*.68:
      (phase(2,3)-phase(3,4))*.45+(phase(8,9)-phase(9,10))*.58+(phase(11,12)-phase(12,13))*.55
    s.pose(t,(1.275-delta)*2*pi/1.26,pace,.16*sin(.26*t)+turn*.37,0,{hold:gesture,upper:-.29,lower:-1.57,az:.058,elbow:-.24,wrist:.29,roll:.05})
    s.torso.rotation.y+=.04*sin(t*.71)
    s.torso.rotation.z+=.021*sin(t*.48)
    s.head.rotation.z+=.03*cos(t*.6)
    eye(.01+sin(t*.43)*.052+(grove?.13*sin(t*.16):-.04),0)
    if(grove){
      switch(j){
        case 0:return rel(-.24-.41*part,1.59,-2.47+.61*part,0,1.205,0,40)
        case 1:return rel(-.28+.66*part,1.25,2.57,0,1.4+.83*part,.06,51)
        case 2:return rel(2.52-.26*part,1.68,.22-.73*part,0,1.23,0,43)
        case 3:return close(1-part,-1,.19)
        case 4:return rel(-2.41,1.87-.26*part,-1.42+.45*part,0,1.15,0,45)
        case 5:return rel(1.61,.91,-1.42,0,1.396+part*.1,0,48)
        case 6:return half(1-part,-1)
        case 7:return rel(-.16+.2*part,1.63,-1.19+.166*part,0,1.476,-.07,32)
        case 8:return rel(.48+.33*part,1.62,-1.95,0,1.27,0,36)
        case 9:return close(part,1,.05)
        case 10:{
          ie.visible=false
          const yy=Br(di(21),21)
          return camera(di(21)-.48,yy+1.49,-21.4-part*1.1,x,yy+1.9,-28,46,0)
        }
        default:return rel(.1+.25*part,1.49,-1.47-.43*part,0,1.337,0,40)
      }
    }
    switch(j){
     case 0:return rel(-.63+.23*part,1.53,-2.42+.59*part,0,1.26,0,41)
     case 1:return rel(.25+.39*part,1.662,2.22,0,1.395,0,39)
     case 2:return rel(2.28,1.44,.326-.93*part,0,1.31,0,40)
     case 3:return rel(1.3-.5*part,1.55,-1.56,0,1.42,0,35)
     case 4:return close(part,-1,.08)
     case 5:return half(part,1)
     case 6:return rel(-2.514+.52*part,1.548,-.62,0,1.302,0,41)
     case 7:return rel(.38-.46*part,1.59,-1.35+.24*part,0,1.48,-.08,32)
     case 8:return rel(1.81,1.65,-1.05+part*.9,0,1.36,-.18,40)
     case 9:{
         ie.visible=false
         return camera(x+.12,y+1.75,z+.34,.5+part*.81,2.8,-7,44-7*part,0)
       }
     case 10:return close(part,1,.11)
     case 11:return half(1-part,-1)
     case 12:{
        ie.visible=false
        return camera(x+.16,y+1.55,z,-3.65,y+3.16+.76*part,-39.55-part*1.05,47,0)
     }
     default:return rel(.95-.32*part,1.88,2.22+.37*part,0,1.245,-.71,40)
    }
 }
 return {get name(){return name},enter,draw,reset,clear,check,near,next,replay,arrive,buttons,label}
})();
function Hi(L){f+=L;if(window.studio.active){if(stops.name)stops.draw(window.studio.time());else film.draw(window.studio.time());return}let he=r.aspect<.8,Ae=r.aspect,Ce=0;if(p==="home"||p==="portrait"){let Oe=po(M),He=p==="home",Ve=He?-.32+.045*Un((f-ne)*.24):j,$e=He?1.61:J*1.42,Ke=-1.12+.021*Un(f*.94);Bn(Oe,Ke,.11+.018*xi(f*.69),0,0);let Ye=b+Un(Ke)*.09,ft=-M+xi(Ke)*.09,wt=He&&!he?$e*Rs(.174,Ae*.092):!he&&Ae>1.28?$e*.057:0,Bt=He?1.422:1.475+Is(0,1-J)*.134;qt(Ye+Un(Ve)*$e,Oe+1.54+B,ft+xi(Ve)*$e,Ye-wt*xi(Ve),Oe+Bt,ft+wt*Un(Ve),He?he?32:22:he?Rs(38,17.7/Ae):18.5),Ce=$e*.947}else if(p==="walk"){let Oe=zt("KeyD","ArrowRight")-zt("KeyA","ArrowLeft")+me,He=zt("KeyW","ArrowUp")-zt("KeyS","ArrowDown")+Te,Ve=Ei(Qi(Oe,He)),$e=Gi.has("ShiftLeft")||Gi.has("ShiftRight");Ve>.08&&h&&Ne(!1),(Ve>.08||Gi.has("KeyL")||Gi.has("KeyJ"))&&(u=0),d=su(d,X&&u?u:68,4.7,L);let Ke=b,Ye=M;if(h){let Vt=L*2.48;for(;Vt>0&&I.length;){let[cn,Ri]=I[0],En=cn-b,Ls=Ri-M,Da=Qi(En,Ls);if(Da<.02){I.shift();continue}let ou=Rs(Da,Vt);Vt-=ou,F=sf(F,Hr(En,Ls),10,L),pe||(N=sf(N,Hr(En,Ls),4.5,L)),[b,M]=S.slide(b,M,En*ou/Da,Ls*ou/Da),Qi(cn-b,Ri-M)<.025&&I.shift()}$=Qi(Ke-b,Ye-M)<2e-4?$+L:0,I.length?$>1&&(Ne(!1),le("Riprendi il cammino con le frecce.",3)):st()}else{N+=L*1.78*(+Gi.has("KeyL")-Gi.has("KeyJ"));let Vt=xi(N)*Oe+Un(N)*He,cn=xi(N)*He-Un(N)*Oe,Ri=Hr(Vt,cn);if(Ve>.025&&(F=sf(F,Ri,16,L)),k=su(k,Ve*(C?$e?2.05:1.25:$e?3.35:1.62),Ve>.04?13:24,L),k>.012){let En=Ve>.025?Ri:F;[b,M]=q.slide(b,M,Un(En)*k*L,xi(En)*k*L)}!C&&Ve>.1&&f>ue&&(ai(b)>38.48||M<-35.48||M>59.48)&&(le("Qui finisce la parte esplorabile di Recanati.",3),ue=f+6)}if(stops.check()){stops.draw(window.studio.time());return}let ft=Qi(b-Ke,M-Ye);O=su(O,Ei(ft/Is(1e-4,L*1.3)),15,L),W+=ft*Cs*2/($e&&!C?1.68:h?1.55:1.31),P=su(P,-Ei(Hr(Un(N-F),xi(N-F)),-.5,.5),5,L);let wt=C?0:Br(b,M),Bt=Un(N),Lt=xi(N),kt=X?68:he?58:52,Qe=E*(he?1.14:1),Yt=he?.05:.26,Ct=-Qe*Bt+Yt*Lt,On=-Qe*Lt-Yt*Bt,zn=X?0:q.cameraReach(b,M,Ct,On);!X&&!C&&M<10.2&&M>7.8&&(zn=Rs(zn,.83));let kn=X||zn*Qe<.68;if(ie.visible=!kn,Bn(wt,Cs-F,P,O,0),kn){let Vt=wt+1.537+.014*O*Un(2*W);qt(b,Vt,-M,b+Bt,Vt-.051-B,-M-Lt,d+(he?(68-d)*.7:0))}else{let Vt=b+Ct*zn,cn=M+On*zn,Ri=Ao(1-Ei((zn*Qe-.67)/1.68)),En=wt+1.09+Ri*.33,Ls=Is((C?0:Br(Vt,cn))+.34,Rs(C?3.05:wt+5,En+zn*Qe*(.19+B)));qt(Vt,Ls,-cn,b+Bt*.18+zn*Yt*Lt,En,-M-Lt*.18+zn*Yt*Bt,kt)}v=C?null:l.doors.find(Q),Re();let Wr=C?C.name:stops.label()||_p(b,M);fe("sceneName",Wr),C||Pe(h?bn[V][0]+" \xB7 "+Math.round(Qi(b-bn[V][1],M-bn[V][2]))+" m":"");let Zt=!C&&_a(b,M);Ai("use",!!C||!!v&&!h),Ai("sit",Zt&&!h),Ai("auto",C?C.door.room===1:!v&&!Zt||h);stops.buttons(Zt);let Vn=C?"Esci":v?"Entra \xB7 "+Uc[v.room]:"";Vn&&ht("use").lastElementChild.textContent!==Vn&&(ht("use").lastElementChild.textContent=Vn),Zt&&!y&&(le("Siediti davanti alla siepe."),y=!0),Zt||(y=!1);let Gn=C?[null,null,"sensi","canto"][C.door.room]:M>15&&ai(b)<10?null:M>15&&b<-10?"canto":M>15&&b>10?"desiderio":M>11.9&&M<15&&ai(b)<3?"prologo":null;if(H&&!C&&M<9&&(At.stop(),H="",fe("words","")),H){let Vt=At.time();Ci(ru[H].slice(1),Vt),Vt>=At.duration()-.02&&(ht("words").textContent="",H="",At.stop())}Gn&&!H&&!R.isReading()&&!Z.has(Gn)&&(H=Gn,Z.add(H),At.memory(H)),At.update(f,O,C?0:Ei(Is(M+2,ai(b)>26?28:0)/50),W,!!C)}else{A||(se+=L);let Oe=Ao(se/1.16);b=ne*(1-Oe),M=ce+(48-ce)*Oe,ge=Ao((se-1.05)/1.22);let He=At.time();se>=2.78&&!te&&p==="poem"&&qe();let Ve=po(M),$e=F+Hr(Un(-F),xi(-F))*Oe;ie.visible=!0,Bn(Ve,Cs-$e,-.1*Un(f*.54),.93*Un(Oe*Cs),ge),W+=L*9.4*Un(Oe*Cs);let Ke=Ao((He-2.45)/30),Ye=_e+.21+1.9*Ao((se+He*.26)/10)+.31*Ke,ft=(3.3-.98*Ao(se/7)-.67*Ke)*(he?1.26:1),wt=Ve+1.63-.45*ge+.15*Un(Cs*Ke),Bt=b-.12*ge,Lt=Ve+1.09-.16*ge+.153*Ke,kt=Is(-49.42,-M+xi(Ye)*ft);qt(b+Un(Ye)*ft,wt,kt,Bt,Lt,-M-.05,49-16*Ke),Ce=ft*.97,p==="poem"&&te&&(ht("time").value=He,He>=39.29&&(Y("end"),At.stop(),te=0,_e=0)),p==="end"&&(qt(b+2.74,Ve+1.39,-49.08,b-.5,Ve+1.06,-47.45,39),Ce=2.94),At.update(f,0,1,W)}ht("cue").style.opacity=f<G?"1":"0",p==="walk"?R.show(K(),"game"):p==="portrait"?R.show("ritratto","portrait"):p==="poem"?(R.show("infinito","final"),R.external(At.time(),39.32,!A,!1,w)):R.close();let Ee=l.village.update(f,b,M,N,At.bus(),p==="walk"&&!C,L,R.isReading()),Be=ht("words");p==="walk"&&!C&&!H&&Ee&&ht("subs").checked?(Be.dataset.who!==Ee[0]&&(Be.dataset.who=Ee[0]),fe("words",Ee[1])):Be.dataset.who&&(delete Be.dataset.who,!H&&p==="walk"&&fe("words","")),o(f,oe,Ce)}function Ps(L){if(window.halted){At.pause(!0);return}let he=Ei((L-m)/1e3,0,p==="poem"?.45:.15);m=L,!g&&!_&&!U&&!document.hidden&&!(A&&p==="poem"&&!pe)&&Hi(he),requestAnimationFrame(Ps)}if(i==="portrait")lt(!0);else if(i==="passeggiata"||i==="preparativi"){let L=i==="passeggiata"?gp:xp;vt(bn[L][2]),b=bn[L][1],V=L,st(),d=u,le("",0)}else if(i==="cucina"){vt();C={...l.inside(1),door:ma[1]};q=kh(C.blocks,Mp);T=X;X=true;b=0;M=1.4;v=null;Ie(0);Pe("Interno");stops.enter("cucina")}
else if(i==="bosco"||i==="poetica"){vt(i==="bosco"?28:40);stops.enter(i)}
else if(i==="biblioteca"){vt();C={...l.inside(0),door:ma[0]};q=kh(C.blocks,Mp);T=X;X=true;b=0;M=1.4;v=null;Ie(0);Pe("Interno");film.enter()}else i==="silvia"?(vt(3.04),b=-1.96,Ie(-1.47),B=-.187,X=!0,u=49,le("",0)):vt(i==="summit"?46.72:void 0);if(Hi(0),window.halted){At.pause(!0);return}window.gameReady(e),m=performance.now(),requestAnimationFrame(Ps)}window.stopWorld=()=>{window.studio.reset();window.canti.close(),At.stop(),At.pause(!0)};window.regiaNord=async function(canvas,e,t){
let{camera:r,body:s,draw:o,resize:a,world:l,renderer:c}=await n0(s0,e,t,canvas),d=68,u=0,p="home",f=0,m=performance.now(),_=!1,g=!1,h=!1,w=!1,A=!1,y=!1,b=0,M=-2,N=0,B=0,E=3.08,x=0,P=0,F=0,W=0,k=0,X=!1,D=0,re=0,j=-.38,pe=null,me=0,Te=0,se=0,ge=0,_e=0,J=1,G=0,H="",ae=!0,ce=0,te=0,ne=0,O=0,R=window.canti;
let ie=s.root,oe=r0(),ee=canvas,C=null,S=kh(l.blocks),q=S;
let zt=(L,he)=>+(Gi.has(L)||Gi.has(he)),qt=(L,he,Ae,Ce,Ee,Be,Oe)=>{r.position.set(L,he,Ae),r.lookAt(Ce,Ee,Be),r.fov=Oe,r.updateProjectionMatrix(),r.updateMatrixWorld()};function Bn(L,he,Ae,Ce,Ee){ie.position.set(b,L,-M),ie.rotation.y=he,s.pose(f,W,Ce,Ae,Ee),oe.set(b,L+1,-M)}
const film=(()=>{
 const ctl=window.studio, {song,poem,pages}=ctl.mix
 const pi=Math.PI,sin=Math.sin
 const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),between=(t,a,b)=>ease((t-a)/(b-a))
 const box=(x,y,z)=>new tn(x,y,z),mat=color=>new ln({color,roughness:.82,side:ut})
 function buildBook(){
   const book=new Rt(),leather=mat(0x592819),bands=mat(0xba8645),paper=mat(0xdab980),edge=mat(0x957144)
   const mesh=(parent,geometry,material,x,y,z)=>{
    const part=new et(geometry,material)
    part.position.set(x,y,z);parent.add(part);part.castShadow=true;part.receiveShadow=true;return part
   }
   function typeset(right){
    const sheet=document.createElement('canvas');sheet.width=512;sheet.height=768
    const ctx=sheet.getContext('2d')
    const fade=ctx.createLinearGradient(right?0:512,0,right?512:0,0)
    for(const [x,c] of [[0,'#846441'],[.17,'#eed7a9'],[.48,'#fff2cf'],[1,'#e5cd99']])fade.addColorStop(x,c)
    ctx.fillStyle=fade;ctx.fillRect(0,0,512,768)
    let noise=417
    const random=()=>((noise=Math.imul(1664525,noise)+1013904223>>>0)/4294967296)
    ctx.fillStyle='rgba(113,64,10,.055)'
    for(let i=0;i<4600;i++)ctx.fillRect(random()*512,random()*768,random()*2,random()*3)
    ctx.fillStyle='#563416';ctx.textAlign='center';ctx.font='italic 22px serif'
    ctx.fillText(right?'I L I A D I S':'H O M E R I',256,64)
    ctx.fillRect(65,79,382,2);ctx.fillRect(65,84,382,1)
    ctx.font='20px serif';ctx.fillText(right?'1':'',256,716)
    if(!right){
      ctx.font='bold 34px serif';ctx.fillText('Ο Μ Η Ρ Ο Υ',256,266)
      ctx.font='bold 48px serif';ctx.fillText('Ι Λ Ι Α Σ',256,354)
      ctx.fillRect(161,406,190,2)
      ctx.font='italic 22px serif';ctx.fillText('I L I A S',256,473)
    }else{
      ctx.font='bold 27px serif';ctx.fillText('Α',256,151)
      ctx.textAlign='left';ctx.font='20px serif'
      const verses=['Μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος','οὐλομένην, ἣ μυρί᾽ Ἀχαιοῖς ἄλγε᾽ ἔθηκε,','πολλὰς δ᾽ ἰφθίμους ψυχὰς Ἄϊδι προΐαψεν','ἡρώων, αὐτοὺς δὲ ἑλώρια τεῦχε κύνεσσιν','οἰωνοῖσί τε πᾶσι, Διὸς δ᾽ ἐτελείετο βουλή,','ἐξ οὗ δὴ τὰ πρῶτα διαστήτην ἐρίσαντε','Ἀτρεΐδης τε ἄναξ ἀνδρῶν καὶ δῖος Ἀχιλλεύς.','Τίς τ᾽ ἄρ σφωε θεῶν ἔριδι ξυνέηκε μάχεσθαι;','Λητοῦς καὶ Διὸς υἱός· ὃ γὰρ βασιλῆϊ χολωθεὶς','νοῦσον ἀνὰ στρατὸν ὦρσε κακήν, ὀλέκοντο δὲ λαοί,','οὕνεκα τὸν Χρύσην ἠτίμασεν ἀρητῆρα','Ἀτρεΐδης· ὃ γὰρ ἦλθε θοὰς ἐπὶ νῆας Ἀχαιῶν']
      verses.forEach((v,j)=>ctx.fillText(v,70,211+j*35,389))
    }

    // The spine faces away from the reader along local +Z.
    const flip=document.createElement('canvas');flip.width=512;flip.height=768
    const front=flip.getContext('2d');front.translate(512,768);front.rotate(Math.PI);front.drawImage(sheet,0,0)
    const tex=new yn(flip);tex.colorSpace=Gt;tex.anisotropy=4
    return new ln({map:tex,roughness:.98,side:ut})
   }
   const ink=[typeset(false),typeset(true)]
   for(const side of [-1,1]){
    const page=new Rt();book.add(page);page.rotation.z=side*.095
    mesh(page,box(.188,.011,.274),leather,side*.094,-.021,0)
    mesh(page,box(.178,.033,.252),paper,side*.09,0,0)
    for(let k=0;k<4;k++)mesh(page,box(.179,.00064,.253),edge,side*.0905,-.009+k*.006,0)
    mesh(page,new sn(.178,.252),ink[+(side<0)],side*.09,.0168,0).rotation.x=-pi/2
   }
   mesh(book,box(.022,.031,.272),leather,0,-.013,0)
   for(let z of [-.118,-.09,.09,.118])mesh(book,box(.023,.032,.006),bands,0,-.013,z)
   const leaf=new Rt();book.add(leaf);leaf.position.y=.018
   const sheetGeo=new sn(.178,.252,28,5)
   sheetGeo.translate(.089,0,0);sheetGeo.rotateX(-pi/2)
   const sheet=mesh(leaf,sheetGeo,ink[1],0,0,0)
   const buffer=sheetGeo.attributes.position,original=buffer.array.slice()
   function turn(p){
    leaf.visible=p>0&&p<1
    if(!leaf.visible)return
    leaf.rotation.z=pi-.104-(pi-.208)*ease(p)
    sheet.material=ink[+(p<.5)]
    for(let i=0;i<buffer.count;i++){
      const ratio=original[3*i]/.178
      buffer.setY(i,sin(p*pi)*(.024*sin(pi*ratio)+original[3*i+2]*ratio*.15))
    }
    buffer.needsUpdate=true;sheetGeo.computeVertexNormals()
   }
   return {book,turn}
 }
 let bound=null,out=false
 function back(){
   if(out){l.inside(0);out=false}
   l.village.update(f,b,M,N,At.bus(),false,0,true)
 }
 function leave(){
   ht('libReplay').hidden=true
   if(ctl.active)ctl.reset()
   if(out)back()
   if(bound)bound.book.visible=false
   s.face.userData.reading=null
 }
 function open(){if(!bound)bound=buildBook()}
 function draw(t){
   const u=t-song,v=t-poem
   const outside=(u>=8.22&&u<13.45)||(v>=11.17&&v<18.6)
   if(outside){
     if(!out){l.inside(-1);out=true}
     ie.visible=false
     l.village.cantora(t, u<13.45?u:20)
     const zoom=between(u,8.22,13.45)
     qt(-1.96,1.537,-3.04,-2.955,1.63,-3.141, (v>0?42:49-7*zoom)*(r.aspect<.82?1.2:1))
     oe.set(-3.55,1.8,-3.22);o(t,oe,1.54);return
   }
   if(out)back()
   ie.visible=true
   const setDown=between(u,1.95,3.15),hold=1-between(u,3.17,4.05),pivot=between(u,3.52,4.61)
   const speed=between(u,4,4.76)*(1-between(u,8.05,8.88))
   const stride=(n,a)=>n<=0?0:n>=a?n-a*.5:(n**3/a**2)*(1-n/(2*a))
   const travel=Math.min(4.05,(stride(u-4,.76)-stride(u-8.05,.83))*4.05/4.085)
   const x=-.77+travel,z=-3.72+travel*.09
   ie.position.set(x,0,z);ie.rotation.y=pi-pivot*1.48-.08*between(u,8.05,9.3)+.09*between(v,7,10)
   const gaze=between(u,.64,1.97)
   const read=(1-gaze)*(1-.69*(between(t,28,30)-between(t,33,36))-.36*(between(t,43.2,45.4)-between(t,54,57))-.71*(between(t,69,72)-between(t,76,80))-.87*(between(t,90,92)-between(t,96,98)))
   const headTurn=-.56*(between(u,.97,2.4)-pivot)-.17*sin(t*.31)*read+.065*sin(t*.37)
   s.pose(t,travel*2*pi/1.26,speed,headTurn,0,{upper:-.55+.32*setDown,lower:-1.6+.63*setDown,hold})
   s.torso.rotation.x+=.115*setDown*hold
   s.head.rotation.x+=.554*read-.082*gaze+.025*sin(1.37*t)+.07*(between(v,3.2,6)-between(v,8.2,11))
   s.face.userData.reading=[2.5*sin(t*1.85)*read-1.6*gaze,read*3.4-gaze*1.1]
   const {book,turn}=bound
   book.visible=true
   if(u<3.15){
     if(book.parent!==s.chest)s.chest.add(book)
     book.position.set(0,1.108-.207*setDown,.454-.039*setDown)
     book.rotation.set(-.31+.44*setDown,0,.013*sin(t*.83)*(1-setDown))
   }else{
     if(book.parent!==C.room)C.room.add(book)
     book.position.set(-.77,.85,-4.14);book.rotation.set(0,pi,0)
   }
   turn(pages.reduce((p,n)=>t>=n?(t-n)/1.16:p,0))
   const narrow=r.aspect<.87
   function shot(cx,cy,cz,tx,ty,tz,fov,depth=0){
      qt(cx,cy,cz,tx,ty,tz,Math.min(78,fov*(narrow?1.3:1)))
      oe.set(tx,ty,tz);o(t,oe,depth||r.position.distanceTo(oe))
   }
   function portrait(q,rev=1){
     shot(x+rev*(.55-.16*q),1.57+.025*q,z-.75+.14*q,x,1.495,z-.11,37-q*3)
   }
   function paper(q){
     shot(x+.33-.13*q,1.65,z-.16,x,1.078,z-.44,43-4*q)
   }
   function mid(q){
     shot(x+1.26-.35*q,1.53+.07*q,z-1.53+.38*q,x,1.244,z-.155,37+3*q)
   }
   if(t<8)mid(between(t,0,8))
   else if(t<19.92)shot(2.62-.65*between(t,8,20),1.88,-1.69,x,1.28,z-.14,45)
   else if(t<28.9)paper(between(t,19.92,29))
   else if(t<37.13)portrait(between(t,29,37))
   else if(t<44.85)shot(-2.87+.34*between(t,37,45),1.66,-3.05,x,1.32,z-.16,46)
   else if(t<57.2)portrait(between(t,45,57),-1)
   else if(t<61.45)paper(1-between(t,57,62))
   else if(t<71.7)shot(1.91+.26*between(t,61,72),1.58,-5.04,2.94,1.28,-5.67,48)
   else if(t<80.45)shot(2.04-.45*between(t,72,80),1.92,-5.52,x,1.32,z-.14,40)
   else if(t<89.82)mid(1-between(t,80,90))
   else if(t<97.3)portrait(between(t,90,97))
   else if(u<.36)shot(-2.57+.4*between(t,97,111),1.48,-4.18,x,1.26,z-.18,45)
   else if(u<3.52)mid(.85-between(u,.36,3.52)*.3)
   else if(u<8.22)shot(.58,1.67,-6.25,x,1.22,z,46)
   else if(v<4.64)shot(1.32,1.64,-2.49,x,1.37,z,35)
   else if(v<11.17)shot(x+.46,1.59,z+.88-.14*between(v,4.64,11),x+.1,1.5,z,35)
   else shot(-.96,1.53+.26*between(v,18.6,21),-3.63,x,1.38,z,39)
 }
 return {open,draw,leave}
})();
const stops=(()=>{
 const ctl=window.studio, seen=new Set(),again=ht('libReplay'),stepButton=ht('auto')
 const {sin,cos,PI:pi}=Math, clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),segment=(t,a,b)=>ease((t-a)/(b-a))
 const point={bosco:28,poetica:40}
 let name='',loaf=null,stage=null
 function open(id){
    name=id;stage=ctl.catalog[name];if(id==='cucina'){if(!loaf)loaf=bake(C.room)}
    else{M=point[name];b=di(M)}
  }
 function bake(room){
    const baked=new Rt();room.add(baked);baked.position.set(.256,.868,-3.96)
    let seed=2107
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    const mesh=(parent,geo,material,x,y,z)=>{
      const part=new et(geo,material);parent.add(part)
      part.position.set(x,y,z);part.receiveShadow=true;part.castShadow=true;return part
    }
    const oak=document.createElement('canvas');oak.width=512;oak.height=256
    const wood=oak.getContext('2d')
    wood.fillStyle='#b68751';wood.fillRect(0,0,512,256)
    for(let i=0;i<1500;i++){
      const xx=rand()*512,yy=rand()*256
      wood.strokeStyle=rand()<.72?'rgba(75,35,13,.11)':'rgba(249,202,123,.2)';wood.lineWidth=rand()+.3
      wood.beginPath();wood.moveTo(xx-112,yy)
      wood.bezierCurveTo(xx-64,yy+3,xx+73,yy-5,xx+145,yy+.7);wood.stroke()
    }
    const grain=new yn(oak);grain.colorSpace=Gt
    mesh(baked,new tn(.588,.021,.347),new ln({map:grain,roughness:.89}),0,-.07,0)
    const halves=[]
    const texture=document.createElement('canvas');texture.width=texture.height=512
    const paint=texture.getContext('2d')
    paint.fillStyle='#ffe2bc';paint.fillRect(0,0,512,512)
    for(let i=0;i<44550;i++){
       const x=512*rand(),y=512*rand(),size=rand()**3*1.8+.28
       paint.fillStyle=rand()<.52?'#71230854':'#fefbe799'
       paint.beginPath();paint.ellipse(x,y,size,size*(.71+.56*rand()),0,0,7);paint.fill()
    }
    const crustMap=new yn(texture);crustMap.colorSpace=Gt;crustMap.anisotropy=4
    const canvas=document.createElement('canvas');canvas.width=canvas.height=512
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#ffdfa8';ctx.fillRect(0,0,512,512)
    for(let i=0;i<6300;i++){
      const radius=.45+rand()**6*7
      ctx.fillStyle=rand()<.52?'#8f572b95':'#ad772e60'
      ctx.beginPath();ctx.ellipse(512*rand(),512*rand(),radius,radius*.81,rand()*3,0,pi*2);ctx.fill()
    }
    const crumb=new yn(canvas);crumb.colorSpace=Gt
    const bread=new ln({side:ut,map:crumb,bumpMap:crumb,bumpScale:.0015,roughness:.99})
    for(const side of [-1,1]){
      const group=new Rt();baked.add(group);halves.push(group)
      const geo=new Zn(1,84,38,side===-1?-pi*.5:pi*.5,pi)
      const vert=geo.attributes.position,cols=[]
      for(let j=0;j<vert.count;j++){
        const X=vert.getX(j),Y=vert.getY(j),Z=vert.getZ(j),groove=Y>0?Math.pow(Math.max(0,cos(14*X-3.4*Z)),12):0
        const fleck=.0016*sin(X*32+Y*43)+.0012*sin(Z*39)+.001*(rand()-.5)
        vert.setXYZ(j,.166*X+fleck,Y*(Y<0?.06:.082)-.008*groove+fleck,.122*Z+fleck)
        const flour=Math.max(0,.09*sin(X*18+Z*17)+.2*rand()+.08*cos(25*Y)),heat=.49+.47*rand()-.26*Y+.28*groove
        cols.push(.76*heat+flour,.21*heat+.32*groove+.66*flour,.04*heat+.17*groove+.38*flour)
      }
      geo.setAttribute("color",new We(cols,3));geo.computeVertexNormals()
      mesh(group,geo,new ln({map:crustMap,bumpMap:crustMap,bumpScale:.0011,vertexColors:true,side:ut,roughness:.92}),0,0,0)
      const cut=mesh(group,new Zn(1,38,21),bread,.002*side,.009,0)
      cut.scale.set(.008,.066,.116)
    }
    const crumbs=new Rt();baked.add(crumbs)
    const crust=new ln({color:0xd9a25c,roughness:.96})
    for(let j=0;j<20;j++)mesh(crumbs,new Zn(.0008+.0025*rand(),5,4),crust,(rand()-.5)*.24,-.055,(rand()-.5)*.28)
    return {animate(split,lift){
       halves.forEach((g,i)=>{const a=i===0?-1:1;g.position.set(a*.074*split,lift,0);g.rotation.set(-lift*.5,.14*split*a,-.033*a*split-lift*a*.83)})
       crumbs.visible=split>.31
    }}
 }
 function draw(t){
    if(!name)return
    let j=0,shots=stage.shots
    while(j+1<shots.length&&shots[j+1][0]<=t)j++
    const start=shots[j][0],end=shots[j+1]?.[0]??stage.duration,
      part=segment(t,start,end),at=i=>shots[i]?.[0]??stage.duration,
      phase=(i,k)=>segment(t,at(i),at(k)),narrow=r.aspect<.87
    ie.visible=true
    const kitchen=name==='cucina',grove=name==='bosco'
    let x=b,z=-M,y=kitchen?0:Br(x,M)
    const eye=(down=0,yaw=0)=>{s.head.rotation.x+=down;s.head.rotation.y+=yaw;s.face.userData.reading=[1.6*sin(.61*t),Math.min(3,down*7)]}
    function camera(cx,cy,cz,tx,ty,tz,fov,depth){
       qt(cx,cy,cz,tx,ty,tz,Math.min(80,fov*(narrow?1.32:1)))
       oe.set(tx,ty,tz)
       o(t,oe,depth??r.position.distanceTo(oe))
    }
    function rel(dx,dy,dz,tx,ty,tz,fov,depth){camera(x+dx,y+dy,z+dz,x+tx,y+ty,z+tz,fov,depth)}
    const close=(q,rev=1,wide=0)=>rel(rev*(.54-.1*q),1.6,-.98+.11*q-wide,0,1.465,-.09,33.5+wide*3)
    const half=(q,rev=1)=>rel(rev*(.67+.55*q),1.53+.04*q,-1.69+.22*q,0,1.277,0,42)
    if(kitchen){
      const crack=stage.crack,split=segment(t,crack-.055,crack+.58),
         reach=segment(t,at(4)-1.4,at(4)+1.85)*(1-segment(t,at(6)-.9,at(6)+1.66)),
         lift=segment(t,at(4)+1.44,crack-.58)*(1-segment(t,at(5)+.37,at(6)-.2))
      const walk=segment(t,at(2)-.2,at(2)+3.6),walkBack=segment(t,at(3)+.1,at(4)-.2)
      const path=walk-walkBack,travel=2.24*(walk+walkBack),speed=sin(walk*pi)+sin(walkBack*pi)
      x=.256-2.14*path;z=-4.425-.93*path
      const towards=segment(t,at(2)-1.5,at(2)+.55)-segment(t,at(3)-.2,at(3)+.85)
      const facing=-2.11*towards-.79*segment(t,at(2)+2.64,at(2)+3.8)*(1-walkBack)+.92*sin(walkBack*pi)
      ie.position.set(x,0,z);ie.rotation.y=facing
      const fire=segment(t,at(2)+3.85,at(3)+.16)*(1-segment(t,at(3)+.25,at(3)+1.5))
      const arms=reach>0?{hold:reach,upper:-.38,lower:-1.04-.308*lift,az:-.027+.135*split,elbow:-.037+.128*split,roll:.48,wrist:.65-.18*lift}
       :{hold:fire,upper:-.5,lower:-1.19,az:.04,elbow:-.05,roll:.28,wrist:.04}
      s.pose(t,travel*2*pi/1.26,speed,0,0,arms)
      s.torso.rotation.x+=reach*.15+.04*path
      eye(.16+.27*reach+.21*path-.15*(phase(6,7)-phase(8,9))-.148*phase(10,11),(.16*sin(t*.4)+.09)*(1-reach))
      loaf.animate(split,.074*lift)
      switch(j){
        case 0:return rel(.98-.4*part,1.56,2.38-.36*part,0,1.19,.1,41)
        case 1:return camera(-1.6+.42*part,1.564,-2.14,.216,1.16,-4.32,43)
        case 2:return camera(-3.17+.26*part,1.55,-3.22,x,1.21,z-.12,47)
        case 3:return camera(-.93,.75,-5.22,-1.98,.745,-6.32,40)
        case 4:return camera(.84-.18*part,1.344,-3.51,.256,.863,-3.96,45)
        case 5:return camera(.17+.07*part,1.196,-3.397,.256,.889,-3.96,42)
        case 6:return rel(1.11-.19*part,1.51,1.49,0,1.21,.17,42)
        case 7:return rel(.46-.15*part,1.589,1.03,0,1.472,.098,35)
        case 8:return camera(2.61-.49*part,1.48,-3.13,.27,1.235,-4.32,40)
        case 9:return camera(-.8,1.34+.16*part,-3.11,.26,1.31,-4.36,44)
        case 10:return camera(-1.18,1.38,-4.8,0,1.44,-.13,38-4*part)
        default:return rel(.46-.21*part,1.53,1.3-.22*part,0,1.425,.08,34)
      }
    }
    const turn=grove?(phase(0,1)-phase(1,2))*.67+.23*(phase(3,4)-phase(5,6))-.26*phase(9,11):
     -.45*(1-phase(1,3))-.12+.27*phase(9,11)
    const progress=phase(0,1)
    const approach=clamp(t/2.55),pace=1-ease(approach)
    let delta=t<2.55?2.55*(.5-approach+approach**3-.5*approach**4):0
    z+=delta;y=Br(x,-z)
    ie.position.set(x,y,z);ie.rotation.y=pi+turn
    const gesture=grove?(phase(3,4)-phase(4,5))*.74+(phase(8,9)-phase(9,10))*.68:
      (phase(2,3)-phase(3,4))*.45+(phase(8,9)-phase(9,10))*.58+(phase(11,12)-phase(12,13))*.55
    s.pose(t,(1.275-delta)*2*pi/1.26,pace,.16*sin(.26*t)+turn*.37,0,{hold:gesture,upper:-.29,lower:-1.57,az:.058,elbow:-.24,wrist:.29,roll:.05})
    s.torso.rotation.y+=.04*sin(t*.71)
    s.torso.rotation.z+=.021*sin(t*.48)
    s.head.rotation.z+=.03*cos(t*.6)
    eye(.01+sin(t*.43)*.052+(grove?.13*sin(t*.16):-.04),0)
    if(grove){
      switch(j){
        case 0:return rel(-.24-.41*part,1.59,-2.47+.61*part,0,1.205,0,40)
        case 1:return rel(-.28+.66*part,1.25,2.57,0,1.4+.83*part,.06,51)
        case 2:return rel(2.52-.26*part,1.68,.22-.73*part,0,1.23,0,43)
        case 3:return close(1-part,-1,.19)
        case 4:return rel(-2.41,1.87-.26*part,-1.42+.45*part,0,1.15,0,45)
        case 5:return rel(1.61,.91,-1.42,0,1.396+part*.1,0,48)
        case 6:return half(1-part,-1)
        case 7:return rel(-.16+.2*part,1.63,-1.19+.166*part,0,1.476,-.07,32)
        case 8:return rel(.48+.33*part,1.62,-1.95,0,1.27,0,36)
        case 9:return close(part,1,.05)
        case 10:{
          ie.visible=false
          const yy=Br(di(21),21)
          return camera(di(21)-.48,yy+1.49,-21.4-part*1.1,x,yy+1.9,-28,46,0)
        }
        default:return rel(.1+.25*part,1.49,-1.47-.43*part,0,1.337,0,40)
      }
    }
    switch(j){
     case 0:return rel(-.63+.23*part,1.53,-2.42+.59*part,0,1.26,0,41)
     case 1:return rel(.25+.39*part,1.662,2.22,0,1.395,0,39)
     case 2:return rel(2.28,1.44,.326-.93*part,0,1.31,0,40)
     case 3:return rel(1.3-.5*part,1.55,-1.56,0,1.42,0,35)
     case 4:return close(part,-1,.08)
     case 5:return half(part,1)
     case 6:return rel(-2.514+.52*part,1.548,-.62,0,1.302,0,41)
     case 7:return rel(.38-.46*part,1.59,-1.35+.24*part,0,1.48,-.08,32)
     case 8:return rel(1.81,1.65,-1.05+part*.9,0,1.36,-.18,40)
     case 9:{
         ie.visible=false
         return camera(x+.12,y+1.75,z+.34,.5+part*.81,2.8,-7,44-7*part,0)
       }
     case 10:return close(part,1,.11)
     case 11:return half(1-part,-1)
     case 12:{
        ie.visible=false
        return camera(x+.16,y+1.55,z,-3.65,y+3.16+.76*part,-39.55-part*1.05,47,0)
     }
     default:return rel(.95-.32*part,1.88,2.22+.37*part,0,1.245,-.71,40)
    }
 }
 return {open,draw}
})();

function visitaBorgo(id,t,duration,part,local,span){
 const {sin,cos,PI,min,max,hypot}=Math
 const clamp=q=>min(1,max(0,q)), ease=q=>{q=clamp(q);return q*q*(3-2*q)}
 const across=(a,b)=>ease((t-a)/(b-a)), q=ease(t/max(.1,duration)), u=ease(local/max(.1,span))
 const tall=clamp((1.18-r.aspect)/.65)
 const interior=id==='telaio'||id==='falegname'
 const walk=id==='borgo'||id==='porta'
 const voices={}
 function mouth(key,actor,at){
   const index=Math.floor(20*(local-at))
   const sample=Kc[key].env[index]
   if(part===0&&sample)voices[actor]=parseInt(sample,16)/15
 }
 if(id==='campana'){
   mouth('c2','child2',.46);mouth('c0','child0',2.52);mouth('c1','child1',4.24)
   mouth('c3','child0',7.23);mouth('c4','child2',9.66)
 }else if(id==='gradini'){
   mouth('a1','elderA',.62);mouth('b1','elderB',3.71)
   mouth('a2','elderA',7.24);mouth('b2','elderB',10.47)
 }else if(id==='festa'){
   mouth('y1','youth',.58);mouth('y2','youth',5.51)
 }
 // Camera and focus are in world xyz. The engine's path coordinate is minus z.
 function lens(x,y,z,tx,ty,tz,fov,depth=0){
   qt(x,y,z,tx,ty,tz,min(78,fov*(1+.33*tall)))
   oe.set(tx,ty,tz)
   o(t,oe,depth||r.position.distanceTo(oe))
 }
 function street(x,z,time=t){
   l.village.update(time,x,-z,0,null,true,0,voices)
 }
 ie.visible=false
 if(interior)l.village.update(t,0,0,0,null,false,0,true)
 if(walk){
   // Integrate an eased speed, using distance rather than time for each footfall.
   const arch=id==='porta', length=arch?9:5.9, stop=min(arch?6.95:5.65,max(.3,duration))
   const a=min(.56,.27*stop),clock=min(stop,max(0,t))
   const ramp=x=>x*x*x/(a*a)*(1-.5*x/a)
   const travel=length*(clock<a?ramp(clock):clock>stop-a?stop-a-ramp(stop-clock):clock-a*.5)/(stop-a)
   const depth=(arch?4:-1.9)+travel, speed=ease(min(clock,stop-clock)/a)
   const rest=across(stop-.25,max(stop+1,duration))
   const floor=Br(0,depth)
   street(0,-depth)
   ie.visible=true
   ie.position.set(0,floor,-depth)
   ie.rotation.y=PI+(arch?-.10:.49)*rest
   s.pose(t,travel*2*PI/(arch?1.38:1.26),speed,(arch?-.10:.28)*rest+.033*sin(t*.83),0)
   if(arch){
     const through=across(2.1,4.35)-across(5.3,7.15)
     const arm=3.12-.32*through+.51*rest+.15*tall
     return lens((.34+.42*rest)*(1-through),floor+1.79-.14*through+.39*rest,arm-depth,
        .03+.51*rest,floor+1.07+.22*rest,-depth-.54-1.11*rest,49+2*through-3*rest,arm)
   }
   const turn=across(4.5,max(8,duration-.5))
   return lens(.08+1.65*turn,1.66+.20*turn,3.04-depth-.94*turn,
      -.09-1.23*turn,1.08+.31*turn,-depth-.38+.74*turn,49-5*turn,3.12)
 }
 if(id==='piazza'){
   street(.2,10.48)
   return lens(1.74-2.95*q,3.04-1.19*q,9.69+1.02*q,-.58-.64*q,.90-.20*q,16.9,51-2*q)
 }
 if(id==='campana'){
   street(-3.24,10.65)
   if(!part)return lens(-2.51-.83*u,1.74-.38*u,11.38-.12*u,-4.76,.49,14.29,47-4*u)
   if(local<span*.56){
     const k=ease(local/(span*.56))
     return lens(-7.59+.42*k,1.31-.38*k,13.07-.66*k,-4.85,.56,14.48,43+5*k)
   }
   const k=ease((local/span-.56)/.44)
   return lens(-5.96+1.15*k,1.78+.54*k,10.81-.63*k,-3.95+.75*k,.66,15.1,52+3*k)
 }
 if(id==='festa'){
   street(6.73,17.35)
   if(!part)return lens(5.99+.65*u,1.58+.13*u,17.18+.26*u,7.25,1.30,20.56,44-4*u)
   return lens(5.00+.86*u,1.63-.23*u,18.26-.96*u,7.13,1.46-.18*u,20.56,39+7*u)
 }
 if(id==='gradini'){
   street(-5.9,21.51,t+6.85)
   if(!part)return lens(-5.39-1.11*u,1.27+.11*u,21.56+.21*u,-6.18,1.00,23.70,38-2*u)
   return lens(-7.75+.56*u,1.18+.33*u,21.86-1.41*u,-6.15,.94-.12*u,23.63,39+9*u)
 }
 if(id==='vie'){
   street(0,10.19)
   if(!part)return lens(.58-.99*u,1.42-.27*u,10.97-.31*u,.04,.975,5.48,44+2*u)
   return lens(-.36+.72*u,1.55-.17*u,-.81+.26*u,0,1.09,4.87,43+2*u)
 }
 if(id==='silvia'){
   street(-1.96,-3.04)
   l.village.cantora(t,part?20:local)
   if(!part)return lens(-1.45-.63*u,1.59+.13*u,-2.62-.48*u,-3.68,1.79,-3.27,45-5*u)
   return lens(-2.16+1.32*u,1.70-.22*u,-3.55-.61*u,-3.62,1.82-.14*u,-3.18,42+6*u)
 }
 if(id==='falegname'){
   const k=across(0,duration*.54), j=across(duration*.54,duration)
   if(t<duration*.54)return lens(.94-.59*k,1.67-.25*k,-1.27-.47*k,-1.15,.93,-4.32,46-3*k)
   return lens(-.30-.83*j,1.39-.08*j,-3.04+.04*j,-1.18-.48*j,.99,-4.32,36+4*j)
 }
 if(id==='telaio'){
   const k=across(0,duration*.53), j=across(duration*.53,duration)
   if(t<duration*.53)return lens(.71-.88*k,1.36+.22*k,-1.03-.38*k,-1.21,1.06,-4.46,46-4*k)
   return lens(-2.61+.82*j,1.60-.25*j,-2.66-.13*j,-1.21,1.05,-4.10,37+3*j)
 }
}

function visitaColle(id,t,duration,part,local,span){
 const {PI,sin,cos,atan2,hypot,min,max}=Math
 const clamp=v=>max(0,min(1,v))
 const ease=v=>{v=clamp(v);return v*v*(3-2*v)}
 const cut=(a,b)=>ease((t-a)/max(.001,b-a))
 const progress=cut(0,duration), narrow=r.aspect<.82
 // Coordinates follow the same convention as the trail, with depth increasing up the slope.
 function frame(x,y,d,tx,ty,td,field,focus=0){
  qt(x,y,-d,tx,ty,-td,min(78,field*(narrow?1.19:1)))
  oe.set(tx,ty,-td)
  o(f,oe,focus)
 }
 function figure(x,d,yaw,head,steps,speed,seated=0){
  b=x;M=d;W=steps;ie.visible=true
  Bn(Br(x,d),yaw,head,speed,seated)
 }
 function walk(start,end,seconds){
  // Ease the first and last footfalls. Use travelled distance for the step cycle
  // so heading, phase and position remain consistent when the visitor seeks.
  const sec=min(seconds,duration),a=min(.53,sec*.17),u=clamp(t/sec)*sec
  function easeIn(v){const x=v/a;return a*x*x*x*(1-.5*x)}
  const travel=u<a?easeIn(u):u>sec-a?sec-a-easeIn(sec-u):u-a*.5
  const d=start+(end-start)*travel/(sec-a),x=di(d),y=Br(x,d)
  const speed=ease(u/a)*ease((sec-u)/a)
  let length=0,lastX=di(start),lastD=start
  for(let k=1;k<=32;k++){
   const dd=start+(d-start)*k/32,xx=di(dd)
   length+=hypot(dd-lastD,xx-lastX);lastX=xx;lastD=dd
  }
  const theta=atan2(di(d+.4)-di(d-.4),.8)
  const glance=.17*cut(sec,sec+2.7)*sin(.43*t)
  figure(x,d,PI-theta,glance,length*2*PI/1.26,speed)
  return [x,d,y,cut(sec,duration)]
 }
 ie.visible=false
 l.village.update(f,0,29,0,null,false,0,true)
 if(id==='sentiero'||id==='colle'||id==='siepe'){
  const first=id==='sentiero',last=id==='siepe'
  const [x,d,y,q]=first?walk(13,27.8,11):last?walk(40,46.66,5.6):walk(29,39.9,8)
  const halfWidth=narrow?.12:.35
  const back=3.12
  const cx=di(d-back)+halfWidth
  if(first){
   const angle=-1.96*q
   return frame(x+(cx-x)*(1-q)+sin(angle)*(back-.55*q),y+1.62-.16*q,d-cos(angle)*(back-.55*q),
                x+.16*(1-q),y+1.06+.09*q,d+.17,49-7*q)
  }
  if(last){
   const angle=-.68*q
   return frame(x+(cx-x)*(1-q)+sin(angle)*back,y+1.59+.1*q,d-cos(angle)*back,
                x-.17,y+1.03+.19*q,d+.3+.85*q,49-6*q)
  }
  // Cut to the open view once Giacomo has stopped beneath the oak.
  if(t<9.3)return frame(cx,y+1.64,d-back,x+.15,y+1.07,d+.2,49)
  const rise=cut(9.3,duration)
  return frame(.3+1.66*rise,9.95+1.4*rise,39.5+1.1*rise,
               19.8+5.88*rise,4.76+.2*rise,59-3*rise,41+4*rise)
 }
 if(id==='infinito'){
  const q=cut(0,1.16),seat=cut(1.05,2.27),d=46.66+1.34*q
  figure(di(46.66)*(1-q),d,PI,-.1*sin(f*.54),2*PI*q,.93*sin(PI*q),seat)
  const hold=cut(2.45,32.45),angle=.21+1.9*cut(0,9.3)+.31*hold
  const range=(3.3-.98*cut(0,7)-.67*hold)*(narrow?1.19:1)
  const y=Br(b,d)
  return frame(b+sin(angle)*range,y+1.63-.45*seat+.15*sin(PI*hold),
               min(49.42,d-cos(angle)*range),b-.12*seat,y+1.09-.16*seat+.153*hold,d+.05,49-16*hold,range*.97)
 }
 if(id==='sguardo'){
  const d=29,x=di(d),y=Br(x,d),q=progress
  figure(x,d,.16-.28*q,-.18+.25*q,0,0)
  return frame(x+(narrow?.46:.76)+.42*q,y+1.53+.52*q,d+2.4+.88*q,
               x+.15,y+1.32-.33*q,d-.28-1.6*q,44+5*q)
 }
 if(id==='grano'){
  const [,x,d]=bn[11],q=progress
  return frame(x-2.7+1.1*q,Br(x-2.7,d+4.5)+1.54+.7*q,d+4.5-1.4*q,
               x+2.3*q,Br(x,d)+1.04,d-4.6,41-3*q)
 }
 if(id==='covoni'){
  const [,x,d]=bn[12],q=progress
  return frame(x+3.45-2.12*q,Br(x+2,d-4.9)+1.63+.59*q,d-5.3-.48*q,
               x-.65-1.52*q,Br(x,d)+1.1,d+.46,46-6*q)
 }
 if(id==='vigna'){
  const [,x,d]=bn[13],q=progress
  return frame(x+.62-1.63*q,Br(x,d)+1.88+.67*q,d+3-4.8*q,
               x-3.57+3.42*q,Br(x-3,d-6)+1.55,d-7.5,43+6*q)
 }
 if(id==='oliveto'){
  const [,x,d]=bn[14],q=progress
  return frame(x+1.03-1.17*q,Br(x,d)+1.59+.19*q,d+.4-1.66*q,
               x-4.08+.96*q,Br(x-3,d-5)+1.58,d-5.5,51-7*q)
 }
 if(id==='prato'){
  // One bird on the outer cornice of the clock tower. The wider view returns to the hill.
  if(t<min(duration*.45,4.7)){
   if(!visitaColle.passero){
    const bird=new Rt(),head=new Rt()
    function shape(group,color,x,y,z,sx,sy,sz,pitch=0){
     const m=new et(new Zn(1,14,9),new xt({color}))
     m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.z=pitch
     group.add(m);return m
    }
    shape(bird,0x776451,0,.043,0,.045,.026,.027,.37)
    shape(bird,0xc3b9a2,.009,.038,0,.038,.023,.024,.44)
    shape(bird,0x554536,-.053,.024,0,.037,.005,.012,.16)
    for(const side of [-1,1]){
     shape(bird,0x513b2c,-.015,.046,.017*side,.039,.014,.01,.32)
     shape(bird,0x92663d,-.009,.052,.022*side,.029,.008,.006,.37)
     for(let j=0;j<7;j++){
      const c=[0x554634,0xb08863,0x76513a,0x825538,0xb8834c,0x774632,0x8e5632][j]
      shape(bird,c,-.03+.0008*j,.042+.00255*j,(.0245-.00035*j)*side,.029-.0015*j,.0019,.002,.4-.027*j)
     }
     shape(bird,0xd4c19b,-.011,.053,.027*side,.002,.006,.001,-.36)
     shape(bird,0x684834,-.002,.013,.008*side,.0013,.014,.0013,.39)
     shape(bird,0x684834,.001,.001,.008*side,.011,.001,.001)
    }
    head.position.set(.03,.071,0);bird.add(head)
    shape(head,0x845431,0,0,0,.022,.021,.022)
    shape(head,0x242121,.012,-.014,0,.012,.012,.012)
    shape(head,0x92908a,.004,.009,0,.019,.013,.013)
    for(const side of [-1,1]){
     shape(head,0xc9beac,0,-.006,.015*side,.015,.011,.008)
     shape(head,0x171411,.009,.002,.02*side,.004,.004,.004)
     shape(head,0xfff1de,.01,.0035,.0236*side,.00067,.00067,.00067)
    }
    const beak=new et(new Jt(0,.0065,.019,8),new xt({color:0x28231d}))
    beak.rotation.z=-PI/2;beak.position.set(.028,-.004,0);head.add(beak)
    bird.position.set(-6.19,17.584,1.933);bird.rotation.y=1.82;ie.parent.add(bird)
    visitaColle.passero={bird,head}
   }
   const {bird,head}=visitaColle.passero
   head.rotation.z=.09*sin(t*4)+.18*max(0,sin(t*16))
   head.rotation.y=.14+.36*cut(1.15,1.34)-.48*cut(2.7,2.87)
   const q=cut(0,4.7)
   return frame(-6.88-.18*q,17.672+.026*q,-1.989-.036*q,-6.19,17.635,-1.927,17+1.2*q,.705+.19*q)
  }
  const q=cut(min(duration*.45,4.7),duration)
  return frame(-16.5+3*q,6.45+1.5*q,21+3*q,-7.39+1.9*q,11.44-3.28*q,-4.12,47+6*q)
 }
}

let ultimo=''
function quadro(id,t,duration,part,local,span){
  f=t
  if(ultimo!==id){
    film.leave()
    const room=({biblioteca:0,cucina:1,falegname:2,telaio:3})[id]??-1
    C=room<0?(l.inside(-1),null):{...l.inside(room),door:ma[room]}
    b=0;M=1.4;N=B=F=P=O=k=W=0;ie.visible=true
    s.face.userData.voce=0;s.face.userData.reading=null
    l.village.update(f,0,0,0,null,false,0,true)
    if(id==='biblioteca')film.open()
    if(['cucina','bosco','poetica'].includes(id))stops.open(id)
    ultimo=id
  }
  if(id==='biblioteca')return film.draw(part===0?local:Math.min(19,local*.8))
  if(id==='cucina'||id==='bosco'||id==='poetica')return stops.draw(part===0?local:Math.min(8,local*.22))
  if(id==='orti'){
    ie.visible=false
    const ratio=Ao(t/duration)
    qt(4.05+.47*ratio,7.88-ratio*.84,-3.1,17.4,2.3,-4-10.1*ratio,51)
    oe.set(14,2,-10);o(t,oe,0);return
  }
  if(['sentiero','grano','covoni','vigna','prato','sguardo','oliveto','colle','siepe','infinito'].includes(id))
    return visitaColle(id,t,duration,part,local,span)
  return visitaBorgo(id,t,duration,part,local,span)
}

return {frame:quadro,resize:a,close(){c.dispose();c.forceContextLoss()}}
};
window.runScene=g_;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

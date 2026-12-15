(()=>{var W0=Object.defineProperty;var X0=(s,t)=>{for(var e in t)W0(s,e,{get:t[e],enumerable:!0})};var gf=0,pu=1,xf=2;var tr=1,vf=2,$r=3,Ds=0,on=1,Oe=2,as=0,Ns=1,Ke=2,mu=3,gu=4,yf=5;var er=100,_f=101,Mf=102,bf=103,Sf=104,Ef=200,wf=201,Tf=202,Af=203,xu=204,vu=205,Rf=206,Cf=207,Pf=208,Lf=209,If=210,Df=211,Nf=212,Uf=213,Ff=214,yl=0,_l=1,Ml=2,Nr=3,bl=4,Sl=5,El=6,wl=7,yu=0,Of=1,Bf=2,zi=0,co=1,ho=2,uo=3,nr=4,fo=5,po=6,mo=7;var _u=300,ir=301,Jr=302,jl=303,Ql=304,Ts=1e3,Ci=1001,Tl=1002,En=1003,zf=1004;var go=1005;var Rn=1006,tc=1007;var os=1008;var qn=1009,Mu=1010,bu=1011,Kr=1012,ec=1013,Mi=1014,ci=1015,mn=1016,nc=1017,ic=1018,sr=1020,Su=35902,Eu=35899,wu=1021,Tu=1022,bi=1023,is=1026,ls=1027,sc=1028,rc=1029,Us=1030,ac=1031;var oc=1033,xo=33776,vo=33777,yo=33778,_o=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,Mo=37490,xc=37491,vc=37808,yc=37809,_c=37810,Mc=37811,bc=37812,Sc=37813,Ec=37814,wc=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Lc=37821,Ic=36492,Dc=36494,Nc=36495,Uc=36283,Fc=36284,bo=36285,Oc=36286;var Ca=2300,Al=2301,xl=2302,nu=2303,iu=2400,su=2401,ru=2402;var kf=3200;var Bc=0,Hf=1,Si="",rn="srgb",Pa="srgb-linear",La="linear",De="srgb";var vl=7680;var Gf=519,Vf=512,Wf=513,Xf=514,Au=515,qf=516,Yf=517,Ru=518,Cu=519,Pu=35044,jr=35048;var Lu="300 es",li=2e3,Ur=2001;function q0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Y0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zf(){let s=Ia("canvas");return s.style.display="block",s}var Id={},Fr=null;function Da(...s){let t="THREE."+s.shift();Fr?Fr("log",t,...s):console.log(t,...s)}function $f(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=$f(s);let t="THREE."+s.shift();if(Fr)Fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ie(...s){s=$f(s);let t="THREE."+s.shift();if(Fr)Fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ea(...s){let t=s.join(" ");t in Id||(Id[t]=!0,te(...s))}function Jf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kf={[yl]:yl,[Ml]:El,[bl]:bl,[Nr]:Sl,[_l]:_l,[El]:Ml,[wl]:wl,[Sl]:Nr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,wa=Math.PI/180,Or=180/Math.PI;function cs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function Iu(s,t){return(s%t+t)%t}function Z0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function $0(s,t,e){return s!==t?(e-s)/(t-s):0}function Ta(s,t,e){return(1-e)*s+e*t}function J0(s,t,e,n){return Ta(s,t,1-Math.exp(-e*n))}function K0(s,t=1){return t-Math.abs(Iu(s,t*2)-t)}function j0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Q0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function tm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function em(s,t){return s+Math.random()*(t-s)}function nm(s){return s*(.5-Math.random())}function im(s){s!==void 0&&(Dd=s);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sm(s){return s*wa}function rm(s){return s*Or}function am(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function om(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Du(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lm(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(s,t){if(t.constructor===Float32Array)return s;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Uu(s,t){if(t.constructor===Float32Array)return s;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var hs={DEG2RAD:wa,RAD2DEG:Or,generateUUID:cs,clamp:xe,euclideanModulo:Iu,mapLinear:Z0,inverseLerp:$0,lerp:Ta,damp:J0,pingpong:K0,smoothstep:j0,smootherstep:Q0,randInt:tm,randFloat:em,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:am,ceilPowerOfTwo:om,floorPowerOfTwo:Du,setQuaternionFromProperEuler:lm,normalize:Uu,denormalize:Nu},Hu=class Hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hu.prototype.isVector2=!0;var ct=Hu,Cn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gu=class Gu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gu.prototype.isVector3=!0;var O=Gu,Ih=new O,Nd=new Cn,Vu=class Vu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],M=i[7],E=i[2],S=i[5],y=i[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*b+l*S,r[6]=a*g+o*M+l*y,r[1]=c*x+h*v+u*E,r[4]=c*m+h*b+u*S,r[7]=c*g+h*M+u*y,r[2]=d*x+f*v+p*E,r[5]=d*m+f*b+p*S,r[8]=d*g+f*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(t,e)),this}rotate(t){return Ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-t)),this}translate(t,e){return Ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vu.prototype.isMatrix3=!0;var ae=Vu,Dh=new ae,Ud=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let s={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?La:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pa]:{primaries:t,whitePoint:n,transfer:La,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var ve=cm();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Ia("canvas")),mr.width=t.width,mr.height=t.height;let i=mr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hm=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Nh(i[a].image)):r.push(Nh(i[a]))}else r=Nh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Rl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var um=0,Uh=new O,Gn=class s extends Li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ci,i=Ci,r=Rn,a=os,o=bi,l=qn,c=s.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=cs(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=_u;Gn.DEFAULT_ANISOTROPY=1;var Wu=class Wu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,E=(g+1)/2,S=(h+d)/4,y=(u+x)/4,_=(p+m)/4;return b>M&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=y/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=_/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=y/r,i=_/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wu.prototype.isVector4=!0;var je=Wu,Cl=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends Gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kl=class Kl{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,fm)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ms.crossVectors(n,Kn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ms.crossVectors(n,Kn)),Ms.normalize(),Vo.crossVectors(Kn,Ms),i[0]=Ms.x,i[4]=Vo.x,i[8]=Kn.x,i[1]=Ms.y,i[5]=Vo.y,i[9]=Kn.y,i[2]=Ms.z,i[6]=Vo.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],M=n[11],E=n[15],S=i[0],y=i[4],_=i[8],R=i[12],w=i[1],A=i[5],D=i[9],F=i[13],P=i[2],B=i[6],z=i[10],H=i[14],X=i[3],G=i[7],Y=i[11],Z=i[15];return r[0]=a*S+o*w+l*P+c*X,r[4]=a*y+o*A+l*B+c*G,r[8]=a*_+o*D+l*z+c*Y,r[12]=a*R+o*F+l*H+c*Z,r[1]=h*S+u*w+d*P+f*X,r[5]=h*y+u*A+d*B+f*G,r[9]=h*_+u*D+d*z+f*Y,r[13]=h*R+u*F+d*H+f*Z,r[2]=p*S+x*w+m*P+g*X,r[6]=p*y+x*A+m*B+g*G,r[10]=p*_+x*D+m*z+g*Y,r[14]=p*R+x*F+m*H+g*Z,r[3]=v*S+b*w+M*P+E*X,r[7]=v*y+b*A+M*B+E*G,r[11]=v*_+b*D+M*z+E*Y,r[15]=v*R+b*F+M*H+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*d,b=o*f-c*u,M=o*d-l*u,E=a*f-c*h,S=a*d-l*h,y=a*u-o*h;return e*(x*v-m*b+g*M)-n*(p*v-m*E+g*S)+i*(p*b-x*E+g*y)-r*(p*M-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,b=e*l-i*a,M=e*c-r*a,E=n*l-i*o,S=n*c-r*o,y=i*c-r*l,_=h*x-u*p,R=h*m-d*p,w=h*g-f*p,A=u*m-d*x,D=u*g-f*x,F=d*g-f*m,P=v*F-b*D+M*A+E*w-S*R+y*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*F-l*D+c*A)*B,t[1]=(i*D-n*F-r*A)*B,t[2]=(x*y-m*S+g*E)*B,t[3]=(d*S-u*y-f*E)*B,t[4]=(l*w-a*F-c*R)*B,t[5]=(e*F-i*w+r*R)*B,t[6]=(m*M-p*y-g*b)*B,t[7]=(h*y-d*M+f*b)*B,t[8]=(a*D-o*w+c*_)*B,t[9]=(n*w-e*D-r*_)*B,t[10]=(p*S-x*M+g*v)*B,t[11]=(u*M-h*S-f*v)*B,t[12]=(o*R-a*A-l*_)*B,t[13]=(e*A-n*R+i*_)*B,t[14]=(x*b-p*E-m*v)*B,t[15]=(h*E-u*b+d*v)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,b=l*h,M=l*u,E=n.x,S=n.y,y=n.z;return i[0]=(1-(x+g))*E,i[1]=(f+M)*E,i[2]=(p-b)*E,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+b)*y,i[9]=(m-v)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),l=gr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=li,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===li)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Kl.prototype.isMatrix4=!0;var Me=Kl,gr=new O,pi=new Me,dm=new O(0,0,0),fm=new O(1,1,1),Ms=new O,Vo=new O,Kn=new O,Od=new Me,Bd=new Cn,vi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,zd=new O,xr=new Cn,Ji=new Me,Wo=new O,pa=new O,mm=new O,gm=new Cn,kd=new O(1,0,0),Hd=new O(0,1,0),Gd=new O(0,0,1),Vd={type:"added"},xm={type:"removed"},vr={type:"childadded",child:null},Fh={type:"childremoved",child:null},un=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new vi,n=new Cn,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new ae}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(kd,t)}rotateY(t){return this.rotateOnAxis(Hd,t)}rotateZ(t){return this.rotateOnAxis(Gd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kd,t)}translateY(t){return this.translateOnAxis(Hd,t)}translateZ(t){return this.translateOnAxis(Gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(pa,Wo,this.up):Ji.lookAt(Wo,pa,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ji),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vd),vr.child=t,this.dispatchEvent(vr),vr.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xm),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vd),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new O(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Oh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=Iu(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oh(a,r,t+1/3),this.g=Oh(a,r,t),this.b=Oh(a,r,t-1/3)}return ve.colorSpaceToWorking(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ve.workingToColorSpace(Fn.copy(this),t),Math.round(xe(Fn.r*255,0,255))*65536+Math.round(xe(Fn.g*255,0,255))*256+Math.round(xe(Fn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,r=Fn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=rn){ve.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,i=Fn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Xo);let n=Ta(bs.h,Xo.h,e),i=Ta(bs.s,Xo.s,e),r=Ta(bs.l,Xo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new yt;yt.NAMES=jf;var Fa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new O,Ki=new O,Bh=new O,ji=new O,yr=new O,_r=new O,Wd=new O,zh=new O,kh=new O,Hh=new O,Gh=new je,Vh=new je,Wh=new je,es=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mi.subVectors(i,e),Ki.subVectors(n,e),Bh.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(Ki),l=mi.dot(Bh),c=Ki.dot(Ki),h=Ki.dot(Bh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,n),Wh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Wh,r.z),a}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),Ki.subVectors(t,e),mi.cross(Ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;yr.subVectors(i,n),_r.subVectors(r,n),zh.subVectors(t,n);let l=yr.dot(zh),c=_r.dot(zh);if(l<=0&&c<=0)return e.copy(n);kh.subVectors(t,i);let h=yr.dot(kh),u=_r.dot(kh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(yr,a);Hh.subVectors(t,r);let f=yr.dot(Hh),p=_r.dot(Hh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(_r,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Wd.subVectors(r,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Wd,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(yr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ma),Yo.subVectors(this.max,ma),Mr.subVectors(t.a,ma),br.subVectors(t.b,ma),Sr.subVectors(t.c,ma),Ss.subVectors(br,Mr),Es.subVectors(Sr,br),Xs.subVectors(Mr,Sr);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Xs.z,Xs.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Xs.z,0,-Xs.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Xs.y,Xs.x,0];return!Xh(e,Mr,br,Sr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,Mr,br,Sr,Yo))?!1:(Zo.crossVectors(Ss,Es),e=[Zo.x,Zo.y,Zo.z],Xh(e,Mr,br,Sr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,qo=new Ii,Mr=new O,br=new O,Sr=new O,Ss=new O,Es=new O,Xs=new O,ma=new O,Yo=new O,Zo=new O,qs=new O;function Xh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qs.fromArray(s,r);let o=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hn=new O,$o=new ct,ym=0,he=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.array)}};var Oa=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=new Ii,ga=new O,qh=new O,ss=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ga,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(qh)),this.expandByPoint(ga.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mm=0,oi=new Me,Yh=new un,Er=new O,jn=new Ii,xa=new Ii,Sn=new O,de=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q0(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(jn.min,xa.min),jn.expandByPoint(Sn),Sn.addVectors(jn.max,xa.max),jn.expandByPoint(Sn)):(jn.expandByPoint(xa.min),jn.expandByPoint(xa.max))}jn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Sn.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(t,c),Sn.add(Er)),i=Math.max(i,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new O,l[R]=new O;let h=new O,u=new O,d=new O,f=new ct,p=new ct,x=new ct,m=new O,g=new O;function v(R,w,A){c[R]=c[w]=c[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[R].add(m),o[w].add(m),o[A].add(m),l[R].add(g),l[w].add(g),l[A].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,w=b.length;R<w;++R){let A=b[R],D=A.start,F=A.count;for(let P=D,B=D+F;P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new O,E=new O,S=new O,y=new O;function _(R){S.fromBufferAttribute(i,R),y.copy(S);let w=o[R];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),E.crossVectors(y,w);let D=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,w=n.count;R<w;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new he(d,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=cs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Hn=new O,Hr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.data.array)}},Zh=new O,bm=new O,Sm=new ae,xi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Zh.subVectors(n,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sm.getNormalMatrix(t),i=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Em=0,Di=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Ns,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=vu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wr,va=new O,Tr=new O,Ar=new O,Rr=new ct,ya=new ct,Qf=new Me,Jo=new O,_a=new O,Ko=new O,qd=new ct,$h=new ct,Yd=new ct,yi=class extends un{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Hr(n,3,0,!1)),wr.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=wr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;jo(Jo.set(-.5,-.5,0),Ar,a,Tr,i,r),jo(_a.set(.5,-.5,0),Ar,a,Tr,i,r),jo(Ko.set(.5,.5,0),Ar,a,Tr,i,r),qd.set(0,0),$h.set(1,0),Yd.set(1,1);let o=t.ray.intersectTriangle(Jo,_a,Ko,!1,va);if(o===null&&(jo(_a.set(-.5,.5,0),Ar,a,Tr,i,r),$h.set(0,1),o=t.ray.intersectTriangle(Jo,Ko,_a,!1,va),o===null))return;let l=t.ray.origin.distanceTo(va);l<t.near||l>t.far||e.push({distance:l,point:va.clone(),uv:es.getInterpolation(va,Jo,_a,Ko,qd,$h,Yd,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function jo(s,t,e,n,i,r){Rr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ya.x=r*Rr.x-i*Rr.y,ya.y=i*Rr.x+r*Rr.y):ya.copy(Rr),s.copy(t),s.x+=ya.x,s.y+=ya.y,s.applyMatrix4(Qf)}var ts=new O,Jh=new O,Qo=new O,tl=new O,ka=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jh.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Jh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=tl.dot(this.direction),l=-tl.dot(Qo),c=tl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jh).addScaledVector(Qo,d),f}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),i=ts.dot(ts)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),y,_,R,w,A,D,F,P,B,z,H,X;if(M>=E&&M>=S?(R=l,D=u,B=p,X=g,l>=0?(y=c,_=h,w=d,A=f,F=x,P=m,z=v,H=b):(y=h,_=c,w=f,A=d,F=m,P=x,z=b,H=v)):E>=S?(R=c,D=d,B=x,X=v,c>=0?(y=h,_=l,w=f,A=u,F=m,P=p,z=b,H=g):(y=l,_=h,w=u,A=f,F=p,P=m,z=g,H=b)):(R=h,D=f,B=m,X=b,h>=0?(y=l,_=c,w=u,A=d,F=p,P=x,z=g,H=v):(y=c,_=l,w=d,A=u,F=x,P=p,z=v,H=g)),R===0)return null;let G=y/R,Y=_/R,Z=1/R,Ct=w-G*D,zt=A-Y*D,nt=F-G*B,xt=P-Y*B,Ut=z-G*X,kt=H-Y*X,Mt=Ut*xt-kt*nt,Ht=Ct*kt-zt*Ut,Ee=nt*zt-xt*Ct;if(i){if(Mt<0||Ht<0||Ee<0)return null}else if((Mt<0||Ht<0||Ee<0)&&(Mt>0||Ht>0||Ee>0))return null;let Xt=Mt+Ht+Ee;if(Xt===0)return null;let ne=Z*(Mt*D+Ht*B+Ee*X);return(Xt>0?ne<0:ne>0)?null:this.at(ne/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zd=new Me,Ys=new ka,el=new ss,$d=new O,nl=new O,il=new O,sl=new O,Kh=new O,rl=new O,Jd=new O,al=new O,Et=class extends un{constructor(t=new de,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Kh.fromBufferAttribute(u,t),a?rl.addScaledVector(Kh,h):rl.addScaledVector(Kh.sub(e),h))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(el.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(el,$d)===null||Ys.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Zd.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let S=o.getX(M),y=o.getX(M+1),_=o.getX(M+2);i=ol(this,g,t,n,c,h,u,S,y,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);i=ol(this,a,t,n,c,h,u,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let S=M,y=M+1,_=M+2;i=ol(this,g,t,n,c,h,u,S,y,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,M=m+2;i=ol(this,a,t,n,c,h,u,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function wm(s,t,e,n,i,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ds,o),l===null)return null;al.copy(o),al.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:s}}function ol(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,nl),s.getVertexPosition(l,il),s.getVertexPosition(c,sl);let h=wm(s,t,e,n,nl,il,sl,Jd);if(h){let u=new O;es.getBarycoord(Jd,nl,il,sl,u),i&&(h.uv=es.getInterpolatedAttribute(i,o,l,c,u,new ct)),r&&(h.uv1=es.getInterpolatedAttribute(r,o,l,c,u,new ct)),a&&(h.normal=es.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};es.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var $s=class extends Gn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=En,h=En,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends he{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new Me,Kd=new Me,ll=[],jd=new Ii,Tm=new Me,Ma=new Et,ba=new ss,Js=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),jd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),ba.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Cr),Kd.multiplyMatrices(n,Cr),Ma.matrixWorld=Kd,Ma.raycast(t,ll);for(let a=0,o=ll.length;a<o;a++){let l=ll[a];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(i*this.count),i,this.count,sc,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new ss,Am=new ct(.5,.5),cl=new O,As=class{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-a,f-h,g-p,E-v).normalize(),i[1].setComponents(c+a,f+h,g+p,E+v).normalize(),i[2].setComponents(c+o,f+u,g+x,E+b).normalize(),i[3].setComponents(c-o,f-u,g-x,E-b).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,g-m,E-M).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-M).normalize(),e===li)i[5].setComponents(c+l,f+d,g+m,E+M).normalize();else if(e===Ur)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=Am.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(cl.x=i.normal.x>0?t.max.x:t.min.x,cl.y=i.normal.y>0?t.max.y:t.min.y,cl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new Me,Ll=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new As),n[i].setFromProjectionMatrix(Qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new As),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Il=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tf=new Me,au=new ka,hl=new ss,ul=new O,Ui=class extends un{constructor(t=new de,e=new Il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(i),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;tf.copy(i).invert(),au.copy(t.ray).applyMatrix4(tf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);ul.fromBufferAttribute(u,m),ef(ul,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)ul.fromBufferAttribute(u,p),ef(ul,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ef(s,t,e,n,i,r,a){let o=au.distanceSqToPoint(s);if(o<e){let l=new O;au.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ha=class extends Gn{constructor(t=[],e=ir,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends Gn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Gn{constructor(t,e,n=Mi,i,r,a,o=En,l=En,c,h=is,u=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends rs{constructor(t,e=Mi,n=ir,i,r,a=En,o=En,l,c=is){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class s extends de{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(x,m,g,v,b,M,E,S,y,_,R){let w=M/y,A=E/_,D=M/2,F=E/2,P=S/2,B=y+1,z=_+1,H=0,X=0,G=new O;for(let Y=0;Y<z;Y++){let Z=Y*A-F;for(let Ct=0;Ct<B;Ct++){let zt=Ct*w-D;G[x]=zt*v,G[m]=Z*b,G[g]=P,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(Ct/y),u.push(1-Y/_),H+=1}}for(let Y=0;Y<_;Y++)for(let Z=0;Z<y;Z++){let Ct=d+Z+B*Y,zt=d+Z+B*(Y+1),nt=d+(Z+1)+B*(Y+1),xt=d+(Z+1)+B*Y;l.push(Ct,zt,xt),l.push(zt,nt,xt),X+=6}o.addGroup(f,X,R),f+=X,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wa=class s extends de{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,x=i+1,m=new O,g=new O;for(let v=0;v<=p;v++){let b=0,M=0,E=0,S=0;if(v<=n){let R=v/n,w=R*Math.PI/2;M=-h-t*Math.cos(w),E=t*Math.sin(w),S=-t*Math.cos(w),b=R*u}else if(v<=n+r){let R=(v-n)/r;M=-h+R*e,E=t,S=0,b=u+R*d}else{let R=(v-n-r)/n,w=R*Math.PI/2;M=h+t*Math.sin(w),E=t*Math.cos(w),S=t*Math.sin(w),b=u+d+R*u}let y=Math.max(0,Math.min(1,b/f)),_=0;v===0?_=.5/i:v===p&&(_=-.5/i);for(let R=0;R<=i;R++){let w=R/i,A=w*Math.PI*2,D=Math.sin(A),F=Math.cos(A);g.x=-E*F,g.y=M,g.z=E*D,o.push(g.x,g.y,g.z),m.set(-E*F,S,E*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+_,y)}if(v>0){let R=(v-1)*x;for(let w=0;w<i;w++){let A=R+w,D=R+w+1,F=v*x+w,P=v*x+w+1;a.push(A,D,F),a.push(D,P,F)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},nn=class s extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class s extends de{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function v(){let M=new O,E=new O,S=0,y=(e-t)/n;for(let _=0;_<=r;_++){let R=[],w=_/r,A=w*(e-t)+t;for(let D=0;D<=i;D++){let F=D/i,P=F*l+o,B=Math.sin(P),z=Math.cos(P);E.x=A*B,E.y=-w*n+m,E.z=A*z,u.push(E.x,E.y,E.z),M.set(B,y,z).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-w),R.push(p++)}x.push(R)}for(let _=0;_<i;_++)for(let R=0;R<r;R++){let w=x[R][_],A=x[R+1][_],D=x[R+1][_+1],F=x[R][_+1];(t>0||R!==0)&&(h.push(w,A,F),S+=3),(e>0||R!==r-1)&&(h.push(A,D,F),S+=3)}c.addGroup(g,S,0),g+=S}function b(M){let E=p,S=new ct,y=new O,_=0,R=M===!0?t:e,w=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),p++;let A=p;for(let D=0;D<=i;D++){let P=D/i*l+o,B=Math.cos(P),z=Math.sin(P);y.x=R*z,y.y=m*w,y.z=R*B,u.push(y.x,y.y,y.z),d.push(0,w,0),S.x=B*.5+.5,S.y=z*.5*w+.5,f.push(S.x,S.y),p++}for(let D=0;D<i;D++){let F=E+D,P=A+D;M===!0?h.push(P,P+1,F):h.push(P+1,P,F),_+=3}c.addGroup(g,_,M===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wn=class s extends pn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gr=class s extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new O,M=new O,E=new O;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],M),f(e[S+2],E),l(b,M,E,v)}function l(v,b,M,E){let S=E+1,y=[];for(let _=0;_<=S;_++){y[_]=[];let R=v.clone().lerp(M,_/S),w=b.clone().lerp(M,_/S),A=S-_;for(let D=0;D<=A;D++)D===0&&_===S?y[_][D]=R:y[_][D]=R.clone().lerp(w,D/A)}for(let _=0;_<S;_++)for(let R=0;R<2*(S-_)-1;R++){let w=Math.floor(R/2);R%2===0?(d(y[_][w+1]),d(y[_+1][w]),d(y[_][w])):(d(y[_][w+1]),d(y[_+1][w+1]),d(y[_+1][w]))}}function c(v){let b=new O;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new O;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(M,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],E=a[v+4],S=Math.max(b,M,E),y=Math.min(b,M,E);S>.9&&y<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let v=new O,b=new O,M=new O,E=new O,S=new ct,y=new ct,_=new ct;for(let R=0,w=0;R<r.length;R+=9,w+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(a[w+0],a[w+1]),y.set(a[w+2],a[w+3]),_.set(a[w+4],a[w+5]),E.copy(v).add(b).add(M).divideScalar(3);let A=m(E);x(S,w+0,v,A),x(y,w+2,b,A),x(_,w+4,M,A)}}function x(v,b,M,E){E<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Xa=class s extends Gr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ct:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],r=[],a=[],o=new O,l=new Me;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(xe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Qn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends Vr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var nf=new O,sf=new O,jh=new Fu,Qh=new Fu,tu=new Fu,Wr=class extends Qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(sf.subVectors(i[0],i[1]).add(i[0]),c=sf);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(nf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),jh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Qh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),tu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),tu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jh.calc(l),Qh.calc(l),tu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Rm(s,t){let e=1-s;return e*e*t}function Cm(s,t){return 2*(1-s)*s*t}function Pm(s,t){return s*s*t}function Aa(s,t,e,n){return Rm(s,t)+Cm(s,e)+Pm(s,n)}function Lm(s,t){let e=1-s;return e*e*e*t}function Im(s,t){let e=1-s;return 3*e*e*s*t}function Dm(s,t){return 3*(1-s)*s*s*t}function Nm(s,t){return s*s*s*t}function Ra(s,t,e,n,i){return Lm(s,t)+Im(s,e)+Dm(s,n)+Nm(s,i)}var qa=class extends Qn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,i.x,r.x,a.x,o.x),Ra(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends Qn{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,i.x,r.x,a.x,o.x),Ra(t,i.y,r.y,a.y,o.y),Ra(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Qn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Qn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Qn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,i.x,r.x,a.x),Aa(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Qn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,i.x,r.x,a.x),Aa(t,i.y,r.y,a.y),Aa(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(rf(o,l.x,c.x,h.x,u.x),rf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Wr,CubicBezierCurve:qa,CubicBezierCurve3:Nl,EllipseCurve:Vr,LineCurve:Ya,LineCurve3:Ul,QuadraticBezierCurve:Za,QuadraticBezierCurve3:$a,SplineCurve:Ja}),Ol=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Fl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Rs=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Za(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new qa(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Vr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vn=class extends Rs{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Rs().fromJSON(i))}return this}};function Um(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=tp(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=km(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ka(r,a,e,o,l,c,0),a}function tp(s,t,e,n,i){let r;if(i===Km(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=af(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=af(a/n|0,s[a],s[a+1],r);return r&&Xr(r,r.next)&&(Qa(r),r=r.next),r}function Ks(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||en(e.prev,e,e.next)===0)){if(Qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ka(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Xm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Om(s,n,i,r):Fm(s)){t.push(l.i,s.i,c.i),Qa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Bm(Ks(s),t),Ka(s,t,e,n,i,r,2)):a===2&&zm(s,t,e,n,i,r):Ka(Ks(s),t,e,n,i,r,1);break}}}function Fm(s){let t=s.prev,e=s,n=s.next;if(en(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Sa(i,o,r,l,a,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Om(s,t,e,n){let i=s.prev,r=s,a=s.next;if(en(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=ou(f,p,t,e,n),v=ou(x,m,t,e,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Sa(o,h,l,u,c,d,b.x,b.y)&&en(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Sa(o,h,l,u,c,d,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Xr(n,i)&&np(n,e,e.next,i)&&ja(n,i)&&ja(i,n)&&(t.push(n.i,e.i,i.i),Qa(e),Qa(e.next),e=s=i),e=e.next}while(e!==s);return Ks(e)}function zm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zm(a,o)){let l=ip(a,o);a=Ks(a,a.next),l=Ks(l,l.next),Ka(a,t,e,n,i,r,0),Ka(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function km(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=tp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ym(c))}i.sort(Hm);for(let r=0;r<i.length;r++)e=Gm(i[r],e);return e}function Hm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Gm(s,t){let e=Vm(s,t);if(!e)return t;let n=ip(e,s);return Ks(n,n.next),Ks(e,e.next)}function Vm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Xr(s,e))return e;do{if(Xr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ep(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ja(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Wm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Wm(s,t){return en(s.prev,s,t.prev)<0&&en(t.next,s,s.next)<0}function Xm(s,t,e,n){let i=s;do i.z===0&&(i.z=ou(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qm(i)}function qm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function ou(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ym(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ep(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Sa(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ep(s,t,e,n,i,r,a,o)}function Zm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$m(s,t)&&(ja(s,t)&&ja(t,s)&&Jm(s,t)&&(en(s.prev,s,t.prev)||en(s,t.prev,t))||Xr(s,t)&&en(s.prev,s,s.next)>0&&en(t.prev,t,t.next)>0)}function en(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xr(s,t){return s.x===t.x&&s.y===t.y}function np(s,t,e,n){let i=fl(en(s,t,e)),r=fl(en(s,t,n)),a=fl(en(e,n,s)),o=fl(en(e,n,t));return!!(i!==r&&a!==o||i===0&&dl(s,e,t)||r===0&&dl(s,n,t)||a===0&&dl(e,s,n)||o===0&&dl(e,t,n))}function dl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fl(s){return s>0?1:s<0?-1:0}function $m(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&np(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ja(s,t){return en(s.prev,s,s.next)<0?en(s,t,s.next)>=0&&en(s,s.prev,t)>=0:en(s,t,s.prev)<0||en(s,s.next,t)<0}function Jm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ip(s,t){let e=lu(s.i,s.x,s.y),n=lu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function af(s,t,e,n){let i=lu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Km(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var cu=class{static triangulate(t,e,n=2){return Um(t,e,n)}},Pi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];of(t),lf(n,t);let a=t.length;e.forEach(of);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,lf(n,e[l]);let o=cu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function of(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function lf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Oi=class s extends de{constructor(t=new Vn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jm,b,M=!1,E,S,y,_;if(g){b=g.getSpacedPoints(h),M=!0,d=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ft),S=new O,y=new O,_=new O}d||(m=0,f=0,p=0,x=0);let R=o.extractPoints(c),w=R.shape,A=R.holes;if(!Pi.isClockWise(w)){w=w.reverse();for(let ft=0,Tt=A.length;ft<Tt;ft++){let Rt=A[ft];Pi.isClockWise(Rt)&&(A[ft]=Rt.reverse())}}function F(ft){let Rt=10000000000000001e-36,Bt=ft[0];for(let Lt=1;Lt<=ft.length;Lt++){let Qt=Lt%ft.length,N=ft[Qt],U=N.x-Bt.x,q=N.y-Bt.y,$=U*U+q*q,L=Math.max(Math.abs(N.x),Math.abs(N.y),Math.abs(Bt.x),Math.abs(Bt.y)),ht=Rt*L*L;if($<=ht){ft.splice(Qt,1),Lt--;continue}Bt=N}}F(w),A.forEach(F);let P=A.length,B=w;for(let ft=0;ft<P;ft++){let Tt=A[ft];w=w.concat(Tt)}function z(ft,Tt,Rt){return Tt||ie("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Tt,Rt)}let H=w.length;function X(ft,Tt,Rt){let Bt,Lt,Qt,N=ft.x-Tt.x,U=ft.y-Tt.y,q=Rt.x-ft.x,$=Rt.y-ft.y,L=N*N+U*U,ht=N*$-U*q;if(Math.abs(ht)>Number.EPSILON){let et=Math.sqrt(L),_t=Math.sqrt(q*q+$*$),J=Tt.x-U/et,wt=Tt.y+N/et,at=Rt.x-$/_t,pt=Rt.y+q/_t,I=((at-J)*$-(pt-wt)*q)/(N*$-U*q);Bt=J+N*I-ft.x,Lt=wt+U*I-ft.y;let T=Bt*Bt+Lt*Lt;if(T<=2)return new ct(Bt,Lt);Qt=Math.sqrt(T/2)}else{let et=!1;N>Number.EPSILON?q>Number.EPSILON&&(et=!0):N<-Number.EPSILON?q<-Number.EPSILON&&(et=!0):Math.sign(U)===Math.sign($)&&(et=!0),et?(Bt=-U,Lt=N,Qt=Math.sqrt(L)):(Bt=N,Lt=U,Qt=Math.sqrt(L/2))}return new ct(Bt/Qt,Lt/Qt)}let G=[];for(let ft=0,Tt=B.length,Rt=Tt-1,Bt=ft+1;ft<Tt;ft++,Rt++,Bt++)Rt===Tt&&(Rt=0),Bt===Tt&&(Bt=0),G[ft]=X(B[ft],B[Rt],B[Bt]);let Y=[],Z,Ct=G.concat();for(let ft=0,Tt=P;ft<Tt;ft++){let Rt=A[ft];Z=[];for(let Bt=0,Lt=Rt.length,Qt=Lt-1,N=Bt+1;Bt<Lt;Bt++,Qt++,N++)Qt===Lt&&(Qt=0),N===Lt&&(N=0),Z[Bt]=X(Rt[Bt],Rt[Qt],Rt[N]);Y.push(Z),Ct=Ct.concat(Z)}let zt;if(m===0)zt=Pi.triangulateShape(B,A);else{let ft=[],Tt=[];for(let Rt=0;Rt<m;Rt++){let Bt=Rt/m,Lt=f*Math.cos(Bt*Math.PI/2),Qt=p*Math.sin(Bt*Math.PI/2)+x;for(let N=0,U=B.length;N<U;N++){let q=z(B[N],G[N],Qt);Ht(q.x,q.y,-Lt),Bt===0&&ft.push(q)}for(let N=0,U=P;N<U;N++){let q=A[N];Z=Y[N];let $=[];for(let L=0,ht=q.length;L<ht;L++){let et=z(q[L],Z[L],Qt);Ht(et.x,et.y,-Lt),Bt===0&&$.push(et)}Bt===0&&Tt.push($)}}zt=Pi.triangulateShape(ft,Tt)}let nt=zt.length,xt=p+x;for(let ft=0;ft<H;ft++){let Tt=d?z(w[ft],Ct[ft],xt):w[ft];M?(y.copy(E.normals[0]).multiplyScalar(Tt.x),S.copy(E.binormals[0]).multiplyScalar(Tt.y),_.copy(b[0]).add(y).add(S),Ht(_.x,_.y,_.z)):Ht(Tt.x,Tt.y,0)}for(let ft=1;ft<=h;ft++)for(let Tt=0;Tt<H;Tt++){let Rt=d?z(w[Tt],Ct[Tt],xt):w[Tt];M?(y.copy(E.normals[ft]).multiplyScalar(Rt.x),S.copy(E.binormals[ft]).multiplyScalar(Rt.y),_.copy(b[ft]).add(y).add(S),Ht(_.x,_.y,_.z)):Ht(Rt.x,Rt.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let Tt=ft/m,Rt=f*Math.cos(Tt*Math.PI/2),Bt=p*Math.sin(Tt*Math.PI/2)+x;for(let Lt=0,Qt=B.length;Lt<Qt;Lt++){let N=z(B[Lt],G[Lt],Bt);Ht(N.x,N.y,u+Rt)}for(let Lt=0,Qt=A.length;Lt<Qt;Lt++){let N=A[Lt];Z=Y[Lt];for(let U=0,q=N.length;U<q;U++){let $=z(N[U],Z[U],Bt);M?Ht($.x,$.y+b[h-1].y,b[h-1].x+Rt):Ht($.x,$.y,u+Rt)}}}Ut(),kt();function Ut(){let ft=i.length/3;if(d){let Tt=0,Rt=H*Tt;for(let Bt=0;Bt<nt;Bt++){let Lt=zt[Bt];Ee(Lt[2]+Rt,Lt[1]+Rt,Lt[0]+Rt)}Tt=h+m*2,Rt=H*Tt;for(let Bt=0;Bt<nt;Bt++){let Lt=zt[Bt];Ee(Lt[0]+Rt,Lt[1]+Rt,Lt[2]+Rt)}}else{for(let Tt=0;Tt<nt;Tt++){let Rt=zt[Tt];Ee(Rt[2],Rt[1],Rt[0])}for(let Tt=0;Tt<nt;Tt++){let Rt=zt[Tt];Ee(Rt[0]+H*h,Rt[1]+H*h,Rt[2]+H*h)}}n.addGroup(ft,i.length/3-ft,0)}function kt(){let ft=i.length/3,Tt=0;Mt(B,Tt),Tt+=B.length;for(let Rt=0,Bt=A.length;Rt<Bt;Rt++){let Lt=A[Rt];Mt(Lt,Tt),Tt+=Lt.length}n.addGroup(ft,i.length/3-ft,1)}function Mt(ft,Tt){let Rt=ft.length;for(;--Rt>=0;){let Bt=Rt,Lt=Rt-1;Lt<0&&(Lt=ft.length-1);for(let Qt=0,N=h+m*2;Qt<N;Qt++){let U=H*Qt,q=H*(Qt+1),$=Tt+Bt+U,L=Tt+Lt+U,ht=Tt+Lt+q,et=Tt+Bt+q;Xt($,L,ht,et)}}}function Ht(ft,Tt,Rt){l.push(ft),l.push(Tt),l.push(Rt)}function Ee(ft,Tt,Rt){ne(ft),ne(Tt),ne(Rt);let Bt=i.length/3,Lt=v.generateTopUV(n,i,Bt-3,Bt-2,Bt-1);ce(Lt[0]),ce(Lt[1]),ce(Lt[2])}function Xt(ft,Tt,Rt,Bt){ne(ft),ne(Tt),ne(Bt),ne(Tt),ne(Rt),ne(Bt);let Lt=i.length/3,Qt=v.generateSideWallUV(n,i,Lt-6,Lt-3,Lt-2,Lt-1);ce(Qt[0]),ce(Qt[1]),ce(Qt[3]),ce(Qt[1]),ce(Qt[2]),ce(Qt[3])}function ne(ft){i.push(l[ft*3+0]),i.push(l[ft*3+1]),i.push(l[ft*3+2])}function ce(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fl[i.type]().fromJSON(i)),new s(n,t.options)}},jm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(d,1-p),new ct(x,1-g)]:[new ct(o,1-l),new ct(h,1-u),new ct(f,1-p),new ct(m,1-g)]}};function Qm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sn=class s extends Gr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Bi=class s extends de{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=xe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,d=new ct,f=new O,p=new O,x=new O,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*i,M=Math.sin(b),E=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),o.push(d.x,d.y);let y=l[3*S+0]*M,_=l[3*S+1],R=l[3*S+0]*E;c.push(y,_,R)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let M=b+v*t.length,E=M,S=M+t.length,y=M+t.length+1,_=M+1;r.push(E,S,_),r.push(y,_,S)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Xn=class s extends Gr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fe=class s extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;f.push(b,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Cs=class s extends de{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new O,p=new ct;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,b=v,M=v+n+1,E=v+n+2,S=v+1;o.push(b,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},js=class s extends de{constructor(t=new Vn([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new qt(i,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(a,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Pi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Pi.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=Pi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],b=v[0]+u,M=v[1]+u,E=v[2]+u;n.push(b,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return tg(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function tg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ze=class s extends de{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,M=a+b*o,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let R=_/e,w=i+R*r;u.x=-S*Math.cos(w),u.y=E,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],M=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(b,M,S),(g!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class s extends de{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new O,f=new O,p=new O;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,b=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var to=class s extends de{constructor(t=new $a(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ct,h=new O,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),g()}function m(b){h=t.getPointAt(b/e,h);let M=a.normals[b],E=a.binormals[b];for(let S=0;S<=i;S++){let y=S/i*Math.PI*2,_=Math.sin(y),R=-Math.cos(y);l.x=R*M.x+_*E.x,l.y=R*M.y+_*E.y,l.z=R*M.z+_*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=i;M++){let E=(i+1)*(b-1)+(M-1),S=(i+1)*b+(M-1),y=(i+1)*b+M,_=(i+1)*(b-1)+M;p.push(E,S,_),p.push(S,y,_)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=i;M++)c.x=b/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(cf(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(cf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Bn(s){let t={};for(let e=0;e<s.length;e++){let n=rr(s[e]);for(let i in n)t[i]=n[i]}return t}function cf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function eg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ou(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var ei={clone:rr,merge:Bn},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qr=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=t,o=2*e-n;break;case ru:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=t,l=2*n-e;break;case ru:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+b*a[l+E]+M*a[u+E];return r}},Hl=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Gl=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Vl=class extends Ps{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],b=u[g+1],M=t*d+p*2,E=h[M],S=h[M+1],y=rg(n,e,v,E,i);r[p]=sp(y,x,b,S,m)}return r}};function sp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function sg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function rg(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=sp(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=sg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pl(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break;case nu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pl(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pl(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Y0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function hf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function uf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Al;var Ls=class extends ti{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ca;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Wl.prototype.ValueTypeName="color";var Xl=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Xl.prototype.ValueTypeName="number";var ql=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ti{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Ca;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Yl.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new Zl,$l=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},no=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eu=new Me,df=new O,ff=new O,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;df.setFromMatrixPosition(t.matrixWorld),e.position.copy(df),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ml=new O,gl=new Cn,Ri=new O,so=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ml,gl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ml,gl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new O,pf=new ct,mf=new ct,On=class extends so{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hu=class extends io{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},ro=class extends Yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qs=class extends so{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends io{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var oo=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Ir=1,Zr=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new On(Lr,Ir,t,e);i.layers=this.layers,this.add(i);let r=new On(Lr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new On(Lr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new On(Lr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new On(Lr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new On(Lr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ag.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ag(){this._document.hidden===!1&&this.reset()}var Bu="\\[\\]\\.:\\/",og=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",lg="[^"+Bu.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",zu),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),fg=new RegExp("^"+cg+hg+ug+dg+"$"),pg=["material","materials","bones","map"],du=class{constructor(t,e,n){let i=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=du;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var Xu=class Xu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Xu.prototype.isMatrix2=!0;var fu=Xu;function ku(s,t,e,n){let i=mg(n);switch(e){case wu:return s*t;case sc:return s*t/i.components*i.byteLength;case rc:return s*t/i.components*i.byteLength;case Us:return s*t*2/i.components*i.byteLength;case ac:return s*t*2/i.components*i.byteLength;case Tu:return s*t*3/i.components*i.byteLength;case bi:return s*t*4/i.components*i.byteLength;case oc:return s*t*4/i.components*i.byteLength;case xo:case vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(s,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(s,8)*Math.max(t,8)/2;case dc:case fc:case mc:case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pc:case Mo:case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Dc:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bo:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(s){switch(s){case qn:case Mu:return{byteLength:1,components:1};case Kr:case bu:case mn:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Mi:case ec:case ci:return{byteLength:4,components:1};case Su:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ap(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _g(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,vx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,rv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Av=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Fv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,kv=`#define NORMAL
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
}`,Hv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gv=`#define PHONG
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
}`,Vv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,qv=`#define TOON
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
}`,Yv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Zv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Kv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,jv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:Sg,alphamap_pars_fragment:Eg,alphatest_fragment:wg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Ig,bsdfs:Dg,iridescence_fragment:Ng,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Hg,color_pars_vertex:Gg,color_vertex:Vg,common:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:Yg,emissivemap_fragment:Zg,emissivemap_pars_fragment:$g,colorspace_fragment:Jg,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:tx,envmap_pars_vertex:ex,envmap_physical_pars_fragment:dx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ax,gradientmap_pars_fragment:ox,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:vx,lights_fragment_begin:yx,lights_fragment_maps:_x,lights_fragment_end:Mx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Px,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Dx,morphcolor_vertex:Nx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:kx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:Zx,packing:$x,premultiplied_alpha_fragment:Jx,project_vertex:Kx,dithering_fragment:jx,dithering_pars_fragment:Qx,roughnessmap_fragment:tv,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:sv,shadowmask_pars_fragment:rv,skinbase_vertex:av,skinning_pars_vertex:ov,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:hv,specularmap_pars_fragment:uv,tonemapping_fragment:dv,tonemapping_pars_fragment:fv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:vv,worldpos_vertex:yv,background_vert:_v,background_frag:Mv,backgroundCube_vert:bv,backgroundCube_frag:Sv,cube_vert:Ev,cube_frag:wv,depth_vert:Tv,depth_frag:Av,distance_vert:Rv,distance_frag:Cv,equirect_vert:Pv,equirect_frag:Lv,linedashed_vert:Iv,linedashed_frag:Dv,meshbasic_vert:Nv,meshbasic_frag:Uv,meshlambert_vert:Fv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:kv,meshnormal_frag:Hv,meshphong_vert:Gv,meshphong_frag:Vv,meshphysical_vert:Wv,meshphysical_frag:Xv,meshtoon_vert:qv,meshtoon_frag:Yv,points_vert:Zv,points_frag:$v,shadow_vert:Jv,shadow_frag:Kv,sprite_vert:jv,sprite_frag:Qv},Nt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Hi={basic:{uniforms:Bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Bn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Bn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Bn([Nt.points,Nt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Bn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Bn([Nt.common,Nt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Bn([Nt.sprite,Nt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Bn([Nt.common,Nt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Bn([Nt.lights,Nt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Hi.physical={uniforms:Bn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var kc={r:0,b:0,g:0},t1=new Me,Rp=new ae;Rp.set(-1,0,0,0,1,0,0,0,1);function e1(s,t,e,n,i,r){let a=new yt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let M=v.backgroundBlurriness>0;b=t.get(b,M)}return b}function p(v){let b=!1,M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),b=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,b){let M=f(b);M&&M.isCubeTexture?(c===void 0&&(c=new Et(new Le(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:rr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=ve.getTransfer(M.colorSpace)!==De,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Et(new Fe(2,2),new Pe({name:"BackgroundMaterial",uniforms:rr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(M.colorSpace)!==De,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(kc,Ou(s)),e.buffers.color.setClear(kc.r,kc.g,kc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function n1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(A,D,F,P,B){let z=!1,H=u(A,P,F,D);r!==H&&(r=H,c(r.object)),z=f(A,P,F,B),z&&p(A,P,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(A,D,F,P),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function h(A){return s.deleteVertexArray(A)}function u(A,D,F,P){let B=P.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let H=A.isInstancedMesh===!0?A.id:0,X=z[H];X===void 0&&(X={},z[H]=X);let G=X[F.id];G===void 0&&(G={},X[F.id]=G);let Y=G[B];return Y===void 0&&(Y=d(l()),G[B]=Y),Y}function d(A){let D=[],F=[],P=[];for(let B=0;B<e;B++)D[B]=0,F[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:A,attributes:{},index:null}}function f(A,D,F,P){let B=r.attributes,z=D.attributes,H=0,X=F.getAttributes();for(let G in X)if(X[G].location>=0){let Z=B[G],Ct=z[G];if(Ct===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Ct=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Ct=A.instanceColor)),Z===void 0||Z.attribute!==Ct||Ct&&Z.data!==Ct.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function p(A,D,F,P){let B={},z=D.attributes,H=0,X=F.getAttributes();for(let G in X)if(X[G].location>=0){let Z=z[G];Z===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let Ct={};Ct.attribute=Z,Z&&Z.data&&(Ct.data=Z.data),B[G]=Ct,H++}r.attributes=B,r.attributesNum=H,r.index=P}function x(){let A=r.newAttributes;for(let D=0,F=A.length;D<F;D++)A[D]=0}function m(A){g(A,0)}function g(A,D){let F=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;F[A]=1,P[A]===0&&(s.enableVertexAttribArray(A),P[A]=1),B[A]!==D&&(s.vertexAttribDivisor(A,D),B[A]=D)}function v(){let A=r.newAttributes,D=r.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==A[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function b(A,D,F,P,B,z,H){H===!0?s.vertexAttribIPointer(A,D,F,B,z):s.vertexAttribPointer(A,D,F,P,B,z)}function M(A,D,F,P){x();let B=P.attributes,z=F.getAttributes(),H=D.defaultAttributeValues;for(let X in z){let G=z[X];if(G.location>=0){let Y=B[X];if(Y===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let Z=Y.normalized,Ct=Y.itemSize,zt=t.get(Y);if(zt===void 0)continue;let nt=zt.buffer,xt=zt.type,Ut=zt.bytesPerElement,kt=xt===s.INT||xt===s.UNSIGNED_INT||Y.gpuType===ec;if(Y.isInterleavedBufferAttribute){let Mt=Y.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ee=Y.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Xt=0;Xt<G.locationSize;Xt++)g(G.location+Xt,Mt.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Xt=0;Xt<G.locationSize;Xt++)m(G.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let Xt=0;Xt<G.locationSize;Xt++)b(G.location+Xt,Ct/G.locationSize,xt,Z,Ht*Ut,(Ee+Ct/G.locationSize*Xt)*Ut,kt)}else{if(Y.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)g(G.location+Mt,Y.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let Mt=0;Mt<G.locationSize;Mt++)b(G.location+Mt,Ct/G.locationSize,xt,Z,Ct*Ut,Ct/G.locationSize*Mt*Ut,kt)}}else if(H!==void 0){let Z=H[X];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(G.location,Z);break;case 3:s.vertexAttrib3fv(G.location,Z);break;case 4:s.vertexAttrib4fv(G.location,Z);break;default:s.vertexAttrib1fv(G.location,Z)}}}}v()}function E(){R();for(let A in n){let D=n[A];for(let F in D){let P=D[F];for(let B in P){let z=P[B];for(let H in z)h(z[H].object),delete z[H];delete P[B]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let F in D){let P=D[F];for(let B in P){let z=P[B];for(let H in z)h(z[H].object),delete z[H];delete P[B]}}delete n[A.id]}function y(A){for(let D in n){let F=n[D];for(let P in F){let B=F[P];if(B[A.id]===void 0)continue;let z=B[A.id];for(let H in z)h(z[H].object),delete z[H];delete B[A.id]}}}function _(A){for(let D in n){let F=n[D],P=A.isInstancedMesh===!0?A.id:0,B=F[P];if(B!==void 0){for(let z in B){let H=B[z];for(let X in H)h(H[X].object),delete H[X];delete B[z]}delete F[P],Object.keys(F).length===0&&delete n[D]}}}function R(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function i1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==bi&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let _=y===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==qn&&y!==ci&&!_&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:S}}function r1(s){let t=this,e=null,n=0,i=!1,r=!1,a=new xi,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,M=g.clippingState||null;l.value=M,M=h(p,d,b,f);for(let E=0;E!==b;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=f;b!==x;++b,M+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var wo=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ha(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Le(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:as});r.uniforms.tEquirect.value=e;let a=new Et(i,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=Rn),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ap=256,a1=3,o1=20,Cp=256,Pp=16,l1=3,c1=new O,h1=new yt,ta=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Et(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=c1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(h1));let m=new Zr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,Du(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===Jr?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=op(t,!1,!1),n=Math.log2(t)-a1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=op(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u1(),this._integrationMaterial=d1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-l1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Cp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function op(s,t,e){return new wo(s,{minFilter:os,generateMipmaps:t,type:mn,colorSpace:Pa,depthBuffer:e})}function To(s,t,e){return new Pe({name:s,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:on,blending:as,depthTest:!1,depthWrite:!1})}function u1(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d1(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f1(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lp(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cp(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function p1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===jl||f===Ql)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new wo(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===jl||f===Ql,x=f===ir||f===Jr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ta(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ta(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===jl?d.mapping=ir:f===Ql&&(d.mapping=Jr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function m1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ea("WebGLRenderer: "+n+" extension not supported."),i}}}function g1(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Ba:Oa,M=new b(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let y=x.array;g=x.version;for(let _=0,R=0;_<v;_+=3){let w=y[_+0],A=y[_+1],D=y[_+2];E[R++]=w,E[R++]=A,E[R++]=A,E[R++]=D,E[R++]=D,E[R++]=w}}else{g=m.version;for(let y=0,_=0;y<v;y+=3){let R=y+0,w=y+1,A=y+2;E[_++]=R,E[_++]=w,E[_++]=w,E[_++]=A,E[_++]=A,E[_++]=R}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function x1(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function v1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function y1(s,t,e){let n=new WeakMap,i=new je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*u),y=new Na(S,M,E,u);y.type=ci,y.needsUpdate=!0;let _=b*4;for(let w=0;w<u;w++){let A=m[w],D=g[w],F=v[w],P=M*E*4*w;for(let B=0;B<A.count;B++){let z=B*_;f===!0&&(i.fromBufferAttribute(A,B),S[P+z+0]=i.x,S[P+z+1]=i.y,S[P+z+2]=i.z,S[P+z+3]=0),p===!0&&(i.fromBufferAttribute(D,B),S[P+z+4]=i.x,S[P+z+5]=i.y,S[P+z+6]=i.z,S[P+z+7]=0),x===!0&&(i.fromBufferAttribute(F,B),S[P+z+8]=i.x,S[P+z+9]=i.y,S[P+z+10]=i.z,S[P+z+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new ct(M,E)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function _1(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var M1={[co]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[uo]:"CINEON_TONE_MAPPING",[nr]:"ACES_FILMIC_TONE_MAPPING",[po]:"AGX_TONE_MAPPING",[mo]:"NEUTRAL_TONE_MAPPING",[fo]:"CUSTOM_TONE_MAPPING"};function b1(s,t,e,n,i,r){let a=new an(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new de;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Et(h,u),f=new Qs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],M=!1;this.setSize=function(E,S){a.setSize(E,S),o!==null&&o.setSize(E,S),l!==null&&l.setSize(E,S);for(let y=0;y<b.length;y++){let _=b[y];_.setSize&&_.setSize(E,S)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let S=a.width,y=a.height;b.length>0&&o===null&&(o=new an(S,y,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new an(S,y,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let _=i===!0&&b.some(R=>R.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new rs(S,y),r===!0&&(c.format=ls,c.type=sr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let R=0;R<b.length;R++){let w=b[R];w.setSize&&w.setSize(S,y),_&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===zi&&b.length===0)return!1;if(v=S,S!==null){let y=S.width,_=S.height;(a.width!==y||a.height!==_)&&this.setSize(y,_)}return M===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(E,S){E.toneMapping=g,m=!0;let y=a,_=o;for(let R=0;R<b.length;R++){let w=b[R];w.enabled!==!1&&(w.render(E,_,y,S),w.needsSwap!==!1&&(y=_,_=_===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},ve.getTransfer(p)===De&&(u.defines.SRGB_TRANSFER="");let R=M1[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Lp=new Gn,Ip=new rs(1,1),Dp=new Ga(1),Np=new Na,Up=new Pl,Fp=new Ha,hp=[],up=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function ea(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=hp[i];if(r===void 0&&(r=new Float32Array(i),hp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function gn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Vc(s,t){let e=up[t];e===void 0&&(e=new Int32Array(t),up[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function S1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function E1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2fv(this.addr,t),xn(e,t)}}function w1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;s.uniform3fv(this.addr,t),xn(e,t)}}function T1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4fv(this.addr,t),xn(e,t)}}function A1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;pp.set(n),s.uniformMatrix2fv(this.addr,!1,pp),xn(e,n)}}function R1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;fp.set(n),s.uniformMatrix3fv(this.addr,!1,fp),xn(e,n)}}function C1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;dp.set(n),s.uniformMatrix4fv(this.addr,!1,dp),xn(e,n)}}function P1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2iv(this.addr,t),xn(e,t)}}function I1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3iv(this.addr,t),xn(e,t)}}function D1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4iv(this.addr,t),xn(e,t)}}function N1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function U1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2uiv(this.addr,t),xn(e,t)}}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3uiv(this.addr,t),xn(e,t)}}function O1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4uiv(this.addr,t),xn(e,t)}}function Wc(s){return s.version===0&&(s.compareFunction=Cu,s.needsUpdate=!0),s}function B1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wc(Ip):r=Lp,e.setTexture2D(t||r,i)}function z1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Up,i)}function k1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wc(Dp):r=Fp,e.setTextureCube(t||r,i)}function H1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Np,i)}function G1(s){switch(s){case 5126:return S1;case 35664:return E1;case 35665:return w1;case 35666:return T1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return I1;case 35669:case 35673:return D1;case 5125:return N1;case 36294:return U1;case 36295:return F1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return H1}}function V1(s,t){s.uniform1fv(this.addr,t)}function W1(s,t){let e=ea(t,this.size,2);s.uniform2fv(this.addr,e)}function X1(s,t){let e=ea(t,this.size,3);s.uniform3fv(this.addr,e)}function q1(s,t){let e=ea(t,this.size,4);s.uniform4fv(this.addr,e)}function Y1(s,t){let e=ea(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Z1(s,t){let e=ea(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $1(s,t){let e=ea(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function J1(s,t){s.uniform1iv(this.addr,t)}function K1(s,t){s.uniform2iv(this.addr,t)}function j1(s,t){s.uniform3iv(this.addr,t)}function Q1(s,t){s.uniform4iv(this.addr,t)}function ty(s,t){s.uniform1uiv(this.addr,t)}function ey(s,t){s.uniform2uiv(this.addr,t)}function ny(s,t){s.uniform3uiv(this.addr,t)}function iy(s,t){s.uniform4uiv(this.addr,t)}function sy(s,t,e){let n=this.cache,i=t.length,r=Vc(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Wc(Ip):a=Lp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ry(s,t,e){let n=this.cache,i=t.length,r=Vc(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Up,r[a])}function ay(s,t,e){let n=this.cache,i=t.length,r=Vc(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wc(Dp):a=Fp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function oy(s,t,e){let n=this.cache,i=t.length,r=Vc(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Np,r[a])}function ly(s){switch(s){case 5126:return V1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return $1;case 5124:case 35670:return J1;case 35667:case 35671:return K1;case 35668:case 35672:return j1;case 35669:case 35673:return Q1;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G1(e.type)}},$u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ly(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},qu=/(\w+)(\])?(\[|\.)?/g;function mp(s,t){s.seq.push(t),s.map[t.id]=t}function cy(s,t,e){let n=s.name,i=n.length;for(qu.lastIndex=0;;){let r=qu.exec(n),a=qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){mp(e,c===void 0?new Zu(o,s,t):new $u(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ju(o),mp(e,u)),e=u}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function gp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var hy=37297,uy=0;function dy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xp=new ae;function fy(s){ve._getMatrix(xp,ve.workingColorSpace,s);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case La:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dy(s.getShaderSource(t),o)}else return r}function py(s,t){let e=fy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[co]:"Linear",[ho]:"Reinhard",[uo]:"Cineon",[nr]:"ACESFilmic",[po]:"AgX",[mo]:"Neutral",[fo]:"Custom"};function gy(s,t){let e=my[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hc=new O;function xy(){ve.getLuminanceCoefficients(Hc);let s=Hc.x.toFixed(4),t=Hc.y.toFixed(4),e=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function yy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _y(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Eo(s){return s!==""}function yp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _p(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(s){return s.replace(My,by)}function by(s,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ku(e)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(s){return s.replace(Sy,Ey)}function Ey(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wy={[tr]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function Ty(s){return wy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[Jr]:"ENVMAP_MODE_REFRACTION"};function Ry(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cy={[yu]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function Py(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Cy[s.combine]||"ENVMAP_BLENDING_NONE"}function Ly(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ty(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ry(e),u=Py(e),d=vy(e),f=yy(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Eo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(x=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ge.tonemapping_pars_fragment:"",e.toneMapping!==zi?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,py("linearToOutputTexel",e.outputColorSpace),xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=Ku(a),a=yp(a,e),a=_p(a,e),o=Ku(o),o=yp(o,e),o=_p(o,e),a=Mp(a),o=Mp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,b=g+m+o,M=gp(i,i.VERTEX_SHADER,v),E=gp(i,i.FRAGMENT_SHADER,b);i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(w){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(E)||"",P=A.trim(),B=D.trim(),z=F.trim(),H=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,E);else{let G=vp(i,M,"vertex"),Y=vp(i,E,"fragment");ie("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+G+`
`+Y)}else P!==""?te("WebGLProgram: Program Info Log:",P):(B===""||z==="")&&(X=!1);X&&(w.diagnostics={runnable:H,programLog:P,vertexShader:{log:B,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(M),i.deleteShader(E),y=new Qr(i,p),_=_y(i,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,hy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Iy=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qu(t),e.set(t,n)),n}},Qu=class{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}};function Dy(s){return s===Us||s===Mo||s===bo}function Ny(s,t,e,n,i,r){let a=new Ua,o=new ju,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,_,R,w,A,D){let F=w.fog,P=A.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||B,z),X=d[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&te("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=Y!==void 0?Y.length:0,Ct=0;P.morphAttributes.position!==void 0&&(Ct=1),P.morphAttributes.normal!==void 0&&(Ct=2),P.morphAttributes.color!==void 0&&(Ct=3);let zt,nt,xt,Ut;if(X){let Ft=Hi[X];zt=Ft.vertexShader,nt=Ft.fragmentShader}else{zt=y.vertexShader,nt=y.fragmentShader;let Ft=o.getVertexShaderStage(y),Be=o.getFragmentShaderStage(y);o.update(y,Ft,Be),xt=Ft.id,Ut=Be.id}let kt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Ht=A.isInstancedMesh===!0,Ee=A.isBatchedMesh===!0,Xt=!!y.map,ne=!!y.matcap,ce=!!H,ft=ce&&H.isPMREMTexture===!0,Tt=!!y.aoMap,Rt=!!y.lightMap,Bt=!!y.bumpMap&&y.wireframe===!1,Lt=!!y.normalMap,Qt=!!y.displacementMap,N=!!y.emissiveMap,U=!!y.metalnessMap,q=!!y.roughnessMap,$=y.anisotropy>0,L=y.clearcoat>0,ht=y.diffuseRoughness>0,et=y.dispersion>0,_t=y.retroreflectivity>0,J=y.iridescence>0,wt=y.sheen>0,at=y.transmission>0,pt=$&&!!y.anisotropyMap,I=L&&!!y.clearcoatMap,T=L&&!!y.clearcoatNormalMap,V=L&&!!y.clearcoatRoughnessMap,st=ht&&!!y.diffuseRoughnessMap,Q=J&&!!y.iridescenceMap,mt=J&&!!y.iridescenceThicknessMap,ot=wt&&!!y.sheenColorMap,K=wt&&!!y.sheenRoughnessMap,it=!!y.specularMap,vt=!!y.specularColorMap,k=!!y.specularIntensityMap,dt=at&&!!y.transmissionMap,lt=at&&!!y.thicknessMap,Pt=!!y.gradientMap,bt=!!y.alphaMap,At=y.alphaTest>0,Zt=!!y.alphaHash,me=!!y.extensions,St=zi;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(St=s.toneMapping);let Kt=ft?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ue={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:nt,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:Ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Ee,batchingColor:Ee&&A._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&A.instanceColor!==null,instancingMorph:Ht&&A.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:ne,envMap:ce,envMapMode:ce&&H.mapping,envMapPMREM:ft,envMapMaxLod:ft?Kt.length-1:null,envMapSize:ft?Kt[0].width:null,aoMap:Tt,lightMap:Rt,bumpMap:Bt,normalMap:Lt,displacementMap:Qt,emissiveMap:N,normalMapObjectSpace:Lt&&y.normalMapType===Hf,normalMapTangentSpace:Lt&&y.normalMapType===Bc,packedNormalMap:Lt&&y.normalMapType===Bc&&Dy(y.normalMap.format),metalnessMap:U,roughnessMap:q,anisotropy:$,anisotropyMap:pt,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ht,diffuseRoughnessMap:st,dispersion:et,retroreflection:_t,iridescence:J,iridescenceMap:Q,iridescenceThicknessMap:mt,sheen:wt,sheenColorMap:ot,sheenRoughnessMap:K,specularMap:it,specularColorMap:vt,specularIntensityMap:k,transmission:at,transmissionMap:dt,thicknessMap:lt,gradientMap:Pt,opaque:y.transparent===!1&&y.blending===Ns&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:Zt,combine:y.combine,mapUv:Xt&&f(y.map.channel),aoMapUv:Tt&&f(y.aoMap.channel),lightMapUv:Rt&&f(y.lightMap.channel),bumpMapUv:Bt&&f(y.bumpMap.channel),normalMapUv:Lt&&f(y.normalMap.channel),displacementMapUv:Qt&&f(y.displacementMap.channel),emissiveMapUv:N&&f(y.emissiveMap.channel),metalnessMapUv:U&&f(y.metalnessMap.channel),roughnessMapUv:q&&f(y.roughnessMap.channel),anisotropyMapUv:pt&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:it&&f(y.specularMap.channel),specularColorMapUv:vt&&f(y.specularColorMap.channel),specularIntensityMapUv:k&&f(y.specularIntensityMap.channel),transmissionMapUv:dt&&f(y.transmissionMap.channel),thicknessMapUv:lt&&f(y.thicknessMap.channel),alphaMapUv:bt&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Lt||$),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(Xt||bt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Lt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Ct,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:D.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===De,decodeVideoTextureEmissive:N&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===De,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oe,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:me&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&y.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function x(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)_.push(R),_.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(_,y),g(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function m(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function g(y,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let _=d[y.type],R;if(_){let w=Hi[_];R=ei.clone(w.uniforms)}else R=y.uniforms;return R}function b(y,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new Ly(s,_,y,i),c.push(R),h.set(_,R)),R}function M(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function Uy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Fy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Sp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ep(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(d,f,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Fy),n.length>1&&n.sort(f||Sp),i.length>1&&i.sort(f||Sp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Oy(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ep,s.set(n,[a])):i>=r.length?(a=new Ep,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function By(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new yt};break;case"SpotLight":e={position:new O,direction:new O,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function zy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ky=0;function Hy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Gy(s){let t=new By,e=zy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,r=new Me,a=new Me;function o(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,b=0,M=0,E=0,S=0,y=0,_=0,R=0,w=0;c.sort(Hy);for(let D=0,F=c.length;D<F;D++){let P=c[D],B=P.color,z=P.intensity,H=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Us?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],z);w++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Z=e.get(P);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=X;let Ct=Y.getViewportCount();for(let zt=0;zt<Ct;zt++)n.sunShadowMatrix[x+zt]=Y.getMatrix(zt),n.sunShadowCascade[x+zt]=Y._cascadeData[zt];x+=Ct,p++}n.sun[f]=G,f++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Z=e.get(P);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(B).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let Y=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=Y.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=X,y++}v++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(B).multiplyScalar(z),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=G,b++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Y=P.shadow,Z=e.get(P);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(z),G.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[M]=G,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==y||A.numSpotMaps!==_||A.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=y,A.numSpotMaps=_,A.numLightProbes=w,n.version=ky++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function wp(s){let t=new Gy(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vy(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new wp(s),t.set(i,[o])):r>=a.length?(o=new wp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Yy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Tp=new Me,So=new O,Yu=new O;function Zy(s,t,e){let n=new As,i=new ct,r=new ct,a=new je,o=new Bl,l=new zl,c={},h=e.maxTextureSize,u={[Ds]:on,[on]:Ds,[Oe]:Oe},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new de;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Et(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let g=this.type;this.render=function(S,y,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===vf&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let R=s.getRenderTarget(),w=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),D=s.state;D.setBlending(as),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=g!==this.type;F&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=S.length;P<B;P++){let z=S[P],H=z.shadow;if(H===void 0){te("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let X=H.getFrameExtents();i.multiply(X),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,H.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===$r){if(z.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new an(i.x,i.y,{format:Us,type:mn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new rs(i.x,i.y,ci),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=is,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=En,H.map.depthTexture.magFilter=En}else z.isPointLight?(H.map=new wo(i.x),H.map.depthTexture=new Ga(i.x,Mi)):(H.map=new an(i.x,i.y),H.map.depthTexture=new rs(i.x,i.y,Mi)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=is,this.type===tr?(H.map.depthTexture.compareFunction=G?Ru:Au,H.map.depthTexture.minFilter=Rn,H.map.depthTexture.magFilter=Rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=En,H.map.depthTexture.magFilter=En);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,_);let Z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let Ct=0;Ct<Y;Ct++){let zt=H.getCamera(Ct);if(z.isPointLight){let nt=H.camera,xt=H.matrix,Ut=z.distance||nt.far;Ut!==nt.far&&(nt.far=Ut,nt.updateProjectionMatrix()),So.setFromMatrixPosition(z.matrixWorld),nt.position.copy(So),Yu.copy(nt.position),Yu.add(qy[Ct]),nt.up.copy(Yy[Ct]),nt.lookAt(Yu),nt.updateMatrixWorld(),xt.makeTranslation(-So.x,-So.y,-So.z),Tp.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Tp,nt.coordinateSystem,nt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Ct),s.clear();else{Ct===0&&(s.setRenderTarget(H.map),s.clear());let nt=H.getViewport(Ct);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),D.viewport(a)}n=H.getFrustum(Ct),M(y,_,zt,z,Z,this.type)}H.isPointLightShadow!==!0&&this.type===$r&&v(H,_),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,w,A)};function v(S,y){let _=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new an(i.x,i.y,{format:Us,type:mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,_,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,_,f,x,null)}function b(S,y,_,R){let w=null,A=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=_.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=w.uuid,F=y.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let B=P[F];B===void 0&&(B=w.clone(),P[F]=B,y.addEventListener("dispose",E)),w=B}if(w.visible=y.visible,w.wireframe=y.wireframe,R===$r?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:u[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=_}return w}function M(S,y,_,R,w,A){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===$r)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let P=t.update(S),B=S.material;if(Array.isArray(B)){let z=P.groups;for(let H=0,X=z.length;H<X;H++){let G=z[H],Y=B[G.materialIndex];if(Y&&Y.visible){let Z=b(S,Y,R,A);S.onBeforeShadow(s,S,y,_,P,Z,G),s.renderBufferDirect(_,null,P,Z,S,G),S.onAfterShadow(s,S,y,_,P,Z,G)}}}else if(B.visible){let z=b(S,B,R,A);S.onBeforeShadow(s,S,y,_,P,z,null),s.renderBufferDirect(_,null,P,z,S,null),S.onAfterShadow(s,S,y,_,P,z,null)}}let F=S.children;for(let P=0,B=F.length;P<B;P++)M(F[P],y,_,R,w,A)}function E(S){S.target.removeEventListener("dispose",E);for(let _ in c){let R=c[_],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function $y(s,t){function e(){let k=!1,dt=new je,lt=null,Pt=new je(0,0,0,0);return{setMask:function(bt){lt!==bt&&!k&&(s.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){k=bt},setClear:function(bt,At,Zt,me,St){St===!0&&(bt*=me,At*=me,Zt*=me),dt.set(bt,At,Zt,me),Pt.equals(dt)===!1&&(s.clearColor(bt,At,Zt,me),Pt.copy(dt))},reset:function(){k=!1,lt=null,Pt.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,lt=null,Pt=null,bt=null;return{setReversed:function(At){if(dt!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),dt=At;let me=bt;bt=null,this.setClear(me)}},getReversed:function(){return dt},setTest:function(At){At?Mt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(At){lt!==At&&!k&&(s.depthMask(At),lt=At)},setFunc:function(At){if(dt&&(At=Kf[At]),Pt!==At){switch(At){case yl:s.depthFunc(s.NEVER);break;case _l:s.depthFunc(s.ALWAYS);break;case Ml:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case bl:s.depthFunc(s.EQUAL);break;case Sl:s.depthFunc(s.GEQUAL);break;case El:s.depthFunc(s.GREATER);break;case wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pt=At}},setLocked:function(At){k=At},setClear:function(At){bt!==At&&(bt=At,dt&&(At=1-At),s.clearDepth(At))},reset:function(){k=!1,lt=null,Pt=null,bt=null,dt=!1}}}function i(){let k=!1,dt=null,lt=null,Pt=null,bt=null,At=null,Zt=null,me=null,St=null;return{setTest:function(Kt){k||(Kt?Mt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(Kt){dt!==Kt&&!k&&(s.stencilMask(Kt),dt=Kt)},setFunc:function(Kt,ue,Ft){(lt!==Kt||Pt!==ue||bt!==Ft)&&(s.stencilFunc(Kt,ue,Ft),lt=Kt,Pt=ue,bt=Ft)},setOp:function(Kt,ue,Ft){(At!==Kt||Zt!==ue||me!==Ft)&&(s.stencilOp(Kt,ue,Ft),At=Kt,Zt=ue,me=Ft)},setLocked:function(Kt){k=Kt},setClear:function(Kt){St!==Kt&&(s.clearStencil(Kt),St=Kt)},reset:function(){k=!1,dt=null,lt=null,Pt=null,bt=null,At=null,Zt=null,me=null,St=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,E=null,S=null,y=null,_=new yt(0,0,0),R=0,w=!1,A=null,D=null,F=null,P=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,X=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=X>=2);let Y=null,Z={},Ct=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),nt=new je().fromArray(Ct),xt=new je().fromArray(zt);function Ut(k,dt,lt,Pt){let bt=new Uint8Array(4),At=s.createTexture();s.bindTexture(k,At),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<lt;Zt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Pt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(dt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return At}let kt={};kt[s.TEXTURE_2D]=Ut(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=Ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=Ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=Ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(s.DEPTH_TEST),a.setFunc(Nr),Bt(!1),Lt(pu),Mt(s.CULL_FACE),Tt(as);function Mt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Ht(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ee(k,dt){return d[k]!==dt?(s.bindFramebuffer(k,dt),d[k]=dt,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Xt(k,dt){let lt=p,Pt=!1;if(k){lt=f.get(dt),lt===void 0&&(lt=[],f.set(dt,lt));let bt=k.textures;if(lt.length!==bt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let At=0,Zt=bt.length;At<Zt;At++)lt[At]=s.COLOR_ATTACHMENT0+At;lt.length=bt.length,Pt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,Pt=!0);Pt&&s.drawBuffers(lt)}function ne(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let ce={[er]:s.FUNC_ADD,[_f]:s.FUNC_SUBTRACT,[Mf]:s.FUNC_REVERSE_SUBTRACT};ce[bf]=s.MIN,ce[Sf]=s.MAX;let ft={[Ef]:s.ZERO,[wf]:s.ONE,[Tf]:s.SRC_COLOR,[xu]:s.SRC_ALPHA,[If]:s.SRC_ALPHA_SATURATE,[Pf]:s.DST_COLOR,[Rf]:s.DST_ALPHA,[Af]:s.ONE_MINUS_SRC_COLOR,[vu]:s.ONE_MINUS_SRC_ALPHA,[Lf]:s.ONE_MINUS_DST_COLOR,[Cf]:s.ONE_MINUS_DST_ALPHA,[Df]:s.CONSTANT_COLOR,[Nf]:s.ONE_MINUS_CONSTANT_COLOR,[Uf]:s.CONSTANT_ALPHA,[Ff]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(k,dt,lt,Pt,bt,At,Zt,me,St,Kt){if(k===as){m===!0&&(Ht(s.BLEND),m=!1);return}if(m===!1&&(Mt(s.BLEND),m=!0),k!==yf){if(k!==g||Kt!==w){if((v!==er||E!==er)&&(s.blendEquation(s.FUNC_ADD),v=er,E=er),Kt)switch(k){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ke:s.blendFunc(s.ONE,s.ONE);break;case mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ie("WebGLState: Invalid blending: ",k);break}else switch(k){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ke:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mu:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",k);break}b=null,M=null,S=null,y=null,_.set(0,0,0),R=0,g=k,w=Kt}return}bt=bt||dt,At=At||lt,Zt=Zt||Pt,(dt!==v||bt!==E)&&(s.blendEquationSeparate(ce[dt],ce[bt]),v=dt,E=bt),(lt!==b||Pt!==M||At!==S||Zt!==y)&&(s.blendFuncSeparate(ft[lt],ft[Pt],ft[At],ft[Zt]),b=lt,M=Pt,S=At,y=Zt),(me.equals(_)===!1||St!==R)&&(s.blendColor(me.r,me.g,me.b,St),_.copy(me),R=St),g=k,w=!1}function Rt(k,dt){k.side===Oe?Ht(s.CULL_FACE):Mt(s.CULL_FACE);let lt=k.side===on;dt&&(lt=!lt),Bt(lt),k.blending===Ns&&k.transparent===!1?Tt(as):Tt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Pt=k.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),N(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(k){A!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),A=k)}function Lt(k){k!==gf?(Mt(s.CULL_FACE),k!==D&&(k===pu?s.cullFace(s.BACK):k===xf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),D=k}function Qt(k){k!==F&&(H&&s.lineWidth(k),F=k)}function N(k,dt,lt){k?(Mt(s.POLYGON_OFFSET_FILL),(P!==dt||B!==lt)&&(P=dt,B=lt,a.getReversed()&&(dt=-dt,lt=-lt),s.polygonOffset(dt,lt))):Ht(s.POLYGON_OFFSET_FILL)}function U(k){k?Mt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function q(k){k===void 0&&(k=s.TEXTURE0+z-1),Y!==k&&(s.activeTexture(k),Y=k)}function $(k,dt,lt){lt===void 0&&(Y===null?lt=s.TEXTURE0+z-1:lt=Y);let Pt=Z[lt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Z[lt]=Pt),(Pt.type!==k||Pt.texture!==dt)&&(Y!==lt&&(s.activeTexture(lt),Y=lt),s.bindTexture(k,dt||kt[k]),Pt.type=k,Pt.texture=dt)}function L(){let k=Z[Y];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ht(){try{s.compressedTexImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function _t(){try{s.texSubImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function J(){try{s.texSubImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function wt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function at(){try{s.compressedTexSubImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function pt(){try{s.texStorage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function I(){try{s.texStorage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function T(){try{s.texImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function V(){try{s.texImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function st(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function Q(k,dt){u[k]!==dt&&(s.pixelStorei(k,dt),u[k]=dt)}function mt(k){nt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),nt.copy(k))}function ot(k){xt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),xt.copy(k))}function K(k,dt){let lt=c.get(dt);lt===void 0&&(lt=new WeakMap,c.set(dt,lt));let Pt=lt.get(k);Pt===void 0&&(Pt=s.getUniformBlockIndex(dt,k.name),s.uniformBlockBinding(dt,Pt,Pt),lt.set(k,Pt))}function it(k,dt,lt){let bt=c.get(dt).get(k);l[bt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,lt),l[bt]=lt)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Z={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,E=null,S=null,y=null,_=new yt(0,0,0),R=0,w=!1,A=null,D=null,F=null,P=null,B=null,nt.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ht,bindFramebuffer:Ee,drawBuffers:Xt,useProgram:ne,setBlending:Tt,setMaterial:Rt,setFlipSided:Bt,setCullFace:Lt,setLineWidth:Qt,setPolygonOffset:N,setScissorTest:U,activeTexture:q,bindTexture:$,unbindTexture:L,compressedTexImage2D:ht,compressedTexImage3D:et,texImage2D:T,texImage3D:V,pixelStorei:Q,getParameter:st,updateUBOMapping:K,uniformBlockBinding:it,texStorage2D:pt,texStorage3D:I,texSubImage2D:_t,texSubImage3D:J,compressedTexSubImage2D:wt,compressedTexSubImage3D:at,scissor:mt,viewport:ot,reset:vt}}function Jy(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Ia("canvas")}function v(I,T,V){let st=1,Q=pt(I);if((Q.width>V||Q.height>V)&&(st=V/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(st*Q.width),ot=Math.floor(st*Q.height);d===void 0&&(d=g(mt,ot));let K=T?g(mt,ot):d;return K.width=mt,K.height=ot,K.getContext("2d").drawImage(I,0,0,mt,ot),te("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+mt+"x"+ot+")."),K}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function b(I){return I.generateMipmaps}function M(I){s.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,T,V,st,Q,mt=!1){if(I!==null){if(s[I]!==void 0)return s[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot;st&&(ot=t.get("EXT_texture_norm16"),ot||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8),V===s.UNSIGNED_SHORT&&ot&&(K=ot.R16_EXT),V===s.SHORT&&ot&&(K=ot.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),T===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8),V===s.UNSIGNED_SHORT&&ot&&(K=ot.RG16_EXT),V===s.SHORT&&ot&&(K=ot.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&ot&&(K=ot.RGB16_EXT),V===s.SHORT&&ot&&(K=ot.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),T===s.RGBA){let it=mt?La:ve.getTransfer(Q);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=it===De?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ot&&(K=ot.RGBA16_EXT),V===s.SHORT&&ot&&(K=ot.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(I,T){let V;return I?T===null||T===Mi||T===sr?V=s.DEPTH24_STENCIL8:T===ci?V=s.DEPTH32F_STENCIL8:T===Kr&&(V=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===sr?V=s.DEPTH_COMPONENT24:T===ci?V=s.DEPTH_COMPONENT32F:T===Kr&&(V=s.DEPTH_COMPONENT16),V}function _(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==En&&I.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),x.register(I,T,T)}function w(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function A(I){F(I.target)}function D(I){P(I.target)}function F(I){I.removeEventListener("dispose",A),w(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",D),w(I),X(I)}function B(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):F(T))}p.clear(),u.clear()}function z(I){let T=n.get(I);if(T.__webglInit===void 0)return;let V=I.source,st=f.get(V);if(st){let Q=st[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(I),Object.keys(st).length===0&&f.delete(V)}n.remove(I)}function H(I){let T=n.get(I);s.deleteTexture(T.__webglTexture);let V=I.source,st=f.get(V);delete st[T.__cacheKey],a.memory.textures--}function X(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&F(V),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let mt=0;mt<T.__webglFramebuffer[Q].length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[Q][mt]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=I.textures;for(let Q=0,mt=st.length;Q<mt;Q++){let ot=n.get(st[Q]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(st[Q])}n.remove(I)}let G=0;function Y(){G=0}function Z(){return G}function Ct(I){G=I}function zt(){let I=G;return I>=i.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,I}function nt(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function xt(I,T){let V=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let st=I.image;if(st===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function Ut(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Rt(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function kt(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Rt(V,I,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function Mt(I,T){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Bt(V,I,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let Ht={[Ts]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[Tl]:s.MIRRORED_REPEAT},Ee={[En]:s.NEAREST,[zf]:s.NEAREST_MIPMAP_NEAREST,[go]:s.NEAREST_MIPMAP_LINEAR,[Rn]:s.LINEAR,[tc]:s.LINEAR_MIPMAP_NEAREST,[os]:s.LINEAR_MIPMAP_LINEAR},Xt={[Vf]:s.NEVER,[Cu]:s.ALWAYS,[Wf]:s.LESS,[Au]:s.LEQUAL,[Xf]:s.EQUAL,[Ru]:s.GEQUAL,[qf]:s.GREATER,[Yf]:s.NOTEQUAL};function ne(I,T){if(T.type===ci&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===tc||T.magFilter===go||T.magFilter===os||T.minFilter===Rn||T.minFilter===tc||T.minFilter===go||T.minFilter===os)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ht[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ht[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ht[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ee[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ee[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==go&&T.minFilter!==os||T.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A),R(T));let st=T.source,Q=f.get(st);Q===void 0&&(Q={},f.set(st,Q));let mt=nt(T);if(mt!==I.__cacheKey){Q[mt]===void 0&&(Q[mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[mt].usedTimes++;let ot=Q[I.__cacheKey];ot!==void 0&&(Q[I.__cacheKey].usedTimes--,ot.usedTimes===0&&H(T)),I.__cacheKey=mt,I.__webglTexture=Q[mt].texture}return V}function ft(I,T,V){return Math.floor(Math.floor(I/V)/T)}function Tt(I,T,V,st){let mt=I.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,st,T.data);else{mt.sort((k,dt)=>k.start-dt.start);let ot=0;for(let k=1;k<mt.length;k++){let dt=mt[ot],lt=mt[k],Pt=dt.start+dt.count,bt=ft(lt.start,T.width,4),At=ft(dt.start,T.width,4);lt.start<=Pt+1&&bt===At&&ft(lt.start+lt.count-1,T.width,4)===bt?dt.count=Math.max(dt.count,lt.start+lt.count-dt.start):(++ot,mt[ot]=lt)}mt.length=ot+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let k=0,dt=mt.length;k<dt;k++){let lt=mt[k],Pt=Math.floor(lt.start/4),bt=Math.ceil(lt.count/4),At=Pt%T.width,Zt=Math.floor(Pt/T.width),me=bt,St=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(s.TEXTURE_2D,0,At,Zt,me,St,V,st,T.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function Rt(I,T,V){let st=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=s.TEXTURE_3D);let Q=ce(I,T),mt=T.source;e.bindTexture(st,I.__webglTexture,s.TEXTURE0+V);let ot=n.get(mt);if(mt.version!==ot.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let St=ve.getPrimaries(ve.workingColorSpace),Kt=T.colorSpace===Si?null:ve.getPrimaries(T.colorSpace),ue=T.colorSpace===Si||St===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let it=v(T.image,!1,i.maxTextureSize);it=at(T,it);let vt=r.convert(T.format,T.colorSpace),k=r.convert(T.type),dt=S(T.internalFormat,vt,k,T.normalized,T.colorSpace,T.isVideoTexture);ne(st,T);let lt,Pt=T.mipmaps,bt=T.isVideoTexture!==!0,At=ot.__version===void 0||Q===!0,Zt=mt.dataReady,me=_(T,it);if(T.isDepthTexture)dt=y(T.format===ls,T.type),At&&(bt?e.texStorage2D(s.TEXTURE_2D,1,dt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,dt,it.width,it.height,0,vt,k,null));else if(T.isDataTexture)if(Pt.length>0){bt&&At&&e.texStorage2D(s.TEXTURE_2D,me,dt,Pt[0].width,Pt[0].height);for(let St=0,Kt=Pt.length;St<Kt;St++)lt=Pt[St],bt?Zt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,lt.width,lt.height,vt,k,lt.data):e.texImage2D(s.TEXTURE_2D,St,dt,lt.width,lt.height,0,vt,k,lt.data);T.generateMipmaps=!1}else bt?(At&&e.texStorage2D(s.TEXTURE_2D,me,dt,it.width,it.height),Zt&&Tt(T,it,vt,k)):e.texImage2D(s.TEXTURE_2D,0,dt,it.width,it.height,0,vt,k,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){bt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,me,dt,Pt[0].width,Pt[0].height,it.depth);for(let St=0,Kt=Pt.length;St<Kt;St++)if(lt=Pt[St],T.format!==bi)if(vt!==null)if(bt){if(Zt)if(T.layerUpdates.size>0){let ue=ku(lt.width,lt.height,T.format,T.type);for(let Ft of T.layerUpdates){let Be=lt.data.subarray(Ft*ue/lt.data.BYTES_PER_ELEMENT,(Ft+1)*ue/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,Ft,lt.width,lt.height,1,vt,Be)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,lt.width,lt.height,it.depth,vt,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,St,dt,lt.width,lt.height,it.depth,0,lt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,lt.width,lt.height,it.depth,vt,k,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,St,dt,lt.width,lt.height,it.depth,0,vt,k,lt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{bt&&At&&e.texStorage2D(s.TEXTURE_2D,me,dt,Pt[0].width,Pt[0].height);for(let St=0,Kt=Pt.length;St<Kt;St++)lt=Pt[St],T.format!==bi?vt!==null?bt?Zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,St,0,0,lt.width,lt.height,vt,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,St,dt,lt.width,lt.height,0,lt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Zt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,lt.width,lt.height,vt,k,lt.data):e.texImage2D(s.TEXTURE_2D,St,dt,lt.width,lt.height,0,vt,k,lt.data)}else if(T.isDataArrayTexture)if(bt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,me,dt,it.width,it.height,it.depth),Zt)if(T.layerUpdates.size>0){let St=ku(it.width,it.height,T.format,T.type);for(let Kt of T.layerUpdates){let ue=it.data.subarray(Kt*St/it.data.BYTES_PER_ELEMENT,(Kt+1)*St/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,it.width,it.height,1,vt,k,ue)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,k,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,dt,it.width,it.height,it.depth,0,vt,k,it.data);else if(T.isData3DTexture)bt?(At&&e.texStorage3D(s.TEXTURE_3D,me,dt,it.width,it.height,it.depth),Zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,k,it.data)):e.texImage3D(s.TEXTURE_3D,0,dt,it.width,it.height,it.depth,0,vt,k,it.data);else if(T.isFramebufferTexture){if(At)if(bt)e.texStorage2D(s.TEXTURE_2D,me,dt,it.width,it.height);else{let St=it.width,Kt=it.height;for(let ue=0;ue<me;ue++)e.texImage2D(s.TEXTURE_2D,ue,dt,St,Kt,0,vt,k,null),St>>=1,Kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let St=s.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),it.parentNode!==St){St.appendChild(it),u.add(T),St.onpaint=Kt=>{let ue=Kt.changedElements;for(let Ft of u)ue.includes(Ft.image)&&(Ft.needsUpdate=!0)},St.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{let ue=s.RGBA,Ft=s.RGBA,Be=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ue,Ft,Be,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(bt&&At){let St=pt(Pt[0]);e.texStorage2D(s.TEXTURE_2D,me,dt,St.width,St.height)}for(let St=0,Kt=Pt.length;St<Kt;St++)lt=Pt[St],bt?Zt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,vt,k,lt):e.texImage2D(s.TEXTURE_2D,St,dt,vt,k,lt);T.generateMipmaps=!1}else if(bt){if(At){let St=pt(it);e.texStorage2D(s.TEXTURE_2D,me,dt,St.width,St.height)}Zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,k,it)}else e.texImage2D(s.TEXTURE_2D,0,dt,vt,k,it);b(T)&&T.mipmapsAutoUpdate===!0&&M(st),ot.__version=mt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Bt(I,T,V){if(T.image.length!==6)return;let st=ce(I,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);let mt=n.get(Q);if(Q.version!==mt.__version||st===!0){e.activeTexture(s.TEXTURE0+V);let ot=ve.getPrimaries(ve.workingColorSpace),K=T.colorSpace===Si?null:ve.getPrimaries(T.colorSpace),it=T.colorSpace===Si||ot===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let Ft=0;Ft<6;Ft++)!vt&&!k?dt[Ft]=v(T.image[Ft],!0,i.maxCubemapSize):dt[Ft]=k?T.image[Ft].image:T.image[Ft],dt[Ft]=at(T,dt[Ft]);let lt=dt[0],Pt=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),At=S(T.internalFormat,Pt,bt,T.normalized,T.colorSpace),Zt=T.isVideoTexture!==!0,me=mt.__version===void 0||st===!0,St=Q.dataReady,Kt=_(T,lt);ne(s.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(At=y(T.format===ls,T.type),me)if(Zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,lt.width,lt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,lt.width,lt.height,0,Pt,bt,null)}else if(vt){Zt&&me&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,At,lt.width,lt.height);for(let Ft=0;Ft<6;Ft++){ue=dt[Ft].mipmaps;for(let Be=0;Be<ue.length;Be++){let Mn=ue[Be];T.format!==bi?Pt!==null?Zt?St&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be,0,0,Mn.width,Mn.height,Pt,Mn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be,At,Mn.width,Mn.height,0,Mn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be,0,0,Mn.width,Mn.height,Pt,bt,Mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be,At,Mn.width,Mn.height,0,Pt,bt,Mn.data)}}}else{if(ue=T.mipmaps,Zt&&me){ue.length>0&&Kt++;let Ft=pt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,At,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(k){Zt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,dt[Ft].width,dt[Ft].height,Pt,bt,dt[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,dt[Ft].width,dt[Ft].height,0,Pt,bt,dt[Ft].data);for(let Be=0;Be<ue.length;Be++){let ys=ue[Be].image[Ft].image;Zt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be+1,0,0,ys.width,ys.height,Pt,bt,ys.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be+1,At,ys.width,ys.height,0,Pt,bt,ys.data)}}else{Zt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Pt,bt,dt[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,Pt,bt,dt[Ft]);for(let Be=0;Be<ue.length;Be++){let Mn=ue[Be];Zt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be+1,0,0,Pt,bt,Mn.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Be+1,At,Pt,bt,Mn.image[Ft])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),mt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Lt(I,T,V,st,Q,mt){let ot=r.convert(V.format,V.colorSpace),K=r.convert(V.type),it=S(V.internalFormat,ot,K,V.normalized,V.colorSpace),vt=n.get(T),k=n.get(V);if(k.__renderTarget=T,!vt.__hasExternalTextures){let dt=Math.max(1,T.width>>mt),lt=Math.max(1,T.height>>mt);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,mt,it,dt,lt,T.depth,0,ot,K,null):e.texImage2D(Q,mt,it,dt,lt,0,ot,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),J(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Q,k.__webglTexture,0,_t(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,Q,k.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(I,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let st=T.depthTexture,Q=st&&st.isDepthTexture?st.type:null,mt=y(T.stencilBuffer,Q),ot=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;J(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(T),mt,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(T),mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,I)}else{let st=T.textures;for(let Q=0;Q<st.length;Q++){let mt=st[Q],ot=r.convert(mt.format,mt.colorSpace),K=r.convert(mt.type),it=S(mt.internalFormat,ot,K,mt.normalized,mt.colorSpace);J(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t(T),it,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t(T),it,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,it,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function N(I,T,V){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let mt=st?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),st?Mt(T.depthTexture,0):xt(T.depthTexture,0);let ot=Q.__webglTexture,K=_t(T),it=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,vt=T.depthTexture.format===ls?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===is)J(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,it,ot,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,vt,it,ot,0);else if(T.depthTexture.format===ls)J(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,it,ot,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,vt,it,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(I){let T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=st}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)N(T.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?N(T.__webglFramebuffer[0],I,0):N(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=s.createRenderbuffer(),Qt(T.__webglDepthbuffer[st],I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Qt(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function q(I,T,V){let st=n.get(I);T!==void 0&&Lt(st.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&U(I)}function $(I){let T=I.texture,V=n.get(I),st=n.get(T);I.addEventListener("dispose",D),R(I);let Q=I.textures,mt=I.isWebGLCubeRenderTarget===!0,ot=Q.length>1;if(ot||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=T.version,a.memory.textures++),mt){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let it=0;it<T.mipmaps.length;it++)V.__webglFramebuffer[K][it]=s.createFramebuffer()}else V.__webglFramebuffer[K]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[K]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ot)for(let K=0,it=Q.length;K<it;K++){let vt=n.get(Q[K]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&J(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let it=Q[K];V.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let vt=r.convert(it.format,it.colorSpace),k=r.convert(it.type),dt=S(it.internalFormat,vt,k,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),lt=_t(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,dt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,V.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Qt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ne(s.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)Lt(V.__webglFramebuffer[K][it],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,it);else Lt(V.__webglFramebuffer[K],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let K=0,it=Q.length;K<it;K++){let vt=Q[K],k=n.get(vt),dt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,k.__webglTexture),ne(dt,vt),Lt(V.__webglFramebuffer,I,vt,s.COLOR_ATTACHMENT0+K,dt,0),b(vt)&&M(dt)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ne(K,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)Lt(V.__webglFramebuffer[it],I,T,s.COLOR_ATTACHMENT0,K,it);else Lt(V.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,K,0);b(T)?M(K):T.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&U(I)}function L(I){let T=I.textures;for(let V=0,st=T.length;V<st;V++){let Q=T[V];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let mt=E(I),ot=n.get(Q).__webglTexture;e.bindTexture(mt,ot),M(mt),e.unbindTexture()}}}let ht=[];function et(I){if(I.samples>0){if(J(I)===!1){let T=I.textures,V=I.width,st=I.height,Q=s.COLOR_BUFFER_BIT,mt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=n.get(I),K=T.length>1;if(K)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[vt]);let k=n.get(T[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0)}s.blitFramebuffer(0,0,V,st,0,0,V,st,Q,s.NEAREST),l===!0&&(ht.length=0,ht.push(s.COLOR_ATTACHMENT0+vt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ht.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[vt]);let k=n.get(T[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,k,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function _t(I){return Math.min(i.maxSamples,I.samples)}function J(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function at(I,T){let V=I.colorSpace,st=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Pa&&V!==Si&&(ve.getTransfer(V)===De?(st!==bi||Q!==qn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",V)),T}function pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=Ct,this.setTexture2D=xt,this.setTexture2DArray=Ut,this.setTexture3D=kt,this.setTextureCube=Mt,this.rebindTextures=q,this.setupRenderTarget=$,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=J,this.dispose=B}function Ky(s,t){function e(n,i=Si){let r,a=ve.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===nc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return s.BYTE;if(n===bu)return s.SHORT;if(n===Kr)return s.UNSIGNED_SHORT;if(n===ec)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===ci)return s.FLOAT;if(n===mn)return s.HALF_FLOAT;if(n===wu)return s.ALPHA;if(n===Tu)return s.RGB;if(n===bi)return s.RGBA;if(n===is)return s.DEPTH_COMPONENT;if(n===ls)return s.DEPTH_STENCIL;if(n===sc)return s.RED;if(n===rc)return s.RED_INTEGER;if(n===Us)return s.RG;if(n===ac)return s.RG_INTEGER;if(n===oc)return s.RGBA_INTEGER;if(n===xo||n===vo||n===yo||n===_o)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===Mo||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===bo||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Li{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new td,g={},v=e.getContextAttributes(),b=null,M=null,E=[],S=[],y=new ct,_=null,R=null,w=new On;w.viewport=new je;let A=new On;A.viewport=new je;let D=[w,A],F=new Jl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let xt=E[nt];return xt===void 0&&(xt=new zr,E[nt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(nt){let xt=E[nt];return xt===void 0&&(xt=new zr,E[nt]=xt),xt.getGripSpace()},this.getHand=function(nt){let xt=E[nt];return xt===void 0&&(xt=new zr,E[nt]=xt),xt.getHandSpace()};function z(nt){let xt=S.indexOf(nt.inputSource);if(xt===-1)return;let Ut=E[xt];Ut!==void 0&&(Ut.update(nt.inputSource,nt.frame,c||a),Ut.dispatchEvent({type:nt.type,data:nt.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let nt=0;nt<E.length;nt++){let xt=S[nt];xt!==null&&(S[nt]=null,E[nt].disconnect(xt))}P=null,B=null,m.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(b),f=null,d=null,u=null,i=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(y.width,y.height,!1),R!==null){let nt=R.camera;nt.fov=R.fov,nt.zoom=R.zoom,nt.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,kt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=v.stencil?ls:is,kt=v.stencil?sr:Mi);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new an(d.textureWidth,d.textureHeight,{format:bi,type:qn,depthTexture:new rs(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Ut),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new an(f.framebufferWidth,f.framebufferHeight,{format:bi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(nt){for(let xt=0;xt<nt.removed.length;xt++){let Ut=nt.removed[xt],kt=S.indexOf(Ut);kt>=0&&(S[kt]=null,E[kt].disconnect(Ut))}for(let xt=0;xt<nt.added.length;xt++){let Ut=nt.added[xt],kt=S.indexOf(Ut);if(kt===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=S.length){S.push(Ut),kt=Ht;break}else if(S[Ht]===null){S[Ht]=Ut,kt=Ht;break}if(kt===-1)break}let Mt=E[kt];Mt&&Mt.connect(Ut)}}function G(nt,xt){xt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(xt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let xt=nt.near,Ut=nt.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Ut=m.depthFar)),F.near=A.near=w.near=xt,F.far=A.far=w.far=Ut,(P!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,B=F.far),F.layers.mask=nt.layers.mask|6,w.layers.mask=F.layers.mask&-5,A.layers.mask=F.layers.mask&-3;let kt=nt.parent,Mt=F.cameras;G(F,kt);for(let Ht=0;Ht<Mt.length;Ht++)G(Mt[Ht],kt);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&nt.isPerspectiveCamera&&(R={camera:nt,fov:nt.fov,zoom:nt.zoom}),Y(nt,F,kt)};function Y(nt,xt,Ut){Ut===null?nt.matrix.copy(xt.matrixWorld):(nt.matrix.copy(Ut.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(xt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(xt.projectionMatrix),nt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Or*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(nt){return g[nt]};let Z=null;function Ct(nt,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let Ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let kt=!1;Ut.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let Xt=0;Xt<Ut.length;Xt++){let ne=Ut[Xt],ce=null;if(f!==null)ce=f.getViewport(ne);else{let Tt=u.getViewSubImage(d,ne);ce=Tt.viewport,Xt===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let ft=D[Xt];ft===void 0&&(ft=new On,ft.layers.enable(Xt),ft.viewport=new je,D[Xt]=ft),ft.matrix.fromArray(ne.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ne.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ce.x,ce.y,ce.width,ce.height),Xt===0&&(F.matrix.copy(ft.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(ft)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Xt=u.getDepthInformation(Ut[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,i.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Xt=0;Xt<Ut.length;Xt++){let ne=Ut[Xt].camera;if(ne){let ce=g[ne];ce||(ce=new Va,g[ne]=ce);let ft=u.getCameraImage(ne);ce.sourceTexture=ft}}}}for(let Ut=0;Ut<E.length;Ut++){let kt=S[Ut],Mt=E[Ut];kt!==null&&Mt!==void 0&&Mt.update(kt,xt,c||a)}Z&&Z(nt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let zt=new Ap;zt.setAnimationLoop(Ct),this.setAnimationLoop=function(nt){Z=nt},this.dispose=function(){}}},t_=new Me,Op=new ae;Op.set(-1,0,0,0,1,0,0,0,1);function e_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ou(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Op),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function n_(s,t,e,n){let i={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,b){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=s.createBuffer(),M=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],M=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,y=M.length;S<y;S++){let _=M[S];if(Array.isArray(_))for(let R=0,w=_.length;R<w;R++)h(_[R],S,R,E);else h(_,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,M,E){if(d(v,b,M,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let _=0;for(let R=0;R<y.length;R++){let w=y[R],A=x(w,!0);u(w,v.__data,_),_+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function d(v,b,M,E){let S=v.value,y=b+"_"+M;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let _=E[y],R=!1;for(let w=0;w<S.length;w++)f(S[w],_,w)===!0&&(R=!0);return R}return f(S,E,y)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let E=b[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let b=v.uniforms,M=0,E=16;for(let y=0,_=b.length;y<_;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let w=0,A=R.length;w<A;w++){let D=R[w],F=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(b[y])||Array.isArray(D.value),B=M;for(let H=0,X=F.length;H<X;H++){let G=F[H],Y=x(G,P),Z=M%E,Ct=Z%Y.boundary,zt=Z+Ct;M+=Ct,zt!==0&&E-zt<Y.storage&&(M+=E-zt),H===0&&(B=M),M+=Y.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function x(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):te("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function s_(){return ki===null&&(ki=new $s(i_,16,16,Us,mn),ki.name="DFG_LUT",ki.minFilter=Rn,ki.magFilter=Rn,ki.wrapS=Ci,ki.wrapT=Ci,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Gc=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([oc,ac,rc]),g=new Set([qn,Mi,Kr,sr,nc,ic]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,S=null,y=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,D=null,F=null,P=null,B=null;this._outputColorSpace=rn;let z=0,H=0,X=null,G=-1,Y=null,Z=new je,Ct=new je,zt=null,nt=new yt(0),xt=0,Ut=e.width,kt=e.height,Mt=1,Ht=null,Ee=null,Xt=new je(0,0,Ut,kt),ne=new je(0,0,Ut,kt),ce=!1,ft=new As,Tt=new Ll,Rt=!1,Bt=!1,Lt=new Me,Qt=new O,N=new je,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function $(){return X===null?Mt:1}let L=n;function ht(C,W){return e.getContext(C,W)}let et,_t,J,wt,at,pt,I,T,V,st,Q,mt,ot,K,it,vt,k,dt,lt,Pt,bt,At,Zt;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),L===null){let W="webgl2";if(L=ht(W,C),L===null)throw ht(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(C){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ie("WebGLRenderer: "+C.message),C}function me(){et=new m1(L),et.init(),bt=new Ky(L,et),_t=new s1(L,et,t,bt),J=new $y(L,et),_t.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),F=L.createFramebuffer(),P=L.createFramebuffer(),B=L.createFramebuffer(),wt=new v1(L),at=new Uy,pt=new Jy(L,et,J,at,_t,bt,wt),I=new p1(w),T=new _g(L),At=new n1(L,T),V=new g1(L,T,wt,At),st=new _1(L,V,T,At,wt),dt=new y1(L,_t,pt),it=new r1(at),Q=new Ny(w,I,et,_t,At,it),mt=new e_(w,at),ot=new Oy,K=new Vy(et),k=new e1(w,I,J,st,p,l),vt=new Zy(w,st,_t),Zt=new n_(L,wt,_t,J),lt=new i1(L,et,wt),Pt=new x1(L,et,wt),wt.programs=Q.programs,w.capabilities=_t,w.extensions=et,w.properties=at,w.renderLists=ot,w.shadowMap=vt,w.state=J,w.info=wt}x!==qn&&(R=new b1(x,e.width,e.height,o,i,r));let St=new ed(w,L);this.xr=St,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(C){C!==void 0&&(Mt=C,this.setSize(Ut,kt,!1))},this.getSize=function(C){return C.set(Ut,kt)},this.setSize=function(C,W,rt=!0){if(St.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=C,kt=W,e.width=Math.floor(C*Mt),e.height=Math.floor(W*Mt),rt===!0&&(e.style.width=C+"px",e.style.height=W+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Ut*Mt,kt*Mt).floor()},this.setDrawingBufferSize=function(C,W,rt){Ut=C,kt=W,Mt=rt,e.width=Math.floor(C*rt),e.height=Math.floor(W*rt),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(x===qn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Z)},this.getViewport=function(C){return C.copy(Xt)},this.setViewport=function(C,W,rt,j){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,W,rt,j),J.viewport(Z.copy(Xt).multiplyScalar($()).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,W,rt,j){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,W,rt,j),J.scissor(Ct.copy(ne).multiplyScalar($()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){J.setScissorTest(ce=C)},this.setOpaqueSort=function(C){Ht=C},this.setTransparentSort=function(C){Ee=C},this.getClearColor=function(C){return C.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,rt=!0){let j=0;if(C){let tt=!1;if(X!==null){let Dt=X.texture.format;tt=m.has(Dt)}if(tt){let Dt=X.texture.type,Gt=g.has(Dt),It=k.getClearColor(),Ot=k.getClearAlpha(),Yt=It.r,le=It.g,we=It.b;Gt?(v[0]=Yt,v[1]=le,v[2]=we,v[3]=Ot,L.clearBufferuiv(L.COLOR,0,v)):(b[0]=Yt,b[1]=le,b[2]=we,b[3]=Ot,L.clearBufferiv(L.COLOR,0,b))}else j|=L.COLOR_BUFFER_BIT}W&&(j|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),k.dispose(),ot.dispose(),K.dispose(),pt.dispose(),at.dispose(),I.dispose(),st.dispose(),V.dispose(),At.dispose(),Zt.dispose(),Q.dispose(),St.dispose(),St.removeEventListener("sessionstart",bd),St.removeEventListener("sessionend",Sd),Gs.stop()};function Kt(C){C.preventDefault(),Da("WebGLRenderer: Context Lost."),A=!0}function ue(){Da("WebGLRenderer: Context Restored."),A=!1;let C=wt.autoReset,W=vt.enabled,rt=vt.autoUpdate,j=vt.needsUpdate,tt=vt.type;me(),wt.autoReset=C,vt.enabled=W,vt.autoUpdate=rt,vt.needsUpdate=j,vt.type=tt}function Ft(C){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Be(C){let W=C.target;W.removeEventListener("dispose",Be),Mn(W)}function Mn(C){ys(C),at.remove(C)}function ys(C){let W=at.get(C).programs;W!==void 0&&(W.forEach(function(rt){Q.releaseProgram(rt)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,rt,j,tt,Dt){W===null&&(W=U);let Gt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,It=H0(C,W,rt,j,tt);J.setMaterial(j,Gt);let Ot=rt.index,Yt=1;if(j.wireframe===!0){if(Ot=V.getWireframeAttribute(rt),Ot===void 0)return;Yt=2}let le=rt.drawRange,we=rt.attributes.position,Vt=le.start*Yt,Te=(le.start+le.count)*Yt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*Yt),Te=Math.min(Te,(Dt.start+Dt.count)*Yt)),Ot!==null?(Vt=Math.max(Vt,0),Te=Math.min(Te,Ot.count)):we!=null&&(Vt=Math.max(Vt,0),Te=Math.min(Te,we.count));let cn=Te-Vt;if(cn<0||cn===1/0)return;At.setup(tt,j,It,rt,Ot);let Ye,He=lt;if(Ot!==null&&(Ye=T.get(Ot),He=Pt,He.setIndex(Ye)),tt.isMesh)j.wireframe===!0?(J.setLineWidth(j.wireframeLinewidth*$()),He.setMode(L.LINES)):He.setMode(L.TRIANGLES);else if(tt.isLine){let Dn=j.linewidth;Dn===void 0&&(Dn=1),J.setLineWidth(Dn*$()),tt.isLineSegments?He.setMode(L.LINES):tt.isLineLoop?He.setMode(L.LINE_LOOP):He.setMode(L.LINE_STRIP)}else tt.isPoints?He.setMode(L.POINTS):tt.isSprite&&He.setMode(L.TRIANGLES);if(tt.isBatchedMesh)if(et.get("WEBGL_multi_draw"))He.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Dn=tt._multiDrawStarts,Wt=tt._multiDrawCounts,kn=tt._multiDrawCount,Ue=Ot?T.get(Ot).bytesPerElement:1,Vs=at.get(j).currentProgram.getUniforms();for(let Nn=0;Nn<kn;Nn++)Vs.setValue(L,"_gl_DrawID",Nn),He.render(Dn[Nn]/Ue,Wt[Nn])}else if(tt.isInstancedMesh)He.renderInstances(Vt,cn,tt.count);else if(rt.isInstancedBufferGeometry){let Dn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Wt=Math.min(rt.instanceCount,Dn);He.renderInstances(Vt,cn,Wt)}else He.render(Vt,cn)};function Md(C,W,rt,j){D!==null&&C.isNodeMaterial&&D.setObject(j,C),Rt===!0&&it.setState(C,rt,!1),C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,fa(C,W,j),C.side=Ds,C.needsUpdate=!0,fa(C,W,j),C.side=Oe):fa(C,W,j)}this.compile=function(C,W,rt=null){rt===null&&(rt=C),D!==null&&D.renderStart(C,W,rt),S=K.get(rt),S.init(W),_.push(S),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),C!==rt&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Bt=this.localClippingEnabled,Rt=it.init(this.clippingPlanes,Bt),Rt===!0&&it.setGlobalState(this.clippingPlanes,W),D!==null&&vt.render(S.state.shadowsArray,rt,W);let j=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Dt=tt.material;if(Dt)if(Array.isArray(Dt))for(let Gt=0;Gt<Dt.length;Gt++){let It=Dt[Gt];Md(It,rt,W,tt),j.add(It)}else Md(Dt,rt,W,tt),j.add(Dt)}),S=_.pop(),D!==null&&D.renderEnd(),j},this.compileAsync=function(C,W,rt=null){let j=this.compile(C,W,rt);return new Promise(tt=>{function Dt(){if(j.forEach(function(Gt){let Ot=at.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(Gt)}),j.size===0){tt(C);return}setTimeout(Dt,10)}et.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ph=null;function z0(C){Ph&&Ph(C)}function bd(){Gs.stop()}function Sd(){Gs.start()}let Gs=new Ap;Gs.setAnimationLoop(z0),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(C){Ph=C,St.setAnimationLoop(C),C===null?Gs.stop():Gs.start()},St.addEventListener("sessionstart",bd),St.addEventListener("sessionend",Sd),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(C,W);let rt=St.enabled===!0&&St.isPresenting===!0,j=R!==null&&(X===null||rt)&&R.begin(w,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(W),W=St.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,W,X),S=K.get(C,_.length),S.init(W),S.state.textureUnits=pt.getTextureUnits(),_.push(S),Lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Tt.setFromArrayCamera(W):ft.setFromProjectionMatrix(Lt,li,W.reversedDepth),Bt=this.localClippingEnabled,Rt=it.init(this.clippingPlanes,Bt),E=ot.get(C,y.length),E.init(),y.push(E),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Gt=w.xr.getDepthSensingMesh();Gt!==null&&Lh(Gt,W,-1/0,w.sortObjects)}Lh(C,W,0,w.sortObjects),E.finish(),D!==null&&D.updateLights(S.state.lightsArray),w.sortObjects===!0&&E.sort(Ht,Ee),q=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,q&&k.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&it.beginShadows();let tt=S.state.shadowsArray;if(vt.render(tt,C,W),Rt===!0&&it.endShadows(),(j&&R.hasRenderPass())===!1){let Gt=E.opaque,It=E.transmissive;if(S.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(It.length>0)for(let Yt=0,le=Ot.length;Yt<le;Yt++){let we=Ot[Yt];wd(Gt,It,C,we)}q&&k.render(C);for(let Yt=0,le=Ot.length;Yt<le;Yt++){let we=Ot[Yt];Ed(E,C,we,we.viewport)}}else It.length>0&&wd(Gt,It,C,W),q&&k.render(C),Ed(E,C,W)}X!==null&&H===0&&(pt.updateMultisampleRenderTarget(X),pt.updateRenderTargetMipmap(X)),j&&R.end(w),C.isScene===!0&&C.onAfterRender(w,C,W),At.resetDefaultState(),G=-1,Y=null,_.pop(),_.length>0?(S=_[_.length-1],pt.setTextureUnits(S.state.textureUnits),Rt===!0&&it.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,D!==null&&D.renderEnd()};function Lh(C,W,rt,j){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Gt=W.isArrayCamera?Tt:ft;if(!C.frustumCulled||C.intersectsFrustum(Gt)){j&&N.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);let It=st.update(C),Ot=C.material;Ot.visible&&E.push(C,It,Ot,rt,N.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let Gt=W.isArrayCamera?Tt:ft;if(!C.frustumCulled||C.intersectsFrustum(Gt)){let It=st.update(C),Ot=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),N.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),N.copy(It.boundingSphere.center)),N.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(Ot)){let Yt=It.groups;for(let le=0,we=Yt.length;le<we;le++){let Vt=Yt[le],Te=Ot[Vt.materialIndex];Te&&Te.visible&&E.push(C,It,Te,rt,N.z,Vt,W)}}else Ot.visible&&E.push(C,It,Ot,rt,N.z,null,W)}}}let Dt=C.children;for(let Gt=0,It=Dt.length;Gt<It;Gt++)Lh(Dt[Gt],W,rt,j)}function Ed(C,W,rt,j){let{opaque:tt,transmissive:Dt,transparent:Gt}=C;S.setupLightsView(rt),Rt===!0&&it.setGlobalState(w.clippingPlanes,rt),j&&J.viewport(Z.copy(j)),tt.length>0&&Ho(tt,W,rt),Dt.length>0&&Ho(Dt,W,rt),Gt.length>0&&Ho(Gt,W,rt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function wd(C,W,rt,j){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Vt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new an(1,1,{generateMipmaps:!0,type:Vt?mn:qn,minFilter:os,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[j.id],Gt=j.viewport||Z;Dt.setSize(Gt.z*w.transmissionResolutionScale,Gt.w*w.transmissionResolutionScale);let It=w.getRenderTarget(),Ot=w.getActiveCubeFace(),Yt=w.getActiveMipmapLevel();w.setRenderTarget(Dt),w.getClearColor(nt),xt=w.getClearAlpha(),xt<1&&w.setClearColor(16777215,.5),w.clear(),q&&k.render(rt);let le=w.toneMapping;w.toneMapping=zi;let we=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Rt===!0&&it.setGlobalState(w.clippingPlanes,j),Ho(C,rt,j),pt.updateMultisampleRenderTarget(Dt),pt.updateRenderTargetMipmap(Dt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Te=0,cn=W.length;Te<cn;Te++){let Ye=W[Te],{object:He,geometry:Dn,material:Wt,group:kn}=Ye;if(Wt.side===Oe&&He.layers.test(j.layers)){let Ue=Wt.side;Wt.side=on,Wt.needsUpdate=!0,Td(He,rt,j,Dn,Wt,kn),Wt.side=Ue,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(pt.updateMultisampleRenderTarget(Dt),pt.updateRenderTargetMipmap(Dt))}w.setRenderTarget(It,Ot,Yt),w.setClearColor(nt,xt),we!==void 0&&(j.viewport=we),w.toneMapping=le}function Ho(C,W,rt){let j=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,Dt=C.length;tt<Dt;tt++){let Gt=C[tt],{object:It,geometry:Ot,group:Yt}=Gt,le=Gt.material;le.allowOverride===!0&&j!==null&&(le=j),It.layers.test(rt.layers)&&Td(It,W,rt,Ot,le,Yt)}}function Td(C,W,rt,j,tt,Dt){D!==null&&tt.isNodeMaterial&&D.setObject(C,tt),C.onBeforeRender(w,W,rt,j,tt,Dt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(w,W,rt,j,C,Dt),tt.transparent===!0&&tt.side===Oe&&tt.forceSinglePass===!1?(tt.side=on,tt.needsUpdate=!0,w.renderBufferDirect(rt,W,j,tt,C,Dt),tt.side=Ds,tt.needsUpdate=!0,w.renderBufferDirect(rt,W,j,tt,C,Dt),tt.side=Oe):w.renderBufferDirect(rt,W,j,tt,C,Dt),C.onAfterRender(w,W,rt,j,tt,Dt)}function Ad(C){let W=0;for(let rt of C)rt.texture!==null&&W++;return W}function fa(C,W,rt){W.isScene!==!0&&(W=U);let j=at.get(C),tt=S.state.lights,Dt=S.state.shadowsArray,Gt=tt.state.version,It=Q.getParameters(C,tt.state,Dt,W,rt,S.state.lightProbeGridArray),Ot=Q.getProgramCacheKey(It),Yt=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let le=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=I.get(C.envMap||j.environment,le),j.envMapRotation=j.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",Be),Yt=new Map,j.programs=Yt,j.programVariants=new Map);let we=Yt.get(Ot);if(we!==void 0){if(j.currentProgram===we&&j.lightsStateVersion===Gt)return Cd(C,It),we}else It.uniforms=Q.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,rt,It),C.onBeforeCompile(It,w),we=Q.acquireProgram(It,Ot),Yt.set(Ot,we),j.uniforms=It.uniforms;let Vt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=it.uniform),Cd(C,It),j.needsLights=V0(C),j.lightsStateVersion=Gt,j.needsLights&&(Vt.ambientLightColor.value=tt.state.ambient,Vt.lightProbe.value=tt.state.probe,Vt.sunLights.value=tt.state.sun,Vt.sunLightShadows.value=tt.state.sunShadow,Vt.directionalLights.value=tt.state.directional,Vt.directionalLightShadows.value=tt.state.directionalShadow,Vt.spotLights.value=tt.state.spot,Vt.spotLightShadows.value=tt.state.spotShadow,Vt.rectAreaLights.value=tt.state.rectArea,Vt.ltc_1.value=tt.state.rectAreaLTC1,Vt.ltc_2.value=tt.state.rectAreaLTC2,Vt.pointLights.value=tt.state.point,Vt.pointLightShadows.value=tt.state.pointShadow,Vt.hemisphereLights.value=tt.state.hemi,Vt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Vt.sunShadowCascade.value=tt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=tt.state.spotLightMatrix,Vt.spotLightMap.value=tt.state.spotLightMap,Vt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Ad(S.state.lightProbeGridArray),j.currentProgram=we,j.uniformsList=null,we}function k0(C,W,rt,j,tt){let Dt=at.get(C),Gt=Dt.currentProgram.id+","+j+","+tt,It=Dt.programVariants.get(Gt);return It===void 0?(It=fa(C,W,rt),Dt.programVariants.set(Gt,It)):(Dt.currentProgram=It,Dt.uniformsList=null,Dt.outputColorSpace=j,Dt.toneMapping=tt),It}function Rd(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Qr.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Cd(C,W){let rt=at.get(C);rt.outputColorSpace=W.outputColorSpace,rt.batching=W.batching,rt.batchingColor=W.batchingColor,rt.instancing=W.instancing,rt.instancingColor=W.instancingColor,rt.instancingMorph=W.instancingMorph,rt.skinning=W.skinning,rt.morphTargets=W.morphTargets,rt.morphNormals=W.morphNormals,rt.morphColors=W.morphColors,rt.morphTargetsCount=W.morphTargetsCount,rt.numClippingPlanes=W.numClippingPlanes,rt.numIntersection=W.numClipIntersection,rt.vertexAlphas=W.vertexAlphas,rt.vertexTangents=W.vertexTangents,rt.toneMapping=W.toneMapping}function H0(C,W,rt,j,tt){W.isScene!==!0&&(W=U),pt.resetTextureUnits();let Dt=W.fog,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,It=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ve.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Yt=I.get(j.envMap||Gt,Ot),le=j.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,we=!!rt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!rt.morphAttributes.position,Te=!!rt.morphAttributes.normal,cn=!!rt.morphAttributes.color,Ye=zi;j.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ye=w.toneMapping);let He=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Dn=He!==void 0?He.length:0,Wt=at.get(j),kn=S.state.lights;if(Rt===!0&&(Bt===!0||C!==Y)){let tn=C===Y&&j.id===G;it.setState(j,C,tn)}let Ue=!1,Vs=!1;j.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==kn.state.version||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Yt||j.fog===!0&&Wt.fog!==Dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==it.numPlanes||Wt.numIntersection!==it.numIntersection)||Wt.vertexAlphas!==le||Wt.vertexTangents!==we||Wt.morphTargets!==Vt||Wt.morphNormals!==Te||Wt.morphColors!==cn||Wt.morphTargetsCount!==Dn||Wt.numLightProbeGrids!==Ad(S.state.lightProbeGridArray)?Ue=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Ye)&&(Vs=!0):(Ue=!0,Wt.__version=j.version);let Nn=Wt.currentProgram;(Ue===!0||Vs===!0)&&(Nn=Vs===!0?k0(j,W,tt,It,Ye):fa(j,W,tt),D&&j.isNodeMaterial&&D.onUpdateProgram(j,Nn,Wt));let Go=!1,_s=!1,Ws=!1,Ie=Nn.getUniforms(),An=Wt.uniforms;if(J.useProgram(Nn.program)&&(Go=!0,_s=!0,Ws=!0),j.id!==G&&(G=j.id,_s=!0),Go||Y!==C){J.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ie.setValue(L,"projectionMatrix",C.projectionMatrix),Ie.setValue(L,"viewMatrix",C.matrixWorldInverse);let bn=Ie.map.cameraPosition;bn!==void 0&&bn.setValue(L,Qt.setFromMatrixPosition(C.matrixWorld)),_t.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,_s=!0,Ws=!0)}if(Wt.needsLights&&(kn.state.sunShadowMap.length>0&&Ie.setValue(L,"sunShadowMap",kn.state.sunShadowMap,pt),kn.state.directionalShadowMap.length>0&&Ie.setValue(L,"directionalShadowMap",kn.state.directionalShadowMap,pt),kn.state.spotShadowMap.length>0&&Ie.setValue(L,"spotShadowMap",kn.state.spotShadowMap,pt),kn.state.pointShadowMap.length>0&&Ie.setValue(L,"pointShadowMap",kn.state.pointShadowMap,pt)),tt.isSkinnedMesh){Ie.setOptional(L,tt,"bindMatrix"),Ie.setOptional(L,tt,"bindMatrixInverse");let tn=tt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ie.setValue(L,"boneTexture",tn.boneTexture,pt))}tt.isBatchedMesh&&(Ie.setOptional(L,tt,"batchingTexture"),Ie.setValue(L,"batchingTexture",tt._matricesTexture,pt),Ie.setOptional(L,tt,"batchingIdTexture"),Ie.setValue(L,"batchingIdTexture",tt._indirectTexture,pt),Ie.setOptional(L,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ie.setValue(L,"batchingColorTexture",tt._colorsTexture,pt));let fi=rt.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&dt.update(tt,rt,Nn),(_s||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,Ie.setValue(L,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(An.envMapIntensity.value=W.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=s_()),_s){if(Ie.setValue(L,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&G0(An,Ws),Dt&&j.fog===!0&&mt.refreshFogUniforms(An,Dt),mt.refreshMaterialUniforms(An,j,Mt,kt,S.state.transmissionRenderTarget[C.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let tn=M,bn=0;for(let $i of S.state.lightProbeGridArray)$i.texture!==null&&(tn.textures[bn]=$i.texture,tn.min[bn]=$i.boundingBox.min,tn.max[bn]=$i.boundingBox.max,tn.resolution[bn]=$i.resolution,bn++);for(let $i in tn)tn[$i].length=bn;An.probesSH.value=tn.textures,An.probesMin.value=tn.min,An.probesMax.value=tn.max,An.probesResolution.value=tn.resolution}Qr.upload(L,Rd(Wt),An,pt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Qr.upload(L,Rd(Wt),An,pt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ie.setValue(L,"center",tt.center),Ie.setValue(L,"modelViewMatrix",tt.modelViewMatrix),Ie.setValue(L,"normalMatrix",tt.normalMatrix),Ie.setValue(L,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let tn=j.uniformsGroups;for(let bn=0,$i=tn.length;bn<$i;bn++){let Ld=tn[bn];Zt.update(Ld,Nn),Zt.bind(Ld,Nn)}}return Nn}function G0(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function V0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,W,rt){let j=at.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),at.get(C.texture).__webglTexture=W,at.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:rt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let rt=at.get(C);rt.__webglFramebuffer=W,rt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,rt=0){X=C,z=W,H=rt;let j=null,tt=!1,Dt=!1;if(C){let It=at.get(C);if(It.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(L.FRAMEBUFFER,It.__webglFramebuffer),Z.copy(C.viewport),Ct.copy(C.scissor),zt=C.scissorTest,J.viewport(Z),J.scissor(Ct),J.setScissorTest(zt),G=-1;return}else if(It.__webglFramebuffer===void 0)pt.setupRenderTarget(C);else if(It.__hasExternalTextures)pt.rebindTextures(C,at.get(C.texture).__webglTexture,at.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let le=C.depthTexture;if(It.__boundDepthTexture!==le){if(le!==null&&at.has(le)&&(C.width!==le.image.width||C.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(C)}}let Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Dt=!0);let Yt=at.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?j=Yt[W][rt]:j=Yt[W],tt=!0):C.samples>0&&pt.useMultisampledRTT(C)===!1?j=at.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[rt]:j=Yt,Z.copy(C.viewport),Ct.copy(C.scissor),zt=C.scissorTest}else Z.copy(Xt).multiplyScalar(Mt).floor(),Ct.copy(ne).multiplyScalar(Mt).floor(),zt=ce;if(rt!==0&&(j=F),J.bindFramebuffer(L.FRAMEBUFFER,j)&&J.drawBuffers(C,j),J.viewport(Z),J.scissor(Ct),J.setScissorTest(zt),tt){let It=at.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,rt)}else if(Dt){let It=W;for(let Ot=0;Ot<C.textures.length;Ot++){let Yt=at.get(C.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Yt.__webglTexture,rt,It)}}else if(C!==null&&rt!==0){let It=at.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,rt)}G=-1};function Pd(C){let W=at.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=_t.textureFormatReadable(C.format),W.__typeReadable=_t.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,rt,j,tt,Dt,Gt,It=0){if(!(C&&C.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=at.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){J.bindFramebuffer(L.FRAMEBUFFER,Ot);try{let Yt=C.textures[It],le=Yt.format,we=Yt.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It);let Vt=Pd(Yt);if(Vt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-j&&rt>=0&&rt<=C.height-tt&&L.readPixels(W,rt,j,tt,bt.convert(le),bt.convert(we),Dt)}finally{let Yt=X!==null?at.get(X).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(C,W,rt,j,tt,Dt,Gt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=at.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(W>=0&&W<=C.width-j&&rt>=0&&rt<=C.height-tt){J.bindFramebuffer(L.FRAMEBUFFER,Ot);let Yt=C.textures[It],le=Yt.format,we=Yt.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It);let Vt=Pd(Yt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.bufferData(L.PIXEL_PACK_BUFFER,Dt.byteLength,L.STREAM_READ),L.readPixels(W,rt,j,tt,bt.convert(le),bt.convert(we),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let cn=X!==null?at.get(X).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,cn);let Ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jf(L,Ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Dt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Te),L.deleteSync(Ye),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,rt=0){let j=Math.pow(2,-rt),tt=Math.floor(C.image.width*j),Dt=Math.floor(C.image.height*j),Gt=W!==null?W.x:0,It=W!==null?W.y:0;pt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,rt,0,0,Gt,It,tt,Dt),J.unbindTexture()},this.copyTextureToTexture=function(C,W,rt=null,j=null,tt=0,Dt=0){let Gt,It,Ot,Yt,le,we,Vt,Te,cn,Ye=C.isCompressedTexture?C.mipmaps[Dt]:C.image;if(rt!==null)Gt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,Yt=rt.min.x,le=rt.min.y,we=rt.isBox3?rt.min.z:0;else{let Ie=Math.pow(2,-tt);Gt=Math.floor(Ye.width*Ie),It=Math.floor(Ye.height*Ie),C.isDataArrayTexture?Ot=Ye.depth:C.isData3DTexture?Ot=Math.floor(Ye.depth*Ie):Ot=1,Yt=0,le=0,we=0}j!==null?(Vt=j.x,Te=j.y,cn=j.z):(Vt=0,Te=0,cn=0);let He=bt.convert(W.format),Dn=bt.convert(W.type),Wt;W.isData3DTexture?(pt.setTexture3D(W,0),Wt=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(pt.setTexture2DArray(W,0),Wt=L.TEXTURE_2D_ARRAY):(pt.setTexture2D(W,0),Wt=L.TEXTURE_2D),J.activeTexture(L.TEXTURE0),J.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),J.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),J.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let kn=J.getParameter(L.UNPACK_ROW_LENGTH),Ue=J.getParameter(L.UNPACK_IMAGE_HEIGHT),Vs=J.getParameter(L.UNPACK_SKIP_PIXELS),Nn=J.getParameter(L.UNPACK_SKIP_ROWS),Go=J.getParameter(L.UNPACK_SKIP_IMAGES);J.pixelStorei(L.UNPACK_ROW_LENGTH,Ye.width),J.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ye.height),J.pixelStorei(L.UNPACK_SKIP_PIXELS,Yt),J.pixelStorei(L.UNPACK_SKIP_ROWS,le),J.pixelStorei(L.UNPACK_SKIP_IMAGES,we);let _s=C.isDataArrayTexture||C.isData3DTexture,Ws=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Ie=at.get(C),An=at.get(W),fi=at.get(Ie.__renderTarget),tn=at.get(An.__renderTarget);J.bindFramebuffer(L.READ_FRAMEBUFFER,fi.__webglFramebuffer),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let bn=0;bn<Ot;bn++)_s&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.get(C).__webglTexture,tt,we+bn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.get(W).__webglTexture,Dt,cn+bn)),L.blitFramebuffer(Yt,le,Yt+Gt,le+It,Vt,Te,Vt+Gt,Te+It,L.DEPTH_BUFFER_BIT,L.NEAREST);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||at.has(C)){let Ie=at.get(C),An=at.get(W);J.bindFramebuffer(L.READ_FRAMEBUFFER,P),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,B);for(let fi=0;fi<Ot;fi++)_s?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.__webglTexture,tt,we+fi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ie.__webglTexture,tt),Ws?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,An.__webglTexture,Dt,cn+fi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,An.__webglTexture,Dt),tt!==0?L.blitFramebuffer(Yt,le,Yt+Gt,le+It,Vt,Te,Vt+Gt,Te+It,L.COLOR_BUFFER_BIT,L.NEAREST):Ws?L.copyTexSubImage3D(Wt,Dt,Vt,Te,cn+fi,Yt,le,Gt,It):L.copyTexSubImage2D(Wt,Dt,Vt,Te,Yt,le,Gt,It);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ws?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Wt,Dt,Vt,Te,cn,Gt,It,Ot,He,Dn,Ye.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Wt,Dt,Vt,Te,cn,Gt,It,Ot,He,Ye.data):L.texSubImage3D(Wt,Dt,Vt,Te,cn,Gt,It,Ot,He,Dn,Ye):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Dt,Vt,Te,Gt,It,He,Dn,Ye.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Dt,Vt,Te,Ye.width,Ye.height,He,Ye.data):L.texSubImage2D(L.TEXTURE_2D,Dt,Vt,Te,Gt,It,He,Dn,Ye);J.pixelStorei(L.UNPACK_ROW_LENGTH,kn),J.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ue),J.pixelStorei(L.UNPACK_SKIP_PIXELS,Vs),J.pixelStorei(L.UNPACK_SKIP_ROWS,Nn),J.pixelStorei(L.UNPACK_SKIP_IMAGES,Go),Dt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&L.generateMipmap(Wt),J.unbindTexture()},this.initRenderTarget=function(C){at.get(C).__webglFramebuffer===void 0&&pt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?pt.setTextureCube(C,0):C.isData3DTexture?pt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?pt.setTexture2DArray(C,0):pt.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){z=0,H=0,X=null,J.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var fs={};X0(fs,{ARENA:()=>Tn,BRIDGE:()=>ar,CASTLE:()=>Ae,CAULDRON:()=>Xc,CAUSEWAY:()=>Ao,COLOSSUS:()=>Zn,GORGE:()=>ee,GROVE:()=>Ei,HALF:()=>us,HAMLET:()=>ds,LIGHTHOUSE:()=>Gi,PLAZAS:()=>or,REGIONS:()=>nd,RES:()=>r_,ROADS:()=>na,RUINS:()=>fn,START:()=>Vi,STEP:()=>a_,STONECIRCLE:()=>wi,VILLAGE_Y:()=>Yn,coastX:()=>vn,riverWaterY:()=>Pn,riverZ:()=>Re});var us=260,r_=261,a_=2,Yn=4,Ae={x:0,z:-188,rPlat:38,rChasm:66,y:14},Ao={x:0,z0:-104,z1:-151,y:14,w:9},Gi={x:170,z:-40},ds={x:-72,z:-98},Tn={x:-90,z:-124},Zn={x:-100,z:-146},Ei={x:32,z:168},Xc={x:29,z:163},fn={x:-112,z:172},wi={x:-128,z:10},ar={x:6,z0:53,z1:103,y:6,w:8},ee={w0:-215,e0:140},Vi={x:0,z:38,yaw:0};function Re(s){return 74+7*Math.sin(s/40)+3*Math.sin(s/17+1.3)}function Pn(s){return-2-(Math.min(Math.max(s,ee.w0),ee.e0)-ee.w0)*.008}function vn(s){return 198+8*Math.sin(s/38)+4*Math.sin(s/11+2)}var na=[{id:"main",type:"cobble",w:10.6,pts:[[0,46],[0,-50]]},{id:"cross",type:"cobble",w:7,pts:[[-54,-4],[54,-4]]},{id:"southgate",type:"cobble",w:6.5,pts:[[0,44,4],[2.5,49,5],[6,53.5,6]]},{id:"north",type:"cobble",w:6.5,pts:[[0,-72,4],[0,-86],[0,-104.5,14]]},{id:"east",type:"cobble",w:5,pts:[[52,-4],[70,-7],[92,-9],[112,-14],[128,-20],[139,-27],[149,-22],[157,-17],[164,-23],[166,-31]]},{id:"forest",type:"dirt",w:4.2,pts:[[6,102.5,6],[8,110],[13,124],[19,139],[25,152],[28,160]]},{id:"ruins",type:"dirt",w:3.6,pts:[[13,124],[-8,136],[-36,148],[-64,158],[-88,166],[-104,171]]},{id:"trail",type:"dirt",w:3.2,pts:[[13,55],[21,59,2.6],[29,64,.2],[37,68.4,-1.9],[50,71.2,-2.9],[62,70.5]]},{id:"hamlet",type:"dirt",w:4,pts:[[-11,-67],[-24,-74],[-42,-82],[-58,-90],[-70,-98],[-82,-109],[-90,-121]]},{id:"west",type:"dirt",w:4,pts:[[-54,-4],[-75,-2],[-100,4],[-121,9]]},{id:"beach",type:"dirt",w:3.2,pts:[[128,-20],[146,-4],[160,12],[174,24]]}],or=[{type:"disc",x:0,z:-62,r:14},{type:"rect",x:17.5,z:-15.6,hx:12.5,hz:8.4},{type:"rect",x:0,z:-155,hx:10,hz:5,y:14}],nd=[{id:"castle",name:"Citadelle d\u2019Astrelune",mood:"mystic",test:(s,t)=>t<-100&&Math.abs(s)<70},{id:"hamlet",name:"Hameau-de-Pierre",mood:"dark",test:(s,t)=>Math.hypot(s+80,t+112)<48},{id:"village",name:"Brumeval",mood:"calm",test:(s,t)=>s>-62&&s<62&&t>-80&&t<50},{id:"lighthouse",name:"Pointe-aux-Lunes",mood:"sea",test:(s,t)=>s>135&&t<52},{id:"gorge",name:"Gorge des Lueurs",mood:"mystic",test:(s,t)=>Math.abs(t-Re(s))<26&&s>-230&&s<150},{id:"grove",name:"Clairi\xE8re de Z\xE9phyrin",mood:"grove",test:(s,t)=>Math.hypot(s-32,t-168)<30},{id:"ruins",name:"Ruines de Vieille-Garde",mood:"dark",test:(s,t)=>Math.hypot(s+112,t-172)<34},{id:"forest",name:"Bois-Lumi\xE8re",mood:"grove",test:(s,t)=>t>95},{id:"circle",name:"Cercle des Veilleurs",mood:"mystic",test:(s,t)=>Math.hypot(s+128,t-10)<22},{id:"west",name:"Landes de l\u2019Ouest",mood:"calm",test:(s,t)=>s<-62},{id:"hills",name:"Collines de Brume",mood:"calm",test:()=>!0}];var Bp=Math.PI*2,fe=(s,t,e)=>s<t?t:s>e?e:s,re=(s,t,e)=>s+(t-s)*e,oe=(s,t,e)=>{let n=fe((e-s)/(t-s),0,1);return n*n*(3-2*n)},Ge=(s,t,e,n)=>re(s,t,1-Math.exp(-e*n));function Wi(s){return s=(s+Math.PI)%Bp,s<0&&(s+=Bp),s-Math.PI}var ia=(s,t,e,n)=>s+Wi(t-s)*(1-Math.exp(-e*n));function Ve(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function qc(s,t,e=0){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function ii(s,t,e=0){let n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=qc(n,i,e),h=qc(n+1,i,e),u=qc(n,i+1,e),d=qc(n+1,i+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+d)*o*l}function Yc(s,t,e=4,n=0){let i=0,r=.5,a=0;for(let o=0;o<e;o++)i+=r*ii(s,t,n+o*17),a+=r,s*=2.03,t*=2.03,r*=.5;return i/a}function zp(s,t,e=4,n=0){let i=0,r=.5,a=0;for(let o=0;o<e;o++){let l=1-Math.abs(ii(s,t,n+o*31)*2-1);i+=r*l*l,a+=r,s*=2.1,t*=2.1,r*=.5}return i/a}var z2=Ve(20261215);var{HALF:We,RES:Se,STEP:$n}=fs,Wn=new Float32Array(Se*Se),ps=new Float32Array(Se*Se*4),sd=new Float32Array(Se*Se);function kp(s,t){let e=4.5+(Yc(s*.011+10,t*.011-7,4,3)-.5)*9+(Yc(s*.004+3,t*.004+9,3,7)-.5)*10,n=oe(-185,-245,t)*(1-.7*(1-oe(45,100,Math.abs(s)))),i=oe(-170,-235,s),r=oe(212,250,t),a=Math.max(n,i,r);a>.001&&(e+=a*a*(22+zp(s*.017,t*.017,4,5)*80));let o=Math.hypot(s-166,t+38);e+=21*(1-oe(12,46,o));let l=vn(t),c=oe(l-44,l-22,s)*oe(-8,6,t)*(1-oe(40,54,t));e=re(e,1.1+Math.max(0,l-s)*.035,c);let h=oe(l-14,l+6,s);return e=re(e,-9+ii(s*.05,t*.05)*2,h),e}function sa(s,t,e,n,i,r,a,o){let l=Math.hypot(t-n,e-i);return re(s,o,1-oe(r,r+a,l))}var id={};function Zc(s,t,e){return id[s]===void 0&&(id[s]=kp(t,e)),id[s]}function rd(s,t){let e=kp(s,t),n=Math.max(Math.abs(s)-56,Math.abs(t+15)-61);e=re(e,4,1-oe(0,22,n));let i=Math.hypot(s-Ae.x,t-Ae.z);if(i<112){let a=14-Math.max(0,i-84)*.42;e=Math.max(e,re(e,a,oe(114,100,i)))}if(i<Ae.rPlat+1)e=Ae.y;else if(i<Ae.rChasm+2){let a=Math.min(oe(Ae.rPlat,Ae.rPlat+5,i),1-oe(Ae.rChasm-5,Ae.rChasm+1,i));e=re(e,-26+ii(s*.1,t*.1)*4,a)}e=sa(e,s,t,ds.x,ds.z,22,14,8),e=sa(e,s,t,Tn.x,Tn.z,22,14,9);let r=Math.hypot(s+116,t+168);if(r<48){let a=1-oe(8,38,r);e=Math.max(e,re(e,9+30*a+ii(s*.08,t*.08)*3*a,1-oe(32,48,r)))}if(e=sa(e,s,t,Ei.x,Ei.z,16,12,Zc("grove",Ei.x,Ei.z)),e=sa(e,s,t,fn.x,fn.z,20,12,Zc("ruins",fn.x,fn.z)),e=sa(e,s,t,Gi.x,Gi.z,9,6,Zc("lh",Gi.x,Gi.z)),e=sa(e,s,t,wi.x,wi.z,10,8,Zc("sc",wi.x,wi.z)),s>ee.w0-40&&s<ee.e0+20){let a=Re(s),o=Math.abs(t-a),l=ii(s*.07,t*.07),c=18+l*5,h=9+l*1.5,u=5.5;if(o<c){let d=Pn(s),f;if(o<u)f=d-1.7+o/u*.7;else if(o<h)f=d+.15+(o-u)/(h-u)*1.1;else{let x=(o-h)/(c-h);f=d+1.25+Math.pow(x,1.5)*(e-d-1.25)+(ii(s*.3,t*.3)-.5)*2.5*Math.sin(x*Math.PI)}let p=Math.min(oe(ee.w0-3,ee.w0+5,s),1-oe(ee.e0-4,ee.e0+3,s));e=re(e,Math.min(e,f),p)}}return e}var cr=[];function o_(){for(let s of na){let t=s.pts.map(r=>({x:r[0],z:r[1],h:r[2]!=null?r[2]:rd(r[0],r[1]),ex:r[2]!=null})),e=[];for(let r=0;r<t.length-1;r++){let a=t[r],o=t[r+1],l=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.ceil(l/1.5));for(let h=0;h<c;h++){let u=h/c,d=re(a.x,o.x,u),f=re(a.z,o.z,u),p=a.ex||o.ex;e.push({x:d,z:f,h:p?re(a.h,o.h,u):rd(d,f),fixed:p||h===0&&a.ex})}}let n=t[t.length-1];e.push({x:n.x,z:n.z,h:n.h,fixed:n.ex});let i=e.map(r=>r.h);for(let r=0;r<3;r++){for(let a=1;a<e.length-1;a++)e[a].fixed||(i[a]=(e[a-1].h+e[a].h*2+e[a+1].h)/4);for(let a=1;a<e.length-1;a++)e[a].fixed||(e[a].h=i[a])}s.samples=e;for(let r=0;r<e.length-1;r++){let a=e[r],o=e[r+1];cr.push({ax:a.x,az:a.z,ah:a.h,bx:o.x,bz:o.z,bh:o.h,hw:s.w/2,type:s.type,road:s})}}}var lr=16,Hp=Math.ceil(We*2/lr),$c=new Map;function l_(){cr.forEach((s,t)=>{let e=s.hw+6,n=Math.floor((Math.min(s.ax,s.bx)-e+We)/lr),i=Math.floor((Math.max(s.ax,s.bx)+e+We)/lr),r=Math.floor((Math.min(s.az,s.bz)-e+We)/lr),a=Math.floor((Math.max(s.az,s.bz)+e+We)/lr);for(let o=n;o<=i;o++)for(let l=r;l<=a;l++){let c=l*Hp+o;$c.has(c)||$c.set(c,[]),$c.get(c).push(t)}})}function Fs(s,t){let e=Math.floor((s+We)/lr),n=Math.floor((t+We)/lr),i=$c.get(n*Hp+e),r=null,a=1e9,o=0;if(!i)return null;for(let l of i){let c=cr[l],h=c.bx-c.ax,u=c.bz-c.az,d=h*h+u*u,f=d>0?((s-c.ax)*h+(t-c.az)*u)/d:0;f=fe(f,0,1);let p=Math.hypot(s-c.ax-h*f,t-c.az-u*f)-c.hw;p<a&&(a=p,r=c,o=f)}return r?{seg:r,d:a,t:o,h:re(r.ah,r.bh,o)}:null}function Gp(s){o_(),l_();for(let t=0;t<Se;t++){let e=-We+t*$n;for(let n=0;n<Se;n++){let i=-We+n*$n,r=rd(i,e),a=Fs(i,e),o=0;a&&a.d<5&&(o=1-oe(-.4,a.seg.type==="dirt"?3.5:4.5,a.d),r=re(r,a.h-(a.d<0?.12:0),o),a.seg.type!=="dirt"&&(o=-o)),Wn[t*Se+n]=r,sd[t*Se+n]=o}}s&&s();for(let t=0;t<Se;t++)for(let e=0;e<Se;e++){let n=t*Se+e,i=-We+e*$n,r=-We+t*$n,a=Wn[n],o=Wn[t*Se+Math.min(Se-1,e+1)]-Wn[t*Se+Math.max(0,e-1)],l=Wn[Math.min(Se-1,t+1)*Se+e]-Wn[Math.max(0,t-1)*Se+e],c=Math.hypot(o,l)/(2*$n),h=oe(.55,1.05,c)+oe(26,44,a)*.7,u=vn(r),d=oe(3.2,1.2,a)*oe(u-60,u-36,i),f=sd[n],p=Math.max(0,f)*.95;p+=(1-oe(16,24,Math.hypot(i-ds.x,r-ds.z)))*.5,p+=(1-oe(14,26,Math.hypot(i-fn.x,r-fn.z)))*.6,p+=(1-oe(10,16,Math.hypot(i-Tn.x,r-Tn.z)))*.5,p+=oe(.6,.8,Yc(i*.03,r*.03,3,77))*.5,i>ee.w0&&i<ee.e0&&Math.abs(r-Re(i))<11&&(p+=.6,h+=.3),Math.hypot(i-Ae.x,r-Ae.z)<Ae.rPlat&&(p+=.4),h=fe(h,0,1),d=fe(d,0,1)*(1-h),p=fe(p,0,1)*(1-h)*(1-d);let x=Math.max(0,1-h-d-p);ps[n*4]=x,ps[n*4+1]=p,ps[n*4+2]=h,ps[n*4+3]=d}}function $t(s,t){let e=(fe(s,-We,We-.001)+We)/$n,n=(fe(t,-We,We-.001)+We)/$n,i=Math.floor(e),r=Math.floor(n),a=e-i,o=n-r,l=Wn[r*Se+i],c=Wn[r*Se+i+1],h=Wn[(r+1)*Se+i],u=Wn[(r+1)*Se+i+1];return a+o<=1?l+(c-l)*a+(h-l)*o:u+(h-u)*(1-a)+(c-u)*(1-o)}function Xi(s,t){return Math.hypot($t(s+1,t)-$t(s-1,t),$t(s,t+1)-$t(s,t-1))/2}function ra(s,t){let e=fe(Math.round((s+We)/$n),0,Se-1),n=fe(Math.round((t+We)/$n),0,Se-1);return sd[n*Se+e]}function Ro(s,t){let e=fe(Math.round((s+We)/$n),0,Se-1),i=(fe(Math.round((t+We)/$n),0,Se-1)*Se+e)*4;return[ps[i],ps[i+1],ps[i+2],ps[i+3]]}var c_=`
  vec2 uvA = vWP.xz * 0.17;
  vec2 uvB = vWP.xz * 0.055;
  vec3 nz = texture2D(tNoise, vWP.xz * 0.0045).rgb;
  float bn = texture2D(tNoise, vWP.xz * 0.06).g - 0.5;
  vec4 w = max(vSplat + vec4(0.0, bn * 0.6, bn * 0.25, bn * 0.4) * vec4(1.0, step(0.05, vSplat.y), step(0.05, vSplat.z), step(0.05, vSplat.w)), 0.0);
  vec3 cG = texture2D(tGrass, uvA).rgb;
  cG *= mix(vec3(0.8, 1.0, 1.08), vec3(1.18, 1.06, 0.72), nz.r);
  cG = mix(cG, cG * vec3(0.65, 0.85, 1.35), smoothstep(0.52, 0.78, nz.g));
  vec3 cD = texture2D(tDirt, uvA).rgb;
  vec3 cR = texture2D(tRock, uvB).rgb * 0.55 + texture2D(tRock, vec2(vWP.x + vWP.z, vWP.y) * 0.07).rgb * 0.45;
  vec3 cS = texture2D(tSand, uvA * 0.6).rgb;
  float sw = w.x + w.y + w.z + w.w + 1e-4;
  diffuseColor.rgb *= (cG * w.x + cD * w.y + cR * w.z + cS * w.w) / sw;
`,h_=`
  vec3 nG = texture2D(tGrassN, vWP.xz * 0.17).xyz;
  vec3 nR = texture2D(normalMap, vNormalMapUv).xyz;
  vec3 mapN = mix(nG, nR, clamp(vSplat.z * 1.3 + vSplat.y * 0.4, 0.0, 1.0)) * 2.0 - 1.0;
`;function Vp(s){let t=new $e({color:16777215,roughness:.92,metalness:0,normalMap:s.rock.normalMap,normalScale:new ct(1.2,1.2)});t.onBeforeCompile=r=>{Object.assign(r.uniforms,{tGrass:{value:s.grass.map},tDirt:{value:s.dirt.map},tRock:{value:s.rock.map},tSand:{value:s.sand.map},tGrassN:{value:s.grass.normalMap},tNoise:{value:s.noise}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrass, tDirt, tRock, tSand, tGrassN, tNoise;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <map_fragment>",c_).replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",h_)};let e=new se,n=4,i=(Se-1)/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=i+1,l=new Float32Array(o*o*3),c=new Float32Array(o*o*3),h=new Float32Array(o*o*2),u=new Float32Array(o*o*4);for(let m=0;m<o;m++)for(let g=0;g<o;g++){let v=a*i+g,b=r*i+m,M=b*Se+v,E=m*o+g,S=-We+v*$n,y=-We+b*$n;l[E*3]=S,l[E*3+1]=Wn[M],l[E*3+2]=y;let _=Wn[b*Se+Math.max(0,v-1)],R=Wn[b*Se+Math.min(Se-1,v+1)],w=Wn[Math.max(0,b-1)*Se+v],A=Wn[Math.min(Se-1,b+1)*Se+v],D=_-R,F=2*$n,P=w-A,B=Math.hypot(D,F,P);c[E*3]=D/B,c[E*3+1]=F/B,c[E*3+2]=P/B,h[E*2]=S/10,h[E*2+1]=y/10;for(let z=0;z<4;z++)u[E*4+z]=ps[M*4+z]}let d=new Uint32Array(i*i*6),f=0;for(let m=0;m<i;m++)for(let g=0;g<i;g++){let v=m*o+g,b=v+1,M=v+o,E=M+1;d[f++]=v,d[f++]=M,d[f++]=b,d[f++]=b,d[f++]=M,d[f++]=E}let p=new de;p.setAttribute("position",new he(l,3)),p.setAttribute("normal",new he(c,3)),p.setAttribute("uv",new he(h,2)),p.setAttribute("splat",new he(u,4)),p.setIndex(new he(d,1)),p.computeBoundingSphere();let x=new Et(p,t);x.receiveShadow=!0,e.add(x)}return e.userData.material=t,e}function Wp(s){let t=new se;for(let e of na){if(e.type==="dirt")continue;let n=e.samples,i=e.w/2,r=[],a=[],o=[],l=[],c=0;for(let f=0;f<n.length;f++){let p=n[Math.max(0,f-1)],x=n[Math.min(n.length-1,f+1)],m=x.x-p.x,g=x.z-p.z,v=Math.hypot(m,g)||1;m/=v,g/=v,f>0&&(c+=Math.hypot(n[f].x-n[f-1].x,n[f].z-n[f-1].z));let b=-g,M=m,E=4;for(let S=0;S<=E;S++){let y=S/E*2-1,_=n[f].x+b*i*y,R=n[f].z+M*i*y,w=Math.max(n[f].h,$t(_,R))+.06+(e.id==="cross"?.03:0);r.push(_,w,R),o.push(0,1,0),a.push(y*i/2.5,c/2.5)}}let h=5;for(let f=0;f<n.length-1;f++)for(let p=0;p<4;p++){let x=f*h+p,m=x+1,g=x+h,v=g+1;l.push(x,m,g,m,v,g)}let u=new de;u.setAttribute("position",new qt(r,3)),u.setAttribute("normal",new qt(o,3)),u.setAttribute("uv",new qt(a,2)),u.setIndex(l),u.computeVertexNormals();let d=new Et(u,e.type==="blue"?s.cobbleBlue:s.cobble);d.receiveShadow=!0,t.add(d)}for(let e of or){let n,i=(e.y??4)+.13;e.type==="disc"?(n=new nn(e.r,40),n.rotateX(-Math.PI/2)):(n=new Fe(e.hx*2,e.hz*2,4,4),n.rotateX(-Math.PI/2)),n.translate(e.x,i,e.z);let r=n.attributes.position,a=n.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/2.5,r.getZ(l)/2.5);let o=new Et(n,s.cobble);o.receiveShadow=!0,t.add(o)}return t}function Xp(s=512){let t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=e.createImageData(s,s),i=n.data;for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=-We+(a+.5)/s*We*2,l=-We+(r+.5)/s*We*2,c=$t(o,l),h=Ro(o,l),u=ra(o,l),d=30*h[0]+70*h[1]+85*h[2]+150*h[3],f=58*h[0]+55*h[1]+85*h[2]+138*h[3],p=52*h[0]+60*h[1]+105*h[2]+128*h[3],x=.75+fe(($t(o-2,l-2)-c)*.15,-.3,.35);d*=x,f*=x,p*=x,u<-.5&&(d=150,f=145,p=160),c<-.3&&o>120&&(d=18,f=36,p=92),o>ee.w0&&o<ee.e0&&Math.abs(l-Re(o))<6.5&&(d=60,f=150,p=255);let g=Math.hypot(o-Ae.x,l-Ae.z);g>Ae.rPlat+3&&g<Ae.rChasm-3&&(d=8,f=8,p=22);let v=(r*s+a)*4;i[v]=d,i[v+1]=f,i[v+2]=p,i[v+3]=255}return e.putImageData(n,0,0),t}var ad=(s,t)=>{let e=hs.degToRad(s),n=hs.degToRad(t);return new O(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)).normalize()},qi={vortex:ad(0,30),moon:ad(98,33),ember:ad(272,16)},u_=`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,d_=`
precision highp float;
varying vec3 vDir;
uniform float uTime;
uniform vec3 uVortex, uMoon, uEmber, uFog;
uniform vec3 uMetA, uMetB; uniform float uMetT;
uniform float uFlash, uCalm;

float hash13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i), n100 = hash13(i + vec3(1,0,0)), n010 = hash13(i + vec3(0,1,0)), n110 = hash13(i + vec3(1,1,0));
  float n001 = hash13(i + vec3(0,0,1)), n101 = hash13(i + vec3(1,0,1)), n011 = hash13(i + vec3(0,1,1)), n111 = hash13(i + vec3(1,1,1));
  return mix(mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y), mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y), f.z);
}
float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * noise3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }

vec3 starLayer(vec3 d, float scale, float dens, float sz, float spikes){
  vec3 p = d * scale; vec3 id = floor(p); vec3 f = fract(p) - 0.5;
  float h = hash13(id);
  if (h > dens) return vec3(0.0);
  vec3 o = (vec3(hash13(id + 1.3), hash13(id + 2.7), hash13(id + 4.1)) - 0.5) * 0.6;
  vec3 q = f - o;
  float dist = length(q);
  float tw = 0.55 + 0.45 * sin(uTime * (1.2 + h * 4.0) + h * 61.0);
  float b = smoothstep(sz, 0.0, dist);
  b = b * b;
  if (spikes > 0.0) {
    vec3 t1 = normalize(cross(d, vec3(0.0, 1.0, 0.0)));
    vec3 t2 = cross(d, t1);
    float dx = abs(dot(q, t1)), dy = abs(dot(q, t2));
    float sp = exp(-dx * 90.0) * exp(-dy * 7.0) + exp(-dy * 90.0) * exp(-dx * 7.0);
    b += sp * spikes * step(h, dens * 0.3);
  }
  vec3 col = mix(vec3(0.7, 0.82, 1.0), vec3(1.0, 0.88, 0.72), hash13(id + 7.7));
  return col * b * tw;
}

void main(){
  vec3 d = normalize(vDir);
  float el = d.y;
  // d\xE9grad\xE9 de base
  vec3 zen = vec3(0.006, 0.008, 0.05);
  vec3 mid = vec3(0.025, 0.022, 0.13);
  vec3 hor = vec3(0.07, 0.045, 0.22);
  vec3 col = mix(hor, mid, smoothstep(0.0, 0.3, el));
  col = mix(col, zen, smoothstep(0.3, 0.95, el));

  // n\xE9buleuses violettes / bleues
  float n = fbm(d * 2.1 + vec3(0.0, 0.0, uTime * 0.004));
  float n2 = fbm(d * 4.7 + vec3(5.2, 1.3, 2.8));
  float neb = smoothstep(0.42, 0.82, n) * (0.55 + 0.7 * n2);
  vec3 nebCol = mix(vec3(0.16, 0.05, 0.55), vec3(0.05, 0.14, 0.75), n2);
  col += nebCol * neb * 0.55 * smoothstep(-0.1, 0.25, el);
  // brume violette \xE0 l'horizon
  col += vec3(0.12, 0.05, 0.3) * smoothstep(0.35, 0.0, el) * (0.5 + n2 * 0.6) * 0.5;

  // vortex astral
  vec3 vd = normalize(uVortex);
  float ang = acos(clamp(dot(d, vd), -1.0, 1.0));
  vec3 a1 = normalize(cross(vd, vec3(0.0, 1.0, 0.0)));
  vec3 a2 = cross(a1, vd);
  float th = atan(dot(d, a2), dot(d, a1));
  float r = ang / 0.78;
  float vt = uTime * (0.06 - uCalm * 0.03);
  float turb = fbm(vec3(cos(th) * 2.0, sin(th) * 2.0, r * 3.0 - uTime * 0.03));
  float spiral = sin(th * 2.0 - log(r + 0.015) * 6.5 + vt * 3.0 + turb * 2.5);
  float rings = smoothstep(0.1, 0.95, spiral) * smoothstep(1.25, 0.18, r) * smoothstep(0.0, 0.1, r);
  vec3 vcol = mix(vec3(0.03, 0.2, 1.0), vec3(0.08, 0.85, 0.55), smoothstep(0.55, 0.12, r));
  vcol = mix(vcol, vec3(0.35, 0.15, 1.0), smoothstep(0.75, 1.1, r));
  col += vcol * rings * (0.35 + turb * 0.9) * 1.35;
  col += vec3(0.25, 0.55, 1.0) * exp(-r * r * 30.0) * 0.5;
  // \xE9toiles denses dans le vortex
  col += starLayer(d, 260.0, 0.35, 0.22, 0.0) * smoothstep(1.2, 0.3, r) * 1.6 * rings;

  // n\xE9buleuse de braises (ouest)
  vec3 ed = normalize(uEmber);
  float ew = smoothstep(0.25, 0.92, dot(d, ed));
  float en = fbm(d * 3.2 + vec3(2.0, uTime * 0.003, 7.0));
  float streak = fbm(vec3(d.x * 7.0, d.y * 2.2, d.z * 7.0) + 3.0);
  float emb = smoothstep(0.48, 0.8, en * 0.55 + streak * 0.55) * ew;
  col += vec3(1.0, 0.32, 0.04) * emb * 1.5;
  col += starLayer(d, 300.0, 0.5, 0.25, 0.0) * vec3(1.0, 0.5, 0.15) * ew * 2.2;

  // \xE9toiles
  col += starLayer(d, 420.0, 0.22, 0.2, 0.0) * 0.9;
  col += starLayer(d, 170.0, 0.12, 0.17, 0.0) * 1.4;
  col += starLayer(d, 60.0, 0.06, 0.1, 0.7) * 3.0;

  // lune en croissant
  vec3 md = normalize(uMoon);
  vec3 m1 = normalize(cross(md, vec3(0.0, 1.0, 0.0)));
  vec3 m2 = cross(m1, md);
  vec2 mp = vec2(dot(d, m1), dot(d, m2)) / 0.05;
  float front = step(0.0, dot(d, md));
  float ml = length(mp);
  float disc = smoothstep(1.0, 0.93, ml);
  float cut = smoothstep(1.0, 0.93, length(mp - vec2(-0.42, 0.25)));
  float cres = disc * (1.0 - cut) * front;
  col = mix(col, vec3(4.5, 4.3, 3.6), cres);
  col += vec3(0.35, 0.45, 1.0) * exp(-ml * 0.55) * 0.35 * front;
  float rays = pow(abs(sin(atan(mp.y, mp.x) * 9.0 + n * 3.0)), 12.0) * exp(-ml * 0.12) * 0.12 * front;
  col += vec3(0.4, 0.5, 1.0) * rays;

  // \xE9toile filante
  if (uMetT >= 0.0) {
    vec3 pA = normalize(uMetA), pB = normalize(uMetB);
    vec3 ab = pB - pA;
    float t = clamp(dot(d - pA, ab) / dot(ab, ab), 0.0, 1.0);
    float dd = length(d - (pA + ab * t));
    float head = uMetT;
    float trail = smoothstep(head - 0.35, head, t) * step(t, head);
    col += vec3(0.8, 0.9, 1.0) * exp(-dd * dd / 0.000004) * trail * 3.0;
  }

  // fondu vers le brouillard \xE0 l'horizon
  col = mix(uFog, col, smoothstep(-0.03, 0.16, el));
  col += vec3(0.6, 0.7, 1.0) * uFlash;
  gl_FragColor = vec4(col, 1.0);
}`;function qp(s){let t={uTime:{value:0},uVortex:{value:qi.vortex.clone()},uMoon:{value:qi.moon.clone()},uEmber:{value:qi.ember.clone()},uFog:{value:s.clone()},uMetA:{value:new O(0,1,0)},uMetB:{value:new O(0,1,0)},uMetT:{value:-1},uFlash:{value:0},uCalm:{value:0}},e=new Pe({uniforms:t,vertexShader:u_,fragmentShader:d_,side:on,depthWrite:!1,depthTest:!1}),n=new Ze(1e3,48,24),i=new Et(n,e);return i.frustumCulled=!1,i.renderOrder=-10,{mesh:i,uniforms:t}}var Jc=class{constructor(t){this.u=t,this.t=-1,this.next=4,this.rate=1}update(t){if(this.t>=0)this.t+=t*this.speed,this.u.uMetT.value=this.t,this.t>1.4&&(this.t=-1,this.u.uMetT.value=-1);else if(this.next-=t*this.rate,this.next<=0){this.next=5+Math.random()*9;let e=Math.random()*Math.PI*2,n=.35+Math.random()*.5,i=new O(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)),r=e+(Math.random()-.5)*.6,a=n-.15-Math.random()*.2,o=new O(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a));this.u.uMetA.value.copy(i),this.u.uMetB.value.copy(o),this.t=0,this.speed=1.2+Math.random()}}};var Zp=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
`,f_=`
varying vec2 vUv; varying vec3 vWP;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Yp=`
uniform float uTime; uniform float uFall;
varying vec2 vUv; varying vec3 vWP;
${Zp}
#include <fog_pars_fragment>
void main(){
  float flow = uTime * (uFall > 0.5 ? 2.2 : 0.55);
  vec2 U = uFall > 0.5 ? vec2((1.0 - vUv.y) * 6.0, vUv.x) : vUv;
  vec2 p = vec2(U.x * 0.32 - flow, U.y * 3.0);
  float n1 = fbm2(p * vec2(1.0, 1.6));
  float n2 = fbm2(p * vec2(2.6, 3.4) + vec2(-flow * 0.7, 2.3));
  float n3 = fbm2(p * vec2(5.0, 6.0) + vec2(-flow * 1.3, 7.1));
  float edge = smoothstep(0.32, 0.5, abs(U.y - 0.5));
  float foam = smoothstep(0.58, 0.82, n1 * 0.55 + n2 * 0.5 + edge * 0.25);
  foam = max(foam, smoothstep(0.5, 0.75, n3) * (0.35 + edge));
  vec3 deep = vec3(0.0, 0.05, 0.42);
  vec3 glow = vec3(0.06, 0.38, 2.0);
  vec3 col = mix(deep, glow, smoothstep(0.2, 0.85, n1 * 0.7 + n2 * 0.5));
  col += vec3(0.55, 0.85, 2.6) * foam * 0.75;
  // paillettes : petits reflets ronds et doux (des cellules larges faisaient des rectangles plats de pr\xE8s)
  vec2 sc = vec2(U.x * 28.0 - flow * 30.0, U.y * 34.0);
  vec2 cell = floor(sc), fr = fract(sc) - 0.5;
  float sp = step(0.93, h21(cell)) * smoothstep(0.34, 0.03, length(fr * vec2(1.0, 1.5)))
           * (0.5 + 0.5 * sin(uTime * 9.0 + h21(cell + 3.0) * 30.0));
  col += vec3(1.2, 1.8, 3.2) * sp;
  if (uFall > 0.5) col = mix(col, vec3(0.5, 0.8, 2.4), 0.35 + 0.4 * n3);
  // de pr\xE8s, la lueur s'adoucit (sinon elle \xE9blouit l'\xE9cran)
  col *= mix(0.3, 1.0, smoothstep(6.0, 60.0, length(cameraPosition - vWP)));
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`,p_=`
uniform float uTime; uniform vec3 uMoon; uniform vec3 uSkyHor; uniform sampler2D tDepth;
varying vec2 vUv; varying vec3 vWP;
${Zp}
#include <fog_pars_fragment>
void main(){
  vec2 q = vWP.xz * 0.06;
  float w1 = fbm2(q + vec2(uTime * 0.05, uTime * 0.03));
  float w2 = fbm2(q * 2.7 - vec2(uTime * 0.07, -uTime * 0.04));
  vec3 n = normalize(vec3((w1 - 0.5) * 0.9 + (w2 - 0.5) * 0.5, 1.0, (w2 - 0.5) * 0.9 - (w1 - 0.5) * 0.4));
  vec3 V = normalize(cameraPosition - vWP);
  vec3 R = reflect(-V, n);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 4.0);
  vec3 col = mix(vec3(0.0, 0.012, 0.06), uSkyHor * 1.4, fres * 0.9);
  float spec = pow(max(dot(R, normalize(uMoon)), 0.0), 420.0);
  float glit = pow(max(dot(R, normalize(uMoon)), 0.0), 60.0) * step(0.86, fbm2(vWP.xz * 1.3 + uTime * 0.6));
  col += vec3(0.9, 0.95, 1.1) * (spec * 2.2 + glit * 0.9);
  // rivage bioluminescent
  vec2 duv = (vWP.xz + ${260 .toFixed(1)}) / ${(260*2).toFixed(1)};
  float depth = texture2D(tDepth, duv).r;
  float inside = step(0.0, duv.x) * step(duv.x, 1.0) * step(0.0, duv.y) * step(duv.y, 1.0);
  depth = mix(1.0, depth, inside);
  float shore = smoothstep(0.16, 0.0, depth);
  float wave = 0.5 + 0.5 * sin(depth * 60.0 - uTime * 1.6 + w1 * 6.0);
  col += vec3(0.08, 0.45, 1.6) * shore * (0.35 + wave * 0.8);
  col += vec3(0.6, 0.9, 2.0) * smoothstep(0.05, 0.0, depth) * smoothstep(0.55, 0.9, w2 + wave * 0.3);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`;function m_(s,t,e,n,i){let r=[],a=[],o=[],l=0,c=0,h=null;for(let d=s;d<=t+.001;d+=e){let f=Re(d),p=Re(d+.5)-Re(d-.5),x=Math.hypot(1,p),m=-p/x,g=1/x;h&&(c+=Math.hypot(d-h[0],f-h[1])),h=[d,f];let v=i(d);if(r.push(d-m*n,v,f-g*n,d+m*n,v,f+g*n),a.push(c/10,0,c/10,1),l>0){let b=(l-1)*2;o.push(b,b+1,b+2,b+1,b+3,b+2)}l++}let u=new de;return u.setAttribute("position",new qt(r,3)),u.setAttribute("uv",new qt(a,2)),u.setIndex(o),u.computeVertexNormals(),u}function $p(s,t){let e=new se,n={uTime:{value:0}},i=(A,D={})=>new Pe({uniforms:ei.merge([Nt.fog,D]),vertexShader:f_,fragmentShader:A,fog:!0}),r=i(Yp,{uTime:{value:0},uFall:{value:0}}),a=new Et(m_(ee.w0-2,ee.e0+2,1.5,7.5,A=>Pn(A)),r);e.add(a);let o=i(Yp,{uTime:{value:0},uFall:{value:1}}),l=ee.w0,c=Re(l),h=$t(l-6,c)-.5,u=new Fe(10,Math.max(6,h-Pn(l)),6,12),d=u.attributes.position;for(let A=0;A<d.count;A++){let D=d.getY(A),F=D/u.parameters.height+.5;d.setZ(A,-Math.pow(1-F,2)*.5-F*2.5)}u.computeVertexNormals();let f=new Et(u,o);f.rotation.y=Math.PI/2,f.position.set(l-1.5,(h+Pn(l))/2,c),e.add(f);let p=new de,x=[],m=[],g=[];for(let A=-1400;A<=1400;A+=20)g.push(A);g.forEach((A,D)=>{let F=Math.abs(A)<=260?vn(A)-26:150;if(x.push(F,0,A,2600,0,A),D>0){let P=(D-1)*2;m.push(P,P+2,P+1,P+1,P+2,P+3)}}),p.setAttribute("position",new qt(x,3)),p.setAttribute("uv",new qt(new Float32Array(x.length/3*2),2)),p.setIndex(m),p.computeVertexNormals();let v=256,b=new Uint8Array(v*v*4);for(let A=0;A<v;A++)for(let D=0;D<v;D++){let F=-260+(D+.5)/v*260*2,P=-260+(A+.5)/v*260*2,B=$t(F,P),z=Math.max(0,Math.min(1,-B/8)),H=(A*v+D)*4;b[H]=z*255,b[H+1]=b[H+2]=0,b[H+3]=255}let M=new $s(b,v,v);M.magFilter=M.minFilter=Rn,M.needsUpdate=!0;let E=i(p_,{uTime:{value:0},uMoon:{value:s.moon.clone()},uSkyHor:{value:new yt(.07,.045,.22)},tDepth:{value:M}}),S=new Et(p,E);S.frustumCulled=!1,e.add(S);let y=new be({color:new yt(.015,.05,.3),transparent:!0,opacity:.6,blending:Ke,depthWrite:!1,fog:!1}),_=new Cs(Ae.rPlat+2,Ae.rChasm-2,64,1);_.rotateX(-Math.PI/2);let R=new Et(_,y);R.position.set(Ae.x,-21,Ae.z),e.add(R);let w=[r,o,E];return{group:e,fallPos:new O(l-1,Pn(l),c),caveX:ee.e0,update(A){for(let D of w)D.uniforms.uTime.value=A}}}function aa(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new de;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Jp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Jp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new he(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Kp=4,jp=s=>{Kp=s};function Kc(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function g_(s,t,e,n,i){let r=Math.floor(s),a=Math.floor(t),o=s-r,l=t-a,c=o*o*(3-2*o),h=l*l*(3-2*l),u=(r%e+e)%e,d=(a%n+n)%n,f=(u+1)%e,p=(d+1)%n,x=Kc(u,d,i),m=Kc(f,d,i),g=Kc(u,p,i),v=Kc(f,p,i);return x+(m-x)*c+(g-x)*h+(x-m-g+v)*c*h}function Xe(s,t,e,n,i,r=e){let a=0,o=.5,l=0,c=e,h=r;for(let u=0;u<n;u++)a+=o*g_(s*c,t*h,c,h,i+u*13),l+=o,o*=.5,c*=2,h*=2;return a/l}function hi(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ui(s,{srgb:t=!0,repeat:e=!0}={}){let n=new Fi(s);return n.colorSpace=t?rn:Si,e&&(n.wrapS=n.wrapT=Ts),n.anisotropy=Kp,n.needsUpdate=!0,n}function x_(s,t,e){let n=hi(t,t),i=n.getContext("2d"),r=i.createImageData(t,t),a=r.data;for(let o=0;o<t;o++){let l=(o-1+t)%t*t,c=(o+1)%t*t,h=o*t;for(let u=0;u<t;u++){let d=(u-1+t)%t,f=(u+1)%t,p=(s[h+f]-s[h+d])*e,x=(s[c+u]-s[l+u])*e,m=-p,g=x,v=1,b=Math.hypot(m,g,v),M=(h+u)*4;a[M]=(m/b*.5+.5)*255,a[M+1]=(g/b*.5+.5)*255,a[M+2]=(v/b*.5+.5)*255,a[M+3]=255}}return i.putImageData(r,0,0),n}function ms(s,t,e,n){let i=hi(s,s),r=i.getContext("2d"),a=r.createImageData(s,s),o=a.data;for(let l=0,c=s*s;l<c;l++)o[l*4]=fe(t[l*3],0,1)*255,o[l*4+1]=fe(t[l*3+1],0,1)*255,o[l*4+2]=fe(t[l*3+2],0,1)*255,o[l*4+3]=255;return r.putImageData(a,0,0),{map:ui(i),normalMap:ui(x_(e,s,n),{srgb:!1}),canvas:i}}function od({size:s=512,cells:t=7,seed:e=1,tint:n=[.55,.56,.66],moss:i=.6,wet:r=0}={}){let a=Ve(e),o=t,l=s/o,c=new Float32Array(o*o),h=new Float32Array(o*o),u=new Float32Array(o*o*3),d=new Float32Array(o*o);for(let x=0;x<o;x++)for(let m=0;m<o;m++){let g=x*o+m;c[g]=(m+.22+a()*.56)*l,h[g]=(x+.22+a()*.56)*l;let v=.62+a()*.55,b=a();u[g*3]=n[0]*v*(b<.3?.88:b>.8?1.15:1),u[g*3+1]=n[1]*v*(b>.8?1:.97),u[g*3+2]=n[2]*v*(b<.3?1.15:b>.8?.84:1),d[g]=a()}let f=new Float32Array(s*s),p=new Float32Array(s*s*3);for(let x=0;x<s;x++)for(let m=0;m<s;m++){let g=m/s,v=x/s,b=m+(Xe(g,v,8,2,e+5)-.5)*l*.45,M=x+(Xe(g,v,8,2,e+9)-.5)*l*.45,E=Math.floor(b/l),S=Math.floor(M/l),y=1e9,_=1e9,R=0;for(let xt=-1;xt<=1;xt++)for(let Ut=-1;Ut<=1;Ut++){let kt=E+Ut,Mt=S+xt,Ht=(kt%o+o)%o,Ee=(Mt%o+o)%o,Xt=Ee*o+Ht,ne=c[Xt]+(kt-Ht)*l,ce=h[Xt]+(Mt-Ee)*l,ft=Math.hypot(b-ne,M-ce);ft<y?(_=y,y=ft,R=Xt):ft<_&&(_=ft)}let w=_-y,A=oe(1.2,l*.16,w),D=Xe(g,v,32,3,e+3),F=1-Math.pow(y/(l*.8),2)*.45,P=x*s+m,B=oe(.42,.72,Xe(g,v,4,3,e+11))*i;f[P]=A*(.55+.45*F+(d[R]-.5)*.25)+D*.18*A+(1-A)*D*.1;let z=u[R*3],H=u[R*3+1],X=u[R*3+2],G=(.42+.58*A)*(.8+.4*D)*(.85+.25*F);z*=G,H*=G,X*=G;let Y=B*(1-A)*.9+B*.25;z=z*(1-Y)+.1*Y,H=H*(1-Y)+.27*Y,X=X*(1-Y)+.11*Y;let Z=1-A,Ct=.05+B*.05,zt=.055+B*.15,nt=.07+B*.04;p[P*3]=z*(1-Z)+Ct*Z+r*.02,p[P*3+1]=H*(1-Z)+zt*Z+r*.02,p[P*3+2]=X*(1-Z)+nt*Z+r*.06}return ms(s,p,f,5.5)}function oa({size:s=512,rows:t=8,seed:e=2,tint:n=[.5,.52,.6],mortar:i=[.1,.1,.12],moss:r=.35,minW:a=.12,maxW:o=.3,bevel:l=8,varA:c=.45}={}){let h=Ve(e),u=s/t,d=[],f=[];for(let m=0;m<t;m++){let g=h()*s,v=[g],b=g;for(;;){let E=(a+h()*(o-a))*s;if(b+E>=g+s-a*s*.6){v.push(g+s);break}b+=E,v.push(b)}d.push(v);let M=[];for(let E=0;E<v.length-1;E++){let S=1-c/2+h()*c,y=h();M.push([n[0]*S*(y<.25?.9:y>.85?1.12:1),n[1]*S,n[2]*S*(y<.25?1.1:y>.85?.85:1),h()])}f.push(M)}let p=new Float32Array(s*s),x=new Float32Array(s*s*3);for(let m=0;m<s;m++)for(let g=0;g<s;g++){let v=g/s,b=m/s,M=(Xe(v,b,6,2,e+7)-.5)*10,E=(Xe(v,b,6,2,e+8)-.5)*6,S=((m+E)%s+s)%s,y=Math.min(t-1,Math.floor(S/u)),_=d[y],R=g+M;for(;R<_[0];)R+=s;for(;R>=_[0]+s;)R-=s;let w=0;for(;w<_.length-2&&R>=_[w+1];)w++;let A=Math.min(R-_[w],_[w+1]-R),D=Math.min(S-y*u,(y+1)*u-S),F=Math.min(A,D),P=oe(1,l,F),B=f[y][w],z=Xe(v,b,24,3,e+3),H=Xe(v,b,5,3,e+21),X=m*s+g;p[X]=P*(.7+(B[3]-.5)*.3)+z*.22*P;let G=(.5+.5*P)*(.75+.5*z),Y=oe(.5,.78,H)*r,Z=B[0]*G,Ct=B[1]*G,zt=B[2]*G;Z=Z*(1-Y)+.09*Y,Ct=Ct*(1-Y)+.24*Y,zt=zt*(1-Y)+.1*Y;let nt=1-P;x[X*3]=Z*(1-nt)+i[0]*nt,x[X*3+1]=Ct*(1-nt)+(i[1]+Y*.08)*nt,x[X*3+2]=zt*(1-nt)+i[2]*nt}return ms(s,x,p,4)}function Qp({size:s=512,seed:t=3,plaster:e=[.8,.76,.7],wood:n=[.2,.12,.075]}={}){let i=new Float32Array(s*s),r=new Float32Array(s*s*3),a=s/512,o=22*a,l=[[30,500,238,300],[274,300,482,500],[30,18,238,150],[482,18,274,150]].map(h=>h.map(u=>u*a));function c(h,u,d){let f=d[2]-d[0],p=d[3]-d[1],x=fe(((h-d[0])*f+(u-d[1])*p)/(f*f+p*p),0,1);return{d:Math.hypot(h-d[0]-f*x,u-d[1]-p*x),t:x}}for(let h=0;h<s;h++)for(let u=0;u<s;u++){let d=u/s,f=h/s,p=h*s+u,x=0,m=0,g=Math.min(Math.abs(u-11*a),Math.abs(u-256*a),Math.abs(u-(s+11*a))),v=Math.min(Math.abs(h-10*a),Math.abs(h-502*a),Math.abs(h-298*a)),b=1e9;g<o/2&&(b=g,m=f*30,x=1),v<o/2&&v<b+2&&(b=Math.min(b,v),m=d*30,x=1);for(let S of l){let y=c(u,h,S);y.d<o*.42&&(b=Math.min(b,y.d),m=y.t*25,x=1)}let M=Xe(d,f,16,4,t+1),E=Xe(d,f,4,3,t+2);if(x){let S=.5+.5*Math.sin(m*6+M*8),y=oe(0,o*.45,o/2-b),_=(.65+.35*S)*(.8+.4*M)*(.7+.3*y);r[p*3]=n[0]*_,r[p*3+1]=n[1]*_,r[p*3+2]=n[2]*_,i[p]=.75+.25*y+S*.05}else{let S=oe(.55,1,f)*.25+oe(.55,.8,E)*.2,y=(.86+.22*M)*(1-S);r[p*3]=e[0]*y,r[p*3+1]=e[1]*y,r[p*3+2]=e[2]*y*1.02,i[p]=.3+M*.12}}return ms(s,r,i,3)}function ld({size:s=512,rows:t=14,seed:e=4,tint:n=[.32,.25,.24],moss:i=.4,slate:r=!1}={}){let a=Ve(e),o=s/t,l=[],c=[];for(let d=0;d<t;d++){let f=d%2*.5*(r?30:44)+a()*6,p=[f],x=f;for(;;){let m=(r?26:36)+a()*(r?10:22);if(x+m>=f+s-12){p.push(f+s);break}x+=m,p.push(x)}l.push(p),c.push(p.map(()=>.65+a()*.5))}let h=new Float32Array(s*s),u=new Float32Array(s*s*3);for(let d=0;d<s;d++)for(let f=0;f<s;f++){let p=f/s,x=d/s,m=d*s+f,g=Math.floor(d/o),v=(d-g*o)/o,b=l[g],M=f;for(;M<b[0];)M+=s;for(;M>=b[0]+s;)M-=s;let E=0;for(;E<b.length-2&&M>=b[E+1];)E++;let S=Math.min(M-b[E],b[E+1]-M),y=1;if(r){let G=b[E+1]-b[E],Y=(M-b[E])/G*2-1,Z=1-.38*Y*Y;v>Z&&(y=0),S=Math.min(S,(Z-v)*o)}let _=Xe(p,x,24,3,e+2),R=Xe(p,x,4,3,e+6),w=oe(.5,3.5,S)*y,A=c[g][E],D=r?1:.85+.15*Math.sin(p*300+_*10),F=(.35+.65*v)*A*D*(.8+.4*_),P=oe(.52,.8,R)*i,B=n[0]*F,z=n[1]*F,H=n[2]*F;B=B*(1-P)+.08*P,z=z*(1-P)+.2*P,H=H*(1-P)+.09*P;let X=1-w;u[m*3]=B*(1-X)+.03*X,u[m*3+1]=z*(1-X)+.03*X,u[m*3+2]=H*(1-X)+.04*X,h[m]=(.2+.8*v)*w+_*.08}return ms(s,u,h,3.2)}function t0({size:s=256,seed:t=5,tint:e=[.36,.24,.15],boards:n=5}={}){let i=new Float32Array(s*s),r=new Float32Array(s*s*3),a=Ve(t),o=Array.from({length:n},()=>.7+a()*.45);for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=c/s,u=l/s,d=l*s+c,f=s/n,p=Math.floor(c/f),x=c-p*f,m=oe(.5,3,Math.min(x,f-x)),g=Xe(h,u,4,3,t+p*7,32),v=.75+.25*Math.sin(g*40+h*20),b=o[p]*v*(.45+.55*m);r[d*3]=e[0]*b,r[d*3+1]=e[1]*b,r[d*3+2]=e[2]*b,i[d]=m*(.8+.2*v)}return ms(s,r,i,3)}function e0({size:s=256,seed:t=6,tint:e=[.26,.2,.17]}={}){let n=new Float32Array(s*s),i=new Float32Array(s*s*3);for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=a/s,l=r/s,c=r*s+a,h=Xe(o,l,12,4,t,2),u=1-Math.abs(h*2-1),d=Xe(o,l,16,3,t+4),f=Math.pow(u,1.5)*.8+d*.2;n[c]=f;let p=.35+.75*f;i[c*3]=e[0]*p,i[c*3+1]=e[1]*p*(.95+d*.1),i[c*3+2]=e[2]*p}return ms(s,i,n,4)}function Co(s,{size:t=256,seed:e=7}={}){let n=new Float32Array(t*t),i=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=a/t,l=r/t,c=r*t+a,h=Xe(o,l,8,4,e),u=Xe(o,l,32,3,e+3),d=Xe(o,l,3,3,e+9),f,p,x,m;if(s==="grass"){let g=Xe(o,l,64,2,e+5,16),v=.55+.6*g*h+.2*u;f=.075*v,p=.16*v*(.9+d*.3),x=.085*v,m=g*.7+u*.3}else if(s==="dirt"){let g=oe(.62,.7,u),v=.6+.5*h;f=.27*v+g*.12,p=.2*v+g*.11,x=.18*v+g*.13,m=h*.5+g*.6}else if(s==="rock"){let g=1-Math.abs(Xe(o,l,6,3,e+11)*2-1),v=oe(.93,.985,g)*oe(.42,.62,Xe(o,l,4,2,e+21)),b=.5+.5*Math.sin((l*9+h*1.6)*Math.PI*2),M=(.5+.55*h+b*.12)*(1-v*.45),E=oe(.55,.75,d)*.6;f=.36*M*(1-E)+.08*E,p=.36*M*(1-E)+.2*E,x=.42*M*(1-E)+.1*E,m=h*.7+u*.35+b*.15-v*.22}else{let g=.5+.5*Math.sin((l*22+h*3)*Math.PI*2),v=.8+.25*u+g*.08;f=.5*v,p=.45*v,x=.44*v,m=g*.4+u*.3}i[c*3]=f,i[c*3+1]=p,i[c*3+2]=x,n[c]=m}return ms(t,i,n,s==="rock"?3.2:2.5)}function jc({arched:s=!1,w:t=64,h:e=96,warm:n=!0}={}){let i=hi(t,e),r=i.getContext("2d");r.clearRect(0,0,t,e),r.save(),r.beginPath(),s?(r.moveTo(0,e),r.lineTo(0,t/2),r.arc(t/2,t/2,t/2,Math.PI,0),r.lineTo(t,e),r.closePath()):r.rect(0,0,t,e),r.clip(),r.fillStyle="#1a0d06",r.fillRect(0,0,t,e);let a=r.createRadialGradient(t/2,e*.55,2,t/2,e*.55,e*.7);n?(a.addColorStop(0,"#fff2b8"),a.addColorStop(.45,"#ffc456"),a.addColorStop(1,"#d9661a")):(a.addColorStop(0,"#e6f6ff"),a.addColorStop(.5,"#6fc0ff"),a.addColorStop(1,"#1f55d8")),r.fillStyle=a,r.fillRect(5,5,t-10,e-10),r.strokeStyle="rgba(40,18,6,0.85)",r.lineWidth=1.2;for(let l=-e;l<t+e;l+=12)r.beginPath(),r.moveTo(l,0),r.lineTo(l+e,e),r.stroke(),r.beginPath(),r.moveTo(l,e),r.lineTo(l+e,0),r.stroke();return r.fillStyle="#21110a",r.fillRect(t/2-3,0,6,e),r.fillRect(0,e*.52,t,6),r.restore(),s?(r.lineWidth=5,r.strokeStyle="#21110a",r.beginPath(),r.moveTo(2.5,e),r.lineTo(2.5,t/2),r.arc(t/2,t/2,t/2-2.5,Math.PI,0),r.lineTo(t-2.5,e),r.stroke()):(r.lineWidth=6,r.strokeStyle="#21110a",r.strokeRect(0,0,t,e)),ui(i,{repeat:!1})}function n0(s=64,t=1){let e=hi(s,s),n=e.getContext("2d"),i=n.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25*t,"rgba(255,255,255,0.55)"),i.addColorStop(.6,"rgba(255,255,255,0.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,s,s),ui(e,{repeat:!1,srgb:!1})}function i0(s=9){let n=hi(256,128),i=n.getContext("2d"),r=hi(256,128),a=r.getContext("2d");i.fillStyle="#9a9a9a",i.fillRect(0,0,256,128),a.fillStyle="#2a2a2a",a.fillRect(0,0,256,128);let o=Ve(s);for(let c=0;c<46;c++){let h=o()*256,u=10+o()*102,d=3+o()*8*(1-u/128*.6);for(let f of[-256,0,256])i.fillStyle="#ffffff",i.beginPath(),i.ellipse(h+f,u,d*1.3,d,0,0,Math.PI*2),i.fill(),a.fillStyle="#ffffff",a.beginPath(),a.ellipse(h+f,u,d*1.3,d,0,0,Math.PI*2),a.fill()}let l=i.createLinearGradient(0,0,0,128);return l.addColorStop(0,"rgba(255,255,255,0.15)"),l.addColorStop(1,"rgba(0,0,0,0.35)"),i.fillStyle=l,i.fillRect(0,0,256,128),{map:ui(n),emissive:ui(r)}}function cd(s="grass",t=10){let n=hi(128,128),i=n.getContext("2d"),r=Ve(t);if(i.clearRect(0,0,128,128),s==="grass")for(let a=0;a<22;a++){let o=14+r()*100,l=128*(.45+r()*.5),c=(r()-.5)*50,h=2.5+r()*3,u=i.createLinearGradient(0,128,0,128-l);u.addColorStop(0,"#0d2410"),u.addColorStop(.6,"#2e6a33"),u.addColorStop(1,"#6fae5b"),i.fillStyle=u,i.beginPath(),i.moveTo(o-h,128),i.quadraticCurveTo(o+c*.3,128-l*.6,o+c,128-l),i.quadraticCurveTo(o+c*.3+h*.5,128-l*.6,o+h,128),i.fill()}else for(let a=0;a<5;a++){let o=-Math.PI/2+(a-2)*.42,l=128*(.5+r()*.4),c=128/2,h=128;i.strokeStyle="#2a5a2a",i.lineWidth=2,i.beginPath(),i.moveTo(c,h);let u=c+Math.cos(o)*l,d=h+Math.sin(o)*l;i.quadraticCurveTo(c+Math.cos(o)*l*.5,h+Math.sin(o)*l*.7,u,d),i.stroke();for(let f=1;f<12;f++){let p=f/12,x=c+(u-c)*p,m=h+(d-h)*p-Math.sin(p*Math.PI)*6,g=(1-p)*16+3;i.fillStyle=f%2?"#3f8a45":"#2f7035";for(let v of[-1,1])i.beginPath(),i.moveTo(x,m),i.lineTo(x+Math.cos(o+v*1.2)*g,m+Math.sin(o+v*1.2)*g),i.lineTo(x+Math.cos(o)*4,m+Math.sin(o)*4),i.fill()}}return ui(n,{repeat:!1})}function s0(s=256,t=12){let e=hi(s,s),n=e.getContext("2d"),i=n.createImageData(s,s),r=i.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=o/s,c=a/s,h=(a*s+o)*4;r[h]=Xe(l,c,4,5,t)*255,r[h+1]=Xe(l,c,16,3,t+5)*255,r[h+2]=Xe(l,c,64,2,t+9)*255,r[h+3]=255}return n.putImageData(i,0,0),ui(e,{srgb:!1})}function r0(){let e=hi(128,256),n=e.getContext("2d");return n.clearRect(0,0,128,256),n.fillStyle="#16205e",n.beginPath(),n.moveTo(0,0),n.lineTo(128,0),n.lineTo(128,216),n.lineTo(128/2,256),n.lineTo(0,216),n.closePath(),n.fill(),n.strokeStyle="#d6a740",n.lineWidth=6,n.beginPath(),n.moveTo(8,4),n.lineTo(8,212),n.lineTo(128/2,246),n.lineTo(120,212),n.lineTo(120,4),n.stroke(),n.fillStyle="#f1c75a",n.beginPath(),n.arc(128/2,100,34,0,Math.PI*2),n.fill(),n.fillStyle="#16205e",n.beginPath(),n.arc(128/2+14,92,30,0,Math.PI*2),n.fill(),n.fillStyle="#f1c75a",v_(n,128/2+16,160,14,6),ui(e,{repeat:!1})}function v_(s,t,e,n,i){s.beginPath();for(let r=0;r<8;r++){let a=r*Math.PI/4-Math.PI/2,o=r%2?i:n;s.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}s.closePath(),s.fill()}function a0(s,{w:t=256,h:e=80,font:n="700 30px Cinzel, Georgia, serif",color:i="#f0d9a0",bg:r="#3a2616",arrow:a=0}={}){let o=hi(t,e),l=o.getContext("2d");l.fillStyle=r,l.fillRect(0,0,t,e);for(let h=0;h<4;h++)l.fillStyle=`rgba(0,0,0,${.08+h*.03})`,l.fillRect(0,e/4*h,t,2);l.strokeStyle="#1b1009",l.lineWidth=6,l.strokeRect(3,3,t-6,e-6),l.fillStyle=i,l.font=n,l.textAlign="center",l.textBaseline="middle";let c=s;return a===-1&&(c="\u2039 "+s),a===1&&(c=s+" \u203A"),l.fillText(c,t/2,e/2+2,t-20),ui(o,{repeat:!1})}function o0(){let t=hi(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="#2a2a30";for(let n=0;n<4;n++)e.fillRect(n*32+12,0,8,128),e.fillRect(0,n*32+12,128,8);return ui(t)}function hd(s="#7a1f2b",t="#d8c7a0"){let n=hi(128,128),i=n.getContext("2d");for(let r=0;r<8;r++)i.fillStyle=r%2?s:t,i.fillRect(r*16,0,16,128);i.fillStyle="rgba(0,0,0,0.15)";for(let r=0;r<40;r++)i.fillRect(Math.random()*128,Math.random()*128,2,6);return ui(n)}function Qc(s=[.15,.18,.5],t=14,e=.7){let i=new Float32Array(49152),r=new Float32Array(16384);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=o/128,c=a/128,h=a*128+o,u=Xe(l,c,6,4,t),d=Xe(l,c,24,2,t+3),f=1-e*.5+e*u+d*.15;i[h*3]=s[0]*f,i[h*3+1]=s[1]*f,i[h*3+2]=s[2]*f*1.05,r[h]=u}return ms(128,i,r,2)}function l0(s=[.85,.85,.95],t=15){let n=new Float32Array(49152),i=new Float32Array(16384);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=a/128,l=r/128,c=r*128+a,h=Xe(o,l,24,3,t,2),u=.55+.6*h;n[c*3]=s[0]*u,n[c*3+1]=s[1]*u,n[c*3+2]=s[2]*u,i[c]=h}return ms(128,n,i,3)}var K2=new O(0,1,0),h0=new Me,eh=new Cn,nh=new vi,u0=new O,d0=new O;function Po(s,t=0,e=0,n=0,i=0,r=0,a=0,o=1,l=o,c=o){return nh.set(r,i,a,"YXZ"),eh.setFromEuler(nh),d0.set(t,e,n),u0.set(o,l,c),h0.compose(d0,eh,u0),s.applyMatrix4(h0)}function yn(s,t,e,n=0,i=1,r=0,a=0){return nh.set(r,n,a,"YXZ"),eh.setFromEuler(nh),new Me().compose(new O(s,t,e),eh.clone(),new O(i,i,i))}function gt(s,t,e,{tile:n=2,tileV:i=0,baseY:r=0,u0:a=!0}={}){let o=new Le(s,t,e);o.translate(0,t/2+r,0);let l=o.attributes.position,c=o.attributes.normal,h=o.attributes.uv,u=i||n;for(let d=0;d<l.count;d++){let f=l.getX(d),p=l.getY(d),x=l.getZ(d),m=Math.abs(c.getX(d));Math.abs(c.getY(d))>.5?h.setXY(d,f/n,x/n):m>.5?h.setXY(d,(x+(a?e/2:0))/n,(p-r)/u):h.setXY(d,(f+(a?s/2:0))/n,(p-r)/u)}return o}function zn(s,t=2){let e=s.attributes.position,n=s.attributes.normal,i=s.attributes.uv;i||(i=new he(new Float32Array(e.count*2),2),s.setAttribute("uv",i));for(let r=0;r<e.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=e.getX(r),h=e.getY(r),u=e.getZ(r);o>=a&&o>=l?i.setXY(r,c/t,u/t):a>=l?i.setXY(r,u/t,h/t):i.setXY(r,c/t,h/t)}return s}function jt(s,t,e,n=12,{tile:i=2,baseY:r=0,open:a=!1}={}){let o=new pn(s,t,e,n,1,a);o.translate(0,e/2+r,0);let l=o.attributes.uv,c=Math.PI*2*Math.max(s,t);for(let h=0;h<l.count;h++)l.setXY(h,l.getX(h)*c/i,l.getY(h)*e/i);return o}function Jn(s,t,e=12,{tile:n=2,baseY:i=0}={}){let r=new wn(s,t,e,3,!0);r.translate(0,t/2+i,0);let a=r.attributes.uv,o=Math.hypot(s,t);for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*Math.PI*2*s/n,a.getY(l)*o/n);return r}function di(s,t,e,n=7,i=10){let r=new Wr(s),a=new to(r,i,1,n,!1),o=a.attributes.position,l=a.attributes.normal,c=a.attributes.uv,h=r.getLength(),u=new O;for(let d=0;d<=i;d++){let f=d/i,p=re(t,e,Math.pow(f,.9));r.getPointAt(f,u);for(let x=0;x<=n;x++){let m=d*(n+1)+x;o.setXYZ(m,u.x+l.getX(m)*p,u.y+l.getY(m)*p,u.z+l.getZ(m)*p),c.setXY(m,x/n*Math.max(1,Math.round(t*6)),f*h/1.5)}}return a}function f0(s,t=!1){s.index&&(s=s.toNonIndexed());for(let e of Object.keys(s.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&!(t&&e==="color")&&s.deleteAttribute(e);return s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new he(new Float32Array(s.attributes.position.count*2),2)),s.morphAttributes={},s.clearGroups(),s}function _n(s,t=!1){return aa(s.map(e=>f0(e,t)),!1)}var si=class{constructor(){this.map=new Map}add(t,e,n){n&&e.applyMatrix4(n);let i=this.map.get(t);return i||this.map.set(t,i=[]),i.push(f0(e)),e}build(t,{castShadow:e=!1,name:n=""}={}){let i=new se;i.name=n;for(let[r,a]of this.map){if(!t[r]){console.warn("mat\xE9riau manquant",r);continue}let o=aa(a,!1);o.computeBoundingSphere();let l=new Et(o,t[r]);l.castShadow=e&&r!=="window"&&r!=="windowArch",l.receiveShadow=!0,i.add(l)}return i}};function Lo(s,t=6978815,e=2.6,n=.55){let i=s.onBeforeCompile;return s.onBeforeCompile=(r,a)=>{i&&i(r,a),r.uniforms.uRimColor={value:new yt(t).multiplyScalar(n)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += uRimColor * pow(rimF, ${e.toFixed(2)}); }`)},s.customProgramCacheKey=()=>"rim"+e+(s.userData.key||""),s}function ud(s,t=.8){return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        mat3 mN = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          mN = mN * mat3(instanceMatrix);
        #endif
        vWN = normalize(mN * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <map_fragment>",`#include <map_fragment>
        float mossK = smoothstep(0.35, 0.8, vWN.y) * ${t.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.2, 0.09) * (0.7 + 0.6 * diffuseColor.g * 3.0), mossK);`)},s.customProgramCacheKey=()=>"moss"+t,s}function p0(s,t){jp(Math.min(8,s.capabilities.getMaxAnisotropy()));let e={};return{T:e,steps:[()=>{e.cobble=od({seed:1,tint:[.5,.52,.64]})},()=>{e.cobbleBlue=od({seed:31,cells:8,tint:[.32,.42,.85],moss:.15,wet:1})},()=>{e.stone=oa({seed:2,tint:[.52,.53,.6]})},()=>{e.castle=oa({seed:22,rows:10,tint:[.42,.47,.66],moss:.15,varA:.35})},()=>{e.bridge=oa({seed:23,rows:7,tint:[.36,.37,.4],moss:.55,mortar:[.06,.07,.07]})},()=>{e.hamlet=oa({seed:24,rows:9,tint:[.56,.56,.62],mortar:[.16,.16,.18],moss:.3,varA:.6,minW:.1,maxW:.22})},()=>{e.lhStone=oa({seed:25,rows:9,tint:[.5,.45,.5],moss:.25,varA:.55})},()=>{e.timber=Qp({seed:3})},()=>{e.shingle=ld({seed:4}),e.slate=ld({seed:41,rows:18,tint:[.16,.18,.27],moss:.08,slate:!0})},()=>{e.planks=t0({seed:5}),e.bark=e0({seed:6})},()=>{e.grass=Co("grass",{seed:7}),e.dirt=Co("dirt",{seed:8})},()=>{e.rock=Co("rock",{seed:9,size:512}),e.sand=Co("sand",{seed:10})},()=>{e.window=jc({}),e.windowArch=jc({arched:!0}),e.windowBlue=jc({arched:!0,warm:!1}),e.glow=n0(64),e.mush=i0(),e.grassBlade=cd("grass"),e.fern=cd("fern",4),e.noise=s0(),e.banner=r0(),e.grid=o0(),e.stripeA=hd("#7a1f2b","#d8c7a0"),e.stripeB=hd("#1f3f7a","#d8c7a0"),e.hat=Qc([.13,.15,.48],14,.9),e.robe=Qc([.1,.12,.38],16,.6),e.beard=l0([.86,.86,.98]),e.moss=Qc([.12,.2,.12],18,.8)}]}}function m0(s){let t=r=>new ct(r,r),e=r=>new $e(r),n={cobble:e({map:s.cobble.map,normalMap:s.cobble.normalMap,normalScale:t(1.5),roughness:.5,metalness:.05,envMapIntensity:1.3}),cobbleBlue:e({map:s.cobbleBlue.map,normalMap:s.cobbleBlue.normalMap,normalScale:t(1.6),roughness:.3,metalness:.2,envMapIntensity:1.2,emissive:662112,emissiveIntensity:.12}),stone:e({map:s.stone.map,normalMap:s.stone.normalMap,normalScale:t(1.3),roughness:.75}),stoneFound:e({map:s.stone.map,normalMap:s.stone.normalMap,roughness:.8,color:9079446}),castle:e({map:s.castle.map,normalMap:s.castle.normalMap,normalScale:t(1.2),roughness:.7,color:12109055}),bridge:e({map:s.bridge.map,normalMap:s.bridge.normalMap,normalScale:t(1.5),roughness:.85}),hamlet:e({map:s.hamlet.map,normalMap:s.hamlet.normalMap,normalScale:t(1.5),roughness:.75}),lhStone:e({map:s.lhStone.map,normalMap:s.lhStone.normalMap,normalScale:t(1.4),roughness:.75}),plaster:e({map:s.timber.map,normalMap:s.timber.normalMap,roughness:.85}),beam:e({map:s.planks.map,color:4861984,roughness:.85}),wood:e({map:s.planks.map,normalMap:s.planks.normalMap,color:10518624,roughness:.8}),door:e({map:s.planks.map,normalMap:s.planks.normalMap,color:6965813,roughness:.75}),roof:e({map:s.shingle.map,normalMap:s.shingle.normalMap,normalScale:t(1.4),roughness:.8}),slate:e({map:s.slate.map,normalMap:s.slate.normalMap,normalScale:t(1.2),roughness:.5,metalness:.15,color:13160703}),window:e({color:0,emissive:16777215,emissiveMap:s.window,emissiveIntensity:2.4,roughness:1}),windowArch:e({map:s.windowArch,color:0,emissive:16777215,emissiveMap:s.windowArch,emissiveIntensity:2.6,alphaTest:.5,roughness:1}),windowBlue:e({map:s.windowBlue,color:0,emissive:16777215,emissiveMap:s.windowBlue,emissiveIntensity:2.2,alphaTest:.5}),windowDark:e({color:724252,roughness:.15,metalness:.7,envMapIntensity:2}),glassWarm:e({color:0,emissive:16756810,emissiveIntensity:3.4}),glassBlue:e({color:0,emissive:4884223,emissiveIntensity:2.6}),glassGreen:e({color:0,emissive:3997578,emissiveIntensity:4}),fire:e({color:0,emissive:16738842,emissiveIntensity:5}),ember:e({color:0,emissive:16734736,emissiveIntensity:3}),iron:e({color:2368812,roughness:.45,metalness:.85,envMapIntensity:1.5}),gold:e({color:14198336,roughness:.35,metalness:1}),bark:e({map:s.bark.map,normalMap:s.bark.normalMap,normalScale:t(1.6),roughness:.9,color:10128e3}),pine:e({color:1456688,roughness:.85,flatShading:!0}),leaves:e({color:1849924,roughness:.85,flatShading:!0}),leavesDark:e({color:1323050,roughness:.9,flatShading:!0}),rock:ud(e({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:t(1.4),roughness:.85,color:11578040}),.85),rockBare:e({map:s.rock.map,normalMap:s.rock.normalMap,roughness:.85,color:10131112}),straw:e({color:12098136,roughness:.95,map:s.bark.map}),hay:e({color:12887136,roughness:1}),clothRed:e({map:s.stripeA,roughness:.9,side:Oe}),clothBlue:e({map:s.stripeB,roughness:.9,side:Oe}),banner:e({map:s.banner,roughness:.9,side:Oe,alphaTest:.5}),grid:e({map:s.grid,transparent:!1,alphaTest:.5,metalness:.7,roughness:.5,side:Oe}),dark:e({color:131589,roughness:1}),water:e({color:662080,roughness:.1,metalness:.3,emissive:666240,emissiveIntensity:.6}),mushStem:e({color:14209736,roughness:.6,emissive:3813205,emissiveIntensity:.8}),apple:e({color:9050650,roughness:.5}),cloth:e({color:5917290,roughness:.9}),bone:e({color:14209216,roughness:.7}),rune:e({color:1052696,emissive:5814527,emissiveIntensity:2.5})},i={purple:10112511,blue:3112447,pink:16732080,green:3014538};for(let[r,a]of Object.entries(i)){let o=new yt(a);n["mush_"+r]=e({map:s.mush.map,color:o,emissive:o.clone().lerp(new yt(1,1,1),.25),emissiveMap:s.mush.emissive,emissiveIntensity:2.2,roughness:.4})}n.flowerA=e({color:16735386,roughness:.7,emissive:5900840,emissiveIntensity:.7}),n.flowerB=e({color:16765514,roughness:.7,emissive:4861952,emissiveIntensity:.6}),n.flowerC=e({color:13154559,roughness:.7,emissive:2759258,emissiveIntensity:.6}),n.terracotta=e({color:9062958,roughness:.85}),n.rope=e({color:3812384,roughness:.9}),n.linen=e({color:14209732,roughness:.9,side:Oe}),n.puddle=e({color:263692,roughness:.12,metalness:0,envMapIntensity:2.4}),n.pumpkin=e({color:14181404,roughness:.6}),n.cabbage=e({color:4880954,roughness:.8}),n.sack=e({color:8022606,roughness:.95}),n.grass=new $e({map:s.grassBlade,alphaTest:.45,side:Oe,roughness:.9,color:10137760}),n.fern=new $e({map:s.fern,alphaTest:.45,side:Oe,roughness:.9,color:9087120});for(let r of["pine","leaves","leavesDark"])Lo(n[r],3824895,2.2,.22);n.pine.vertexColors=!0;for(let r of["stone","castle","plaster","roof","slate","hamlet","lhStone","bridge"])n[r].userData.key=r,Lo(n[r],5267711,3,.18);return n}var ye={colliders:[],surfaces:[],lights:[],glows:[],smokes:[],fires:[],sounds:[],anim:[],lamps:[]},hr=12,g0=Math.ceil(520/hr)+2,th=new Map;function dd(s,t,e,n,i){for(let r=Math.floor((t+260)/hr);r<=Math.floor((n+260)/hr);r++)for(let a=Math.floor((e+260)/hr);a<=Math.floor((i+260)/hr);a++){let o=a*g0+r;th.has(o)||th.set(o,[]),th.get(o).push(s)}}function _e(s,t,e,n={}){let i={t:"c",x:s,z:t,r:e,...n};return ye.colliders.push(i),dd(i,s-e,t-e,s+e,t+e),i}function ze(s,t,e,n,i=0,r={}){let a={t:"b",x:s,z:t,hx:e,hz:n,c:Math.cos(i),s:Math.sin(i),...r},o=Math.hypot(e,n);return ye.colliders.push(a),dd(a,s-o,t-o,s+o,t+o),a}function fd(s,t,e,n,i,r=!1){let a={t:"canopy",x:s,z:t,r:e,y0:n,y1:i,cone:r};return dd(a,s-e,t-e,s+e,t+e),a}function x0(s,t,e){for(let n of ur(s,e)){if(n.t!=="canopy"||t<n.y0||t>n.y1)continue;let i=n.cone?n.r*(1-(t-n.y0)/(n.y1-n.y0))+.5:n.r;if(Math.hypot(s-n.x,e-n.z)<i)return!0}return!1}function ur(s,t){let e=Math.floor((s+260)/hr),n=Math.floor((t+260)/hr);return th.get(n*g0+e)||[]}function Io(s,t,e=0){for(let n=0;n<2;n++){let i=ur(s.x,s.z),r=e<-60;for(let a of i)if(!(a.dead||a.t==="canopy"||r!==!!a.cave)&&!(a.ymax!==void 0&&e>a.ymax)&&!(a.ymin!==void 0&&e<a.ymin))if(a.t==="c"){let o=s.x-a.x,l=s.z-a.z,c=Math.hypot(o,l),h=a.r+t;c<h&&c>1e-5&&(s.x=a.x+o/c*h,s.z=a.z+l/c*h)}else{let o=s.x-a.x,l=s.z-a.z,c=o*a.c-l*a.s,h=o*a.s+l*a.c,u=Math.max(-a.hx,Math.min(a.hx,c)),d=Math.max(-a.hz,Math.min(a.hz,h)),f=c-u,p=h-d,x=Math.hypot(f,p),m=c,g=h;if(x<1e-5){let v=a.hx-Math.abs(c),b=a.hz-Math.abs(h);v<b?m=Math.sign(c||1)*(a.hx+t):g=Math.sign(h||1)*(a.hz+t)}else if(x<t)m=u+f/x*t,g=d+p/x*t;else continue;s.x=a.x+m*a.c+g*a.s,s.z=a.z-m*a.s+g*a.c}}return s}function v0(s,t,e,n,i){let r=Math.ceil(Math.hypot(e-s,n-t)/1);for(let a=1;a<=r;a++){let o=a/r,l=re(s,e,o),c=re(t,n,o);for(let h of ur(l,c))if(!(h.dead||h.low||h.t==="canopy"||i<-60!=!!h.cave)&&!(h.ymax!==void 0&&i>h.ymax)&&!(h.ymin!==void 0&&i<h.ymin))if(h.t==="c"){if(Math.hypot(l-h.x,c-h.z)<h.r)return o}else{let u=l-h.x,d=c-h.z,f=u*h.c-d*h.s,p=u*h.s+d*h.c;if(Math.abs(f)<h.hx&&Math.abs(p)<h.hz)return o}}return 1}function Do(s,t,e,n,i,r,a=r,o="stone"){ye.surfaces.push({x:s,z:t,hx:e,hz:n,c:Math.cos(i),s:Math.sin(i),y0:r,y1:a,mat:o})}function ih(s,t,e){let n=null;for(let i of ye.surfaces){let r=s-i.x,a=t-i.z,o=r*i.c-a*i.s,l=r*i.s+a*i.c;if(Math.abs(o)<=i.hx&&Math.abs(l)<=i.hz){let c=re(i.y0,i.y1,(l+i.hz)/(2*i.hz));e>=c-1.6&&(!n||c>n.y)&&(n={y:c,mat:i.mat})}}return n}function qe(s,t,e,n,i=6,r=12,a=.15,o=1){let l={x:s,y:t,z:e,color:new yt(n),intensity:i,range:r,flicker:a,prio:o,phase:Math.random()*100,on:!0};return ye.lights.push(l),l}function Os(s,t,e,n,i,r=1){ye.glows.push({x:s,y:t,z:e,size:n,color:new yt(i).multiplyScalar(r)})}function sh(s,t){let e=Ve(t.seed||1),n=yn(t.x,t.y,t.z,t.ry),i=(X,G)=>s.add(X,G,n),r=t.w,a=t.d,o=t.floors||2,l=t.style==="stone",c=l?t.stoneKey||"hamlet":"plaster",h=3.3,u=3;i("stoneFound",gt(r+.5,.7,a+.5,{tile:2,baseY:-.45})),i(l||t.stoneBase?l?c:"stone":"plaster",gt(r,h,a,{tile:l||t.stoneBase?2.6:3,tileV:l||t.stoneBase?2.6:h}));let d=h,f=r,p=a,x=[{y:0,w:r,d:a}];for(let X=1;X<o;X++){if(l||(p+=.7),i("beam",gt(f+.12,.3,p+.12,{baseY:d-.08})),i(c,gt(f,u,p,{tile:l?2.6:3,tileV:l?2.6:u,baseY:d})),!l)for(let G of[-1,1])for(let Y of[-1,1])i("beam",gt(.28,u,.28,{baseY:d}).translate(G*(f/2-.1),0,Y*(p/2-.1)));x.push({y:d,w:f,d:p}),d+=u}let m=t.gable==="front",g=(m?p:f)+.8,v=(m?f:p)+1,b=v/2,M=t.pitch||.92,E=b*Math.tan(M),S=b/Math.cos(M)+.12,y=[],_=gt(g,.24,S,{tile:2.2});_.translate(0,-.12,0);let R=_.clone();Po(R,0,0,0,0,-M),R.translate(0,d+E/2+.04,-b/2);let w=R.clone().rotateY(Math.PI);y.push(["roof",R],["roof",w]);let A=new Vn([new ct(-(v-1)/2,0),new ct((v-1)/2,0),new ct(0,E*(v-1)/v)]),D=new Oi(A,{depth:g-.8,bevelEnabled:!1});D.rotateY(Math.PI/2),D.translate(-(g-.8)/2,d,0),zn(D,3),y.push([l?c:"plaster",D]),y.push(["beam",gt(g+.1,.22,.3,{baseY:d+E-.05})]);for(let[X,G]of y)m&&G.rotateY(Math.PI/2),i(X,G);if(t.chimney!==!1&&e()<.75){let X=(e()-.5)*(m?f*.4:g*.5),G=m?0:-b*.35,Y=gt(.9,E+1.6,.9,{tile:1.6,baseY:d+E*.3});m?Y.translate(G,0,X):Y.translate(X,0,G),i("stone",Y);let Z=new O(m?G:X,d+E*1.3+1.7,m?X:G).applyMatrix4(n);ye.smokes.push({x:Z.x,y:Z.y,z:Z.z})}let F=t.lit??.75,P=[],B=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]];x.forEach((X,G)=>{for(let Y=0;Y<4;Y++){let Z=Y<2?X.w:X.d,Ct=Y<2?X.d/2:X.w/2,zt=Math.max(1,Math.floor(Z/(Y<2?2.7:3.2)));for(let nt=0;nt<zt;nt++){let xt=-Z/2+(nt+.5)*Z/zt;if(G===0&&Y===0&&Math.abs(xt-(t.doorX||0))<1.3||Y===1&&e()<.4||Y>=2&&e()<.35)continue;let Ut=X.y+(G===0?1.15:.95);P.push({fIdx:Y,along:xt,wy:Ut,half:Ct,isLit:e()<F,shutter:e()<.45,big:G>0&&e()<.3})}}});for(let X of P){let G=B[X.fIdx],Y=X.big?1.1:.85,Z=X.big?1.35:1.15,Ct=Math.atan2(G[0],G[2]),zt=G[0]!==0?G[0]*(X.half+.04):X.along,nt=G[2]!==0?G[2]*(X.half+.04):X.along,xt=yn(zt,X.wy,nt,Ct),Ut=new Fe(Y,Z);Ut.translate(0,Z/2,0),i(X.isLit?"window":"windowDark",Ut.applyMatrix4(xt));let kt=[gt(Y+.24,.14,.14,{baseY:-.12}),gt(Y+.24,.12,.12,{baseY:Z}),gt(.12,Z,.12).translate(-Y/2-.06,0,0),gt(.12,Z,.12).translate(Y/2+.06,0,0)];kt[0].translate(0,0,.08);for(let Mt of kt)i("beam",Mt.applyMatrix4(xt));if(!l&&X.wy<7&&e()<.38){i("wood",gt(Y+.34,.26,.3,{tile:1,baseY:-.42}).translate(0,0,.2).applyMatrix4(xt));let Mt=["flowerA","flowerB","flowerC"][Math.floor(e()*3)],Ht=4+Math.floor(e()*3);for(let Ee=0;Ee<Ht;Ee++){let Xt=-Y/2+(Ee+.5)*Y/Ht,ne=-.13+e()*.06;i("leavesDark",new sn(.11,0).translate(Xt,ne-.03,.22).applyMatrix4(xt)),i(Mt,new sn(.065,0).translate(Xt+(e()-.5)*.1,ne+.07,.26+(e()-.5)*.08).applyMatrix4(xt))}}if(X.shutter)for(let Mt of[-1,1]){let Ht=gt(Y*.55,Z,.06,{tile:1});Ht.translate(Mt*Y*.27,0,0),Po(Ht,Mt*(Y/2+.06),0,.03,Mt*1.9),i("door",Ht.applyMatrix4(xt))}if(X.isLit&&X.fIdx===0&&e()<.5){let Mt=new O(zt,X.wy+Z/2,nt+1.2).applyMatrix4(n);ye.lights.push({x:Mt.x,y:Mt.y,z:Mt.z,color:new yt(16754253),intensity:2.2,range:7,flicker:.05,prio:.6,phase:Math.random()*9,on:!0})}}let z=t.doorX||0;i("door",gt(1.3,2.3,.14,{tile:1.3}).translate(z,0,a/2+.02)),i("stone",gt(1.8,.3,.3,{tile:1}).translate(z,2.3,a/2+.08)),i("stoneFound",gt(1.8,.22,.7,{tile:1}).translate(z,0,a/2+.3)),i("iron",gt(.9,.06,.04).translate(z-.1,.6,a/2+.1)),i("iron",gt(.9,.06,.04).translate(z-.1,1.7,a/2+.1)),t.lantern!==!1&&e()<(t.lanternP??.6)&&rh(s,n,z+1.1,2.5,a/2+.05,t.lanternColor||"warm");for(let X of[-1,1]){if(e()>.42)continue;let G=z+X*1.25,Y=a/2+.38,Z=.8+e()*.5;i("terracotta",jt(.2*Z,.15*Z,.38*Z,8).translate(G,0,Y)),i("leavesDark",new sn(.27*Z,0).scale(1,1.15,1).translate(G,.52*Z,Y)),e()<.6&&i(["flowerA","flowerB","flowerC"][Math.floor(e()*3)],new sn(.08*Z,0).translate(G+.1,.72*Z,Y+.08))}let H=new O(0,0,0).applyMatrix4(n);return ze(H.x,H.z,r/2+.1,a/2+.1,t.ry),{T:n,top:d+E}}function rh(s,t,e,n,i,r="warm"){let a=r==="blue"?"glassBlue":r==="green"?"glassGreen":"glassWarm",o=new Me().makeTranslation(e,n,i);t&&o.premultiply(t),s.add("iron",gt(.06,.06,.5).translate(0,.35,.25),o),s.add("iron",gt(.34,.05,.34).translate(0,-.2,.5),o),s.add(a,gt(.26,.38,.26).translate(0,-.15,.5),o),s.add("iron",Jn(.26,.22,4).rotateY(Math.PI/4).translate(0,.22,.5),o);let l=new O(0,0,.5).applyMatrix4(o),c=r==="blue"?4884223:r==="green"?3997578:16752704;qe(l.x,l.y,l.z,c,r==="warm"?5:6,10,r==="warm"?.18:.05,1.2),Os(l.x,null,l.z,6,c,.5)}function dr(s,t){let{x:e,y:n,z:i,r,h:a}=t,o=yn(e,n,i,t.ry||0),l=(f,p)=>s.add(f,p,o),c=Ve(t.seed||7),h=r*(1-(t.taper||0));if(l(t.mat||"stone",jt(h,r,a,t.seg||18,{tile:2.4,open:!0,baseY:-.5})),l(t.mat||"stone",jt(r+.15,r+.25,.8,t.seg||18,{tile:1.5,baseY:-.5})),l(t.mat||"stone",jt(h+.35,h+.2,.7,t.seg||18,{tile:1.2,baseY:a-1.2})),t.crenel){for(let p=0;p<12;p++){let x=p/12*Math.PI*2;l(t.mat||"stone",gt(.7,.9,.5,{tile:1}).translate(0,a-.5,h+.2).rotateY(x))}l(t.mat||"stone",jt(h+.3,h+.3,.25,t.seg||18,{baseY:a-.6}))}if(t.roofH){let f=t.roofR||h+.8;l(t.roofMat||"slate",Jn(f,t.roofH,t.seg||18,{tile:2,baseY:a-.5})),l("iron",Jn(.12,1.6,6,{baseY:a-.5+t.roofH-.2}));let p=new Ze(.16,8,6);p.translate(0,a-.5+t.roofH+.6,0),l("gold",p)}let u=t.windows??5;for(let f=0;f<u;f++){let p=(t.winA??0)+f*2.4+c()*.5,x=2.5+f/Math.max(1,u-1)*(a-5)+c(),m=re(r,h,x/a)+.04,g=new Fe(.75,1.3);g.translate(0,.65,0);let v=yn(Math.sin(p)*m,x,Math.cos(p)*m,p);l(c()<(t.lit??.8)?t.blueWin?"windowBlue":"windowArch":"windowDark",g.applyMatrix4(v)),l("stone",gt(1,.15,.25).translate(0,-.05,.05).applyMatrix4(v))}if(t.door!==void 0){let f=t.door,p=yn(Math.sin(f)*(r+.02),0,Math.cos(f)*(r+.02),f),x=new Vn;x.moveTo(-.75,0),x.lineTo(-.75,1.8),x.absarc(0,1.8,.75,Math.PI,0,!0),x.lineTo(.75,0),x.closePath();let m=new js(x,8);zn(m,1.3),l("door",m.applyMatrix4(p)),l("stone",gt(1.9,.25,.4).translate(0,2.55,.05).applyMatrix4(p))}let d=new O().applyMatrix4(o);return _e(d.x,d.z,r+.2),o}function gs(s,t,e,n,{color:i="warm",h:r=3.3,ry:a=0,arm:o=!0}={}){let l=yn(t,e,n,a);s.add("stone",gt(.5,.4,.5,{tile:1}),l.clone()),s.add("iron",jt(.07,.1,r,6),l.clone());let c=i==="blue"?"glassBlue":"glassWarm",h=o?.55:0,u=r-(o?.15:-.25);o&&(s.add("iron",gt(.7,.06,.06).translate(.3,r-.1,0),l.clone()),s.add("iron",gt(.04,.3,.04).translate(h,r-.3,0),l.clone())),s.add("iron",gt(.38,.05,.38).translate(h,u-.55,0),l.clone()),s.add(c,gt(.3,.42,.3).translate(h,u-.5,0),l.clone());for(let p of[-1,1])for(let x of[-1,1])s.add("iron",gt(.035,.44,.035).translate(h+p*.16,u-.51,x*.16),l.clone());s.add("iron",Jn(.3,.28,4).rotateY(Math.PI/4).translate(h,u-.08,0),l.clone());let d=new O(h,u-.3,0).applyMatrix4(l),f=i==="blue"?5213439:16753220;ye.lamps.push({x:d.x,y:d.y,z:d.z,gy:e,color:i}),qe(d.x,d.y,d.z,f,i==="blue"?7:6.5,13,i==="blue"?.05:.2,1.4),Os(d.x,e,d.z,9,f,.55),_e(t,n,.3)}function y0(s,t,e){let n=s.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),a=n.getY(i),o=n.getZ(i),l=ii(r*1.7+e,o*1.7+a*.7,e)-.5;n.setXYZ(i,r*(1+l*t),a+l*t*.5,o*(1+l*t))}return s.computeVertexNormals(),s}function _0(s=1){let t=jt(.14,.3,3.4,6,{tile:1.5}),e=[],n=7,i=10;for(let a=0;a<n;a++){let o=a/(n-1),l=re(2.9,.45,o),c=re(2.3,1.5,o),h=1.3+a*.92,u=new wn(l,c,i,1,!1).toNonIndexed(),d=u.attributes.position,f=new Float32Array(d.count*3);for(let p=0;p<d.count;p++){let x=d.getX(p),m=d.getY(p),g=d.getZ(p),v=Math.hypot(x,g);if(m<-c/2+.001&&v>.001){let E=Math.round(Math.atan2(g,x)/(Math.PI*2/i))+a&1?.78:1.12;x*=E,g*=E,m-=.35*E,d.setXYZ(p,x,m,g)}let b=.45+.55*Math.min(1,Math.max(0,(m+c/2)/c));f[p*3]=b*.9,f[p*3+1]=b,f[p*3+2]=b}u.setAttribute("color",new he(f,3)),u.translate(0,h+c/2,0),e.push(u)}let r=y0(_n(e,!0),.14,s);return{trunk:t,fol:r}}function pd(s=2){let t=Ve(s),e=[],n=0,i=0;for(let c=0;c<6;c++)e.push(new O(n,c*1.5,i)),n+=(t()-.5)*.9,i+=(t()-.5)*.9;let r=[di(e,.7,.25,7,7)],a=[],o=e[e.length-1];for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),u=4+t()*3,d=Math.cos(h),f=Math.sin(h),p=e[Math.min(5,Math.floor(u/1.5))],x=[p.clone(),p.clone().add(new O(d*1.5,1.2,f*1.5)),p.clone().add(new O(d*3.2,2.6+t(),f*3.2))];r.push(di(x,.3,.08,4,4));let m=new sn(1.7+t()*1.1,1);m.translate(x[2].x,x[2].y+.6,x[2].z),a.push(m.toNonIndexed())}let l=new sn(2.6,1);l.translate(o.x,o.y+1.2,o.z),a.push(l.toNonIndexed());for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),u=[new O(0,1.2,0),new O(Math.cos(h)*1,.5,Math.sin(h)*1),new O(Math.cos(h)*2,-.3,Math.sin(h)*2)];r.push(di(u,.35,.08,4,3))}return{trunk:_n(r),fol:y0(_n(a),.25,s)}}function M0(s=3){let t=Ve(s),e=[],n=[],i=0,r=0;for(let a=0;a<5;a++)n.push(new O(i,a*1.3,r)),i+=(t()-.5)*1.2,r+=(t()-.5)*1.2;e.push(di(n,.45,.1,6,10));for(let a=0;a<5;a++){let o=n[1+Math.floor(t()*3)],l=t()*Math.PI*2,c=[o.clone(),o.clone().add(new O(Math.cos(l)*1.2,.9,Math.sin(l)*1.2)),o.clone().add(new O(Math.cos(l+.4)*2.4,2+t(),Math.sin(l+.4)*2.4))];e.push(di(c,.15,.03,4,5))}return _n(e)}function Bs(s=1,t=2){let e=new sn(1,t),n=e.attributes.position;for(let r=0;r<n.count;r++){let a=n.getX(r),o=n.getY(r),l=n.getZ(r),c=.72+.55*ii(a*1.6+s*3.1,l*1.6+o*1.3,s);a*=c,o*=c,l*=c,o<-.2&&(o=-.2+(o+.2)*.3),n.setXYZ(r,a,o*.8,l)}e.computeVertexNormals();let i=e.attributes.uv;for(let r=0;r<n.count;r++)i.setXY(r,(n.getX(r)+n.getZ(r))*.5,n.getY(r)*.5);return e}function ah(){let s=new pn(.07,.1,.5,6,2,!0);s.translate(0,.25,0);let t=s.attributes.position;for(let i=0;i<t.count;i++){let r=t.getY(i);t.setX(i,t.getX(i)+Math.sin(r*3)*.03)}s.computeVertexNormals();let e=new nn(.3,9);e.rotateX(Math.PI/2),e.translate(0,.5,0);let n=new Ze(.32,12,4,0,Math.PI*2,0,Math.PI/2);return n.scale(1,.62,1),n.translate(0,.49,0),{stem:_n([s,e]),cap:n}}function b0(){let s=new Fe(1.1,.8);s.translate(0,.4,0);let t=s.clone().rotateY(Math.PI/2),e=s.clone().rotateY(Math.PI/4),n=_n([s,t,e]),i=n.attributes.normal;for(let r=0;r<i.count;r++)i.setXYZ(r,0,1,0);return n}function md(s,t=.12){return s.userData.uTime={value:0},s.onBeforeCompile=e=>{e.uniforms.uTime=s.userData.uTime,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        #else
          vec3 ip = vec3(0.0);
        #endif
        float sw = sin(uTime * 1.8 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.8);
        transformed.x += sw * ${t.toFixed(3)} * position.y;
        transformed.z += cos(uTime * 1.3 + ip.z * 0.31) * ${(t*.6).toFixed(3)} * position.y;`)},s.customProgramCacheKey=()=>"wind"+t,s}function Qe(s,t,e,{colors:n=null,shadow:i=!1}={}){let r=new Js(s,t,e.length);return e.forEach((a,o)=>r.setMatrixAt(o,a)),n&&n.forEach((a,o)=>r.setColorAt(o,a)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=i,r.receiveShadow=!0,r}var pe=(s,t,e)=>new O(s,t,e),Jt=(s,t)=>$t(s,t);function S0(s,t,e,n=1){let i=Ve(4242),r=(N,U)=>N+(U-N)*i(),a=new se;s.add(a);let o={},l={flowers:[],fireflies:[],animated:[],trees:[]},c=[],h=(N,U,q)=>c.push({x:N,z:U,r:q}),u=new si,d=4,f=(N,U,q,$,L,ht,et={})=>sh(u,{x:N,y:d,z:U,ry:q,w:$,d:L,floors:ht,seed:Math.floor(r(1,1e6)),...et}),p=Math.PI/2,x=[[33.5,10,8,3,{stoneBase:!0}],[22.5,9,7,2],[12.5,9,8,2,{gable:"front"}],[3.8,6,7,2],[-13,9,8,2,{gable:"front"}],[-23.5,10,8,3],[-34,9,7,2,{lanternColor:"green",lanternP:1}],[-44,8,8,2,{gable:"front"}]];for(let[N,U,q,$,L]of x)f(-5.2-q/2,N,p,U,q,$,L);let m=[[33.5,10,8,2,{stoneBase:!0}],[22.5,9,8,3],[12.5,9,7,2,{gable:"front"}],[3.8,6,7,2],[-30,10,8,2,{gable:"front"}],[-41,9,8,3]];for(let[N,U,q,$,L]of m)f(5.2+q/2,N,-p,U,q,$,L);f(19,-29.5,0,9,8,2),f(28.5,-29.5,0,8,8,3,{gable:"front"}),f(35,-16,-p,12,8,2),f(20,5.3,Math.PI,14,10,2,{lanternP:1,chimney:!0}),f(-21,-14,0,10,9,2,{lanternP:1}),f(-22,10,Math.PI,10,8,1,{style:"stone",stoneKey:"stone",lantern:!1}),f(-36,9.5,Math.PI,8,8,2),f(-36,-15,0,8,8,2,{gable:"front"}),f(-46.5,-15,0,8,7,2),f(-36,28,p,10,8,2,{lanternP:1}),f(18,-44,0,9,8,2),f(30,-44.5,0,8,8,2,{gable:"front"}),f(-18,-32,p,9,8,2),f(-18,-46,p,8,7,2,{gable:"front"}),f(20,24,-p,9,8,2),f(20,36,-p,9,8,2,{gable:"front"}),f(32,24,-p,8,7,2),f(-18,-62,p,9,7,2),f(18,-62,-p,9,7,2,{gable:"front"}),f(-16,-76,.6,8,7,2),f(16,-76,-.6,8,7,2),f(44,8,Math.PI,8,7,2),f(44,-18,0,8,7,2),f(-46,9.5,Math.PI,8,7,2,{gable:"front"}),h(0,-15,60),dr(u,{x:0,y:d,z:-64,r:4.6,h:21,roofH:10,roofR:5.6,mat:"stone",roofMat:"roof",windows:6,door:0,seed:11,lit:.9});let g=[[4.3,41],[-4.3,30],[4.3,19],[-4.3,8],[4.3,-12],[-4.3,-22],[4.3,-34],[-4.3,-46]];for(let[N,U]of g)gs(u,N,d,U,{ry:N>0?Math.PI:0});for(let[N,U]of[[-29,-.9],[-44,-7.1],[28.5,-.9],[44,-7.1],[9,-55],[-9,-55],[10,-70],[-10,-70],[6,-23],[29,-9],[4.4,-88],[-4.4,-100]])gs(u,N,Jt(N,U),U,{ry:N>0?Math.PI:0});{u.add("stone",jt(1.3,1.35,.95,14,{tile:1.5}).translate(17.5,d,-15)),u.add("dark",new nn(1.05,14).rotateX(-Math.PI/2).translate(17.5,d+.9,-15));for(let q of[-1,1])u.add("beam",gt(.18,2.4,.18).translate(17.5+q*1.15,d,-15));u.add("roof",gt(2.9,.12,1.3,{tile:1.5}).rotateX(.55).translate(17.5,d+2.65,-15+.45)),u.add("roof",gt(2.9,.12,1.3,{tile:1.5}).rotateX(-.55).translate(17.5,d+2.65,-15-.45)),u.add("beam",jt(.09,.09,2.3,6).rotateZ(p).translate(17.5+1.15,d+2,-15)),u.add("wood",jt(.22,.18,.35,8).translate(17.5,d+1.25,-15)),_e(17.5,-15,1.5),o.well=pe(17.5,d,-15+2.2)}let v=(N,U,q,$)=>{let L=yn(N,d,U,q);u.add("wood",gt(3.2,.9,1.3,{tile:1.5}),L);for(let _t of[-1.5,1.5])for(let J of[-.6,.6])u.add("beam",gt(.12,J<0?2.6:2.2,.12).translate(_t,0,J),L);let ht=new Fe(3.4,1.7,1,1);ht.rotateX(-Math.PI/2+.25),ht.translate(0,2.42,0),u.add($,ht,L);for(let _t=0;_t<9;_t++){let J=new Ze(.11,6,5);J.translate(-1.2+_t%5*.35,1,-.3+Math.floor(_t/5)*.3),u.add("apple",J,L)}u.add("wood",gt(.6,.5,.6,{tile:.6}).translate(1,.9,.1),L);let et=pe(0,0,0).applyMatrix4(L);ze(et.x,et.z,1.7,.75,q)};v(10,-21,.1,"clothRed"),v(25.5,-11.5,Math.PI-.15,"clothBlue");let b=(N,U,q=Jt(N,U))=>{u.add("wood",jt(.42,.36,1.05,10,{tile:1.2}).translate(N,q,U));for(let $ of[.18,.85])u.add("iron",jt(.43,.43,.07,10).translate(N,q+$,U));_e(N,U,.45)},M=(N,U,q=.8,$=Jt(N,U),L=0)=>{u.add("wood",gt(q,q,q,{tile:q}).rotateY(L).translate(N,$,U)),ze(N,U,q/2,q/2,L)};for(let[N,U]of[[-4.6,27.4],[-4.6,28.3],[4.6,17.6],[-4.6,-18.4],[12.4,-.2],[4.6,-26.6],[-13.8,1.2],[33.5,-8.6],[-15.2,2.6],[27.6,-.1]])b(N,U);for(let[N,U,q]of[[4.5,18.4,.7],[-4.6,-19.6,.7],[6,-23.6,.9],[12.4,1.5,.7],[-15.8,4.2,.8]])M(N,U,q,void 0,r(0,1));let E=(N,U,q,$,L,ht=2.2,et=.7)=>{let _t=new $e({map:a0(N),roughness:.8,side:Oe}),J=new Fe(ht,et),wt=new Et(J,_t);return wt.position.set(U,q,$),wt.rotation.y=L,a.add(wt),wt};E("AU CORBEAU BLEU",20,d+3,-.45,Math.PI,3.4,.9),E("FORGE",-19.5,d+2.75,.3,Math.PI,1.8,.6),E("APOTHICAIRE",-4.85,d+2.95,-34,p,2.3,.6);let S=(N,U,q)=>{let $=Jt(N,U);u.add("beam",gt(.16,2.8,.16).translate(N,$,U)),q.forEach(([L,ht],et)=>E(L+" \u203A",N+Math.sin(ht)*.85,$+2.3-et*.45,U+Math.cos(ht)*.85,ht-Math.PI/2,1.7,.36)),_e(N,U,.25)};S(-4.2,47,[["Bois-Lumi\xE8re",0],["Brumeval",Math.PI]]),S(54,.5,[["Pointe-aux-Lunes",Math.PI/2],["Brumeval",-Math.PI/2]]),S(4.2,-78,[["Citadelle",Math.PI]]),S(-12,-71,[["Hameau-de-Pierre",-2.21]]),S(-55,-8.6,[["Landes de l\u2019Ouest",-Math.PI/2]]);{for(let[ht,et]of[[-4.6,-2.6],[4.6,-2.6]])u.add("beam",gt(.3,3.2,.3).translate(-22+ht,d,3.2+et)),_e(-22+ht,3.2+et,.3);u.add("roof",gt(10,.2,5,{tile:2.2}).rotateX(-.3).translate(-22,d+3.4,3.2-.4)),u.add("stone",gt(2.4,1.4,1.8,{tile:1.2}).translate(-25,d,3.2+.6)),u.add("stone",gt(1.4,4.2,1.4,{tile:1.2}).translate(-25,d+1.4,3.2+.9)),u.add("fire",gt(1.3,.55,.12).translate(-25,d+.55,3.2-.33)),u.add("ember",gt(1.8,.1,1.2).translate(-25,d+1.4,3.2+.5)),ze(-25,3.2+.7,1.3,1);let q=qe(-25,d+1.2,3.2-1,16742954,9,12,.5,2);ye.fires.push({x:-25,y:d+1.5,z:3.2+.4,kind:"forge",light:q}),Os(-25,d,3.2-1.5,7,16738848,.7);let $=-22+.5,L=3.2-1.2;u.add("wood",jt(.35,.4,.6,8).translate($,d,L)),u.add("iron",gt(.9,.3,.38).translate($,d+.6,L)),u.add("iron",Jn(.19,.5,6).rotateZ(-p).translate($+.45,d+.75,L)),_e($,L,.5),o.anvil=pe($,d+.95,L),u.add("wood",jt(.5,.45,.6,10).translate(-19,d,3.2-1)),u.add("water",new nn(.45,10).rotateX(-p).translate(-19,d+.55,3.2-1)),_e(-19,3.2-1,.55),u.add("wood",gt(2,.9,.8,{tile:1}).translate(-22+2.5,d,3.2+1.2)),ze(-22+2.5,3.2+1.2,1,.4)}{let L=(_t,J,wt,at)=>{let pt=Math.hypot(wt-_t,at-J),I=Math.ceil(pt/2),T=Math.atan2(wt-_t,at-J);for(let V=0;V<=I;V++){let st=V/I;u.add("beam",gt(.14,1.1,.14).translate(re(_t,wt,st),d,re(J,at,st)))}for(let V of[.45,.9])u.add("wood",gt(.07,.1,pt,{tile:2}).rotateY(T).translate((_t+wt)/2,d+V,(J+at)/2));ze((_t+wt)/2,(J+at)/2,.1,pt/2,T,{low:!0})};L(-31,18,-25,18),L(-21,18,-15,18),L(-15,18,-15,26),L(-15,30,-15,40),L(-31,40,-15,40);let ht=-20,et=35.5;u.add("wood",gt(2.4,1.4,1.8,{tile:1.2}).translate(ht,d+.4,et)),u.add("roof",gt(2.8,.1,1.3).rotateX(.5).translate(ht,d+2.05,et+.5)),u.add("roof",gt(2.8,.1,1.3).rotateX(-.5).translate(ht,d+2.05,et-.5));for(let _t of[-1,1])for(let J of[-1,1])u.add("beam",gt(.12,.45,.12).translate(ht+_t,d,et+J*.8));u.add("wood",gt(.5,.05,1.4).rotateX(.5).translate(ht,d+.25,et-1.4)),ze(ht,et,1.25,.95);for(let[_t,J]of[[-27,37],[-28.5,34.5],[-17,21]])u.add("hay",jt(.75,.75,1,12).rotateZ(p).translate(_t,d+.75,J)),_e(_t,J,.8);u.add("wood",gt(2,.4,.6).translate(-24,d,22)),o.yard=pe(-23,d,29)}a.add(u.build(t,{castShadow:n>1,name:"village"}));let y=new si;{let N=Ao,U=N.y,q=N.z0-N.z1,$=(N.z0+N.z1)/2;y.add("castle",gt(N.w,1.4,q,{tile:2.4,baseY:U-1.4}).translate(0,0,$));let L=new Fe(N.w-1.2,q,2,12);L.rotateX(-p),L.translate(0,U+.03,$);let ht=L.attributes.uv,et=L.attributes.position;for(let V=0;V<ht.count;V++)ht.setXY(V,et.getX(V)/2.6,et.getZ(V)/2.6);y.add("cobbleBlue",L);let _t=new Vn;_t.moveTo(-151,-30),_t.lineTo(-119,-30),_t.lineTo(-119,U-1.4),_t.lineTo(-151,U-1.4),_t.closePath();for(let[V,st]of[[-127,5.5],[-143,5.5]]){let Q=new Rs;Q.moveTo(V-st,-29),Q.lineTo(V-st,0),Q.absarc(V,0,st,Math.PI,0,!0),Q.lineTo(V+st,-29),Q.closePath(),_t.holes.push(Q)}let J=new Oi(_t,{depth:N.w-1,bevelEnabled:!1,curveSegments:10});J.rotateY(-p),J.translate((N.w-1)/2,0,0),zn(J,2.4),y.add("castle",J);for(let V of[-1,1]){let st=V*(N.w/2-.35);y.add("castle",gt(.7,1.1,q,{tile:2}).translate(st,U,$)),y.add("stone",gt(.9,.18,q,{tile:2}).translate(st,U+1.1,$)),ze(st,$,.45,q/2,0,{ymax:U+2,ymin:U-1.5});for(let Q=N.z0-1.5;Q>=N.z1+1;Q-=6.2){y.add("castle",gt(1.15,1.9,1.15,{tile:1.2}).translate(st,U,Q)),y.add("stone",gt(1.35,.2,1.35,{tile:1}).translate(st,U+1.9,Q)),y.add("glassBlue",gt(.46,.6,.46).translate(st,U+2.1,Q));for(let mt of[-1,1])for(let ot of[-1,1])y.add("iron",gt(.06,.64,.06).translate(st+mt*.24,U+2.08,Q+ot*.24));y.add("iron",Jn(.42,.4,4).rotateY(Math.PI/4).translate(st,U+2.7,Q)),qe(st,U+2.4,Q,5211903,4.2,10,.04,1.3),Os(st-V*1.6,U,Q,6.5,3894271,.65)}}Do(0,$,N.w/2,q/2,0,U,U,"stone"),o.causewayMid=pe(0,U,-128);let wt=-158,at=(V,st,Q,mt,ot,K=0)=>{y.add("castle",gt(Q,ot,mt,{tile:2.4}).rotateY(K).translate(V,U,st));let it=Math.floor(Q/1.6);for(let vt=0;vt<it;vt++){let k=-Q/2+(vt+.5)*Q/it,dt=gt(.8,.9,mt+.1,{tile:1}).translate(k,ot,0).rotateY(K).translate(V,U,st);vt%2===0&&y.add("castle",dt)}ze(V,st,Q/2,mt/2,K)};at(-15,wt,24,3,11),at(15,wt,24,3,11),y.add("castle",gt(6,4,3,{tile:2.4}).translate(0,U+7,wt));let pt=new Et(new Fe(6,7).translate(0,3.5,0),t.dark);pt.position.set(0,U,wt+1.2),a.add(pt);let I=new Et(new Fe(5.8,6.8).translate(0,3.4,0),t.grid);I.position.set(0,U,wt+1.45),a.add(I),l.gate={dark:pt,port:I,col:ze(0,wt,3,1.5),y0:U},at(-27,-187,58,3,10,p),at(27,-187,58,3,10,p),at(0,-216,54,3,10);let T=(V,st,Q,mt,ot,K={})=>dr(y,{x:V,y:U,z:st,r:Q,h:mt,roofH:ot,roofR:Q+1.1,mat:"castle",roofMat:"slate",windows:Math.floor(mt/4),seed:Math.floor(r(1,1e5)),lit:.85,...K});T(-6.5,wt+.5,3.6,17,7.5),T(6.5,wt+.5,3.6,17,7.5),T(-27,-160,4.6,19,9),T(27,-160,4.6,19,9),T(-27,-215,4.2,18,8.5),T(27,-215,4.2,18,8.5),T(-15,-193,3.6,31,10.5),T(15,-193,3.6,31,10.5),T(-10,-208,3.1,37,11),T(10,-208,3.1,37,11),T(-20,-176,2.6,24,8),T(20,-176,2.6,24,8),y.add("castle",gt(26,17,18,{tile:2.4}).translate(0,U,-180));{let Q=gt(27,.3,Math.hypot(10,8)+.3,{tile:2});Q.translate(0,-.15,0);let mt=Q.clone();Po(mt,0,0,0,0,-Math.atan(8/10)),mt.translate(0,U+17+8/2,-180-10/2),y.add("slate",mt);let ot=Q.clone();Po(ot,0,0,0,0,Math.atan(8/10)),ot.translate(0,U+17+8/2,-180+10/2),y.add("slate",ot);let K=new Vn([new ct(-9,0),new ct(9,0),new ct(0,8*.9)]),it=new Oi(K,{depth:26,bevelEnabled:!1});it.rotateY(p),it.translate(-13,U+17,-180),zn(it,2.4),y.add("castle",it)}for(let V=0;V<3;V++)for(let st=0;st<9;st++){let Q=new Fe(1.1,2.2);Q.translate(-10.4+st*2.6,U+3+V*4.8+1.1,-170.95),y.add(i()<.85?"windowArch":"windowDark",Q)}ze(0,-180,13,9),y.add("castle",gt(12,26,12,{tile:2.4}).translate(0,U,-199)),dr(y,{x:0,y:U+26,z:-199,r:5,h:18,roofH:20,roofR:6.4,mat:"castle",roofMat:"slate",windows:7,seed:99,lit:.95});for(let V of[-1,1])for(let st of[-1,1])dr(y,{x:V*6,y:U+14,z:-199+st*6,r:1.4,h:16,roofH:5,roofR:1.9,mat:"castle",roofMat:"slate",windows:2,seed:50+V+st*3});for(let V=0;V<4;V++)for(let st of[-192.95])for(let Q=0;Q<3;Q++){let mt=new Fe(1,2);mt.translate(-3.4+Q*3.4,U+4+V*5.5+1,st),y.add("windowArch",mt)}ze(0,-199,6,6);for(let V of[-1,1]){let st=new Fe(1.6,3.2);st.translate(V*6.5,U+12,wt+4.2),y.add("banner",st)}rh(y,null,-3.6,U+4.2,wt+1.5,"warm"),rh(y,null,3.6,U+4.2,wt+1.5,"warm"),o.gate=pe(0,U,wt+4.5),o.sentinel=pe(3.2,U,wt+4),h(0,-188,74)}a.add(y.build(t,{castShadow:n>1,name:"castle"}));let _=new si;{let N=ar,U=N.y,q=new Vn;q.moveTo(N.z0,-10),q.lineTo(N.z1,-10),q.lineTo(N.z1,U),q.lineTo(N.z0,U),q.closePath();let $=(pt,I,T,V)=>{let st=new Rs;st.moveTo(pt-I,-9.8),st.lineTo(pt-I,T),st.absellipse(pt,T,I,V,Math.PI,0,!0),st.lineTo(pt+I,-9.8),st.closePath(),q.holes.push(st)},L=Re(N.x);$(L,10.5,-4.2,8.2),$(L-16.5,4,-.5,4.5),$(L+17,3.6,0,4);let ht=new Oi(q,{depth:N.w,bevelEnabled:!1,curveSegments:16});ht.rotateY(-p),ht.translate(N.x+N.w/2,0,0),zn(ht,2.2),_.add("bridge",ht);let et=new Fe(N.w-1,N.z1-N.z0,2,10);et.rotateX(-p),et.translate(N.x,U+.03,(N.z0+N.z1)/2);let _t=et.attributes.uv,J=et.attributes.position;for(let pt=0;pt<_t.count;pt++)_t.setXY(pt,J.getX(pt)/3,J.getZ(pt)/3);_.add("cobble",et);let wt=(N.z0+N.z1)/2,at=N.z1-N.z0;for(let pt of[-1,1]){let I=N.x+pt*(N.w/2-.25);_.add("bridge",gt(.5,1,at,{tile:2}).translate(I,U,wt)),_.add("stone",gt(.66,.14,at,{tile:2}).translate(I,U+1,wt)),ze(I,wt,.35,at/2,0,{ymax:U+2,ymin:U-1.5});for(let T of[N.z0+.5,N.z1-.5])_.add("bridge",gt(.9,1.7,.9,{tile:1}).translate(I,U,T)),gs(_,I,U+1.7,T,{arm:!1,h:.6})}Do(N.x,wt,N.w/2,at/2,0,U,U,"stone"),ze(N.x,L-11.5,N.w/2,1.2,0,{ymax:U-1}),ze(N.x,L+11.5,N.w/2,1.6,0,{ymax:U-1}),o.bridgeMid=pe(N.x,U,L),o.scale=pe(12,0,Re(12)-7),o.scale.y=Jt(o.scale.x,o.scale.z)}{let U=Re(21)-7.3;o.tobias=pe(21,Jt(21,U),U);let q=24.5,$=Re(24.5)-7.6,L=Jt(q,$);for(let et=0;et<6;et++){let _t=et/6*Math.PI*2;_.add("rockBare",new Xa(.22,0).translate(q+Math.cos(_t)*.55,L+.1,$+Math.sin(_t)*.55))}for(let et=0;et<3;et++)_.add("beam",jt(.07,.07,1,5).rotateZ(p).rotateY(et*1.05).translate(q,L+.15,$));let ht=qe(q,L+.6,$,16747066,7,10,.5,2);ye.fires.push({x:q,y:L+.2,z:$,kind:"camp",light:ht}),_e(q,$,.7),_.add("wood",jt(.3,.3,.45,8).translate(21-.5,o.tobias.y,U-.4))}{let N=ee.e0-1.5,U=Re(N),q=Pn(N),$=new dn(7,2.4,8,14,Math.PI);$.rotateY(p),$.translate(N,q,U),_.add("rock",$);let L=new nn(6.2,16,0,Math.PI);L.rotateY(-p),L.translate(N+1.5,q,U),_.add("dark",L),o.cave=pe(N,q,U)}a.add(_.build(t,{castShadow:n>1,name:"bridge"}));let R=new si;{let{x:N,z:U}=Gi,q=Jt(N,U),$=Math.atan2(166-N,-31-U);dr(R,{x:N,y:q,z:U,r:3.7,h:20,taper:.22,mat:"lhStone",windows:4,door:$,seed:5,lit:.7,winA:$+1});let L=2.9;R.add("stone",jt(L+.9,L+.5,.5,16).translate(N,q+19.5,U));for(let ht=0;ht<24;ht++){let et=ht/24*Math.PI*2;R.add("iron",gt(.06,.9,.06).translate(N+Math.cos(et)*(L+.75),q+20,U+Math.sin(et)*(L+.75)))}R.add("iron",new dn(L+.75,.05,4,32).rotateX(p).translate(N,q+20.9,U));for(let ht=0;ht<8;ht++){let et=ht/8*Math.PI*2;R.add("lhStone",gt(.34,3.3,.34,{tile:1}).translate(N+Math.cos(et)*2.2,q+20,U+Math.sin(et)*2.2))}R.add("lhStone",jt(2.5,2.5,.3,8).translate(N,q+23.3,U)),R.add("slate",Jn(3.3,4.6,8,{baseY:q+23.5}).translate(N,0,U)),R.add("iron",Jn(.12,1.8,6,{baseY:q+27.9}).translate(N,0,U)),R.add("gold",new Ze(.2,8,6).translate(N,q+29.9,U)),o.lhTop=pe(N,q+21.8,U),o.lhDoor=pe(N+Math.sin($)*4.6,q,U+Math.cos($)*4.6),sh(R,{x:158,y:Jt(158,-50),z:-50,ry:.9,w:7,d:6,floors:1,style:"stone",stoneKey:"lhStone",seed:77,lanternP:1}),h(N,U,14),h(158,-50,8),o.ysolde=pe(165.5,Jt(165.5,-34),-34)}a.add(R.build(t,{castShadow:n>1,name:"lighthouse"}));let w=new si;{let{x:N,z:U}=Ei,q=Jt(N,U);h(N,U,16);let $=41,L=178,ht=Jt($,L),et=Ve(55),_t=[];for(let ot=0;ot<8;ot++){let K=ot*.7;_t.push(pe($+Math.sin(K)*1.2*(ot/7),ht-1+ot*2.3,L+Math.cos(K)*1.2*(ot/7)))}w.add("bark",di(_t,2.6,.9,12,24));for(let ot=0;ot<7;ot++){let K=ot/7*Math.PI*2+et()*.4,it=4+et()*3;w.add("bark",di([pe($,ht+2.5,L),pe($+Math.cos(K)*2.2,ht+1,L+Math.sin(K)*2.2),pe($+Math.cos(K)*it,ht-.4,L+Math.sin(K)*it),pe($+Math.cos(K+.3)*(it+2),ht-1.2,L+Math.sin(K+.3)*(it+2))],1,.15,7,10))}let J=[];for(let ot=0;ot<6;ot++){let K=ot/6*Math.PI*2+et(),it=_t[4+ot%3],vt=pe(it.x+Math.cos(K)*(5+et()*3),it.y+3+et()*3,it.z+Math.sin(K)*(5+et()*3));w.add("bark",di([it.clone(),it.clone().lerp(vt,.5).add(pe(0,1.5,0)),vt],.7,.2,7,8));let k=new sn(3+et()*2,1);k.translate(vt.x,vt.y+1,vt.z),J.push(k)}let wt=new sn(5,1);wt.translate($,ht+18,L),J.push(wt),w.add("leavesDark",_n(J)),_e($,L,2.8);let{x:at,z:pt}=Xc,I=Jt(at,pt),T=[[0,.15],[.5,.12],[.88,.3],[1.06,.6],[1.1,.85],[1,1.1],[.92,1.22],[1,1.27],[1,1.33],[.9,1.33]].map(([ot,K])=>new ct(ot,K)),V=new Bi(T,20);w.add("iron",V.translate(at,I+.12,pt));for(let ot=0;ot<3;ot++){let K=ot/3*Math.PI*2;w.add("iron",Jn(.12,.5,5).rotateX(Math.PI).translate(at+Math.cos(K)*.6,I+.5,pt+Math.sin(K)*.6))}for(let ot of[-1,1])w.add("iron",new dn(.22,.04,6,12).rotateY(p).translate(at+ot*1.05,I+1.25,pt));for(let ot=0;ot<5;ot++){let K=ot/5*Math.PI*2;w.add("beam",jt(.08,.08,.9,5).rotateZ(p).rotateY(K).translate(at,I+.12,pt))}w.add("ember",new nn(.6,10).rotateX(-p).translate(at,I+.08,pt)),_e(at,pt,1.25),o.cauldron=pe(at,I+1.2,pt),o.zephyrin=pe(at+2,I,pt-1.6);let st=qe(at,I+2.2,pt,3997594,8,12,.25,3);ye.fires.push({x:at,y:I+1.3,z:pt,kind:"cauldron",light:st}),Os(at,I,pt,9,2949002,.6);for(let ot=0;ot<6;ot++){let K=1.2+i()*1.6;w.add("stone",gt(1.9,K,.9,{tile:1.6}).translate(at-9+ot*1.95,Jt(at-9+ot*1.95,pt+7)-.2,pt+7+Math.sin(ot)*.4))}ze(at-4,pt+7,6,.6),gs(w,at-5,Jt(at-5,pt+5.6),pt+5.6,{h:2.6});let Q=(ot,K,it,vt=1)=>{let k=Jt(ot,K),dt=[[0,0],[.16,.02],[.2,.15],[.19,.3],[.08,.42],[.06,.6],[.07,.62],[0,.62]].map(([bt,At])=>new ct(bt*vt,At*vt)),lt=new Bi(dt,10).translate(ot,k,K),Pt=new Bi([[0,.02],[.15,.04],[.18,.15],[.17,.26],[0,.26]].map(([bt,At])=>new ct(bt*vt,At*vt)),10).translate(ot,k,K);w.add("glass",lt),w.add("potion_"+it,Pt),w.add("wood",jt(.05*vt,.06*vt,.1*vt,6).translate(ot,k+.6*vt,K))},mt=[[at-2.6,pt+1.8,"green",1.6],[at-3.1,pt+1.2,"purple",1.2],[at-2.2,pt+2.5,"blue",1],[at+2.8,pt+2.4,"pink",1.4],[at+3.3,pt+1.9,"green",1],[at-3.5,pt-.5,"blue",1.3]];for(let ot of mt)Q(...ot);w.add("bark",jt(.7,.85,.8,10).translate(at+3.4,Jt(at+3.4,pt+3.4),pt+3.4)),Q(at+3.3,pt+3.3,"purple",1.1),_e(at+3.4,pt+3.4,.9),o.runeCircle=pe(at,I+.06,pt)}t.glass=new $e({color:10467583,transparent:!0,opacity:.35,roughness:.05,metalness:.1,envMapIntensity:2.5,depthWrite:!1});for(let[N,U]of Object.entries({green:3997578,purple:10771711,blue:3968255,pink:16735428}))t["potion_"+N]=new $e({color:0,emissive:U,emissiveIntensity:3});a.add(w.build(t,{name:"grove"}));let A=new si;{let{x:N,z:U}=fn,q=Jt(N,U);h(N,U,18);let $=(J,wt,at,pt,I)=>{let T=Math.hypot(at-J,pt-wt),V=Math.ceil(T/1.6),st=Math.atan2(at-J,pt-wt);for(let Q=0;Q<V;Q++){let mt=(Q+.5)/V,ot=re(J,at,mt),K=re(wt,pt,mt),it=Math.max(.4,I*(.35+.65*Math.abs(Math.sin(Q*1.7+J)))*(i()<.2?.3:1));A.add("hamlet",gt(T/V+.05,it,1,{tile:2}).rotateY(st+p).translate(ot,Jt(ot,K)-.3,K))}ze((J+at)/2,(wt+pt)/2,T/2,.55,st+p)};$(N-12,U-9,N+6,U-9,4.5),$(N+10,U-9,N+12,U+8,3.5),$(N-12,U+10,N-3,U+10,5),$(N-13,U-6,N-13,U+8,4);for(let J=0;J<6;J++){let wt=J/6*Math.PI*2,at=N+Math.cos(wt)*6.5,pt=U+2+Math.sin(wt)*5,I=J%3===0?1.2:3.5+i()*2.5;A.add("hamlet",jt(.55,.62,I,10,{tile:1.5}).translate(at,Jt(at,pt)-.2,pt)),A.add("hamlet",gt(1.5,.4,1.5,{tile:1}).translate(at,Jt(at,pt)-.2,pt)),_e(at,pt,.7)}A.add("hamlet",jt(.55,.55,5,10,{tile:1.5}).rotateZ(p).rotateY(.6).translate(N+2,q+.4,U-4));let L=N-10,ht=U+8,et=Jt(L,ht);A.add("hamlet",gt(3.4,.5,2.4,{tile:1.2}).translate(L,et-.1,ht)),A.add("hamlet",gt(2.4,1,1.6,{tile:1.2}).translate(L,et+.4,ht));let _t=new Bi([[0,0],[.5,.05],[.8,.35],[.85,.45],[.75,.45]].map(([J,wt])=>new ct(J,wt)),14);A.add("iron",_t.translate(L,et+1.4,ht)),ze(L,ht,1.7,1.2),o.altar=pe(L,et+1.9,ht);for(let[J,wt]of[[N+4,U+6],[N-4,U-5],[N+6,U-4]]){let at=Jt(J,wt);A.add("iron",jt(.4,.15,1.1,8).translate(J,at,wt));let pt=qe(J,at+1.6,wt,11554047,6,11,.5,1.5);ye.fires.push({x:J,y:at+1.15,z:wt,kind:"purple",light:pt}),_e(J,wt,.4)}for(let J=0;J<8;J++){let wt=N+r(-9,9),at=U+r(-7,7);A.add("bone",jt(.05,.05,.6,4).rotateZ(p).rotateY(r(0,3)).translate(wt,Jt(wt,at)+.05,at))}o.ruins=pe(N,q,U)}a.add(A.build(t,{castShadow:n>1,name:"ruins"}));let D=new si;{let U=(et,_t,J,wt,at,pt,I={})=>sh(D,{x:et,y:Jt(et,_t),z:_t,ry:J,w:wt,d:at,floors:pt,style:"stone",stoneKey:"hamlet",seed:Math.floor(r(1,1e6)),lit:.9,...I});U(-53,-98,-.67,8,7,2),U(-63,-107,-.67,8,7,1,{lanternP:1}),U(-75,-116,-.4,7,6,2),U(-65,-83.5,2.47,8,7,2,{lanternP:1}),U(-92,-104,1.7,7,6,1),U(-58,-78,2.6,7,6,1),dr(D,{x:-80,y:Jt(-80,-91),z:-91,r:3.6,h:15,roofH:6.5,roofR:4.4,mat:"hamlet",roofMat:"roof",windows:4,seed:3,lit:1,door:.7}),gs(D,-68,Jt(-68,-94),-94,{ry:-.6}),gs(D,-80,Jt(-80,-112),-112,{ry:2.4});let q=-66,$=-103,L=Jt(q,$);D.add("iron",jt(.5,.2,1.2,8).translate(q,L,$));let ht=qe(q,L+1.8,$,16747066,7,12,.5,2);ye.fires.push({x:q,y:L+1.25,z:$,kind:"camp",light:ht}),_e(q,$,.5),o.aldric=pe(-68.5,Jt(-68.5,-100.5),-100.5),h(-72,-100,22),h(Tn.x,Tn.z,24),h(Zn.x,Zn.z,16);for(let et=0;et<9;et++){let _t=-40+et%3*2.6+r(-.4,.4),J=-96+Math.floor(et/3)*2.8,wt=Jt(_t,J),at=new Vn;at.moveTo(-.4,0),at.lineTo(-.4,.8),at.absarc(0,.8,.4,Math.PI,0,!0),at.lineTo(.4,0),at.closePath();let pt=new Oi(at,{depth:.18,bevelEnabled:!1});zn(pt,1),D.add("hamlet",pt.rotateZ(r(-.15,.15)).rotateY(r(-.2,.2)+.2).translate(_t,wt-.1,J)),_e(_t,J,.45)}o.cemetery=pe(-37,Jt(-37,-93),-93)}a.add(D.build(t,{castShadow:n>1,name:"hamlet"}));let F=new si;{let{x:N,z:U}=wi;for(let q=0;q<9;q++){let $=q/9*Math.PI*2,L=N+Math.cos($)*8,ht=U+Math.sin($)*8,et=Jt(L,ht),_t=3.2+i()*1.8;F.add("rockBare",gt(1.3,_t,.8,{tile:1.5}).rotateX(r(-.08,.08)).rotateY(-$+p).translate(L,et-.4,ht)),F.add("rune",gt(.12,1.2,.1).translate(0,1,.42).rotateY(-$+p+Math.PI).translate(L,et,ht)),_e(L,ht,.8)}F.add("rockBare",jt(1.6,1.8,.5,12).translate(N,Jt(N,U)-.1,U)),o.circle=pe(N,Jt(N,U)+.4,U),qe(N,Jt(N,U)+2,U,5814527,5,12,.3,1),h(N,U,12)}a.add(F.build(t,{name:"circle"}));let P=(N,U,q=24)=>N>ee.w0-10&&N<ee.e0+10&&Math.abs(U-Re(N))<q,B=(N,U,q=1)=>or.some($=>$.type==="disc"?Math.hypot(N-$.x,U-$.z)<$.r+q:Math.abs(N-$.x)<$.hx+q&&Math.abs(U-$.z)<$.hz+q),z=(N,U,q=1)=>ye.surfaces.some($=>{let L=N-$.x,ht=U-$.z,et=L*$.c-ht*$.s,_t=L*$.s+ht*$.c;return Math.abs(et)<=$.hx+q&&Math.abs(_t)<=$.hz+q}),H=(N,U,q=3.5)=>{if(Math.abs(N)>252||Math.abs(U)>252||Jt(N,U)<1.2||Xi(N,U)>.75||N>vn(U)-24||P(N,U)||z(N,U,2)||Math.hypot(N-Ae.x,U-Ae.z)<Ae.rChasm+4||Math.abs(N)<8&&U<-95&&U>-160)return!1;for(let et of c)if(Math.hypot(N-et.x,U-et.z)<et.r)return!1;let ht=Fs(N,U);if(ht&&ht.d<q)return!1;for(let et of ur(N,U))if(et.t!=="canopy"&&(et.t==="b"?Math.hypot(N-et.x,U-et.z)<Math.hypot(et.hx,et.hz)+2:Math.hypot(N-et.x,U-et.z)<et.r+1.5))return!1;return!0},X={pine:[],oak0:[],oak1:[],dead:[]},G=(N,U,q)=>{let $=0,L=0;for(;$<N&&L<N*30;){L++;let ht=U();if(!ht||!H(ht[0],ht[1]))continue;let[et,_t]=ht,J=q==="pine"?r(.8,1.5):r(.85,1.35),wt=Jt(et,_t)-.3;X[q==="oak"?i()<.5?"oak0":"oak1":q].push(yn(et,wt,_t,r(0,6.28),J)),l.trees.push({x:et,z:_t,s:J,kind:q}),_e(et,_t,q==="pine"?.45*J:.75*J),q==="pine"?fd(et,_t,2.7*J,wt+1*J,wt+8.6*J,!0):q==="oak"&&fd(et,_t,3.9*J,wt+4*J,wt+11*J),$++}},Y=n;G(Math.round(360*(.6+Y*.2)),()=>[r(-250,250),r(98,250)],"oak"),G(Math.round(260*(.6+Y*.2)),()=>[r(-250,250),r(98,250)],"pine"),G(Math.round(330*(.6+Y*.2)),()=>{let N=r(0,6.28),U=r(62,250);return[Math.cos(N)*U,-15+Math.sin(N)*U*.9]},"pine"),G(60,()=>[r(-230,-60),r(-160,60)],"pine"),G(28,()=>{let N=r(0,6.28),U=r(4,30);return[fn.x+Math.cos(N)*U,fn.z+Math.sin(N)*U]},"dead"),G(16,()=>{let N=r(0,6.28),U=r(20,50);return[-80+Math.cos(N)*U,-115+Math.sin(N)*U]},"dead"),G(14,()=>[r(-150,-60),r(-60,40)],"dead");let Z=_0(1),Ct=pd(2),zt=pd(7),nt=M0(3),xt=n>1;a.add(Qe(Z.trunk,t.bark,X.pine,{shadow:xt})),a.add(Qe(Z.fol,t.pine,X.pine,{shadow:xt,colors:X.pine.map(()=>new yt().setHSL(.36+i()*.12,.3,.38+i()*.25))})),a.add(Qe(Ct.trunk,t.bark,X.oak0,{shadow:xt})),a.add(Qe(Ct.fol,t.leaves,X.oak0,{shadow:xt,colors:X.oak0.map(()=>new yt().setHSL(.47+i()*.1,.4,.4+i()*.25))})),a.add(Qe(zt.trunk,t.bark,X.oak1,{shadow:xt})),a.add(Qe(zt.fol,t.leaves,X.oak1,{shadow:xt,colors:X.oak1.map(()=>new yt().setHSL(.5+i()*.1,.4,.4+i()*.25))})),a.add(Qe(nt,t.bark,X.dead,{shadow:xt}));let Ut=[[],[],[]],kt=(N,U,q,$=.3)=>{z(N,U,q*.6)||(Ut[Math.floor(i()*3)].push(yn(N,Jt(N,U)-q*$,U,r(0,6.28),q,r(-.3,.3),r(-.3,.3))),q>1.3&&_e(N,U,q*.75))};for(let N=ee.w0;N<ee.e0;N+=3.2)for(let U of[-1,1]){if(Math.abs(N-ar.x)<6||U<0&&N>8&&N<64&&i()<.6)continue;let q=Re(N),$=r(9.5,19),L=q+U*$;if(kt(N+r(-1,1),L,r(1.2,3.6)*($>15?1.3:1),.35),i()<.5){let ht=r(6.5,9);kt(N+r(-1.5,1.5),q+U*ht,r(.5,1.2),.4)}for(let ht=0;ht<3;ht++){let et=r(8,22),_t=N+r(-1.6,1.6),J=q+U*et;l.flowers.push(_t,Jt(_t,J)+.15,J,.35,.6,1)}}for(let N=0;N<260;N++){let U=r(-250,250),q=r(-250,250),$=Xi(U,q);$<.5&&i()<.7||!H(U,q,2.5)&&$<.75||Jt(U,q)<.5||P(U,q,22)||kt(U,q,r(1,4),.4)}for(let N=0;N<70;N++){let U=r(0,6.28),q=r(8,38),$=166+Math.cos(U)*q,L=-38+Math.sin(U)*q,ht=Fs($,L);ht&&ht.d<1.5||Math.hypot($-Gi.x,L-Gi.z)<7||Jt($,L)<-.5||kt($,L,r(1.2,3.8),.45)}for(let N=0;N<26;N++){let U=r(-4,48),q=vn(U)-r(6,16);Math.hypot(q-184,U-28)<3||kt(q,U,r(.8,2.4),.5)}for(let N=0;N<18;N++){let U=r(0,6.28),q=r(10,22);kt(Zn.x+Math.cos(U)*q,Zn.z+Math.sin(U)*q,r(1,3),.4)}let Mt=[Bs(1,2),Bs(2,2),Bs(3,1)];Ut.forEach((N,U)=>N.length&&a.add(Qe(Mt[U],t.rock,N,{shadow:xt})));let Ht=ah(),Ee={purple:[],blue:[],pink:[],green:[]},Xt=[],ne=(N,U,q,$)=>{let L=yn(N,Jt(N,U)-.05,U,r(0,6.28),q,r(-.2,.2),r(-.2,.2));Ee[$].push(L),Xt.push(L)},ce=["purple","blue","pink","green"];for(let N of X.oak0.concat(X.oak1,X.pine.filter(()=>i()<.25))){let U=new O().setFromMatrixPosition(N);if(U.z<95&&i()<.75||i()<.3)continue;let q=1+Math.floor(i()*3),$=ce[Math.floor(i()*4)];for(let L=0;L<q;L++){let ht=r(0,6.28),et=r(1,2.4);ne(U.x+Math.cos(ht)*et,U.z+Math.sin(ht)*et,r(.6,1.6),$)}}{let{x:N,z:U}=Xc,q=[[-6.2,2,3.6,"purple"],[-7,-.6,2.6,"blue"],[-4.6,5,2.2,"pink"],[-8.2,3.6,3,"green"],[6.6,1.4,2.8,"blue"],[7.4,4,3.4,"purple"],[5.4,-4.6,2,"pink"],[-4.2,-5.6,2.4,"green"],[-9.5,-2.5,4.2,"purple"],[9.6,-1.8,3.8,"pink"],[2,7.4,2.6,"blue"],[-1.6,6.8,1.8,"green"],[8.4,6.2,2.2,"green"],[-10,5,2.8,"blue"]];for(let[$,L,ht,et]of q)ne(N+$,U+L,ht,et);for(let $=0;$<34;$++){let L=r(0,6.28),ht=r(4.5,15);ne(N+Math.cos(L)*ht,U+Math.sin(L)*ht,r(.5,1.4),ce[$%4])}}for(let N=0;N<30;N++){let U=r(0,6.28),q=r(3,16);ne(fn.x+Math.cos(U)*q,fn.z+Math.sin(U)*q,r(.6,1.5),i()<.6?"purple":"green")}a.add(Qe(Ht.stem,t.mushStem,Xt));for(let N of ce)Ee[N].length&&a.add(Qe(Ht.cap,t["mush_"+N],Ee[N]));let ft=[],Tt=[],Rt=[2200,4500,8e3][Y]||4500,Bt=0;for(;ft.length+Tt.length<Rt&&Bt<Rt*12;){Bt++;let N,U,q=i();if(q<.35?(N=r(-90,90),U=r(-110,60)):q<.7?(N=r(-160,160),U=r(95,240)):(N=r(-240,200),U=r(-240,240)),Ro(N,U)[0]<.55||Xi(N,U)>.6||Jt(N,U)<1||z(N,U,.5)||Math.abs(ra(N,U))>.05||B(N,U,1.5))continue;let L=U>95,ht=yn(N,Jt(N,U)-.05,U,r(0,6.28),r(.7,1.5)*(L?1.2:1));L&&i()<.45?Tt.push(ht):ft.push(ht)}md(t.grass,.14),md(t.fern,.08);let Lt=b0();a.add(Qe(Lt,t.grass,ft,{colors:ft.map(()=>new yt().setHSL(.3+i()*.12,.4,.45+i()*.3))})),a.add(Qe(Lt,t.fern,Tt,{colors:Tt.map(()=>new yt().setHSL(.33+i()*.08,.4,.5+i()*.3))})),l.grassMats=[t.grass,t.fern];for(let N=0;N<700;N++){let U=r(-120,160),q=r(95,240);if(Ro(U,q)[0]<.5)continue;let $=[[1,.4,.8],[.6,.45,1],[.4,.7,1]][N%3];l.flowers.push(U,Jt(U,q)+.2,q,...$)}for(let N=0;N<260;N++){let U=r(-60,60),q=r(-80,50);Math.abs(ra(U,q))>.02||Ro(U,q)[0]<.6||z(U,q,.5)||l.flowers.push(U,Jt(U,q)+.2,q,...[[1,.45,.75],[.7,.5,1]][N%2])}let Qt=(N,U,q,$,L,ht=.5,et=4,_t)=>{for(let J=0;J<$;J++){let wt=r(0,6.28),at=Math.sqrt(i())*q,pt=N+Math.cos(wt)*at,I=U+Math.sin(wt)*at;l.fireflies.push(pt,(_t??Jt(pt,I))+r(ht,et),I,...L)}};Qt(30,165,90,420,[.6,1,.5]),Qt(30,168,14,120,[.5,1,.8]),Qt(-110,172,30,80,[.8,.5,1]),Qt(0,-10,60,90,[1,.85,.4]);for(let N=0;N<260;N++){let U=r(ee.w0,ee.e0),q=Re(U)+r(-7,7);l.fireflies.push(U,Pn(U)+r(.4,5),q,.4,.7,1)}Qt(0,-188,45,140,[.6,.8,1],2,30,14),Qt(-85,-110,30,60,[.5,.7,1]),Qt(170,-38,30,50,[.6,.8,1]);{let N=ye.glows,U=new Fe(1,1);U.rotateX(-Math.PI/2);let q=new be({map:e.glow,transparent:!0,blending:Ke,depthWrite:!1,toneMapped:!1,fog:!0}),$=N.map(ht=>{let et=ht.y??Jt(ht.x,ht.z);if(ht.y==null){let _t=ye.surfaces.find(J=>Math.abs(ht.x-J.x)<J.hx+.5&&Math.abs(ht.z-J.z)<J.hz+.5&&J.y0>et);_t&&(et=_t.y0)}return yn(ht.x,et+.12,ht.z,0,ht.size)}),L=Qe(U,q,$,{colors:N.map(ht=>ht.color)});L.renderOrder=2,a.add(L)}{let U=[],q=[];for(let ht=0;ht<=160;ht++){let et=ht/160*Math.PI*2,_t=820,J=60+140*Math.pow(Math.abs(Math.sin(et*3.1)*.5+Math.sin(et*7.3+1)*.3+Math.sin(et*17+2)*.2),1.3)+ht%2*25,wt=Math.cos(et)>.55?.15:1;if(U.push(Math.cos(et)*_t,-60,Math.sin(et)*_t,Math.cos(et)*_t,J*wt,Math.sin(et)*_t),ht>0){let at=(ht-1)*2;q.push(at,at+2,at+1,at+1,at+2,at+3)}}let $=new de;$.setAttribute("position",new qt(U,3)),$.setIndex(q);let L=new Et($,new be({color:new yt(.018,.014,.06),fog:!1,side:Oe}));L.renderOrder=-5,L.frustumCulled=!1,l.farMountains=L,s.add(L)}return Object.assign(o,{lucien:pe(13.5,d,-11.5),berthe:pe(-24,d,25.5),gaspard:pe(-20.4,d,.9),margot:pe(-19,d,-7.1),start:pe(Vi.x,d,Vi.z),mushBlue:pe(-40,Jt(-40,135),135),mushPink:pe(75,Jt(75,140),140),mushGreen:pe(10,Jt(10,210),210),cat:pe(184,Jt(184,28),28),colossus:pe(Zn.x,Jt(Zn.x,Zn.z),Zn.z),arena:pe(Tn.x,Jt(Tn.x,Tn.z),Tn.z)}),o.shards=[[22,15],[-128,10],[176,-47],[2,Re(2)+7.3],[-85,-86],[-60,200],[-101,184],[0,-128],[190,6],[45,184]].map(([N,U],q)=>{let $=Jt(N,U);return q===7&&($=14),q===1&&($+=.5),pe(N,$,U)}),{root:a,anchors:o,extras:l}}var ha=(s=0,t=0,e=0)=>new O(s,t,e),E0=ha(0,1,0),gd=new Cn,w0=new Cn,y_=ha(),__=ha(),M_=ha();function la(s,t,e=M_){return e.set($t(s-.8,t)-$t(s+.8,t),1.6,$t(s,t-.8)-$t(s,t+.8)).normalize()}function xs(s,t,e,n=0,i=1,r=i,a=i,o=null){return gd.setFromAxisAngle(E0,n),o&&(w0.setFromUnitVectors(E0,o),gd.premultiply(w0)),new Me().compose(__.set(s,t,e),gd,y_.set(i,r,a))}function ca(s,t,e=.5){for(let n of ur(s,t))if(!(n.dead||n.cave||n.t==="canopy"))if(n.t==="c"){if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!1}else{let i=s-n.x,r=t-n.z,a=i*n.c-r*n.s,o=i*n.s+r*n.c;if(Math.abs(a)<n.hx+e&&Math.abs(o)<n.hz+e)return!1}for(let n of ye.surfaces){let i=s-n.x,r=t-n.z,a=i*n.c-r*n.s,o=i*n.s+r*n.c;if(Math.abs(a)<=n.hx+e&&Math.abs(o)<=n.hz+e)return!1}return!0}var xd=(s,t,e=24)=>s>ee.w0-10&&s<ee.e0+10&&Math.abs(t-Re(s))<e,T0=(s,t)=>Math.hypot(s-Ae.x,t-Ae.z)<Ae.rChasm+6||Math.abs(s)<8&&t<-95&&t>-160,b_=(s,t)=>{let e=Fs(s,t);return e&&e.d<.2?Math.max(e.h,$t(s,t))+(e.seg.road.id==="cross"?.09:.06):null},S_=(s,t)=>or.find(e=>e.type==="disc"?Math.hypot(s-e.x,t-e.z)<e.r-.5:Math.abs(s-e.x)<e.hx-.5&&Math.abs(t-e.z)<e.hz-.5);function E_(s){let t=new Fe(2,2);t.rotateX(-Math.PI/2);let e=new Pe({vertexShader:`attribute vec2 aHalf; attribute vec2 aM; varying vec2 vP, vHalf, vM; varying float vD;
      void main(){ vP = position.xz * (aHalf + aM.x); vHalf = aHalf; vM = aM;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vP, vHalf, vM; varying float vD;
      void main(){ float d = length(max(abs(vP) - vHalf, 0.0));
        float a = (1.0 - smoothstep(0.0, vM.x, d)); a = a * a * vM.y * (1.0 - smoothstep(70.0, 140.0, vD));
        gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=s.length,i=new Js(t,e,n),r=new Float32Array(n*2),a=new Float32Array(n*2);return s.forEach((o,l)=>{i.setMatrixAt(l,xs(o.x,o.y,o.z,o.ry||0,o.hx+o.m,1,o.hz+o.m,o.normal||null)),r[l*2]=o.hx,r[l*2+1]=o.hz,a[l*2]=o.m,a[l*2+1]=o.a}),t.setAttribute("aHalf",new _i(r,2)),t.setAttribute("aM",new _i(a,2)),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.renderOrder=1,i}function w_(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=Ve(31);t.strokeStyle="#2a3a20",t.lineWidth=3,t.beginPath(),t.moveTo(32,0);for(let i=0;i<=256;i+=16)t.lineTo(32+Math.sin(i*.05)*6,i);t.stroke();for(let i=0;i<46;i++){let r=e()*250,a=32+Math.sin(r*.05)*6+(e()-.5)*28;t.fillStyle=`hsl(${105+e()*40}, ${35+e()*25}%, ${18+e()*16}%)`,t.beginPath(),t.ellipse(a,r,5+e()*4,3+e()*3,e()*3,0,Math.PI*2),t.fill()}let n=new Fi(s);return n.colorSpace=rn,n}function T_(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,30,64,64,62);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(255,255,255,0.9)"),e.addColorStop(.75,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Fi(s)}function A0(s,t,e,n=1,i={}){let r=new se;r.name="details",s.add(r);let a=Ve(5150),o=(p,x)=>p+(x-p)*a(),l=n,c=[.55,1,1.35][l]||1,h=4,u=new si,d=[];for(let p of ye.colliders){if(p.t!=="b"||p.low||p.cave||p.dead||p.hx<1.6||p.hz<1.6||p.hx>16||p.hz>16)continue;let x=$t(p.x,p.z);x<-1||d.push({x:p.x,y:x+.18,z:p.z,ry:Math.atan2(p.s,p.c),hx:p.hx,hz:p.hz,m:1.5,a:.62})}for(let p of i.trees||[]){if(Xi(p.x,p.z)>.45||p.kind==="dead"&&a()<.5)continue;let x=(p.kind==="pine"?1.6:2.4)*p.s;d.push({x:p.x,y:$t(p.x,p.z)+.06,z:p.z,hx:.3,hz:.3,m:x,a:.5,normal:la(p.x,p.z).clone()})}{let p=[],x=(v,b,M,E)=>{let S=new nn(1,18),y=S.attributes.position,_=a()*10;for(let R=1;R<y.count;R++){let w=Math.atan2(y.getY(R),y.getX(R)),A=.75+.25*Math.sin(w*3+_)+.12*Math.sin(w*7+_*2);y.setXY(R,y.getX(R)*A,y.getY(R)*A)}S.rotateX(-Math.PI/2),S.scale(M,1,M*o(.55,1)),S.rotateY(o(0,6.28)),S.translate(v,E,b),p.push(S)},m=Math.round(46*c),g=0;for(let v=0;v<600&&g<m;v++){let b=a(),M,E;b<.45?(M=o(-4,4),E=o(-50,45)):b<.7?(M=o(-50,50),E=o(-6.8,-1.2)):b<.85?(M=o(6,29),E=o(-23,-9)):(M=o(-3.2,3.2),E=o(-150,-106));let S=S_(M,E),y=E<-105&&E>-150,_=y?Ao.y+.04:S?(S.y??h)+.15:b_(M,E);_==null||!y&&!ca(M,E,.9)||(x(M,E,o(.55,1.6),_+.03),g++)}if(p.length){let v=new Et(_n(p),t.puddle);v.receiveShadow=!0,v.renderOrder=1,r.add(v)}}{let p=[];for(let x of ye.lamps){let m=x.y-x.gy-.2;if(m<1.5)continue;let g=new pn(.16,1.9,m,16,4,!0),v=g.attributes.position,b=new Float32Array(v.count*3),M=x.color!=="blue";for(let E=0;E<v.count;E++){let S=(v.getY(E)+m/2)/m,y=Math.pow(fe(S,0,1),1.6)*.085;b[E*3]=(M?1:.35)*y,b[E*3+1]=(M?.66:.6)*y,b[E*3+2]=(M?.3:1)*y}g.setAttribute("color",new he(b,3)),g.translate(x.x,x.gy+.2+m/2,x.z),p.push(g)}if(p.length){let x=_n(p,!0),m=new Et(x,new be({vertexColors:!0,transparent:!0,blending:Ke,depthWrite:!1,side:Oe,fog:!0}));m.renderOrder=3,r.add(m)}}{let p=[[35.2,6.1],[26.2,6],[14.6,5.9],[9.6,6.2],[-36.5,6]],x=["linen","clothRed","clothBlue","linen","flowerC"];for(let[m,g]of p){let M=h+g,E=.55,S=[];for(let _=0;_<=8;_++){let R=_/8;S.push(ha(re(-5.25,5.25,R),M-Math.sin(R*Math.PI)*E,m))}for(let _=0;_<8;_++){let R=S[_],w=S[_+1],A=R.distanceTo(w),D=new pn(.012,.012,A,4).rotateZ(Math.PI/2-Math.atan2(w.y-R.y,w.x-R.x));D.translate((R.x+w.x)/2,(R.y+w.y)/2,m),u.add("rope",D)}let y=4+Math.floor(a()*3);for(let _=0;_<y;_++){let R=.12+_*.76/(y-1)+o(-.03,.03),w=re(-5.25,5.25,R),A=M-Math.sin(R*Math.PI)*E,D=o(.45,.8),F=o(.6,1),P=new Fe(D,F,1,2);P.translate(0,-F/2,0),P.rotateX(o(-.12,.12)),P.translate(w,A,m),u.add(x[Math.floor(a()*x.length)],P)}}}{let p=(S,y,_,R)=>{u.add("sack",new Ze(.34,8,6).scale(1,1.25,.85).translate(0,.36,0).rotateY(R).translate(S,_,y)),u.add("rope",new dn(.12,.025,4,8).rotateX(Math.PI/2).translate(S,_+.75,y))},x=(S,y,_,R)=>{u.add("straw",jt(.36,.28,.32,10).translate(S,_,y));for(let w=0;w<6;w++)u.add(R,new Ze(R==="pumpkin"?.13:.1,6,5).translate(S+o(-.18,.18),_+.34,y+o(-.18,.18)))},m=(S,y,_,R)=>{let w=yn(S,_,y,R);u.add("wood",gt(1.7,.08,.42).translate(0,.45,0),w),u.add("wood",gt(1.7,.36,.06).translate(0,.62,-.19),w);for(let A of[-.72,.72])u.add("beam",gt(.08,.45,.38).translate(A,0,0),w);ze(S,y,.85,.25,R,{low:!0})},g=(S,y,_,R)=>{let w=yn(S,_,y,R);for(let A=0;A<3;A++)for(let D=0;D<5-A;D++)u.add("bark",jt(.13,.13,1.1,7).rotateX(Math.PI/2).translate(-.55+A*.13+D*.27,.13+A*.23,0),w);ze(S,y,.75,.6,R,{low:!0})},v=(S,y,_,R)=>{let w=yn(S,_,y,R);u.add("wood",gt(2.2,.12,1.2).translate(0,.62,0),w);for(let A of[-.6,.6])u.add("wood",gt(2.2,.45,.07).translate(0,.7,A),w);for(let A of[-1.1,1.1])u.add("wood",gt(.07,.45,1.2).translate(A,.7,0),w);for(let A of[-.68,.68])u.add("wood",jt(.5,.5,.1,12).rotateX(Math.PI/2).translate(-.25,.5,A),w),u.add("iron",jt(.09,.09,.14,6).rotateX(Math.PI/2).translate(-.25,.5,A),w);for(let A of[-.35,.35])u.add("beam",gt(1.6,.07,.07).translate(1.85,.55,A).rotateZ(-.12),w);u.add("hay",gt(1.9,.45,1).translate(0,.72,0),w),ze(S,y,1.4,.75,R)},b=(S,y,_,R,w)=>{let A=yn(S,_,y,R);u.add("wood",gt(1.4,.45,.5,{tile:1}),A);for(let D=0;D<6;D++)u.add("leavesDark",new sn(.17,0).translate(-.55+D*.22,.52,o(-.08,.08)),A),u.add(w,new sn(.075,0).translate(-.55+D*.22+o(-.06,.06),.66,o(-.1,.1)),A);ze(S,y,.7,.25,R,{low:!0})},M=(S,y,_)=>ca(S,y,_);[[-1,31],[-1,24.5],[-1,15.5],[-1,-10],[-1,-27],[-1,-38.5],[1,29],[1,21],[1,10],[1,-27],[1,-44]].forEach(([S,y],_)=>{let R=S*4.55;if(!M(R,y,.4))return;let w=h+.06;_%3===0?(p(R,y,w,o(0,6)),p(R,y+.75,w,o(0,6))):_%3===1?x(R,y,w,a()<.5?"apple":"pumpkin"):b(R,y,w,Math.PI/2,["flowerA","flowerB","flowerC"][_%3]),_e(R,y,.45,{low:!0})});for(let[S,y,_]of[[11.4,-18.6,"pumpkin"],[8.5,-18.7,"cabbage"],[24.2,-14,"apple"],[27,-14.1,"pumpkin"]])x(S,y,h+.13,_);for(let S=0;S<7;S++)u.add("pumpkin",new Ze(o(.18,.3),9,6).scale(1,.75,1).translate(13+o(-.6,.6),h+.32,-19.6+o(-.4,.4)));m(15,-10.2,h+.13,Math.PI),m(20,-10.2,h+.13,Math.PI),m(-3.6,-60,h+.13,Math.PI/2),v(30.5,-21.5,h+.13,.4),v(-27,24.5,h,1.2);for(let[S,y,_]of[[-26.6,6.6,0],[-16.9,6.6,0],[26.8,-3.2,0],[-42,5.8,0]])M(S,y,.6)&&g(S,y,$t(S,y),_);for(let[S,y]of[[-12,-1],[12.5,-7.2],[-34,-7.4],[36,-1]])M(S,y,.8)&&b(S,y,h+.09,0,["flowerA","flowerB","flowerC"][Math.floor(a()*3)]);for(let S=0;S<14;S++){let y=o(-45,45),_=o(-70,42);if(Math.abs(y)<4.5||!M(y,_,.6))continue;let R=$t(y,_);u.add("wood",jt(.4,.34,.95,10,{tile:1.2}).translate(y,R,_)),u.add("water",new nn(.33,10).rotateX(-Math.PI/2).translate(y,R+.88,_)),_e(y,_,.45)}}let f=(p,x,m=1,g=.6)=>{if(Math.abs(p)>248||Math.abs(x)>248||$t(p,x)<.6||Xi(p,x)>g||p>vn(x)-18||T0(p,x))return!1;let b=Fs(p,x);return b&&b.d<1.2||Math.abs(p)<50&&x>-80&&x<46?!1:ca(p,x,m)};{let p=_n([new sn(.9,0).scale(1,.75,1),new sn(.65,0).scale(1,.8,1).translate(.7,-.1,.25),new sn(.6,0).scale(1,.8,1).translate(-.6,-.12,-.3)]);{let w=p.attributes.position,A=Ve(8);for(let D=0;D<w.count;D++){let F=.88+A()*.24;w.setXYZ(D,w.getX(D)*F,w.getY(D)*F,w.getZ(D)*F)}p.computeVertexNormals()}let x=[],m=[],g=Math.round(520*c);for(let w=0;w<g*8&&x.length<g;w++){let A,D,F=a();if(F<.4)A=o(-240,240),D=o(95,245);else if(F<.55){let B=o(0,6.28),z=o(52,80);A=Math.cos(B)*z,D=-15+Math.sin(B)*z}else F<.75?(A=o(ee.w0,ee.e0),D=Re(A)+(a()<.5?-1:1)*o(13,26)):(A=o(-245,190),D=o(-245,245));if(!f(A,D,.8))continue;let P=o(.55,1.25);x.push(xs(A,$t(A,D)-.15*P,D,o(0,6.28),P,P*o(.8,1.15),P,la(A,D))),m.push(new yt().setHSL(.3+a()*.12,.35,.28+a()*.2)),P>.8&&d.push({x:A,y:$t(A,D)+.05,z:D,hx:.2,hz:.2,m:1.4*P,a:.4,normal:la(A,D).clone()})}r.add(Qe(p,t.leaves,x,{colors:m}));let v=[[],[]],b=[[],[]],M=[Bs(11,0),Bs(12,0)],E=Math.round(700*c);for(let w=0;w<E*6&&v[0].length+v[1].length<E;w++){let A,D,F=a();if(F<.35){let H=cr[Math.floor(a()*cr.length)],X=a(),G=a()<.5?-1:1,Y=H.bx-H.ax,Z=H.bz-H.az,Ct=Math.hypot(Y,Z)||1;A=re(H.ax,H.bx,X)+-Z/Ct*G*(H.hw+o(.4,2.2)),D=re(H.az,H.bz,X)+Y/Ct*G*(H.hw+o(.4,2.2))}else F<.6?(A=o(ee.w0,ee.e0),D=Re(A)+(a()<.5?-1:1)*o(8,24)):(A=o(-245,200),D=o(-245,245));if(Math.abs(A)>248||Math.abs(D)>248||T0(A,D)||A>vn(D)-8)continue;let P=$t(A,D);if(P<-6||Math.abs(A)<46&&D>-78&&D<44&&!(Fs(A,D)?.d>.3)||!ca(A,D,.3))continue;let B=o(.12,.55),z=a()<.5?0:1;v[z].push(xs(A,P-B*.25,D,o(0,6.28),B,B*o(.6,1),B*o(.8,1.2),la(A,D))),b[z].push(new yt().setHSL(.62,.08,.35+a()*.3))}v.forEach((w,A)=>w.length&&r.add(Qe(M[A],t.rock,w,{colors:b[A]})));let S=_n([jt(.32,.28,4.2,9).rotateZ(Math.PI/2).translate(2.1,.3,0),jt(.09,.05,1.1,5).rotateZ(.9).translate(1.3,.75,.2)]);zn(S,1.5);let y=_n([jt(.42,.55,.7,10),jt(.12,.2,.5,5).rotateZ(1.3).translate(.5,.1,0)]),_=[],R=[];for(let w=0;w<900&&(_.length<40*c||R.length<46*c);w++){let A=o(-240,240),D=a()<.7?o(96,245):o(-240,90);if(!f(A,D,1.6,.35))continue;let F=$t(A,D),P=o(0,6.28);if(_.length<40*c&&a()<.5){_.push(xs(A,F-.12,D,P,o(.8,1.2),1,1,la(A,D)));let B=A+Math.cos(-P)*2.1,z=D+Math.sin(-P)*2.1;ze(B,z,2.1,.35,P,{low:!0}),d.push({x:B,y:F+.05,z,ry:P,hx:2,hz:.25,m:.7,a:.45})}else R.length<46*c&&(R.push(xs(A,F-.1,D,P,o(.7,1.2))),_e(A,D,.5),d.push({x:A,y:F+.05,z:D,hx:.3,hz:.3,m:.9,a:.45}))}r.add(Qe(S,t.bark,_,{shadow:l>1})),r.add(Qe(y,t.bark,R,{shadow:l>1}))}{let p=(()=>{let _=[];for(let A=0;A<4;A++){let D=new Fe(.5,1.8,1,3);D.translate(0,.9,0),D.rotateY(A*Math.PI/4),_.push(D)}let R=_n(_),w=R.attributes.position;for(let A=0;A<w.count;A++){let D=w.getY(A);w.setX(A,w.getX(A)+D*D*.04)}return R.computeVertexNormals(),R})(),x=[],m=[],g=[],v=[];for(let _=ee.w0+4;_<ee.e0-4;_+=o(1.2,2.6)){let R=Pn(_);for(let w of[-1,1]){if(Math.abs(_-ar.x)<6||a()<.35)continue;let A=Re(_)+w*o(6.2,8.3),D=$t(_,A);if(D>R+.8||D<R-1.4)continue;let F=o(.7,1.25);if(x.push(xs(_+o(-.5,.5),Math.max(D,R-.6),A,o(0,6.28),F,F*o(.9,1.4),F)),m.push(new yt().setHSL(.24+a()*.08,.35,.3+a()*.15)),a()<.45){let P=Re(_)+w*o(4.6,6.4),B=o(.35,.7);g.push(xs(_+o(-1,1),R+.04,P,o(0,6.28),B,1,B)),a()<.3&&v.push(xs(_,R+.12,P,o(0,6.28),B))}}}r.add(Qe(p,t.grass,x,{colors:m}));let b=new nn(1,14,.35,Math.PI*2-.35);b.rotateX(-Math.PI/2),r.add(Qe(b,new $e({color:1980962,roughness:.55,side:Oe}),g));let M=new wn(.16,.16,6,1,!0).rotateX(Math.PI);v.length&&r.add(Qe(M,new be({color:new yt(1.6,1,1.5),side:Oe}),v));let E=new $e({map:w_(),alphaTest:.4,side:Oe,roughness:.9});A_(E);let S=new Fe(.9,1,1,4);S.translate(0,-.5,0);let y=[];for(let _=0;_<2500&&y.length<260*c;_++){let R=o(ee.w0+2,ee.e0-2),w=a()<.5?-1:1,A=Re(R)+w*o(9,22);if(Math.abs(R-ar.x)<5||Xi(R,A)<.9)continue;let F=la(R,A).clone(),P=o(2.5,6.5),B=o(.8,1.3),z=Math.acos(fe(F.y,-1,1)),H=Math.hypot(F.x,F.z)||1,G=ha(F.x/H*Math.cos(z),-Math.sin(z),F.z/H*Math.cos(z)).normalize().clone().negate(),Y=new O().crossVectors(G,F).normalize(),Z=new Me().makeBasis(Y.multiplyScalar(B),G.multiplyScalar(P),F.clone());Z.setPosition(R+F.x*.12,$t(R,A)+F.y*.12+.05,A+F.z*.12),y.push(Z)}r.add(Qe(S,E,y))}{let x=175;for(let _=175;_<215;_+=.5)if($t(_,37)<1.05){x=_-.5;break}let m=18,g=1.25,v=1.15,b=x+m/2;for(let _=0;_<m/.5;_++)u.add("wood",gt(.46,.09,v*2,{tile:.5}).translate(x+.25+_*.5,g-.09,37));for(let _=0;_<=m/2.25;_++)for(let R of[-1,1]){let w=x+_*2.25,A=37+R*(v-.05),D=Math.min($t(w,A),-.2)-1.5;u.add("bark",jt(.13,.15,g+.5-D,7).translate(w,D,A))}for(let _ of[-1,1])u.add("wood",gt(m,.08,.08).translate(b,g+.55,37+_*(v-.05)));Do(b,37,m/2,v,0,g,g,"wood"),r.userData.pier={x0:x,x1:x+m,z:37,hz:v,y:g},ze(b,37+v+.05,m/2,.06,0,{low:!0}),ze(b,37-v-.05,m/2,.06,0,{low:!0}),gs(u,x+m-.6,g,37+.7,{ry:Math.PI,h:2.6}),u.add("wood",gt(.7,.7,.7,{tile:.7}).rotateY(.3).translate(x+3,g,37-.5)),u.add("wood",gt(.55,.55,.55,{tile:.55}).rotateY(-.2).translate(x+3.1,g+.7,37-.45)),u.add("wood",jt(.36,.3,.9,10).translate(x+6,g,37+.6)),u.add("rope",new dn(.3,.05,5,12).rotateX(Math.PI/2).translate(x+9.5,g+.05,37-.6)),_e(x+3,37-.5,.5,{ymin:g-.5}),_e(x+6,37+.6,.4,{ymin:g-.5});let M=new se;{let _=new Ze(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);_.scale(.85,.5,2.2);let R=_.clone();R.scale(.9,.9,.93);let w=new Et(_,t.wood);w.material=t.wood;let A=new Et(R,t.dark),D=new Et(new dn(1,.05,4,28).rotateX(Math.PI/2).scale(.85,1,2.2),t.beam),F=new Et(gt(1.5,.06,.3),t.wood);F.position.y=-.2;let P=new Et(jt(.03,.03,2.4,5).rotateZ(1.35).translate(0,-.05,.4),t.wood);M.add(w,A,D,F,P),M.position.set(x+11,.12,37+2.9),M.rotation.y=.12,r.add(M)}let E=new be({map:T_(),transparent:!0,depthWrite:!1,opacity:.5,color:new yt(.7,.85,1.2),fog:!0}),S=[],y=[];for(let _=0;_<9;_++){let R=o(-80,70),w=vn(R)+o(4,30),A=o(1.4,3.6);y.push(xs(w,-A*.35,R,o(0,6.28),A,A*o(.7,1.1),A*o(.8,1.2)));let D=new Et(new Fe(1,1).rotateX(-Math.PI/2),E);D.position.set(w,.06,R),D.scale.setScalar(A*2.6),D.renderOrder=2,r.add(D),S.push({m:D,s:A*2.6,ph:a()*6})}r.add(Qe(Bs(21,1),t.rock,y)),ye.anim.push(_=>{M.position.y=.1+Math.sin(_*1.1)*.06,M.rotation.z=Math.sin(_*.9)*.04,M.rotation.x=Math.sin(_*.7+1)*.025;for(let R of S){let w=.5+.5*Math.sin(_*.9+R.ph);R.m.scale.setScalar(R.s*(.92+w*.16)),R.m.material.opacity=.5}});for(let _=0;_<7;_++){let R=o(-6,52),w=vn(R)-o(7,16),A=$t(w,R);A<.2||!ca(w,R,1)||u.add("bark",jt(.14,.1,o(1.6,3.2),6).rotateZ(Math.PI/2).rotateY(o(0,6)).translate(w,A+.1,R))}}{let p=Ae.y;for(let[x,m]of[[-4.6,-151.5],[4.6,-151.5],[-10,-170],[10,-170],[-10,-196],[10,-196]]){u.add("iron",jt(.5,.22,1.1,8).translate(x,p,m)),u.add("iron",jt(.08,.08,.9,6).translate(x,p-.85,m));let g=qe(x,p+1.8,m,16747066,6,11,.45,1.6);ye.fires.push({x,y:p+1.15,z:m,kind:"camp",light:g}),Os(x,p+.02,m,6,16742960,.5),_e(x,m,.55)}}{let m=$t(-52,-112);u.add("bark",jt(.07,.08,2.6,6).translate(-52,m,-112)),u.add("bark",jt(.05,.05,1.9,6).rotateZ(Math.PI/2).translate(-52,m+1.9,-112)),u.add("sack",new Ze(.26,8,6).translate(-52,m+2.55,-112)),u.add("straw",Jn(.42,.45,8).translate(-52,m+2.68,-112)),u.add("cloth",gt(.7,.85,.3).translate(-52,m+1.25,-112));for(let v of[-1,1])u.add("straw",Jn(.09,.35,5).rotateZ(v*1.9).translate(-52+v*.95,m+1.9,-112));_e(-52,-112,.3);for(let[v,b]of[[-48,-118],[-56,-105],[-60,-120]]){let M=$t(v,b);u.add("hay",jt(.8,.8,1.1,12).rotateZ(Math.PI/2).rotateY(o(0,3)).translate(v,M+.8,b)),_e(v,b,.85)}{let M=$t(-76,-86),E=yn(-76,M,-86,.7);u.add("wood",gt(2,.1,1.1).rotateZ(1.2).translate(0,.7,0),E),u.add("wood",jt(.5,.5,.1,12).rotateX(Math.PI/2).translate(.6,.5,.75),E),u.add("wood",jt(.5,.5,.1,12).rotateX(1.2).translate(-.4,.06,-.8),E),ze(-76,-86,1.1,.8,.7)}let g=(v,b,M,E)=>{let S=Math.hypot(M-v,E-b),y=Math.ceil(S/1.6),_=Math.atan2(M-v,E-b);for(let R=0;R<=y;R++){let w=R/y,A=re(v,M,w),D=re(b,E,w);u.add("iron",gt(.06,1.2,.06).translate(A,$t(A,D)-.05,D)),u.add("iron",Jn(.05,.14,4).translate(A,$t(A,D)+1.15,D))}for(let R of[.35,.95]){let w=(v+M)/2,A=(b+E)/2;u.add("iron",gt(.04,.05,S).rotateY(_).translate(w,$t(w,A)+R,A))}ze((v+M)/2,(b+E)/2,.08,S/2,_,{low:!0})};g(-43.5,-99.5,-30.5,-99.5),g(-43.5,-99.5,-43.5,-86.5),g(-30.5,-99.5,-30.5,-93)}for(let p of cr){let x=p.road.id;if(!["east","forest","hamlet","west","beach"].includes(x))continue;let m=p.bx-p.ax,g=p.bz-p.az,v=Math.hypot(m,g);if(v<.5)continue;let b=-g/v,M=m/v,E=Math.floor((p.ax+p.az)/23)%2?1:-1;if((Math.floor(p.ax/9+p.az/13)&3)===0)continue;let S=p.hw+.9,y=p.ax+b*S*E,_=p.az+M*S*E,R=p.bx+b*S*E,w=p.bz+M*S*E;if(Math.abs(y)<52&&_>-80&&_<48||!ca((y+R)/2,(_+w)/2,.3)||xd(y,_,14))continue;let A=$t(y,_),D=$t(R,w);u.add("beam",gt(.12,1.1,.12).translate(y,A-.05,_));let F=Math.atan2(R-y,w-_),P=Math.hypot(R-y,w-_),B=(y+R)/2,z=(_+w)/2,H=(A+D)/2,X=Math.atan2(D-A,P);for(let G of[.45,.85]){let Y=gt(.06,.09,P+.1);Y.rotateX(-X),Y.rotateY(F),Y.translate(B,H+G,z),u.add("wood",Y)}}{let p=[[0,42,-188,34,26],[-100,36,-146,22,12],[170,34,-40,10,6]],x=p.reduce((S,y)=>S+y[4],0),m=new Float32Array(x*3),g=new Float32Array(x*4),v=0;for(let[S,y,_,R,w]of p)for(let A=0;A<w;A++,v++)m[v*3]=S,m[v*3+1]=y+o(-6,8),m[v*3+2]=_,g[v*4]=R*o(.5,1.2),g[v*4+1]=o(.25,.6)*(a()<.5?-1:1),g[v*4+2]=o(0,6.28),g[v*4+3]=o(.8,1.3);let b=new de;b.setAttribute("position",new he(m,3)),b.setAttribute("par",new he(g,4));let M=new Pe({uniforms:{uTime:{value:0},uScale:{value:600}},vertexShader:`attribute vec4 par; uniform float uTime, uScale; varying float vF;
        void main(){
          float a = par.z + uTime * par.y;
          vec3 p = position + vec3(cos(a) * par.x, sin(uTime * 0.7 + par.z) * 2.5, sin(a) * par.x * 0.8);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vF = sin(uTime * 22.0 * par.w + par.z * 9.0);
          gl_PointSize = clamp(0.9 * uScale / max(-mv.z, 1.0), 2.0, 48.0);
        }`,fragmentShader:`varying float vF;
        void main(){
          vec2 q = gl_PointCoord - 0.5; q.y = -q.y;
          float wing = abs(q.x) * (0.55 + 0.45 * vF) * 1.4;
          float body = step(length(q * vec2(3.2, 1.8)), 0.17);
          float w = step(abs(q.y - wing + 0.08), 0.07 + 0.08 * (1.0 - abs(q.x) * 2.0)) * step(abs(q.x), 0.48);
          float a = max(body, w);
          if (a < 0.5) discard;
          gl_FragColor = vec4(0.015, 0.012, 0.03, 1.0);
        }`,transparent:!1}),E=new Ui(b,M);E.frustumCulled=!1,r.add(E),ye.anim.push(S=>{M.uniforms.uTime.value=S}),r.userData.bats=M}{let p=[],x=(_,R,w,A,D,F)=>p.push([_,R,w,a()*6.283,A,D,F]);for(let _=ee.w0+6;_<ee.e0-4;_+=o(8,13)/c)x(_,Pn(_)+o(1,1.6),Re(_)+o(-3.5,3.5),o(13,19),o(2.6,3.6),1);for(let _ of["forest","ruins"]){let R=na.find(w=>w.id===_);for(let w=0;w<R.pts.length-1;w++){let[A,D]=R.pts[w],[F,P]=R.pts[w+1],B=Math.hypot(F-A,P-D);for(let z=o(0,6);z<B;z+=o(9,14)/c){let H=z/B,X=a()<.5?-1:1,G=X*o(4,12),Y=re(A,F,H)-(P-D)/B*G,Z=re(D,P,H)+(F-A)/B*G;xd(Y,Z,16)||Xi(Y,Z)>.5||x(Y,$t(Y,Z)+o(.6,1),Z,o(10,15),o(2,2.8),0)}}}let m=(i.trees||[]).filter(_=>_.z>104&&Math.hypot(_.x-Ei.x,_.z-Ei.z)>14);for(let _=0,R=0;_<600&&R<34*c&&m.length;_++){let w=m[Math.floor(a()*m.length)],A=w.x+o(-6,6),D=w.z+o(-6,6);Xi(A,D)>.45||xd(A,D,16)||(x(A,$t(A,D)+o(.7,1.1),D,o(11,16),o(2.2,3),0),R++)}let g=[[-37,-93,12,5],[ds.x,ds.z,20,6],[Tn.x,Tn.z,18,5],[fn.x,fn.z,22,6],[wi.x,wi.z,14,4]];for(let[_,R,w,A]of g)for(let D=0;D<Math.round(A*c);D++){let F=a()*6.283,P=Math.sqrt(a())*w,B=_+Math.cos(F)*P,z=R+Math.sin(F)*P;x(B,$t(B,z)+o(.6,1),z,o(10,15),o(2,2.8),0)}for(let _=0;_<24;_++){let R=_/24*6.283+o(-.12,.12),w=o(Ae.rPlat+7,Ae.rChasm-7);x(Ae.x+Math.cos(R)*w,o(-15,-7),Ae.z+Math.sin(R)*w,o(18,26),o(6,9),1)}for(let _=-70;_<60;_+=o(9,14)/c){let R=vn(_)-o(2,10);x(R,Math.max($t(R,_),.4)+o(.8,1.3),_,o(14,20),o(2.4,3.2),0)}let v=p.length,b=new oo;b.setAttribute("position",new qt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),b.setIndex([0,1,2,0,2,3]);let M=new Float32Array(v*4),E=new Float32Array(v*3);p.forEach((_,R)=>{M.set(_.slice(0,4),R*4),E.set(_.slice(4),R*3)}),b.setAttribute("aC",new _i(M,4)),b.setAttribute("aS",new _i(E,3)),b.instanceCount=v;let S=new Pe({uniforms:{uTime:{value:0},uAlpha:{value:.5},uMoon:{value:new yt(.16,.18,.34)},uGlow:{value:new yt(.1,.28,.8)}},vertexShader:`attribute vec4 aC; attribute vec3 aS; uniform float uTime;
        varying vec2 vUv; varying float vA, vTint, vSeed;
        void main(){
          vec3 c = aC.xyz + vec3(sin(uTime * 0.045 + aC.w) * 2.4, 0.0, cos(uTime * 0.037 + aC.w * 1.7) * 2.4);
          vec2 tc = cameraPosition.xz - c.xz; float l = length(tc);
          vec2 rt = l > 0.001 ? vec2(tc.y, -tc.x) / l : vec2(1.0, 0.0);
          vec3 p = c + vec3(rt.x, 0.0, rt.y) * position.x * aS.x + vec3(0.0, position.y * aS.y, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
          vA = smoothstep(3.0, 11.0, l) * (1.0 - smoothstep(105.0, 165.0, l));
          vUv = position.xy + 0.5; vTint = aS.z; vSeed = aC.w;
        }`,fragmentShader:`uniform float uTime, uAlpha; uniform vec3 uMoon, uGlow;
        varying vec2 vUv; varying float vA, vTint, vSeed;
        float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hh(i), hh(i + vec2(1.0, 0.0)), f.x), mix(hh(i + vec2(0.0, 1.0)), hh(i + 1.0), f.x), f.y); }
        void main(){
          vec2 q = vUv * 2.0 - 1.0;
          float m = 1.0 - smoothstep(0.2, 1.0, length(vec2(q.x, (q.y + 0.2) * 1.3)));
          m *= smoothstep(-1.0, -0.6, q.y);
          float n = vn(vec2(vUv.x * 3.0 + uTime * 0.035 + vSeed * 3.0, vUv.y * 1.7 + vSeed)) * 0.62
                  + vn(vec2(vUv.x * 7.5 - uTime * 0.06 + vSeed, vUv.y * 4.0 - vSeed)) * 0.38;
          m *= smoothstep(0.18, 0.78, n);
          float a = m * vA * uAlpha;
          if (a < 0.003) discard;
          gl_FragColor = vec4(mix(uMoon, uGlow, vTint), a);
        }`,transparent:!0,depthWrite:!1}),y=new Et(b,S);y.frustumCulled=!1,y.renderOrder=2,y.name="mist",v&&r.add(y),ye.anim.push(_=>{S.uniforms.uTime.value=_}),r.userData.mist=y}return r.add(u.build(t,{castShadow:l>1,name:"details-batch"})),d.length&&r.add(E_(d)),r}function A_(s){s.onBeforeCompile=t=>{t.uniforms.uTime={value:0},s.userData.shader=t,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway = -position.y; transformed.x += sin(uTime * 1.3 + instanceMatrix[3].x * 0.7) * 0.12 * sway * sway;`)},ye.anim.push(t=>{s.userData.shader&&(s.userData.shader.uniforms.uTime.value=t)})}var R_=`
attribute vec3 color; attribute float phase; attribute float size;
uniform float uTime; uniform float uScale; uniform float uAmp; uniform float uFar;
varying vec3 vCol; varying float vA;
void main(){
  vec3 p = position;
  float t = uTime * (0.35 + fract(phase * 7.13) * 0.5);
  p += vec3(sin(t + phase * 6.28), sin(t * 1.3 + phase * 3.1) * 0.6, cos(t * 0.9 + phase * 5.0)) * uAmp;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.5 + 0.5 * sin(uTime * (1.2 + fract(phase * 3.7) * 2.5) + phase * 40.0);
  vA = mix(0.2, 1.0, tw) * smoothstep(uFar, uFar * 0.3, -mv.z);
  vCol = color;
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.5) * (0.6 + 0.4 * tw), 0.0, 64.0);
}`,C_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.4, a * vA);
}`;function Uo(s,{size:t=.16,amp:e=.6,far:n=220,seed:i=1}={}){let r=s.length/6,a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++)a[f*3]=s[f*6],a[f*3+1]=s[f*6+1],a[f*3+2]=s[f*6+2],o[f*3]=s[f*6+3],o[f*3+1]=s[f*6+4],o[f*3+2]=s[f*6+5],l[f]=Math.random(),c[f]=t*(.6+Math.random()*.8);let h=new de;h.setAttribute("position",new he(a,3)),h.setAttribute("color",new he(o,3)),h.setAttribute("phase",new he(l,1)),h.setAttribute("size",new he(c,1));let u={uTime:{value:0},uScale:{value:500},uAmp:{value:e},uFar:{value:n}},d=new Ui(h,new Pe({uniforms:u,vertexShader:R_,fragmentShader:C_,transparent:!0,depthWrite:!1,blending:Ke}));return d.frustumCulled=!1,d.renderOrder=3,{points:d,uniforms:u}}var P_=`
attribute vec3 color; attribute float size; attribute float alpha;
uniform float uScale;
varying vec3 vCol; varying float vA;
#include <fog_pars_vertex>
void main(){
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vCol = color; vA = alpha * smoothstep(0.6, 3.0, -mvPosition.z); // pas de nuage coll\xE9 \xE0 l'objectif
  gl_PointSize = clamp(size * uScale / max(-mvPosition.z, 0.3), 0.0, 256.0);
  #include <fog_vertex>
}`,L_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.0, a * vA);
}`,I_=`
varying vec3 vCol; varying float vA;
#include <fog_pars_fragment>
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(vCol, a * vA * 0.5);
  #include <fog_fragment>
}`,No=class{constructor(t,e=!1){this.max=t,this.cursor=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let n=new de;this.aPos=new he(this.pos,3).setUsage(jr),this.aCol=new he(this.col,3).setUsage(jr),this.aSize=new he(this.size,1).setUsage(jr),this.aAlpha=new he(this.alpha,1).setUsage(jr),n.setAttribute("position",this.aPos),n.setAttribute("color",this.aCol),n.setAttribute("size",this.aSize),n.setAttribute("alpha",this.aAlpha),this.uniforms=e?ei.merge([Nt.fog,{uScale:{value:500}}]):{uScale:{value:500}};let i=new Pe({uniforms:this.uniforms,vertexShader:P_,fragmentShader:e?I_:L_,transparent:!0,depthWrite:!1,blending:e?Ns:Ke,fog:e});this.points=new Ui(n,i),this.points.frustumCulled=!1,this.points.renderOrder=e?4:5,this.active=0}emit(t,e,n,i,r,a,o,l,c,h,u,d={}){let f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=n,this.vel[f*3]=i,this.vel[f*3+1]=r,this.vel[f*3+2]=a,this.col[f*3]=c,this.col[f*3+1]=h,this.col[f*3+2]=u,this.life[f]=o,this.maxLife[f]=o,this.size[f]=l,this.grav[f]=d.grav||0,this.drag[f]=d.drag||0,this.grow[f]=d.grow||0,this.a0[f]=d.alpha??1,this.alpha[f]=this.a0[f]}burst(t,e,n,i,r,a,o,l,c,h,u={}){for(let d=0;d<i;d++){let f=Math.random()*2-1,p=Math.random()*Math.PI*2,x=Math.sqrt(1-f*f),m=r*(.4+Math.random()*.6);this.emit(t,e,n,Math.cos(p)*x*m,f*m*(u.flat?.3:1)+(u.up||0),Math.sin(p)*x*m,a*(.6+Math.random()*.6),o*(.6+Math.random()*.7),l,c,h,u)}}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0){this.alpha[e]!==0&&(this.alpha[e]=0,this.size[e]=0);continue}this.life[e]-=t;let n=e*3,i=Math.max(0,1-this.drag[e]*t);this.vel[n]*=i,this.vel[n+1]=this.vel[n+1]*i-this.grav[e]*t,this.vel[n+2]*=i,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t,this.size[e]+=this.grow[e]*t;let r=this.life[e]/this.maxLife[e];this.alpha[e]=this.a0[e]*Math.min(1,r*3)*Math.min(1,(1-r)*8+.2),this.life[e]<=0&&(this.alpha[e]=0,this.size[e]=0)}this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=this.aAlpha.needsUpdate=!0}};var ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},D_=new Qs(-1,1,1,-1,0,1),vd=class extends de{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},N_=new vd,zs=class{constructor(t){this._mesh=new Et(N_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,D_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var fr=class extends ri{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ei.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new zs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fo=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},oh=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var lh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fr(ua),this.copyPass.material.blending=as,this.timer=new lo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(a instanceof Fo?n=!0:a instanceof oh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ch=class extends ri{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new yt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var R0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new yt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var da=class s extends ri{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new an(r,a,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new an(r,a,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=R0;this.highPassUniforms=ei.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ei.clone(ua.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader,premultipliedAlpha:!0,blending:Ke,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new yt,this._oldClearAlpha=1,this._basic=new be,this._fsQuad=new zs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new Pe({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};da.BlurDirectionX=new ct(1,0);da.BlurDirectionY=new ct(0,1);var Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var hh=class extends ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=ei.clone(Oo.uniforms),this.material=new qr({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new zs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===co?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var U_={name:"GradeShader",uniforms:{tDiffuse:{value:null},uRes:{value:new ct(1,1)},uTime:{value:0},uSharp:{value:.55},uSat:{value:1.28},uContrast:{value:1.14},uVig:{value:.72},uGamma:{value:1.18},uFlash:{value:0},uHurt:{value:0},uFade:{value:0},uGrain:{value:.03},uCA:{value:1},uTint:{value:new O(0,0,0)}},vertexShader:`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uSharp, uSat, uContrast, uVig, uFlash, uHurt, uFade, uGrain, uCA, uGamma;
    uniform vec3 uTint;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 px = 1.0 / uRes; vec2 d = vUv - 0.5; float r2 = dot(d, d); vec2 off = d * r2 * 0.012 * uCA;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      vec3 n = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
             + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
      c += (c - n * 0.25) * uSharp;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, uSat);
      c = pow(max(c, 0.0), vec3(uGamma)); // tons moyens plus sombres, les lumi\xE8res restent vives
      c = (c - 0.5) * uContrast + 0.5;
      c += vec3(0.003, 0.0, 0.01) * (1.0 - smoothstep(0.0, 0.25, l));
      c += uTint;
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.9)) * 1.25);
      c *= mix(1.0, v, uVig);
      c = mix(c, vec3(0.6, 0.02, 0.02), uHurt * smoothstep(0.2, 0.75, length(d)));
      c += uFlash;
      c += (h(vUv * uRes + fract(uTime) * 100.0) - 0.5) * uGrain;
      c *= 1.0 - uFade;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`},F_={name:"SanitizeShader",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (c.r != c.r || c.g != c.g || c.b != c.b) c = vec4(0.0, 0.0, 0.0, 1.0);
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), 1.0); }`};function C0(s,t,e,n=0){let i=s.getDrawingBufferSize(new ct),r=new an(i.x,i.y,{type:mn,samples:n}),a=new lh(s,r),o=new ch(t,e);a.addPass(o),a.addPass(new fr(F_));let l=new da(new ct(i.x,i.y),1,.62,.8);a.addPass(l),a.addPass(new hh);let c=new fr(U_);a.addPass(c);let h=c.uniforms;return h.uRes.value.set(i.x,i.y),{composer:a,bloom:l,grade:h,renderPass:o,setSize(u,d,f){a.setPixelRatio(f),a.setSize(u,d),h.uRes.value.set(u*f,d*f)},render(u){h.uTime.value+=u,a.render(u)}}}var uh=new yt(.035,.025,.12),dh={hemi:.24,moon:.95,env:.42,fog:.0036},O_=()=>new Promise(s=>setTimeout(s,0)),P0=[{name:"Basse",pr:.75,maxPr:1,lights:6,shadows:!1,msaa:0},{name:"Moyenne",pr:1,maxPr:1.5,lights:8,shadows:!1,msaa:2},{name:"Haute",pr:1.25,maxPr:2,lights:8,shadows:!0,msaa:4}],B_=`
varying vec3 vDir;
uniform vec3 uMoon, uVortex, uEmber;
void main(){
  vec3 d = normalize(vDir);
  float el = d.y;
  vec3 col = mix(vec3(0.012, 0.012, 0.035), vec3(0.05, 0.055, 0.2), smoothstep(-0.25, 0.5, el));
  col += vec3(0.1, 0.06, 0.25) * smoothstep(0.0, 1.0, el) * 0.6;
  col += vec3(0.5, 0.6, 1.0) * pow(max(dot(d, uMoon), 0.0), 48.0) * 4.0;
  col += vec3(0.12, 0.35, 0.7) * pow(max(dot(d, uVortex), 0.0), 6.0) * 0.8;
  col += vec3(0.6, 0.25, 0.06) * pow(max(dot(d, uEmber), 0.0), 5.0) * 0.5;
  gl_FragColor = vec4(col, 1.0);
}`,fh=class{constructor(t,e=1){this.canvas=t,this.q=Math.max(0,Math.min(2,e)),this.Q=P0[this.q];let n=new Gc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0});n.toneMapping=nr,n.toneMappingExposure=.9,n.outputColorSpace=rn,n.shadowMap.enabled=this.Q.shadows,n.shadowMap.type=tr,this.renderer=n,this.prScale=1,this.scene=new kr,this.scene.fog=new Fa(uh.clone(),dh.fog),this.scene.background=uh.clone(),this.camera=new On(62,1,.3,2800),this.camera.position.set(Vi.x,8,Vi.z),this.time=0,this.frameMs=16,this.autoRes=!0,this.lightPool=[],this.flash=0}get pixelRatio(){return Math.max(.5,Math.min(this.Q.maxPr,window.devicePixelRatio||1)*this.prScale*(this.q===0?.8:1))}async load(t=()=>{}){let{renderer:e,scene:n}=this,i=0,r=22,a=async v=>{i++,t(Math.min(1,i/r),v),await O_()},{T:o,steps:l}=p0(e,t);for(let v of l)v(),await a("Peinture des pierres et des toits\u2026");let c=m0(o);this.T=o,this.M=c,await a("Pr\xE9paration des mat\xE9riaux\u2026"),Gp(),await a("Sculpture des collines et de la gorge\u2026");let h=Vp(o);n.add(h),this.roads=Wp(c),n.add(this.roads),this.terrain=h,await a("Pavage des rues\u2026");let u=qp(uh);n.add(u.mesh),this.sky=u,this.meteors=new Jc(u.uniforms);let d=$p(qi,uh);n.add(d.group),this.water=d,await a("Allumage des \xE9toiles\u2026");let f=new no(5265608,1450010,dh.hemi);n.add(f);let p=new ao(11056383,dh.moon);p.position.copy(qi.moon).multiplyScalar(160),n.add(p,p.target),p.shadow.mapSize.set(2048,2048);{let v=p.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=400,p.shadow.bias=-6e-4,p.shadow.normalBias=.05}p.castShadow=this.Q.shadows,this.hemi=f,this.moon=p;{let v=new ta(e),b=new kr,M=new Et(new Ze(10,32,16),new Pe({side:on,depthWrite:!1,uniforms:{uMoon:{value:qi.moon},uVortex:{value:qi.vortex},uEmber:{value:qi.ember}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:B_}));b.add(M);let E=v.fromScene(b,.02);n.environment=E.texture,n.environmentIntensity=dh.env,v.dispose()}this.fitLightPool(),await a("Pose des lanternes\u2026");let x=S0(n,c,o,this.q);this.world=x,x.details=A0(n,c,o,this.q,x.extras),await a("Construction de Brumeval\u2026");let m=Uo(x.extras.flowers,{size:.13,amp:.04,far:110}),g=Uo(x.extras.fireflies,{size:.17,amp:.9,far:170});n.add(m.points,g.points),this.motes=[m,g],this.sparks=new No(1400,!1),this.smoke=new No(700,!0),n.add(this.sparks.points,this.smoke.points),await a("R\xE9veil des lucioles\u2026"),this.post=C0(e,n,this.camera,this.Q.msaa),this.resize(),await a("Compilation des sortil\xE8ges\u2026");try{await e.compileAsync(n,this.camera)}catch{e.compile(n,this.camera)}return await a("Pr\xEAt"),this.ready=!0,x}fitLightPool(){for(;this.lightPool.length>this.Q.lights;)this.scene.remove(this.lightPool.pop());for(;this.lightPool.length<this.Q.lights;){let t=new ro(16755285,0,12,2);t.userData.src=null,this.scene.add(t),this.lightPool.push(t)}this._sorted=null}setQuality(t){this.q=Math.max(0,Math.min(2,t)),this.Q=P0[this.q];let e=this.renderer,n=this.Q.shadows;e.shadowMap.enabled!==n&&(e.shadowMap.enabled=n,this.moon.castShadow=n,this.scene.traverse(r=>{let a=r.material;if(a)for(let o of Array.isArray(a)?a:[a])o.needsUpdate=!0})),this.fitLightPool();let i=this.post.composer;for(let r of[i.renderTarget1,i.renderTarget2])r.samples!==this.Q.msaa&&(r.samples=this.Q.msaa,r.dispose());this.prScale=1,this.resize()}resize(){let t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),n=this.pixelRatio;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post&&this.post.setSize(t,e,n),this.viewH=e*n,this._lastPr=n}adaptResolution(t){if(!this.autoRes||(this.frameMs=this.frameMs*.95+t*1e3*.05,this._adaptT=(this._adaptT||0)+t,this._adaptT<2))return;this._adaptT=0;let e=this.prScale;this.frameMs>26&&e>.55?e-=.1:this.frameMs<15&&e<1&&(e+=.05),e=Math.round(e*100)/100,e!==this.prScale&&(this.prScale=e,this.resize())}updateLights(t){let e=this.lightPool,n=ye.lights,i=this.time,r=t.x,a=t.y,o=t.z;if(!this._sorted||(this._sortT=(this._sortT||0)+1)%6===0){for(let u of n){let d=u.x-r,f=(u.y-a)*.6,p=u.z-o;u._d=Math.sqrt(d*d+f*f+p*p)/(u.prio||1)}this._sorted=n.filter(u=>u.on&&u._d<140).sort((u,d)=>u._d-d._d).slice(0,e.length+1)}let l=this._sorted,c=l.length>e.length?l[e.length]._d:1e9,h=new Set;for(let u of e){let d=u.userData.src;d&&l.indexOf(d)>=0&&l.indexOf(d)<e.length?h.add(d):u.userData.src=null}for(let u=0;u<Math.min(e.length,l.length);u++){let d=l[u];if(h.has(d))continue;let f=e.find(p=>!p.userData.src);if(!f)break;f.userData.src=d,h.add(d),f.position.set(d.x,d.y,d.z),f.color.copy(d.color),f.distance=d.range*1.4}for(let u of e){let d=u.userData.src;if(!d){u.intensity=0;continue}u.position.set(d.x,d.y,d.z),d.dynamic&&u.color.copy(d.color);let f=Math.min(1,Math.max(0,(c-d._d)/6)),p=d.flicker?1-d.flicker*(.5+.5*Math.sin(i*9.1+d.phase)*Math.sin(i*5.3+d.phase*1.7)):1;u.intensity=d.intensity*2.7*p*f,u.distance=d.range*1.4}}updateFires(t,e){let n=this.sparks,i=this.smoke;for(let r of ye.fires){if(Math.hypot(r.x-e.x,r.z-e.z)>90||r.off)continue;r._acc=(r._acc||0)+t;let o=r.kind==="cauldron"?.06:.035;for(;r._acc>o;){r._acc-=o;let l=(Math.random()-.5)*.5,c=(Math.random()-.5)*.5;if(r.kind==="cauldron")n.emit(r.x+l*1.6,r.y,r.z+c*1.6,0,.6+Math.random()*.5,0,.9,.35,.25,1,.45,{grow:.2}),Math.random()<.35&&i.emit(r.x+l,r.y+.2,r.z+c,0,.7,0,3.5,1.2,.12,.32,.22,{grow:.9,alpha:.5,drag:.3});else{let h=r.kind==="purple",u=h?.7:1,d=h?.3:.45+Math.random()*.2,f=h?1:.12;n.emit(r.x+l,r.y,r.z+c,l*.4,1.4+Math.random()*.8,c*.4,.55,.55,u,d,f,{grow:-.6}),Math.random()<.18&&n.emit(r.x+l,r.y+.3,r.z+c,(Math.random()-.5)*1.2,2.5+Math.random()*2,(Math.random()-.5)*1.2,1.4,.09,1,.6,.2,{drag:.5}),Math.random()<.15&&i.emit(r.x,r.y+.8,r.z,.2,1,.1,4,.9,.12,.11,.16,{grow:1.4,alpha:.7,drag:.2})}}}for(let r of ye.smokes)Math.hypot(r.x-e.x,r.z-e.z)>110||(r._acc=(r._acc||Math.random())+t,r._acc>.45&&(r._acc=0,i.emit(r.x+(Math.random()-.5)*.3,r.y,r.z+(Math.random()-.5)*.3,.35,.9+Math.random()*.3,.15,6,1,.16,.16,.24,{grow:1.1,alpha:.55,drag:.1})))}update(t,e){this.time+=t;let n=this.time,i=this.camera;this.sky.mesh.position.copy(i.position),this.sky.uniforms.uTime.value=n,this.sky.uniforms.uFlash.value=this.flash,this.meteors.update(t),this.water.update(n);for(let a of this.world.extras.grassMats||[])a.userData.uTime&&(a.userData.uTime.value=n);let r=this.viewH/(2*Math.tan(hs.degToRad(i.fov)/2));for(let a of this.motes)a.uniforms.uTime.value=n,a.uniforms.uScale.value=r;if(this.sparks.uniforms.uScale.value=r,this.smoke.uniforms.uScale.value=r,this.updateLights(e),this.updateFires(t,e),this.sparks.update(t),this.smoke.update(t),this.Q.shadows){let a=this.moon,o=140/2048,l=Math.round(e.x/o)*o,c=Math.round(e.z/o)*o;a.target.position.set(l,e.y,c),a.position.set(l,e.y,c).addScaledVector(qi.moon,160)}for(let a of ye.anim)a(n,t)}render(t){this.post.render(t)}};var ln={};function L0(s){ln.cloth=Lo(new $e({vertexColors:!0,roughness:.78,metalness:.04}),7373055,2.4,.42),ln.cloth.userData.key="charCloth",ln.metal=Lo(new $e({vertexColors:!0,roughness:.32,metalness:.85,envMapIntensity:1.6}),8425727,2.2,.35),ln.metal.userData.key="charMetal",ln.glow=new be({vertexColors:!0}),ln.shade=new $e({vertexColors:!0,roughness:.95,metalness:0,emissive:459534}),ln.shade.userData.key="shade",ln.shadeHull=new be({color:new yt(.3,.11,.85),side:on});let t=z_(),e=new $e({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:new ct(1.6,1.6),roughness:.9,color:10133684,emissive:3837183,emissiveMap:t,emissiveIntensity:.6});ud(e,.9);let n=e.onBeforeCompile;e.userData.uTime={value:0},e.userData.uPulse={value:.3},e.onBeforeCompile=(i,r)=>{n(i,r),i.uniforms.uTime=e.userData.uTime,i.uniforms.uPulse=e.userData.uPulse,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uPulse;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float fl = 0.55 + 0.45 * sin(uTime * 3.0 - vEmissiveMapUv.y * 18.0 + vEmissiveMapUv.x * 7.0);
          totalEmissiveRadiance *= uPulse * (0.4 + fl * 1.6) * 3.0; }`)},e.customProgramCacheKey=()=>"golem",ln.golem=e}function z_(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512);let n=Ve(77);e.lineCap="round";let i=(c,h,u,d,f,p)=>{let x=c,m=h;e.strokeStyle=`rgba(255,255,255,${.55+p*.15})`,e.lineWidth=f,e.beginPath(),e.moveTo(x,m);let g=8+Math.floor(n()*6);for(let v=0;v<g;v++)u+=(n()-.5)*1.1,x+=Math.cos(u)*d/g,m+=Math.sin(u)*d/g,e.lineTo(x,m),p>0&&n()<.25&&(e.stroke(),i(x,m,u+(n()-.5)*2,d*.5,f*.6,p-1),e.beginPath(),e.moveTo(x,m),e.strokeStyle=`rgba(255,255,255,${.55+p*.15})`,e.lineWidth=f);e.stroke()};for(let c=0;c<14;c++)i(n()*512,n()*512,n()*Math.PI*2,160+n()*200,3+n()*3,2);let r=e.getImageData(0,0,512,512),a=document.createElement("canvas");a.width=a.height=512;let o=a.getContext("2d");o.filter="blur(6px)",o.drawImage(t,0,0),o.filter="none",o.globalCompositeOperation="lighter",o.putImageData(r,0,0),o.globalCompositeOperation="source-over";let l=new Fi(a);return l.colorSpace=rn,l.wrapS=l.wrapT=Ts,l}var ph=new yt;function k_(s,t,e=1){let n=s.index?s.toNonIndexed():s;for(let a of Object.keys(n.attributes))a!=="position"&&a!=="normal"&&n.deleteAttribute(a);let i=n.attributes.position.count,r=new Float32Array(i*3);ph.set(t);for(let a=0;a<i;a++)r[a*3]=ph.r*e,r[a*3+1]=ph.g*e,r[a*3+2]=ph.b*e;return n.setAttribute("color",new he(r,3)),n}var ut={sph:(s,t=0,e=0,n=0,i=1,r=1,a=1,o=12,l=9)=>new Ze(s,o,l).scale(i,r,a).translate(t,e,n),cyl:(s,t,e,n=0,i=0,r=0,a=10)=>new pn(s,t,e,a).translate(n,i+e/2,r),box:(s,t,e,n=0,i=0,r=0)=>new Le(s,t,e).translate(n,i,r),cone:(s,t,e=0,n=0,i=0,r=10)=>new wn(s,t,r).translate(e,n+t/2,i),cap:(s,t,e=0,n=0,i=0)=>new Wa(s,t,3,9).translate(e,n,i),lathe:(s,t=14)=>new Bi((s[0][1]>s[s.length-1][1]?[...s].reverse():s).map(([e,n])=>new ct(e,n)),t),tor:(s,t,e=0,n=0,i=0,r=Math.PI*2)=>new dn(s,t,6,16,r).rotateX(Math.PI/2).translate(e,n,i)},Ln=class{constructor(t,e=0,n=0,i=0){this.o=new se,this.o.position.set(e,n,i),t.add(this.o),this.g={cloth:[],metal:[],glow:[],shade:[]}}add(t,e,n="cloth",i=1){return this.g[n].push(k_(t,e,n==="glow"?i:1)),this}build(){for(let t of Object.keys(this.g))if(this.g[t].length){let e=new Et(aa(this.g[t]),ln[t]);if(e.castShadow=t!=="glow",this.o.add(e),t==="shade"){let n=e.geometry.clone(),i=n.attributes.position,r=n.attributes.normal;for(let a=0;a<i.count;a++)i.setXYZ(a,i.getX(a)+r.getX(a)*.024,i.getY(a)+r.getY(a)*.024,i.getZ(a)+r.getZ(a)*.024);this.o.add(new Et(n,ln.shadeHull))}}this.g=null}};function H_(s,{y:t=.2,z:e=.135,r:n=.05,spread:i=.068,iris:r=3828440,glow:a=!1}={}){for(let o of[-1,1]){let l=o*i;if(a){s.add(ut.sph(n*.7,l,t,e+n*.2,1,.7,.6),r,"glow",4);continue}s.add(ut.sph(n,l,t,e,1,1.12,.62),16184558),s.add(ut.sph(n*.64,l,t-n*.06,e+n*.36,1,1.1,.55),r),s.add(ut.sph(n*.36,l,t-n*.06,e+n*.55,1,1.1,.5),460556),s.add(ut.sph(n*.17,l+n*.26,t+n*.3,e+n*.66),16777215,"glow",2.2),s.add(ut.box(n*2.1,n*.35,n*.5,l,t+n*1.05,e+n*.1).rotateZ(o*-.08),2760728)}}var yd=class{constructor(t={}){this.root=new se,this.body=new se,this.body.scale.setScalar(t.scale||1),this.root.add(this.body);let e=(i,r,a,o)=>new Ln(i,r,a,o);this.hipY=t.hipY??.92,this.hips=e(this.body,0,this.hipY,0),this.legL=e(this.hips.o,.1,0,0),this.kneeL=e(this.legL.o,0,-.44,0),this.legR=e(this.hips.o,-.1,0,0),this.kneeR=e(this.legR.o,0,-.44,0),this.chest=e(this.hips.o,0,.26,0),this.head=e(this.chest.o,0,.3,0);let n=t.shoulder??.22;this.armL=e(this.chest.o,n,.2,0),this.elbowL=e(this.armL.o,0,-.28,0),this.armR=e(this.chest.o,-n,.2,0),this.elbowR=e(this.armR.o,0,-.28,0),this.cape=e(this.chest.o,0,.22,-.13),this.parts=[this.hips,this.legL,this.kneeL,this.legR,this.kneeR,this.chest,this.head,this.armL,this.elbowL,this.armR,this.elbowR,this.cape],this.t=Math.random()*10,this.phase=0,this.amp=0,this.action="idle",this.actionT=0,this.hitT=0,this.pose=t.pose||"stand",this.look=0,this.lookTarget=0}finish(){for(let t of this.parts)t.build();return this.root.traverse(t=>{t.isMesh&&(t.userData.char=this)}),this}std(t){let e=t.skin??15647648,n=t.pants??3814728,i=t.boots??2759958,r=t.shirt??5917296,a=t.sleeve??r,o=t.thick??1,l=t.belly??1;for(let[u,d]of[[this.legL,this.kneeL],[this.legR,this.kneeR]])t.noLegs||(u.add(ut.cap(.078*o,.3,0,-.21,0),n,t.legKind||"cloth"),d.add(ut.cap(.066*o,.3,0,-.2,0),n,t.legKind||"cloth")),d.add(ut.sph(.085,0,-.42,.045,.95,.6,1.45),i,t.bootKind||"cloth"),t.tallBoots&&d.add(ut.cyl(.078,.07,.24,0,-.42,0),i,t.bootKind||"cloth");t.noTorso||(this.hips.add(ut.sph(.17*o,0,.02,0,1.05*l,.7,.85*l),n,t.torsoKind||"cloth"),this.chest.add(ut.sph(.19*o,0,.08,0,1.08*l,1.35,.82*l),r,t.torsoKind||"cloth"),t.belt!==!1&&this.hips.add(ut.tor(.165*o*l,.025,0,.1,0),t.belt??4861984));for(let[u,d,f]of[[this.armL,this.elbowL,1],[this.armR,this.elbowR,-1]])u.add(ut.sph(.075*o,0,0,0),a,t.armKind||"cloth"),u.add(ut.cap(.062*o,.17,0,-.14,0),a,t.armKind||"cloth"),d.add(ut.cap(.055*o,.15,0,-.12,0),t.forearm??a,t.armKind||"cloth"),d.add(ut.sph(.058*(t.bigHands||1),0,-.27,.01,.9,1.1,.75),t.gloves??e,t.gloveKind||"cloth");let c=this.head,h=t.headR??.165;c.add(ut.cyl(.06,.07,.1,0,-.02,0),e),c.add(ut.sph(h,0,.19,0,1,1.04,.98,16,12),e);for(let u of[-1,1])c.add(ut.sph(.035,u*h*.98,.18,-.005,.5,1,.8),e);return c.add(ut.sph(t.noseR??.032,0,.16,h*.98,1,.9,1.15),t.noseColor??e),c.add(ut.box(.06,.012,.02,0,.09,h*.9),6957610),H_(c,{y:.215,z:h*.8,r:t.eyeR??.048,spread:t.eyeSpread??.066,iris:t.iris??3828440}),this.hr=h,this.skin=e,this}hair(t,e="short"){let n=this.head,i=this.hr;if(e==="short")n.add(ut.sph(i*1.06,0,.23,-.02,1,.85,1.02,14,10),t);else if(e==="long")n.add(ut.sph(i*1.08,0,.22,-.03,1,.92,1.04,14,10),t),n.add(ut.cap(i*.75,.3,0,0,-.1).scale(1.15,1,.6),t);else if(e==="bun")n.add(ut.sph(i*1.05,0,.24,-.02,1,.82,1,14,10),t),n.add(ut.sph(.08,0,.36,-.1),t);else if(e==="bald")for(let r of[-1,1])n.add(ut.sph(.06,r*i*.85,.2,-.06,.5,.8,1),t);return this}beard(t,e=.18,n=.13){let i=this.head,r=this.hr;i.add(ut.cone(n,e,0,0,0,10).rotateX(Math.PI).scale(1,1,.6).translate(0,.12,r*.62),t);for(let a of[-1,1])i.add(ut.cap(.022,.07,a*.045,.125,r*.92).rotateZ(a*1.1),t);return this}setAction(t,e=0){this.action!==t&&(this.action=t,this.actionT=0,this.actionDur=e)}hit(){this.hitT=.3}update(t,e=0,n=!0){this.t+=t,this.actionT+=t;let i=this.t,r=Math.min(e,2.4);this.phase+=t*(r>.05?3.2+r*3:0),this.amp=Ge(this.amp,Math.min(1,r*1.2),10,t);let a=fe(r-1,0,1),o=this.amp,l=Math.sin(this.phase),c=l*(.55+.25*a)*o,h=this.legL.o.rotation,u=this.legR.o.rotation,d=this.kneeL.o.rotation,f=this.kneeR.o.rotation,p=this.armL.o.rotation,x=this.armR.o.rotation,m=this.elbowL.o.rotation,g=this.elbowR.o.rotation,v=this.chest.o.rotation,b=this.head.o.rotation;h.set(-c,0,0),u.set(c,0,0),d.x=Math.max(0,Math.sin(this.phase-1.1))*(.9+a*.6)*o,f.x=Math.max(0,Math.sin(this.phase+Math.PI-1.1))*(.9+a*.6)*o,p.set(c*.8,0,.08),x.set(-c*.8,0,-.08),m.set(-.15-a*.9*o,0,0),g.set(-.15-a*.9*o,0,0),this.hips.o.position.y=this.hipY+Math.abs(Math.cos(this.phase))*.045*o-.03*o,v.set(.06*a*o+Math.sin(i*1.8)*.012,Math.sin(this.phase)*.08*o,0),this.chest.o.scale.set(1,1+Math.sin(i*2)*.012,1),this.look=Ge(this.look,this.lookTarget,5,t),b.set(Math.sin(i*.7)*.03,this.look+Math.sin(i*.43)*.08*(1-o),0),this.cape.o.rotation.set(.12+o*(.25+a*.35)+Math.sin(i*3+this.phase)*.04,0,0),n||(h.x=-.5,u.x=.3,d.x=.9,f.x=.6,p.z=.5,x.z=-.5);let M=this.actionT;switch(this.action){case"talk":x.x=-.55+Math.sin(i*3.1)*.25,x.z=-.25,g.x=-.7,b.x+=Math.sin(i*6)*.05;break;case"wave":x.x=-.2,x.z=-2.4+Math.sin(i*8)*.25,g.x=-.3;break;case"stir":{let E=i%9,S=oe(6.6,7,E)*(1-oe(8.3,8.7,E));x.x=re(-.95+Math.sin(i*2.4)*.15,-2.2,S),x.z=re(-.15+Math.cos(i*2.4)*.3,-.4,S),g.x=re(-.6,-1.55,S),v.x+=.12*(1-S),b.x+=.15-.32*S,p.x=-.3,m.x=-.6,this.tasting=S>.6;break}case"hammer":{let E=Math.abs(Math.sin(i*2.6));x.x=-2.4+E*1.9,g.x=-.4,v.x+=.1,p.x=-.5,m.x=-.7;break}case"lute":p.x=-.9,p.z=.5,m.x=-1.3,m.y=-.6,x.x=-.45,x.z=.35,g.x=-1+Math.sin(i*9)*.18,b.z=Math.sin(i*2)*.08;break;case"lantern":p.x=-1.15,m.x=-.3;break;case"feed":p.x=-.6,m.x=-1;{let E=i*.8%1;x.x=E<.3?-1.2*(E/.3):-1.2+(E-.3)*1.7,g.x=-.3}break;case"guard":x.x=-.35,g.x=-1.2,p.x=-.4,m.x=-.9;break;case"cane":x.x=-.35,g.x=-.45,v.x+=.2,b.x-=.15;break;case"fish":x.x=-1,p.x=-1,g.x=-.3,m.x=-.3,x.z=.2,p.z=-.2;break;case"cast":{let E=Math.min(1,M/.12),S=M>.25?Math.min(1,(M-.25)/.25):0;x.x=re(x.x,-1.6,E*(1-S)),g.x=re(g.x,-.1,E*(1-S)),v.y-=.25*E*(1-S),M>.5&&(this.action="idle");break}case"cast2":{let E=Math.min(1,M/.18),S=M>.45?Math.min(1,(M-.45)/.3):0;x.x=re(x.x,-2.6,E*(1-S)),p.x=re(p.x,-1.4,E*(1-S)),M>.75&&(this.action="idle");break}case"cheer":x.z=-2.6,p.z=2.6,g.x=-.2,m.x=-.2,M>1.5&&(this.action="idle");break;case"kneel":this.hips.o.position.y=this.hipY-.35,h.x=-1.4,d.x=1.5,u.x=.3,f.x=1.9,v.x+=.2;break;default:break}this.pose==="sit"&&(this.hips.o.position.y=this.hipY-.42,h.x=-1.45,u.x=-1.45,d.x=1.5,f.x=1.5),this.roll!=null&&(h.x=-.9,u.x=.7,d.x=1.1,f.x=.5,p.x=.9,x.x=.7,m.x=-.2,g.x=-.3,v.x+=.6,b.x-=.3,this.hips.o.position.y=this.hipY-.14),this.hitT>0&&(this.hitT-=t,v.x-=this.hitT*1.2)}};function G_(s,t=6994175){s.add(ut.cyl(.022,.028,1.55,0,-.95,.02),4861984),s.add(ut.tor(.05,.015,0,.55,.02),12095560,"metal");for(let e=0;e<3;e++)s.add(ut.cone(.025,.14,Math.cos(e*2.1)*.045,.56,.02+Math.sin(e*2.1)*.045,5).rotateZ(Math.cos(e*2.1)*.2),4861984);s.add(new Xn(.075,0).scale(1,1.6,1).translate(0,.72,.02),t,"glow",2.1)}var V_={player(s){s.std({skin:15779492,pants:2894396,boots:2759700,shirt:3424362,sleeve:3029080,belt:5913120,iris:2797823,tallBoots:!0}),s.hair(2760218,"short"),s.head.add(ut.sph(s.hr*1.22,0,.21,-.035,1,1.05,1.08,14,10).translate(0,0,0),2435912),s.head.add(ut.cone(.07,.16,0,.36,-.15,8).rotateX(-.9),2435912),s.chest.add(ut.tor(.17,.05,0,.2,0),9054770),s.chest.add(ut.box(.1,.22,.04,.05,.25,.14).rotateZ(.15),9054770),s.cape.add(ut.box(.5,.95,.04,0,-.45,-.02).scale(1,1,1),2831718),s.cape.add(ut.box(.46,.92,.02,0,-.45,.01),4860490),s.cape.add(ut.box(.52,.05,.05,0,-.93,-.02),13148240,"metal");{let t=[];for(let e=0;e<=16;e++){let n=.938+4.407*e/16;t.push(new ct(Math.cos(n)*.11,Math.sin(n)*.11))}for(let e=0;e<=16;e++){let n=4.88-3.477*e/16;t.push(new ct(.05+Math.cos(n)*.09,Math.sin(n)*.09))}s.cape.add(new js(new Vn(t)).rotateZ(.5).rotateY(Math.PI).translate(0,-.33,-.046),12569343,"glow",.95)}s.hips.add(ut.box(.1,.12,.06,.15,0,.12),5913120),G_(s.elbowR,8046847),s.staffTip=new un,s.staffTip.position.set(0,.72,.02),s.elbowR.o.add(s.staffTip)},zephyrin(s){s.std({skin:15911592,pants:2305656,boots:3810840,shirt:2504090,sleeve:2767528,belt:8018474,noLegs:!0,noseR:.06,eyeR:.058,eyeSpread:.074,iris:2783976,headR:.17}),s.hips.add(ut.lathe([[0,.16],[.2,.14],[.22,0],[.28,-.35],[.36,-.7],[.44,-.92]],16),2504090),s.hips.add(ut.lathe([[.445,-.92],[.45,-.88],[.37,-.68]],16),1713264),s.chest.add(ut.lathe([[.12,.42],[.2,.3],[.24,.05],[.21,-.12]],14),2767528);let t=i=>(i>-.35?.22+-i/.35*.06:i>-.7?.28+(-i-.35)/.35*.08:.36+(-i-.7)/.22*.08)+.012;for(let i=0;i<11;i++){let r=i*1.9,a=-.12-i%5*.15;s.hips.add(ut.sph(.02,Math.sin(r)*t(a),a,Math.cos(r)*t(a)),16769674,"glow",1.8)}s.beard(15790847,.52,.17),s.head.add(ut.sph(.1,0,.1,s.hr*.55,1.5,.7,.9),15790847);for(let i of[-1,1])s.head.add(ut.sph(.06,i*.13,.17,.04,.7,1.1,1),15790847);let e=[];for(let i=0;i<=6;i++){let r=i/6;e.push(new O(Math.sin(r*2.2)*.12*r*2.4-.02,.3+r*.62-r*r*.18,-r*r*.32))}let n=di(e,.19,.02,12,14);s.head.add(n,2901696),s.head.add(ut.cyl(.36,.38,.03,0,.29,0,18).scale(1,1,.95),2769072),s.head.add(ut.tor(.185,.028,0,.33,0),6965802);for(let i=0;i<4;i++)s.head.add(ut.box(.07,.07,.02,Math.sin(i*1.7)*.12,.42+i*.1,.12-i*.04).rotateZ(i),[3824336,2043786,4877024,2308256][i]);s.head.add(ut.sph(.035,e[6].x,e[6].y,e[6].z),16769674,"glow",2),s.elbowR.add(ut.cyl(.014,.016,.55,0,-.62,.06).rotateX(.25),9069112),s.elbowR.add(ut.sph(.045,0,-.66,-.1,1,.5,1.3),9069112)},berthe(s){s.std({skin:15317140,pants:4872754,boots:3811352,shirt:6978110,sleeve:14207144,belt:5913122,belly:1.25,noLegs:!0,iris:5933626,noseR:.038}),s.hips.add(ut.lathe([[0,.12],[.24,.1],[.3,-.2],[.36,-.6],[.4,-.9]],14),5925428),s.hips.add(ut.box(.36,.62,.04,0,-.32,.27).rotateX(-.12),15656144),s.hair(9067060,"bun"),s.head.add(ut.sph(s.hr*1.12,0,.25,-.02,1,.72,1.05,14,8),11548728),s.head.add(ut.cone(.06,.12,0,.18,-.2,6).rotateX(-2.2),11548728),s.elbowL.add(ut.cyl(.13,.1,.13,0,-.42,.08,10),10121280),s.elbowL.add(ut.tor(.11,.012,0,-.29,.08).rotateZ(Math.PI/2),10121280),s.elbowL.add(ut.sph(.09,0,-.29,.08,1,.4,1),14205040)},gaspard(s){s.std({skin:13011558,pants:3813416,boots:2233870,shirt:6974066,sleeve:13011558,forearm:13011558,belt:2759184,thick:1.3,bigHands:1.3,iris:6965802,noseR:.042}),s.hair(3810324,"bald"),s.beard(3810324,.16,.14),s.chest.add(ut.box(.34,.62,.05,0,-.08,.2),5912608),s.hips.add(ut.box(.34,.4,.05,0,-.2,.2),5912608),s.elbowR.add(ut.cyl(.018,.02,.42,0,-.5,.05).rotateX(-.2),6965802),s.elbowR.add(ut.box(.2,.09,.09,0,-.34,.28),3158586,"metal")},lucien(s){s.std({skin:15845542,pants:13148224,boots:4860440,shirt:10103358,sleeve:11548752,belt:3809296,iris:3836522,tallBoots:!0}),s.hair(14198856,"long"),s.head.add(ut.sph(s.hr*1.1,.02,.3,0,1.15,.5,1.05),2976330),s.head.add(ut.cap(.02,.3,-.12,.42,-.05).rotateZ(.9),14170682),s.chest.add(ut.box(.4,.04,.3,0,.2,0),15259832),s.chest.add(ut.sph(.17,.02,-.08,.22,1,1.3,.45),10118192),s.chest.add(ut.box(.05,.42,.04,.13,.22,.24).rotateZ(-.6),6963232),s.chest.add(ut.sph(.04,.02,-.06,.3),1707528)},margot(s){s.std({skin:15385250,pants:3813448,boots:2760216,shirt:5913194,sleeve:5913194,belt:2760216,noLegs:!0,iris:8018592,noseR:.04}),s.hips.add(ut.lathe([[0,.12],[.2,.1],[.27,-.3],[.34,-.7],[.38,-.9]],14),3813448),s.chest.add(ut.lathe([[.1,.36],[.25,.24],[.28,.02],[.24,-.1]],12),8014474),s.hair(13158608,"bun");for(let t of[-1,1])s.head.add(new dn(.048,.007,6,16).translate(t*.066,.212,s.hr*.98),13676640,"metal");s.elbowR.add(ut.cyl(.018,.02,.95,0,-1.02,.04),5913122),s.elbowR.add(ut.tor(.05,.018,0,-.06,.04,Math.PI).rotateZ(Math.PI/2),5913122)},ysolde(s){s.std({skin:15778464,pants:2765888,boots:1972760,shirt:2775662,sleeve:2775662,belt:3811866,iris:2792112,tallBoots:!0}),s.hips.add(ut.lathe([[0,.12],[.2,.1],[.24,-.25],[.3,-.55]],14),2313824),s.hair(12077604,"long");for(let t=0;t<5;t++)s.head.add(ut.sph(.045-t*.004,0,.1-t*.08,-.17-t*.01),12077604);s.head.add(ut.cyl(.17,.18,.08,0,.3,0,14),1712696),s.head.add(ut.box(.2,.02,.12,0,.31,.16),1053727),s.elbowL.add(ut.cyl(.004,.004,.1,0,-.34,.02),2236962,"metal"),s.elbowL.add(ut.box(.12,.16,.12,0,-.48,.02),16760944,"glow",3.5),s.elbowL.add(ut.cone(.1,.07,0,-.4,.02,4).rotateY(Math.PI/4),2763306,"metal")},aldric(s){s.std({skin:14198920,pants:8028302,boots:5922922,shirt:9080992,sleeve:9080992,gloves:5922922,belt:3811866,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.15,iris:6978208}),s.hair(12105920,"short"),s.head.add(ut.sph(s.hr*1.15,0,.24,-.01,1,.82,1.05,14,8),9080992,"metal"),s.head.add(ut.cap(.015,.3,0,.46,-.05).rotateX(-.8),12595258);for(let t of[-1,1])s.head.add(ut.cap(.02,.09,t*.05,.13,s.hr*.93).rotateZ(t*1.25),13684952);s.chest.add(ut.box(.34,.5,.03,0,-.02,.17),2375802),s.chest.add(ut.sph(.05,0,.1,.19,1,1,.3),15257712,"metal");for(let t of[-1,1])s.chest.add(ut.sph(.11,t*.24,.24,0,1.1,.8,1),10133680,"metal");s.elbowR.add(ut.box(.05,.95,.015,0,-.85,.04),13159640,"metal"),s.elbowR.add(ut.box(.22,.03,.04,0,-.33,.04),8018474,"metal"),s.elbowL.add(new pn(.28,.28,.04,14).rotateZ(Math.PI/2).translate(.09,-.16,.04),2375802),s.elbowL.add(new dn(.28,.022,6,18).rotateY(Math.PI/2).translate(.1,-.16,.04),11580608,"metal"),s.elbowL.add(ut.sph(.06,.12,-.16,.04,.4,1,1),15257712,"metal")},tobias(s){s.std({skin:13802098,pants:3820122,boots:1973794,shirt:14200880,sleeve:14200880,belt:3811866,iris:4876938,noseR:.045}),s.beard(9079440,.08,.13),s.head.add(ut.cyl(.2,.17,.14,0,.27,0,14),14200880),s.head.add(ut.cyl(.32,.32,.02,0,.27,-.02,16).rotateX(-.12),13148200),s.elbowR.add(ut.cyl(.012,.02,2.4,0,-.3,.2).rotateX(1.1),6965802)},sentinel(s){s.std({skin:9080992,pants:6975616,boots:4870240,shirt:8028304,sleeve:8028304,gloves:4870240,belt:2763322,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.2,iris:7002367}),s.head.add(ut.sph(s.hr*1.2,0,.2,0,1,1.12,1.05,14,10),8028304,"metal"),s.head.add(ut.box(.2,.03,.04,0,.215,s.hr*1.1),7002367,"glow",4),s.head.add(ut.cone(.03,.25,0,.38,0),3828440),s.chest.add(ut.box(.38,.6,.03,0,-.1,.18),2046602),s.chest.add(ut.sph(.06,0,.08,.2,1,1,.3),10148095,"glow",2.5),s.elbowR.add(ut.cyl(.02,.02,2.4,0,-1.2,.05),5914672),s.elbowR.add(ut.cone(.05,.25,0,1.2,.05,6),13160672,"metal")},villager(s,t=0){let e=Ve(t*31+7),n=[6965818,3824234,8010314,4876858,5917306,9071162],i=[15780008,14263422,11565654,15382678];s.std({skin:i[Math.floor(e()*4)],shirt:n[Math.floor(e()*6)],pants:n[Math.floor(e()*6)],sleeve:void 0,iris:[3828440,5933626,6965802][t%3]}),s.hair([2760218,9067060,14198856,5913130][Math.floor(e()*4)],e()<.5?"short":"long"),e()<.5&&s.head.add(ut.cyl(.15,.18,.1,0,.3,0,12),5917242)}};function _h(s,t=0,e=1){let n={scale:e};s==="zephyrin"&&(n.scale=.95),s==="sentinel"&&(n.scale=1.18),s==="margot"&&(n.scale=.9),s==="gaspard"&&(n.scale=1.08);let i=new yd(n);return V_[s](i,t),i.finish(),i.kind=s,i}var mh=class{constructor(t=15920352){this.root=new se;let e=new Ln(this.root,0,.3,0);e.add(ut.sph(.2,0,0,0,1,.85,1.2),t),e.add(ut.cone(.1,.2,0,.05,-.22,6).rotateX(-.7),t),this.head=new Ln(e.o,0,.16,.18),this.head.add(ut.sph(.09,0,.05,0),t),this.head.add(ut.cone(.03,.07,0,.03,.09,5).rotateX(Math.PI/2),15769632),this.head.add(ut.box(.03,.07,.09,0,.14,0),13639712),this.head.add(ut.sph(.025,0,-.03,.08),13639712);for(let n of[-1,1])this.head.add(ut.sph(.018,n*.06,.08,.05),328965),this.head.add(ut.sph(.007,n*.068,.088,.065),16777215,"glow",2);this.wings=[new Ln(e.o,.17,.02,0),new Ln(e.o,-.17,.02,0)];for(let n of this.wings)n.add(ut.sph(.12,0,-.02,-.02,.3,.7,1.1),t);this.legs=[new Ln(this.root,.07,.17,0),new Ln(this.root,-.07,.17,0)];for(let n of this.legs)n.add(ut.cyl(.012,.012,.17,0,-.17,0,5),15769632),n.add(ut.box(.08,.01,.1,0,-.17,.03),15769632);for(let n of[e,this.head,...this.wings,...this.legs])n.build();this.body=e,this.t=Math.random()*10,this.peck=0,this.flap=0}update(t,e){this.t+=t;let n=this.t;e<.1&&Math.sin(n*.9+this.t*.01)>.7?this.peck=Math.min(1,this.peck+t*6):this.peck=Math.max(0,this.peck-t*6),this.head.o.rotation.x=this.peck*1.1+Math.sin(n*7)*.05,this.head.o.position.z=.18+this.peck*.06;let i=n*(e>.1?14:0);this.legs[0].o.rotation.x=Math.sin(i)*.6*Math.min(1,e),this.legs[1].o.rotation.x=-Math.sin(i)*.6*Math.min(1,e),this.flap=Ge(this.flap,e>2?1:0,8,t),this.wings[0].o.rotation.z=-this.flap*(.6+Math.sin(n*30)*.5),this.wings[1].o.rotation.z=this.flap*(.6+Math.sin(n*30)*.5),this.body.o.position.y=.3+Math.abs(Math.sin(i))*.03}},gh=class{constructor(){this.root=new se;let t=5920870,e=14210256,n=new Ln(this.root,0,0,0);n.add(ut.sph(.16,0,.2,-.05,1,1.15,1.25),t),n.add(ut.sph(.1,0,.19,.1,1,1.2,.6),e);for(let a of[-1,1])n.add(ut.cap(.04,.12,a*.06,.1,.14),t),n.add(ut.sph(.06,a*.1,.06,-.12,1,.6,1.4),t);this.head=new Ln(n.o,0,.42,.06);let i=this.head;i.add(ut.sph(.12,0,0,0,1.1,.95,1),t);for(let a of[-1,1]){i.add(ut.cone(.05,.09,a*.07,.06,-.01,4).rotateZ(-a*.3),t),i.add(ut.sph(.033,a*.045,.01,.1,1,1.2,.6),13166656,"glow",1.4),i.add(ut.sph(.013,a*.045,.01,.12,.5,1.4,.5),328965);for(let o of[-1,1])i.add(ut.box(.12,.004,.004,a*.08,-.03+o*.012,.1).rotateZ(a*o*.12),15658734)}i.add(ut.sph(.016,0,-.025,.115),14191258),this.tail=new Ln(n.o,0,.12,-.22);let r=[new O(0,0,0),new O(.05,.08,-.12),new O(.12,.25,-.1),new O(.1,.38,.02)];this.tail.add(di(r,.035,.02,6,10),t);for(let a of[n,this.head,this.tail])a.build();this.t=0}update(t){this.t+=t,this.tail.o.rotation.z=Math.sin(this.t*2)*.35,this.head.o.rotation.y=Math.sin(this.t*.6)*.4}},xh=class{constructor(t=!1){this.root=new se;let e=t?1.6:1,n=new Ln(this.root,0,0,0),i=[[0,1.52],[.2,1.48],[.3,1.1],[.38,.6],[.5,.12]];n.add(ut.lathe(i,12),1183262,"shade");let r=Ve(t?31:17);for(let o=0;o<11;o++){let l=o/11*Math.PI*2+r()*.3,c=.5+r()*.45;n.add(new wn(.085,c,4).rotateX(Math.PI).rotateZ((r()-.5)*.5).translate(Math.sin(l)*.44,.12-c/2,Math.cos(l)*.44),920088,"shade")}let a=ut.lathe([[0,2.28],[.07,2.12],[.19,1.95],[.27,1.76],[.29,1.58],[.25,1.45],[.32,1.36]],12);{let o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getY(l);c>1.85&&o.setZ(l,o.getZ(l)-(c-1.85)*.9)}a.computeVertexNormals()}n.add(a,1511974,"shade"),n.add(ut.sph(.17,0,1.67,.13,1,1.2,.55),0,"glow",1);for(let o of[-.065,.065])n.add(ut.sph(.034,o,1.7,.215,1.35,.75,.5),t?16738874:11569919,"glow",5);this.arms=[new Ln(n.o,.32,1.35,.05),new Ln(n.o,-.32,1.35,.05)];for(let[o,l]of this.arms.entries()){l.add(ut.cap(.06,.5,0,-.3,0),1446438,"shade");for(let c=0;c<3;c++)l.add(new wn(.02,.2,4).rotateX(Math.PI).rotateZ((c-1)*.25).translate((c-1)*.045,-.68,.03),10124031,"glow",1.4);l.o.rotation.z=o===0?.3:-.3}for(let o of[n,...this.arms])o.build();this.body=n,this.root.scale.setScalar(e),this.t=Math.random()*10,this.attackT=0}update(t,e){this.t+=t,this.body.o.position.y=.35+Math.sin(this.t*2.2)*.12,this.body.o.rotation.z=Math.sin(this.t*1.3)*.05,this.attackT=Ge(this.attackT,e?1:0,10,t),this.arms[0].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3)*.15,this.arms[1].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3+1)*.15}},vh=class{constructor(t=7012304){this.root=new se;let e=new Ln(this.root,0,0,0);e.add(ut.sph(.16,0,0,0,1,1,1,12,9),t,"glow",4),e.add(ut.sph(.26,0,0,0,1,1,1,10,8),t,"glow",.6),e.build(),this.orbs=[];for(let n=0;n<3;n++){let i=new Ln(this.root);i.add(ut.sph(.05),t,"glow",3),i.build(),this.orbs.push(i.o)}this.t=Math.random()*10,this.color=new yt(t)}update(t){this.t+=t,this.orbs.forEach((e,n)=>{let i=this.t*3+n*2.1;e.position.set(Math.cos(i)*.42,Math.sin(this.t*2+n)*.2,Math.sin(i)*.42)})}};function ai(s,t,e,n=3){let i=s.index?s.toNonIndexed():s;i.computeVertexNormals();let r=i.attributes.position,a=Ve(e),o=new Map;for(let l=0;l<r.count;l++){let c=r.getX(l).toFixed(3)+","+r.getY(l).toFixed(3)+","+r.getZ(l).toFixed(3),h=o.get(c);h===void 0&&(h=(a()-.5)*t,o.set(c,h)),r.setXYZ(l,r.getX(l)*(1+h),r.getY(l)*(1+h*.6),r.getZ(l)*(1+h))}return i.computeVertexNormals(),zn(i,n),i}var yh=class{constructor(){this.root=new se,this.rise=new se,this.root.add(this.rise);let t=[],e=d=>t.push(d),n=new se;n.position.set(0,8,0),this.rise.add(n),this.head=n;let i=[];i.push(ai(new Le(9,10,8,4,4,4),.08,3)),i.push(ai(new Le(10,2.2,3,4,2,2).translate(0,2.2,3.6),.1,4)),i.push(ai(new Le(2.2,3.6,2.6,2,2,2).translate(0,-.6,4.6),.12,5)),i.push(ai(new Le(8,3.4,6.5,3,2,3).translate(0,-5.4,1.2),.1,6)),i.push(ai(new Le(3.2,6,5.5,2,3,3).translate(-5.4,1,-.5),.12,7)),i.push(ai(new Le(3.2,6,5.5,2,3,3).translate(5.4,1,-.5),.12,8)),i.push(ai(new Le(7,2.5,6,3,2,3).translate(0,5.6,-.6),.14,9));let r=new Et(aa(i.map(d=>{for(let f of Object.keys(d.attributes))["position","normal","uv"].includes(f)||d.deleteAttribute(f);return d})),ln.golem);r.castShadow=!0,r.receiveShadow=!0,n.add(r);let a=new be({color:new yt(.5,1.4,4)}),o=new be({color:131592});this.eyes=[];for(let d of[-1,1]){let f=new Et(new Ze(1.25,14,10),o);f.scale.set(1.2,.7,.5),f.position.set(d*2.3,.9,4.15),n.add(f);let p=new Et(new Ze(.62,14,10),a.clone());p.scale.set(1.25,.65,.5),p.position.set(d*2.3,.85,4.5),n.add(p),this.eyes.push(p)}let l=new Et(new Le(4.2,.5,.6),o);l.position.set(0,-3.2,4.45),n.add(l),this.mouth=l;let c=new Et(ai(new Le(15,9,7,4,3,3).translate(0,-1.8,-1.6),.08,12),ln.golem);this.rise.add(c),this.hands=[];for(let d of[-1,1]){let f=new Et(ai(new Le(6,5,6,3,3,3),.12,20+d),ln.golem);f.position.set(d*9.5,2,-2),this.rise.add(f);let p=new se;p.position.set(d*10.5,1.5,-1),this.rise.add(p);let x=new Et(ai(new Le(3.4,9,3.4,2,4,2).translate(0,-4.5,0),.1,30+d),ln.golem);p.add(x);let m=new se;m.position.set(0,-8.5,0),p.add(m),m.add(new Et(ai(new Le(3.2,8,3.2,2,4,2).translate(0,-4,0),.1,40+d),ln.golem));let g=new se;g.position.set(0,-8.5,0),m.add(g),g.add(new Et(ai(new Le(4.6,1.8,4.2,3,2,3),.1,50+d),ln.golem));let v=[];for(let b=0;b<4;b++){let M=g,E=[];for(let S=0;S<3;S++){let y=new se;y.position.set(S===0?-1.65+b*1.1:0,S===0?0:-1.25,S===0?1.7:0),M.add(y),y.add(new Et(ai(new Le(.95,1.35,.95,1,2,1).translate(0,-.6,0),.12,60+b*3+S),ln.golem)),E.push(y),M=y}v.push(E)}this.hands.push({arm:p,fore:m,hand:g,fingers:v,side:d})}let h=new be({color:new yt(1.2,2.4,5)});this.crystals=[];let u=(d,f,p,x,m=1)=>{let g=new Et(new Xn(.9*m,0),h.clone());return g.scale.set(1,1.6,1),g.position.set(f,p,x),d.add(g),this.crystals.push({mesh:g,hp:1,alive:!0}),g};u(n,0,4.6,3.4,1.2),u(this.hands[0].hand,0,1.2,0,1),u(this.hands[1].hand,0,1.2,0,1),this.state="dormant",this.t=0,this.riseK=0,this.slam=null}setCrystalsVisible(t){for(let e of this.crystals)e.mesh.visible=t&&e.alive}slamPoint(t,e=new O){return e.set(t*8,-8.5,12.9),this.rise.localToWorld(e)}update(t,e){this.t+=t;let n=this.t;ln.golem.userData.uTime.value=n;let i=this.state==="fight"||this.state==="rising",r=this.state==="dormant"?0:this.state==="dead"?.25:1;if(this.riseK=Ge(this.riseK,r,this.state==="rising"?.6:.8,t),this.rise.position.y=-7+this.riseK*7,i&&e){let a=e.clone();this.root.worldToLocal(a),this.yaw=Ge(this.yaw||0,fe(Math.atan2(a.x,a.z)+(this.aim||0),-1.1,1.1),this.slam?2.2:.8,t),this.rise.rotation.y=this.yaw}this.mouth.scale.y=this.state==="rising"?2.5+Math.sin(n*20)*.5:1,ln.golem.userData.uPulse.value=this.state==="dormant"?.18+.1*Math.sin(n*.8):this.state==="dead"?Math.max(0,ln.golem.userData.uPulse.value-t*.3):.6+.25*Math.sin(n*5);for(let a of this.eyes){let o=this.state==="dormant"?.08+.05*Math.sin(n):this.state==="dead"?Math.max(0,a.userData.k-t*.4):1;a.userData.k=o,a.material.color.setRGB(.8*o,2.2*o,6*o),a.scale.y=this.state==="dormant"?.12:.65}if(i&&e){let a=this.rise.worldToLocal(e.clone()),o=Math.atan2(a.x,a.z);this.head.rotation.y=Ge(this.head.rotation.y,fe(o,-.6,.6),2,t),this.head.rotation.x=Ge(this.head.rotation.x,.1+Math.sin(n*.7)*.03,2,t)}this.head.position.y=8+Math.sin(n*.9)*.2;for(let a of this.hands){let o=-.55,l=-.5,c=0,h=6;if(this.slam&&this.slam.side===a.side){let u=this.slam.t;c=-a.side*.4,u<1.2?(o=-2.5,l=-.3,h=3):u<1.45?(o=-.95,l=-.05,h=30):u<2.9&&(o=-.95,l=-.05,h=10)}else i&&(o+=Math.sin(n*.8+a.side)*.06);a.arm.rotation.x=Ge(a.arm.rotation.x,o,h,t),a.fore.rotation.x=Ge(a.fore.rotation.x,l,h,t),a.arm.rotation.z=Ge(a.arm.rotation.z,a.side*.25+c,h,t),a.fingers.forEach((u,d)=>u.forEach(f=>{f.rotation.x=.35+Math.sin(n*1.3+d)*.1}))}for(let a of this.crystals)if(a.alive){a.mesh.rotation.y+=t*1.5;let o=1+Math.sin(n*4)*.2;a.mesh.material.color.setRGB(1.2*o,2.4*o,5*o)}}};function Ti(s,t,e,n=8){let i=t-s.rotation.y;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;s.rotation.y+=i*(1-Math.exp(-n*e))}var Mh=class{constructor(t){this.canvas=t,this.keys=new Set,this.actions=new Set,this.lookDX=0,this.lookDY=0,this.zoom=0,this.joy={x:0,y:0,active:!1,id:null,ox:0,oy:0},this.lookTouch=null,this.pinch=null,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.locked=!1,this.enabled=!0,this.sens=1,this.invertY=!1,this.drag=null,this.lastDevice=this.touchMode?"touch":"kbm",this.joyEl=document.getElementById("joy"),this.joyKnob=document.getElementById("joyKnob");let e={Space:"jump",KeyE:"interact",Enter:"interact",KeyF:"attack",KeyG:"spell",KeyR:"potion",KeyC:"dodge",KeyH:"photo",KeyV:"nova",KeyT:"view",KeyJ:"journal",KeyM:"map",KeyI:"inventory",Escape:"menu",KeyP:"menu",Tab:"journal"};addEventListener("keydown",r=>{r.target&&(r.target.tagName==="INPUT"||r.target.tagName==="SELECT")||(this.lastDevice="kbm",!r.repeat&&e[r.code]&&this.actions.add(e[r.code]),["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),this.keys.add(r.code))}),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>{this.keys.clear(),this.joyReset()}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("mousedown",r=>{if(!(this.touchMode&&r.sourceCapabilities&&r.sourceCapabilities.firesTouchEvents)&&(this.lastDevice="kbm",!!this.enabled)){if(this.locked){this.actions.add(r.button===2?"spell":"attack");return}this.drag={x:r.clientX,y:r.clientY,t:performance.now(),moved:0,button:r.button}}}),addEventListener("mousemove",r=>{if(this.locked){this.lookDX+=r.movementX,this.lookDY+=r.movementY;return}if(this.drag){let a=r.clientX-this.drag.x,o=r.clientY-this.drag.y;this.drag.moved+=Math.abs(a)+Math.abs(o),this.lookDX+=a*1.4,this.lookDY+=o*1.4,this.drag.x=r.clientX,this.drag.y=r.clientY}}),addEventListener("mouseup",r=>{this.drag&&(this.drag.moved<6&&performance.now()-this.drag.t<350&&this.enabled&&this.actions.add(r.button===2?"spell":"attack"),this.drag=null)}),t.addEventListener("wheel",r=>{this.zoom+=Math.sign(r.deltaY),r.preventDefault()},{passive:!1});let n={passive:!1};t.addEventListener("touchstart",r=>{this.touchMode=!0,this.lastDevice="touch";for(let a of r.changedTouches)a.clientX<innerWidth*.42&&!this.joy.active&&!this.photo?(this.joy={x:0,y:0,active:!0,id:a.identifier,ox:a.clientX,oy:a.clientY},this.joyEl&&(this.joyEl.style.left=a.clientX+"px",this.joyEl.style.top=a.clientY+"px",this.joyEl.classList.add("on"))):this.lookTouch?this.pinch||(this.pinch={id:a.identifier,d:Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y)}):this.lookTouch={id:a.identifier,x:a.clientX,y:a.clientY};r.preventDefault()},n),t.addEventListener("touchmove",r=>{for(let a of r.changedTouches)if(this.joy.active&&a.identifier===this.joy.id){let o=a.clientX-this.joy.ox,l=a.clientY-this.joy.oy,c=56,h=Math.hypot(o,l);h>c&&(this.joy.ox+=o*(1-c/h),this.joy.oy+=l*(1-c/h),o*=c/h,l*=c/h,this.joyEl&&(this.joyEl.style.left=this.joy.ox+"px",this.joyEl.style.top=this.joy.oy+"px")),this.joy.x=o/c,this.joy.y=l/c,this.joyKnob&&(this.joyKnob.style.transform=`translate(${o}px, ${l}px)`)}else if(this.lookTouch&&a.identifier===this.lookTouch.id){if(this.pinch){let o=[...r.touches].find(l=>l.identifier===this.pinch.id);if(o){let l=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY);this.zoom+=(this.pinch.d-l)*.03,this.pinch.d=l}}else this.lookDX+=(a.clientX-this.lookTouch.x)*2,this.lookDY+=(a.clientY-this.lookTouch.y)*2;this.lookTouch.x=a.clientX,this.lookTouch.y=a.clientY}else if(this.pinch&&a.identifier===this.pinch.id&&this.lookTouch){let o=Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y);this.zoom+=(this.pinch.d-o)*.03,this.pinch.d=o}r.preventDefault()},n);let i=r=>{for(let a of r.changedTouches)this.joy.active&&a.identifier===this.joy.id&&this.joyReset(),this.lookTouch&&a.identifier===this.lookTouch.id&&(this.lookTouch=null,this.pinch=null),this.pinch&&a.identifier===this.pinch.id&&(this.pinch=null)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i),document.querySelectorAll("[data-act]").forEach(r=>{let a=r.dataset.act;r.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),a==="run"){this.runToggle=!this.runToggle,r.classList.toggle("on",this.runToggle);return}this.actions.add(a),r.classList.add("press"),a==="attack"&&(this.holdAttack=!0)});let o=()=>{r.classList.remove("press"),a==="attack"&&(this.holdAttack=!1)};r.addEventListener("pointerup",o),r.addEventListener("pointerleave",o),r.addEventListener("pointercancel",o)})}joyReset(){this.joy.active=!1,this.joy.x=this.joy.y=0,this.joy.id=null,this.joyEl&&this.joyEl.classList.remove("on"),this.joyKnob&&(this.joyKnob.style.transform="translate(0px, 0px)")}requestLock(){if(!this.touchMode)try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}poll(){let t=this.keys,e=0,n=0;(t.has("KeyW")||t.has("ArrowUp"))&&(n-=1),(t.has("KeyS")||t.has("ArrowDown"))&&(n+=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(e-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(e+=1);let i=t.has("ShiftLeft")||t.has("ShiftRight")||this.runToggle;this.joy.active&&(e=this.joy.x,n=this.joy.y,Math.hypot(e,n)>.92&&(i=!0));let r=navigator.getGamepads?navigator.getGamepads():[];for(let l of r){if(!l||!l.connected)continue;let c=x=>Math.abs(x)<.18?0:x,h=c(l.axes[0]||0),u=c(l.axes[1]||0);(h||u)&&(e=h,n=u,this.lastDevice="pad"),this.lookDX+=c(l.axes[2]||0)*14,this.lookDY+=c(l.axes[3]||0)*10;let d=this._padPrev||[],f=x=>l.buttons[x]&&l.buttons[x].pressed,p=(x,m)=>{f(x)&&!d[x]&&this.actions.add(m)};p(0,"jump"),p(2,"attack"),p(3,"spell"),p(1,"interact"),p(5,"potion"),p(9,"menu"),p(8,"journal"),p(4,"nova"),p(6,"dodge"),p(11,"view"),(f(10)||f(7))&&(i=!0),this._padPrev=l.buttons.map(x=>x.pressed);break}let a=Math.hypot(e,n);a>1&&(e/=a,n/=a);let o={mx:e,my:n,run:i,look:{dx:this.lookDX*this.sens,dy:this.lookDY*this.sens*(this.invertY?-1:1)},zoom:this.zoom,actions:this.actions,holdAttack:this.holdAttack||this.drag===null&&!1};return this.lookDX=0,this.lookDY=0,this.zoom=0,o}clearActions(){this.actions=new Set}};var ke={x:152,z:0,y:-140,R:19,H:12.5};function bh(s,t){let e=Math.hypot(s-ke.x,t-ke.z)/(ke.R+1.5);return ke.y+.5+ke.H*Math.sqrt(Math.max(0,1-e*e))}function I0(s,t){ke.z=Re(ee.e0-1.5);let{x:e,z:n,y:i,R:r}=ke,a=new se;a.visible=!1,s.add(a);let o=Ve(909),l=(F,P)=>F+(P-F)*o(),c=[],h=new sn(1,4);h.index&&(h=h.toNonIndexed());{let F=h.attributes.position;for(let P=0;P<F.count;P++){let B=F.getX(P),z=F.getY(P),H=F.getZ(P),X=.88+.24*ii(B*2.6+3,H*2.6+z*2.1,7);F.setXYZ(P,e+B*(r+1.5)*X,i+.5+z*ke.H*(.9+.2*X),n+H*(r+1.5)*X)}for(let P=0;P<F.count;P+=3){let B=F.getX(P+1),z=F.getY(P+1),H=F.getZ(P+1);F.setXYZ(P+1,F.getX(P+2),F.getY(P+2),F.getZ(P+2)),F.setXYZ(P+2,B,z,H)}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h.computeVertexNormals(),zn(h,4)}let u=t.rockBare.clone();u.emissive=new yt(2901112),u.emissiveMap=t.rockBare.map,u.emissiveIntensity=1.6;let d=t.rock.clone();d.emissive=new yt(1455176),d.emissiveMap=t.rock.map,d.emissiveIntensity=1.3;let f=new Et(h,u);f.receiveShadow=!0,a.add(f);let p=new nn(r+2.5,56);p.rotateX(-Math.PI/2),p.translate(e,i,n);{let F=p.attributes.position,P=p.attributes.uv;for(let B=0;B<F.count;B++)P.setXY(B,F.getX(B)/3.5,F.getZ(B)/3.5)}a.add(new Et(p,d));let x=[],m=[];for(let F=0;F<16;F++){let P=l(0,Math.PI*2),B=l(r-6,r-1.5),z=e+Math.cos(P)*B,H=n+Math.sin(P)*B;if(Math.abs(Math.sin(P))<.35&&Math.cos(P)<0)continue;let X=l(1.6,4.2),G=l(.5,1.1);x.push(new wn(G,X,7).translate(z,i+X/2-.1,H)),_e(z,H,G*.8,{cave:!0})}for(let F=0;F<34;F++){let P=l(0,Math.PI*2),B=l(2,r-2),z=e+Math.cos(P)*B,H=n+Math.sin(P)*B,X=l(1.2,3.6),G=bh(z,H)+.6;m.push(new wn(l(.25,.6),X,6).rotateX(Math.PI).translate(z,G-X/2,H))}let g=_n([...x,...m]);zn(g,2),a.add(new Et(g,u));let v={x:e+2.5,z:n+6.5,r:5.6},b=new Pe({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; varying vec2 vP;
      void main(){
        float r = length(vP);
        float w = 0.5 + 0.5 * sin(r * 3.2 - uTime * 1.5);
        float n = sin(vP.x * 1.7 + uTime * 0.6) * sin(vP.y * 2.1 - uTime * 0.45);
        vec3 col = mix(vec3(0.0, 0.03, 0.16), vec3(0.04, 0.32, 1.25), 0.3 + 0.35 * w * smoothstep(${v.r.toFixed(1)}, 0.8, r) + 0.15 * n);
        col += vec3(0.25, 0.6, 1.5) * smoothstep(${(v.r-.6).toFixed(1)}, ${v.r.toFixed(1)}, r) * 0.7;
        gl_FragColor = vec4(col, 1.0);
      }`}),M=new Et(new nn(v.r,48),b);M.rotation.x=-Math.PI/2,M.position.set(v.x,i+.04,v.z),a.add(M),c.push(qe(v.x,i+1.5,v.z,3837183,5,12,.06,3));let E={blue:[],purple:[]},S=[];for(let F=0;F<7;F++){let P=F/7*Math.PI*2+.6,B=r-2.2,z=e+Math.cos(P)*B,H=n+Math.sin(P)*B;if(Math.cos(P)<-.85)continue;let X=F%2?"purple":"blue";for(let G=0;G<5;G++){let Y=l(.6,1.3),Z=l(1.4,3.2)*Y,Ct=new Xn(.45*Y,0).scale(1,Z/(.9*Y),1).rotateZ(l(-.5,.5)).rotateX(l(-.5,.5)).translate(z+l(-1,1),i+Z*.4,H+l(-1,1));E[X].push(Ct)}S.push({x:z,z:H,col:X}),_e(z,H,1.2,{cave:!0}),c.push(qe(z-Math.cos(P)*1.5,i+2.2,H-Math.sin(P)*1.5,X==="blue"?4890879:10514687,5,11,.05,3))}{let F=h.attributes.position,P=new O(0,1,0),B=new Cn,z=new O,H=0;for(let X=0;X<400&&H<26;X++){let G=Math.floor(o()*F.count),Y=F.getX(G),Z=F.getY(G),Ct=F.getZ(G);if(Z<i+1.2||Z>i+11)continue;z.set(e-Y,(i+3-Z)*.6,n-Ct).normalize(),B.setFromUnitVectors(P,z);let zt=H%3===0?"purple":"blue";for(let nt=0;nt<3;nt++){let xt=l(.5,1.1);E[zt].push(new Xn(.22*xt,0).scale(1,3.2,1).translate(0,.45*xt,0).rotateX(l(-.4,.4)).rotateZ(l(-.4,.4)).applyQuaternion(B).translate(Y+l(-.5,.5),Z+l(-.4,.4),Ct+l(-.5,.5)))}H++}}let y={blue:new be({color:new yt(.45,1.2,2.8)}),purple:new be({color:new yt(1.3,.6,2.8)})};for(let F of["blue","purple"])E[F].length&&a.add(new Et(_n(E[F]),y[F]));let _=new O(e+r-5.5,i,n);{let F=new Le(1.8,1.1,1.2).translate(_.x,i+.55,_.z),P=new Le(2.1,.22,1.45).translate(_.x,i+1.2,_.z),B=new pn(2.4,2.6,.3,24).translate(_.x,i+.15,_.z),z=_n([F,P,B]);zn(z,1.5),a.add(new Et(z,t.hamlet)),_e(_.x,_.z,1.2,{cave:!0})}let R=new se;{let F=new Et(new Le(.62,.08,.46),new $e({color:2759242,roughness:.6,emissive:1706560})),P=new Et(new Le(.56,.1,.4),new be({color:new yt(1.6,1.5,1.2)}));P.position.y=.06;let B=new Et(new dn(.12,.015,6,20),new be({color:new yt(.6,1.4,3)}));B.rotation.x=-Math.PI/2,B.position.y=.12,R.add(F,P,B),R.position.set(_.x,i+1.75,_.z),a.add(R)}c.push(qe(_.x-1,i+2.5,_.z,12572927,6,10,.04,4));let w=new O(e-r+1.2,i,n);{let F=new dn(2.6,.8,8,14,Math.PI).rotateY(Math.PI/2).translate(w.x-.4,i,w.z);zn(F,1.5),a.add(new Et(F,u));let P=new nn(2.2,20,0,Math.PI).rotateY(Math.PI/2).translate(w.x-.6,i,w.z);a.add(new Et(P,new be({color:new yt(.06,.14,.4)})))}c.push(qe(w.x+1.5,i+2,w.z,6987007,4,9,0,3));let A=[];for(let F=0;F<220;F++){let P=l(0,Math.PI*2),B=Math.sqrt(o())*(r-1),z=e+Math.cos(P)*B,H=n+Math.sin(P)*B,X=o()<.7?bh(z,H)-l(.2,1.2):i+l(.5,4),G=o()<.6?[.35,.85,1]:[.6,.45,1];A.push(z,X,H,...G)}let D=Uo(A,{size:.11,amp:.25,far:70});a.add(D.points);for(let F of c)F.on=!1;return{group:a,lights:c,worms:D,lake:b,book:R,altar:_,exit:w,clusters:S,entry:new O(e-r+4.5,i,n),chestSpots:[[e+3,n-r+5],[e-2,n+r-4.5]]}}var Sh={title:{bpm:58,root:50,scale:[0,2,3,5,7,9,10],prog:[0,5,3,4],pad:.5,lead:"bell",density:.35,bass:!0},calm:{bpm:78,root:53,scale:[0,2,4,6,7,9,11],prog:[0,4,5,3],pad:.4,lead:"pluck",density:.55,bass:!0},mystic:{bpm:62,root:52,scale:[0,2,3,5,7,8,10],prog:[0,5,2,6],pad:.55,lead:"bell",density:.3,bass:!0},sea:{bpm:60,root:57,scale:[0,2,3,5,7,9,10],prog:[0,3,6,4],pad:.5,lead:"bell",density:.28,bass:!0},dark:{bpm:54,root:48,scale:[0,1,3,5,7,8,10],prog:[0,1,0,5],pad:.55,lead:"bell",density:.2,bass:!0},grove:{bpm:86,root:55,scale:[0,2,4,7,9],prog:[0,3,1,4],pad:.35,lead:"pluck",density:.6,bass:!0},boss:{bpm:128,root:50,scale:[0,2,3,5,7,8,11],prog:[0,0,5,4],pad:.4,lead:"saw",density:.5,bass:!0,drums:!0},victory:{bpm:92,root:48,scale:[0,2,4,5,7,9,11],prog:[0,3,4,0],pad:.5,lead:"bell",density:.6,bass:!0}},Bo=s=>440*Math.pow(2,(s-69)/12),Eh=class{constructor(){this.ctx=null,this.vol={master:.8,music:.55,sfx:.8},this.mood=null,this.nextMood="title",this.env={water:0,sea:0,fire:0,crickets:0,wind:.4}}init(){if(this.ctx){this.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.vol.master;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.music=t.createGain(),this.music.gain.value=this.vol.music,this.music.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.vol.sfx,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(3.2,2.4),this.verbIn=t.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(this.verb);let n=t.createGain();n.gain.value=.55,this.verb.connect(n),n.connect(this.master),this.delay=t.createDelay(1.5),this.delay.delayTime.value=.42;let i=t.createGain();i.gain.value=.32,this.delay.connect(i),i.connect(this.delay);let r=t.createGain();r.gain.value=.35,this.delay.connect(r),r.connect(this.music),r.connect(this.verbIn),this.noiseBuf=this.noise(2),this.startAmbience(),this.nextNote=t.currentTime+.1,this.step=0,this.bar=0,this.resume()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master,e,.1),this.music.gain.setTargetAtTime(this.vol.music,e,.1),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.1)}impulse(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),r=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<i;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/i,e)}return r}noise(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;return i}noiseSrc(t=!0){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=t,e}startAmbience(){let t=this.ctx,e=(i,r,a)=>{let o=t.createBiquadFilter();return o.type=i,o.frequency.value=r,o.Q.value=a,o},n=i=>{let r=this.noiseSrc(),a=t.createGain();a.gain.value=0;let o=r;for(let l of i)o.connect(l),o=l;return o.connect(a),a.connect(this.amb),r.start(),a};this.ambWind=n([e("bandpass",380,.6)]),this.ambWater=n([e("highpass",350,.5),e("lowpass",1800,.5)]),this.ambSea=n([e("lowpass",520,.7)]),this.ambFire=n([e("bandpass",1400,.8)]),this.cricketT=0,this.fireT=0}setEnv(t){Object.assign(this.env,t)}setMood(t){Sh[t]&&(this.nextMood=t)}voice(t,e,n,i,r,a,o={}){let l=this.ctx,c=l.createGain();c.gain.value=0;let h=o.filter?(()=>{let x=l.createBiquadFilter();return x.type="lowpass",x.frequency.value=o.filter,x.Q.value=o.q||.7,c.connect(x),x})():c;h.connect(a),o.verb&&h.connect(this.verbIn),o.delay&&h.connect(this.delay);let u=[],d=o.detune?[-o.detune,o.detune]:[0];for(let x of d){let m=l.createOscillator();m.type=t,m.frequency.value=e,m.detune.value=x,m.connect(c),m.start(n),m.stop(n+i+(o.rel||.3)+.1),u.push(m)}let f=o.att??.005,p=o.rel??.3;if(o.pluck?(c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+f),c.gain.exponentialRampToValueAtTime(8e-4,n+i+p)):(c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+f),c.gain.setValueAtTime(r,n+Math.max(f,i)),c.gain.linearRampToValueAtTime(0,n+i+p)),o.glide)for(let x of u)x.frequency.exponentialRampToValueAtTime(o.glide,n+i);return u}scheduleMusic(){let t=this.ctx;if(this.nextMood!==this.mood){let i=t.currentTime;if(this.music.gain.cancelScheduledValues(i),this.music.gain.setTargetAtTime(0,i,.4),this._fadeT||(this._fadeT=i+1.4),i>=this._fadeT)this.mood=this.nextMood,this._fadeT=0,this.step=0,this.bar=0,this.nextNote=i+.05,this.music.gain.setTargetAtTime(this.vol.music,i,.8),this.seed=Math.floor(Math.random()*1e3);else return}let e=Sh[this.mood];if(!e)return;let n=60/e.bpm/2;for(;this.nextNote<t.currentTime+.35;){let i=this.nextNote,r=this.step%16,a=e.prog[this.bar%e.prog.length],o=e.scale,l=o.length,c=d=>e.root+o[(d%l+l)%l]+12*Math.floor(d/l);if(r===0){let d=n*16;for(let f of[0,2,4])this.voice("sawtooth",Bo(c(a+f)-12+(f===4?12:0)),i,d*.9,.022*e.pad,this.music,{att:1.2,rel:1.5,detune:9,filter:900,verb:!0});e.bass&&this.voice("sine",Bo(c(a)-24),i,d*.8,.12,this.music,{att:.3,rel:.8})}e.bass&&e.drums&&r%4===0&&this.voice("sine",Bo(c(a)-24),i,n*1.5,.12,this.music,{pluck:!0,rel:.2});let h=Math.sin((this.seed+this.bar%2*7+r*13.37)*12.9898)*43758.5453,u=h-Math.floor(h);if(u<e.density&&(r%2===0||e.density>.5)){let d=a+[0,2,4,7,5,9,4,2][Math.floor(u*80)%8]+(this.bar%4===3?1:0),f=Bo(c(d)+12);e.lead==="bell"?(this.voice("sine",f,i,.05,.05,this.music,{pluck:!0,rel:1.6,verb:!0,delay:!0}),this.voice("sine",f*2.76,i,.02,.012,this.music,{pluck:!0,rel:.6,verb:!0})):e.lead==="pluck"?this.voice("triangle",f,i,.03,.06,this.music,{pluck:!0,rel:.7,verb:!0,filter:2600}):this.voice("sawtooth",f,i,n*.8,.03,this.music,{att:.01,rel:.15,filter:1800,q:4,verb:!0,detune:6})}e.drums&&(r%8===0&&this.kick(i),r%8===4&&this.snare(i),r%2===1&&this.hat(i)),this.nextNote+=n,this.step++,this.step%16===0&&this.bar++}}kick(t){let e=this.ctx,n=e.createOscillator(),i=e.createGain();n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(40,t+.18),i.gain.setValueAtTime(.35,t),i.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(i),i.connect(this.music),n.start(t),n.stop(t+.35)}snare(t){let e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter(),r=e.createGain();i.type="bandpass",i.frequency.value=1800,r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(i),i.connect(r),r.connect(this.music),r.connect(this.verbIn),n.start(t,Math.random()),n.stop(t+.2)}hat(t){let e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter(),r=e.createGain();i.type="highpass",i.frequency.value=7e3,r.gain.setValueAtTime(.05,t),r.gain.exponentialRampToValueAtTime(.001,t+.05),n.connect(i),i.connect(r),r.connect(this.music),n.start(t,Math.random()),n.stop(t+.06)}lute(t=1){if(!this.ctx||this.ctx.state!=="running")return;let e=Sh[this.mood]||Sh.calm,n=e.scale,i=n.length,r=e.prog[this.bar%e.prog.length],o=Bo((c=>e.root+n[(c%i+i)%i]+12*Math.floor(c/i))(r+[0,2,4,7,4,2,9][Math.floor(Math.random()*7)])+12),l=this.ctx.currentTime+.01;this.voice("triangle",o,l,.02,.075*t,this.sfx,{pluck:!0,rel:.9,verb:!0,filter:3200}),this.voice("sine",o*2,l,.01,.02*t,this.sfx,{pluck:!0,rel:.45})}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx,n=e.currentTime,i=this.env;this.scheduleMusic();let r=(a,o)=>a.gain.setTargetAtTime(o,n,.5);if(r(this.ambWind,.05+i.wind*.08*(.7+.3*Math.sin(n*.3))),r(this.ambWater,i.water*.22),r(this.ambSea,i.sea*.28*(.55+.45*Math.sin(n*.55))),r(this.ambFire,i.fire*.05),this.cricketT-=t,i.crickets>.05&&this.cricketT<=0){this.cricketT=.35+Math.random()*.9;let a=4200+Math.random()*900;for(let o=0;o<3;o++)this.voice("sine",a,n+o*.05,.015,.012*i.crickets,this.amb,{pluck:!0,rel:.03})}this.fireT-=t,i.fire>.05&&this.fireT<=0&&(this.fireT=.05+Math.random()*.25,this.burst(n,.02,2500+Math.random()*3e3,.08*i.fire))}burst(t,e,n,i,r="bandpass"){let a=this.ctx,o=this.noiseSrc(!1),l=a.createBiquadFilter(),c=a.createGain();return l.type=r,l.frequency.value=n,l.Q.value=1.2,c.gain.setValueAtTime(i,t),c.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(c),c.connect(this.sfx),o.start(t,Math.random()*1.5),o.stop(t+e+.05),c}play(t,e={}){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx,i=n.currentTime,r=e.vol??1,a=this.sfx,o=(l,c,h,u,d={})=>this.voice(l,c,i+(d.at||0),h,u*r,a,{pluck:!0,rel:d.rel??.2,glide:d.glide,verb:d.verb,filter:d.filter});switch(t){case"step":this.burst(i,.06,e.stone?1600:700,.05*r,e.stone?"bandpass":"lowpass");break;case"jump":this.burst(i,.12,900,.06*r);break;case"anvil":o("square",1320+Math.random()*80,.02,.05,{rel:.5,filter:4200,verb:!0}),o("sine",2640,.01,.03,{rel:.7}),this.burst(i,.05,3500,.08*r);break;case"fwLaunch":o("sine",500,.7,.025,{glide:1900,rel:.2}),this.burst(i,.6,3e3,.02*r);break;case"fwBoom":this.burst(i,.9,220,.32*r,"lowpass");for(let l=0;l<10;l++)this.burst(i+.15+Math.random()*.9,.03,3e3+Math.random()*3e3,.04*r);break;case"nova":o("sine",120,.4,.4,{glide:40,rel:.5}),this.burst(i,.7,900,.22*r,"lowpass"),[1318,1760,2637].forEach((l,c)=>o("sine",l,.05,.05,{at:.05+c*.06,rel:1.4,verb:!0}));break;case"drip":o("sine",1500+Math.random()*900,.01,.05,{glide:500,rel:.25,verb:!0});break;case"dash":this.burst(i,.28,2200,.09*r),o("sine",1500,.02,.035,{glide:400,rel:.25,verb:!0});break;case"land":this.burst(i,.1,400,.12*r,"lowpass");break;case"bolt":{let l=this.burst(i,.3,1200,.08*r);o("sine",900,.05,.06,{glide:2400,rel:.25,verb:!0}),o("triangle",1800,.03,.03,{at:.05,rel:.4,verb:!0});break}case"fire":this.burst(i,.5,600,.2*r,"lowpass"),o("sawtooth",220,.1,.06,{glide:70,rel:.4,filter:900}),o("sine",1400,.05,.04,{glide:3e3,rel:.5,verb:!0});break;case"hit":o("sine",220,.05,.18,{glide:60,rel:.15}),this.burst(i,.08,2e3,.1*r);break;case"crit":o("square",880,.05,.05,{glide:1760,rel:.2,filter:3e3,verb:!0});break;case"hurt":o("sawtooth",160,.12,.12,{glide:70,rel:.2,filter:700}),this.burst(i,.15,500,.15*r,"lowpass");break;case"die":for(let l=0;l<4;l++)o("triangle",520-l*90,.08,.06,{at:l*.08,rel:.3,verb:!0});this.burst(i,.6,300,.12*r,"lowpass");break;case"pickup":o("sine",1318,.05,.08,{rel:.4,verb:!0}),o("sine",1976,.05,.07,{at:.09,rel:.6,verb:!0});break;case"coin":o("square",1568,.03,.03,{rel:.1,filter:4e3}),o("square",2093,.05,.03,{at:.06,rel:.3,filter:4e3});break;case"quest":[523,659,784,1046].forEach((l,c)=>o("triangle",l,.1,.07,{at:c*.11,rel:.6,verb:!0}));break;case"levelup":[392,523,659,784,1046,1318].forEach((l,c)=>o("sine",l,.08,.07,{at:c*.07,rel:.8,verb:!0}));break;case"talk":o("square",500+Math.random()*400,.02,.012,{rel:.03,filter:2e3});break;case"ui":o("sine",880,.02,.04,{rel:.06});break;case"open":o("sawtooth",180,.3,.03,{glide:260,rel:.1,filter:800}),[784,988,1318].forEach((l,c)=>o("sine",l,.05,.05,{at:.3+c*.09,rel:.5,verb:!0}));break;case"potion":o("sine",300,.08,.1,{glide:600,rel:.1}),o("sine",400,.08,.08,{at:.12,glide:800,rel:.1}),o("sine",1500,.05,.04,{at:.25,glide:2500,rel:.6,verb:!0});break;case"cluck":o("square",700,.04,.04,{glide:1100,rel:.05,filter:2500}),o("square",650,.06,.035,{at:.09,glide:900,rel:.06,filter:2500});break;case"meow":o("sawtooth",600,.35,.05,{glide:900,rel:.25,filter:1600});break;case"thunder":this.burst(i,1.8,180,.5*r,"lowpass"),this.burst(i,.2,2500,.25*r);break;case"slam":o("sine",90,.3,.5,{glide:28,rel:.6}),this.burst(i,1,250,.45*r,"lowpass");break;case"roar":this.voice("sawtooth",70,i,2.2,.16*r,a,{att:.3,rel:1,filter:420,q:6,detune:25,glide:48}),this.burst(i,2.5,160,.3*r,"lowpass");break;case"crystal":[1760,2217,2637].forEach((l,c)=>o("sine",l,.05,.06,{at:c*.05,rel:1.2,verb:!0})),this.burst(i,.4,5e3,.12*r);break;case"bell":[523,1046,1567].forEach((l,c)=>o("sine",l,.1,.09/(c+1),{rel:3.5,verb:!0}));break;case"brew":for(let l=0;l<8;l++)o("sine",200+Math.random()*300,.04,.05,{at:l*.12,glide:500+Math.random()*400,rel:.1});break;case"shade":o("sawtooth",110,.6,.04,{glide:80,rel:.4,filter:500});break;default:break}}};var _d={lucien:"Lucien le Barde",berthe:"Berthe la Fermi\xE8re",gaspard:"Gaspard le Forgeron",margot:"Margot l\u2019Herboriste",zephyrin:"Z\xE9phyrin le Sorcier",ysolde:"Ysolde, Gardienne du Phare",aldric:"Sire Aldric",tobias:"Tobias le P\xEAcheur",sentinel:"La Sentinelle d\u2019Astrelune",villager:"Villageois"},ks={main1:{title:"L\u2019Appel du Bois-Lumi\xE8re",kind:"main",steps:["Parler \xE0 Z\xE9phyrin dans la Clairi\xE8re (au sud, apr\xE8s le pont)"]},main2:{title:"Potion de Clairvoyance",kind:"main",steps:["Cueillir les 3 champignons luminescents (bleu, rose, vert)","Trouver l\u2019\xC9caille de Lune pr\xE8s de la rivi\xE8re (demander \xE0 Tobias)","Rapporter les ingr\xE9dients \xE0 Z\xE9phyrin"]},main3:{title:"La Flamme du Phare",kind:"main",steps:["Rejoindre Ysolde \xE0 la Pointe-aux-Lunes (\xE0 l\u2019est)","R\xE9cup\xE9rer la Braise \xC9ternelle dans les Ruines de Vieille-Garde (sud-ouest)","Rallumer la lanterne au sommet du phare"]},main4:{title:"Le Colosse Foudrepierre",kind:"main",steps:["Retrouver Sire Aldric au Hameau-de-Pierre (nord-ouest)","Vaincre le Colosse Foudrepierre dans l\u2019ar\xE8ne"]},hens:{title:"Les Poules Fugueuses",kind:"side",steps:["Rattraper les 5 poules de Berthe dans le village","Retourner voir Berthe"]},cat:{title:"O\xF9 est Moustache ?",kind:"side",steps:["Retrouver le chat de Margot (pr\xE8s de la plage, \xE0 l\u2019est)","Ramener la nouvelle \xE0 Margot"]},shades:{title:"Les Ombres du Cimeti\xE8re",kind:"side",steps:["Dissiper 6 Ombres autour du Hameau-de-Pierre","Retourner voir Sire Aldric"]},shards:{title:"Les \xC9clats d\u2019\xC9toile",kind:"side",steps:["R\xE9unir les 10 \xC9clats d\u2019\xC9toile tomb\xE9s sur le royaume","Les pr\xE9senter \xE0 la Sentinelle d\u2019Astrelune"]}};function wh(s,t){let e=s.quests[t];if(!e||e.done)return null;let n=ks[t],i=n.steps[Math.min(e.step,n.steps.length-1)];return t==="main2"&&e.step===0&&(i+=` (${s.flags.mushrooms||0}/3)`),t==="hens"&&e.step===0&&(i+=` (${s.flags.hens||0}/5)`),t==="shades"&&e.step===0&&(i+=` (${Math.min(6,s.flags.shadeKills||0)}/6)`),t==="shards"&&e.step===0&&(i+=` (${s.shards}/10)`),i}function N0(s,t){let e=s.quests[t];if(!e||e.done)return null;switch(t){case"main1":return"zephyrin";case"main2":return e.step===0?"mushNext":e.step===1?s.flags.askedTobias?"scale":"tobias":"zephyrin";case"main3":return e.step===0?"ysolde":e.step===1?"altar":"lhTop";case"main4":return e.step===0?"aldric":"arena";case"hens":return e.step===0?"henNext":"berthe";case"cat":return e.step===0?"cat":"margot";case"shades":return e.step===0?"cemetery":"aldric";case"shards":return e.step===0?"shardNext":"sentinel";default:return null}}function U0(s,t,e){let n=t.quests,i=t.flags,r=o=>n[o]&&!n[o].done,a=o=>n[o]&&n[o].done;switch(s){case"lucien":return n.main1?a("main4")?[{t:"Le Colosse est tomb\xE9 ! J\u2019\xE9cris d\xE9j\xE0 la ballade : \xAB L\u2019Errant et la Flamme du Phare \xBB. Vous serez c\xE9l\xE8bre dans tout le royaume !"}]:r("main1")?[{t:"Z\xE9phyrin vous attend dans la Clairi\xE8re, au sud, apr\xE8s le pont. Suivez les champignons qui brillent !"}]:a("main3")?[{t:"Le phare brille de nouveau ! \xC9coutez\u2026 m\xEAme le vent chante plus juste ce soir."}]:[{t:vs(["On raconte qu\u2019un g\xE9ant de pierre dort sous les collines du nord-ouest. Rien qu\u2019une l\xE9gende\u2026 n\u2019est-ce pas ?","Gaspard vend d\u2019excellentes potions. Moi, je vends des chansons. Les miennes sont gratuites !","Avez-vous trouv\xE9 des \xC9clats d\u2019\xC9toile ? La Sentinelle de la Citadelle les collectionne, dit-on."])}]:[{t:"Ah ! Un voyageur ! Bienvenue \xE0 Brumeval, o\xF9 les lanternes ne s\u2019\xE9teignent jamais\u2026 enfin, presque jamais."},{t:"Vous avez vu le ciel ? Ce tourbillon d\u2019\xE9toiles grandit chaque nuit au-dessus de la Citadelle. Les anciens disent que c\u2019est mauvais signe."},{t:"Le vieux Z\xE9phyrin, le sorcier de la Clairi\xE8re, cherche quelqu\u2019un d\u2019assez brave pour l\u2019aider. Il vit au sud, apr\xE8s le pont de la Gorge des Lueurs.",choices:[{t:"J\u2019irai le voir.",act:"startMain1",then:[{t:"Formidable ! Suivez la grand-rue vers le sud, passez le pont, puis le chemin du Bois-Lumi\xE8re. Et m\xE9fiez-vous des feux follets !"}]},{t:"Joue-moi plut\xF4t un air.",then:[{t:"\u266A Sous la lune bris\xE9e, la lanterne veillait\u2026 \u266A Hum. Revenez quand vous voudrez, l\u2019aventure attendra un peu."}]}]}];case"berthe":return n.hens?r("hens")&&n.hens.step===0?[{t:`Vous en avez d\xE9j\xE0 attrap\xE9 ${i.hens||0} sur 5. Courage, elles ne sont pas bien malignes !`}]:r("hens")&&n.hens.step===1?[{t:"Toutes mes poulettes sont rentr\xE9es ! Tenez, des \u0153ufs frais\u2026 et quelques pi\xE8ces. Vous l\u2019avez bien m\xE9rit\xE9.",act:"finishHens"}]:[{t:vs(["Mes poules pondent des \u0153ufs bleus depuis que le ciel tourbillonne. C\u2019est normal, \xE7a ?","Prenez soin de vous, mon petit. La nuit est longue \xE0 Brumeval."])}]:[{t:"Oh, mis\xE8re de mis\xE8re ! Mes cinq poules se sont \xE9chapp\xE9es pendant l\u2019orage d\u2019\xE9toiles filantes !"},{t:"Elles se sont \xE9parpill\xE9es dans tout le village. Pourriez-vous me les ramener ? Approchez-vous doucement et attrapez-les !",choices:[{t:"Je m\u2019en occupe.",act:"startHens",then:[{t:"Que les \xE9toiles vous b\xE9nissent ! Il y en a une qui adore la place du march\xE9\u2026"}]},{t:"Plus tard, peut-\xEAtre."}]}];case"gaspard":return[{t:vs(["Bienvenue \xE0 la forge ! Le feu ne dort jamais, et moi non plus.","Besoin d\u2019\xE9quipement ? J\u2019ai ce qu\u2019il faut.","Ce b\xE2ton que vous portez\u2026 il a vu des choses. Je peux le renforcer."])},{t:"Que puis-je pour vous ?",choices:[{t:"Voir la boutique",act:"shop"},{t:"Rien, merci."}]}];case"margot":return n.cat?r("cat")&&n.cat.step===0?[{t:"Moustache\u2026 Il aime tant la plage, pr\xE8s de la Pointe-aux-Lunes. Ramenez-le-moi, je vous en prie."}]:r("cat")&&n.cat.step===1?[{t:"Il est rentr\xE9 tout seul en ronronnant ! Vous \xEAtes un ange. Prenez cet \xC9lixir de Vitalit\xE9, je l\u2019ai pr\xE9par\xE9 moi-m\xEAme.",act:"finishCat"}]:[{t:vs(["Les champignons du Bois-Lumi\xE8re soignent bien des maux\u2026 et en causent d\u2019autres.","Moustache dort sur mes genoux. Merci encore."])}]:[{t:"Bonsoir\u2026 pardonnez mes yeux rougis. Mon chat, Moustache, n\u2019est pas rentr\xE9 depuis trois nuits."},{t:"Il adore regarder la mer. Peut-\xEAtre est-il all\xE9 vers la plage, pr\xE8s du phare, \xE0 l\u2019est ?",choices:[{t:"Je vais le chercher.",act:"startCat",then:[{t:"Merci, merci ! Il est gris, avec de grands yeux verts. Il r\xE9pond aux friandises\u2026 et \xE0 rien d\u2019autre."}]},{t:"D\xE9sol\xE9, je suis press\xE9."}]}];case"zephyrin":return!n.main1||r("main1")?[{t:"Hm ? Ah ! Enfin ! Approchez, approchez\u2026 et ne marchez pas sur les champignons, ils sont susceptibles."},{t:"Je suis Z\xE9phyrin. Je go\xFBtais ma soupe\u2026 euh, ma potion. \xC9coutez : le vortex dans le ciel s\u2019agrandit, et sous les collines, quelque chose s\u2019\xE9veille."},{t:"Pour voir ce qui se trame, il me faut une Potion de Clairvoyance. Rapportez-moi trois champignons luminescents \u2014 un bleu, un rose et un vert \u2014 ainsi qu\u2019une \xC9caille de Lune."},{t:"Les champignons poussent dans le Bois-Lumi\xE8re. Pour l\u2019\xE9caille, demandez \xE0 Tobias, le p\xEAcheur qui campe sous le pont.",act:"startMain2"}]:r("main2")&&n.main2.step<2?[{t:`Trois champignons (${i.mushrooms||0}/3) et une \xC9caille de Lune (${i.scale?"trouv\xE9e":"pas encore"}). Ma soupe\u2026 euh, ma potion refroidit !`}]:r("main2")&&n.main2.step===2?[{t:"Merveilleux ! Tout y est ! Voyons\u2026 une pinc\xE9e de bleu, un soup\xE7on de rose, le vert pour le go\xFBt\u2026 et l\u2019\xE9caille !",act:"brew"},{t:"\u2026Je vois ! Je vois ! Le Colosse Foudrepierre s\u2019\xE9veille ! Jadis, la Flamme du Phare des Lunes le gardait endormi\u2026 mais elle s\u2019est \xE9teinte."},{t:"Prenez ce savoir en \xE9change de votre aide : je vous apprends le Feu Astral ! Utilisez-le avec le bouton de sort."},{t:"Allez trouver Ysolde, la gardienne du phare, \xE0 la Pointe-aux-Lunes, tout \xE0 l\u2019est. Il faut rallumer la flamme !",act:"finishMain2"}]:r("main3")?[{t:"La Braise \xC9ternelle repose sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest. Les Ombres la gardent jalousement. Soyez prudent !"}]:r("main4")?[{t:"Le Colosse\u2026 Visez les cristaux qui brillent sur son front et ses mains. C\u2019est l\xE0 que bat son c\u0153ur de foudre."}]:a("main4")?[{t:"Le ciel s\u2019apaise enfin. Vous savez, il me reste de la soupe\u2026 euh, de la potion. Non ? Tant pis."}]:[{t:"Hm hm. Les \xE9toiles murmurent votre nom, jeune Errant."}];case"tobias":return r("main2")&&!i.scale?[{t:"Une \xC9caille de Lune ? H\xE9 h\xE9, \xE7a faisait longtemps qu\u2019on m\u2019avait pas demand\xE9 \xE7a."},{t:"Les poissons-lune en perdent parfois une dans les hauts-fonds, juste \xE0 l\u2019est du pont, c\xF4t\xE9 village. \xC7a brille comme un bout de ciel dans l\u2019eau.",act:"askTobias"}]:[{t:vs(["La rivi\xE8re brille plus fort chaque nuit. Les poissons n\u2019aiment pas \xE7a\u2026 et moi non plus.","Chut\u2026 \xE7a mord ! Ah non. C\u2019\xE9tait une \xE9toile.","Vous avez vu la cascade, tout \xE0 l\u2019ouest ? On dit qu\u2019une grotte se cache \xE0 l\u2019autre bout de la gorge."])}];case"ysolde":return r("main3")&&n.main3.step===0?[{t:"Un visiteur ? Ici ? Le vieux Z\xE9phyrin vous envoie, n\u2019est-ce pas ?"},{t:"Depuis que la Flamme s\u2019est \xE9teinte, la mer est noire et le ciel devient fou. Seule une Braise \xC9ternelle peut la rallumer."},{t:"Il en reste une, sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest du royaume. Rapportez-la et montez au sommet du phare.",act:"main3Step1"}]:r("main3")&&n.main3.step===1?[{t:"Les Ruines de Vieille-Garde sont au sud-ouest, au-del\xE0 du Bois-Lumi\xE8re. Prenez le chemin des ruines depuis la for\xEAt."}]:r("main3")&&n.main3.step===2?[{t:"Vous l\u2019avez ! Vite, montez au sommet du phare \u2014 l\u2019escalier est \xE0 l\u2019int\xE9rieur \u2014 et d\xE9posez la braise dans la lanterne."}]:a("main3")?[{t:"Regardez la mer\u2026 elle brille de nouveau. Merci, Errant. Le Colosse est affaibli, mais il faudra l\u2019affronter. Sire Aldric vous attend au Hameau-de-Pierre."}]:[{t:"Le vent du large porte des voix, la nuit. Ne les \xE9coutez pas."}];case"aldric":{let o=[];return r("main4")&&n.main4.step===0?[{t:"Halte ! Ah\u2026 vous \xEAtes l\u2019Errant dont parle tout le royaume. Moi, je suis Aldric, dernier chevalier de la Garde d\u2019Astrelune."},{t:"Regardez cette colline. Ce visage de pierre\u2026 c\u2019est le Colosse Foudrepierre. La lumi\xE8re du phare l\u2019a affaibli : ses cristaux sont expos\xE9s."},{t:"Entrez dans l\u2019ar\xE8ne au pied de la colline quand vous serez pr\xEAt. Visez ses cristaux, esquivez ses mains et ses \xE9clairs. Que la Lune vous garde !",act:"main4Step1"}]:r("main4")?[{t:"L\u2019ar\xE8ne est juste au sud de la colline. Buvez une potion si besoin\u2026 le Colosse ne fait pas de quartier."}]:n.shades?r("shades")&&n.shades.step===1?[{t:"Six Ombres dissip\xE9es ! Prenez cette amulette, vous l\u2019avez gagn\xE9e.",act:"finishShades"}]:(r("shades")&&o.push({t:`Encore un peu de courage : ${Math.min(6,i.shadeKills||0)}/6 Ombres dissip\xE9es. Elles hantent le cimeti\xE8re, \xE0 l\u2019est du hameau.`}),a("main4")&&o.push({t:"Je n\u2019aurais jamais cru voir ce jour. Le Colosse dort pour de bon. Vous avez l\u2019\xE9toffe d\u2019un chevalier, Errant."}),o.length||o.push({t:"Le hameau tient bon, gr\xE2ce \xE0 vous."}),o):[{t:"Les Ombres r\xF4dent autour du cimeti\xE8re, toutes les nuits. Mes vieux os ne suffisent plus \xE0 les chasser."},{t:"Si vous en dissipez six, je vous donnerai l\u2019Amulette d\u2019Astrelune. Elle renforcera vos sorts.",choices:[{t:"March\xE9 conclu.",act:"startShades"},{t:"Une autre fois."}]}]}case"sentinel":return n.shards?r("shards")&&t.shards>=10?[{t:"Dix \xE9clats. La lumi\xE8re est compl\xE8te. La porte\u2026 s\u2019ouvre.",act:"finishShards"}]:r("shards")?[{t:`Vous portez ${t.shards} \xE9clat${t.shards>1?"s":""} sur 10. Cherchez encore. Les \xE9toiles ne mentent pas.`}]:[{t:"La Citadelle vous est ouverte, Porteur d\u2019\xC9toiles."}]:[{t:"HALTE. Nul ne franchit la porte d\u2019Astrelune sans la lumi\xE8re des \xE9toiles."},{t:"Dix \xC9clats d\u2019\xC9toile sont tomb\xE9s sur le royaume. Rapportez-les-moi, et la Citadelle s\u2019ouvrira \xE0 vous.",act:"startShards"}];case"villager":return[{t:vs(["Belle nuit, n\u2019est-ce pas ? Toutes les nuits sont belles, ici. Il n\u2019y a que \xE7a, des nuits.","Vous avez go\xFBt\xE9 la soupe de l\u2019auberge du Corbeau Bleu ? Moi non plus. On dit qu\u2019elle chante.","Ne vous approchez pas de la Citadelle sans raison. La Sentinelle ne plaisante pas.","Mes chandelles s\u2019\xE9teignent toutes seules quand le vortex tourne trop vite.","Bonne route, voyageur !"])}];default:return[{t:"\u2026"}]}}function vs(s){return s[Math.floor(Math.random()*s.length)]}var Th=[{id:"potion",name:"Potion de soin",desc:"Rend 60 points de vie.",price:20},{id:"ether",name:"\xC9ther bleu",desc:"Rend 60 points de magie.",price:15},{id:"staff",name:"Renforcer le b\xE2ton",desc:"+25 % de d\xE9g\xE2ts magiques (3 niveaux).",price:60,max:3},{id:"charm",name:"Talisman de fer",desc:"+25 points de vie maximum (2 niveaux).",price:50,max:2}],D0={lucien:["\u266A Sous la lune bris\xE9e\u2026 \u266A","Une chanson, l\u2019ami ?","Les \xE9toiles dansent, ce soir !","\u266A Tra-la-lune, tra-la-lanterne\u2026 \u266A"],berthe:["Petits petits petits\u2026","Ah, mes poulettes !","Bonsoir, mon petit !","Encore une plume dans ma soupe\u2026"],gaspard:["Le fer chante quand il est chaud !","Besoin d\u2019un coup de marteau ?","Hmpf. Belle \xE9tincelle, celle-l\xE0."],margot:["Sauge, ortie\u2026 ou mandragore ?","Les herbes parlent, si on les \xE9coute.","Bonsoir, jeune Errant."],zephyrin:["Ne marchez pas sur les champignons !","Hm\u2026 o\xF9 ai-je mis ma bave de crapaud ?","Les \xE9toiles murmurent\u2026"],ysolde:["La mer est si noire, ce soir\u2026","Le vent du large porte des voix."],aldric:["Halte\u2026 ah, c\u2019est vous.","Ces Ombres ne passeront pas.","Mes vieux os grincent\u2026"],tobias:["Chut\u2026 \xE7a mord !","*b\xE2ille*","La rivi\xE8re brille dr\xF4lement\u2026"],sentinel:["\u2026","Nul ne passe sans la lumi\xE8re des \xE9toiles."],villager:["Belle nuit !","Bonsoir, voyageur !","Vous avez vu le ciel ?","Brrr, il fait frais.","Encore ces lucioles\u2026","On dit qu\u2019un g\xE9ant dort sous la colline\u2026"]},W_=["*slurp*\u2026 Mmh ! Pas assez sal\xE9.","*slurp*\u2026 Un soup\xE7on de bave de crapaud\u2026","*slurp*\u2026 Parfait ! Euh\u2026 presque."];function F0(s,t){let e=t.quests;if(t.boss==="dead"){if(s==="villager")return vs(["Le Colosse dort ! Vive l\u2019Errant !","Le ciel s\u2019est calm\xE9, gr\xE2ce \xE0 vous !","Belle nuit\u2026 enfin tranquille !"]);if(s==="lucien")return"\u266A La ballade de l\u2019Errant\u2026 \u266A"}return s==="ysolde"&&e.main3&&!e.main3.done&&e.main3.step===2?"Vite, au sommet du phare !":s==="berthe"&&e.hens&&!e.hens.done?"Mes poules ! Vous les avez vues ?":vs(D0[s]||D0.villager)}var O0=()=>vs(W_);var In=s=>document.getElementById(s),Yi=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),pr=(s,t="")=>`<svg class="i" style="${t}"><use href="#i-${s}"/></svg>`,Ah=class{constructor(){this.el={};for(let t of["loading","ldTxt","ldBar","title","bNew","bCont","bOptT","bFullT","tHint","hud","hpBar","hpTxt","mpBar","mpTxt","xpBar","lvl","gold","shardN","mini","region","tracker","toasts","banner","boss","bossBar","prompt","touch","dmg","dlg","panel","tabs","pbody","death","deathTxt","bRevive","ending","bEnd","fade","bMenu","bJour","bMap","tbInt","tbSpell","tbNova","potCnt","vign"])this.el[t]=In(t);this.mctx=this.el.mini.getContext("2d"),this.dlgState=null,this.dns=[],this.bannerT=0,this.panelOpen=null,this.el.dlg.addEventListener("pointerdown",t=>{t.target.tagName!=="BUTTON"&&(t.preventDefault(),this.advance())})}loading(t,e){this.el.ldBar.style.width=Math.round(t*100)+"%",e&&(this.el.ldTxt.textContent=e)}hideLoading(){this.el.loading.classList.add("hide")}showTitle(t,e){this.el.title.classList.remove("hide"),this.el.bCont.classList.toggle("hide",!t),this.el.bNew.textContent=t?"Nouvelle partie":"Commencer l\u2019aventure",this.el.tHint.innerHTML=e?"Pouce gauche : marcher (\xE0 fond pour courir) \xB7 glisser \xE0 droite : regarder \xB7 pincer pour zoomer (\xE0 fond : vue subjective) \xB7 boutons : sorts, esquive, saut, interaction":"ZQSD / WASD : marcher \xB7 souris : regarder \xB7 clic : Trait d\u2019Astre \xB7 clic droit : Feu Astral \xB7 C : esquive \xB7 T : vue subjective \xB7 E : parler \xB7 Espace : sauter \xB7 Maj : courir"}hideTitle(){this.el.title.classList.add("hide")}hud(t,e){this.el.hud.classList.toggle("hide",!t),this.el.touch.classList.toggle("hide",!e)}stats(t){let e=this.el;e.hpBar.style.width=Math.max(0,t.hp/t.maxHp*100)+"%",e.hpTxt.textContent=`${Math.ceil(t.hp)} / ${t.maxHp}`,e.mpBar.style.width=Math.max(0,t.mp/t.maxMp*100)+"%",e.mpTxt.textContent=`${Math.floor(t.mp)} / ${t.maxMp}`,e.xpBar.style.width=Math.min(100,t.xp/(t.lvl*60)*100)+"%",e.lvl.textContent=t.lvl,e.gold.textContent=t.gold,e.shardN.textContent=t.shards,e.potCnt.textContent=t.potions,e.tbSpell.style.opacity=t.spells.astral?1:.35,e.tbNova.classList.toggle("hide",!t.spells.nova);let n=t.hp/t.maxHp;e.vign.style.boxShadow=n<.3?`inset 0 0 ${80+(.3-n)*300}px rgba(160,0,20,${.35+(.3-n)})`:"none"}region(t){this.el.region.textContent=t}banner(t,e=""){let n=this.el.banner;n.querySelector("h2").textContent=t,n.querySelector("p").textContent=e,n.classList.add("on"),this.bannerT=3.2}toast(t,e=4){let n=document.createElement("div");for(n.className="toast",n.innerHTML=t,this.el.toasts.appendChild(n);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove();setTimeout(()=>n.classList.add("out"),e*1e3),setTimeout(()=>n.remove(),e*1e3+500)}prompt(t,e="E"){let n=this.el.prompt;if(!t){n.classList.add("hide"),this.el.tbInt.classList.remove("ready"),this._prompt="";return}this._prompt!==t&&(n.innerHTML=`<kbd>${Yi(e)}</kbd>${Yi(t)}`,this._prompt=t),n.classList.remove("hide"),this.el.tbInt.classList.add("ready")}tracker(t,e,n,i){let r=this.el.tracker;if(!t){r.classList.add("hide");return}r.classList.remove("hide");let a=t+e;this._trk!==a&&(r.innerHTML=`<h3>${pr("star")}${Yi(t)}</h3><div>${Yi(e)}</div><div class="dir"><svg class="i" id="trkArrow"><use href="#i-arrow"/></svg><span id="trkDist"></span></div>`,this._trk=a);let o=In("trkArrow"),l=In("trkDist");n==null?(o.style.visibility="hidden",l.textContent=""):(o.style.visibility="visible",o.style.transform=`rotate(${n}rad)`,l.textContent=i<8?"Tout pr\xE8s":`${Math.round(i)} m`)}boss(t,e=1){this.el.boss.classList.toggle("hide",!t),this.el.bossBar.style.width=Math.max(0,e*100)+"%"}dmg(t,e,n,i=""){let r=document.createElement("div");r.className="dn "+i,r.textContent=n,r.style.left=t+"px",r.style.top=e+"px",this.el.dmg.appendChild(r),this.dns.push({d:r,t:0,x:t,y:e,vx:(Math.random()-.5)*30}),this.dns.length>24&&(this.dns[0].d.remove(),this.dns.shift())}update(t){this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.el.banner.classList.remove("on"));for(let n=this.dns.length-1;n>=0;n--){let i=this.dns[n];i.t+=t,i.y-=t*60,i.x+=i.vx*t,i.d.style.left=i.x+"px",i.d.style.top=i.y+"px",i.d.style.opacity=Math.max(0,1-i.t/1.1),i.t>1.1&&(i.d.remove(),this.dns.splice(n,1))}let e=this.dlgState;e&&e.typing&&(e.shown=Math.min(e.full.length,e.shown+t*48),e.txtEl.textContent=e.full.slice(0,Math.floor(e.shown)),e.blip-=t,e.blip<=0&&(e.blip=.07,e.onBlip&&e.onBlip()),e.shown>=e.full.length&&this.finishTyping())}dialog(t,e,{onAct:n,onBlip:i,onEnd:r}={}){let a=this.el.dlg;a.classList.remove("hide"),document.body.classList.add("talking"),a.querySelector(".who").textContent=t,this.dlgState={queue:[...e],txtEl:a.querySelector(".txt"),chEl:a.querySelector(".ch"),nx:a.querySelector(".nx"),onAct:n,onBlip:i,onEnd:r,typing:!1,full:"",shown:0,blip:0,line:null},this.nextLine()}get inDialog(){return!!this.dlgState}nextLine(){let t=this.dlgState;if(!t)return;let e=t.queue.shift();if(!e){this.closeDialog();return}t.line=e,t.full=e.t,t.shown=0,t.typing=!0,t.chEl.innerHTML="",t.nx.style.visibility="hidden",e.act&&t.onAct&&t.onAct(e.act)}finishTyping(){let t=this.dlgState;if(!t)return;t.typing=!1,t.txtEl.textContent=t.full;let e=t.line;e.choices?(t.chEl.innerHTML="",e.choices.forEach((n,i)=>{let r=document.createElement("button");r.textContent=n.t,r.addEventListener("click",a=>{a.stopPropagation(),this.choose(i)}),t.chEl.appendChild(r)}),t.nx.style.visibility="hidden"):t.nx.style.visibility="visible"}choose(t){let e=this.dlgState;if(!e||!e.line||!e.line.choices)return;let n=e.line.choices[t];e.line={t:""},n.act&&e.onAct&&e.onAct(n.act),n.then&&e.queue.unshift(...n.then),this.nextLine()}advance(){let t=this.dlgState;if(t){if(t.typing){t.shown=t.full.length,this.finishTyping();return}t.line&&t.line.choices||this.nextLine()}}choiceKey(t){let e=this.dlgState;e&&!e.typing&&e.line&&e.line.choices&&e.line.choices[t]&&this.choose(t)}closeDialog(){let t=this.dlgState;this.el.dlg.classList.add("hide"),document.body.classList.remove("talking"),this.dlgState=null,t&&t.onEnd&&t.onEnd()}openPanel(t,e){this.panelOpen=t,this.G=e,this.el.panel.classList.remove("hide");let n=t==="shop"?[["shop","Boutique de Gaspard","coin"]]:[["journal","Journal","book"],["inventory","Sac","bag"],["map","Carte","map"],["options","Options","gear"]];this.el.tabs.innerHTML=n.map(([i,r,a])=>`<button data-tab="${i}" class="${i===t?"on":""}">${pr(a)}${r}</button>`).join("")+`<button class="x" data-tab="close" aria-label="Fermer">${pr("x")}</button>`,this.el.tabs.querySelectorAll("button").forEach(i=>i.addEventListener("click",()=>{e.audio.play("ui"),i.dataset.tab==="close"?e.closePanel():this.openPanel(i.dataset.tab,e)})),this.renderPanel()}closePanel(){this.el.panel.classList.add("hide"),this.panelOpen=null}renderPanel(){let t=this.G,e=t.S,n=this.el.pbody,i=this.panelOpen;if(i==="journal"){let r=Object.keys(e.quests),a=r.filter(c=>!e.quests[c].done),o=r.filter(c=>e.quests[c].done),l=c=>{let h=ks[c],u=e.quests[c];return`<div class="q ${u.done?"done":""}"><b>${Yi(h.title)}</b><span class="tag ${h.kind==="side"?"side":""}">${h.kind==="main"?"Principale":"Secondaire"}</span><p>${u.done?"Accomplie.":Yi(wh(e,c))}</p></div>`};n.innerHTML=`<h3>Qu\xEAtes en cours</h3>${a.length?a.map(l).join(""):"<p>Aucune qu\xEAte en cours. Parlez aux habitants de Brumeval.</p>"}${o.length?`<h3>Qu\xEAtes accomplies</h3>${o.map(l).join("")}`:""}`}else if(i==="inventory"){let r=[],a=(l,c,h,u,d)=>r.push(`<div class="it"><div class="ico" style="color:${c}">${pr(l)}</div><div><b>${Yi(h)}</b><small>${Yi(u)}</small></div>${d||""}</div>`);a("flask","#ff8fa0",`Potions de soin \xD7 ${e.potions}`,"Rend 60 points de vie.",e.potions?'<button class="btn small act" data-use="potion">Boire</button>':""),a("drop","#7aa8ff",`\xC9thers bleus \xD7 ${e.ethers}`,"Rend 60 points de magie.",e.ethers?'<button class="btn small act" data-use="ether">Boire</button>':""),a("bolt","#bfe3ff",`B\xE2ton de l\u2019Errant +${e.staffLvl}`,`Trait d\u2019Astre : ${Math.round(t.boltDamage())} d\xE9g\xE2ts.`),e.spells.astral&&a("flame","#ffb36a","Feu Astral",`Explosion de ${Math.round(t.fireDamage())} d\xE9g\xE2ts. Co\xFBte 18 magie.`),e.spells.nova&&a("star","#cfe6ff","Nova Lunaire",`Onde de ${Math.round(t.novaDamage())} d\xE9g\xE2ts autour de vous, qui repousse les ennemis. Co\xFBte 30 magie.`),e.charmLvl&&a("heart","#ff8fa0",`Talisman de fer +${e.charmLvl}`,"Vie maximum augment\xE9e."),e.amulet&&a("amulet","#9fd2ff","Amulette d\u2019Astrelune","Sorts renforc\xE9s de 20 %."),e.elixir&&a("flask","#9dffb0","\xC9lixir de Vitalit\xE9","Vie maximum +20 (d\xE9j\xE0 bu)."),e.crown&&a("crown","#f6c770","Couronne d\u2019Astrelune","Vie +40, sorts +25 %.");let o=e.flags;if(e.quests.main2&&!e.quests.main2.done){for(let[l,c,h]of[["mushBlue","Champignon bleu","#5a9bff"],["mushPink","Champignon rose","#ff6ac0"],["mushGreen","Champignon vert","#4dff9a"]])e.picked[l]&&a("mush",h,c,"Ingr\xE9dient pour Z\xE9phyrin.");o.scale&&a("scale","#cfe6ff","\xC9caille de Lune","Elle brille comme un bout de ciel.")}o.ember&&!(e.quests.main3&&e.quests.main3.done)&&a("ember","#ff9a4a","Braise \xC9ternelle","Chaude, mais elle ne br\xFBle pas."),a("star","#bfe3ff",`\xC9clats d\u2019\xC9toile \xD7 ${e.shards}`,"La Sentinelle d\u2019Astrelune les recherche."),a("coin","#f6c770",`${e.gold} pi\xE8ces d\u2019or`,"D\xE9pensez-les \xE0 la forge de Gaspard."),n.innerHTML=`<div class="grid">${r.join("")}</div>`,n.querySelectorAll("[data-use]").forEach(l=>l.addEventListener("click",()=>{t.useItem(l.dataset.use),this.renderPanel()}))}else if(i==="map")n.innerHTML='<canvas id="bigmap" width="720" height="720"></canvas><p style="text-align:center;color:var(--mute);margin:10px 0 0">Losange dor\xE9 : objectif en cours \xB7 fl\xE8che : vous</p>',this.drawBigMap(In("bigmap"),t);else if(i==="options"){let r=t.settings;n.innerHTML=`
        <div class="opt"><label for="oQ">Qualit\xE9 graphique</label><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="oQ"><option value="0">Basse</option><option value="1">Moyenne</option><option value="2">Haute</option></select><button class="btn small" id="oQa">Appliquer</button></div></div>
        <div class="opt"><label for="oS">Sensibilit\xE9 de la cam\xE9ra</label><input type="range" id="oS" min="0.3" max="2.2" step="0.05"></div>
        <div class="opt"><label for="oI">Inverser l\u2019axe vertical</label><select id="oI"><option value="0">Non</option><option value="1">Oui</option></select></div>
        <div class="opt"><label for="oV">Volume g\xE9n\xE9ral</label><input type="range" id="oV" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oM">Musique</label><input type="range" id="oM" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oX">Effets sonores</label><input type="range" id="oX" min="0" max="1" step="0.05"></div>
        <div class="opt"><label>\xC9cran</label><button class="btn small" id="oF">${pr("full")}Plein \xE9cran</button></div>
        <h3 style="margin-top:16px">Commandes</h3>
        <div class="keys">
          <kbd>ZQSD / WASD</kbd><span>Se d\xE9placer (fl\xE8ches aussi)</span><kbd>Souris</kbd><span>Regarder (cliquez dans le jeu pour capturer la souris, glissez sinon)</span>
          <kbd>Clic gauche / F</kbd><span>Trait d\u2019Astre (vise l\u2019ennemi le plus proche)</span><kbd>Clic droit / G</kbd><span>Feu Astral (une fois appris)</span>
          <kbd>C</kbd><span>Pas d\u2019ombre : un bond magique qui esquive les coups</span><kbd>E</kbd><span>Parler, ramasser, ouvrir</span><kbd>Espace</kbd><span>Sauter</span><kbd>Maj</kbd><span>Courir</span><kbd>R</kbd><span>Boire une potion</span>
          <kbd>J / M / I</kbd><span>Journal, carte, sac</span><kbd>T</kbd><span>Vue \xE0 la premi\xE8re personne / \xE0 la troisi\xE8me personne</span><kbd>H</kbd><span>Mode photo (interface masqu\xE9e)</span><kbd>V</kbd><span>Nova Lunaire (une fois apprise)</span><kbd>\xC9chap</kbd><span>Menu</span><kbd>Manette</kbd><span>Sticks, A saut, X sort, Y feu, B parler, LT esquive, LB nova, stick droit enfonc\xE9 : vue</span>
          <kbd>Tactile</kbd><span>Pouce gauche pour marcher, glisser \xE0 droite pour regarder, pincer pour zoomer</span>
        </div>
        <div class="opt" style="border:0;margin-top:12px"><label>Partie</label><button class="btn small" id="oR">Recommencer depuis le d\xE9but</button></div>
        <p style="color:var(--mute);font-size:14px">La partie est sauvegard\xE9e automatiquement dans ce navigateur.</p>`,In("oQ").value=String(r.quality),In("oS").value=r.sens,In("oI").value=r.invertY?"1":"0",In("oV").value=r.vol.master,In("oM").value=r.vol.music,In("oX").value=r.vol.sfx,In("oQa").addEventListener("click",()=>t.setQuality(Number(In("oQ").value))),In("oS").addEventListener("input",o=>t.setSetting("sens",Number(o.target.value))),In("oI").addEventListener("change",o=>t.setSetting("invertY",o.target.value==="1"));for(let[o,l]of[["oV","master"],["oM","music"],["oX","sfx"]])In(o).addEventListener("input",c=>t.setVolume(l,Number(c.target.value)));In("oF").addEventListener("click",()=>t.fullscreen());let a=!1;In("oR").addEventListener("click",o=>{if(!a){a=!0,o.target.textContent="Confirmer : tout effacer ?";return}t.resetGame()})}else i==="shop"&&(n.innerHTML=`<p style="margin-top:0">Votre bourse : ${pr("coin","color:var(--gold)")} <b style="color:var(--gold)">${e.gold}</b> pi\xE8ces</p><div class="grid">${Th.map(r=>{let a=r.id==="staff"?e.staffLvl:r.id==="charm"?e.charmLvl:0,o=r.max&&a>=r.max,l=r.price*(r.max?a+1:1);return`<div class="it"><div class="ico" style="color:${{potion:"#ff8fa0",ether:"#7aa8ff",staff:"#bfe3ff",charm:"#ff8fa0"}[r.id]}">${pr({potion:"flask",ether:"drop",staff:"bolt",charm:"heart"}[r.id])}</div><div><b>${Yi(r.name)}</b><small>${Yi(r.desc)}${r.max?` Niveau ${a}/${r.max}.`:""}</small></div>${o?'<small class="act">Maximum</small>':`<button class="btn small act" data-buy="${r.id}" ${e.gold<l?'disabled style="opacity:.45"':""}>${l} or</button>`}</div>`}).join("")}</div>`,n.querySelectorAll("[data-buy]").forEach(r=>r.addEventListener("click",()=>{t.buy(r.dataset.buy),this.renderPanel()})))}minimap(t){let e=this.mctx,n=e.canvas.width,i=n/2,r=t.mapImg;if(!r)return;let a=t.player.pos,o=t.cam.yaw,l=n/150,c=r.width/520;e.save(),e.clearRect(0,0,n,n),e.beginPath(),e.arc(i,i,i-1,0,Math.PI*2),e.clip(),e.fillStyle="#0a0c22",e.fillRect(0,0,n,n),e.translate(i,i),e.rotate(o),e.drawImage(r,-(a.x+260)*c*(l/c),-(a.z+260)*c*(l/c),r.width*(l/c),r.height*(l/c));for(let u of t.mapMarkers()){let d=(u.x-a.x)*l,f=(u.z-a.z)*l,p=Math.hypot(d,f),x=i-10,m=d,g=f;if(p>x){if(!u.edge)continue;m=d/p*x,g=f/p*x}e.save(),e.translate(m,g),e.rotate(-o),u.type==="quest"?(e.fillStyle="#f6c770",e.strokeStyle="#2a1606",e.lineWidth=2,e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.stroke()):(e.fillStyle=u.color,e.beginPath(),e.arc(0,0,u.r||4,0,Math.PI*2),e.fill()),e.restore()}e.restore();let h=t.player.yaw;e.save(),e.translate(i,i),e.rotate(o-h+Math.PI),e.fillStyle="#ffffff",e.strokeStyle="#10122e",e.lineWidth=2,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore(),e.fillStyle="#ff8a8a",e.font="700 22px Cinzel, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("N",i+Math.sin(o)*(i-16),i-Math.cos(o)*(i-16)),e.strokeStyle="rgba(180,195,255,.5)",e.lineWidth=3,e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.stroke()}drawBigMap(t,e){let n=t.getContext("2d"),i=t.width,r=e.mapImg;n.drawImage(r,0,0,i,i);let a=h=>(h+260)/520*i,o=h=>(h+260)/520*i;n.font="700 17px Cinzel, serif",n.textAlign="center";for(let[h,u,d]of[["Brumeval",0,-10],["Citadelle d\u2019Astrelune",0,-205],["Pointe-aux-Lunes",168,-62],["Gorge des Lueurs",-90,60],["Bois-Lumi\xE8re",60,140],["Clairi\xE8re",32,190],["Ruines de Vieille-Garde",-112,205],["Hameau-de-Pierre",-68,-78],["Cercle des Veilleurs",-128,36]])n.fillStyle="rgba(0,0,0,.65)",n.fillText(h,a(u)+1,o(d)+1),n.fillStyle="#f2eeff",n.fillText(h,a(u),o(d));for(let h of e.mapMarkers(!0)){let u=a(h.x),d=o(h.z);h.type==="quest"?(n.fillStyle="#f6c770",n.strokeStyle="#2a1606",n.lineWidth=2,n.beginPath(),n.moveTo(u,d-11),n.lineTo(u+8,d),n.lineTo(u,d+11),n.lineTo(u-8,d),n.closePath(),n.fill(),n.stroke()):(n.fillStyle=h.color,n.beginPath(),n.arc(u,d,(h.r||4)*.9,0,Math.PI*2),n.fill())}let l=e.player.pos,c=e.player.yaw;n.save(),n.translate(a(l.x),o(l.z)),n.rotate(Math.PI-c),n.fillStyle="#fff",n.strokeStyle="#10122e",n.lineWidth=2,n.beginPath(),n.moveTo(0,-12),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.closePath(),n.fill(),n.stroke(),n.restore()}fade(t){return this.el.fade.classList.toggle("on",t),new Promise(e=>setTimeout(e,650))}death(t,e){this.el.death.classList.toggle("hide",!t),e&&(this.el.deathTxt.textContent=e)}ending(t){this.el.ending.classList.toggle("hide",!t)}};var zo="ombrelune-settings-v1",ko="ombrelune-save-v1",X_={id:"cave",name:"Grotte des \xC9chos",mood:"mystic",test:()=>!1},Zi={get(s){try{let t=localStorage.getItem(s);return t?JSON.parse(t):null}catch{return null}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}},del(s){try{localStorage.removeItem(s)}catch{}}},Ce=(s=0,t=0,e=0)=>new O(s,t,e),Ne=Ce(),Ai=Ce(),Hs=Ce(),B0={village:"Le village aux mille lanternes",castle:"Sous le vortex d\u2019\xE9toiles",lighthouse:"Le phare au bord du monde",gorge:"La rivi\xE8re qui brille",grove:"Champignons et sortil\xE8ges",ruins:"L\xE0 o\xF9 r\xF4dent les Ombres",hamlet:"\xC0 l\u2019ombre du Colosse",forest:"La for\xEAt qui luit",circle:"Les pierres se souviennent",west:"Le vent des braises",hills:"Collines et brumes",cave:"L\xE0 o\xF9 la lune se tait"};function Rh(){return{v:1,pos:[Vi.x,4,Vi.z],yaw:Math.PI,camYaw:0,hp:100,mp:60,maxHp:100,maxMp:60,lvl:1,xp:0,gold:15,shards:0,potions:2,ethers:1,staffLvl:0,charmLvl:0,amulet:!1,elixir:!1,crown:!1,spells:{astral:!1},quests:{},flags:{},picked:{},seen:{},time:0,boss:"dormant"}}var Ch=class{constructor(){this.touch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.settings=Object.assign({quality:this.touch?1:2,sens:1,invertY:!1,fp:!1,vol:{master:.8,music:.55,sfx:.8}},Zi.get(zo)||{}),this.mode="loading",this.timers=[],this.ui=new Ah,this.audio=new Eh,this.audio.vol={...this.settings.vol}}async boot(){let t=document.getElementById("c");this.engine=new fh(t,this.settings.quality);let e=this.engine;this.ui.loading(.02,"Ouverture du grimoire\u2026");let n=await e.load((a,o)=>this.ui.loading(a*.9,o));this.world=n,this.A=n.anchors,this.ui.loading(.92,"Les habitants se r\xE9veillent\u2026"),await new Promise(a=>setTimeout(a,0)),L0(e.T),this.scene=e.scene,this.camera=e.camera,this.mapImg=Xp(512),this.input=new Mh(t),this.input.sens=this.settings.sens,this.input.invertY=this.settings.invertY,this.buildPlayer(),this.cave=I0(this.scene,e.M),e.motes.push(this.cave.worms),this.buildNPCs(),this.buildItems(),this.buildEnemies(),this.buildBoss(),this.buildFX(),this.buildFestival(),this.buildViewmodel(),this.ui.loading(.97,"Compilation des sortil\xE8ges\u2026");try{await e.renderer.compileAsync(this.scene,this.camera)}catch{}this.ui.loading(1,"Pr\xEAt");let i=Zi.get(ko);this.hasSave=!!(i&&i.v===1),this.S=this.hasSave?Object.assign(Rh(),i):Rh(),this.applyState(),this.player.char.root.visible=!1,this.bindUI(),window.addEventListener("resize",()=>e.resize()),addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.ui.hideLoading(),this.mode="title",this.ui.showTitle(this.hasSave,this.touch),this.titleT=0,this.shot=0,this.last=performance.now();let r=a=>{let o=Math.min(.05,Math.max(.001,(a-this.last)/1e3));if(this.last=a,!this.paused)try{this.frame(o)}catch(l){console.error(l)}requestAnimationFrame(r)};requestAnimationFrame(r),this.W=ye,window.__omb=this}bindUI(){let t=this.ui.el,e=i=>{this.audio.init(),this.audio.setVolumes(this.settings.vol),this.audio.play("ui"),i&&(this.S=Rh(),this.applyState(),Zi.del(ko)),this.startPlay(i)};t.bNew.addEventListener("click",()=>e(!0)),t.bCont.addEventListener("click",()=>e(!1)),t.bOptT.addEventListener("click",()=>{this.audio.init(),this.openPanel("options")}),t.bFullT.addEventListener("click",()=>this.fullscreen());let n=document.documentElement;!n.requestFullscreen&&!n.webkitRequestFullscreen&&t.bFullT.classList.add("hide"),t.bMenu.addEventListener("click",()=>this.openPanel("journal")),t.bJour.addEventListener("click",()=>this.openPanel("journal")),t.bMap.addEventListener("click",()=>this.openPanel("map")),document.getElementById("bPhoto").addEventListener("click",()=>this.togglePhoto(!0)),document.getElementById("bView").addEventListener("click",()=>this.setFP(!this.fp)),this.setFP(!!this.settings.fp,!0),document.getElementById("bPhotoExit").addEventListener("click",()=>this.togglePhoto(!1)),t.bRevive.addEventListener("click",()=>this.revive()),t.bEnd.addEventListener("click",()=>{this.ui.ending(!1),this.mode="play",this.audio.setMood("calm")}),this.engine.canvas.addEventListener("click",()=>{this.audio.init(),this.mode==="play"&&!this.touch&&this.input.requestLock()})}async startPlay(t){await this.ui.fade(!0),this.ui.hideTitle(),this.applyState(),this.player.char.root.visible=!0,this.mode="play",this.ui.hud(!0,this.touch),this.ui.stats(this.S),this.engine.post.grade.uFade.value=0,this.ui.fade(!1),t&&(setTimeout(()=>this.ui.banner("Brumeval",B0.village),700),setTimeout(()=>this.ui.toast("Une \xE9trange nuit tombe sur le royaume\u2026 <b>Trouvez Lucien le Barde</b> pr\xE8s de la place du march\xE9.",7),2600),this.S.seen.village=!0),this.region=null,this.save()}snapshot(){let t=this.player,e=this.S;if(t&&t.inCave){let n=this.A.cave;e.pos=[n.x-4.5,this.groundAt(n.x-4.5,n.z,60),n.z]}else t&&!t.onTop?e.pos=[t.pos.x,t.pos.y,t.pos.z]:t&&t.onTop&&(e.pos=[this.A.lhDoor.x,this.A.lhDoor.y+.2,this.A.lhDoor.z]);return t&&(e.yaw=t.yaw,e.camYaw=this.cam.yaw),JSON.parse(JSON.stringify(e))}save(){this.S&&["play","dialog","panel","photo"].includes(this.mode)&&!this.bossActive&&Zi.set(ko,this.snapshot())}recalc(){let t=this.S;t.maxHp=100+15*(t.lvl-1)+25*t.charmLvl+(t.elixir?20:0)+(t.crown?40:0),t.maxMp=60+8*(t.lvl-1),t.hp=Math.min(t.hp,t.maxHp),t.mp=Math.min(t.mp,t.maxMp)}applyState(){let t=this.S,e=this.player;e.inCave&&this.setCave(!1),this.recalc(),e.pos.set(t.pos[0],t.pos[1],t.pos[2]),e.pos.y=Math.max(e.pos.y,this.groundAt(e.pos.x,e.pos.z,e.pos.y+2)),e.vel.set(0,0,0),e.yaw=t.yaw,e.onTop=!1,e.safe.copy(e.pos),this.cam.yaw=t.camYaw??Wi(t.yaw+Math.PI),this.cam.pitch=.3,this.cam.dist=6,this.refreshWorld(),this.lightLighthouse(!!t.flags.lighthouse,!0),this.openGate(!!(t.quests.shards&&t.quests.shards.done),!0),this.calmSky=t.boss==="dead",this.engine.sky.uniforms.uCalm.value=this.calmSky?1:0,this.resetBoss(t.boss==="dead"),this.player.char.root.position.copy(e.pos),this.ui.stats(t)}buildPlayer(){let t=_h("player");this.scene.add(t.root);let e=qe(0,0,0,9095423,1.7,7.5,0,6);e.dynamic=!0;let n=new Et(new Xn(.09),new be({color:new yt(4,1.6,.3)}));n.position.set(.18,0,.1),t.hips.o.add(n),n.visible=!1,this.player={char:t,pos:Ce(),vel:Ce(),yaw:Math.PI,grounded:!0,onTop:!1,safe:Ce(),inv:0,stepT:0,cd:0,cd2:0,hurtT:0,lastHit:99,staffLight:e,ember:n,speed:0,inWater:!1,roll:null,rollCd:0},this.cam={yaw:0,pitch:.3,dist:6,cur:6,shake:0,pos:Ce(),look:Ce(),idle:0}}waterLevel(t,e){return t>ee.w0-4&&t<ee.e0+4&&Math.abs(e-Re(t))<9?Pn(t):t>vn(e)-30?0:null}groundAt(t,e,n=1e9){if(n<-60)return ke.y;let i=$t(t,e),r=ih(t,e,n);r&&r.y>i&&(i=r.y);let a=this.waterLevel(t,e);return a!==null&&i<a-1&&(i=a-1),i}updatePlayer(t,e){let n=this.player,i=this.S,r=n.char,a=this.mode==="play"&&!this.cutscene,o=a?e.mx:0,l=a?e.my:0,c=this.cam.yaw,h=-Math.sin(c),u=-Math.cos(c),d=Math.cos(c),f=-Math.sin(c),p=h*-l+d*o,x=u*-l+f*o,m=Math.min(1,Math.hypot(p,x)),g=e.run&&m>.3,v=m>.06?(g?7.6:4.4)*Math.max(.35,m):0;n.inWater&&(v*=.55),n.onTop&&(v=Math.min(v,2.6));let b=0,M=0;if(n.rollCd-=t,a&&e.actions.has("dodge")&&!n.roll&&n.rollCd<=0&&n.grounded&&!n.onTop&&!n.inWater){let B=Math.sin(n.yaw),z=Math.cos(n.yaw);if(m>.2){let X=Math.hypot(p,x);B=p/X,z=x/X}n.roll={t:0,dur:.38,dx:B,dz:z},n.yaw=Math.atan2(B,z),n.inv=Math.max(n.inv,.42),n.rollCd=.7,this.audio.play("dash");let H=this.engine;H.sparks.burst(n.pos.x,n.pos.y+1,n.pos.z,26,2.2,.6,.28,.5,.75,1,{up:.5}),H.smoke.burst(n.pos.x,n.pos.y+.6,n.pos.z,8,1.2,.8,.8,.08,.06,.16,{up:.5,grow:1.4,alpha:.6})}if(n.roll){let B=n.roll;B.t+=t;let z=Math.min(1,B.t/B.dur),H=13*(1-z*z*.5);n.vel.x=B.dx*H,n.vel.z=B.dz*H,r.roll=z,n.blink=z>.14&&z<.78;for(let X=0;X<3;X++)this.engine.sparks.emit(n.pos.x+(Math.random()-.5)*.5,n.pos.y+.4+Math.random()*1.2,n.pos.z+(Math.random()-.5)*.5,-B.dx*1.5,.3,-B.dz*1.5,.45,.24,.45,.7,1,{drag:2});B.t>=B.dur&&(n.roll=null,r.roll=null,n.blink=!1,this.engine.sparks.burst(n.pos.x,n.pos.y+1,n.pos.z,16,1.6,.5,.24,.5,.75,1,{up:.4}))}else{if(m>.06){let z=Math.hypot(p,x);b=p/z*v,M=x/z*v,n.yaw=ia(n.yaw,Math.atan2(p,x),12,t)}this.fp&&this.mode!=="title"&&(n.yaw=Wi(this.cam.yaw+Math.PI));let B=n.grounded?12:2.5;n.vel.x=Ge(n.vel.x,b,B,t),n.vel.z=Ge(n.vel.z,M,B,t)}let E=n.pos.x,S=n.pos.z,y=E+n.vel.x*t,_=S+n.vel.z*t;if(!n.onTop){let B=this.groundAt(E,S,n.pos.y+1),z=(H,X)=>{let G=this.groundAt(H,X,n.pos.y+1),Y=Math.hypot(H-E,X-S)+1e-4;return G-B>Math.max(.5,Y*1.25)&&G>n.pos.y+.45};z(y,_)&&(z(y,S)?z(E,_)?(y=E,_=S):y=E:_=S)}if(n.pos.x=y,n.pos.z=_,n.onTop||Io(n.pos,.38,n.pos.y+.6),n.inCave){let B=n.pos.x-ke.x,z=n.pos.z-ke.z,H=Math.hypot(B,z)||1,X=ke.R-1.3;H>X&&(n.pos.x=ke.x+B/H*X,n.pos.z=ke.z+z/H*X)}n.pos.x=fe(n.pos.x,-247,247),n.pos.z=fe(n.pos.z,-247,247);let R=vn(n.pos.z)+6,w=this.world.details&&this.world.details.userData.pier;if(n.pos.x>R&&(w&&Math.abs(n.pos.z-w.z)<w.hz+.6&&n.pos.y>w.y-.8?(n.pos.x=Math.min(n.pos.x,w.x1-.45),n.pos.z=fe(n.pos.z,w.z-w.hz+.35,w.z+w.hz-.35)):n.pos.x=R),n.onTop){let B=this.A.lhTop,z=Math.hypot(n.pos.x-B.x,n.pos.z-B.z)||.001,H=fe(z,2.75,3.25);n.pos.x=B.x+(n.pos.x-B.x)/z*H,n.pos.z=B.z+(n.pos.z-B.z)/z*H}a&&e.actions.has("jump")&&n.grounded&&!n.onTop&&(n.vel.y=n.inWater?5:8.4,n.grounded=!1,this.audio.play("jump")),n.vel.y-=24*t,n.pos.y+=n.vel.y*t;let A=n.onTop?this.A.lhTop.y-1.8:this.groundAt(n.pos.x,n.pos.z,n.pos.y+.3);n.pos.y<=A?(!n.grounded&&n.vel.y<-14&&(this.audio.play("land"),this.cam.shake=Math.max(this.cam.shake,.25)),n.pos.y=A,n.vel.y=0,n.grounded=!0):n.grounded&&n.vel.y<=0&&n.pos.y-A<.55?(n.pos.y=A,n.vel.y=0):n.grounded=!1;let D=$t(n.pos.x,n.pos.z),F=this.waterLevel(n.pos.x,n.pos.z);if(n.inWater=!n.onTop&&!n.inCave&&F!==null&&D<F-.25&&n.pos.y<F,n.grounded&&!n.inWater&&!n.onTop&&!n.inCave){let B=$t(n.pos.x+.5,n.pos.z)-$t(n.pos.x-.5,n.pos.z);Math.abs(B)<.6&&n.safe.copy(n.pos)}n.pos.y<-12&&!n.inCave&&this.fallen();let P=Math.hypot(n.vel.x,n.vel.z);if(n.speed=P,r.root.position.copy(n.pos),n.inWater&&(r.root.position.y=Math.max(n.pos.y,(F??0)-.85)),r.root.rotation.y=n.yaw,r.update(t,P/4.4,n.grounded),n.grounded&&P>1&&(n.stepT-=t*P/4.4,n.stepT<=0)){n.stepT=g?.3:.38;let B=!!ih(n.pos.x,n.pos.z,n.pos.y)||ra(n.pos.x,n.pos.z)>.4;this.audio.play("step",{stone:B,vol:.7}),n.inWater&&this.engine.smoke.burst(n.pos.x,(F??0)+.1,n.pos.z,4,1.2,.6,.5,.5,.7,1,{up:1.5,alpha:.7,grav:3})}r.staffTip.getWorldPosition(Ne),Object.assign(n.staffLight,{x:Ne.x,y:Ne.y,z:Ne.z}),n.ember.visible=!!(i.flags.ember&&!(i.quests.main3&&i.quests.main3.done)),n.lastHit+=t,i.mp=Math.min(i.maxMp,i.mp+t*5),n.lastHit>6&&(i.hp=Math.min(i.maxHp,i.hp+t*(this.bossActive?1:2.5))),n.cd-=t,n.cd2-=t,n.cd3=(n.cd3||0)-t,n.inv-=t}async fallen(){if(this._falling)return;this._falling=!0;let t=this.player;this.damagePlayer(15,!0),await this.ui.fade(!0),t.pos.copy(t.safe),t.vel.set(0,0,0),this.S.hp>0&&this.ui.toast("Vous avez chut\xE9\u2026 et \xEAtes revenu sur la terre ferme."),this.ui.fade(!1),this._falling=!1}updateCamera(t,e){let n=this.cam,i=this.player,r=this.camera;if(this.mode==="play"||this.mode==="dialog"||this.mode==="photo"){let f=this.mode==="photo";n.yaw-=e.look.dx*.0042,n.pitch=fe(n.pitch+e.look.dy*.0032,f?-.3:-.35,f?1.45:1.25),n.dist=fe(n.dist+e.zoom*(f?1.2:.6),2.6,f?30:11);let p=Math.hypot(i.vel.x,i.vel.z)>1.5;e.look.dx||e.look.dy?n.idle=0:n.idle+=t,p&&n.idle>1.6&&this.touch&&(n.yaw=ia(n.yaw,i.yaw+Math.PI,.8,t))}if(this.mode==="play"&&(!this.fp&&e.zoom<0&&n.dist<=2.61?(this._zin=(this._zin||0)-e.zoom,this._zin>2.5&&(this._zin=0,this.setFP(!0))):e.zoom>=0&&(this._zin=0),this.fp&&e.zoom>.6&&this.setFP(!1)),this.fp&&this.mode!=="title"&&this.mode!=="photo"){this.dialogCam&&(n.yaw=ia(n.yaw,this.dialogCam.yawFP,4,t),n.pitch=Ge(n.pitch,.06,4,t)),n.pitch=fe(n.pitch,-1.2,1.2);let f=i.grounded?Math.min(1,Math.hypot(i.vel.x,i.vel.z)/4.4):0,x=(i.inWater?Math.max(i.pos.y,(this.waterLevel(i.pos.x,i.pos.z)??0)-.85):i.pos.y)+1.58+Math.abs(Math.sin(i.char.phase))*.045*f;r.position.set(i.pos.x,x,i.pos.z),n.look.set(i.pos.x,x,i.pos.z);let m=Math.cos(n.pitch),g=Math.sin(n.pitch);if(r.lookAt(i.pos.x-Math.sin(n.yaw)*m,x-g,i.pos.z-Math.cos(n.yaw)*m),n.shake>0){n.shake=Math.max(0,n.shake-t*1.6);let v=n.shake*n.shake*.12;r.rotation.x+=(Math.random()-.5)*v,r.rotation.y+=(Math.random()-.5)*v}i.char.root.visible=!1;return}if(this.bossActive&&this.mode==="play"&&n.idle>1.2&&!this.fp){let f=this.colossus.root.position;n.yaw=ia(n.yaw,Math.atan2(i.pos.x-f.x,i.pos.z-f.z),1.3,t),n.pitch=Ge(n.pitch,.05,1.3,t)}if(this.dialogCam){let f=this.dialogCam;n.yaw=ia(n.yaw,f.yaw,3,t),n.pitch=Ge(n.pitch,.12,3,t),n.dist=Ge(n.dist,3.6,3,t)}let a=Ne.set(i.pos.x,(i.inWater?Math.max(i.pos.y,(this.waterLevel(i.pos.x,i.pos.z)??0)-.85):i.pos.y)+1.55+(this.bossActive?.6:0),i.pos.z);n.look.lerp(a,1-Math.exp(-14*t)),n.look.distanceTo(a)>6&&n.look.copy(a);let o=Math.cos(n.pitch),l=Math.sin(n.pitch),c=Ai.set(Math.sin(n.yaw)*o,l,Math.cos(n.yaw)*o),h=this.bossActive?Math.max(n.dist,8.5):n.dist;if(!i.onTop){let f=n.look.x+c.x*h,p=n.look.z+c.z*h,x=v0(n.look.x,n.look.z,f,p,n.look.y+c.y*h*.5);x<1&&(h=Math.max(1.2,h*x-.35));for(let m=1;m<=6;m++){let g=m/6,v=n.look.x+c.x*h*g,b=n.look.z+c.z*h*g,M=n.look.y+c.y*h*g;if(i.inCave?M>bh(v,b)-.7||Math.hypot(v-ke.x,b-ke.z)>ke.R-.6:$t(v,b)>M-.3){h=Math.max(1.2,h*(g-.17));break}}}if(!i.onTop)for(let f=0;f<7&&h>1.4&&x0(n.look.x+c.x*h,n.look.y+c.y*h,n.look.z+c.z*h);f++)h-=.6;n.cur=h<n.cur?Ge(n.cur,h,20,t):Ge(n.cur,h,3,t),i.char.root.visible=this.mode!=="title"&&n.cur>1.5&&!i.blink,r.position.copy(n.look).addScaledVector(c,n.cur);let u=(i.inCave?ke.y:$t(r.position.x,r.position.z))+.35;r.position.y<u&&!i.onTop&&(r.position.y=u),r.lookAt(n.look);let d=this.colossus;if(d&&(this.bossActive||d.state==="rising")&&!this.dialogCam){let f=d.head.getWorldPosition(Hs);r.getWorldDirection(Ai);let p=f.x-r.position.x,x=f.z-r.position.z,m=Math.hypot(Ai.x,Ai.z)*Math.hypot(p,x)||1;n.bossW=Ge(n.bossW||0,.15*fe((Ai.x*p+Ai.z*x)/m,0,1),3,t)}else n.bossW=Ge(n.bossW||0,0,3,t);if(n.bossW>.01&&r.lookAt(Ne.copy(n.look).lerp(d.head.getWorldPosition(Hs),n.bossW)),n.shake>0){n.shake=Math.max(0,n.shake-t*1.6);let f=n.shake*n.shake*.35;r.position.x+=(Math.random()-.5)*f,r.position.y+=(Math.random()-.5)*f,r.position.z+=(Math.random()-.5)*f}}updateTitleCam(t){let e=[[[0,6.2,46],[0,6.6,31],[0,12,-64]],[[0,16.2,-101],[0,16.8,-113],[0,26,-190]],[[47,0,68.5],[41,0,69.5],[6,2,76]],[[19,0,151],[24,0,156],[30,2,166]],[[178,0,25],[172,0,15],[168,26,-40]],[[-54,0,-82],[-61,0,-89],[-100,12,-146]]],n=8;this.titleT+=t,this.titleT>n&&(this.titleT-=n,this.shot=(this.shot+1)%e.length);let[i,r,a]=e[this.shot],o=this.titleT/n,l=o*o*(3-2*o),c=re(i[0],r[0],l),h=re(i[2],r[2],l),u=i[1]>0?i[1]:this.groundAt(i[0],i[2])+1.8,d=r[1]>0?r[1]:this.groundAt(r[0],r[2])+1.8,f=this.camera;f.position.set(c,Math.max(re(u,d,l),this.groundAt(c,h)+1.2),h),f.lookAt(a[0],a[1],a[2]);let p=Math.min(1,Math.min(this.titleT,n-this.titleT)/.8);this.engine.post.grade.uFade.value=1-p,this.player.pos.copy(f.position)}buildNPCs(){let t=this.A,e=[["lucien",t.lucien,-Math.PI/2,"lute"],["berthe",t.berthe,Math.PI/2,"feed"],["gaspard",t.gaspard,Math.PI/2,"hammer"],["margot",t.margot,0,"cane"],["zephyrin",t.zephyrin,0,"stir"],["ysolde",t.ysolde,-Math.PI/2,"lantern"],["aldric",t.aldric,Math.PI/4,"guard"],["tobias",t.tobias,0,"fish"],["sentinel",t.sentinel,0,"guard"]];this.npcs=[];for(let[i,r,a,o]of e){let l=_h(i);i==="tobias"&&(l.pose="sit");let c=a;i==="zephyrin"&&(c=Math.atan2(t.cauldron.x-r.x,t.cauldron.z-r.z)),i==="gaspard"&&(c=Math.atan2(t.anvil.x-r.x,t.anvil.z-r.z)),l.root.position.copy(r),i==="tobias"&&(l.root.position.y=this.groundAt(r.x,r.z)+.02),l.root.rotation.y=c,l.setAction(o),this.scene.add(l.root);let h={id:i,c:l,home:r.clone(),yaw0:c,act:o,pos:l.root.position,talking:!1};if(this.npcs.push(h),i==="ysolde"){let u=qe(0,0,0,16756832,3.5,8,.15,2);u.dynamic=!0,h.light=u}}[[[-2,30],[-2,-40],[2,-40],[2,30]],[[-50,-4],[50,-4]],[[12,-10],[26,-10],[26,-22],[12,-22]],[[-8,-60],[8,-60],[0,-72]]].forEach((i,r)=>{let a=_h("villager",r+1);this.scene.add(a.root);let o=i[0];a.root.position.set(o[0],4,o[1]),this.npcs.push({id:"villager",c:a,path:i,wp:1,pos:a.root.position,home:a.root.position.clone(),yaw0:0,act:"idle",wait:0,talking:!1})})}updateNPCs(t){let e=this.player;for(let n of this.npcs){let i=n.c,r=n.pos.distanceTo(e.pos);if(i.root.visible=r<110,r>110)continue;let a=0;if(n.path&&!n.talking){if(n.wait>0)n.wait-=t;else if(r>2.2){let[o,l]=n.path[n.wp],c=o-n.pos.x,h=l-n.pos.z,u=Math.hypot(c,h);u<.6?(n.wp=(n.wp+1)%n.path.length,n.wait=1+Math.random()*3):(n.pos.x+=c/u*1.3*t,n.pos.z+=h/u*1.3*t,Ti(i.root,Math.atan2(c,h),t,5),a=.32),n.pos.y=this.groundAt(n.pos.x,n.pos.z)}}if(n.path&&this.S&&this.S.boss==="dead"&&!n.talking&&r<45&&i.action==="idle"&&Math.random()<t*.12&&i.setAction("cheer"),n.path&&(r<5&&!n.waved&&!n.talking&&(n.waved=!0,i.setAction("wave"),n.waveT=1.8),r>14&&(n.waved=!1),n.waveT>0&&(n.waveT-=t,Ti(i.root,Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z),t,5),n.waveT<=0&&i.action==="wave"&&i.setAction("idle"))),n.id==="lucien"&&i.action==="lute"&&r<16&&this.mode!=="loading"&&(n.luteT=(n.luteT||0)-t,n.luteT<=0&&(n.luteT=Math.random()<.15?1.1:.2+Math.random()*.35,this.audio.lute(Math.pow(1-r/16,1.5)*.9))),n.id==="gaspard"&&i.action==="hammer"&&r<40){let o=Math.abs(Math.sin(i.t*2.6));if(o>.97&&!n.struck){n.struck=!0;let l=this.A.anvil;this.engine.sparks.burst(l.x,l.y+.05,l.z,12,3.2,.5,.12,1,.65,.25,{up:1.5,grav:7}),r<22&&this.audio.play("anvil",{vol:Math.pow(1-r/22,1.4)})}else o<.9&&(n.struck=!1)}if(n.id==="zephyrin"&&(i.tasting&&!n.tasted?(n.tasted=!0,r<11&&this.mode==="play"&&(!this.bub||this.bub.n!==n)&&this.say(n,O0(),3)):i.tasting||(n.tasted=!1)),n.talking)Ti(i.root,Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z),t,6),i.lookTarget=0;else if(!n.path)if(Ti(i.root,n.yaw0,t,2),r<7){let o=Wi(Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-i.root.rotation.y);i.lookTarget=fe(o,-1.1,1.1)}else i.lookTarget=0;i.update(t,a,!0),n.light&&(i.elbowL.o.getWorldPosition(Ne),Object.assign(n.light,{x:Ne.x,y:Ne.y-.45,z:Ne.z}))}}say(t,e,n=3.6){this.bub={n:t,t:n},this.bubbleEl.textContent=e,this.bubbleEl.classList.remove("hide"),t.bubCd=this.engine.time+24+Math.random()*12}updateBubbles(t){let e=this.player.pos,n=this.bubbleEl;if(this.bub){let a=this.bub.n;if(this.bub.t-=t,this.bub.t<=0||this.mode!=="play"||a.talking||a.pos.distanceTo(e)>14){this.bub=null,n.classList.add("hide");return}let o=this.screen(Ne.set(a.pos.x,a.pos.y+2.1*a.c.body.scale.y,a.pos.z));o?(n.style.left=o.x+"px",n.style.top=o.y+"px",n.style.visibility="visible"):n.style.visibility="hidden";return}if(this.mode!=="play"||(this._bubT=(this._bubT||0)-t,this._bubT>0))return;this._bubT=.6;let i=null,r=7;for(let a of this.npcs){if(a.talking||(a.bubCd||0)>this.engine.time)continue;let o=a.pos.distanceTo(e);o<r&&o>1.5&&(r=o,i=a)}i&&this.say(i,F0(i.id,this.S))}talk(t){if(this.ui.inDialog)return;this.mode="dialog",this.input.releaseLock(),t.talking=!0,t.c.setAction(t.id==="lucien"?"lute":"talk");let e=this.player;e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),this.dialogCam={yaw:Wi(e.yaw+Math.PI+.55),yawFP:Wi(e.yaw+Math.PI)};let n=U0(t.id,this.S,this);this.ui.dialog(_d[t.id]||"Villageois",n,{onAct:i=>this.dialogAct(i,t),onBlip:()=>this.audio.play("talk"),onEnd:()=>{t.talking=!1,t.c.setAction(t.act),this.dialogCam=null,this.mode==="dialog"&&(this.mode="play"),this.pendingShop&&(this.pendingShop=!1,this.openPanel("shop")),this.save()}})}dialogAct(t,e){let n=this.S,i=n.quests,r=o=>{i[o]||(i[o]={step:0,done:!1},this.ui.toast(`Nouvelle qu\xEAte : <b>${ks[o].title}</b>`,5),this.audio.play("quest"))},a=o=>{i[o]&&!i[o].done&&(i[o].done=!0,this.ui.banner("Qu\xEAte accomplie",ks[o].title),this.audio.play("quest"))};switch(t){case"startMain1":r("main1");break;case"startMain2":i.main1||(i.main1={step:0,done:!1}),a("main1"),r("main2"),this.updateMain2();break;case"brew":this.brewFX();break;case"finishMain2":a("main2"),n.spells.astral=!0,this.gainXP(60),this.ui.toast("Sort appris : <b>Feu Astral</b> (clic droit, G ou bouton flamme)",7),r("main3");break;case"main3Step1":i.main3&&i.main3.step===0&&(i.main3.step=1,this.audio.play("quest"));break;case"main4Step1":i.main4&&i.main4.step===0&&(i.main4.step=1,this.audio.play("quest"),this.ui.toast("Entrez dans l\u2019ar\xE8ne au pied de la colline du Colosse.",6));break;case"startHens":r("hens");break;case"finishHens":a("hens"),this.addGold(40),n.potions+=2,this.gainXP(40),this.ui.toast("+2 <b>Potions de soin</b>");break;case"startCat":r("cat");break;case"finishCat":a("cat"),n.elixir=!0,this.recalc(),n.hp=n.maxHp,this.gainXP(40),this.ui.toast("<b>\xC9lixir de Vitalit\xE9</b> : vie maximum +20");break;case"startShades":r("shades"),n.flags.shadeKills=0;break;case"finishShades":a("shades"),n.amulet=!0,this.gainXP(60),this.addGold(30),this.ui.toast("<b>Amulette d\u2019Astrelune</b> : sorts +20 %");break;case"startShards":r("shards"),n.shards>=10&&(i.shards.step=1);break;case"finishShards":a("shards"),this.openGate(!0,!1),this.gainXP(80);break;case"askTobias":n.flags.askedTobias=!0,i.main2&&i.main2.step===0&&(n.flags.mushrooms||0)>=3&&(i.main2.step=1);break;case"shop":this.pendingShop=!0;break;default:break}this.refreshWorld(),this.ui.stats(n)}refreshWorld(){for(let t of this.items)t.refresh();for(let t of this.hens)t.refresh();this.cat.refresh()}updateMain2(){let t=this.S,e=t.quests.main2;if(!e||e.done)return;let n=t.flags.mushrooms||0;e.step=n>=3&&t.flags.scale?2:n>=3?1:0}buildItems(){let t=this.A,e=this.engine.M,n=this.engine.T;this.items=[];let i=c=>new Ni({map:n.glow,color:c,blending:Ke,depthWrite:!1,transparent:!0}),r=c=>(this.items.push(c),c),a=ah();for(let[c,h,u]of[["mushBlue",4885759,"mush_blue"],["mushPink",16732080,"mush_pink"],["mushGreen",4063130,"mush_green"]]){let d=new se;d.add(new Et(a.stem,e.mushStem),new Et(a.cap,e[u]));let f=new yi(i(h));f.scale.setScalar(3.2),f.position.y=1.2,d.add(f),d.scale.setScalar(1.6);let p=t[c];d.position.copy(p),this.scene.add(d);let x=qe(p.x,p.y+1.5,p.z,h,4,9,.2,2.5);r({id:c,obj:d,pos:p,r:2.4,light:x,label:"Cueillir le champignon luminescent",visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.picked[c],use:()=>{this.S.picked[c]=!0,this.S.flags.mushrooms=(this.S.flags.mushrooms||0)+1,this.pickupFX(p,h),this.ui.toast(`Champignon cueilli (${this.S.flags.mushrooms}/3)`),this.updateMain2()}})}{let c=new se,h=new Et(new nn(.32,20),new $e({color:2109520,emissive:11066623,emissiveIntensity:2.6,metalness:1,roughness:.15,side:Oe}));h.rotation.x=-1.2,c.add(h);let u=new yi(i(10475775));u.scale.setScalar(2.2),c.add(u);let d=t.scale.clone();d.y=Math.max(d.y,Pn(d.x)-.25)+.25,c.position.copy(d),this.scene.add(c);let f=qe(d.x,d.y+.6,d.z,10475775,3,7,.1,2);r({id:"scale",obj:c,pos:d,r:2.4,light:f,label:"Ramasser l\u2019\xC9caille de Lune",spin:h,visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.flags.scale,use:()=>{this.S.flags.scale=!0,this.pickupFX(d,10475775),this.ui.toast("<b>\xC9caille de Lune</b> trouv\xE9e !"),this.updateMain2()}})}{let c=new se,h=new Et(new Xn(.28),new be({color:new yt(4,1.4,.25)}));h.scale.y=1.5,c.add(h);let u=new yi(i(16747066));u.scale.setScalar(2.6),c.add(u);let d=t.altar.clone();d.y+=.1,c.position.copy(d),this.scene.add(c),r({id:"ember",obj:c,pos:d,r:2.8,label:"Prendre la Braise \xC9ternelle",spin:h,visible:()=>!this.S.flags.ember,use:()=>{let f=this.S.quests.main3;if(!f||f.step<1)return this.ui.toast("Une braise qui ne s\u2019\xE9teint jamais\u2026 Mieux vaut ne pas y toucher sans raison."),!1;this.S.flags.ember=!0,f.step=2,this.pickupFX(d,16747066),this.audio.play("quest"),this.ui.toast("<b>Braise \xC9ternelle</b> obtenue ! Portez-la au sommet du phare.",6),this.S.flags.guardian||this.spawnGuardian()}})}t.shards.forEach((c,h)=>{let u=new se,d=new Et(new Xn(.32),new be({color:new yt(1.6,2.4,4.2)}));d.scale.y=1.4,u.add(d);let f=new yi(i(10474239));f.scale.setScalar(2.4),u.add(f);let p=c.clone();p.y+=1.1,u.position.copy(p),this.scene.add(u),r({id:"shard"+h,obj:u,pos:p,r:1.7,auto:!0,spin:d,shard:!0,visible:()=>!this.S.picked["shard"+h],use:()=>{this.S.picked["shard"+h]=!0,this.S.shards++,this.pickupFX(p,10474239),this.audio.play("crystal"),this.ui.toast(`\xC9clat d\u2019\xC9toile (${this.S.shards}/10)`);let x=this.S.quests.shards;x&&!x.done&&this.S.shards>=10&&(x.step=1,this.ui.toast("Les 10 \xE9clats sont r\xE9unis ! Retournez voir la Sentinelle.",6))}})}),[[t.cave.x-7,t.cave.z+5.8,45,1,0],[-131,4,35,0,1],[-118,186,50,1,1],[188,36,30,1,0],[-31,-99,35,0,1],[ee.w0+8,Re(ee.w0+8)-8,40,1,0],[55,200,30,1,0],[0,-163,120,2,2],...this.cave.chestSpots.map(([c,h])=>[c,h,70,1,2,ke.y])].forEach(([c,h,u,d,f,p],x)=>{let m=p??(x===7?14:this.groundAt(c,h)),g=new se,v=new Et(new Le(1,.55,.66).translate(0,.275,0),e.wood),b=new se;b.position.set(0,.55,-.33),b.add(new Et(new Le(1.02,.24,.68).translate(0,.12,.34),e.wood));for(let S of[-.36,.36])v.add(new Et(new Le(.08,.57,.68).translate(S,.275,0),e.gold)),b.add(new Et(new Le(.08,.26,.7).translate(S,.12,.34),e.gold));g.add(v,b);let M=Ce(c,m,h);g.position.copy(M),g.rotation.y=Math.atan2(-c,-h)+(x===7?Math.PI:0),x===7&&(g.rotation.y=0),p!==void 0&&(g.rotation.y=Math.atan2(ke.x-c,ke.z-h)),this.scene.add(g),_e(c,h,.55,{ymax:m+.9,cave:m<-60});let E=x===7;r({id:"chest"+x,obj:g,pos:M,r:2.2,lid:b,label:E?"Ouvrir le coffre royal":"Ouvrir le coffre",chest:!0,visible:()=>E?!!(this.S.quests.shards&&this.S.quests.shards.done):!0,opened:()=>!!this.S.picked["chest"+x],use:()=>{this.S.picked["chest"+x]=!0,this.audio.play("open"),this.addGold(u),this.S.potions+=d,this.S.ethers+=f,this.engine.sparks.burst(c,m+.8,h,30,4,1.2,.25,1,.8,.3,{up:3,grav:6});let S=`Coffre : <b>${u} pi\xE8ces d\u2019or</b>`;d&&(S+=` + ${d} potion${d>1?"s":""}`),f&&(S+=` + ${f} \xE9ther${f>1?"s":""}`),E&&(this.S.crown=!0,this.recalc(),this.S.hp=this.S.maxHp,S+=" + <b>Couronne d\u2019Astrelune</b> !",this.ui.banner("Couronne d\u2019Astrelune","Vie +40 \xB7 sorts +25 %")),this.ui.toast(S,5)}})});{let c=t.cave,h=this.cave;r({id:"caveIn",pos:Ce(c.x-.5,c.y,c.z),r:4.6,keep:!0,label:"Entrer dans la grotte",visible:()=>!this.player.inCave,use:()=>(this.enterCave(!0),!1)}),r({id:"caveOut",pos:h.exit.clone(),r:3.4,keep:!0,label:"Sortir de la grotte",visible:()=>!!this.player.inCave,use:()=>(this.enterCave(!1),!1)}),r({id:"grimoire",pos:h.altar.clone().setY(ke.y+1.2),r:3.2,keep:!0,label:()=>this.S.spells.nova?"Relire le Grimoire des \xC9chos":"Lire le Grimoire des \xC9chos",visible:()=>!!this.player.inCave,use:()=>(this.readGrimoire(),!1)})}r({id:"lhDoor",pos:t.lhDoor,r:2.6,label:"Monter au sommet du phare",visible:()=>!0,keep:!0,use:()=>(this.climbLighthouse(!0),!1)}),r({id:"lhLamp",pos:t.lhTop,r:4.2,keep:!0,top:!0,label:()=>this.S.flags.ember&&!this.S.flags.lighthouse?"Rallumer la Flamme du Phare":"Redescendre l\u2019escalier",visible:()=>this.player.onTop,use:()=>(this.S.flags.ember&&!this.S.flags.lighthouse?this.relightLighthouse():this.climbLighthouse(!1),!1)});for(let c of this.items)c.refresh=()=>{let h=c.visible();c.obj&&(c.obj.visible=h&&!(!c.chest&&this.S.picked[c.id]&&!c.keep)),c.light&&(c.light.on=c.obj?c.obj.visible:!1),c.chest&&c.lid&&(c.lid.rotation.x=c.opened()?-1.9:0)};this.hens=[],[[17,-13],[-1.5,-30],[2.5,20],[-6,-62],[-40,-4]].forEach(([c,h],u)=>{let d=new mh([15920352,12088378,15920352,5917242,14200944][u]);this.scene.add(d.root);let f={c:d,i:u,home:Ce(c,0,h),pos:d.root.position,dir:Math.random()*6,t:0,flee:0,caught:!1,yard:!0};f.refresh=()=>{let p=this.S,x=p.quests.hens;if(f.caught=!!p.picked["hen"+u],f.yard=!x||x.done||f.caught,f.yard){let m=t.yard;f.pos.set(m.x-2+u%3*1.4,m.y,m.z-1+Math.floor(u/3)*1.5)}else f.pos.set(c,this.groundAt(c,h),h);d.root.visible=!0},this.hens.push(f)});{let c=new gh;this.scene.add(c.root);let h=t.cat,u={c,pos:c.root.position};u.refresh=()=>{let d=this.S.quests.cat;d&&(d.step>=1||d.done)?(u.pos.set(-19.2,4,-9),c.root.rotation.y=.4,u.home=!0):(u.pos.copy(h),u.pos.y=this.groundAt(h.x,h.z)+.6,c.root.rotation.y=-2.2,u.home=!1)},this.cat=u,this.items.push({id:"cat",pos:h,r:2.4,keep:!0,label:"Caresser le chat gris",visible:()=>!this.cat.home,refresh:()=>{},use:()=>{let d=this.S.quests.cat;return this.audio.play("meow"),d&&d.step===0?(d.step=1,this.ui.toast("Moustache ronronne\u2026 puis file vers Brumeval ! Retournez voir Margot.",6),this.audio.play("quest"),this.cat.refresh()):this.ui.toast("Un chat gris aux grands yeux verts. Il a l\u2019air de bouder la mer."),!1}})}}updateItems(t){let e=this.player,n=this.engine.time;for(let i of this.items)if(i.obj&&i.obj.visible){if(i.spin&&(i.spin.rotation.y+=t*1.4),(i.shard||i.id==="ember")&&(i.obj.position.y=i.pos.y+Math.sin(n*2+i.pos.x)*.15),i.id.startsWith("mush")){let r=1.6*(1+Math.sin(n*3)*.06);i.obj.scale.setScalar(r)}(i.shard||i.id==="scale")&&Math.random()<t*6&&i.pos.distanceTo(e.pos)<40&&this.engine.sparks.emit(i.pos.x+(Math.random()-.5),i.pos.y+(Math.random()-.3),i.pos.z+(Math.random()-.5),0,.8,0,1.2,.12,.6,.85,1),i.auto&&this.mode==="play"&&Math.hypot(i.pos.x-e.pos.x,i.pos.z-e.pos.z)<i.r&&Math.abs(i.pos.y-1.1-e.pos.y)<2.2&&(i.use(),i.refresh())}for(let i of this.hens){let r=i.pos.distanceTo(e.pos),a=0;if(!i.caught&&!i.yard&&i.c.root.visible){let o=Math.hypot(e.vel.x,e.vel.z)>5.5;r<5&&o&&(i.flee=1.4),i.t-=t,i.flee>0?(i.flee-=t,i.dir=Math.atan2(i.pos.x-e.pos.x,i.pos.z-e.pos.z),a=4.5):i.t<=0?(i.t=1+Math.random()*3,i.dir+=(Math.random()-.5)*2.5,i.walk=Math.random()<.5):i.walk&&(a=.8);let l=i.home.x-i.pos.x,c=i.home.z-i.pos.z;Math.hypot(l,c)>9&&i.flee<=0&&(i.dir=Math.atan2(l,c)),i.pos.x+=Math.sin(i.dir)*a*t,i.pos.z+=Math.cos(i.dir)*a*t,Io(i.pos,.25,i.pos.y+.3),i.pos.y=this.groundAt(i.pos.x,i.pos.z),Ti(i.c.root,i.dir,t,8),i.flee>1.2&&Math.random()<.1&&this.audio.play("cluck",{vol:.6})}else i.yard&&(i.t-=t,i.t<=0&&(i.t=2+Math.random()*4,i.c.root.rotation.y=Math.random()*6.28));r<90&&i.c.update(t,a)}this.cat.c.update(t)}pickupFX(t,e){let n=new yt(e);this.engine.sparks.burst(t.x,t.y+.5,t.z,40,4,1.4,.3,n.r,n.g,n.b,{up:2.5,grav:2}),this.audio.play("pickup"),this.gainXP(10)}brewFX(){let t=this.A.cauldron;this.engine.sparks.burst(t.x,t.y+.3,t.z,80,5,2,.4,.3,1,.5,{up:4,grav:2}),this.engine.smoke.burst(t.x,t.y+.5,t.z,30,2,4,1.5,.3,.9,.5,{up:2,grow:2,alpha:.7}),this.audio.play("brew"),this.engine.post.grade.uFlash.value=.25}findInteraction(){let t=this.player,e=r=>Math.hypot(r.x-t.pos.x,r.z-t.pos.z),n=null,i=1e9;for(let r of this.npcs){let a=e(r.pos);a<3.2&&a<i&&Math.abs(r.pos.y-t.pos.y)<2.5&&(n={kind:"npc",n:r,label:`Parler \xE0 ${(_d[r.id]||"Villageois").split(",")[0]}`},i=a)}for(let r of this.items){if(r.auto||(r.top?!t.onTop:t.onTop)||!(r.obj?r.obj.visible:r.visible())||r.chest&&r.opened())continue;let o=e(r.pos);o<r.r&&o<i+.5&&Math.abs(r.pos.y-t.pos.y)<3.2&&(n={kind:"item",it:r,label:typeof r.label=="function"?r.label():r.label},i=o)}for(let r of this.hens){if(r.caught||r.yard||!r.c.root.visible)continue;let a=e(r.pos);a<1.9&&a<i&&(n={kind:"hen",h:r,label:"Attraper la poule"},i=a)}return n}interact(t){if(t){if(t.kind==="npc")this.talk(t.n);else if(t.kind==="item")t.it.use()!==!1&&t.it.refresh(),this.ui.stats(this.S),this.save();else if(t.kind==="hen"){let e=this.S;e.picked["hen"+t.h.i]=!0,e.flags.hens=(e.flags.hens||0)+1,this.audio.play("cluck"),this.pickupFX(t.h.pos,16769184),this.ui.toast(`Poule attrap\xE9e (${e.flags.hens}/5)`),e.flags.hens>=5&&e.quests.hens&&(e.quests.hens.step=1,this.ui.toast("Toutes les poules sont rattrap\xE9es ! Retournez voir Berthe.",6)),t.h.refresh(),this.save()}}}async enterCave(t){if(this._caveBusy)return;this._caveBusy=!0,await this.ui.fade(!0);let e=this.player,n=this.cave;if(this.setCave(t),t)e.pos.copy(n.entry),e.yaw=Math.PI/2,this.cam.yaw=-Math.PI/2,this.audio.play("drip");else{let i=this.A.cave;e.pos.set(i.x-4.5,0,i.z),e.pos.y=this.groundAt(e.pos.x,e.pos.z,60),e.yaw=-Math.PI/2,this.cam.yaw=Math.PI/2}e.vel.set(0,0,0),e.safe.copy(e.pos),this.cam.pitch=.22,this.cam.look.set(e.pos.x,e.pos.y+1.55,e.pos.z),this.cam.cur=this.cam.dist,this._regT=0,this.region=null,this.ui.fade(!1),this._caveBusy=!1,this.save()}setCave(t){let e=this.engine,n=this.player;n.inCave=t,this.cave.group.visible=t;for(let r of this.cave.lights)r.on=t;for(let r of[e.terrain,this.world.root,e.water.group,e.sky.mesh,e.roads])r&&(r.visible=!t);this._lightBase||(this._lightBase={moon:e.moon.intensity,hemi:e.hemi.intensity,env:e.scene.environmentIntensity,fog:e.scene.fog.density});let i=this._lightBase;e.moon.intensity=t?i.moon*.12:i.moon,e.hemi.intensity=t?i.hemi*.8:i.hemi,e.scene.environmentIntensity=t?.35:i.env,e.scene.fog.density=t?.01:i.fog,e._sorted=null}readGrimoire(){let t=this.S;if(t.spells.nova){this.ui.toast("\xAB Quand la lune se tait, sa lumi\xE8re \xE9clate. \xBB \u2014 Grimoire des \xC9chos",5);return}this.mode="dialog",this.input.releaseLock(),this.ui.dialog("Grimoire des \xC9chos",[{t:"\xAB Ici dormait la lumi\xE8re que la lune n\u2019osait plus porter. \xBB"},{t:"\xAB Que celui qui lit ces lignes la lib\xE8re : qu\u2019elle jaillisse autour de lui, et que les Ombres reculent. \xBB"},{t:"Une onde d\u2019argent vous traverse\u2026 Vous avez appris la Nova Lunaire !",act:"nova"}],{onAct:()=>{t.spells.nova=!0;let e=this.cave.book.position;this.engine.sparks.burst(e.x,e.y,e.z,90,4,1.6,.4,.6,.85,1,{up:1}),this.audio.play("levelup"),this.engine.post.grade.uFlash.value=.35,this.gainXP(80),this.ui.stats(t)},onBlip:()=>this.audio.play("talk"),onEnd:()=>{this.mode==="dialog"&&(this.mode="play"),this.ui.banner("Nova Lunaire","Une onde de lune qui repousse les ennemis"),this.tip("nova",{touch:"Touchez le nouveau bouton \xE9toile pour lancer la Nova Lunaire autour de vous.",kbm:"Appuyez sur V pour lancer la Nova Lunaire autour de vous.",pad:"Bouton LB : Nova Lunaire autour de vous."}),this.save()}})}async climbLighthouse(t){await this.ui.fade(!0);let e=this.player,n=this.A.lhTop,i=this.A.lhDoor;if(t){e.onTop=!0;let r=Math.atan2(1,.2);e.pos.set(n.x+Math.sin(r)*3.1,n.y-1.8,n.z+Math.cos(r)*3.1),e.yaw=r,this.cam.yaw=Wi(r+Math.PI)+.4,this.cam.pitch=.2}else e.onTop=!1,e.pos.set(i.x,this.groundAt(i.x,i.z),i.z);e.vel.set(0,0,0),this.ui.fade(!1)}buildLighthouseFX(){let t=this.A.lhTop,e=new se;e.position.set(t.x,t.y+.2,t.z),this.scene.add(e);let n=new Et(new Ze(.45,16,12),new be({color:new yt(2.6,1.7,.7)}));e.add(n);let i=new yi(new Ni({map:this.engine.T.glow,color:new yt(1.2,.75,.3),blending:Ke,depthWrite:!1,transparent:!0}));i.scale.setScalar(4.5),e.add(i);let r=new se;e.add(r);let a=new wn(5,70,20,14,!0);a.rotateZ(Math.PI/2),a.translate(35,0,0);let o=a.attributes.position,l=new Float32Array(o.count*3);for(let u=0;u<o.count;u++){let d=o.getX(u),f=fe((d-4)/10,0,1)*Math.max(0,1-d/70);l[u*3]=f,l[u*3+1]=f*.82,l[u*3+2]=f*.5}a.setAttribute("color",new he(l,3));let c=new be({vertexColors:!0,transparent:!0,opacity:.3,blending:Ke,depthWrite:!1,side:Oe,fog:!1});for(let u of[0,Math.PI]){let d=new Et(a,c);d.rotation.y=u,r.add(d)}let h=qe(t.x,t.y,t.z,16760944,12,40,.04,12);this.lh={g:e,beams:r,light:h}}lightLighthouse(t,e){this.lh||this.buildLighthouseFX(),this.lh.g.visible=t,this.lh.light.on=t}async relightLighthouse(){let t=this.S;t.flags.lighthouse=!0;let e=t.quests.main3;e&&(e.done=!0),this.lightLighthouse(!0),this.audio.play("bell"),this.engine.post.grade.uFlash.value=.6;let n=this.A.lhTop;this.engine.sparks.burst(n.x,n.y,n.z,120,8,2.5,.5,1,.7,.3,{up:2,grav:1}),this.ui.banner("La Flamme du Phare brille","La mer s\u2019illumine de nouveau"),this.gainXP(100),t.quests.main4||(t.quests.main4={step:0,done:!1},this.after(3.5,()=>{this.ui.toast(`Nouvelle qu\xEAte : <b>${ks.main4.title}</b>`,6),this.audio.play("quest")})),this.save()}openGate(t,e){let n=this.world.extras.gate;if(n){n.col.dead=t,n.target=t?6.4:0,e&&(n.port.position.y=n.y0+n.target,n.dark.visible=!t),t&&!e&&(this.ui.banner("La Citadelle s\u2019ouvre","Un coffre royal vous attend derri\xE8re la herse"),this.audio.play("bell"),this.cam.shake=.4);for(let i of this.items)i.id==="chest7"&&i.refresh()}}boltDamage(){let t=this.S;return 14*(1+.25*t.staffLvl)*(t.amulet?1.2:1)*(t.crown?1.25:1)*(1+(t.lvl-1)*.08)}fireDamage(){return this.boltDamage()*3.2}buildFX(){let t=this.engine.T;this.projs=[],this.projMats={bolt:new Ni({map:t.glow,color:new yt(1.6,2.4,4),blending:Ke,depthWrite:!1,transparent:!0}),fire:new Ni({map:t.glow,color:new yt(4,1.8,.5),blending:Ke,depthWrite:!1,transparent:!0}),orb:new Ni({map:t.glow,color:new yt(.8,3,1.6),blending:Ke,depthWrite:!1,transparent:!0})},this.rings=[];let e=new Cs(.84,1,48);e.rotateX(-Math.PI/2);let n=new nn(1,40);n.rotateX(-Math.PI/2);for(let o=0;o<8;o++){let l=new be({color:16734778,transparent:!0,opacity:.8,blending:Ke,depthWrite:!1,fog:!1}),c=new Et(e,l),h=new Et(n,l.clone());h.material.opacity=.25;let u=new se;u.add(c,h),u.visible=!1,this.scene.add(u),this.rings.push({g:u,ring:c,disc:h,t:0,dur:1,active:!1})}this.novaRing=new Et(new Cs(.82,1,64).rotateX(-Math.PI/2),new be({color:new yt(.35,.6,1.25),transparent:!0,blending:Ke,depthWrite:!1,fog:!1,side:Oe})),this.novaRing.visible=!1,this.novaT=0,this.scene.add(this.novaRing);let i=new pn(.12,.2,60,6,14,!0);i.translate(0,30,0);let r=i.attributes.position;for(let o=0;o<r.count;o++){let l=r.getY(o);l>.5&&l<59.5&&(r.setX(o,r.getX(o)+Math.sin(l*1.7)*.9),r.setZ(o,r.getZ(o)+Math.cos(l*2.3)*.9))}this.boltMeshes=[];for(let o=0;o<4;o++){let l=new Et(i,new be({color:new yt(.9,1.4,2.6),transparent:!0,blending:Ke,depthWrite:!1,fog:!1}));l.visible=!1,this.scene.add(l),this.boltMeshes.push({m:l,t:0})}this.bubbleEl=document.createElement("div"),this.bubbleEl.className="bubble hide",document.getElementById("hud").appendChild(this.bubbleEl),this.bub=null,this.hpBars=[];let a=document.getElementById("dmg");for(let o=0;o<6;o++){let l=document.createElement("div");l.style.cssText="position:absolute;width:56px;height:6px;margin-left:-28px;border-radius:3px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.3);display:none";let c=document.createElement("i");c.style.cssText="display:block;height:100%;background:#c86aff;border-radius:3px",l.appendChild(c),a.appendChild(l),this.hpBars.push({d:l,f:c})}}showRing(t,e,n,i,r,a){let o=this.rings.find(l=>!l.active)||this.rings[0];return o.active=!0,o.t=0,o.dur=r,o.r=i,o.g.position.set(t,e+.15,n),o.g.scale.setScalar(i),o.g.visible=!0,o.ring.material.color.set(a),o.disc.material.color.set(a),o}updateRings(t){if(this.novaT>0){this.novaT-=t;let e=1-Math.max(0,this.novaT)/.5;this.novaRing.scale.setScalar(.5+e*7.5),this.novaRing.material.opacity=Math.max(0,1-e),this.novaT<=0&&(this.novaRing.visible=!1)}for(let e of this.rings){if(!e.active)continue;e.t+=t;let n=Math.min(1,e.t/e.dur);e.disc.scale.setScalar(n),e.ring.material.opacity=.5+.4*Math.sin(e.t*18),e.t>=e.dur&&(e.active=!1,e.g.visible=!1)}for(let e of this.boltMeshes)e.m.visible&&(e.t-=t,e.m.material.opacity=Math.max(0,e.t/.3),e.t<=0&&(e.m.visible=!1))}targets(){let t=[];for(let e of this.enemies)e.alive&&e.active&&t.push({pos:e.aim,r:e.r,ent:e});if(this.bossActive)for(let e of this.colossus.crystals)e.alive&&(e.mesh.getWorldPosition(e.wp||(e.wp=Ce())),t.push({pos:e.wp,r:e===this.colossus.crystals[0]?2.2:1.8,crystal:e}));return t}pickTarget(){let t=this.player;this.camera.getWorldDirection(Hs),Hs.y=0,Hs.normalize();let n=Math.hypot(t.vel.x,t.vel.z)>1?Ce(Math.sin(t.yaw),0,Math.cos(t.yaw)):Hs.clone(),i=null,r=1e9;for(let a of this.targets()){Ne.subVectors(a.pos,t.pos);let o=Ne.length();Ne.y=0,Ne.normalize();let l=Ne.dot(n);if(o>(a.crystal?62:34)||l<.3&&!a.crystal&&o>12)continue;let c=o*(1.7-l)*(a.crystal?.85:1);c<r&&(r=c,i=a)}return{target:i,dir:n}}cast(t){let e=this.player,n=this.S;if(t==="fire"){if(!n.spells.astral){this.ui.toast("Vous ne connaissez pas encore le <b>Feu Astral</b>.");return}if(e.cd2>0)return;if(n.mp<18){this.ui.toast("Pas assez de magie.");return}n.mp-=18,e.cd2=1.1}else{if(e.cd>0)return;e.cd=.32}let{target:i,dir:r}=this.pickTarget();i&&(e.yaw=Math.atan2(i.pos.x-e.pos.x,i.pos.z-e.pos.z)),e.char.root.rotation.y=e.yaw,e.char.setAction(t==="fire"?"cast2":"cast"),this.vm&&(this.vm.kick=t==="fire"?1.3:.8),e.char.root.updateMatrixWorld(!0),e.char.staffTip.getWorldPosition(Ne);let a=Ne.clone(),o=i?i.pos.clone():a.clone().addScaledVector(Ce(Math.sin(e.yaw),0,Math.cos(e.yaw)),30);i||(o.y=a.y+this.camera.getWorldDirection(Ai).y*30);let l=o.clone().sub(a).normalize().multiplyScalar(t==="fire"?19:27),c=new yi(this.projMats[t==="fire"?"fire":"bolt"]);c.scale.setScalar(t==="fire"?1.5:.9),c.position.copy(a),this.scene.add(c);let h=qe(a.x,a.y,a.z,t==="fire"?16747066:8046847,t==="fire"?6:3.5,9,0,8);h.dynamic=!0,this.projs.push({kind:t,pos:a,vel:l,target:i,sp:c,light:h,life:2.2,dmg:t==="fire"?this.fireDamage():this.boltDamage(),friendly:!0}),this.audio.play(t==="fire"?"fire":"bolt")}novaDamage(){return this.fireDamage()*.9}castNova(){let t=this.player,e=this.S;if(!e.spells.nova||t.cd3>0)return;if(e.mp<30){this.ui.toast("Pas assez de magie.");return}e.mp-=30,t.cd3=7,t.char.setAction("cast2"),this.vm&&(this.vm.kick=1.5);let n=this.engine,i=t.pos.x,r=t.pos.y,a=t.pos.z;this.novaT=.5,this.novaRing.position.set(i,r+.25,a),this.novaRing.visible=!0,n.sparks.burst(i,r+.5,a,54,11,.6,.22,.35,.55,.9,{flat:!0}),n.sparks.burst(i,r+1,a,18,2.5,.9,.25,.6,.7,.9,{up:1.6}),this.cam.shake=Math.max(this.cam.shake,.45),n.post.grade.uFlash.value=Math.max(n.post.grade.uFlash.value,.07),this.audio.play("nova");let o=this.novaDamage();for(let l of this.targets()){let c=l.pos.x-i,h=l.pos.z-a,u=Math.hypot(c,h);if(u>7.5+l.r||Math.abs(l.pos.y-r)>(l.crystal?14:6))continue;let d=Math.round(o*fe(1.15-u/9,.5,1)*(.9+Math.random()*.2));if(l.crystal){this.hitCrystal(l.crystal,d);continue}let f=l.ent;if(this.hitEnemy(f,d,null),f.alive){if(!f.elite){let p=u||1,x=3.5*Math.max(0,1-u/9);f.pos.x+=c/p*x,f.pos.z+=h/p*x}f.state="chase",f.cd=1.6}}this.ui.stats(e)}enemyShoot(t){let e=this.player,n=t.aim.clone(),i=Ne.set(e.pos.x,e.pos.y+1.2,e.pos.z).sub(n).normalize().multiplyScalar(10).clone(),r=new yi(this.projMats.orb);r.scale.setScalar(.9),r.position.copy(n),this.scene.add(r);let a=qe(n.x,n.y,n.z,5963674,2.5,7,0,4);a.dynamic=!0,this.projs.push({kind:"orb",pos:n,vel:i,sp:r,light:a,life:3.2,dmg:9,friendly:!1}),this.audio.play("shade",{vol:.5})}updateProjectiles(t){let e=this.player;for(let n=this.projs.length-1;n>=0;n--){let i=this.projs[n];if(i.life-=t,i.friendly&&i.target){let l=i.target.pos;Ne.subVectors(l,i.pos).normalize().multiplyScalar(i.vel.length()),i.vel.lerp(Ne,1-Math.exp(-(i.kind==="fire"?5:9)*t))}else i.friendly||(Ne.set(e.pos.x,e.pos.y+1.1,e.pos.z).sub(i.pos).normalize().multiplyScalar(10),i.vel.lerp(Ne,1-Math.exp(-1.2*t)));i.pos.addScaledVector(i.vel,t),i.sp.position.copy(i.pos),Object.assign(i.light,{x:i.pos.x,y:i.pos.y,z:i.pos.z});let r=this.engine;i.kind==="fire"?r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,Math.random()-.5,.5,Math.random()-.5,.45,.6,1,.5,.15,{grow:-.8}):i.kind==="bolt"?r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,0,0,.3,.3,.5,.8,1,{grow:-.6}):r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,.2,0,.5,.35,.4,1,.6,{grow:-.5});let a=!1,o=i.pos.y<-60?ke.y:$t(i.pos.x,i.pos.z);if(i.friendly){for(let l of this.targets())if(i.pos.distanceTo(l.pos)<l.r+(i.kind==="fire"?.4:.2)){a=!0;break}}else i.pos.distanceTo(Ne.set(e.pos.x,e.pos.y+1,e.pos.z))<.8&&(a=!0,this.damagePlayer(i.dmg));if(!(i.target&&i.target.crystal)&&i.pos.y<o+.1&&!ih(i.pos.x,i.pos.z,i.pos.y+2)&&(a=!0),a||i.life<=0){i.friendly?this.explode(i):r.sparks.burst(i.pos.x,i.pos.y,i.pos.z,14,3,.5,.3,.4,1,.6),this.scene.remove(i.sp);let l=ye.lights.indexOf(i.light);l>=0&&ye.lights.splice(l,1),i.light.on=!1,i.light.intensity=0,this.projs.splice(n,1)}}}explode(t){let e=this.engine,n=t.kind==="fire";n?(e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,70,7,.9,.55,1,.55,.15,{up:1.5,grav:3}),e.smoke.burst(t.pos.x,t.pos.y,t.pos.z,12,2,2,1.4,.2,.12,.1,{grow:2,alpha:.6}),this.cam.shake=Math.max(this.cam.shake,.35),this.audio.play("hit",{vol:1.2})):e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,18,4,.45,.3,.6,.85,1);let i=n?4.2:0;for(let r of this.targets()){let a=t.pos.distanceTo(r.pos);if(a<r.r+.6+i){let o=Math.round(t.dmg*(n?fe(1.25-a/(i*1.6),.4,1):1)*(.9+Math.random()*.2));if(r.crystal?this.hitCrystal(r.crystal,o):this.hitEnemy(r.ent,o,t.vel),!n)break}}}screen(t){return Ne.copy(t).project(this.camera),Ne.z>1?null:{x:(Ne.x+1)/2*innerWidth,y:(1-Ne.y)/2*innerHeight}}damagePlayer(t,e){let n=this.player,i=this.S;if(n.inv>0&&!e||this.mode==="dead"){if(n.roll&&!e&&(this._dodgeT||0)<=0){this._dodgeT=.5;let a=this.screen(Ai.set(n.pos.x,n.pos.y+2,n.pos.z));a&&this.ui.dmg(a.x,a.y,"Esquive !","miss")}return}this.hitStop=Math.max(this.hitStop||0,.05),i.hp-=t,n.inv=.6,n.lastHit=0,n.char.hit(),this.audio.play("hurt"),this.cam.shake=Math.max(this.cam.shake,.4),this.engine.post.grade.uHurt.value=.7;let r=this.screen(Ai.set(n.pos.x,n.pos.y+2,n.pos.z));r&&this.ui.dmg(r.x,r.y,"-"+Math.round(t),"bad"),i.hp<=0?(i.hp=0,this.die()):i.hp<i.maxHp*.45&&i.potions>0&&this.tip("potion",{touch:"Vie basse : touchez la fiole pour boire une potion de soin.",kbm:"Vie basse : appuyez sur R pour boire une potion de soin.",pad:"Vie basse : bouton RB pour boire une potion de soin."}),this.ui.stats(i)}die(){this.mode="dead",this.input.releaseLock(),this.audio.play("die"),this.after(.9,()=>this.ui.death(!0,this.bossActive?"Le Colosse vous a terrass\xE9\u2026 Sire Aldric vous rel\xE8ve au hameau.":"Les lanternes de Brumeval vous ram\xE8nent \xE0 la vie."))}async revive(){this.ui.death(!1),await this.ui.fade(!0);let t=this.S,e=this.player,n=this.A,i=[n.well,n.lhDoor,n.aldric.clone().add(Ce(2,0,2)),n.zephyrin.clone().add(Ce(-2.5,0,1)),n.gate.clone().add(Ce(0,0,8))],r=i[0],a=1e9;for(let o of i){let l=o.distanceTo(e.pos);l<a&&(a=l,r=o)}this.bossActive&&(r=n.aldric.clone().add(Ce(2,0,2)),this.resetBoss(!1)),e.inCave&&(this.setCave(!1),r=n.cave.clone().add(Ce(-4.5,0,0))),e.pos.copy(r),e.pos.y=this.groundAt(r.x,r.z,r.y+2),e.vel.set(0,0,0),e.onTop=!1,t.hp=t.maxHp,t.mp=t.maxMp,t.gold=Math.floor(t.gold*.9);for(let o of this.enemies)o.alive&&o.state!=="idle"&&(o.state="idle");this.mode="play",this.ui.stats(t),this.ui.fade(!1)}tip(t,e){let n=this.S.flags.tips||(this.S.flags.tips={});if(n[t])return;n[t]=1;let i=this.input.lastDevice==="pad"?"pad":this.touch&&this.input.lastDevice!=="kbm"?"touch":"kbm";this.ui.toast(`<b>Astuce</b> \xB7 ${e[i]}`,8)}gainXP(t){let e=this.S;for(e.xp+=t;e.xp>=e.lvl*60;){e.xp-=e.lvl*60,e.lvl++,this.recalc(),e.hp=e.maxHp,e.mp=e.maxMp,this.ui.banner(`Niveau ${e.lvl}`,"Vie et magie augment\xE9es"),this.audio.play("levelup");let n=this.player.pos;this.engine.sparks.burst(n.x,n.y+1,n.z,60,4,1.6,.3,1,.85,.4,{up:3})}this.ui.stats(e)}addGold(t){this.S.gold+=t,this.audio.play("coin"),this.ui.stats(this.S)}useItem(t){let e=this.S;if(t==="potion"){if(e.potions<=0){this.ui.toast("Plus de potions de soin. Gaspard en vend \xE0 la forge.");return}if(e.hp>=e.maxHp){this.ui.toast("Vous \xEAtes d\xE9j\xE0 en pleine forme.");return}e.potions--,e.hp=Math.min(e.maxHp,e.hp+60)}else{if(e.ethers<=0){this.ui.toast("Plus d\u2019\xE9ther bleu.");return}e.ethers--,e.mp=Math.min(e.maxMp,e.mp+60)}this.audio.play("potion");let n=this.player.pos;this.engine.sparks.burst(n.x,n.y+1,n.z,30,2,1.2,.25,t==="potion"?1:.4,t==="potion"?.4:.6,t==="potion"?.5:1,{up:2}),this.ui.stats(e)}buy(t){let e=this.S,n=Th.find(a=>a.id===t);if(!n)return;let i=t==="staff"?e.staffLvl:t==="charm"?e.charmLvl:0;if(n.max&&i>=n.max)return;let r=n.price*(n.max?i+1:1);if(e.gold<r){this.ui.toast("Pas assez d\u2019or.");return}e.gold-=r,t==="potion"?e.potions++:t==="ether"?e.ethers++:t==="staff"?e.staffLvl++:t==="charm"&&(e.charmLvl++,this.recalc(),e.hp=e.maxHp),this.audio.play("coin"),this.ui.toast(`Achet\xE9 : <b>${n.name}</b>`),this.ui.stats(e),this.save()}buildEnemies(){let t=this.A;this.enemies=[],this.spawns=[{kind:"shade",c:t.cemetery,r:10,n:3,every:10},{kind:"shade",c:Ce(fn.x,0,fn.z),r:16,n:4,every:40},{kind:"wisp",c:Ce(20,0,145),r:35,n:3,every:45},{kind:"wisp",c:Ce(-60,0,185),r:22,n:2,every:45},{kind:"wisp",c:Ce(-130,0,Re(-130)),r:18,n:2,every:50},{kind:"shade",c:Ce(-92,0,2),r:14,n:2,every:50},{kind:"wisp",c:Ce(110,0,-20),r:18,n:2,every:60},{kind:"wisp",c:Ce(ke.x+2,ke.y,ke.z),r:11,n:3,every:70,color:10779391}];for(let e of this.spawns)for(let n=0;n<e.n;n++)this.enemies.push(this.makeEnemy(e.kind,e))}makeEnemy(t,e,n=!1){let i=t==="shade"?new xh(n):new vh(e.color||7012304);this.scene.add(i.root);let r={kind:t,o:i,sp:e,elite:n,alive:!1,active:!1,pos:i.root.position,aim:Ce(),r:t==="shade"?n?1.3:.85:.6,hp:0,max:0,state:"idle",t:0,cd:0,respawn:Math.random()*2,home:Ce(),wander:Ce(),hitT:0};return i.root.visible=!1,r}spawnEnemy(t,e=!1){let n=t.sp,i=this.player.pos;for(let r=0;r<8;r++){let a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*n.r,l=n.c.x+Math.cos(a)*o,c=n.c.z+Math.sin(a)*o;if(!e&&Math.hypot(l-i.x,c-i.z)<15)continue;let h=n.c.y+2;t.home.set(l,0,c),Io(t.home,.9,this.groundAt(l,c,h)+.6),t.home.y=this.groundAt(t.home.x,t.home.z,h),t.pos.copy(t.home),t.wander.copy(t.home);let u=1+(this.S.lvl-1)*.18;if(t.max=Math.round((t.kind==="shade"?t.elite?260:42:28)*u),t.hp=t.max,t.alive=!0,t.state="idle",t.o.root.visible=!0,t.o.root.scale.setScalar(t.elite?1.6:1),t.dying=0,t.cd=1,t.pos.distanceTo(i)<60){let d=t.kind==="shade"?[.5,.3,.9]:[.3,.9,.7];this.engine.smoke.burst(t.pos.x,t.pos.y+.6,t.pos.z,14,1.2,1.6,1.2,.08,.05,.14,{up:1.2,grow:1.4,alpha:.8}),this.engine.sparks.burst(t.pos.x,t.pos.y+1,t.pos.z,18,2.5,.8,.25,d[0],d[1],d[2],{up:1.5})}return!0}return!1}spawnGuardian(){let e={c:this.A.altar.clone().add(Ce(4,0,3)),r:1,n:1,every:1e9},n=this.makeEnemy("shade",e,!0);n.guardian=!0,this.enemies.push(n),this.spawnEnemy(n,!0),n.state="chase",this.ui.toast("<b>Le Gardien des Ruines</b> surgit des t\xE9n\xE8bres !",5),this.audio.play("roar",{vol:.5})}hitEnemy(t,e,n){if(!t.alive||t.dying)return;t.hp-=e,t.hitT=.15,t.state==="idle"&&(t.state="chase");let i=this.screen(Ai.copy(t.aim).add(Ce(0,.6,0)));i&&this.ui.dmg(i.x,i.y,String(e),e>40?"big":""),this.audio.play("hit",{vol:.8}),n&&!t.elite&&(Ne.copy(n).setY(0).normalize(),t.pos.addScaledVector(Ne,t.kind==="wisp"?1.2:.7)),t.hp<=0&&this.killEnemy(t)}killEnemy(t){t.dying=.5,t.alive=!1,this.hitStop=Math.max(this.hitStop||0,t.elite?.12:.05);let e=this.S,n=t.kind==="shade"?[.6,.4,1]:[.4,1,.7];this.engine.sparks.burst(t.aim.x,t.aim.y,t.aim.z,t.elite?90:40,4,1.4,.4,n[0],n[1],n[2],{up:2}),this.engine.smoke.burst(t.aim.x,t.aim.y,t.aim.z,10,1.5,2,1,.1,.06,.18,{grow:1.5,alpha:.8}),this.audio.play("die",{vol:.8}),this.gainXP(t.elite?80:t.kind==="shade"?16:12);let i=t.elite?60:3+Math.floor(Math.random()*6);this.addGold(i),t.kind==="shade"&&e.quests.shades&&!e.quests.shades.done&&(e.flags.shadeKills=(e.flags.shadeKills||0)+1,e.flags.shadeKills>=6&&e.quests.shades.step===0&&(e.quests.shades.step=1,this.ui.toast("Six Ombres dissip\xE9es ! Retournez voir Sire Aldric.",6),this.audio.play("quest"))),t.guardian&&(e.flags.guardian=!0,this.ui.banner("Gardien vaincu","La braise est \xE0 vous")),t.respawn=t.sp.every}updateEnemies(t){let e=this.player,n=this.mode==="play"&&!this.cutscene,i=0;for(let r of this.enemies){let a=r.pos.distanceTo(e.pos);if(r.active=a<85,!r.alive){if(r.dying>0){r.dying-=t,r.o.root.scale.setScalar(Math.max(.01,r.dying*2)*(r.elite?1.6:1)),r.o.root.position.y+=t*1.5,r.dying<=0&&(r.o.root.visible=!1);continue}if(r.guardian)continue;r.respawn-=t,r.respawn<=0&&r.sp.c.distanceTo(e.pos)<140&&!this.spawnEnemy(r)&&(r.respawn=2);continue}if(r.o.root.visible=r.active,!r.active)continue;let o=this.groundAt(r.pos.x,r.pos.z,r.pos.y+2),l=Ne.set(e.pos.x-r.pos.x,0,e.pos.z-r.pos.z),c=l.length(),h=!1;if(n&&this.mode!=="dead"){r.t-=t,r.cd-=t;let u=r.pos.distanceTo(r.home);if(r.state==="idle"){if(c<(r.kind==="wisp"?20:15)&&!e.onTop&&(r.state="chase",r.kind==="shade"&&this.audio.play("shade",{vol:.6}),this.tip("attack",{touch:"Touchez le gros bouton \xE9clair pour lancer un Trait d\u2019Astre : il vise tout seul.",kbm:"Clic gauche ou F : Trait d\u2019Astre. Il vise tout seul l\u2019ennemi le plus proche.",pad:"Bouton X : Trait d\u2019Astre. Il vise tout seul l\u2019ennemi le plus proche."})),r.t<=0){r.t=2+Math.random()*3;let x=Math.random()*6.28;r.wander.set(r.home.x+Math.cos(x)*5,0,r.home.z+Math.sin(x)*5)}let d=r.wander.x-r.pos.x,f=r.wander.z-r.pos.z,p=Math.hypot(d,f);p>.5&&(r.pos.x+=d/p*1*t,r.pos.z+=f/p*1*t,Ti(r.o.root,Math.atan2(d,f),t,3))}else if(r.state==="chase")if(u>38||e.onTop||c>30)r.state="return";else if(r.kind==="shade")if(Ti(r.o.root,Math.atan2(l.x,l.z),t,8),c>1.7){let d=r.elite?3.9:3.3;r.pos.x+=l.x/c*d*t,r.pos.z+=l.z/c*d*t}else r.cd<=0&&(r.state="windup",r.t=r.elite?.65:.55,this.tip("dodge",{touch:"L\u2019Ombre va frapper : touchez le bouton \xBB pour esquiver !",kbm:"L\u2019Ombre va frapper : appuyez sur C pour esquiver !",pad:"L\u2019Ombre va frapper : g\xE2chette LT pour esquiver !"}));else{Ti(r.o.root,Math.atan2(l.x,l.z),t,6);let d=c>12?1:c<6?-1:0,f=Math.sin(this.engine.time*.7+r.home.x);r.pos.x+=(l.x/c*d*3+-l.z/c*f*2)*t,r.pos.z+=(l.z/c*d*3+l.x/c*f*2)*t,r.cd<=0&&c<22&&(r.cd=2.4+Math.random(),this.enemyShoot(r))}else if(r.state==="windup")h=!0,Ti(r.o.root,Math.atan2(l.x,l.z),t,10),r.t<=0&&(c<(r.elite?3:2.4)&&this.damagePlayer(r.elite?22:12),this.engine.sparks.burst(r.aim.x+l.x/c,r.aim.y,r.aim.z+l.z/c,12,3,.4,.3,.6,.4,1),r.state="chase",r.cd=r.elite?1.1:1.3);else if(r.state==="return"){let d=r.home.x-r.pos.x,f=r.home.z-r.pos.z,p=Math.hypot(d,f);p<1?r.state="idle":(r.pos.x+=d/p*3.5*t,r.pos.z+=f/p*3.5*t,Ti(r.o.root,Math.atan2(d,f),t,5)),r.hp=Math.min(r.max,r.hp+t*10),c<8&&(r.state="chase")}Io(r.pos,r.r*.6,o+.6)}if(r.pos.y=Ge(r.pos.y,this.groundAt(r.pos.x,r.pos.z,r.pos.y+2)+(r.kind==="wisp"?2.2+Math.sin(this.engine.time*2+r.home.z)*.4:0),8,t),r.o.update(t,h),r.kind==="shade"&&a<45&&Math.random()<t*(r.elite?16:9)){let u=r.elite?1.6:1;this.engine.smoke.emit(r.pos.x+(Math.random()-.5)*.6*u,r.pos.y+.35*u,r.pos.z+(Math.random()-.5)*.6*u,0,.5,0,1.4,.7*u,.05,.03,.09,{grow:.9,alpha:.55,drag:.5})}if(r.hitT>0&&(r.hitT-=t,r.o.root.scale.setScalar((r.elite?1.6:1)*(1+r.hitT))),r.aim.set(r.pos.x,r.pos.y+(r.kind==="shade"?1.25*(r.elite?1.6:1):0),r.pos.z),r.hp<r.max&&a<28&&i<this.hpBars.length){let u=this.screen(Ai.copy(r.aim).add(Ce(0,r.kind==="shade"?1.1*(r.elite?1.6:1):.7,0)));if(u){let d=this.hpBars[i++];d.d.style.display="block",d.d.style.left=u.x+"px",d.d.style.top=u.y+"px",d.f.style.width=r.hp/r.max*100+"%"}}}for(let r=i;r<this.hpBars.length;r++)this.hpBars[r].d.style.display="none"}buildBoss(){let t=new yh,e=Zn,n=Tn;t.root.position.set(e.x,$t(e.x,e.z)-1,e.z),t.root.rotation.y=Math.atan2(n.x-e.x,n.z-e.z),this.scene.add(t.root),this.colossus=t,this.bossActive=!1,this.arena=Ce(n.x,$t(n.x,n.z),n.z);{let r=this.engine.M,a=new se,o=Math.atan2(e.x-n.x,e.z-n.z),l=[],c=[];for(let h=0;h<16;h++){let u=o+(h+.5)/16*Math.PI*2;if(Math.abs(Wi(u-o))<.45||Math.abs(Wi(u-o-Math.PI))<.3)continue;let f=19.5,p=n.x+Math.sin(u)*f,x=n.z+Math.cos(u)*f,m=$t(p,x)-.3,g=3.2+h*7%5*.45,v=gt(1.3,g,.8,{tile:1.6});if(v.rotateZ((h*5%7-3)*.03),v.rotateY(u),v.translate(p,m,x),l.push(v),h%4===1){let b=gt(3.2,.6,.9,{tile:1.6});b.rotateY(u+Math.PI/2),b.translate(p,m+g,x),c.push(b)}_e(p,x,.75)}for(let h of[...l,...c]){let u=new Et(h,r.hamlet);u.castShadow=!0,u.receiveShadow=!0,a.add(u)}for(let h=0;h<4;h++){let u=o+Math.PI/4+h*Math.PI/2,d=n.x+Math.sin(u)*15,f=n.z+Math.cos(u)*15,p=$t(d,f),x=new Et(jt(.45,.18,1.2,8),r.iron);x.position.set(d,p,f),a.add(x);let m=qe(d,p+1.8,f,10119935,5,11,.45,1.6);ye.fires.push({x:d,y:p+1.25,z:f,kind:"purple",light:m}),_e(d,f,.5)}this.scene.add(a)}this.crystalMax=[480,360,360];let i=qe(e.x,t.root.position.y+8,e.z,5939455,6,30,.1,4);this.bossLight=i}resetBoss(t){let e=this.colossus;if(e){this.bossActive=!1,e.state=t?"dead":"dormant",e.slam=null,e.aim=0,e.crystals.forEach((n,i)=>{n.alive=!t,n.hp=this.crystalMax[i],n.mesh.visible=!t}),!t&&this.S&&this.S.boss!=="dead"&&(this.S.boss="dormant");for(let n of this.enemies)n.bossAdd&&n.alive&&(n.alive=!1,n.o.root.visible=!1);this.ui.boss(!1),this.boss&&this.boss.strikes&&(this.boss.strikes.length=0)}}async startBoss(){let t=this.colossus;this.bossActive=!0,this.cutscene=!0,this.boss={t:0,next:4,strikes:[],phase2:!1,adds:0},t.crystals.forEach((i,r)=>{i.alive=!0,i.hp=this.crystalMax[r],i.mesh.visible=!0}),t.state="rising",this.audio.setMood("boss"),this.audio.play("roar"),this.ui.banner("Le Colosse Foudrepierre","s\u2019\xE9veille\u2026"),this.cam.shake=1.2,this.engine.flash=.5;let e=this.player,n=t.root.position;this.cam.yaw=Math.atan2(e.pos.x-n.x,e.pos.z-n.z),this.cam.pitch=.05,this.cam.idle=2;for(let i=0;i<6;i++)this.after(i*.5,()=>{this.bossActive&&(this.cam.shake=1,this.dust(this.colossus.root.position,14,10))});this.after(3.6,()=>{this.bossActive&&(t.state="fight",this.cutscene=!1,this.ui.boss(!0,1),this.ui.toast("Visez les <b>cristaux bleus</b> : sur son front et sur ses mains ! Esquivez ses mains et ses \xE9clairs.",7))})}dust(t,e,n){for(let i=0;i<e;i++){let r=Math.random()*6.28,a=Math.random()*n;this.engine.smoke.emit(t.x+Math.cos(r)*a,this.groundAt(t.x+Math.cos(r)*a,t.z+Math.sin(r)*a)+.5,t.z+Math.sin(r)*a,0,1.5+Math.random(),0,2.5,2.2,.32,.3,.38,{grow:2.5,alpha:.8,drag:.6})}}hitCrystal(t,e){if(!t.alive||this.colossus.state!=="fight")return;t.hp-=e;let n=this.screen(t.wp);if(n&&this.ui.dmg(n.x,n.y,String(e),"big"),this.audio.play("crit",{vol:.7}),this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,16,5,.6,.35,.6,.9,1),t.hp<=0){t.alive=!1,t.mesh.visible=!1,this.hitStop=.14,this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,120,9,1.6,.5,.6,.9,1,{up:1}),this.audio.play("crystal"),this.audio.play("roar",{vol:.7}),this.cam.shake=.9,this.engine.post.grade.uFlash.value=.4,this.boss.next=Math.max(this.boss.next,2.5);let i=this.colossus.crystals.filter(r=>r.alive).length;i===0?this.bossDefeated():this.ui.toast(`Cristal bris\xE9 ! Encore ${i}.`)}this.updateBossBar()}updateBossBar(){let e=this.colossus.crystals.reduce((i,r,a)=>i+Math.max(0,r.alive?r.hp:0),0),n=this.crystalMax.reduce((i,r)=>i+r,0);this.ui.boss(this.bossActive,e/n)}async bossDefeated(){let t=this.colossus,e=this.S;t.state="dead",t.slam=null,this.bossActive=!1,e.boss="dead",e.quests.main4&&(e.quests.main4.done=!0),this.ui.boss(!1),this.audio.play("thunder"),this.audio.setMood("victory"),this.engine.post.grade.uFlash.value=1,this.cam.shake=1.4;for(let n of this.enemies)n.bossAdd&&n.alive&&this.killEnemy(n);this.boss.strikes.length=0,this.gainXP(250),this.addGold(150),this.ui.banner("Victoire !","Le Colosse Foudrepierre se rendort"),this.calmSky=!0,Zi.set(ko,this.snapshot()),this.after(6.5,()=>{this.mode="ending",this.input.releaseLock(),this.ui.el.banner.classList.remove("on"),this.ui.ending(!0)})}updateBoss(t){let e=this.colossus,n=this.player,i=this.S;if(Hs.set(n.pos.x,n.pos.y+1.5,n.pos.z),e.update(t,this.bossActive?Hs:null),Object.assign(this.bossLight,{intensity:e.state==="dormant"?1.5:e.state==="dead"?0:7}),this.calmSky){let c=this.engine.sky.uniforms.uCalm;c.value=Math.min(1,c.value+t*.2)}let r=i.quests.main4;if(!this.bossActive&&i.boss!=="dead"&&r&&r.step===1&&this.mode==="play"&&n.pos.distanceTo(this.arena)<24&&this.startBoss(),!this.bossActive||this.cutscene||this.mode!=="play")return;if(n.pos.distanceTo(this.arena)>70){this.resetBoss(!1),this.audio.setMood("dark"),this.ui.toast("Le Colosse retombe dans sa torpeur\u2026");return}let a=this.boss;a.t+=t;let o=e.crystals.filter(c=>c.alive).length,l=o<=1;if(e.slam){let c=e.slam;c.t+=t,c.t<1.2&&(e.slamPoint(c.side,c.p),c.p.y=this.groundAt(c.p.x,c.p.z),c.ring.g.position.set(c.p.x,c.p.y+.15,c.p.z)),!c.hit&&c.t>=1.45&&(c.hit=!0,this.audio.play("slam"),this.cam.shake=1.1,this.dust(c.p,26,6),this.engine.sparks.burst(c.p.x,c.p.y+.5,c.p.z,50,8,.8,.35,.4,.7,1,{flat:!0}),n.pos.distanceTo(c.p)<5.8&&n.pos.y<c.p.y+2.2&&this.damagePlayer(28)),c.t>=2.9&&(e.slam=null,e.aim=0)}for(let c=a.strikes.length-1;c>=0;c--){let h=a.strikes[c];if(h.t-=t,h.t<=0){let u=this.boltMeshes.find(d=>!d.m.visible)||this.boltMeshes[0];u.m.position.set(h.p.x,h.p.y,h.p.z),u.m.rotation.y=Math.random()*6,u.m.visible=!0,u.t=.3,u.m.material.opacity=1,this.engine.flash=Math.max(this.engine.flash,.3),this.engine.post.grade.uFlash.value=Math.max(this.engine.post.grade.uFlash.value,.08),this.audio.play("thunder",{vol:.6}),this.engine.sparks.burst(h.p.x,h.p.y+.3,h.p.z,40,7,.6,.35,.6,.8,1,{up:2}),Math.hypot(n.pos.x-h.p.x,n.pos.z-h.p.z)<2.7&&this.damagePlayer(22),a.strikes.splice(c,1)}}if(a.next-=t,a.next<=0&&!e.slam){a.next=l?2.3:3.2;let c=Math.random();if(o<3&&a.adds<(3-o)*2&&c<.25){for(let h=0;h<2;h++){let u=Math.random()*6.28,d={c:this.arena.clone().add(Ce(Math.cos(u)*14,0,Math.sin(u)*14)),r:3,n:1,every:1e9},f=this.makeEnemy("shade",d);f.bossAdd=!0,this.enemies.push(f),this.spawnEnemy(f,!0),f.state="chase",this.engine.sparks.burst(d.c.x,d.c.y+1,d.c.z,30,3,1,.4,.6,.4,1),a.adds++}this.ui.toast("Le Colosse appelle les Ombres !")}else if(c<.62){e.rise.updateMatrixWorld(!0);let u=e.rise.worldToLocal(Ne.copy(n.pos)).x>=0?1:-1;e.aim=-u*Math.atan2(8,12.9);let d=e.slamPoint(u,Ce());e.slam={side:u,t:0,p:d,hit:!1,ring:this.showRing(d.x,this.groundAt(d.x,d.z),d.z,5.8,1.45,16738874)},this.audio.play("roar",{vol:.35})}else{let h=l?5:3;for(let u=0;u<h;u++){let d=Math.random()*6.28,f=u===0?0:2.5+Math.random()*5,p=n.pos.x+Math.cos(d)*f,x=n.pos.z+Math.sin(d)*f,m=this.groundAt(p,x),g=1.1+u*.18;this.showRing(p,m,x,2.7,g,6994175),a.strikes.push({p:Ce(p,m,x),t:g})}}}}buildFestival(){let e=new Float32Array(330),n=new Float32Array(110);for(let o=0;o<110;o++)e[o*3]=-48+Math.random()*96,e[o*3+1]=4+1.5,e[o*3+2]=-75+Math.random()*120,n[o]=Math.random();let i=new de;i.setAttribute("position",new he(e,3)),i.setAttribute("phase",new he(n,1));let r=new Pe({uniforms:{uTime:{value:0},uScale:{value:600},uOn:{value:0}},vertexShader:`attribute float phase; uniform float uTime, uScale, uOn; varying float vA, vF;
        void main(){
          float k = fract(uTime * 0.012 + phase);
          vec3 p = position; p.y += k * 100.0;
          p.x += sin(uTime * 0.4 + phase * 20.0) * 2.5 * k; p.z += cos(uTime * 0.33 + phase * 13.0) * 2.5 * k;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vF = 0.8 + 0.2 * sin(uTime * 7.0 + phase * 50.0);
          vA = uOn * smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.7, 1.0, k));
          gl_PointSize = clamp(2.1 * uScale / max(-mv.z, 1.0), 0.0, 64.0);
        }`,fragmentShader:`varying float vA, vF;
        void main(){
          vec2 q = gl_PointCoord - 0.5;
          float body = smoothstep(0.24, 0.16, max(abs(q.x) * 1.3, abs(q.y + 0.04)));
          float glow = smoothstep(0.5, 0.0, length(q));
          vec3 c = vec3(1.0, 0.6, 0.22) * (body * 1.7 + glow * glow * 1.1) * vF;
          gl_FragColor = vec4(c, (body + glow * 0.5) * vA);
        }`,transparent:!0,depthWrite:!1,blending:Ke}),a=new Ui(i,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=6,this.scene.add(a),this.fest={pts:a,mat:r,fwT:1.5},this.rockets=[]}launchFirework(){let t=Math.random()<.6,e=-40+Math.random()*80,n=t?-200+Math.random()*80:-70+Math.random()*70,i=[[1,.72,.28],[.45,.72,1],[1,.42,.78],[.5,1,.62],[.8,.55,1]];this.rockets.push({x:e,z:n,y:t?16:6,y1:t?46+Math.random()*22:30+Math.random()*16,vy:34,col:i[Math.floor(Math.random()*i.length)],col2:i[Math.floor(Math.random()*i.length)]});let r=Math.hypot(e-this.player.pos.x,n-this.player.pos.z);r<160&&this.audio.play("fwLaunch",{vol:Math.max(.15,1-r/160)})}updateFestival(t){let e=this.fest,n=e.mat.uniforms,i=!!(this.S&&this.S.boss==="dead");n.uOn.value=Ge(n.uOn.value,i?1:0,.6,t),n.uTime.value=this.engine.time,n.uScale.value=(this.engine.viewH||720)/(2*Math.tan(hs.degToRad(this.camera.fov/2))),e.pts.visible=n.uOn.value>.01;let r=this.engine,a=this.player.pos;for(let o=this.rockets.length-1;o>=0;o--){let l=this.rockets[o];if(l.y+=l.vy*t,l.vy*=1-t*.4,r.sparks.emit(l.x+(Math.random()-.5)*.3,l.y,l.z+(Math.random()-.5)*.3,0,-2,0,.6,.5,1,.7,.35,{grav:2}),l.y>=l.y1||l.vy<6){let[c,h,u]=l.col,[d,f,p]=l.col2;r.sparks.burst(l.x,l.y,l.z,110,16,2.4,1.3,c,h,u,{grav:3.5,drag:.9}),r.sparks.burst(l.x,l.y,l.z,50,8,1.8,.9,d,f,p,{grav:2.5,drag:.6});let x=Math.hypot(l.x-a.x,l.z-a.z);x<200&&this.audio.play("fwBoom",{vol:Math.max(.12,1-x/200)}),this.engine.flash=Math.max(this.engine.flash,.12),this.rockets.splice(o,1)}}!i||this.mode==="title"||Math.hypot(a.x,a.z+30)>190||(e.fwT-=t,e.fwT<=0&&(e.fwT=1.4+Math.random()*2.4,this.launchFirework()))}updateRegion(t){if(this._regT=(this._regT||0)-t,this._regT>0)return;this._regT=.5;let e=this.player.pos,n=this.S,i=this.player.inCave?X_:nd.find(l=>l.test(e.x,e.z));if(i&&i!==this.region&&(this.region=i,this.ui.region(i.name),!n.seen[i.id]&&this.mode==="play"&&(n.seen[i.id]=!0,this.ui.banner(i.name,B0[i.id]||"")),!this.bossActive&&this.mode!=="ending"&&!this.calmSky?this.audio.setMood(i.mood):this.calmSky&&!this.bossActive&&this.audio.setMood(i.id==="village"?"victory":i.mood==="dark"?"mystic":i.mood)),this.player.inCave){this.audio.setEnv({water:.22,sea:0,crickets:0,fire:0,wind:.08}),Math.random()<.45&&this.audio.play("drip",{vol:.5+Math.random()*.5});return}let r=Re(e.x),a=Math.abs(e.z-r),o=0;for(let l of ye.fires){let c=Math.hypot(l.x-e.x,l.z-e.z);c<14&&(o=Math.max(o,1-c/14))}this.audio.setEnv({water:e.x>ee.w0-10&&e.x<ee.e0+10?fe(1-a/30,0,1):0,sea:fe(1-(vn(e.z)-e.x)/70,0,1),crickets:i&&["village","grove","forest","hills","west"].includes(i.id)?.7:.15,fire:o,wind:fe(.3+(e.y-4)/40,.2,1)})}mapMarkers(t=!1){let e=[],n=this.S,i=this.questPos();i&&e.push({x:i.x,z:i.z,type:"quest",edge:!0});for(let r of this.npcs)r.id!=="villager"&&e.push({x:r.pos.x,z:r.pos.z,color:"#f6c770",r:4});if(!t)for(let r of this.enemies)r.alive&&r.active&&e.push({x:r.pos.x,z:r.pos.z,color:"#c86aff",r:3.5});for(let r of this.items)r.shard&&r.obj.visible&&(t||r.pos.distanceTo(this.player.pos)<60)&&e.push({x:r.pos.x,z:r.pos.z,color:"#9fd2ff",r:3});return n.boss!=="dead"&&e.push({x:Zn.x,z:Zn.z,color:"#5a9bff",r:5}),n.seen.cave&&e.push({x:this.A.cave.x,z:this.A.cave.z,color:"#a47aff",r:4}),e}questPos(){let t=this.S,e=this.player.pos,n=this.trackedQuest();if(!n)return null;if(n==="intro")return this.npcs.find(o=>o.id==="lucien").pos;let i=N0(t,n),r=this.npcs.find(o=>o.id===i);if(r)return r.pos;let a=o=>{let l=null,c=1e9;for(let h of o){let u=h.distanceTo(e);u<c&&(c=u,l=h)}return l};return i==="mushNext"?a(this.items.filter(o=>o.id.startsWith("mush")&&!t.picked[o.id]).map(o=>o.pos))||this.A.zephyrin:i==="henNext"?a(this.hens.filter(o=>!o.caught&&!o.yard).map(o=>o.pos)):i==="shardNext"?a(this.items.filter(o=>o.shard&&!t.picked[o.id]).map(o=>o.pos)):i==="lhTop"?this.player.onTop?this.A.lhTop:this.A.lhDoor:this.A[i]||null}trackedQuest(){let t=this.S.quests;if(!t.main1)return"intro";for(let e of["main1","main2","main3","main4"])if(t[e]&&!t[e].done)return e;for(let e of["hens","cat","shades","shards"])if(t[e]&&!t[e].done)return e;return null}updateTracker(){let t=this.trackedQuest();if(!t){this.ui.tracker(null);return}let e=t==="intro"?"Prologue":ks[t].title,n=t==="intro"?"Trouver Lucien le Barde pr\xE8s de la place du march\xE9":wh(this.S,t),i=this.questPos(),r=this.player.pos;if(!i){this.ui.tracker(e,n,null,0);return}let a=i.x-r.x,o=i.z-r.z,l=this.cam.yaw,c=a*Math.cos(l)-o*Math.sin(l),h=a*Math.sin(l)+o*Math.cos(l);this.ui.tracker(e,n,Math.atan2(c,-h),Math.hypot(a,o))}openPanel(t){this.ui.inDialog||(this.input.releaseLock(),this.mode==="play"&&(this.mode="panel"),this.ui.openPanel(t,this))}closePanel(){this.ui.closePanel(),this.mode==="panel"&&(this.mode="play")}setSetting(t,e){this.settings[t]=e,t==="sens"&&(this.input.sens=e),t==="invertY"&&(this.input.invertY=e),Zi.set(zo,this.settings)}setVolume(t,e){this.settings.vol[t]=e,this.audio.setVolumes(this.settings.vol),Zi.set(zo,this.settings)}setQuality(t){this.settings.quality=t,Zi.set(zo,this.settings),this.engine.setQuality(t),this.ui.toast(`Qualit\xE9 graphique : <b>${["Basse","Moyenne","Haute"][t]}</b>`)}fullscreen(){try{let t=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let e=t.requestFullscreen||t.webkitRequestFullscreen;if(!e)throw new Error("x");let n=e.call(t);n&&n.catch&&n.catch(()=>this.ui.toast("Plein \xE9cran indisponible ici."))}}catch{this.ui.toast("Plein \xE9cran indisponible ici.")}}resetGame(){Zi.del(ko),this.S=Rh(),this.calmSky=!1,this.applyState(),this.closePanel(),this.ui.toast("Nouvelle partie commenc\xE9e."),this.save()}setFP(t,e){this.fp=t,this.settings.fp!==t&&(this.settings.fp=t,Zi.set(zo,this.settings)),document.getElementById("bView").classList.toggle("on",t),this.camera.fov=t?72:62,this.camera.updateProjectionMatrix(),t?this.cam.pitch=.06:(this.cam.dist=Math.max(this.cam.dist,3.6),this.cam.pitch=.25,this.cam.cur=1.6),e||(this.ui.toast(t?"Vue \xE0 la <b>premi\xE8re personne</b>":"Vue \xE0 la <b>troisi\xE8me personne</b>",2.5),this.audio.play("ui"))}buildViewmodel(){let t=this.camera,e=new se;this.scene.add(t);let n=(l,c,h)=>{let u=new Et(l,c);return u.renderOrder=h,u.frustumCulled=!1,e.add(u),u},i=l=>new $e({depthTest:!1,...l}),r=i({color:5913124,roughness:.75}),a=i({color:13148240,roughness:.35,metalness:.8});n(new pn(.06,.075,.34,10).rotateX(1.25).translate(.035,-.25,.12),i({color:2831718,roughness:.9}),59),n(new pn(.016,.023,.95,8).translate(0,-.2,0),r,60),n(new dn(.034,.009,6,16).rotateX(Math.PI/2).translate(0,.27,0),a,61);for(let l=0;l<3;l++){let c=l*2.1;n(new wn(.011,.09,5).rotateZ(Math.cos(c)*.25).rotateX(Math.sin(c)*.25).translate(Math.cos(c)*.03,.31,Math.sin(c)*.03),r,61)}let o=n(new Xn(.036,0).scale(1,1.6,1).translate(0,.36,0),new be({color:new yt(.5,.85,1.4),depthTest:!1}),62);n(new Ze(.052,12,9).scale(1.05,1.25,.95).translate(.004,-.12,.012),i({color:2761270,roughness:.85}),63),e.position.set(.31,-.47,-.62),e.rotation.set(-.12,0,.22),e.visible=!1,t.add(e),this.vm={g:e,crystal:o,base:e.position.clone(),kick:0}}updateViewmodel(t){let e=this.vm,n=this.player,i=this.fp&&["play","dialog","dead","panel"].includes(this.mode);if(e.g.visible=i&&!n.blink,!i)return;let r=n.grounded?Math.min(1,Math.hypot(n.vel.x,n.vel.z)/4.4):0,a=n.char.phase;e.kick=Ge(e.kick,0,9,t),e.g.position.set(e.base.x+Math.cos(a)*.012*r,e.base.y+Math.abs(Math.sin(a))*.016*r-e.kick*.03,e.base.z+e.kick*.09),e.g.rotation.x=-.12-e.kick*.3,e.crystal.scale.setScalar(1+e.kick*.7)}togglePhoto(t){if(t!==(this.mode==="photo")&&!(t&&this.mode!=="play"))if(this.mode=t?"photo":"play",t&&this.fp?(this._fpPhoto=!0,this.setFP(!1,!0)):!t&&this._fpPhoto&&(this._fpPhoto=!1,this.setFP(!0,!0)),document.body.classList.toggle("photo",t),document.getElementById("photoUI").classList.toggle("hide",!t),this.input.photo=t,this.input.joyReset(),t){this.input.releaseLock(),this._photoDist=this.cam.dist;let e=document.getElementById("photoHint");e.classList.remove("fade"),clearTimeout(this._photoT),this._photoT=setTimeout(()=>e.classList.add("fade"),3500),this.audio.play("ui")}else this.cam.dist=Math.min(this._photoDist||6,11)}after(t,e){this.timers.push({t,fn:e})}runTimers(t){for(let e=this.timers.length-1;e>=0;e--){let n=this.timers[e];n.t-=t,n.t<=0&&(this.timers.splice(e,1),n.fn())}}frame(t){let e=this.engine,n=this.input.poll();this.hitStop>0&&(this.hitStop-=t,t*=.12),this._dodgeT>0&&(this._dodgeT-=t),this.runTimers(t);let i=n.actions;if(this.mode==="title")this.updateTitleCam(t);else if(this.mode!=="loading"){if(this.mode==="dialog"){(i.has("interact")||i.has("jump")||i.has("attack"))&&this.ui.advance();for(let[c,h]of[["Digit1",0],["Digit2",1],["Digit3",2]])this.input.keys.has(c)&&(this.ui.choiceKey(h),this.input.keys.delete(c))}else if(this.mode==="panel")(i.has("menu")||i.has("journal")||i.has("map")||i.has("inventory"))&&this.closePanel();else if(this.mode==="photo")(i.has("menu")||i.has("photo")||i.has("interact"))&&this.togglePhoto(!1);else if(this.mode==="play"){i.has("view")&&this.setFP(!this.fp),i.has("photo")?this.togglePhoto(!0):i.has("menu")?this.openPanel("journal"):i.has("journal")?this.openPanel("journal"):i.has("map")?this.openPanel("map"):i.has("inventory")&&this.openPanel("inventory"),!this.cutscene&&!this.player.roll&&((i.has("attack")||n.holdAttack&&this.player.cd<=0)&&this.cast("bolt"),i.has("spell")&&this.cast("fire"),i.has("nova")&&this.castNova(),i.has("potion")&&this.useItem("potion"));let c=this.findInteraction();this.curInt=c,this.ui.prompt(c?c.label:null,this.touch?"\u25C6":"E"),i.has("interact")&&c&&this.interact(c)}this.mode!=="play"&&this.ui.prompt(null),this.updatePlayer(t,n),this.updateCamera(t,n),this.updateViewmodel(t);let l=this.mode==="play"||this.mode==="dead";l?(this.updateEnemies(t),this.updateProjectiles(t),this.updateBoss(t)):(this.mode==="dialog"||this.mode==="ending")&&this.updateBoss(0),this.updateRings(l?t:0),this.updateRegion(t),this.updateTracker(),this.S.time+=t,this._saveT=(this._saveT||0)+t,this._saveT>15&&(this._saveT=0,this.save()),this._statT=(this._statT||0)+t,this._statT>.25&&(this._statT=0,this.ui.stats(this.S),this.ui.minimap(this)),e.adaptResolution(t)}if(this.updateNPCs(t),this.updateBubbles(t),this.updateFestival(this.mode==="photo"?0:t),this.updateItems(t),this.player.inCave){let l=this.cave;l.lake.uniforms.uTime.value=e.time,l.book.position.y=ke.y+1.75+Math.sin(e.time*1.5)*.08,l.book.rotation.y+=t*.4}let r=this.world.extras.gate;r&&r.target!==void 0&&(r.port.position.y=Ge(r.port.position.y,r.y0+r.target,.9,t),r.dark.visible=r.port.position.y-r.y0<3),this.lh&&this.lh.g.visible&&(this.lh.beams.rotation.y+=t*.6);let a=e.post.grade;a.uHurt.value=Math.max(0,a.uHurt.value-t*1.5),a.uFlash.value=Math.max(0,a.uFlash.value-t*1.8),e.flash=Math.max(0,e.flash-t*2);let o=this.mode==="title"?this.camera.position:this.player.pos;e.update(t,o),e.render(t),this.ui.update(t),this.audio.update(t),this.input.clearActions()}};var q_=new Ch;q_.boot().catch(s=>{console.error(s);let t=document.getElementById("ldTxt");t&&(t.textContent="Le grimoire refuse de s\u2019ouvrir : "+(s&&s.message?s.message:s)+". Essayez de recharger la page, ou de baisser la qualit\xE9 graphique.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

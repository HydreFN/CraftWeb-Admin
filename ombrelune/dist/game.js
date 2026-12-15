(()=>{var E0=Object.defineProperty;var T0=(s,t)=>{for(var e in t)E0(s,e,{get:t[e],enumerable:!0})};var nf=0,tu=1,sf=2;var zs=1,rf=2,Nr=3,xs=0,rn=1,Ye=2,$i=0,vs=1,$e=2,eu=3,nu=4,af=5;var ks=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,iu=204,su=205,mf=206,gf=207,xf=208,vf=209,yf=210,_f=211,Mf=212,bf=213,Sf=214,tl=0,el=1,nl=2,xr=3,il=4,sl=5,rl=6,al=7,ru=0,Ef=1,Tf=2,Ai=0,$a=1,Ja=2,Ka=3,Hs=4,ja=5,Qa=6,to=7;var au=300,Gs=301,Ur=302,Dl=303,Nl=304,us=1e3,xi=1001,ol=1002,pn=1003,wf=1004;var eo=1005;var gn=1006,Ul=1007;var Ji=1008;var Ln=1009,ou=1010,lu=1011,Fr=1012,Fl=1013,hi=1014,Kn=1015,an=1016,Ol=1017,Bl=1018,Vs=1020,cu=35902,hu=35899,uu=1021,du=1022,ui=1023,qi=1026,Ki=1027,zl=1028,kl=1029,ys=1030,Hl=1031;var Gl=1033,no=33776,io=33777,so=33778,ro=33779,Vl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,$l=37496,Jl=37488,Kl=37489,ao=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,xc=36284,oo=36285,vc=36286;var pa=2300,ll=2301,jo=2302,Gh=2303,Vh=2400,Wh=2401,Xh=2402;var Af=3200;var yc=0,Rf=1,di="",nn="srgb",ma="srgb-linear",ga="linear",Se="srgb";var Qo=7680;var Cf=519,Pf=512,If=513,Lf=514,fu=515,Df=516,Nf=517,pu=518,mu=519,gu=35044,Or=35048;var xu="300 es",Zn=2e3,vr=2001;function w0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function A0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uf(){let s=xa("canvas");return s.style.display="block",s}var yd={},yr=null;function va(...s){let t="THREE."+s.shift();yr?yr("log",t,...s):console.log(t,...s)}function Ff(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=Ff(s);let t="THREE."+s.shift();if(yr)yr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Ff(s);let t="THREE."+s.shift();if(yr)yr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ca(...s){let t=s.join(" ");t in yd||(yd[t]=!0,jt(...s))}function Of(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[tl]:tl,[nl]:rl,[il]:il,[xr]:sl,[el]:el,[rl]:nl,[al]:al,[sl]:xr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,ha=Math.PI/180,_r=180/Math.PI;function ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function vu(s,t){return(s%t+t)%t}function R0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function C0(s,t,e){return s!==t?(e-s)/(t-s):0}function ua(s,t,e){return(1-e)*s+e*t}function P0(s,t,e,n){return ua(s,t,1-Math.exp(-e*n))}function I0(s,t=1){return t-Math.abs(vu(s,t*2)-t)}function L0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function D0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function N0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function U0(s,t){return s+Math.random()*(t-s)}function F0(s){return s*(.5-Math.random())}function O0(s){s!==void 0&&(_d=s);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function B0(s){return s*ha}function z0(s){return s*_r}function k0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function H0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function G0(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(s,t){if(t.constructor===Float32Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mu(s,t){if(t.constructor===Float32Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ws={DEG2RAD:ha,RAD2DEG:_r,generateUUID:ji,clamp:he,euclideanModulo:vu,mapLinear:R0,inverseLerp:C0,lerp:ua,damp:P0,pingpong:I0,smoothstep:L0,smootherstep:D0,randInt:N0,randFloat:U0,randFloatSpread:F0,seededRandom:O0,degToRad:B0,radToDeg:z0,isPowerOfTwo:k0,ceilPowerOfTwo:H0,floorPowerOfTwo:yu,setQuaternionFromProperEuler:G0,normalize:Mu,denormalize:_u},Au=class Au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Au.prototype.isVector2=!0;var lt=Au,$n=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var N=Ru,vh=new N,Md=new $n,Cu=class Cu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],_=i[7],E=i[2],T=i[5],y=i[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*M+l*T,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+d*E,r[4]=c*m+h*M+d*T,r[7]=c*g+h*_+d*y,r[2]=u*x+f*v+p*E,r[5]=u*m+f*M+p*T,r[8]=u*g+f*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var te=Cu,yh=new te,bd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let s={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ma]:{primaries:t,whitePoint:n,transfer:ga,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}var ue=V0();function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=xa("canvas")),js.width=t.width,js.height=t.height;let i=js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W0=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_h(i[a].image)):r.push(_h(i[a]))}else r=_h(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var X0=0,Mh=new N,Rn=class s extends yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xi,i=xi,r=gn,a=Ji,o=ui,l=Ln,c=s.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ji(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=au;Rn.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,E=(g+1)/2,T=(h+u)/4,y=(d+x)/4,S=(p+m)/4;return M>_&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=y/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=S/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=y/r,i=S/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var ke=Pu,hl=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ya=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q0,t,Y0)}lookAt(t,e,n){let i=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),as.crossVectors(n,On),as.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),as.crossVectors(n,On)),as.normalize(),Eo.crossVectors(On,as),i[0]=as.x,i[4]=Eo.x,i[8]=On.x,i[1]=as.y,i[5]=Eo.y,i[9]=On.y,i[2]=as.z,i[6]=Eo.z,i[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],_=n[11],E=n[15],T=i[0],y=i[4],S=i[8],L=i[12],I=i[1],D=i[5],O=i[9],W=i[13],U=i[2],H=i[6],X=i[10],G=i[14],J=i[3],V=i[7],Z=i[11],it=i[15];return r[0]=a*T+o*I+l*U+c*J,r[4]=a*y+o*D+l*H+c*V,r[8]=a*S+o*O+l*X+c*Z,r[12]=a*L+o*W+l*G+c*it,r[1]=h*T+d*I+u*U+f*J,r[5]=h*y+d*D+u*H+f*V,r[9]=h*S+d*O+u*X+f*Z,r[13]=h*L+d*W+u*G+f*it,r[2]=p*T+x*I+m*U+g*J,r[6]=p*y+x*D+m*H+g*V,r[10]=p*S+x*O+m*X+g*Z,r[14]=p*L+x*W+m*G+g*it,r[3]=v*T+M*I+_*U+E*J,r[7]=v*y+M*D+_*H+E*V,r[11]=v*S+M*O+_*X+E*Z,r[15]=v*L+M*W+_*G+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*u,M=o*f-c*d,_=o*u-l*d,E=a*f-c*h,T=a*u-l*h,y=a*d-o*h;return e*(x*v-m*M+g*_)-n*(p*v-m*E+g*T)+i*(p*M-x*E+g*y)-r*(p*_-x*T+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-i*a,_=e*c-r*a,E=n*l-i*o,T=n*c-r*o,y=i*c-r*l,S=h*x-d*p,L=h*m-u*p,I=h*g-f*p,D=d*m-u*x,O=d*g-f*x,W=u*g-f*m,U=v*W-M*O+_*D+E*I-T*L+y*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return t[0]=(o*W-l*O+c*D)*H,t[1]=(i*O-n*W-r*D)*H,t[2]=(x*y-m*T+g*E)*H,t[3]=(u*T-d*y-f*E)*H,t[4]=(l*I-a*W-c*L)*H,t[5]=(e*W-i*I+r*L)*H,t[6]=(m*_-p*y-g*M)*H,t[7]=(h*y-u*_+f*M)*H,t[8]=(a*O-o*I+c*S)*H,t[9]=(n*I-e*O-r*S)*H,t[10]=(p*T-x*_+g*v)*H,t[11]=(d*_-h*T-f*v)*H,t[12]=(o*L-a*D-l*S)*H,t[13]=(e*D-n*L+i*S)*H,t[14]=(x*M-p*E-m*v)*H,t[15]=(h*E-d*M+u*v)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,v=l*c,M=l*h,_=l*d,E=n.x,T=n.y,y=n.z;return i[0]=(1-(x+g))*E,i[1]=(f+_)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(u+g))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(p+M)*y,i[9]=(m-v)*y,i[10]=(1-(u+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qs.set(i[0],i[1],i[2]).length(),o=Qs.set(i[4],i[5],i[6]).length(),l=Qs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,d=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===vr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Zn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Zn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===vr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ll.prototype.isMatrix4=!0;var _e=Ll,Qs=new N,ni=new _e,q0=new N(0,0,0),Y0=new N(1,1,1),as=new N,Eo=new N,On=new N,Ed=new _e,Td=new $n,ai=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Z0=0,wd=new N,tr=new $n,zi=new _e,To=new N,Qr=new N,$0=new N,J0=new $n,Ad=new N(1,0,0),Rd=new N(0,1,0),Cd=new N(0,0,1),Pd={type:"added"},K0={type:"removed"},er={type:"childadded",child:null},bh={type:"childremoved",child:null},je=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new ai,n=new $n,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new te}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Qr,To,this.up):zi.lookAt(To,Qr,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),tr.setFromRotationMatrix(zi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),er.child=t,this.dispatchEvent(er),er.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,J0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new N(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var re=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Sh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=vu(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sh(a,r,t+1/3),this.g=Sh(a,r,t),this.b=Sh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ue.workingToColorSpace(Sn.copy(this),t),Math.round(he(Sn.r*255,0,255))*65536+Math.round(he(Sn.g*255,0,255))*256+Math.round(he(Sn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=nn){ue.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,i=Sn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(wo);let n=ua(os.h,wo.h,e),i=ua(os.s,wo.s,e),r=ua(os.l,wo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new It;It.NAMES=zf;var Ma=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Sr=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new N,ki=new N,Eh=new N,Hi=new N,nr=new N,ir=new N,Id=new N,Th=new N,wh=new N,Ah=new N,Rh=new ke,Ch=new ke,Ph=new ke,Wi=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ii.subVectors(i,e),ki.subVectors(n,e),Eh.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(ki),l=ii.dot(Eh),c=ki.dot(ki),h=ki.dot(Eh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),ki.subVectors(t,e),ii.cross(ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ii.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;nr.subVectors(i,n),ir.subVectors(r,n),Th.subVectors(t,n);let l=nr.dot(Th),c=ir.dot(Th);if(l<=0&&c<=0)return e.copy(n);wh.subVectors(t,i);let h=nr.dot(wh),d=ir.dot(wh);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(nr,a);Ah.subVectors(t,r);let f=nr.dot(Ah),p=ir.dot(Ah);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ir,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Id.subVectors(r,i),o=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Id,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Ro.subVectors(this.max,ta),sr.subVectors(t.a,ta),rr.subVectors(t.b,ta),ar.subVectors(t.c,ta),ls.subVectors(rr,sr),cs.subVectors(ar,rr),Ps.subVectors(sr,ar);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ps.y,Ps.x,0];return!Ih(e,sr,rr,ar,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,sr,rr,ar,Ro))?!1:(Co.crossVectors(ls,cs),e=[Co.x,Co.y,Co.z],Ih(e,sr,rr,ar,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new N,new N,new N,new N,new N,new N,new N,new N],si=new N,Ao=new _i,sr=new N,rr=new N,ar=new N,ls=new N,cs=new N,Ps=new N,ta=new N,Ro=new N,Co=new N,Is=new N;function Ih(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Is.fromArray(s,r);let o=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ke=new N,Po=new lt,Q0=0,de=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_u(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.array)}};var ba=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sa=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},tm=new _i,ea=new N,Lh=new N,Yi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ea,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(Lh)),this.expandByPoint(ea.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,Yn=new _e,Dh=new je,or=new N,Bn=new _i,na=new _i,fn=new N,xe=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(w0(t)?Sa:ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Bn.min,na.min),Bn.expandByPoint(fn),fn.addVectors(Bn.max,na.max),Bn.expandByPoint(fn)):(Bn.expandByPoint(na.min),Bn.expandByPoint(na.max))}Bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),fn.add(or)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;let h=new N,d=new N,u=new N,f=new lt,p=new lt,x=new lt,m=new N,g=new N;function v(L,I,D){c[L]=c[I]=c[D]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),o[L].add(m),o[I].add(m),o[D].add(m),l[L].add(g),l[I].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,I=M.length;L<I;++L){let D=M[L],O=D.start,W=D.count;for(let U=O,H=O+W;U<H;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new N,E=new N,T=new N,y=new N;function S(L){T.fromBufferAttribute(i,L),y.copy(T);let I=o[L];_.copy(I),_.sub(T.multiplyScalar(T.dot(I))).normalize(),E.crossVectors(y,I);let O=E.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,O)}for(let L=0,I=n.count;L<I;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new de(u,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ld(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ji()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var An=new N,Er=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?_c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_u(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.data.array)}},Nh=new N,nm=new N,im=new te,ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nh.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Nh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),i=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,Mi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=vs,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bi=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,ia=new N,cr=new N,hr=new N,ur=new lt,sa=new lt,kf=new _e,Io=new N,ra=new N,Lo=new N,Dd=new lt,Uh=new lt,Nd=new lt,oi=class extends je{constructor(t=new bi){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Er(n,3,0,!1)),lr.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Do(Io.set(-.5,-.5,0),hr,a,cr,i,r),Do(ra.set(.5,-.5,0),hr,a,cr,i,r),Do(Lo.set(.5,.5,0),hr,a,cr,i,r),Dd.set(0,0),Uh.set(1,0),Nd.set(1,1);let o=t.ray.intersectTriangle(Io,ra,Lo,!1,ia);if(o===null&&(Do(ra.set(-.5,.5,0),hr,a,cr,i,r),Uh.set(0,1),o=t.ray.intersectTriangle(Io,Lo,ra,!1,ia),o===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:Wi.getInterpolation(ia,Io,ra,Lo,Dd,Uh,Nd,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Do(s,t,e,n,i,r){ur.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(sa.x=r*ur.x-i*ur.y,sa.y=i*ur.x+r*ur.y):sa.copy(ur),s.copy(t),s.x+=sa.x,s.y+=sa.y,s.applyMatrix4(kf)}var Vi=new N,Fh=new N,No=new N,Uo=new N,Ta=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fh.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Uo.dot(this.direction),l=-Uo.dot(No),c=Uo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fh).addScaledVector(No,u),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(l),E=Math.abs(c),T=Math.abs(h),y,S,L,I,D,O,W,U,H,X,G,J;if(_>=E&&_>=T?(L=l,O=d,H=p,J=g,l>=0?(y=c,S=h,I=u,D=f,W=x,U=m,X=v,G=M):(y=h,S=c,I=f,D=u,W=m,U=x,X=M,G=v)):E>=T?(L=c,O=u,H=x,J=v,c>=0?(y=h,S=l,I=f,D=d,W=m,U=p,X=M,G=g):(y=l,S=h,I=d,D=f,W=p,U=m,X=g,G=M)):(L=h,O=f,H=m,J=M,h>=0?(y=l,S=c,I=d,D=u,W=p,U=x,X=g,G=v):(y=c,S=l,I=u,D=d,W=x,U=p,X=v,G=g)),L===0)return null;let V=y/L,Z=S/L,it=1/L,Ut=I-V*O,zt=D-Z*O,j=W-V*H,bt=U-Z*H,Lt=X-V*J,Xt=G-Z*J,vt=Lt*bt-Xt*j,Ht=Ut*Xt-zt*Lt,Ee=j*zt-bt*Ut;if(i){if(vt<0||Ht<0||Ee<0)return null}else if((vt<0||Ht<0||Ee<0)&&(vt>0||Ht>0||Ee>0))return null;let qt=vt+Ht+Ee;if(qt===0)return null;let ee=it*(vt*O+Ht*H+Ee*J);return(qt>0?ee<0:ee>0)?null:this.at(ee/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ud=new _e,Ls=new Ta,Fo=new Yi,Fd=new N,Oo=new N,Bo=new N,zo=new N,Oh=new N,ko=new N,Od=new N,Ho=new N,kt=class extends je{constructor(t=new xe,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Oh.fromBufferAttribute(d,t),a?ko.addScaledVector(Oh,h):ko.addScaledVector(Oh.sub(e),h))}e.add(ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Fo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Fo,Fd)===null||Ls.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Ud.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let T=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);i=Go(this,g,t,n,c,h,d,T,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);i=Go(this,a,t,n,c,h,d,v,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let T=_,y=_+1,S=_+2;i=Go(this,g,t,n,c,h,d,T,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;i=Go(this,a,t,n,c,h,d,v,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function rm(s,t,e,n,i,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===xs,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:s}}function Go(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Oo),s.getVertexPosition(l,Bo),s.getVertexPosition(c,zo);let h=rm(s,t,e,n,Oo,Bo,zo,Od);if(h){let d=new N;Wi.getBarycoord(Od,Oo,Bo,zo,d),i&&(h.uv=Wi.getInterpolatedAttribute(i,o,l,c,d,new lt)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,o,l,c,d,new lt)),a&&(h.normal=Wi.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Wi.getNormal(Oo,Bo,zo,u.normal),h.face=u,h.barycoord=d}return h}var Ns=class extends Rn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=pn,h=pn,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new _e,Bd=new _e,Vo=[],zd=new _i,am=new _e,aa=new kt,oa=new Yi,wa=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),zd.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(zd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),oa.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,dr),Bd.multiplyMatrices(n,dr),aa.matrixWorld=Bd,aa.raycast(t,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(i*this.count),i,this.count,zl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new Yi,om=new lt(.5,.5),Wo=new N,ds=class{constructor(t=new ri,e=new ri,n=new ri,i=new ri,r=new ri,a=new ri){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(i[0].setComponents(c-a,f-h,g-p,E-v).normalize(),i[1].setComponents(c+a,f+h,g+p,E+v).normalize(),i[2].setComponents(c+o,f+d,g+x,E+M).normalize(),i[3].setComponents(c-o,f-d,g-x,E-M).normalize(),n)i[4].setComponents(l,u,m,_).normalize(),i[5].setComponents(c-l,f-u,g-m,E-_).normalize();else if(i[4].setComponents(c-l,f-u,g-m,E-_).normalize(),e===Zn)i[5].setComponents(c+l,f+u,g+m,E+_).normalize();else if(e===vr)i[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=om.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Wo.x=i.normal.x>0?t.max.x:t.min.x,Wo.y=i.normal.y>0?t.max.y:t.min.y,Wo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kd=new _e,dl=class s{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ds),n[i].setFromProjectionMatrix(kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ds),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var fl=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new _e,qh=new Ta,Xo=new Yi,qo=new N,wr=class extends je{constructor(t=new xe,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(i),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Hd.copy(i).invert(),qh.copy(t.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);qo.fromBufferAttribute(d,m),Gd(qo,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)qo.fromBufferAttribute(d,p),Gd(qo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gd(s,t,e,n,i,r,a){let o=qh.distanceSqToPoint(s);if(o<e){let l=new N;qh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Aa=class extends Rn{constructor(t=[],e=Gs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Us=class extends Rn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Rn{constructor(t,e,n=hi,i,r,a,o=pn,l=pn,c,h=qi,d=1){if(h!==qi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ra=class extends Zi{constructor(t,e=hi,n=Gs,i,r,a=pn,o=pn,l,c=qi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ca=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function p(x,m,g,v,M,_,E,T,y,S,L){let I=_/y,D=E/S,O=_/2,W=E/2,U=T/2,H=y+1,X=S+1,G=0,J=0,V=new N;for(let Z=0;Z<X;Z++){let it=Z*D-W;for(let Ut=0;Ut<H;Ut++){let zt=Ut*I-O;V[x]=zt*v,V[m]=it*M,V[g]=U,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=T>0?1:-1,h.push(V.x,V.y,V.z),d.push(Ut/y),d.push(1-Z/S),G+=1}}for(let Z=0;Z<S;Z++)for(let it=0;it<y;it++){let Ut=u+it+H*Z,zt=u+it+H*(Z+1),j=u+(it+1)+H*(Z+1),bt=u+(it+1)+H*Z;l.push(Ut,zt,bt),l.push(zt,j,bt),J+=6}o.addGroup(f,J,L),f+=J,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pa=class s extends xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,x=i+1,m=new N,g=new N;for(let v=0;v<=p;v++){let M=0,_=0,E=0,T=0;if(v<=n){let L=v/n,I=L*Math.PI/2;_=-h-t*Math.cos(I),E=t*Math.sin(I),T=-t*Math.cos(I),M=L*d}else if(v<=n+r){let L=(v-n)/r;_=-h+L*e,E=t,T=0,M=d+L*u}else{let L=(v-n-r)/n,I=L*Math.PI/2;_=h+t*Math.sin(I),E=t*Math.cos(I),T=t*Math.sin(I),M=d+u+L*d}let y=Math.max(0,Math.min(1,M/f)),S=0;v===0?S=.5/i:v===p&&(S=-.5/i);for(let L=0;L<=i;L++){let I=L/i,D=I*Math.PI*2,O=Math.sin(D),W=Math.cos(D);g.x=-E*W,g.y=_,g.z=E*O,o.push(g.x,g.y,g.z),m.set(-E*W,T,E*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+S,y)}if(v>0){let L=(v-1)*x;for(let I=0;I<i;I++){let D=L+I,O=L+I+1,W=v*x+I,U=v*x+I+1;a.push(D,O,W),a.push(O,U,W)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cn=class s extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jn=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function v(){let _=new N,E=new N,T=0,y=(e-t)/n;for(let S=0;S<=r;S++){let L=[],I=S/r,D=I*(e-t)+t;for(let O=0;O<=i;O++){let W=O/i,U=W*l+o,H=Math.sin(U),X=Math.cos(U);E.x=D*H,E.y=-I*n+m,E.z=D*X,d.push(E.x,E.y,E.z),_.set(H,y,X).normalize(),u.push(_.x,_.y,_.z),f.push(W,1-I),L.push(p++)}x.push(L)}for(let S=0;S<i;S++)for(let L=0;L<r;L++){let I=x[L][S],D=x[L+1][S],O=x[L+1][S+1],W=x[L][S+1];(t>0||L!==0)&&(h.push(I,D,W),T+=3),(e>0||L!==r-1)&&(h.push(D,O,W),T+=3)}c.addGroup(g,T,0),g+=T}function M(_){let E=p,T=new lt,y=new N,S=0,L=_===!0?t:e,I=_===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=i;O++){let U=O/i*l+o,H=Math.cos(U),X=Math.sin(U);y.x=L*X,y.y=m*I,y.z=L*H,d.push(y.x,y.y,y.z),u.push(0,I,0),T.x=H*.5+.5,T.y=X*.5*I+.5,f.push(T.x,T.y),p++}for(let O=0;O<i;O++){let W=E+O,U=D+O;_===!0?h.push(U,U+1,W):h.push(U+1,U,W),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class s extends Jn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ar=class s extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new N,_=new N,E=new N;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],_),f(e[T+2],E),l(M,_,E,v)}function l(v,M,_,E){let T=E+1,y=[];for(let S=0;S<=T;S++){y[S]=[];let L=v.clone().lerp(_,S/T),I=M.clone().lerp(_,S/T),D=T-S;for(let O=0;O<=D;O++)O===0&&S===T?y[S][O]=L:y[S][O]=L.clone().lerp(I,O/D)}for(let S=0;S<T;S++)for(let L=0;L<2*(T-S)-1;L++){let I=Math.floor(L/2);L%2===0?(u(y[S][I+1]),u(y[S+1][I]),u(y[S][I])):(u(y[S][I+1]),u(y[S+1][I+1]),u(y[S+1][I]))}}function c(v){let M=new N;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new N;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(_,1-E)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],E=a[v+4],T=Math.max(M,_,E),y=Math.min(M,_,E);T>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new N,M=new N,_=new N,E=new N,T=new lt,y=new lt,S=new lt;for(let L=0,I=0;L<r.length;L+=9,I+=6){v.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),T.set(a[I+0],a[I+1]),y.set(a[I+2],a[I+3]),S.set(a[I+4],a[I+5]),E.copy(v).add(M).add(_).divideScalar(3);let D=m(E);x(T,I+0,v,D),x(y,I+2,M,D),x(S,I+4,_,D)}}function x(v,M,_,E){E<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Ia=class s extends Ar{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new lt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new _e;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends zn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends Rr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Vd=new N,Wd=new N,Bh=new bu,zh=new bu,kh=new bu,Cr=class extends zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Wd.subVectors(i[0],i[1]).add(i[0]),c=Wd);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Vd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),zh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),kh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),zh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),kh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Bh.calc(l),zh.calc(l),kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function lm(s,t){let e=1-s;return e*e*t}function cm(s,t){return 2*(1-s)*s*t}function hm(s,t){return s*s*t}function da(s,t,e,n){return lm(s,t)+cm(s,e)+hm(s,n)}function um(s,t){let e=1-s;return e*e*e*t}function dm(s,t){let e=1-s;return 3*e*e*s*t}function fm(s,t){return 3*(1-s)*s*s*t}function pm(s,t){return s*s*s*t}function fa(s,t,e,n,i){return um(s,t)+dm(s,e)+fm(s,n)+pm(s,i)}var La=class extends zn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,i.x,r.x,a.x,o.x),fa(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends zn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,i.x,r.x,a.x,o.x),fa(t,i.y,r.y,a.y,o.y),fa(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends zn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends zn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(da(t,i.x,r.x,a.x),da(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends zn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(da(t,i.x,r.x,a.x),da(t,i.y,r.y,a.y),da(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Xd(o,l.x,c.x,h.x,d.x),Xd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:Cr,CubicBezierCurve:La,CubicBezierCurve3:ml,EllipseCurve:Rr,LineCurve:Da,LineCurve3:gl,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Ua,SplineCurve:Fa}),vl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new xl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},fs=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Da(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Na(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new La(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Rr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kn=class extends fs{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new fs().fromJSON(i))}return this}};function mm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Hf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_m(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<i;u+=e){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Oa(r,a,e,o,l,c,0),a}function Hf(s,t,e,n,i){let r;if(i===Im(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=qd(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qd(a/n|0,s[a],s[a+1],r);return r&&Pr(r,r.next)&&(za(r),r=r.next),r}function Fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||qe(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oa(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Tm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?xm(s,n,i,r):gm(s)){t.push(l.i,s.i,c.i),za(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=vm(Fs(s),t),Oa(s,t,e,n,i,r,2)):a===2&&ym(s,t,e,n,i,r):Oa(Fs(s),t,e,n,i,r,1);break}}}function gm(s){let t=s.prev,e=s,n=s.next;if(qe(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&la(i,o,r,l,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(s,t,e,n){let i=s.prev,r=s,a=s.next;if(qe(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=Yh(f,p,t,e,n),v=Yh(x,m,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&la(o,h,l,d,c,u,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&la(o,h,l,d,c,u,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&la(o,h,l,d,c,u,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&la(o,h,l,d,c,u,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Pr(n,i)&&Vf(n,e,e.next,i)&&Ba(n,i)&&Ba(i,n)&&(t.push(n.i,e.i,i.i),za(e),za(e.next),e=s=i),e=e.next}while(e!==s);return Fs(e)}function ym(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rm(a,o)){let l=Wf(a,o);a=Fs(a,a.next),l=Fs(l,l.next),Oa(a,t,e,n,i,r,0),Oa(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function _m(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Hf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Am(c))}i.sort(Mm);for(let r=0;r<i.length;r++)e=bm(i[r],e);return e}function Mm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function bm(s,t){let e=Sm(s,t);if(!e)return t;let n=Wf(e,s);return Fs(n,n.next),Fs(e,e.next)}function Sm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Pr(s,e))return e;do{if(Pr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Gf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ba(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Em(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Em(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function Tm(s,t,e,n){let i=s;do i.z===0&&(i.z=Yh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wm(i)}function wm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Yh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Am(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function la(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Gf(s,t,e,n,i,r,a,o)}function Rm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Cm(s,t)&&(Ba(s,t)&&Ba(t,s)&&Pm(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||Pr(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Pr(s,t){return s.x===t.x&&s.y===t.y}function Vf(s,t,e,n){let i=Zo(qe(s,t,e)),r=Zo(qe(s,t,n)),a=Zo(qe(e,n,s)),o=Zo(qe(e,n,t));return!!(i!==r&&a!==o||i===0&&Yo(s,e,t)||r===0&&Yo(s,n,t)||a===0&&Yo(e,s,n)||o===0&&Yo(e,t,n))}function Yo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zo(s){return s>0?1:s<0?-1:0}function Cm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ba(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function Pm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Wf(s,t){let e=Zh(s.i,s.x,s.y),n=Zh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qd(s,t,e,n){let i=Zh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function za(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var $h=class{static triangulate(t,e,n=2){return mm(t,e,n)}},vi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Yd(t),Zd(n,t);let a=t.length;e.forEach(Yd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Zd(n,e[l]);let o=$h.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Zd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Si=class s extends xe{constructor(t=new kn([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lm,M,_=!1,E,T,y,S;if(g){M=g.getSpacedPoints(h),_=!0,u=!1;let ut=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ut),T=new N,y=new N,S=new N}u||(m=0,f=0,p=0,x=0);let L=o.extractPoints(c),I=L.shape,D=L.holes;if(!vi.isClockWise(I)){I=I.reverse();for(let ut=0,wt=D.length;ut<wt;ut++){let St=D[ut];vi.isClockWise(St)&&(D[ut]=St.reverse())}}function W(ut){let St=10000000000000001e-36,Bt=ut[0];for(let Et=1;Et<=ut.length;Et++){let P=Et%ut.length,A=ut[P],k=A.x-Bt.x,q=A.y-Bt.y,K=k*k+q*q,R=Math.max(Math.abs(A.x),Math.abs(A.y),Math.abs(Bt.x),Math.abs(Bt.y)),ht=St*R*R;if(K<=ht){ut.splice(P,1),Et--;continue}Bt=A}}W(I),D.forEach(W);let U=D.length,H=I;for(let ut=0;ut<U;ut++){let wt=D[ut];I=I.concat(wt)}function X(ut,wt,St){return wt||Qt("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(wt,St)}let G=I.length;function J(ut,wt,St){let Bt,Et,P,A=ut.x-wt.x,k=ut.y-wt.y,q=St.x-ut.x,K=St.y-ut.y,R=A*A+k*k,ht=A*K-k*q;if(Math.abs(ht)>Number.EPSILON){let mt=Math.sqrt(R),xt=Math.sqrt(q*q+K*K),nt=wt.x-k/mt,gt=wt.y+A/mt,dt=St.x-K/xt,At=St.y+q/xt,C=((dt-nt)*K-(At-gt)*q)/(A*K-k*q);Bt=nt+A*C-ut.x,Et=gt+k*C-ut.y;let b=Bt*Bt+Et*Et;if(b<=2)return new lt(Bt,Et);P=Math.sqrt(b/2)}else{let mt=!1;A>Number.EPSILON?q>Number.EPSILON&&(mt=!0):A<-Number.EPSILON?q<-Number.EPSILON&&(mt=!0):Math.sign(k)===Math.sign(K)&&(mt=!0),mt?(Bt=-k,Et=A,P=Math.sqrt(R)):(Bt=A,Et=k,P=Math.sqrt(R/2))}return new lt(Bt/P,Et/P)}let V=[];for(let ut=0,wt=H.length,St=wt-1,Bt=ut+1;ut<wt;ut++,St++,Bt++)St===wt&&(St=0),Bt===wt&&(Bt=0),V[ut]=J(H[ut],H[St],H[Bt]);let Z=[],it,Ut=V.concat();for(let ut=0,wt=U;ut<wt;ut++){let St=D[ut];it=[];for(let Bt=0,Et=St.length,P=Et-1,A=Bt+1;Bt<Et;Bt++,P++,A++)P===Et&&(P=0),A===Et&&(A=0),it[Bt]=J(St[Bt],St[P],St[A]);Z.push(it),Ut=Ut.concat(it)}let zt;if(m===0)zt=vi.triangulateShape(H,D);else{let ut=[],wt=[];for(let St=0;St<m;St++){let Bt=St/m,Et=f*Math.cos(Bt*Math.PI/2),P=p*Math.sin(Bt*Math.PI/2)+x;for(let A=0,k=H.length;A<k;A++){let q=X(H[A],V[A],P);Ht(q.x,q.y,-Et),Bt===0&&ut.push(q)}for(let A=0,k=U;A<k;A++){let q=D[A];it=Z[A];let K=[];for(let R=0,ht=q.length;R<ht;R++){let mt=X(q[R],it[R],P);Ht(mt.x,mt.y,-Et),Bt===0&&K.push(mt)}Bt===0&&wt.push(K)}}zt=vi.triangulateShape(ut,wt)}let j=zt.length,bt=p+x;for(let ut=0;ut<G;ut++){let wt=u?X(I[ut],Ut[ut],bt):I[ut];_?(y.copy(E.normals[0]).multiplyScalar(wt.x),T.copy(E.binormals[0]).multiplyScalar(wt.y),S.copy(M[0]).add(y).add(T),Ht(S.x,S.y,S.z)):Ht(wt.x,wt.y,0)}for(let ut=1;ut<=h;ut++)for(let wt=0;wt<G;wt++){let St=u?X(I[wt],Ut[wt],bt):I[wt];_?(y.copy(E.normals[ut]).multiplyScalar(St.x),T.copy(E.binormals[ut]).multiplyScalar(St.y),S.copy(M[ut]).add(y).add(T),Ht(S.x,S.y,S.z)):Ht(St.x,St.y,d/h*ut)}for(let ut=m-1;ut>=0;ut--){let wt=ut/m,St=f*Math.cos(wt*Math.PI/2),Bt=p*Math.sin(wt*Math.PI/2)+x;for(let Et=0,P=H.length;Et<P;Et++){let A=X(H[Et],V[Et],Bt);Ht(A.x,A.y,d+St)}for(let Et=0,P=D.length;Et<P;Et++){let A=D[Et];it=Z[Et];for(let k=0,q=A.length;k<q;k++){let K=X(A[k],it[k],Bt);_?Ht(K.x,K.y+M[h-1].y,M[h-1].x+St):Ht(K.x,K.y,d+St)}}}Lt(),Xt();function Lt(){let ut=i.length/3;if(u){let wt=0,St=G*wt;for(let Bt=0;Bt<j;Bt++){let Et=zt[Bt];Ee(Et[2]+St,Et[1]+St,Et[0]+St)}wt=h+m*2,St=G*wt;for(let Bt=0;Bt<j;Bt++){let Et=zt[Bt];Ee(Et[0]+St,Et[1]+St,Et[2]+St)}}else{for(let wt=0;wt<j;wt++){let St=zt[wt];Ee(St[2],St[1],St[0])}for(let wt=0;wt<j;wt++){let St=zt[wt];Ee(St[0]+G*h,St[1]+G*h,St[2]+G*h)}}n.addGroup(ut,i.length/3-ut,0)}function Xt(){let ut=i.length/3,wt=0;vt(H,wt),wt+=H.length;for(let St=0,Bt=D.length;St<Bt;St++){let Et=D[St];vt(Et,wt),wt+=Et.length}n.addGroup(ut,i.length/3-ut,1)}function vt(ut,wt){let St=ut.length;for(;--St>=0;){let Bt=St,Et=St-1;Et<0&&(Et=ut.length-1);for(let P=0,A=h+m*2;P<A;P++){let k=G*P,q=G*(P+1),K=wt+Bt+k,R=wt+Et+k,ht=wt+Et+q,mt=wt+Bt+q;qt(K,R,ht,mt)}}}function Ht(ut,wt,St){l.push(ut),l.push(wt),l.push(St)}function Ee(ut,wt,St){ee(ut),ee(wt),ee(St);let Bt=i.length/3,Et=v.generateTopUV(n,i,Bt-3,Bt-2,Bt-1);ne(Et[0]),ne(Et[1]),ne(Et[2])}function qt(ut,wt,St,Bt){ee(ut),ee(wt),ee(Bt),ee(wt),ee(St),ee(Bt);let Et=i.length/3,P=v.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);ne(P[0]),ne(P[1]),ne(P[3]),ne(P[1]),ne(P[2]),ne(P[3])}function ee(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function ne(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xl[i.type]().fromJSON(i)),new s(n,t.options)}},Lm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new lt(r,a),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-d),new lt(u,1-p),new lt(x,1-g)]:[new lt(o,1-l),new lt(h,1-d),new lt(f,1-p),new lt(m,1-g)]}};function Dm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ei=class s extends Ar{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ti=class s extends xe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=he(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new N,u=new lt,f=new N,p=new N,x=new N,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,_=Math.sin(M),E=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*_,d.y=t[T].y,d.z=t[T].x*E,a.push(d.x,d.y,d.z),u.x=v/e,u.y=T/(t.length-1),o.push(u.x,u.y);let y=l[3*T+0]*_,S=l[3*T+1],L=l[3*T+0]*E;c.push(y,S,L)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,E=_,T=_+t.length,y=_+t.length+1,S=_+1;r.push(E,T,S),r.push(y,S,T)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},wi=class s extends Ar{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ge=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let _=M*d-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;f.push(M,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Os=class s extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new N,p=new lt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,_=v+n+1,E=v+n+2,T=v+1;o.push(M,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ka=class s extends xe{constructor(t=new kn([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Zt(i,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2));function c(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;vi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];vi.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=vi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],M=v[0]+d,_=v[1]+d,E=v[2]+d;n.push(M,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Nm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Nm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var sn=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,_=a+M*o,E=t*Math.cos(_),T=Math.sqrt(t*t-E*E),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let L=S/e,I=i+L*r;d.x=-T*Math.cos(I),d.y=E,d.z=T*Math.sin(I),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(L+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(M,_,T),(g!==n-1||l<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ci=class s extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new N,f=new N,p=new N;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ha=class s extends xe{constructor(t=new Ua(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new lt,h=new N,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let T=0;T<=i;T++){let y=T/i*Math.PI*2,S=Math.sin(y),L=-Math.cos(y);l.x=L*_.x+S*E.x,l.y=L*_.y+S*E.y,l.z=L*_.z+S*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){let E=(i+1)*(M-1)+(_-1),T=(i+1)*M+(_-1),y=(i+1)*M+_,S=(i+1)*(M-1)+_;p.push(E,T,S),p.push(T,y,S)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if($d(i))i.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($d(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Tn(s){let t={};for(let e=0;e<s.length;e++){let n=Xs(s[e]);for(let i in n)t[i]=n[i]}return t}function $d(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Um(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Su(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Gn={clone:Xs,merge:Tn},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ir=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qe=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yl=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wh:r=t,o=2*e-n;break;case Xh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:a=t,l=2*n-e;break;case Xh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+_*a[d+E];return r}},bl=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Sl=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},El=class extends ps{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],M=d[g+1],_=t*u+p*2,E=h[_],T=h[_+1],y=zm(n,e,v,E,i);r[p]=Xf(y,x,M,T,m)}return r}};function Xf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Bm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function zm(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Xf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Bm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),$o(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new El(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case Gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;$o(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;$o(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&A0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,$o(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Jd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Kd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ll;var ms=class extends Hn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=pa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Tl.prototype.ValueTypeName="color";var wl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};wl.prototype.ValueTypeName="number";var Al=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Hn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=pa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Va=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hh=new _e,jd=new N,Qd=new N,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new N,Ko=new $n,gi=new N,Xa=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,Ko,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Jo,Ko,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new N,tf=new lt,ef=new lt,En=class extends Xa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jh=class extends Wa{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},qa=class extends Lr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Bs=class extends Xa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kh=class extends Wa{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ya=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var pr=-90,mr=1,Dr=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new En(pr,mr,t,e);i.layers=this.layers,this.add(i);let r=new En(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new En(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new En(pr,mr,t,e);o.layers=this.layers,this.add(o);let l=new En(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new En(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Il=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Za=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=km.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function km(){this._document.hidden===!1&&this.reset()}var Eu="\\[\\]\\.:\\/",Hm=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",Gm="[^"+Eu.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Wm=/(WCOD+)?/.source.replace("WCOD",Gm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Ym=new RegExp("^"+Vm+Wm+Xm+qm+"$"),Zm=["material","materials","bones","map"],jh=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=Ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=jh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Iu=class Iu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Iu.prototype.isMatrix2=!0;var Qh=Iu;function wu(s,t,e,n){let i=$m(n);switch(e){case uu:return s*t;case zl:return s*t/i.components*i.byteLength;case kl:return s*t/i.components*i.byteLength;case ys:return s*t*2/i.components*i.byteLength;case Hl:return s*t*2/i.components*i.byteLength;case du:return s*t*3/i.components*i.byteLength;case ui:return s*t*4/i.components*i.byteLength;case Gl:return s*t*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(s,16)*Math.max(t,8)/4;case Vl:case Xl:return Math.max(s,8)*Math.max(t,8)/2;case Yl:case Zl:case Jl:case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $l:case ao:case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oo:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(s){switch(s){case Ln:case ou:return{byteLength:1,components:1};case Fr:case lu:case an:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case hi:case Fl:case Kn:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function tg(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,jg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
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
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform float backgroundBlurriness;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,lv=`#define DISTANCE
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
}`,cv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,Mv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,Ev=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Av=`#define TOON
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
}`,Rv=`uniform float size;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Lv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:eg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:ag,aomap_fragment:og,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:yg,color_fragment:_g,color_pars_fragment:Mg,color_pars_vertex:bg,color_vertex:Sg,common:Eg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:wg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Pg,colorspace_pars_fragment:Ig,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:kg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:$g,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:jg,lights_fragment_begin:Qg,lights_fragment_maps:tx,lights_fragment_end:ex,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:hx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:dx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:vx,normal_fragment_maps:yx,normal_pars_fragment:_x,normal_pars_vertex:Mx,normal_vertex:bx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ax,opaque_fragment:Rx,packing:Cx,premultiplied_alpha_fragment:Px,project_vertex:Ix,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:zx,skinbase_vertex:kx,skinning_pars_vertex:Hx,skinning_vertex:Gx,skinnormal_vertex:Vx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:Yx,transmission_fragment:Zx,transmission_pars_fragment:$x,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:jx,worldpos_vertex:Qx,background_vert:tv,background_frag:ev,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:av,depth_frag:ov,distance_vert:lv,distance_frag:cv,equirect_vert:hv,equirect_frag:uv,linedashed_vert:dv,linedashed_frag:fv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:vv,meshmatcap_frag:yv,meshnormal_vert:_v,meshnormal_frag:Mv,meshphong_vert:bv,meshphong_frag:Sv,meshphysical_vert:Ev,meshphysical_frag:Tv,meshtoon_vert:wv,meshtoon_frag:Av,points_vert:Rv,points_frag:Cv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Lv,sprite_frag:Dv},Nt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ci={basic:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Tn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Tn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Tn([Nt.points,Nt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Tn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Tn([Nt.common,Nt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Tn([Nt.sprite,Nt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Tn([Nt.common,Nt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Tn([Nt.lights,Nt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ci.physical={uniforms:Tn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Mc={r:0,b:0,g:0},Nv=new _e,mp=new te;mp.set(-1,0,0,0,1,0,0,0,1);function Uv(s,t,e,n,i,r){let a=new It(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(v){let M=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new kt(new Ce(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Xs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==Se,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new kt(new Ge(2,2),new Le({name:"BackgroundMaterial",uniforms:Xs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Mc,Su(s)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Fv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(D,O,W,U,H){let X=!1,G=d(D,U,W,O);r!==G&&(r=G,c(r.object)),X=f(D,U,W,H),X&&p(D,U,W,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(D,O,W,U),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,O,W,U){let H=U.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let G=D.isInstancedMesh===!0?D.id:0,J=X[G];J===void 0&&(J={},X[G]=J);let V=J[W.id];V===void 0&&(V={},J[W.id]=V);let Z=V[H];return Z===void 0&&(Z=u(l()),V[H]=Z),Z}function u(D){let O=[],W=[],U=[];for(let H=0;H<e;H++)O[H]=0,W[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,O,W,U){let H=r.attributes,X=O.attributes,G=0,J=W.getAttributes();for(let V in J)if(J[V].location>=0){let it=H[V],Ut=X[V];if(Ut===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Ut=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Ut=D.instanceColor)),it===void 0||it.attribute!==Ut||Ut&&it.data!==Ut.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function p(D,O,W,U){let H={},X=O.attributes,G=0,J=W.getAttributes();for(let V in J)if(J[V].location>=0){let it=X[V];it===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let Ut={};Ut.attribute=it,it&&it.data&&(Ut.data=it.data),H[V]=Ut,G++}r.attributes=H,r.attributesNum=G,r.index=U}function x(){let D=r.newAttributes;for(let O=0,W=D.length;O<W;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let W=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;W[D]=1,U[D]===0&&(s.enableVertexAttribArray(D),U[D]=1),H[D]!==O&&(s.vertexAttribDivisor(D,O),H[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let W=0,U=O.length;W<U;W++)O[W]!==D[W]&&(s.disableVertexAttribArray(W),O[W]=0)}function M(D,O,W,U,H,X,G){G===!0?s.vertexAttribIPointer(D,O,W,H,X):s.vertexAttribPointer(D,O,W,U,H,X)}function _(D,O,W,U){x();let H=U.attributes,X=W.getAttributes(),G=O.defaultAttributeValues;for(let J in X){let V=X[J];if(V.location>=0){let Z=H[J];if(Z===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let it=Z.normalized,Ut=Z.itemSize,zt=t.get(Z);if(zt===void 0)continue;let j=zt.buffer,bt=zt.type,Lt=zt.bytesPerElement,Xt=bt===s.INT||bt===s.UNSIGNED_INT||Z.gpuType===Fl;if(Z.isInterleavedBufferAttribute){let vt=Z.data,Ht=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ee=Z.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let qt=0;qt<V.locationSize;qt++)g(V.location+qt,vt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let qt=0;qt<V.locationSize;qt++)m(V.location+qt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let qt=0;qt<V.locationSize;qt++)M(V.location+qt,Ut/V.locationSize,bt,it,Ht*Lt,(Ee+Ut/V.locationSize*qt)*Lt,Xt)}else{if(Z.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)g(V.location+vt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let vt=0;vt<V.locationSize;vt++)m(V.location+vt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let vt=0;vt<V.locationSize;vt++)M(V.location+vt,Ut/V.locationSize,bt,it,Ut*Lt,Ut/V.locationSize*vt*Lt,Xt)}}else if(G!==void 0){let it=G[J];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(V.location,it);break;case 3:s.vertexAttrib3fv(V.location,it);break;case 4:s.vertexAttrib4fv(V.location,it);break;default:s.vertexAttrib1fv(V.location,it)}}}}v()}function E(){L();for(let D in n){let O=n[D];for(let W in O){let U=O[W];for(let H in U){let X=U[H];for(let G in X)h(X[G].object),delete X[G];delete U[H]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let W in O){let U=O[W];for(let H in U){let X=U[H];for(let G in X)h(X[G].object),delete X[G];delete U[H]}}delete n[D.id]}function y(D){for(let O in n){let W=n[O];for(let U in W){let H=W[U];if(H[D.id]===void 0)continue;let X=H[D.id];for(let G in X)h(X[G].object),delete X[G];delete H[D.id]}}}function S(D){for(let O in n){let W=n[O],U=D.isInstancedMesh===!0?D.id:0,H=W[U];if(H!==void 0){for(let X in H){let G=H[X];for(let J in G)h(G[J].object),delete G[J];delete H[X]}delete W[U],Object.keys(W).length===0&&delete n[O]}}}function L(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Ov(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==ui&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ln&&y!==Kn&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:T}}function zv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ri,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,u,M,f);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ho=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Aa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ce(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:$i});r.uniforms.tEquirect.value=e;let a=new kt(i,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=gn),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Yf=256,kv=3,Hv=20,gp=256,xp=16,Gv=3,Vv=new N,Wv=new It,zr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new kt(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Vv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Wv));let m=new Dr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,yu(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ur?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zf(t,!1,!1),n=Math.log2(t)-kv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gs||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xv(),this._integrationMaterial=qv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Gv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Zf(s,t,e){return new ho(s,{minFilter:Ji,generateMipmaps:t,type:an,colorSpace:ma,depthBuffer:e})}function uo(s,t,e){return new Le({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:rn,blending:$i,depthTest:!1,depthWrite:!1})}function Xv(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function qv(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function Yv(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hv}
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
	`)}function $f(){return uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Dl||f===Nl)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ho(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Dl||f===Nl,x=f===Gs||f===Ur;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new zr(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new zr(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Dl?u.mapping=Gs:f===Nl&&(u.mapping=Ur),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function $v(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ca("WebGLRenderer: "+n+" extension not supported."),i}}}function Jv(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Sa:ba,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,L=0;S<v;S+=3){let I=y[S+0],D=y[S+1],O=y[S+2];E[L++]=I,E[L++]=D,E[L++]=D,E[L++]=O,E[L++]=O,E[L++]=I}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let L=y+0,I=y+1,D=y+2;E[S++]=L,E[S++]=I,E[S++]=I,E[S++]=D,E[S++]=D,E[S++]=L}}_.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,_)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Kv(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Qv(s,t,e){let n=new WeakMap,i=new ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*E*4*d),y=new ya(T,_,E,d);y.type=Kn,y.needsUpdate=!0;let S=M*4;for(let I=0;I<d;I++){let D=m[I],O=g[I],W=v[I],U=_*E*4*I;for(let H=0;H<D.count;H++){let X=H*S;f===!0&&(i.fromBufferAttribute(D,H),T[U+X+0]=i.x,T[U+X+1]=i.y,T[U+X+2]=i.z,T[U+X+3]=0),p===!0&&(i.fromBufferAttribute(O,H),T[U+X+4]=i.x,T[U+X+5]=i.y,T[U+X+6]=i.z,T[U+X+7]=0),x===!0&&(i.fromBufferAttribute(W,H),T[U+X+8]=i.x,T[U+X+9]=i.y,T[U+X+10]=i.z,T[U+X+11]=W.itemSize===4?i.w:1)}}u={count:d,texture:y,size:new lt(_,E)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function ty(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ey={[$a]:"LINEAR_TONE_MAPPING",[Ja]:"REINHARD_TONE_MAPPING",[Ka]:"CINEON_TONE_MAPPING",[Hs]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[to]:"NEUTRAL_TONE_MAPPING",[ja]:"CUSTOM_TONE_MAPPING"};function ny(s,t,e,n,i,r){let a=new Ze(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xe;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let d=new Ir({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(h,d),f=new Bs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let y=0;y<M.length;y++){let S=M[y];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let T=a.width,y=a.height;M.length>0&&o===null&&(o=new Ze(T,y,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(T,y,{type:an,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&M.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Zi(T,y),r===!0&&(c.format=Ki,c.type=Vs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<M.length;L++){let I=M[L];I.setSize&&I.setSize(T,y),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Ai&&M.length===0)return!1;if(v=T,T!==null){let y=T.width,S=T.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ai,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=g,m=!0;let y=a,S=o;for(let L=0;L<M.length;L++){let I=M[L];I.enabled!==!1&&(I.render(E,S,y,T),I.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},ue.getTransfer(p)===Se&&(d.defines.SRGB_TRANSFER="");let L=ey[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var vp=new Rn,yp=new Zi(1,1),_p=new Ra(1),Mp=new ya,bp=new ul,Sp=new Aa,Kf=[],jf=[],Qf=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function kr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Kf[i];if(r===void 0&&(r=new Float32Array(i),Kf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ec(s,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function iy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function ay(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function oy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;ep.set(n),s.uniformMatrix2fv(this.addr,!1,ep),ln(e,n)}}function ly(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;tp.set(n),s.uniformMatrix3fv(this.addr,!1,tp),ln(e,n)}}function cy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Qf.set(n),s.uniformMatrix4fv(this.addr,!1,Qf),ln(e,n)}}function hy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function py(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function my(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function xy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function Tc(s){return s.version===0&&(s.compareFunction=mu,s.needsUpdate=!0),s}function vy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Tc(yp):r=vp,e.setTexture2D(t||r,i)}function yy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bp,i)}function _y(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Tc(_p):r=Sp,e.setTextureCube(t||r,i)}function My(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Mp,i)}function by(s){switch(s){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return My}}function Sy(s,t){s.uniform1fv(this.addr,t)}function Ey(s,t){let e=kr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ty(s,t){let e=kr(t,this.size,3);s.uniform3fv(this.addr,e)}function wy(s,t){let e=kr(t,this.size,4);s.uniform4fv(this.addr,e)}function Ay(s,t){let e=kr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ry(s,t){let e=kr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cy(s,t){let e=kr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Py(s,t){s.uniform1iv(this.addr,t)}function Iy(s,t){s.uniform2iv(this.addr,t)}function Ly(s,t){s.uniform3iv(this.addr,t)}function Dy(s,t){s.uniform4iv(this.addr,t)}function Ny(s,t){s.uniform1uiv(this.addr,t)}function Uy(s,t){s.uniform2uiv(this.addr,t)}function Fy(s,t){s.uniform3uiv(this.addr,t)}function Oy(s,t){s.uniform4uiv(this.addr,t)}function By(s,t,e){let n=this.cache,i=t.length,r=Ec(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Tc(yp):a=vp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function zy(s,t,e){let n=this.cache,i=t.length,r=Ec(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bp,r[a])}function ky(s,t,e){let n=this.cache,i=t.length,r=Ec(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Tc(_p):a=Sp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Hy(s,t,e){let n=this.cache,i=t.length,r=Ec(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Mp,r[a])}function Gy(s){switch(s){case 5126:return Sy;case 35664:return Ey;case 35665:return Ty;case 35666:return wy;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Hy}}var Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=by(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gy(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function np(s,t){s.seq.push(t),s.map[t.id]=t}function Vy(s,t,e){let n=s.name,i=n.length;for(Lu.lastIndex=0;;){let r=Lu.exec(n),a=Lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){np(e,c===void 0?new Nu(o,s,t):new Uu(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Fu(o),np(e,d)),e=d}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ip(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Wy=37297,Xy=0;function qy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var sp=new te;function Yy(s){ue._getMatrix(sp,ue.workingColorSpace,s);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case ga:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qy(s.getShaderSource(t),o)}else return r}function Zy(s,t){let e=Yy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $y={[$a]:"Linear",[Ja]:"Reinhard",[Ka]:"Cineon",[Hs]:"ACESFilmic",[Qa]:"AgX",[to]:"Neutral",[ja]:"Custom"};function Jy(s,t){let e=$y[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new N;function Ky(){ue.getLuminanceCoefficients(bc);let s=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Qy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function co(s){return s!==""}function ap(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function op(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(s){return s.replace(e1,n1)}function n1(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ou(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(s){return s.replace(i1,s1)}function s1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var r1={[zs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function a1(s){return r1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Ur]:"ENVMAP_MODE_REFRACTION"};function l1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function h1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":c1[s.combine]||"ENVMAP_BLENDING_NONE"}function u1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),d=h1(e),u=jy(e),f=Qy(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(co).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(co).join(`
`),m.length>0&&(m+=`
`)):(x=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Zy("linearToOutputTexel",e.outputColorSpace),Ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=Ou(a),a=ap(a,e),a=op(a,e),o=Ou(o),o=ap(o,e),o=op(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=ip(i,i.VERTEX_SHADER,v),E=ip(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(I){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(_)||"",W=i.getShaderInfoLog(E)||"",U=D.trim(),H=O.trim(),X=W.trim(),G=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,E);else{let V=rp(i,_,"vertex"),Z=rp(i,E,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+V+`
`+Z)}else U!==""?jt("WebGLProgram: Program Info Log:",U):(H===""||X==="")&&(J=!1);J&&(I.diagnostics={runnable:G,programLog:U,vertexShader:{log:H,prefix:x},fragmentShader:{log:X,prefix:m}})}i.deleteShader(_),i.deleteShader(E),y=new Br(i,p),S=t1(i,p)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,Wy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var d1=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zu(t),e.set(t,n)),n}},zu=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function f1(s){return s===ys||s===ao||s===oo}function p1(s,t,e,n,i,r){let a=new _a,o=new Bu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,L,I,D,O){let W=I.fog,U=D.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||H,X),J=u[y.type],V=n.precision;y.precision!==null&&(V=n.getMaxPrecision(y.precision),V!==y.precision&&jt("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=Z!==void 0?Z.length:0,Ut=0;U.morphAttributes.position!==void 0&&(Ut=1),U.morphAttributes.normal!==void 0&&(Ut=2),U.morphAttributes.color!==void 0&&(Ut=3);let zt,j,bt,Lt;if(J){let Ft=Ci[J];zt=Ft.vertexShader,j=Ft.fragmentShader}else{zt=y.vertexShader,j=y.fragmentShader;let Ft=o.getVertexShaderStage(y),Re=o.getFragmentShaderStage(y);o.update(y,Ft,Re),bt=Ft.id,Lt=Re.id}let Xt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,Ee=D.isBatchedMesh===!0,qt=!!y.map,ee=!!y.matcap,ne=!!G,ut=ne&&G.isPMREMTexture===!0,wt=!!y.aoMap,St=!!y.lightMap,Bt=!!y.bumpMap&&y.wireframe===!1,Et=!!y.normalMap,P=!!y.displacementMap,A=!!y.emissiveMap,k=!!y.metalnessMap,q=!!y.roughnessMap,K=y.anisotropy>0,R=y.clearcoat>0,ht=y.diffuseRoughness>0,mt=y.dispersion>0,xt=y.retroreflectivity>0,nt=y.iridescence>0,gt=y.sheen>0,dt=y.transmission>0,At=K&&!!y.anisotropyMap,C=R&&!!y.clearcoatMap,b=R&&!!y.clearcoatNormalMap,B=R&&!!y.clearcoatRoughnessMap,st=ht&&!!y.diffuseRoughnessMap,at=nt&&!!y.iridescenceMap,rt=nt&&!!y.iridescenceThicknessMap,pt=gt&&!!y.sheenColorMap,Q=gt&&!!y.sheenRoughnessMap,et=!!y.specularMap,yt=!!y.specularColorMap,F=!!y.specularIntensityMap,ft=dt&&!!y.transmissionMap,ot=dt&&!!y.thicknessMap,Tt=!!y.gradientMap,_t=!!y.alphaMap,Rt=y.alphaTest>0,$t=!!y.alphaHash,le=!!y.extensions,Mt=Ai;y.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let Kt=ut?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ae={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:j,defines:y.defines,customVertexShaderID:bt,customFragmentShaderID:Lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:Ee,batchingColor:Ee&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,outputColorSpace:Xt===null?s.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:ee,envMap:ne,envMapMode:ne&&G.mapping,envMapPMREM:ut,envMapMaxLod:ut?Kt.length-1:null,envMapSize:ut?Kt[0].width:null,aoMap:wt,lightMap:St,bumpMap:Bt,normalMap:Et,displacementMap:P,emissiveMap:A,normalMapObjectSpace:Et&&y.normalMapType===Rf,normalMapTangentSpace:Et&&y.normalMapType===yc,packedNormalMap:Et&&y.normalMapType===yc&&f1(y.normalMap.format),metalnessMap:k,roughnessMap:q,anisotropy:K,anisotropyMap:At,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:ht,diffuseRoughnessMap:st,dispersion:mt,retroreflection:xt,iridescence:nt,iridescenceMap:at,iridescenceThicknessMap:rt,sheen:gt,sheenColorMap:pt,sheenRoughnessMap:Q,specularMap:et,specularColorMap:yt,specularIntensityMap:F,transmission:dt,transmissionMap:ft,thicknessMap:ot,gradientMap:Tt,opaque:y.transparent===!1&&y.blending===vs&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:Rt,alphaHash:$t,combine:y.combine,mapUv:qt&&f(y.map.channel),aoMapUv:wt&&f(y.aoMap.channel),lightMapUv:St&&f(y.lightMap.channel),bumpMapUv:Bt&&f(y.bumpMap.channel),normalMapUv:Et&&f(y.normalMap.channel),displacementMapUv:P&&f(y.displacementMap.channel),emissiveMapUv:A&&f(y.emissiveMap.channel),metalnessMapUv:k&&f(y.metalnessMap.channel),roughnessMapUv:q&&f(y.roughnessMap.channel),anisotropyMapUv:At&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:et&&f(y.specularMap.channel),specularColorMapUv:yt&&f(y.specularColorMap.channel),specularIntensityMapUv:F&&f(y.specularIntensityMap.channel),transmissionMapUv:ft&&f(y.transmissionMap.channel),thicknessMapUv:ot&&f(y.thicknessMap.channel),alphaMapUv:_t&&f(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Et||K),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(qt||_t),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&Et===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Ut,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===Se,decodeVideoTextureEmissive:A&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===Se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=u[y.type],L;if(S){let I=Ci[S];L=Gn.clone(I.uniforms)}else L=y.uniforms;return L}function M(y,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new u1(s,S,y,i),c.push(L),h.set(S,L)),L}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:T}}function m1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function g1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function up(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(u,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,f,p,x,m,g){let v=o(u,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||g1),n.length>1&&n.sort(f||hp),i.length>1&&i.sort(f||hp)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function x1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new up,s.set(n,[a])):i>=r.length?(a=new up,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function v1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function y1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var _1=0;function M1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function b1(s){let t=new v1,e=y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new _e,a=new _e;function o(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,E=0,T=0,y=0,S=0,L=0,I=0;c.sort(M1);for(let O=0,W=c.length;O<W;O++){let U=c[O],H=U.color,X=U.intensity,G=U.distance,J=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ys?J=U.shadow.map.texture:J=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*X,d+=H.g*X,u+=H.b*X;else if(U.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(U.sh.coefficients[V],X);I++}else if(U.isSunLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,it=e.get(U);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=J;let Ut=Z.getViewportCount();for(let zt=0;zt<Ut;zt++)n.sunShadowMatrix[x+zt]=Z.getMatrix(zt),n.sunShadowCascade[x+zt]=Z._cascadeData[zt];x+=Ut,p++}n.sun[f]=V,f++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,it=e.get(U);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=V,m++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(H).multiplyScalar(X),V.distance=G,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,n.spot[v]=V;let Z=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,Z.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[v]=Z.matrix,U.castShadow){let it=e.get(U);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=J,y++}v++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(H).multiplyScalar(X),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=V,M++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let Z=U.shadow,it=e.get(U);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,it.shadowCameraNear=Z.camera.near,it.shadowCameraFar=Z.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=V,g++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar(X),V.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[_]=V,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=I,n.version=_1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),u++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function dp(s){let t=new b1(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new dp(s),t.set(i,[o])):r>=a.length?(o=new dp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,w1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],A1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],fp=new _e,lo=new N,Du=new N;function R1(s,t,e){let n=new ds,i=new lt,r=new lt,a=new ke,o=new yl,l=new _l,c={},h=e.maxTextureSize,d={[xs]:rn,[rn]:xs,[Ye]:Ye},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:E1,fragmentShader:T1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let g=this.type;this.render=function(T,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===rf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let L=s.getRenderTarget(),I=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending($i),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=g!==this.type;W&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=T.length;U<H;U++){let X=T[U],G=X.shadow;if(G===void 0){jt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let J=G.getFrameExtents();i.multiply(J),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,G.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||W===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Nr){if(X.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ze(i.x,i.y,{format:ys,type:an,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Zi(i.x,i.y,Kn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn}else X.isPointLight?(G.map=new ho(i.x),G.map.depthTexture=new Ra(i.x,hi)):(G.map=new Ze(i.x,i.y),G.map.depthTexture=new Zi(i.x,i.y,hi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=qi,this.type===zs?(G.map.depthTexture.compareFunction=V?pu:fu,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,S);let it=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Ut=0;Ut<Z;Ut++){let zt=G.getCamera(Ut);if(X.isPointLight){let j=G.camera,bt=G.matrix,Lt=X.distance||j.far;Lt!==j.far&&(j.far=Lt,j.updateProjectionMatrix()),lo.setFromMatrixPosition(X.matrixWorld),j.position.copy(lo),Du.copy(j.position),Du.add(w1[Ut]),j.up.copy(A1[Ut]),j.lookAt(Du),j.updateMatrixWorld(),bt.makeTranslation(-lo.x,-lo.y,-lo.z),fp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fp,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(G.map),s.clear());let j=G.getViewport(Ut);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}n=G.getFrustum(Ut),_(y,S,zt,X,it,this.type)}G.isPointLightShadow!==!0&&this.type===Nr&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,I,D)};function v(T,y){let S=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ze(i.x,i.y,{format:ys,type:an}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,S,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,S,f,x,null)}function M(T,y,S,L){let I=null,D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)I=D;else if(I=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=I.uuid,W=y.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let H=U[W];H===void 0&&(H=I.clone(),U[W]=H,y.addEventListener("dispose",E)),I=H}if(I.visible=y.visible,I.wireframe=y.wireframe,L===Nr?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:d[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=s.properties.get(I);O.light=S}return I}function _(T,y,S,L,I,D){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Nr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let U=t.update(T),H=T.material;if(Array.isArray(H)){let X=U.groups;for(let G=0,J=X.length;G<J;G++){let V=X[G],Z=H[V.materialIndex];if(Z&&Z.visible){let it=M(T,Z,L,D);T.onBeforeShadow(s,T,y,S,U,it,V),s.renderBufferDirect(S,null,U,it,T,V),T.onAfterShadow(s,T,y,S,U,it,V)}}}else if(H.visible){let X=M(T,H,L,D);T.onBeforeShadow(s,T,y,S,U,X,null),s.renderBufferDirect(S,null,U,X,T,null),T.onAfterShadow(s,T,y,S,U,X,null)}}let W=T.children;for(let U=0,H=W.length;U<H;U++)_(W[U],y,S,L,I,D)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let L=c[S],I=T.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function C1(s,t){function e(){let F=!1,ft=new ke,ot=null,Tt=new ke(0,0,0,0);return{setMask:function(_t){ot!==_t&&!F&&(s.colorMask(_t,_t,_t,_t),ot=_t)},setLocked:function(_t){F=_t},setClear:function(_t,Rt,$t,le,Mt){Mt===!0&&(_t*=le,Rt*=le,$t*=le),ft.set(_t,Rt,$t,le),Tt.equals(ft)===!1&&(s.clearColor(_t,Rt,$t,le),Tt.copy(ft))},reset:function(){F=!1,ot=null,Tt.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,ot=null,Tt=null,_t=null;return{setReversed:function(Rt){if(ft!==Rt){let $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),ft=Rt;let le=_t;_t=null,this.setClear(le)}},getReversed:function(){return ft},setTest:function(Rt){Rt?vt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Rt){ot!==Rt&&!F&&(s.depthMask(Rt),ot=Rt)},setFunc:function(Rt){if(ft&&(Rt=Bf[Rt]),Tt!==Rt){switch(Rt){case tl:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case nl:s.depthFunc(s.LESS);break;case xr:s.depthFunc(s.LEQUAL);break;case il:s.depthFunc(s.EQUAL);break;case sl:s.depthFunc(s.GEQUAL);break;case rl:s.depthFunc(s.GREATER);break;case al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Rt}},setLocked:function(Rt){F=Rt},setClear:function(Rt){_t!==Rt&&(_t=Rt,ft&&(Rt=1-Rt),s.clearDepth(Rt))},reset:function(){F=!1,ot=null,Tt=null,_t=null,ft=!1}}}function i(){let F=!1,ft=null,ot=null,Tt=null,_t=null,Rt=null,$t=null,le=null,Mt=null;return{setTest:function(Kt){F||(Kt?vt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(Kt){ft!==Kt&&!F&&(s.stencilMask(Kt),ft=Kt)},setFunc:function(Kt,ae,Ft){(ot!==Kt||Tt!==ae||_t!==Ft)&&(s.stencilFunc(Kt,ae,Ft),ot=Kt,Tt=ae,_t=Ft)},setOp:function(Kt,ae,Ft){(Rt!==Kt||$t!==ae||le!==Ft)&&(s.stencilOp(Kt,ae,Ft),Rt=Kt,$t=ae,le=Ft)},setLocked:function(Kt){F=Kt},setClear:function(Kt){Mt!==Kt&&(s.clearStencil(Kt),Mt=Kt)},reset:function(){F=!1,ft=null,ot=null,Tt=null,_t=null,Rt=null,$t=null,le=null,Mt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,T=null,y=null,S=new It(0,0,0),L=0,I=!1,D=null,O=null,W=null,U=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=J>=2);let Z=null,it={},Ut=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),j=new ke().fromArray(Ut),bt=new ke().fromArray(zt);function Lt(F,ft,ot,Tt){let _t=new Uint8Array(4),Rt=s.createTexture();s.bindTexture(F,Rt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<ot;$t++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(ft+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Rt}let Xt={};Xt[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),Xt[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xt[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(xr),Bt(!1),Et(tu),vt(s.CULL_FACE),wt($i);function vt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Ht(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ee(F,ft){return u[F]!==ft?(s.bindFramebuffer(F,ft),u[F]=ft,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ft),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function qt(F,ft){let ot=p,Tt=!1;if(F){ot=f.get(ft),ot===void 0&&(ot=[],f.set(ft,ot));let _t=F.textures;if(ot.length!==_t.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let Rt=0,$t=_t.length;Rt<$t;Rt++)ot[Rt]=s.COLOR_ATTACHMENT0+Rt;ot.length=_t.length,Tt=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(ot)}function ee(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let ne={[ks]:s.FUNC_ADD,[of]:s.FUNC_SUBTRACT,[lf]:s.FUNC_REVERSE_SUBTRACT};ne[cf]=s.MIN,ne[hf]=s.MAX;let ut={[uf]:s.ZERO,[df]:s.ONE,[ff]:s.SRC_COLOR,[iu]:s.SRC_ALPHA,[yf]:s.SRC_ALPHA_SATURATE,[xf]:s.DST_COLOR,[mf]:s.DST_ALPHA,[pf]:s.ONE_MINUS_SRC_COLOR,[su]:s.ONE_MINUS_SRC_ALPHA,[vf]:s.ONE_MINUS_DST_COLOR,[gf]:s.ONE_MINUS_DST_ALPHA,[_f]:s.CONSTANT_COLOR,[Mf]:s.ONE_MINUS_CONSTANT_COLOR,[bf]:s.CONSTANT_ALPHA,[Sf]:s.ONE_MINUS_CONSTANT_ALPHA};function wt(F,ft,ot,Tt,_t,Rt,$t,le,Mt,Kt){if(F===$i){m===!0&&(Ht(s.BLEND),m=!1);return}if(m===!1&&(vt(s.BLEND),m=!0),F!==af){if(F!==g||Kt!==I){if((v!==ks||E!==ks)&&(s.blendEquation(s.FUNC_ADD),v=ks,E=ks),Kt)switch(F){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $e:s.blendFunc(s.ONE,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $e:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}M=null,_=null,T=null,y=null,S.set(0,0,0),L=0,g=F,I=Kt}return}_t=_t||ft,Rt=Rt||ot,$t=$t||Tt,(ft!==v||_t!==E)&&(s.blendEquationSeparate(ne[ft],ne[_t]),v=ft,E=_t),(ot!==M||Tt!==_||Rt!==T||$t!==y)&&(s.blendFuncSeparate(ut[ot],ut[Tt],ut[Rt],ut[$t]),M=ot,_=Tt,T=Rt,y=$t),(le.equals(S)===!1||Mt!==L)&&(s.blendColor(le.r,le.g,le.b,Mt),S.copy(le),L=Mt),g=F,I=!1}function St(F,ft){F.side===Ye?Ht(s.CULL_FACE):vt(s.CULL_FACE);let ot=F.side===rn;ft&&(ot=!ot),Bt(ot),F.blending===vs&&F.transparent===!1?wt($i):wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Tt=F.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),A(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){D!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),D=F)}function Et(F){F!==nf?(vt(s.CULL_FACE),F!==O&&(F===tu?s.cullFace(s.BACK):F===sf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),O=F}function P(F){F!==W&&(G&&s.lineWidth(F),W=F)}function A(F,ft,ot){F?(vt(s.POLYGON_OFFSET_FILL),(U!==ft||H!==ot)&&(U=ft,H=ot,a.getReversed()&&(ft=-ft,ot=-ot),s.polygonOffset(ft,ot))):Ht(s.POLYGON_OFFSET_FILL)}function k(F){F?vt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function q(F){F===void 0&&(F=s.TEXTURE0+X-1),Z!==F&&(s.activeTexture(F),Z=F)}function K(F,ft,ot){ot===void 0&&(Z===null?ot=s.TEXTURE0+X-1:ot=Z);let Tt=it[ot];Tt===void 0&&(Tt={type:void 0,texture:void 0},it[ot]=Tt),(Tt.type!==F||Tt.texture!==ft)&&(Z!==ot&&(s.activeTexture(ot),Z=ot),s.bindTexture(F,ft||Xt[F]),Tt.type=F,Tt.texture=ft)}function R(){let F=it[Z];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ht(){try{s.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function mt(){try{s.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function xt(){try{s.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function nt(){try{s.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function gt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function dt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function At(){try{s.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function C(){try{s.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function b(){try{s.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function B(){try{s.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function st(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function at(F,ft){d[F]!==ft&&(s.pixelStorei(F,ft),d[F]=ft)}function rt(F){j.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function pt(F){bt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),bt.copy(F))}function Q(F,ft){let ot=c.get(ft);ot===void 0&&(ot=new WeakMap,c.set(ft,ot));let Tt=ot.get(F);Tt===void 0&&(Tt=s.getUniformBlockIndex(ft,F.name),s.uniformBlockBinding(ft,Tt,Tt),ot.set(F,Tt))}function et(F,ft,ot){let _t=c.get(ft).get(F);l[_t]!==ot&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,ot),l[_t]=ot)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,it={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,T=null,y=null,S=new It(0,0,0),L=0,I=!1,D=null,O=null,W=null,U=null,H=null,j.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ht,bindFramebuffer:Ee,drawBuffers:qt,useProgram:ee,setBlending:wt,setMaterial:St,setFlipSided:Bt,setCullFace:Et,setLineWidth:P,setPolygonOffset:A,setScissorTest:k,activeTexture:q,bindTexture:K,unbindTexture:R,compressedTexImage2D:ht,compressedTexImage3D:mt,texImage2D:b,texImage3D:B,pixelStorei:at,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:et,texStorage2D:At,texStorage3D:C,texSubImage2D:xt,texSubImage3D:nt,compressedTexSubImage2D:gt,compressedTexSubImage3D:dt,scissor:rt,viewport:pt,reset:yt}}function P1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):xa("canvas")}function v(C,b,B){let st=1,at=At(C);if((at.width>B||at.height>B)&&(st=B/Math.max(at.width,at.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let rt=Math.floor(st*at.width),pt=Math.floor(st*at.height);u===void 0&&(u=g(rt,pt));let Q=b?g(rt,pt):u;return Q.width=rt,Q.height=pt,Q.getContext("2d").drawImage(C,0,0,rt,pt),jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+rt+"x"+pt+")."),Q}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function M(C){return C.generateMipmaps}function _(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,b,B,st,at,rt=!1){if(C!==null){if(s[C]!==void 0)return s[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===s.RED&&(B===s.FLOAT&&(Q=s.R32F),B===s.HALF_FLOAT&&(Q=s.R16F),B===s.UNSIGNED_BYTE&&(Q=s.R8),B===s.UNSIGNED_SHORT&&pt&&(Q=pt.R16_EXT),B===s.SHORT&&pt&&(Q=pt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.R8UI),B===s.UNSIGNED_SHORT&&(Q=s.R16UI),B===s.UNSIGNED_INT&&(Q=s.R32UI),B===s.BYTE&&(Q=s.R8I),B===s.SHORT&&(Q=s.R16I),B===s.INT&&(Q=s.R32I)),b===s.RG&&(B===s.FLOAT&&(Q=s.RG32F),B===s.HALF_FLOAT&&(Q=s.RG16F),B===s.UNSIGNED_BYTE&&(Q=s.RG8),B===s.UNSIGNED_SHORT&&pt&&(Q=pt.RG16_EXT),B===s.SHORT&&pt&&(Q=pt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.RG8UI),B===s.UNSIGNED_SHORT&&(Q=s.RG16UI),B===s.UNSIGNED_INT&&(Q=s.RG32UI),B===s.BYTE&&(Q=s.RG8I),B===s.SHORT&&(Q=s.RG16I),B===s.INT&&(Q=s.RG32I)),b===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),B===s.UNSIGNED_INT&&(Q=s.RGB32UI),B===s.BYTE&&(Q=s.RGB8I),B===s.SHORT&&(Q=s.RGB16I),B===s.INT&&(Q=s.RGB32I)),b===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),B===s.UNSIGNED_INT&&(Q=s.RGBA32UI),B===s.BYTE&&(Q=s.RGBA8I),B===s.SHORT&&(Q=s.RGBA16I),B===s.INT&&(Q=s.RGBA32I)),b===s.RGB&&(B===s.UNSIGNED_SHORT&&pt&&(Q=pt.RGB16_EXT),B===s.SHORT&&pt&&(Q=pt.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),b===s.RGBA){let et=rt?ga:ue.getTransfer(at);B===s.FLOAT&&(Q=s.RGBA32F),B===s.HALF_FLOAT&&(Q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Q=et===Se?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&pt&&(Q=pt.RGBA16_EXT),B===s.SHORT&&pt&&(Q=pt.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(C,b){let B;return C?b===null||b===hi||b===Vs?B=s.DEPTH24_STENCIL8:b===Kn?B=s.DEPTH32F_STENCIL8:b===Fr&&(B=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===Vs?B=s.DEPTH_COMPONENT24:b===Kn?B=s.DEPTH_COMPONENT32F:b===Fr&&(B=s.DEPTH_COMPONENT16),B}function S(C,b){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),x.register(C,b,b)}function I(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function D(C){W(C.target)}function O(C){U(C.target)}function W(C){C.removeEventListener("dispose",D),I(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",O),I(C),J(C)}function H(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):W(b))}p.clear(),d.clear()}function X(C){let b=n.get(C);if(b.__webglInit===void 0)return;let B=C.source,st=f.get(B);if(st){let at=st[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&G(C),Object.keys(st).length===0&&f.delete(B)}n.remove(C)}function G(C){let b=n.get(C);s.deleteTexture(b.__webglTexture);let B=C.source,st=f.get(B);delete st[b.__cacheKey],a.memory.textures--}function J(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&W(B),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let rt=0;rt<b.__webglFramebuffer[at].length;rt++)s.deleteFramebuffer(b.__webglFramebuffer[at][rt]);else s.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)s.deleteFramebuffer(b.__webglFramebuffer[at]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=C.textures;for(let at=0,rt=st.length;at<rt;at++){let pt=n.get(st[at]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(st[at])}n.remove(C)}let V=0;function Z(){V=0}function it(){return V}function Ut(C){V=C}function zt(){let C=V;return C>=i.maxTextures&&jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,C}function j(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function bt(C,b){let B=n.get(C);if(C.isVideoTexture&&gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let st=C.image;if(st===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{St(B,C,b);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function Lt(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){St(B,C,b);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function Xt(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){St(B,C,b);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function vt(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){Bt(B,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let Ht={[us]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[ol]:s.MIRRORED_REPEAT},Ee={[pn]:s.NEAREST,[wf]:s.NEAREST_MIPMAP_NEAREST,[eo]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Ul]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},qt={[Pf]:s.NEVER,[mu]:s.ALWAYS,[If]:s.LESS,[fu]:s.LEQUAL,[Lf]:s.EQUAL,[pu]:s.GEQUAL,[Df]:s.GREATER,[Nf]:s.NOTEQUAL};function ee(C,b){if(b.type===Kn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Ul||b.magFilter===eo||b.magFilter===Ji||b.minFilter===gn||b.minFilter===Ul||b.minFilter===eo||b.minFilter===Ji)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Ht[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ht[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ht[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Ee[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Ee[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,qt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==eo&&b.minFilter!==Ji||b.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D),L(b));let st=b.source,at=f.get(st);at===void 0&&(at={},f.set(st,at));let rt=j(b);if(rt!==C.__cacheKey){at[rt]===void 0&&(at[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),at[rt].usedTimes++;let pt=at[C.__cacheKey];pt!==void 0&&(at[C.__cacheKey].usedTimes--,pt.usedTimes===0&&G(b)),C.__cacheKey=rt,C.__webglTexture=at[rt].texture}return B}function ut(C,b,B){return Math.floor(Math.floor(C/B)/b)}function wt(C,b,B,st){let rt=C.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,B,st,b.data);else{rt.sort((F,ft)=>F.start-ft.start);let pt=0;for(let F=1;F<rt.length;F++){let ft=rt[pt],ot=rt[F],Tt=ft.start+ft.count,_t=ut(ot.start,b.width,4),Rt=ut(ft.start,b.width,4);ot.start<=Tt+1&&_t===Rt&&ut(ot.start+ot.count-1,b.width,4)===_t?ft.count=Math.max(ft.count,ot.start+ot.count-ft.start):(++pt,rt[pt]=ot)}rt.length=pt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let F=0,ft=rt.length;F<ft;F++){let ot=rt[F],Tt=Math.floor(ot.start/4),_t=Math.ceil(ot.count/4),Rt=Tt%b.width,$t=Math.floor(Tt/b.width),le=_t,Mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(s.TEXTURE_2D,0,Rt,$t,le,Mt,B,st,b.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function St(C,b,B){let st=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=s.TEXTURE_3D);let at=ne(C,b),rt=b.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+B);let pt=n.get(rt);if(rt.version!==pt.__version||at===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Mt=ue.getPrimaries(ue.workingColorSpace),Kt=b.colorSpace===di?null:ue.getPrimaries(b.colorSpace),ae=b.colorSpace===di||Mt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let et=v(b.image,!1,i.maxTextureSize);et=dt(b,et);let yt=r.convert(b.format,b.colorSpace),F=r.convert(b.type),ft=T(b.internalFormat,yt,F,b.normalized,b.colorSpace,b.isVideoTexture);ee(st,b);let ot,Tt=b.mipmaps,_t=b.isVideoTexture!==!0,Rt=pt.__version===void 0||at===!0,$t=rt.dataReady,le=S(b,et);if(b.isDepthTexture)ft=y(b.format===Ki,b.type),Rt&&(_t?e.texStorage2D(s.TEXTURE_2D,1,ft,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,ft,et.width,et.height,0,yt,F,null));else if(b.isDataTexture)if(Tt.length>0){_t&&Rt&&e.texStorage2D(s.TEXTURE_2D,le,ft,Tt[0].width,Tt[0].height);for(let Mt=0,Kt=Tt.length;Mt<Kt;Mt++)ot=Tt[Mt],_t?$t&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,ot.width,ot.height,yt,F,ot.data):e.texImage2D(s.TEXTURE_2D,Mt,ft,ot.width,ot.height,0,yt,F,ot.data);b.generateMipmaps=!1}else _t?(Rt&&e.texStorage2D(s.TEXTURE_2D,le,ft,et.width,et.height),$t&&wt(b,et,yt,F)):e.texImage2D(s.TEXTURE_2D,0,ft,et.width,et.height,0,yt,F,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_t&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,ft,Tt[0].width,Tt[0].height,et.depth);for(let Mt=0,Kt=Tt.length;Mt<Kt;Mt++)if(ot=Tt[Mt],b.format!==ui)if(yt!==null)if(_t){if($t)if(b.layerUpdates.size>0){let ae=wu(ot.width,ot.height,b.format,b.type);for(let Ft of b.layerUpdates){let Re=ot.data.subarray(Ft*ae/ot.data.BYTES_PER_ELEMENT,(Ft+1)*ae/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,Ft,ot.width,ot.height,1,yt,Re)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,et.depth,yt,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,ft,ot.width,ot.height,et.depth,0,ot.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?$t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,et.depth,yt,F,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Mt,ft,ot.width,ot.height,et.depth,0,yt,F,ot.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{_t&&Rt&&e.texStorage2D(s.TEXTURE_2D,le,ft,Tt[0].width,Tt[0].height);for(let Mt=0,Kt=Tt.length;Mt<Kt;Mt++)ot=Tt[Mt],b.format!==ui?yt!==null?_t?$t&&e.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,ot.width,ot.height,yt,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,Mt,ft,ot.width,ot.height,0,ot.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?$t&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,ot.width,ot.height,yt,F,ot.data):e.texImage2D(s.TEXTURE_2D,Mt,ft,ot.width,ot.height,0,yt,F,ot.data)}else if(b.isDataArrayTexture)if(_t){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,ft,et.width,et.height,et.depth),$t)if(b.layerUpdates.size>0){let Mt=wu(et.width,et.height,b.format,b.type);for(let Kt of b.layerUpdates){let ae=et.data.subarray(Kt*Mt/et.data.BYTES_PER_ELEMENT,(Kt+1)*Mt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,et.width,et.height,1,yt,F,ae)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,yt,F,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ft,et.width,et.height,et.depth,0,yt,F,et.data);else if(b.isData3DTexture)_t?(Rt&&e.texStorage3D(s.TEXTURE_3D,le,ft,et.width,et.height,et.depth),$t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,yt,F,et.data)):e.texImage3D(s.TEXTURE_3D,0,ft,et.width,et.height,et.depth,0,yt,F,et.data);else if(b.isFramebufferTexture){if(Rt)if(_t)e.texStorage2D(s.TEXTURE_2D,le,ft,et.width,et.height);else{let Mt=et.width,Kt=et.height;for(let ae=0;ae<le;ae++)e.texImage2D(s.TEXTURE_2D,ae,ft,Mt,Kt,0,yt,F,null),Mt>>=1,Kt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let Mt=s.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),et.parentNode!==Mt){Mt.appendChild(et),d.add(b),Mt.onpaint=Kt=>{let ae=Kt.changedElements;for(let Ft of d)ae.includes(Ft.image)&&(Ft.needsUpdate=!0)},Mt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,et);else{let ae=s.RGBA,Ft=s.RGBA,Re=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Ft,Re,et)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(_t&&Rt){let Mt=At(Tt[0]);e.texStorage2D(s.TEXTURE_2D,le,ft,Mt.width,Mt.height)}for(let Mt=0,Kt=Tt.length;Mt<Kt;Mt++)ot=Tt[Mt],_t?$t&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,yt,F,ot):e.texImage2D(s.TEXTURE_2D,Mt,ft,yt,F,ot);b.generateMipmaps=!1}else if(_t){if(Rt){let Mt=At(et);e.texStorage2D(s.TEXTURE_2D,le,ft,Mt.width,Mt.height)}$t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,F,et)}else e.texImage2D(s.TEXTURE_2D,0,ft,yt,F,et);M(b)&&b.mipmapsAutoUpdate===!0&&_(st),pt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Bt(C,b,B){if(b.image.length!==6)return;let st=ne(C,b),at=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+B);let rt=n.get(at);if(at.version!==rt.__version||st===!0){e.activeTexture(s.TEXTURE0+B);let pt=ue.getPrimaries(ue.workingColorSpace),Q=b.colorSpace===di?null:ue.getPrimaries(b.colorSpace),et=b.colorSpace===di||pt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let yt=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let Ft=0;Ft<6;Ft++)!yt&&!F?ft[Ft]=v(b.image[Ft],!0,i.maxCubemapSize):ft[Ft]=F?b.image[Ft].image:b.image[Ft],ft[Ft]=dt(b,ft[Ft]);let ot=ft[0],Tt=r.convert(b.format,b.colorSpace),_t=r.convert(b.type),Rt=T(b.internalFormat,Tt,_t,b.normalized,b.colorSpace),$t=b.isVideoTexture!==!0,le=rt.__version===void 0||st===!0,Mt=at.dataReady,Kt=S(b,ot);ee(s.TEXTURE_CUBE_MAP,b);let ae;if(b.isDepthTexture){if(Rt=y(b.format===Ki,b.type),le)if($t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Rt,ot.width,ot.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Rt,ot.width,ot.height,0,Tt,_t,null)}else if(yt){$t&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Rt,ot.width,ot.height);for(let Ft=0;Ft<6;Ft++){ae=ft[Ft].mipmaps;for(let Re=0;Re<ae.length;Re++){let un=ae[Re];b.format!==ui?Tt!==null?$t?Mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re,0,0,un.width,un.height,Tt,un.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re,Rt,un.width,un.height,0,un.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re,0,0,un.width,un.height,Tt,_t,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re,Rt,un.width,un.height,0,Tt,_t,un.data)}}}else{if(ae=b.mipmaps,$t&&le){ae.length>0&&Kt++;let Ft=At(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Rt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(F){$t?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,ft[Ft].width,ft[Ft].height,Tt,_t,ft[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Rt,ft[Ft].width,ft[Ft].height,0,Tt,_t,ft[Ft].data);for(let Re=0;Re<ae.length;Re++){let ss=ae[Re].image[Ft].image;$t?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re+1,0,0,ss.width,ss.height,Tt,_t,ss.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re+1,Rt,ss.width,ss.height,0,Tt,_t,ss.data)}}else{$t?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Tt,_t,ft[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Rt,Tt,_t,ft[Ft]);for(let Re=0;Re<ae.length;Re++){let un=ae[Re];$t?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re+1,0,0,Tt,_t,un.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Re+1,Rt,Tt,_t,un.image[Ft])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),rt.__version=at.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Et(C,b,B,st,at,rt){let pt=r.convert(B.format,B.colorSpace),Q=r.convert(B.type),et=T(B.internalFormat,pt,Q,B.normalized,B.colorSpace),yt=n.get(b),F=n.get(B);if(F.__renderTarget=b,!yt.__hasExternalTextures){let ft=Math.max(1,b.width>>rt),ot=Math.max(1,b.height>>rt);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,rt,et,ft,ot,b.depth,0,pt,Q,null):e.texImage2D(at,rt,et,ft,ot,0,pt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),nt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,at,F.__webglTexture,0,xt(b)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,at,F.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function P(C,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){let st=b.depthTexture,at=st&&st.isDepthTexture?st.type:null,rt=y(b.stencilBuffer,at),pt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;nt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(b),rt,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(b),rt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,rt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,C)}else{let st=b.textures;for(let at=0;at<st.length;at++){let rt=st[at],pt=r.convert(rt.format,rt.colorSpace),Q=r.convert(rt.type),et=T(rt.internalFormat,pt,Q,rt.normalized,rt.colorSpace);nt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(b),et,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(b),et,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,et,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function A(C,b,B){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(b.depthTexture);at.__renderTarget=b;let rt=st?b.depthTexture.image[0]:b.depthTexture.image;(!at.__webglTexture||rt.width!==b.width||rt.height!==b.height)&&(rt.width=b.width,rt.height=b.height,b.depthTexture.needsUpdate=!0),st?vt(b.depthTexture,0):bt(b.depthTexture,0);let pt=at.__webglTexture,Q=xt(b),et=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,yt=b.depthTexture.format===Ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===qi)nt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,et,pt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,yt,et,pt,0);else if(b.depthTexture.format===Ki)nt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,et,pt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,yt,et,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function k(C){let b=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",at)};st.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)A(b.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?A(b.__webglFramebuffer[0],C,0):A(b.__webglFramebuffer,C,0);else if(B){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=s.createRenderbuffer(),P(b.__webglDepthbuffer[st],C,!1);else{let at=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),P(b.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function q(C,b,B){let st=n.get(C);b!==void 0&&Et(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&k(C)}function K(C){let b=C.texture,B=n.get(C),st=n.get(b);C.addEventListener("dispose",O),L(C);let at=C.textures,rt=C.isWebGLCubeRenderTarget===!0,pt=at.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=b.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){B.__webglFramebuffer[Q]=[];for(let et=0;et<b.mipmaps.length;et++)B.__webglFramebuffer[Q][et]=s.createFramebuffer()}else B.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)B.__webglFramebuffer[Q]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(pt)for(let Q=0,et=at.length;Q<et;Q++){let yt=n.get(at[Q]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&nt(C)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Q=0;Q<at.length;Q++){let et=at[Q];B.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);let yt=r.convert(et.format,et.colorSpace),F=r.convert(et.type),ft=T(et.internalFormat,yt,F,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),ot=xt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,ft,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,B.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),P(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ee(s.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Et(B.__webglFramebuffer[Q][et],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,et);else Et(B.__webglFramebuffer[Q],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(b)?_(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Q=0,et=at.length;Q<et;Q++){let yt=at[Q],F=n.get(yt),ft=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,F.__webglTexture),ee(ft,yt),Et(B.__webglFramebuffer,C,yt,s.COLOR_ATTACHMENT0+Q,ft,0),M(yt)&&_(ft)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),ee(Q,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Et(B.__webglFramebuffer[et],C,b,s.COLOR_ATTACHMENT0,Q,et);else Et(B.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,Q,0);M(b)?_(Q):b.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&k(C)}function R(C){let b=C.textures;for(let B=0,st=b.length;B<st;B++){let at=b[B];if(M(at)&&at.mipmapsAutoUpdate===!0){let rt=E(C),pt=n.get(at).__webglTexture;e.bindTexture(rt,pt),_(rt),e.unbindTexture()}}}let ht=[];function mt(C){if(C.samples>0){if(nt(C)===!1){let b=C.textures,B=C.width,st=C.height,at=s.COLOR_BUFFER_BIT,rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(C),Q=b.length>1;if(Q)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]);let F=n.get(b[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,B,st,0,0,B,st,at,s.NEAREST),l===!0&&(ht.length=0,ht.push(s.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ht.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]);let F=n.get(b[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function xt(C){return Math.min(i.maxSamples,C.samples)}function nt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function dt(C,b){let B=C.colorSpace,st=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ma&&B!==di&&(ue.getTransfer(B)===Se?(st!==ui||at!==Ln)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",B)),b}function At(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=Z,this.getTextureUnits=it,this.setTextureUnits=Ut,this.setTexture2D=bt,this.setTexture2DArray=Lt,this.setTexture3D=Xt,this.setTextureCube=vt,this.rebindTextures=q,this.setupRenderTarget=K,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=nt,this.dispose=H}function I1(s,t){function e(n,i=di){let r,a=ue.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return s.BYTE;if(n===lu)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===an)return s.HALF_FLOAT;if(n===uu)return s.ALPHA;if(n===du)return s.RGB;if(n===ui)return s.RGBA;if(n===qi)return s.DEPTH_COMPONENT;if(n===Ki)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===ys)return s.RG;if(n===Hl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===ao||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===oo||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends yi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new ku,g={},v=e.getContextAttributes(),M=null,_=null,E=[],T=[],y=new lt,S=null,L=null,I=new En;I.viewport=new ke;let D=new En;D.viewport=new ke;let O=[I,D],W=new Il,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let bt=E[j];return bt===void 0&&(bt=new br,E[j]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(j){let bt=E[j];return bt===void 0&&(bt=new br,E[j]=bt),bt.getGripSpace()},this.getHand=function(j){let bt=E[j];return bt===void 0&&(bt=new br,E[j]=bt),bt.getHandSpace()};function X(j){let bt=T.indexOf(j.inputSource);if(bt===-1)return;let Lt=E[bt];Lt!==void 0&&(Lt.update(j.inputSource,j.frame,c||a),Lt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let j=0;j<E.length;j++){let bt=T[j];bt!==null&&(T[j]=null,E[j].disconnect(bt))}U=null,H=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(M),f=null,u=null,d=null,i=null,_=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Xt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=v.stencil?Ki:qi,Xt=v.stencil?Vs:hi);let Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ze(u.textureWidth,u.textureHeight,{format:ui,type:Ln,depthTexture:new Zi(u.textureWidth,u.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ze(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let bt=0;bt<j.removed.length;bt++){let Lt=j.removed[bt],Xt=T.indexOf(Lt);Xt>=0&&(T[Xt]=null,E[Xt].disconnect(Lt))}for(let bt=0;bt<j.added.length;bt++){let Lt=j.added[bt],Xt=T.indexOf(Lt);if(Xt===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=T.length){T.push(Lt),Xt=Ht;break}else if(T[Ht]===null){T[Ht]=Lt,Xt=Ht;break}if(Xt===-1)break}let vt=E[Xt];vt&&vt.connect(Lt)}}function V(j,bt){bt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(bt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let bt=j.near,Lt=j.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),W.near=D.near=I.near=bt,W.far=D.far=I.far=Lt,(U!==W.near||H!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),U=W.near,H=W.far),W.layers.mask=j.layers.mask|6,I.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Xt=j.parent,vt=W.cameras;V(W,Xt);for(let Ht=0;Ht<vt.length;Ht++)V(vt[Ht],Xt);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,W,Xt)};function Z(j,bt,Lt){Lt===null?j.matrix.copy(bt.matrixWorld):(j.matrix.copy(Lt.matrixWorld),j.matrix.invert(),j.matrix.multiply(bt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(bt.projectionMatrix),j.projectionMatrixInverse.copy(bt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_r*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(j){return g[j]};let it=null;function Ut(j,bt){if(h=bt.getViewerPose(c||a),p=bt,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Xt=!1;Lt.length!==W.cameras.length&&(W.cameras.length=0,Xt=!0);for(let qt=0;qt<Lt.length;qt++){let ee=Lt[qt],ne=null;if(f!==null)ne=f.getViewport(ee);else{let wt=d.getViewSubImage(u,ee);ne=wt.viewport,qt===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let ut=O[qt];ut===void 0&&(ut=new En,ut.layers.enable(qt),ut.viewport=new ke,O[qt]=ut),ut.matrix.fromArray(ee.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ee.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ne.x,ne.y,ne.width,ne.height),qt===0&&(W.matrix.copy(ut.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Xt===!0&&W.cameras.push(ut)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let qt=d.getDepthInformation(Lt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,i.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let qt=0;qt<Lt.length;qt++){let ee=Lt[qt].camera;if(ee){let ne=g[ee];ne||(ne=new Ca,g[ee]=ne);let ut=d.getCameraImage(ee);ne.sourceTexture=ut}}}}for(let Lt=0;Lt<E.length;Lt++){let Xt=T[Lt],vt=E[Lt];Xt!==null&&vt!==void 0&&vt.update(Xt,bt,c||a)}it&&it(j,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let zt=new pp;zt.setAnimationLoop(Ut),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}},N1=new _e,Ep=new te;Ep.set(-1,0,0,0,1,0,0,0,1);function U1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Su(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ep),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function F1(s,t,e,n){let i={},r={};function a(v,M){let _=M.program;n.uniformBlockBinding(v,_,i[v.id])}function o(v,M){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=s.createBuffer(),_=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],_=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,y=_.length;T<y;T++){let S=_[T];if(Array.isArray(S))for(let L=0,I=S.length;L<I;L++)h(S[L],T,L,E);else h(S,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(u(v,M,_,E)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){let I=y[L],D=x(I,!0);d(I,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function d(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function u(v,M,_,E){let T=v.value,y=M+"_"+_;if(Array.isArray(T)){E[y]===void 0&&(E[y]=[]);let S=E[y],L=!1;for(let I=0;I<T.length;I++)f(T[I],S,I)===!0&&(L=!0);return L}return f(T,E,y)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,E=16;for(let y=0,S=M.length;y<S;y++){let L=Array.isArray(M[y])?M[y]:[M[y]];for(let I=0,D=L.length;I<D;I++){let O=L[I],W=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(M[y])||Array.isArray(O.value),H=_;for(let G=0,J=W.length;G<J;G++){let V=W[G],Z=x(V,U),it=_%E,Ut=it%Z.boundary,zt=it+Ut;_+=Ut,zt!==0&&E-zt<Z.storage&&(_+=E-zt),G===0&&(H=_),_+=Z.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((_-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let T=_%E;return T>0&&(_+=E-T),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function B1(){return Ri===null&&(Ri=new Ns(O1,16,16,ys,an),Ri.name="DFG_LUT",Ri.minFilter=gn,Ri.magFilter=gn,Ri.wrapS=xi,Ri.wrapT=xi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Sc=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Gl,Hl,kl]),g=new Set([Ln,hi,Fr,Vs,Ol,Bl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,T=null,y=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,O=null,W=null,U=null,H=null;this._outputColorSpace=nn;let X=0,G=0,J=null,V=-1,Z=null,it=new ke,Ut=new ke,zt=null,j=new It(0),bt=0,Lt=e.width,Xt=e.height,vt=1,Ht=null,Ee=null,qt=new ke(0,0,Lt,Xt),ee=new ke(0,0,Lt,Xt),ne=!1,ut=new ds,wt=new dl,St=!1,Bt=!1,Et=new _e,P=new N,A=new ke,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function K(){return J===null?vt:1}let R=n;function ht(w,z){return e.getContext(w,z)}let mt,xt,nt,gt,dt,At,C,b,B,st,at,rt,pt,Q,et,yt,F,ft,ot,Tt,_t,Rt,$t;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),R===null){let z="webgl2";if(R=ht(z,w),R===null)throw ht(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(w){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Qt("WebGLRenderer: "+w.message),w}function le(){mt=new $v(R),mt.init(),_t=new I1(R,mt),xt=new Bv(R,mt,t,_t),nt=new C1(R,mt),xt.reversedDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),W=R.createFramebuffer(),U=R.createFramebuffer(),H=R.createFramebuffer(),gt=new jv(R),dt=new m1,At=new P1(R,mt,nt,dt,xt,_t,gt),C=new Zv(I),b=new tg(R),Rt=new Fv(R,b),B=new Jv(R,b,gt,Rt),st=new ty(R,B,b,Rt,gt),ft=new Qv(R,xt,At),et=new zv(dt),at=new p1(I,C,mt,xt,Rt,et),rt=new U1(I,dt),pt=new x1,Q=new S1(mt),F=new Uv(I,C,nt,st,p,l),yt=new R1(I,st,xt),$t=new F1(R,gt,xt,nt),ot=new Ov(R,mt,gt),Tt=new Kv(R,mt,gt),gt.programs=at.programs,I.capabilities=xt,I.extensions=mt,I.properties=dt,I.renderLists=pt,I.shadowMap=yt,I.state=nt,I.info=gt}x!==Ln&&(L=new ny(x,e.width,e.height,o,i,r));let Mt=new Hu(I,R);this.xr=Mt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w!==void 0&&(vt=w,this.setSize(Lt,Xt,!1))},this.getSize=function(w){return w.set(Lt,Xt)},this.setSize=function(w,z,tt=!0){if(Mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=w,Xt=z,e.width=Math.floor(w*vt),e.height=Math.floor(z*vt),tt===!0&&(e.style.width=w+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Lt*vt,Xt*vt).floor()},this.setDrawingBufferSize=function(w,z,tt){Lt=w,Xt=z,vt=tt,e.width=Math.floor(w*tt),e.height=Math.floor(z*tt),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(x===Ln){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(it)},this.getViewport=function(w){return w.copy(qt)},this.setViewport=function(w,z,tt,Y){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,z,tt,Y),nt.viewport(it.copy(qt).multiplyScalar(K()).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,z,tt,Y){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,z,tt,Y),nt.scissor(Ut.copy(ee).multiplyScalar(K()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){nt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){Ht=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,tt=!0){let Y=0;if(w){let $=!1;if(J!==null){let Dt=J.texture.format;$=m.has(Dt)}if($){let Dt=J.texture.type,Gt=g.has(Dt),Pt=F.getClearColor(),Ot=F.getClearAlpha(),Yt=Pt.r,ie=Pt.g,me=Pt.b;Gt?(v[0]=Yt,v[1]=ie,v[2]=me,v[3]=Ot,R.clearBufferuiv(R.COLOR,0,v)):(M[0]=Yt,M[1]=ie,M[2]=me,M[3]=Ot,R.clearBufferiv(R.COLOR,0,M))}else Y|=R.COLOR_BUFFER_BIT}z&&(Y|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),F.dispose(),pt.dispose(),Q.dispose(),At.dispose(),dt.dispose(),C.dispose(),st.dispose(),B.dispose(),Rt.dispose(),$t.dispose(),at.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",cd),Mt.removeEventListener("sessionend",hd),As.stop()};function Kt(w){w.preventDefault(),va("WebGLRenderer: Context Lost."),D=!0}function ae(){va("WebGLRenderer: Context Restored."),D=!1;let w=gt.autoReset,z=yt.enabled,tt=yt.autoUpdate,Y=yt.needsUpdate,$=yt.type;le(),gt.autoReset=w,yt.enabled=z,yt.autoUpdate=tt,yt.needsUpdate=Y,yt.type=$}function Ft(w){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Re(w){let z=w.target;z.removeEventListener("dispose",Re),un(z)}function un(w){ss(w),dt.remove(w)}function ss(w){let z=dt.get(w).programs;z!==void 0&&(z.forEach(function(tt){at.releaseProgram(tt)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,tt,Y,$,Dt){z===null&&(z=k);let Gt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Pt=M0(w,z,tt,Y,$);nt.setMaterial(Y,Gt);let Ot=tt.index,Yt=1;if(Y.wireframe===!0){if(Ot=B.getWireframeAttribute(tt),Ot===void 0)return;Yt=2}let ie=tt.drawRange,me=tt.attributes.position,Vt=ie.start*Yt,ge=(ie.start+ie.count)*Yt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*Yt),ge=Math.min(ge,(Dt.start+Dt.count)*Yt)),Ot!==null?(Vt=Math.max(Vt,0),ge=Math.min(ge,Ot.count)):me!=null&&(Vt=Math.max(Vt,0),ge=Math.min(ge,me.count));let Je=ge-Vt;if(Je<0||Je===1/0)return;Rt.setup($,Y,Pt,tt,Ot);let Fe,Ie=ot;if(Ot!==null&&(Fe=b.get(Ot),Ie=Tt,Ie.setIndex(Fe)),$.isMesh)Y.wireframe===!0?(nt.setLineWidth(Y.wireframeLinewidth*K()),Ie.setMode(R.LINES)):Ie.setMode(R.TRIANGLES);else if($.isLine){let _n=Y.linewidth;_n===void 0&&(_n=1),nt.setLineWidth(_n*K()),$.isLineSegments?Ie.setMode(R.LINES):$.isLineLoop?Ie.setMode(R.LINE_LOOP):Ie.setMode(R.LINE_STRIP)}else $.isPoints?Ie.setMode(R.POINTS):$.isSprite&&Ie.setMode(R.TRIANGLES);if($.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _n=$._multiDrawStarts,Wt=$._multiDrawCounts,wn=$._multiDrawCount,Te=Ot?b.get(Ot).bytesPerElement:1,Rs=dt.get(Y).currentProgram.getUniforms();for(let Mn=0;Mn<wn;Mn++)Rs.setValue(R,"_gl_DrawID",Mn),Ie.render(_n[Mn]/Te,Wt[Mn])}else if($.isInstancedMesh)Ie.renderInstances(Vt,Je,$.count);else if(tt.isInstancedBufferGeometry){let _n=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Wt=Math.min(tt.instanceCount,_n);Ie.renderInstances(Vt,Je,Wt)}else Ie.render(Vt,Je)};function ld(w,z,tt,Y){O!==null&&w.isNodeMaterial&&O.setObject(Y,w),St===!0&&et.setState(w,tt,!1),w.transparent===!0&&w.side===Ye&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,jr(w,z,Y),w.side=xs,w.needsUpdate=!0,jr(w,z,Y),w.side=Ye):jr(w,z,Y)}this.compile=function(w,z,tt=null){tt===null&&(tt=w),O!==null&&O.renderStart(w,z,tt),T=Q.get(tt),T.init(z),S.push(T),tt.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),w!==tt&&w.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Bt=this.localClippingEnabled,St=et.init(this.clippingPlanes,Bt),St===!0&&et.setGlobalState(this.clippingPlanes,z),O!==null&&yt.render(T.state.shadowsArray,tt,z);let Y=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Dt=$.material;if(Dt)if(Array.isArray(Dt))for(let Gt=0;Gt<Dt.length;Gt++){let Pt=Dt[Gt];ld(Pt,tt,z,$),Y.add(Pt)}else ld(Dt,tt,z,$),Y.add(Dt)}),T=S.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(w,z,tt=null){let Y=this.compile(w,z,tt);return new Promise($=>{function Dt(){if(Y.forEach(function(Gt){let Ot=dt.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&Y.delete(Gt)}),Y.size===0){$(w);return}setTimeout(Dt,10)}mt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let gh=null;function y0(w){gh&&gh(w)}function cd(){As.stop()}function hd(){As.start()}let As=new pp;As.setAnimationLoop(y0),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(w){gh=w,Mt.setAnimationLoop(w),w===null?As.stop():As.start()},Mt.addEventListener("sessionstart",cd),Mt.addEventListener("sessionend",hd),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,z);let tt=Mt.enabled===!0&&Mt.isPresenting===!0,Y=L!==null&&(J===null||tt)&&L.begin(I,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(z),z=Mt.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,z,J),T=Q.get(w,S.length),T.init(z),T.state.textureUnits=At.getTextureUnits(),S.push(T),Et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?wt.setFromArrayCamera(z):ut.setFromProjectionMatrix(Et,Zn,z.reversedDepth),Bt=this.localClippingEnabled,St=et.init(this.clippingPlanes,Bt),E=pt.get(w,y.length),E.init(),y.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Gt=I.xr.getDepthSensingMesh();Gt!==null&&xh(Gt,z,-1/0,I.sortObjects)}xh(w,z,0,I.sortObjects),E.finish(),O!==null&&O.updateLights(T.state.lightsArray),I.sortObjects===!0&&E.sort(Ht,Ee),q=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,q&&F.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),St===!0&&et.beginShadows();let $=T.state.shadowsArray;if(yt.render($,w,z),St===!0&&et.endShadows(),(Y&&L.hasRenderPass())===!1){let Gt=E.opaque,Pt=E.transmissive;if(T.setupLights(),z.isArrayCamera){let Ot=z.cameras;if(Pt.length>0)for(let Yt=0,ie=Ot.length;Yt<ie;Yt++){let me=Ot[Yt];dd(Gt,Pt,w,me)}q&&F.render(w);for(let Yt=0,ie=Ot.length;Yt<ie;Yt++){let me=Ot[Yt];ud(E,w,me,me.viewport)}}else Pt.length>0&&dd(Gt,Pt,w,z),q&&F.render(w),ud(E,w,z)}J!==null&&G===0&&(At.updateMultisampleRenderTarget(J),At.updateRenderTargetMipmap(J)),Y&&L.end(I),w.isScene===!0&&w.onAfterRender(I,w,z),Rt.resetDefaultState(),V=-1,Z=null,S.pop(),S.length>0?(T=S[S.length-1],At.setTextureUnits(T.state.textureUnits),St===!0&&et.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,O!==null&&O.renderEnd()};function xh(w,z,tt,Y){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)tt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Gt=z.isArrayCamera?wt:ut;if(!w.frustumCulled||w.intersectsFrustum(Gt)){Y&&A.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let Pt=st.update(w),Ot=w.material;Ot.visible&&E.push(w,Pt,Ot,tt,A.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Gt=z.isArrayCamera?wt:ut;if(!w.frustumCulled||w.intersectsFrustum(Gt)){let Pt=st.update(w),Ot=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),A.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),A.copy(Pt.boundingSphere.center)),A.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(Ot)){let Yt=Pt.groups;for(let ie=0,me=Yt.length;ie<me;ie++){let Vt=Yt[ie],ge=Ot[Vt.materialIndex];ge&&ge.visible&&E.push(w,Pt,ge,tt,A.z,Vt,z)}}else Ot.visible&&E.push(w,Pt,Ot,tt,A.z,null,z)}}}let Dt=w.children;for(let Gt=0,Pt=Dt.length;Gt<Pt;Gt++)xh(Dt[Gt],z,tt,Y)}function ud(w,z,tt,Y){let{opaque:$,transmissive:Dt,transparent:Gt}=w;T.setupLightsView(tt),St===!0&&et.setGlobalState(I.clippingPlanes,tt),Y&&nt.viewport(it.copy(Y)),$.length>0&&bo($,z,tt),Dt.length>0&&bo(Dt,z,tt),Gt.length>0&&bo(Gt,z,tt),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function dd(w,z,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let Vt=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new Ze(1,1,{generateMipmaps:!0,type:Vt?an:Ln,minFilter:Ji,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Dt=T.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||it;Dt.setSize(Gt.z*I.transmissionResolutionScale,Gt.w*I.transmissionResolutionScale);let Pt=I.getRenderTarget(),Ot=I.getActiveCubeFace(),Yt=I.getActiveMipmapLevel();I.setRenderTarget(Dt),I.getClearColor(j),bt=I.getClearAlpha(),bt<1&&I.setClearColor(16777215,.5),I.clear(),q&&F.render(tt);let ie=I.toneMapping;I.toneMapping=Ai;let me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),St===!0&&et.setGlobalState(I.clippingPlanes,Y),bo(w,tt,Y),At.updateMultisampleRenderTarget(Dt),At.updateRenderTargetMipmap(Dt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ge=0,Je=z.length;ge<Je;ge++){let Fe=z[ge],{object:Ie,geometry:_n,material:Wt,group:wn}=Fe;if(Wt.side===Ye&&Ie.layers.test(Y.layers)){let Te=Wt.side;Wt.side=rn,Wt.needsUpdate=!0,fd(Ie,tt,Y,_n,Wt,wn),Wt.side=Te,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(At.updateMultisampleRenderTarget(Dt),At.updateRenderTargetMipmap(Dt))}I.setRenderTarget(Pt,Ot,Yt),I.setClearColor(j,bt),me!==void 0&&(Y.viewport=me),I.toneMapping=ie}function bo(w,z,tt){let Y=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Dt=w.length;$<Dt;$++){let Gt=w[$],{object:Pt,geometry:Ot,group:Yt}=Gt,ie=Gt.material;ie.allowOverride===!0&&Y!==null&&(ie=Y),Pt.layers.test(tt.layers)&&fd(Pt,z,tt,Ot,ie,Yt)}}function fd(w,z,tt,Y,$,Dt){O!==null&&$.isNodeMaterial&&O.setObject(w,$),w.onBeforeRender(I,z,tt,Y,$,Dt),w.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(I,z,tt,Y,w,Dt),$.transparent===!0&&$.side===Ye&&$.forceSinglePass===!1?($.side=rn,$.needsUpdate=!0,I.renderBufferDirect(tt,z,Y,$,w,Dt),$.side=xs,$.needsUpdate=!0,I.renderBufferDirect(tt,z,Y,$,w,Dt),$.side=Ye):I.renderBufferDirect(tt,z,Y,$,w,Dt),w.onAfterRender(I,z,tt,Y,$,Dt)}function pd(w){let z=0;for(let tt of w)tt.texture!==null&&z++;return z}function jr(w,z,tt){z.isScene!==!0&&(z=k);let Y=dt.get(w),$=T.state.lights,Dt=T.state.shadowsArray,Gt=$.state.version,Pt=at.getParameters(w,$.state,Dt,z,tt,T.state.lightProbeGridArray),Ot=at.getProgramCacheKey(Pt),Yt=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=C.get(w.envMap||Y.environment,ie),Y.envMapRotation=Y.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",Re),Yt=new Map,Y.programs=Yt,Y.programVariants=new Map);let me=Yt.get(Ot);if(me!==void 0){if(Y.currentProgram===me&&Y.lightsStateVersion===Gt)return gd(w,Pt),me}else Pt.uniforms=at.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,tt,Pt),w.onBeforeCompile(Pt,I),me=at.acquireProgram(Pt,Ot),Yt.set(Ot,me),Y.uniforms=Pt.uniforms;let Vt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=et.uniform),gd(w,Pt),Y.needsLights=S0(w),Y.lightsStateVersion=Gt,Y.needsLights&&(Vt.ambientLightColor.value=$.state.ambient,Vt.lightProbe.value=$.state.probe,Vt.sunLights.value=$.state.sun,Vt.sunLightShadows.value=$.state.sunShadow,Vt.directionalLights.value=$.state.directional,Vt.directionalLightShadows.value=$.state.directionalShadow,Vt.spotLights.value=$.state.spot,Vt.spotLightShadows.value=$.state.spotShadow,Vt.rectAreaLights.value=$.state.rectArea,Vt.ltc_1.value=$.state.rectAreaLTC1,Vt.ltc_2.value=$.state.rectAreaLTC2,Vt.pointLights.value=$.state.point,Vt.pointLightShadows.value=$.state.pointShadow,Vt.hemisphereLights.value=$.state.hemi,Vt.sunShadowMatrix.value=$.state.sunShadowMatrix,Vt.sunShadowCascade.value=$.state.sunShadowCascade,Vt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Vt.spotLightMatrix.value=$.state.spotLightMatrix,Vt.spotLightMap.value=$.state.spotLightMap,Vt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=pd(T.state.lightProbeGridArray),Y.currentProgram=me,Y.uniformsList=null,me}function _0(w,z,tt,Y,$){let Dt=dt.get(w),Gt=Dt.currentProgram.id+","+Y+","+$,Pt=Dt.programVariants.get(Gt);return Pt===void 0?(Pt=jr(w,z,tt),Dt.programVariants.set(Gt,Pt)):(Dt.currentProgram=Pt,Dt.uniformsList=null,Dt.outputColorSpace=Y,Dt.toneMapping=$),Pt}function md(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Br.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function gd(w,z){let tt=dt.get(w);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function M0(w,z,tt,Y,$){z.isScene!==!0&&(z=k),At.resetTextureUnits();let Dt=z.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Pt=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ue.workingColorSpace,Ot=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Yt=C.get(Y.envMap||Gt,Ot),ie=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,me=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Vt=!!tt.morphAttributes.position,ge=!!tt.morphAttributes.normal,Je=!!tt.morphAttributes.color,Fe=Ai;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Fe=I.toneMapping);let Ie=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,_n=Ie!==void 0?Ie.length:0,Wt=dt.get(Y),wn=T.state.lights;if(St===!0&&(Bt===!0||w!==Z)){let Xe=w===Z&&Y.id===V;et.setState(Y,w,Xe)}let Te=!1,Rs=!1;Y.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==wn.state.version||$.isBatchedMesh&&Wt.batching===!1||!$.isBatchedMesh&&Wt.batching===!0||$.isBatchedMesh&&Wt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Wt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Wt.instancing===!1||!$.isInstancedMesh&&Wt.instancing===!0||$.isSkinnedMesh&&Wt.skinning===!1||!$.isSkinnedMesh&&Wt.skinning===!0||$.isInstancedMesh&&Wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Wt.instancingMorph===!1&&$.morphTexture!==null||Wt.envMap!==Yt||Y.fog===!0&&Wt.fog!==Dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==et.numPlanes||Wt.numIntersection!==et.numIntersection)||Wt.vertexAlphas!==ie||Wt.vertexTangents!==me||Wt.morphTargets!==Vt||Wt.morphNormals!==ge||Wt.morphColors!==Je||Wt.morphTargetsCount!==_n||Wt.numLightProbeGrids!==pd(T.state.lightProbeGridArray)?Te=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==Fe)&&(Rs=!0):(Te=!0,Wt.__version=Y.version);let Mn=Wt.currentProgram;(Te===!0||Rs===!0)&&(Mn=Rs===!0?_0(Y,z,$,Pt,Fe):jr(Y,z,$),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,Mn,Wt));let So=!1,rs=!1,Cs=!1,Me=Mn.getUniforms(),mn=Wt.uniforms;if(nt.useProgram(Mn.program)&&(So=!0,rs=!0,Cs=!0),Y.id!==V&&(V=Y.id,rs=!0),So||Z!==w){nt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(R,"projectionMatrix",w.projectionMatrix),Me.setValue(R,"viewMatrix",w.matrixWorldInverse);let dn=Me.map.cameraPosition;dn!==void 0&&dn.setValue(R,P.setFromMatrixPosition(w.matrixWorld)),xt.logarithmicDepthBuffer&&Me.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,rs=!0,Cs=!0)}if(Wt.needsLights&&(wn.state.sunShadowMap.length>0&&Me.setValue(R,"sunShadowMap",wn.state.sunShadowMap,At),wn.state.directionalShadowMap.length>0&&Me.setValue(R,"directionalShadowMap",wn.state.directionalShadowMap,At),wn.state.spotShadowMap.length>0&&Me.setValue(R,"spotShadowMap",wn.state.spotShadowMap,At),wn.state.pointShadowMap.length>0&&Me.setValue(R,"pointShadowMap",wn.state.pointShadowMap,At)),$.isSkinnedMesh){Me.setOptional(R,$,"bindMatrix"),Me.setOptional(R,$,"bindMatrixInverse");let Xe=$.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Me.setValue(R,"boneTexture",Xe.boneTexture,At))}$.isBatchedMesh&&(Me.setOptional(R,$,"batchingTexture"),Me.setValue(R,"batchingTexture",$._matricesTexture,At),Me.setOptional(R,$,"batchingIdTexture"),Me.setValue(R,"batchingIdTexture",$._indirectTexture,At),Me.setOptional(R,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(R,"batchingColorTexture",$._colorsTexture,At));let ei=tt.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&ft.update($,tt,Mn),(rs||Wt.receiveShadow!==$.receiveShadow)&&(Wt.receiveShadow=$.receiveShadow,Me.setValue(R,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(mn.envMapIntensity.value=z.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=B1()),rs){if(Me.setValue(R,"toneMappingExposure",I.toneMappingExposure),Wt.needsLights&&b0(mn,Cs),Dt&&Y.fog===!0&&rt.refreshFogUniforms(mn,Dt),rt.refreshMaterialUniforms(mn,Y,vt,Xt,T.state.transmissionRenderTarget[w.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Xe=_,dn=0;for(let Bi of T.state.lightProbeGridArray)Bi.texture!==null&&(Xe.textures[dn]=Bi.texture,Xe.min[dn]=Bi.boundingBox.min,Xe.max[dn]=Bi.boundingBox.max,Xe.resolution[dn]=Bi.resolution,dn++);for(let Bi in Xe)Xe[Bi].length=dn;mn.probesSH.value=Xe.textures,mn.probesMin.value=Xe.min,mn.probesMax.value=Xe.max,mn.probesResolution.value=Xe.resolution}Br.upload(R,md(Wt),mn,At)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Br.upload(R,md(Wt),mn,At),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(R,"center",$.center),Me.setValue(R,"modelViewMatrix",$.modelViewMatrix),Me.setValue(R,"normalMatrix",$.normalMatrix),Me.setValue(R,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Xe=Y.uniformsGroups;for(let dn=0,Bi=Xe.length;dn<Bi;dn++){let vd=Xe[dn];$t.update(vd,Mn),$t.bind(vd,Mn)}}return Mn}function b0(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function S0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,z,tt){let Y=dt.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),dt.get(w.texture).__webglTexture=z,dt.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let tt=dt.get(w);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,tt=0){J=w,X=z,G=tt;let Y=null,$=!1,Dt=!1;if(w){let Pt=dt.get(w);if(Pt.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(R.FRAMEBUFFER,Pt.__webglFramebuffer),it.copy(w.viewport),Ut.copy(w.scissor),zt=w.scissorTest,nt.viewport(it),nt.scissor(Ut),nt.setScissorTest(zt),V=-1;return}else if(Pt.__webglFramebuffer===void 0)At.setupRenderTarget(w);else if(Pt.__hasExternalTextures)At.rebindTextures(w,dt.get(w.texture).__webglTexture,dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(Pt.__boundDepthTexture!==ie){if(ie!==null&&dt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Dt=!0);let Yt=dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?Y=Yt[z][tt]:Y=Yt[z],$=!0):w.samples>0&&At.useMultisampledRTT(w)===!1?Y=dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?Y=Yt[tt]:Y=Yt,it.copy(w.viewport),Ut.copy(w.scissor),zt=w.scissorTest}else it.copy(qt).multiplyScalar(vt).floor(),Ut.copy(ee).multiplyScalar(vt).floor(),zt=ne;if(tt!==0&&(Y=W),nt.bindFramebuffer(R.FRAMEBUFFER,Y)&&nt.drawBuffers(w,Y),nt.viewport(it),nt.scissor(Ut),nt.setScissorTest(zt),$){let Pt=dt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,tt)}else if(Dt){let Pt=z;for(let Ot=0;Ot<w.textures.length;Ot++){let Yt=dt.get(w.textures[Ot]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ot,Yt.__webglTexture,tt,Pt)}}else if(w!==null&&tt!==0){let Pt=dt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pt.__webglTexture,tt)}V=-1};function xd(w){let z=dt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=xt.textureFormatReadable(w.format),z.__typeReadable=xt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,tt,Y,$,Dt,Gt,Pt=0){if(!(w&&w.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){nt.bindFramebuffer(R.FRAMEBUFFER,Ot);try{let Yt=w.textures[Pt],ie=Yt.format,me=Yt.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pt);let Vt=xd(Yt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-Y&&tt>=0&&tt<=w.height-$&&R.readPixels(z,tt,Y,$,_t.convert(ie),_t.convert(me),Dt)}finally{let Yt=J!==null?dt.get(J).__webglFramebuffer:null;nt.bindFramebuffer(R.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,z,tt,Y,$,Dt,Gt,Pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(z>=0&&z<=w.width-Y&&tt>=0&&tt<=w.height-$){nt.bindFramebuffer(R.FRAMEBUFFER,Ot);let Yt=w.textures[Pt],ie=Yt.format,me=Yt.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pt);let Vt=xd(Yt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ge),R.bufferData(R.PIXEL_PACK_BUFFER,Dt.byteLength,R.STREAM_READ),R.readPixels(z,tt,Y,$,_t.convert(ie),_t.convert(me),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Je=J!==null?dt.get(J).__webglFramebuffer:null;nt.bindFramebuffer(R.FRAMEBUFFER,Je);let Fe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Of(R,Fe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ge),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Dt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ge),R.deleteSync(Fe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,tt=0){let Y=Math.pow(2,-tt),$=Math.floor(w.image.width*Y),Dt=Math.floor(w.image.height*Y),Gt=z!==null?z.x:0,Pt=z!==null?z.y:0;At.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,tt,0,0,Gt,Pt,$,Dt),nt.unbindTexture()},this.copyTextureToTexture=function(w,z,tt=null,Y=null,$=0,Dt=0){let Gt,Pt,Ot,Yt,ie,me,Vt,ge,Je,Fe=w.isCompressedTexture?w.mipmaps[Dt]:w.image;if(tt!==null)Gt=tt.max.x-tt.min.x,Pt=tt.max.y-tt.min.y,Ot=tt.isBox3?tt.max.z-tt.min.z:1,Yt=tt.min.x,ie=tt.min.y,me=tt.isBox3?tt.min.z:0;else{let Me=Math.pow(2,-$);Gt=Math.floor(Fe.width*Me),Pt=Math.floor(Fe.height*Me),w.isDataArrayTexture?Ot=Fe.depth:w.isData3DTexture?Ot=Math.floor(Fe.depth*Me):Ot=1,Yt=0,ie=0,me=0}Y!==null?(Vt=Y.x,ge=Y.y,Je=Y.z):(Vt=0,ge=0,Je=0);let Ie=_t.convert(z.format),_n=_t.convert(z.type),Wt;z.isData3DTexture?(At.setTexture3D(z,0),Wt=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(At.setTexture2DArray(z,0),Wt=R.TEXTURE_2D_ARRAY):(At.setTexture2D(z,0),Wt=R.TEXTURE_2D),nt.activeTexture(R.TEXTURE0),nt.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),nt.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),nt.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);let wn=nt.getParameter(R.UNPACK_ROW_LENGTH),Te=nt.getParameter(R.UNPACK_IMAGE_HEIGHT),Rs=nt.getParameter(R.UNPACK_SKIP_PIXELS),Mn=nt.getParameter(R.UNPACK_SKIP_ROWS),So=nt.getParameter(R.UNPACK_SKIP_IMAGES);nt.pixelStorei(R.UNPACK_ROW_LENGTH,Fe.width),nt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe.height),nt.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),nt.pixelStorei(R.UNPACK_SKIP_ROWS,ie),nt.pixelStorei(R.UNPACK_SKIP_IMAGES,me);let rs=w.isDataArrayTexture||w.isData3DTexture,Cs=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Me=dt.get(w),mn=dt.get(z),ei=dt.get(Me.__renderTarget),Xe=dt.get(mn.__renderTarget);nt.bindFramebuffer(R.READ_FRAMEBUFFER,ei.__webglFramebuffer),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let dn=0;dn<Ot;dn++)rs&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dt.get(w).__webglTexture,$,me+dn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dt.get(z).__webglTexture,Dt,Je+dn)),R.blitFramebuffer(Yt,ie,Yt+Gt,ie+Pt,Vt,ge,Vt+Gt,ge+Pt,R.DEPTH_BUFFER_BIT,R.NEAREST);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||dt.has(w)){let Me=dt.get(w),mn=dt.get(z);nt.bindFramebuffer(R.READ_FRAMEBUFFER,U),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,H);for(let ei=0;ei<Ot;ei++)rs?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Me.__webglTexture,$,me+ei):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Me.__webglTexture,$),Cs?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mn.__webglTexture,Dt,Je+ei):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mn.__webglTexture,Dt),$!==0?R.blitFramebuffer(Yt,ie,Yt+Gt,ie+Pt,Vt,ge,Vt+Gt,ge+Pt,R.COLOR_BUFFER_BIT,R.NEAREST):Cs?R.copyTexSubImage3D(Wt,Dt,Vt,ge,Je+ei,Yt,ie,Gt,Pt):R.copyTexSubImage2D(Wt,Dt,Vt,ge,Yt,ie,Gt,Pt);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Cs?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Wt,Dt,Vt,ge,Je,Gt,Pt,Ot,Ie,_n,Fe.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Wt,Dt,Vt,ge,Je,Gt,Pt,Ot,Ie,Fe.data):R.texSubImage3D(Wt,Dt,Vt,ge,Je,Gt,Pt,Ot,Ie,_n,Fe):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Dt,Vt,ge,Gt,Pt,Ie,_n,Fe.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Dt,Vt,ge,Fe.width,Fe.height,Ie,Fe.data):R.texSubImage2D(R.TEXTURE_2D,Dt,Vt,ge,Gt,Pt,Ie,_n,Fe);nt.pixelStorei(R.UNPACK_ROW_LENGTH,wn),nt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Te),nt.pixelStorei(R.UNPACK_SKIP_PIXELS,Rs),nt.pixelStorei(R.UNPACK_SKIP_ROWS,Mn),nt.pixelStorei(R.UNPACK_SKIP_IMAGES,So),Dt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&R.generateMipmap(Wt),nt.unbindTexture()},this.initRenderTarget=function(w){dt.get(w).__webglFramebuffer===void 0&&At.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?At.setTextureCube(w,0):w.isData3DTexture?At.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?At.setTexture2DArray(w,0):At.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){X=0,G=0,J=null,nt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var qs={};T0(qs,{ARENA:()=>Pn,BRIDGE:()=>Ac,CASTLE:()=>De,CAULDRON:()=>wc,CAUSEWAY:()=>Gu,COLOSSUS:()=>Dn,GORGE:()=>ve,GROVE:()=>_s,HALF:()=>Qi,HAMLET:()=>Hr,LIGHTHOUSE:()=>Ii,PLAZAS:()=>Vu,REGIONS:()=>Wu,RES:()=>z1,ROADS:()=>Rc,RUINS:()=>xn,START:()=>Li,STEP:()=>k1,STONECIRCLE:()=>Ms,VILLAGE_Y:()=>Pi,coastX:()=>Vn,riverWaterY:()=>Nn,riverZ:()=>Oe});var Qi=260,z1=261,k1=2,Pi=4,De={x:0,z:-188,rPlat:38,rChasm:66,y:14},Gu={x:0,z0:-104,z1:-151,y:14,w:9},Ii={x:170,z:-40},Hr={x:-72,z:-98},Pn={x:-90,z:-124},Dn={x:-100,z:-146},_s={x:32,z:168},wc={x:29,z:163},xn={x:-112,z:172},Ms={x:-128,z:10},Ac={x:6,z0:53,z1:103,y:6,w:8},ve={w0:-215,e0:140},Li={x:0,z:38,yaw:0};function Oe(s){return 74+7*Math.sin(s/40)+3*Math.sin(s/17+1.3)}function Nn(s){return-2-(Math.min(Math.max(s,ve.w0),ve.e0)-ve.w0)*.008}function Vn(s){return 198+8*Math.sin(s/38)+4*Math.sin(s/11+2)}var Rc=[{id:"main",type:"cobble",w:10.6,pts:[[0,46],[0,-50]]},{id:"cross",type:"cobble",w:7,pts:[[-54,-4],[54,-4]]},{id:"southgate",type:"cobble",w:6.5,pts:[[0,44,4],[2.5,49,5],[6,53.5,6]]},{id:"north",type:"cobble",w:6.5,pts:[[0,-72,4],[0,-86],[0,-104.5,14]]},{id:"east",type:"cobble",w:5,pts:[[52,-4],[70,-7],[92,-9],[112,-14],[128,-20],[139,-27],[149,-22],[157,-17],[164,-23],[166,-31]]},{id:"forest",type:"dirt",w:4.2,pts:[[6,102.5,6],[8,110],[13,124],[19,139],[25,152],[28,160]]},{id:"ruins",type:"dirt",w:3.6,pts:[[13,124],[-8,136],[-36,148],[-64,158],[-88,166],[-104,171]]},{id:"trail",type:"dirt",w:3.2,pts:[[13,55],[21,59,2.6],[29,64,.2],[37,68.4,-1.9],[50,71.2,-2.9],[62,70.5]]},{id:"hamlet",type:"dirt",w:4,pts:[[-11,-67],[-24,-74],[-42,-82],[-58,-90],[-70,-98],[-82,-109],[-90,-121]]},{id:"west",type:"dirt",w:4,pts:[[-54,-4],[-75,-2],[-100,4],[-121,9]]},{id:"beach",type:"dirt",w:3.2,pts:[[128,-20],[146,-4],[160,12],[174,24]]}],Vu=[{type:"disc",x:0,z:-62,r:14},{type:"rect",x:17.5,z:-16,hx:12.5,hz:8},{type:"rect",x:0,z:-155,hx:10,hz:5,y:14}],Wu=[{id:"castle",name:"Citadelle d\u2019Astrelune",mood:"mystic",test:(s,t)=>t<-100&&Math.abs(s)<70},{id:"hamlet",name:"Hameau-de-Pierre",mood:"dark",test:(s,t)=>Math.hypot(s+80,t+112)<48},{id:"village",name:"Brumeval",mood:"calm",test:(s,t)=>s>-62&&s<62&&t>-80&&t<50},{id:"lighthouse",name:"Pointe-aux-Lunes",mood:"sea",test:(s,t)=>s>135&&t<52},{id:"gorge",name:"Gorge des Lueurs",mood:"mystic",test:(s,t)=>Math.abs(t-Oe(s))<26&&s>-230&&s<150},{id:"grove",name:"Clairi\xE8re de Z\xE9phyrin",mood:"grove",test:(s,t)=>Math.hypot(s-32,t-168)<30},{id:"ruins",name:"Ruines de Vieille-Garde",mood:"dark",test:(s,t)=>Math.hypot(s+112,t-172)<34},{id:"forest",name:"Bois-Lumi\xE8re",mood:"grove",test:(s,t)=>t>95},{id:"circle",name:"Cercle des Veilleurs",mood:"mystic",test:(s,t)=>Math.hypot(s+128,t-10)<22},{id:"west",name:"Landes de l\u2019Ouest",mood:"calm",test:(s,t)=>s<-62},{id:"hills",name:"Collines de Brume",mood:"calm",test:()=>!0}];var Tp=Math.PI*2,ye=(s,t,e)=>s<t?t:s>e?e:s,fe=(s,t,e)=>s+(t-s)*e,se=(s,t,e)=>{let n=ye((e-s)/(t-s),0,1);return n*n*(3-2*n)},Ve=(s,t,e,n)=>fe(s,t,1-Math.exp(-e*n));function bs(s){return s=(s+Math.PI)%Tp,s<0&&(s+=Tp),s-Math.PI}var fo=(s,t,e,n)=>s+bs(t-s)*(1-Math.exp(-e*n));function tn(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cc(s,t,e=0){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function pi(s,t,e=0){let n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Cc(n,i,e),h=Cc(n+1,i,e),d=Cc(n,i+1,e),u=Cc(n+1,i+1,e);return c+(h-c)*o+(d-c)*l+(c-h-d+u)*o*l}function Pc(s,t,e=4,n=0){let i=0,r=.5,a=0;for(let o=0;o<e;o++)i+=r*pi(s,t,n+o*17),a+=r,s*=2.03,t*=2.03,r*=.5;return i/a}function wp(s,t,e=4,n=0){let i=0,r=.5,a=0;for(let o=0;o<e;o++){let l=1-Math.abs(pi(s,t,n+o*31)*2-1);i+=r*l*l,a+=r,s*=2.1,t*=2.1,r*=.5}return i/a}var lS=tn(20261215);var{HALF:Ne,RES:pe,STEP:Un}=qs,In=new Float32Array(pe*pe),ts=new Float32Array(pe*pe*4),qu=new Float32Array(pe*pe);function Ap(s,t){let e=4.5+(Pc(s*.011+10,t*.011-7,4,3)-.5)*9+(Pc(s*.004+3,t*.004+9,3,7)-.5)*10,n=se(-185,-245,t)*(1-.7*(1-se(45,100,Math.abs(s)))),i=se(-170,-235,s),r=se(212,250,t),a=Math.max(n,i,r);a>.001&&(e+=a*a*(22+wp(s*.017,t*.017,4,5)*80));let o=Math.hypot(s-166,t+38);e+=21*(1-se(12,46,o));let l=Vn(t),c=se(l-44,l-22,s)*se(-8,6,t)*(1-se(40,54,t));e=fe(e,1.1+Math.max(0,l-s)*.035,c);let h=se(l-14,l+6,s);return e=fe(e,-9+pi(s*.05,t*.05)*2,h),e}function Gr(s,t,e,n,i,r,a,o){let l=Math.hypot(t-n,e-i);return fe(s,o,1-se(r,r+a,l))}var Xu={};function Ic(s,t,e){return Xu[s]===void 0&&(Xu[s]=Ap(t,e)),Xu[s]}function Yu(s,t){let e=Ap(s,t),n=Math.max(Math.abs(s)-56,Math.abs(t+15)-61);e=fe(e,4,1-se(0,22,n));let i=Math.hypot(s-De.x,t-De.z);if(i<112){let a=14-Math.max(0,i-84)*.42;e=Math.max(e,fe(e,a,se(114,100,i)))}if(i<De.rPlat+1)e=De.y;else if(i<De.rChasm+2){let a=Math.min(se(De.rPlat,De.rPlat+5,i),1-se(De.rChasm-5,De.rChasm+1,i));e=fe(e,-26+pi(s*.1,t*.1)*4,a)}e=Gr(e,s,t,Hr.x,Hr.z,22,14,8),e=Gr(e,s,t,Pn.x,Pn.z,22,14,9);let r=Math.hypot(s+116,t+168);if(r<48){let a=1-se(8,38,r);e=Math.max(e,fe(e,9+30*a+pi(s*.08,t*.08)*3*a,1-se(32,48,r)))}if(e=Gr(e,s,t,_s.x,_s.z,16,12,Ic("grove",_s.x,_s.z)),e=Gr(e,s,t,xn.x,xn.z,20,12,Ic("ruins",xn.x,xn.z)),e=Gr(e,s,t,Ii.x,Ii.z,9,6,Ic("lh",Ii.x,Ii.z)),e=Gr(e,s,t,Ms.x,Ms.z,10,8,Ic("sc",Ms.x,Ms.z)),s>ve.w0-40&&s<ve.e0+20){let a=Oe(s),o=Math.abs(t-a),l=pi(s*.07,t*.07),c=18+l*5,h=9+l*1.5,d=5.5;if(o<c){let u=Nn(s),f;if(o<d)f=u-1.7+o/d*.7;else if(o<h)f=u+.15+(o-d)/(h-d)*1.1;else{let x=(o-h)/(c-h);f=u+1.25+Math.pow(x,1.5)*(e-u-1.25)+(pi(s*.3,t*.3)-.5)*2.5*Math.sin(x*Math.PI)}let p=Math.min(se(ve.w0-3,ve.w0+5,s),1-se(ve.e0-4,ve.e0+3,s));e=fe(e,Math.min(e,f),p)}}return e}var Zu=[];function H1(){for(let s of Rc){let t=s.pts.map(r=>({x:r[0],z:r[1],h:r[2]!=null?r[2]:Yu(r[0],r[1]),ex:r[2]!=null})),e=[];for(let r=0;r<t.length-1;r++){let a=t[r],o=t[r+1],l=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.ceil(l/1.5));for(let h=0;h<c;h++){let d=h/c,u=fe(a.x,o.x,d),f=fe(a.z,o.z,d),p=a.ex||o.ex;e.push({x:u,z:f,h:p?fe(a.h,o.h,d):Yu(u,f),fixed:p||h===0&&a.ex})}}let n=t[t.length-1];e.push({x:n.x,z:n.z,h:n.h,fixed:n.ex});let i=e.map(r=>r.h);for(let r=0;r<3;r++){for(let a=1;a<e.length-1;a++)e[a].fixed||(i[a]=(e[a-1].h+e[a].h*2+e[a+1].h)/4);for(let a=1;a<e.length-1;a++)e[a].fixed||(e[a].h=i[a])}s.samples=e;for(let r=0;r<e.length-1;r++){let a=e[r],o=e[r+1];Zu.push({ax:a.x,az:a.z,ah:a.h,bx:o.x,bz:o.z,bh:o.h,hw:s.w/2,type:s.type,road:s})}}}var Ys=16,Rp=Math.ceil(Ne*2/Ys),Lc=new Map;function G1(){Zu.forEach((s,t)=>{let e=s.hw+6,n=Math.floor((Math.min(s.ax,s.bx)-e+Ne)/Ys),i=Math.floor((Math.max(s.ax,s.bx)+e+Ne)/Ys),r=Math.floor((Math.min(s.az,s.bz)-e+Ne)/Ys),a=Math.floor((Math.max(s.az,s.bz)+e+Ne)/Ys);for(let o=n;o<=i;o++)for(let l=r;l<=a;l++){let c=l*Rp+o;Lc.has(c)||Lc.set(c,[]),Lc.get(c).push(t)}})}function Dc(s,t){let e=Math.floor((s+Ne)/Ys),n=Math.floor((t+Ne)/Ys),i=Lc.get(n*Rp+e),r=null,a=1e9,o=0;if(!i)return null;for(let l of i){let c=Zu[l],h=c.bx-c.ax,d=c.bz-c.az,u=h*h+d*d,f=u>0?((s-c.ax)*h+(t-c.az)*d)/u:0;f=ye(f,0,1);let p=Math.hypot(s-c.ax-h*f,t-c.az-d*f)-c.hw;p<a&&(a=p,r=c,o=f)}return r?{seg:r,d:a,t:o,h:fe(r.ah,r.bh,o)}:null}function Cp(s){H1(),G1();for(let t=0;t<pe;t++){let e=-Ne+t*Un;for(let n=0;n<pe;n++){let i=-Ne+n*Un,r=Yu(i,e),a=Dc(i,e),o=0;a&&a.d<5&&(o=1-se(-.4,a.seg.type==="dirt"?3.5:4.5,a.d),r=fe(r,a.h-(a.d<0?.12:0),o),a.seg.type!=="dirt"&&(o=-o)),In[t*pe+n]=r,qu[t*pe+n]=o}}s&&s();for(let t=0;t<pe;t++)for(let e=0;e<pe;e++){let n=t*pe+e,i=-Ne+e*Un,r=-Ne+t*Un,a=In[n],o=In[t*pe+Math.min(pe-1,e+1)]-In[t*pe+Math.max(0,e-1)],l=In[Math.min(pe-1,t+1)*pe+e]-In[Math.max(0,t-1)*pe+e],c=Math.hypot(o,l)/(2*Un),h=se(.55,1.05,c)+se(26,44,a)*.7,d=Vn(r),u=se(3.2,1.2,a)*se(d-60,d-36,i),f=qu[n],p=Math.max(0,f)*.95;p+=(1-se(16,24,Math.hypot(i-Hr.x,r-Hr.z)))*.5,p+=(1-se(14,26,Math.hypot(i-xn.x,r-xn.z)))*.6,p+=(1-se(10,16,Math.hypot(i-Pn.x,r-Pn.z)))*.5,p+=se(.6,.8,Pc(i*.03,r*.03,3,77))*.5,i>ve.w0&&i<ve.e0&&Math.abs(r-Oe(i))<11&&(p+=.6,h+=.3),Math.hypot(i-De.x,r-De.z)<De.rPlat&&(p+=.4),h=ye(h,0,1),u=ye(u,0,1)*(1-h),p=ye(p,0,1)*(1-h)*(1-u);let x=Math.max(0,1-h-u-p);ts[n*4]=x,ts[n*4+1]=p,ts[n*4+2]=h,ts[n*4+3]=u}}function We(s,t){let e=(ye(s,-Ne,Ne-.001)+Ne)/Un,n=(ye(t,-Ne,Ne-.001)+Ne)/Un,i=Math.floor(e),r=Math.floor(n),a=e-i,o=n-r,l=In[r*pe+i],c=In[r*pe+i+1],h=In[(r+1)*pe+i],d=In[(r+1)*pe+i+1];return a+o<=1?l+(c-l)*a+(h-l)*o:d+(h-d)*(1-a)+(c-d)*(1-o)}function Nc(s,t){return Math.hypot(We(s+1,t)-We(s-1,t),We(s,t+1)-We(s,t-1))/2}function Vr(s,t){let e=ye(Math.round((s+Ne)/Un),0,pe-1),n=ye(Math.round((t+Ne)/Un),0,pe-1);return qu[n*pe+e]}function po(s,t){let e=ye(Math.round((s+Ne)/Un),0,pe-1),i=(ye(Math.round((t+Ne)/Un),0,pe-1)*pe+e)*4;return[ts[i],ts[i+1],ts[i+2],ts[i+3]]}var V1=`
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
`,W1=`
  vec3 nG = texture2D(tGrassN, vWP.xz * 0.17).xyz;
  vec3 nR = texture2D(normalMap, vNormalMapUv).xyz;
  vec3 mapN = mix(nG, nR, clamp(vSplat.z * 1.3 + vSplat.y * 0.4, 0.0, 1.0)) * 2.0 - 1.0;
`;function Pp(s){let t=new Qe({color:16777215,roughness:.92,metalness:0,normalMap:s.rock.normalMap,normalScale:new lt(1.2,1.2)});t.onBeforeCompile=r=>{Object.assign(r.uniforms,{tGrass:{value:s.grass.map},tDirt:{value:s.dirt.map},tRock:{value:s.rock.map},tSand:{value:s.sand.map},tGrassN:{value:s.grass.normalMap},tNoise:{value:s.noise}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrass, tDirt, tRock, tSand, tGrassN, tNoise;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <map_fragment>",V1).replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",W1)};let e=new re,n=4,i=(pe-1)/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=i+1,l=new Float32Array(o*o*3),c=new Float32Array(o*o*3),h=new Float32Array(o*o*2),d=new Float32Array(o*o*4);for(let m=0;m<o;m++)for(let g=0;g<o;g++){let v=a*i+g,M=r*i+m,_=M*pe+v,E=m*o+g,T=-Ne+v*Un,y=-Ne+M*Un;l[E*3]=T,l[E*3+1]=In[_],l[E*3+2]=y;let S=In[M*pe+Math.max(0,v-1)],L=In[M*pe+Math.min(pe-1,v+1)],I=In[Math.max(0,M-1)*pe+v],D=In[Math.min(pe-1,M+1)*pe+v],O=S-L,W=2*Un,U=I-D,H=Math.hypot(O,W,U);c[E*3]=O/H,c[E*3+1]=W/H,c[E*3+2]=U/H,h[E*2]=T/10,h[E*2+1]=y/10;for(let X=0;X<4;X++)d[E*4+X]=ts[_*4+X]}let u=new Uint32Array(i*i*6),f=0;for(let m=0;m<i;m++)for(let g=0;g<i;g++){let v=m*o+g,M=v+1,_=v+o,E=_+1;u[f++]=v,u[f++]=_,u[f++]=M,u[f++]=M,u[f++]=_,u[f++]=E}let p=new xe;p.setAttribute("position",new de(l,3)),p.setAttribute("normal",new de(c,3)),p.setAttribute("uv",new de(h,2)),p.setAttribute("splat",new de(d,4)),p.setIndex(new de(u,1)),p.computeBoundingSphere();let x=new kt(p,t);x.receiveShadow=!0,e.add(x)}return e.userData.material=t,e}function Ip(s){let t=new re;for(let e of Rc){if(e.type==="dirt")continue;let n=e.samples,i=e.w/2,r=[],a=[],o=[],l=[],c=0;for(let f=0;f<n.length;f++){let p=n[Math.max(0,f-1)],x=n[Math.min(n.length-1,f+1)],m=x.x-p.x,g=x.z-p.z,v=Math.hypot(m,g)||1;m/=v,g/=v,f>0&&(c+=Math.hypot(n[f].x-n[f-1].x,n[f].z-n[f-1].z));let M=-g,_=m,E=4;for(let T=0;T<=E;T++){let y=T/E*2-1,S=n[f].x+M*i*y,L=n[f].z+_*i*y,I=Math.max(n[f].h,We(S,L))+.06+(e.id==="cross"?.03:0);r.push(S,I,L),o.push(0,1,0),a.push(y*i/2.5,c/2.5)}}let h=5;for(let f=0;f<n.length-1;f++)for(let p=0;p<4;p++){let x=f*h+p,m=x+1,g=x+h,v=g+1;l.push(x,m,g,m,v,g)}let d=new xe;d.setAttribute("position",new Zt(r,3)),d.setAttribute("normal",new Zt(o,3)),d.setAttribute("uv",new Zt(a,2)),d.setIndex(l),d.computeVertexNormals();let u=new kt(d,e.type==="blue"?s.cobbleBlue:s.cobble);u.receiveShadow=!0,t.add(u)}for(let e of Vu){let n,i=(e.y??4)+.1;e.type==="disc"?(n=new Cn(e.r,40),n.rotateX(-Math.PI/2)):(n=new Ge(e.hx*2,e.hz*2,4,4),n.rotateX(-Math.PI/2)),n.translate(e.x,i,e.z);let r=n.attributes.position,a=n.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/2.5,r.getZ(l)/2.5);let o=new kt(n,s.cobble);o.receiveShadow=!0,t.add(o)}return t}function Lp(s=512){let t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=e.createImageData(s,s),i=n.data;for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=-Ne+(a+.5)/s*Ne*2,l=-Ne+(r+.5)/s*Ne*2,c=We(o,l),h=po(o,l),d=Vr(o,l),u=30*h[0]+70*h[1]+85*h[2]+150*h[3],f=58*h[0]+55*h[1]+85*h[2]+138*h[3],p=52*h[0]+60*h[1]+105*h[2]+128*h[3],x=.75+ye((We(o-2,l-2)-c)*.15,-.3,.35);u*=x,f*=x,p*=x,d<-.5&&(u=150,f=145,p=160),c<-.3&&o>120&&(u=18,f=36,p=92),o>ve.w0&&o<ve.e0&&Math.abs(l-Oe(o))<6.5&&(u=60,f=150,p=255);let g=Math.hypot(o-De.x,l-De.z);g>De.rPlat+3&&g<De.rChasm-3&&(u=8,f=8,p=22);let v=(r*s+a)*4;i[v]=u,i[v+1]=f,i[v+2]=p,i[v+3]=255}return e.putImageData(n,0,0),t}var $u=(s,t)=>{let e=Ws.degToRad(s),n=Ws.degToRad(t);return new N(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)).normalize()},Di={vortex:$u(0,30),moon:$u(98,33),ember:$u(272,16)},X1=`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,q1=`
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
}`;function Dp(s){let t={uTime:{value:0},uVortex:{value:Di.vortex.clone()},uMoon:{value:Di.moon.clone()},uEmber:{value:Di.ember.clone()},uFog:{value:s.clone()},uMetA:{value:new N(0,1,0)},uMetB:{value:new N(0,1,0)},uMetT:{value:-1},uFlash:{value:0},uCalm:{value:0}},e=new Le({uniforms:t,vertexShader:X1,fragmentShader:q1,side:rn,depthWrite:!1,depthTest:!1}),n=new sn(1e3,48,24),i=new kt(n,e);return i.frustumCulled=!1,i.renderOrder=-10,{mesh:i,uniforms:t}}var Uc=class{constructor(t){this.u=t,this.t=-1,this.next=4,this.rate=1}update(t){if(this.t>=0)this.t+=t*this.speed,this.u.uMetT.value=this.t,this.t>1.4&&(this.t=-1,this.u.uMetT.value=-1);else if(this.next-=t*this.rate,this.next<=0){this.next=5+Math.random()*9;let e=Math.random()*Math.PI*2,n=.35+Math.random()*.5,i=new N(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)),r=e+(Math.random()-.5)*.6,a=n-.15-Math.random()*.2,o=new N(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a));this.u.uMetA.value.copy(i),this.u.uMetB.value.copy(o),this.t=0,this.speed=1.2+Math.random()}}};var Up=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
`,Y1=`
varying vec2 vUv; varying vec3 vWP;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Np=`
uniform float uTime; uniform float uFall;
varying vec2 vUv; varying vec3 vWP;
${Up}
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
  col += vec3(0.55, 0.85, 2.6) * foam * 0.9;
  vec2 cell = floor(vec2(U.x * 2.2 - flow * 5.0, U.y * 26.0));
  float sp = step(0.975, h21(cell)) * (0.5 + 0.5 * sin(uTime * 9.0 + h21(cell + 3.0) * 30.0));
  col += vec3(1.2, 1.8, 3.2) * sp;
  if (uFall > 0.5) col = mix(col, vec3(0.5, 0.8, 2.4), 0.35 + 0.4 * n3);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`,Z1=`
uniform float uTime; uniform vec3 uMoon; uniform vec3 uSkyHor; uniform sampler2D tDepth;
varying vec2 vUv; varying vec3 vWP;
${Up}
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
  float spec = pow(max(dot(R, normalize(uMoon)), 0.0), 220.0);
  float glit = pow(max(dot(R, normalize(uMoon)), 0.0), 30.0) * step(0.8, fbm2(vWP.xz * 0.9 + uTime * 0.6));
  col += vec3(1.0, 1.0, 1.15) * (spec * 6.0 + glit * 1.2);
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
}`;function $1(s,t,e,n,i){let r=[],a=[],o=[],l=0,c=0,h=null;for(let u=s;u<=t+.001;u+=e){let f=Oe(u),p=Oe(u+.5)-Oe(u-.5),x=Math.hypot(1,p),m=-p/x,g=1/x;h&&(c+=Math.hypot(u-h[0],f-h[1])),h=[u,f];let v=i(u);if(r.push(u-m*n,v,f-g*n,u+m*n,v,f+g*n),a.push(c/10,0,c/10,1),l>0){let M=(l-1)*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}l++}let d=new xe;return d.setAttribute("position",new Zt(r,3)),d.setAttribute("uv",new Zt(a,2)),d.setIndex(o),d.computeVertexNormals(),d}function Fp(s,t){let e=new re,n={uTime:{value:0}},i=(D,O={})=>new Le({uniforms:Gn.merge([Nt.fog,O]),vertexShader:Y1,fragmentShader:D,fog:!0}),r=i(Np,{uTime:{value:0},uFall:{value:0}}),a=new kt($1(ve.w0-2,ve.e0+2,1.5,7.5,D=>Nn(D)),r);e.add(a);let o=i(Np,{uTime:{value:0},uFall:{value:1}}),l=ve.w0,c=Oe(l),h=We(l-6,c)-.5,d=new Ge(10,Math.max(6,h-Nn(l)),6,12),u=d.attributes.position;for(let D=0;D<u.count;D++){let O=u.getY(D),W=O/d.parameters.height+.5;u.setZ(D,-Math.pow(1-W,2)*.5-W*2.5)}d.computeVertexNormals();let f=new kt(d,o);f.rotation.y=Math.PI/2,f.position.set(l-1.5,(h+Nn(l))/2,c),e.add(f);let p=new xe,x=[],m=[],g=[];for(let D=-1400;D<=1400;D+=20)g.push(D);g.forEach((D,O)=>{let W=Math.abs(D)<=260?Vn(D)-26:150;if(x.push(W,0,D,2600,0,D),O>0){let U=(O-1)*2;m.push(U,U+2,U+1,U+1,U+2,U+3)}}),p.setAttribute("position",new Zt(x,3)),p.setAttribute("uv",new Zt(new Float32Array(x.length/3*2),2)),p.setIndex(m),p.computeVertexNormals();let v=256,M=new Uint8Array(v*v*4);for(let D=0;D<v;D++)for(let O=0;O<v;O++){let W=-260+(O+.5)/v*260*2,U=-260+(D+.5)/v*260*2,H=We(W,U),X=Math.max(0,Math.min(1,-H/8)),G=(D*v+O)*4;M[G]=X*255,M[G+1]=M[G+2]=0,M[G+3]=255}let _=new Ns(M,v,v);_.magFilter=_.minFilter=gn,_.needsUpdate=!0;let E=i(Z1,{uTime:{value:0},uMoon:{value:s.moon.clone()},uSkyHor:{value:new It(.07,.045,.22)},tDepth:{value:_}}),T=new kt(p,E);T.frustumCulled=!1,e.add(T);let y=new He({color:new It(.015,.05,.3),transparent:!0,opacity:.6,blending:$e,depthWrite:!1,fog:!1}),S=new Os(De.rPlat+2,De.rChasm-2,64,1);S.rotateX(-Math.PI/2);let L=new kt(S,y);L.position.set(De.x,-21,De.z),e.add(L);let I=[r,o,E];return{group:e,fallPos:new N(l-1,Nn(l),c),caveX:ve.e0,update(D){for(let O of I)O.uniforms.uTime.value=D}}}function Wr(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Op(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=Op(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Op(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new de(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Bp=4,zp=s=>{Bp=s};function Fc(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function J1(s,t,e,n,i){let r=Math.floor(s),a=Math.floor(t),o=s-r,l=t-a,c=o*o*(3-2*o),h=l*l*(3-2*l),d=(r%e+e)%e,u=(a%n+n)%n,f=(d+1)%e,p=(u+1)%n,x=Fc(d,u,i),m=Fc(f,u,i),g=Fc(d,p,i),v=Fc(f,p,i);return x+(m-x)*c+(g-x)*h+(x-m-g+v)*c*h}function Ue(s,t,e,n,i,r=e){let a=0,o=.5,l=0,c=e,h=r;for(let d=0;d<n;d++)a+=o*J1(s*c,t*h,c,h,i+d*13),l+=o,o*=.5,c*=2,h*=2;return a/l}function jn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function Qn(s,{srgb:t=!0,repeat:e=!0}={}){let n=new Us(s);return n.colorSpace=t?nn:di,e&&(n.wrapS=n.wrapT=us),n.anisotropy=Bp,n.needsUpdate=!0,n}function K1(s,t,e){let n=jn(t,t),i=n.getContext("2d"),r=i.createImageData(t,t),a=r.data;for(let o=0;o<t;o++){let l=(o-1+t)%t*t,c=(o+1)%t*t,h=o*t;for(let d=0;d<t;d++){let u=(d-1+t)%t,f=(d+1)%t,p=(s[h+f]-s[h+u])*e,x=(s[c+d]-s[l+d])*e,m=-p,g=x,v=1,M=Math.hypot(m,g,v),_=(h+d)*4;a[_]=(m/M*.5+.5)*255,a[_+1]=(g/M*.5+.5)*255,a[_+2]=(v/M*.5+.5)*255,a[_+3]=255}}return i.putImageData(r,0,0),n}function es(s,t,e,n){let i=jn(s,s),r=i.getContext("2d"),a=r.createImageData(s,s),o=a.data;for(let l=0,c=s*s;l<c;l++)o[l*4]=ye(t[l*3],0,1)*255,o[l*4+1]=ye(t[l*3+1],0,1)*255,o[l*4+2]=ye(t[l*3+2],0,1)*255,o[l*4+3]=255;return r.putImageData(a,0,0),{map:Qn(i),normalMap:Qn(K1(e,s,n),{srgb:!1}),canvas:i}}function Ju({size:s=512,cells:t=7,seed:e=1,tint:n=[.55,.56,.66],moss:i=.6,wet:r=0}={}){let a=tn(e),o=t,l=s/o,c=new Float32Array(o*o),h=new Float32Array(o*o),d=new Float32Array(o*o*3),u=new Float32Array(o*o);for(let x=0;x<o;x++)for(let m=0;m<o;m++){let g=x*o+m;c[g]=(m+.22+a()*.56)*l,h[g]=(x+.22+a()*.56)*l;let v=.62+a()*.55,M=a();d[g*3]=n[0]*v*(M<.3?.88:M>.8?1.15:1),d[g*3+1]=n[1]*v*(M>.8?1:.97),d[g*3+2]=n[2]*v*(M<.3?1.15:M>.8?.84:1),u[g]=a()}let f=new Float32Array(s*s),p=new Float32Array(s*s*3);for(let x=0;x<s;x++)for(let m=0;m<s;m++){let g=m/s,v=x/s,M=m+(Ue(g,v,8,2,e+5)-.5)*l*.45,_=x+(Ue(g,v,8,2,e+9)-.5)*l*.45,E=Math.floor(M/l),T=Math.floor(_/l),y=1e9,S=1e9,L=0;for(let bt=-1;bt<=1;bt++)for(let Lt=-1;Lt<=1;Lt++){let Xt=E+Lt,vt=T+bt,Ht=(Xt%o+o)%o,Ee=(vt%o+o)%o,qt=Ee*o+Ht,ee=c[qt]+(Xt-Ht)*l,ne=h[qt]+(vt-Ee)*l,ut=Math.hypot(M-ee,_-ne);ut<y?(S=y,y=ut,L=qt):ut<S&&(S=ut)}let I=S-y,D=se(1.2,l*.16,I),O=Ue(g,v,32,3,e+3),W=1-Math.pow(y/(l*.8),2)*.45,U=x*s+m,H=se(.42,.72,Ue(g,v,4,3,e+11))*i;f[U]=D*(.55+.45*W+(u[L]-.5)*.25)+O*.18*D+(1-D)*O*.1;let X=d[L*3],G=d[L*3+1],J=d[L*3+2],V=(.42+.58*D)*(.8+.4*O)*(.85+.25*W);X*=V,G*=V,J*=V;let Z=H*(1-D)*.9+H*.25;X=X*(1-Z)+.1*Z,G=G*(1-Z)+.27*Z,J=J*(1-Z)+.11*Z;let it=1-D,Ut=.05+H*.05,zt=.055+H*.15,j=.07+H*.04;p[U*3]=X*(1-it)+Ut*it+r*.02,p[U*3+1]=G*(1-it)+zt*it+r*.02,p[U*3+2]=J*(1-it)+j*it+r*.06}return es(s,p,f,5.5)}function Xr({size:s=512,rows:t=8,seed:e=2,tint:n=[.5,.52,.6],mortar:i=[.1,.1,.12],moss:r=.35,minW:a=.12,maxW:o=.3,bevel:l=8,varA:c=.45}={}){let h=tn(e),d=s/t,u=[],f=[];for(let m=0;m<t;m++){let g=h()*s,v=[g],M=g;for(;;){let E=(a+h()*(o-a))*s;if(M+E>=g+s-a*s*.6){v.push(g+s);break}M+=E,v.push(M)}u.push(v);let _=[];for(let E=0;E<v.length-1;E++){let T=1-c/2+h()*c,y=h();_.push([n[0]*T*(y<.25?.9:y>.85?1.12:1),n[1]*T,n[2]*T*(y<.25?1.1:y>.85?.85:1),h()])}f.push(_)}let p=new Float32Array(s*s),x=new Float32Array(s*s*3);for(let m=0;m<s;m++)for(let g=0;g<s;g++){let v=g/s,M=m/s,_=(Ue(v,M,6,2,e+7)-.5)*10,E=(Ue(v,M,6,2,e+8)-.5)*6,T=((m+E)%s+s)%s,y=Math.min(t-1,Math.floor(T/d)),S=u[y],L=g+_;for(;L<S[0];)L+=s;for(;L>=S[0]+s;)L-=s;let I=0;for(;I<S.length-2&&L>=S[I+1];)I++;let D=Math.min(L-S[I],S[I+1]-L),O=Math.min(T-y*d,(y+1)*d-T),W=Math.min(D,O),U=se(1,l,W),H=f[y][I],X=Ue(v,M,24,3,e+3),G=Ue(v,M,5,3,e+21),J=m*s+g;p[J]=U*(.7+(H[3]-.5)*.3)+X*.22*U;let V=(.5+.5*U)*(.75+.5*X),Z=se(.5,.78,G)*r,it=H[0]*V,Ut=H[1]*V,zt=H[2]*V;it=it*(1-Z)+.09*Z,Ut=Ut*(1-Z)+.24*Z,zt=zt*(1-Z)+.1*Z;let j=1-U;x[J*3]=it*(1-j)+i[0]*j,x[J*3+1]=Ut*(1-j)+(i[1]+Z*.08)*j,x[J*3+2]=zt*(1-j)+i[2]*j}return es(s,x,p,4)}function kp({size:s=512,seed:t=3,plaster:e=[.8,.76,.7],wood:n=[.2,.12,.075]}={}){let i=new Float32Array(s*s),r=new Float32Array(s*s*3),a=s/512,o=22*a,l=[[30,500,238,300],[274,300,482,500],[30,18,238,150],[482,18,274,150]].map(h=>h.map(d=>d*a));function c(h,d,u){let f=u[2]-u[0],p=u[3]-u[1],x=ye(((h-u[0])*f+(d-u[1])*p)/(f*f+p*p),0,1);return{d:Math.hypot(h-u[0]-f*x,d-u[1]-p*x),t:x}}for(let h=0;h<s;h++)for(let d=0;d<s;d++){let u=d/s,f=h/s,p=h*s+d,x=0,m=0,g=Math.min(Math.abs(d-11*a),Math.abs(d-256*a),Math.abs(d-(s+11*a))),v=Math.min(Math.abs(h-10*a),Math.abs(h-502*a),Math.abs(h-298*a)),M=1e9;g<o/2&&(M=g,m=f*30,x=1),v<o/2&&v<M+2&&(M=Math.min(M,v),m=u*30,x=1);for(let T of l){let y=c(d,h,T);y.d<o*.42&&(M=Math.min(M,y.d),m=y.t*25,x=1)}let _=Ue(u,f,16,4,t+1),E=Ue(u,f,4,3,t+2);if(x){let T=.5+.5*Math.sin(m*6+_*8),y=se(0,o*.45,o/2-M),S=(.65+.35*T)*(.8+.4*_)*(.7+.3*y);r[p*3]=n[0]*S,r[p*3+1]=n[1]*S,r[p*3+2]=n[2]*S,i[p]=.75+.25*y+T*.05}else{let T=se(.55,1,f)*.25+se(.55,.8,E)*.2,y=(.86+.22*_)*(1-T);r[p*3]=e[0]*y,r[p*3+1]=e[1]*y,r[p*3+2]=e[2]*y*1.02,i[p]=.3+_*.12}}return es(s,r,i,3)}function Ku({size:s=512,rows:t=14,seed:e=4,tint:n=[.32,.25,.24],moss:i=.4,slate:r=!1}={}){let a=tn(e),o=s/t,l=[],c=[];for(let u=0;u<t;u++){let f=u%2*.5*(r?30:44)+a()*6,p=[f],x=f;for(;;){let m=(r?26:36)+a()*(r?10:22);if(x+m>=f+s-12){p.push(f+s);break}x+=m,p.push(x)}l.push(p),c.push(p.map(()=>.65+a()*.5))}let h=new Float32Array(s*s),d=new Float32Array(s*s*3);for(let u=0;u<s;u++)for(let f=0;f<s;f++){let p=f/s,x=u/s,m=u*s+f,g=Math.floor(u/o),v=(u-g*o)/o,M=l[g],_=f;for(;_<M[0];)_+=s;for(;_>=M[0]+s;)_-=s;let E=0;for(;E<M.length-2&&_>=M[E+1];)E++;let T=Math.min(_-M[E],M[E+1]-_),y=1;if(r){let V=M[E+1]-M[E],Z=(_-M[E])/V*2-1,it=1-.38*Z*Z;v>it&&(y=0),T=Math.min(T,(it-v)*o)}let S=Ue(p,x,24,3,e+2),L=Ue(p,x,4,3,e+6),I=se(.5,3.5,T)*y,D=c[g][E],O=r?1:.85+.15*Math.sin(p*300+S*10),W=(.35+.65*v)*D*O*(.8+.4*S),U=se(.52,.8,L)*i,H=n[0]*W,X=n[1]*W,G=n[2]*W;H=H*(1-U)+.08*U,X=X*(1-U)+.2*U,G=G*(1-U)+.09*U;let J=1-I;d[m*3]=H*(1-J)+.03*J,d[m*3+1]=X*(1-J)+.03*J,d[m*3+2]=G*(1-J)+.04*J,h[m]=(.2+.8*v)*I+S*.08}return es(s,d,h,3.2)}function Hp({size:s=256,seed:t=5,tint:e=[.36,.24,.15],boards:n=5}={}){let i=new Float32Array(s*s),r=new Float32Array(s*s*3),a=tn(t),o=Array.from({length:n},()=>.7+a()*.45);for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=c/s,d=l/s,u=l*s+c,f=s/n,p=Math.floor(c/f),x=c-p*f,m=se(.5,3,Math.min(x,f-x)),g=Ue(h,d,4,3,t+p*7,32),v=.75+.25*Math.sin(g*40+h*20),M=o[p]*v*(.45+.55*m);r[u*3]=e[0]*M,r[u*3+1]=e[1]*M,r[u*3+2]=e[2]*M,i[u]=m*(.8+.2*v)}return es(s,r,i,3)}function Gp({size:s=256,seed:t=6,tint:e=[.26,.2,.17]}={}){let n=new Float32Array(s*s),i=new Float32Array(s*s*3);for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=a/s,l=r/s,c=r*s+a,h=Ue(o,l,12,4,t,2),d=1-Math.abs(h*2-1),u=Ue(o,l,16,3,t+4),f=Math.pow(d,1.5)*.8+u*.2;n[c]=f;let p=.35+.75*f;i[c*3]=e[0]*p,i[c*3+1]=e[1]*p*(.95+u*.1),i[c*3+2]=e[2]*p}return es(s,i,n,4)}function mo(s,{size:t=256,seed:e=7}={}){let n=new Float32Array(t*t),i=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=a/t,l=r/t,c=r*t+a,h=Ue(o,l,8,4,e),d=Ue(o,l,32,3,e+3),u=Ue(o,l,3,3,e+9),f,p,x,m;if(s==="grass"){let g=Ue(o,l,64,2,e+5,16),v=.55+.6*g*h+.2*d;f=.075*v,p=.16*v*(.9+u*.3),x=.085*v,m=g*.7+d*.3}else if(s==="dirt"){let g=se(.62,.7,d),v=.6+.5*h;f=.27*v+g*.12,p=.2*v+g*.11,x=.18*v+g*.13,m=h*.5+g*.6}else if(s==="rock"){let g=1-Math.abs(Ue(o,l,6,3,e+11)*2-1),v=se(.93,.985,g)*se(.42,.62,Ue(o,l,4,2,e+21)),M=.5+.5*Math.sin((l*9+h*1.6)*Math.PI*2),_=(.5+.55*h+M*.12)*(1-v*.45),E=se(.55,.75,u)*.6;f=.36*_*(1-E)+.08*E,p=.36*_*(1-E)+.2*E,x=.42*_*(1-E)+.1*E,m=h*.7+d*.35+M*.15-v*.22}else{let g=.5+.5*Math.sin((l*22+h*3)*Math.PI*2),v=.8+.25*d+g*.08;f=.5*v,p=.45*v,x=.44*v,m=g*.4+d*.3}i[c*3]=f,i[c*3+1]=p,i[c*3+2]=x,n[c]=m}return es(t,i,n,s==="rock"?3.2:2.5)}function Oc({arched:s=!1,w:t=64,h:e=96,warm:n=!0}={}){let i=jn(t,e),r=i.getContext("2d");r.clearRect(0,0,t,e),r.save(),r.beginPath(),s?(r.moveTo(0,e),r.lineTo(0,t/2),r.arc(t/2,t/2,t/2,Math.PI,0),r.lineTo(t,e),r.closePath()):r.rect(0,0,t,e),r.clip(),r.fillStyle="#1a0d06",r.fillRect(0,0,t,e);let a=r.createRadialGradient(t/2,e*.55,2,t/2,e*.55,e*.7);n?(a.addColorStop(0,"#fff2b8"),a.addColorStop(.45,"#ffc456"),a.addColorStop(1,"#d9661a")):(a.addColorStop(0,"#e6f6ff"),a.addColorStop(.5,"#6fc0ff"),a.addColorStop(1,"#1f55d8")),r.fillStyle=a,r.fillRect(5,5,t-10,e-10),r.strokeStyle="rgba(40,18,6,0.85)",r.lineWidth=1.2;for(let l=-e;l<t+e;l+=12)r.beginPath(),r.moveTo(l,0),r.lineTo(l+e,e),r.stroke(),r.beginPath(),r.moveTo(l,e),r.lineTo(l+e,0),r.stroke();return r.fillStyle="#21110a",r.fillRect(t/2-3,0,6,e),r.fillRect(0,e*.52,t,6),r.restore(),s?(r.lineWidth=5,r.strokeStyle="#21110a",r.beginPath(),r.moveTo(2.5,e),r.lineTo(2.5,t/2),r.arc(t/2,t/2,t/2-2.5,Math.PI,0),r.lineTo(t-2.5,e),r.stroke()):(r.lineWidth=6,r.strokeStyle="#21110a",r.strokeRect(0,0,t,e)),Qn(i,{repeat:!1})}function Vp(s=64,t=1){let e=jn(s,s),n=e.getContext("2d"),i=n.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25*t,"rgba(255,255,255,0.55)"),i.addColorStop(.6,"rgba(255,255,255,0.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,s,s),Qn(e,{repeat:!1,srgb:!1})}function Wp(s=9){let n=jn(256,128),i=n.getContext("2d"),r=jn(256,128),a=r.getContext("2d");i.fillStyle="#9a9a9a",i.fillRect(0,0,256,128),a.fillStyle="#2a2a2a",a.fillRect(0,0,256,128);let o=tn(s);for(let c=0;c<46;c++){let h=o()*256,d=10+o()*102,u=3+o()*8*(1-d/128*.6);for(let f of[-256,0,256])i.fillStyle="#ffffff",i.beginPath(),i.ellipse(h+f,d,u*1.3,u,0,0,Math.PI*2),i.fill(),a.fillStyle="#ffffff",a.beginPath(),a.ellipse(h+f,d,u*1.3,u,0,0,Math.PI*2),a.fill()}let l=i.createLinearGradient(0,0,0,128);return l.addColorStop(0,"rgba(255,255,255,0.15)"),l.addColorStop(1,"rgba(0,0,0,0.35)"),i.fillStyle=l,i.fillRect(0,0,256,128),{map:Qn(n),emissive:Qn(r)}}function ju(s="grass",t=10){let n=jn(128,128),i=n.getContext("2d"),r=tn(t);if(i.clearRect(0,0,128,128),s==="grass")for(let a=0;a<22;a++){let o=14+r()*100,l=128*(.45+r()*.5),c=(r()-.5)*50,h=2.5+r()*3,d=i.createLinearGradient(0,128,0,128-l);d.addColorStop(0,"#0d2410"),d.addColorStop(.6,"#2e6a33"),d.addColorStop(1,"#6fae5b"),i.fillStyle=d,i.beginPath(),i.moveTo(o-h,128),i.quadraticCurveTo(o+c*.3,128-l*.6,o+c,128-l),i.quadraticCurveTo(o+c*.3+h*.5,128-l*.6,o+h,128),i.fill()}else for(let a=0;a<5;a++){let o=-Math.PI/2+(a-2)*.42,l=128*(.5+r()*.4),c=128/2,h=128;i.strokeStyle="#2a5a2a",i.lineWidth=2,i.beginPath(),i.moveTo(c,h);let d=c+Math.cos(o)*l,u=h+Math.sin(o)*l;i.quadraticCurveTo(c+Math.cos(o)*l*.5,h+Math.sin(o)*l*.7,d,u),i.stroke();for(let f=1;f<12;f++){let p=f/12,x=c+(d-c)*p,m=h+(u-h)*p-Math.sin(p*Math.PI)*6,g=(1-p)*16+3;i.fillStyle=f%2?"#3f8a45":"#2f7035";for(let v of[-1,1])i.beginPath(),i.moveTo(x,m),i.lineTo(x+Math.cos(o+v*1.2)*g,m+Math.sin(o+v*1.2)*g),i.lineTo(x+Math.cos(o)*4,m+Math.sin(o)*4),i.fill()}}return Qn(n,{repeat:!1})}function Xp(s=256,t=12){let e=jn(s,s),n=e.getContext("2d"),i=n.createImageData(s,s),r=i.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=o/s,c=a/s,h=(a*s+o)*4;r[h]=Ue(l,c,4,5,t)*255,r[h+1]=Ue(l,c,16,3,t+5)*255,r[h+2]=Ue(l,c,64,2,t+9)*255,r[h+3]=255}return n.putImageData(i,0,0),Qn(e,{srgb:!1})}function qp(){let e=jn(128,256),n=e.getContext("2d");return n.clearRect(0,0,128,256),n.fillStyle="#16205e",n.beginPath(),n.moveTo(0,0),n.lineTo(128,0),n.lineTo(128,216),n.lineTo(128/2,256),n.lineTo(0,216),n.closePath(),n.fill(),n.strokeStyle="#d6a740",n.lineWidth=6,n.beginPath(),n.moveTo(8,4),n.lineTo(8,212),n.lineTo(128/2,246),n.lineTo(120,212),n.lineTo(120,4),n.stroke(),n.fillStyle="#f1c75a",n.beginPath(),n.arc(128/2,100,34,0,Math.PI*2),n.fill(),n.fillStyle="#16205e",n.beginPath(),n.arc(128/2+14,92,30,0,Math.PI*2),n.fill(),n.fillStyle="#f1c75a",j1(n,128/2+16,160,14,6),Qn(e,{repeat:!1})}function j1(s,t,e,n,i){s.beginPath();for(let r=0;r<8;r++){let a=r*Math.PI/4-Math.PI/2,o=r%2?i:n;s.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}s.closePath(),s.fill()}function Yp(s,{w:t=256,h:e=80,font:n="700 30px Cinzel, Georgia, serif",color:i="#f0d9a0",bg:r="#3a2616",arrow:a=0}={}){let o=jn(t,e),l=o.getContext("2d");l.fillStyle=r,l.fillRect(0,0,t,e);for(let h=0;h<4;h++)l.fillStyle=`rgba(0,0,0,${.08+h*.03})`,l.fillRect(0,e/4*h,t,2);l.strokeStyle="#1b1009",l.lineWidth=6,l.strokeRect(3,3,t-6,e-6),l.fillStyle=i,l.font=n,l.textAlign="center",l.textBaseline="middle";let c=s;return a===-1&&(c="\u2039 "+s),a===1&&(c=s+" \u203A"),l.fillText(c,t/2,e/2+2,t-20),Qn(o,{repeat:!1})}function Zp(){let t=jn(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="#2a2a30";for(let n=0;n<4;n++)e.fillRect(n*32+12,0,8,128),e.fillRect(0,n*32+12,128,8);return Qn(t)}function Qu(s="#7a1f2b",t="#d8c7a0"){let n=jn(128,128),i=n.getContext("2d");for(let r=0;r<8;r++)i.fillStyle=r%2?s:t,i.fillRect(r*16,0,16,128);i.fillStyle="rgba(0,0,0,0.15)";for(let r=0;r<40;r++)i.fillRect(Math.random()*128,Math.random()*128,2,6);return Qn(n)}function Bc(s=[.15,.18,.5],t=14,e=.7){let i=new Float32Array(49152),r=new Float32Array(16384);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=o/128,c=a/128,h=a*128+o,d=Ue(l,c,6,4,t),u=Ue(l,c,24,2,t+3),f=1-e*.5+e*d+u*.15;i[h*3]=s[0]*f,i[h*3+1]=s[1]*f,i[h*3+2]=s[2]*f*1.05,r[h]=d}return es(128,i,r,2)}function $p(s=[.85,.85,.95],t=15){let n=new Float32Array(49152),i=new Float32Array(16384);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=a/128,l=r/128,c=r*128+a,h=Ue(o,l,24,3,t,2),d=.55+.6*h;n[c*3]=s[0]*d,n[c*3+1]=s[1]*d,n[c*3+2]=s[2]*d,i[c]=h}return es(128,n,i,3)}var _S=new N(0,1,0),Kp=new _e,kc=new $n,Hc=new ai,jp=new N,Qp=new N;function go(s,t=0,e=0,n=0,i=0,r=0,a=0,o=1,l=o,c=o){return Hc.set(r,i,a,"YXZ"),kc.setFromEuler(Hc),Qp.set(t,e,n),jp.set(o,l,c),Kp.compose(Qp,kc,jp),s.applyMatrix4(Kp)}function Wn(s,t,e,n=0,i=1,r=0,a=0){return Hc.set(r,n,a,"YXZ"),kc.setFromEuler(Hc),new _e().compose(new N(s,t,e),kc.clone(),new N(i,i,i))}function Ct(s,t,e,{tile:n=2,tileV:i=0,baseY:r=0,u0:a=!0}={}){let o=new Ce(s,t,e);o.translate(0,t/2+r,0);let l=o.attributes.position,c=o.attributes.normal,h=o.attributes.uv,d=i||n;for(let u=0;u<l.count;u++){let f=l.getX(u),p=l.getY(u),x=l.getZ(u),m=Math.abs(c.getX(u));Math.abs(c.getY(u))>.5?h.setXY(u,f/n,x/n):m>.5?h.setXY(u,(x+(a?e/2:0))/n,(p-r)/d):h.setXY(u,(f+(a?s/2:0))/n,(p-r)/d)}return o}function ns(s,t=2){let e=s.attributes.position,n=s.attributes.normal,i=s.attributes.uv;i||(i=new de(new Float32Array(e.count*2),2),s.setAttribute("uv",i));for(let r=0;r<e.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=e.getX(r),h=e.getY(r),d=e.getZ(r);o>=a&&o>=l?i.setXY(r,c/t,d/t):a>=l?i.setXY(r,d/t,h/t):i.setXY(r,c/t,h/t)}return s}function Ae(s,t,e,n=12,{tile:i=2,baseY:r=0,open:a=!1}={}){let o=new Jn(s,t,e,n,1,a);o.translate(0,e/2+r,0);let l=o.attributes.uv,c=Math.PI*2*Math.max(s,t);for(let h=0;h<l.count;h++)l.setXY(h,l.getX(h)*c/i,l.getY(h)*e/i);return o}function Ni(s,t,e=12,{tile:n=2,baseY:i=0}={}){let r=new li(s,t,e,3,!0);r.translate(0,t/2+i,0);let a=r.attributes.uv,o=Math.hypot(s,t);for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*Math.PI*2*s/n,a.getY(l)*o/n);return r}function ti(s,t,e,n=7,i=10){let r=new Cr(s),a=new Ha(r,i,1,n,!1),o=a.attributes.position,l=a.attributes.normal,c=a.attributes.uv,h=r.getLength(),d=new N;for(let u=0;u<=i;u++){let f=u/i,p=fe(t,e,Math.pow(f,.9));r.getPointAt(f,d);for(let x=0;x<=n;x++){let m=u*(n+1)+x;o.setXYZ(m,d.x+l.getX(m)*p,d.y+l.getY(m)*p,d.z+l.getZ(m)*p),c.setXY(m,x/n*Math.max(1,Math.round(t*6)),f*h/1.5)}}return a}function t0(s,t=!1){s.index&&(s=s.toNonIndexed());for(let e of Object.keys(s.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&!(t&&e==="color")&&s.deleteAttribute(e);return s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new de(new Float32Array(s.attributes.position.count*2),2)),s.morphAttributes={},s.clearGroups(),s}function Ss(s,t=!1){return Wr(s.map(e=>t0(e,t)),!1)}var mi=class{constructor(){this.map=new Map}add(t,e,n){n&&e.applyMatrix4(n);let i=this.map.get(t);return i||this.map.set(t,i=[]),i.push(t0(e)),e}build(t,{castShadow:e=!1,name:n=""}={}){let i=new re;i.name=n;for(let[r,a]of this.map){if(!t[r]){console.warn("mat\xE9riau manquant",r);continue}let o=Wr(a,!1);o.computeBoundingSphere();let l=new kt(o,t[r]);l.castShadow=e&&r!=="window"&&r!=="windowArch",l.receiveShadow=!0,i.add(l)}return i}};function qr(s,t=6978815,e=2.6,n=.55){let i=s.onBeforeCompile;return s.onBeforeCompile=(r,a)=>{i&&i(r,a),r.uniforms.uRimColor={value:new It(t).multiplyScalar(n)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += uRimColor * pow(rimF, ${e.toFixed(2)}); }`)},s.customProgramCacheKey=()=>"rim"+e+(s.userData.key||""),s}function td(s,t=.8){return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        mat3 mN = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          mN = mN * mat3(instanceMatrix);
        #endif
        vWN = normalize(mN * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <map_fragment>",`#include <map_fragment>
        float mossK = smoothstep(0.35, 0.8, vWN.y) * ${t.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.2, 0.09) * (0.7 + 0.6 * diffuseColor.g * 3.0), mossK);`)},s.customProgramCacheKey=()=>"moss"+t,s}function e0(s,t){zp(Math.min(8,s.capabilities.getMaxAnisotropy()));let e={};return{T:e,steps:[()=>{e.cobble=Ju({seed:1,tint:[.5,.52,.64]})},()=>{e.cobbleBlue=Ju({seed:31,cells:8,tint:[.32,.42,.85],moss:.15,wet:1})},()=>{e.stone=Xr({seed:2,tint:[.52,.53,.6]})},()=>{e.castle=Xr({seed:22,rows:10,tint:[.42,.47,.66],moss:.15,varA:.35})},()=>{e.bridge=Xr({seed:23,rows:7,tint:[.36,.37,.4],moss:.55,mortar:[.06,.07,.07]})},()=>{e.hamlet=Xr({seed:24,rows:9,tint:[.56,.56,.62],mortar:[.16,.16,.18],moss:.3,varA:.6,minW:.1,maxW:.22})},()=>{e.lhStone=Xr({seed:25,rows:9,tint:[.5,.45,.5],moss:.25,varA:.55})},()=>{e.timber=kp({seed:3})},()=>{e.shingle=Ku({seed:4}),e.slate=Ku({seed:41,rows:18,tint:[.16,.18,.27],moss:.08,slate:!0})},()=>{e.planks=Hp({seed:5}),e.bark=Gp({seed:6})},()=>{e.grass=mo("grass",{seed:7}),e.dirt=mo("dirt",{seed:8})},()=>{e.rock=mo("rock",{seed:9,size:512}),e.sand=mo("sand",{seed:10})},()=>{e.window=Oc({}),e.windowArch=Oc({arched:!0}),e.windowBlue=Oc({arched:!0,warm:!1}),e.glow=Vp(64),e.mush=Wp(),e.grassBlade=ju("grass"),e.fern=ju("fern",4),e.noise=Xp(),e.banner=qp(),e.grid=Zp(),e.stripeA=Qu("#7a1f2b","#d8c7a0"),e.stripeB=Qu("#1f3f7a","#d8c7a0"),e.hat=Bc([.13,.15,.48],14,.9),e.robe=Bc([.1,.12,.38],16,.6),e.beard=$p([.86,.86,.98]),e.moss=Bc([.12,.2,.12],18,.8)}]}}function n0(s){let t=r=>new lt(r,r),e=r=>new Qe(r),n={cobble:e({map:s.cobble.map,normalMap:s.cobble.normalMap,normalScale:t(1.5),roughness:.5,metalness:.05,envMapIntensity:1.3}),cobbleBlue:e({map:s.cobbleBlue.map,normalMap:s.cobbleBlue.normalMap,normalScale:t(1.6),roughness:.3,metalness:.2,envMapIntensity:1.8,emissive:662112,emissiveIntensity:.5}),stone:e({map:s.stone.map,normalMap:s.stone.normalMap,normalScale:t(1.3),roughness:.75}),stoneFound:e({map:s.stone.map,normalMap:s.stone.normalMap,roughness:.8,color:9079446}),castle:e({map:s.castle.map,normalMap:s.castle.normalMap,normalScale:t(1.2),roughness:.7,color:12109055}),bridge:e({map:s.bridge.map,normalMap:s.bridge.normalMap,normalScale:t(1.5),roughness:.85}),hamlet:e({map:s.hamlet.map,normalMap:s.hamlet.normalMap,normalScale:t(1.5),roughness:.75}),lhStone:e({map:s.lhStone.map,normalMap:s.lhStone.normalMap,normalScale:t(1.4),roughness:.75}),plaster:e({map:s.timber.map,normalMap:s.timber.normalMap,roughness:.85}),beam:e({map:s.planks.map,color:4861984,roughness:.85}),wood:e({map:s.planks.map,normalMap:s.planks.normalMap,color:10518624,roughness:.8}),door:e({map:s.planks.map,normalMap:s.planks.normalMap,color:6965813,roughness:.75}),roof:e({map:s.shingle.map,normalMap:s.shingle.normalMap,normalScale:t(1.4),roughness:.8}),slate:e({map:s.slate.map,normalMap:s.slate.normalMap,normalScale:t(1.2),roughness:.5,metalness:.15,color:13160703}),window:e({color:0,emissive:16777215,emissiveMap:s.window,emissiveIntensity:2.4,roughness:1}),windowArch:e({map:s.windowArch,color:0,emissive:16777215,emissiveMap:s.windowArch,emissiveIntensity:2.6,alphaTest:.5,roughness:1}),windowBlue:e({map:s.windowBlue,color:0,emissive:16777215,emissiveMap:s.windowBlue,emissiveIntensity:2.2,alphaTest:.5}),windowDark:e({color:724252,roughness:.15,metalness:.7,envMapIntensity:2}),glassWarm:e({color:0,emissive:16756810,emissiveIntensity:3.4}),glassBlue:e({color:0,emissive:4884223,emissiveIntensity:2.6}),glassGreen:e({color:0,emissive:3997578,emissiveIntensity:4}),fire:e({color:0,emissive:16738842,emissiveIntensity:5}),ember:e({color:0,emissive:16734736,emissiveIntensity:3}),iron:e({color:2368812,roughness:.45,metalness:.85,envMapIntensity:1.5}),gold:e({color:14198336,roughness:.35,metalness:1}),bark:e({map:s.bark.map,normalMap:s.bark.normalMap,normalScale:t(1.6),roughness:.9,color:10128e3}),pine:e({color:1456688,roughness:.85,flatShading:!0}),leaves:e({color:1849924,roughness:.85,flatShading:!0}),leavesDark:e({color:1323050,roughness:.9,flatShading:!0}),rock:td(e({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:t(1.4),roughness:.85,color:11578040}),.85),rockBare:e({map:s.rock.map,normalMap:s.rock.normalMap,roughness:.85,color:10131112}),straw:e({color:12098136,roughness:.95,map:s.bark.map}),hay:e({color:12887136,roughness:1}),clothRed:e({map:s.stripeA,roughness:.9,side:Ye}),clothBlue:e({map:s.stripeB,roughness:.9,side:Ye}),banner:e({map:s.banner,roughness:.9,side:Ye,alphaTest:.5}),grid:e({map:s.grid,transparent:!1,alphaTest:.5,metalness:.7,roughness:.5,side:Ye}),dark:e({color:131589,roughness:1}),water:e({color:662080,roughness:.1,metalness:.3,emissive:666240,emissiveIntensity:.6}),mushStem:e({color:14209736,roughness:.6,emissive:3813205,emissiveIntensity:.8}),apple:e({color:9050650,roughness:.5}),cloth:e({color:5917290,roughness:.9}),bone:e({color:14209216,roughness:.7}),rune:e({color:1052696,emissive:5814527,emissiveIntensity:2.5})},i={purple:10112511,blue:3112447,pink:16732080,green:3014538};for(let[r,a]of Object.entries(i)){let o=new It(a);n["mush_"+r]=e({map:s.mush.map,color:o,emissive:o.clone().lerp(new It(1,1,1),.25),emissiveMap:s.mush.emissive,emissiveIntensity:2.2,roughness:.4})}n.grass=new Qe({map:s.grassBlade,alphaTest:.45,side:Ye,roughness:.9,color:10137760}),n.fern=new Qe({map:s.fern,alphaTest:.45,side:Ye,roughness:.9,color:9087120});for(let r of["pine","leaves","leavesDark"])qr(n[r],3824895,2.2,.22);n.pine.vertexColors=!0;for(let r of["stone","castle","plaster","roof","slate","hamlet","lhStone","bridge"])n[r].userData.key=r,qr(n[r],5267711,3,.18);return n}var Pe={colliders:[],surfaces:[],lights:[],glows:[],smokes:[],fires:[],sounds:[],anim:[]},Zs=12,i0=Math.ceil(520/Zs)+2,zc=new Map;function s0(s,t,e,n,i){for(let r=Math.floor((t+260)/Zs);r<=Math.floor((n+260)/Zs);r++)for(let a=Math.floor((e+260)/Zs);a<=Math.floor((i+260)/Zs);a++){let o=a*i0+r;zc.has(o)||zc.set(o,[]),zc.get(o).push(s)}}function ze(s,t,e,n={}){let i={t:"c",x:s,z:t,r:e,...n};return Pe.colliders.push(i),s0(i,s-e,t-e,s+e,t+e),i}function cn(s,t,e,n,i=0,r={}){let a={t:"b",x:s,z:t,hx:e,hz:n,c:Math.cos(i),s:Math.sin(i),...r},o=Math.hypot(e,n);return Pe.colliders.push(a),s0(a,s-o,t-o,s+o,t+o),a}function Gc(s,t){let e=Math.floor((s+260)/Zs),n=Math.floor((t+260)/Zs);return zc.get(n*i0+e)||[]}function xo(s,t,e=0){for(let n=0;n<2;n++){let i=Gc(s.x,s.z);for(let r of i)if(!r.dead&&!(r.ymax!==void 0&&e>r.ymax)&&!(r.ymin!==void 0&&e<r.ymin))if(r.t==="c"){let a=s.x-r.x,o=s.z-r.z,l=Math.hypot(a,o),c=r.r+t;l<c&&l>1e-5&&(s.x=r.x+a/l*c,s.z=r.z+o/l*c)}else{let a=s.x-r.x,o=s.z-r.z,l=a*r.c-o*r.s,c=a*r.s+o*r.c,h=Math.max(-r.hx,Math.min(r.hx,l)),d=Math.max(-r.hz,Math.min(r.hz,c)),u=l-h,f=c-d,p=Math.hypot(u,f),x=l,m=c;if(p<1e-5){let g=r.hx-Math.abs(l),v=r.hz-Math.abs(c);g<v?x=Math.sign(l||1)*(r.hx+t):m=Math.sign(c||1)*(r.hz+t)}else if(p<t)x=h+u/p*t,m=d+f/p*t;else continue;s.x=r.x+x*r.c+m*r.s,s.z=r.z-x*r.s+m*r.c}}return s}function r0(s,t,e,n,i){let r=Math.ceil(Math.hypot(e-s,n-t)/1);for(let a=1;a<=r;a++){let o=a/r,l=fe(s,e,o),c=fe(t,n,o);for(let h of Gc(l,c))if(!(h.dead||h.low)&&!(h.ymax!==void 0&&i>h.ymax)&&!(h.ymin!==void 0&&i<h.ymin))if(h.t==="c"){if(Math.hypot(l-h.x,c-h.z)<h.r)return o}else{let d=l-h.x,u=c-h.z,f=d*h.c-u*h.s,p=d*h.s+u*h.c;if(Math.abs(f)<h.hx&&Math.abs(p)<h.hz)return o}}return 1}function ed(s,t,e,n,i,r,a=r,o="stone"){Pe.surfaces.push({x:s,z:t,hx:e,hz:n,c:Math.cos(i),s:Math.sin(i),y0:r,y1:a,mat:o})}function Vc(s,t,e){let n=null;for(let i of Pe.surfaces){let r=s-i.x,a=t-i.z,o=r*i.c-a*i.s,l=r*i.s+a*i.c;if(Math.abs(o)<=i.hx&&Math.abs(l)<=i.hz){let c=fe(i.y0,i.y1,(l+i.hz)/(2*i.hz));e>=c-1.6&&(!n||c>n.y)&&(n={y:c,mat:i.mat})}}return n}function en(s,t,e,n,i=6,r=12,a=.15,o=1){let l={x:s,y:t,z:e,color:new It(n),intensity:i,range:r,flicker:a,prio:o,phase:Math.random()*100,on:!0};return Pe.lights.push(l),l}function Yr(s,t,e,n,i,r=1){Pe.glows.push({x:s,y:t,z:e,size:n,color:new It(i).multiplyScalar(r)})}function Wc(s,t){let e=tn(t.seed||1),n=Wn(t.x,t.y,t.z,t.ry),i=(J,V)=>s.add(J,V,n),r=t.w,a=t.d,o=t.floors||2,l=t.style==="stone",c=l?t.stoneKey||"hamlet":"plaster",h=3.3,d=3;i("stoneFound",Ct(r+.5,.7,a+.5,{tile:2,baseY:-.45})),i(l||t.stoneBase?l?c:"stone":"plaster",Ct(r,h,a,{tile:l||t.stoneBase?2.6:3,tileV:l||t.stoneBase?2.6:h}));let u=h,f=r,p=a,x=[{y:0,w:r,d:a}];for(let J=1;J<o;J++){if(l||(p+=.7),i("beam",Ct(f+.12,.3,p+.12,{baseY:u-.08})),i(c,Ct(f,d,p,{tile:l?2.6:3,tileV:l?2.6:d,baseY:u})),!l)for(let V of[-1,1])for(let Z of[-1,1])i("beam",Ct(.28,d,.28,{baseY:u}).translate(V*(f/2-.1),0,Z*(p/2-.1)));x.push({y:u,w:f,d:p}),u+=d}let m=t.gable==="front",g=(m?p:f)+.8,v=(m?f:p)+1,M=v/2,_=t.pitch||.92,E=M*Math.tan(_),T=M/Math.cos(_)+.12,y=[],S=Ct(g,.24,T,{tile:2.2});S.translate(0,-.12,0);let L=S.clone();go(L,0,0,0,0,-_),L.translate(0,u+E/2+.04,-M/2);let I=L.clone().rotateY(Math.PI);y.push(["roof",L],["roof",I]);let D=new kn([new lt(-(v-1)/2,0),new lt((v-1)/2,0),new lt(0,E*(v-1)/v)]),O=new Si(D,{depth:g-.8,bevelEnabled:!1});O.rotateY(Math.PI/2),O.translate(-(g-.8)/2,u,0),ns(O,3),y.push([l?c:"plaster",O]),y.push(["beam",Ct(g+.1,.22,.3,{baseY:u+E-.05})]);for(let[J,V]of y)m&&V.rotateY(Math.PI/2),i(J,V);if(t.chimney!==!1&&e()<.75){let J=(e()-.5)*(m?f*.4:g*.5),V=m?0:-M*.35,Z=Ct(.9,E+1.6,.9,{tile:1.6,baseY:u+E*.3});m?Z.translate(V,0,J):Z.translate(J,0,V),i("stone",Z);let it=new N(m?V:J,u+E*1.3+1.7,m?J:V).applyMatrix4(n);Pe.smokes.push({x:it.x,y:it.y,z:it.z})}let W=t.lit??.75,U=[],H=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]];x.forEach((J,V)=>{for(let Z=0;Z<4;Z++){let it=Z<2?J.w:J.d,Ut=Z<2?J.d/2:J.w/2,zt=Math.max(1,Math.floor(it/(Z<2?2.7:3.2)));for(let j=0;j<zt;j++){let bt=-it/2+(j+.5)*it/zt;if(V===0&&Z===0&&Math.abs(bt-(t.doorX||0))<1.3||Z===1&&e()<.4||Z>=2&&e()<.35)continue;let Lt=J.y+(V===0?1.15:.95);U.push({fIdx:Z,along:bt,wy:Lt,half:Ut,isLit:e()<W,shutter:e()<.45,big:V>0&&e()<.3})}}});for(let J of U){let V=H[J.fIdx],Z=J.big?1.1:.85,it=J.big?1.35:1.15,Ut=Math.atan2(V[0],V[2]),zt=V[0]!==0?V[0]*(J.half+.04):J.along,j=V[2]!==0?V[2]*(J.half+.04):J.along,bt=Wn(zt,J.wy,j,Ut),Lt=new Ge(Z,it);Lt.translate(0,it/2,0),i(J.isLit?"window":"windowDark",Lt.applyMatrix4(bt));let Xt=[Ct(Z+.24,.14,.14,{baseY:-.12}),Ct(Z+.24,.12,.12,{baseY:it}),Ct(.12,it,.12).translate(-Z/2-.06,0,0),Ct(.12,it,.12).translate(Z/2+.06,0,0)];Xt[0].translate(0,0,.08);for(let vt of Xt)i("beam",vt.applyMatrix4(bt));if(J.shutter)for(let vt of[-1,1]){let Ht=Ct(Z*.55,it,.06,{tile:1});Ht.translate(vt*Z*.27,0,0),go(Ht,vt*(Z/2+.06),0,.03,vt*1.9),i("door",Ht.applyMatrix4(bt))}if(J.isLit&&J.fIdx===0&&e()<.5){let vt=new N(zt,J.wy+it/2,j+1.2).applyMatrix4(n);Pe.lights.push({x:vt.x,y:vt.y,z:vt.z,color:new It(16754253),intensity:2.2,range:7,flicker:.05,prio:.6,phase:Math.random()*9,on:!0})}}let X=t.doorX||0;i("door",Ct(1.3,2.3,.14,{tile:1.3}).translate(X,0,a/2+.02)),i("stone",Ct(1.8,.3,.3,{tile:1}).translate(X,2.3,a/2+.08)),i("stoneFound",Ct(1.8,.22,.7,{tile:1}).translate(X,0,a/2+.3)),i("iron",Ct(.9,.06,.04).translate(X-.1,.6,a/2+.1)),i("iron",Ct(.9,.06,.04).translate(X-.1,1.7,a/2+.1)),t.lantern!==!1&&e()<(t.lanternP??.6)&&Xc(s,n,X+1.1,2.5,a/2+.05,t.lanternColor||"warm");let G=new N(0,0,0).applyMatrix4(n);return cn(G.x,G.z,r/2+.1,a/2+.1,t.ry),{T:n,top:u+E}}function Xc(s,t,e,n,i,r="warm"){let a=r==="blue"?"glassBlue":r==="green"?"glassGreen":"glassWarm",o=new _e().makeTranslation(e,n,i);t&&o.premultiply(t),s.add("iron",Ct(.06,.06,.5).translate(0,.35,.25),o),s.add("iron",Ct(.34,.05,.34).translate(0,-.2,.5),o),s.add(a,Ct(.26,.38,.26).translate(0,-.15,.5),o),s.add("iron",Ni(.26,.22,4).rotateY(Math.PI/4).translate(0,.22,.5),o);let l=new N(0,0,.5).applyMatrix4(o),c=r==="blue"?4884223:r==="green"?3997578:16752704;en(l.x,l.y,l.z,c,r==="warm"?5:6,10,r==="warm"?.18:.05,1.2),Yr(l.x,null,l.z,6,c,.5)}function $s(s,t){let{x:e,y:n,z:i,r,h:a}=t,o=Wn(e,n,i,t.ry||0),l=(f,p)=>s.add(f,p,o),c=tn(t.seed||7),h=r*(1-(t.taper||0));if(l(t.mat||"stone",Ae(h,r,a,t.seg||18,{tile:2.4,open:!0,baseY:-.5})),l(t.mat||"stone",Ae(r+.15,r+.25,.8,t.seg||18,{tile:1.5,baseY:-.5})),l(t.mat||"stone",Ae(h+.35,h+.2,.7,t.seg||18,{tile:1.2,baseY:a-1.2})),t.crenel){for(let p=0;p<12;p++){let x=p/12*Math.PI*2;l(t.mat||"stone",Ct(.7,.9,.5,{tile:1}).translate(0,a-.5,h+.2).rotateY(x))}l(t.mat||"stone",Ae(h+.3,h+.3,.25,t.seg||18,{baseY:a-.6}))}if(t.roofH){let f=t.roofR||h+.8;l(t.roofMat||"slate",Ni(f,t.roofH,t.seg||18,{tile:2,baseY:a-.5})),l("iron",Ni(.12,1.6,6,{baseY:a-.5+t.roofH-.2}));let p=new sn(.16,8,6);p.translate(0,a-.5+t.roofH+.6,0),l("gold",p)}let d=t.windows??5;for(let f=0;f<d;f++){let p=(t.winA??0)+f*2.4+c()*.5,x=2.5+f/Math.max(1,d-1)*(a-5)+c(),m=fe(r,h,x/a)+.04,g=new Ge(.75,1.3);g.translate(0,.65,0);let v=Wn(Math.sin(p)*m,x,Math.cos(p)*m,p);l(c()<(t.lit??.8)?t.blueWin?"windowBlue":"windowArch":"windowDark",g.applyMatrix4(v)),l("stone",Ct(1,.15,.25).translate(0,-.05,.05).applyMatrix4(v))}if(t.door!==void 0){let f=t.door,p=Wn(Math.sin(f)*(r+.02),0,Math.cos(f)*(r+.02),f),x=new kn;x.moveTo(-.75,0),x.lineTo(-.75,1.8),x.absarc(0,1.8,.75,Math.PI,0,!0),x.lineTo(.75,0),x.closePath();let m=new ka(x,8);ns(m,1.3),l("door",m.applyMatrix4(p)),l("stone",Ct(1.9,.25,.4).translate(0,2.55,.05).applyMatrix4(p))}let u=new N().applyMatrix4(o);return ze(u.x,u.z,r+.2),o}function Js(s,t,e,n,{color:i="warm",h:r=3.3,ry:a=0,arm:o=!0}={}){let l=Wn(t,e,n,a);s.add("stone",Ct(.5,.4,.5,{tile:1}),l.clone()),s.add("iron",Ae(.07,.1,r,6),l.clone());let c=i==="blue"?"glassBlue":"glassWarm",h=o?.55:0,d=r-(o?.15:-.25);o&&(s.add("iron",Ct(.7,.06,.06).translate(.3,r-.1,0),l.clone()),s.add("iron",Ct(.04,.3,.04).translate(h,r-.3,0),l.clone())),s.add("iron",Ct(.38,.05,.38).translate(h,d-.55,0),l.clone()),s.add(c,Ct(.3,.42,.3).translate(h,d-.5,0),l.clone());for(let p of[-1,1])for(let x of[-1,1])s.add("iron",Ct(.035,.44,.035).translate(h+p*.16,d-.51,x*.16),l.clone());s.add("iron",Ni(.3,.28,4).rotateY(Math.PI/4).translate(h,d-.08,0),l.clone());let u=new N(h,d-.3,0).applyMatrix4(l),f=i==="blue"?5213439:16753220;en(u.x,u.y,u.z,f,i==="blue"?7:6.5,13,i==="blue"?.05:.2,1.4),Yr(u.x,e,u.z,9,f,.55),ze(t,n,.3)}function a0(s,t,e){let n=s.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),a=n.getY(i),o=n.getZ(i),l=pi(r*1.7+e,o*1.7+a*.7,e)-.5;n.setXYZ(i,r*(1+l*t),a+l*t*.5,o*(1+l*t))}return s.computeVertexNormals(),s}function o0(s=1){let t=Ae(.14,.3,3.4,6,{tile:1.5}),e=[],n=7,i=10;for(let a=0;a<n;a++){let o=a/(n-1),l=fe(2.9,.45,o),c=fe(2.3,1.5,o),h=1.3+a*.92,d=new li(l,c,i,1,!1).toNonIndexed(),u=d.attributes.position,f=new Float32Array(u.count*3);for(let p=0;p<u.count;p++){let x=u.getX(p),m=u.getY(p),g=u.getZ(p),v=Math.hypot(x,g);if(m<-c/2+.001&&v>.001){let E=Math.round(Math.atan2(g,x)/(Math.PI*2/i))+a&1?.78:1.12;x*=E,g*=E,m-=.35*E,u.setXYZ(p,x,m,g)}let M=.45+.55*Math.min(1,Math.max(0,(m+c/2)/c));f[p*3]=M*.9,f[p*3+1]=M,f[p*3+2]=M}d.setAttribute("color",new de(f,3)),d.translate(0,h+c/2,0),e.push(d)}let r=a0(Ss(e,!0),.14,s);return{trunk:t,fol:r}}function nd(s=2){let t=tn(s),e=[],n=0,i=0;for(let c=0;c<6;c++)e.push(new N(n,c*1.5,i)),n+=(t()-.5)*.9,i+=(t()-.5)*.9;let r=[ti(e,.7,.25,8,12)],a=[],o=e[e.length-1];for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),d=4+t()*3,u=Math.cos(h),f=Math.sin(h),p=e[Math.min(5,Math.floor(d/1.5))],x=[p.clone(),p.clone().add(new N(u*1.5,1.2,f*1.5)),p.clone().add(new N(u*3.2,2.6+t(),f*3.2))];r.push(ti(x,.3,.08,5,6));let m=new Ei(1.7+t()*1.1,1);m.translate(x[2].x,x[2].y+.6,x[2].z),a.push(m.toNonIndexed())}let l=new Ei(2.6,1);l.translate(o.x,o.y+1.2,o.z),a.push(l.toNonIndexed());for(let c=0;c<5;c++){let h=c/5*Math.PI*2+t(),d=[new N(0,1.2,0),new N(Math.cos(h)*1,.5,Math.sin(h)*1),new N(Math.cos(h)*2,-.3,Math.sin(h)*2)];r.push(ti(d,.35,.08,5,5))}return{trunk:Ss(r),fol:a0(Ss(a),.25,s)}}function l0(s=3){let t=tn(s),e=[],n=[],i=0,r=0;for(let a=0;a<5;a++)n.push(new N(i,a*1.3,r)),i+=(t()-.5)*1.2,r+=(t()-.5)*1.2;e.push(ti(n,.45,.1,6,10));for(let a=0;a<5;a++){let o=n[1+Math.floor(t()*3)],l=t()*Math.PI*2,c=[o.clone(),o.clone().add(new N(Math.cos(l)*1.2,.9,Math.sin(l)*1.2)),o.clone().add(new N(Math.cos(l+.4)*2.4,2+t(),Math.sin(l+.4)*2.4))];e.push(ti(c,.15,.03,4,5))}return Ss(e)}function qc(s=1,t=2){let e=new Ei(1,t),n=e.attributes.position;for(let r=0;r<n.count;r++){let a=n.getX(r),o=n.getY(r),l=n.getZ(r),c=.72+.55*pi(a*1.6+s*3.1,l*1.6+o*1.3,s);a*=c,o*=c,l*=c,o<-.2&&(o=-.2+(o+.2)*.3),n.setXYZ(r,a,o*.8,l)}e.computeVertexNormals();let i=e.attributes.uv;for(let r=0;r<n.count;r++)i.setXY(r,(n.getX(r)+n.getZ(r))*.5,n.getY(r)*.5);return e}function Yc(){let s=new Jn(.07,.1,.5,7,2);s.translate(0,.25,0);let t=s.attributes.position;for(let i=0;i<t.count;i++){let r=t.getY(i);t.setX(i,t.getX(i)+Math.sin(r*3)*.03)}s.computeVertexNormals();let e=new Cn(.3,12);e.rotateX(Math.PI/2),e.translate(0,.5,0);let n=new sn(.32,14,7,0,Math.PI*2,0,Math.PI/2);return n.scale(1,.62,1),n.translate(0,.49,0),{stem:Ss([s,e]),cap:n}}function c0(){let s=new Ge(1.1,.8);s.translate(0,.4,0);let t=s.clone().rotateY(Math.PI/2),e=s.clone().rotateY(Math.PI/4),n=Ss([s,t,e]),i=n.attributes.normal;for(let r=0;r<i.count;r++)i.setXYZ(r,0,1,0);return n}function id(s,t=.12){return s.userData.uTime={value:0},s.onBeforeCompile=e=>{e.uniforms.uTime=s.userData.uTime,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        #else
          vec3 ip = vec3(0.0);
        #endif
        float sw = sin(uTime * 1.8 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.8);
        transformed.x += sw * ${t.toFixed(3)} * position.y;
        transformed.z += cos(uTime * 1.3 + ip.z * 0.31) * ${(t*.6).toFixed(3)} * position.y;`)},s.customProgramCacheKey=()=>"wind"+t,s}function Fn(s,t,e,{colors:n=null,shadow:i=!1}={}){let r=new wa(s,t,e.length);return e.forEach((a,o)=>r.setMatrixAt(o,a)),n&&n.forEach((a,o)=>r.setColorAt(o,a)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=i,r.receiveShadow=!0,r}var oe=(s,t,e)=>new N(s,t,e),Jt=(s,t)=>We(s,t);function h0(s,t,e,n=1){let i=tn(4242),r=(P,A)=>P+(A-P)*i(),a=new re;s.add(a);let o={},l={flowers:[],fireflies:[],animated:[]},c=[],h=(P,A,k)=>c.push({x:P,z:A,r:k}),d=new mi,u=4,f=(P,A,k,q,K,R,ht={})=>Wc(d,{x:P,y:u,z:A,ry:k,w:q,d:K,floors:R,seed:Math.floor(r(1,1e6)),...ht}),p=Math.PI/2,x=[[33.5,10,8,3,{stoneBase:!0}],[22.5,9,7,2],[12.5,9,8,2,{gable:"front"}],[3.8,6,7,2],[-13,9,8,2,{gable:"front"}],[-23.5,10,8,3],[-34,9,7,2,{lanternColor:"green",lanternP:1}],[-44,8,8,2,{gable:"front"}]];for(let[P,A,k,q,K]of x)f(-5.2-k/2,P,p,A,k,q,K);let m=[[33.5,10,8,2,{stoneBase:!0}],[22.5,9,8,3],[12.5,9,7,2,{gable:"front"}],[3.8,6,7,2],[-30,10,8,2,{gable:"front"}],[-41,9,8,3]];for(let[P,A,k,q,K]of m)f(5.2+k/2,P,-p,A,k,q,K);f(19,-29.5,0,9,8,2),f(28.5,-29.5,0,8,8,3,{gable:"front"}),f(35,-16,-p,12,8,2),f(20,5.3,Math.PI,14,10,2,{lanternP:1,chimney:!0}),f(-21,-14,0,10,9,2,{lanternP:1}),f(-22,10,Math.PI,10,8,1,{style:"stone",stoneKey:"stone",lantern:!1}),f(-36,9.5,Math.PI,8,8,2),f(-36,-15,0,8,8,2,{gable:"front"}),f(-46.5,-15,0,8,7,2),f(-36,28,p,10,8,2,{lanternP:1}),f(18,-44,0,9,8,2),f(30,-44.5,0,8,8,2,{gable:"front"}),f(-18,-32,p,9,8,2),f(-18,-46,p,8,7,2,{gable:"front"}),f(20,24,-p,9,8,2),f(20,36,-p,9,8,2,{gable:"front"}),f(32,24,-p,8,7,2),f(-18,-62,p,9,7,2),f(18,-62,-p,9,7,2,{gable:"front"}),f(-16,-76,.6,8,7,2),f(16,-76,-.6,8,7,2),f(44,8,Math.PI,8,7,2),f(44,-18,0,8,7,2),f(-46,9.5,Math.PI,8,7,2,{gable:"front"}),h(0,-15,60),$s(d,{x:0,y:u,z:-64,r:4.6,h:21,roofH:10,roofR:5.6,mat:"stone",roofMat:"roof",windows:6,door:0,seed:11,lit:.9});let g=[[4.3,41],[-4.3,30],[4.3,19],[-4.3,8],[4.3,-12],[-4.3,-22],[4.3,-34],[-4.3,-46]];for(let[P,A]of g)Js(d,P,u,A,{ry:P>0?Math.PI:0});for(let[P,A]of[[-29,-.9],[-44,-7.1],[28.5,-.9],[44,-7.1],[9,-55],[-9,-55],[10,-70],[-10,-70],[6,-23],[29,-9],[4.4,-88],[-4.4,-100]])Js(d,P,Jt(P,A),A,{ry:P>0?Math.PI:0});{d.add("stone",Ae(1.3,1.35,.95,14,{tile:1.5}).translate(17.5,u,-15)),d.add("dark",new Cn(1.05,14).rotateX(-Math.PI/2).translate(17.5,u+.9,-15));for(let k of[-1,1])d.add("beam",Ct(.18,2.4,.18).translate(17.5+k*1.15,u,-15));d.add("roof",Ct(2.9,.12,1.3,{tile:1.5}).rotateX(.55).translate(17.5,u+2.65,-15+.45)),d.add("roof",Ct(2.9,.12,1.3,{tile:1.5}).rotateX(-.55).translate(17.5,u+2.65,-15-.45)),d.add("beam",Ae(.09,.09,2.3,6).rotateZ(p).translate(17.5+1.15,u+2,-15)),d.add("wood",Ae(.22,.18,.35,8).translate(17.5,u+1.25,-15)),ze(17.5,-15,1.5),o.well=oe(17.5,u,-15+2.2)}let v=(P,A,k,q)=>{let K=Wn(P,u,A,k);d.add("wood",Ct(3.2,.9,1.3,{tile:1.5}),K);for(let mt of[-1.5,1.5])for(let xt of[-.6,.6])d.add("beam",Ct(.12,xt<0?2.6:2.2,.12).translate(mt,0,xt),K);let R=new Ge(3.4,1.7,1,1);R.rotateX(-Math.PI/2+.25),R.translate(0,2.42,0),d.add(q,R,K);for(let mt=0;mt<9;mt++){let xt=new sn(.11,6,5);xt.translate(-1.2+mt%5*.35,1,-.3+Math.floor(mt/5)*.3),d.add("apple",xt,K)}d.add("wood",Ct(.6,.5,.6,{tile:.6}).translate(1,.9,.1),K);let ht=oe(0,0,0).applyMatrix4(K);cn(ht.x,ht.z,1.7,.75,k)};v(10,-21,.1,"clothRed"),v(25.5,-11.5,Math.PI-.15,"clothBlue");let M=(P,A,k=Jt(P,A))=>{d.add("wood",Ae(.42,.36,1.05,10,{tile:1.2}).translate(P,k,A));for(let q of[.18,.85])d.add("iron",Ae(.43,.43,.07,10).translate(P,k+q,A));ze(P,A,.45)},_=(P,A,k=.8,q=Jt(P,A),K=0)=>{d.add("wood",Ct(k,k,k,{tile:k}).rotateY(K).translate(P,q,A)),cn(P,A,k/2,k/2,K)};for(let[P,A]of[[-4.6,27.4],[-4.6,28.3],[4.6,17.6],[-4.6,-18.4],[12.4,-.2],[4.6,-26.6],[-13.8,1.2],[33.5,-8.6],[-15.2,2.6],[27.6,-.1]])M(P,A);for(let[P,A,k]of[[4.5,18.4,.7],[-4.6,-19.6,.7],[6,-23.6,.9],[12.4,1.5,.7],[-15.8,4.2,.8]])_(P,A,k,void 0,r(0,1));let E=(P,A,k,q,K,R=2.2,ht=.7)=>{let mt=new Qe({map:Yp(P),roughness:.8,side:Ye}),xt=new Ge(R,ht),nt=new kt(xt,mt);return nt.position.set(A,k,q),nt.rotation.y=K,a.add(nt),nt};E("AU CORBEAU BLEU",20,u+3,-.45,Math.PI,3.4,.9),E("FORGE",-19.5,u+2.75,.3,Math.PI,1.8,.6),E("APOTHICAIRE",-4.85,u+2.95,-34,p,2.3,.6);let T=(P,A,k)=>{let q=Jt(P,A);d.add("beam",Ct(.16,2.8,.16).translate(P,q,A)),k.forEach(([K,R],ht)=>E(K+" \u203A",P+Math.sin(R)*.85,q+2.3-ht*.45,A+Math.cos(R)*.85,R-Math.PI/2,1.7,.36)),ze(P,A,.25)};T(-4.2,47,[["Bois-Lumi\xE8re",0],["Brumeval",Math.PI]]),T(54,.5,[["Pointe-aux-Lunes",Math.PI/2],["Brumeval",-Math.PI/2]]),T(4.2,-78,[["Citadelle",Math.PI]]),T(-12,-71,[["Hameau-de-Pierre",-2.21]]),T(-55,-8.6,[["Landes de l\u2019Ouest",-Math.PI/2]]);{for(let[R,ht]of[[-4.6,-2.6],[4.6,-2.6]])d.add("beam",Ct(.3,3.2,.3).translate(-22+R,u,3.2+ht)),ze(-22+R,3.2+ht,.3);d.add("roof",Ct(10,.2,5,{tile:2.2}).rotateX(-.3).translate(-22,u+3.4,3.2-.4)),d.add("stone",Ct(2.4,1.4,1.8,{tile:1.2}).translate(-25,u,3.2+.6)),d.add("stone",Ct(1.4,4.2,1.4,{tile:1.2}).translate(-25,u+1.4,3.2+.9)),d.add("fire",Ct(1.3,.55,.12).translate(-25,u+.55,3.2-.33)),d.add("ember",Ct(1.8,.1,1.2).translate(-25,u+1.4,3.2+.5)),cn(-25,3.2+.7,1.3,1);let k=en(-25,u+1.2,3.2-1,16742954,9,12,.5,2);Pe.fires.push({x:-25,y:u+1.5,z:3.2+.4,kind:"forge",light:k}),Yr(-25,u,3.2-1.5,7,16738848,.7);let q=-22+.5,K=3.2-1.2;d.add("wood",Ae(.35,.4,.6,8).translate(q,u,K)),d.add("iron",Ct(.9,.3,.38).translate(q,u+.6,K)),d.add("iron",Ni(.19,.5,6).rotateZ(-p).translate(q+.45,u+.75,K)),ze(q,K,.5),o.anvil=oe(q,u+.95,K),d.add("wood",Ae(.5,.45,.6,10).translate(-19,u,3.2-1)),d.add("water",new Cn(.45,10).rotateX(-p).translate(-19,u+.55,3.2-1)),ze(-19,3.2-1,.55),d.add("wood",Ct(2,.9,.8,{tile:1}).translate(-22+2.5,u,3.2+1.2)),cn(-22+2.5,3.2+1.2,1,.4)}{let K=(mt,xt,nt,gt)=>{let dt=Math.hypot(nt-mt,gt-xt),At=Math.ceil(dt/2),C=Math.atan2(nt-mt,gt-xt);for(let b=0;b<=At;b++){let B=b/At;d.add("beam",Ct(.14,1.1,.14).translate(fe(mt,nt,B),u,fe(xt,gt,B)))}for(let b of[.45,.9])d.add("wood",Ct(.07,.1,dt,{tile:2}).rotateY(C).translate((mt+nt)/2,u+b,(xt+gt)/2));cn((mt+nt)/2,(xt+gt)/2,.1,dt/2,C,{low:!0})};K(-31,18,-25,18),K(-21,18,-15,18),K(-15,18,-15,26),K(-15,30,-15,40),K(-31,40,-15,40);let R=-20,ht=35.5;d.add("wood",Ct(2.4,1.4,1.8,{tile:1.2}).translate(R,u+.4,ht)),d.add("roof",Ct(2.8,.1,1.3).rotateX(.5).translate(R,u+2.05,ht+.5)),d.add("roof",Ct(2.8,.1,1.3).rotateX(-.5).translate(R,u+2.05,ht-.5));for(let mt of[-1,1])for(let xt of[-1,1])d.add("beam",Ct(.12,.45,.12).translate(R+mt,u,ht+xt*.8));d.add("wood",Ct(.5,.05,1.4).rotateX(.5).translate(R,u+.25,ht-1.4)),cn(R,ht,1.25,.95);for(let[mt,xt]of[[-27,37],[-28.5,34.5],[-17,21]])d.add("hay",Ae(.75,.75,1,12).rotateZ(p).translate(mt,u+.75,xt)),ze(mt,xt,.8);d.add("wood",Ct(2,.4,.6).translate(-24,u,22)),o.yard=oe(-23,u,29)}a.add(d.build(t,{castShadow:n>1,name:"village"}));let y=new mi;{let P=Gu,A=P.y,k=P.z0-P.z1,q=(P.z0+P.z1)/2;y.add("castle",Ct(P.w,1.4,k,{tile:2.4,baseY:A-1.4}).translate(0,0,q));let K=new Ge(P.w-1.2,k,2,12);K.rotateX(-p),K.translate(0,A+.03,q);let R=K.attributes.uv,ht=K.attributes.position;for(let b=0;b<R.count;b++)R.setXY(b,ht.getX(b)/2.6,ht.getZ(b)/2.6);y.add("cobbleBlue",K);let mt=new kn;mt.moveTo(-151,-30),mt.lineTo(-119,-30),mt.lineTo(-119,A-1.4),mt.lineTo(-151,A-1.4),mt.closePath();for(let[b,B]of[[-127,5.5],[-143,5.5]]){let st=new fs;st.moveTo(b-B,-29),st.lineTo(b-B,0),st.absarc(b,0,B,Math.PI,0,!0),st.lineTo(b+B,-29),st.closePath(),mt.holes.push(st)}let xt=new Si(mt,{depth:P.w-1,bevelEnabled:!1,curveSegments:10});xt.rotateY(-p),xt.translate((P.w-1)/2,0,0),ns(xt,2.4),y.add("castle",xt);for(let b of[-1,1]){let B=b*(P.w/2-.35);y.add("castle",Ct(.7,1.1,k,{tile:2}).translate(B,A,q)),y.add("stone",Ct(.9,.18,k,{tile:2}).translate(B,A+1.1,q)),cn(B,q,.45,k/2,0,{ymax:A+2,ymin:A-1.5});for(let st=P.z0-1.5;st>=P.z1+1;st-=6.2){y.add("castle",Ct(1.15,1.9,1.15,{tile:1.2}).translate(B,A,st)),y.add("stone",Ct(1.35,.2,1.35,{tile:1}).translate(B,A+1.9,st)),y.add("glassBlue",Ct(.46,.6,.46).translate(B,A+2.1,st));for(let at of[-1,1])for(let rt of[-1,1])y.add("iron",Ct(.06,.64,.06).translate(B+at*.24,A+2.08,st+rt*.24));y.add("iron",Ni(.42,.4,4).rotateY(Math.PI/4).translate(B,A+2.7,st)),en(B,A+2.4,st,5211903,6,11,.04,1.3),Yr(B-b*1.6,A,st,6.5,3894271,.65)}}ed(0,q,P.w/2,k/2,0,A,A,"stone"),o.causewayMid=oe(0,A,-128);let nt=-158,gt=(b,B,st,at,rt,pt=0)=>{y.add("castle",Ct(st,rt,at,{tile:2.4}).rotateY(pt).translate(b,A,B));let Q=Math.floor(st/1.6);for(let et=0;et<Q;et++){let yt=-st/2+(et+.5)*st/Q,F=Ct(.8,.9,at+.1,{tile:1}).translate(yt,rt,0).rotateY(pt).translate(b,A,B);et%2===0&&y.add("castle",F)}cn(b,B,st/2,at/2,pt)};gt(-15,nt,24,3,11),gt(15,nt,24,3,11),y.add("castle",Ct(6,4,3,{tile:2.4}).translate(0,A+7,nt));let dt=new kt(new Ge(6,7).translate(0,3.5,0),t.dark);dt.position.set(0,A,nt+1.2),a.add(dt);let At=new kt(new Ge(5.8,6.8).translate(0,3.4,0),t.grid);At.position.set(0,A,nt+1.45),a.add(At),l.gate={dark:dt,port:At,col:cn(0,nt,3,1.5),y0:A},gt(-27,-187,58,3,10,p),gt(27,-187,58,3,10,p),gt(0,-216,54,3,10);let C=(b,B,st,at,rt,pt={})=>$s(y,{x:b,y:A,z:B,r:st,h:at,roofH:rt,roofR:st+1.1,mat:"castle",roofMat:"slate",windows:Math.floor(at/4),seed:Math.floor(r(1,1e5)),lit:.85,...pt});C(-6.5,nt+.5,3.6,17,7.5),C(6.5,nt+.5,3.6,17,7.5),C(-27,-160,4.6,19,9),C(27,-160,4.6,19,9),C(-27,-215,4.2,18,8.5),C(27,-215,4.2,18,8.5),C(-15,-193,3.6,31,10.5),C(15,-193,3.6,31,10.5),C(-10,-208,3.1,37,11),C(10,-208,3.1,37,11),C(-20,-176,2.6,24,8),C(20,-176,2.6,24,8),y.add("castle",Ct(26,17,18,{tile:2.4}).translate(0,A,-180));{let st=Ct(27,.3,Math.hypot(10,8)+.3,{tile:2});st.translate(0,-.15,0);let at=st.clone();go(at,0,0,0,0,-Math.atan(8/10)),at.translate(0,A+17+8/2,-180-10/2),y.add("slate",at);let rt=st.clone();go(rt,0,0,0,0,Math.atan(8/10)),rt.translate(0,A+17+8/2,-180+10/2),y.add("slate",rt);let pt=new kn([new lt(-9,0),new lt(9,0),new lt(0,8*.9)]),Q=new Si(pt,{depth:26,bevelEnabled:!1});Q.rotateY(p),Q.translate(-13,A+17,-180),ns(Q,2.4),y.add("castle",Q)}for(let b=0;b<3;b++)for(let B=0;B<9;B++){let st=new Ge(1.1,2.2);st.translate(-10.4+B*2.6,A+3+b*4.8+1.1,-170.95),y.add(i()<.85?"windowArch":"windowDark",st)}cn(0,-180,13,9),y.add("castle",Ct(12,26,12,{tile:2.4}).translate(0,A,-199)),$s(y,{x:0,y:A+26,z:-199,r:5,h:18,roofH:20,roofR:6.4,mat:"castle",roofMat:"slate",windows:7,seed:99,lit:.95});for(let b of[-1,1])for(let B of[-1,1])$s(y,{x:b*6,y:A+14,z:-199+B*6,r:1.4,h:16,roofH:5,roofR:1.9,mat:"castle",roofMat:"slate",windows:2,seed:50+b+B*3});for(let b=0;b<4;b++)for(let B of[-192.95])for(let st=0;st<3;st++){let at=new Ge(1,2);at.translate(-3.4+st*3.4,A+4+b*5.5+1,B),y.add("windowArch",at)}cn(0,-199,6,6);for(let b of[-1,1]){let B=new Ge(1.6,3.2);B.translate(b*6.5,A+12,nt+4.2),y.add("banner",B)}Xc(y,null,-3.6,A+4.2,nt+1.5,"warm"),Xc(y,null,3.6,A+4.2,nt+1.5,"warm"),o.gate=oe(0,A,nt+4.5),o.sentinel=oe(3.2,A,nt+4),h(0,-188,74)}a.add(y.build(t,{castShadow:n>1,name:"castle"}));let S=new mi;{let P=Ac,A=P.y,k=new kn;k.moveTo(P.z0,-10),k.lineTo(P.z1,-10),k.lineTo(P.z1,A),k.lineTo(P.z0,A),k.closePath();let q=(dt,At,C,b)=>{let B=new fs;B.moveTo(dt-At,-9.8),B.lineTo(dt-At,C),B.absellipse(dt,C,At,b,Math.PI,0,!0),B.lineTo(dt+At,-9.8),B.closePath(),k.holes.push(B)},K=Oe(P.x);q(K,10.5,-4.2,8.2),q(K-16.5,4,-.5,4.5),q(K+17,3.6,0,4);let R=new Si(k,{depth:P.w,bevelEnabled:!1,curveSegments:16});R.rotateY(-p),R.translate(P.x+P.w/2,0,0),ns(R,2.2),S.add("bridge",R);let ht=new Ge(P.w-1,P.z1-P.z0,2,10);ht.rotateX(-p),ht.translate(P.x,A+.03,(P.z0+P.z1)/2);let mt=ht.attributes.uv,xt=ht.attributes.position;for(let dt=0;dt<mt.count;dt++)mt.setXY(dt,xt.getX(dt)/3,xt.getZ(dt)/3);S.add("cobble",ht);let nt=(P.z0+P.z1)/2,gt=P.z1-P.z0;for(let dt of[-1,1]){let At=P.x+dt*(P.w/2-.25);S.add("bridge",Ct(.5,1,gt,{tile:2}).translate(At,A,nt)),S.add("stone",Ct(.66,.14,gt,{tile:2}).translate(At,A+1,nt)),cn(At,nt,.35,gt/2,0,{ymax:A+2,ymin:A-1.5});for(let C of[P.z0+.5,P.z1-.5])S.add("bridge",Ct(.9,1.7,.9,{tile:1}).translate(At,A,C)),Js(S,At,A+1.7,C,{arm:!1,h:.6})}ed(P.x,nt,P.w/2,gt/2,0,A,A,"stone"),cn(P.x,K-11.5,P.w/2,1.2,0,{ymax:A-1}),cn(P.x,K+11.5,P.w/2,1.6,0,{ymax:A-1}),o.bridgeMid=oe(P.x,A,K),o.scale=oe(12,0,Oe(12)-7),o.scale.y=Jt(o.scale.x,o.scale.z)}{let A=Oe(21)-7.3;o.tobias=oe(21,Jt(21,A),A);let k=24.5,q=Oe(24.5)-7.6,K=Jt(k,q);for(let ht=0;ht<6;ht++){let mt=ht/6*Math.PI*2;S.add("rockBare",new Ia(.22,0).translate(k+Math.cos(mt)*.55,K+.1,q+Math.sin(mt)*.55))}for(let ht=0;ht<3;ht++)S.add("beam",Ae(.07,.07,1,5).rotateZ(p).rotateY(ht*1.05).translate(k,K+.15,q));let R=en(k,K+.6,q,16747066,7,10,.5,2);Pe.fires.push({x:k,y:K+.2,z:q,kind:"camp",light:R}),ze(k,q,.7),S.add("wood",Ae(.3,.3,.45,8).translate(21-.5,o.tobias.y,A-.4))}{let P=ve.e0-1.5,A=Oe(P),k=Nn(P),q=new ci(7,2.4,8,14,Math.PI);q.rotateY(p),q.translate(P,k,A),S.add("rock",q);let K=new Cn(6.2,16,0,Math.PI);K.rotateY(-p),K.translate(P+1.5,k,A),S.add("dark",K),o.cave=oe(P,k,A)}a.add(S.build(t,{castShadow:n>1,name:"bridge"}));let L=new mi;{let{x:P,z:A}=Ii,k=Jt(P,A),q=Math.atan2(166-P,-31-A);$s(L,{x:P,y:k,z:A,r:3.7,h:20,taper:.22,mat:"lhStone",windows:4,door:q,seed:5,lit:.7,winA:q+1});let K=2.9;L.add("stone",Ae(K+.9,K+.5,.5,16).translate(P,k+19.5,A));for(let R=0;R<24;R++){let ht=R/24*Math.PI*2;L.add("iron",Ct(.06,.9,.06).translate(P+Math.cos(ht)*(K+.75),k+20,A+Math.sin(ht)*(K+.75)))}L.add("iron",new ci(K+.75,.05,4,32).rotateX(p).translate(P,k+20.9,A));for(let R=0;R<8;R++){let ht=R/8*Math.PI*2;L.add("lhStone",Ct(.34,3.3,.34,{tile:1}).translate(P+Math.cos(ht)*2.2,k+20,A+Math.sin(ht)*2.2))}L.add("lhStone",Ae(2.5,2.5,.3,8).translate(P,k+23.3,A)),L.add("slate",Ni(3.3,4.6,8,{baseY:k+23.5}).translate(P,0,A)),L.add("iron",Ni(.12,1.8,6,{baseY:k+27.9}).translate(P,0,A)),L.add("gold",new sn(.2,8,6).translate(P,k+29.9,A)),o.lhTop=oe(P,k+21.8,A),o.lhDoor=oe(P+Math.sin(q)*4.6,k,A+Math.cos(q)*4.6),Wc(L,{x:158,y:Jt(158,-50),z:-50,ry:.9,w:7,d:6,floors:1,style:"stone",stoneKey:"lhStone",seed:77,lanternP:1}),h(P,A,14),h(158,-50,8),o.ysolde=oe(165.5,Jt(165.5,-34),-34)}a.add(L.build(t,{castShadow:n>1,name:"lighthouse"}));let I=new mi;{let{x:P,z:A}=_s,k=Jt(P,A);h(P,A,16);let q=41,K=178,R=Jt(q,K),ht=tn(55),mt=[];for(let rt=0;rt<8;rt++){let pt=rt*.7;mt.push(oe(q+Math.sin(pt)*1.2*(rt/7),R-1+rt*2.3,K+Math.cos(pt)*1.2*(rt/7)))}I.add("bark",ti(mt,2.6,.9,12,24));for(let rt=0;rt<7;rt++){let pt=rt/7*Math.PI*2+ht()*.4,Q=4+ht()*3;I.add("bark",ti([oe(q,R+2.5,K),oe(q+Math.cos(pt)*2.2,R+1,K+Math.sin(pt)*2.2),oe(q+Math.cos(pt)*Q,R-.4,K+Math.sin(pt)*Q),oe(q+Math.cos(pt+.3)*(Q+2),R-1.2,K+Math.sin(pt+.3)*(Q+2))],1,.15,7,10))}let xt=[];for(let rt=0;rt<6;rt++){let pt=rt/6*Math.PI*2+ht(),Q=mt[4+rt%3],et=oe(Q.x+Math.cos(pt)*(5+ht()*3),Q.y+3+ht()*3,Q.z+Math.sin(pt)*(5+ht()*3));I.add("bark",ti([Q.clone(),Q.clone().lerp(et,.5).add(oe(0,1.5,0)),et],.7,.2,7,8));let yt=new Ei(3+ht()*2,1);yt.translate(et.x,et.y+1,et.z),xt.push(yt)}let nt=new Ei(5,1);nt.translate(q,R+18,K),xt.push(nt),I.add("leavesDark",Ss(xt)),ze(q,K,2.8);let{x:gt,z:dt}=wc,At=Jt(gt,dt),C=[[0,.15],[.5,.12],[.88,.3],[1.06,.6],[1.1,.85],[1,1.1],[.92,1.22],[1,1.27],[1,1.33],[.9,1.33]].map(([rt,pt])=>new lt(rt,pt)),b=new Ti(C,20);I.add("iron",b.translate(gt,At+.12,dt));for(let rt=0;rt<3;rt++){let pt=rt/3*Math.PI*2;I.add("iron",Ni(.12,.5,5).rotateX(Math.PI).translate(gt+Math.cos(pt)*.6,At+.5,dt+Math.sin(pt)*.6))}for(let rt of[-1,1])I.add("iron",new ci(.22,.04,6,12).rotateY(p).translate(gt+rt*1.05,At+1.25,dt));for(let rt=0;rt<5;rt++){let pt=rt/5*Math.PI*2;I.add("beam",Ae(.08,.08,.9,5).rotateZ(p).rotateY(pt).translate(gt,At+.12,dt))}I.add("ember",new Cn(.6,10).rotateX(-p).translate(gt,At+.08,dt)),ze(gt,dt,1.25),o.cauldron=oe(gt,At+1.2,dt),o.zephyrin=oe(gt+2,At,dt-1.6);let B=en(gt,At+2.2,dt,3997594,8,12,.25,3);Pe.fires.push({x:gt,y:At+1.3,z:dt,kind:"cauldron",light:B}),Yr(gt,At,dt,9,2949002,.6);for(let rt=0;rt<6;rt++){let pt=1.2+i()*1.6;I.add("stone",Ct(1.9,pt,.9,{tile:1.6}).translate(gt-9+rt*1.95,Jt(gt-9+rt*1.95,dt+7)-.2,dt+7+Math.sin(rt)*.4))}cn(gt-4,dt+7,6,.6),Js(I,gt-5,Jt(gt-5,dt+5.6),dt+5.6,{h:2.6});let st=(rt,pt,Q,et=1)=>{let yt=Jt(rt,pt),F=[[0,0],[.16,.02],[.2,.15],[.19,.3],[.08,.42],[.06,.6],[.07,.62],[0,.62]].map(([Tt,_t])=>new lt(Tt*et,_t*et)),ft=new Ti(F,10).translate(rt,yt,pt),ot=new Ti([[0,.02],[.15,.04],[.18,.15],[.17,.26],[0,.26]].map(([Tt,_t])=>new lt(Tt*et,_t*et)),10).translate(rt,yt,pt);I.add("glass",ft),I.add("potion_"+Q,ot),I.add("wood",Ae(.05*et,.06*et,.1*et,6).translate(rt,yt+.6*et,pt))},at=[[gt-2.6,dt+1.8,"green",1.6],[gt-3.1,dt+1.2,"purple",1.2],[gt-2.2,dt+2.5,"blue",1],[gt+2.8,dt+2.4,"pink",1.4],[gt+3.3,dt+1.9,"green",1],[gt-3.5,dt-.5,"blue",1.3]];for(let rt of at)st(...rt);I.add("bark",Ae(.7,.85,.8,10).translate(gt+3.4,Jt(gt+3.4,dt+3.4),dt+3.4)),st(gt+3.3,dt+3.3,"purple",1.1),ze(gt+3.4,dt+3.4,.9),o.runeCircle=oe(gt,At+.06,dt)}t.glass=new Qe({color:10467583,transparent:!0,opacity:.35,roughness:.05,metalness:.1,envMapIntensity:2.5,depthWrite:!1});for(let[P,A]of Object.entries({green:3997578,purple:10771711,blue:3968255,pink:16735428}))t["potion_"+P]=new Qe({color:0,emissive:A,emissiveIntensity:3});a.add(I.build(t,{name:"grove"}));let D=new mi;{let{x:P,z:A}=xn,k=Jt(P,A);h(P,A,18);let q=(xt,nt,gt,dt,At)=>{let C=Math.hypot(gt-xt,dt-nt),b=Math.ceil(C/1.6),B=Math.atan2(gt-xt,dt-nt);for(let st=0;st<b;st++){let at=(st+.5)/b,rt=fe(xt,gt,at),pt=fe(nt,dt,at),Q=Math.max(.4,At*(.35+.65*Math.abs(Math.sin(st*1.7+xt)))*(i()<.2?.3:1));D.add("hamlet",Ct(C/b+.05,Q,1,{tile:2}).rotateY(B+p).translate(rt,Jt(rt,pt)-.3,pt))}cn((xt+gt)/2,(nt+dt)/2,C/2,.55,B+p)};q(P-12,A-9,P+6,A-9,4.5),q(P+10,A-9,P+12,A+8,3.5),q(P-12,A+10,P-3,A+10,5),q(P-13,A-6,P-13,A+8,4);for(let xt=0;xt<6;xt++){let nt=xt/6*Math.PI*2,gt=P+Math.cos(nt)*6.5,dt=A+2+Math.sin(nt)*5,At=xt%3===0?1.2:3.5+i()*2.5;D.add("hamlet",Ae(.55,.62,At,10,{tile:1.5}).translate(gt,Jt(gt,dt)-.2,dt)),D.add("hamlet",Ct(1.5,.4,1.5,{tile:1}).translate(gt,Jt(gt,dt)-.2,dt)),ze(gt,dt,.7)}D.add("hamlet",Ae(.55,.55,5,10,{tile:1.5}).rotateZ(p).rotateY(.6).translate(P+2,k+.4,A-4));let K=P-10,R=A+8,ht=Jt(K,R);D.add("hamlet",Ct(3.4,.5,2.4,{tile:1.2}).translate(K,ht-.1,R)),D.add("hamlet",Ct(2.4,1,1.6,{tile:1.2}).translate(K,ht+.4,R));let mt=new Ti([[0,0],[.5,.05],[.8,.35],[.85,.45],[.75,.45]].map(([xt,nt])=>new lt(xt,nt)),14);D.add("iron",mt.translate(K,ht+1.4,R)),cn(K,R,1.7,1.2),o.altar=oe(K,ht+1.9,R);for(let[xt,nt]of[[P+4,A+6],[P-4,A-5],[P+6,A-4]]){let gt=Jt(xt,nt);D.add("iron",Ae(.4,.15,1.1,8).translate(xt,gt,nt));let dt=en(xt,gt+1.6,nt,11554047,6,11,.5,1.5);Pe.fires.push({x:xt,y:gt+1.15,z:nt,kind:"purple",light:dt}),ze(xt,nt,.4)}for(let xt=0;xt<8;xt++){let nt=P+r(-9,9),gt=A+r(-7,7);D.add("bone",Ae(.05,.05,.6,4).rotateZ(p).rotateY(r(0,3)).translate(nt,Jt(nt,gt)+.05,gt))}o.ruins=oe(P,k,A)}a.add(D.build(t,{castShadow:n>1,name:"ruins"}));let O=new mi;{let A=(ht,mt,xt,nt,gt,dt,At={})=>Wc(O,{x:ht,y:Jt(ht,mt),z:mt,ry:xt,w:nt,d:gt,floors:dt,style:"stone",stoneKey:"hamlet",seed:Math.floor(r(1,1e6)),lit:.9,...At});A(-53,-98,-.67,8,7,2),A(-63,-107,-.67,8,7,1,{lanternP:1}),A(-75,-116,-.4,7,6,2),A(-65,-83.5,2.47,8,7,2,{lanternP:1}),A(-92,-104,1.7,7,6,1),A(-58,-78,2.6,7,6,1),$s(O,{x:-80,y:Jt(-80,-91),z:-91,r:3.6,h:15,roofH:6.5,roofR:4.4,mat:"hamlet",roofMat:"roof",windows:4,seed:3,lit:1,door:.7}),Js(O,-68,Jt(-68,-94),-94,{ry:-.6}),Js(O,-80,Jt(-80,-112),-112,{ry:2.4});let k=-66,q=-103,K=Jt(k,q);O.add("iron",Ae(.5,.2,1.2,8).translate(k,K,q));let R=en(k,K+1.8,q,16747066,7,12,.5,2);Pe.fires.push({x:k,y:K+1.25,z:q,kind:"camp",light:R}),ze(k,q,.5),o.aldric=oe(-68.5,Jt(-68.5,-100.5),-100.5),h(-72,-100,22),h(Pn.x,Pn.z,24),h(Dn.x,Dn.z,16);for(let ht=0;ht<9;ht++){let mt=-40+ht%3*2.6+r(-.4,.4),xt=-96+Math.floor(ht/3)*2.8,nt=Jt(mt,xt),gt=new kn;gt.moveTo(-.4,0),gt.lineTo(-.4,.8),gt.absarc(0,.8,.4,Math.PI,0,!0),gt.lineTo(.4,0),gt.closePath();let dt=new Si(gt,{depth:.18,bevelEnabled:!1});ns(dt,1),O.add("hamlet",dt.rotateZ(r(-.15,.15)).rotateY(r(-.2,.2)+.2).translate(mt,nt-.1,xt)),ze(mt,xt,.45)}o.cemetery=oe(-37,Jt(-37,-93),-93)}a.add(O.build(t,{castShadow:n>1,name:"hamlet"}));let W=new mi;{let{x:P,z:A}=Ms;for(let k=0;k<9;k++){let q=k/9*Math.PI*2,K=P+Math.cos(q)*8,R=A+Math.sin(q)*8,ht=Jt(K,R),mt=3.2+i()*1.8;W.add("rockBare",Ct(1.3,mt,.8,{tile:1.5}).rotateX(r(-.08,.08)).rotateY(-q+p).translate(K,ht-.4,R)),W.add("rune",Ct(.12,1.2,.1).translate(0,1,.42).rotateY(-q+p+Math.PI).translate(K,ht,R)),ze(K,R,.8)}W.add("rockBare",Ae(1.6,1.8,.5,12).translate(P,Jt(P,A)-.1,A)),o.circle=oe(P,Jt(P,A)+.4,A),en(P,Jt(P,A)+2,A,5814527,5,12,.3,1),h(P,A,12)}a.add(W.build(t,{name:"circle"}));let U=(P,A,k=24)=>P>ve.w0-10&&P<ve.e0+10&&Math.abs(A-Oe(P))<k,H=(P,A,k=1)=>Pe.surfaces.some(q=>{let K=P-q.x,R=A-q.z,ht=K*q.c-R*q.s,mt=K*q.s+R*q.c;return Math.abs(ht)<=q.hx+k&&Math.abs(mt)<=q.hz+k}),X=(P,A,k=3.5)=>{if(Math.abs(P)>252||Math.abs(A)>252||Jt(P,A)<1.2||Nc(P,A)>.75||P>Vn(A)-24||U(P,A)||H(P,A,2)||Math.hypot(P-De.x,A-De.z)<De.rChasm+4||Math.abs(P)<8&&A<-95&&A>-160)return!1;for(let ht of c)if(Math.hypot(P-ht.x,A-ht.z)<ht.r)return!1;let R=Dc(P,A);if(R&&R.d<k)return!1;for(let ht of Gc(P,A))if(ht.t==="b"?Math.hypot(P-ht.x,A-ht.z)<Math.hypot(ht.hx,ht.hz)+2:Math.hypot(P-ht.x,A-ht.z)<ht.r+1.5)return!1;return!0},G={pine:[],oak0:[],oak1:[],dead:[]},J=(P,A,k)=>{let q=0,K=0;for(;q<P&&K<P*30;){K++;let R=A();if(!R||!X(R[0],R[1]))continue;let[ht,mt]=R,xt=k==="pine"?r(.8,1.5):r(.85,1.35);G[k==="oak"?i()<.5?"oak0":"oak1":k].push(Wn(ht,Jt(ht,mt)-.3,mt,r(0,6.28),xt)),ze(ht,mt,k==="pine"?.45*xt:.75*xt),q++}},V=n;J(Math.round(360*(.6+V*.2)),()=>[r(-250,250),r(98,250)],"oak"),J(Math.round(260*(.6+V*.2)),()=>[r(-250,250),r(98,250)],"pine"),J(Math.round(330*(.6+V*.2)),()=>{let P=r(0,6.28),A=r(62,250);return[Math.cos(P)*A,-15+Math.sin(P)*A*.9]},"pine"),J(60,()=>[r(-230,-60),r(-160,60)],"pine"),J(28,()=>{let P=r(0,6.28),A=r(4,30);return[xn.x+Math.cos(P)*A,xn.z+Math.sin(P)*A]},"dead"),J(16,()=>{let P=r(0,6.28),A=r(20,50);return[-80+Math.cos(P)*A,-115+Math.sin(P)*A]},"dead"),J(14,()=>[r(-150,-60),r(-60,40)],"dead");let Z=o0(1),it=nd(2),Ut=nd(7),zt=l0(3),j=n>1;a.add(Fn(Z.trunk,t.bark,G.pine,{shadow:j})),a.add(Fn(Z.fol,t.pine,G.pine,{shadow:j,colors:G.pine.map(()=>new It().setHSL(.36+i()*.12,.3,.38+i()*.25))})),a.add(Fn(it.trunk,t.bark,G.oak0,{shadow:j})),a.add(Fn(it.fol,t.leaves,G.oak0,{shadow:j,colors:G.oak0.map(()=>new It().setHSL(.47+i()*.1,.4,.4+i()*.25))})),a.add(Fn(Ut.trunk,t.bark,G.oak1,{shadow:j})),a.add(Fn(Ut.fol,t.leaves,G.oak1,{shadow:j,colors:G.oak1.map(()=>new It().setHSL(.5+i()*.1,.4,.4+i()*.25))})),a.add(Fn(zt,t.bark,G.dead,{shadow:j}));let bt=[[],[],[]],Lt=(P,A,k,q=.3)=>{H(P,A,k*.6)||(bt[Math.floor(i()*3)].push(Wn(P,Jt(P,A)-k*q,A,r(0,6.28),k,r(-.3,.3),r(-.3,.3))),k>1.3&&ze(P,A,k*.75))};for(let P=ve.w0;P<ve.e0;P+=3.2)for(let A of[-1,1]){if(Math.abs(P-Ac.x)<6||A<0&&P>8&&P<64&&i()<.6)continue;let k=Oe(P),q=r(9.5,19),K=k+A*q;if(Lt(P+r(-1,1),K,r(1.2,3.6)*(q>15?1.3:1),.35),i()<.5){let R=r(6.5,9);Lt(P+r(-1.5,1.5),k+A*R,r(.5,1.2),.4)}for(let R=0;R<3;R++){let ht=r(8,22),mt=P+r(-1.6,1.6),xt=k+A*ht;l.flowers.push(mt,Jt(mt,xt)+.15,xt,.35,.6,1)}}for(let P=0;P<260;P++){let A=r(-250,250),k=r(-250,250),q=Nc(A,k);q<.5&&i()<.7||!X(A,k,2.5)&&q<.75||Jt(A,k)<.5||U(A,k,22)||Lt(A,k,r(1,4),.4)}for(let P=0;P<70;P++){let A=r(0,6.28),k=r(8,38),q=166+Math.cos(A)*k,K=-38+Math.sin(A)*k,R=Dc(q,K);R&&R.d<1.5||Math.hypot(q-Ii.x,K-Ii.z)<7||Jt(q,K)<-.5||Lt(q,K,r(1.2,3.8),.45)}for(let P=0;P<26;P++){let A=r(-4,48),k=Vn(A)-r(6,16);Math.hypot(k-184,A-28)<3||Lt(k,A,r(.8,2.4),.5)}for(let P=0;P<18;P++){let A=r(0,6.28),k=r(10,22);Lt(Dn.x+Math.cos(A)*k,Dn.z+Math.sin(A)*k,r(1,3),.4)}let Xt=[qc(1,2),qc(2,2),qc(3,1)];bt.forEach((P,A)=>P.length&&a.add(Fn(Xt[A],t.rock,P,{shadow:j})));let vt=Yc(),Ht={purple:[],blue:[],pink:[],green:[]},Ee=[],qt=(P,A,k,q)=>{let K=Wn(P,Jt(P,A)-.05,A,r(0,6.28),k,r(-.2,.2),r(-.2,.2));Ht[q].push(K),Ee.push(K)},ee=["purple","blue","pink","green"];for(let P of G.oak0.concat(G.oak1,G.pine.filter(()=>i()<.25))){let A=new N().setFromMatrixPosition(P);if(A.z<95&&i()<.7)continue;let k=1+Math.floor(i()*4),q=ee[Math.floor(i()*4)];for(let K=0;K<k;K++){let R=r(0,6.28),ht=r(1,2.4);qt(A.x+Math.cos(R)*ht,A.z+Math.sin(R)*ht,r(.6,1.6),q)}}{let{x:P,z:A}=wc,k=[[-3.6,1.4,3.6,"purple"],[-4.6,.2,2.6,"blue"],[-3,3,2.2,"pink"],[-5.2,2.4,3,"green"],[4.2,.8,2.8,"blue"],[5,2.8,3.4,"purple"],[3.4,-2.8,2,"pink"],[-2.4,-3.4,2.4,"green"],[-6.5,-1.5,4.2,"purple"],[7,-1,3.8,"pink"],[1.5,5.2,2.6,"blue"],[-1,4.4,1.8,"green"],[6.2,4.6,2.2,"green"],[-7.4,3.6,2.8,"blue"]];for(let[q,K,R,ht]of k)qt(P+q,A+K,R,ht);for(let q=0;q<40;q++){let K=r(0,6.28),R=r(2.5,14);qt(P+Math.cos(K)*R,A+Math.sin(K)*R,r(.6,1.8),ee[q%4])}}for(let P=0;P<30;P++){let A=r(0,6.28),k=r(3,16);qt(xn.x+Math.cos(A)*k,xn.z+Math.sin(A)*k,r(.6,1.5),i()<.6?"purple":"green")}a.add(Fn(vt.stem,t.mushStem,Ee));for(let P of ee)Ht[P].length&&a.add(Fn(vt.cap,t["mush_"+P],Ht[P]));let ne=[],ut=[],wt=[2200,4500,8e3][V]||4500,St=0;for(;ne.length+ut.length<wt&&St<wt*12;){St++;let P,A,k=i();if(k<.35?(P=r(-90,90),A=r(-110,60)):k<.7?(P=r(-160,160),A=r(95,240)):(P=r(-240,200),A=r(-240,240)),po(P,A)[0]<.55||Nc(P,A)>.6||Jt(P,A)<1||H(P,A,.5)||Math.abs(Vr(P,A))>.05)continue;let K=A>95,R=Wn(P,Jt(P,A)-.05,A,r(0,6.28),r(.7,1.5)*(K?1.2:1));K&&i()<.45?ut.push(R):ne.push(R)}id(t.grass,.14),id(t.fern,.08);let Bt=c0();a.add(Fn(Bt,t.grass,ne,{colors:ne.map(()=>new It().setHSL(.3+i()*.12,.4,.45+i()*.3))})),a.add(Fn(Bt,t.fern,ut,{colors:ut.map(()=>new It().setHSL(.33+i()*.08,.4,.5+i()*.3))})),l.grassMats=[t.grass,t.fern];for(let P=0;P<700;P++){let A=r(-120,160),k=r(95,240);if(po(A,k)[0]<.5)continue;let q=[[1,.4,.8],[.6,.45,1],[.4,.7,1]][P%3];l.flowers.push(A,Jt(A,k)+.2,k,...q)}for(let P=0;P<260;P++){let A=r(-60,60),k=r(-80,50);Math.abs(Vr(A,k))>.02||po(A,k)[0]<.6||H(A,k,.5)||l.flowers.push(A,Jt(A,k)+.2,k,...[[1,.45,.75],[.7,.5,1]][P%2])}let Et=(P,A,k,q,K,R=.5,ht=4,mt)=>{for(let xt=0;xt<q;xt++){let nt=r(0,6.28),gt=Math.sqrt(i())*k,dt=P+Math.cos(nt)*gt,At=A+Math.sin(nt)*gt;l.fireflies.push(dt,(mt??Jt(dt,At))+r(R,ht),At,...K)}};Et(30,165,90,420,[.6,1,.5]),Et(30,168,14,120,[.5,1,.8]),Et(-110,172,30,80,[.8,.5,1]),Et(0,-10,60,90,[1,.85,.4]);for(let P=0;P<260;P++){let A=r(ve.w0,ve.e0),k=Oe(A)+r(-7,7);l.fireflies.push(A,Nn(A)+r(.4,5),k,.4,.7,1)}Et(0,-188,45,140,[.6,.8,1],2,30,14),Et(-85,-110,30,60,[.5,.7,1]),Et(170,-38,30,50,[.6,.8,1]);{let P=Pe.glows,A=new Ge(1,1);A.rotateX(-Math.PI/2);let k=new He({map:e.glow,transparent:!0,blending:$e,depthWrite:!1,toneMapped:!1,fog:!0}),q=P.map(R=>{let ht=R.y??Jt(R.x,R.z);if(R.y==null){let mt=Pe.surfaces.find(xt=>Math.abs(R.x-xt.x)<xt.hx+.5&&Math.abs(R.z-xt.z)<xt.hz+.5&&xt.y0>ht);mt&&(ht=mt.y0)}return Wn(R.x,ht+.12,R.z,0,R.size)}),K=Fn(A,k,q,{colors:P.map(R=>R.color)});K.renderOrder=2,a.add(K)}{let A=[],k=[];for(let R=0;R<=160;R++){let ht=R/160*Math.PI*2,mt=820,xt=60+140*Math.pow(Math.abs(Math.sin(ht*3.1)*.5+Math.sin(ht*7.3+1)*.3+Math.sin(ht*17+2)*.2),1.3)+R%2*25,nt=Math.cos(ht)>.55?.15:1;if(A.push(Math.cos(ht)*mt,-60,Math.sin(ht)*mt,Math.cos(ht)*mt,xt*nt,Math.sin(ht)*mt),R>0){let gt=(R-1)*2;k.push(gt,gt+2,gt+1,gt+1,gt+2,gt+3)}}let q=new xe;q.setAttribute("position",new Zt(A,3)),q.setIndex(k);let K=new kt(q,new He({color:new It(.018,.014,.06),fog:!1,side:Ye}));K.renderOrder=-5,K.frustumCulled=!1,l.farMountains=K,s.add(K)}return Object.assign(o,{lucien:oe(13.5,u,-11.5),berthe:oe(-24,u,25.5),gaspard:oe(-20.4,u,.9),margot:oe(-19,u,-7.1),start:oe(Li.x,u,Li.z),mushBlue:oe(-40,Jt(-40,135),135),mushPink:oe(75,Jt(75,140),140),mushGreen:oe(10,Jt(10,210),210),cat:oe(184,Jt(184,28),28),colossus:oe(Dn.x,Jt(Dn.x,Dn.z),Dn.z),arena:oe(Pn.x,Jt(Pn.x,Pn.z),Pn.z)}),o.shards=[[22,15],[-128,10],[176,-47],[2,Oe(2)+7.3],[-85,-86],[-60,200],[-101,184],[0,-128],[190,6],[45,184]].map(([P,A],k)=>{let q=Jt(P,A);return k===7&&(q=14),k===1&&(q+=.5),oe(P,q,A)}),{root:a,anchors:o,extras:l}}var Q1=`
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
}`,t_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.4, a * vA);
}`;function sd(s,{size:t=.16,amp:e=.6,far:n=220,seed:i=1}={}){let r=s.length/6,a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++)a[f*3]=s[f*6],a[f*3+1]=s[f*6+1],a[f*3+2]=s[f*6+2],o[f*3]=s[f*6+3],o[f*3+1]=s[f*6+4],o[f*3+2]=s[f*6+5],l[f]=Math.random(),c[f]=t*(.6+Math.random()*.8);let h=new xe;h.setAttribute("position",new de(a,3)),h.setAttribute("color",new de(o,3)),h.setAttribute("phase",new de(l,1)),h.setAttribute("size",new de(c,1));let d={uTime:{value:0},uScale:{value:500},uAmp:{value:e},uFar:{value:n}},u=new wr(h,new Le({uniforms:d,vertexShader:Q1,fragmentShader:t_,transparent:!0,depthWrite:!1,blending:$e}));return u.frustumCulled=!1,u.renderOrder=3,{points:u,uniforms:d}}var e_=`
attribute vec3 color; attribute float size; attribute float alpha;
uniform float uScale;
varying vec3 vCol; varying float vA;
#include <fog_pars_vertex>
void main(){
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vCol = color; vA = alpha;
  gl_PointSize = clamp(size * uScale / max(-mvPosition.z, 0.3), 0.0, 256.0);
  #include <fog_vertex>
}`,n_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.0, a * vA);
}`,i_=`
varying vec3 vCol; varying float vA;
#include <fog_pars_fragment>
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(vCol, a * vA * 0.5);
  #include <fog_fragment>
}`,vo=class{constructor(t,e=!1){this.max=t,this.cursor=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let n=new xe;this.aPos=new de(this.pos,3).setUsage(Or),this.aCol=new de(this.col,3).setUsage(Or),this.aSize=new de(this.size,1).setUsage(Or),this.aAlpha=new de(this.alpha,1).setUsage(Or),n.setAttribute("position",this.aPos),n.setAttribute("color",this.aCol),n.setAttribute("size",this.aSize),n.setAttribute("alpha",this.aAlpha),this.uniforms=e?Gn.merge([Nt.fog,{uScale:{value:500}}]):{uScale:{value:500}};let i=new Le({uniforms:this.uniforms,vertexShader:e_,fragmentShader:e?i_:n_,transparent:!0,depthWrite:!1,blending:e?vs:$e,fog:e});this.points=new wr(n,i),this.points.frustumCulled=!1,this.points.renderOrder=e?4:5,this.active=0}emit(t,e,n,i,r,a,o,l,c,h,d,u={}){let f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=n,this.vel[f*3]=i,this.vel[f*3+1]=r,this.vel[f*3+2]=a,this.col[f*3]=c,this.col[f*3+1]=h,this.col[f*3+2]=d,this.life[f]=o,this.maxLife[f]=o,this.size[f]=l,this.grav[f]=u.grav||0,this.drag[f]=u.drag||0,this.grow[f]=u.grow||0,this.a0[f]=u.alpha??1,this.alpha[f]=this.a0[f]}burst(t,e,n,i,r,a,o,l,c,h,d={}){for(let u=0;u<i;u++){let f=Math.random()*2-1,p=Math.random()*Math.PI*2,x=Math.sqrt(1-f*f),m=r*(.4+Math.random()*.6);this.emit(t,e,n,Math.cos(p)*x*m,f*m*(d.flat?.3:1)+(d.up||0),Math.sin(p)*x*m,a*(.6+Math.random()*.6),o*(.6+Math.random()*.7),l,c,h,d)}}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0){this.alpha[e]!==0&&(this.alpha[e]=0,this.size[e]=0);continue}this.life[e]-=t;let n=e*3,i=Math.max(0,1-this.drag[e]*t);this.vel[n]*=i,this.vel[n+1]=this.vel[n+1]*i-this.grav[e]*t,this.vel[n+2]*=i,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t,this.size[e]+=this.grow[e]*t;let r=this.life[e]/this.maxLife[e];this.alpha[e]=this.a0[e]*Math.min(1,r*3)*Math.min(1,(1-r)*8+.2),this.life[e]<=0&&(this.alpha[e]=0,this.size[e]=0)}this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=this.aAlpha.needsUpdate=!0}};var Zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},s_=new Bs(-1,1,1,-1,0,1),rd=class extends xe{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},r_=new rd,Es=class{constructor(t){this._mesh=new kt(r_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,s_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var $r=class extends Xn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gn.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Es(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yo=class extends Xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Zc=class extends Xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $c=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(Zr),this.copyPass.material.blending=$i,this.timer=new Za}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yo!==void 0&&(a instanceof yo?n=!0:a instanceof Zc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jc=class extends Xn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var u0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Jr=class s extends Xn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,a,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ze(r,a,{type:an,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ze(r,a,{type:an,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=u0;this.highPassUniforms=Gn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gn.clone(Zr.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader,premultipliedAlpha:!0,blending:$e,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new He,this._fsQuad=new Es(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new Le({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Jr.BlurDirectionX=new lt(1,0);Jr.BlurDirectionY=new lt(0,1);var _o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kc=class extends Xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gn.clone(_o.uniforms),this.material=new Ir({name:_o.name,uniforms:this.uniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader}),this._fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===to?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ja&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var a_={name:"GradeShader",uniforms:{tDiffuse:{value:null},uRes:{value:new lt(1,1)},uTime:{value:0},uSharp:{value:.55},uSat:{value:1.22},uContrast:{value:1.08},uVig:{value:.55},uFlash:{value:0},uHurt:{value:0},uFade:{value:0},uGrain:{value:.03},uCA:{value:1},uTint:{value:new N(0,0,0)}},vertexShader:`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uSharp, uSat, uContrast, uVig, uFlash, uHurt, uFade, uGrain, uCA;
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
      c = (c - 0.5) * uContrast + 0.5;
      c += vec3(0.012, 0.0, 0.035) * (1.0 - smoothstep(0.0, 0.4, l));
      c += uTint;
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.9)) * 1.25);
      c *= mix(1.0, v, uVig);
      c = mix(c, vec3(0.6, 0.02, 0.02), uHurt * smoothstep(0.2, 0.75, length(d)));
      c += uFlash;
      c += (h(vUv * uRes + fract(uTime) * 100.0) - 0.5) * uGrain;
      c *= 1.0 - uFade;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`};function d0(s,t,e,n=0){let i=s.getDrawingBufferSize(new lt),r=new Ze(i.x,i.y,{type:an,samples:n}),a=new $c(s,r),o=new Jc(t,e);a.addPass(o);let l=new Jr(new lt(i.x,i.y),.9,.6,.85);a.addPass(l),a.addPass(new Kc);let c=new $r(a_);a.addPass(c);let h=c.uniforms;return h.uRes.value.set(i.x,i.y),{composer:a,bloom:l,grade:h,renderPass:o,setSize(d,u,f){a.setPixelRatio(f),a.setSize(d,u),h.uRes.value.set(d*f,u*f)},render(d){h.uTime.value+=d,a.render(d)}}}var jc=new It(.035,.025,.12),o_=()=>new Promise(s=>setTimeout(s,0)),f0=[{name:"Basse",pr:.75,maxPr:1,lights:6,shadows:!1,msaa:0},{name:"Moyenne",pr:1,maxPr:1.5,lights:8,shadows:!1,msaa:2},{name:"Haute",pr:1.25,maxPr:2,lights:8,shadows:!0,msaa:4}],l_=`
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
}`,Qc=class{constructor(t,e=1){this.canvas=t,this.q=Math.max(0,Math.min(2,e)),this.Q=f0[this.q];let n=new Sc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0});n.toneMapping=Hs,n.toneMappingExposure=1,n.outputColorSpace=nn,n.shadowMap.enabled=this.Q.shadows,n.shadowMap.type=zs,this.renderer=n,this.prScale=1,this.scene=new Sr,this.scene.fog=new Ma(jc.clone(),.0032),this.scene.background=jc.clone(),this.camera=new En(62,1,.3,2800),this.camera.position.set(Li.x,8,Li.z),this.time=0,this.frameMs=16,this.autoRes=!0,this.lightPool=[],this.flash=0}get pixelRatio(){return Math.max(.5,Math.min(this.Q.maxPr,window.devicePixelRatio||1)*this.prScale*(this.q===0?.8:1))}async load(t=()=>{}){let{renderer:e,scene:n}=this,i=0,r=22,a=async v=>{i++,t(Math.min(1,i/r),v),await o_()},{T:o,steps:l}=e0(e,t);for(let v of l)v(),await a("Peinture des pierres et des toits\u2026");let c=n0(o);this.T=o,this.M=c,await a("Pr\xE9paration des mat\xE9riaux\u2026"),Cp(),await a("Sculpture des collines et de la gorge\u2026");let h=Pp(o);n.add(h),n.add(Ip(c)),this.terrain=h,await a("Pavage des rues\u2026");let d=Dp(jc);n.add(d.mesh),this.sky=d,this.meteors=new Uc(d.uniforms);let u=Fp(Di,jc);n.add(u.group),this.water=u,await a("Allumage des \xE9toiles\u2026");let f=new Va(5265608,1450010,.55);n.add(f);let p=new Ya(11056383,1.25);p.position.copy(Di.moon).multiplyScalar(160),n.add(p,p.target),p.shadow.mapSize.set(2048,2048);{let v=p.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=400,p.shadow.bias=-6e-4,p.shadow.normalBias=.05}p.castShadow=this.Q.shadows,this.hemi=f,this.moon=p;{let v=new zr(e),M=new Sr,_=new kt(new sn(10,32,16),new Le({side:rn,depthWrite:!1,uniforms:{uMoon:{value:Di.moon},uVortex:{value:Di.vortex},uEmber:{value:Di.ember}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:l_}));M.add(_);let E=v.fromScene(M,.02);n.environment=E.texture,n.environmentIntensity=1,v.dispose()}this.fitLightPool(),await a("Pose des lanternes\u2026");let x=h0(n,c,o,this.q);this.world=x,await a("Construction de Brumeval\u2026");let m=sd(x.extras.flowers,{size:.13,amp:.04,far:110}),g=sd(x.extras.fireflies,{size:.17,amp:.9,far:170});n.add(m.points,g.points),this.motes=[m,g],this.sparks=new vo(1400,!1),this.smoke=new vo(700,!0),n.add(this.sparks.points,this.smoke.points),await a("R\xE9veil des lucioles\u2026"),this.post=d0(e,n,this.camera,this.Q.msaa),this.resize(),await a("Compilation des sortil\xE8ges\u2026");try{await e.compileAsync(n,this.camera)}catch{e.compile(n,this.camera)}return await a("Pr\xEAt"),this.ready=!0,x}fitLightPool(){for(;this.lightPool.length>this.Q.lights;)this.scene.remove(this.lightPool.pop());for(;this.lightPool.length<this.Q.lights;){let t=new qa(16755285,0,12,1.6);t.userData.src=null,this.scene.add(t),this.lightPool.push(t)}this._sorted=null}setQuality(t){this.q=Math.max(0,Math.min(2,t)),this.Q=f0[this.q];let e=this.renderer,n=this.Q.shadows;e.shadowMap.enabled!==n&&(e.shadowMap.enabled=n,this.moon.castShadow=n,this.scene.traverse(r=>{let a=r.material;if(a)for(let o of Array.isArray(a)?a:[a])o.needsUpdate=!0})),this.fitLightPool();let i=this.post.composer;for(let r of[i.renderTarget1,i.renderTarget2])r.samples!==this.Q.msaa&&(r.samples=this.Q.msaa,r.dispose());this.prScale=1,this.resize()}resize(){let t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),n=this.pixelRatio;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post&&this.post.setSize(t,e,n),this.viewH=e*n,this._lastPr=n}adaptResolution(t){if(!this.autoRes||(this.frameMs=this.frameMs*.95+t*1e3*.05,this._adaptT=(this._adaptT||0)+t,this._adaptT<2))return;this._adaptT=0;let e=this.prScale;this.frameMs>26&&e>.55?e-=.1:this.frameMs<15&&e<1&&(e+=.05),e=Math.round(e*100)/100,e!==this.prScale&&(this.prScale=e,this.resize())}updateLights(t){let e=this.lightPool,n=Pe.lights,i=this.time,r=t.x,a=t.y,o=t.z;if(!this._sorted||(this._sortT=(this._sortT||0)+1)%6===0){for(let d of n){let u=d.x-r,f=(d.y-a)*.6,p=d.z-o;d._d=Math.sqrt(u*u+f*f+p*p)/(d.prio||1)}this._sorted=n.filter(d=>d.on&&d._d<140).sort((d,u)=>d._d-u._d).slice(0,e.length+1)}let l=this._sorted,c=l.length>e.length?l[e.length]._d:1e9,h=new Set;for(let d of e){let u=d.userData.src;u&&l.indexOf(u)>=0&&l.indexOf(u)<e.length?h.add(u):d.userData.src=null}for(let d=0;d<Math.min(e.length,l.length);d++){let u=l[d];if(h.has(u))continue;let f=e.find(p=>!p.userData.src);if(!f)break;f.userData.src=u,h.add(u),f.position.set(u.x,u.y,u.z),f.color.copy(u.color),f.distance=u.range*1.6}for(let d of e){let u=d.userData.src;if(!u){d.intensity=0;continue}d.position.set(u.x,u.y,u.z),u.dynamic&&d.color.copy(u.color);let f=Math.min(1,Math.max(0,(c-u._d)/6)),p=u.flicker?1-u.flicker*(.5+.5*Math.sin(i*9.1+u.phase)*Math.sin(i*5.3+u.phase*1.7)):1;d.intensity=u.intensity*2.2*p*f,d.distance=u.range*1.6}}updateFires(t,e){let n=this.sparks,i=this.smoke;for(let r of Pe.fires){if(Math.hypot(r.x-e.x,r.z-e.z)>90||r.off)continue;r._acc=(r._acc||0)+t;let o=r.kind==="cauldron"?.06:.035;for(;r._acc>o;){r._acc-=o;let l=(Math.random()-.5)*.5,c=(Math.random()-.5)*.5;if(r.kind==="cauldron")n.emit(r.x+l*1.6,r.y,r.z+c*1.6,0,.6+Math.random()*.5,0,.9,.35,.25,1,.45,{grow:.2}),Math.random()<.35&&i.emit(r.x+l,r.y+.2,r.z+c,0,.7,0,3.5,1.2,.25,.6,.4,{grow:1,alpha:.6,drag:.3});else{let h=r.kind==="purple",d=h?.7:1,u=h?.3:.45+Math.random()*.2,f=h?1:.12;n.emit(r.x+l,r.y,r.z+c,l*.4,1.4+Math.random()*.8,c*.4,.55,.55,d,u,f,{grow:-.6}),Math.random()<.18&&n.emit(r.x+l,r.y+.3,r.z+c,(Math.random()-.5)*1.2,2.5+Math.random()*2,(Math.random()-.5)*1.2,1.4,.09,1,.6,.2,{drag:.5}),Math.random()<.15&&i.emit(r.x,r.y+.8,r.z,.2,1,.1,4,.9,.12,.11,.16,{grow:1.4,alpha:.7,drag:.2})}}}for(let r of Pe.smokes)Math.hypot(r.x-e.x,r.z-e.z)>110||(r._acc=(r._acc||Math.random())+t,r._acc>.45&&(r._acc=0,i.emit(r.x+(Math.random()-.5)*.3,r.y,r.z+(Math.random()-.5)*.3,.35,.9+Math.random()*.3,.15,6,1,.16,.16,.24,{grow:1.1,alpha:.55,drag:.1})))}update(t,e){this.time+=t;let n=this.time,i=this.camera;this.sky.mesh.position.copy(i.position),this.sky.uniforms.uTime.value=n,this.sky.uniforms.uFlash.value=this.flash,this.meteors.update(t),this.water.update(n);for(let a of this.world.extras.grassMats||[])a.userData.uTime&&(a.userData.uTime.value=n);let r=this.viewH/(2*Math.tan(Ws.degToRad(i.fov)/2));for(let a of this.motes)a.uniforms.uTime.value=n,a.uniforms.uScale.value=r;if(this.sparks.uniforms.uScale.value=r,this.smoke.uniforms.uScale.value=r,this.updateLights(e),this.updateFires(t,e),this.sparks.update(t),this.smoke.update(t),this.Q.shadows){let a=this.moon,o=140/2048,l=Math.round(e.x/o)*o,c=Math.round(e.z/o)*o;a.target.position.set(l,e.y,c),a.position.set(l,e.y,c).addScaledVector(Di.moon,160)}for(let a of Pe.anim)a(n,t)}render(t){this.post.render(t)}};var hn={};function p0(s){hn.cloth=qr(new Qe({vertexColors:!0,roughness:.78,metalness:.04}),7373055,2.4,.42),hn.cloth.userData.key="charCloth",hn.metal=qr(new Qe({vertexColors:!0,roughness:.32,metalness:.85,envMapIntensity:1.6}),8425727,2.2,.35),hn.metal.userData.key="charMetal",hn.glow=new He({vertexColors:!0}),hn.shade=qr(new Qe({vertexColors:!0,roughness:.9,metalness:0,emissive:1181728}),10116351,1.6,1.3),hn.shade.userData.key="shade";let t=c_(),e=new Qe({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:new lt(1.6,1.6),roughness:.9,color:10133684,emissive:3837183,emissiveMap:t,emissiveIntensity:.6});td(e,.9);let n=e.onBeforeCompile;e.userData.uTime={value:0},e.userData.uPulse={value:.3},e.onBeforeCompile=(i,r)=>{n(i,r),i.uniforms.uTime=e.userData.uTime,i.uniforms.uPulse=e.userData.uPulse,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uPulse;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float fl = 0.55 + 0.45 * sin(uTime * 3.0 - vEmissiveMapUv.y * 18.0 + vEmissiveMapUv.x * 7.0);
          totalEmissiveRadiance *= uPulse * (0.4 + fl * 1.6) * 3.0; }`)},e.customProgramCacheKey=()=>"golem",hn.golem=e}function c_(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512);let n=tn(77);e.lineCap="round";let i=(c,h,d,u,f,p)=>{let x=c,m=h;e.strokeStyle=`rgba(255,255,255,${.55+p*.15})`,e.lineWidth=f,e.beginPath(),e.moveTo(x,m);let g=8+Math.floor(n()*6);for(let v=0;v<g;v++)d+=(n()-.5)*1.1,x+=Math.cos(d)*u/g,m+=Math.sin(d)*u/g,e.lineTo(x,m),p>0&&n()<.25&&(e.stroke(),i(x,m,d+(n()-.5)*2,u*.5,f*.6,p-1),e.beginPath(),e.moveTo(x,m),e.strokeStyle=`rgba(255,255,255,${.55+p*.15})`,e.lineWidth=f);e.stroke()};for(let c=0;c<14;c++)i(n()*512,n()*512,n()*Math.PI*2,160+n()*200,3+n()*3,2);let r=e.getImageData(0,0,512,512),a=document.createElement("canvas");a.width=a.height=512;let o=a.getContext("2d");o.filter="blur(6px)",o.drawImage(t,0,0),o.filter="none",o.globalCompositeOperation="lighter",o.putImageData(r,0,0),o.globalCompositeOperation="source-over";let l=new Us(a);return l.colorSpace=nn,l.wrapS=l.wrapT=us,l}var th=new It;function h_(s,t,e=1){let n=s.index?s.toNonIndexed():s;for(let a of Object.keys(n.attributes))a!=="position"&&a!=="normal"&&n.deleteAttribute(a);let i=n.attributes.position.count,r=new Float32Array(i*3);th.set(t);for(let a=0;a<i;a++)r[a*3]=th.r*e,r[a*3+1]=th.g*e,r[a*3+2]=th.b*e;return n.setAttribute("color",new de(r,3)),n}var ct={sph:(s,t=0,e=0,n=0,i=1,r=1,a=1,o=12,l=9)=>new sn(s,o,l).scale(i,r,a).translate(t,e,n),cyl:(s,t,e,n=0,i=0,r=0,a=10)=>new Jn(s,t,e,a).translate(n,i+e/2,r),box:(s,t,e,n=0,i=0,r=0)=>new Ce(s,t,e).translate(n,i,r),cone:(s,t,e=0,n=0,i=0,r=10)=>new li(s,t,r).translate(e,n+t/2,i),cap:(s,t,e=0,n=0,i=0)=>new Pa(s,t,3,9).translate(e,n,i),lathe:(s,t=14)=>new Ti(s.map(([e,n])=>new lt(e,n)),t),tor:(s,t,e=0,n=0,i=0,r=Math.PI*2)=>new ci(s,t,6,16,r).rotateX(Math.PI/2).translate(e,n,i)},vn=class{constructor(t,e=0,n=0,i=0){this.o=new re,this.o.position.set(e,n,i),t.add(this.o),this.g={cloth:[],metal:[],glow:[],shade:[]}}add(t,e,n="cloth",i=1){return this.g[n].push(h_(t,e,n==="glow"?i:1)),this}build(){for(let t of Object.keys(this.g))if(this.g[t].length){let e=new kt(Wr(this.g[t]),hn[t]);e.castShadow=t!=="glow",this.o.add(e)}this.g=null}};function u_(s,{y:t=.2,z:e=.135,r:n=.05,spread:i=.068,iris:r=3828440,glow:a=!1}={}){for(let o of[-1,1]){let l=o*i;if(a){s.add(ct.sph(n*.7,l,t,e+n*.2,1,.7,.6),r,"glow",4);continue}s.add(ct.sph(n,l,t,e,1,1.12,.62),16184558),s.add(ct.sph(n*.64,l,t-n*.06,e+n*.36,1,1.1,.55),r),s.add(ct.sph(n*.36,l,t-n*.06,e+n*.55,1,1.1,.5),460556),s.add(ct.sph(n*.17,l+n*.26,t+n*.3,e+n*.66),16777215,"glow",2.2),s.add(ct.box(n*2.1,n*.35,n*.5,l,t+n*1.05,e+n*.1).rotateZ(o*-.08),2760728)}}var ad=class{constructor(t={}){this.root=new re,this.body=new re,this.body.scale.setScalar(t.scale||1),this.root.add(this.body);let e=(i,r,a,o)=>new vn(i,r,a,o);this.hipY=t.hipY??.92,this.hips=e(this.body,0,this.hipY,0),this.legL=e(this.hips.o,.1,0,0),this.kneeL=e(this.legL.o,0,-.44,0),this.legR=e(this.hips.o,-.1,0,0),this.kneeR=e(this.legR.o,0,-.44,0),this.chest=e(this.hips.o,0,.26,0),this.head=e(this.chest.o,0,.3,0);let n=t.shoulder??.22;this.armL=e(this.chest.o,n,.2,0),this.elbowL=e(this.armL.o,0,-.28,0),this.armR=e(this.chest.o,-n,.2,0),this.elbowR=e(this.armR.o,0,-.28,0),this.cape=e(this.chest.o,0,.22,-.13),this.parts=[this.hips,this.legL,this.kneeL,this.legR,this.kneeR,this.chest,this.head,this.armL,this.elbowL,this.armR,this.elbowR,this.cape],this.t=Math.random()*10,this.phase=0,this.amp=0,this.action="idle",this.actionT=0,this.hitT=0,this.pose=t.pose||"stand",this.look=0,this.lookTarget=0}finish(){for(let t of this.parts)t.build();return this.root.traverse(t=>{t.isMesh&&(t.userData.char=this)}),this}std(t){let e=t.skin??15647648,n=t.pants??3814728,i=t.boots??2759958,r=t.shirt??5917296,a=t.sleeve??r,o=t.thick??1,l=t.belly??1;for(let[d,u]of[[this.legL,this.kneeL],[this.legR,this.kneeR]])t.noLegs||(d.add(ct.cap(.078*o,.3,0,-.21,0),n,t.legKind||"cloth"),u.add(ct.cap(.066*o,.3,0,-.2,0),n,t.legKind||"cloth")),u.add(ct.sph(.085,0,-.42,.045,.95,.6,1.45),i,t.bootKind||"cloth"),t.tallBoots&&u.add(ct.cyl(.078,.07,.24,0,-.42,0),i,t.bootKind||"cloth");t.noTorso||(this.hips.add(ct.sph(.17*o,0,.02,0,1.05*l,.7,.85*l),n,t.torsoKind||"cloth"),this.chest.add(ct.sph(.19*o,0,.08,0,1.08*l,1.35,.82*l),r,t.torsoKind||"cloth"),t.belt!==!1&&this.hips.add(ct.tor(.165*o*l,.025,0,.1,0),t.belt??4861984));for(let[d,u,f]of[[this.armL,this.elbowL,1],[this.armR,this.elbowR,-1]])d.add(ct.sph(.075*o,0,0,0),a,t.armKind||"cloth"),d.add(ct.cap(.062*o,.17,0,-.14,0),a,t.armKind||"cloth"),u.add(ct.cap(.055*o,.15,0,-.12,0),t.forearm??a,t.armKind||"cloth"),u.add(ct.sph(.058*(t.bigHands||1),0,-.27,.01,.9,1.1,.75),t.gloves??e,t.gloveKind||"cloth");let c=this.head,h=t.headR??.165;c.add(ct.cyl(.06,.07,.1,0,-.02,0),e),c.add(ct.sph(h,0,.19,0,1,1.04,.98,16,12),e);for(let d of[-1,1])c.add(ct.sph(.035,d*h*.98,.18,-.005,.5,1,.8),e);return c.add(ct.sph(t.noseR??.032,0,.16,h*.98,1,.9,1.15),t.noseColor??e),c.add(ct.box(.06,.012,.02,0,.09,h*.9),6957610),u_(c,{y:.215,z:h*.8,r:t.eyeR??.048,spread:t.eyeSpread??.066,iris:t.iris??3828440}),this.hr=h,this.skin=e,this}hair(t,e="short"){let n=this.head,i=this.hr;if(e==="short")n.add(ct.sph(i*1.06,0,.23,-.02,1,.85,1.02,14,10),t);else if(e==="long")n.add(ct.sph(i*1.08,0,.22,-.03,1,.92,1.04,14,10),t),n.add(ct.cap(i*.75,.3,0,0,-.1).scale(1.15,1,.6),t);else if(e==="bun")n.add(ct.sph(i*1.05,0,.24,-.02,1,.82,1,14,10),t),n.add(ct.sph(.08,0,.36,-.1),t);else if(e==="bald")for(let r of[-1,1])n.add(ct.sph(.06,r*i*.85,.2,-.06,.5,.8,1),t);return this}beard(t,e=.18,n=.13){let i=this.head,r=this.hr;i.add(ct.cone(n,e,0,0,0,10).rotateX(Math.PI).scale(1,1,.6).translate(0,.12,r*.62),t);for(let a of[-1,1])i.add(ct.cap(.022,.07,a*.045,.125,r*.92).rotateZ(a*1.1),t);return this}setAction(t,e=0){this.action!==t&&(this.action=t,this.actionT=0,this.actionDur=e)}hit(){this.hitT=.3}update(t,e=0,n=!0){this.t+=t,this.actionT+=t;let i=this.t,r=Math.min(e,2.4);this.phase+=t*(r>.05?3.2+r*3:0),this.amp=Ve(this.amp,Math.min(1,r*1.2),10,t);let a=ye(r-1,0,1),o=this.amp,l=Math.sin(this.phase),c=l*(.55+.25*a)*o,h=this.legL.o.rotation,d=this.legR.o.rotation,u=this.kneeL.o.rotation,f=this.kneeR.o.rotation,p=this.armL.o.rotation,x=this.armR.o.rotation,m=this.elbowL.o.rotation,g=this.elbowR.o.rotation,v=this.chest.o.rotation,M=this.head.o.rotation;h.set(-c,0,0),d.set(c,0,0),u.x=Math.max(0,Math.sin(this.phase-1.1))*(.9+a*.6)*o,f.x=Math.max(0,Math.sin(this.phase+Math.PI-1.1))*(.9+a*.6)*o,p.set(c*.8,0,.08),x.set(-c*.8,0,-.08),m.set(-.15-a*.9*o,0,0),g.set(-.15-a*.9*o,0,0),this.hips.o.position.y=this.hipY+Math.abs(Math.cos(this.phase))*.045*o-.03*o,v.set(.06*a*o+Math.sin(i*1.8)*.012,Math.sin(this.phase)*.08*o,0),this.chest.o.scale.set(1,1+Math.sin(i*2)*.012,1),this.look=Ve(this.look,this.lookTarget,5,t),M.set(Math.sin(i*.7)*.03,this.look+Math.sin(i*.43)*.08*(1-o),0),this.cape.o.rotation.set(.12+o*(.25+a*.35)+Math.sin(i*3+this.phase)*.04,0,0),n||(h.x=-.5,d.x=.3,u.x=.9,f.x=.6,p.z=.5,x.z=-.5);let _=this.actionT;switch(this.action){case"talk":x.x=-.55+Math.sin(i*3.1)*.25,x.z=-.25,g.x=-.7,M.x+=Math.sin(i*6)*.05;break;case"wave":x.x=-.2,x.z=-2.4+Math.sin(i*8)*.25,g.x=-.3;break;case"stir":x.x=-.95+Math.sin(i*2.4)*.15,x.z=-.15+Math.cos(i*2.4)*.3,g.x=-.6,v.x+=.12,M.x+=.15,p.x=-.3,m.x=-.6;break;case"hammer":{let E=Math.abs(Math.sin(i*2.6));x.x=-2.4+E*1.9,g.x=-.4,v.x+=.1,p.x=-.5,m.x=-.7;break}case"lute":p.x=-.9,p.z=.5,m.x=-1.3,m.y=-.6,x.x=-.45,x.z=.35,g.x=-1+Math.sin(i*9)*.18,M.z=Math.sin(i*2)*.08;break;case"lantern":p.x=-1.15,m.x=-.3;break;case"feed":p.x=-.6,m.x=-1;{let E=i*.8%1;x.x=E<.3?-1.2*(E/.3):-1.2+(E-.3)*1.7,g.x=-.3}break;case"guard":x.x=-.35,g.x=-1.2,p.x=-.4,m.x=-.9;break;case"cane":x.x=-.35,g.x=-.45,v.x+=.2,M.x-=.15;break;case"fish":x.x=-1,p.x=-1,g.x=-.3,m.x=-.3,x.z=.2,p.z=-.2;break;case"cast":{let E=Math.min(1,_/.12),T=_>.25?Math.min(1,(_-.25)/.25):0;x.x=fe(x.x,-1.6,E*(1-T)),g.x=fe(g.x,-.1,E*(1-T)),v.y-=.25*E*(1-T),_>.5&&(this.action="idle");break}case"cast2":{let E=Math.min(1,_/.18),T=_>.45?Math.min(1,(_-.45)/.3):0;x.x=fe(x.x,-2.6,E*(1-T)),p.x=fe(p.x,-1.4,E*(1-T)),_>.75&&(this.action="idle");break}case"cheer":x.z=-2.6,p.z=2.6,g.x=-.2,m.x=-.2,_>1.5&&(this.action="idle");break;case"kneel":this.hips.o.position.y=this.hipY-.35,h.x=-1.4,u.x=1.5,d.x=.3,f.x=1.9,v.x+=.2;break;default:break}this.pose==="sit"&&(this.hips.o.position.y=this.hipY-.42,h.x=-1.45,d.x=-1.45,u.x=1.5,f.x=1.5),this.hitT>0&&(this.hitT-=t,v.x-=this.hitT*1.2)}};function d_(s,t=6994175){s.add(ct.cyl(.022,.028,1.55,0,-.95,.02),4861984),s.add(ct.tor(.05,.015,0,.55,.02),12095560,"metal");for(let e=0;e<3;e++)s.add(ct.cone(.025,.14,Math.cos(e*2.1)*.045,.56,.02+Math.sin(e*2.1)*.045,5).rotateZ(Math.cos(e*2.1)*.2),4861984);s.add(new wi(.075,0).scale(1,1.6,1).translate(0,.72,.02),t,"glow",3.2)}var f_={player(s){s.std({skin:15779492,pants:2894396,boots:2759700,shirt:3424362,sleeve:3029080,belt:5913120,iris:2797823,tallBoots:!0}),s.hair(2760218,"short"),s.head.add(ct.sph(s.hr*1.22,0,.21,-.035,1,1.05,1.08,14,10).translate(0,0,0),2435912),s.head.add(ct.cone(.07,.16,0,.36,-.15,8).rotateX(-.9),2435912),s.chest.add(ct.tor(.17,.05,0,.2,0),9054770),s.chest.add(ct.box(.1,.22,.04,.05,.25,.14).rotateZ(.15),9054770),s.cape.add(ct.box(.5,.95,.04,0,-.45,-.02).scale(1,1,1),2435912),s.cape.add(ct.box(.46,.92,.02,0,-.45,.01),4860490),s.hips.add(ct.box(.1,.12,.06,.15,0,.12),5913120),d_(s.elbowR,8046847),s.staffTip=new je,s.staffTip.position.set(0,.72,.02),s.elbowR.o.add(s.staffTip)},zephyrin(s){s.std({skin:15911592,pants:2305656,boots:3810840,shirt:2504090,sleeve:2767528,belt:8018474,noLegs:!0,noseR:.06,eyeR:.058,eyeSpread:.074,iris:2783976,headR:.17}),s.hips.add(ct.lathe([[0,.16],[.2,.14],[.22,0],[.28,-.35],[.36,-.7],[.44,-.92]],16),2504090),s.hips.add(ct.lathe([[.445,-.92],[.45,-.88],[.37,-.68]],16),1713264),s.chest.add(ct.lathe([[.12,.42],[.2,.3],[.24,.05],[.21,-.12]],14),2767528);let t=i=>(i>-.35?.22+-i/.35*.06:i>-.7?.28+(-i-.35)/.35*.08:.36+(-i-.7)/.22*.08)+.012;for(let i=0;i<11;i++){let r=i*1.9,a=-.12-i%5*.15;s.hips.add(ct.sph(.02,Math.sin(r)*t(a),a,Math.cos(r)*t(a)),16769674,"glow",1.8)}s.beard(15790847,.52,.17),s.head.add(ct.sph(.1,0,.1,s.hr*.55,1.5,.7,.9),15790847);for(let i of[-1,1])s.head.add(ct.sph(.06,i*.13,.17,.04,.7,1.1,1),15790847);let e=[];for(let i=0;i<=6;i++){let r=i/6;e.push(new N(Math.sin(r*2.2)*.12*r*2.4-.02,.3+r*.62-r*r*.18,-r*r*.32))}let n=ti(e,.19,.02,12,14);s.head.add(n,2901696),s.head.add(ct.cyl(.36,.38,.03,0,.29,0,18).scale(1,1,.95),2769072),s.head.add(ct.tor(.185,.028,0,.33,0),6965802);for(let i=0;i<4;i++)s.head.add(ct.box(.07,.07,.02,Math.sin(i*1.7)*.12,.42+i*.1,.12-i*.04).rotateZ(i),[3824336,2043786,4877024,2308256][i]);s.head.add(ct.sph(.035,e[6].x,e[6].y,e[6].z),16769674,"glow",2),s.elbowR.add(ct.cyl(.014,.016,.55,0,-.62,.06).rotateX(.25),9069112),s.elbowR.add(ct.sph(.045,0,-.66,-.1,1,.5,1.3),9069112)},berthe(s){s.std({skin:15317140,pants:4872754,boots:3811352,shirt:6978110,sleeve:14207144,belt:5913122,belly:1.25,noLegs:!0,iris:5933626,noseR:.038}),s.hips.add(ct.lathe([[0,.12],[.24,.1],[.3,-.2],[.36,-.6],[.4,-.9]],14),5925428),s.hips.add(ct.box(.36,.62,.04,0,-.32,.27).rotateX(-.12),15656144),s.hair(9067060,"bun"),s.head.add(ct.sph(s.hr*1.12,0,.25,-.02,1,.72,1.05,14,8),11548728),s.head.add(ct.cone(.06,.12,0,.18,-.2,6).rotateX(-2.2),11548728),s.elbowL.add(ct.cyl(.13,.1,.13,0,-.42,.08,10),10121280),s.elbowL.add(ct.tor(.11,.012,0,-.29,.08).rotateZ(Math.PI/2),10121280),s.elbowL.add(ct.sph(.09,0,-.29,.08,1,.4,1),14205040)},gaspard(s){s.std({skin:13011558,pants:3813416,boots:2233870,shirt:6974066,sleeve:13011558,forearm:13011558,belt:2759184,thick:1.3,bigHands:1.3,iris:6965802,noseR:.042}),s.hair(3810324,"bald"),s.beard(3810324,.16,.14),s.chest.add(ct.box(.34,.62,.05,0,-.08,.2),5912608),s.hips.add(ct.box(.34,.4,.05,0,-.2,.2),5912608),s.elbowR.add(ct.cyl(.018,.02,.42,0,-.5,.05).rotateX(-.2),6965802),s.elbowR.add(ct.box(.2,.09,.09,0,-.34,.28),3158586,"metal")},lucien(s){s.std({skin:15845542,pants:13148224,boots:4860440,shirt:10103358,sleeve:11548752,belt:3809296,iris:3836522,tallBoots:!0}),s.hair(14198856,"long"),s.head.add(ct.sph(s.hr*1.1,.02,.3,0,1.15,.5,1.05),2976330),s.head.add(ct.cap(.02,.3,-.12,.42,-.05).rotateZ(.9),14170682),s.chest.add(ct.box(.4,.04,.3,0,.2,0),15259832),s.chest.add(ct.sph(.17,.02,-.08,.22,1,1.3,.45),10118192),s.chest.add(ct.box(.05,.42,.04,.13,.22,.24).rotateZ(-.6),6963232),s.chest.add(ct.sph(.04,.02,-.06,.3),1707528)},margot(s){s.std({skin:15385250,pants:3813448,boots:2760216,shirt:5913194,sleeve:5913194,belt:2760216,noLegs:!0,iris:8018592,noseR:.04}),s.hips.add(ct.lathe([[0,.12],[.2,.1],[.27,-.3],[.34,-.7],[.38,-.9]],14),3813448),s.chest.add(ct.lathe([[.1,.36],[.25,.24],[.28,.02],[.24,-.1]],12),8014474),s.hair(13158608,"bun");for(let t of[-1,1])s.head.add(new ci(.048,.007,6,16).translate(t*.066,.212,s.hr*.98),13676640,"metal");s.elbowR.add(ct.cyl(.018,.02,.95,0,-1.02,.04),5913122),s.elbowR.add(ct.tor(.05,.018,0,-.06,.04,Math.PI).rotateZ(Math.PI/2),5913122)},ysolde(s){s.std({skin:15778464,pants:2765888,boots:1972760,shirt:2775662,sleeve:2775662,belt:3811866,iris:2792112,tallBoots:!0}),s.hips.add(ct.lathe([[0,.12],[.2,.1],[.24,-.25],[.3,-.55]],14),2313824),s.hair(12077604,"long");for(let t=0;t<5;t++)s.head.add(ct.sph(.045-t*.004,0,.1-t*.08,-.17-t*.01),12077604);s.head.add(ct.cyl(.17,.18,.08,0,.3,0,14),1712696),s.head.add(ct.box(.2,.02,.12,0,.31,.16),1053727),s.elbowL.add(ct.cyl(.004,.004,.1,0,-.34,.02),2236962,"metal"),s.elbowL.add(ct.box(.12,.16,.12,0,-.48,.02),16760944,"glow",3.5),s.elbowL.add(ct.cone(.1,.07,0,-.4,.02,4).rotateY(Math.PI/4),2763306,"metal")},aldric(s){s.std({skin:14198920,pants:8028302,boots:5922922,shirt:9080992,sleeve:9080992,gloves:5922922,belt:3811866,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.15,iris:6978208}),s.hair(12105920,"short"),s.head.add(ct.sph(s.hr*1.15,0,.24,-.01,1,.82,1.05,14,8),9080992,"metal"),s.head.add(ct.cap(.015,.3,0,.46,-.05).rotateX(-.8),12595258);for(let t of[-1,1])s.head.add(ct.cap(.02,.09,t*.05,.13,s.hr*.93).rotateZ(t*1.25),13684952);s.chest.add(ct.box(.34,.5,.03,0,-.02,.17),2375802),s.chest.add(ct.sph(.05,0,.1,.19,1,1,.3),15257712,"metal");for(let t of[-1,1])s.chest.add(ct.sph(.11,t*.24,.24,0,1.1,.8,1),10133680,"metal");s.elbowR.add(ct.box(.05,.95,.015,0,-.85,.04),13159640,"metal"),s.elbowR.add(ct.box(.22,.03,.04,0,-.33,.04),8018474,"metal"),s.elbowL.add(new Jn(.28,.28,.04,14).rotateZ(Math.PI/2).translate(.09,-.16,.04),2375802),s.elbowL.add(new ci(.28,.022,6,18).rotateY(Math.PI/2).translate(.1,-.16,.04),11580608,"metal"),s.elbowL.add(ct.sph(.06,.12,-.16,.04,.4,1,1),15257712,"metal")},tobias(s){s.std({skin:13802098,pants:3820122,boots:1973794,shirt:14200880,sleeve:14200880,belt:3811866,iris:4876938,noseR:.045}),s.beard(9079440,.08,.13),s.head.add(ct.cyl(.2,.17,.14,0,.27,0,14),14200880),s.head.add(ct.cyl(.32,.32,.02,0,.27,-.02,16).rotateX(-.12),13148200),s.elbowR.add(ct.cyl(.012,.02,2.4,0,-.3,.2).rotateX(1.1),6965802)},sentinel(s){s.std({skin:9080992,pants:6975616,boots:4870240,shirt:8028304,sleeve:8028304,gloves:4870240,belt:2763322,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.2,iris:7002367}),s.head.add(ct.sph(s.hr*1.2,0,.2,0,1,1.12,1.05,14,10),8028304,"metal"),s.head.add(ct.box(.2,.03,.04,0,.215,s.hr*1.1),7002367,"glow",4),s.head.add(ct.cone(.03,.25,0,.38,0),3828440),s.chest.add(ct.box(.38,.6,.03,0,-.1,.18),2046602),s.chest.add(ct.sph(.06,0,.08,.2,1,1,.3),10148095,"glow",2.5),s.elbowR.add(ct.cyl(.02,.02,2.4,0,-1.2,.05),5914672),s.elbowR.add(ct.cone(.05,.25,0,1.2,.05,6),13160672,"metal")},villager(s,t=0){let e=tn(t*31+7),n=[6965818,3824234,8010314,4876858,5917306,9071162],i=[15780008,14263422,11565654,15382678];s.std({skin:i[Math.floor(e()*4)],shirt:n[Math.floor(e()*6)],pants:n[Math.floor(e()*6)],sleeve:void 0,iris:[3828440,5933626,6965802][t%3]}),s.hair([2760218,9067060,14198856,5913130][Math.floor(e()*4)],e()<.5?"short":"long"),e()<.5&&s.head.add(ct.cyl(.15,.18,.1,0,.3,0,12),5917242)}};function ah(s,t=0,e=1){let n={scale:e};s==="zephyrin"&&(n.scale=.95),s==="sentinel"&&(n.scale=1.18),s==="margot"&&(n.scale=.9),s==="gaspard"&&(n.scale=1.08);let i=new ad(n);return f_[s](i,t),i.finish(),i.kind=s,i}var eh=class{constructor(t=15920352){this.root=new re;let e=new vn(this.root,0,.3,0);e.add(ct.sph(.2,0,0,0,1,.85,1.2),t),e.add(ct.cone(.1,.2,0,.05,-.22,6).rotateX(-.7),t),this.head=new vn(e.o,0,.16,.18),this.head.add(ct.sph(.09,0,.05,0),t),this.head.add(ct.cone(.03,.07,0,.03,.09,5).rotateX(Math.PI/2),15769632),this.head.add(ct.box(.03,.07,.09,0,.14,0),13639712),this.head.add(ct.sph(.025,0,-.03,.08),13639712);for(let n of[-1,1])this.head.add(ct.sph(.018,n*.06,.08,.05),328965),this.head.add(ct.sph(.007,n*.068,.088,.065),16777215,"glow",2);this.wings=[new vn(e.o,.17,.02,0),new vn(e.o,-.17,.02,0)];for(let n of this.wings)n.add(ct.sph(.12,0,-.02,-.02,.3,.7,1.1),t);this.legs=[new vn(this.root,.07,.17,0),new vn(this.root,-.07,.17,0)];for(let n of this.legs)n.add(ct.cyl(.012,.012,.17,0,-.17,0,5),15769632),n.add(ct.box(.08,.01,.1,0,-.17,.03),15769632);for(let n of[e,this.head,...this.wings,...this.legs])n.build();this.body=e,this.t=Math.random()*10,this.peck=0,this.flap=0}update(t,e){this.t+=t;let n=this.t;e<.1&&Math.sin(n*.9+this.t*.01)>.7?this.peck=Math.min(1,this.peck+t*6):this.peck=Math.max(0,this.peck-t*6),this.head.o.rotation.x=this.peck*1.1+Math.sin(n*7)*.05,this.head.o.position.z=.18+this.peck*.06;let i=n*(e>.1?14:0);this.legs[0].o.rotation.x=Math.sin(i)*.6*Math.min(1,e),this.legs[1].o.rotation.x=-Math.sin(i)*.6*Math.min(1,e),this.flap=Ve(this.flap,e>2?1:0,8,t),this.wings[0].o.rotation.z=-this.flap*(.6+Math.sin(n*30)*.5),this.wings[1].o.rotation.z=this.flap*(.6+Math.sin(n*30)*.5),this.body.o.position.y=.3+Math.abs(Math.sin(i))*.03}},nh=class{constructor(){this.root=new re;let t=5920870,e=14210256,n=new vn(this.root,0,0,0);n.add(ct.sph(.16,0,.2,-.05,1,1.15,1.25),t),n.add(ct.sph(.1,0,.19,.1,1,1.2,.6),e);for(let a of[-1,1])n.add(ct.cap(.04,.12,a*.06,.1,.14),t),n.add(ct.sph(.06,a*.1,.06,-.12,1,.6,1.4),t);this.head=new vn(n.o,0,.42,.06);let i=this.head;i.add(ct.sph(.12,0,0,0,1.1,.95,1),t);for(let a of[-1,1]){i.add(ct.cone(.05,.09,a*.07,.06,-.01,4).rotateZ(-a*.3),t),i.add(ct.sph(.033,a*.045,.01,.1,1,1.2,.6),13166656,"glow",1.4),i.add(ct.sph(.013,a*.045,.01,.12,.5,1.4,.5),328965);for(let o of[-1,1])i.add(ct.box(.12,.004,.004,a*.08,-.03+o*.012,.1).rotateZ(a*o*.12),15658734)}i.add(ct.sph(.016,0,-.025,.115),14191258),this.tail=new vn(n.o,0,.12,-.22);let r=[new N(0,0,0),new N(.05,.08,-.12),new N(.12,.25,-.1),new N(.1,.38,.02)];this.tail.add(ti(r,.035,.02,6,10),t);for(let a of[n,this.head,this.tail])a.build();this.t=0}update(t){this.t+=t,this.tail.o.rotation.z=Math.sin(this.t*2)*.35,this.head.o.rotation.y=Math.sin(this.t*.6)*.4}},ih=class{constructor(t=!1){this.root=new re;let e=t?1.6:1,n=new vn(this.root,0,0,0),i=[[0,1.75],[.16,1.7],[.24,1.5],[.3,1.1],[.38,.6],[.48,.15]];n.add(ct.lathe(i,12),1446438,"shade");for(let r=0;r<9;r++){let a=r/9*Math.PI*2;n.add(new li(.11,.5,4).rotateX(Math.PI).translate(Math.sin(a)*.42,-.06,Math.cos(a)*.42),1183264,"shade")}n.add(ct.sph(.25,0,1.75,-.02,1,1.15,1.05),1709360,"shade"),n.add(ct.sph(.18,0,1.73,.1,1,1.1,.7),131589);for(let r of[-.07,.07])n.add(ct.sph(.035,r,1.76,.22,1.3,.8,.5),t?16738874:10124031,"glow",5);this.arms=[new vn(n.o,.32,1.35,.05),new vn(n.o,-.32,1.35,.05)];for(let[r,a]of this.arms.entries()){a.add(ct.cap(.06,.5,0,-.3,0),1446438,"shade");for(let o=0;o<3;o++)a.add(ct.cone(.02,.18,(o-1)*.04,-.72,.03,4).rotateX(Math.PI),10124031,"glow",1.2);a.o.rotation.z=r===0?.3:-.3}for(let r of[n,...this.arms])r.build();this.body=n,this.root.scale.setScalar(e),this.t=Math.random()*10,this.attackT=0}update(t,e){this.t+=t,this.body.o.position.y=.35+Math.sin(this.t*2.2)*.12,this.body.o.rotation.z=Math.sin(this.t*1.3)*.05,this.attackT=Ve(this.attackT,e?1:0,10,t),this.arms[0].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3)*.15,this.arms[1].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3+1)*.15}},sh=class{constructor(t=7012304){this.root=new re;let e=new vn(this.root,0,0,0);e.add(ct.sph(.16,0,0,0,1,1,1,12,9),t,"glow",4),e.add(ct.sph(.26,0,0,0,1,1,1,10,8),t,"glow",.6),e.build(),this.orbs=[];for(let n=0;n<3;n++){let i=new vn(this.root);i.add(ct.sph(.05),t,"glow",3),i.build(),this.orbs.push(i.o)}this.t=Math.random()*10,this.color=new It(t)}update(t){this.t+=t,this.orbs.forEach((e,n)=>{let i=this.t*3+n*2.1;e.position.set(Math.cos(i)*.42,Math.sin(this.t*2+n)*.2,Math.sin(i)*.42)})}};function qn(s,t,e,n=3){let i=s.index?s.toNonIndexed():s;i.computeVertexNormals();let r=i.attributes.position,a=tn(e),o=new Map;for(let l=0;l<r.count;l++){let c=r.getX(l).toFixed(3)+","+r.getY(l).toFixed(3)+","+r.getZ(l).toFixed(3),h=o.get(c);h===void 0&&(h=(a()-.5)*t,o.set(c,h)),r.setXYZ(l,r.getX(l)*(1+h),r.getY(l)*(1+h*.6),r.getZ(l)*(1+h))}return i.computeVertexNormals(),ns(i,n),i}var rh=class{constructor(){this.root=new re,this.rise=new re,this.root.add(this.rise);let t=[],e=u=>t.push(u),n=new re;n.position.set(0,8,0),this.rise.add(n),this.head=n;let i=[];i.push(qn(new Ce(9,10,8,4,4,4),.08,3)),i.push(qn(new Ce(10,2.2,3,4,2,2).translate(0,2.2,3.6),.1,4)),i.push(qn(new Ce(2.2,3.6,2.6,2,2,2).translate(0,-.6,4.6),.12,5)),i.push(qn(new Ce(8,3.4,6.5,3,2,3).translate(0,-5.4,1.2),.1,6)),i.push(qn(new Ce(3.2,6,5.5,2,3,3).translate(-5.4,1,-.5),.12,7)),i.push(qn(new Ce(3.2,6,5.5,2,3,3).translate(5.4,1,-.5),.12,8)),i.push(qn(new Ce(7,2.5,6,3,2,3).translate(0,5.6,-.6),.14,9));let r=new kt(Wr(i.map(u=>{for(let f of Object.keys(u.attributes))["position","normal","uv"].includes(f)||u.deleteAttribute(f);return u})),hn.golem);r.castShadow=!0,r.receiveShadow=!0,n.add(r);let a=new He({color:new It(.5,1.4,4)}),o=new He({color:131592});this.eyes=[];for(let u of[-1,1]){let f=new kt(new sn(1.25,14,10),o);f.scale.set(1.2,.7,.5),f.position.set(u*2.3,.9,4.15),n.add(f);let p=new kt(new sn(.62,14,10),a.clone());p.scale.set(1.25,.65,.5),p.position.set(u*2.3,.85,4.5),n.add(p),this.eyes.push(p)}let l=new kt(new Ce(4.2,.5,.6),o);l.position.set(0,-3.2,4.45),n.add(l),this.mouth=l;let c=new kt(qn(new Ce(15,9,7,4,3,3).translate(0,-1.8,-1.6),.08,12),hn.golem);this.rise.add(c),this.hands=[];for(let u of[-1,1]){let f=new kt(qn(new Ce(6,5,6,3,3,3),.12,20+u),hn.golem);f.position.set(u*9.5,2,-2),this.rise.add(f);let p=new re;p.position.set(u*10.5,1.5,-1),this.rise.add(p);let x=new kt(qn(new Ce(3.4,9,3.4,2,4,2).translate(0,-4.5,0),.1,30+u),hn.golem);p.add(x);let m=new re;m.position.set(0,-8.5,0),p.add(m),m.add(new kt(qn(new Ce(3.2,8,3.2,2,4,2).translate(0,-4,0),.1,40+u),hn.golem));let g=new re;g.position.set(0,-8.5,0),m.add(g),g.add(new kt(qn(new Ce(4.6,1.8,4.2,3,2,3),.1,50+u),hn.golem));let v=[];for(let M=0;M<4;M++){let _=g,E=[];for(let T=0;T<3;T++){let y=new re;y.position.set(T===0?-1.65+M*1.1:0,T===0?0:-1.25,T===0?1.7:0),_.add(y),y.add(new kt(qn(new Ce(.95,1.35,.95,1,2,1).translate(0,-.6,0),.12,60+M*3+T),hn.golem)),E.push(y),_=y}v.push(E)}this.hands.push({arm:p,fore:m,hand:g,fingers:v,side:u})}let h=new He({color:new It(1.2,2.4,5)});this.crystals=[];let d=(u,f,p,x,m=1)=>{let g=new kt(new wi(.9*m,0),h.clone());return g.scale.set(1,1.6,1),g.position.set(f,p,x),u.add(g),this.crystals.push({mesh:g,hp:1,alive:!0}),g};d(n,0,4.6,3.4,1.2),d(this.hands[0].hand,0,1.2,0,1),d(this.hands[1].hand,0,1.2,0,1),this.state="dormant",this.t=0,this.riseK=0,this.slam=null}setCrystalsVisible(t){for(let e of this.crystals)e.mesh.visible=t&&e.alive}slamPoint(t,e=new N){return e.set(t*8,-8.5,12.9),this.rise.localToWorld(e)}update(t,e){this.t+=t;let n=this.t;hn.golem.userData.uTime.value=n;let i=this.state==="fight"||this.state==="rising",r=this.state==="dormant"?0:this.state==="dead"?.25:1;if(this.riseK=Ve(this.riseK,r,this.state==="rising"?.6:.8,t),this.rise.position.y=-7+this.riseK*7,i&&e){let a=e.clone();this.root.worldToLocal(a),this.yaw=Ve(this.yaw||0,ye(Math.atan2(a.x,a.z)+(this.aim||0),-1.1,1.1),this.slam?2.2:.8,t),this.rise.rotation.y=this.yaw}this.mouth.scale.y=this.state==="rising"?2.5+Math.sin(n*20)*.5:1,hn.golem.userData.uPulse.value=this.state==="dormant"?.18+.1*Math.sin(n*.8):this.state==="dead"?Math.max(0,hn.golem.userData.uPulse.value-t*.3):.6+.25*Math.sin(n*5);for(let a of this.eyes){let o=this.state==="dormant"?.08+.05*Math.sin(n):this.state==="dead"?Math.max(0,a.userData.k-t*.4):1;a.userData.k=o,a.material.color.setRGB(.8*o,2.2*o,6*o),a.scale.y=this.state==="dormant"?.12:.65}if(i&&e){let a=this.rise.worldToLocal(e.clone()),o=Math.atan2(a.x,a.z);this.head.rotation.y=Ve(this.head.rotation.y,ye(o,-.6,.6),2,t),this.head.rotation.x=Ve(this.head.rotation.x,.1+Math.sin(n*.7)*.03,2,t)}this.head.position.y=8+Math.sin(n*.9)*.2;for(let a of this.hands){let o=-.55,l=-.5,c=0,h=6;if(this.slam&&this.slam.side===a.side){let d=this.slam.t;c=-a.side*.4,d<1.2?(o=-2.5,l=-.3,h=3):d<1.45?(o=-.95,l=-.05,h=30):d<2.9&&(o=-.95,l=-.05,h=10)}else i&&(o+=Math.sin(n*.8+a.side)*.06);a.arm.rotation.x=Ve(a.arm.rotation.x,o,h,t),a.fore.rotation.x=Ve(a.fore.rotation.x,l,h,t),a.arm.rotation.z=Ve(a.arm.rotation.z,a.side*.25+c,h,t),a.fingers.forEach((d,u)=>d.forEach(f=>{f.rotation.x=.35+Math.sin(n*1.3+u)*.1}))}for(let a of this.crystals)if(a.alive){a.mesh.rotation.y+=t*1.5;let o=1+Math.sin(n*4)*.2;a.mesh.material.color.setRGB(1.2*o,2.4*o,5*o)}}};function Ui(s,t,e,n=8){let i=t-s.rotation.y;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;s.rotation.y+=i*(1-Math.exp(-n*e))}var oh=class{constructor(t){this.canvas=t,this.keys=new Set,this.actions=new Set,this.lookDX=0,this.lookDY=0,this.zoom=0,this.joy={x:0,y:0,active:!1,id:null,ox:0,oy:0},this.lookTouch=null,this.pinch=null,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.locked=!1,this.enabled=!0,this.sens=1,this.invertY=!1,this.drag=null,this.lastDevice=this.touchMode?"touch":"kbm",this.joyEl=document.getElementById("joy"),this.joyKnob=document.getElementById("joyKnob");let e={Space:"jump",KeyE:"interact",Enter:"interact",KeyF:"attack",KeyG:"spell",KeyR:"potion",KeyJ:"journal",KeyM:"map",KeyI:"inventory",Escape:"menu",KeyP:"menu",Tab:"journal"};addEventListener("keydown",r=>{r.target&&(r.target.tagName==="INPUT"||r.target.tagName==="SELECT")||(this.lastDevice="kbm",!r.repeat&&e[r.code]&&this.actions.add(e[r.code]),["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),this.keys.add(r.code))}),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>{this.keys.clear(),this.joyReset()}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("mousedown",r=>{if(!(this.touchMode&&r.sourceCapabilities&&r.sourceCapabilities.firesTouchEvents)&&(this.lastDevice="kbm",!!this.enabled)){if(this.locked){this.actions.add(r.button===2?"spell":"attack");return}this.drag={x:r.clientX,y:r.clientY,t:performance.now(),moved:0,button:r.button}}}),addEventListener("mousemove",r=>{if(this.locked){this.lookDX+=r.movementX,this.lookDY+=r.movementY;return}if(this.drag){let a=r.clientX-this.drag.x,o=r.clientY-this.drag.y;this.drag.moved+=Math.abs(a)+Math.abs(o),this.lookDX+=a*1.4,this.lookDY+=o*1.4,this.drag.x=r.clientX,this.drag.y=r.clientY}}),addEventListener("mouseup",r=>{this.drag&&(this.drag.moved<6&&performance.now()-this.drag.t<350&&this.enabled&&this.actions.add(r.button===2?"spell":"attack"),this.drag=null)}),t.addEventListener("wheel",r=>{this.zoom+=Math.sign(r.deltaY),r.preventDefault()},{passive:!1});let n={passive:!1};t.addEventListener("touchstart",r=>{this.touchMode=!0,this.lastDevice="touch";for(let a of r.changedTouches)a.clientX<innerWidth*.42&&!this.joy.active?(this.joy={x:0,y:0,active:!0,id:a.identifier,ox:a.clientX,oy:a.clientY},this.joyEl&&(this.joyEl.style.left=a.clientX+"px",this.joyEl.style.top=a.clientY+"px",this.joyEl.classList.add("on"))):this.lookTouch?this.pinch||(this.pinch={id:a.identifier,d:Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y)}):this.lookTouch={id:a.identifier,x:a.clientX,y:a.clientY};r.preventDefault()},n),t.addEventListener("touchmove",r=>{for(let a of r.changedTouches)if(this.joy.active&&a.identifier===this.joy.id){let o=a.clientX-this.joy.ox,l=a.clientY-this.joy.oy,c=56,h=Math.hypot(o,l);h>c&&(this.joy.ox+=o*(1-c/h),this.joy.oy+=l*(1-c/h),o*=c/h,l*=c/h,this.joyEl&&(this.joyEl.style.left=this.joy.ox+"px",this.joyEl.style.top=this.joy.oy+"px")),this.joy.x=o/c,this.joy.y=l/c,this.joyKnob&&(this.joyKnob.style.transform=`translate(${o}px, ${l}px)`)}else if(this.lookTouch&&a.identifier===this.lookTouch.id){if(this.pinch){let o=[...r.touches].find(l=>l.identifier===this.pinch.id);if(o){let l=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY);this.zoom+=(this.pinch.d-l)*.03,this.pinch.d=l}}else this.lookDX+=(a.clientX-this.lookTouch.x)*2,this.lookDY+=(a.clientY-this.lookTouch.y)*2;this.lookTouch.x=a.clientX,this.lookTouch.y=a.clientY}else if(this.pinch&&a.identifier===this.pinch.id&&this.lookTouch){let o=Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y);this.zoom+=(this.pinch.d-o)*.03,this.pinch.d=o}r.preventDefault()},n);let i=r=>{for(let a of r.changedTouches)this.joy.active&&a.identifier===this.joy.id&&this.joyReset(),this.lookTouch&&a.identifier===this.lookTouch.id&&(this.lookTouch=null,this.pinch=null),this.pinch&&a.identifier===this.pinch.id&&(this.pinch=null)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i),document.querySelectorAll("[data-act]").forEach(r=>{let a=r.dataset.act;r.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),a==="run"){this.runToggle=!this.runToggle,r.classList.toggle("on",this.runToggle);return}this.actions.add(a),r.classList.add("press"),a==="attack"&&(this.holdAttack=!0)});let o=()=>{r.classList.remove("press"),a==="attack"&&(this.holdAttack=!1)};r.addEventListener("pointerup",o),r.addEventListener("pointerleave",o),r.addEventListener("pointercancel",o)})}joyReset(){this.joy.active=!1,this.joy.x=this.joy.y=0,this.joy.id=null,this.joyEl&&this.joyEl.classList.remove("on"),this.joyKnob&&(this.joyKnob.style.transform="translate(0px, 0px)")}requestLock(){if(!this.touchMode)try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}poll(){let t=this.keys,e=0,n=0;(t.has("KeyW")||t.has("ArrowUp"))&&(n-=1),(t.has("KeyS")||t.has("ArrowDown"))&&(n+=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(e-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(e+=1);let i=t.has("ShiftLeft")||t.has("ShiftRight")||this.runToggle;this.joy.active&&(e=this.joy.x,n=this.joy.y,Math.hypot(e,n)>.92&&(i=!0));let r=navigator.getGamepads?navigator.getGamepads():[];for(let l of r){if(!l||!l.connected)continue;let c=x=>Math.abs(x)<.18?0:x,h=c(l.axes[0]||0),d=c(l.axes[1]||0);(h||d)&&(e=h,n=d,this.lastDevice="pad"),this.lookDX+=c(l.axes[2]||0)*14,this.lookDY+=c(l.axes[3]||0)*10;let u=this._padPrev||[],f=x=>l.buttons[x]&&l.buttons[x].pressed,p=(x,m)=>{f(x)&&!u[x]&&this.actions.add(m)};p(0,"jump"),p(2,"attack"),p(3,"spell"),p(1,"interact"),p(5,"potion"),p(9,"menu"),p(8,"journal"),p(4,"map"),(f(10)||f(7))&&(i=!0),this._padPrev=l.buttons.map(x=>x.pressed);break}let a=Math.hypot(e,n);a>1&&(e/=a,n/=a);let o={mx:e,my:n,run:i,look:{dx:this.lookDX*this.sens,dy:this.lookDY*this.sens*(this.invertY?-1:1)},zoom:this.zoom,actions:this.actions,holdAttack:this.holdAttack||this.drag===null&&!1};return this.lookDX=0,this.lookDY=0,this.zoom=0,o}clearActions(){this.actions=new Set}};var m0={title:{bpm:58,root:50,scale:[0,2,3,5,7,9,10],prog:[0,5,3,4],pad:.5,lead:"bell",density:.35,bass:!0},calm:{bpm:78,root:53,scale:[0,2,4,6,7,9,11],prog:[0,4,5,3],pad:.4,lead:"pluck",density:.55,bass:!0},mystic:{bpm:62,root:52,scale:[0,2,3,5,7,8,10],prog:[0,5,2,6],pad:.55,lead:"bell",density:.3,bass:!0},sea:{bpm:60,root:57,scale:[0,2,3,5,7,9,10],prog:[0,3,6,4],pad:.5,lead:"bell",density:.28,bass:!0},dark:{bpm:54,root:48,scale:[0,1,3,5,7,8,10],prog:[0,1,0,5],pad:.55,lead:"bell",density:.2,bass:!0},grove:{bpm:86,root:55,scale:[0,2,4,7,9],prog:[0,3,1,4],pad:.35,lead:"pluck",density:.6,bass:!0},boss:{bpm:128,root:50,scale:[0,2,3,5,7,8,11],prog:[0,0,5,4],pad:.4,lead:"saw",density:.5,bass:!0,drums:!0},victory:{bpm:92,root:48,scale:[0,2,4,5,7,9,11],prog:[0,3,4,0],pad:.5,lead:"bell",density:.6,bass:!0}},lh=s=>440*Math.pow(2,(s-69)/12),ch=class{constructor(){this.ctx=null,this.vol={master:.8,music:.55,sfx:.8},this.mood=null,this.nextMood="title",this.env={water:0,sea:0,fire:0,crickets:0,wind:.4}}init(){if(this.ctx){this.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.vol.master;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.music=t.createGain(),this.music.gain.value=this.vol.music,this.music.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.vol.sfx,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(3.2,2.4),this.verbIn=t.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(this.verb);let n=t.createGain();n.gain.value=.55,this.verb.connect(n),n.connect(this.master),this.delay=t.createDelay(1.5),this.delay.delayTime.value=.42;let i=t.createGain();i.gain.value=.32,this.delay.connect(i),i.connect(this.delay);let r=t.createGain();r.gain.value=.35,this.delay.connect(r),r.connect(this.music),r.connect(this.verbIn),this.noiseBuf=this.noise(2),this.startAmbience(),this.nextNote=t.currentTime+.1,this.step=0,this.bar=0,this.resume()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master,e,.1),this.music.gain.setTargetAtTime(this.vol.music,e,.1),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.1)}impulse(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),r=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<i;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/i,e)}return r}noise(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;return i}noiseSrc(t=!0){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=t,e}startAmbience(){let t=this.ctx,e=(i,r,a)=>{let o=t.createBiquadFilter();return o.type=i,o.frequency.value=r,o.Q.value=a,o},n=i=>{let r=this.noiseSrc(),a=t.createGain();a.gain.value=0;let o=r;for(let l of i)o.connect(l),o=l;return o.connect(a),a.connect(this.amb),r.start(),a};this.ambWind=n([e("bandpass",380,.6)]),this.ambWater=n([e("highpass",350,.5),e("lowpass",1800,.5)]),this.ambSea=n([e("lowpass",520,.7)]),this.ambFire=n([e("bandpass",1400,.8)]),this.cricketT=0,this.fireT=0}setEnv(t){Object.assign(this.env,t)}setMood(t){m0[t]&&(this.nextMood=t)}voice(t,e,n,i,r,a,o={}){let l=this.ctx,c=l.createGain();c.gain.value=0;let h=o.filter?(()=>{let x=l.createBiquadFilter();return x.type="lowpass",x.frequency.value=o.filter,x.Q.value=o.q||.7,c.connect(x),x})():c;h.connect(a),o.verb&&h.connect(this.verbIn),o.delay&&h.connect(this.delay);let d=[],u=o.detune?[-o.detune,o.detune]:[0];for(let x of u){let m=l.createOscillator();m.type=t,m.frequency.value=e,m.detune.value=x,m.connect(c),m.start(n),m.stop(n+i+(o.rel||.3)+.1),d.push(m)}let f=o.att??.005,p=o.rel??.3;if(o.pluck?(c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+f),c.gain.exponentialRampToValueAtTime(8e-4,n+i+p)):(c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+f),c.gain.setValueAtTime(r,n+Math.max(f,i)),c.gain.linearRampToValueAtTime(0,n+i+p)),o.glide)for(let x of d)x.frequency.exponentialRampToValueAtTime(o.glide,n+i);return d}scheduleMusic(){let t=this.ctx;if(this.nextMood!==this.mood){let i=t.currentTime;if(this.music.gain.cancelScheduledValues(i),this.music.gain.setTargetAtTime(0,i,.4),this._fadeT||(this._fadeT=i+1.4),i>=this._fadeT)this.mood=this.nextMood,this._fadeT=0,this.step=0,this.bar=0,this.nextNote=i+.05,this.music.gain.setTargetAtTime(this.vol.music,i,.8),this.seed=Math.floor(Math.random()*1e3);else return}let e=m0[this.mood];if(!e)return;let n=60/e.bpm/2;for(;this.nextNote<t.currentTime+.35;){let i=this.nextNote,r=this.step%16,a=e.prog[this.bar%e.prog.length],o=e.scale,l=o.length,c=u=>e.root+o[(u%l+l)%l]+12*Math.floor(u/l);if(r===0){let u=n*16;for(let f of[0,2,4])this.voice("sawtooth",lh(c(a+f)-12+(f===4?12:0)),i,u*.9,.022*e.pad,this.music,{att:1.2,rel:1.5,detune:9,filter:900,verb:!0});e.bass&&this.voice("sine",lh(c(a)-24),i,u*.8,.12,this.music,{att:.3,rel:.8})}e.bass&&e.drums&&r%4===0&&this.voice("sine",lh(c(a)-24),i,n*1.5,.12,this.music,{pluck:!0,rel:.2});let h=Math.sin((this.seed+this.bar%2*7+r*13.37)*12.9898)*43758.5453,d=h-Math.floor(h);if(d<e.density&&(r%2===0||e.density>.5)){let u=a+[0,2,4,7,5,9,4,2][Math.floor(d*80)%8]+(this.bar%4===3?1:0),f=lh(c(u)+12);e.lead==="bell"?(this.voice("sine",f,i,.05,.05,this.music,{pluck:!0,rel:1.6,verb:!0,delay:!0}),this.voice("sine",f*2.76,i,.02,.012,this.music,{pluck:!0,rel:.6,verb:!0})):e.lead==="pluck"?this.voice("triangle",f,i,.03,.06,this.music,{pluck:!0,rel:.7,verb:!0,filter:2600}):this.voice("sawtooth",f,i,n*.8,.03,this.music,{att:.01,rel:.15,filter:1800,q:4,verb:!0,detune:6})}e.drums&&(r%8===0&&this.kick(i),r%8===4&&this.snare(i),r%2===1&&this.hat(i)),this.nextNote+=n,this.step++,this.step%16===0&&this.bar++}}kick(t){let e=this.ctx,n=e.createOscillator(),i=e.createGain();n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(40,t+.18),i.gain.setValueAtTime(.35,t),i.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(i),i.connect(this.music),n.start(t),n.stop(t+.35)}snare(t){let e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter(),r=e.createGain();i.type="bandpass",i.frequency.value=1800,r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(i),i.connect(r),r.connect(this.music),r.connect(this.verbIn),n.start(t,Math.random()),n.stop(t+.2)}hat(t){let e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter(),r=e.createGain();i.type="highpass",i.frequency.value=7e3,r.gain.setValueAtTime(.05,t),r.gain.exponentialRampToValueAtTime(.001,t+.05),n.connect(i),i.connect(r),r.connect(this.music),n.start(t,Math.random()),n.stop(t+.06)}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx,n=e.currentTime,i=this.env;this.scheduleMusic();let r=(a,o)=>a.gain.setTargetAtTime(o,n,.5);if(r(this.ambWind,.05+i.wind*.08*(.7+.3*Math.sin(n*.3))),r(this.ambWater,i.water*.22),r(this.ambSea,i.sea*.28*(.55+.45*Math.sin(n*.55))),r(this.ambFire,i.fire*.05),this.cricketT-=t,i.crickets>.05&&this.cricketT<=0){this.cricketT=.35+Math.random()*.9;let a=4200+Math.random()*900;for(let o=0;o<3;o++)this.voice("sine",a,n+o*.05,.015,.012*i.crickets,this.amb,{pluck:!0,rel:.03})}this.fireT-=t,i.fire>.05&&this.fireT<=0&&(this.fireT=.05+Math.random()*.25,this.burst(n,.02,2500+Math.random()*3e3,.08*i.fire))}burst(t,e,n,i,r="bandpass"){let a=this.ctx,o=this.noiseSrc(!1),l=a.createBiquadFilter(),c=a.createGain();return l.type=r,l.frequency.value=n,l.Q.value=1.2,c.gain.setValueAtTime(i,t),c.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(c),c.connect(this.sfx),o.start(t,Math.random()*1.5),o.stop(t+e+.05),c}play(t,e={}){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx,i=n.currentTime,r=e.vol??1,a=this.sfx,o=(l,c,h,d,u={})=>this.voice(l,c,i+(u.at||0),h,d*r,a,{pluck:!0,rel:u.rel??.2,glide:u.glide,verb:u.verb,filter:u.filter});switch(t){case"step":this.burst(i,.06,e.stone?1600:700,.05*r,e.stone?"bandpass":"lowpass");break;case"jump":this.burst(i,.12,900,.06*r);break;case"land":this.burst(i,.1,400,.12*r,"lowpass");break;case"bolt":{let l=this.burst(i,.3,1200,.08*r);o("sine",900,.05,.06,{glide:2400,rel:.25,verb:!0}),o("triangle",1800,.03,.03,{at:.05,rel:.4,verb:!0});break}case"fire":this.burst(i,.5,600,.2*r,"lowpass"),o("sawtooth",220,.1,.06,{glide:70,rel:.4,filter:900}),o("sine",1400,.05,.04,{glide:3e3,rel:.5,verb:!0});break;case"hit":o("sine",220,.05,.18,{glide:60,rel:.15}),this.burst(i,.08,2e3,.1*r);break;case"crit":o("square",880,.05,.05,{glide:1760,rel:.2,filter:3e3,verb:!0});break;case"hurt":o("sawtooth",160,.12,.12,{glide:70,rel:.2,filter:700}),this.burst(i,.15,500,.15*r,"lowpass");break;case"die":for(let l=0;l<4;l++)o("triangle",520-l*90,.08,.06,{at:l*.08,rel:.3,verb:!0});this.burst(i,.6,300,.12*r,"lowpass");break;case"pickup":o("sine",1318,.05,.08,{rel:.4,verb:!0}),o("sine",1976,.05,.07,{at:.09,rel:.6,verb:!0});break;case"coin":o("square",1568,.03,.03,{rel:.1,filter:4e3}),o("square",2093,.05,.03,{at:.06,rel:.3,filter:4e3});break;case"quest":[523,659,784,1046].forEach((l,c)=>o("triangle",l,.1,.07,{at:c*.11,rel:.6,verb:!0}));break;case"levelup":[392,523,659,784,1046,1318].forEach((l,c)=>o("sine",l,.08,.07,{at:c*.07,rel:.8,verb:!0}));break;case"talk":o("square",500+Math.random()*400,.02,.012,{rel:.03,filter:2e3});break;case"ui":o("sine",880,.02,.04,{rel:.06});break;case"open":o("sawtooth",180,.3,.03,{glide:260,rel:.1,filter:800}),[784,988,1318].forEach((l,c)=>o("sine",l,.05,.05,{at:.3+c*.09,rel:.5,verb:!0}));break;case"potion":o("sine",300,.08,.1,{glide:600,rel:.1}),o("sine",400,.08,.08,{at:.12,glide:800,rel:.1}),o("sine",1500,.05,.04,{at:.25,glide:2500,rel:.6,verb:!0});break;case"cluck":o("square",700,.04,.04,{glide:1100,rel:.05,filter:2500}),o("square",650,.06,.035,{at:.09,glide:900,rel:.06,filter:2500});break;case"meow":o("sawtooth",600,.35,.05,{glide:900,rel:.25,filter:1600});break;case"thunder":this.burst(i,1.8,180,.5*r,"lowpass"),this.burst(i,.2,2500,.25*r);break;case"slam":o("sine",90,.3,.5,{glide:28,rel:.6}),this.burst(i,1,250,.45*r,"lowpass");break;case"roar":this.voice("sawtooth",70,i,2.2,.16*r,a,{att:.3,rel:1,filter:420,q:6,detune:25,glide:48}),this.burst(i,2.5,160,.3*r,"lowpass");break;case"crystal":[1760,2217,2637].forEach((l,c)=>o("sine",l,.05,.06,{at:c*.05,rel:1.2,verb:!0})),this.burst(i,.4,5e3,.12*r);break;case"bell":[523,1046,1567].forEach((l,c)=>o("sine",l,.1,.09/(c+1),{rel:3.5,verb:!0}));break;case"brew":for(let l=0;l<8;l++)o("sine",200+Math.random()*300,.04,.05,{at:l*.12,glide:500+Math.random()*400,rel:.1});break;case"shade":o("sawtooth",110,.6,.04,{glide:80,rel:.4,filter:500});break;default:break}}};var od={lucien:"Lucien le Barde",berthe:"Berthe la Fermi\xE8re",gaspard:"Gaspard le Forgeron",margot:"Margot l\u2019Herboriste",zephyrin:"Z\xE9phyrin le Sorcier",ysolde:"Ysolde, Gardienne du Phare",aldric:"Sire Aldric",tobias:"Tobias le P\xEAcheur",sentinel:"La Sentinelle d\u2019Astrelune",villager:"Villageois"},Ts={main1:{title:"L\u2019Appel du Bois-Lumi\xE8re",kind:"main",steps:["Parler \xE0 Z\xE9phyrin dans la Clairi\xE8re (au sud, apr\xE8s le pont)"]},main2:{title:"Potion de Clairvoyance",kind:"main",steps:["Cueillir les 3 champignons luminescents (bleu, rose, vert)","Trouver l\u2019\xC9caille de Lune pr\xE8s de la rivi\xE8re (demander \xE0 Tobias)","Rapporter les ingr\xE9dients \xE0 Z\xE9phyrin"]},main3:{title:"La Flamme du Phare",kind:"main",steps:["Rejoindre Ysolde \xE0 la Pointe-aux-Lunes (\xE0 l\u2019est)","R\xE9cup\xE9rer la Braise \xC9ternelle dans les Ruines de Vieille-Garde (sud-ouest)","Rallumer la lanterne au sommet du phare"]},main4:{title:"Le Colosse Foudrepierre",kind:"main",steps:["Retrouver Sire Aldric au Hameau-de-Pierre (nord-ouest)","Vaincre le Colosse Foudrepierre dans l\u2019ar\xE8ne"]},hens:{title:"Les Poules Fugueuses",kind:"side",steps:["Rattraper les 5 poules de Berthe dans le village","Retourner voir Berthe"]},cat:{title:"O\xF9 est Moustache ?",kind:"side",steps:["Retrouver le chat de Margot (pr\xE8s de la plage, \xE0 l\u2019est)","Ramener la nouvelle \xE0 Margot"]},shades:{title:"Les Ombres du Cimeti\xE8re",kind:"side",steps:["Dissiper 6 Ombres autour du Hameau-de-Pierre","Retourner voir Sire Aldric"]},shards:{title:"Les \xC9clats d\u2019\xC9toile",kind:"side",steps:["R\xE9unir les 10 \xC9clats d\u2019\xC9toile tomb\xE9s sur le royaume","Les pr\xE9senter \xE0 la Sentinelle d\u2019Astrelune"]}};function hh(s,t){let e=s.quests[t];if(!e||e.done)return null;let n=Ts[t],i=n.steps[Math.min(e.step,n.steps.length-1)];return t==="main2"&&e.step===0&&(i+=` (${s.flags.mushrooms||0}/3)`),t==="hens"&&e.step===0&&(i+=` (${s.flags.hens||0}/5)`),t==="shades"&&e.step===0&&(i+=` (${Math.min(6,s.flags.shadeKills||0)}/6)`),t==="shards"&&e.step===0&&(i+=` (${s.shards}/10)`),i}function g0(s,t){let e=s.quests[t];if(!e||e.done)return null;switch(t){case"main1":return"zephyrin";case"main2":return e.step===0?"mushNext":e.step===1?s.flags.askedTobias?"scale":"tobias":"zephyrin";case"main3":return e.step===0?"ysolde":e.step===1?"altar":"lhTop";case"main4":return e.step===0?"aldric":"arena";case"hens":return e.step===0?"henNext":"berthe";case"cat":return e.step===0?"cat":"margot";case"shades":return e.step===0?"cemetery":"aldric";case"shards":return e.step===0?"shardNext":"sentinel";default:return null}}function x0(s,t,e){let n=t.quests,i=t.flags,r=o=>n[o]&&!n[o].done,a=o=>n[o]&&n[o].done;switch(s){case"lucien":return n.main1?a("main4")?[{t:"Le Colosse est tomb\xE9 ! J\u2019\xE9cris d\xE9j\xE0 la ballade : \xAB L\u2019Errant et la Flamme du Phare \xBB. Vous serez c\xE9l\xE8bre dans tout le royaume !"}]:r("main1")?[{t:"Z\xE9phyrin vous attend dans la Clairi\xE8re, au sud, apr\xE8s le pont. Suivez les champignons qui brillent !"}]:a("main3")?[{t:"Le phare brille de nouveau ! \xC9coutez\u2026 m\xEAme le vent chante plus juste ce soir."}]:[{t:Kr(["On raconte qu\u2019un g\xE9ant de pierre dort sous les collines du nord-ouest. Rien qu\u2019une l\xE9gende\u2026 n\u2019est-ce pas ?","Gaspard vend d\u2019excellentes potions. Moi, je vends des chansons. Les miennes sont gratuites !","Avez-vous trouv\xE9 des \xC9clats d\u2019\xC9toile ? La Sentinelle de la Citadelle les collectionne, dit-on."])}]:[{t:"Ah ! Un voyageur ! Bienvenue \xE0 Brumeval, o\xF9 les lanternes ne s\u2019\xE9teignent jamais\u2026 enfin, presque jamais."},{t:"Vous avez vu le ciel ? Ce tourbillon d\u2019\xE9toiles grandit chaque nuit au-dessus de la Citadelle. Les anciens disent que c\u2019est mauvais signe."},{t:"Le vieux Z\xE9phyrin, le sorcier de la Clairi\xE8re, cherche quelqu\u2019un d\u2019assez brave pour l\u2019aider. Il vit au sud, apr\xE8s le pont de la Gorge des Lueurs.",choices:[{t:"J\u2019irai le voir.",act:"startMain1",then:[{t:"Formidable ! Suivez la grand-rue vers le sud, passez le pont, puis le chemin du Bois-Lumi\xE8re. Et m\xE9fiez-vous des feux follets !"}]},{t:"Joue-moi plut\xF4t un air.",then:[{t:"\u266A Sous la lune bris\xE9e, la lanterne veillait\u2026 \u266A Hum. Revenez quand vous voudrez, l\u2019aventure attendra un peu."}]}]}];case"berthe":return n.hens?r("hens")&&n.hens.step===0?[{t:`Vous en avez d\xE9j\xE0 attrap\xE9 ${i.hens||0} sur 5. Courage, elles ne sont pas bien malignes !`}]:r("hens")&&n.hens.step===1?[{t:"Toutes mes poulettes sont rentr\xE9es ! Tenez, des \u0153ufs frais\u2026 et quelques pi\xE8ces. Vous l\u2019avez bien m\xE9rit\xE9.",act:"finishHens"}]:[{t:Kr(["Mes poules pondent des \u0153ufs bleus depuis que le ciel tourbillonne. C\u2019est normal, \xE7a ?","Prenez soin de vous, mon petit. La nuit est longue \xE0 Brumeval."])}]:[{t:"Oh, mis\xE8re de mis\xE8re ! Mes cinq poules se sont \xE9chapp\xE9es pendant l\u2019orage d\u2019\xE9toiles filantes !"},{t:"Elles se sont \xE9parpill\xE9es dans tout le village. Pourriez-vous me les ramener ? Approchez-vous doucement et attrapez-les !",choices:[{t:"Je m\u2019en occupe.",act:"startHens",then:[{t:"Que les \xE9toiles vous b\xE9nissent ! Il y en a une qui adore la place du march\xE9\u2026"}]},{t:"Plus tard, peut-\xEAtre."}]}];case"gaspard":return[{t:Kr(["Bienvenue \xE0 la forge ! Le feu ne dort jamais, et moi non plus.","Besoin d\u2019\xE9quipement ? J\u2019ai ce qu\u2019il faut.","Ce b\xE2ton que vous portez\u2026 il a vu des choses. Je peux le renforcer."])},{t:"Que puis-je pour vous ?",choices:[{t:"Voir la boutique",act:"shop"},{t:"Rien, merci."}]}];case"margot":return n.cat?r("cat")&&n.cat.step===0?[{t:"Moustache\u2026 Il aime tant la plage, pr\xE8s de la Pointe-aux-Lunes. Ramenez-le-moi, je vous en prie."}]:r("cat")&&n.cat.step===1?[{t:"Il est rentr\xE9 tout seul en ronronnant ! Vous \xEAtes un ange. Prenez cet \xC9lixir de Vitalit\xE9, je l\u2019ai pr\xE9par\xE9 moi-m\xEAme.",act:"finishCat"}]:[{t:Kr(["Les champignons du Bois-Lumi\xE8re soignent bien des maux\u2026 et en causent d\u2019autres.","Moustache dort sur mes genoux. Merci encore."])}]:[{t:"Bonsoir\u2026 pardonnez mes yeux rougis. Mon chat, Moustache, n\u2019est pas rentr\xE9 depuis trois nuits."},{t:"Il adore regarder la mer. Peut-\xEAtre est-il all\xE9 vers la plage, pr\xE8s du phare, \xE0 l\u2019est ?",choices:[{t:"Je vais le chercher.",act:"startCat",then:[{t:"Merci, merci ! Il est gris, avec de grands yeux verts. Il r\xE9pond aux friandises\u2026 et \xE0 rien d\u2019autre."}]},{t:"D\xE9sol\xE9, je suis press\xE9."}]}];case"zephyrin":return!n.main1||r("main1")?[{t:"Hm ? Ah ! Enfin ! Approchez, approchez\u2026 et ne marchez pas sur les champignons, ils sont susceptibles."},{t:"Je suis Z\xE9phyrin. Je go\xFBtais ma soupe\u2026 euh, ma potion. \xC9coutez : le vortex dans le ciel s\u2019agrandit, et sous les collines, quelque chose s\u2019\xE9veille."},{t:"Pour voir ce qui se trame, il me faut une Potion de Clairvoyance. Rapportez-moi trois champignons luminescents \u2014 un bleu, un rose et un vert \u2014 ainsi qu\u2019une \xC9caille de Lune."},{t:"Les champignons poussent dans le Bois-Lumi\xE8re. Pour l\u2019\xE9caille, demandez \xE0 Tobias, le p\xEAcheur qui campe sous le pont.",act:"startMain2"}]:r("main2")&&n.main2.step<2?[{t:`Trois champignons (${i.mushrooms||0}/3) et une \xC9caille de Lune (${i.scale?"trouv\xE9e":"pas encore"}). Ma soupe\u2026 euh, ma potion refroidit !`}]:r("main2")&&n.main2.step===2?[{t:"Merveilleux ! Tout y est ! Voyons\u2026 une pinc\xE9e de bleu, un soup\xE7on de rose, le vert pour le go\xFBt\u2026 et l\u2019\xE9caille !",act:"brew"},{t:"\u2026Je vois ! Je vois ! Le Colosse Foudrepierre s\u2019\xE9veille ! Jadis, la Flamme du Phare des Lunes le gardait endormi\u2026 mais elle s\u2019est \xE9teinte."},{t:"Prenez ce savoir en \xE9change de votre aide : je vous apprends le Feu Astral ! Utilisez-le avec le bouton de sort."},{t:"Allez trouver Ysolde, la gardienne du phare, \xE0 la Pointe-aux-Lunes, tout \xE0 l\u2019est. Il faut rallumer la flamme !",act:"finishMain2"}]:r("main3")?[{t:"La Braise \xC9ternelle repose sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest. Les Ombres la gardent jalousement. Soyez prudent !"}]:r("main4")?[{t:"Le Colosse\u2026 Visez les cristaux qui brillent sur son front et ses mains. C\u2019est l\xE0 que bat son c\u0153ur de foudre."}]:a("main4")?[{t:"Le ciel s\u2019apaise enfin. Vous savez, il me reste de la soupe\u2026 euh, de la potion. Non ? Tant pis."}]:[{t:"Hm hm. Les \xE9toiles murmurent votre nom, jeune Errant."}];case"tobias":return r("main2")&&!i.scale?[{t:"Une \xC9caille de Lune ? H\xE9 h\xE9, \xE7a faisait longtemps qu\u2019on m\u2019avait pas demand\xE9 \xE7a."},{t:"Les poissons-lune en perdent parfois une dans les hauts-fonds, juste \xE0 l\u2019est du pont, c\xF4t\xE9 village. \xC7a brille comme un bout de ciel dans l\u2019eau.",act:"askTobias"}]:[{t:Kr(["La rivi\xE8re brille plus fort chaque nuit. Les poissons n\u2019aiment pas \xE7a\u2026 et moi non plus.","Chut\u2026 \xE7a mord ! Ah non. C\u2019\xE9tait une \xE9toile.","Vous avez vu la cascade, tout \xE0 l\u2019ouest ? On dit qu\u2019une grotte se cache \xE0 l\u2019autre bout de la gorge."])}];case"ysolde":return r("main3")&&n.main3.step===0?[{t:"Un visiteur ? Ici ? Le vieux Z\xE9phyrin vous envoie, n\u2019est-ce pas ?"},{t:"Depuis que la Flamme s\u2019est \xE9teinte, la mer est noire et le ciel devient fou. Seule une Braise \xC9ternelle peut la rallumer."},{t:"Il en reste une, sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest du royaume. Rapportez-la et montez au sommet du phare.",act:"main3Step1"}]:r("main3")&&n.main3.step===1?[{t:"Les Ruines de Vieille-Garde sont au sud-ouest, au-del\xE0 du Bois-Lumi\xE8re. Prenez le chemin des ruines depuis la for\xEAt."}]:r("main3")&&n.main3.step===2?[{t:"Vous l\u2019avez ! Vite, montez au sommet du phare \u2014 l\u2019escalier est \xE0 l\u2019int\xE9rieur \u2014 et d\xE9posez la braise dans la lanterne."}]:a("main3")?[{t:"Regardez la mer\u2026 elle brille de nouveau. Merci, Errant. Le Colosse est affaibli, mais il faudra l\u2019affronter. Sire Aldric vous attend au Hameau-de-Pierre."}]:[{t:"Le vent du large porte des voix, la nuit. Ne les \xE9coutez pas."}];case"aldric":{let o=[];return r("main4")&&n.main4.step===0?[{t:"Halte ! Ah\u2026 vous \xEAtes l\u2019Errant dont parle tout le royaume. Moi, je suis Aldric, dernier chevalier de la Garde d\u2019Astrelune."},{t:"Regardez cette colline. Ce visage de pierre\u2026 c\u2019est le Colosse Foudrepierre. La lumi\xE8re du phare l\u2019a affaibli : ses cristaux sont expos\xE9s."},{t:"Entrez dans l\u2019ar\xE8ne au pied de la colline quand vous serez pr\xEAt. Visez ses cristaux, esquivez ses mains et ses \xE9clairs. Que la Lune vous garde !",act:"main4Step1"}]:r("main4")?[{t:"L\u2019ar\xE8ne est juste au sud de la colline. Buvez une potion si besoin\u2026 le Colosse ne fait pas de quartier."}]:n.shades?r("shades")&&n.shades.step===1?[{t:"Six Ombres dissip\xE9es ! Prenez cette amulette, vous l\u2019avez gagn\xE9e.",act:"finishShades"}]:(r("shades")&&o.push({t:`Encore un peu de courage : ${Math.min(6,i.shadeKills||0)}/6 Ombres dissip\xE9es. Elles hantent le cimeti\xE8re, \xE0 l\u2019est du hameau.`}),a("main4")&&o.push({t:"Je n\u2019aurais jamais cru voir ce jour. Le Colosse dort pour de bon. Vous avez l\u2019\xE9toffe d\u2019un chevalier, Errant."}),o.length||o.push({t:"Le hameau tient bon, gr\xE2ce \xE0 vous."}),o):[{t:"Les Ombres r\xF4dent autour du cimeti\xE8re, toutes les nuits. Mes vieux os ne suffisent plus \xE0 les chasser."},{t:"Si vous en dissipez six, je vous donnerai l\u2019Amulette d\u2019Astrelune. Elle renforcera vos sorts.",choices:[{t:"March\xE9 conclu.",act:"startShades"},{t:"Une autre fois."}]}]}case"sentinel":return n.shards?r("shards")&&t.shards>=10?[{t:"Dix \xE9clats. La lumi\xE8re est compl\xE8te. La porte\u2026 s\u2019ouvre.",act:"finishShards"}]:r("shards")?[{t:`Vous portez ${t.shards} \xE9clat${t.shards>1?"s":""} sur 10. Cherchez encore. Les \xE9toiles ne mentent pas.`}]:[{t:"La Citadelle vous est ouverte, Porteur d\u2019\xC9toiles."}]:[{t:"HALTE. Nul ne franchit la porte d\u2019Astrelune sans la lumi\xE8re des \xE9toiles."},{t:"Dix \xC9clats d\u2019\xC9toile sont tomb\xE9s sur le royaume. Rapportez-les-moi, et la Citadelle s\u2019ouvrira \xE0 vous.",act:"startShards"}];case"villager":return[{t:Kr(["Belle nuit, n\u2019est-ce pas ? Toutes les nuits sont belles, ici. Il n\u2019y a que \xE7a, des nuits.","Vous avez go\xFBt\xE9 la soupe de l\u2019auberge du Corbeau Bleu ? Moi non plus. On dit qu\u2019elle chante.","Ne vous approchez pas de la Citadelle sans raison. La Sentinelle ne plaisante pas.","Mes chandelles s\u2019\xE9teignent toutes seules quand le vortex tourne trop vite.","Bonne route, voyageur !"])}];default:return[{t:"\u2026"}]}}function Kr(s){return s[Math.floor(Math.random()*s.length)]}var uh=[{id:"potion",name:"Potion de soin",desc:"Rend 60 points de vie.",price:20},{id:"ether",name:"\xC9ther bleu",desc:"Rend 60 points de magie.",price:15},{id:"staff",name:"Renforcer le b\xE2ton",desc:"+25 % de d\xE9g\xE2ts magiques (3 niveaux).",price:60,max:3},{id:"charm",name:"Talisman de fer",desc:"+25 points de vie maximum (2 niveaux).",price:50,max:2}];var yn=s=>document.getElementById(s),Fi=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ks=(s,t="")=>`<svg class="i" style="${t}"><use href="#i-${s}"/></svg>`,dh=class{constructor(){this.el={};for(let t of["loading","ldTxt","ldBar","title","bNew","bCont","bOptT","bFullT","tHint","hud","hpBar","hpTxt","mpBar","mpTxt","xpBar","lvl","gold","shardN","mini","region","tracker","toasts","banner","boss","bossBar","prompt","touch","dmg","dlg","panel","tabs","pbody","death","deathTxt","bRevive","ending","bEnd","fade","bMenu","bJour","bMap","tbInt","tbSpell","potCnt","vign"])this.el[t]=yn(t);this.mctx=this.el.mini.getContext("2d"),this.dlgState=null,this.dns=[],this.bannerT=0,this.panelOpen=null,this.el.dlg.addEventListener("pointerdown",t=>{t.target.tagName!=="BUTTON"&&(t.preventDefault(),this.advance())})}loading(t,e){this.el.ldBar.style.width=Math.round(t*100)+"%",e&&(this.el.ldTxt.textContent=e)}hideLoading(){this.el.loading.classList.add("hide")}showTitle(t,e){this.el.title.classList.remove("hide"),this.el.bCont.classList.toggle("hide",!t),this.el.bNew.textContent=t?"Nouvelle partie":"Commencer l\u2019aventure",this.el.tHint.innerHTML=e?"Pouce gauche : marcher \xB7 glisser \xE0 droite : regarder \xB7 boutons : sorts, saut, interaction":"ZQSD / WASD : marcher \xB7 souris : regarder \xB7 clic : Trait d\u2019Astre \xB7 clic droit : Feu Astral \xB7 E : parler \xB7 Espace : sauter \xB7 Maj : courir"}hideTitle(){this.el.title.classList.add("hide")}hud(t,e){this.el.hud.classList.toggle("hide",!t),this.el.touch.classList.toggle("hide",!e)}stats(t){let e=this.el;e.hpBar.style.width=Math.max(0,t.hp/t.maxHp*100)+"%",e.hpTxt.textContent=`${Math.ceil(t.hp)} / ${t.maxHp}`,e.mpBar.style.width=Math.max(0,t.mp/t.maxMp*100)+"%",e.mpTxt.textContent=`${Math.floor(t.mp)} / ${t.maxMp}`,e.xpBar.style.width=Math.min(100,t.xp/(t.lvl*60)*100)+"%",e.lvl.textContent=t.lvl,e.gold.textContent=t.gold,e.shardN.textContent=t.shards,e.potCnt.textContent=t.potions,e.tbSpell.style.opacity=t.spells.astral?1:.35;let n=t.hp/t.maxHp;e.vign.style.boxShadow=n<.3?`inset 0 0 ${80+(.3-n)*300}px rgba(160,0,20,${.35+(.3-n)})`:"none"}region(t){this.el.region.textContent=t}banner(t,e=""){let n=this.el.banner;n.querySelector("h2").textContent=t,n.querySelector("p").textContent=e,n.classList.add("on"),this.bannerT=3.2}toast(t,e=4){let n=document.createElement("div");for(n.className="toast",n.innerHTML=t,this.el.toasts.appendChild(n);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove();setTimeout(()=>n.classList.add("out"),e*1e3),setTimeout(()=>n.remove(),e*1e3+500)}prompt(t,e="E"){let n=this.el.prompt;if(!t){n.classList.add("hide"),this.el.tbInt.classList.remove("ready"),this._prompt="";return}this._prompt!==t&&(n.innerHTML=`<kbd>${Fi(e)}</kbd>${Fi(t)}`,this._prompt=t),n.classList.remove("hide"),this.el.tbInt.classList.add("ready")}tracker(t,e,n,i){let r=this.el.tracker;if(!t){r.classList.add("hide");return}r.classList.remove("hide");let a=t+e;this._trk!==a&&(r.innerHTML=`<h3>${Ks("star")}${Fi(t)}</h3><div>${Fi(e)}</div><div class="dir"><svg class="i" id="trkArrow"><use href="#i-arrow"/></svg><span id="trkDist"></span></div>`,this._trk=a);let o=yn("trkArrow"),l=yn("trkDist");n==null?(o.style.visibility="hidden",l.textContent=""):(o.style.visibility="visible",o.style.transform=`rotate(${n}rad)`,l.textContent=i<8?"Tout pr\xE8s":`${Math.round(i)} m`)}boss(t,e=1){this.el.boss.classList.toggle("hide",!t),this.el.bossBar.style.width=Math.max(0,e*100)+"%"}dmg(t,e,n,i=""){let r=document.createElement("div");r.className="dn "+i,r.textContent=n,r.style.left=t+"px",r.style.top=e+"px",this.el.dmg.appendChild(r),this.dns.push({d:r,t:0,x:t,y:e,vx:(Math.random()-.5)*30}),this.dns.length>24&&(this.dns[0].d.remove(),this.dns.shift())}update(t){this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.el.banner.classList.remove("on"));for(let n=this.dns.length-1;n>=0;n--){let i=this.dns[n];i.t+=t,i.y-=t*60,i.x+=i.vx*t,i.d.style.left=i.x+"px",i.d.style.top=i.y+"px",i.d.style.opacity=Math.max(0,1-i.t/1.1),i.t>1.1&&(i.d.remove(),this.dns.splice(n,1))}let e=this.dlgState;e&&e.typing&&(e.shown=Math.min(e.full.length,e.shown+t*48),e.txtEl.textContent=e.full.slice(0,Math.floor(e.shown)),e.blip-=t,e.blip<=0&&(e.blip=.07,e.onBlip&&e.onBlip()),e.shown>=e.full.length&&this.finishTyping())}dialog(t,e,{onAct:n,onBlip:i,onEnd:r}={}){let a=this.el.dlg;a.classList.remove("hide"),document.body.classList.add("talking"),a.querySelector(".who").textContent=t,this.dlgState={queue:[...e],txtEl:a.querySelector(".txt"),chEl:a.querySelector(".ch"),nx:a.querySelector(".nx"),onAct:n,onBlip:i,onEnd:r,typing:!1,full:"",shown:0,blip:0,line:null},this.nextLine()}get inDialog(){return!!this.dlgState}nextLine(){let t=this.dlgState;if(!t)return;let e=t.queue.shift();if(!e){this.closeDialog();return}t.line=e,t.full=e.t,t.shown=0,t.typing=!0,t.chEl.innerHTML="",t.nx.style.visibility="hidden",e.act&&t.onAct&&t.onAct(e.act)}finishTyping(){let t=this.dlgState;if(!t)return;t.typing=!1,t.txtEl.textContent=t.full;let e=t.line;e.choices?(t.chEl.innerHTML="",e.choices.forEach((n,i)=>{let r=document.createElement("button");r.textContent=n.t,r.addEventListener("click",a=>{a.stopPropagation(),this.choose(i)}),t.chEl.appendChild(r)}),t.nx.style.visibility="hidden"):t.nx.style.visibility="visible"}choose(t){let e=this.dlgState;if(!e||!e.line||!e.line.choices)return;let n=e.line.choices[t];e.line={t:""},n.act&&e.onAct&&e.onAct(n.act),n.then&&e.queue.unshift(...n.then),this.nextLine()}advance(){let t=this.dlgState;if(t){if(t.typing){t.shown=t.full.length,this.finishTyping();return}t.line&&t.line.choices||this.nextLine()}}choiceKey(t){let e=this.dlgState;e&&!e.typing&&e.line&&e.line.choices&&e.line.choices[t]&&this.choose(t)}closeDialog(){let t=this.dlgState;this.el.dlg.classList.add("hide"),document.body.classList.remove("talking"),this.dlgState=null,t&&t.onEnd&&t.onEnd()}openPanel(t,e){this.panelOpen=t,this.G=e,this.el.panel.classList.remove("hide");let n=t==="shop"?[["shop","Boutique de Gaspard","coin"]]:[["journal","Journal","book"],["inventory","Sac","bag"],["map","Carte","map"],["options","Options","gear"]];this.el.tabs.innerHTML=n.map(([i,r,a])=>`<button data-tab="${i}" class="${i===t?"on":""}">${Ks(a)}${r}</button>`).join("")+`<button class="x" data-tab="close" aria-label="Fermer">${Ks("x")}</button>`,this.el.tabs.querySelectorAll("button").forEach(i=>i.addEventListener("click",()=>{e.audio.play("ui"),i.dataset.tab==="close"?e.closePanel():this.openPanel(i.dataset.tab,e)})),this.renderPanel()}closePanel(){this.el.panel.classList.add("hide"),this.panelOpen=null}renderPanel(){let t=this.G,e=t.S,n=this.el.pbody,i=this.panelOpen;if(i==="journal"){let r=Object.keys(e.quests),a=r.filter(c=>!e.quests[c].done),o=r.filter(c=>e.quests[c].done),l=c=>{let h=Ts[c],d=e.quests[c];return`<div class="q ${d.done?"done":""}"><b>${Fi(h.title)}</b><span class="tag ${h.kind==="side"?"side":""}">${h.kind==="main"?"Principale":"Secondaire"}</span><p>${d.done?"Accomplie.":Fi(hh(e,c))}</p></div>`};n.innerHTML=`<h3>Qu\xEAtes en cours</h3>${a.length?a.map(l).join(""):"<p>Aucune qu\xEAte en cours. Parlez aux habitants de Brumeval.</p>"}${o.length?`<h3>Qu\xEAtes accomplies</h3>${o.map(l).join("")}`:""}`}else if(i==="inventory"){let r=[],a=(l,c,h,d,u)=>r.push(`<div class="it"><div class="ico" style="color:${c}">${Ks(l)}</div><div><b>${Fi(h)}</b><small>${Fi(d)}</small></div>${u||""}</div>`);a("flask","#ff8fa0",`Potions de soin \xD7 ${e.potions}`,"Rend 60 points de vie.",e.potions?'<button class="btn small act" data-use="potion">Boire</button>':""),a("drop","#7aa8ff",`\xC9thers bleus \xD7 ${e.ethers}`,"Rend 60 points de magie.",e.ethers?'<button class="btn small act" data-use="ether">Boire</button>':""),a("bolt","#bfe3ff",`B\xE2ton de l\u2019Errant +${e.staffLvl}`,`Trait d\u2019Astre : ${Math.round(t.boltDamage())} d\xE9g\xE2ts.`),e.spells.astral&&a("flame","#ffb36a","Feu Astral",`Explosion de ${Math.round(t.fireDamage())} d\xE9g\xE2ts. Co\xFBte 18 magie.`),e.charmLvl&&a("heart","#ff8fa0",`Talisman de fer +${e.charmLvl}`,"Vie maximum augment\xE9e."),e.amulet&&a("amulet","#9fd2ff","Amulette d\u2019Astrelune","Sorts renforc\xE9s de 20 %."),e.elixir&&a("flask","#9dffb0","\xC9lixir de Vitalit\xE9","Vie maximum +20 (d\xE9j\xE0 bu)."),e.crown&&a("crown","#f6c770","Couronne d\u2019Astrelune","Vie +40, sorts +25 %.");let o=e.flags;if(e.quests.main2&&!e.quests.main2.done){for(let[l,c,h]of[["mushBlue","Champignon bleu","#5a9bff"],["mushPink","Champignon rose","#ff6ac0"],["mushGreen","Champignon vert","#4dff9a"]])e.picked[l]&&a("mush",h,c,"Ingr\xE9dient pour Z\xE9phyrin.");o.scale&&a("scale","#cfe6ff","\xC9caille de Lune","Elle brille comme un bout de ciel.")}o.ember&&!(e.quests.main3&&e.quests.main3.done)&&a("ember","#ff9a4a","Braise \xC9ternelle","Chaude, mais elle ne br\xFBle pas."),a("star","#bfe3ff",`\xC9clats d\u2019\xC9toile \xD7 ${e.shards}`,"La Sentinelle d\u2019Astrelune les recherche."),a("coin","#f6c770",`${e.gold} pi\xE8ces d\u2019or`,"D\xE9pensez-les \xE0 la forge de Gaspard."),n.innerHTML=`<div class="grid">${r.join("")}</div>`,n.querySelectorAll("[data-use]").forEach(l=>l.addEventListener("click",()=>{t.useItem(l.dataset.use),this.renderPanel()}))}else if(i==="map")n.innerHTML='<canvas id="bigmap" width="720" height="720"></canvas><p style="text-align:center;color:var(--mute);margin:10px 0 0">Losange dor\xE9 : objectif en cours \xB7 fl\xE8che : vous</p>',this.drawBigMap(yn("bigmap"),t);else if(i==="options"){let r=t.settings;n.innerHTML=`
        <div class="opt"><label for="oQ">Qualit\xE9 graphique</label><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="oQ"><option value="0">Basse</option><option value="1">Moyenne</option><option value="2">Haute</option></select><button class="btn small" id="oQa">Appliquer</button></div></div>
        <div class="opt"><label for="oS">Sensibilit\xE9 de la cam\xE9ra</label><input type="range" id="oS" min="0.3" max="2.2" step="0.05"></div>
        <div class="opt"><label for="oI">Inverser l\u2019axe vertical</label><select id="oI"><option value="0">Non</option><option value="1">Oui</option></select></div>
        <div class="opt"><label for="oV">Volume g\xE9n\xE9ral</label><input type="range" id="oV" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oM">Musique</label><input type="range" id="oM" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oX">Effets sonores</label><input type="range" id="oX" min="0" max="1" step="0.05"></div>
        <div class="opt"><label>\xC9cran</label><button class="btn small" id="oF">${Ks("full")}Plein \xE9cran</button></div>
        <h3 style="margin-top:16px">Commandes</h3>
        <div class="keys">
          <kbd>ZQSD / WASD</kbd><span>Se d\xE9placer (fl\xE8ches aussi)</span><kbd>Souris</kbd><span>Regarder (cliquez dans le jeu pour capturer la souris, glissez sinon)</span>
          <kbd>Clic gauche / F</kbd><span>Trait d\u2019Astre (vise l\u2019ennemi le plus proche)</span><kbd>Clic droit / G</kbd><span>Feu Astral (une fois appris)</span>
          <kbd>E</kbd><span>Parler, ramasser, ouvrir</span><kbd>Espace</kbd><span>Sauter</span><kbd>Maj</kbd><span>Courir</span><kbd>R</kbd><span>Boire une potion</span>
          <kbd>J / M / I</kbd><span>Journal, carte, sac</span><kbd>\xC9chap</kbd><span>Menu</span><kbd>Manette</kbd><span>Sticks, A saut, X sort, Y feu, B parler</span>
          <kbd>Tactile</kbd><span>Pouce gauche pour marcher, glisser \xE0 droite pour regarder, pincer pour zoomer</span>
        </div>
        <div class="opt" style="border:0;margin-top:12px"><label>Partie</label><button class="btn small" id="oR">Recommencer depuis le d\xE9but</button></div>
        <p style="color:var(--mute);font-size:14px">La partie est sauvegard\xE9e automatiquement dans ce navigateur.</p>`,yn("oQ").value=String(r.quality),yn("oS").value=r.sens,yn("oI").value=r.invertY?"1":"0",yn("oV").value=r.vol.master,yn("oM").value=r.vol.music,yn("oX").value=r.vol.sfx,yn("oQa").addEventListener("click",()=>t.setQuality(Number(yn("oQ").value))),yn("oS").addEventListener("input",o=>t.setSetting("sens",Number(o.target.value))),yn("oI").addEventListener("change",o=>t.setSetting("invertY",o.target.value==="1"));for(let[o,l]of[["oV","master"],["oM","music"],["oX","sfx"]])yn(o).addEventListener("input",c=>t.setVolume(l,Number(c.target.value)));yn("oF").addEventListener("click",()=>t.fullscreen());let a=!1;yn("oR").addEventListener("click",o=>{if(!a){a=!0,o.target.textContent="Confirmer : tout effacer ?";return}t.resetGame()})}else i==="shop"&&(n.innerHTML=`<p style="margin-top:0">Votre bourse : ${Ks("coin","color:var(--gold)")} <b style="color:var(--gold)">${e.gold}</b> pi\xE8ces</p><div class="grid">${uh.map(r=>{let a=r.id==="staff"?e.staffLvl:r.id==="charm"?e.charmLvl:0,o=r.max&&a>=r.max,l=r.price*(r.max?a+1:1);return`<div class="it"><div class="ico" style="color:${{potion:"#ff8fa0",ether:"#7aa8ff",staff:"#bfe3ff",charm:"#ff8fa0"}[r.id]}">${Ks({potion:"flask",ether:"drop",staff:"bolt",charm:"heart"}[r.id])}</div><div><b>${Fi(r.name)}</b><small>${Fi(r.desc)}${r.max?` Niveau ${a}/${r.max}.`:""}</small></div>${o?'<small class="act">Maximum</small>':`<button class="btn small act" data-buy="${r.id}" ${e.gold<l?'disabled style="opacity:.45"':""}>${l} or</button>`}</div>`}).join("")}</div>`,n.querySelectorAll("[data-buy]").forEach(r=>r.addEventListener("click",()=>{t.buy(r.dataset.buy),this.renderPanel()})))}minimap(t){let e=this.mctx,n=e.canvas.width,i=n/2,r=t.mapImg;if(!r)return;let a=t.player.pos,o=t.cam.yaw,l=n/150,c=r.width/520;e.save(),e.clearRect(0,0,n,n),e.beginPath(),e.arc(i,i,i-1,0,Math.PI*2),e.clip(),e.fillStyle="#0a0c22",e.fillRect(0,0,n,n),e.translate(i,i),e.rotate(o),e.drawImage(r,-(a.x+260)*c*(l/c),-(a.z+260)*c*(l/c),r.width*(l/c),r.height*(l/c));for(let d of t.mapMarkers()){let u=(d.x-a.x)*l,f=(d.z-a.z)*l,p=Math.hypot(u,f),x=i-10,m=u,g=f;if(p>x){if(!d.edge)continue;m=u/p*x,g=f/p*x}e.save(),e.translate(m,g),e.rotate(-o),d.type==="quest"?(e.fillStyle="#f6c770",e.strokeStyle="#2a1606",e.lineWidth=2,e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.stroke()):(e.fillStyle=d.color,e.beginPath(),e.arc(0,0,d.r||4,0,Math.PI*2),e.fill()),e.restore()}e.restore();let h=t.player.yaw;e.save(),e.translate(i,i),e.rotate(o-h+Math.PI),e.fillStyle="#ffffff",e.strokeStyle="#10122e",e.lineWidth=2,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore(),e.fillStyle="#ff8a8a",e.font="700 22px Cinzel, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("N",i+Math.sin(o)*(i-16),i-Math.cos(o)*(i-16)),e.strokeStyle="rgba(180,195,255,.5)",e.lineWidth=3,e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.stroke()}drawBigMap(t,e){let n=t.getContext("2d"),i=t.width,r=e.mapImg;n.drawImage(r,0,0,i,i);let a=h=>(h+260)/520*i,o=h=>(h+260)/520*i;n.font="700 17px Cinzel, serif",n.textAlign="center";for(let[h,d,u]of[["Brumeval",0,-10],["Citadelle d\u2019Astrelune",0,-205],["Pointe-aux-Lunes",168,-62],["Gorge des Lueurs",-90,60],["Bois-Lumi\xE8re",60,140],["Clairi\xE8re",32,190],["Ruines de Vieille-Garde",-112,205],["Hameau-de-Pierre",-68,-78],["Cercle des Veilleurs",-128,36]])n.fillStyle="rgba(0,0,0,.65)",n.fillText(h,a(d)+1,o(u)+1),n.fillStyle="#f2eeff",n.fillText(h,a(d),o(u));for(let h of e.mapMarkers(!0)){let d=a(h.x),u=o(h.z);h.type==="quest"?(n.fillStyle="#f6c770",n.strokeStyle="#2a1606",n.lineWidth=2,n.beginPath(),n.moveTo(d,u-11),n.lineTo(d+8,u),n.lineTo(d,u+11),n.lineTo(d-8,u),n.closePath(),n.fill(),n.stroke()):(n.fillStyle=h.color,n.beginPath(),n.arc(d,u,(h.r||4)*.9,0,Math.PI*2),n.fill())}let l=e.player.pos,c=e.player.yaw;n.save(),n.translate(a(l.x),o(l.z)),n.rotate(Math.PI-c),n.fillStyle="#fff",n.strokeStyle="#10122e",n.lineWidth=2,n.beginPath(),n.moveTo(0,-12),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.closePath(),n.fill(),n.stroke(),n.restore()}fade(t){return this.el.fade.classList.toggle("on",t),new Promise(e=>setTimeout(e,650))}death(t,e){this.el.death.classList.toggle("hide",!t),e&&(this.el.deathTxt.textContent=e)}ending(t){this.el.ending.classList.toggle("hide",!t)}};var fh="ombrelune-settings-v1",Mo="ombrelune-save-v1",is={get(s){try{let t=localStorage.getItem(s);return t?JSON.parse(t):null}catch{return null}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}},del(s){try{localStorage.removeItem(s)}catch{}}},be=(s=0,t=0,e=0)=>new N(s,t,e),we=be(),Oi=be(),ws=be(),v0={village:"Le village aux mille lanternes",castle:"Sous le vortex d\u2019\xE9toiles",lighthouse:"Le phare au bord du monde",gorge:"La rivi\xE8re qui brille",grove:"Champignons et sortil\xE8ges",ruins:"L\xE0 o\xF9 r\xF4dent les Ombres",hamlet:"\xC0 l\u2019ombre du Colosse",forest:"La for\xEAt qui luit",circle:"Les pierres se souviennent",west:"Le vent des braises",hills:"Collines et brumes"};function ph(){return{v:1,pos:[Li.x,4,Li.z],yaw:Math.PI,camYaw:0,hp:100,mp:60,maxHp:100,maxMp:60,lvl:1,xp:0,gold:15,shards:0,potions:2,ethers:1,staffLvl:0,charmLvl:0,amulet:!1,elixir:!1,crown:!1,spells:{astral:!1},quests:{},flags:{},picked:{},seen:{},time:0,boss:"dormant"}}var mh=class{constructor(){this.touch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.settings=Object.assign({quality:this.touch?1:2,sens:1,invertY:!1,vol:{master:.8,music:.55,sfx:.8}},is.get(fh)||{}),this.mode="loading",this.timers=[],this.ui=new dh,this.audio=new ch,this.audio.vol={...this.settings.vol}}async boot(){let t=document.getElementById("c");this.engine=new Qc(t,this.settings.quality);let e=this.engine;this.ui.loading(.02,"Ouverture du grimoire\u2026");let n=await e.load((a,o)=>this.ui.loading(a*.9,o));this.world=n,this.A=n.anchors,this.ui.loading(.92,"Les habitants se r\xE9veillent\u2026"),await new Promise(a=>setTimeout(a,0)),p0(e.T),this.scene=e.scene,this.camera=e.camera,this.mapImg=Lp(512),this.input=new oh(t),this.input.sens=this.settings.sens,this.input.invertY=this.settings.invertY,this.buildPlayer(),this.buildNPCs(),this.buildItems(),this.buildEnemies(),this.buildBoss(),this.buildFX(),this.ui.loading(.97,"Compilation des sortil\xE8ges\u2026");try{await e.renderer.compileAsync(this.scene,this.camera)}catch{}this.ui.loading(1,"Pr\xEAt");let i=is.get(Mo);this.hasSave=!!(i&&i.v===1),this.S=this.hasSave?Object.assign(ph(),i):ph(),this.applyState(),this.player.char.root.visible=!1,this.bindUI(),window.addEventListener("resize",()=>e.resize()),addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.ui.hideLoading(),this.mode="title",this.ui.showTitle(this.hasSave,this.touch),this.titleT=0,this.shot=0,this.last=performance.now();let r=a=>{let o=Math.min(.05,Math.max(.001,(a-this.last)/1e3));if(this.last=a,!this.paused)try{this.frame(o)}catch(l){console.error(l)}requestAnimationFrame(r)};requestAnimationFrame(r),this.W=Pe,window.__omb=this}bindUI(){let t=this.ui.el,e=i=>{this.audio.init(),this.audio.setVolumes(this.settings.vol),this.audio.play("ui"),i&&(this.S=ph(),this.applyState(),is.del(Mo)),this.startPlay(i)};t.bNew.addEventListener("click",()=>e(!0)),t.bCont.addEventListener("click",()=>e(!1)),t.bOptT.addEventListener("click",()=>{this.audio.init(),this.openPanel("options")}),t.bFullT.addEventListener("click",()=>this.fullscreen());let n=document.documentElement;!n.requestFullscreen&&!n.webkitRequestFullscreen&&t.bFullT.classList.add("hide"),t.bMenu.addEventListener("click",()=>this.openPanel("journal")),t.bJour.addEventListener("click",()=>this.openPanel("journal")),t.bMap.addEventListener("click",()=>this.openPanel("map")),t.bRevive.addEventListener("click",()=>this.revive()),t.bEnd.addEventListener("click",()=>{this.ui.ending(!1),this.mode="play",this.audio.setMood("calm")}),this.engine.canvas.addEventListener("click",()=>{this.audio.init(),this.mode==="play"&&!this.touch&&this.input.requestLock()})}async startPlay(t){await this.ui.fade(!0),this.ui.hideTitle(),this.applyState(),this.player.char.root.visible=!0,this.mode="play",this.ui.hud(!0,this.touch),this.ui.stats(this.S),this.engine.post.grade.uFade.value=0,this.ui.fade(!1),t&&(setTimeout(()=>this.ui.banner("Brumeval",v0.village),700),setTimeout(()=>this.ui.toast("Une \xE9trange nuit tombe sur le royaume\u2026 <b>Trouvez Lucien le Barde</b> pr\xE8s de la place du march\xE9.",7),2600),this.S.seen.village=!0),this.region=null,this.save()}snapshot(){let t=this.player,e=this.S;return t&&!t.onTop?e.pos=[t.pos.x,t.pos.y,t.pos.z]:t&&t.onTop&&(e.pos=[this.A.lhDoor.x,this.A.lhDoor.y+.2,this.A.lhDoor.z]),t&&(e.yaw=t.yaw,e.camYaw=this.cam.yaw),JSON.parse(JSON.stringify(e))}save(){this.S&&(this.mode==="play"||this.mode==="dialog"||this.mode==="panel")&&!this.bossActive&&is.set(Mo,this.snapshot())}recalc(){let t=this.S;t.maxHp=100+15*(t.lvl-1)+25*t.charmLvl+(t.elixir?20:0)+(t.crown?40:0),t.maxMp=60+8*(t.lvl-1),t.hp=Math.min(t.hp,t.maxHp),t.mp=Math.min(t.mp,t.maxMp)}applyState(){let t=this.S,e=this.player;this.recalc(),e.pos.set(t.pos[0],t.pos[1],t.pos[2]),e.pos.y=Math.max(e.pos.y,this.groundAt(e.pos.x,e.pos.z,e.pos.y+2)),e.vel.set(0,0,0),e.yaw=t.yaw,e.onTop=!1,e.safe.copy(e.pos),this.cam.yaw=t.camYaw??bs(t.yaw+Math.PI),this.cam.pitch=.3,this.cam.dist=6,this.refreshWorld(),this.lightLighthouse(!!t.flags.lighthouse,!0),this.openGate(!!(t.quests.shards&&t.quests.shards.done),!0),this.calmSky=t.boss==="dead",this.engine.sky.uniforms.uCalm.value=this.calmSky?1:0,this.resetBoss(t.boss==="dead"),this.player.char.root.position.copy(e.pos),this.ui.stats(t)}buildPlayer(){let t=ah("player");this.scene.add(t.root);let e=en(0,0,0,8046847,2.6,8,0,6);e.dynamic=!0;let n=new kt(new wi(.09),new He({color:new It(4,1.6,.3)}));n.position.set(.18,0,.1),t.hips.o.add(n),n.visible=!1,this.player={char:t,pos:be(),vel:be(),yaw:Math.PI,grounded:!0,onTop:!1,safe:be(),inv:0,stepT:0,cd:0,cd2:0,hurtT:0,lastHit:99,staffLight:e,ember:n,speed:0,inWater:!1},this.cam={yaw:0,pitch:.3,dist:6,cur:6,shake:0,pos:be(),look:be(),idle:0}}waterLevel(t,e){return t>ve.w0-4&&t<ve.e0+4&&Math.abs(e-Oe(t))<9?Nn(t):t>Vn(e)-30?0:null}groundAt(t,e,n=1e9){let i=We(t,e),r=Vc(t,e,n);r&&r.y>i&&(i=r.y);let a=this.waterLevel(t,e);return a!==null&&i<a-1&&(i=a-1),i}updatePlayer(t,e){let n=this.player,i=this.S,r=n.char,a=this.mode==="play"&&!this.cutscene,o=a?e.mx:0,l=a?e.my:0,c=this.cam.yaw,h=-Math.sin(c),d=-Math.cos(c),u=Math.cos(c),f=-Math.sin(c),p=h*-l+u*o,x=d*-l+f*o,m=Math.min(1,Math.hypot(p,x)),g=e.run&&m>.3,v=m>.06?(g?7.6:4.4)*Math.max(.35,m):0;n.inWater&&(v*=.55),n.onTop&&(v=Math.min(v,2.6));let M=0,_=0;if(m>.06){let H=Math.hypot(p,x);M=p/H*v,_=x/H*v,n.yaw=fo(n.yaw,Math.atan2(p,x),12,t)}let E=n.grounded?12:2.5;n.vel.x=Ve(n.vel.x,M,E,t),n.vel.z=Ve(n.vel.z,_,E,t);let T=n.pos.x,y=n.pos.z,S=T+n.vel.x*t,L=y+n.vel.z*t;if(!n.onTop){let H=this.groundAt(T,y,n.pos.y+1),X=(G,J)=>{let V=this.groundAt(G,J,n.pos.y+1),Z=Math.hypot(G-T,J-y)+1e-4;return V-H>Math.max(.5,Z*1.25)&&V>n.pos.y+.45};X(S,L)&&(X(S,y)?X(T,L)?(S=T,L=y):S=T:L=y)}n.pos.x=S,n.pos.z=L,n.onTop||xo(n.pos,.38,n.pos.y+.6),n.pos.x=ye(n.pos.x,-247,247),n.pos.z=ye(n.pos.z,-247,247);let I=Vn(n.pos.z)+6;if(n.pos.x>I&&(n.pos.x=I),n.onTop){let H=this.A.lhTop,X=Math.hypot(n.pos.x-H.x,n.pos.z-H.z)||.001,G=ye(X,2.75,3.25);n.pos.x=H.x+(n.pos.x-H.x)/X*G,n.pos.z=H.z+(n.pos.z-H.z)/X*G}a&&e.actions.has("jump")&&n.grounded&&!n.onTop&&(n.vel.y=n.inWater?5:8.4,n.grounded=!1,this.audio.play("jump")),n.vel.y-=24*t,n.pos.y+=n.vel.y*t;let D=n.onTop?this.A.lhTop.y-1.8:this.groundAt(n.pos.x,n.pos.z,n.pos.y+.3);n.pos.y<=D?(!n.grounded&&n.vel.y<-14&&(this.audio.play("land"),this.cam.shake=Math.max(this.cam.shake,.25)),n.pos.y=D,n.vel.y=0,n.grounded=!0):n.grounded&&n.vel.y<=0&&n.pos.y-D<.55?(n.pos.y=D,n.vel.y=0):n.grounded=!1;let O=We(n.pos.x,n.pos.z),W=this.waterLevel(n.pos.x,n.pos.z);if(n.inWater=!n.onTop&&W!==null&&O<W-.25&&n.pos.y<W,n.grounded&&!n.inWater&&!n.onTop){let H=We(n.pos.x+.5,n.pos.z)-We(n.pos.x-.5,n.pos.z);Math.abs(H)<.6&&n.safe.copy(n.pos)}n.pos.y<-12&&this.fallen();let U=Math.hypot(n.vel.x,n.vel.z);if(n.speed=U,r.root.position.copy(n.pos),n.inWater&&(r.root.position.y=Math.max(n.pos.y,(W??0)-.85)),r.root.rotation.y=n.yaw,r.update(t,U/4.4,n.grounded),n.grounded&&U>1&&(n.stepT-=t*U/4.4,n.stepT<=0)){n.stepT=g?.3:.38;let H=!!Vc(n.pos.x,n.pos.z,n.pos.y)||Vr(n.pos.x,n.pos.z)>.4;this.audio.play("step",{stone:H,vol:.7}),n.inWater&&this.engine.smoke.burst(n.pos.x,(W??0)+.1,n.pos.z,4,1.2,.6,.5,.5,.7,1,{up:1.5,alpha:.7,grav:3})}r.staffTip.getWorldPosition(we),Object.assign(n.staffLight,{x:we.x,y:we.y,z:we.z}),n.ember.visible=!!(i.flags.ember&&!(i.quests.main3&&i.quests.main3.done)),n.lastHit+=t,i.mp=Math.min(i.maxMp,i.mp+t*5),n.lastHit>6&&(i.hp=Math.min(i.maxHp,i.hp+t*(this.bossActive?1:2.5))),n.cd-=t,n.cd2-=t,n.inv-=t}async fallen(){if(this._falling)return;this._falling=!0;let t=this.player;this.damagePlayer(15,!0),await this.ui.fade(!0),t.pos.copy(t.safe),t.vel.set(0,0,0),this.S.hp>0&&this.ui.toast("Vous avez chut\xE9\u2026 et \xEAtes revenu sur la terre ferme."),this.ui.fade(!1),this._falling=!1}updateCamera(t,e){let n=this.cam,i=this.player,r=this.camera;if(this.mode==="play"||this.mode==="dialog"){n.yaw-=e.look.dx*.0042,n.pitch=ye(n.pitch+e.look.dy*.0032,-.35,1.25),n.dist=ye(n.dist+e.zoom*.6,2.6,11);let f=Math.hypot(i.vel.x,i.vel.z)>1.5;e.look.dx||e.look.dy?n.idle=0:n.idle+=t,f&&n.idle>1.6&&this.touch&&(n.yaw=fo(n.yaw,i.yaw+Math.PI,.8,t))}if(this.bossActive&&this.mode==="play"&&n.idle>1.2){let f=this.colossus.root.position;n.yaw=fo(n.yaw,Math.atan2(i.pos.x-f.x,i.pos.z-f.z),1.3,t),n.pitch=Ve(n.pitch,.05,1.3,t)}if(this.dialogCam){let f=this.dialogCam;n.yaw=fo(n.yaw,f.yaw,3,t),n.pitch=Ve(n.pitch,.12,3,t),n.dist=Ve(n.dist,3.6,3,t)}let a=we.set(i.pos.x,(i.inWater?Math.max(i.pos.y,(this.waterLevel(i.pos.x,i.pos.z)??0)-.85):i.pos.y)+1.55+(this.bossActive?.6:0),i.pos.z);n.look.lerp(a,1-Math.exp(-14*t)),n.look.distanceTo(a)>6&&n.look.copy(a);let o=Math.cos(n.pitch),l=Math.sin(n.pitch),c=Oi.set(Math.sin(n.yaw)*o,l,Math.cos(n.yaw)*o),h=this.bossActive?Math.max(n.dist,8.5):n.dist;if(!i.onTop){let f=n.look.x+c.x*h,p=n.look.z+c.z*h,x=r0(n.look.x,n.look.z,f,p,n.look.y+c.y*h*.5);x<1&&(h=Math.max(1.2,h*x-.35));for(let m=1;m<=6;m++){let g=m/6,v=n.look.x+c.x*h*g,M=n.look.z+c.z*h*g,_=n.look.y+c.y*h*g;if(We(v,M)>_-.3){h=Math.max(1.2,h*(g-.17));break}}}n.cur=h<n.cur?Ve(n.cur,h,20,t):Ve(n.cur,h,3,t),i.char.root.visible=this.mode!=="title"&&n.cur>1.5,r.position.copy(n.look).addScaledVector(c,n.cur);let d=We(r.position.x,r.position.z)+.35;r.position.y<d&&!i.onTop&&(r.position.y=d),r.lookAt(n.look);let u=this.colossus;if(u&&(this.bossActive||u.state==="rising")&&!this.dialogCam){let f=u.head.getWorldPosition(ws);r.getWorldDirection(Oi);let p=f.x-r.position.x,x=f.z-r.position.z,m=Math.hypot(Oi.x,Oi.z)*Math.hypot(p,x)||1;n.bossW=Ve(n.bossW||0,.15*ye((Oi.x*p+Oi.z*x)/m,0,1),3,t)}else n.bossW=Ve(n.bossW||0,0,3,t);if(n.bossW>.01&&r.lookAt(we.copy(n.look).lerp(u.head.getWorldPosition(ws),n.bossW)),n.shake>0){n.shake=Math.max(0,n.shake-t*1.6);let f=n.shake*n.shake*.35;r.position.x+=(Math.random()-.5)*f,r.position.y+=(Math.random()-.5)*f,r.position.z+=(Math.random()-.5)*f}}updateTitleCam(t){let e=[[[0,6.2,46],[0,6.6,31],[0,12,-64]],[[0,16.2,-101],[0,16.8,-113],[0,26,-190]],[[47,0,68.5],[41,0,69.5],[6,2,76]],[[19,0,151],[24,0,156],[30,2,166]],[[178,0,25],[172,0,15],[168,26,-40]],[[-54,0,-82],[-61,0,-89],[-100,12,-146]]],n=8;this.titleT+=t,this.titleT>n&&(this.titleT-=n,this.shot=(this.shot+1)%e.length);let[i,r,a]=e[this.shot],o=this.titleT/n,l=o*o*(3-2*o),c=fe(i[0],r[0],l),h=fe(i[2],r[2],l),d=i[1]>0?i[1]:this.groundAt(i[0],i[2])+1.8,u=r[1]>0?r[1]:this.groundAt(r[0],r[2])+1.8,f=this.camera;f.position.set(c,Math.max(fe(d,u,l),this.groundAt(c,h)+1.2),h),f.lookAt(a[0],a[1],a[2]);let p=Math.min(1,Math.min(this.titleT,n-this.titleT)/.8);this.engine.post.grade.uFade.value=1-p,this.player.pos.copy(f.position)}buildNPCs(){let t=this.A,e=[["lucien",t.lucien,-Math.PI/2,"lute"],["berthe",t.berthe,Math.PI/2,"feed"],["gaspard",t.gaspard,Math.PI/2,"hammer"],["margot",t.margot,0,"cane"],["zephyrin",t.zephyrin,0,"stir"],["ysolde",t.ysolde,-Math.PI/2,"lantern"],["aldric",t.aldric,Math.PI/4,"guard"],["tobias",t.tobias,0,"fish"],["sentinel",t.sentinel,0,"guard"]];this.npcs=[];for(let[i,r,a,o]of e){let l=ah(i);i==="tobias"&&(l.pose="sit");let c=a;i==="zephyrin"&&(c=Math.atan2(t.cauldron.x-r.x,t.cauldron.z-r.z)),i==="gaspard"&&(c=Math.atan2(t.anvil.x-r.x,t.anvil.z-r.z)),l.root.position.copy(r),i==="tobias"&&(l.root.position.y=this.groundAt(r.x,r.z)+.02),l.root.rotation.y=c,l.setAction(o),this.scene.add(l.root);let h={id:i,c:l,home:r.clone(),yaw0:c,act:o,pos:l.root.position,talking:!1};if(this.npcs.push(h),i==="ysolde"){let d=en(0,0,0,16756832,3.5,8,.15,2);d.dynamic=!0,h.light=d}}[[[-2,30],[-2,-40],[2,-40],[2,30]],[[-50,-4],[50,-4]],[[12,-10],[26,-10],[26,-22],[12,-22]],[[-8,-60],[8,-60],[0,-72]]].forEach((i,r)=>{let a=ah("villager",r+1);this.scene.add(a.root);let o=i[0];a.root.position.set(o[0],4,o[1]),this.npcs.push({id:"villager",c:a,path:i,wp:1,pos:a.root.position,home:a.root.position.clone(),yaw0:0,act:"idle",wait:0,talking:!1})})}updateNPCs(t){let e=this.player;for(let n of this.npcs){let i=n.c,r=n.pos.distanceTo(e.pos);if(i.root.visible=r<110,r>110)continue;let a=0;if(n.path&&!n.talking){if(n.wait>0)n.wait-=t;else if(r>2.2){let[o,l]=n.path[n.wp],c=o-n.pos.x,h=l-n.pos.z,d=Math.hypot(c,h);d<.6?(n.wp=(n.wp+1)%n.path.length,n.wait=1+Math.random()*3):(n.pos.x+=c/d*1.3*t,n.pos.z+=h/d*1.3*t,Ui(i.root,Math.atan2(c,h),t,5),a=.32),n.pos.y=this.groundAt(n.pos.x,n.pos.z)}}if(n.talking)Ui(i.root,Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z),t,6),i.lookTarget=0;else if(!n.path)if(Ui(i.root,n.yaw0,t,2),r<7){let o=bs(Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-i.root.rotation.y);i.lookTarget=ye(o,-1.1,1.1)}else i.lookTarget=0;i.update(t,a,!0),n.light&&(i.elbowL.o.getWorldPosition(we),Object.assign(n.light,{x:we.x,y:we.y-.45,z:we.z}))}}talk(t){if(this.ui.inDialog)return;this.mode="dialog",this.input.releaseLock(),t.talking=!0,t.c.setAction(t.id==="lucien"?"lute":"talk");let e=this.player;e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),this.dialogCam={yaw:bs(e.yaw+Math.PI+.55)};let n=x0(t.id,this.S,this);this.ui.dialog(od[t.id]||"Villageois",n,{onAct:i=>this.dialogAct(i,t),onBlip:()=>this.audio.play("talk"),onEnd:()=>{t.talking=!1,t.c.setAction(t.act),this.dialogCam=null,this.mode==="dialog"&&(this.mode="play"),this.pendingShop&&(this.pendingShop=!1,this.openPanel("shop")),this.save()}})}dialogAct(t,e){let n=this.S,i=n.quests,r=o=>{i[o]||(i[o]={step:0,done:!1},this.ui.toast(`Nouvelle qu\xEAte : <b>${Ts[o].title}</b>`,5),this.audio.play("quest"))},a=o=>{i[o]&&!i[o].done&&(i[o].done=!0,this.ui.banner("Qu\xEAte accomplie",Ts[o].title),this.audio.play("quest"))};switch(t){case"startMain1":r("main1");break;case"startMain2":i.main1||(i.main1={step:0,done:!1}),a("main1"),r("main2"),this.updateMain2();break;case"brew":this.brewFX();break;case"finishMain2":a("main2"),n.spells.astral=!0,this.gainXP(60),this.ui.toast("Sort appris : <b>Feu Astral</b> (clic droit, G ou bouton flamme)",7),r("main3");break;case"main3Step1":i.main3&&i.main3.step===0&&(i.main3.step=1,this.audio.play("quest"));break;case"main4Step1":i.main4&&i.main4.step===0&&(i.main4.step=1,this.audio.play("quest"),this.ui.toast("Entrez dans l\u2019ar\xE8ne au pied de la colline du Colosse.",6));break;case"startHens":r("hens");break;case"finishHens":a("hens"),this.addGold(40),n.potions+=2,this.gainXP(40),this.ui.toast("+2 <b>Potions de soin</b>");break;case"startCat":r("cat");break;case"finishCat":a("cat"),n.elixir=!0,this.recalc(),n.hp=n.maxHp,this.gainXP(40),this.ui.toast("<b>\xC9lixir de Vitalit\xE9</b> : vie maximum +20");break;case"startShades":r("shades"),n.flags.shadeKills=0;break;case"finishShades":a("shades"),n.amulet=!0,this.gainXP(60),this.addGold(30),this.ui.toast("<b>Amulette d\u2019Astrelune</b> : sorts +20 %");break;case"startShards":r("shards"),n.shards>=10&&(i.shards.step=1);break;case"finishShards":a("shards"),this.openGate(!0,!1),this.gainXP(80);break;case"askTobias":n.flags.askedTobias=!0,i.main2&&i.main2.step===0&&(n.flags.mushrooms||0)>=3&&(i.main2.step=1);break;case"shop":this.pendingShop=!0;break;default:break}this.refreshWorld(),this.ui.stats(n)}refreshWorld(){for(let t of this.items)t.refresh();for(let t of this.hens)t.refresh();this.cat.refresh()}updateMain2(){let t=this.S,e=t.quests.main2;if(!e||e.done)return;let n=t.flags.mushrooms||0;e.step=n>=3&&t.flags.scale?2:n>=3?1:0}buildItems(){let t=this.A,e=this.engine.M,n=this.engine.T;this.items=[];let i=c=>new bi({map:n.glow,color:c,blending:$e,depthWrite:!1,transparent:!0}),r=c=>(this.items.push(c),c),a=Yc();for(let[c,h,d]of[["mushBlue",4885759,"mush_blue"],["mushPink",16732080,"mush_pink"],["mushGreen",4063130,"mush_green"]]){let u=new re;u.add(new kt(a.stem,e.mushStem),new kt(a.cap,e[d]));let f=new oi(i(h));f.scale.setScalar(3.2),f.position.y=1.2,u.add(f),u.scale.setScalar(1.6);let p=t[c];u.position.copy(p),this.scene.add(u);let x=en(p.x,p.y+1.5,p.z,h,4,9,.2,2.5);r({id:c,obj:u,pos:p,r:2.4,light:x,label:"Cueillir le champignon luminescent",visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.picked[c],use:()=>{this.S.picked[c]=!0,this.S.flags.mushrooms=(this.S.flags.mushrooms||0)+1,this.pickupFX(p,h),this.ui.toast(`Champignon cueilli (${this.S.flags.mushrooms}/3)`),this.updateMain2()}})}{let c=new re,h=new kt(new Cn(.32,20),new Qe({color:2109520,emissive:11066623,emissiveIntensity:2.6,metalness:1,roughness:.15,side:Ye}));h.rotation.x=-1.2,c.add(h);let d=new oi(i(10475775));d.scale.setScalar(2.2),c.add(d);let u=t.scale.clone();u.y=Math.max(u.y,Nn(u.x)-.25)+.25,c.position.copy(u),this.scene.add(c);let f=en(u.x,u.y+.6,u.z,10475775,3,7,.1,2);r({id:"scale",obj:c,pos:u,r:2.4,light:f,label:"Ramasser l\u2019\xC9caille de Lune",spin:h,visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.flags.scale,use:()=>{this.S.flags.scale=!0,this.pickupFX(u,10475775),this.ui.toast("<b>\xC9caille de Lune</b> trouv\xE9e !"),this.updateMain2()}})}{let c=new re,h=new kt(new wi(.28),new He({color:new It(4,1.4,.25)}));h.scale.y=1.5,c.add(h);let d=new oi(i(16747066));d.scale.setScalar(2.6),c.add(d);let u=t.altar.clone();u.y+=.1,c.position.copy(u),this.scene.add(c),r({id:"ember",obj:c,pos:u,r:2.8,label:"Prendre la Braise \xC9ternelle",spin:h,visible:()=>!this.S.flags.ember,use:()=>{let f=this.S.quests.main3;if(!f||f.step<1)return this.ui.toast("Une braise qui ne s\u2019\xE9teint jamais\u2026 Mieux vaut ne pas y toucher sans raison."),!1;this.S.flags.ember=!0,f.step=2,this.pickupFX(u,16747066),this.audio.play("quest"),this.ui.toast("<b>Braise \xC9ternelle</b> obtenue ! Portez-la au sommet du phare.",6),this.S.flags.guardian||this.spawnGuardian()}})}t.shards.forEach((c,h)=>{let d=new re,u=new kt(new wi(.32),new He({color:new It(1.6,2.4,4.2)}));u.scale.y=1.4,d.add(u);let f=new oi(i(10474239));f.scale.setScalar(2.4),d.add(f);let p=c.clone();p.y+=1.1,d.position.copy(p),this.scene.add(d),r({id:"shard"+h,obj:d,pos:p,r:1.7,auto:!0,spin:u,shard:!0,visible:()=>!this.S.picked["shard"+h],use:()=>{this.S.picked["shard"+h]=!0,this.S.shards++,this.pickupFX(p,10474239),this.audio.play("crystal"),this.ui.toast(`\xC9clat d\u2019\xC9toile (${this.S.shards}/10)`);let x=this.S.quests.shards;x&&!x.done&&this.S.shards>=10&&(x.step=1,this.ui.toast("Les 10 \xE9clats sont r\xE9unis ! Retournez voir la Sentinelle.",6))}})}),[[t.cave.x-2,t.cave.z,45,1,0],[-131,4,35,0,1],[-118,186,50,1,1],[188,36,30,1,0],[-31,-99,35,0,1],[ve.w0+8,Oe(ve.w0+8)-8,40,1,0],[55,200,30,1,0],[0,-163,120,2,2]].forEach(([c,h,d,u,f],p)=>{let x=p===7?14:this.groundAt(c,h),m=new re,g=new kt(new Ce(1,.55,.66).translate(0,.275,0),e.wood),v=new re;v.position.set(0,.55,-.33),v.add(new kt(new Ce(1.02,.24,.68).translate(0,.12,.34),e.wood));for(let E of[-.36,.36])g.add(new kt(new Ce(.08,.57,.68).translate(E,.275,0),e.gold)),v.add(new kt(new Ce(.08,.26,.7).translate(E,.12,.34),e.gold));m.add(g,v);let M=be(c,x,h);m.position.copy(M),m.rotation.y=Math.atan2(-c,-h)+(p===7?Math.PI:0),p===7&&(m.rotation.y=0),this.scene.add(m),ze(c,h,.55,{ymax:x+.9});let _=p===7;r({id:"chest"+p,obj:m,pos:M,r:2.2,lid:v,label:_?"Ouvrir le coffre royal":"Ouvrir le coffre",chest:!0,visible:()=>_?!!(this.S.quests.shards&&this.S.quests.shards.done):!0,opened:()=>!!this.S.picked["chest"+p],use:()=>{this.S.picked["chest"+p]=!0,this.audio.play("open"),this.addGold(d),this.S.potions+=u,this.S.ethers+=f,this.engine.sparks.burst(c,x+.8,h,30,4,1.2,.25,1,.8,.3,{up:3,grav:6});let E=`Coffre : <b>${d} pi\xE8ces d\u2019or</b>`;u&&(E+=` + ${u} potion${u>1?"s":""}`),f&&(E+=` + ${f} \xE9ther${f>1?"s":""}`),_&&(this.S.crown=!0,this.recalc(),this.S.hp=this.S.maxHp,E+=" + <b>Couronne d\u2019Astrelune</b> !",this.ui.banner("Couronne d\u2019Astrelune","Vie +40 \xB7 sorts +25 %")),this.ui.toast(E,5)}})}),r({id:"lhDoor",pos:t.lhDoor,r:2.6,label:"Monter au sommet du phare",visible:()=>!0,keep:!0,use:()=>(this.climbLighthouse(!0),!1)}),r({id:"lhLamp",pos:t.lhTop,r:4.2,keep:!0,top:!0,label:()=>this.S.flags.ember&&!this.S.flags.lighthouse?"Rallumer la Flamme du Phare":"Redescendre l\u2019escalier",visible:()=>this.player.onTop,use:()=>(this.S.flags.ember&&!this.S.flags.lighthouse?this.relightLighthouse():this.climbLighthouse(!1),!1)});for(let c of this.items)c.refresh=()=>{let h=c.visible();c.obj&&(c.obj.visible=h&&!(!c.chest&&this.S.picked[c.id]&&!c.keep)),c.light&&(c.light.on=c.obj?c.obj.visible:!1),c.chest&&c.lid&&(c.lid.rotation.x=c.opened()?-1.9:0)};this.hens=[],[[17,-13],[-1.5,-30],[2.5,20],[-6,-62],[-40,-4]].forEach(([c,h],d)=>{let u=new eh([15920352,12088378,15920352,5917242,14200944][d]);this.scene.add(u.root);let f={c:u,i:d,home:be(c,0,h),pos:u.root.position,dir:Math.random()*6,t:0,flee:0,caught:!1,yard:!0};f.refresh=()=>{let p=this.S,x=p.quests.hens;if(f.caught=!!p.picked["hen"+d],f.yard=!x||x.done||f.caught,f.yard){let m=t.yard;f.pos.set(m.x-2+d%3*1.4,m.y,m.z-1+Math.floor(d/3)*1.5)}else f.pos.set(c,this.groundAt(c,h),h);u.root.visible=!0},this.hens.push(f)});{let c=new nh;this.scene.add(c.root);let h=t.cat,d={c,pos:c.root.position};d.refresh=()=>{let u=this.S.quests.cat;u&&(u.step>=1||u.done)?(d.pos.set(-19.2,4,-9),c.root.rotation.y=.4,d.home=!0):(d.pos.copy(h),d.pos.y=this.groundAt(h.x,h.z)+.6,c.root.rotation.y=-2.2,d.home=!1)},this.cat=d,this.items.push({id:"cat",pos:h,r:2.4,keep:!0,label:"Caresser le chat gris",visible:()=>!this.cat.home,refresh:()=>{},use:()=>{let u=this.S.quests.cat;return this.audio.play("meow"),u&&u.step===0?(u.step=1,this.ui.toast("Moustache ronronne\u2026 puis file vers Brumeval ! Retournez voir Margot.",6),this.audio.play("quest"),this.cat.refresh()):this.ui.toast("Un chat gris aux grands yeux verts. Il a l\u2019air de bouder la mer."),!1}})}}updateItems(t){let e=this.player,n=this.engine.time;for(let i of this.items)if(i.obj&&i.obj.visible){if(i.spin&&(i.spin.rotation.y+=t*1.4),(i.shard||i.id==="ember")&&(i.obj.position.y=i.pos.y+Math.sin(n*2+i.pos.x)*.15),i.id.startsWith("mush")){let r=1.6*(1+Math.sin(n*3)*.06);i.obj.scale.setScalar(r)}(i.shard||i.id==="scale")&&Math.random()<t*6&&i.pos.distanceTo(e.pos)<40&&this.engine.sparks.emit(i.pos.x+(Math.random()-.5),i.pos.y+(Math.random()-.3),i.pos.z+(Math.random()-.5),0,.8,0,1.2,.12,.6,.85,1),i.auto&&this.mode==="play"&&Math.hypot(i.pos.x-e.pos.x,i.pos.z-e.pos.z)<i.r&&Math.abs(i.pos.y-1.1-e.pos.y)<2.2&&(i.use(),i.refresh())}for(let i of this.hens){let r=i.pos.distanceTo(e.pos),a=0;if(!i.caught&&!i.yard&&i.c.root.visible){let o=Math.hypot(e.vel.x,e.vel.z)>5.5;r<5&&o&&(i.flee=1.4),i.t-=t,i.flee>0?(i.flee-=t,i.dir=Math.atan2(i.pos.x-e.pos.x,i.pos.z-e.pos.z),a=4.5):i.t<=0?(i.t=1+Math.random()*3,i.dir+=(Math.random()-.5)*2.5,i.walk=Math.random()<.5):i.walk&&(a=.8);let l=i.home.x-i.pos.x,c=i.home.z-i.pos.z;Math.hypot(l,c)>9&&i.flee<=0&&(i.dir=Math.atan2(l,c)),i.pos.x+=Math.sin(i.dir)*a*t,i.pos.z+=Math.cos(i.dir)*a*t,xo(i.pos,.25,i.pos.y+.3),i.pos.y=this.groundAt(i.pos.x,i.pos.z),Ui(i.c.root,i.dir,t,8),i.flee>1.2&&Math.random()<.1&&this.audio.play("cluck",{vol:.6})}else i.yard&&(i.t-=t,i.t<=0&&(i.t=2+Math.random()*4,i.c.root.rotation.y=Math.random()*6.28));r<90&&i.c.update(t,a)}this.cat.c.update(t)}pickupFX(t,e){let n=new It(e);this.engine.sparks.burst(t.x,t.y+.5,t.z,40,4,1.4,.3,n.r,n.g,n.b,{up:2.5,grav:2}),this.audio.play("pickup"),this.gainXP(10)}brewFX(){let t=this.A.cauldron;this.engine.sparks.burst(t.x,t.y+.3,t.z,80,5,2,.4,.3,1,.5,{up:4,grav:2}),this.engine.smoke.burst(t.x,t.y+.5,t.z,30,2,4,1.5,.3,.9,.5,{up:2,grow:2,alpha:.7}),this.audio.play("brew"),this.engine.post.grade.uFlash.value=.25}findInteraction(){let t=this.player,e=r=>Math.hypot(r.x-t.pos.x,r.z-t.pos.z),n=null,i=1e9;for(let r of this.npcs){let a=e(r.pos);a<3.2&&a<i&&Math.abs(r.pos.y-t.pos.y)<2.5&&(n={kind:"npc",n:r,label:`Parler \xE0 ${(od[r.id]||"Villageois").split(",")[0]}`},i=a)}for(let r of this.items){if(r.auto||(r.top?!t.onTop:t.onTop)||!(r.obj?r.obj.visible:r.visible())||r.chest&&r.opened())continue;let o=e(r.pos);o<r.r&&o<i+.5&&Math.abs(r.pos.y-t.pos.y)<3.2&&(n={kind:"item",it:r,label:typeof r.label=="function"?r.label():r.label},i=o)}for(let r of this.hens){if(r.caught||r.yard||!r.c.root.visible)continue;let a=e(r.pos);a<1.9&&a<i&&(n={kind:"hen",h:r,label:"Attraper la poule"},i=a)}return n}interact(t){if(t){if(t.kind==="npc")this.talk(t.n);else if(t.kind==="item")t.it.use()!==!1&&t.it.refresh(),this.ui.stats(this.S),this.save();else if(t.kind==="hen"){let e=this.S;e.picked["hen"+t.h.i]=!0,e.flags.hens=(e.flags.hens||0)+1,this.audio.play("cluck"),this.pickupFX(t.h.pos,16769184),this.ui.toast(`Poule attrap\xE9e (${e.flags.hens}/5)`),e.flags.hens>=5&&e.quests.hens&&(e.quests.hens.step=1,this.ui.toast("Toutes les poules sont rattrap\xE9es ! Retournez voir Berthe.",6)),t.h.refresh(),this.save()}}}async climbLighthouse(t){await this.ui.fade(!0);let e=this.player,n=this.A.lhTop,i=this.A.lhDoor;if(t){e.onTop=!0;let r=Math.atan2(1,.2);e.pos.set(n.x+Math.sin(r)*3.1,n.y-1.8,n.z+Math.cos(r)*3.1),e.yaw=r,this.cam.yaw=bs(r+Math.PI)+.4,this.cam.pitch=.2}else e.onTop=!1,e.pos.set(i.x,this.groundAt(i.x,i.z),i.z);e.vel.set(0,0,0),this.ui.fade(!1)}buildLighthouseFX(){let t=this.A.lhTop,e=new re;e.position.set(t.x,t.y+.2,t.z),this.scene.add(e);let n=new kt(new sn(.45,16,12),new He({color:new It(2.6,1.7,.7)}));e.add(n);let i=new oi(new bi({map:this.engine.T.glow,color:new It(1.2,.75,.3),blending:$e,depthWrite:!1,transparent:!0}));i.scale.setScalar(4.5),e.add(i);let r=new re;e.add(r);let a=new li(5,70,20,14,!0);a.rotateZ(Math.PI/2),a.translate(35,0,0);let o=a.attributes.position,l=new Float32Array(o.count*3);for(let d=0;d<o.count;d++){let u=o.getX(d),f=ye((u-4)/10,0,1)*Math.max(0,1-u/70);l[d*3]=f,l[d*3+1]=f*.82,l[d*3+2]=f*.5}a.setAttribute("color",new de(l,3));let c=new He({vertexColors:!0,transparent:!0,opacity:.3,blending:$e,depthWrite:!1,side:Ye,fog:!1});for(let d of[0,Math.PI]){let u=new kt(a,c);u.rotation.y=d,r.add(u)}let h=en(t.x,t.y,t.z,16760944,12,40,.04,12);this.lh={g:e,beams:r,light:h}}lightLighthouse(t,e){this.lh||this.buildLighthouseFX(),this.lh.g.visible=t,this.lh.light.on=t}async relightLighthouse(){let t=this.S;t.flags.lighthouse=!0;let e=t.quests.main3;e&&(e.done=!0),this.lightLighthouse(!0),this.audio.play("bell"),this.engine.post.grade.uFlash.value=.6;let n=this.A.lhTop;this.engine.sparks.burst(n.x,n.y,n.z,120,8,2.5,.5,1,.7,.3,{up:2,grav:1}),this.ui.banner("La Flamme du Phare brille","La mer s\u2019illumine de nouveau"),this.gainXP(100),t.quests.main4||(t.quests.main4={step:0,done:!1},this.after(3.5,()=>{this.ui.toast(`Nouvelle qu\xEAte : <b>${Ts.main4.title}</b>`,6),this.audio.play("quest")})),this.save()}openGate(t,e){let n=this.world.extras.gate;if(n){n.col.dead=t,n.target=t?6.4:0,e&&(n.port.position.y=n.y0+n.target,n.dark.visible=!t),t&&!e&&(this.ui.banner("La Citadelle s\u2019ouvre","Un coffre royal vous attend derri\xE8re la herse"),this.audio.play("bell"),this.cam.shake=.4);for(let i of this.items)i.id==="chest7"&&i.refresh()}}boltDamage(){let t=this.S;return 14*(1+.25*t.staffLvl)*(t.amulet?1.2:1)*(t.crown?1.25:1)*(1+(t.lvl-1)*.08)}fireDamage(){return this.boltDamage()*3.2}buildFX(){let t=this.engine.T;this.projs=[],this.projMats={bolt:new bi({map:t.glow,color:new It(1.6,2.4,4),blending:$e,depthWrite:!1,transparent:!0}),fire:new bi({map:t.glow,color:new It(4,1.8,.5),blending:$e,depthWrite:!1,transparent:!0}),orb:new bi({map:t.glow,color:new It(.8,3,1.6),blending:$e,depthWrite:!1,transparent:!0})},this.rings=[];let e=new Os(.84,1,48);e.rotateX(-Math.PI/2);let n=new Cn(1,40);n.rotateX(-Math.PI/2);for(let o=0;o<8;o++){let l=new He({color:16734778,transparent:!0,opacity:.8,blending:$e,depthWrite:!1,fog:!1}),c=new kt(e,l),h=new kt(n,l.clone());h.material.opacity=.25;let d=new re;d.add(c,h),d.visible=!1,this.scene.add(d),this.rings.push({g:d,ring:c,disc:h,t:0,dur:1,active:!1})}let i=new Jn(.12,.2,60,6,14,!0);i.translate(0,30,0);let r=i.attributes.position;for(let o=0;o<r.count;o++){let l=r.getY(o);l>.5&&l<59.5&&(r.setX(o,r.getX(o)+Math.sin(l*1.7)*.9),r.setZ(o,r.getZ(o)+Math.cos(l*2.3)*.9))}this.boltMeshes=[];for(let o=0;o<4;o++){let l=new kt(i,new He({color:new It(.9,1.4,2.6),transparent:!0,blending:$e,depthWrite:!1,fog:!1}));l.visible=!1,this.scene.add(l),this.boltMeshes.push({m:l,t:0})}this.hpBars=[];let a=document.getElementById("dmg");for(let o=0;o<6;o++){let l=document.createElement("div");l.style.cssText="position:absolute;width:56px;height:6px;margin-left:-28px;border-radius:3px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.3);display:none";let c=document.createElement("i");c.style.cssText="display:block;height:100%;background:#c86aff;border-radius:3px",l.appendChild(c),a.appendChild(l),this.hpBars.push({d:l,f:c})}}showRing(t,e,n,i,r,a){let o=this.rings.find(l=>!l.active)||this.rings[0];return o.active=!0,o.t=0,o.dur=r,o.r=i,o.g.position.set(t,e+.15,n),o.g.scale.setScalar(i),o.g.visible=!0,o.ring.material.color.set(a),o.disc.material.color.set(a),o}updateRings(t){for(let e of this.rings){if(!e.active)continue;e.t+=t;let n=Math.min(1,e.t/e.dur);e.disc.scale.setScalar(n),e.ring.material.opacity=.5+.4*Math.sin(e.t*18),e.t>=e.dur&&(e.active=!1,e.g.visible=!1)}for(let e of this.boltMeshes)e.m.visible&&(e.t-=t,e.m.material.opacity=Math.max(0,e.t/.3),e.t<=0&&(e.m.visible=!1))}targets(){let t=[];for(let e of this.enemies)e.alive&&e.active&&t.push({pos:e.aim,r:e.r,ent:e});if(this.bossActive)for(let e of this.colossus.crystals)e.alive&&(e.mesh.getWorldPosition(e.wp||(e.wp=be())),t.push({pos:e.wp,r:e===this.colossus.crystals[0]?2.2:1.8,crystal:e}));return t}pickTarget(){let t=this.player;this.camera.getWorldDirection(ws),ws.y=0,ws.normalize();let n=Math.hypot(t.vel.x,t.vel.z)>1?be(Math.sin(t.yaw),0,Math.cos(t.yaw)):ws.clone(),i=null,r=1e9;for(let a of this.targets()){we.subVectors(a.pos,t.pos);let o=we.length();we.y=0,we.normalize();let l=we.dot(n);if(o>(a.crystal?62:34)||l<.3&&!a.crystal&&o>12)continue;let c=o*(1.7-l)*(a.crystal?.85:1);c<r&&(r=c,i=a)}return{target:i,dir:n}}cast(t){let e=this.player,n=this.S;if(t==="fire"){if(!n.spells.astral){this.ui.toast("Vous ne connaissez pas encore le <b>Feu Astral</b>.");return}if(e.cd2>0)return;if(n.mp<18){this.ui.toast("Pas assez de magie.");return}n.mp-=18,e.cd2=1.1}else{if(e.cd>0)return;e.cd=.32}let{target:i,dir:r}=this.pickTarget();i&&(e.yaw=Math.atan2(i.pos.x-e.pos.x,i.pos.z-e.pos.z)),e.char.root.rotation.y=e.yaw,e.char.setAction(t==="fire"?"cast2":"cast"),e.char.root.updateMatrixWorld(!0),e.char.staffTip.getWorldPosition(we);let a=we.clone(),o=i?i.pos.clone():a.clone().addScaledVector(be(Math.sin(e.yaw),0,Math.cos(e.yaw)),30);i||(o.y=a.y+this.camera.getWorldDirection(Oi).y*30);let l=o.clone().sub(a).normalize().multiplyScalar(t==="fire"?19:27),c=new oi(this.projMats[t==="fire"?"fire":"bolt"]);c.scale.setScalar(t==="fire"?1.5:.9),c.position.copy(a),this.scene.add(c);let h=en(a.x,a.y,a.z,t==="fire"?16747066:8046847,t==="fire"?6:3.5,9,0,8);h.dynamic=!0,this.projs.push({kind:t,pos:a,vel:l,target:i,sp:c,light:h,life:2.2,dmg:t==="fire"?this.fireDamage():this.boltDamage(),friendly:!0}),this.audio.play(t==="fire"?"fire":"bolt")}enemyShoot(t){let e=this.player,n=t.aim.clone(),i=we.set(e.pos.x,e.pos.y+1.2,e.pos.z).sub(n).normalize().multiplyScalar(10).clone(),r=new oi(this.projMats.orb);r.scale.setScalar(.9),r.position.copy(n),this.scene.add(r);let a=en(n.x,n.y,n.z,5963674,2.5,7,0,4);a.dynamic=!0,this.projs.push({kind:"orb",pos:n,vel:i,sp:r,light:a,life:3.2,dmg:9,friendly:!1}),this.audio.play("shade",{vol:.5})}updateProjectiles(t){let e=this.player;for(let n=this.projs.length-1;n>=0;n--){let i=this.projs[n];if(i.life-=t,i.friendly&&i.target){let l=i.target.pos;we.subVectors(l,i.pos).normalize().multiplyScalar(i.vel.length()),i.vel.lerp(we,1-Math.exp(-(i.kind==="fire"?5:9)*t))}else i.friendly||(we.set(e.pos.x,e.pos.y+1.1,e.pos.z).sub(i.pos).normalize().multiplyScalar(10),i.vel.lerp(we,1-Math.exp(-1.2*t)));i.pos.addScaledVector(i.vel,t),i.sp.position.copy(i.pos),Object.assign(i.light,{x:i.pos.x,y:i.pos.y,z:i.pos.z});let r=this.engine;i.kind==="fire"?r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,Math.random()-.5,.5,Math.random()-.5,.45,.6,1,.5,.15,{grow:-.8}):i.kind==="bolt"?r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,0,0,.3,.3,.5,.8,1,{grow:-.6}):r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,.2,0,.5,.35,.4,1,.6,{grow:-.5});let a=!1,o=We(i.pos.x,i.pos.z);if(i.friendly){for(let l of this.targets())if(i.pos.distanceTo(l.pos)<l.r+(i.kind==="fire"?.4:.2)){a=!0;break}}else i.pos.distanceTo(we.set(e.pos.x,e.pos.y+1,e.pos.z))<.8&&(a=!0,this.damagePlayer(i.dmg));if(!(i.target&&i.target.crystal)&&i.pos.y<o+.1&&!Vc(i.pos.x,i.pos.z,i.pos.y+2)&&(a=!0),a||i.life<=0){i.friendly?this.explode(i):r.sparks.burst(i.pos.x,i.pos.y,i.pos.z,14,3,.5,.3,.4,1,.6),this.scene.remove(i.sp);let l=Pe.lights.indexOf(i.light);l>=0&&Pe.lights.splice(l,1),i.light.on=!1,i.light.intensity=0,this.projs.splice(n,1)}}}explode(t){let e=this.engine,n=t.kind==="fire";n?(e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,70,7,.9,.55,1,.55,.15,{up:1.5,grav:3}),e.smoke.burst(t.pos.x,t.pos.y,t.pos.z,12,2,2,1.4,.2,.12,.1,{grow:2,alpha:.6}),this.cam.shake=Math.max(this.cam.shake,.35),this.audio.play("hit",{vol:1.2})):e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,18,4,.45,.3,.6,.85,1);let i=n?4.2:0;for(let r of this.targets()){let a=t.pos.distanceTo(r.pos);if(a<r.r+.6+i){let o=Math.round(t.dmg*(n?ye(1.25-a/(i*1.6),.4,1):1)*(.9+Math.random()*.2));if(r.crystal?this.hitCrystal(r.crystal,o):this.hitEnemy(r.ent,o,t.vel),!n)break}}}screen(t){return we.copy(t).project(this.camera),we.z>1?null:{x:(we.x+1)/2*innerWidth,y:(1-we.y)/2*innerHeight}}damagePlayer(t,e){let n=this.player,i=this.S;if(n.inv>0&&!e||this.mode==="dead")return;i.hp-=t,n.inv=.6,n.lastHit=0,n.char.hit(),this.audio.play("hurt"),this.cam.shake=Math.max(this.cam.shake,.4),this.engine.post.grade.uHurt.value=.7;let r=this.screen(Oi.set(n.pos.x,n.pos.y+2,n.pos.z));r&&this.ui.dmg(r.x,r.y,"-"+Math.round(t),"bad"),i.hp<=0&&(i.hp=0,this.die()),this.ui.stats(i)}die(){this.mode="dead",this.input.releaseLock(),this.audio.play("die"),this.after(.9,()=>this.ui.death(!0,this.bossActive?"Le Colosse vous a terrass\xE9\u2026 Sire Aldric vous rel\xE8ve au hameau.":"Les lanternes de Brumeval vous ram\xE8nent \xE0 la vie."))}async revive(){this.ui.death(!1),await this.ui.fade(!0);let t=this.S,e=this.player,n=this.A,i=[n.well,n.lhDoor,n.aldric.clone().add(be(2,0,2)),n.zephyrin.clone().add(be(-2.5,0,1)),n.gate.clone().add(be(0,0,8))],r=i[0],a=1e9;for(let o of i){let l=o.distanceTo(e.pos);l<a&&(a=l,r=o)}this.bossActive&&(r=n.aldric.clone().add(be(2,0,2)),this.resetBoss(!1)),e.pos.copy(r),e.pos.y=this.groundAt(r.x,r.z,r.y+2),e.vel.set(0,0,0),e.onTop=!1,t.hp=t.maxHp,t.mp=t.maxMp,t.gold=Math.floor(t.gold*.9);for(let o of this.enemies)o.alive&&o.state!=="idle"&&(o.state="idle");this.mode="play",this.ui.stats(t),this.ui.fade(!1)}gainXP(t){let e=this.S;for(e.xp+=t;e.xp>=e.lvl*60;){e.xp-=e.lvl*60,e.lvl++,this.recalc(),e.hp=e.maxHp,e.mp=e.maxMp,this.ui.banner(`Niveau ${e.lvl}`,"Vie et magie augment\xE9es"),this.audio.play("levelup");let n=this.player.pos;this.engine.sparks.burst(n.x,n.y+1,n.z,60,4,1.6,.3,1,.85,.4,{up:3})}this.ui.stats(e)}addGold(t){this.S.gold+=t,this.audio.play("coin"),this.ui.stats(this.S)}useItem(t){let e=this.S;if(t==="potion"){if(e.potions<=0){this.ui.toast("Plus de potions de soin. Gaspard en vend \xE0 la forge.");return}if(e.hp>=e.maxHp){this.ui.toast("Vous \xEAtes d\xE9j\xE0 en pleine forme.");return}e.potions--,e.hp=Math.min(e.maxHp,e.hp+60)}else{if(e.ethers<=0){this.ui.toast("Plus d\u2019\xE9ther bleu.");return}e.ethers--,e.mp=Math.min(e.maxMp,e.mp+60)}this.audio.play("potion");let n=this.player.pos;this.engine.sparks.burst(n.x,n.y+1,n.z,30,2,1.2,.25,t==="potion"?1:.4,t==="potion"?.4:.6,t==="potion"?.5:1,{up:2}),this.ui.stats(e)}buy(t){let e=this.S,n=uh.find(a=>a.id===t);if(!n)return;let i=t==="staff"?e.staffLvl:t==="charm"?e.charmLvl:0;if(n.max&&i>=n.max)return;let r=n.price*(n.max?i+1:1);if(e.gold<r){this.ui.toast("Pas assez d\u2019or.");return}e.gold-=r,t==="potion"?e.potions++:t==="ether"?e.ethers++:t==="staff"?e.staffLvl++:t==="charm"&&(e.charmLvl++,this.recalc(),e.hp=e.maxHp),this.audio.play("coin"),this.ui.toast(`Achet\xE9 : <b>${n.name}</b>`),this.ui.stats(e),this.save()}buildEnemies(){let t=this.A;this.enemies=[],this.spawns=[{kind:"shade",c:t.cemetery,r:10,n:3,every:10},{kind:"shade",c:be(xn.x,0,xn.z),r:16,n:4,every:40},{kind:"wisp",c:be(20,0,145),r:35,n:3,every:45},{kind:"wisp",c:be(-60,0,185),r:22,n:2,every:45},{kind:"wisp",c:be(-130,0,Oe(-130)),r:18,n:2,every:50},{kind:"shade",c:be(-92,0,2),r:14,n:2,every:50},{kind:"wisp",c:be(110,0,-20),r:18,n:2,every:60}];for(let e of this.spawns)for(let n=0;n<e.n;n++)this.enemies.push(this.makeEnemy(e.kind,e))}makeEnemy(t,e,n=!1){let i=t==="shade"?new ih(n):new sh(t==="wisp"?7012304:10124031);this.scene.add(i.root);let r={kind:t,o:i,sp:e,elite:n,alive:!1,active:!1,pos:i.root.position,aim:be(),r:t==="shade"?n?1.3:.85:.6,hp:0,max:0,state:"idle",t:0,cd:0,respawn:Math.random()*2,home:be(),wander:be(),hitT:0};return i.root.visible=!1,r}spawnEnemy(t,e=!1){let n=t.sp,i=this.player.pos;for(let r=0;r<8;r++){let a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*n.r,l=n.c.x+Math.cos(a)*o,c=n.c.z+Math.sin(a)*o;if(!e&&Math.hypot(l-i.x,c-i.z)<15)continue;t.home.set(l,0,c),xo(t.home,.9,this.groundAt(l,c)+.6),t.home.y=this.groundAt(t.home.x,t.home.z),t.pos.copy(t.home),t.wander.copy(t.home);let h=1+(this.S.lvl-1)*.18;if(t.max=Math.round((t.kind==="shade"?t.elite?260:42:28)*h),t.hp=t.max,t.alive=!0,t.state="idle",t.o.root.visible=!0,t.o.root.scale.setScalar(t.elite?1.6:1),t.dying=0,t.cd=1,t.pos.distanceTo(i)<60){let d=t.kind==="shade"?[.5,.3,.9]:[.3,.9,.7];this.engine.smoke.burst(t.pos.x,t.pos.y+.6,t.pos.z,14,1.2,1.6,1.2,.08,.05,.14,{up:1.2,grow:1.4,alpha:.8}),this.engine.sparks.burst(t.pos.x,t.pos.y+1,t.pos.z,18,2.5,.8,.25,d[0],d[1],d[2],{up:1.5})}return!0}return!1}spawnGuardian(){let e={c:this.A.altar.clone().add(be(4,0,3)),r:1,n:1,every:1e9},n=this.makeEnemy("shade",e,!0);n.guardian=!0,this.enemies.push(n),this.spawnEnemy(n,!0),n.state="chase",this.ui.toast("<b>Le Gardien des Ruines</b> surgit des t\xE9n\xE8bres !",5),this.audio.play("roar",{vol:.5})}hitEnemy(t,e,n){if(!t.alive||t.dying)return;t.hp-=e,t.hitT=.15,t.state==="idle"&&(t.state="chase");let i=this.screen(Oi.copy(t.aim).add(be(0,.6,0)));i&&this.ui.dmg(i.x,i.y,String(e),e>40?"big":""),this.audio.play("hit",{vol:.8}),n&&!t.elite&&(we.copy(n).setY(0).normalize(),t.pos.addScaledVector(we,t.kind==="wisp"?1.2:.7)),t.hp<=0&&this.killEnemy(t)}killEnemy(t){t.dying=.5,t.alive=!1;let e=this.S,n=t.kind==="shade"?[.6,.4,1]:[.4,1,.7];this.engine.sparks.burst(t.aim.x,t.aim.y,t.aim.z,t.elite?90:40,4,1.4,.4,n[0],n[1],n[2],{up:2}),this.engine.smoke.burst(t.aim.x,t.aim.y,t.aim.z,10,1.5,2,1,.1,.06,.18,{grow:1.5,alpha:.8}),this.audio.play("die",{vol:.8}),this.gainXP(t.elite?80:t.kind==="shade"?16:12);let i=t.elite?60:3+Math.floor(Math.random()*6);this.addGold(i),t.kind==="shade"&&e.quests.shades&&!e.quests.shades.done&&(e.flags.shadeKills=(e.flags.shadeKills||0)+1,e.flags.shadeKills>=6&&e.quests.shades.step===0&&(e.quests.shades.step=1,this.ui.toast("Six Ombres dissip\xE9es ! Retournez voir Sire Aldric.",6),this.audio.play("quest"))),t.guardian&&(e.flags.guardian=!0,this.ui.banner("Gardien vaincu","La braise est \xE0 vous")),t.respawn=t.sp.every}updateEnemies(t){let e=this.player,n=this.mode==="play"&&!this.cutscene,i=0;for(let r of this.enemies){let a=r.pos.distanceTo(e.pos);if(r.active=a<85,!r.alive){if(r.dying>0){r.dying-=t,r.o.root.scale.setScalar(Math.max(.01,r.dying*2)*(r.elite?1.6:1)),r.o.root.position.y+=t*1.5,r.dying<=0&&(r.o.root.visible=!1);continue}if(r.guardian)continue;r.respawn-=t,r.respawn<=0&&r.sp.c.distanceTo(e.pos)<140&&!this.spawnEnemy(r)&&(r.respawn=2);continue}if(r.o.root.visible=r.active,!r.active)continue;let o=this.groundAt(r.pos.x,r.pos.z),l=we.set(e.pos.x-r.pos.x,0,e.pos.z-r.pos.z),c=l.length(),h=!1;if(n&&this.mode!=="dead"){r.t-=t,r.cd-=t;let d=r.pos.distanceTo(r.home);if(r.state==="idle"){if(c<(r.kind==="wisp"?20:15)&&!e.onTop&&(r.state="chase",r.kind==="shade"&&this.audio.play("shade",{vol:.6})),r.t<=0){r.t=2+Math.random()*3;let x=Math.random()*6.28;r.wander.set(r.home.x+Math.cos(x)*5,0,r.home.z+Math.sin(x)*5)}let u=r.wander.x-r.pos.x,f=r.wander.z-r.pos.z,p=Math.hypot(u,f);p>.5&&(r.pos.x+=u/p*1*t,r.pos.z+=f/p*1*t,Ui(r.o.root,Math.atan2(u,f),t,3))}else if(r.state==="chase")if(d>38||e.onTop||c>30)r.state="return";else if(r.kind==="shade")if(Ui(r.o.root,Math.atan2(l.x,l.z),t,8),c>1.7){let u=r.elite?3.9:3.3;r.pos.x+=l.x/c*u*t,r.pos.z+=l.z/c*u*t}else r.cd<=0&&(r.state="windup",r.t=r.elite?.65:.55);else{Ui(r.o.root,Math.atan2(l.x,l.z),t,6);let u=c>12?1:c<6?-1:0,f=Math.sin(this.engine.time*.7+r.home.x);r.pos.x+=(l.x/c*u*3+-l.z/c*f*2)*t,r.pos.z+=(l.z/c*u*3+l.x/c*f*2)*t,r.cd<=0&&c<22&&(r.cd=2.4+Math.random(),this.enemyShoot(r))}else if(r.state==="windup")h=!0,Ui(r.o.root,Math.atan2(l.x,l.z),t,10),r.t<=0&&(c<(r.elite?3:2.4)&&this.damagePlayer(r.elite?22:12),this.engine.sparks.burst(r.aim.x+l.x/c,r.aim.y,r.aim.z+l.z/c,12,3,.4,.3,.6,.4,1),r.state="chase",r.cd=r.elite?1.1:1.3);else if(r.state==="return"){let u=r.home.x-r.pos.x,f=r.home.z-r.pos.z,p=Math.hypot(u,f);p<1?r.state="idle":(r.pos.x+=u/p*3.5*t,r.pos.z+=f/p*3.5*t,Ui(r.o.root,Math.atan2(u,f),t,5)),r.hp=Math.min(r.max,r.hp+t*10),c<8&&(r.state="chase")}xo(r.pos,r.r*.6,o+.6)}if(r.pos.y=Ve(r.pos.y,this.groundAt(r.pos.x,r.pos.z)+(r.kind==="wisp"?2.2+Math.sin(this.engine.time*2+r.home.z)*.4:0),8,t),r.o.update(t,h),r.hitT>0&&(r.hitT-=t,r.o.root.scale.setScalar((r.elite?1.6:1)*(1+r.hitT))),r.aim.set(r.pos.x,r.pos.y+(r.kind==="shade"?1.25*(r.elite?1.6:1):0),r.pos.z),r.hp<r.max&&a<28&&i<this.hpBars.length){let d=this.screen(Oi.copy(r.aim).add(be(0,r.kind==="shade"?1.1*(r.elite?1.6:1):.7,0)));if(d){let u=this.hpBars[i++];u.d.style.display="block",u.d.style.left=d.x+"px",u.d.style.top=d.y+"px",u.f.style.width=r.hp/r.max*100+"%"}}}for(let r=i;r<this.hpBars.length;r++)this.hpBars[r].d.style.display="none"}buildBoss(){let t=new rh,e=Dn,n=Pn;t.root.position.set(e.x,We(e.x,e.z)-1,e.z),t.root.rotation.y=Math.atan2(n.x-e.x,n.z-e.z),this.scene.add(t.root),this.colossus=t,this.bossActive=!1,this.arena=be(n.x,We(n.x,n.z),n.z);{let r=this.engine.M,a=new re,o=Math.atan2(e.x-n.x,e.z-n.z),l=[],c=[];for(let h=0;h<16;h++){let d=o+(h+.5)/16*Math.PI*2;if(Math.abs(bs(d-o))<.45||Math.abs(bs(d-o-Math.PI))<.3)continue;let f=19.5,p=n.x+Math.sin(d)*f,x=n.z+Math.cos(d)*f,m=We(p,x)-.3,g=3.2+h*7%5*.45,v=Ct(1.3,g,.8,{tile:1.6});if(v.rotateZ((h*5%7-3)*.03),v.rotateY(d),v.translate(p,m,x),l.push(v),h%4===1){let M=Ct(3.2,.6,.9,{tile:1.6});M.rotateY(d+Math.PI/2),M.translate(p,m+g,x),c.push(M)}ze(p,x,.75)}for(let h of[...l,...c]){let d=new kt(h,r.hamlet);d.castShadow=!0,d.receiveShadow=!0,a.add(d)}for(let h=0;h<4;h++){let d=o+Math.PI/4+h*Math.PI/2,u=n.x+Math.sin(d)*15,f=n.z+Math.cos(d)*15,p=We(u,f),x=new kt(Ae(.45,.18,1.2,8),r.iron);x.position.set(u,p,f),a.add(x);let m=en(u,p+1.8,f,10119935,5,11,.45,1.6);Pe.fires.push({x:u,y:p+1.25,z:f,kind:"purple",light:m}),ze(u,f,.5)}this.scene.add(a)}this.crystalMax=[480,360,360];let i=en(e.x,t.root.position.y+8,e.z,5939455,6,30,.1,4);this.bossLight=i}resetBoss(t){let e=this.colossus;if(e){this.bossActive=!1,e.state=t?"dead":"dormant",e.slam=null,e.aim=0,e.crystals.forEach((n,i)=>{n.alive=!t,n.hp=this.crystalMax[i],n.mesh.visible=!t}),!t&&this.S&&this.S.boss!=="dead"&&(this.S.boss="dormant");for(let n of this.enemies)n.bossAdd&&n.alive&&(n.alive=!1,n.o.root.visible=!1);this.ui.boss(!1),this.boss&&this.boss.strikes&&(this.boss.strikes.length=0)}}async startBoss(){let t=this.colossus;this.bossActive=!0,this.cutscene=!0,this.boss={t:0,next:4,strikes:[],phase2:!1,adds:0},t.crystals.forEach((i,r)=>{i.alive=!0,i.hp=this.crystalMax[r],i.mesh.visible=!0}),t.state="rising",this.audio.setMood("boss"),this.audio.play("roar"),this.ui.banner("Le Colosse Foudrepierre","s\u2019\xE9veille\u2026"),this.cam.shake=1.2,this.engine.flash=.5;let e=this.player,n=t.root.position;this.cam.yaw=Math.atan2(e.pos.x-n.x,e.pos.z-n.z),this.cam.pitch=.05,this.cam.idle=2;for(let i=0;i<6;i++)this.after(i*.5,()=>{this.bossActive&&(this.cam.shake=1,this.dust(this.colossus.root.position,14,10))});this.after(3.6,()=>{this.bossActive&&(t.state="fight",this.cutscene=!1,this.ui.boss(!0,1),this.ui.toast("Visez les <b>cristaux bleus</b> : sur son front et sur ses mains !",6))})}dust(t,e,n){for(let i=0;i<e;i++){let r=Math.random()*6.28,a=Math.random()*n;this.engine.smoke.emit(t.x+Math.cos(r)*a,this.groundAt(t.x+Math.cos(r)*a,t.z+Math.sin(r)*a)+.5,t.z+Math.sin(r)*a,0,1.5+Math.random(),0,2.5,2.2,.32,.3,.38,{grow:2.5,alpha:.8,drag:.6})}}hitCrystal(t,e){if(!t.alive||this.colossus.state!=="fight")return;t.hp-=e;let n=this.screen(t.wp);if(n&&this.ui.dmg(n.x,n.y,String(e),"big"),this.audio.play("crit",{vol:.7}),this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,16,5,.6,.35,.6,.9,1),t.hp<=0){t.alive=!1,t.mesh.visible=!1,this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,120,9,1.6,.5,.6,.9,1,{up:1}),this.audio.play("crystal"),this.audio.play("roar",{vol:.7}),this.cam.shake=.9,this.engine.post.grade.uFlash.value=.4,this.boss.next=Math.max(this.boss.next,2.5);let i=this.colossus.crystals.filter(r=>r.alive).length;i===0?this.bossDefeated():this.ui.toast(`Cristal bris\xE9 ! Encore ${i}.`)}this.updateBossBar()}updateBossBar(){let e=this.colossus.crystals.reduce((i,r,a)=>i+Math.max(0,r.alive?r.hp:0),0),n=this.crystalMax.reduce((i,r)=>i+r,0);this.ui.boss(this.bossActive,e/n)}async bossDefeated(){let t=this.colossus,e=this.S;t.state="dead",t.slam=null,this.bossActive=!1,e.boss="dead",e.quests.main4&&(e.quests.main4.done=!0),this.ui.boss(!1),this.audio.play("thunder"),this.audio.setMood("victory"),this.engine.post.grade.uFlash.value=1,this.cam.shake=1.4;for(let n of this.enemies)n.bossAdd&&n.alive&&this.killEnemy(n);this.boss.strikes.length=0,this.gainXP(250),this.addGold(150),this.ui.banner("Victoire !","Le Colosse Foudrepierre se rendort"),this.calmSky=!0,is.set(Mo,this.snapshot()),this.after(6.5,()=>{this.mode="ending",this.input.releaseLock(),this.ui.el.banner.classList.remove("on"),this.ui.ending(!0)})}updateBoss(t){let e=this.colossus,n=this.player,i=this.S;if(ws.set(n.pos.x,n.pos.y+1.5,n.pos.z),e.update(t,this.bossActive?ws:null),Object.assign(this.bossLight,{intensity:e.state==="dormant"?1.5:e.state==="dead"?0:7}),this.calmSky){let c=this.engine.sky.uniforms.uCalm;c.value=Math.min(1,c.value+t*.2)}let r=i.quests.main4;if(!this.bossActive&&i.boss!=="dead"&&r&&r.step===1&&this.mode==="play"&&n.pos.distanceTo(this.arena)<24&&this.startBoss(),!this.bossActive||this.cutscene||this.mode!=="play")return;if(n.pos.distanceTo(this.arena)>70){this.resetBoss(!1),this.audio.setMood("dark"),this.ui.toast("Le Colosse retombe dans sa torpeur\u2026");return}let a=this.boss;a.t+=t;let o=e.crystals.filter(c=>c.alive).length,l=o<=1;if(e.slam){let c=e.slam;c.t+=t,c.t<1.2&&(e.slamPoint(c.side,c.p),c.p.y=this.groundAt(c.p.x,c.p.z),c.ring.g.position.set(c.p.x,c.p.y+.15,c.p.z)),!c.hit&&c.t>=1.45&&(c.hit=!0,this.audio.play("slam"),this.cam.shake=1.1,this.dust(c.p,26,6),this.engine.sparks.burst(c.p.x,c.p.y+.5,c.p.z,50,8,.8,.35,.4,.7,1,{flat:!0}),n.pos.distanceTo(c.p)<5.8&&n.pos.y<c.p.y+2.2&&this.damagePlayer(28)),c.t>=2.9&&(e.slam=null,e.aim=0)}for(let c=a.strikes.length-1;c>=0;c--){let h=a.strikes[c];if(h.t-=t,h.t<=0){let d=this.boltMeshes.find(u=>!u.m.visible)||this.boltMeshes[0];d.m.position.set(h.p.x,h.p.y,h.p.z),d.m.rotation.y=Math.random()*6,d.m.visible=!0,d.t=.3,d.m.material.opacity=1,this.engine.flash=Math.max(this.engine.flash,.3),this.engine.post.grade.uFlash.value=Math.max(this.engine.post.grade.uFlash.value,.08),this.audio.play("thunder",{vol:.6}),this.engine.sparks.burst(h.p.x,h.p.y+.3,h.p.z,40,7,.6,.35,.6,.8,1,{up:2}),Math.hypot(n.pos.x-h.p.x,n.pos.z-h.p.z)<2.7&&this.damagePlayer(22),a.strikes.splice(c,1)}}if(a.next-=t,a.next<=0&&!e.slam){a.next=l?2.3:3.2;let c=Math.random();if(o<3&&a.adds<(3-o)*2&&c<.25){for(let h=0;h<2;h++){let d=Math.random()*6.28,u={c:this.arena.clone().add(be(Math.cos(d)*14,0,Math.sin(d)*14)),r:3,n:1,every:1e9},f=this.makeEnemy("shade",u);f.bossAdd=!0,this.enemies.push(f),this.spawnEnemy(f,!0),f.state="chase",this.engine.sparks.burst(u.c.x,u.c.y+1,u.c.z,30,3,1,.4,.6,.4,1),a.adds++}this.ui.toast("Le Colosse appelle les Ombres !")}else if(c<.62){e.rise.updateMatrixWorld(!0);let d=e.rise.worldToLocal(we.copy(n.pos)).x>=0?1:-1;e.aim=-d*Math.atan2(8,12.9);let u=e.slamPoint(d,be());e.slam={side:d,t:0,p:u,hit:!1,ring:this.showRing(u.x,this.groundAt(u.x,u.z),u.z,5.8,1.45,16738874)},this.audio.play("roar",{vol:.35})}else{let h=l?5:3;for(let d=0;d<h;d++){let u=Math.random()*6.28,f=d===0?0:2.5+Math.random()*5,p=n.pos.x+Math.cos(u)*f,x=n.pos.z+Math.sin(u)*f,m=this.groundAt(p,x),g=1.1+d*.18;this.showRing(p,m,x,2.7,g,6994175),a.strikes.push({p:be(p,m,x),t:g})}}}}updateRegion(t){if(this._regT=(this._regT||0)-t,this._regT>0)return;this._regT=.5;let e=this.player.pos,n=this.S,i=Wu.find(l=>l.test(e.x,e.z));i&&i!==this.region&&(this.region=i,this.ui.region(i.name),!n.seen[i.id]&&this.mode==="play"&&(n.seen[i.id]=!0,this.ui.banner(i.name,v0[i.id]||"")),!this.bossActive&&this.mode!=="ending"&&!this.calmSky?this.audio.setMood(i.mood):this.calmSky&&!this.bossActive&&this.audio.setMood(i.mood==="dark"?"mystic":i.mood));let r=Oe(e.x),a=Math.abs(e.z-r),o=0;for(let l of Pe.fires){let c=Math.hypot(l.x-e.x,l.z-e.z);c<14&&(o=Math.max(o,1-c/14))}this.audio.setEnv({water:e.x>ve.w0-10&&e.x<ve.e0+10?ye(1-a/30,0,1):0,sea:ye(1-(Vn(e.z)-e.x)/70,0,1),crickets:i&&["village","grove","forest","hills","west"].includes(i.id)?.7:.15,fire:o,wind:ye(.3+(e.y-4)/40,.2,1)})}mapMarkers(t=!1){let e=[],n=this.S,i=this.questPos();i&&e.push({x:i.x,z:i.z,type:"quest",edge:!0});for(let r of this.npcs)r.id!=="villager"&&e.push({x:r.pos.x,z:r.pos.z,color:"#f6c770",r:4});if(!t)for(let r of this.enemies)r.alive&&r.active&&e.push({x:r.pos.x,z:r.pos.z,color:"#c86aff",r:3.5});for(let r of this.items)r.shard&&r.obj.visible&&(t||r.pos.distanceTo(this.player.pos)<60)&&e.push({x:r.pos.x,z:r.pos.z,color:"#9fd2ff",r:3});return n.boss!=="dead"&&e.push({x:Dn.x,z:Dn.z,color:"#5a9bff",r:5}),e}questPos(){let t=this.S,e=this.player.pos,n=this.trackedQuest();if(!n)return null;if(n==="intro")return this.npcs.find(o=>o.id==="lucien").pos;let i=g0(t,n),r=this.npcs.find(o=>o.id===i);if(r)return r.pos;let a=o=>{let l=null,c=1e9;for(let h of o){let d=h.distanceTo(e);d<c&&(c=d,l=h)}return l};return i==="mushNext"?a(this.items.filter(o=>o.id.startsWith("mush")&&!t.picked[o.id]).map(o=>o.pos))||this.A.zephyrin:i==="henNext"?a(this.hens.filter(o=>!o.caught&&!o.yard).map(o=>o.pos)):i==="shardNext"?a(this.items.filter(o=>o.shard&&!t.picked[o.id]).map(o=>o.pos)):i==="lhTop"?this.player.onTop?this.A.lhTop:this.A.lhDoor:this.A[i]||null}trackedQuest(){let t=this.S.quests;if(!t.main1)return"intro";for(let e of["main1","main2","main3","main4"])if(t[e]&&!t[e].done)return e;for(let e of["hens","cat","shades","shards"])if(t[e]&&!t[e].done)return e;return null}updateTracker(){let t=this.trackedQuest();if(!t){this.ui.tracker(null);return}let e=t==="intro"?"Prologue":Ts[t].title,n=t==="intro"?"Trouver Lucien le Barde pr\xE8s de la place du march\xE9":hh(this.S,t),i=this.questPos(),r=this.player.pos;if(!i){this.ui.tracker(e,n,null,0);return}let a=i.x-r.x,o=i.z-r.z,l=this.cam.yaw,c=a*Math.cos(l)-o*Math.sin(l),h=a*Math.sin(l)+o*Math.cos(l);this.ui.tracker(e,n,Math.atan2(c,-h),Math.hypot(a,o))}openPanel(t){this.ui.inDialog||(this.input.releaseLock(),this.mode==="play"&&(this.mode="panel"),this.ui.openPanel(t,this))}closePanel(){this.ui.closePanel(),this.mode==="panel"&&(this.mode="play")}setSetting(t,e){this.settings[t]=e,t==="sens"&&(this.input.sens=e),t==="invertY"&&(this.input.invertY=e),is.set(fh,this.settings)}setVolume(t,e){this.settings.vol[t]=e,this.audio.setVolumes(this.settings.vol),is.set(fh,this.settings)}setQuality(t){this.settings.quality=t,is.set(fh,this.settings),this.engine.setQuality(t),this.ui.toast(`Qualit\xE9 graphique : <b>${["Basse","Moyenne","Haute"][t]}</b>`)}fullscreen(){try{let t=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let e=t.requestFullscreen||t.webkitRequestFullscreen;if(!e)throw new Error("x");let n=e.call(t);n&&n.catch&&n.catch(()=>this.ui.toast("Plein \xE9cran indisponible ici."))}}catch{this.ui.toast("Plein \xE9cran indisponible ici.")}}resetGame(){is.del(Mo),this.S=ph(),this.calmSky=!1,this.applyState(),this.closePanel(),this.ui.toast("Nouvelle partie commenc\xE9e."),this.save()}after(t,e){this.timers.push({t,fn:e})}runTimers(t){for(let e=this.timers.length-1;e>=0;e--){let n=this.timers[e];n.t-=t,n.t<=0&&(this.timers.splice(e,1),n.fn())}}frame(t){let e=this.engine,n=this.input.poll();this.runTimers(t);let i=n.actions;if(this.mode==="title")this.updateTitleCam(t);else if(this.mode!=="loading"){if(this.mode==="dialog"){(i.has("interact")||i.has("jump")||i.has("attack"))&&this.ui.advance();for(let[c,h]of[["Digit1",0],["Digit2",1],["Digit3",2]])this.input.keys.has(c)&&(this.ui.choiceKey(h),this.input.keys.delete(c))}else if(this.mode==="panel")(i.has("menu")||i.has("journal")||i.has("map")||i.has("inventory"))&&this.closePanel();else if(this.mode==="play"){i.has("menu")?this.openPanel("journal"):i.has("journal")?this.openPanel("journal"):i.has("map")?this.openPanel("map"):i.has("inventory")&&this.openPanel("inventory"),this.cutscene||((i.has("attack")||n.holdAttack&&this.player.cd<=0)&&this.cast("bolt"),i.has("spell")&&this.cast("fire"),i.has("potion")&&this.useItem("potion"));let c=this.findInteraction();this.curInt=c,this.ui.prompt(c?c.label:null,this.touch?"\u25C6":"E"),i.has("interact")&&c&&this.interact(c)}this.mode!=="play"&&this.ui.prompt(null),this.updatePlayer(t,n),this.updateCamera(t,n);let l=this.mode==="play"||this.mode==="dead";l?(this.updateEnemies(t),this.updateProjectiles(t),this.updateBoss(t)):(this.mode==="dialog"||this.mode==="ending")&&this.updateBoss(0),this.updateRings(l?t:0),this.updateRegion(t),this.updateTracker(),this.S.time+=t,this._saveT=(this._saveT||0)+t,this._saveT>15&&(this._saveT=0,this.save()),this._statT=(this._statT||0)+t,this._statT>.25&&(this._statT=0,this.ui.stats(this.S),this.ui.minimap(this)),e.adaptResolution(t)}this.updateNPCs(t),this.updateItems(t);let r=this.world.extras.gate;r&&r.target!==void 0&&(r.port.position.y=Ve(r.port.position.y,r.y0+r.target,.9,t),r.dark.visible=r.port.position.y-r.y0<3),this.lh&&this.lh.g.visible&&(this.lh.beams.rotation.y+=t*.6);let a=e.post.grade;a.uHurt.value=Math.max(0,a.uHurt.value-t*1.5),a.uFlash.value=Math.max(0,a.uFlash.value-t*1.8),e.flash=Math.max(0,e.flash-t*2);let o=this.mode==="title"?this.camera.position:this.player.pos;e.update(t,o),e.render(t),this.ui.update(t),this.audio.update(t),this.input.clearActions()}};var p_=new mh;p_.boot().catch(s=>{console.error(s);let t=document.getElementById("ldTxt");t&&(t.textContent="Le grimoire refuse de s\u2019ouvrir : "+(s&&s.message?s.message:s)+". Essayez de recharger la page, ou de baisser la qualit\xE9 graphique.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

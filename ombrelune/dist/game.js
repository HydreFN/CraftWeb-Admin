(()=>{var D0=Object.defineProperty;var N0=(s,t)=>{for(var e in t)D0(s,e,{get:t[e],enumerable:!0})};var cf=0,au=1,hf=2;var Xs=1,uf=2,Or=3,Es=0,ti=1,qe=2,ts=0,Ts=1,Ke=2,ou=3,lu=4,df=5;var qs=100,ff=101,pf=102,mf=103,gf=104,xf=200,vf=201,yf=202,_f=203,cu=204,hu=205,Mf=206,bf=207,Sf=208,Ef=209,Tf=210,wf=211,Af=212,Rf=213,Cf=214,al=0,ol=1,ll=2,Mr=3,cl=4,hl=5,ul=6,dl=7,uu=0,Pf=1,If=2,Dn=0,Ja=1,Ka=2,ja=3,Ys=4,Qa=5,to=6,eo=7;var du=300,Zs=301,Br=302,zl=303,kl=304,gs=1e3,Tn=1001,fl=1002,mi=1003,Lf=1004;var io=1005;var xi=1006,Hl=1007;var es=1008;var Bi=1009,fu=1010,pu=1011,zr=1012,Gl=1013,vn=1014,sn=1015,li=1016,Vl=1017,Wl=1018,$s=1020,mu=35902,gu=35899,xu=1021,vu=1022,yn=1023,Kn=1026,is=1027,Xl=1028,ql=1029,ws=1030,Yl=1031;var Zl=1033,no=33776,so=33777,ro=33778,ao=33779,$l=35840,Jl=35841,Kl=35842,jl=35843,Ql=36196,tc=37492,ec=37496,ic=37488,nc=37489,oo=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,vc=37821,yc=36492,_c=36494,Mc=36495,bc=36283,Sc=36284,lo=36285,Ec=36286;var ga=2300,pl=2301,sl=2302,Zh=2303,$h=2400,Jh=2401,Kh=2402;var Df=3200;var Tc=0,Nf=1,_n="",ai="srgb",xa="srgb-linear",va="linear",we="srgb";var rl=7680;var Uf=519,Ff=512,Of=513,Bf=514,yu=515,zf=516,kf=517,_u=518,Mu=519,bu=35044,kr=35048;var Su="300 es",en=2e3,br=2001;function U0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function F0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ya(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hf(){let s=ya("canvas");return s.style.display="block",s}var Td={},Sr=null;function _a(...s){let t="THREE."+s.shift();Sr?Sr("log",t,...s):console.log(t,...s)}function Gf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=Gf(s);let t="THREE."+s.shift();if(Sr)Sr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Gf(s);let t="THREE."+s.shift();if(Sr)Sr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ua(...s){let t=s.join(" ");t in Td||(Td[t]=!0,jt(...s))}function Vf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Wf={[al]:al,[ll]:ul,[cl]:cl,[Mr]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:Mr},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,da=Math.PI/180,Er=180/Math.PI;function ns(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Si[s&255]+Si[s>>8&255]+Si[s>>16&255]+Si[s>>24&255]+"-"+Si[t&255]+Si[t>>8&255]+"-"+Si[t>>16&15|64]+Si[t>>24&255]+"-"+Si[e&63|128]+Si[e>>8&255]+"-"+Si[e>>16&255]+Si[e>>24&255]+Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Eu(s,t){return(s%t+t)%t}function O0(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function B0(s,t,e){return s!==t?(e-s)/(t-s):0}function fa(s,t,e){return(1-e)*s+e*t}function z0(s,t,e,i){return fa(s,t,1-Math.exp(-e*i))}function k0(s,t=1){return t-Math.abs(Eu(s,t*2)-t)}function H0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function G0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function V0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function W0(s,t){return s+Math.random()*(t-s)}function X0(s){return s*(.5-Math.random())}function q0(s){s!==void 0&&(wd=s);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Y0(s){return s*da}function Z0(s){return s*Er}function $0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function J0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Tu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function K0(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function wc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(s,t){if(t.constructor===Float32Array)return s;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Au(s,t){if(t.constructor===Float32Array)return s;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ss={DEG2RAD:da,RAD2DEG:Er,generateUUID:ns,clamp:ue,euclideanModulo:Eu,mapLinear:O0,inverseLerp:B0,lerp:fa,damp:z0,pingpong:k0,smoothstep:H0,smootherstep:G0,randInt:V0,randFloat:W0,randFloatSpread:X0,seededRandom:q0,degToRad:Y0,radToDeg:Z0,isPowerOfTwo:$0,ceilPowerOfTwo:J0,floorPowerOfTwo:Tu,setQuaternionFromProperEuler:K0,normalize:Au,denormalize:wu},Du=class Du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;var ct=Du,Fi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var D=Nu,Eh=new D,Ad=new Fi,Uu=class Uu{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],M=n[4],_=n[7],E=n[2],T=n[5],y=n[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*M+l*T,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+d*E,r[4]=c*m+h*M+d*T,r[7]=c*g+h*_+d*y,r[2]=u*x+f*v+p*E,r[5]=u*m+f*M+p*T,r[8]=u*g+f*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var ie=Uu,Th=new ie,Rd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let s={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(n.r=Jn(n.r),n.g=Jn(n.g),n.b=Jn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(n.r=_r(n.r),n.g=_r(n.g),n.b=_r(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_n?va:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[xa]:{primaries:t,whitePoint:i,transfer:va,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),s}var fe=j0();function Jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ir,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ir===void 0&&(ir=ya("canvas")),ir.width=t.width,ir.height=t.height;let n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Jn(e[i]/255)*255):e[i]=Jn(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q0=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(wh(n[a].image)):r.push(wh(n[a]))}else r=wh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function wh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ml.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var tm=0,Ah=new D,Li=class s extends An{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Tn,n=Tn,r=xi,a=es,o=yn,l=Bi,c=s.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ns(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=du;Li.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,E=(g+1)/2,T=(h+u)/4,y=(d+x)/4,b=(p+m)/4;return M>_&&M>E?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=T/i,r=y/i):_>E?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=T/n,r=b/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=y/r,n=b/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var We=Fu,gl=class extends An{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Li({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ma=class extends Li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=mi,this.minFilter=mi,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends Li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=mi,this.minFilter=mi,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bl=class Bl{constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,im)}lookAt(t,e,i){let n=this.elements;return Wi.subVectors(t,e),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),us.crossVectors(i,Wi),us.lengthSq()===0&&(Math.abs(i.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),us.crossVectors(i,Wi)),us.normalize(),Po.crossVectors(Wi,us),n[0]=us.x,n[4]=Po.x,n[8]=Wi.x,n[1]=us.y,n[5]=Po.y,n[9]=Wi.y,n[2]=us.z,n[6]=Po.z,n[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],M=i[7],_=i[11],E=i[15],T=n[0],y=n[4],b=n[8],N=n[12],L=n[1],U=n[5],z=n[9],B=n[13],A=n[2],O=n[6],V=n[10],H=n[14],q=n[3],X=n[7],Y=n[11],tt=n[15];return r[0]=a*T+o*L+l*A+c*q,r[4]=a*y+o*U+l*O+c*X,r[8]=a*b+o*z+l*V+c*Y,r[12]=a*N+o*B+l*H+c*tt,r[1]=h*T+d*L+u*A+f*q,r[5]=h*y+d*U+u*O+f*X,r[9]=h*b+d*z+u*V+f*Y,r[13]=h*N+d*B+u*H+f*tt,r[2]=p*T+x*L+m*A+g*q,r[6]=p*y+x*U+m*O+g*X,r[10]=p*b+x*z+m*V+g*Y,r[14]=p*N+x*B+m*H+g*tt,r[3]=v*T+M*L+_*A+E*q,r[7]=v*y+M*U+_*O+E*X,r[11]=v*b+M*z+_*V+E*Y,r[15]=v*N+M*B+_*H+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*u,M=o*f-c*d,_=o*u-l*d,E=a*f-c*h,T=a*u-l*h,y=a*d-o*h;return e*(x*v-m*M+g*_)-i*(p*v-m*E+g*T)+n*(p*M-x*E+g*y)-r*(p*_-x*T+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-i*a,M=e*l-n*a,_=e*c-r*a,E=i*l-n*o,T=i*c-r*o,y=n*c-r*l,b=h*x-d*p,N=h*m-u*p,L=h*g-f*p,U=d*m-u*x,z=d*g-f*x,B=u*g-f*m,A=v*B-M*z+_*U+E*L-T*N+y*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return t[0]=(o*B-l*z+c*U)*O,t[1]=(n*z-i*B-r*U)*O,t[2]=(x*y-m*T+g*E)*O,t[3]=(u*T-d*y-f*E)*O,t[4]=(l*L-a*B-c*N)*O,t[5]=(e*B-n*L+r*N)*O,t[6]=(m*_-p*y-g*M)*O,t[7]=(h*y-u*_+f*M)*O,t[8]=(a*z-o*L+c*b)*O,t[9]=(i*L-e*z-r*b)*O,t[10]=(p*T-x*_+g*v)*O,t[11]=(d*_-h*T-f*v)*O,t[12]=(o*N-a*U-l*b)*O,t[13]=(e*U-i*N+n*b)*O,t[14]=(x*M-p*E-m*v)*O,t[15]=(h*E-d*M+u*v)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,v=l*c,M=l*h,_=l*d,E=i.x,T=i.y,y=i.z;return n[0]=(1-(x+g))*E,n[1]=(f+_)*E,n[2]=(p-M)*E,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(u+g))*T,n[6]=(m+v)*T,n[7]=0,n[8]=(p+M)*y,n[9]=(m-v)*y,n[10]=(1-(u+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=nr.set(n[0],n[1],n[2]).length(),o=nr.set(n[4],n[5],n[6]).length(),l=nr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/o,d=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=en,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===en)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=en,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===en)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Bl.prototype.isMatrix4=!0;var Me=Bl,nr=new D,dn=new Me,em=new D(0,0,0),im=new D(1,1,1),us=new D,Po=new D,Wi=new D,Pd=new Me,Id=new Fi,gn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0,Ld=new D,sr=new Fi,Wn=new Me,Io=new D,ea=new D,sm=new D,rm=new Fi,Dd=new D(1,0,0),Nd=new D(0,1,0),Ud=new D(0,0,1),Fd={type:"added"},am={type:"removed"},rr={type:"childadded",child:null},Rh={type:"childremoved",child:null},si=class s extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new gn,i=new Fi,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Me},normalMatrix:{value:new ie}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Io.copy(t):Io.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(ea,Io,this.up):Wn.lookAt(Io,ea,this.up),this.quaternion.setFromRotationMatrix(Wn),n&&(Wn.extractRotation(n.matrixWorld),sr.setFromRotationMatrix(Wn),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),rr.child=t,this.dispatchEvent(rr),rr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new D(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ee=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Ch(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=Eu(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ch(a,r,t+1/3),this.g=Ch(a,r,t),this.b=Ch(a,r,t-1/3)}return fe.colorSpaceToWorking(this,n),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=Xf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return fe.workingToColorSpace(Ei.copy(this),t),Math.round(ue(Ei.r*255,0,255))*65536+Math.round(ue(Ei.g*255,0,255))*256+Math.round(ue(Ei.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ei.copy(this),e);let i=Ei.r,n=Ei.g,r=Ei.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=ai){fe.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,i=Ei.g,n=Ei.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Lo);let i=fa(ds.h,Lo.h,e),n=fa(ds.s,Lo.s,e),r=fa(ds.l,Lo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new yt;yt.NAMES=Xf;var Sa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ar=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fn=new D,Xn=new D,Ph=new D,qn=new D,ar=new D,or=new D,Od=new D,Ih=new D,Lh=new D,Dh=new D,Nh=new We,Uh=new We,Fh=new We,$n=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),fn.subVectors(t,e),n.cross(fn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){fn.subVectors(n,e),Xn.subVectors(i,e),Ph.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(Xn),l=fn.dot(Ph),c=Xn.dot(Xn),h=Xn.dot(Ph),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,i),Fh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Nh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(t,e,i,n){return fn.subVectors(i,e),Xn.subVectors(t,e),fn.cross(Xn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),fn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ar.subVectors(n,i),or.subVectors(r,i),Ih.subVectors(t,i);let l=ar.dot(Ih),c=or.dot(Ih);if(l<=0&&c<=0)return e.copy(i);Lh.subVectors(t,n);let h=ar.dot(Lh),d=or.dot(Lh);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ar,a);Dh.subVectors(t,r);let f=ar.dot(Dh),p=or.dot(Dh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(or,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Od.subVectors(r,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(Od,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),No.subVectors(this.max,ia),lr.subVectors(t.a,ia),cr.subVectors(t.b,ia),hr.subVectors(t.c,ia),fs.subVectors(cr,lr),ps.subVectors(hr,cr),Fs.subVectors(lr,hr);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Fs.z,Fs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Fs.z,0,-Fs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Fs.y,Fs.x,0];return!Oh(e,lr,cr,hr,No)||(e=[1,0,0,0,1,0,0,0,1],!Oh(e,lr,cr,hr,No))?!1:(Uo.crossVectors(fs,ps),e=[Uo.x,Uo.y,Uo.z],Oh(e,lr,cr,hr,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,Do=new Rn,lr=new D,cr=new D,hr=new D,fs=new D,ps=new D,Fs=new D,ia=new D,No=new D,Uo=new D,Os=new D;function Oh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Os.fromArray(s,r);let o=n.x*Math.abs(Os.x)+n.y*Math.abs(Os.y)+n.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ni=new D,Fo=new ct,lm=0,de=class extends An{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Au(t,this.array)}};var Ea=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ta=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},cm=new Rn,na=new D,Bh=new D,jn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(na,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Bh)),this.expandByPoint(na.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hm=0,tn=new Me,zh=new si,ur=new D,Xi=new Rn,sa=new Rn,pi=new D,pe=class s extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(U0(t)?Ta:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(pi.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(pi),pi.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(pi)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(pi.addVectors(Xi.min,sa.min),Xi.expandByPoint(pi),pi.addVectors(Xi.max,sa.max),Xi.expandByPoint(pi)):(Xi.expandByPoint(sa.min),Xi.expandByPoint(sa.max))}Xi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(t,c),pi.add(ur)),n=Math.max(n,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new D,l[N]=new D;let h=new D,d=new D,u=new D,f=new ct,p=new ct,x=new ct,m=new D,g=new D;function v(N,L,U){c[N]=c[L]=c[U]=1,h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(z),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(z),o[N].add(m),o[L].add(m),o[U].add(m),l[N].add(g),l[L].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,L=M.length;N<L;++N){let U=M[N],z=U.start,B=U.count;for(let A=z,O=z+B;A<O;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new D,E=new D,T=new D,y=new D;function b(N){T.fromBufferAttribute(n,N),y.copy(T);let L=o[N];_.copy(L),_.sub(T.multiplyScalar(T.dot(L))).normalize(),E.crossVectors(y,L);let z=E.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,z)}for(let N=0,L=i.count;N<L;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new de(u,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Bd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ns()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ii=new D,Rr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyMatrix4(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyNormalMatrix(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.transformDirection(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Au(t,this.data.array)}},kh=new D,um=new D,dm=new ie,mn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=kh.subVectors(i,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(kh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dm.getNormalMatrix(t),n=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fm=0,Cn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Ts,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=hu,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pn=class extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,ra=new D,fr=new D,pr=new D,mr=new ct,aa=new ct,qf=new Me,Oo=new D,oa=new D,Bo=new D,zd=new ct,Hh=new ct,kd=new ct,xn=class extends si{constructor(t=new Pn){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wa(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Rr(i,3,0,!1)),dr.setAttribute("uv",new Rr(i,2,3,!1))}this.geometry=dr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;zo(Oo.set(-.5,-.5,0),pr,a,fr,n,r),zo(oa.set(.5,-.5,0),pr,a,fr,n,r),zo(Bo.set(.5,.5,0),pr,a,fr,n,r),zd.set(0,0),Hh.set(1,0),kd.set(1,1);let o=t.ray.intersectTriangle(Oo,oa,Bo,!1,ra);if(o===null&&(zo(oa.set(-.5,.5,0),pr,a,fr,n,r),Hh.set(0,1),o=t.ray.intersectTriangle(Oo,Bo,oa,!1,ra),o===null))return;let l=t.ray.origin.distanceTo(ra);l<t.near||l>t.far||e.push({distance:l,point:ra.clone(),uv:$n.getInterpolation(ra,Oo,oa,Bo,zd,Hh,kd,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function zo(s,t,e,i,n,r){mr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(aa.x=r*mr.x-n*mr.y,aa.y=n*mr.x+r*mr.y):aa.copy(mr),s.copy(t),s.x+=aa.x,s.y+=aa.y,s.applyMatrix4(qf)}var Zn=new D,Gh=new D,ko=new D,Ho=new D,Aa=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Gh.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ko),o=Ho.dot(this.direction),l=-Ho.dot(ko),c=Ho.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Gh).addScaledVector(ko,u),f}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);let i=Zn.dot(this.direction),n=Zn.dot(Zn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(l),E=Math.abs(c),T=Math.abs(h),y,b,N,L,U,z,B,A,O,V,H,q;if(_>=E&&_>=T?(N=l,z=d,O=p,q=g,l>=0?(y=c,b=h,L=u,U=f,B=x,A=m,V=v,H=M):(y=h,b=c,L=f,U=u,B=m,A=x,V=M,H=v)):E>=T?(N=c,z=u,O=x,q=v,c>=0?(y=h,b=l,L=f,U=d,B=m,A=p,V=M,H=g):(y=l,b=h,L=d,U=f,B=p,A=m,V=g,H=M)):(N=h,z=f,O=m,q=M,h>=0?(y=l,b=c,L=d,U=u,B=p,A=x,V=g,H=v):(y=c,b=l,L=u,U=d,B=x,A=p,V=v,H=g)),N===0)return null;let X=y/N,Y=b/N,tt=1/N,Rt=L-X*z,zt=U-Y*z,et=B-X*O,xt=A-Y*O,Ut=V-X*q,kt=H-Y*q,bt=Ut*xt-kt*et,Gt=Rt*kt-zt*Ut,Te=et*zt-xt*Rt;if(n){if(bt<0||Gt<0||Te<0)return null}else if((bt<0||Gt<0||Te<0)&&(bt>0||Gt>0||Te>0))return null;let Yt=bt+Gt+Te;if(Yt===0)return null;let te=tt*(bt*z+Gt*O+Te*q);return(Yt>0?te<0:te>0)?null:this.at(te/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hd=new Me,Bs=new Aa,Go=new jn,Gd=new D,Vo=new D,Wo=new D,Xo=new D,Vh=new D,qo=new D,Vd=new D,Yo=new D,Dt=class extends si{constructor(t=new pe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Vh.fromBufferAttribute(d,t),a?qo.addScaledVector(Vh,h):qo.addScaledVector(Vh.sub(e),h))}e.add(qo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Go.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Go,Gd)===null||Bs.origin.distanceToSquared(Gd)>(t.far-t.near)**2))&&(Hd.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let T=o.getX(_),y=o.getX(_+1),b=o.getX(_+2);n=Zo(this,g,t,i,c,h,d,T,y,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=Zo(this,a,t,i,c,h,d,v,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let T=_,y=_+1,b=_+2;n=Zo(this,g,t,i,c,h,d,T,y,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;n=Zo(this,a,t,i,c,h,d,v,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function pm(s,t,e,i,n,r,a,o){let l;if(t.side===ti?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Es,o),l===null)return null;Yo.copy(o),Yo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:s}}function Zo(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Vo),s.getVertexPosition(l,Wo),s.getVertexPosition(c,Xo);let h=pm(s,t,e,i,Vo,Wo,Xo,Vd);if(h){let d=new D;$n.getBarycoord(Vd,Vo,Wo,Xo,d),n&&(h.uv=$n.getInterpolatedAttribute(n,o,l,c,d,new ct)),r&&(h.uv1=$n.getInterpolatedAttribute(r,o,l,c,d,new ct)),a&&(h.normal=$n.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};$n.getNormal(Vo,Wo,Xo,u.normal),h.face=u,h.barycoord=d}return h}var ks=class extends Li{constructor(t=null,e=1,i=1,n,r,a,o,l,c=mi,h=mi,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends de{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Me,Wd=new Me,$o=[],Xd=new Rn,mm=new Me,la=new Dt,ca=new jn,Ra=class extends Dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),Xd.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),ca.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,gr),Wd.multiplyMatrices(i,gr),la.matrixWorld=Wd,la.raycast(t,$o);for(let a=0,o=$o.length;a<o;a++){let l=$o[a];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(n*this.count),n,this.count,Xl,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new jn,gm=new ct(.5,.5),Jo=new D,xs=class{constructor(t=new mn,e=new mn,i=new mn,n=new mn,r=new mn,a=new mn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=en,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(n[0].setComponents(c-a,f-h,g-p,E-v).normalize(),n[1].setComponents(c+a,f+h,g+p,E+v).normalize(),n[2].setComponents(c+o,f+d,g+x,E+M).normalize(),n[3].setComponents(c-o,f-d,g-x,E-M).normalize(),i)n[4].setComponents(l,u,m,_).normalize(),n[5].setComponents(c-l,f-u,g-m,E-_).normalize();else if(n[4].setComponents(c-l,f-u,g-m,E-_).normalize(),e===en)n[5].setComponents(c+l,f+u,g+m,E+_).normalize();else if(e===br)n[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=gm.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Jo.x=n.normal.x>0?t.max.x:t.min.x,Jo.y=n.normal.y>0?t.max.y:t.min.y,Jo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new Me,vl=class s{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new xs),i[n].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new xs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var yl=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new Me,jh=new Aa,Ko=new jn,jo=new D,vs=class extends si{constructor(t=new pe,e=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(n),Ko.radius+=r,t.ray.intersectsSphere(Ko)===!1)return;Yd.copy(n).invert(),jh.copy(t.ray).applyMatrix4(Yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);jo.fromBufferAttribute(d,m),Zd(jo,m,l,n,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)jo.fromBufferAttribute(d,p),Zd(jo,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zd(s,t,e,i,n,r,a){let o=jh.distanceSqToPoint(s);if(o<e){let l=new D;jh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends Li{constructor(t=[],e=Zs,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends Li{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Li{constructor(t,e,i=vn,n,r,a,o=mi,l=mi,c,h=Kn,d=1){if(h!==Kn&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends Qn{constructor(t,e=vn,i=Zs,n,r,a=mi,o=mi,l,c=Kn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends Li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},be=class s extends pe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function p(x,m,g,v,M,_,E,T,y,b,N){let L=_/y,U=E/b,z=_/2,B=E/2,A=T/2,O=y+1,V=b+1,H=0,q=0,X=new D;for(let Y=0;Y<V;Y++){let tt=Y*U-B;for(let Rt=0;Rt<O;Rt++){let zt=Rt*L-z;X[x]=zt*v,X[m]=tt*M,X[g]=A,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(Rt/y),d.push(1-Y/b),H+=1}}for(let Y=0;Y<b;Y++)for(let tt=0;tt<y;tt++){let Rt=u+tt+O*Y,zt=u+tt+O*(Y+1),et=u+(tt+1)+O*(Y+1),xt=u+(tt+1)+O*Y;l.push(Rt,zt,xt),l.push(zt,et,xt),q+=6}o.addGroup(f,q,N),f+=q,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},La=class s extends pe{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=i*2+r,x=n+1,m=new D,g=new D;for(let v=0;v<=p;v++){let M=0,_=0,E=0,T=0;if(v<=i){let N=v/i,L=N*Math.PI/2;_=-h-t*Math.cos(L),E=t*Math.sin(L),T=-t*Math.cos(L),M=N*d}else if(v<=i+r){let N=(v-i)/r;_=-h+N*e,E=t,T=0,M=d+N*u}else{let N=(v-i-r)/i,L=N*Math.PI/2;_=h+t*Math.sin(L),E=t*Math.cos(L),T=t*Math.sin(L),M=d+u+N*d}let y=Math.max(0,Math.min(1,M/f)),b=0;v===0?b=.5/n:v===p&&(b=-.5/n);for(let N=0;N<=n;N++){let L=N/n,U=L*Math.PI*2,z=Math.sin(U),B=Math.cos(U);g.x=-E*B,g.y=_,g.z=E*z,o.push(g.x,g.y,g.z),m.set(-E*B,T,E*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+b,y)}if(v>0){let N=(v-1)*x;for(let L=0;L<n;L++){let U=N+L,z=N+L+1,B=v*x+L,A=v*x+L+1;a.push(U,z,B),a.push(z,A,B)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},oi=class s extends pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class s extends pe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function v(){let _=new D,E=new D,T=0,y=(e-t)/i;for(let b=0;b<=r;b++){let N=[],L=b/r,U=L*(e-t)+t;for(let z=0;z<=n;z++){let B=z/n,A=B*l+o,O=Math.sin(A),V=Math.cos(A);E.x=U*O,E.y=-L*i+m,E.z=U*V,d.push(E.x,E.y,E.z),_.set(O,y,V).normalize(),u.push(_.x,_.y,_.z),f.push(B,1-L),N.push(p++)}x.push(N)}for(let b=0;b<n;b++)for(let N=0;N<r;N++){let L=x[N][b],U=x[N+1][b],z=x[N+1][b+1],B=x[N][b+1];(t>0||N!==0)&&(h.push(L,U,B),T+=3),(e>0||N!==r-1)&&(h.push(U,z,B),T+=3)}c.addGroup(g,T,0),g+=T}function M(_){let E=p,T=new ct,y=new D,b=0,N=_===!0?t:e,L=_===!0?1:-1;for(let z=1;z<=n;z++)d.push(0,m*L,0),u.push(0,L,0),f.push(.5,.5),p++;let U=p;for(let z=0;z<=n;z++){let A=z/n*l+o,O=Math.cos(A),V=Math.sin(A);y.x=N*V,y.y=m*L,y.z=N*O,d.push(y.x,y.y,y.z),u.push(0,L,0),T.x=O*.5+.5,T.y=V*.5*L+.5,f.push(T.x,T.y),p++}for(let z=0;z<n;z++){let B=E+z,A=U+z;_===!0?h.push(A,A+1,B):h.push(A+1,A,B),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ai=class s extends wi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pr=class s extends pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new D,_=new D,E=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],_),f(e[T+2],E),l(M,_,E,v)}function l(v,M,_,E){let T=E+1,y=[];for(let b=0;b<=T;b++){y[b]=[];let N=v.clone().lerp(_,b/T),L=M.clone().lerp(_,b/T),U=T-b;for(let z=0;z<=U;z++)z===0&&b===T?y[b][z]=N:y[b][z]=N.clone().lerp(L,z/U)}for(let b=0;b<T;b++)for(let N=0;N<2*(T-b)-1;N++){let L=Math.floor(N/2);N%2===0?(u(y[b][L+1]),u(y[b+1][L]),u(y[b][L])):(u(y[b][L+1]),u(y[b+1][L+1]),u(y[b+1][L]))}}function c(v){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(_,1-E)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],E=a[v+4],T=Math.max(M,_,E),y=Math.min(M,_,E);T>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new D,M=new D,_=new D,E=new D,T=new ct,y=new ct,b=new ct;for(let N=0,L=0;N<r.length;N+=9,L+=6){v.set(r[N+0],r[N+1],r[N+2]),M.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),T.set(a[L+0],a[L+1]),y.set(a[L+2],a[L+3]),b.set(a[L+4],a[L+5]),E.copy(v).add(M).add(_).divideScalar(3);let U=m(E);x(T,L+0,v,U),x(y,L+2,M,U),x(b,L+4,_,U)}}function x(v,M,_,E){E<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Da=class s extends Pr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ct:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,n=[],r=[],a=[],o=new D,l=new Me;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends qi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_l=class extends Ir{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var $d=new D,Jd=new D,Wh=new Ru,Xh=new Ru,qh=new Ru,Lr=class extends qi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Jd.subVectors(n[0],n[1]).add(n[0]),c=Jd);let d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:($d.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Wh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Xh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),qh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),qh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Wh.calc(l),Xh.calc(l),qh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function xm(s,t){let e=1-s;return e*e*t}function vm(s,t){return 2*(1-s)*s*t}function ym(s,t){return s*s*t}function pa(s,t,e,i){return xm(s,t)+vm(s,e)+ym(s,i)}function _m(s,t){let e=1-s;return e*e*e*t}function Mm(s,t){let e=1-s;return 3*e*e*s*t}function bm(s,t){return 3*(1-s)*s*s*t}function Sm(s,t){return s*s*s*t}function ma(s,t,e,i,n){return _m(s,t)+Mm(s,e)+bm(s,i)+Sm(s,n)}var Na=class extends qi{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,n.x,r.x,a.x,o.x),ma(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends qi{constructor(t=new D,e=new D,i=new D,n=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,n.x,r.x,a.x,o.x),ma(t,n.y,r.y,a.y,o.y),ma(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends qi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends qi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends qi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,n.x,r.x,a.x),pa(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends qi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,n.x,r.x,a.x),pa(t,n.y,r.y,a.y),pa(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Kd(o,l.x,c.x,h.x,d.x),Kd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ct().fromArray(n))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:Lr,CubicBezierCurve:Na,CubicBezierCurve3:Ml,EllipseCurve:Ir,LineCurve:Ua,LineCurve3:bl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),El=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Sl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ys=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ua(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Fa(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Na(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ba(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ir(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends ys{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ys().fromJSON(n))}return this}};function Em(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Yf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Cm(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<n;u+=e){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return za(r,a,e,o,l,c,0),a}function Yf(s,t,e,i,n){let r;if(n===km(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=jd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=jd(a/i|0,s[a],s[a+1],r);return r&&Dr(r,r.next)&&(Ha(r),r=r.next),r}function Gs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Dr(e,e.next)||$e(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function za(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Nm(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?wm(s,i,n,r):Tm(s)){t.push(l.i,s.i,c.i),Ha(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Am(Gs(s),t),za(s,t,e,i,n,r,2)):a===2&&Rm(s,t,e,i,n,r):za(Gs(s),t,e,i,n,r,1);break}}}function Tm(s){let t=s.prev,e=s,i=s.next;if($e(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),d=Math.min(o,l,c),u=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ha(n,o,r,l,a,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wm(s,t,e,i){let n=s.prev,r=s,a=s.next;if($e(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=Qh(f,p,t,e,i),v=Qh(x,m,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&ha(o,h,l,d,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&ha(o,h,l,d,c,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&ha(o,h,l,d,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&ha(o,h,l,d,c,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Am(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Dr(i,n)&&$f(i,e,e.next,n)&&ka(i,n)&&ka(n,i)&&(t.push(i.i,e.i,n.i),Ha(e),Ha(e.next),e=s=n),e=e.next}while(e!==s);return Gs(e)}function Rm(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Om(a,o)){let l=Jf(a,o);a=Gs(a,a.next),l=Gs(l,l.next),za(a,t,e,i,n,r,0),za(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Cm(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Yf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Fm(c))}n.sort(Pm);for(let r=0;r<n.length;r++)e=Im(n[r],e);return e}function Pm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Im(s,t){let e=Lm(s,t);if(!e)return t;let i=Jf(e,s);return Gs(i,i.next),Gs(e,e.next)}function Lm(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Dr(s,e))return e;do{if(Dr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Zf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);ka(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Dm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Dm(s,t){return $e(s.prev,s,t.prev)<0&&$e(t.next,s,s.next)<0}function Nm(s,t,e,i){let n=s;do n.z===0&&(n.z=Qh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Um(n)}function Um(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Qh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Fm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ha(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Zf(s,t,e,i,n,r,a,o)}function Om(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Bm(s,t)&&(ka(s,t)&&ka(t,s)&&zm(s,t)&&($e(s.prev,s,t.prev)||$e(s,t.prev,t))||Dr(s,t)&&$e(s.prev,s,s.next)>0&&$e(t.prev,t,t.next)>0)}function $e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Dr(s,t){return s.x===t.x&&s.y===t.y}function $f(s,t,e,i){let n=tl($e(s,t,e)),r=tl($e(s,t,i)),a=tl($e(e,i,s)),o=tl($e(e,i,t));return!!(n!==r&&a!==o||n===0&&Qo(s,e,t)||r===0&&Qo(s,i,t)||a===0&&Qo(e,s,i)||o===0&&Qo(e,t,i))}function Qo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function tl(s){return s>0?1:s<0?-1:0}function Bm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$f(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ka(s,t){return $e(s.prev,s,s.next)<0?$e(s,t,s.next)>=0&&$e(s,s.prev,t)>=0:$e(s,t,s.prev)<0||$e(s,s.next,t)<0}function zm(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Jf(s,t){let e=tu(s.i,s.x,s.y),i=tu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jd(s,t,e,i){let n=tu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var eu=class{static triangulate(t,e,i=2){return Em(t,e,i)}},wn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Qd(t),tf(i,t);let a=t.length;e.forEach(Qd);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,tf(i,e[l]);let o=eu.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function tf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var In=class s extends pe{constructor(t=new Di([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(n,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Hm,M,_=!1,E,T,y,b;if(g){M=g.getSpacedPoints(h),_=!0,u=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ft),T=new D,y=new D,b=new D}u||(m=0,f=0,p=0,x=0);let N=o.extractPoints(c),L=N.shape,U=N.holes;if(!wn.isClockWise(L)){L=L.reverse();for(let ft=0,Et=U.length;ft<Et;ft++){let wt=U[ft];wn.isClockWise(wt)&&(U[ft]=wt.reverse())}}function B(ft){let wt=10000000000000001e-36,Bt=ft[0];for(let Pt=1;Pt<=ft.length;Pt++){let Kt=Pt%ft.length,P=ft[Kt],I=P.x-Bt.x,W=P.y-Bt.y,Z=I*I+W*W,R=Math.max(Math.abs(P.x),Math.abs(P.y),Math.abs(Bt.x),Math.abs(Bt.y)),ht=wt*R*R;if(Z<=ht){ft.splice(Kt,1),Pt--;continue}Bt=P}}B(L),U.forEach(B);let A=U.length,O=L;for(let ft=0;ft<A;ft++){let Et=U[ft];L=L.concat(Et)}function V(ft,Et,wt){return Et||Qt("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Et,wt)}let H=L.length;function q(ft,Et,wt){let Bt,Pt,Kt,P=ft.x-Et.x,I=ft.y-Et.y,W=wt.x-ft.x,Z=wt.y-ft.y,R=P*P+I*I,ht=P*Z-I*W;if(Math.abs(ht)>Number.EPSILON){let it=Math.sqrt(R),vt=Math.sqrt(W*W+Z*Z),J=Et.x-I/it,St=Et.y+P/it,at=wt.x-Z/vt,pt=wt.y+W/vt,C=((at-J)*Z-(pt-St)*W)/(P*Z-I*W);Bt=J+P*C-ft.x,Pt=St+I*C-ft.y;let S=Bt*Bt+Pt*Pt;if(S<=2)return new ct(Bt,Pt);Kt=Math.sqrt(S/2)}else{let it=!1;P>Number.EPSILON?W>Number.EPSILON&&(it=!0):P<-Number.EPSILON?W<-Number.EPSILON&&(it=!0):Math.sign(I)===Math.sign(Z)&&(it=!0),it?(Bt=-I,Pt=P,Kt=Math.sqrt(R)):(Bt=P,Pt=I,Kt=Math.sqrt(R/2))}return new ct(Bt/Kt,Pt/Kt)}let X=[];for(let ft=0,Et=O.length,wt=Et-1,Bt=ft+1;ft<Et;ft++,wt++,Bt++)wt===Et&&(wt=0),Bt===Et&&(Bt=0),X[ft]=q(O[ft],O[wt],O[Bt]);let Y=[],tt,Rt=X.concat();for(let ft=0,Et=A;ft<Et;ft++){let wt=U[ft];tt=[];for(let Bt=0,Pt=wt.length,Kt=Pt-1,P=Bt+1;Bt<Pt;Bt++,Kt++,P++)Kt===Pt&&(Kt=0),P===Pt&&(P=0),tt[Bt]=q(wt[Bt],wt[Kt],wt[P]);Y.push(tt),Rt=Rt.concat(tt)}let zt;if(m===0)zt=wn.triangulateShape(O,U);else{let ft=[],Et=[];for(let wt=0;wt<m;wt++){let Bt=wt/m,Pt=f*Math.cos(Bt*Math.PI/2),Kt=p*Math.sin(Bt*Math.PI/2)+x;for(let P=0,I=O.length;P<I;P++){let W=V(O[P],X[P],Kt);Gt(W.x,W.y,-Pt),Bt===0&&ft.push(W)}for(let P=0,I=A;P<I;P++){let W=U[P];tt=Y[P];let Z=[];for(let R=0,ht=W.length;R<ht;R++){let it=V(W[R],tt[R],Kt);Gt(it.x,it.y,-Pt),Bt===0&&Z.push(it)}Bt===0&&Et.push(Z)}}zt=wn.triangulateShape(ft,Et)}let et=zt.length,xt=p+x;for(let ft=0;ft<H;ft++){let Et=u?V(L[ft],Rt[ft],xt):L[ft];_?(y.copy(E.normals[0]).multiplyScalar(Et.x),T.copy(E.binormals[0]).multiplyScalar(Et.y),b.copy(M[0]).add(y).add(T),Gt(b.x,b.y,b.z)):Gt(Et.x,Et.y,0)}for(let ft=1;ft<=h;ft++)for(let Et=0;Et<H;Et++){let wt=u?V(L[Et],Rt[Et],xt):L[Et];_?(y.copy(E.normals[ft]).multiplyScalar(wt.x),T.copy(E.binormals[ft]).multiplyScalar(wt.y),b.copy(M[ft]).add(y).add(T),Gt(b.x,b.y,b.z)):Gt(wt.x,wt.y,d/h*ft)}for(let ft=m-1;ft>=0;ft--){let Et=ft/m,wt=f*Math.cos(Et*Math.PI/2),Bt=p*Math.sin(Et*Math.PI/2)+x;for(let Pt=0,Kt=O.length;Pt<Kt;Pt++){let P=V(O[Pt],X[Pt],Bt);Gt(P.x,P.y,d+wt)}for(let Pt=0,Kt=U.length;Pt<Kt;Pt++){let P=U[Pt];tt=Y[Pt];for(let I=0,W=P.length;I<W;I++){let Z=V(P[I],tt[I],Bt);_?Gt(Z.x,Z.y+M[h-1].y,M[h-1].x+wt):Gt(Z.x,Z.y,d+wt)}}}Ut(),kt();function Ut(){let ft=n.length/3;if(u){let Et=0,wt=H*Et;for(let Bt=0;Bt<et;Bt++){let Pt=zt[Bt];Te(Pt[2]+wt,Pt[1]+wt,Pt[0]+wt)}Et=h+m*2,wt=H*Et;for(let Bt=0;Bt<et;Bt++){let Pt=zt[Bt];Te(Pt[0]+wt,Pt[1]+wt,Pt[2]+wt)}}else{for(let Et=0;Et<et;Et++){let wt=zt[Et];Te(wt[2],wt[1],wt[0])}for(let Et=0;Et<et;Et++){let wt=zt[Et];Te(wt[0]+H*h,wt[1]+H*h,wt[2]+H*h)}}i.addGroup(ft,n.length/3-ft,0)}function kt(){let ft=n.length/3,Et=0;bt(O,Et),Et+=O.length;for(let wt=0,Bt=U.length;wt<Bt;wt++){let Pt=U[wt];bt(Pt,Et),Et+=Pt.length}i.addGroup(ft,n.length/3-ft,1)}function bt(ft,Et){let wt=ft.length;for(;--wt>=0;){let Bt=wt,Pt=wt-1;Pt<0&&(Pt=ft.length-1);for(let Kt=0,P=h+m*2;Kt<P;Kt++){let I=H*Kt,W=H*(Kt+1),Z=Et+Bt+I,R=Et+Pt+I,ht=Et+Pt+W,it=Et+Bt+W;Yt(Z,R,ht,it)}}}function Gt(ft,Et,wt){l.push(ft),l.push(Et),l.push(wt)}function Te(ft,Et,wt){te(ft),te(Et),te(wt);let Bt=n.length/3,Pt=v.generateTopUV(i,n,Bt-3,Bt-2,Bt-1);re(Pt[0]),re(Pt[1]),re(Pt[2])}function Yt(ft,Et,wt,Bt){te(ft),te(Et),te(Bt),te(Et),te(wt),te(Bt);let Pt=n.length/3,Kt=v.generateSideWallUV(i,n,Pt-6,Pt-3,Pt-2,Pt-1);re(Kt[0]),re(Kt[1]),re(Kt[3]),re(Kt[1]),re(Kt[2]),re(Kt[3])}function te(ft){n.push(l[ft*3+0]),n.push(l[ft*3+1]),n.push(l[ft*3+2])}function re(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Sl[n.type]().fromJSON(n)),new s(i,t.options)}},Hm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-p),new ct(x,1-g)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-p),new ct(m,1-g)]}};function Gm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nn=class s extends Pr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ln=class s extends pe{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ue(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,u=new ct,f=new D,p=new D,x=new D,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=i+v*h*n,_=Math.sin(M),E=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*_,d.y=t[T].y,d.z=t[T].x*E,a.push(d.x,d.y,d.z),u.x=v/e,u.y=T/(t.length-1),o.push(u.x,u.y);let y=l[3*T+0]*_,b=l[3*T+1],N=l[3*T+0]*E;c.push(y,b,N)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,E=_,T=_+t.length,y=_+t.length+1,b=_+1;r.push(E,T,b),r.push(y,b,T)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Oi=class s extends Pr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Xe=class s extends pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let _=M*d-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;f.push(M,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},_s=class s extends pe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new D,p=new ct;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,M=v,_=v+i+1,E=v+i+2,T=v+1;o.push(M,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vs=class s extends pe{constructor(t=new Di([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new qt(n,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(a,2));function c(h){let d=n.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;wn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];wn.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=wn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],M=v[0]+d,_=v[1]+d,E=v[2]+d;i.push(M,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vm(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function Vm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var ri=class s extends pe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,_=a+M*o,E=t*Math.cos(_),T=Math.sqrt(t*t-E*E),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let N=b/e,L=n+N*r;d.x=-T*Math.cos(L),d.y=E,d.z=T*Math.sin(L),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(N+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(M,_,T),(g!==i-1||l<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ri=class s extends pe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let v=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ga=class s extends pe{constructor(t=new Oa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ct,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let T=0;T<=n;T++){let y=T/n*Math.PI*2,b=Math.sin(y),N=-Math.cos(y);l.x=N*_.x+b*E.x,l.y=N*_.y+b*E.y,l.z=N*_.z+b*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=n;_++){let E=(n+1)*(M-1)+(_-1),T=(n+1)*M+(_-1),y=(n+1)*M+_,b=(n+1)*(M-1)+_;p.push(E,T,b),p.push(T,y,b)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=n;_++)c.x=M/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Js(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ef(n))n.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ef(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ci(s){let t={};for(let e=0;e<s.length;e++){let i=Js(s[e]);for(let n in i)t[n]=i[n]}return t}function ef(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Zi={clone:Js,merge:Ci},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new We().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nr=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Je=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tl=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function el(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ms=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Ms{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,o=2*e-i;break;case Kh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:a=t,l=2*i-e;break;case Kh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+_*a[d+E];return r}},Rl=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Cl=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends Ms{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],M=d[g+1],_=t*u+p*2,E=h[_],T=h[_+1],y=Zm(i,e,v,E,n);r[p]=Kf(y,x,M,T,m)}return r}};function Kf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ym(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Zm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Kf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ym(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),el(t.settings)&&(i.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;el(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;el(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&F0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,el(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function sf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=pl;var bs=class extends Yi{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ga;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};Il.prototype.ValueTypeName="color";var Ll=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};Ll.prototype.ValueTypeName="number";var Dl=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Yi{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ga;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};Nl.prototype.ValueTypeName="vector";var Ul=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Ul,Fl=class{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wa=class extends Ur{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yh=new Me,rf=new D,af=new D,Xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new D,nl=new Fi,En=new D,qa=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,nl,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(il,nl,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new D,of=new ct,lf=new ct,Ti=class extends qa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,of,lf),e.subVectors(lf,of)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(da*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var iu=class extends Xa{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}},Ya=class extends Ur{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ws=class extends qa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends Xa{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vr=-90,yr=1,Fr=class extends si{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ti(vr,yr,t,e);n.layers=this.layers,this.add(n);let r=new Ti(vr,yr,t,e);r.layers=this.layers,this.add(r);let a=new Ti(vr,yr,t,e);a.layers=this.layers,this.add(a);let o=new Ti(vr,yr,t,e);o.layers=this.layers,this.add(o);let l=new Ti(vr,yr,t,e);l.layers=this.layers,this.add(l);let c=new Ti(vr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ol=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},$a=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=$m.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $m(){this._document.hidden===!1&&this.reset()}var Pu="\\[\\]\\.:\\/",Jm=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",Km="[^"+Pu.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Iu),Qm=/(WCOD+)?/.source.replace("WCOD",Km),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),ig=new RegExp("^"+jm+Qm+tg+eg+"$"),ng=["material","materials","bones","map"],su=class{constructor(t,e,i){let n=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=su;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var Ou=class Ou{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Ou.prototype.isMatrix2=!0;var ru=Ou;function Lu(s,t,e,i){let n=sg(i);switch(e){case xu:return s*t;case Xl:return s*t/n.components*n.byteLength;case ql:return s*t/n.components*n.byteLength;case ws:return s*t*2/n.components*n.byteLength;case Yl:return s*t*2/n.components*n.byteLength;case vu:return s*t*3/n.components*n.byteLength;case yn:return s*t*4/n.components*n.byteLength;case Zl:return s*t*4/n.components*n.byteLength;case no:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:case jl:return Math.max(s,16)*Math.max(t,8)/4;case $l:case Kl:return Math.max(s,8)*Math.max(t,8)/2;case Ql:case tc:case ic:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ec:case oo:case sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case yc:case _c:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bc:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case lo:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(s){switch(s){case Bi:case fu:return{byteLength:1,components:1};case zr:case pu:case li:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case vn:case Gl:case sn:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _p(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function cg(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ex=`#ifdef USE_ENVMAP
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
#endif`,ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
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
#endif`,ox=`uniform sampler2D dfgLUT;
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
}`,lx=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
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
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform float backgroundBlurriness;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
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
}`,gv=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define NORMAL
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
}`,Iv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,Dv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
}`,Uv=`#define TOON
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
}`,Fv=`#define TOON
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
}`,Ov=`uniform float size;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,Hv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:dg,alphamap_pars_fragment:fg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:vg,batching_vertex:yg,begin_vertex:_g,beginnormal_vertex:Mg,bsdfs:bg,iridescence_fragment:Sg,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Pg,color_pars_vertex:Ig,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:zg,colorspace_pars_fragment:kg,envmap_fragment:Hg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:ex,envmap_vertex:Xg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:$g,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:Kg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:tx,lights_toon_fragment:ix,lights_toon_pars_fragment:nx,lights_phong_fragment:sx,lights_phong_pars_fragment:rx,lights_physical_fragment:ax,lights_physical_pars_fragment:ox,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:hx,lightprobes_pars_fragment:ux,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:xx,map_particle_fragment:vx,map_particle_pars_fragment:yx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:Mx,morphinstance_vertex:bx,morphcolor_vertex:Sx,morphnormal_vertex:Ex,morphtarget_pars_vertex:Tx,morphtarget_vertex:wx,normal_fragment_begin:Ax,normal_fragment_maps:Rx,normal_pars_fragment:Cx,normal_pars_vertex:Px,normal_vertex:Ix,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:zx,project_vertex:kx,dithering_fragment:Hx,dithering_pars_fragment:Gx,roughnessmap_fragment:Vx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:$x,skinning_pars_vertex:Jx,skinning_vertex:Kx,skinnormal_vertex:jx,specularmap_fragment:Qx,specularmap_pars_fragment:tv,tonemapping_fragment:ev,tonemapping_pars_fragment:iv,transmission_fragment:nv,transmission_pars_fragment:sv,uv_pars_fragment:rv,uv_pars_vertex:av,uv_vertex:ov,worldpos_vertex:lv,background_vert:cv,background_frag:hv,backgroundCube_vert:uv,backgroundCube_frag:dv,cube_vert:fv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distance_vert:xv,distance_frag:vv,equirect_vert:yv,equirect_frag:_v,linedashed_vert:Mv,linedashed_frag:bv,meshbasic_vert:Sv,meshbasic_frag:Ev,meshlambert_vert:Tv,meshlambert_frag:wv,meshmatcap_vert:Av,meshmatcap_frag:Rv,meshnormal_vert:Cv,meshnormal_frag:Pv,meshphong_vert:Iv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:Nv,meshtoon_vert:Uv,meshtoon_frag:Fv,points_vert:Ov,points_frag:Bv,shadow_vert:zv,shadow_frag:kv,sprite_vert:Hv,sprite_frag:Gv},Nt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Un={basic:{uniforms:Ci([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Ci([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Ci([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Ci([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Ci([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Ci([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Ci([Nt.points,Nt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Ci([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Ci([Nt.common,Nt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Ci([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Ci([Nt.sprite,Nt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Ci([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Ci([Nt.lights,Nt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Un.physical={uniforms:Ci([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Ac={r:0,b:0,g:0},Vv=new Me,Mp=new ie;Mp.set(-1,0,0,0,1,0,0,0,1);function Wv(s,t,e,i,n,r){let a=new yt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(v){let M=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new Dt(new be(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Js(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=fe.getTransfer(_.colorSpace)!==we,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Dt(new Xe(2,2),new Ce({name:"BackgroundMaterial",uniforms:Js(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Ac,Cu(s)),e.buffers.color.setClear(Ac.r,Ac.g,Ac.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Xv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(U,z,B,A,O){let V=!1,H=d(U,A,B,z);r!==H&&(r=H,c(r.object)),V=f(U,A,B,O),V&&p(U,A,B,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(U,z,B,A),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function d(U,z,B,A){let O=A.wireframe===!0,V=i[z.id];V===void 0&&(V={},i[z.id]=V);let H=U.isInstancedMesh===!0?U.id:0,q=V[H];q===void 0&&(q={},V[H]=q);let X=q[B.id];X===void 0&&(X={},q[B.id]=X);let Y=X[O];return Y===void 0&&(Y=u(l()),X[O]=Y),Y}function u(U){let z=[],B=[],A=[];for(let O=0;O<e;O++)z[O]=0,B[O]=0,A[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:B,attributeDivisors:A,object:U,attributes:{},index:null}}function f(U,z,B,A){let O=r.attributes,V=z.attributes,H=0,q=B.getAttributes();for(let X in q)if(q[X].location>=0){let tt=O[X],Rt=V[X];if(Rt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Rt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Rt=U.instanceColor)),tt===void 0||tt.attribute!==Rt||Rt&&tt.data!==Rt.data)return!0;H++}return r.attributesNum!==H||r.index!==A}function p(U,z,B,A){let O={},V=z.attributes,H=0,q=B.getAttributes();for(let X in q)if(q[X].location>=0){let tt=V[X];tt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));let Rt={};Rt.attribute=tt,tt&&tt.data&&(Rt.data=tt.data),O[X]=Rt,H++}r.attributes=O,r.attributesNum=H,r.index=A}function x(){let U=r.newAttributes;for(let z=0,B=U.length;z<B;z++)U[z]=0}function m(U){g(U,0)}function g(U,z){let B=r.newAttributes,A=r.enabledAttributes,O=r.attributeDivisors;B[U]=1,A[U]===0&&(s.enableVertexAttribArray(U),A[U]=1),O[U]!==z&&(s.vertexAttribDivisor(U,z),O[U]=z)}function v(){let U=r.newAttributes,z=r.enabledAttributes;for(let B=0,A=z.length;B<A;B++)z[B]!==U[B]&&(s.disableVertexAttribArray(B),z[B]=0)}function M(U,z,B,A,O,V,H){H===!0?s.vertexAttribIPointer(U,z,B,O,V):s.vertexAttribPointer(U,z,B,A,O,V)}function _(U,z,B,A){x();let O=A.attributes,V=B.getAttributes(),H=z.defaultAttributeValues;for(let q in V){let X=V[q];if(X.location>=0){let Y=O[q];if(Y===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let tt=Y.normalized,Rt=Y.itemSize,zt=t.get(Y);if(zt===void 0)continue;let et=zt.buffer,xt=zt.type,Ut=zt.bytesPerElement,kt=xt===s.INT||xt===s.UNSIGNED_INT||Y.gpuType===Gl;if(Y.isInterleavedBufferAttribute){let bt=Y.data,Gt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Te=Y.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Yt=0;Yt<X.locationSize;Yt++)g(X.location+Yt,bt.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)m(X.location+Yt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Yt=0;Yt<X.locationSize;Yt++)M(X.location+Yt,Rt/X.locationSize,xt,tt,Gt*Ut,(Te+Rt/X.locationSize*Yt)*Ut,kt)}else{if(Y.isInstancedBufferAttribute){for(let bt=0;bt<X.locationSize;bt++)g(X.location+bt,Y.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let bt=0;bt<X.locationSize;bt++)m(X.location+bt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let bt=0;bt<X.locationSize;bt++)M(X.location+bt,Rt/X.locationSize,xt,tt,Rt*Ut,Rt/X.locationSize*bt*Ut,kt)}}else if(H!==void 0){let tt=H[q];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(X.location,tt);break;case 3:s.vertexAttrib3fv(X.location,tt);break;case 4:s.vertexAttrib4fv(X.location,tt);break;default:s.vertexAttrib1fv(X.location,tt)}}}}v()}function E(){N();for(let U in i){let z=i[U];for(let B in z){let A=z[B];for(let O in A){let V=A[O];for(let H in V)h(V[H].object),delete V[H];delete A[O]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let z=i[U.id];for(let B in z){let A=z[B];for(let O in A){let V=A[O];for(let H in V)h(V[H].object),delete V[H];delete A[O]}}delete i[U.id]}function y(U){for(let z in i){let B=i[z];for(let A in B){let O=B[A];if(O[U.id]===void 0)continue;let V=O[U.id];for(let H in V)h(V[H].object),delete V[H];delete O[U.id]}}}function b(U){for(let z in i){let B=i[z],A=U.isInstancedMesh===!0?U.id:0,O=B[A];if(O!==void 0){for(let V in O){let H=O[V];for(let q in H)h(H[q].object),delete H[q];delete O[V]}delete B[A],Object.keys(B).length===0&&delete i[z]}}}function N(){L(),a=!0,r!==n&&(r=n,c(r.object))}function L(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function qv(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==yn&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Bi&&y!==sn&&!b&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:T}}function Zv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new mn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,u,M,f);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var uo=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ca(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new be(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:ts});r.uniforms.tEquirect.value=e;let a=new Dt(n,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=xi),new Fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Qf=256,$v=3,Jv=20,bp=256,Sp=16,Kv=3,jv=new D,Qv=new yt,Gr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Dt(new be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=jv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Qv));let m=new Fr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,Tu(t))}_fromTexture(t,e){t.mapping===Zs||t.mapping===Br?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=tp(t,!1,!1),i=Math.log2(t)-$v;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zs||t.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ty(),this._integrationMaterial=ey());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Kv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iy());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function tp(s,t,e){return new uo(s,{minFilter:es,generateMipmaps:t,type:li,colorSpace:xa,depthBuffer:e})}function fo(s,t,e){return new Ce({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:ti,blending:ts,depthTest:!1,depthWrite:!1})}function ty(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function ey(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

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
	`)}function iy(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jv}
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
	`)}function ep(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ny(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===zl||f===kl)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new uo(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===zl||f===kl,x=f===Zs||f===Br;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Gr(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Gr(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===zl?u.mapping=Zs:f===kl&&(u.mapping=Br),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function sy(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ua("WebGLRenderer: "+i+" extension not supported."),n}}}function ry(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Ta:Ea,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,N=0;b<v;b+=3){let L=y[b+0],U=y[b+1],z=y[b+2];E[N++]=L,E[N++]=U,E[N++]=U,E[N++]=z,E[N++]=z,E[N++]=L}}else{g=m.version;for(let y=0,b=0;y<v;y+=3){let N=y+0,L=y+1,U=y+2;E[b++]=N,E[b++]=L,E[b++]=L,E[b++]=U,E[b++]=U,E[b++]=N}}_.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,_)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ay(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ly(s,t,e){let i=new WeakMap,n=new We;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*E*4*d),y=new Ma(T,_,E,d);y.type=sn,y.needsUpdate=!0;let b=M*4;for(let L=0;L<d;L++){let U=m[L],z=g[L],B=v[L],A=_*E*4*L;for(let O=0;O<U.count;O++){let V=O*b;f===!0&&(n.fromBufferAttribute(U,O),T[A+V+0]=n.x,T[A+V+1]=n.y,T[A+V+2]=n.z,T[A+V+3]=0),p===!0&&(n.fromBufferAttribute(z,O),T[A+V+4]=n.x,T[A+V+5]=n.y,T[A+V+6]=n.z,T[A+V+7]=0),x===!0&&(n.fromBufferAttribute(B,O),T[A+V+8]=n.x,T[A+V+9]=n.y,T[A+V+10]=n.z,T[A+V+11]=B.itemSize===4?n.w:1)}}u={count:d,texture:y,size:new ct(_,E)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function cy(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hy={[Ja]:"LINEAR_TONE_MAPPING",[Ka]:"REINHARD_TONE_MAPPING",[ja]:"CINEON_TONE_MAPPING",[Ys]:"ACES_FILMIC_TONE_MAPPING",[to]:"AGX_TONE_MAPPING",[eo]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function uy(s,t,e,i,n,r){let a=new Qe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pe;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let d=new Nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(h,d),f=new Ws(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let T=a.width,y=a.height;M.length>0&&o===null&&(o=new Qe(T,y,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(T,y,{type:li,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&M.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qn(T,y),r===!0&&(c.format=is,c.type=$s)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<M.length;N++){let L=M[N];L.setSize&&L.setSize(T,y),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Dn&&M.length===0)return!1;if(v=T,T!==null){let y=T.width,b=T.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return _===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Dn,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=g,m=!0;let y=a,b=o;for(let N=0;N<M.length;N++){let L=M[N];L.enabled!==!1&&(L.render(E,b,y,T),L.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},fe.getTransfer(p)===we&&(d.defines.SRGB_TRANSFER="");let N=hy[x];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Ep=new Li,Tp=new Qn(1,1),wp=new Pa(1),Ap=new Ma,Rp=new xl,Cp=new Ca,np=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function Vr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=np[n];if(r===void 0&&(r=new Float32Array(n),np[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ci(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function hi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Pc(s,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function dy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ci(e,t))return;s.uniform2fv(this.addr,t),hi(e,t)}}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ci(e,t))return;s.uniform3fv(this.addr,t),hi(e,t)}}function my(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ci(e,t))return;s.uniform4fv(this.addr,t),hi(e,t)}}function gy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ci(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hi(e,t)}else{if(ci(e,i))return;op.set(i),s.uniformMatrix2fv(this.addr,!1,op),hi(e,i)}}function xy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ci(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hi(e,t)}else{if(ci(e,i))return;ap.set(i),s.uniformMatrix3fv(this.addr,!1,ap),hi(e,i)}}function vy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ci(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hi(e,t)}else{if(ci(e,i))return;rp.set(i),s.uniformMatrix4fv(this.addr,!1,rp),hi(e,i)}}function yy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ci(e,t))return;s.uniform2iv(this.addr,t),hi(e,t)}}function My(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ci(e,t))return;s.uniform3iv(this.addr,t),hi(e,t)}}function by(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ci(e,t))return;s.uniform4iv(this.addr,t),hi(e,t)}}function Sy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ci(e,t))return;s.uniform2uiv(this.addr,t),hi(e,t)}}function Ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ci(e,t))return;s.uniform3uiv(this.addr,t),hi(e,t)}}function wy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ci(e,t))return;s.uniform4uiv(this.addr,t),hi(e,t)}}function Ic(s){return s.version===0&&(s.compareFunction=Mu,s.needsUpdate=!0),s}function Ay(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ic(Tp):r=Ep,e.setTexture2D(t||r,n)}function Ry(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rp,n)}function Cy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ic(wp):r=Cp,e.setTextureCube(t||r,n)}function Py(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ap,n)}function Iy(s){switch(s){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return yy;case 35667:case 35671:return _y;case 35668:case 35672:return My;case 35669:case 35673:return by;case 5125:return Sy;case 36294:return Ey;case 36295:return Ty;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(s,t){s.uniform1fv(this.addr,t)}function Dy(s,t){let e=Vr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ny(s,t){let e=Vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Uy(s,t){let e=Vr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fy(s,t){let e=Vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Oy(s,t){let e=Vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function By(s,t){let e=Vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zy(s,t){s.uniform1iv(this.addr,t)}function ky(s,t){s.uniform2iv(this.addr,t)}function Hy(s,t){s.uniform3iv(this.addr,t)}function Gy(s,t){s.uniform4iv(this.addr,t)}function Vy(s,t){s.uniform1uiv(this.addr,t)}function Wy(s,t){s.uniform2uiv(this.addr,t)}function Xy(s,t){s.uniform3uiv(this.addr,t)}function qy(s,t){s.uniform4uiv(this.addr,t)}function Yy(s,t,e){let i=this.cache,n=t.length,r=Pc(e,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ic(Tp):a=Ep;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Zy(s,t,e){let i=this.cache,n=t.length,r=Pc(e,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Rp,r[a])}function $y(s,t,e){let i=this.cache,n=t.length,r=Pc(e,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ic(wp):a=Cp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Jy(s,t,e){let i=this.cache,n=t.length,r=Pc(e,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ap,r[a])}function Ky(s){switch(s){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return ky;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Jy}}var ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},Hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ky(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function lp(s,t){s.seq.push(t),s.map[t.id]=t}function jy(s,t,e){let i=s.name,n=i.length;for(Bu.lastIndex=0;;){let r=Bu.exec(i),a=Bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){lp(e,c===void 0?new ku(o,s,t):new Hu(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Gu(o),lp(e,d)),e=d}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jy(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function cp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Qy=37297,t1=0;function e1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var hp=new ie;function i1(s){fe._getMatrix(hp,fe.workingColorSpace,s);let t=`mat3( ${hp.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case va:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function up(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+e1(s.getShaderSource(t),o)}else return r}function n1(s,t){let e=i1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[Ja]:"Linear",[Ka]:"Reinhard",[ja]:"Cineon",[Ys]:"ACESFilmic",[to]:"AgX",[eo]:"Neutral",[Qa]:"Custom"};function r1(s,t){let e=s1[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new D;function a1(){fe.getLuminanceCoefficients(Rc);let s=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function l1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ho(s){return s!==""}function dp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(s){return s.replace(h1,u1)}function u1(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vu(e)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(s){return s.replace(d1,f1)}function f1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function mp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var p1={[Xs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function m1(s){return p1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g1={[Br]:"ENVMAP_MODE_REFRACTION"};function x1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[uu]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function y1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":v1[s.combine]||"ENVMAP_BLENDING_NONE"}function _1(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=m1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x1(e),d=y1(e),u=o1(e),f=l1(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(x=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Dn?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),a=Vu(a),a=dp(a,e),a=fp(a,e),o=Vu(o),o=dp(o,e),o=fp(o,e),a=pp(a),o=pp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=cp(n,n.VERTEX_SHADER,v),E=cp(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(L){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(p)||"",z=n.getShaderInfoLog(_)||"",B=n.getShaderInfoLog(E)||"",A=U.trim(),O=z.trim(),V=B.trim(),H=!0,q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,E);else{let X=up(n,_,"vertex"),Y=up(n,E,"fragment");Qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+A+`
`+X+`
`+Y)}else A!==""?jt("WebGLProgram: Program Info Log:",A):(O===""||V==="")&&(q=!1);q&&(L.diagnostics={runnable:H,programLog:A,vertexShader:{log:O,prefix:x},fragmentShader:{log:V,prefix:m}})}n.deleteShader(_),n.deleteShader(E),y=new Hr(n,p),b=c1(n,p)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=n.getProgramParameter(p,Qy)),N},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var M1=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xu(t),e.set(t,i)),i}},Xu=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function b1(s){return s===ws||s===oo||s===lo}function S1(s,t,e,i,n,r){let a=new ba,o=new Wu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,N,L,U,z){let B=L.fog,A=U.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||O,V),q=u[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&jt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let Y=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,tt=Y!==void 0?Y.length:0,Rt=0;A.morphAttributes.position!==void 0&&(Rt=1),A.morphAttributes.normal!==void 0&&(Rt=2),A.morphAttributes.color!==void 0&&(Rt=3);let zt,et,xt,Ut;if(q){let Ft=Un[q];zt=Ft.vertexShader,et=Ft.fragmentShader}else{zt=y.vertexShader,et=y.fragmentShader;let Ft=o.getVertexShaderStage(y),Ie=o.getFragmentShaderStage(y);o.update(y,Ft,Ie),xt=Ft.id,Ut=Ie.id}let kt=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Te=U.isBatchedMesh===!0,Yt=!!y.map,te=!!y.matcap,re=!!H,ft=re&&H.isPMREMTexture===!0,Et=!!y.aoMap,wt=!!y.lightMap,Bt=!!y.bumpMap&&y.wireframe===!1,Pt=!!y.normalMap,Kt=!!y.displacementMap,P=!!y.emissiveMap,I=!!y.metalnessMap,W=!!y.roughnessMap,Z=y.anisotropy>0,R=y.clearcoat>0,ht=y.diffuseRoughness>0,it=y.dispersion>0,vt=y.retroreflectivity>0,J=y.iridescence>0,St=y.sheen>0,at=y.transmission>0,pt=Z&&!!y.anisotropyMap,C=R&&!!y.clearcoatMap,S=R&&!!y.clearcoatNormalMap,k=R&&!!y.clearcoatRoughnessMap,st=ht&&!!y.diffuseRoughnessMap,j=J&&!!y.iridescenceMap,mt=J&&!!y.iridescenceThicknessMap,ot=St&&!!y.sheenColorMap,$=St&&!!y.sheenRoughnessMap,nt=!!y.specularMap,gt=!!y.specularColorMap,F=!!y.specularIntensityMap,dt=at&&!!y.transmissionMap,lt=at&&!!y.thicknessMap,At=!!y.gradientMap,_t=!!y.alphaMap,Tt=y.alphaTest>0,Zt=!!y.alphaHash,le=!!y.extensions,Mt=Dn;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let Jt=ft?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ae={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:et,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:Ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Te,batchingColor:Te&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:te,envMap:re,envMapMode:re&&H.mapping,envMapPMREM:ft,envMapMaxLod:ft?Jt.length-1:null,envMapSize:ft?Jt[0].width:null,aoMap:Et,lightMap:wt,bumpMap:Bt,normalMap:Pt,displacementMap:Kt,emissiveMap:P,normalMapObjectSpace:Pt&&y.normalMapType===Nf,normalMapTangentSpace:Pt&&y.normalMapType===Tc,packedNormalMap:Pt&&y.normalMapType===Tc&&b1(y.normalMap.format),metalnessMap:I,roughnessMap:W,anisotropy:Z,anisotropyMap:pt,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:ht,diffuseRoughnessMap:st,dispersion:it,retroreflection:vt,iridescence:J,iridescenceMap:j,iridescenceThicknessMap:mt,sheen:St,sheenColorMap:ot,sheenRoughnessMap:$,specularMap:nt,specularColorMap:gt,specularIntensityMap:F,transmission:at,transmissionMap:dt,thicknessMap:lt,gradientMap:At,opaque:y.transparent===!1&&y.blending===Ts&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:Tt,alphaHash:Zt,combine:y.combine,mapUv:Yt&&f(y.map.channel),aoMapUv:Et&&f(y.aoMap.channel),lightMapUv:wt&&f(y.lightMap.channel),bumpMapUv:Bt&&f(y.bumpMap.channel),normalMapUv:Pt&&f(y.normalMap.channel),displacementMapUv:Kt&&f(y.displacementMap.channel),emissiveMapUv:P&&f(y.emissiveMap.channel),metalnessMapUv:I&&f(y.metalnessMap.channel),roughnessMapUv:W&&f(y.roughnessMap.channel),anisotropyMapUv:pt&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(y.sheenRoughnessMap.channel),specularMapUv:nt&&f(y.specularMap.channel),specularColorMapUv:gt&&f(y.specularColorMap.channel),specularIntensityMapUv:F&&f(y.specularIntensityMap.channel),transmissionMapUv:dt&&f(y.transmissionMap.channel),thicknessMapUv:lt&&f(y.thicknessMap.channel),alphaMapUv:_t&&f(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Pt||Z),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!A.attributes.uv&&(Yt||_t),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&Pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:P&&y.emissiveMap.isVideoTexture===!0&&fe.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qe,flipSided:y.side===ti,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)b.push(N),b.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let b=u[y.type],N;if(b){let L=Un[b];N=Zi.clone(L.uniforms)}else N=y.uniforms;return N}function M(y,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new _1(s,b,y,n),c.push(N),h.set(b,N)),N}function _(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:T}}function E1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function T1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function gp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(u,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(u,f,p,x,m,g){let v=o(u,f,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||T1),i.length>1&&i.sort(f||gp),n.length>1&&n.sort(f||gp)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function w1(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new xp,s.set(i,[a])):n>=r.length?(a=new xp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function A1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new yt};break;case"SpotLight":e={position:new D,direction:new D,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function R1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var C1=0;function P1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function I1(s){let t=new A1,e=R1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let n=new D,r=new Me,a=new Me;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,E=0,T=0,y=0,b=0,N=0,L=0;c.sort(P1);for(let z=0,B=c.length;z<B;z++){let A=c[z],O=A.color,V=A.intensity,H=A.distance,q=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ws?q=A.shadow.map.texture:q=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(A.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(A.sh.coefficients[X],V);L++}else if(A.isSunLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,tt=e.get(A);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=q;let Rt=Y.getViewportCount();for(let zt=0;zt<Rt;zt++)i.sunShadowMatrix[x+zt]=Y.getMatrix(zt),i.sunShadowCascade[x+zt]=Y._cascadeData[zt];x+=Rt,p++}i.sun[f]=X,f++}else if(A.isDirectionalLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,tt=e.get(A);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=A.shadow.matrix,E++}i.directional[m]=X,m++}else if(A.isSpotLight){let X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(O).multiplyScalar(V),X.distance=H,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,i.spot[v]=X;let Y=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,Y.updateMatrices(A),A.castShadow&&N++),i.spotLightMatrix[v]=Y.matrix,A.castShadow){let tt=e.get(A);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=q,y++}v++}else if(A.isRectAreaLight){let X=t.get(A);X.color.copy(O).multiplyScalar(V),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),i.rectArea[M]=X,M++}else if(A.isPointLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let Y=A.shadow,tt=e.get(A);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=A.shadow.matrix,T++}i.point[g]=X,g++}else if(A.isHemisphereLight){let X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(V),X.groundColor.copy(A.groundColor).multiplyScalar(V),i.hemi[_]=X,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==M||U.hemiLength!==_||U.numSunShadows!==p||U.numDirectionalShadows!==E||U.numPointShadows!==T||U.numSpotShadows!==y||U.numSpotMaps!==b||U.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=L,U.sunLength=f,U.directionalLength=m,U.pointLength=g,U.spotLength=v,U.rectAreaLength=M,U.hemiLength=_,U.numSunShadows=p,U.numDirectionalShadows=E,U.numPointShadows=T,U.numSpotShadows=y,U.numSpotMaps=b,U.numLightProbes=L,i.version=C1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),u++}else if(_.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function vp(s){let t=new I1(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L1(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new vp(s),t.set(n,[o])):r>=a.length?(o=new vp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,U1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],F1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],yp=new Me,co=new D,zu=new D;function O1(s,t,e){let i=new xs,n=new ct,r=new ct,a=new We,o=new Tl,l=new wl,c={},h=e.maxTextureSize,d={[Es]:ti,[ti]:Es,[qe]:qe},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:D1,fragmentShader:N1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(T,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===uf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let N=s.getRenderTarget(),L=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ts),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=g!==this.type;B&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(O=>O.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,O=T.length;A<O;A++){let V=T[A],H=V.shadow;if(H===void 0){jt("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let q=H.getFrameExtents();n.multiply(q),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,H.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Or){if(V.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qe(n.x,n.y,{format:ws,type:li,minFilter:xi,magFilter:xi,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new Qn(n.x,n.y,sn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Kn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=mi,H.map.depthTexture.magFilter=mi}else V.isPointLight?(H.map=new uo(n.x),H.map.depthTexture=new Pa(n.x,vn)):(H.map=new Qe(n.x,n.y),H.map.depthTexture=new Qn(n.x,n.y,vn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Kn,this.type===Xs?(H.map.depthTexture.compareFunction=X?_u:yu,H.map.depthTexture.minFilter=xi,H.map.depthTexture.magFilter=xi):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=mi,H.map.depthTexture.magFilter=mi);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,b);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Rt=0;Rt<Y;Rt++){let zt=H.getCamera(Rt);if(V.isPointLight){let et=H.camera,xt=H.matrix,Ut=V.distance||et.far;Ut!==et.far&&(et.far=Ut,et.updateProjectionMatrix()),co.setFromMatrixPosition(V.matrixWorld),et.position.copy(co),zu.copy(et.position),zu.add(U1[Rt]),et.up.copy(F1[Rt]),et.lookAt(zu),et.updateMatrixWorld(),xt.makeTranslation(-co.x,-co.y,-co.z),yp.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),H._frustum.setFromProjectionMatrix(yp,et.coordinateSystem,et.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Rt),s.clear();else{Rt===0&&(s.setRenderTarget(H.map),s.clear());let et=H.getViewport(Rt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),z.viewport(a)}i=H.getFrustum(Rt),_(y,b,zt,V,tt,this.type)}H.isPointLightShadow!==!0&&this.type===Or&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(N,L,U)};function v(T,y){let b=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qe(n.x,n.y,{format:ws,type:li}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,b,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,b,f,x,null)}function M(T,y,b,N){let L=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)L=U;else if(L=b.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=L.uuid,B=y.uuid,A=c[z];A===void 0&&(A={},c[z]=A);let O=A[B];O===void 0&&(O=L.clone(),A[B]=O,y.addEventListener("dispose",E)),L=O}if(L.visible=y.visible,L.wireframe=y.wireframe,N===Or?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:d[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=s.properties.get(L);z.light=b}return L}function _(T,y,b,N,L,U){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Or)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let A=t.update(T),O=T.material;if(Array.isArray(O)){let V=A.groups;for(let H=0,q=V.length;H<q;H++){let X=V[H],Y=O[X.materialIndex];if(Y&&Y.visible){let tt=M(T,Y,N,U);T.onBeforeShadow(s,T,y,b,A,tt,X),s.renderBufferDirect(b,null,A,tt,T,X),T.onAfterShadow(s,T,y,b,A,tt,X)}}}else if(O.visible){let V=M(T,O,N,U);T.onBeforeShadow(s,T,y,b,A,V,null),s.renderBufferDirect(b,null,A,V,T,null),T.onAfterShadow(s,T,y,b,A,V,null)}}let B=T.children;for(let A=0,O=B.length;A<O;A++)_(B[A],y,b,N,L,U)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let N=c[b],L=T.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function B1(s,t){function e(){let F=!1,dt=new We,lt=null,At=new We(0,0,0,0);return{setMask:function(_t){lt!==_t&&!F&&(s.colorMask(_t,_t,_t,_t),lt=_t)},setLocked:function(_t){F=_t},setClear:function(_t,Tt,Zt,le,Mt){Mt===!0&&(_t*=le,Tt*=le,Zt*=le),dt.set(_t,Tt,Zt,le),At.equals(dt)===!1&&(s.clearColor(_t,Tt,Zt,le),At.copy(dt))},reset:function(){F=!1,lt=null,At.set(-1,0,0,0)}}}function i(){let F=!1,dt=!1,lt=null,At=null,_t=null;return{setReversed:function(Tt){if(dt!==Tt){let Zt=t.get("EXT_clip_control");Tt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),dt=Tt;let le=_t;_t=null,this.setClear(le)}},getReversed:function(){return dt},setTest:function(Tt){Tt?bt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!F&&(s.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if(dt&&(Tt=Wf[Tt]),At!==Tt){switch(Tt){case al:s.depthFunc(s.NEVER);break;case ol:s.depthFunc(s.ALWAYS);break;case ll:s.depthFunc(s.LESS);break;case Mr:s.depthFunc(s.LEQUAL);break;case cl:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){_t!==Tt&&(_t=Tt,dt&&(Tt=1-Tt),s.clearDepth(Tt))},reset:function(){F=!1,lt=null,At=null,_t=null,dt=!1}}}function n(){let F=!1,dt=null,lt=null,At=null,_t=null,Tt=null,Zt=null,le=null,Mt=null;return{setTest:function(Jt){F||(Jt?bt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Jt){dt!==Jt&&!F&&(s.stencilMask(Jt),dt=Jt)},setFunc:function(Jt,ae,Ft){(lt!==Jt||At!==ae||_t!==Ft)&&(s.stencilFunc(Jt,ae,Ft),lt=Jt,At=ae,_t=Ft)},setOp:function(Jt,ae,Ft){(Tt!==Jt||Zt!==ae||le!==Ft)&&(s.stencilOp(Jt,ae,Ft),Tt=Jt,Zt=ae,le=Ft)},setLocked:function(Jt){F=Jt},setClear:function(Jt){Mt!==Jt&&(s.clearStencil(Jt),Mt=Jt)},reset:function(){F=!1,dt=null,lt=null,At=null,_t=null,Tt=null,Zt=null,le=null,Mt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,T=null,y=null,b=new yt(0,0,0),N=0,L=!1,U=null,z=null,B=null,A=null,O=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=q>=2);let Y=null,tt={},Rt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),et=new We().fromArray(Rt),xt=new We().fromArray(zt);function Ut(F,dt,lt,At){let _t=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(F,Tt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<lt;Zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(dt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Tt}let kt={};kt[s.TEXTURE_2D]=Ut(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=Ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=Ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=Ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(s.DEPTH_TEST),a.setFunc(Mr),Bt(!1),Pt(au),bt(s.CULL_FACE),Et(ts);function bt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Gt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Te(F,dt){return u[F]!==dt?(s.bindFramebuffer(F,dt),u[F]=dt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Yt(F,dt){let lt=p,At=!1;if(F){lt=f.get(dt),lt===void 0&&(lt=[],f.set(dt,lt));let _t=F.textures;if(lt.length!==_t.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Zt=_t.length;Tt<Zt;Tt++)lt[Tt]=s.COLOR_ATTACHMENT0+Tt;lt.length=_t.length,At=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,At=!0);At&&s.drawBuffers(lt)}function te(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let re={[qs]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[pf]:s.FUNC_REVERSE_SUBTRACT};re[mf]=s.MIN,re[gf]=s.MAX;let ft={[xf]:s.ZERO,[vf]:s.ONE,[yf]:s.SRC_COLOR,[cu]:s.SRC_ALPHA,[Tf]:s.SRC_ALPHA_SATURATE,[Sf]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[_f]:s.ONE_MINUS_SRC_COLOR,[hu]:s.ONE_MINUS_SRC_ALPHA,[Ef]:s.ONE_MINUS_DST_COLOR,[bf]:s.ONE_MINUS_DST_ALPHA,[wf]:s.CONSTANT_COLOR,[Af]:s.ONE_MINUS_CONSTANT_COLOR,[Rf]:s.CONSTANT_ALPHA,[Cf]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(F,dt,lt,At,_t,Tt,Zt,le,Mt,Jt){if(F===ts){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(bt(s.BLEND),m=!0),F!==df){if(F!==g||Jt!==L){if((v!==qs||E!==qs)&&(s.blendEquation(s.FUNC_ADD),v=qs,E=qs),Jt)switch(F){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ke:s.blendFunc(s.ONE,s.ONE);break;case ou:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ke:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ou:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}M=null,_=null,T=null,y=null,b.set(0,0,0),N=0,g=F,L=Jt}return}_t=_t||dt,Tt=Tt||lt,Zt=Zt||At,(dt!==v||_t!==E)&&(s.blendEquationSeparate(re[dt],re[_t]),v=dt,E=_t),(lt!==M||At!==_||Tt!==T||Zt!==y)&&(s.blendFuncSeparate(ft[lt],ft[At],ft[Tt],ft[Zt]),M=lt,_=At,T=Tt,y=Zt),(le.equals(b)===!1||Mt!==N)&&(s.blendColor(le.r,le.g,le.b,Mt),b.copy(le),N=Mt),g=F,L=!1}function wt(F,dt){F.side===qe?Gt(s.CULL_FACE):bt(s.CULL_FACE);let lt=F.side===ti;dt&&(lt=!lt),Bt(lt),F.blending===Ts&&F.transparent===!1?Et(ts):Et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let At=F.stencilWrite;o.setTest(At),At&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),P(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){U!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),U=F)}function Pt(F){F!==cf?(bt(s.CULL_FACE),F!==z&&(F===au?s.cullFace(s.BACK):F===hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),z=F}function Kt(F){F!==B&&(H&&s.lineWidth(F),B=F)}function P(F,dt,lt){F?(bt(s.POLYGON_OFFSET_FILL),(A!==dt||O!==lt)&&(A=dt,O=lt,a.getReversed()&&(dt=-dt,lt=-lt),s.polygonOffset(dt,lt))):Gt(s.POLYGON_OFFSET_FILL)}function I(F){F?bt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function W(F){F===void 0&&(F=s.TEXTURE0+V-1),Y!==F&&(s.activeTexture(F),Y=F)}function Z(F,dt,lt){lt===void 0&&(Y===null?lt=s.TEXTURE0+V-1:lt=Y);let At=tt[lt];At===void 0&&(At={type:void 0,texture:void 0},tt[lt]=At),(At.type!==F||At.texture!==dt)&&(Y!==lt&&(s.activeTexture(lt),Y=lt),s.bindTexture(F,dt||kt[F]),At.type=F,At.texture=dt)}function R(){let F=tt[Y];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ht(){try{s.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function it(){try{s.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function vt(){try{s.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function J(){try{s.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function St(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function at(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function pt(){try{s.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function C(){try{s.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function S(){try{s.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function k(){try{s.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function st(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function j(F,dt){d[F]!==dt&&(s.pixelStorei(F,dt),d[F]=dt)}function mt(F){et.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),et.copy(F))}function ot(F){xt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function $(F,dt){let lt=c.get(dt);lt===void 0&&(lt=new WeakMap,c.set(dt,lt));let At=lt.get(F);At===void 0&&(At=s.getUniformBlockIndex(dt,F.name),s.uniformBlockBinding(dt,At,At),lt.set(F,At))}function nt(F,dt,lt){let _t=c.get(dt).get(F);l[_t]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,lt),l[_t]=lt)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,tt={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,T=null,y=null,b=new yt(0,0,0),N=0,L=!1,U=null,z=null,B=null,A=null,O=null,et.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Gt,bindFramebuffer:Te,drawBuffers:Yt,useProgram:te,setBlending:Et,setMaterial:wt,setFlipSided:Bt,setCullFace:Pt,setLineWidth:Kt,setPolygonOffset:P,setScissorTest:I,activeTexture:W,bindTexture:Z,unbindTexture:R,compressedTexImage2D:ht,compressedTexImage3D:it,texImage2D:S,texImage3D:k,pixelStorei:j,getParameter:st,updateUBOMapping:$,uniformBlockBinding:nt,texStorage2D:pt,texStorage3D:C,texSubImage2D:vt,texSubImage3D:J,compressedTexSubImage2D:St,compressedTexSubImage3D:at,scissor:mt,viewport:ot,reset:gt}}function z1(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):ya("canvas")}function v(C,S,k){let st=1,j=pt(C);if((j.width>k||j.height>k)&&(st=k/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(st*j.width),ot=Math.floor(st*j.height);u===void 0&&(u=g(mt,ot));let $=S?g(mt,ot):u;return $.width=mt,$.height=ot,$.getContext("2d").drawImage(C,0,0,mt,ot),jt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+mt+"x"+ot+")."),$}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function M(C){return C.generateMipmaps}function _(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,S,k,st,j,mt=!1){if(C!==null){if(s[C]!==void 0)return s[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;st&&(ot=t.get("EXT_texture_norm16"),ot||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),k===s.SHORT&&ot&&($=ot.R16_SNORM_EXT)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),S===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),k===s.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),S===s.RGB&&(k===s.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),k===s.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){let nt=mt?va:fe.getTransfer(j);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=nt===we?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),k===s.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(C,S){let k;return C?S===null||S===vn||S===$s?k=s.DEPTH24_STENCIL8:S===sn?k=s.DEPTH32F_STENCIL8:S===zr&&(k=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vn||S===$s?k=s.DEPTH_COMPONENT24:S===sn?k=s.DEPTH_COMPONENT32F:S===zr&&(k=s.DEPTH_COMPONENT16),k}function b(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==mi&&C.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function N(C){let S=new WeakRef(C);i.get(C).__ref=S,p.add(S),x.register(C,S,S)}function L(C){let S=i.get(C).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function U(C){B(C.target)}function z(C){A(C.target)}function B(C){C.removeEventListener("dispose",U),L(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function A(C){C.removeEventListener("dispose",z),L(C),q(C)}function O(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):B(S))}p.clear(),d.clear()}function V(C){let S=i.get(C);if(S.__webglInit===void 0)return;let k=C.source,st=f.get(k);if(st){let j=st[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(C),Object.keys(st).length===0&&f.delete(k)}i.remove(C)}function H(C){let S=i.get(C);s.deleteTexture(S.__webglTexture);let k=C.source,st=f.get(k);delete st[S.__cacheKey],a.memory.textures--}function q(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&B(k),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let mt=0;mt<S.__webglFramebuffer[j].length;mt++)s.deleteFramebuffer(S.__webglFramebuffer[j][mt]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=C.textures;for(let j=0,mt=st.length;j<mt;j++){let ot=i.get(st[j]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(st[j])}i.remove(C)}let X=0;function Y(){X=0}function tt(){return X}function Rt(C){X=C}function zt(){let C=X;return C>=n.maxTextures&&jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,C}function et(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function xt(C,S){let k=i.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let st=C.image;if(st===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function Ut(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){wt(k,C,S);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function kt(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){wt(k,C,S);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function bt(C,S){let k=i.get(C);if(C.version>0&&k.__version!==C.version){Bt(k,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}let Gt={[gs]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[fl]:s.MIRRORED_REPEAT},Te={[mi]:s.NEAREST,[Lf]:s.NEAREST_MIPMAP_NEAREST,[io]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[Hl]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},Yt={[Ff]:s.NEVER,[Mu]:s.ALWAYS,[Of]:s.LESS,[yu]:s.LEQUAL,[Bf]:s.EQUAL,[_u]:s.GEQUAL,[zf]:s.GREATER,[kf]:s.NOTEQUAL};function te(C,S){if(S.type===sn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xi||S.magFilter===Hl||S.magFilter===io||S.magFilter===es||S.minFilter===xi||S.minFilter===Hl||S.minFilter===io||S.minFilter===es)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Gt[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Gt[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Gt[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Te[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Te[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mi||S.minFilter!==io&&S.minFilter!==es||S.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U),N(S));let st=S.source,j=f.get(st);j===void 0&&(j={},f.set(st,j));let mt=et(S);if(mt!==C.__cacheKey){j[mt]===void 0&&(j[mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[mt].usedTimes++;let ot=j[C.__cacheKey];ot!==void 0&&(j[C.__cacheKey].usedTimes--,ot.usedTimes===0&&H(S)),C.__cacheKey=mt,C.__webglTexture=j[mt].texture}return k}function ft(C,S,k){return Math.floor(Math.floor(C/k)/S)}function Et(C,S,k,st){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,k,st,S.data);else{mt.sort((F,dt)=>F.start-dt.start);let ot=0;for(let F=1;F<mt.length;F++){let dt=mt[ot],lt=mt[F],At=dt.start+dt.count,_t=ft(lt.start,S.width,4),Tt=ft(dt.start,S.width,4);lt.start<=At+1&&_t===Tt&&ft(lt.start+lt.count-1,S.width,4)===_t?dt.count=Math.max(dt.count,lt.start+lt.count-dt.start):(++ot,mt[ot]=lt)}mt.length=ot+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let F=0,dt=mt.length;F<dt;F++){let lt=mt[F],At=Math.floor(lt.start/4),_t=Math.ceil(lt.count/4),Tt=At%S.width,Zt=Math.floor(At/S.width),le=_t,Mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(s.TEXTURE_2D,0,Tt,Zt,le,Mt,k,st,S.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function wt(C,S,k){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);let j=re(C,S),mt=S.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+k);let ot=i.get(mt);if(mt.version!==ot.__version||j===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Mt=fe.getPrimaries(fe.workingColorSpace),Jt=S.colorSpace===_n?null:fe.getPrimaries(S.colorSpace),ae=S.colorSpace===_n||Mt===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=v(S.image,!1,n.maxTextureSize);nt=at(S,nt);let gt=r.convert(S.format,S.colorSpace),F=r.convert(S.type),dt=T(S.internalFormat,gt,F,S.normalized,S.colorSpace,S.isVideoTexture);te(st,S);let lt,At=S.mipmaps,_t=S.isVideoTexture!==!0,Tt=ot.__version===void 0||j===!0,Zt=mt.dataReady,le=b(S,nt);if(S.isDepthTexture)dt=y(S.format===is,S.type),Tt&&(_t?e.texStorage2D(s.TEXTURE_2D,1,dt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,dt,nt.width,nt.height,0,gt,F,null));else if(S.isDataTexture)if(At.length>0){_t&&Tt&&e.texStorage2D(s.TEXTURE_2D,le,dt,At[0].width,At[0].height);for(let Mt=0,Jt=At.length;Mt<Jt;Mt++)lt=At[Mt],_t?Zt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,lt.width,lt.height,gt,F,lt.data):e.texImage2D(s.TEXTURE_2D,Mt,dt,lt.width,lt.height,0,gt,F,lt.data);S.generateMipmaps=!1}else _t?(Tt&&e.texStorage2D(s.TEXTURE_2D,le,dt,nt.width,nt.height),Zt&&Et(S,nt,gt,F)):e.texImage2D(s.TEXTURE_2D,0,dt,nt.width,nt.height,0,gt,F,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,dt,At[0].width,At[0].height,nt.depth);for(let Mt=0,Jt=At.length;Mt<Jt;Mt++)if(lt=At[Mt],S.format!==yn)if(gt!==null)if(_t){if(Zt)if(S.layerUpdates.size>0){let ae=Lu(lt.width,lt.height,S.format,S.type);for(let Ft of S.layerUpdates){let Ie=lt.data.subarray(Ft*ae/lt.data.BYTES_PER_ELEMENT,(Ft+1)*ae/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,Ft,lt.width,lt.height,1,gt,Ie)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,lt.width,lt.height,nt.depth,gt,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,dt,lt.width,lt.height,nt.depth,0,lt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,lt.width,lt.height,nt.depth,gt,F,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Mt,dt,lt.width,lt.height,nt.depth,0,gt,F,lt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_t&&Tt&&e.texStorage2D(s.TEXTURE_2D,le,dt,At[0].width,At[0].height);for(let Mt=0,Jt=At.length;Mt<Jt;Mt++)lt=At[Mt],S.format!==yn?gt!==null?_t?Zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,lt.width,lt.height,gt,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,Mt,dt,lt.width,lt.height,0,lt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Zt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,lt.width,lt.height,gt,F,lt.data):e.texImage2D(s.TEXTURE_2D,Mt,dt,lt.width,lt.height,0,gt,F,lt.data)}else if(S.isDataArrayTexture)if(_t){if(Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,le,dt,nt.width,nt.height,nt.depth),Zt)if(S.layerUpdates.size>0){let Mt=Lu(nt.width,nt.height,S.format,S.type);for(let Jt of S.layerUpdates){let ae=nt.data.subarray(Jt*Mt/nt.data.BYTES_PER_ELEMENT,(Jt+1)*Mt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,nt.width,nt.height,1,gt,F,ae)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,F,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,dt,nt.width,nt.height,nt.depth,0,gt,F,nt.data);else if(S.isData3DTexture)_t?(Tt&&e.texStorage3D(s.TEXTURE_3D,le,dt,nt.width,nt.height,nt.depth),Zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,F,nt.data)):e.texImage3D(s.TEXTURE_3D,0,dt,nt.width,nt.height,nt.depth,0,gt,F,nt.data);else if(S.isFramebufferTexture){if(Tt)if(_t)e.texStorage2D(s.TEXTURE_2D,le,dt,nt.width,nt.height);else{let Mt=nt.width,Jt=nt.height;for(let ae=0;ae<le;ae++)e.texImage2D(s.TEXTURE_2D,ae,dt,Mt,Jt,0,gt,F,null),Mt>>=1,Jt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let Mt=s.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),nt.parentNode!==Mt){Mt.appendChild(nt),d.add(S),Mt.onpaint=Jt=>{let ae=Jt.changedElements;for(let Ft of d)ae.includes(Ft.image)&&(Ft.needsUpdate=!0)},Mt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{let ae=s.RGBA,Ft=s.RGBA,Ie=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Ft,Ie,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(At.length>0){if(_t&&Tt){let Mt=pt(At[0]);e.texStorage2D(s.TEXTURE_2D,le,dt,Mt.width,Mt.height)}for(let Mt=0,Jt=At.length;Mt<Jt;Mt++)lt=At[Mt],_t?Zt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,gt,F,lt):e.texImage2D(s.TEXTURE_2D,Mt,dt,gt,F,lt);S.generateMipmaps=!1}else if(_t){if(Tt){let Mt=pt(nt);e.texStorage2D(s.TEXTURE_2D,le,dt,Mt.width,Mt.height)}Zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,F,nt)}else e.texImage2D(s.TEXTURE_2D,0,dt,gt,F,nt);M(S)&&S.mipmapsAutoUpdate===!0&&_(st),ot.__version=mt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Bt(C,S,k){if(S.image.length!==6)return;let st=re(C,S),j=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+k);let mt=i.get(j);if(j.version!==mt.__version||st===!0){e.activeTexture(s.TEXTURE0+k);let ot=fe.getPrimaries(fe.workingColorSpace),$=S.colorSpace===_n?null:fe.getPrimaries(S.colorSpace),nt=S.colorSpace===_n||ot===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let Ft=0;Ft<6;Ft++)!gt&&!F?dt[Ft]=v(S.image[Ft],!0,n.maxCubemapSize):dt[Ft]=F?S.image[Ft].image:S.image[Ft],dt[Ft]=at(S,dt[Ft]);let lt=dt[0],At=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),Tt=T(S.internalFormat,At,_t,S.normalized,S.colorSpace),Zt=S.isVideoTexture!==!0,le=mt.__version===void 0||st===!0,Mt=j.dataReady,Jt=b(S,lt);te(s.TEXTURE_CUBE_MAP,S);let ae;if(S.isDepthTexture){if(Tt=y(S.format===is,S.type),le)if(Zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Tt,lt.width,lt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,lt.width,lt.height,0,At,_t,null)}else if(gt){Zt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,Tt,lt.width,lt.height);for(let Ft=0;Ft<6;Ft++){ae=dt[Ft].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){let di=ae[Ie];S.format!==yn?At!==null?Zt?Mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie,0,0,di.width,di.height,At,di.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie,Tt,di.width,di.height,0,di.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie,0,0,di.width,di.height,At,_t,di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie,Tt,di.width,di.height,0,At,_t,di.data)}}}else{if(ae=S.mipmaps,Zt&&le){ae.length>0&&Jt++;let Ft=pt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,Tt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(F){Zt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,dt[Ft].width,dt[Ft].height,At,_t,dt[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,dt[Ft].width,dt[Ft].height,0,At,_t,dt[Ft].data);for(let Ie=0;Ie<ae.length;Ie++){let cs=ae[Ie].image[Ft].image;Zt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie+1,0,0,cs.width,cs.height,At,_t,cs.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie+1,Tt,cs.width,cs.height,0,At,_t,cs.data)}}else{Zt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,At,_t,dt[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,At,_t,dt[Ft]);for(let Ie=0;Ie<ae.length;Ie++){let di=ae[Ie];Zt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie+1,0,0,At,_t,di.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ie+1,Tt,At,_t,di.image[Ft])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),mt.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Pt(C,S,k,st,j,mt){let ot=r.convert(k.format,k.colorSpace),$=r.convert(k.type),nt=T(k.internalFormat,ot,$,k.normalized,k.colorSpace),gt=i.get(S),F=i.get(k);if(F.__renderTarget=S,!gt.__hasExternalTextures){let dt=Math.max(1,S.width>>mt),lt=Math.max(1,S.height>>mt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,mt,nt,dt,lt,S.depth,0,ot,$,null):e.texImage2D(j,mt,nt,dt,lt,0,ot,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),J(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,j,F.__webglTexture,0,vt(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,j,F.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(C,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let st=S.depthTexture,j=st&&st.isDepthTexture?st.type:null,mt=y(S.stencilBuffer,j),ot=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;J(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(S),mt,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(S),mt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,mt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,C)}else{let st=S.textures;for(let j=0;j<st.length;j++){let mt=st[j],ot=r.convert(mt.format,mt.colorSpace),$=r.convert(mt.type),nt=T(mt.internalFormat,ot,$,mt.normalized,mt.colorSpace);J(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(S),nt,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(S),nt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,nt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function P(C,S,k){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let mt=st?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),st?bt(S.depthTexture,0):xt(S.depthTexture,0);let ot=j.__webglTexture,$=vt(S),nt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,gt=S.depthTexture.format===is?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Kn)J(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,ot,0);else if(S.depthTexture.format===is)J(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function I(C){let S=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=st}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)P(S.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?P(S.__webglFramebuffer[0],C,0):P(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=s.createRenderbuffer(),Kt(S.__webglDepthbuffer[st],C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Kt(S.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function W(C,S,k){let st=i.get(C);S!==void 0&&Pt(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&I(C)}function Z(C){let S=C.texture,k=i.get(C),st=i.get(S);C.addEventListener("dispose",z),N(C);let j=C.textures,mt=C.isWebGLCubeRenderTarget===!0,ot=j.length>1;if(ot||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,a.memory.textures++),mt){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let nt=0;nt<S.mipmaps.length;nt++)k.__webglFramebuffer[$][nt]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ot)for(let $=0,nt=j.length;$<nt;$++){let gt=i.get(j[$]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&J(C)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let nt=j[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let gt=r.convert(nt.format,nt.colorSpace),F=r.convert(nt.type),dt=T(nt.internalFormat,gt,F,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),lt=vt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,dt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Kt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),te(s.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Pt(k.__webglFramebuffer[$][nt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,nt);else Pt(k.__webglFramebuffer[$],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(S)?_(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let $=0,nt=j.length;$<nt;$++){let gt=j[$],F=i.get(gt),dt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,F.__webglTexture),te(dt,gt),Pt(k.__webglFramebuffer,C,gt,s.COLOR_ATTACHMENT0+$,dt,0),M(gt)&&_(dt)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),te($,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Pt(k.__webglFramebuffer[nt],C,S,s.COLOR_ATTACHMENT0,$,nt);else Pt(k.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,$,0);M(S)?_($):S.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&I(C)}function R(C){let S=C.textures;for(let k=0,st=S.length;k<st;k++){let j=S[k];if(M(j)&&j.mipmapsAutoUpdate===!0){let mt=E(C),ot=i.get(j).__webglTexture;e.bindTexture(mt,ot),_(mt),e.unbindTexture()}}}let ht=[];function it(C){if(C.samples>0){if(J(C)===!1){let S=C.textures,k=C.width,st=C.height,j=s.COLOR_BUFFER_BIT,mt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=i.get(C),$=S.length>1;if($)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[gt]);let F=i.get(S[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,k,st,0,0,k,st,j,s.NEAREST),l===!0&&(ht.length=0,ht.push(s.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ht.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[gt]);let F=i.get(S[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function vt(C){return Math.min(n.maxSamples,C.samples)}function J(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function St(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function at(C,S){let k=C.colorSpace,st=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==xa&&k!==_n&&(fe.getTransfer(k)===we?(st!==yn||j!==Bi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",k)),S}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=Y,this.getTextureUnits=tt,this.setTextureUnits=Rt,this.setTexture2D=xt,this.setTexture2DArray=Ut,this.setTexture3D=kt,this.setTextureCube=bt,this.rebindTextures=W,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=J,this.dispose=O}function k1(s,t){function e(i,n=_n){let r,a=fe.getTransfer(n);if(i===Bi)return s.UNSIGNED_BYTE;if(i===Vl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===mu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===gu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return s.BYTE;if(i===pu)return s.SHORT;if(i===zr)return s.UNSIGNED_SHORT;if(i===Gl)return s.INT;if(i===vn)return s.UNSIGNED_INT;if(i===sn)return s.FLOAT;if(i===li)return s.HALF_FLOAT;if(i===xu)return s.ALPHA;if(i===vu)return s.RGB;if(i===yn)return s.RGBA;if(i===Kn)return s.DEPTH_COMPONENT;if(i===is)return s.DEPTH_STENCIL;if(i===Xl)return s.RED;if(i===ql)return s.RED_INTEGER;if(i===ws)return s.RG;if(i===Yl)return s.RG_INTEGER;if(i===Zl)return s.RGBA_INTEGER;if(i===no||i===so||i===ro||i===ao)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Jl||i===Kl||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===tc||i===ec||i===ic||i===nc||i===oo||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===tc)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===_c||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Sc||i===lo||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ce({vertexShader:H1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new Xe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends An{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new qu,g={},v=e.getContextAttributes(),M=null,_=null,E=[],T=[],y=new ct,b=null,N=null,L=new Ti;L.viewport=new We;let U=new Ti;U.viewport=new We;let z=[L,U],B=new Ol,A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let xt=E[et];return xt===void 0&&(xt=new wr,E[et]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(et){let xt=E[et];return xt===void 0&&(xt=new wr,E[et]=xt),xt.getGripSpace()},this.getHand=function(et){let xt=E[et];return xt===void 0&&(xt=new wr,E[et]=xt),xt.getHandSpace()};function V(et){let xt=T.indexOf(et.inputSource);if(xt===-1)return;let Ut=E[xt];Ut!==void 0&&(Ut.update(et.inputSource,et.frame,c||a),Ut.dispatchEvent({type:et.type,data:et.inputSource}))}function H(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",q);for(let et=0;et<E.length;et++){let xt=T[et];xt!==null&&(T[et]=null,E[et].disconnect(xt))}A=null,O=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(M),f=null,u=null,d=null,n=null,_=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),N!==null){let et=N.camera;et.fov=N.fov,et.zoom=N.zoom,et.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(et){if(n=et,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",H),n.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,kt=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=v.stencil?is:Kn,kt=v.stencil?$s:vn);let Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Qe(u.textureWidth,u.textureHeight,{format:yn,type:Bi,depthTexture:new Qn(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Ut),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Qe(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),zt.setContext(n),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(et){for(let xt=0;xt<et.removed.length;xt++){let Ut=et.removed[xt],kt=T.indexOf(Ut);kt>=0&&(T[kt]=null,E[kt].disconnect(Ut))}for(let xt=0;xt<et.added.length;xt++){let Ut=et.added[xt],kt=T.indexOf(Ut);if(kt===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=T.length){T.push(Ut),kt=Gt;break}else if(T[Gt]===null){T[Gt]=Ut,kt=Gt;break}if(kt===-1)break}let bt=E[kt];bt&&bt.connect(Ut)}}function X(et,xt){xt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(xt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(n===null)return;let xt=et.near,Ut=et.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Ut=m.depthFar)),B.near=U.near=L.near=xt,B.far=U.far=L.far=Ut,(A!==B.near||O!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),A=B.near,O=B.far),B.layers.mask=et.layers.mask|6,L.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let kt=et.parent,bt=B.cameras;X(B,kt);for(let Gt=0;Gt<bt.length;Gt++)X(bt[Gt],kt);B.projectionMatrix.copy(L.projectionMatrix),B.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&et.isPerspectiveCamera&&(N={camera:et,fov:et.fov,zoom:et.zoom}),Y(et,B,kt)};function Y(et,xt,Ut){Ut===null?et.matrix.copy(xt.matrixWorld):(et.matrix.copy(Ut.matrixWorld),et.matrix.invert(),et.matrix.multiply(xt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(xt.projectionMatrix),et.projectionMatrixInverse.copy(xt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Er*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(et){return g[et]};let tt=null;function Rt(et,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let Ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;Ut.length!==B.cameras.length&&(B.cameras.length=0,kt=!0);for(let Yt=0;Yt<Ut.length;Yt++){let te=Ut[Yt],re=null;if(f!==null)re=f.getViewport(te);else{let Et=d.getViewSubImage(u,te);re=Et.viewport,Yt===0&&(t.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(_))}let ft=z[Yt];ft===void 0&&(ft=new Ti,ft.layers.enable(Yt),ft.viewport=new We,z[Yt]=ft),ft.matrix.fromArray(te.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(te.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(re.x,re.y,re.width,re.height),Yt===0&&(B.matrix.copy(ft.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),kt===!0&&B.cameras.push(ft)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Yt=d.getDepthInformation(Ut[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,n.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Yt=0;Yt<Ut.length;Yt++){let te=Ut[Yt].camera;if(te){let re=g[te];re||(re=new Ia,g[te]=re);let ft=d.getCameraImage(te);re.sourceTexture=ft}}}}for(let Ut=0;Ut<E.length;Ut++){let kt=T[Ut],bt=E[Ut];kt!==null&&bt!==void 0&&bt.update(kt,xt,c||a)}tt&&tt(et,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),p=null}let zt=new _p;zt.setAnimationLoop(Rt),this.setAnimationLoop=function(et){tt=et},this.dispose=function(){}}},V1=new Me,Pp=new ie;Pp.set(-1,0,0,0,1,0,0,0,1);function W1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Cu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ti&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ti&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ti&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function X1(s,t,e,i){let n={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,M){let _=n[v.id];_===void 0&&(p(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=s.createBuffer(),_=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=n[v.id],_=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,y=_.length;T<y;T++){let b=_[T];if(Array.isArray(b))for(let N=0,L=b.length;N<L;N++)h(b[N],T,N,E);else h(b,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(u(v,M,_,E)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let N=0;N<y.length;N++){let L=y[N],U=x(L,!0);d(L,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function d(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function u(v,M,_,E){let T=v.value,y=M+"_"+_;if(Array.isArray(T)){E[y]===void 0&&(E[y]=[]);let b=E[y],N=!1;for(let L=0;L<T.length;L++)f(T[L],b,L)===!0&&(N=!0);return N}return f(T,E,y)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,E=16;for(let y=0,b=M.length;y<b;y++){let N=Array.isArray(M[y])?M[y]:[M[y]];for(let L=0,U=N.length;L<U;L++){let z=N[L],B=Array.isArray(z.value)?z.value:[z.value],A=Array.isArray(M[y])||Array.isArray(z.value),O=_;for(let H=0,q=B.length;H<q;H++){let X=B[H],Y=x(X,A),tt=_%E,Rt=tt%Y.boundary,zt=tt+Rt;_+=Rt,zt!==0&&E-zt<Y.storage&&(_+=E-zt),H===0&&(O=_),_+=Y.storage}let V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((_-O)/Float32Array.BYTES_PER_ELEMENT),z.__offset=O}}let T=_%E;return T>0&&(_+=E-T),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}var q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Y1(){return Nn===null&&(Nn=new ks(q1,16,16,ws,li),Nn.name="DFG_LUT",Nn.minFilter=xi,Nn.magFilter=xi,Nn.wrapS=Tn,Nn.wrapT=Tn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var Cc=class{constructor(t={}){let{canvas:e=Hf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Zl,Yl,ql]),g=new Set([Bi,vn,zr,$s,Vl,Wl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,T=null,y=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,z=null,B=null,A=null,O=null;this._outputColorSpace=ai;let V=0,H=0,q=null,X=-1,Y=null,tt=new We,Rt=new We,zt=null,et=new yt(0),xt=0,Ut=e.width,kt=e.height,bt=1,Gt=null,Te=null,Yt=new We(0,0,Ut,kt),te=new We(0,0,Ut,kt),re=!1,ft=new xs,Et=new vl,wt=!1,Bt=!1,Pt=new Me,Kt=new D,P=new We,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function Z(){return q===null?bt:1}let R=i;function ht(w,G){return e.getContext(w,G)}let it,vt,J,St,at,pt,C,S,k,st,j,mt,ot,$,nt,gt,F,dt,lt,At,_t,Tt,Zt;try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),R===null){let G="webgl2";if(R=ht(G,w),R===null)throw ht(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(w){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Qt("WebGLRenderer: "+w.message),w}function le(){it=new sy(R),it.init(),_t=new k1(R,it),vt=new Yv(R,it,t,_t),J=new B1(R,it),vt.reversedDepthBuffer&&u&&J.buffers.depth.setReversed(!0),B=R.createFramebuffer(),A=R.createFramebuffer(),O=R.createFramebuffer(),St=new oy(R),at=new E1,pt=new z1(R,it,J,at,vt,_t,St),C=new ny(L),S=new cg(R),Tt=new Xv(R,S),k=new ry(R,S,St,Tt),st=new cy(R,k,S,Tt,St),dt=new ly(R,vt,pt),nt=new Zv(at),j=new S1(L,C,it,vt,Tt,nt),mt=new W1(L,at),ot=new w1,$=new L1(it),F=new Wv(L,C,J,st,p,l),gt=new O1(L,st,vt),Zt=new X1(R,St,vt,J),lt=new qv(R,it,St),At=new ay(R,it,St),St.programs=j.programs,L.capabilities=vt,L.extensions=it,L.properties=at,L.renderLists=ot,L.shadowMap=gt,L.state=J,L.info=St}x!==Bi&&(N=new uy(x,e.width,e.height,o,n,r));let Mt=new Yu(L,R);this.xr=Mt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(w){w!==void 0&&(bt=w,this.setSize(Ut,kt,!1))},this.getSize=function(w){return w.set(Ut,kt)},this.setSize=function(w,G,rt=!0){if(Mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=w,kt=G,e.width=Math.floor(w*bt),e.height=Math.floor(G*bt),rt===!0&&(e.style.width=w+"px",e.style.height=G+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(Ut*bt,kt*bt).floor()},this.setDrawingBufferSize=function(w,G,rt){Ut=w,kt=G,bt=rt,e.width=Math.floor(w*rt),e.height=Math.floor(G*rt),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===Bi){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(Yt)},this.setViewport=function(w,G,rt,K){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,G,rt,K),J.viewport(tt.copy(Yt).multiplyScalar(Z()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,G,rt,K){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,G,rt,K),J.scissor(Rt.copy(te).multiplyScalar(Z()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){J.setScissorTest(re=w)},this.setOpaqueSort=function(w){Gt=w},this.setTransparentSort=function(w){Te=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,rt=!0){let K=0;if(w){let Q=!1;if(q!==null){let Lt=q.texture.format;Q=m.has(Lt)}if(Q){let Lt=q.texture.type,Ht=g.has(Lt),It=F.getClearColor(),Ot=F.getClearAlpha(),Xt=It.r,se=It.g,ve=It.b;Ht?(v[0]=Xt,v[1]=se,v[2]=ve,v[3]=Ot,R.clearBufferuiv(R.COLOR,0,v)):(M[0]=Xt,M[1]=se,M[2]=ve,M[3]=Ot,R.clearBufferiv(R.COLOR,0,M))}else K|=R.COLOR_BUFFER_BIT}G&&(K|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(K|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&R.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),F.dispose(),ot.dispose(),$.dispose(),pt.dispose(),at.dispose(),C.dispose(),st.dispose(),k.dispose(),Tt.dispose(),Zt.dispose(),j.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",md),Mt.removeEventListener("sessionend",gd),Ds.stop()};function Jt(w){w.preventDefault(),_a("WebGLRenderer: Context Lost."),U=!0}function ae(){_a("WebGLRenderer: Context Restored."),U=!1;let w=St.autoReset,G=gt.enabled,rt=gt.autoUpdate,K=gt.needsUpdate,Q=gt.type;le(),St.autoReset=w,gt.enabled=G,gt.autoUpdate=rt,gt.needsUpdate=K,gt.type=Q}function Ft(w){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ie(w){let G=w.target;G.removeEventListener("dispose",Ie),di(G)}function di(w){cs(w),at.remove(w)}function cs(w){let G=at.get(w).programs;G!==void 0&&(G.forEach(function(rt){j.releaseProgram(rt)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,rt,K,Q,Lt){G===null&&(G=I);let Ht=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,It=P0(w,G,rt,K,Q);J.setMaterial(K,Ht);let Ot=rt.index,Xt=1;if(K.wireframe===!0){if(Ot=k.getWireframeAttribute(rt),Ot===void 0)return;Xt=2}let se=rt.drawRange,ve=rt.attributes.position,Vt=se.start*Xt,ye=(se.start+se.count)*Xt;Lt!==null&&(Vt=Math.max(Vt,Lt.start*Xt),ye=Math.min(ye,(Lt.start+Lt.count)*Xt)),Ot!==null?(Vt=Math.max(Vt,0),ye=Math.min(ye,Ot.count)):ve!=null&&(Vt=Math.max(Vt,0),ye=Math.min(ye,ve.count));let ii=ye-Vt;if(ii<0||ii===1/0)return;Tt.setup(Q,K,It,rt,Ot);let He,Fe=lt;if(Ot!==null&&(He=S.get(Ot),Fe=At,Fe.setIndex(He)),Q.isMesh)K.wireframe===!0?(J.setLineWidth(K.wireframeLinewidth*Z()),Fe.setMode(R.LINES)):Fe.setMode(R.TRIANGLES);else if(Q.isLine){let Mi=K.linewidth;Mi===void 0&&(Mi=1),J.setLineWidth(Mi*Z()),Q.isLineSegments?Fe.setMode(R.LINES):Q.isLineLoop?Fe.setMode(R.LINE_LOOP):Fe.setMode(R.LINE_STRIP)}else Q.isPoints?Fe.setMode(R.POINTS):Q.isSprite&&Fe.setMode(R.TRIANGLES);if(Q.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Mi=Q._multiDrawStarts,Wt=Q._multiDrawCounts,Pi=Q._multiDrawCount,Re=Ot?S.get(Ot).bytesPerElement:1,Ns=at.get(K).currentProgram.getUniforms();for(let bi=0;bi<Pi;bi++)Ns.setValue(R,"_gl_DrawID",bi),Fe.render(Mi[bi]/Re,Wt[bi])}else if(Q.isInstancedMesh)Fe.renderInstances(Vt,ii,Q.count);else if(rt.isInstancedBufferGeometry){let Mi=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Wt=Math.min(rt.instanceCount,Mi);Fe.renderInstances(Vt,ii,Wt)}else Fe.render(Vt,ii)};function pd(w,G,rt,K){z!==null&&w.isNodeMaterial&&z.setObject(K,w),wt===!0&&nt.setState(w,rt,!1),w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=ti,w.needsUpdate=!0,ta(w,G,K),w.side=Es,w.needsUpdate=!0,ta(w,G,K),w.side=qe):ta(w,G,K)}this.compile=function(w,G,rt=null){rt===null&&(rt=w),z!==null&&z.renderStart(w,G,rt),T=$.get(rt),T.init(G),b.push(T),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),w!==rt&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Bt=this.localClippingEnabled,wt=nt.init(this.clippingPlanes,Bt),wt===!0&&nt.setGlobalState(this.clippingPlanes,G),z!==null&&gt.render(T.state.shadowsArray,rt,G);let K=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Lt=Q.material;if(Lt)if(Array.isArray(Lt))for(let Ht=0;Ht<Lt.length;Ht++){let It=Lt[Ht];pd(It,rt,G,Q),K.add(It)}else pd(Lt,rt,G,Q),K.add(Lt)}),T=b.pop(),z!==null&&z.renderEnd(),K},this.compileAsync=function(w,G,rt=null){let K=this.compile(w,G,rt);return new Promise(Q=>{function Lt(){if(K.forEach(function(Ht){let Ot=at.get(Ht).currentProgram;(Ot===void 0||Ot.isReady())&&K.delete(Ht)}),K.size===0){Q(w);return}setTimeout(Lt,10)}it.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let bh=null;function R0(w){bh&&bh(w)}function md(){Ds.stop()}function gd(){Ds.start()}let Ds=new _p;Ds.setAnimationLoop(R0),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(w){bh=w,Mt.setAnimationLoop(w),w===null?Ds.stop():Ds.start()},Mt.addEventListener("sessionstart",md),Mt.addEventListener("sessionend",gd),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(w,G);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,K=N!==null&&(q===null||rt)&&N.begin(L,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(G),G=Mt.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,G,q),T=$.get(w,b.length),T.init(G),T.state.textureUnits=pt.getTextureUnits(),b.push(T),Pt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Et.setFromArrayCamera(G):ft.setFromProjectionMatrix(Pt,en,G.reversedDepth),Bt=this.localClippingEnabled,wt=nt.init(this.clippingPlanes,Bt),E=ot.get(w,y.length),E.init(),y.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Ht=L.xr.getDepthSensingMesh();Ht!==null&&Sh(Ht,G,-1/0,L.sortObjects)}Sh(w,G,0,L.sortObjects),E.finish(),z!==null&&z.updateLights(T.state.lightsArray),L.sortObjects===!0&&E.sort(Gt,Te),W=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,W&&F.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),wt===!0&&nt.beginShadows();let Q=T.state.shadowsArray;if(gt.render(Q,w,G),wt===!0&&nt.endShadows(),(K&&N.hasRenderPass())===!1){let Ht=E.opaque,It=E.transmissive;if(T.setupLights(),G.isArrayCamera){let Ot=G.cameras;if(It.length>0)for(let Xt=0,se=Ot.length;Xt<se;Xt++){let ve=Ot[Xt];vd(Ht,It,w,ve)}W&&F.render(w);for(let Xt=0,se=Ot.length;Xt<se;Xt++){let ve=Ot[Xt];xd(E,w,ve,ve.viewport)}}else It.length>0&&vd(Ht,It,w,G),W&&F.render(w),xd(E,w,G)}q!==null&&H===0&&(pt.updateMultisampleRenderTarget(q),pt.updateRenderTargetMipmap(q)),K&&N.end(L),w.isScene===!0&&w.onAfterRender(L,w,G),Tt.resetDefaultState(),X=-1,Y=null,b.pop(),b.length>0?(T=b[b.length-1],pt.setTextureUnits(T.state.textureUnits),wt===!0&&nt.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,z!==null&&z.renderEnd()};function Sh(w,G,rt,K){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)rt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ht=G.isArrayCamera?Et:ft;if(!w.frustumCulled||w.intersectsFrustum(Ht)){K&&P.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pt);let It=st.update(w),Ot=w.material;Ot.visible&&E.push(w,It,Ot,rt,P.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let Ht=G.isArrayCamera?Et:ft;if(!w.frustumCulled||w.intersectsFrustum(Ht)){let It=st.update(w),Ot=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),P.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),P.copy(It.boundingSphere.center)),P.applyMatrix4(w.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ot)){let Xt=It.groups;for(let se=0,ve=Xt.length;se<ve;se++){let Vt=Xt[se],ye=Ot[Vt.materialIndex];ye&&ye.visible&&E.push(w,It,ye,rt,P.z,Vt,G)}}else Ot.visible&&E.push(w,It,Ot,rt,P.z,null,G)}}}let Lt=w.children;for(let Ht=0,It=Lt.length;Ht<It;Ht++)Sh(Lt[Ht],G,rt,K)}function xd(w,G,rt,K){let{opaque:Q,transmissive:Lt,transparent:Ht}=w;T.setupLightsView(rt),wt===!0&&nt.setGlobalState(L.clippingPlanes,rt),K&&J.viewport(tt.copy(K)),Q.length>0&&Ro(Q,G,rt),Lt.length>0&&Ro(Lt,G,rt),Ht.length>0&&Ro(Ht,G,rt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function vd(w,G,rt,K){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let Vt=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Qe(1,1,{generateMipmaps:!0,type:Vt?li:Bi,minFilter:es,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Lt=T.state.transmissionRenderTarget[K.id],Ht=K.viewport||tt;Lt.setSize(Ht.z*L.transmissionResolutionScale,Ht.w*L.transmissionResolutionScale);let It=L.getRenderTarget(),Ot=L.getActiveCubeFace(),Xt=L.getActiveMipmapLevel();L.setRenderTarget(Lt),L.getClearColor(et),xt=L.getClearAlpha(),xt<1&&L.setClearColor(16777215,.5),L.clear(),W&&F.render(rt);let se=L.toneMapping;L.toneMapping=Dn;let ve=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),wt===!0&&nt.setGlobalState(L.clippingPlanes,K),Ro(w,rt,K),pt.updateMultisampleRenderTarget(Lt),pt.updateRenderTargetMipmap(Lt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ye=0,ii=G.length;ye<ii;ye++){let He=G[ye],{object:Fe,geometry:Mi,material:Wt,group:Pi}=He;if(Wt.side===qe&&Fe.layers.test(K.layers)){let Re=Wt.side;Wt.side=ti,Wt.needsUpdate=!0,yd(Fe,rt,K,Mi,Wt,Pi),Wt.side=Re,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(pt.updateMultisampleRenderTarget(Lt),pt.updateRenderTargetMipmap(Lt))}L.setRenderTarget(It,Ot,Xt),L.setClearColor(et,xt),ve!==void 0&&(K.viewport=ve),L.toneMapping=se}function Ro(w,G,rt){let K=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Lt=w.length;Q<Lt;Q++){let Ht=w[Q],{object:It,geometry:Ot,group:Xt}=Ht,se=Ht.material;se.allowOverride===!0&&K!==null&&(se=K),It.layers.test(rt.layers)&&yd(It,G,rt,Ot,se,Xt)}}function yd(w,G,rt,K,Q,Lt){z!==null&&Q.isNodeMaterial&&z.setObject(w,Q),w.onBeforeRender(L,G,rt,K,Q,Lt),w.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(L,G,rt,K,w,Lt),Q.transparent===!0&&Q.side===qe&&Q.forceSinglePass===!1?(Q.side=ti,Q.needsUpdate=!0,L.renderBufferDirect(rt,G,K,Q,w,Lt),Q.side=Es,Q.needsUpdate=!0,L.renderBufferDirect(rt,G,K,Q,w,Lt),Q.side=qe):L.renderBufferDirect(rt,G,K,Q,w,Lt),w.onAfterRender(L,G,rt,K,Q,Lt)}function _d(w){let G=0;for(let rt of w)rt.texture!==null&&G++;return G}function ta(w,G,rt){G.isScene!==!0&&(G=I);let K=at.get(w),Q=T.state.lights,Lt=T.state.shadowsArray,Ht=Q.state.version,It=j.getParameters(w,Q.state,Lt,G,rt,T.state.lightProbeGridArray),Ot=j.getProgramCacheKey(It),Xt=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=C.get(w.envMap||K.environment,se),K.envMapRotation=K.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Ie),Xt=new Map,K.programs=Xt,K.programVariants=new Map);let ve=Xt.get(Ot);if(ve!==void 0){if(K.currentProgram===ve&&K.lightsStateVersion===Ht)return bd(w,It),ve}else It.uniforms=j.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,rt,It),w.onBeforeCompile(It,L),ve=j.acquireProgram(It,Ot),Xt.set(Ot,ve),K.uniforms=It.uniforms;let Vt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),bd(w,It),K.needsLights=L0(w),K.lightsStateVersion=Ht,K.needsLights&&(Vt.ambientLightColor.value=Q.state.ambient,Vt.lightProbe.value=Q.state.probe,Vt.sunLights.value=Q.state.sun,Vt.sunLightShadows.value=Q.state.sunShadow,Vt.directionalLights.value=Q.state.directional,Vt.directionalLightShadows.value=Q.state.directionalShadow,Vt.spotLights.value=Q.state.spot,Vt.spotLightShadows.value=Q.state.spotShadow,Vt.rectAreaLights.value=Q.state.rectArea,Vt.ltc_1.value=Q.state.rectAreaLTC1,Vt.ltc_2.value=Q.state.rectAreaLTC2,Vt.pointLights.value=Q.state.point,Vt.pointLightShadows.value=Q.state.pointShadow,Vt.hemisphereLights.value=Q.state.hemi,Vt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Vt.sunShadowCascade.value=Q.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Q.state.spotLightMatrix,Vt.spotLightMap.value=Q.state.spotLightMap,Vt.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=_d(T.state.lightProbeGridArray),K.currentProgram=ve,K.uniformsList=null,ve}function C0(w,G,rt,K,Q){let Lt=at.get(w),Ht=Lt.currentProgram.id+","+K+","+Q,It=Lt.programVariants.get(Ht);return It===void 0?(It=ta(w,G,rt),Lt.programVariants.set(Ht,It)):(Lt.currentProgram=It,Lt.uniformsList=null,Lt.outputColorSpace=K,Lt.toneMapping=Q),It}function Md(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Hr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function bd(w,G){let rt=at.get(w);rt.outputColorSpace=G.outputColorSpace,rt.batching=G.batching,rt.batchingColor=G.batchingColor,rt.instancing=G.instancing,rt.instancingColor=G.instancingColor,rt.instancingMorph=G.instancingMorph,rt.skinning=G.skinning,rt.morphTargets=G.morphTargets,rt.morphNormals=G.morphNormals,rt.morphColors=G.morphColors,rt.morphTargetsCount=G.morphTargetsCount,rt.numClippingPlanes=G.numClippingPlanes,rt.numIntersection=G.numClipIntersection,rt.vertexAlphas=G.vertexAlphas,rt.vertexTangents=G.vertexTangents,rt.toneMapping=G.toneMapping}function P0(w,G,rt,K,Q){G.isScene!==!0&&(G=I),pt.resetTextureUnits();let Lt=G.fog,Ht=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,It=q===null?L.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:fe.workingColorSpace,Ot=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xt=C.get(K.envMap||Ht,Ot),se=K.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ve=!!rt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!rt.morphAttributes.position,ye=!!rt.morphAttributes.normal,ii=!!rt.morphAttributes.color,He=Dn;K.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(He=L.toneMapping);let Fe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Mi=Fe!==void 0?Fe.length:0,Wt=at.get(K),Pi=T.state.lights;if(wt===!0&&(Bt===!0||w!==Y)){let Ze=w===Y&&K.id===X;nt.setState(K,w,Ze)}let Re=!1,Ns=!1;K.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Pi.state.version||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Xt||K.fog===!0&&Wt.fog!==Lt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==nt.numPlanes||Wt.numIntersection!==nt.numIntersection)||Wt.vertexAlphas!==se||Wt.vertexTangents!==ve||Wt.morphTargets!==Vt||Wt.morphNormals!==ye||Wt.morphColors!==ii||Wt.morphTargetsCount!==Mi||Wt.numLightProbeGrids!==_d(T.state.lightProbeGridArray)?Re=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==He)&&(Ns=!0):(Re=!0,Wt.__version=K.version);let bi=Wt.currentProgram;(Re===!0||Ns===!0)&&(bi=Ns===!0?C0(K,G,Q,It,He):ta(K,G,Q),z&&K.isNodeMaterial&&z.onUpdateProgram(K,bi,Wt));let Co=!1,hs=!1,Us=!1,Se=bi.getUniforms(),gi=Wt.uniforms;if(J.useProgram(bi.program)&&(Co=!0,hs=!0,Us=!0),K.id!==X&&(X=K.id,hs=!0),Co||Y!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(R,"projectionMatrix",w.projectionMatrix),Se.setValue(R,"viewMatrix",w.matrixWorldInverse);let fi=Se.map.cameraPosition;fi!==void 0&&fi.setValue(R,Kt.setFromMatrixPosition(w.matrixWorld)),vt.logarithmicDepthBuffer&&Se.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Se.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,hs=!0,Us=!0)}if(Wt.needsLights&&(Pi.state.sunShadowMap.length>0&&Se.setValue(R,"sunShadowMap",Pi.state.sunShadowMap,pt),Pi.state.directionalShadowMap.length>0&&Se.setValue(R,"directionalShadowMap",Pi.state.directionalShadowMap,pt),Pi.state.spotShadowMap.length>0&&Se.setValue(R,"spotShadowMap",Pi.state.spotShadowMap,pt),Pi.state.pointShadowMap.length>0&&Se.setValue(R,"pointShadowMap",Pi.state.pointShadowMap,pt)),Q.isSkinnedMesh){Se.setOptional(R,Q,"bindMatrix"),Se.setOptional(R,Q,"bindMatrixInverse");let Ze=Q.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Se.setValue(R,"boneTexture",Ze.boneTexture,pt))}Q.isBatchedMesh&&(Se.setOptional(R,Q,"batchingTexture"),Se.setValue(R,"batchingTexture",Q._matricesTexture,pt),Se.setOptional(R,Q,"batchingIdTexture"),Se.setValue(R,"batchingIdTexture",Q._indirectTexture,pt),Se.setOptional(R,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(R,"batchingColorTexture",Q._colorsTexture,pt));let un=rt.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&dt.update(Q,rt,bi),(hs||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,Se.setValue(R,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(gi.envMapIntensity.value=G.environmentIntensity),gi.dfgLUT!==void 0&&(gi.dfgLUT.value=Y1()),hs){if(Se.setValue(R,"toneMappingExposure",L.toneMappingExposure),Wt.needsLights&&I0(gi,Us),Lt&&K.fog===!0&&mt.refreshFogUniforms(gi,Lt),mt.refreshMaterialUniforms(gi,K,bt,kt,T.state.transmissionRenderTarget[w.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ze=_,fi=0;for(let Vn of T.state.lightProbeGridArray)Vn.texture!==null&&(Ze.textures[fi]=Vn.texture,Ze.min[fi]=Vn.boundingBox.min,Ze.max[fi]=Vn.boundingBox.max,Ze.resolution[fi]=Vn.resolution,fi++);for(let Vn in Ze)Ze[Vn].length=fi;gi.probesSH.value=Ze.textures,gi.probesMin.value=Ze.min,gi.probesMax.value=Ze.max,gi.probesResolution.value=Ze.resolution}Hr.upload(R,Md(Wt),gi,pt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hr.upload(R,Md(Wt),gi,pt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Se.setValue(R,"center",Q.center),Se.setValue(R,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(R,"normalMatrix",Q.normalMatrix),Se.setValue(R,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Ze=K.uniformsGroups;for(let fi=0,Vn=Ze.length;fi<Vn;fi++){let Ed=Ze[fi];Zt.update(Ed,bi),Zt.bind(Ed,bi)}}return bi}function I0(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function L0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,G,rt){let K=at.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),at.get(w.texture).__webglTexture=G,at.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:rt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let rt=at.get(w);rt.__webglFramebuffer=G,rt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,rt=0){q=w,V=G,H=rt;let K=null,Q=!1,Lt=!1;if(w){let It=at.get(w);if(It.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(R.FRAMEBUFFER,It.__webglFramebuffer),tt.copy(w.viewport),Rt.copy(w.scissor),zt=w.scissorTest,J.viewport(tt),J.scissor(Rt),J.setScissorTest(zt),X=-1;return}else if(It.__webglFramebuffer===void 0)pt.setupRenderTarget(w);else if(It.__hasExternalTextures)pt.rebindTextures(w,at.get(w.texture).__webglTexture,at.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(It.__boundDepthTexture!==se){if(se!==null&&at.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let Xt=at.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[G])?K=Xt[G][rt]:K=Xt[G],Q=!0):w.samples>0&&pt.useMultisampledRTT(w)===!1?K=at.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?K=Xt[rt]:K=Xt,tt.copy(w.viewport),Rt.copy(w.scissor),zt=w.scissorTest}else tt.copy(Yt).multiplyScalar(bt).floor(),Rt.copy(te).multiplyScalar(bt).floor(),zt=re;if(rt!==0&&(K=B),J.bindFramebuffer(R.FRAMEBUFFER,K)&&J.drawBuffers(w,K),J.viewport(tt),J.scissor(Rt),J.setScissorTest(zt),Q){let It=at.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,rt)}else if(Lt){let It=G;for(let Ot=0;Ot<w.textures.length;Ot++){let Xt=at.get(w.textures[Ot]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ot,Xt.__webglTexture,rt,It)}}else if(w!==null&&rt!==0){let It=at.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,It.__webglTexture,rt)}X=-1};function Sd(w){let G=at.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=vt.textureFormatReadable(w.format),G.__typeReadable=vt.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,rt,K,Q,Lt,Ht,It=0){if(!(w&&w.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){J.bindFramebuffer(R.FRAMEBUFFER,Ot);try{let Xt=w.textures[It],se=Xt.format,ve=Xt.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+It);let Vt=Sd(Xt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-K&&rt>=0&&rt<=w.height-Q&&R.readPixels(G,rt,K,Q,_t.convert(se),_t.convert(ve),Lt)}finally{let Xt=q!==null?at.get(q).__webglFramebuffer:null;J.bindFramebuffer(R.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,G,rt,K,Q,Lt,Ht,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(G>=0&&G<=w.width-K&&rt>=0&&rt<=w.height-Q){J.bindFramebuffer(R.FRAMEBUFFER,Ot);let Xt=w.textures[It],se=Xt.format,ve=Xt.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+It);let Vt=Sd(Xt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ye),R.bufferData(R.PIXEL_PACK_BUFFER,Lt.byteLength,R.STREAM_READ),R.readPixels(G,rt,K,Q,_t.convert(se),_t.convert(ve),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let ii=q!==null?at.get(q).__webglFramebuffer:null;J.bindFramebuffer(R.FRAMEBUFFER,ii);let He=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Vf(R,He,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ye),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Lt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ye),R.deleteSync(He),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,rt=0){let K=Math.pow(2,-rt),Q=Math.floor(w.image.width*K),Lt=Math.floor(w.image.height*K),Ht=G!==null?G.x:0,It=G!==null?G.y:0;pt.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,rt,0,0,Ht,It,Q,Lt),J.unbindTexture()},this.copyTextureToTexture=function(w,G,rt=null,K=null,Q=0,Lt=0){let Ht,It,Ot,Xt,se,ve,Vt,ye,ii,He=w.isCompressedTexture?w.mipmaps[Lt]:w.image;if(rt!==null)Ht=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,Xt=rt.min.x,se=rt.min.y,ve=rt.isBox3?rt.min.z:0;else{let Se=Math.pow(2,-Q);Ht=Math.floor(He.width*Se),It=Math.floor(He.height*Se),w.isDataArrayTexture?Ot=He.depth:w.isData3DTexture?Ot=Math.floor(He.depth*Se):Ot=1,Xt=0,se=0,ve=0}K!==null?(Vt=K.x,ye=K.y,ii=K.z):(Vt=0,ye=0,ii=0);let Fe=_t.convert(G.format),Mi=_t.convert(G.type),Wt;G.isData3DTexture?(pt.setTexture3D(G,0),Wt=R.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(pt.setTexture2DArray(G,0),Wt=R.TEXTURE_2D_ARRAY):(pt.setTexture2D(G,0),Wt=R.TEXTURE_2D),J.activeTexture(R.TEXTURE0),J.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),J.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),J.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);let Pi=J.getParameter(R.UNPACK_ROW_LENGTH),Re=J.getParameter(R.UNPACK_IMAGE_HEIGHT),Ns=J.getParameter(R.UNPACK_SKIP_PIXELS),bi=J.getParameter(R.UNPACK_SKIP_ROWS),Co=J.getParameter(R.UNPACK_SKIP_IMAGES);J.pixelStorei(R.UNPACK_ROW_LENGTH,He.width),J.pixelStorei(R.UNPACK_IMAGE_HEIGHT,He.height),J.pixelStorei(R.UNPACK_SKIP_PIXELS,Xt),J.pixelStorei(R.UNPACK_SKIP_ROWS,se),J.pixelStorei(R.UNPACK_SKIP_IMAGES,ve);let hs=w.isDataArrayTexture||w.isData3DTexture,Us=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let Se=at.get(w),gi=at.get(G),un=at.get(Se.__renderTarget),Ze=at.get(gi.__renderTarget);J.bindFramebuffer(R.READ_FRAMEBUFFER,un.__webglFramebuffer),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let fi=0;fi<Ot;fi++)hs&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,at.get(w).__webglTexture,Q,ve+fi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,at.get(G).__webglTexture,Lt,ii+fi)),R.blitFramebuffer(Xt,se,Xt+Ht,se+It,Vt,ye,Vt+Ht,ye+It,R.DEPTH_BUFFER_BIT,R.NEAREST);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||at.has(w)){let Se=at.get(w),gi=at.get(G);J.bindFramebuffer(R.READ_FRAMEBUFFER,A),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,O);for(let un=0;un<Ot;un++)hs?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Se.__webglTexture,Q,ve+un):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Se.__webglTexture,Q),Us?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,gi.__webglTexture,Lt,ii+un):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,gi.__webglTexture,Lt),Q!==0?R.blitFramebuffer(Xt,se,Xt+Ht,se+It,Vt,ye,Vt+Ht,ye+It,R.COLOR_BUFFER_BIT,R.NEAREST):Us?R.copyTexSubImage3D(Wt,Lt,Vt,ye,ii+un,Xt,se,Ht,It):R.copyTexSubImage2D(Wt,Lt,Vt,ye,Xt,se,Ht,It);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Us?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Wt,Lt,Vt,ye,ii,Ht,It,Ot,Fe,Mi,He.data):G.isCompressedArrayTexture?R.compressedTexSubImage3D(Wt,Lt,Vt,ye,ii,Ht,It,Ot,Fe,He.data):R.texSubImage3D(Wt,Lt,Vt,ye,ii,Ht,It,Ot,Fe,Mi,He):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Lt,Vt,ye,Ht,It,Fe,Mi,He.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Lt,Vt,ye,He.width,He.height,Fe,He.data):R.texSubImage2D(R.TEXTURE_2D,Lt,Vt,ye,Ht,It,Fe,Mi,He);J.pixelStorei(R.UNPACK_ROW_LENGTH,Pi),J.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Re),J.pixelStorei(R.UNPACK_SKIP_PIXELS,Ns),J.pixelStorei(R.UNPACK_SKIP_ROWS,bi),J.pixelStorei(R.UNPACK_SKIP_IMAGES,Co),Lt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&R.generateMipmap(Wt),J.unbindTexture()},this.initRenderTarget=function(w){at.get(w).__webglFramebuffer===void 0&&pt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pt.setTextureCube(w,0):w.isData3DTexture?pt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pt.setTexture2DArray(w,0):pt.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){V=0,H=0,q=null,J.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Cs={};N0(Cs,{ARENA:()=>Ni,BRIDGE:()=>Dc,CASTLE:()=>Oe,CAULDRON:()=>Lc,CAUSEWAY:()=>Zu,COLOSSUS:()=>zi,GORGE:()=>me,GROVE:()=>As,HALF:()=>rs,HAMLET:()=>Wr,LIGHTHOUSE:()=>Fn,PLAZAS:()=>po,REGIONS:()=>$u,RES:()=>Z1,ROADS:()=>Nc,RUINS:()=>vi,START:()=>On,STEP:()=>$1,STONECIRCLE:()=>Rs,VILLAGE_Y:()=>an,coastX:()=>$i,riverWaterY:()=>ki,riverZ:()=>De});var rs=260,Z1=261,$1=2,an=4,Oe={x:0,z:-188,rPlat:38,rChasm:66,y:14},Zu={x:0,z0:-104,z1:-151,y:14,w:9},Fn={x:170,z:-40},Wr={x:-72,z:-98},Ni={x:-90,z:-124},zi={x:-100,z:-146},As={x:32,z:168},Lc={x:29,z:163},vi={x:-112,z:172},Rs={x:-128,z:10},Dc={x:6,z0:53,z1:103,y:6,w:8},me={w0:-215,e0:140},On={x:0,z:38,yaw:0};function De(s){return 74+7*Math.sin(s/40)+3*Math.sin(s/17+1.3)}function ki(s){return-2-(Math.min(Math.max(s,me.w0),me.e0)-me.w0)*.008}function $i(s){return 198+8*Math.sin(s/38)+4*Math.sin(s/11+2)}var Nc=[{id:"main",type:"cobble",w:10.6,pts:[[0,46],[0,-50]]},{id:"cross",type:"cobble",w:7,pts:[[-54,-4],[54,-4]]},{id:"southgate",type:"cobble",w:6.5,pts:[[0,44,4],[2.5,49,5],[6,53.5,6]]},{id:"north",type:"cobble",w:6.5,pts:[[0,-72,4],[0,-86],[0,-104.5,14]]},{id:"east",type:"cobble",w:5,pts:[[52,-4],[70,-7],[92,-9],[112,-14],[128,-20],[139,-27],[149,-22],[157,-17],[164,-23],[166,-31]]},{id:"forest",type:"dirt",w:4.2,pts:[[6,102.5,6],[8,110],[13,124],[19,139],[25,152],[28,160]]},{id:"ruins",type:"dirt",w:3.6,pts:[[13,124],[-8,136],[-36,148],[-64,158],[-88,166],[-104,171]]},{id:"trail",type:"dirt",w:3.2,pts:[[13,55],[21,59,2.6],[29,64,.2],[37,68.4,-1.9],[50,71.2,-2.9],[62,70.5]]},{id:"hamlet",type:"dirt",w:4,pts:[[-11,-67],[-24,-74],[-42,-82],[-58,-90],[-70,-98],[-82,-109],[-90,-121]]},{id:"west",type:"dirt",w:4,pts:[[-54,-4],[-75,-2],[-100,4],[-121,9]]},{id:"beach",type:"dirt",w:3.2,pts:[[128,-20],[146,-4],[160,12],[174,24]]}],po=[{type:"disc",x:0,z:-62,r:14},{type:"rect",x:17.5,z:-15.6,hx:12.5,hz:8.4},{type:"rect",x:0,z:-155,hx:10,hz:5,y:14}],$u=[{id:"castle",name:"Citadelle d\u2019Astrelune",mood:"mystic",test:(s,t)=>t<-100&&Math.abs(s)<70},{id:"hamlet",name:"Hameau-de-Pierre",mood:"dark",test:(s,t)=>Math.hypot(s+80,t+112)<48},{id:"village",name:"Brumeval",mood:"calm",test:(s,t)=>s>-62&&s<62&&t>-80&&t<50},{id:"lighthouse",name:"Pointe-aux-Lunes",mood:"sea",test:(s,t)=>s>135&&t<52},{id:"gorge",name:"Gorge des Lueurs",mood:"mystic",test:(s,t)=>Math.abs(t-De(s))<26&&s>-230&&s<150},{id:"grove",name:"Clairi\xE8re de Z\xE9phyrin",mood:"grove",test:(s,t)=>Math.hypot(s-32,t-168)<30},{id:"ruins",name:"Ruines de Vieille-Garde",mood:"dark",test:(s,t)=>Math.hypot(s+112,t-172)<34},{id:"forest",name:"Bois-Lumi\xE8re",mood:"grove",test:(s,t)=>t>95},{id:"circle",name:"Cercle des Veilleurs",mood:"mystic",test:(s,t)=>Math.hypot(s+128,t-10)<22},{id:"west",name:"Landes de l\u2019Ouest",mood:"calm",test:(s,t)=>s<-62},{id:"hills",name:"Collines de Brume",mood:"calm",test:()=>!0}];var Ip=Math.PI*2,ge=(s,t,e)=>s<t?t:s>e?e:s,he=(s,t,e)=>s+(t-s)*e,ne=(s,t,e)=>{let i=ge((e-s)/(t-s),0,1);return i*i*(3-2*i)},Be=(s,t,e,i)=>he(s,t,1-Math.exp(-e*i));function Bn(s){return s=(s+Math.PI)%Ip,s<0&&(s+=Ip),s-Math.PI}var Xr=(s,t,e,i)=>s+Bn(t-s)*(1-Math.exp(-e*i));function je(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Uc(s,t,e=0){let i=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}function Ji(s,t,e=0){let i=Math.floor(s),n=Math.floor(t),r=s-i,a=t-n,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Uc(i,n,e),h=Uc(i+1,n,e),d=Uc(i,n+1,e),u=Uc(i+1,n+1,e);return c+(h-c)*o+(d-c)*l+(c-h-d+u)*o*l}function Fc(s,t,e=4,i=0){let n=0,r=.5,a=0;for(let o=0;o<e;o++)n+=r*Ji(s,t,i+o*17),a+=r,s*=2.03,t*=2.03,r*=.5;return n/a}function Lp(s,t,e=4,i=0){let n=0,r=.5,a=0;for(let o=0;o<e;o++){let l=1-Math.abs(Ji(s,t,i+o*31)*2-1);n+=r*l*l,a+=r,s*=2.1,t*=2.1,r*=.5}return n/a}var yS=je(20261215);var{HALF:ze,RES:xe,STEP:Hi}=Cs,Ui=new Float32Array(xe*xe),as=new Float32Array(xe*xe*4),Ku=new Float32Array(xe*xe);function Dp(s,t){let e=4.5+(Fc(s*.011+10,t*.011-7,4,3)-.5)*9+(Fc(s*.004+3,t*.004+9,3,7)-.5)*10,i=ne(-185,-245,t)*(1-.7*(1-ne(45,100,Math.abs(s)))),n=ne(-170,-235,s),r=ne(212,250,t),a=Math.max(i,n,r);a>.001&&(e+=a*a*(22+Lp(s*.017,t*.017,4,5)*80));let o=Math.hypot(s-166,t+38);e+=21*(1-ne(12,46,o));let l=$i(t),c=ne(l-44,l-22,s)*ne(-8,6,t)*(1-ne(40,54,t));e=he(e,1.1+Math.max(0,l-s)*.035,c);let h=ne(l-14,l+6,s);return e=he(e,-9+Ji(s*.05,t*.05)*2,h),e}function qr(s,t,e,i,n,r,a,o){let l=Math.hypot(t-i,e-n);return he(s,o,1-ne(r,r+a,l))}var Ju={};function Oc(s,t,e){return Ju[s]===void 0&&(Ju[s]=Dp(t,e)),Ju[s]}function ju(s,t){let e=Dp(s,t),i=Math.max(Math.abs(s)-56,Math.abs(t+15)-61);e=he(e,4,1-ne(0,22,i));let n=Math.hypot(s-Oe.x,t-Oe.z);if(n<112){let a=14-Math.max(0,n-84)*.42;e=Math.max(e,he(e,a,ne(114,100,n)))}if(n<Oe.rPlat+1)e=Oe.y;else if(n<Oe.rChasm+2){let a=Math.min(ne(Oe.rPlat,Oe.rPlat+5,n),1-ne(Oe.rChasm-5,Oe.rChasm+1,n));e=he(e,-26+Ji(s*.1,t*.1)*4,a)}e=qr(e,s,t,Wr.x,Wr.z,22,14,8),e=qr(e,s,t,Ni.x,Ni.z,22,14,9);let r=Math.hypot(s+116,t+168);if(r<48){let a=1-ne(8,38,r);e=Math.max(e,he(e,9+30*a+Ji(s*.08,t*.08)*3*a,1-ne(32,48,r)))}if(e=qr(e,s,t,As.x,As.z,16,12,Oc("grove",As.x,As.z)),e=qr(e,s,t,vi.x,vi.z,20,12,Oc("ruins",vi.x,vi.z)),e=qr(e,s,t,Fn.x,Fn.z,9,6,Oc("lh",Fn.x,Fn.z)),e=qr(e,s,t,Rs.x,Rs.z,10,8,Oc("sc",Rs.x,Rs.z)),s>me.w0-40&&s<me.e0+20){let a=De(s),o=Math.abs(t-a),l=Ji(s*.07,t*.07),c=18+l*5,h=9+l*1.5,d=5.5;if(o<c){let u=ki(s),f;if(o<d)f=u-1.7+o/d*.7;else if(o<h)f=u+.15+(o-d)/(h-d)*1.1;else{let x=(o-h)/(c-h);f=u+1.25+Math.pow(x,1.5)*(e-u-1.25)+(Ji(s*.3,t*.3)-.5)*2.5*Math.sin(x*Math.PI)}let p=Math.min(ne(me.w0-3,me.w0+5,s),1-ne(me.e0-4,me.e0+3,s));e=he(e,Math.min(e,f),p)}}return e}var Qu=[];function J1(){for(let s of Nc){let t=s.pts.map(r=>({x:r[0],z:r[1],h:r[2]!=null?r[2]:ju(r[0],r[1]),ex:r[2]!=null})),e=[];for(let r=0;r<t.length-1;r++){let a=t[r],o=t[r+1],l=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.ceil(l/1.5));for(let h=0;h<c;h++){let d=h/c,u=he(a.x,o.x,d),f=he(a.z,o.z,d),p=a.ex||o.ex;e.push({x:u,z:f,h:p?he(a.h,o.h,d):ju(u,f),fixed:p||h===0&&a.ex})}}let i=t[t.length-1];e.push({x:i.x,z:i.z,h:i.h,fixed:i.ex});let n=e.map(r=>r.h);for(let r=0;r<3;r++){for(let a=1;a<e.length-1;a++)e[a].fixed||(n[a]=(e[a-1].h+e[a].h*2+e[a+1].h)/4);for(let a=1;a<e.length-1;a++)e[a].fixed||(e[a].h=n[a])}s.samples=e;for(let r=0;r<e.length-1;r++){let a=e[r],o=e[r+1];Qu.push({ax:a.x,az:a.z,ah:a.h,bx:o.x,bz:o.z,bh:o.h,hw:s.w/2,type:s.type,road:s})}}}var Ks=16,Np=Math.ceil(ze*2/Ks),Bc=new Map;function K1(){Qu.forEach((s,t)=>{let e=s.hw+6,i=Math.floor((Math.min(s.ax,s.bx)-e+ze)/Ks),n=Math.floor((Math.max(s.ax,s.bx)+e+ze)/Ks),r=Math.floor((Math.min(s.az,s.bz)-e+ze)/Ks),a=Math.floor((Math.max(s.az,s.bz)+e+ze)/Ks);for(let o=i;o<=n;o++)for(let l=r;l<=a;l++){let c=l*Np+o;Bc.has(c)||Bc.set(c,[]),Bc.get(c).push(t)}})}function zc(s,t){let e=Math.floor((s+ze)/Ks),i=Math.floor((t+ze)/Ks),n=Bc.get(i*Np+e),r=null,a=1e9,o=0;if(!n)return null;for(let l of n){let c=Qu[l],h=c.bx-c.ax,d=c.bz-c.az,u=h*h+d*d,f=u>0?((s-c.ax)*h+(t-c.az)*d)/u:0;f=ge(f,0,1);let p=Math.hypot(s-c.ax-h*f,t-c.az-d*f)-c.hw;p<a&&(a=p,r=c,o=f)}return r?{seg:r,d:a,t:o,h:he(r.ah,r.bh,o)}:null}function Up(s){J1(),K1();for(let t=0;t<xe;t++){let e=-ze+t*Hi;for(let i=0;i<xe;i++){let n=-ze+i*Hi,r=ju(n,e),a=zc(n,e),o=0;a&&a.d<5&&(o=1-ne(-.4,a.seg.type==="dirt"?3.5:4.5,a.d),r=he(r,a.h-(a.d<0?.12:0),o),a.seg.type!=="dirt"&&(o=-o)),Ui[t*xe+i]=r,Ku[t*xe+i]=o}}s&&s();for(let t=0;t<xe;t++)for(let e=0;e<xe;e++){let i=t*xe+e,n=-ze+e*Hi,r=-ze+t*Hi,a=Ui[i],o=Ui[t*xe+Math.min(xe-1,e+1)]-Ui[t*xe+Math.max(0,e-1)],l=Ui[Math.min(xe-1,t+1)*xe+e]-Ui[Math.max(0,t-1)*xe+e],c=Math.hypot(o,l)/(2*Hi),h=ne(.55,1.05,c)+ne(26,44,a)*.7,d=$i(r),u=ne(3.2,1.2,a)*ne(d-60,d-36,n),f=Ku[i],p=Math.max(0,f)*.95;p+=(1-ne(16,24,Math.hypot(n-Wr.x,r-Wr.z)))*.5,p+=(1-ne(14,26,Math.hypot(n-vi.x,r-vi.z)))*.6,p+=(1-ne(10,16,Math.hypot(n-Ni.x,r-Ni.z)))*.5,p+=ne(.6,.8,Fc(n*.03,r*.03,3,77))*.5,n>me.w0&&n<me.e0&&Math.abs(r-De(n))<11&&(p+=.6,h+=.3),Math.hypot(n-Oe.x,r-Oe.z)<Oe.rPlat&&(p+=.4),h=ge(h,0,1),u=ge(u,0,1)*(1-h),p=ge(p,0,1)*(1-h)*(1-u);let x=Math.max(0,1-h-u-p);as[i*4]=x,as[i*4+1]=p,as[i*4+2]=h,as[i*4+3]=u}}function Ye(s,t){let e=(ge(s,-ze,ze-.001)+ze)/Hi,i=(ge(t,-ze,ze-.001)+ze)/Hi,n=Math.floor(e),r=Math.floor(i),a=e-n,o=i-r,l=Ui[r*xe+n],c=Ui[r*xe+n+1],h=Ui[(r+1)*xe+n],d=Ui[(r+1)*xe+n+1];return a+o<=1?l+(c-l)*a+(h-l)*o:d+(h-d)*(1-a)+(c-d)*(1-o)}function kc(s,t){return Math.hypot(Ye(s+1,t)-Ye(s-1,t),Ye(s,t+1)-Ye(s,t-1))/2}function Yr(s,t){let e=ge(Math.round((s+ze)/Hi),0,xe-1),i=ge(Math.round((t+ze)/Hi),0,xe-1);return Ku[i*xe+e]}function mo(s,t){let e=ge(Math.round((s+ze)/Hi),0,xe-1),n=(ge(Math.round((t+ze)/Hi),0,xe-1)*xe+e)*4;return[as[n],as[n+1],as[n+2],as[n+3]]}var j1=`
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
`,Q1=`
  vec3 nG = texture2D(tGrassN, vWP.xz * 0.17).xyz;
  vec3 nR = texture2D(normalMap, vNormalMapUv).xyz;
  vec3 mapN = mix(nG, nR, clamp(vSplat.z * 1.3 + vSplat.y * 0.4, 0.0, 1.0)) * 2.0 - 1.0;
`;function Fp(s){let t=new Je({color:16777215,roughness:.92,metalness:0,normalMap:s.rock.normalMap,normalScale:new ct(1.2,1.2)});t.onBeforeCompile=r=>{Object.assign(r.uniforms,{tGrass:{value:s.grass.map},tDirt:{value:s.dirt.map},tRock:{value:s.rock.map},tSand:{value:s.sand.map},tGrassN:{value:s.grass.normalMap},tNoise:{value:s.noise}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrass, tDirt, tRock, tSand, tGrassN, tNoise;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <map_fragment>",j1).replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",Q1)};let e=new ee,i=4,n=(xe-1)/i;for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=n+1,l=new Float32Array(o*o*3),c=new Float32Array(o*o*3),h=new Float32Array(o*o*2),d=new Float32Array(o*o*4);for(let m=0;m<o;m++)for(let g=0;g<o;g++){let v=a*n+g,M=r*n+m,_=M*xe+v,E=m*o+g,T=-ze+v*Hi,y=-ze+M*Hi;l[E*3]=T,l[E*3+1]=Ui[_],l[E*3+2]=y;let b=Ui[M*xe+Math.max(0,v-1)],N=Ui[M*xe+Math.min(xe-1,v+1)],L=Ui[Math.max(0,M-1)*xe+v],U=Ui[Math.min(xe-1,M+1)*xe+v],z=b-N,B=2*Hi,A=L-U,O=Math.hypot(z,B,A);c[E*3]=z/O,c[E*3+1]=B/O,c[E*3+2]=A/O,h[E*2]=T/10,h[E*2+1]=y/10;for(let V=0;V<4;V++)d[E*4+V]=as[_*4+V]}let u=new Uint32Array(n*n*6),f=0;for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=m*o+g,M=v+1,_=v+o,E=_+1;u[f++]=v,u[f++]=_,u[f++]=M,u[f++]=M,u[f++]=_,u[f++]=E}let p=new pe;p.setAttribute("position",new de(l,3)),p.setAttribute("normal",new de(c,3)),p.setAttribute("uv",new de(h,2)),p.setAttribute("splat",new de(d,4)),p.setIndex(new de(u,1)),p.computeBoundingSphere();let x=new Dt(p,t);x.receiveShadow=!0,e.add(x)}return e.userData.material=t,e}function Op(s){let t=new ee;for(let e of Nc){if(e.type==="dirt")continue;let i=e.samples,n=e.w/2,r=[],a=[],o=[],l=[],c=0;for(let f=0;f<i.length;f++){let p=i[Math.max(0,f-1)],x=i[Math.min(i.length-1,f+1)],m=x.x-p.x,g=x.z-p.z,v=Math.hypot(m,g)||1;m/=v,g/=v,f>0&&(c+=Math.hypot(i[f].x-i[f-1].x,i[f].z-i[f-1].z));let M=-g,_=m,E=4;for(let T=0;T<=E;T++){let y=T/E*2-1,b=i[f].x+M*n*y,N=i[f].z+_*n*y,L=Math.max(i[f].h,Ye(b,N))+.06+(e.id==="cross"?.03:0);r.push(b,L,N),o.push(0,1,0),a.push(y*n/2.5,c/2.5)}}let h=5;for(let f=0;f<i.length-1;f++)for(let p=0;p<4;p++){let x=f*h+p,m=x+1,g=x+h,v=g+1;l.push(x,m,g,m,v,g)}let d=new pe;d.setAttribute("position",new qt(r,3)),d.setAttribute("normal",new qt(o,3)),d.setAttribute("uv",new qt(a,2)),d.setIndex(l),d.computeVertexNormals();let u=new Dt(d,e.type==="blue"?s.cobbleBlue:s.cobble);u.receiveShadow=!0,t.add(u)}for(let e of po){let i,n=(e.y??4)+.13;e.type==="disc"?(i=new oi(e.r,40),i.rotateX(-Math.PI/2)):(i=new Xe(e.hx*2,e.hz*2,4,4),i.rotateX(-Math.PI/2)),i.translate(e.x,n,e.z);let r=i.attributes.position,a=i.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/2.5,r.getZ(l)/2.5);let o=new Dt(i,s.cobble);o.receiveShadow=!0,t.add(o)}return t}function Bp(s=512){let t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),i=e.createImageData(s,s),n=i.data;for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=-ze+(a+.5)/s*ze*2,l=-ze+(r+.5)/s*ze*2,c=Ye(o,l),h=mo(o,l),d=Yr(o,l),u=30*h[0]+70*h[1]+85*h[2]+150*h[3],f=58*h[0]+55*h[1]+85*h[2]+138*h[3],p=52*h[0]+60*h[1]+105*h[2]+128*h[3],x=.75+ge((Ye(o-2,l-2)-c)*.15,-.3,.35);u*=x,f*=x,p*=x,d<-.5&&(u=150,f=145,p=160),c<-.3&&o>120&&(u=18,f=36,p=92),o>me.w0&&o<me.e0&&Math.abs(l-De(o))<6.5&&(u=60,f=150,p=255);let g=Math.hypot(o-Oe.x,l-Oe.z);g>Oe.rPlat+3&&g<Oe.rChasm-3&&(u=8,f=8,p=22);let v=(r*s+a)*4;n[v]=u,n[v+1]=f,n[v+2]=p,n[v+3]=255}return e.putImageData(i,0,0),t}var td=(s,t)=>{let e=ss.degToRad(s),i=ss.degToRad(t);return new D(Math.sin(e)*Math.cos(i),Math.sin(i),-Math.cos(e)*Math.cos(i)).normalize()},zn={vortex:td(0,30),moon:td(98,33),ember:td(272,16)},t_=`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,e_=`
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
}`;function zp(s){let t={uTime:{value:0},uVortex:{value:zn.vortex.clone()},uMoon:{value:zn.moon.clone()},uEmber:{value:zn.ember.clone()},uFog:{value:s.clone()},uMetA:{value:new D(0,1,0)},uMetB:{value:new D(0,1,0)},uMetT:{value:-1},uFlash:{value:0},uCalm:{value:0}},e=new Ce({uniforms:t,vertexShader:t_,fragmentShader:e_,side:ti,depthWrite:!1,depthTest:!1}),i=new ri(1e3,48,24),n=new Dt(i,e);return n.frustumCulled=!1,n.renderOrder=-10,{mesh:n,uniforms:t}}var Hc=class{constructor(t){this.u=t,this.t=-1,this.next=4,this.rate=1}update(t){if(this.t>=0)this.t+=t*this.speed,this.u.uMetT.value=this.t,this.t>1.4&&(this.t=-1,this.u.uMetT.value=-1);else if(this.next-=t*this.rate,this.next<=0){this.next=5+Math.random()*9;let e=Math.random()*Math.PI*2,i=.35+Math.random()*.5,n=new D(Math.sin(e)*Math.cos(i),Math.sin(i),-Math.cos(e)*Math.cos(i)),r=e+(Math.random()-.5)*.6,a=i-.15-Math.random()*.2,o=new D(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a));this.u.uMetA.value.copy(n),this.u.uMetB.value.copy(o),this.t=0,this.speed=1.2+Math.random()}}};var Hp=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
`,i_=`
varying vec2 vUv; varying vec3 vWP;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,kp=`
uniform float uTime; uniform float uFall;
varying vec2 vUv; varying vec3 vWP;
${Hp}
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
  vec2 cell = floor(vec2(U.x * 2.2 - flow * 5.0, U.y * 26.0));
  float sp = step(0.975, h21(cell)) * (0.5 + 0.5 * sin(uTime * 9.0 + h21(cell + 3.0) * 30.0));
  col += vec3(1.2, 1.8, 3.2) * sp;
  if (uFall > 0.5) col = mix(col, vec3(0.5, 0.8, 2.4), 0.35 + 0.4 * n3);
  // de pr\xE8s, la lueur s'adoucit (sinon elle \xE9blouit l'\xE9cran)
  col *= mix(0.3, 1.0, smoothstep(6.0, 60.0, length(cameraPosition - vWP)));
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`,n_=`
uniform float uTime; uniform vec3 uMoon; uniform vec3 uSkyHor; uniform sampler2D tDepth;
varying vec2 vUv; varying vec3 vWP;
${Hp}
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
}`;function s_(s,t,e,i,n){let r=[],a=[],o=[],l=0,c=0,h=null;for(let u=s;u<=t+.001;u+=e){let f=De(u),p=De(u+.5)-De(u-.5),x=Math.hypot(1,p),m=-p/x,g=1/x;h&&(c+=Math.hypot(u-h[0],f-h[1])),h=[u,f];let v=n(u);if(r.push(u-m*i,v,f-g*i,u+m*i,v,f+g*i),a.push(c/10,0,c/10,1),l>0){let M=(l-1)*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}l++}let d=new pe;return d.setAttribute("position",new qt(r,3)),d.setAttribute("uv",new qt(a,2)),d.setIndex(o),d.computeVertexNormals(),d}function Gp(s,t){let e=new ee,i={uTime:{value:0}},n=(U,z={})=>new Ce({uniforms:Zi.merge([Nt.fog,z]),vertexShader:i_,fragmentShader:U,fog:!0}),r=n(kp,{uTime:{value:0},uFall:{value:0}}),a=new Dt(s_(me.w0-2,me.e0+2,1.5,7.5,U=>ki(U)),r);e.add(a);let o=n(kp,{uTime:{value:0},uFall:{value:1}}),l=me.w0,c=De(l),h=Ye(l-6,c)-.5,d=new Xe(10,Math.max(6,h-ki(l)),6,12),u=d.attributes.position;for(let U=0;U<u.count;U++){let z=u.getY(U),B=z/d.parameters.height+.5;u.setZ(U,-Math.pow(1-B,2)*.5-B*2.5)}d.computeVertexNormals();let f=new Dt(d,o);f.rotation.y=Math.PI/2,f.position.set(l-1.5,(h+ki(l))/2,c),e.add(f);let p=new pe,x=[],m=[],g=[];for(let U=-1400;U<=1400;U+=20)g.push(U);g.forEach((U,z)=>{let B=Math.abs(U)<=260?$i(U)-26:150;if(x.push(B,0,U,2600,0,U),z>0){let A=(z-1)*2;m.push(A,A+2,A+1,A+1,A+2,A+3)}}),p.setAttribute("position",new qt(x,3)),p.setAttribute("uv",new qt(new Float32Array(x.length/3*2),2)),p.setIndex(m),p.computeVertexNormals();let v=256,M=new Uint8Array(v*v*4);for(let U=0;U<v;U++)for(let z=0;z<v;z++){let B=-260+(z+.5)/v*260*2,A=-260+(U+.5)/v*260*2,O=Ye(B,A),V=Math.max(0,Math.min(1,-O/8)),H=(U*v+z)*4;M[H]=V*255,M[H+1]=M[H+2]=0,M[H+3]=255}let _=new ks(M,v,v);_.magFilter=_.minFilter=xi,_.needsUpdate=!0;let E=n(n_,{uTime:{value:0},uMoon:{value:s.moon.clone()},uSkyHor:{value:new yt(.07,.045,.22)},tDepth:{value:_}}),T=new Dt(p,E);T.frustumCulled=!1,e.add(T);let y=new Ee({color:new yt(.015,.05,.3),transparent:!0,opacity:.6,blending:Ke,depthWrite:!1,fog:!1}),b=new _s(Oe.rPlat+2,Oe.rChasm-2,64,1);b.rotateX(-Math.PI/2);let N=new Dt(b,y);N.position.set(Oe.x,-21,Oe.z),e.add(N);let L=[r,o,E];return{group:e,fallPos:new D(l-1,ki(l),c),caveX:me.e0,update(U){for(let z of L)z.uniforms.uTime.value=U}}}function Zr(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new pe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Vp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=Vp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Vp(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new de(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var Wp=4,Xp=s=>{Wp=s};function Gc(s,t,e){let i=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}function r_(s,t,e,i,n){let r=Math.floor(s),a=Math.floor(t),o=s-r,l=t-a,c=o*o*(3-2*o),h=l*l*(3-2*l),d=(r%e+e)%e,u=(a%i+i)%i,f=(d+1)%e,p=(u+1)%i,x=Gc(d,u,n),m=Gc(f,u,n),g=Gc(d,p,n),v=Gc(f,p,n);return x+(m-x)*c+(g-x)*h+(x-m-g+v)*c*h}function ke(s,t,e,i,n,r=e){let a=0,o=.5,l=0,c=e,h=r;for(let d=0;d<i;d++)a+=o*r_(s*c,t*h,c,h,n+d*13),l+=o,o*=.5,c*=2,h*=2;return a/l}function on(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ln(s,{srgb:t=!0,repeat:e=!0}={}){let i=new Hs(s);return i.colorSpace=t?ai:_n,e&&(i.wrapS=i.wrapT=gs),i.anisotropy=Wp,i.needsUpdate=!0,i}function a_(s,t,e){let i=on(t,t),n=i.getContext("2d"),r=n.createImageData(t,t),a=r.data;for(let o=0;o<t;o++){let l=(o-1+t)%t*t,c=(o+1)%t*t,h=o*t;for(let d=0;d<t;d++){let u=(d-1+t)%t,f=(d+1)%t,p=(s[h+f]-s[h+u])*e,x=(s[c+d]-s[l+d])*e,m=-p,g=x,v=1,M=Math.hypot(m,g,v),_=(h+d)*4;a[_]=(m/M*.5+.5)*255,a[_+1]=(g/M*.5+.5)*255,a[_+2]=(v/M*.5+.5)*255,a[_+3]=255}}return n.putImageData(r,0,0),i}function os(s,t,e,i){let n=on(s,s),r=n.getContext("2d"),a=r.createImageData(s,s),o=a.data;for(let l=0,c=s*s;l<c;l++)o[l*4]=ge(t[l*3],0,1)*255,o[l*4+1]=ge(t[l*3+1],0,1)*255,o[l*4+2]=ge(t[l*3+2],0,1)*255,o[l*4+3]=255;return r.putImageData(a,0,0),{map:ln(n),normalMap:ln(a_(e,s,i),{srgb:!1}),canvas:n}}function ed({size:s=512,cells:t=7,seed:e=1,tint:i=[.55,.56,.66],moss:n=.6,wet:r=0}={}){let a=je(e),o=t,l=s/o,c=new Float32Array(o*o),h=new Float32Array(o*o),d=new Float32Array(o*o*3),u=new Float32Array(o*o);for(let x=0;x<o;x++)for(let m=0;m<o;m++){let g=x*o+m;c[g]=(m+.22+a()*.56)*l,h[g]=(x+.22+a()*.56)*l;let v=.62+a()*.55,M=a();d[g*3]=i[0]*v*(M<.3?.88:M>.8?1.15:1),d[g*3+1]=i[1]*v*(M>.8?1:.97),d[g*3+2]=i[2]*v*(M<.3?1.15:M>.8?.84:1),u[g]=a()}let f=new Float32Array(s*s),p=new Float32Array(s*s*3);for(let x=0;x<s;x++)for(let m=0;m<s;m++){let g=m/s,v=x/s,M=m+(ke(g,v,8,2,e+5)-.5)*l*.45,_=x+(ke(g,v,8,2,e+9)-.5)*l*.45,E=Math.floor(M/l),T=Math.floor(_/l),y=1e9,b=1e9,N=0;for(let xt=-1;xt<=1;xt++)for(let Ut=-1;Ut<=1;Ut++){let kt=E+Ut,bt=T+xt,Gt=(kt%o+o)%o,Te=(bt%o+o)%o,Yt=Te*o+Gt,te=c[Yt]+(kt-Gt)*l,re=h[Yt]+(bt-Te)*l,ft=Math.hypot(M-te,_-re);ft<y?(b=y,y=ft,N=Yt):ft<b&&(b=ft)}let L=b-y,U=ne(1.2,l*.16,L),z=ke(g,v,32,3,e+3),B=1-Math.pow(y/(l*.8),2)*.45,A=x*s+m,O=ne(.42,.72,ke(g,v,4,3,e+11))*n;f[A]=U*(.55+.45*B+(u[N]-.5)*.25)+z*.18*U+(1-U)*z*.1;let V=d[N*3],H=d[N*3+1],q=d[N*3+2],X=(.42+.58*U)*(.8+.4*z)*(.85+.25*B);V*=X,H*=X,q*=X;let Y=O*(1-U)*.9+O*.25;V=V*(1-Y)+.1*Y,H=H*(1-Y)+.27*Y,q=q*(1-Y)+.11*Y;let tt=1-U,Rt=.05+O*.05,zt=.055+O*.15,et=.07+O*.04;p[A*3]=V*(1-tt)+Rt*tt+r*.02,p[A*3+1]=H*(1-tt)+zt*tt+r*.02,p[A*3+2]=q*(1-tt)+et*tt+r*.06}return os(s,p,f,5.5)}function $r({size:s=512,rows:t=8,seed:e=2,tint:i=[.5,.52,.6],mortar:n=[.1,.1,.12],moss:r=.35,minW:a=.12,maxW:o=.3,bevel:l=8,varA:c=.45}={}){let h=je(e),d=s/t,u=[],f=[];for(let m=0;m<t;m++){let g=h()*s,v=[g],M=g;for(;;){let E=(a+h()*(o-a))*s;if(M+E>=g+s-a*s*.6){v.push(g+s);break}M+=E,v.push(M)}u.push(v);let _=[];for(let E=0;E<v.length-1;E++){let T=1-c/2+h()*c,y=h();_.push([i[0]*T*(y<.25?.9:y>.85?1.12:1),i[1]*T,i[2]*T*(y<.25?1.1:y>.85?.85:1),h()])}f.push(_)}let p=new Float32Array(s*s),x=new Float32Array(s*s*3);for(let m=0;m<s;m++)for(let g=0;g<s;g++){let v=g/s,M=m/s,_=(ke(v,M,6,2,e+7)-.5)*10,E=(ke(v,M,6,2,e+8)-.5)*6,T=((m+E)%s+s)%s,y=Math.min(t-1,Math.floor(T/d)),b=u[y],N=g+_;for(;N<b[0];)N+=s;for(;N>=b[0]+s;)N-=s;let L=0;for(;L<b.length-2&&N>=b[L+1];)L++;let U=Math.min(N-b[L],b[L+1]-N),z=Math.min(T-y*d,(y+1)*d-T),B=Math.min(U,z),A=ne(1,l,B),O=f[y][L],V=ke(v,M,24,3,e+3),H=ke(v,M,5,3,e+21),q=m*s+g;p[q]=A*(.7+(O[3]-.5)*.3)+V*.22*A;let X=(.5+.5*A)*(.75+.5*V),Y=ne(.5,.78,H)*r,tt=O[0]*X,Rt=O[1]*X,zt=O[2]*X;tt=tt*(1-Y)+.09*Y,Rt=Rt*(1-Y)+.24*Y,zt=zt*(1-Y)+.1*Y;let et=1-A;x[q*3]=tt*(1-et)+n[0]*et,x[q*3+1]=Rt*(1-et)+(n[1]+Y*.08)*et,x[q*3+2]=zt*(1-et)+n[2]*et}return os(s,x,p,4)}function qp({size:s=512,seed:t=3,plaster:e=[.8,.76,.7],wood:i=[.2,.12,.075]}={}){let n=new Float32Array(s*s),r=new Float32Array(s*s*3),a=s/512,o=22*a,l=[[30,500,238,300],[274,300,482,500],[30,18,238,150],[482,18,274,150]].map(h=>h.map(d=>d*a));function c(h,d,u){let f=u[2]-u[0],p=u[3]-u[1],x=ge(((h-u[0])*f+(d-u[1])*p)/(f*f+p*p),0,1);return{d:Math.hypot(h-u[0]-f*x,d-u[1]-p*x),t:x}}for(let h=0;h<s;h++)for(let d=0;d<s;d++){let u=d/s,f=h/s,p=h*s+d,x=0,m=0,g=Math.min(Math.abs(d-11*a),Math.abs(d-256*a),Math.abs(d-(s+11*a))),v=Math.min(Math.abs(h-10*a),Math.abs(h-502*a),Math.abs(h-298*a)),M=1e9;g<o/2&&(M=g,m=f*30,x=1),v<o/2&&v<M+2&&(M=Math.min(M,v),m=u*30,x=1);for(let T of l){let y=c(d,h,T);y.d<o*.42&&(M=Math.min(M,y.d),m=y.t*25,x=1)}let _=ke(u,f,16,4,t+1),E=ke(u,f,4,3,t+2);if(x){let T=.5+.5*Math.sin(m*6+_*8),y=ne(0,o*.45,o/2-M),b=(.65+.35*T)*(.8+.4*_)*(.7+.3*y);r[p*3]=i[0]*b,r[p*3+1]=i[1]*b,r[p*3+2]=i[2]*b,n[p]=.75+.25*y+T*.05}else{let T=ne(.55,1,f)*.25+ne(.55,.8,E)*.2,y=(.86+.22*_)*(1-T);r[p*3]=e[0]*y,r[p*3+1]=e[1]*y,r[p*3+2]=e[2]*y*1.02,n[p]=.3+_*.12}}return os(s,r,n,3)}function id({size:s=512,rows:t=14,seed:e=4,tint:i=[.32,.25,.24],moss:n=.4,slate:r=!1}={}){let a=je(e),o=s/t,l=[],c=[];for(let u=0;u<t;u++){let f=u%2*.5*(r?30:44)+a()*6,p=[f],x=f;for(;;){let m=(r?26:36)+a()*(r?10:22);if(x+m>=f+s-12){p.push(f+s);break}x+=m,p.push(x)}l.push(p),c.push(p.map(()=>.65+a()*.5))}let h=new Float32Array(s*s),d=new Float32Array(s*s*3);for(let u=0;u<s;u++)for(let f=0;f<s;f++){let p=f/s,x=u/s,m=u*s+f,g=Math.floor(u/o),v=(u-g*o)/o,M=l[g],_=f;for(;_<M[0];)_+=s;for(;_>=M[0]+s;)_-=s;let E=0;for(;E<M.length-2&&_>=M[E+1];)E++;let T=Math.min(_-M[E],M[E+1]-_),y=1;if(r){let X=M[E+1]-M[E],Y=(_-M[E])/X*2-1,tt=1-.38*Y*Y;v>tt&&(y=0),T=Math.min(T,(tt-v)*o)}let b=ke(p,x,24,3,e+2),N=ke(p,x,4,3,e+6),L=ne(.5,3.5,T)*y,U=c[g][E],z=r?1:.85+.15*Math.sin(p*300+b*10),B=(.35+.65*v)*U*z*(.8+.4*b),A=ne(.52,.8,N)*n,O=i[0]*B,V=i[1]*B,H=i[2]*B;O=O*(1-A)+.08*A,V=V*(1-A)+.2*A,H=H*(1-A)+.09*A;let q=1-L;d[m*3]=O*(1-q)+.03*q,d[m*3+1]=V*(1-q)+.03*q,d[m*3+2]=H*(1-q)+.04*q,h[m]=(.2+.8*v)*L+b*.08}return os(s,d,h,3.2)}function Yp({size:s=256,seed:t=5,tint:e=[.36,.24,.15],boards:i=5}={}){let n=new Float32Array(s*s),r=new Float32Array(s*s*3),a=je(t),o=Array.from({length:i},()=>.7+a()*.45);for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=c/s,d=l/s,u=l*s+c,f=s/i,p=Math.floor(c/f),x=c-p*f,m=ne(.5,3,Math.min(x,f-x)),g=ke(h,d,4,3,t+p*7,32),v=.75+.25*Math.sin(g*40+h*20),M=o[p]*v*(.45+.55*m);r[u*3]=e[0]*M,r[u*3+1]=e[1]*M,r[u*3+2]=e[2]*M,n[u]=m*(.8+.2*v)}return os(s,r,n,3)}function Zp({size:s=256,seed:t=6,tint:e=[.26,.2,.17]}={}){let i=new Float32Array(s*s),n=new Float32Array(s*s*3);for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=a/s,l=r/s,c=r*s+a,h=ke(o,l,12,4,t,2),d=1-Math.abs(h*2-1),u=ke(o,l,16,3,t+4),f=Math.pow(d,1.5)*.8+u*.2;i[c]=f;let p=.35+.75*f;n[c*3]=e[0]*p,n[c*3+1]=e[1]*p*(.95+u*.1),n[c*3+2]=e[2]*p}return os(s,n,i,4)}function go(s,{size:t=256,seed:e=7}={}){let i=new Float32Array(t*t),n=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=a/t,l=r/t,c=r*t+a,h=ke(o,l,8,4,e),d=ke(o,l,32,3,e+3),u=ke(o,l,3,3,e+9),f,p,x,m;if(s==="grass"){let g=ke(o,l,64,2,e+5,16),v=.55+.6*g*h+.2*d;f=.075*v,p=.16*v*(.9+u*.3),x=.085*v,m=g*.7+d*.3}else if(s==="dirt"){let g=ne(.62,.7,d),v=.6+.5*h;f=.27*v+g*.12,p=.2*v+g*.11,x=.18*v+g*.13,m=h*.5+g*.6}else if(s==="rock"){let g=1-Math.abs(ke(o,l,6,3,e+11)*2-1),v=ne(.93,.985,g)*ne(.42,.62,ke(o,l,4,2,e+21)),M=.5+.5*Math.sin((l*9+h*1.6)*Math.PI*2),_=(.5+.55*h+M*.12)*(1-v*.45),E=ne(.55,.75,u)*.6;f=.36*_*(1-E)+.08*E,p=.36*_*(1-E)+.2*E,x=.42*_*(1-E)+.1*E,m=h*.7+d*.35+M*.15-v*.22}else{let g=.5+.5*Math.sin((l*22+h*3)*Math.PI*2),v=.8+.25*d+g*.08;f=.5*v,p=.45*v,x=.44*v,m=g*.4+d*.3}n[c*3]=f,n[c*3+1]=p,n[c*3+2]=x,i[c]=m}return os(t,n,i,s==="rock"?3.2:2.5)}function Vc({arched:s=!1,w:t=64,h:e=96,warm:i=!0}={}){let n=on(t,e),r=n.getContext("2d");r.clearRect(0,0,t,e),r.save(),r.beginPath(),s?(r.moveTo(0,e),r.lineTo(0,t/2),r.arc(t/2,t/2,t/2,Math.PI,0),r.lineTo(t,e),r.closePath()):r.rect(0,0,t,e),r.clip(),r.fillStyle="#1a0d06",r.fillRect(0,0,t,e);let a=r.createRadialGradient(t/2,e*.55,2,t/2,e*.55,e*.7);i?(a.addColorStop(0,"#fff2b8"),a.addColorStop(.45,"#ffc456"),a.addColorStop(1,"#d9661a")):(a.addColorStop(0,"#e6f6ff"),a.addColorStop(.5,"#6fc0ff"),a.addColorStop(1,"#1f55d8")),r.fillStyle=a,r.fillRect(5,5,t-10,e-10),r.strokeStyle="rgba(40,18,6,0.85)",r.lineWidth=1.2;for(let l=-e;l<t+e;l+=12)r.beginPath(),r.moveTo(l,0),r.lineTo(l+e,e),r.stroke(),r.beginPath(),r.moveTo(l,e),r.lineTo(l+e,0),r.stroke();return r.fillStyle="#21110a",r.fillRect(t/2-3,0,6,e),r.fillRect(0,e*.52,t,6),r.restore(),s?(r.lineWidth=5,r.strokeStyle="#21110a",r.beginPath(),r.moveTo(2.5,e),r.lineTo(2.5,t/2),r.arc(t/2,t/2,t/2-2.5,Math.PI,0),r.lineTo(t-2.5,e),r.stroke()):(r.lineWidth=6,r.strokeStyle="#21110a",r.strokeRect(0,0,t,e)),ln(n,{repeat:!1})}function $p(s=64,t=1){let e=on(s,s),i=e.getContext("2d"),n=i.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25*t,"rgba(255,255,255,0.55)"),n.addColorStop(.6,"rgba(255,255,255,0.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,s,s),ln(e,{repeat:!1,srgb:!1})}function Jp(s=9){let i=on(256,128),n=i.getContext("2d"),r=on(256,128),a=r.getContext("2d");n.fillStyle="#9a9a9a",n.fillRect(0,0,256,128),a.fillStyle="#2a2a2a",a.fillRect(0,0,256,128);let o=je(s);for(let c=0;c<46;c++){let h=o()*256,d=10+o()*102,u=3+o()*8*(1-d/128*.6);for(let f of[-256,0,256])n.fillStyle="#ffffff",n.beginPath(),n.ellipse(h+f,d,u*1.3,u,0,0,Math.PI*2),n.fill(),a.fillStyle="#ffffff",a.beginPath(),a.ellipse(h+f,d,u*1.3,u,0,0,Math.PI*2),a.fill()}let l=n.createLinearGradient(0,0,0,128);return l.addColorStop(0,"rgba(255,255,255,0.15)"),l.addColorStop(1,"rgba(0,0,0,0.35)"),n.fillStyle=l,n.fillRect(0,0,256,128),{map:ln(i),emissive:ln(r)}}function nd(s="grass",t=10){let i=on(128,128),n=i.getContext("2d"),r=je(t);if(n.clearRect(0,0,128,128),s==="grass")for(let a=0;a<22;a++){let o=14+r()*100,l=128*(.45+r()*.5),c=(r()-.5)*50,h=2.5+r()*3,d=n.createLinearGradient(0,128,0,128-l);d.addColorStop(0,"#0d2410"),d.addColorStop(.6,"#2e6a33"),d.addColorStop(1,"#6fae5b"),n.fillStyle=d,n.beginPath(),n.moveTo(o-h,128),n.quadraticCurveTo(o+c*.3,128-l*.6,o+c,128-l),n.quadraticCurveTo(o+c*.3+h*.5,128-l*.6,o+h,128),n.fill()}else for(let a=0;a<5;a++){let o=-Math.PI/2+(a-2)*.42,l=128*(.5+r()*.4),c=128/2,h=128;n.strokeStyle="#2a5a2a",n.lineWidth=2,n.beginPath(),n.moveTo(c,h);let d=c+Math.cos(o)*l,u=h+Math.sin(o)*l;n.quadraticCurveTo(c+Math.cos(o)*l*.5,h+Math.sin(o)*l*.7,d,u),n.stroke();for(let f=1;f<12;f++){let p=f/12,x=c+(d-c)*p,m=h+(u-h)*p-Math.sin(p*Math.PI)*6,g=(1-p)*16+3;n.fillStyle=f%2?"#3f8a45":"#2f7035";for(let v of[-1,1])n.beginPath(),n.moveTo(x,m),n.lineTo(x+Math.cos(o+v*1.2)*g,m+Math.sin(o+v*1.2)*g),n.lineTo(x+Math.cos(o)*4,m+Math.sin(o)*4),n.fill()}}return ln(i,{repeat:!1})}function Kp(s=256,t=12){let e=on(s,s),i=e.getContext("2d"),n=i.createImageData(s,s),r=n.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=o/s,c=a/s,h=(a*s+o)*4;r[h]=ke(l,c,4,5,t)*255,r[h+1]=ke(l,c,16,3,t+5)*255,r[h+2]=ke(l,c,64,2,t+9)*255,r[h+3]=255}return i.putImageData(n,0,0),ln(e,{srgb:!1})}function jp(){let e=on(128,256),i=e.getContext("2d");return i.clearRect(0,0,128,256),i.fillStyle="#16205e",i.beginPath(),i.moveTo(0,0),i.lineTo(128,0),i.lineTo(128,216),i.lineTo(128/2,256),i.lineTo(0,216),i.closePath(),i.fill(),i.strokeStyle="#d6a740",i.lineWidth=6,i.beginPath(),i.moveTo(8,4),i.lineTo(8,212),i.lineTo(128/2,246),i.lineTo(120,212),i.lineTo(120,4),i.stroke(),i.fillStyle="#f1c75a",i.beginPath(),i.arc(128/2,100,34,0,Math.PI*2),i.fill(),i.fillStyle="#16205e",i.beginPath(),i.arc(128/2+14,92,30,0,Math.PI*2),i.fill(),i.fillStyle="#f1c75a",o_(i,128/2+16,160,14,6),ln(e,{repeat:!1})}function o_(s,t,e,i,n){s.beginPath();for(let r=0;r<8;r++){let a=r*Math.PI/4-Math.PI/2,o=r%2?n:i;s.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}s.closePath(),s.fill()}function Qp(s,{w:t=256,h:e=80,font:i="700 30px Cinzel, Georgia, serif",color:n="#f0d9a0",bg:r="#3a2616",arrow:a=0}={}){let o=on(t,e),l=o.getContext("2d");l.fillStyle=r,l.fillRect(0,0,t,e);for(let h=0;h<4;h++)l.fillStyle=`rgba(0,0,0,${.08+h*.03})`,l.fillRect(0,e/4*h,t,2);l.strokeStyle="#1b1009",l.lineWidth=6,l.strokeRect(3,3,t-6,e-6),l.fillStyle=n,l.font=i,l.textAlign="center",l.textBaseline="middle";let c=s;return a===-1&&(c="\u2039 "+s),a===1&&(c=s+" \u203A"),l.fillText(c,t/2,e/2+2,t-20),ln(o,{repeat:!1})}function t0(){let t=on(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="#2a2a30";for(let i=0;i<4;i++)e.fillRect(i*32+12,0,8,128),e.fillRect(0,i*32+12,128,8);return ln(t)}function sd(s="#7a1f2b",t="#d8c7a0"){let i=on(128,128),n=i.getContext("2d");for(let r=0;r<8;r++)n.fillStyle=r%2?s:t,n.fillRect(r*16,0,16,128);n.fillStyle="rgba(0,0,0,0.15)";for(let r=0;r<40;r++)n.fillRect(Math.random()*128,Math.random()*128,2,6);return ln(i)}function Wc(s=[.15,.18,.5],t=14,e=.7){let n=new Float32Array(49152),r=new Float32Array(16384);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=o/128,c=a/128,h=a*128+o,d=ke(l,c,6,4,t),u=ke(l,c,24,2,t+3),f=1-e*.5+e*d+u*.15;n[h*3]=s[0]*f,n[h*3+1]=s[1]*f,n[h*3+2]=s[2]*f*1.05,r[h]=d}return os(128,n,r,2)}function e0(s=[.85,.85,.95],t=15){let i=new Float32Array(49152),n=new Float32Array(16384);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=a/128,l=r/128,c=r*128+a,h=ke(o,l,24,3,t,2),d=.55+.6*h;i[c*3]=s[0]*d,i[c*3+1]=s[1]*d,i[c*3+2]=s[2]*d,n[c]=h}return os(128,i,n,3)}var IS=new D(0,1,0),n0=new Me,qc=new Fi,Yc=new gn,s0=new D,r0=new D;function xo(s,t=0,e=0,i=0,n=0,r=0,a=0,o=1,l=o,c=o){return Yc.set(r,n,a,"YXZ"),qc.setFromEuler(Yc),r0.set(t,e,i),s0.set(o,l,c),n0.compose(r0,qc,s0),s.applyMatrix4(n0)}function Ki(s,t,e,i=0,n=1,r=0,a=0){return Yc.set(r,i,a,"YXZ"),qc.setFromEuler(Yc),new Me().compose(new D(s,t,e),qc.clone(),new D(n,n,n))}function Ct(s,t,e,{tile:i=2,tileV:n=0,baseY:r=0,u0:a=!0}={}){let o=new be(s,t,e);o.translate(0,t/2+r,0);let l=o.attributes.position,c=o.attributes.normal,h=o.attributes.uv,d=n||i;for(let u=0;u<l.count;u++){let f=l.getX(u),p=l.getY(u),x=l.getZ(u),m=Math.abs(c.getX(u));Math.abs(c.getY(u))>.5?h.setXY(u,f/i,x/i):m>.5?h.setXY(u,(x+(a?e/2:0))/i,(p-r)/d):h.setXY(u,(f+(a?s/2:0))/i,(p-r)/d)}return o}function Gi(s,t=2){let e=s.attributes.position,i=s.attributes.normal,n=s.attributes.uv;n||(n=new de(new Float32Array(e.count*2),2),s.setAttribute("uv",n));for(let r=0;r<e.count;r++){let a=Math.abs(i.getX(r)),o=Math.abs(i.getY(r)),l=Math.abs(i.getZ(r)),c=e.getX(r),h=e.getY(r),d=e.getZ(r);o>=a&&o>=l?n.setXY(r,c/t,d/t):a>=l?n.setXY(r,d/t,h/t):n.setXY(r,c/t,h/t)}return s}function Pe(s,t,e,i=12,{tile:n=2,baseY:r=0,open:a=!1}={}){let o=new wi(s,t,e,i,1,a);o.translate(0,e/2+r,0);let l=o.attributes.uv,c=Math.PI*2*Math.max(s,t);for(let h=0;h<l.count;h++)l.setXY(h,l.getX(h)*c/n,l.getY(h)*e/n);return o}function kn(s,t,e=12,{tile:i=2,baseY:n=0}={}){let r=new Ai(s,t,e,3,!0);r.translate(0,t/2+n,0);let a=r.attributes.uv,o=Math.hypot(s,t);for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*Math.PI*2*s/i,a.getY(l)*o/i);return r}function cn(s,t,e,i=7,n=10){let r=new Lr(s),a=new Ga(r,n,1,i,!1),o=a.attributes.position,l=a.attributes.normal,c=a.attributes.uv,h=r.getLength(),d=new D;for(let u=0;u<=n;u++){let f=u/n,p=he(t,e,Math.pow(f,.9));r.getPointAt(f,d);for(let x=0;x<=i;x++){let m=u*(i+1)+x;o.setXYZ(m,d.x+l.getX(m)*p,d.y+l.getY(m)*p,d.z+l.getZ(m)*p),c.setXY(m,x/i*Math.max(1,Math.round(t*6)),f*h/1.5)}}return a}function a0(s,t=!1){s.index&&(s=s.toNonIndexed());for(let e of Object.keys(s.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&!(t&&e==="color")&&s.deleteAttribute(e);return s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new de(new Float32Array(s.attributes.position.count*2),2)),s.morphAttributes={},s.clearGroups(),s}function hn(s,t=!1){return Zr(s.map(e=>a0(e,t)),!1)}var Mn=class{constructor(){this.map=new Map}add(t,e,i){i&&e.applyMatrix4(i);let n=this.map.get(t);return n||this.map.set(t,n=[]),n.push(a0(e)),e}build(t,{castShadow:e=!1,name:i=""}={}){let n=new ee;n.name=i;for(let[r,a]of this.map){if(!t[r]){console.warn("mat\xE9riau manquant",r);continue}let o=Zr(a,!1);o.computeBoundingSphere();let l=new Dt(o,t[r]);l.castShadow=e&&r!=="window"&&r!=="windowArch",l.receiveShadow=!0,n.add(l)}return n}};function vo(s,t=6978815,e=2.6,i=.55){let n=s.onBeforeCompile;return s.onBeforeCompile=(r,a)=>{n&&n(r,a),r.uniforms.uRimColor={value:new yt(t).multiplyScalar(i)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += uRimColor * pow(rimF, ${e.toFixed(2)}); }`)},s.customProgramCacheKey=()=>"rim"+e+(s.userData.key||""),s}function rd(s,t=.8){return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        mat3 mN = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          mN = mN * mat3(instanceMatrix);
        #endif
        vWN = normalize(mN * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <map_fragment>",`#include <map_fragment>
        float mossK = smoothstep(0.35, 0.8, vWN.y) * ${t.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.2, 0.09) * (0.7 + 0.6 * diffuseColor.g * 3.0), mossK);`)},s.customProgramCacheKey=()=>"moss"+t,s}function o0(s,t){Xp(Math.min(8,s.capabilities.getMaxAnisotropy()));let e={};return{T:e,steps:[()=>{e.cobble=ed({seed:1,tint:[.5,.52,.64]})},()=>{e.cobbleBlue=ed({seed:31,cells:8,tint:[.32,.42,.85],moss:.15,wet:1})},()=>{e.stone=$r({seed:2,tint:[.52,.53,.6]})},()=>{e.castle=$r({seed:22,rows:10,tint:[.42,.47,.66],moss:.15,varA:.35})},()=>{e.bridge=$r({seed:23,rows:7,tint:[.36,.37,.4],moss:.55,mortar:[.06,.07,.07]})},()=>{e.hamlet=$r({seed:24,rows:9,tint:[.56,.56,.62],mortar:[.16,.16,.18],moss:.3,varA:.6,minW:.1,maxW:.22})},()=>{e.lhStone=$r({seed:25,rows:9,tint:[.5,.45,.5],moss:.25,varA:.55})},()=>{e.timber=qp({seed:3})},()=>{e.shingle=id({seed:4}),e.slate=id({seed:41,rows:18,tint:[.16,.18,.27],moss:.08,slate:!0})},()=>{e.planks=Yp({seed:5}),e.bark=Zp({seed:6})},()=>{e.grass=go("grass",{seed:7}),e.dirt=go("dirt",{seed:8})},()=>{e.rock=go("rock",{seed:9,size:512}),e.sand=go("sand",{seed:10})},()=>{e.window=Vc({}),e.windowArch=Vc({arched:!0}),e.windowBlue=Vc({arched:!0,warm:!1}),e.glow=$p(64),e.mush=Jp(),e.grassBlade=nd("grass"),e.fern=nd("fern",4),e.noise=Kp(),e.banner=jp(),e.grid=t0(),e.stripeA=sd("#7a1f2b","#d8c7a0"),e.stripeB=sd("#1f3f7a","#d8c7a0"),e.hat=Wc([.13,.15,.48],14,.9),e.robe=Wc([.1,.12,.38],16,.6),e.beard=e0([.86,.86,.98]),e.moss=Wc([.12,.2,.12],18,.8)}]}}function l0(s){let t=r=>new ct(r,r),e=r=>new Je(r),i={cobble:e({map:s.cobble.map,normalMap:s.cobble.normalMap,normalScale:t(1.5),roughness:.5,metalness:.05,envMapIntensity:1.3}),cobbleBlue:e({map:s.cobbleBlue.map,normalMap:s.cobbleBlue.normalMap,normalScale:t(1.6),roughness:.3,metalness:.2,envMapIntensity:1.2,emissive:662112,emissiveIntensity:.12}),stone:e({map:s.stone.map,normalMap:s.stone.normalMap,normalScale:t(1.3),roughness:.75}),stoneFound:e({map:s.stone.map,normalMap:s.stone.normalMap,roughness:.8,color:9079446}),castle:e({map:s.castle.map,normalMap:s.castle.normalMap,normalScale:t(1.2),roughness:.7,color:12109055}),bridge:e({map:s.bridge.map,normalMap:s.bridge.normalMap,normalScale:t(1.5),roughness:.85}),hamlet:e({map:s.hamlet.map,normalMap:s.hamlet.normalMap,normalScale:t(1.5),roughness:.75}),lhStone:e({map:s.lhStone.map,normalMap:s.lhStone.normalMap,normalScale:t(1.4),roughness:.75}),plaster:e({map:s.timber.map,normalMap:s.timber.normalMap,roughness:.85}),beam:e({map:s.planks.map,color:4861984,roughness:.85}),wood:e({map:s.planks.map,normalMap:s.planks.normalMap,color:10518624,roughness:.8}),door:e({map:s.planks.map,normalMap:s.planks.normalMap,color:6965813,roughness:.75}),roof:e({map:s.shingle.map,normalMap:s.shingle.normalMap,normalScale:t(1.4),roughness:.8}),slate:e({map:s.slate.map,normalMap:s.slate.normalMap,normalScale:t(1.2),roughness:.5,metalness:.15,color:13160703}),window:e({color:0,emissive:16777215,emissiveMap:s.window,emissiveIntensity:2.4,roughness:1}),windowArch:e({map:s.windowArch,color:0,emissive:16777215,emissiveMap:s.windowArch,emissiveIntensity:2.6,alphaTest:.5,roughness:1}),windowBlue:e({map:s.windowBlue,color:0,emissive:16777215,emissiveMap:s.windowBlue,emissiveIntensity:2.2,alphaTest:.5}),windowDark:e({color:724252,roughness:.15,metalness:.7,envMapIntensity:2}),glassWarm:e({color:0,emissive:16756810,emissiveIntensity:3.4}),glassBlue:e({color:0,emissive:4884223,emissiveIntensity:2.6}),glassGreen:e({color:0,emissive:3997578,emissiveIntensity:4}),fire:e({color:0,emissive:16738842,emissiveIntensity:5}),ember:e({color:0,emissive:16734736,emissiveIntensity:3}),iron:e({color:2368812,roughness:.45,metalness:.85,envMapIntensity:1.5}),gold:e({color:14198336,roughness:.35,metalness:1}),bark:e({map:s.bark.map,normalMap:s.bark.normalMap,normalScale:t(1.6),roughness:.9,color:10128e3}),pine:e({color:1456688,roughness:.85,flatShading:!0}),leaves:e({color:1849924,roughness:.85,flatShading:!0}),leavesDark:e({color:1323050,roughness:.9,flatShading:!0}),rock:rd(e({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:t(1.4),roughness:.85,color:11578040}),.85),rockBare:e({map:s.rock.map,normalMap:s.rock.normalMap,roughness:.85,color:10131112}),straw:e({color:12098136,roughness:.95,map:s.bark.map}),hay:e({color:12887136,roughness:1}),clothRed:e({map:s.stripeA,roughness:.9,side:qe}),clothBlue:e({map:s.stripeB,roughness:.9,side:qe}),banner:e({map:s.banner,roughness:.9,side:qe,alphaTest:.5}),grid:e({map:s.grid,transparent:!1,alphaTest:.5,metalness:.7,roughness:.5,side:qe}),dark:e({color:131589,roughness:1}),water:e({color:662080,roughness:.1,metalness:.3,emissive:666240,emissiveIntensity:.6}),mushStem:e({color:14209736,roughness:.6,emissive:3813205,emissiveIntensity:.8}),apple:e({color:9050650,roughness:.5}),cloth:e({color:5917290,roughness:.9}),bone:e({color:14209216,roughness:.7}),rune:e({color:1052696,emissive:5814527,emissiveIntensity:2.5})},n={purple:10112511,blue:3112447,pink:16732080,green:3014538};for(let[r,a]of Object.entries(n)){let o=new yt(a);i["mush_"+r]=e({map:s.mush.map,color:o,emissive:o.clone().lerp(new yt(1,1,1),.25),emissiveMap:s.mush.emissive,emissiveIntensity:2.2,roughness:.4})}i.grass=new Je({map:s.grassBlade,alphaTest:.45,side:qe,roughness:.9,color:10137760}),i.fern=new Je({map:s.fern,alphaTest:.45,side:qe,roughness:.9,color:9087120});for(let r of["pine","leaves","leavesDark"])vo(i[r],3824895,2.2,.22);i.pine.vertexColors=!0;for(let r of["stone","castle","plaster","roof","slate","hamlet","lhStone","bridge"])i[r].userData.key=r,vo(i[r],5267711,3,.18);return i}var Ne={colliders:[],surfaces:[],lights:[],glows:[],smokes:[],fires:[],sounds:[],anim:[]},js=12,c0=Math.ceil(520/js)+2,Xc=new Map;function ad(s,t,e,i,n){for(let r=Math.floor((t+260)/js);r<=Math.floor((i+260)/js);r++)for(let a=Math.floor((e+260)/js);a<=Math.floor((n+260)/js);a++){let o=a*c0+r;Xc.has(o)||Xc.set(o,[]),Xc.get(o).push(s)}}function Le(s,t,e,i={}){let n={t:"c",x:s,z:t,r:e,...i};return Ne.colliders.push(n),ad(n,s-e,t-e,s+e,t+e),n}function ui(s,t,e,i,n=0,r={}){let a={t:"b",x:s,z:t,hx:e,hz:i,c:Math.cos(n),s:Math.sin(n),...r},o=Math.hypot(e,i);return Ne.colliders.push(a),ad(a,s-o,t-o,s+o,t+o),a}function od(s,t,e,i,n,r=!1){let a={t:"canopy",x:s,z:t,r:e,y0:i,y1:n,cone:r};return ad(a,s-e,t-e,s+e,t+e),a}function h0(s,t,e){for(let i of yo(s,e)){if(i.t!=="canopy"||t<i.y0||t>i.y1)continue;let n=i.cone?i.r*(1-(t-i.y0)/(i.y1-i.y0))+.5:i.r;if(Math.hypot(s-i.x,e-i.z)<n)return!0}return!1}function yo(s,t){let e=Math.floor((s+260)/js),i=Math.floor((t+260)/js);return Xc.get(i*c0+e)||[]}function _o(s,t,e=0){for(let i=0;i<2;i++){let n=yo(s.x,s.z),r=e<-60;for(let a of n)if(!(a.dead||a.t==="canopy"||r!==!!a.cave)&&!(a.ymax!==void 0&&e>a.ymax)&&!(a.ymin!==void 0&&e<a.ymin))if(a.t==="c"){let o=s.x-a.x,l=s.z-a.z,c=Math.hypot(o,l),h=a.r+t;c<h&&c>1e-5&&(s.x=a.x+o/c*h,s.z=a.z+l/c*h)}else{let o=s.x-a.x,l=s.z-a.z,c=o*a.c-l*a.s,h=o*a.s+l*a.c,d=Math.max(-a.hx,Math.min(a.hx,c)),u=Math.max(-a.hz,Math.min(a.hz,h)),f=c-d,p=h-u,x=Math.hypot(f,p),m=c,g=h;if(x<1e-5){let v=a.hx-Math.abs(c),M=a.hz-Math.abs(h);v<M?m=Math.sign(c||1)*(a.hx+t):g=Math.sign(h||1)*(a.hz+t)}else if(x<t)m=d+f/x*t,g=u+p/x*t;else continue;s.x=a.x+m*a.c+g*a.s,s.z=a.z-m*a.s+g*a.c}}return s}function u0(s,t,e,i,n){let r=Math.ceil(Math.hypot(e-s,i-t)/1);for(let a=1;a<=r;a++){let o=a/r,l=he(s,e,o),c=he(t,i,o);for(let h of yo(l,c))if(!(h.dead||h.low||h.t==="canopy"||n<-60!=!!h.cave)&&!(h.ymax!==void 0&&n>h.ymax)&&!(h.ymin!==void 0&&n<h.ymin))if(h.t==="c"){if(Math.hypot(l-h.x,c-h.z)<h.r)return o}else{let d=l-h.x,u=c-h.z,f=d*h.c-u*h.s,p=d*h.s+u*h.c;if(Math.abs(f)<h.hx&&Math.abs(p)<h.hz)return o}}return 1}function ld(s,t,e,i,n,r,a=r,o="stone"){Ne.surfaces.push({x:s,z:t,hx:e,hz:i,c:Math.cos(n),s:Math.sin(n),y0:r,y1:a,mat:o})}function Zc(s,t,e){let i=null;for(let n of Ne.surfaces){let r=s-n.x,a=t-n.z,o=r*n.c-a*n.s,l=r*n.s+a*n.c;if(Math.abs(o)<=n.hx&&Math.abs(l)<=n.hz){let c=he(n.y0,n.y1,(l+n.hz)/(2*n.hz));e>=c-1.6&&(!i||c>i.y)&&(i={y:c,mat:n.mat})}}return i}function Ve(s,t,e,i,n=6,r=12,a=.15,o=1){let l={x:s,y:t,z:e,color:new yt(i),intensity:n,range:r,flicker:a,prio:o,phase:Math.random()*100,on:!0};return Ne.lights.push(l),l}function Jr(s,t,e,i,n,r=1){Ne.glows.push({x:s,y:t,z:e,size:i,color:new yt(n).multiplyScalar(r)})}function $c(s,t){let e=je(t.seed||1),i=Ki(t.x,t.y,t.z,t.ry),n=(q,X)=>s.add(q,X,i),r=t.w,a=t.d,o=t.floors||2,l=t.style==="stone",c=l?t.stoneKey||"hamlet":"plaster",h=3.3,d=3;n("stoneFound",Ct(r+.5,.7,a+.5,{tile:2,baseY:-.45})),n(l||t.stoneBase?l?c:"stone":"plaster",Ct(r,h,a,{tile:l||t.stoneBase?2.6:3,tileV:l||t.stoneBase?2.6:h}));let u=h,f=r,p=a,x=[{y:0,w:r,d:a}];for(let q=1;q<o;q++){if(l||(p+=.7),n("beam",Ct(f+.12,.3,p+.12,{baseY:u-.08})),n(c,Ct(f,d,p,{tile:l?2.6:3,tileV:l?2.6:d,baseY:u})),!l)for(let X of[-1,1])for(let Y of[-1,1])n("beam",Ct(.28,d,.28,{baseY:u}).translate(X*(f/2-.1),0,Y*(p/2-.1)));x.push({y:u,w:f,d:p}),u+=d}let m=t.gable==="front",g=(m?p:f)+.8,v=(m?f:p)+1,M=v/2,_=t.pitch||.92,E=M*Math.tan(_),T=M/Math.cos(_)+.12,y=[],b=Ct(g,.24,T,{tile:2.2});b.translate(0,-.12,0);let N=b.clone();xo(N,0,0,0,0,-_),N.translate(0,u+E/2+.04,-M/2);let L=N.clone().rotateY(Math.PI);y.push(["roof",N],["roof",L]);let U=new Di([new ct(-(v-1)/2,0),new ct((v-1)/2,0),new ct(0,E*(v-1)/v)]),z=new In(U,{depth:g-.8,bevelEnabled:!1});z.rotateY(Math.PI/2),z.translate(-(g-.8)/2,u,0),Gi(z,3),y.push([l?c:"plaster",z]),y.push(["beam",Ct(g+.1,.22,.3,{baseY:u+E-.05})]);for(let[q,X]of y)m&&X.rotateY(Math.PI/2),n(q,X);if(t.chimney!==!1&&e()<.75){let q=(e()-.5)*(m?f*.4:g*.5),X=m?0:-M*.35,Y=Ct(.9,E+1.6,.9,{tile:1.6,baseY:u+E*.3});m?Y.translate(X,0,q):Y.translate(q,0,X),n("stone",Y);let tt=new D(m?X:q,u+E*1.3+1.7,m?q:X).applyMatrix4(i);Ne.smokes.push({x:tt.x,y:tt.y,z:tt.z})}let B=t.lit??.75,A=[],O=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]];x.forEach((q,X)=>{for(let Y=0;Y<4;Y++){let tt=Y<2?q.w:q.d,Rt=Y<2?q.d/2:q.w/2,zt=Math.max(1,Math.floor(tt/(Y<2?2.7:3.2)));for(let et=0;et<zt;et++){let xt=-tt/2+(et+.5)*tt/zt;if(X===0&&Y===0&&Math.abs(xt-(t.doorX||0))<1.3||Y===1&&e()<.4||Y>=2&&e()<.35)continue;let Ut=q.y+(X===0?1.15:.95);A.push({fIdx:Y,along:xt,wy:Ut,half:Rt,isLit:e()<B,shutter:e()<.45,big:X>0&&e()<.3})}}});for(let q of A){let X=O[q.fIdx],Y=q.big?1.1:.85,tt=q.big?1.35:1.15,Rt=Math.atan2(X[0],X[2]),zt=X[0]!==0?X[0]*(q.half+.04):q.along,et=X[2]!==0?X[2]*(q.half+.04):q.along,xt=Ki(zt,q.wy,et,Rt),Ut=new Xe(Y,tt);Ut.translate(0,tt/2,0),n(q.isLit?"window":"windowDark",Ut.applyMatrix4(xt));let kt=[Ct(Y+.24,.14,.14,{baseY:-.12}),Ct(Y+.24,.12,.12,{baseY:tt}),Ct(.12,tt,.12).translate(-Y/2-.06,0,0),Ct(.12,tt,.12).translate(Y/2+.06,0,0)];kt[0].translate(0,0,.08);for(let bt of kt)n("beam",bt.applyMatrix4(xt));if(q.shutter)for(let bt of[-1,1]){let Gt=Ct(Y*.55,tt,.06,{tile:1});Gt.translate(bt*Y*.27,0,0),xo(Gt,bt*(Y/2+.06),0,.03,bt*1.9),n("door",Gt.applyMatrix4(xt))}if(q.isLit&&q.fIdx===0&&e()<.5){let bt=new D(zt,q.wy+tt/2,et+1.2).applyMatrix4(i);Ne.lights.push({x:bt.x,y:bt.y,z:bt.z,color:new yt(16754253),intensity:2.2,range:7,flicker:.05,prio:.6,phase:Math.random()*9,on:!0})}}let V=t.doorX||0;n("door",Ct(1.3,2.3,.14,{tile:1.3}).translate(V,0,a/2+.02)),n("stone",Ct(1.8,.3,.3,{tile:1}).translate(V,2.3,a/2+.08)),n("stoneFound",Ct(1.8,.22,.7,{tile:1}).translate(V,0,a/2+.3)),n("iron",Ct(.9,.06,.04).translate(V-.1,.6,a/2+.1)),n("iron",Ct(.9,.06,.04).translate(V-.1,1.7,a/2+.1)),t.lantern!==!1&&e()<(t.lanternP??.6)&&Jc(s,i,V+1.1,2.5,a/2+.05,t.lanternColor||"warm");let H=new D(0,0,0).applyMatrix4(i);return ui(H.x,H.z,r/2+.1,a/2+.1,t.ry),{T:i,top:u+E}}function Jc(s,t,e,i,n,r="warm"){let a=r==="blue"?"glassBlue":r==="green"?"glassGreen":"glassWarm",o=new Me().makeTranslation(e,i,n);t&&o.premultiply(t),s.add("iron",Ct(.06,.06,.5).translate(0,.35,.25),o),s.add("iron",Ct(.34,.05,.34).translate(0,-.2,.5),o),s.add(a,Ct(.26,.38,.26).translate(0,-.15,.5),o),s.add("iron",kn(.26,.22,4).rotateY(Math.PI/4).translate(0,.22,.5),o);let l=new D(0,0,.5).applyMatrix4(o),c=r==="blue"?4884223:r==="green"?3997578:16752704;Ve(l.x,l.y,l.z,c,r==="warm"?5:6,10,r==="warm"?.18:.05,1.2),Jr(l.x,null,l.z,6,c,.5)}function Qs(s,t){let{x:e,y:i,z:n,r,h:a}=t,o=Ki(e,i,n,t.ry||0),l=(f,p)=>s.add(f,p,o),c=je(t.seed||7),h=r*(1-(t.taper||0));if(l(t.mat||"stone",Pe(h,r,a,t.seg||18,{tile:2.4,open:!0,baseY:-.5})),l(t.mat||"stone",Pe(r+.15,r+.25,.8,t.seg||18,{tile:1.5,baseY:-.5})),l(t.mat||"stone",Pe(h+.35,h+.2,.7,t.seg||18,{tile:1.2,baseY:a-1.2})),t.crenel){for(let p=0;p<12;p++){let x=p/12*Math.PI*2;l(t.mat||"stone",Ct(.7,.9,.5,{tile:1}).translate(0,a-.5,h+.2).rotateY(x))}l(t.mat||"stone",Pe(h+.3,h+.3,.25,t.seg||18,{baseY:a-.6}))}if(t.roofH){let f=t.roofR||h+.8;l(t.roofMat||"slate",kn(f,t.roofH,t.seg||18,{tile:2,baseY:a-.5})),l("iron",kn(.12,1.6,6,{baseY:a-.5+t.roofH-.2}));let p=new ri(.16,8,6);p.translate(0,a-.5+t.roofH+.6,0),l("gold",p)}let d=t.windows??5;for(let f=0;f<d;f++){let p=(t.winA??0)+f*2.4+c()*.5,x=2.5+f/Math.max(1,d-1)*(a-5)+c(),m=he(r,h,x/a)+.04,g=new Xe(.75,1.3);g.translate(0,.65,0);let v=Ki(Math.sin(p)*m,x,Math.cos(p)*m,p);l(c()<(t.lit??.8)?t.blueWin?"windowBlue":"windowArch":"windowDark",g.applyMatrix4(v)),l("stone",Ct(1,.15,.25).translate(0,-.05,.05).applyMatrix4(v))}if(t.door!==void 0){let f=t.door,p=Ki(Math.sin(f)*(r+.02),0,Math.cos(f)*(r+.02),f),x=new Di;x.moveTo(-.75,0),x.lineTo(-.75,1.8),x.absarc(0,1.8,.75,Math.PI,0,!0),x.lineTo(.75,0),x.closePath();let m=new Vs(x,8);Gi(m,1.3),l("door",m.applyMatrix4(p)),l("stone",Ct(1.9,.25,.4).translate(0,2.55,.05).applyMatrix4(p))}let u=new D().applyMatrix4(o);return Le(u.x,u.z,r+.2),o}function tr(s,t,e,i,{color:n="warm",h:r=3.3,ry:a=0,arm:o=!0}={}){let l=Ki(t,e,i,a);s.add("stone",Ct(.5,.4,.5,{tile:1}),l.clone()),s.add("iron",Pe(.07,.1,r,6),l.clone());let c=n==="blue"?"glassBlue":"glassWarm",h=o?.55:0,d=r-(o?.15:-.25);o&&(s.add("iron",Ct(.7,.06,.06).translate(.3,r-.1,0),l.clone()),s.add("iron",Ct(.04,.3,.04).translate(h,r-.3,0),l.clone())),s.add("iron",Ct(.38,.05,.38).translate(h,d-.55,0),l.clone()),s.add(c,Ct(.3,.42,.3).translate(h,d-.5,0),l.clone());for(let p of[-1,1])for(let x of[-1,1])s.add("iron",Ct(.035,.44,.035).translate(h+p*.16,d-.51,x*.16),l.clone());s.add("iron",kn(.3,.28,4).rotateY(Math.PI/4).translate(h,d-.08,0),l.clone());let u=new D(h,d-.3,0).applyMatrix4(l),f=n==="blue"?5213439:16753220;Ve(u.x,u.y,u.z,f,n==="blue"?7:6.5,13,n==="blue"?.05:.2,1.4),Jr(u.x,e,u.z,9,f,.55),Le(t,i,.3)}function d0(s,t,e){let i=s.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getY(n),o=i.getZ(n),l=Ji(r*1.7+e,o*1.7+a*.7,e)-.5;i.setXYZ(n,r*(1+l*t),a+l*t*.5,o*(1+l*t))}return s.computeVertexNormals(),s}function f0(s=1){let t=Pe(.14,.3,3.4,6,{tile:1.5}),e=[],i=7,n=10;for(let a=0;a<i;a++){let o=a/(i-1),l=he(2.9,.45,o),c=he(2.3,1.5,o),h=1.3+a*.92,d=new Ai(l,c,n,1,!1).toNonIndexed(),u=d.attributes.position,f=new Float32Array(u.count*3);for(let p=0;p<u.count;p++){let x=u.getX(p),m=u.getY(p),g=u.getZ(p),v=Math.hypot(x,g);if(m<-c/2+.001&&v>.001){let E=Math.round(Math.atan2(g,x)/(Math.PI*2/n))+a&1?.78:1.12;x*=E,g*=E,m-=.35*E,u.setXYZ(p,x,m,g)}let M=.45+.55*Math.min(1,Math.max(0,(m+c/2)/c));f[p*3]=M*.9,f[p*3+1]=M,f[p*3+2]=M}d.setAttribute("color",new de(f,3)),d.translate(0,h+c/2,0),e.push(d)}let r=d0(hn(e,!0),.14,s);return{trunk:t,fol:r}}function cd(s=2){let t=je(s),e=[],i=0,n=0;for(let c=0;c<6;c++)e.push(new D(i,c*1.5,n)),i+=(t()-.5)*.9,n+=(t()-.5)*.9;let r=[cn(e,.7,.25,7,7)],a=[],o=e[e.length-1];for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),d=4+t()*3,u=Math.cos(h),f=Math.sin(h),p=e[Math.min(5,Math.floor(d/1.5))],x=[p.clone(),p.clone().add(new D(u*1.5,1.2,f*1.5)),p.clone().add(new D(u*3.2,2.6+t(),f*3.2))];r.push(cn(x,.3,.08,4,4));let m=new nn(1.7+t()*1.1,1);m.translate(x[2].x,x[2].y+.6,x[2].z),a.push(m.toNonIndexed())}let l=new nn(2.6,1);l.translate(o.x,o.y+1.2,o.z),a.push(l.toNonIndexed());for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),d=[new D(0,1.2,0),new D(Math.cos(h)*1,.5,Math.sin(h)*1),new D(Math.cos(h)*2,-.3,Math.sin(h)*2)];r.push(cn(d,.35,.08,4,3))}return{trunk:hn(r),fol:d0(hn(a),.25,s)}}function p0(s=3){let t=je(s),e=[],i=[],n=0,r=0;for(let a=0;a<5;a++)i.push(new D(n,a*1.3,r)),n+=(t()-.5)*1.2,r+=(t()-.5)*1.2;e.push(cn(i,.45,.1,6,10));for(let a=0;a<5;a++){let o=i[1+Math.floor(t()*3)],l=t()*Math.PI*2,c=[o.clone(),o.clone().add(new D(Math.cos(l)*1.2,.9,Math.sin(l)*1.2)),o.clone().add(new D(Math.cos(l+.4)*2.4,2+t(),Math.sin(l+.4)*2.4))];e.push(cn(c,.15,.03,4,5))}return hn(e)}function Kc(s=1,t=2){let e=new nn(1,t),i=e.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=.72+.55*Ji(a*1.6+s*3.1,l*1.6+o*1.3,s);a*=c,o*=c,l*=c,o<-.2&&(o=-.2+(o+.2)*.3),i.setXYZ(r,a,o*.8,l)}e.computeVertexNormals();let n=e.attributes.uv;for(let r=0;r<i.count;r++)n.setXY(r,(i.getX(r)+i.getZ(r))*.5,i.getY(r)*.5);return e}function jc(){let s=new wi(.07,.1,.5,6,2,!0);s.translate(0,.25,0);let t=s.attributes.position;for(let n=0;n<t.count;n++){let r=t.getY(n);t.setX(n,t.getX(n)+Math.sin(r*3)*.03)}s.computeVertexNormals();let e=new oi(.3,9);e.rotateX(Math.PI/2),e.translate(0,.5,0);let i=new ri(.32,12,4,0,Math.PI*2,0,Math.PI/2);return i.scale(1,.62,1),i.translate(0,.49,0),{stem:hn([s,e]),cap:i}}function m0(){let s=new Xe(1.1,.8);s.translate(0,.4,0);let t=s.clone().rotateY(Math.PI/2),e=s.clone().rotateY(Math.PI/4),i=hn([s,t,e]),n=i.attributes.normal;for(let r=0;r<n.count;r++)n.setXYZ(r,0,1,0);return i}function hd(s,t=.12){return s.userData.uTime={value:0},s.onBeforeCompile=e=>{e.uniforms.uTime=s.userData.uTime,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        #else
          vec3 ip = vec3(0.0);
        #endif
        float sw = sin(uTime * 1.8 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.8);
        transformed.x += sw * ${t.toFixed(3)} * position.y;
        transformed.z += cos(uTime * 1.3 + ip.z * 0.31) * ${(t*.6).toFixed(3)} * position.y;`)},s.customProgramCacheKey=()=>"wind"+t,s}function Vi(s,t,e,{colors:i=null,shadow:n=!1}={}){let r=new Ra(s,t,e.length);return e.forEach((a,o)=>r.setMatrixAt(o,a)),i&&i.forEach((a,o)=>r.setColorAt(o,a)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=n,r.receiveShadow=!0,r}var oe=(s,t,e)=>new D(s,t,e),$t=(s,t)=>Ye(s,t);function g0(s,t,e,i=1){let n=je(4242),r=(P,I)=>P+(I-P)*n(),a=new ee;s.add(a);let o={},l={flowers:[],fireflies:[],animated:[]},c=[],h=(P,I,W)=>c.push({x:P,z:I,r:W}),d=new Mn,u=4,f=(P,I,W,Z,R,ht,it={})=>$c(d,{x:P,y:u,z:I,ry:W,w:Z,d:R,floors:ht,seed:Math.floor(r(1,1e6)),...it}),p=Math.PI/2,x=[[33.5,10,8,3,{stoneBase:!0}],[22.5,9,7,2],[12.5,9,8,2,{gable:"front"}],[3.8,6,7,2],[-13,9,8,2,{gable:"front"}],[-23.5,10,8,3],[-34,9,7,2,{lanternColor:"green",lanternP:1}],[-44,8,8,2,{gable:"front"}]];for(let[P,I,W,Z,R]of x)f(-5.2-W/2,P,p,I,W,Z,R);let m=[[33.5,10,8,2,{stoneBase:!0}],[22.5,9,8,3],[12.5,9,7,2,{gable:"front"}],[3.8,6,7,2],[-30,10,8,2,{gable:"front"}],[-41,9,8,3]];for(let[P,I,W,Z,R]of m)f(5.2+W/2,P,-p,I,W,Z,R);f(19,-29.5,0,9,8,2),f(28.5,-29.5,0,8,8,3,{gable:"front"}),f(35,-16,-p,12,8,2),f(20,5.3,Math.PI,14,10,2,{lanternP:1,chimney:!0}),f(-21,-14,0,10,9,2,{lanternP:1}),f(-22,10,Math.PI,10,8,1,{style:"stone",stoneKey:"stone",lantern:!1}),f(-36,9.5,Math.PI,8,8,2),f(-36,-15,0,8,8,2,{gable:"front"}),f(-46.5,-15,0,8,7,2),f(-36,28,p,10,8,2,{lanternP:1}),f(18,-44,0,9,8,2),f(30,-44.5,0,8,8,2,{gable:"front"}),f(-18,-32,p,9,8,2),f(-18,-46,p,8,7,2,{gable:"front"}),f(20,24,-p,9,8,2),f(20,36,-p,9,8,2,{gable:"front"}),f(32,24,-p,8,7,2),f(-18,-62,p,9,7,2),f(18,-62,-p,9,7,2,{gable:"front"}),f(-16,-76,.6,8,7,2),f(16,-76,-.6,8,7,2),f(44,8,Math.PI,8,7,2),f(44,-18,0,8,7,2),f(-46,9.5,Math.PI,8,7,2,{gable:"front"}),h(0,-15,60),Qs(d,{x:0,y:u,z:-64,r:4.6,h:21,roofH:10,roofR:5.6,mat:"stone",roofMat:"roof",windows:6,door:0,seed:11,lit:.9});let g=[[4.3,41],[-4.3,30],[4.3,19],[-4.3,8],[4.3,-12],[-4.3,-22],[4.3,-34],[-4.3,-46]];for(let[P,I]of g)tr(d,P,u,I,{ry:P>0?Math.PI:0});for(let[P,I]of[[-29,-.9],[-44,-7.1],[28.5,-.9],[44,-7.1],[9,-55],[-9,-55],[10,-70],[-10,-70],[6,-23],[29,-9],[4.4,-88],[-4.4,-100]])tr(d,P,$t(P,I),I,{ry:P>0?Math.PI:0});{d.add("stone",Pe(1.3,1.35,.95,14,{tile:1.5}).translate(17.5,u,-15)),d.add("dark",new oi(1.05,14).rotateX(-Math.PI/2).translate(17.5,u+.9,-15));for(let W of[-1,1])d.add("beam",Ct(.18,2.4,.18).translate(17.5+W*1.15,u,-15));d.add("roof",Ct(2.9,.12,1.3,{tile:1.5}).rotateX(.55).translate(17.5,u+2.65,-15+.45)),d.add("roof",Ct(2.9,.12,1.3,{tile:1.5}).rotateX(-.55).translate(17.5,u+2.65,-15-.45)),d.add("beam",Pe(.09,.09,2.3,6).rotateZ(p).translate(17.5+1.15,u+2,-15)),d.add("wood",Pe(.22,.18,.35,8).translate(17.5,u+1.25,-15)),Le(17.5,-15,1.5),o.well=oe(17.5,u,-15+2.2)}let v=(P,I,W,Z)=>{let R=Ki(P,u,I,W);d.add("wood",Ct(3.2,.9,1.3,{tile:1.5}),R);for(let vt of[-1.5,1.5])for(let J of[-.6,.6])d.add("beam",Ct(.12,J<0?2.6:2.2,.12).translate(vt,0,J),R);let ht=new Xe(3.4,1.7,1,1);ht.rotateX(-Math.PI/2+.25),ht.translate(0,2.42,0),d.add(Z,ht,R);for(let vt=0;vt<9;vt++){let J=new ri(.11,6,5);J.translate(-1.2+vt%5*.35,1,-.3+Math.floor(vt/5)*.3),d.add("apple",J,R)}d.add("wood",Ct(.6,.5,.6,{tile:.6}).translate(1,.9,.1),R);let it=oe(0,0,0).applyMatrix4(R);ui(it.x,it.z,1.7,.75,W)};v(10,-21,.1,"clothRed"),v(25.5,-11.5,Math.PI-.15,"clothBlue");let M=(P,I,W=$t(P,I))=>{d.add("wood",Pe(.42,.36,1.05,10,{tile:1.2}).translate(P,W,I));for(let Z of[.18,.85])d.add("iron",Pe(.43,.43,.07,10).translate(P,W+Z,I));Le(P,I,.45)},_=(P,I,W=.8,Z=$t(P,I),R=0)=>{d.add("wood",Ct(W,W,W,{tile:W}).rotateY(R).translate(P,Z,I)),ui(P,I,W/2,W/2,R)};for(let[P,I]of[[-4.6,27.4],[-4.6,28.3],[4.6,17.6],[-4.6,-18.4],[12.4,-.2],[4.6,-26.6],[-13.8,1.2],[33.5,-8.6],[-15.2,2.6],[27.6,-.1]])M(P,I);for(let[P,I,W]of[[4.5,18.4,.7],[-4.6,-19.6,.7],[6,-23.6,.9],[12.4,1.5,.7],[-15.8,4.2,.8]])_(P,I,W,void 0,r(0,1));let E=(P,I,W,Z,R,ht=2.2,it=.7)=>{let vt=new Je({map:Qp(P),roughness:.8,side:qe}),J=new Xe(ht,it),St=new Dt(J,vt);return St.position.set(I,W,Z),St.rotation.y=R,a.add(St),St};E("AU CORBEAU BLEU",20,u+3,-.45,Math.PI,3.4,.9),E("FORGE",-19.5,u+2.75,.3,Math.PI,1.8,.6),E("APOTHICAIRE",-4.85,u+2.95,-34,p,2.3,.6);let T=(P,I,W)=>{let Z=$t(P,I);d.add("beam",Ct(.16,2.8,.16).translate(P,Z,I)),W.forEach(([R,ht],it)=>E(R+" \u203A",P+Math.sin(ht)*.85,Z+2.3-it*.45,I+Math.cos(ht)*.85,ht-Math.PI/2,1.7,.36)),Le(P,I,.25)};T(-4.2,47,[["Bois-Lumi\xE8re",0],["Brumeval",Math.PI]]),T(54,.5,[["Pointe-aux-Lunes",Math.PI/2],["Brumeval",-Math.PI/2]]),T(4.2,-78,[["Citadelle",Math.PI]]),T(-12,-71,[["Hameau-de-Pierre",-2.21]]),T(-55,-8.6,[["Landes de l\u2019Ouest",-Math.PI/2]]);{for(let[ht,it]of[[-4.6,-2.6],[4.6,-2.6]])d.add("beam",Ct(.3,3.2,.3).translate(-22+ht,u,3.2+it)),Le(-22+ht,3.2+it,.3);d.add("roof",Ct(10,.2,5,{tile:2.2}).rotateX(-.3).translate(-22,u+3.4,3.2-.4)),d.add("stone",Ct(2.4,1.4,1.8,{tile:1.2}).translate(-25,u,3.2+.6)),d.add("stone",Ct(1.4,4.2,1.4,{tile:1.2}).translate(-25,u+1.4,3.2+.9)),d.add("fire",Ct(1.3,.55,.12).translate(-25,u+.55,3.2-.33)),d.add("ember",Ct(1.8,.1,1.2).translate(-25,u+1.4,3.2+.5)),ui(-25,3.2+.7,1.3,1);let W=Ve(-25,u+1.2,3.2-1,16742954,9,12,.5,2);Ne.fires.push({x:-25,y:u+1.5,z:3.2+.4,kind:"forge",light:W}),Jr(-25,u,3.2-1.5,7,16738848,.7);let Z=-22+.5,R=3.2-1.2;d.add("wood",Pe(.35,.4,.6,8).translate(Z,u,R)),d.add("iron",Ct(.9,.3,.38).translate(Z,u+.6,R)),d.add("iron",kn(.19,.5,6).rotateZ(-p).translate(Z+.45,u+.75,R)),Le(Z,R,.5),o.anvil=oe(Z,u+.95,R),d.add("wood",Pe(.5,.45,.6,10).translate(-19,u,3.2-1)),d.add("water",new oi(.45,10).rotateX(-p).translate(-19,u+.55,3.2-1)),Le(-19,3.2-1,.55),d.add("wood",Ct(2,.9,.8,{tile:1}).translate(-22+2.5,u,3.2+1.2)),ui(-22+2.5,3.2+1.2,1,.4)}{let R=(vt,J,St,at)=>{let pt=Math.hypot(St-vt,at-J),C=Math.ceil(pt/2),S=Math.atan2(St-vt,at-J);for(let k=0;k<=C;k++){let st=k/C;d.add("beam",Ct(.14,1.1,.14).translate(he(vt,St,st),u,he(J,at,st)))}for(let k of[.45,.9])d.add("wood",Ct(.07,.1,pt,{tile:2}).rotateY(S).translate((vt+St)/2,u+k,(J+at)/2));ui((vt+St)/2,(J+at)/2,.1,pt/2,S,{low:!0})};R(-31,18,-25,18),R(-21,18,-15,18),R(-15,18,-15,26),R(-15,30,-15,40),R(-31,40,-15,40);let ht=-20,it=35.5;d.add("wood",Ct(2.4,1.4,1.8,{tile:1.2}).translate(ht,u+.4,it)),d.add("roof",Ct(2.8,.1,1.3).rotateX(.5).translate(ht,u+2.05,it+.5)),d.add("roof",Ct(2.8,.1,1.3).rotateX(-.5).translate(ht,u+2.05,it-.5));for(let vt of[-1,1])for(let J of[-1,1])d.add("beam",Ct(.12,.45,.12).translate(ht+vt,u,it+J*.8));d.add("wood",Ct(.5,.05,1.4).rotateX(.5).translate(ht,u+.25,it-1.4)),ui(ht,it,1.25,.95);for(let[vt,J]of[[-27,37],[-28.5,34.5],[-17,21]])d.add("hay",Pe(.75,.75,1,12).rotateZ(p).translate(vt,u+.75,J)),Le(vt,J,.8);d.add("wood",Ct(2,.4,.6).translate(-24,u,22)),o.yard=oe(-23,u,29)}a.add(d.build(t,{castShadow:i>1,name:"village"}));let y=new Mn;{let P=Zu,I=P.y,W=P.z0-P.z1,Z=(P.z0+P.z1)/2;y.add("castle",Ct(P.w,1.4,W,{tile:2.4,baseY:I-1.4}).translate(0,0,Z));let R=new Xe(P.w-1.2,W,2,12);R.rotateX(-p),R.translate(0,I+.03,Z);let ht=R.attributes.uv,it=R.attributes.position;for(let k=0;k<ht.count;k++)ht.setXY(k,it.getX(k)/2.6,it.getZ(k)/2.6);y.add("cobbleBlue",R);let vt=new Di;vt.moveTo(-151,-30),vt.lineTo(-119,-30),vt.lineTo(-119,I-1.4),vt.lineTo(-151,I-1.4),vt.closePath();for(let[k,st]of[[-127,5.5],[-143,5.5]]){let j=new ys;j.moveTo(k-st,-29),j.lineTo(k-st,0),j.absarc(k,0,st,Math.PI,0,!0),j.lineTo(k+st,-29),j.closePath(),vt.holes.push(j)}let J=new In(vt,{depth:P.w-1,bevelEnabled:!1,curveSegments:10});J.rotateY(-p),J.translate((P.w-1)/2,0,0),Gi(J,2.4),y.add("castle",J);for(let k of[-1,1]){let st=k*(P.w/2-.35);y.add("castle",Ct(.7,1.1,W,{tile:2}).translate(st,I,Z)),y.add("stone",Ct(.9,.18,W,{tile:2}).translate(st,I+1.1,Z)),ui(st,Z,.45,W/2,0,{ymax:I+2,ymin:I-1.5});for(let j=P.z0-1.5;j>=P.z1+1;j-=6.2){y.add("castle",Ct(1.15,1.9,1.15,{tile:1.2}).translate(st,I,j)),y.add("stone",Ct(1.35,.2,1.35,{tile:1}).translate(st,I+1.9,j)),y.add("glassBlue",Ct(.46,.6,.46).translate(st,I+2.1,j));for(let mt of[-1,1])for(let ot of[-1,1])y.add("iron",Ct(.06,.64,.06).translate(st+mt*.24,I+2.08,j+ot*.24));y.add("iron",kn(.42,.4,4).rotateY(Math.PI/4).translate(st,I+2.7,j)),Ve(st,I+2.4,j,5211903,4.2,10,.04,1.3),Jr(st-k*1.6,I,j,6.5,3894271,.65)}}ld(0,Z,P.w/2,W/2,0,I,I,"stone"),o.causewayMid=oe(0,I,-128);let St=-158,at=(k,st,j,mt,ot,$=0)=>{y.add("castle",Ct(j,ot,mt,{tile:2.4}).rotateY($).translate(k,I,st));let nt=Math.floor(j/1.6);for(let gt=0;gt<nt;gt++){let F=-j/2+(gt+.5)*j/nt,dt=Ct(.8,.9,mt+.1,{tile:1}).translate(F,ot,0).rotateY($).translate(k,I,st);gt%2===0&&y.add("castle",dt)}ui(k,st,j/2,mt/2,$)};at(-15,St,24,3,11),at(15,St,24,3,11),y.add("castle",Ct(6,4,3,{tile:2.4}).translate(0,I+7,St));let pt=new Dt(new Xe(6,7).translate(0,3.5,0),t.dark);pt.position.set(0,I,St+1.2),a.add(pt);let C=new Dt(new Xe(5.8,6.8).translate(0,3.4,0),t.grid);C.position.set(0,I,St+1.45),a.add(C),l.gate={dark:pt,port:C,col:ui(0,St,3,1.5),y0:I},at(-27,-187,58,3,10,p),at(27,-187,58,3,10,p),at(0,-216,54,3,10);let S=(k,st,j,mt,ot,$={})=>Qs(y,{x:k,y:I,z:st,r:j,h:mt,roofH:ot,roofR:j+1.1,mat:"castle",roofMat:"slate",windows:Math.floor(mt/4),seed:Math.floor(r(1,1e5)),lit:.85,...$});S(-6.5,St+.5,3.6,17,7.5),S(6.5,St+.5,3.6,17,7.5),S(-27,-160,4.6,19,9),S(27,-160,4.6,19,9),S(-27,-215,4.2,18,8.5),S(27,-215,4.2,18,8.5),S(-15,-193,3.6,31,10.5),S(15,-193,3.6,31,10.5),S(-10,-208,3.1,37,11),S(10,-208,3.1,37,11),S(-20,-176,2.6,24,8),S(20,-176,2.6,24,8),y.add("castle",Ct(26,17,18,{tile:2.4}).translate(0,I,-180));{let j=Ct(27,.3,Math.hypot(10,8)+.3,{tile:2});j.translate(0,-.15,0);let mt=j.clone();xo(mt,0,0,0,0,-Math.atan(8/10)),mt.translate(0,I+17+8/2,-180-10/2),y.add("slate",mt);let ot=j.clone();xo(ot,0,0,0,0,Math.atan(8/10)),ot.translate(0,I+17+8/2,-180+10/2),y.add("slate",ot);let $=new Di([new ct(-9,0),new ct(9,0),new ct(0,8*.9)]),nt=new In($,{depth:26,bevelEnabled:!1});nt.rotateY(p),nt.translate(-13,I+17,-180),Gi(nt,2.4),y.add("castle",nt)}for(let k=0;k<3;k++)for(let st=0;st<9;st++){let j=new Xe(1.1,2.2);j.translate(-10.4+st*2.6,I+3+k*4.8+1.1,-170.95),y.add(n()<.85?"windowArch":"windowDark",j)}ui(0,-180,13,9),y.add("castle",Ct(12,26,12,{tile:2.4}).translate(0,I,-199)),Qs(y,{x:0,y:I+26,z:-199,r:5,h:18,roofH:20,roofR:6.4,mat:"castle",roofMat:"slate",windows:7,seed:99,lit:.95});for(let k of[-1,1])for(let st of[-1,1])Qs(y,{x:k*6,y:I+14,z:-199+st*6,r:1.4,h:16,roofH:5,roofR:1.9,mat:"castle",roofMat:"slate",windows:2,seed:50+k+st*3});for(let k=0;k<4;k++)for(let st of[-192.95])for(let j=0;j<3;j++){let mt=new Xe(1,2);mt.translate(-3.4+j*3.4,I+4+k*5.5+1,st),y.add("windowArch",mt)}ui(0,-199,6,6);for(let k of[-1,1]){let st=new Xe(1.6,3.2);st.translate(k*6.5,I+12,St+4.2),y.add("banner",st)}Jc(y,null,-3.6,I+4.2,St+1.5,"warm"),Jc(y,null,3.6,I+4.2,St+1.5,"warm"),o.gate=oe(0,I,St+4.5),o.sentinel=oe(3.2,I,St+4),h(0,-188,74)}a.add(y.build(t,{castShadow:i>1,name:"castle"}));let b=new Mn;{let P=Dc,I=P.y,W=new Di;W.moveTo(P.z0,-10),W.lineTo(P.z1,-10),W.lineTo(P.z1,I),W.lineTo(P.z0,I),W.closePath();let Z=(pt,C,S,k)=>{let st=new ys;st.moveTo(pt-C,-9.8),st.lineTo(pt-C,S),st.absellipse(pt,S,C,k,Math.PI,0,!0),st.lineTo(pt+C,-9.8),st.closePath(),W.holes.push(st)},R=De(P.x);Z(R,10.5,-4.2,8.2),Z(R-16.5,4,-.5,4.5),Z(R+17,3.6,0,4);let ht=new In(W,{depth:P.w,bevelEnabled:!1,curveSegments:16});ht.rotateY(-p),ht.translate(P.x+P.w/2,0,0),Gi(ht,2.2),b.add("bridge",ht);let it=new Xe(P.w-1,P.z1-P.z0,2,10);it.rotateX(-p),it.translate(P.x,I+.03,(P.z0+P.z1)/2);let vt=it.attributes.uv,J=it.attributes.position;for(let pt=0;pt<vt.count;pt++)vt.setXY(pt,J.getX(pt)/3,J.getZ(pt)/3);b.add("cobble",it);let St=(P.z0+P.z1)/2,at=P.z1-P.z0;for(let pt of[-1,1]){let C=P.x+pt*(P.w/2-.25);b.add("bridge",Ct(.5,1,at,{tile:2}).translate(C,I,St)),b.add("stone",Ct(.66,.14,at,{tile:2}).translate(C,I+1,St)),ui(C,St,.35,at/2,0,{ymax:I+2,ymin:I-1.5});for(let S of[P.z0+.5,P.z1-.5])b.add("bridge",Ct(.9,1.7,.9,{tile:1}).translate(C,I,S)),tr(b,C,I+1.7,S,{arm:!1,h:.6})}ld(P.x,St,P.w/2,at/2,0,I,I,"stone"),ui(P.x,R-11.5,P.w/2,1.2,0,{ymax:I-1}),ui(P.x,R+11.5,P.w/2,1.6,0,{ymax:I-1}),o.bridgeMid=oe(P.x,I,R),o.scale=oe(12,0,De(12)-7),o.scale.y=$t(o.scale.x,o.scale.z)}{let I=De(21)-7.3;o.tobias=oe(21,$t(21,I),I);let W=24.5,Z=De(24.5)-7.6,R=$t(W,Z);for(let it=0;it<6;it++){let vt=it/6*Math.PI*2;b.add("rockBare",new Da(.22,0).translate(W+Math.cos(vt)*.55,R+.1,Z+Math.sin(vt)*.55))}for(let it=0;it<3;it++)b.add("beam",Pe(.07,.07,1,5).rotateZ(p).rotateY(it*1.05).translate(W,R+.15,Z));let ht=Ve(W,R+.6,Z,16747066,7,10,.5,2);Ne.fires.push({x:W,y:R+.2,z:Z,kind:"camp",light:ht}),Le(W,Z,.7),b.add("wood",Pe(.3,.3,.45,8).translate(21-.5,o.tobias.y,I-.4))}{let P=me.e0-1.5,I=De(P),W=ki(P),Z=new Ri(7,2.4,8,14,Math.PI);Z.rotateY(p),Z.translate(P,W,I),b.add("rock",Z);let R=new oi(6.2,16,0,Math.PI);R.rotateY(-p),R.translate(P+1.5,W,I),b.add("dark",R),o.cave=oe(P,W,I)}a.add(b.build(t,{castShadow:i>1,name:"bridge"}));let N=new Mn;{let{x:P,z:I}=Fn,W=$t(P,I),Z=Math.atan2(166-P,-31-I);Qs(N,{x:P,y:W,z:I,r:3.7,h:20,taper:.22,mat:"lhStone",windows:4,door:Z,seed:5,lit:.7,winA:Z+1});let R=2.9;N.add("stone",Pe(R+.9,R+.5,.5,16).translate(P,W+19.5,I));for(let ht=0;ht<24;ht++){let it=ht/24*Math.PI*2;N.add("iron",Ct(.06,.9,.06).translate(P+Math.cos(it)*(R+.75),W+20,I+Math.sin(it)*(R+.75)))}N.add("iron",new Ri(R+.75,.05,4,32).rotateX(p).translate(P,W+20.9,I));for(let ht=0;ht<8;ht++){let it=ht/8*Math.PI*2;N.add("lhStone",Ct(.34,3.3,.34,{tile:1}).translate(P+Math.cos(it)*2.2,W+20,I+Math.sin(it)*2.2))}N.add("lhStone",Pe(2.5,2.5,.3,8).translate(P,W+23.3,I)),N.add("slate",kn(3.3,4.6,8,{baseY:W+23.5}).translate(P,0,I)),N.add("iron",kn(.12,1.8,6,{baseY:W+27.9}).translate(P,0,I)),N.add("gold",new ri(.2,8,6).translate(P,W+29.9,I)),o.lhTop=oe(P,W+21.8,I),o.lhDoor=oe(P+Math.sin(Z)*4.6,W,I+Math.cos(Z)*4.6),$c(N,{x:158,y:$t(158,-50),z:-50,ry:.9,w:7,d:6,floors:1,style:"stone",stoneKey:"lhStone",seed:77,lanternP:1}),h(P,I,14),h(158,-50,8),o.ysolde=oe(165.5,$t(165.5,-34),-34)}a.add(N.build(t,{castShadow:i>1,name:"lighthouse"}));let L=new Mn;{let{x:P,z:I}=As,W=$t(P,I);h(P,I,16);let Z=41,R=178,ht=$t(Z,R),it=je(55),vt=[];for(let ot=0;ot<8;ot++){let $=ot*.7;vt.push(oe(Z+Math.sin($)*1.2*(ot/7),ht-1+ot*2.3,R+Math.cos($)*1.2*(ot/7)))}L.add("bark",cn(vt,2.6,.9,12,24));for(let ot=0;ot<7;ot++){let $=ot/7*Math.PI*2+it()*.4,nt=4+it()*3;L.add("bark",cn([oe(Z,ht+2.5,R),oe(Z+Math.cos($)*2.2,ht+1,R+Math.sin($)*2.2),oe(Z+Math.cos($)*nt,ht-.4,R+Math.sin($)*nt),oe(Z+Math.cos($+.3)*(nt+2),ht-1.2,R+Math.sin($+.3)*(nt+2))],1,.15,7,10))}let J=[];for(let ot=0;ot<6;ot++){let $=ot/6*Math.PI*2+it(),nt=vt[4+ot%3],gt=oe(nt.x+Math.cos($)*(5+it()*3),nt.y+3+it()*3,nt.z+Math.sin($)*(5+it()*3));L.add("bark",cn([nt.clone(),nt.clone().lerp(gt,.5).add(oe(0,1.5,0)),gt],.7,.2,7,8));let F=new nn(3+it()*2,1);F.translate(gt.x,gt.y+1,gt.z),J.push(F)}let St=new nn(5,1);St.translate(Z,ht+18,R),J.push(St),L.add("leavesDark",hn(J)),Le(Z,R,2.8);let{x:at,z:pt}=Lc,C=$t(at,pt),S=[[0,.15],[.5,.12],[.88,.3],[1.06,.6],[1.1,.85],[1,1.1],[.92,1.22],[1,1.27],[1,1.33],[.9,1.33]].map(([ot,$])=>new ct(ot,$)),k=new Ln(S,20);L.add("iron",k.translate(at,C+.12,pt));for(let ot=0;ot<3;ot++){let $=ot/3*Math.PI*2;L.add("iron",kn(.12,.5,5).rotateX(Math.PI).translate(at+Math.cos($)*.6,C+.5,pt+Math.sin($)*.6))}for(let ot of[-1,1])L.add("iron",new Ri(.22,.04,6,12).rotateY(p).translate(at+ot*1.05,C+1.25,pt));for(let ot=0;ot<5;ot++){let $=ot/5*Math.PI*2;L.add("beam",Pe(.08,.08,.9,5).rotateZ(p).rotateY($).translate(at,C+.12,pt))}L.add("ember",new oi(.6,10).rotateX(-p).translate(at,C+.08,pt)),Le(at,pt,1.25),o.cauldron=oe(at,C+1.2,pt),o.zephyrin=oe(at+2,C,pt-1.6);let st=Ve(at,C+2.2,pt,3997594,8,12,.25,3);Ne.fires.push({x:at,y:C+1.3,z:pt,kind:"cauldron",light:st}),Jr(at,C,pt,9,2949002,.6);for(let ot=0;ot<6;ot++){let $=1.2+n()*1.6;L.add("stone",Ct(1.9,$,.9,{tile:1.6}).translate(at-9+ot*1.95,$t(at-9+ot*1.95,pt+7)-.2,pt+7+Math.sin(ot)*.4))}ui(at-4,pt+7,6,.6),tr(L,at-5,$t(at-5,pt+5.6),pt+5.6,{h:2.6});let j=(ot,$,nt,gt=1)=>{let F=$t(ot,$),dt=[[0,0],[.16,.02],[.2,.15],[.19,.3],[.08,.42],[.06,.6],[.07,.62],[0,.62]].map(([_t,Tt])=>new ct(_t*gt,Tt*gt)),lt=new Ln(dt,10).translate(ot,F,$),At=new Ln([[0,.02],[.15,.04],[.18,.15],[.17,.26],[0,.26]].map(([_t,Tt])=>new ct(_t*gt,Tt*gt)),10).translate(ot,F,$);L.add("glass",lt),L.add("potion_"+nt,At),L.add("wood",Pe(.05*gt,.06*gt,.1*gt,6).translate(ot,F+.6*gt,$))},mt=[[at-2.6,pt+1.8,"green",1.6],[at-3.1,pt+1.2,"purple",1.2],[at-2.2,pt+2.5,"blue",1],[at+2.8,pt+2.4,"pink",1.4],[at+3.3,pt+1.9,"green",1],[at-3.5,pt-.5,"blue",1.3]];for(let ot of mt)j(...ot);L.add("bark",Pe(.7,.85,.8,10).translate(at+3.4,$t(at+3.4,pt+3.4),pt+3.4)),j(at+3.3,pt+3.3,"purple",1.1),Le(at+3.4,pt+3.4,.9),o.runeCircle=oe(at,C+.06,pt)}t.glass=new Je({color:10467583,transparent:!0,opacity:.35,roughness:.05,metalness:.1,envMapIntensity:2.5,depthWrite:!1});for(let[P,I]of Object.entries({green:3997578,purple:10771711,blue:3968255,pink:16735428}))t["potion_"+P]=new Je({color:0,emissive:I,emissiveIntensity:3});a.add(L.build(t,{name:"grove"}));let U=new Mn;{let{x:P,z:I}=vi,W=$t(P,I);h(P,I,18);let Z=(J,St,at,pt,C)=>{let S=Math.hypot(at-J,pt-St),k=Math.ceil(S/1.6),st=Math.atan2(at-J,pt-St);for(let j=0;j<k;j++){let mt=(j+.5)/k,ot=he(J,at,mt),$=he(St,pt,mt),nt=Math.max(.4,C*(.35+.65*Math.abs(Math.sin(j*1.7+J)))*(n()<.2?.3:1));U.add("hamlet",Ct(S/k+.05,nt,1,{tile:2}).rotateY(st+p).translate(ot,$t(ot,$)-.3,$))}ui((J+at)/2,(St+pt)/2,S/2,.55,st+p)};Z(P-12,I-9,P+6,I-9,4.5),Z(P+10,I-9,P+12,I+8,3.5),Z(P-12,I+10,P-3,I+10,5),Z(P-13,I-6,P-13,I+8,4);for(let J=0;J<6;J++){let St=J/6*Math.PI*2,at=P+Math.cos(St)*6.5,pt=I+2+Math.sin(St)*5,C=J%3===0?1.2:3.5+n()*2.5;U.add("hamlet",Pe(.55,.62,C,10,{tile:1.5}).translate(at,$t(at,pt)-.2,pt)),U.add("hamlet",Ct(1.5,.4,1.5,{tile:1}).translate(at,$t(at,pt)-.2,pt)),Le(at,pt,.7)}U.add("hamlet",Pe(.55,.55,5,10,{tile:1.5}).rotateZ(p).rotateY(.6).translate(P+2,W+.4,I-4));let R=P-10,ht=I+8,it=$t(R,ht);U.add("hamlet",Ct(3.4,.5,2.4,{tile:1.2}).translate(R,it-.1,ht)),U.add("hamlet",Ct(2.4,1,1.6,{tile:1.2}).translate(R,it+.4,ht));let vt=new Ln([[0,0],[.5,.05],[.8,.35],[.85,.45],[.75,.45]].map(([J,St])=>new ct(J,St)),14);U.add("iron",vt.translate(R,it+1.4,ht)),ui(R,ht,1.7,1.2),o.altar=oe(R,it+1.9,ht);for(let[J,St]of[[P+4,I+6],[P-4,I-5],[P+6,I-4]]){let at=$t(J,St);U.add("iron",Pe(.4,.15,1.1,8).translate(J,at,St));let pt=Ve(J,at+1.6,St,11554047,6,11,.5,1.5);Ne.fires.push({x:J,y:at+1.15,z:St,kind:"purple",light:pt}),Le(J,St,.4)}for(let J=0;J<8;J++){let St=P+r(-9,9),at=I+r(-7,7);U.add("bone",Pe(.05,.05,.6,4).rotateZ(p).rotateY(r(0,3)).translate(St,$t(St,at)+.05,at))}o.ruins=oe(P,W,I)}a.add(U.build(t,{castShadow:i>1,name:"ruins"}));let z=new Mn;{let I=(it,vt,J,St,at,pt,C={})=>$c(z,{x:it,y:$t(it,vt),z:vt,ry:J,w:St,d:at,floors:pt,style:"stone",stoneKey:"hamlet",seed:Math.floor(r(1,1e6)),lit:.9,...C});I(-53,-98,-.67,8,7,2),I(-63,-107,-.67,8,7,1,{lanternP:1}),I(-75,-116,-.4,7,6,2),I(-65,-83.5,2.47,8,7,2,{lanternP:1}),I(-92,-104,1.7,7,6,1),I(-58,-78,2.6,7,6,1),Qs(z,{x:-80,y:$t(-80,-91),z:-91,r:3.6,h:15,roofH:6.5,roofR:4.4,mat:"hamlet",roofMat:"roof",windows:4,seed:3,lit:1,door:.7}),tr(z,-68,$t(-68,-94),-94,{ry:-.6}),tr(z,-80,$t(-80,-112),-112,{ry:2.4});let W=-66,Z=-103,R=$t(W,Z);z.add("iron",Pe(.5,.2,1.2,8).translate(W,R,Z));let ht=Ve(W,R+1.8,Z,16747066,7,12,.5,2);Ne.fires.push({x:W,y:R+1.25,z:Z,kind:"camp",light:ht}),Le(W,Z,.5),o.aldric=oe(-68.5,$t(-68.5,-100.5),-100.5),h(-72,-100,22),h(Ni.x,Ni.z,24),h(zi.x,zi.z,16);for(let it=0;it<9;it++){let vt=-40+it%3*2.6+r(-.4,.4),J=-96+Math.floor(it/3)*2.8,St=$t(vt,J),at=new Di;at.moveTo(-.4,0),at.lineTo(-.4,.8),at.absarc(0,.8,.4,Math.PI,0,!0),at.lineTo(.4,0),at.closePath();let pt=new In(at,{depth:.18,bevelEnabled:!1});Gi(pt,1),z.add("hamlet",pt.rotateZ(r(-.15,.15)).rotateY(r(-.2,.2)+.2).translate(vt,St-.1,J)),Le(vt,J,.45)}o.cemetery=oe(-37,$t(-37,-93),-93)}a.add(z.build(t,{castShadow:i>1,name:"hamlet"}));let B=new Mn;{let{x:P,z:I}=Rs;for(let W=0;W<9;W++){let Z=W/9*Math.PI*2,R=P+Math.cos(Z)*8,ht=I+Math.sin(Z)*8,it=$t(R,ht),vt=3.2+n()*1.8;B.add("rockBare",Ct(1.3,vt,.8,{tile:1.5}).rotateX(r(-.08,.08)).rotateY(-Z+p).translate(R,it-.4,ht)),B.add("rune",Ct(.12,1.2,.1).translate(0,1,.42).rotateY(-Z+p+Math.PI).translate(R,it,ht)),Le(R,ht,.8)}B.add("rockBare",Pe(1.6,1.8,.5,12).translate(P,$t(P,I)-.1,I)),o.circle=oe(P,$t(P,I)+.4,I),Ve(P,$t(P,I)+2,I,5814527,5,12,.3,1),h(P,I,12)}a.add(B.build(t,{name:"circle"}));let A=(P,I,W=24)=>P>me.w0-10&&P<me.e0+10&&Math.abs(I-De(P))<W,O=(P,I,W=1)=>po.some(Z=>Z.type==="disc"?Math.hypot(P-Z.x,I-Z.z)<Z.r+W:Math.abs(P-Z.x)<Z.hx+W&&Math.abs(I-Z.z)<Z.hz+W),V=(P,I,W=1)=>Ne.surfaces.some(Z=>{let R=P-Z.x,ht=I-Z.z,it=R*Z.c-ht*Z.s,vt=R*Z.s+ht*Z.c;return Math.abs(it)<=Z.hx+W&&Math.abs(vt)<=Z.hz+W}),H=(P,I,W=3.5)=>{if(Math.abs(P)>252||Math.abs(I)>252||$t(P,I)<1.2||kc(P,I)>.75||P>$i(I)-24||A(P,I)||V(P,I,2)||Math.hypot(P-Oe.x,I-Oe.z)<Oe.rChasm+4||Math.abs(P)<8&&I<-95&&I>-160)return!1;for(let it of c)if(Math.hypot(P-it.x,I-it.z)<it.r)return!1;let ht=zc(P,I);if(ht&&ht.d<W)return!1;for(let it of yo(P,I))if(it.t!=="canopy"&&(it.t==="b"?Math.hypot(P-it.x,I-it.z)<Math.hypot(it.hx,it.hz)+2:Math.hypot(P-it.x,I-it.z)<it.r+1.5))return!1;return!0},q={pine:[],oak0:[],oak1:[],dead:[]},X=(P,I,W)=>{let Z=0,R=0;for(;Z<P&&R<P*30;){R++;let ht=I();if(!ht||!H(ht[0],ht[1]))continue;let[it,vt]=ht,J=W==="pine"?r(.8,1.5):r(.85,1.35),St=$t(it,vt)-.3;q[W==="oak"?n()<.5?"oak0":"oak1":W].push(Ki(it,St,vt,r(0,6.28),J)),Le(it,vt,W==="pine"?.45*J:.75*J),W==="pine"?od(it,vt,2.7*J,St+1*J,St+8.6*J,!0):W==="oak"&&od(it,vt,3.9*J,St+4*J,St+11*J),Z++}},Y=i;X(Math.round(360*(.6+Y*.2)),()=>[r(-250,250),r(98,250)],"oak"),X(Math.round(260*(.6+Y*.2)),()=>[r(-250,250),r(98,250)],"pine"),X(Math.round(330*(.6+Y*.2)),()=>{let P=r(0,6.28),I=r(62,250);return[Math.cos(P)*I,-15+Math.sin(P)*I*.9]},"pine"),X(60,()=>[r(-230,-60),r(-160,60)],"pine"),X(28,()=>{let P=r(0,6.28),I=r(4,30);return[vi.x+Math.cos(P)*I,vi.z+Math.sin(P)*I]},"dead"),X(16,()=>{let P=r(0,6.28),I=r(20,50);return[-80+Math.cos(P)*I,-115+Math.sin(P)*I]},"dead"),X(14,()=>[r(-150,-60),r(-60,40)],"dead");let tt=f0(1),Rt=cd(2),zt=cd(7),et=p0(3),xt=i>1;a.add(Vi(tt.trunk,t.bark,q.pine,{shadow:xt})),a.add(Vi(tt.fol,t.pine,q.pine,{shadow:xt,colors:q.pine.map(()=>new yt().setHSL(.36+n()*.12,.3,.38+n()*.25))})),a.add(Vi(Rt.trunk,t.bark,q.oak0,{shadow:xt})),a.add(Vi(Rt.fol,t.leaves,q.oak0,{shadow:xt,colors:q.oak0.map(()=>new yt().setHSL(.47+n()*.1,.4,.4+n()*.25))})),a.add(Vi(zt.trunk,t.bark,q.oak1,{shadow:xt})),a.add(Vi(zt.fol,t.leaves,q.oak1,{shadow:xt,colors:q.oak1.map(()=>new yt().setHSL(.5+n()*.1,.4,.4+n()*.25))})),a.add(Vi(et,t.bark,q.dead,{shadow:xt}));let Ut=[[],[],[]],kt=(P,I,W,Z=.3)=>{V(P,I,W*.6)||(Ut[Math.floor(n()*3)].push(Ki(P,$t(P,I)-W*Z,I,r(0,6.28),W,r(-.3,.3),r(-.3,.3))),W>1.3&&Le(P,I,W*.75))};for(let P=me.w0;P<me.e0;P+=3.2)for(let I of[-1,1]){if(Math.abs(P-Dc.x)<6||I<0&&P>8&&P<64&&n()<.6)continue;let W=De(P),Z=r(9.5,19),R=W+I*Z;if(kt(P+r(-1,1),R,r(1.2,3.6)*(Z>15?1.3:1),.35),n()<.5){let ht=r(6.5,9);kt(P+r(-1.5,1.5),W+I*ht,r(.5,1.2),.4)}for(let ht=0;ht<3;ht++){let it=r(8,22),vt=P+r(-1.6,1.6),J=W+I*it;l.flowers.push(vt,$t(vt,J)+.15,J,.35,.6,1)}}for(let P=0;P<260;P++){let I=r(-250,250),W=r(-250,250),Z=kc(I,W);Z<.5&&n()<.7||!H(I,W,2.5)&&Z<.75||$t(I,W)<.5||A(I,W,22)||kt(I,W,r(1,4),.4)}for(let P=0;P<70;P++){let I=r(0,6.28),W=r(8,38),Z=166+Math.cos(I)*W,R=-38+Math.sin(I)*W,ht=zc(Z,R);ht&&ht.d<1.5||Math.hypot(Z-Fn.x,R-Fn.z)<7||$t(Z,R)<-.5||kt(Z,R,r(1.2,3.8),.45)}for(let P=0;P<26;P++){let I=r(-4,48),W=$i(I)-r(6,16);Math.hypot(W-184,I-28)<3||kt(W,I,r(.8,2.4),.5)}for(let P=0;P<18;P++){let I=r(0,6.28),W=r(10,22);kt(zi.x+Math.cos(I)*W,zi.z+Math.sin(I)*W,r(1,3),.4)}let bt=[Kc(1,2),Kc(2,2),Kc(3,1)];Ut.forEach((P,I)=>P.length&&a.add(Vi(bt[I],t.rock,P,{shadow:xt})));let Gt=jc(),Te={purple:[],blue:[],pink:[],green:[]},Yt=[],te=(P,I,W,Z)=>{let R=Ki(P,$t(P,I)-.05,I,r(0,6.28),W,r(-.2,.2),r(-.2,.2));Te[Z].push(R),Yt.push(R)},re=["purple","blue","pink","green"];for(let P of q.oak0.concat(q.oak1,q.pine.filter(()=>n()<.25))){let I=new D().setFromMatrixPosition(P);if(I.z<95&&n()<.75||n()<.3)continue;let W=1+Math.floor(n()*3),Z=re[Math.floor(n()*4)];for(let R=0;R<W;R++){let ht=r(0,6.28),it=r(1,2.4);te(I.x+Math.cos(ht)*it,I.z+Math.sin(ht)*it,r(.6,1.6),Z)}}{let{x:P,z:I}=Lc,W=[[-6.2,2,3.6,"purple"],[-7,-.6,2.6,"blue"],[-4.6,5,2.2,"pink"],[-8.2,3.6,3,"green"],[6.6,1.4,2.8,"blue"],[7.4,4,3.4,"purple"],[5.4,-4.6,2,"pink"],[-4.2,-5.6,2.4,"green"],[-9.5,-2.5,4.2,"purple"],[9.6,-1.8,3.8,"pink"],[2,7.4,2.6,"blue"],[-1.6,6.8,1.8,"green"],[8.4,6.2,2.2,"green"],[-10,5,2.8,"blue"]];for(let[Z,R,ht,it]of W)te(P+Z,I+R,ht,it);for(let Z=0;Z<34;Z++){let R=r(0,6.28),ht=r(4.5,15);te(P+Math.cos(R)*ht,I+Math.sin(R)*ht,r(.5,1.4),re[Z%4])}}for(let P=0;P<30;P++){let I=r(0,6.28),W=r(3,16);te(vi.x+Math.cos(I)*W,vi.z+Math.sin(I)*W,r(.6,1.5),n()<.6?"purple":"green")}a.add(Vi(Gt.stem,t.mushStem,Yt));for(let P of re)Te[P].length&&a.add(Vi(Gt.cap,t["mush_"+P],Te[P]));let ft=[],Et=[],wt=[2200,4500,8e3][Y]||4500,Bt=0;for(;ft.length+Et.length<wt&&Bt<wt*12;){Bt++;let P,I,W=n();if(W<.35?(P=r(-90,90),I=r(-110,60)):W<.7?(P=r(-160,160),I=r(95,240)):(P=r(-240,200),I=r(-240,240)),mo(P,I)[0]<.55||kc(P,I)>.6||$t(P,I)<1||V(P,I,.5)||Math.abs(Yr(P,I))>.05||O(P,I,1.5))continue;let R=I>95,ht=Ki(P,$t(P,I)-.05,I,r(0,6.28),r(.7,1.5)*(R?1.2:1));R&&n()<.45?Et.push(ht):ft.push(ht)}hd(t.grass,.14),hd(t.fern,.08);let Pt=m0();a.add(Vi(Pt,t.grass,ft,{colors:ft.map(()=>new yt().setHSL(.3+n()*.12,.4,.45+n()*.3))})),a.add(Vi(Pt,t.fern,Et,{colors:Et.map(()=>new yt().setHSL(.33+n()*.08,.4,.5+n()*.3))})),l.grassMats=[t.grass,t.fern];for(let P=0;P<700;P++){let I=r(-120,160),W=r(95,240);if(mo(I,W)[0]<.5)continue;let Z=[[1,.4,.8],[.6,.45,1],[.4,.7,1]][P%3];l.flowers.push(I,$t(I,W)+.2,W,...Z)}for(let P=0;P<260;P++){let I=r(-60,60),W=r(-80,50);Math.abs(Yr(I,W))>.02||mo(I,W)[0]<.6||V(I,W,.5)||l.flowers.push(I,$t(I,W)+.2,W,...[[1,.45,.75],[.7,.5,1]][P%2])}let Kt=(P,I,W,Z,R,ht=.5,it=4,vt)=>{for(let J=0;J<Z;J++){let St=r(0,6.28),at=Math.sqrt(n())*W,pt=P+Math.cos(St)*at,C=I+Math.sin(St)*at;l.fireflies.push(pt,(vt??$t(pt,C))+r(ht,it),C,...R)}};Kt(30,165,90,420,[.6,1,.5]),Kt(30,168,14,120,[.5,1,.8]),Kt(-110,172,30,80,[.8,.5,1]),Kt(0,-10,60,90,[1,.85,.4]);for(let P=0;P<260;P++){let I=r(me.w0,me.e0),W=De(I)+r(-7,7);l.fireflies.push(I,ki(I)+r(.4,5),W,.4,.7,1)}Kt(0,-188,45,140,[.6,.8,1],2,30,14),Kt(-85,-110,30,60,[.5,.7,1]),Kt(170,-38,30,50,[.6,.8,1]);{let P=Ne.glows,I=new Xe(1,1);I.rotateX(-Math.PI/2);let W=new Ee({map:e.glow,transparent:!0,blending:Ke,depthWrite:!1,toneMapped:!1,fog:!0}),Z=P.map(ht=>{let it=ht.y??$t(ht.x,ht.z);if(ht.y==null){let vt=Ne.surfaces.find(J=>Math.abs(ht.x-J.x)<J.hx+.5&&Math.abs(ht.z-J.z)<J.hz+.5&&J.y0>it);vt&&(it=vt.y0)}return Ki(ht.x,it+.12,ht.z,0,ht.size)}),R=Vi(I,W,Z,{colors:P.map(ht=>ht.color)});R.renderOrder=2,a.add(R)}{let I=[],W=[];for(let ht=0;ht<=160;ht++){let it=ht/160*Math.PI*2,vt=820,J=60+140*Math.pow(Math.abs(Math.sin(it*3.1)*.5+Math.sin(it*7.3+1)*.3+Math.sin(it*17+2)*.2),1.3)+ht%2*25,St=Math.cos(it)>.55?.15:1;if(I.push(Math.cos(it)*vt,-60,Math.sin(it)*vt,Math.cos(it)*vt,J*St,Math.sin(it)*vt),ht>0){let at=(ht-1)*2;W.push(at,at+2,at+1,at+1,at+2,at+3)}}let Z=new pe;Z.setAttribute("position",new qt(I,3)),Z.setIndex(W);let R=new Dt(Z,new Ee({color:new yt(.018,.014,.06),fog:!1,side:qe}));R.renderOrder=-5,R.frustumCulled=!1,l.farMountains=R,s.add(R)}return Object.assign(o,{lucien:oe(13.5,u,-11.5),berthe:oe(-24,u,25.5),gaspard:oe(-20.4,u,.9),margot:oe(-19,u,-7.1),start:oe(On.x,u,On.z),mushBlue:oe(-40,$t(-40,135),135),mushPink:oe(75,$t(75,140),140),mushGreen:oe(10,$t(10,210),210),cat:oe(184,$t(184,28),28),colossus:oe(zi.x,$t(zi.x,zi.z),zi.z),arena:oe(Ni.x,$t(Ni.x,Ni.z),Ni.z)}),o.shards=[[22,15],[-128,10],[176,-47],[2,De(2)+7.3],[-85,-86],[-60,200],[-101,184],[0,-128],[190,6],[45,184]].map(([P,I],W)=>{let Z=$t(P,I);return W===7&&(Z=14),W===1&&(Z+=.5),oe(P,Z,I)}),{root:a,anchors:o,extras:l}}var l_=`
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
}`,c_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.4, a * vA);
}`;function bo(s,{size:t=.16,amp:e=.6,far:i=220,seed:n=1}={}){let r=s.length/6,a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++)a[f*3]=s[f*6],a[f*3+1]=s[f*6+1],a[f*3+2]=s[f*6+2],o[f*3]=s[f*6+3],o[f*3+1]=s[f*6+4],o[f*3+2]=s[f*6+5],l[f]=Math.random(),c[f]=t*(.6+Math.random()*.8);let h=new pe;h.setAttribute("position",new de(a,3)),h.setAttribute("color",new de(o,3)),h.setAttribute("phase",new de(l,1)),h.setAttribute("size",new de(c,1));let d={uTime:{value:0},uScale:{value:500},uAmp:{value:e},uFar:{value:i}},u=new vs(h,new Ce({uniforms:d,vertexShader:l_,fragmentShader:c_,transparent:!0,depthWrite:!1,blending:Ke}));return u.frustumCulled=!1,u.renderOrder=3,{points:u,uniforms:d}}var h_=`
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
}`,u_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.0, a * vA);
}`,d_=`
varying vec3 vCol; varying float vA;
#include <fog_pars_fragment>
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(vCol, a * vA * 0.5);
  #include <fog_fragment>
}`,Mo=class{constructor(t,e=!1){this.max=t,this.cursor=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let i=new pe;this.aPos=new de(this.pos,3).setUsage(kr),this.aCol=new de(this.col,3).setUsage(kr),this.aSize=new de(this.size,1).setUsage(kr),this.aAlpha=new de(this.alpha,1).setUsage(kr),i.setAttribute("position",this.aPos),i.setAttribute("color",this.aCol),i.setAttribute("size",this.aSize),i.setAttribute("alpha",this.aAlpha),this.uniforms=e?Zi.merge([Nt.fog,{uScale:{value:500}}]):{uScale:{value:500}};let n=new Ce({uniforms:this.uniforms,vertexShader:h_,fragmentShader:e?d_:u_,transparent:!0,depthWrite:!1,blending:e?Ts:Ke,fog:e});this.points=new vs(i,n),this.points.frustumCulled=!1,this.points.renderOrder=e?4:5,this.active=0}emit(t,e,i,n,r,a,o,l,c,h,d,u={}){let f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=i,this.vel[f*3]=n,this.vel[f*3+1]=r,this.vel[f*3+2]=a,this.col[f*3]=c,this.col[f*3+1]=h,this.col[f*3+2]=d,this.life[f]=o,this.maxLife[f]=o,this.size[f]=l,this.grav[f]=u.grav||0,this.drag[f]=u.drag||0,this.grow[f]=u.grow||0,this.a0[f]=u.alpha??1,this.alpha[f]=this.a0[f]}burst(t,e,i,n,r,a,o,l,c,h,d={}){for(let u=0;u<n;u++){let f=Math.random()*2-1,p=Math.random()*Math.PI*2,x=Math.sqrt(1-f*f),m=r*(.4+Math.random()*.6);this.emit(t,e,i,Math.cos(p)*x*m,f*m*(d.flat?.3:1)+(d.up||0),Math.sin(p)*x*m,a*(.6+Math.random()*.6),o*(.6+Math.random()*.7),l,c,h,d)}}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0){this.alpha[e]!==0&&(this.alpha[e]=0,this.size[e]=0);continue}this.life[e]-=t;let i=e*3,n=Math.max(0,1-this.drag[e]*t);this.vel[i]*=n,this.vel[i+1]=this.vel[i+1]*n-this.grav[e]*t,this.vel[i+2]*=n,this.pos[i]+=this.vel[i]*t,this.pos[i+1]+=this.vel[i+1]*t,this.pos[i+2]+=this.vel[i+2]*t,this.size[e]+=this.grow[e]*t;let r=this.life[e]/this.maxLife[e];this.alpha[e]=this.a0[e]*Math.min(1,r*3)*Math.min(1,(1-r)*8+.2),this.life[e]<=0&&(this.alpha[e]=0,this.size[e]=0)}this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=this.aAlpha.needsUpdate=!0}};var Kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},f_=new Ws(-1,1,1,-1,0,1),ud=class extends pe{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},p_=new ud,Ps=class{constructor(t){this._mesh=new Dt(p_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,f_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var jr=class extends ji{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zi.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ps(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var So=class extends ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Qc=class extends ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var th=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ct);this._width=i.width,this._height=i.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jr(Kr),this.copyPass.material.blending=ts,this.timer=new $a}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}So!==void 0&&(a instanceof So?i=!0:a instanceof Qc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var eh=class extends ji{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new yt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var x0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qr=class s extends ji{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,a,{type:li,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Qe(r,a,{type:li,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Qe(r,a,{type:li,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=x0;this.highPassUniforms=Zi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zi.clone(Kr.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,premultipliedAlpha:!0,blending:Ke,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new yt,this._oldClearAlpha=1,this._basic=new Ee,this._fsQuad=new Ps(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Ce({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qr.BlurDirectionX=new ct(1,0);Qr.BlurDirectionY=new ct(0,1);var Eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ih=class extends ji{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zi.clone(Eo.uniforms),this.material=new Nr({name:Eo.name,uniforms:this.uniforms,vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader}),this._fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ja?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===to?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===eo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var m_={name:"GradeShader",uniforms:{tDiffuse:{value:null},uRes:{value:new ct(1,1)},uTime:{value:0},uSharp:{value:.55},uSat:{value:1.28},uContrast:{value:1.14},uVig:{value:.72},uGamma:{value:1.18},uFlash:{value:0},uHurt:{value:0},uFade:{value:0},uGrain:{value:.03},uCA:{value:1},uTint:{value:new D(0,0,0)}},vertexShader:`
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
    }`};function v0(s,t,e,i=0){let n=s.getDrawingBufferSize(new ct),r=new Qe(n.x,n.y,{type:li,samples:i}),a=new th(s,r),o=new eh(t,e);a.addPass(o);let l=new Qr(new ct(n.x,n.y),1,.62,.8);a.addPass(l),a.addPass(new ih);let c=new jr(m_);a.addPass(c);let h=c.uniforms;return h.uRes.value.set(n.x,n.y),{composer:a,bloom:l,grade:h,renderPass:o,setSize(d,u,f){a.setPixelRatio(f),a.setSize(d,u),h.uRes.value.set(d*f,u*f)},render(d){h.uTime.value+=d,a.render(d)}}}var nh=new yt(.035,.025,.12),sh={hemi:.24,moon:.95,env:.42,fog:.0036},g_=()=>new Promise(s=>setTimeout(s,0)),y0=[{name:"Basse",pr:.75,maxPr:1,lights:6,shadows:!1,msaa:0},{name:"Moyenne",pr:1,maxPr:1.5,lights:8,shadows:!1,msaa:2},{name:"Haute",pr:1.25,maxPr:2,lights:8,shadows:!0,msaa:4}],x_=`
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
}`,rh=class{constructor(t,e=1){this.canvas=t,this.q=Math.max(0,Math.min(2,e)),this.Q=y0[this.q];let i=new Cc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0});i.toneMapping=Ys,i.toneMappingExposure=.9,i.outputColorSpace=ai,i.shadowMap.enabled=this.Q.shadows,i.shadowMap.type=Xs,this.renderer=i,this.prScale=1,this.scene=new Ar,this.scene.fog=new Sa(nh.clone(),sh.fog),this.scene.background=nh.clone(),this.camera=new Ti(62,1,.3,2800),this.camera.position.set(On.x,8,On.z),this.time=0,this.frameMs=16,this.autoRes=!0,this.lightPool=[],this.flash=0}get pixelRatio(){return Math.max(.5,Math.min(this.Q.maxPr,window.devicePixelRatio||1)*this.prScale*(this.q===0?.8:1))}async load(t=()=>{}){let{renderer:e,scene:i}=this,n=0,r=22,a=async v=>{n++,t(Math.min(1,n/r),v),await g_()},{T:o,steps:l}=o0(e,t);for(let v of l)v(),await a("Peinture des pierres et des toits\u2026");let c=l0(o);this.T=o,this.M=c,await a("Pr\xE9paration des mat\xE9riaux\u2026"),Up(),await a("Sculpture des collines et de la gorge\u2026");let h=Fp(o);i.add(h),this.roads=Op(c),i.add(this.roads),this.terrain=h,await a("Pavage des rues\u2026");let d=zp(nh);i.add(d.mesh),this.sky=d,this.meteors=new Hc(d.uniforms);let u=Gp(zn,nh);i.add(u.group),this.water=u,await a("Allumage des \xE9toiles\u2026");let f=new Wa(5265608,1450010,sh.hemi);i.add(f);let p=new Za(11056383,sh.moon);p.position.copy(zn.moon).multiplyScalar(160),i.add(p,p.target),p.shadow.mapSize.set(2048,2048);{let v=p.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=400,p.shadow.bias=-6e-4,p.shadow.normalBias=.05}p.castShadow=this.Q.shadows,this.hemi=f,this.moon=p;{let v=new Gr(e),M=new Ar,_=new Dt(new ri(10,32,16),new Ce({side:ti,depthWrite:!1,uniforms:{uMoon:{value:zn.moon},uVortex:{value:zn.vortex},uEmber:{value:zn.ember}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:x_}));M.add(_);let E=v.fromScene(M,.02);i.environment=E.texture,i.environmentIntensity=sh.env,v.dispose()}this.fitLightPool(),await a("Pose des lanternes\u2026");let x=g0(i,c,o,this.q);this.world=x,await a("Construction de Brumeval\u2026");let m=bo(x.extras.flowers,{size:.13,amp:.04,far:110}),g=bo(x.extras.fireflies,{size:.17,amp:.9,far:170});i.add(m.points,g.points),this.motes=[m,g],this.sparks=new Mo(1400,!1),this.smoke=new Mo(700,!0),i.add(this.sparks.points,this.smoke.points),await a("R\xE9veil des lucioles\u2026"),this.post=v0(e,i,this.camera,this.Q.msaa),this.resize(),await a("Compilation des sortil\xE8ges\u2026");try{await e.compileAsync(i,this.camera)}catch{e.compile(i,this.camera)}return await a("Pr\xEAt"),this.ready=!0,x}fitLightPool(){for(;this.lightPool.length>this.Q.lights;)this.scene.remove(this.lightPool.pop());for(;this.lightPool.length<this.Q.lights;){let t=new Ya(16755285,0,12,2);t.userData.src=null,this.scene.add(t),this.lightPool.push(t)}this._sorted=null}setQuality(t){this.q=Math.max(0,Math.min(2,t)),this.Q=y0[this.q];let e=this.renderer,i=this.Q.shadows;e.shadowMap.enabled!==i&&(e.shadowMap.enabled=i,this.moon.castShadow=i,this.scene.traverse(r=>{let a=r.material;if(a)for(let o of Array.isArray(a)?a:[a])o.needsUpdate=!0})),this.fitLightPool();let n=this.post.composer;for(let r of[n.renderTarget1,n.renderTarget2])r.samples!==this.Q.msaa&&(r.samples=this.Q.msaa,r.dispose());this.prScale=1,this.resize()}resize(){let t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=this.pixelRatio;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post&&this.post.setSize(t,e,i),this.viewH=e*i,this._lastPr=i}adaptResolution(t){if(!this.autoRes||(this.frameMs=this.frameMs*.95+t*1e3*.05,this._adaptT=(this._adaptT||0)+t,this._adaptT<2))return;this._adaptT=0;let e=this.prScale;this.frameMs>26&&e>.55?e-=.1:this.frameMs<15&&e<1&&(e+=.05),e=Math.round(e*100)/100,e!==this.prScale&&(this.prScale=e,this.resize())}updateLights(t){let e=this.lightPool,i=Ne.lights,n=this.time,r=t.x,a=t.y,o=t.z;if(!this._sorted||(this._sortT=(this._sortT||0)+1)%6===0){for(let d of i){let u=d.x-r,f=(d.y-a)*.6,p=d.z-o;d._d=Math.sqrt(u*u+f*f+p*p)/(d.prio||1)}this._sorted=i.filter(d=>d.on&&d._d<140).sort((d,u)=>d._d-u._d).slice(0,e.length+1)}let l=this._sorted,c=l.length>e.length?l[e.length]._d:1e9,h=new Set;for(let d of e){let u=d.userData.src;u&&l.indexOf(u)>=0&&l.indexOf(u)<e.length?h.add(u):d.userData.src=null}for(let d=0;d<Math.min(e.length,l.length);d++){let u=l[d];if(h.has(u))continue;let f=e.find(p=>!p.userData.src);if(!f)break;f.userData.src=u,h.add(u),f.position.set(u.x,u.y,u.z),f.color.copy(u.color),f.distance=u.range*1.4}for(let d of e){let u=d.userData.src;if(!u){d.intensity=0;continue}d.position.set(u.x,u.y,u.z),u.dynamic&&d.color.copy(u.color);let f=Math.min(1,Math.max(0,(c-u._d)/6)),p=u.flicker?1-u.flicker*(.5+.5*Math.sin(n*9.1+u.phase)*Math.sin(n*5.3+u.phase*1.7)):1;d.intensity=u.intensity*2.7*p*f,d.distance=u.range*1.4}}updateFires(t,e){let i=this.sparks,n=this.smoke;for(let r of Ne.fires){if(Math.hypot(r.x-e.x,r.z-e.z)>90||r.off)continue;r._acc=(r._acc||0)+t;let o=r.kind==="cauldron"?.06:.035;for(;r._acc>o;){r._acc-=o;let l=(Math.random()-.5)*.5,c=(Math.random()-.5)*.5;if(r.kind==="cauldron")i.emit(r.x+l*1.6,r.y,r.z+c*1.6,0,.6+Math.random()*.5,0,.9,.35,.25,1,.45,{grow:.2}),Math.random()<.35&&n.emit(r.x+l,r.y+.2,r.z+c,0,.7,0,3.5,1.2,.12,.32,.22,{grow:.9,alpha:.5,drag:.3});else{let h=r.kind==="purple",d=h?.7:1,u=h?.3:.45+Math.random()*.2,f=h?1:.12;i.emit(r.x+l,r.y,r.z+c,l*.4,1.4+Math.random()*.8,c*.4,.55,.55,d,u,f,{grow:-.6}),Math.random()<.18&&i.emit(r.x+l,r.y+.3,r.z+c,(Math.random()-.5)*1.2,2.5+Math.random()*2,(Math.random()-.5)*1.2,1.4,.09,1,.6,.2,{drag:.5}),Math.random()<.15&&n.emit(r.x,r.y+.8,r.z,.2,1,.1,4,.9,.12,.11,.16,{grow:1.4,alpha:.7,drag:.2})}}}for(let r of Ne.smokes)Math.hypot(r.x-e.x,r.z-e.z)>110||(r._acc=(r._acc||Math.random())+t,r._acc>.45&&(r._acc=0,n.emit(r.x+(Math.random()-.5)*.3,r.y,r.z+(Math.random()-.5)*.3,.35,.9+Math.random()*.3,.15,6,1,.16,.16,.24,{grow:1.1,alpha:.55,drag:.1})))}update(t,e){this.time+=t;let i=this.time,n=this.camera;this.sky.mesh.position.copy(n.position),this.sky.uniforms.uTime.value=i,this.sky.uniforms.uFlash.value=this.flash,this.meteors.update(t),this.water.update(i);for(let a of this.world.extras.grassMats||[])a.userData.uTime&&(a.userData.uTime.value=i);let r=this.viewH/(2*Math.tan(ss.degToRad(n.fov)/2));for(let a of this.motes)a.uniforms.uTime.value=i,a.uniforms.uScale.value=r;if(this.sparks.uniforms.uScale.value=r,this.smoke.uniforms.uScale.value=r,this.updateLights(e),this.updateFires(t,e),this.sparks.update(t),this.smoke.update(t),this.Q.shadows){let a=this.moon,o=140/2048,l=Math.round(e.x/o)*o,c=Math.round(e.z/o)*o;a.target.position.set(l,e.y,c),a.position.set(l,e.y,c).addScaledVector(zn.moon,160)}for(let a of Ne.anim)a(i,t)}render(t){this.post.render(t)}};var ei={};function _0(s){ei.cloth=vo(new Je({vertexColors:!0,roughness:.78,metalness:.04}),7373055,2.4,.42),ei.cloth.userData.key="charCloth",ei.metal=vo(new Je({vertexColors:!0,roughness:.32,metalness:.85,envMapIntensity:1.6}),8425727,2.2,.35),ei.metal.userData.key="charMetal",ei.glow=new Ee({vertexColors:!0}),ei.shade=new Je({vertexColors:!0,roughness:.95,metalness:0,emissive:459534}),ei.shade.userData.key="shade",ei.shadeHull=new Ee({color:new yt(.3,.11,.85),side:ti});let t=v_(),e=new Je({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:new ct(1.6,1.6),roughness:.9,color:10133684,emissive:3837183,emissiveMap:t,emissiveIntensity:.6});rd(e,.9);let i=e.onBeforeCompile;e.userData.uTime={value:0},e.userData.uPulse={value:.3},e.onBeforeCompile=(n,r)=>{i(n,r),n.uniforms.uTime=e.userData.uTime,n.uniforms.uPulse=e.userData.uPulse,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uPulse;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float fl = 0.55 + 0.45 * sin(uTime * 3.0 - vEmissiveMapUv.y * 18.0 + vEmissiveMapUv.x * 7.0);
          totalEmissiveRadiance *= uPulse * (0.4 + fl * 1.6) * 3.0; }`)},e.customProgramCacheKey=()=>"golem",ei.golem=e}function v_(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512);let i=je(77);e.lineCap="round";let n=(c,h,d,u,f,p)=>{let x=c,m=h;e.strokeStyle=`rgba(255,255,255,${.55+p*.15})`,e.lineWidth=f,e.beginPath(),e.moveTo(x,m);let g=8+Math.floor(i()*6);for(let v=0;v<g;v++)d+=(i()-.5)*1.1,x+=Math.cos(d)*u/g,m+=Math.sin(d)*u/g,e.lineTo(x,m),p>0&&i()<.25&&(e.stroke(),n(x,m,d+(i()-.5)*2,u*.5,f*.6,p-1),e.beginPath(),e.moveTo(x,m),e.strokeStyle=`rgba(255,255,255,${.55+p*.15})`,e.lineWidth=f);e.stroke()};for(let c=0;c<14;c++)n(i()*512,i()*512,i()*Math.PI*2,160+i()*200,3+i()*3,2);let r=e.getImageData(0,0,512,512),a=document.createElement("canvas");a.width=a.height=512;let o=a.getContext("2d");o.filter="blur(6px)",o.drawImage(t,0,0),o.filter="none",o.globalCompositeOperation="lighter",o.putImageData(r,0,0),o.globalCompositeOperation="source-over";let l=new Hs(a);return l.colorSpace=ai,l.wrapS=l.wrapT=gs,l}var ah=new yt;function y_(s,t,e=1){let i=s.index?s.toNonIndexed():s;for(let a of Object.keys(i.attributes))a!=="position"&&a!=="normal"&&i.deleteAttribute(a);let n=i.attributes.position.count,r=new Float32Array(n*3);ah.set(t);for(let a=0;a<n;a++)r[a*3]=ah.r*e,r[a*3+1]=ah.g*e,r[a*3+2]=ah.b*e;return i.setAttribute("color",new de(r,3)),i}var ut={sph:(s,t=0,e=0,i=0,n=1,r=1,a=1,o=12,l=9)=>new ri(s,o,l).scale(n,r,a).translate(t,e,i),cyl:(s,t,e,i=0,n=0,r=0,a=10)=>new wi(s,t,e,a).translate(i,n+e/2,r),box:(s,t,e,i=0,n=0,r=0)=>new be(s,t,e).translate(i,n,r),cone:(s,t,e=0,i=0,n=0,r=10)=>new Ai(s,t,r).translate(e,i+t/2,n),cap:(s,t,e=0,i=0,n=0)=>new La(s,t,3,9).translate(e,i,n),lathe:(s,t=14)=>new Ln((s[0][1]>s[s.length-1][1]?[...s].reverse():s).map(([e,i])=>new ct(e,i)),t),tor:(s,t,e=0,i=0,n=0,r=Math.PI*2)=>new Ri(s,t,6,16,r).rotateX(Math.PI/2).translate(e,i,n)},yi=class{constructor(t,e=0,i=0,n=0){this.o=new ee,this.o.position.set(e,i,n),t.add(this.o),this.g={cloth:[],metal:[],glow:[],shade:[]}}add(t,e,i="cloth",n=1){return this.g[i].push(y_(t,e,i==="glow"?n:1)),this}build(){for(let t of Object.keys(this.g))if(this.g[t].length){let e=new Dt(Zr(this.g[t]),ei[t]);if(e.castShadow=t!=="glow",this.o.add(e),t==="shade"){let i=e.geometry.clone(),n=i.attributes.position,r=i.attributes.normal;for(let a=0;a<n.count;a++)n.setXYZ(a,n.getX(a)+r.getX(a)*.024,n.getY(a)+r.getY(a)*.024,n.getZ(a)+r.getZ(a)*.024);this.o.add(new Dt(i,ei.shadeHull))}}this.g=null}};function __(s,{y:t=.2,z:e=.135,r:i=.05,spread:n=.068,iris:r=3828440,glow:a=!1}={}){for(let o of[-1,1]){let l=o*n;if(a){s.add(ut.sph(i*.7,l,t,e+i*.2,1,.7,.6),r,"glow",4);continue}s.add(ut.sph(i,l,t,e,1,1.12,.62),16184558),s.add(ut.sph(i*.64,l,t-i*.06,e+i*.36,1,1.1,.55),r),s.add(ut.sph(i*.36,l,t-i*.06,e+i*.55,1,1.1,.5),460556),s.add(ut.sph(i*.17,l+i*.26,t+i*.3,e+i*.66),16777215,"glow",2.2),s.add(ut.box(i*2.1,i*.35,i*.5,l,t+i*1.05,e+i*.1).rotateZ(o*-.08),2760728)}}var dd=class{constructor(t={}){this.root=new ee,this.body=new ee,this.body.scale.setScalar(t.scale||1),this.root.add(this.body);let e=(n,r,a,o)=>new yi(n,r,a,o);this.hipY=t.hipY??.92,this.hips=e(this.body,0,this.hipY,0),this.legL=e(this.hips.o,.1,0,0),this.kneeL=e(this.legL.o,0,-.44,0),this.legR=e(this.hips.o,-.1,0,0),this.kneeR=e(this.legR.o,0,-.44,0),this.chest=e(this.hips.o,0,.26,0),this.head=e(this.chest.o,0,.3,0);let i=t.shoulder??.22;this.armL=e(this.chest.o,i,.2,0),this.elbowL=e(this.armL.o,0,-.28,0),this.armR=e(this.chest.o,-i,.2,0),this.elbowR=e(this.armR.o,0,-.28,0),this.cape=e(this.chest.o,0,.22,-.13),this.parts=[this.hips,this.legL,this.kneeL,this.legR,this.kneeR,this.chest,this.head,this.armL,this.elbowL,this.armR,this.elbowR,this.cape],this.t=Math.random()*10,this.phase=0,this.amp=0,this.action="idle",this.actionT=0,this.hitT=0,this.pose=t.pose||"stand",this.look=0,this.lookTarget=0}finish(){for(let t of this.parts)t.build();return this.root.traverse(t=>{t.isMesh&&(t.userData.char=this)}),this}std(t){let e=t.skin??15647648,i=t.pants??3814728,n=t.boots??2759958,r=t.shirt??5917296,a=t.sleeve??r,o=t.thick??1,l=t.belly??1;for(let[d,u]of[[this.legL,this.kneeL],[this.legR,this.kneeR]])t.noLegs||(d.add(ut.cap(.078*o,.3,0,-.21,0),i,t.legKind||"cloth"),u.add(ut.cap(.066*o,.3,0,-.2,0),i,t.legKind||"cloth")),u.add(ut.sph(.085,0,-.42,.045,.95,.6,1.45),n,t.bootKind||"cloth"),t.tallBoots&&u.add(ut.cyl(.078,.07,.24,0,-.42,0),n,t.bootKind||"cloth");t.noTorso||(this.hips.add(ut.sph(.17*o,0,.02,0,1.05*l,.7,.85*l),i,t.torsoKind||"cloth"),this.chest.add(ut.sph(.19*o,0,.08,0,1.08*l,1.35,.82*l),r,t.torsoKind||"cloth"),t.belt!==!1&&this.hips.add(ut.tor(.165*o*l,.025,0,.1,0),t.belt??4861984));for(let[d,u,f]of[[this.armL,this.elbowL,1],[this.armR,this.elbowR,-1]])d.add(ut.sph(.075*o,0,0,0),a,t.armKind||"cloth"),d.add(ut.cap(.062*o,.17,0,-.14,0),a,t.armKind||"cloth"),u.add(ut.cap(.055*o,.15,0,-.12,0),t.forearm??a,t.armKind||"cloth"),u.add(ut.sph(.058*(t.bigHands||1),0,-.27,.01,.9,1.1,.75),t.gloves??e,t.gloveKind||"cloth");let c=this.head,h=t.headR??.165;c.add(ut.cyl(.06,.07,.1,0,-.02,0),e),c.add(ut.sph(h,0,.19,0,1,1.04,.98,16,12),e);for(let d of[-1,1])c.add(ut.sph(.035,d*h*.98,.18,-.005,.5,1,.8),e);return c.add(ut.sph(t.noseR??.032,0,.16,h*.98,1,.9,1.15),t.noseColor??e),c.add(ut.box(.06,.012,.02,0,.09,h*.9),6957610),__(c,{y:.215,z:h*.8,r:t.eyeR??.048,spread:t.eyeSpread??.066,iris:t.iris??3828440}),this.hr=h,this.skin=e,this}hair(t,e="short"){let i=this.head,n=this.hr;if(e==="short")i.add(ut.sph(n*1.06,0,.23,-.02,1,.85,1.02,14,10),t);else if(e==="long")i.add(ut.sph(n*1.08,0,.22,-.03,1,.92,1.04,14,10),t),i.add(ut.cap(n*.75,.3,0,0,-.1).scale(1.15,1,.6),t);else if(e==="bun")i.add(ut.sph(n*1.05,0,.24,-.02,1,.82,1,14,10),t),i.add(ut.sph(.08,0,.36,-.1),t);else if(e==="bald")for(let r of[-1,1])i.add(ut.sph(.06,r*n*.85,.2,-.06,.5,.8,1),t);return this}beard(t,e=.18,i=.13){let n=this.head,r=this.hr;n.add(ut.cone(i,e,0,0,0,10).rotateX(Math.PI).scale(1,1,.6).translate(0,.12,r*.62),t);for(let a of[-1,1])n.add(ut.cap(.022,.07,a*.045,.125,r*.92).rotateZ(a*1.1),t);return this}setAction(t,e=0){this.action!==t&&(this.action=t,this.actionT=0,this.actionDur=e)}hit(){this.hitT=.3}update(t,e=0,i=!0){this.t+=t,this.actionT+=t;let n=this.t,r=Math.min(e,2.4);this.phase+=t*(r>.05?3.2+r*3:0),this.amp=Be(this.amp,Math.min(1,r*1.2),10,t);let a=ge(r-1,0,1),o=this.amp,l=Math.sin(this.phase),c=l*(.55+.25*a)*o,h=this.legL.o.rotation,d=this.legR.o.rotation,u=this.kneeL.o.rotation,f=this.kneeR.o.rotation,p=this.armL.o.rotation,x=this.armR.o.rotation,m=this.elbowL.o.rotation,g=this.elbowR.o.rotation,v=this.chest.o.rotation,M=this.head.o.rotation;h.set(-c,0,0),d.set(c,0,0),u.x=Math.max(0,Math.sin(this.phase-1.1))*(.9+a*.6)*o,f.x=Math.max(0,Math.sin(this.phase+Math.PI-1.1))*(.9+a*.6)*o,p.set(c*.8,0,.08),x.set(-c*.8,0,-.08),m.set(-.15-a*.9*o,0,0),g.set(-.15-a*.9*o,0,0),this.hips.o.position.y=this.hipY+Math.abs(Math.cos(this.phase))*.045*o-.03*o,v.set(.06*a*o+Math.sin(n*1.8)*.012,Math.sin(this.phase)*.08*o,0),this.chest.o.scale.set(1,1+Math.sin(n*2)*.012,1),this.look=Be(this.look,this.lookTarget,5,t),M.set(Math.sin(n*.7)*.03,this.look+Math.sin(n*.43)*.08*(1-o),0),this.cape.o.rotation.set(.12+o*(.25+a*.35)+Math.sin(n*3+this.phase)*.04,0,0),i||(h.x=-.5,d.x=.3,u.x=.9,f.x=.6,p.z=.5,x.z=-.5);let _=this.actionT;switch(this.action){case"talk":x.x=-.55+Math.sin(n*3.1)*.25,x.z=-.25,g.x=-.7,M.x+=Math.sin(n*6)*.05;break;case"wave":x.x=-.2,x.z=-2.4+Math.sin(n*8)*.25,g.x=-.3;break;case"stir":{let E=n%9,T=ne(6.6,7,E)*(1-ne(8.3,8.7,E));x.x=he(-.95+Math.sin(n*2.4)*.15,-2.2,T),x.z=he(-.15+Math.cos(n*2.4)*.3,-.4,T),g.x=he(-.6,-1.55,T),v.x+=.12*(1-T),M.x+=.15-.32*T,p.x=-.3,m.x=-.6,this.tasting=T>.6;break}case"hammer":{let E=Math.abs(Math.sin(n*2.6));x.x=-2.4+E*1.9,g.x=-.4,v.x+=.1,p.x=-.5,m.x=-.7;break}case"lute":p.x=-.9,p.z=.5,m.x=-1.3,m.y=-.6,x.x=-.45,x.z=.35,g.x=-1+Math.sin(n*9)*.18,M.z=Math.sin(n*2)*.08;break;case"lantern":p.x=-1.15,m.x=-.3;break;case"feed":p.x=-.6,m.x=-1;{let E=n*.8%1;x.x=E<.3?-1.2*(E/.3):-1.2+(E-.3)*1.7,g.x=-.3}break;case"guard":x.x=-.35,g.x=-1.2,p.x=-.4,m.x=-.9;break;case"cane":x.x=-.35,g.x=-.45,v.x+=.2,M.x-=.15;break;case"fish":x.x=-1,p.x=-1,g.x=-.3,m.x=-.3,x.z=.2,p.z=-.2;break;case"cast":{let E=Math.min(1,_/.12),T=_>.25?Math.min(1,(_-.25)/.25):0;x.x=he(x.x,-1.6,E*(1-T)),g.x=he(g.x,-.1,E*(1-T)),v.y-=.25*E*(1-T),_>.5&&(this.action="idle");break}case"cast2":{let E=Math.min(1,_/.18),T=_>.45?Math.min(1,(_-.45)/.3):0;x.x=he(x.x,-2.6,E*(1-T)),p.x=he(p.x,-1.4,E*(1-T)),_>.75&&(this.action="idle");break}case"cheer":x.z=-2.6,p.z=2.6,g.x=-.2,m.x=-.2,_>1.5&&(this.action="idle");break;case"kneel":this.hips.o.position.y=this.hipY-.35,h.x=-1.4,u.x=1.5,d.x=.3,f.x=1.9,v.x+=.2;break;default:break}this.pose==="sit"&&(this.hips.o.position.y=this.hipY-.42,h.x=-1.45,d.x=-1.45,u.x=1.5,f.x=1.5),this.roll!=null&&(h.x=-.9,d.x=.7,u.x=1.1,f.x=.5,p.x=.9,x.x=.7,m.x=-.2,g.x=-.3,v.x+=.6,M.x-=.3,this.hips.o.position.y=this.hipY-.14),this.hitT>0&&(this.hitT-=t,v.x-=this.hitT*1.2)}};function M_(s,t=6994175){s.add(ut.cyl(.022,.028,1.55,0,-.95,.02),4861984),s.add(ut.tor(.05,.015,0,.55,.02),12095560,"metal");for(let e=0;e<3;e++)s.add(ut.cone(.025,.14,Math.cos(e*2.1)*.045,.56,.02+Math.sin(e*2.1)*.045,5).rotateZ(Math.cos(e*2.1)*.2),4861984);s.add(new Oi(.075,0).scale(1,1.6,1).translate(0,.72,.02),t,"glow",2.1)}var b_={player(s){s.std({skin:15779492,pants:2894396,boots:2759700,shirt:3424362,sleeve:3029080,belt:5913120,iris:2797823,tallBoots:!0}),s.hair(2760218,"short"),s.head.add(ut.sph(s.hr*1.22,0,.21,-.035,1,1.05,1.08,14,10).translate(0,0,0),2435912),s.head.add(ut.cone(.07,.16,0,.36,-.15,8).rotateX(-.9),2435912),s.chest.add(ut.tor(.17,.05,0,.2,0),9054770),s.chest.add(ut.box(.1,.22,.04,.05,.25,.14).rotateZ(.15),9054770),s.cape.add(ut.box(.5,.95,.04,0,-.45,-.02).scale(1,1,1),2831718),s.cape.add(ut.box(.46,.92,.02,0,-.45,.01),4860490),s.cape.add(ut.box(.52,.05,.05,0,-.93,-.02),13148240,"metal");{let t=[];for(let e=0;e<=16;e++){let i=.938+4.407*e/16;t.push(new ct(Math.cos(i)*.11,Math.sin(i)*.11))}for(let e=0;e<=16;e++){let i=4.88-3.477*e/16;t.push(new ct(.05+Math.cos(i)*.09,Math.sin(i)*.09))}s.cape.add(new Vs(new Di(t)).rotateZ(.5).rotateY(Math.PI).translate(0,-.33,-.046),12569343,"glow",.95)}s.hips.add(ut.box(.1,.12,.06,.15,0,.12),5913120),M_(s.elbowR,8046847),s.staffTip=new si,s.staffTip.position.set(0,.72,.02),s.elbowR.o.add(s.staffTip)},zephyrin(s){s.std({skin:15911592,pants:2305656,boots:3810840,shirt:2504090,sleeve:2767528,belt:8018474,noLegs:!0,noseR:.06,eyeR:.058,eyeSpread:.074,iris:2783976,headR:.17}),s.hips.add(ut.lathe([[0,.16],[.2,.14],[.22,0],[.28,-.35],[.36,-.7],[.44,-.92]],16),2504090),s.hips.add(ut.lathe([[.445,-.92],[.45,-.88],[.37,-.68]],16),1713264),s.chest.add(ut.lathe([[.12,.42],[.2,.3],[.24,.05],[.21,-.12]],14),2767528);let t=n=>(n>-.35?.22+-n/.35*.06:n>-.7?.28+(-n-.35)/.35*.08:.36+(-n-.7)/.22*.08)+.012;for(let n=0;n<11;n++){let r=n*1.9,a=-.12-n%5*.15;s.hips.add(ut.sph(.02,Math.sin(r)*t(a),a,Math.cos(r)*t(a)),16769674,"glow",1.8)}s.beard(15790847,.52,.17),s.head.add(ut.sph(.1,0,.1,s.hr*.55,1.5,.7,.9),15790847);for(let n of[-1,1])s.head.add(ut.sph(.06,n*.13,.17,.04,.7,1.1,1),15790847);let e=[];for(let n=0;n<=6;n++){let r=n/6;e.push(new D(Math.sin(r*2.2)*.12*r*2.4-.02,.3+r*.62-r*r*.18,-r*r*.32))}let i=cn(e,.19,.02,12,14);s.head.add(i,2901696),s.head.add(ut.cyl(.36,.38,.03,0,.29,0,18).scale(1,1,.95),2769072),s.head.add(ut.tor(.185,.028,0,.33,0),6965802);for(let n=0;n<4;n++)s.head.add(ut.box(.07,.07,.02,Math.sin(n*1.7)*.12,.42+n*.1,.12-n*.04).rotateZ(n),[3824336,2043786,4877024,2308256][n]);s.head.add(ut.sph(.035,e[6].x,e[6].y,e[6].z),16769674,"glow",2),s.elbowR.add(ut.cyl(.014,.016,.55,0,-.62,.06).rotateX(.25),9069112),s.elbowR.add(ut.sph(.045,0,-.66,-.1,1,.5,1.3),9069112)},berthe(s){s.std({skin:15317140,pants:4872754,boots:3811352,shirt:6978110,sleeve:14207144,belt:5913122,belly:1.25,noLegs:!0,iris:5933626,noseR:.038}),s.hips.add(ut.lathe([[0,.12],[.24,.1],[.3,-.2],[.36,-.6],[.4,-.9]],14),5925428),s.hips.add(ut.box(.36,.62,.04,0,-.32,.27).rotateX(-.12),15656144),s.hair(9067060,"bun"),s.head.add(ut.sph(s.hr*1.12,0,.25,-.02,1,.72,1.05,14,8),11548728),s.head.add(ut.cone(.06,.12,0,.18,-.2,6).rotateX(-2.2),11548728),s.elbowL.add(ut.cyl(.13,.1,.13,0,-.42,.08,10),10121280),s.elbowL.add(ut.tor(.11,.012,0,-.29,.08).rotateZ(Math.PI/2),10121280),s.elbowL.add(ut.sph(.09,0,-.29,.08,1,.4,1),14205040)},gaspard(s){s.std({skin:13011558,pants:3813416,boots:2233870,shirt:6974066,sleeve:13011558,forearm:13011558,belt:2759184,thick:1.3,bigHands:1.3,iris:6965802,noseR:.042}),s.hair(3810324,"bald"),s.beard(3810324,.16,.14),s.chest.add(ut.box(.34,.62,.05,0,-.08,.2),5912608),s.hips.add(ut.box(.34,.4,.05,0,-.2,.2),5912608),s.elbowR.add(ut.cyl(.018,.02,.42,0,-.5,.05).rotateX(-.2),6965802),s.elbowR.add(ut.box(.2,.09,.09,0,-.34,.28),3158586,"metal")},lucien(s){s.std({skin:15845542,pants:13148224,boots:4860440,shirt:10103358,sleeve:11548752,belt:3809296,iris:3836522,tallBoots:!0}),s.hair(14198856,"long"),s.head.add(ut.sph(s.hr*1.1,.02,.3,0,1.15,.5,1.05),2976330),s.head.add(ut.cap(.02,.3,-.12,.42,-.05).rotateZ(.9),14170682),s.chest.add(ut.box(.4,.04,.3,0,.2,0),15259832),s.chest.add(ut.sph(.17,.02,-.08,.22,1,1.3,.45),10118192),s.chest.add(ut.box(.05,.42,.04,.13,.22,.24).rotateZ(-.6),6963232),s.chest.add(ut.sph(.04,.02,-.06,.3),1707528)},margot(s){s.std({skin:15385250,pants:3813448,boots:2760216,shirt:5913194,sleeve:5913194,belt:2760216,noLegs:!0,iris:8018592,noseR:.04}),s.hips.add(ut.lathe([[0,.12],[.2,.1],[.27,-.3],[.34,-.7],[.38,-.9]],14),3813448),s.chest.add(ut.lathe([[.1,.36],[.25,.24],[.28,.02],[.24,-.1]],12),8014474),s.hair(13158608,"bun");for(let t of[-1,1])s.head.add(new Ri(.048,.007,6,16).translate(t*.066,.212,s.hr*.98),13676640,"metal");s.elbowR.add(ut.cyl(.018,.02,.95,0,-1.02,.04),5913122),s.elbowR.add(ut.tor(.05,.018,0,-.06,.04,Math.PI).rotateZ(Math.PI/2),5913122)},ysolde(s){s.std({skin:15778464,pants:2765888,boots:1972760,shirt:2775662,sleeve:2775662,belt:3811866,iris:2792112,tallBoots:!0}),s.hips.add(ut.lathe([[0,.12],[.2,.1],[.24,-.25],[.3,-.55]],14),2313824),s.hair(12077604,"long");for(let t=0;t<5;t++)s.head.add(ut.sph(.045-t*.004,0,.1-t*.08,-.17-t*.01),12077604);s.head.add(ut.cyl(.17,.18,.08,0,.3,0,14),1712696),s.head.add(ut.box(.2,.02,.12,0,.31,.16),1053727),s.elbowL.add(ut.cyl(.004,.004,.1,0,-.34,.02),2236962,"metal"),s.elbowL.add(ut.box(.12,.16,.12,0,-.48,.02),16760944,"glow",3.5),s.elbowL.add(ut.cone(.1,.07,0,-.4,.02,4).rotateY(Math.PI/4),2763306,"metal")},aldric(s){s.std({skin:14198920,pants:8028302,boots:5922922,shirt:9080992,sleeve:9080992,gloves:5922922,belt:3811866,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.15,iris:6978208}),s.hair(12105920,"short"),s.head.add(ut.sph(s.hr*1.15,0,.24,-.01,1,.82,1.05,14,8),9080992,"metal"),s.head.add(ut.cap(.015,.3,0,.46,-.05).rotateX(-.8),12595258);for(let t of[-1,1])s.head.add(ut.cap(.02,.09,t*.05,.13,s.hr*.93).rotateZ(t*1.25),13684952);s.chest.add(ut.box(.34,.5,.03,0,-.02,.17),2375802),s.chest.add(ut.sph(.05,0,.1,.19,1,1,.3),15257712,"metal");for(let t of[-1,1])s.chest.add(ut.sph(.11,t*.24,.24,0,1.1,.8,1),10133680,"metal");s.elbowR.add(ut.box(.05,.95,.015,0,-.85,.04),13159640,"metal"),s.elbowR.add(ut.box(.22,.03,.04,0,-.33,.04),8018474,"metal"),s.elbowL.add(new wi(.28,.28,.04,14).rotateZ(Math.PI/2).translate(.09,-.16,.04),2375802),s.elbowL.add(new Ri(.28,.022,6,18).rotateY(Math.PI/2).translate(.1,-.16,.04),11580608,"metal"),s.elbowL.add(ut.sph(.06,.12,-.16,.04,.4,1,1),15257712,"metal")},tobias(s){s.std({skin:13802098,pants:3820122,boots:1973794,shirt:14200880,sleeve:14200880,belt:3811866,iris:4876938,noseR:.045}),s.beard(9079440,.08,.13),s.head.add(ut.cyl(.2,.17,.14,0,.27,0,14),14200880),s.head.add(ut.cyl(.32,.32,.02,0,.27,-.02,16).rotateX(-.12),13148200),s.elbowR.add(ut.cyl(.012,.02,2.4,0,-.3,.2).rotateX(1.1),6965802)},sentinel(s){s.std({skin:9080992,pants:6975616,boots:4870240,shirt:8028304,sleeve:8028304,gloves:4870240,belt:2763322,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.2,iris:7002367}),s.head.add(ut.sph(s.hr*1.2,0,.2,0,1,1.12,1.05,14,10),8028304,"metal"),s.head.add(ut.box(.2,.03,.04,0,.215,s.hr*1.1),7002367,"glow",4),s.head.add(ut.cone(.03,.25,0,.38,0),3828440),s.chest.add(ut.box(.38,.6,.03,0,-.1,.18),2046602),s.chest.add(ut.sph(.06,0,.08,.2,1,1,.3),10148095,"glow",2.5),s.elbowR.add(ut.cyl(.02,.02,2.4,0,-1.2,.05),5914672),s.elbowR.add(ut.cone(.05,.25,0,1.2,.05,6),13160672,"metal")},villager(s,t=0){let e=je(t*31+7),i=[6965818,3824234,8010314,4876858,5917306,9071162],n=[15780008,14263422,11565654,15382678];s.std({skin:n[Math.floor(e()*4)],shirt:i[Math.floor(e()*6)],pants:i[Math.floor(e()*6)],sleeve:void 0,iris:[3828440,5933626,6965802][t%3]}),s.hair([2760218,9067060,14198856,5913130][Math.floor(e()*4)],e()<.5?"short":"long"),e()<.5&&s.head.add(ut.cyl(.15,.18,.1,0,.3,0,12),5917242)}};function dh(s,t=0,e=1){let i={scale:e};s==="zephyrin"&&(i.scale=.95),s==="sentinel"&&(i.scale=1.18),s==="margot"&&(i.scale=.9),s==="gaspard"&&(i.scale=1.08);let n=new dd(i);return b_[s](n,t),n.finish(),n.kind=s,n}var oh=class{constructor(t=15920352){this.root=new ee;let e=new yi(this.root,0,.3,0);e.add(ut.sph(.2,0,0,0,1,.85,1.2),t),e.add(ut.cone(.1,.2,0,.05,-.22,6).rotateX(-.7),t),this.head=new yi(e.o,0,.16,.18),this.head.add(ut.sph(.09,0,.05,0),t),this.head.add(ut.cone(.03,.07,0,.03,.09,5).rotateX(Math.PI/2),15769632),this.head.add(ut.box(.03,.07,.09,0,.14,0),13639712),this.head.add(ut.sph(.025,0,-.03,.08),13639712);for(let i of[-1,1])this.head.add(ut.sph(.018,i*.06,.08,.05),328965),this.head.add(ut.sph(.007,i*.068,.088,.065),16777215,"glow",2);this.wings=[new yi(e.o,.17,.02,0),new yi(e.o,-.17,.02,0)];for(let i of this.wings)i.add(ut.sph(.12,0,-.02,-.02,.3,.7,1.1),t);this.legs=[new yi(this.root,.07,.17,0),new yi(this.root,-.07,.17,0)];for(let i of this.legs)i.add(ut.cyl(.012,.012,.17,0,-.17,0,5),15769632),i.add(ut.box(.08,.01,.1,0,-.17,.03),15769632);for(let i of[e,this.head,...this.wings,...this.legs])i.build();this.body=e,this.t=Math.random()*10,this.peck=0,this.flap=0}update(t,e){this.t+=t;let i=this.t;e<.1&&Math.sin(i*.9+this.t*.01)>.7?this.peck=Math.min(1,this.peck+t*6):this.peck=Math.max(0,this.peck-t*6),this.head.o.rotation.x=this.peck*1.1+Math.sin(i*7)*.05,this.head.o.position.z=.18+this.peck*.06;let n=i*(e>.1?14:0);this.legs[0].o.rotation.x=Math.sin(n)*.6*Math.min(1,e),this.legs[1].o.rotation.x=-Math.sin(n)*.6*Math.min(1,e),this.flap=Be(this.flap,e>2?1:0,8,t),this.wings[0].o.rotation.z=-this.flap*(.6+Math.sin(i*30)*.5),this.wings[1].o.rotation.z=this.flap*(.6+Math.sin(i*30)*.5),this.body.o.position.y=.3+Math.abs(Math.sin(n))*.03}},lh=class{constructor(){this.root=new ee;let t=5920870,e=14210256,i=new yi(this.root,0,0,0);i.add(ut.sph(.16,0,.2,-.05,1,1.15,1.25),t),i.add(ut.sph(.1,0,.19,.1,1,1.2,.6),e);for(let a of[-1,1])i.add(ut.cap(.04,.12,a*.06,.1,.14),t),i.add(ut.sph(.06,a*.1,.06,-.12,1,.6,1.4),t);this.head=new yi(i.o,0,.42,.06);let n=this.head;n.add(ut.sph(.12,0,0,0,1.1,.95,1),t);for(let a of[-1,1]){n.add(ut.cone(.05,.09,a*.07,.06,-.01,4).rotateZ(-a*.3),t),n.add(ut.sph(.033,a*.045,.01,.1,1,1.2,.6),13166656,"glow",1.4),n.add(ut.sph(.013,a*.045,.01,.12,.5,1.4,.5),328965);for(let o of[-1,1])n.add(ut.box(.12,.004,.004,a*.08,-.03+o*.012,.1).rotateZ(a*o*.12),15658734)}n.add(ut.sph(.016,0,-.025,.115),14191258),this.tail=new yi(i.o,0,.12,-.22);let r=[new D(0,0,0),new D(.05,.08,-.12),new D(.12,.25,-.1),new D(.1,.38,.02)];this.tail.add(cn(r,.035,.02,6,10),t);for(let a of[i,this.head,this.tail])a.build();this.t=0}update(t){this.t+=t,this.tail.o.rotation.z=Math.sin(this.t*2)*.35,this.head.o.rotation.y=Math.sin(this.t*.6)*.4}},ch=class{constructor(t=!1){this.root=new ee;let e=t?1.6:1,i=new yi(this.root,0,0,0),n=[[0,1.52],[.2,1.48],[.3,1.1],[.38,.6],[.5,.12]];i.add(ut.lathe(n,12),1183262,"shade");let r=je(t?31:17);for(let o=0;o<11;o++){let l=o/11*Math.PI*2+r()*.3,c=.5+r()*.45;i.add(new Ai(.085,c,4).rotateX(Math.PI).rotateZ((r()-.5)*.5).translate(Math.sin(l)*.44,.12-c/2,Math.cos(l)*.44),920088,"shade")}let a=ut.lathe([[0,2.28],[.07,2.12],[.19,1.95],[.27,1.76],[.29,1.58],[.25,1.45],[.32,1.36]],12);{let o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getY(l);c>1.85&&o.setZ(l,o.getZ(l)-(c-1.85)*.9)}a.computeVertexNormals()}i.add(a,1511974,"shade"),i.add(ut.sph(.17,0,1.67,.13,1,1.2,.55),0,"glow",1);for(let o of[-.065,.065])i.add(ut.sph(.034,o,1.7,.215,1.35,.75,.5),t?16738874:11569919,"glow",5);this.arms=[new yi(i.o,.32,1.35,.05),new yi(i.o,-.32,1.35,.05)];for(let[o,l]of this.arms.entries()){l.add(ut.cap(.06,.5,0,-.3,0),1446438,"shade");for(let c=0;c<3;c++)l.add(new Ai(.02,.2,4).rotateX(Math.PI).rotateZ((c-1)*.25).translate((c-1)*.045,-.68,.03),10124031,"glow",1.4);l.o.rotation.z=o===0?.3:-.3}for(let o of[i,...this.arms])o.build();this.body=i,this.root.scale.setScalar(e),this.t=Math.random()*10,this.attackT=0}update(t,e){this.t+=t,this.body.o.position.y=.35+Math.sin(this.t*2.2)*.12,this.body.o.rotation.z=Math.sin(this.t*1.3)*.05,this.attackT=Be(this.attackT,e?1:0,10,t),this.arms[0].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3)*.15,this.arms[1].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3+1)*.15}},hh=class{constructor(t=7012304){this.root=new ee;let e=new yi(this.root,0,0,0);e.add(ut.sph(.16,0,0,0,1,1,1,12,9),t,"glow",4),e.add(ut.sph(.26,0,0,0,1,1,1,10,8),t,"glow",.6),e.build(),this.orbs=[];for(let i=0;i<3;i++){let n=new yi(this.root);n.add(ut.sph(.05),t,"glow",3),n.build(),this.orbs.push(n.o)}this.t=Math.random()*10,this.color=new yt(t)}update(t){this.t+=t,this.orbs.forEach((e,i)=>{let n=this.t*3+i*2.1;e.position.set(Math.cos(n)*.42,Math.sin(this.t*2+i)*.2,Math.sin(n)*.42)})}};function Qi(s,t,e,i=3){let n=s.index?s.toNonIndexed():s;n.computeVertexNormals();let r=n.attributes.position,a=je(e),o=new Map;for(let l=0;l<r.count;l++){let c=r.getX(l).toFixed(3)+","+r.getY(l).toFixed(3)+","+r.getZ(l).toFixed(3),h=o.get(c);h===void 0&&(h=(a()-.5)*t,o.set(c,h)),r.setXYZ(l,r.getX(l)*(1+h),r.getY(l)*(1+h*.6),r.getZ(l)*(1+h))}return n.computeVertexNormals(),Gi(n,i),n}var uh=class{constructor(){this.root=new ee,this.rise=new ee,this.root.add(this.rise);let t=[],e=u=>t.push(u),i=new ee;i.position.set(0,8,0),this.rise.add(i),this.head=i;let n=[];n.push(Qi(new be(9,10,8,4,4,4),.08,3)),n.push(Qi(new be(10,2.2,3,4,2,2).translate(0,2.2,3.6),.1,4)),n.push(Qi(new be(2.2,3.6,2.6,2,2,2).translate(0,-.6,4.6),.12,5)),n.push(Qi(new be(8,3.4,6.5,3,2,3).translate(0,-5.4,1.2),.1,6)),n.push(Qi(new be(3.2,6,5.5,2,3,3).translate(-5.4,1,-.5),.12,7)),n.push(Qi(new be(3.2,6,5.5,2,3,3).translate(5.4,1,-.5),.12,8)),n.push(Qi(new be(7,2.5,6,3,2,3).translate(0,5.6,-.6),.14,9));let r=new Dt(Zr(n.map(u=>{for(let f of Object.keys(u.attributes))["position","normal","uv"].includes(f)||u.deleteAttribute(f);return u})),ei.golem);r.castShadow=!0,r.receiveShadow=!0,i.add(r);let a=new Ee({color:new yt(.5,1.4,4)}),o=new Ee({color:131592});this.eyes=[];for(let u of[-1,1]){let f=new Dt(new ri(1.25,14,10),o);f.scale.set(1.2,.7,.5),f.position.set(u*2.3,.9,4.15),i.add(f);let p=new Dt(new ri(.62,14,10),a.clone());p.scale.set(1.25,.65,.5),p.position.set(u*2.3,.85,4.5),i.add(p),this.eyes.push(p)}let l=new Dt(new be(4.2,.5,.6),o);l.position.set(0,-3.2,4.45),i.add(l),this.mouth=l;let c=new Dt(Qi(new be(15,9,7,4,3,3).translate(0,-1.8,-1.6),.08,12),ei.golem);this.rise.add(c),this.hands=[];for(let u of[-1,1]){let f=new Dt(Qi(new be(6,5,6,3,3,3),.12,20+u),ei.golem);f.position.set(u*9.5,2,-2),this.rise.add(f);let p=new ee;p.position.set(u*10.5,1.5,-1),this.rise.add(p);let x=new Dt(Qi(new be(3.4,9,3.4,2,4,2).translate(0,-4.5,0),.1,30+u),ei.golem);p.add(x);let m=new ee;m.position.set(0,-8.5,0),p.add(m),m.add(new Dt(Qi(new be(3.2,8,3.2,2,4,2).translate(0,-4,0),.1,40+u),ei.golem));let g=new ee;g.position.set(0,-8.5,0),m.add(g),g.add(new Dt(Qi(new be(4.6,1.8,4.2,3,2,3),.1,50+u),ei.golem));let v=[];for(let M=0;M<4;M++){let _=g,E=[];for(let T=0;T<3;T++){let y=new ee;y.position.set(T===0?-1.65+M*1.1:0,T===0?0:-1.25,T===0?1.7:0),_.add(y),y.add(new Dt(Qi(new be(.95,1.35,.95,1,2,1).translate(0,-.6,0),.12,60+M*3+T),ei.golem)),E.push(y),_=y}v.push(E)}this.hands.push({arm:p,fore:m,hand:g,fingers:v,side:u})}let h=new Ee({color:new yt(1.2,2.4,5)});this.crystals=[];let d=(u,f,p,x,m=1)=>{let g=new Dt(new Oi(.9*m,0),h.clone());return g.scale.set(1,1.6,1),g.position.set(f,p,x),u.add(g),this.crystals.push({mesh:g,hp:1,alive:!0}),g};d(i,0,4.6,3.4,1.2),d(this.hands[0].hand,0,1.2,0,1),d(this.hands[1].hand,0,1.2,0,1),this.state="dormant",this.t=0,this.riseK=0,this.slam=null}setCrystalsVisible(t){for(let e of this.crystals)e.mesh.visible=t&&e.alive}slamPoint(t,e=new D){return e.set(t*8,-8.5,12.9),this.rise.localToWorld(e)}update(t,e){this.t+=t;let i=this.t;ei.golem.userData.uTime.value=i;let n=this.state==="fight"||this.state==="rising",r=this.state==="dormant"?0:this.state==="dead"?.25:1;if(this.riseK=Be(this.riseK,r,this.state==="rising"?.6:.8,t),this.rise.position.y=-7+this.riseK*7,n&&e){let a=e.clone();this.root.worldToLocal(a),this.yaw=Be(this.yaw||0,ge(Math.atan2(a.x,a.z)+(this.aim||0),-1.1,1.1),this.slam?2.2:.8,t),this.rise.rotation.y=this.yaw}this.mouth.scale.y=this.state==="rising"?2.5+Math.sin(i*20)*.5:1,ei.golem.userData.uPulse.value=this.state==="dormant"?.18+.1*Math.sin(i*.8):this.state==="dead"?Math.max(0,ei.golem.userData.uPulse.value-t*.3):.6+.25*Math.sin(i*5);for(let a of this.eyes){let o=this.state==="dormant"?.08+.05*Math.sin(i):this.state==="dead"?Math.max(0,a.userData.k-t*.4):1;a.userData.k=o,a.material.color.setRGB(.8*o,2.2*o,6*o),a.scale.y=this.state==="dormant"?.12:.65}if(n&&e){let a=this.rise.worldToLocal(e.clone()),o=Math.atan2(a.x,a.z);this.head.rotation.y=Be(this.head.rotation.y,ge(o,-.6,.6),2,t),this.head.rotation.x=Be(this.head.rotation.x,.1+Math.sin(i*.7)*.03,2,t)}this.head.position.y=8+Math.sin(i*.9)*.2;for(let a of this.hands){let o=-.55,l=-.5,c=0,h=6;if(this.slam&&this.slam.side===a.side){let d=this.slam.t;c=-a.side*.4,d<1.2?(o=-2.5,l=-.3,h=3):d<1.45?(o=-.95,l=-.05,h=30):d<2.9&&(o=-.95,l=-.05,h=10)}else n&&(o+=Math.sin(i*.8+a.side)*.06);a.arm.rotation.x=Be(a.arm.rotation.x,o,h,t),a.fore.rotation.x=Be(a.fore.rotation.x,l,h,t),a.arm.rotation.z=Be(a.arm.rotation.z,a.side*.25+c,h,t),a.fingers.forEach((d,u)=>d.forEach(f=>{f.rotation.x=.35+Math.sin(i*1.3+u)*.1}))}for(let a of this.crystals)if(a.alive){a.mesh.rotation.y+=t*1.5;let o=1+Math.sin(i*4)*.2;a.mesh.material.color.setRGB(1.2*o,2.4*o,5*o)}}};function bn(s,t,e,i=8){let n=t-s.rotation.y;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;s.rotation.y+=n*(1-Math.exp(-i*e))}var fh=class{constructor(t){this.canvas=t,this.keys=new Set,this.actions=new Set,this.lookDX=0,this.lookDY=0,this.zoom=0,this.joy={x:0,y:0,active:!1,id:null,ox:0,oy:0},this.lookTouch=null,this.pinch=null,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.locked=!1,this.enabled=!0,this.sens=1,this.invertY=!1,this.drag=null,this.lastDevice=this.touchMode?"touch":"kbm",this.joyEl=document.getElementById("joy"),this.joyKnob=document.getElementById("joyKnob");let e={Space:"jump",KeyE:"interact",Enter:"interact",KeyF:"attack",KeyG:"spell",KeyR:"potion",KeyC:"dodge",KeyH:"photo",KeyV:"nova",KeyT:"view",KeyJ:"journal",KeyM:"map",KeyI:"inventory",Escape:"menu",KeyP:"menu",Tab:"journal"};addEventListener("keydown",r=>{r.target&&(r.target.tagName==="INPUT"||r.target.tagName==="SELECT")||(this.lastDevice="kbm",!r.repeat&&e[r.code]&&this.actions.add(e[r.code]),["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),this.keys.add(r.code))}),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>{this.keys.clear(),this.joyReset()}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("mousedown",r=>{if(!(this.touchMode&&r.sourceCapabilities&&r.sourceCapabilities.firesTouchEvents)&&(this.lastDevice="kbm",!!this.enabled)){if(this.locked){this.actions.add(r.button===2?"spell":"attack");return}this.drag={x:r.clientX,y:r.clientY,t:performance.now(),moved:0,button:r.button}}}),addEventListener("mousemove",r=>{if(this.locked){this.lookDX+=r.movementX,this.lookDY+=r.movementY;return}if(this.drag){let a=r.clientX-this.drag.x,o=r.clientY-this.drag.y;this.drag.moved+=Math.abs(a)+Math.abs(o),this.lookDX+=a*1.4,this.lookDY+=o*1.4,this.drag.x=r.clientX,this.drag.y=r.clientY}}),addEventListener("mouseup",r=>{this.drag&&(this.drag.moved<6&&performance.now()-this.drag.t<350&&this.enabled&&this.actions.add(r.button===2?"spell":"attack"),this.drag=null)}),t.addEventListener("wheel",r=>{this.zoom+=Math.sign(r.deltaY),r.preventDefault()},{passive:!1});let i={passive:!1};t.addEventListener("touchstart",r=>{this.touchMode=!0,this.lastDevice="touch";for(let a of r.changedTouches)a.clientX<innerWidth*.42&&!this.joy.active&&!this.photo?(this.joy={x:0,y:0,active:!0,id:a.identifier,ox:a.clientX,oy:a.clientY},this.joyEl&&(this.joyEl.style.left=a.clientX+"px",this.joyEl.style.top=a.clientY+"px",this.joyEl.classList.add("on"))):this.lookTouch?this.pinch||(this.pinch={id:a.identifier,d:Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y)}):this.lookTouch={id:a.identifier,x:a.clientX,y:a.clientY};r.preventDefault()},i),t.addEventListener("touchmove",r=>{for(let a of r.changedTouches)if(this.joy.active&&a.identifier===this.joy.id){let o=a.clientX-this.joy.ox,l=a.clientY-this.joy.oy,c=56,h=Math.hypot(o,l);h>c&&(this.joy.ox+=o*(1-c/h),this.joy.oy+=l*(1-c/h),o*=c/h,l*=c/h,this.joyEl&&(this.joyEl.style.left=this.joy.ox+"px",this.joyEl.style.top=this.joy.oy+"px")),this.joy.x=o/c,this.joy.y=l/c,this.joyKnob&&(this.joyKnob.style.transform=`translate(${o}px, ${l}px)`)}else if(this.lookTouch&&a.identifier===this.lookTouch.id){if(this.pinch){let o=[...r.touches].find(l=>l.identifier===this.pinch.id);if(o){let l=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY);this.zoom+=(this.pinch.d-l)*.03,this.pinch.d=l}}else this.lookDX+=(a.clientX-this.lookTouch.x)*2,this.lookDY+=(a.clientY-this.lookTouch.y)*2;this.lookTouch.x=a.clientX,this.lookTouch.y=a.clientY}else if(this.pinch&&a.identifier===this.pinch.id&&this.lookTouch){let o=Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y);this.zoom+=(this.pinch.d-o)*.03,this.pinch.d=o}r.preventDefault()},i);let n=r=>{for(let a of r.changedTouches)this.joy.active&&a.identifier===this.joy.id&&this.joyReset(),this.lookTouch&&a.identifier===this.lookTouch.id&&(this.lookTouch=null,this.pinch=null),this.pinch&&a.identifier===this.pinch.id&&(this.pinch=null)};t.addEventListener("touchend",n),t.addEventListener("touchcancel",n),document.querySelectorAll("[data-act]").forEach(r=>{let a=r.dataset.act;r.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),a==="run"){this.runToggle=!this.runToggle,r.classList.toggle("on",this.runToggle);return}this.actions.add(a),r.classList.add("press"),a==="attack"&&(this.holdAttack=!0)});let o=()=>{r.classList.remove("press"),a==="attack"&&(this.holdAttack=!1)};r.addEventListener("pointerup",o),r.addEventListener("pointerleave",o),r.addEventListener("pointercancel",o)})}joyReset(){this.joy.active=!1,this.joy.x=this.joy.y=0,this.joy.id=null,this.joyEl&&this.joyEl.classList.remove("on"),this.joyKnob&&(this.joyKnob.style.transform="translate(0px, 0px)")}requestLock(){if(!this.touchMode)try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}poll(){let t=this.keys,e=0,i=0;(t.has("KeyW")||t.has("ArrowUp"))&&(i-=1),(t.has("KeyS")||t.has("ArrowDown"))&&(i+=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(e-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(e+=1);let n=t.has("ShiftLeft")||t.has("ShiftRight")||this.runToggle;this.joy.active&&(e=this.joy.x,i=this.joy.y,Math.hypot(e,i)>.92&&(n=!0));let r=navigator.getGamepads?navigator.getGamepads():[];for(let l of r){if(!l||!l.connected)continue;let c=x=>Math.abs(x)<.18?0:x,h=c(l.axes[0]||0),d=c(l.axes[1]||0);(h||d)&&(e=h,i=d,this.lastDevice="pad"),this.lookDX+=c(l.axes[2]||0)*14,this.lookDY+=c(l.axes[3]||0)*10;let u=this._padPrev||[],f=x=>l.buttons[x]&&l.buttons[x].pressed,p=(x,m)=>{f(x)&&!u[x]&&this.actions.add(m)};p(0,"jump"),p(2,"attack"),p(3,"spell"),p(1,"interact"),p(5,"potion"),p(9,"menu"),p(8,"journal"),p(4,"nova"),p(6,"dodge"),p(11,"view"),(f(10)||f(7))&&(n=!0),this._padPrev=l.buttons.map(x=>x.pressed);break}let a=Math.hypot(e,i);a>1&&(e/=a,i/=a);let o={mx:e,my:i,run:n,look:{dx:this.lookDX*this.sens,dy:this.lookDY*this.sens*(this.invertY?-1:1)},zoom:this.zoom,actions:this.actions,holdAttack:this.holdAttack||this.drag===null&&!1};return this.lookDX=0,this.lookDY=0,this.zoom=0,o}clearActions(){this.actions=new Set}};var Ue={x:152,z:0,y:-140,R:19,H:12.5};function ph(s,t){let e=Math.hypot(s-Ue.x,t-Ue.z)/(Ue.R+1.5);return Ue.y+.5+Ue.H*Math.sqrt(Math.max(0,1-e*e))}function M0(s,t){Ue.z=De(me.e0-1.5);let{x:e,z:i,y:n,R:r}=Ue,a=new ee;a.visible=!1,s.add(a);let o=je(909),l=(B,A)=>B+(A-B)*o(),c=[],h=new nn(1,4);h.index&&(h=h.toNonIndexed());{let B=h.attributes.position;for(let A=0;A<B.count;A++){let O=B.getX(A),V=B.getY(A),H=B.getZ(A),q=.88+.24*Ji(O*2.6+3,H*2.6+V*2.1,7);B.setXYZ(A,e+O*(r+1.5)*q,n+.5+V*Ue.H*(.9+.2*q),i+H*(r+1.5)*q)}for(let A=0;A<B.count;A+=3){let O=B.getX(A+1),V=B.getY(A+1),H=B.getZ(A+1);B.setXYZ(A+1,B.getX(A+2),B.getY(A+2),B.getZ(A+2)),B.setXYZ(A+2,O,V,H)}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h.computeVertexNormals(),Gi(h,4)}let d=t.rockBare.clone();d.emissive=new yt(2901112),d.emissiveMap=t.rockBare.map,d.emissiveIntensity=1.6;let u=t.rock.clone();u.emissive=new yt(1455176),u.emissiveMap=t.rock.map,u.emissiveIntensity=1.3;let f=new Dt(h,d);f.receiveShadow=!0,a.add(f);let p=new oi(r+2.5,56);p.rotateX(-Math.PI/2),p.translate(e,n,i);{let B=p.attributes.position,A=p.attributes.uv;for(let O=0;O<B.count;O++)A.setXY(O,B.getX(O)/3.5,B.getZ(O)/3.5)}a.add(new Dt(p,u));let x=[],m=[];for(let B=0;B<16;B++){let A=l(0,Math.PI*2),O=l(r-6,r-1.5),V=e+Math.cos(A)*O,H=i+Math.sin(A)*O;if(Math.abs(Math.sin(A))<.35&&Math.cos(A)<0)continue;let q=l(1.6,4.2),X=l(.5,1.1);x.push(new Ai(X,q,7).translate(V,n+q/2-.1,H)),Le(V,H,X*.8,{cave:!0})}for(let B=0;B<34;B++){let A=l(0,Math.PI*2),O=l(2,r-2),V=e+Math.cos(A)*O,H=i+Math.sin(A)*O,q=l(1.2,3.6),X=ph(V,H)+.6;m.push(new Ai(l(.25,.6),q,6).rotateX(Math.PI).translate(V,X-q/2,H))}let g=hn([...x,...m]);Gi(g,2),a.add(new Dt(g,d));let v={x:e+2.5,z:i+6.5,r:5.6},M=new Ce({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; varying vec2 vP;
      void main(){
        float r = length(vP);
        float w = 0.5 + 0.5 * sin(r * 3.2 - uTime * 1.5);
        float n = sin(vP.x * 1.7 + uTime * 0.6) * sin(vP.y * 2.1 - uTime * 0.45);
        vec3 col = mix(vec3(0.0, 0.03, 0.16), vec3(0.04, 0.32, 1.25), 0.3 + 0.35 * w * smoothstep(${v.r.toFixed(1)}, 0.8, r) + 0.15 * n);
        col += vec3(0.25, 0.6, 1.5) * smoothstep(${(v.r-.6).toFixed(1)}, ${v.r.toFixed(1)}, r) * 0.7;
        gl_FragColor = vec4(col, 1.0);
      }`}),_=new Dt(new oi(v.r,48),M);_.rotation.x=-Math.PI/2,_.position.set(v.x,n+.04,v.z),a.add(_),c.push(Ve(v.x,n+1.5,v.z,3837183,5,12,.06,3));let E={blue:[],purple:[]},T=[];for(let B=0;B<7;B++){let A=B/7*Math.PI*2+.6,O=r-2.2,V=e+Math.cos(A)*O,H=i+Math.sin(A)*O;if(Math.cos(A)<-.85)continue;let q=B%2?"purple":"blue";for(let X=0;X<5;X++){let Y=l(.6,1.3),tt=l(1.4,3.2)*Y,Rt=new Oi(.45*Y,0).scale(1,tt/(.9*Y),1).rotateZ(l(-.5,.5)).rotateX(l(-.5,.5)).translate(V+l(-1,1),n+tt*.4,H+l(-1,1));E[q].push(Rt)}T.push({x:V,z:H,col:q}),Le(V,H,1.2,{cave:!0}),c.push(Ve(V-Math.cos(A)*1.5,n+2.2,H-Math.sin(A)*1.5,q==="blue"?4890879:10514687,5,11,.05,3))}{let B=h.attributes.position,A=new D(0,1,0),O=new Fi,V=new D,H=0;for(let q=0;q<400&&H<26;q++){let X=Math.floor(o()*B.count),Y=B.getX(X),tt=B.getY(X),Rt=B.getZ(X);if(tt<n+1.2||tt>n+11)continue;V.set(e-Y,(n+3-tt)*.6,i-Rt).normalize(),O.setFromUnitVectors(A,V);let zt=H%3===0?"purple":"blue";for(let et=0;et<3;et++){let xt=l(.5,1.1);E[zt].push(new Oi(.22*xt,0).scale(1,3.2,1).translate(0,.45*xt,0).rotateX(l(-.4,.4)).rotateZ(l(-.4,.4)).applyQuaternion(O).translate(Y+l(-.5,.5),tt+l(-.4,.4),Rt+l(-.5,.5)))}H++}}let y={blue:new Ee({color:new yt(.45,1.2,2.8)}),purple:new Ee({color:new yt(1.3,.6,2.8)})};for(let B of["blue","purple"])E[B].length&&a.add(new Dt(hn(E[B]),y[B]));let b=new D(e+r-5.5,n,i);{let B=new be(1.8,1.1,1.2).translate(b.x,n+.55,b.z),A=new be(2.1,.22,1.45).translate(b.x,n+1.2,b.z),O=new wi(2.4,2.6,.3,24).translate(b.x,n+.15,b.z),V=hn([B,A,O]);Gi(V,1.5),a.add(new Dt(V,t.hamlet)),Le(b.x,b.z,1.2,{cave:!0})}let N=new ee;{let B=new Dt(new be(.62,.08,.46),new Je({color:2759242,roughness:.6,emissive:1706560})),A=new Dt(new be(.56,.1,.4),new Ee({color:new yt(1.6,1.5,1.2)}));A.position.y=.06;let O=new Dt(new Ri(.12,.015,6,20),new Ee({color:new yt(.6,1.4,3)}));O.rotation.x=-Math.PI/2,O.position.y=.12,N.add(B,A,O),N.position.set(b.x,n+1.75,b.z),a.add(N)}c.push(Ve(b.x-1,n+2.5,b.z,12572927,6,10,.04,4));let L=new D(e-r+1.2,n,i);{let B=new Ri(2.6,.8,8,14,Math.PI).rotateY(Math.PI/2).translate(L.x-.4,n,L.z);Gi(B,1.5),a.add(new Dt(B,d));let A=new oi(2.2,20,0,Math.PI).rotateY(Math.PI/2).translate(L.x-.6,n,L.z);a.add(new Dt(A,new Ee({color:new yt(.06,.14,.4)})))}c.push(Ve(L.x+1.5,n+2,L.z,6987007,4,9,0,3));let U=[];for(let B=0;B<220;B++){let A=l(0,Math.PI*2),O=Math.sqrt(o())*(r-1),V=e+Math.cos(A)*O,H=i+Math.sin(A)*O,q=o()<.7?ph(V,H)-l(.2,1.2):n+l(.5,4),X=o()<.6?[.35,.85,1]:[.6,.45,1];U.push(V,q,H,...X)}let z=bo(U,{size:.11,amp:.25,far:70});a.add(z.points);for(let B of c)B.on=!1;return{group:a,lights:c,worms:z,lake:M,book:N,altar:b,exit:L,clusters:T,entry:new D(e-r+4.5,n,i),chestSpots:[[e+3,i-r+5],[e-2,i+r-4.5]]}}var mh={title:{bpm:58,root:50,scale:[0,2,3,5,7,9,10],prog:[0,5,3,4],pad:.5,lead:"bell",density:.35,bass:!0},calm:{bpm:78,root:53,scale:[0,2,4,6,7,9,11],prog:[0,4,5,3],pad:.4,lead:"pluck",density:.55,bass:!0},mystic:{bpm:62,root:52,scale:[0,2,3,5,7,8,10],prog:[0,5,2,6],pad:.55,lead:"bell",density:.3,bass:!0},sea:{bpm:60,root:57,scale:[0,2,3,5,7,9,10],prog:[0,3,6,4],pad:.5,lead:"bell",density:.28,bass:!0},dark:{bpm:54,root:48,scale:[0,1,3,5,7,8,10],prog:[0,1,0,5],pad:.55,lead:"bell",density:.2,bass:!0},grove:{bpm:86,root:55,scale:[0,2,4,7,9],prog:[0,3,1,4],pad:.35,lead:"pluck",density:.6,bass:!0},boss:{bpm:128,root:50,scale:[0,2,3,5,7,8,11],prog:[0,0,5,4],pad:.4,lead:"saw",density:.5,bass:!0,drums:!0},victory:{bpm:92,root:48,scale:[0,2,4,5,7,9,11],prog:[0,3,4,0],pad:.5,lead:"bell",density:.6,bass:!0}},To=s=>440*Math.pow(2,(s-69)/12),gh=class{constructor(){this.ctx=null,this.vol={master:.8,music:.55,sfx:.8},this.mood=null,this.nextMood="title",this.env={water:0,sea:0,fire:0,crickets:0,wind:.4}}init(){if(this.ctx){this.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.vol.master;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.music=t.createGain(),this.music.gain.value=this.vol.music,this.music.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.vol.sfx,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(3.2,2.4),this.verbIn=t.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(this.verb);let i=t.createGain();i.gain.value=.55,this.verb.connect(i),i.connect(this.master),this.delay=t.createDelay(1.5),this.delay.delayTime.value=.42;let n=t.createGain();n.gain.value=.32,this.delay.connect(n),n.connect(this.delay);let r=t.createGain();r.gain.value=.35,this.delay.connect(r),r.connect(this.music),r.connect(this.verbIn),this.noiseBuf=this.noise(2),this.startAmbience(),this.nextNote=t.currentTime+.1,this.step=0,this.bar=0,this.resume()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master,e,.1),this.music.gain.setTargetAtTime(this.vol.music,e,.1),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.1)}impulse(t,e){let i=this.ctx,n=Math.floor(i.sampleRate*t),r=i.createBuffer(2,n,i.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/n,e)}return r}noise(t){let e=this.ctx,i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return n}noiseSrc(t=!0){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=t,e}startAmbience(){let t=this.ctx,e=(n,r,a)=>{let o=t.createBiquadFilter();return o.type=n,o.frequency.value=r,o.Q.value=a,o},i=n=>{let r=this.noiseSrc(),a=t.createGain();a.gain.value=0;let o=r;for(let l of n)o.connect(l),o=l;return o.connect(a),a.connect(this.amb),r.start(),a};this.ambWind=i([e("bandpass",380,.6)]),this.ambWater=i([e("highpass",350,.5),e("lowpass",1800,.5)]),this.ambSea=i([e("lowpass",520,.7)]),this.ambFire=i([e("bandpass",1400,.8)]),this.cricketT=0,this.fireT=0}setEnv(t){Object.assign(this.env,t)}setMood(t){mh[t]&&(this.nextMood=t)}voice(t,e,i,n,r,a,o={}){let l=this.ctx,c=l.createGain();c.gain.value=0;let h=o.filter?(()=>{let x=l.createBiquadFilter();return x.type="lowpass",x.frequency.value=o.filter,x.Q.value=o.q||.7,c.connect(x),x})():c;h.connect(a),o.verb&&h.connect(this.verbIn),o.delay&&h.connect(this.delay);let d=[],u=o.detune?[-o.detune,o.detune]:[0];for(let x of u){let m=l.createOscillator();m.type=t,m.frequency.value=e,m.detune.value=x,m.connect(c),m.start(i),m.stop(i+n+(o.rel||.3)+.1),d.push(m)}let f=o.att??.005,p=o.rel??.3;if(o.pluck?(c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(r,i+f),c.gain.exponentialRampToValueAtTime(8e-4,i+n+p)):(c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(r,i+f),c.gain.setValueAtTime(r,i+Math.max(f,n)),c.gain.linearRampToValueAtTime(0,i+n+p)),o.glide)for(let x of d)x.frequency.exponentialRampToValueAtTime(o.glide,i+n);return d}scheduleMusic(){let t=this.ctx;if(this.nextMood!==this.mood){let n=t.currentTime;if(this.music.gain.cancelScheduledValues(n),this.music.gain.setTargetAtTime(0,n,.4),this._fadeT||(this._fadeT=n+1.4),n>=this._fadeT)this.mood=this.nextMood,this._fadeT=0,this.step=0,this.bar=0,this.nextNote=n+.05,this.music.gain.setTargetAtTime(this.vol.music,n,.8),this.seed=Math.floor(Math.random()*1e3);else return}let e=mh[this.mood];if(!e)return;let i=60/e.bpm/2;for(;this.nextNote<t.currentTime+.35;){let n=this.nextNote,r=this.step%16,a=e.prog[this.bar%e.prog.length],o=e.scale,l=o.length,c=u=>e.root+o[(u%l+l)%l]+12*Math.floor(u/l);if(r===0){let u=i*16;for(let f of[0,2,4])this.voice("sawtooth",To(c(a+f)-12+(f===4?12:0)),n,u*.9,.022*e.pad,this.music,{att:1.2,rel:1.5,detune:9,filter:900,verb:!0});e.bass&&this.voice("sine",To(c(a)-24),n,u*.8,.12,this.music,{att:.3,rel:.8})}e.bass&&e.drums&&r%4===0&&this.voice("sine",To(c(a)-24),n,i*1.5,.12,this.music,{pluck:!0,rel:.2});let h=Math.sin((this.seed+this.bar%2*7+r*13.37)*12.9898)*43758.5453,d=h-Math.floor(h);if(d<e.density&&(r%2===0||e.density>.5)){let u=a+[0,2,4,7,5,9,4,2][Math.floor(d*80)%8]+(this.bar%4===3?1:0),f=To(c(u)+12);e.lead==="bell"?(this.voice("sine",f,n,.05,.05,this.music,{pluck:!0,rel:1.6,verb:!0,delay:!0}),this.voice("sine",f*2.76,n,.02,.012,this.music,{pluck:!0,rel:.6,verb:!0})):e.lead==="pluck"?this.voice("triangle",f,n,.03,.06,this.music,{pluck:!0,rel:.7,verb:!0,filter:2600}):this.voice("sawtooth",f,n,i*.8,.03,this.music,{att:.01,rel:.15,filter:1800,q:4,verb:!0,detune:6})}e.drums&&(r%8===0&&this.kick(n),r%8===4&&this.snare(n),r%2===1&&this.hat(n)),this.nextNote+=i,this.step++,this.step%16===0&&this.bar++}}kick(t){let e=this.ctx,i=e.createOscillator(),n=e.createGain();i.frequency.setValueAtTime(140,t),i.frequency.exponentialRampToValueAtTime(40,t+.18),n.gain.setValueAtTime(.35,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),i.connect(n),n.connect(this.music),i.start(t),i.stop(t+.35)}snare(t){let e=this.ctx,i=this.noiseSrc(!1),n=e.createBiquadFilter(),r=e.createGain();n.type="bandpass",n.frequency.value=1800,r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.18),i.connect(n),n.connect(r),r.connect(this.music),r.connect(this.verbIn),i.start(t,Math.random()),i.stop(t+.2)}hat(t){let e=this.ctx,i=this.noiseSrc(!1),n=e.createBiquadFilter(),r=e.createGain();n.type="highpass",n.frequency.value=7e3,r.gain.setValueAtTime(.05,t),r.gain.exponentialRampToValueAtTime(.001,t+.05),i.connect(n),n.connect(r),r.connect(this.music),i.start(t,Math.random()),i.stop(t+.06)}lute(t=1){if(!this.ctx||this.ctx.state!=="running")return;let e=mh[this.mood]||mh.calm,i=e.scale,n=i.length,r=e.prog[this.bar%e.prog.length],o=To((c=>e.root+i[(c%n+n)%n]+12*Math.floor(c/n))(r+[0,2,4,7,4,2,9][Math.floor(Math.random()*7)])+12),l=this.ctx.currentTime+.01;this.voice("triangle",o,l,.02,.075*t,this.sfx,{pluck:!0,rel:.9,verb:!0,filter:3200}),this.voice("sine",o*2,l,.01,.02*t,this.sfx,{pluck:!0,rel:.45})}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx,i=e.currentTime,n=this.env;this.scheduleMusic();let r=(a,o)=>a.gain.setTargetAtTime(o,i,.5);if(r(this.ambWind,.05+n.wind*.08*(.7+.3*Math.sin(i*.3))),r(this.ambWater,n.water*.22),r(this.ambSea,n.sea*.28*(.55+.45*Math.sin(i*.55))),r(this.ambFire,n.fire*.05),this.cricketT-=t,n.crickets>.05&&this.cricketT<=0){this.cricketT=.35+Math.random()*.9;let a=4200+Math.random()*900;for(let o=0;o<3;o++)this.voice("sine",a,i+o*.05,.015,.012*n.crickets,this.amb,{pluck:!0,rel:.03})}this.fireT-=t,n.fire>.05&&this.fireT<=0&&(this.fireT=.05+Math.random()*.25,this.burst(i,.02,2500+Math.random()*3e3,.08*n.fire))}burst(t,e,i,n,r="bandpass"){let a=this.ctx,o=this.noiseSrc(!1),l=a.createBiquadFilter(),c=a.createGain();return l.type=r,l.frequency.value=i,l.Q.value=1.2,c.gain.setValueAtTime(n,t),c.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(c),c.connect(this.sfx),o.start(t,Math.random()*1.5),o.stop(t+e+.05),c}play(t,e={}){if(!this.ctx||this.ctx.state!=="running")return;let i=this.ctx,n=i.currentTime,r=e.vol??1,a=this.sfx,o=(l,c,h,d,u={})=>this.voice(l,c,n+(u.at||0),h,d*r,a,{pluck:!0,rel:u.rel??.2,glide:u.glide,verb:u.verb,filter:u.filter});switch(t){case"step":this.burst(n,.06,e.stone?1600:700,.05*r,e.stone?"bandpass":"lowpass");break;case"jump":this.burst(n,.12,900,.06*r);break;case"anvil":o("square",1320+Math.random()*80,.02,.05,{rel:.5,filter:4200,verb:!0}),o("sine",2640,.01,.03,{rel:.7}),this.burst(n,.05,3500,.08*r);break;case"fwLaunch":o("sine",500,.7,.025,{glide:1900,rel:.2}),this.burst(n,.6,3e3,.02*r);break;case"fwBoom":this.burst(n,.9,220,.32*r,"lowpass");for(let l=0;l<10;l++)this.burst(n+.15+Math.random()*.9,.03,3e3+Math.random()*3e3,.04*r);break;case"nova":o("sine",120,.4,.4,{glide:40,rel:.5}),this.burst(n,.7,900,.22*r,"lowpass"),[1318,1760,2637].forEach((l,c)=>o("sine",l,.05,.05,{at:.05+c*.06,rel:1.4,verb:!0}));break;case"drip":o("sine",1500+Math.random()*900,.01,.05,{glide:500,rel:.25,verb:!0});break;case"dash":this.burst(n,.28,2200,.09*r),o("sine",1500,.02,.035,{glide:400,rel:.25,verb:!0});break;case"land":this.burst(n,.1,400,.12*r,"lowpass");break;case"bolt":{let l=this.burst(n,.3,1200,.08*r);o("sine",900,.05,.06,{glide:2400,rel:.25,verb:!0}),o("triangle",1800,.03,.03,{at:.05,rel:.4,verb:!0});break}case"fire":this.burst(n,.5,600,.2*r,"lowpass"),o("sawtooth",220,.1,.06,{glide:70,rel:.4,filter:900}),o("sine",1400,.05,.04,{glide:3e3,rel:.5,verb:!0});break;case"hit":o("sine",220,.05,.18,{glide:60,rel:.15}),this.burst(n,.08,2e3,.1*r);break;case"crit":o("square",880,.05,.05,{glide:1760,rel:.2,filter:3e3,verb:!0});break;case"hurt":o("sawtooth",160,.12,.12,{glide:70,rel:.2,filter:700}),this.burst(n,.15,500,.15*r,"lowpass");break;case"die":for(let l=0;l<4;l++)o("triangle",520-l*90,.08,.06,{at:l*.08,rel:.3,verb:!0});this.burst(n,.6,300,.12*r,"lowpass");break;case"pickup":o("sine",1318,.05,.08,{rel:.4,verb:!0}),o("sine",1976,.05,.07,{at:.09,rel:.6,verb:!0});break;case"coin":o("square",1568,.03,.03,{rel:.1,filter:4e3}),o("square",2093,.05,.03,{at:.06,rel:.3,filter:4e3});break;case"quest":[523,659,784,1046].forEach((l,c)=>o("triangle",l,.1,.07,{at:c*.11,rel:.6,verb:!0}));break;case"levelup":[392,523,659,784,1046,1318].forEach((l,c)=>o("sine",l,.08,.07,{at:c*.07,rel:.8,verb:!0}));break;case"talk":o("square",500+Math.random()*400,.02,.012,{rel:.03,filter:2e3});break;case"ui":o("sine",880,.02,.04,{rel:.06});break;case"open":o("sawtooth",180,.3,.03,{glide:260,rel:.1,filter:800}),[784,988,1318].forEach((l,c)=>o("sine",l,.05,.05,{at:.3+c*.09,rel:.5,verb:!0}));break;case"potion":o("sine",300,.08,.1,{glide:600,rel:.1}),o("sine",400,.08,.08,{at:.12,glide:800,rel:.1}),o("sine",1500,.05,.04,{at:.25,glide:2500,rel:.6,verb:!0});break;case"cluck":o("square",700,.04,.04,{glide:1100,rel:.05,filter:2500}),o("square",650,.06,.035,{at:.09,glide:900,rel:.06,filter:2500});break;case"meow":o("sawtooth",600,.35,.05,{glide:900,rel:.25,filter:1600});break;case"thunder":this.burst(n,1.8,180,.5*r,"lowpass"),this.burst(n,.2,2500,.25*r);break;case"slam":o("sine",90,.3,.5,{glide:28,rel:.6}),this.burst(n,1,250,.45*r,"lowpass");break;case"roar":this.voice("sawtooth",70,n,2.2,.16*r,a,{att:.3,rel:1,filter:420,q:6,detune:25,glide:48}),this.burst(n,2.5,160,.3*r,"lowpass");break;case"crystal":[1760,2217,2637].forEach((l,c)=>o("sine",l,.05,.06,{at:c*.05,rel:1.2,verb:!0})),this.burst(n,.4,5e3,.12*r);break;case"bell":[523,1046,1567].forEach((l,c)=>o("sine",l,.1,.09/(c+1),{rel:3.5,verb:!0}));break;case"brew":for(let l=0;l<8;l++)o("sine",200+Math.random()*300,.04,.05,{at:l*.12,glide:500+Math.random()*400,rel:.1});break;case"shade":o("sawtooth",110,.6,.04,{glide:80,rel:.4,filter:500});break;default:break}}};var fd={lucien:"Lucien le Barde",berthe:"Berthe la Fermi\xE8re",gaspard:"Gaspard le Forgeron",margot:"Margot l\u2019Herboriste",zephyrin:"Z\xE9phyrin le Sorcier",ysolde:"Ysolde, Gardienne du Phare",aldric:"Sire Aldric",tobias:"Tobias le P\xEAcheur",sentinel:"La Sentinelle d\u2019Astrelune",villager:"Villageois"},Is={main1:{title:"L\u2019Appel du Bois-Lumi\xE8re",kind:"main",steps:["Parler \xE0 Z\xE9phyrin dans la Clairi\xE8re (au sud, apr\xE8s le pont)"]},main2:{title:"Potion de Clairvoyance",kind:"main",steps:["Cueillir les 3 champignons luminescents (bleu, rose, vert)","Trouver l\u2019\xC9caille de Lune pr\xE8s de la rivi\xE8re (demander \xE0 Tobias)","Rapporter les ingr\xE9dients \xE0 Z\xE9phyrin"]},main3:{title:"La Flamme du Phare",kind:"main",steps:["Rejoindre Ysolde \xE0 la Pointe-aux-Lunes (\xE0 l\u2019est)","R\xE9cup\xE9rer la Braise \xC9ternelle dans les Ruines de Vieille-Garde (sud-ouest)","Rallumer la lanterne au sommet du phare"]},main4:{title:"Le Colosse Foudrepierre",kind:"main",steps:["Retrouver Sire Aldric au Hameau-de-Pierre (nord-ouest)","Vaincre le Colosse Foudrepierre dans l\u2019ar\xE8ne"]},hens:{title:"Les Poules Fugueuses",kind:"side",steps:["Rattraper les 5 poules de Berthe dans le village","Retourner voir Berthe"]},cat:{title:"O\xF9 est Moustache ?",kind:"side",steps:["Retrouver le chat de Margot (pr\xE8s de la plage, \xE0 l\u2019est)","Ramener la nouvelle \xE0 Margot"]},shades:{title:"Les Ombres du Cimeti\xE8re",kind:"side",steps:["Dissiper 6 Ombres autour du Hameau-de-Pierre","Retourner voir Sire Aldric"]},shards:{title:"Les \xC9clats d\u2019\xC9toile",kind:"side",steps:["R\xE9unir les 10 \xC9clats d\u2019\xC9toile tomb\xE9s sur le royaume","Les pr\xE9senter \xE0 la Sentinelle d\u2019Astrelune"]}};function xh(s,t){let e=s.quests[t];if(!e||e.done)return null;let i=Is[t],n=i.steps[Math.min(e.step,i.steps.length-1)];return t==="main2"&&e.step===0&&(n+=` (${s.flags.mushrooms||0}/3)`),t==="hens"&&e.step===0&&(n+=` (${s.flags.hens||0}/5)`),t==="shades"&&e.step===0&&(n+=` (${Math.min(6,s.flags.shadeKills||0)}/6)`),t==="shards"&&e.step===0&&(n+=` (${s.shards}/10)`),n}function S0(s,t){let e=s.quests[t];if(!e||e.done)return null;switch(t){case"main1":return"zephyrin";case"main2":return e.step===0?"mushNext":e.step===1?s.flags.askedTobias?"scale":"tobias":"zephyrin";case"main3":return e.step===0?"ysolde":e.step===1?"altar":"lhTop";case"main4":return e.step===0?"aldric":"arena";case"hens":return e.step===0?"henNext":"berthe";case"cat":return e.step===0?"cat":"margot";case"shades":return e.step===0?"cemetery":"aldric";case"shards":return e.step===0?"shardNext":"sentinel";default:return null}}function E0(s,t,e){let i=t.quests,n=t.flags,r=o=>i[o]&&!i[o].done,a=o=>i[o]&&i[o].done;switch(s){case"lucien":return i.main1?a("main4")?[{t:"Le Colosse est tomb\xE9 ! J\u2019\xE9cris d\xE9j\xE0 la ballade : \xAB L\u2019Errant et la Flamme du Phare \xBB. Vous serez c\xE9l\xE8bre dans tout le royaume !"}]:r("main1")?[{t:"Z\xE9phyrin vous attend dans la Clairi\xE8re, au sud, apr\xE8s le pont. Suivez les champignons qui brillent !"}]:a("main3")?[{t:"Le phare brille de nouveau ! \xC9coutez\u2026 m\xEAme le vent chante plus juste ce soir."}]:[{t:ls(["On raconte qu\u2019un g\xE9ant de pierre dort sous les collines du nord-ouest. Rien qu\u2019une l\xE9gende\u2026 n\u2019est-ce pas ?","Gaspard vend d\u2019excellentes potions. Moi, je vends des chansons. Les miennes sont gratuites !","Avez-vous trouv\xE9 des \xC9clats d\u2019\xC9toile ? La Sentinelle de la Citadelle les collectionne, dit-on."])}]:[{t:"Ah ! Un voyageur ! Bienvenue \xE0 Brumeval, o\xF9 les lanternes ne s\u2019\xE9teignent jamais\u2026 enfin, presque jamais."},{t:"Vous avez vu le ciel ? Ce tourbillon d\u2019\xE9toiles grandit chaque nuit au-dessus de la Citadelle. Les anciens disent que c\u2019est mauvais signe."},{t:"Le vieux Z\xE9phyrin, le sorcier de la Clairi\xE8re, cherche quelqu\u2019un d\u2019assez brave pour l\u2019aider. Il vit au sud, apr\xE8s le pont de la Gorge des Lueurs.",choices:[{t:"J\u2019irai le voir.",act:"startMain1",then:[{t:"Formidable ! Suivez la grand-rue vers le sud, passez le pont, puis le chemin du Bois-Lumi\xE8re. Et m\xE9fiez-vous des feux follets !"}]},{t:"Joue-moi plut\xF4t un air.",then:[{t:"\u266A Sous la lune bris\xE9e, la lanterne veillait\u2026 \u266A Hum. Revenez quand vous voudrez, l\u2019aventure attendra un peu."}]}]}];case"berthe":return i.hens?r("hens")&&i.hens.step===0?[{t:`Vous en avez d\xE9j\xE0 attrap\xE9 ${n.hens||0} sur 5. Courage, elles ne sont pas bien malignes !`}]:r("hens")&&i.hens.step===1?[{t:"Toutes mes poulettes sont rentr\xE9es ! Tenez, des \u0153ufs frais\u2026 et quelques pi\xE8ces. Vous l\u2019avez bien m\xE9rit\xE9.",act:"finishHens"}]:[{t:ls(["Mes poules pondent des \u0153ufs bleus depuis que le ciel tourbillonne. C\u2019est normal, \xE7a ?","Prenez soin de vous, mon petit. La nuit est longue \xE0 Brumeval."])}]:[{t:"Oh, mis\xE8re de mis\xE8re ! Mes cinq poules se sont \xE9chapp\xE9es pendant l\u2019orage d\u2019\xE9toiles filantes !"},{t:"Elles se sont \xE9parpill\xE9es dans tout le village. Pourriez-vous me les ramener ? Approchez-vous doucement et attrapez-les !",choices:[{t:"Je m\u2019en occupe.",act:"startHens",then:[{t:"Que les \xE9toiles vous b\xE9nissent ! Il y en a une qui adore la place du march\xE9\u2026"}]},{t:"Plus tard, peut-\xEAtre."}]}];case"gaspard":return[{t:ls(["Bienvenue \xE0 la forge ! Le feu ne dort jamais, et moi non plus.","Besoin d\u2019\xE9quipement ? J\u2019ai ce qu\u2019il faut.","Ce b\xE2ton que vous portez\u2026 il a vu des choses. Je peux le renforcer."])},{t:"Que puis-je pour vous ?",choices:[{t:"Voir la boutique",act:"shop"},{t:"Rien, merci."}]}];case"margot":return i.cat?r("cat")&&i.cat.step===0?[{t:"Moustache\u2026 Il aime tant la plage, pr\xE8s de la Pointe-aux-Lunes. Ramenez-le-moi, je vous en prie."}]:r("cat")&&i.cat.step===1?[{t:"Il est rentr\xE9 tout seul en ronronnant ! Vous \xEAtes un ange. Prenez cet \xC9lixir de Vitalit\xE9, je l\u2019ai pr\xE9par\xE9 moi-m\xEAme.",act:"finishCat"}]:[{t:ls(["Les champignons du Bois-Lumi\xE8re soignent bien des maux\u2026 et en causent d\u2019autres.","Moustache dort sur mes genoux. Merci encore."])}]:[{t:"Bonsoir\u2026 pardonnez mes yeux rougis. Mon chat, Moustache, n\u2019est pas rentr\xE9 depuis trois nuits."},{t:"Il adore regarder la mer. Peut-\xEAtre est-il all\xE9 vers la plage, pr\xE8s du phare, \xE0 l\u2019est ?",choices:[{t:"Je vais le chercher.",act:"startCat",then:[{t:"Merci, merci ! Il est gris, avec de grands yeux verts. Il r\xE9pond aux friandises\u2026 et \xE0 rien d\u2019autre."}]},{t:"D\xE9sol\xE9, je suis press\xE9."}]}];case"zephyrin":return!i.main1||r("main1")?[{t:"Hm ? Ah ! Enfin ! Approchez, approchez\u2026 et ne marchez pas sur les champignons, ils sont susceptibles."},{t:"Je suis Z\xE9phyrin. Je go\xFBtais ma soupe\u2026 euh, ma potion. \xC9coutez : le vortex dans le ciel s\u2019agrandit, et sous les collines, quelque chose s\u2019\xE9veille."},{t:"Pour voir ce qui se trame, il me faut une Potion de Clairvoyance. Rapportez-moi trois champignons luminescents \u2014 un bleu, un rose et un vert \u2014 ainsi qu\u2019une \xC9caille de Lune."},{t:"Les champignons poussent dans le Bois-Lumi\xE8re. Pour l\u2019\xE9caille, demandez \xE0 Tobias, le p\xEAcheur qui campe sous le pont.",act:"startMain2"}]:r("main2")&&i.main2.step<2?[{t:`Trois champignons (${n.mushrooms||0}/3) et une \xC9caille de Lune (${n.scale?"trouv\xE9e":"pas encore"}). Ma soupe\u2026 euh, ma potion refroidit !`}]:r("main2")&&i.main2.step===2?[{t:"Merveilleux ! Tout y est ! Voyons\u2026 une pinc\xE9e de bleu, un soup\xE7on de rose, le vert pour le go\xFBt\u2026 et l\u2019\xE9caille !",act:"brew"},{t:"\u2026Je vois ! Je vois ! Le Colosse Foudrepierre s\u2019\xE9veille ! Jadis, la Flamme du Phare des Lunes le gardait endormi\u2026 mais elle s\u2019est \xE9teinte."},{t:"Prenez ce savoir en \xE9change de votre aide : je vous apprends le Feu Astral ! Utilisez-le avec le bouton de sort."},{t:"Allez trouver Ysolde, la gardienne du phare, \xE0 la Pointe-aux-Lunes, tout \xE0 l\u2019est. Il faut rallumer la flamme !",act:"finishMain2"}]:r("main3")?[{t:"La Braise \xC9ternelle repose sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest. Les Ombres la gardent jalousement. Soyez prudent !"}]:r("main4")?[{t:"Le Colosse\u2026 Visez les cristaux qui brillent sur son front et ses mains. C\u2019est l\xE0 que bat son c\u0153ur de foudre."}]:a("main4")?[{t:"Le ciel s\u2019apaise enfin. Vous savez, il me reste de la soupe\u2026 euh, de la potion. Non ? Tant pis."}]:[{t:"Hm hm. Les \xE9toiles murmurent votre nom, jeune Errant."}];case"tobias":return r("main2")&&!n.scale?[{t:"Une \xC9caille de Lune ? H\xE9 h\xE9, \xE7a faisait longtemps qu\u2019on m\u2019avait pas demand\xE9 \xE7a."},{t:"Les poissons-lune en perdent parfois une dans les hauts-fonds, juste \xE0 l\u2019est du pont, c\xF4t\xE9 village. \xC7a brille comme un bout de ciel dans l\u2019eau.",act:"askTobias"}]:[{t:ls(["La rivi\xE8re brille plus fort chaque nuit. Les poissons n\u2019aiment pas \xE7a\u2026 et moi non plus.","Chut\u2026 \xE7a mord ! Ah non. C\u2019\xE9tait une \xE9toile.","Vous avez vu la cascade, tout \xE0 l\u2019ouest ? On dit qu\u2019une grotte se cache \xE0 l\u2019autre bout de la gorge."])}];case"ysolde":return r("main3")&&i.main3.step===0?[{t:"Un visiteur ? Ici ? Le vieux Z\xE9phyrin vous envoie, n\u2019est-ce pas ?"},{t:"Depuis que la Flamme s\u2019est \xE9teinte, la mer est noire et le ciel devient fou. Seule une Braise \xC9ternelle peut la rallumer."},{t:"Il en reste une, sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest du royaume. Rapportez-la et montez au sommet du phare.",act:"main3Step1"}]:r("main3")&&i.main3.step===1?[{t:"Les Ruines de Vieille-Garde sont au sud-ouest, au-del\xE0 du Bois-Lumi\xE8re. Prenez le chemin des ruines depuis la for\xEAt."}]:r("main3")&&i.main3.step===2?[{t:"Vous l\u2019avez ! Vite, montez au sommet du phare \u2014 l\u2019escalier est \xE0 l\u2019int\xE9rieur \u2014 et d\xE9posez la braise dans la lanterne."}]:a("main3")?[{t:"Regardez la mer\u2026 elle brille de nouveau. Merci, Errant. Le Colosse est affaibli, mais il faudra l\u2019affronter. Sire Aldric vous attend au Hameau-de-Pierre."}]:[{t:"Le vent du large porte des voix, la nuit. Ne les \xE9coutez pas."}];case"aldric":{let o=[];return r("main4")&&i.main4.step===0?[{t:"Halte ! Ah\u2026 vous \xEAtes l\u2019Errant dont parle tout le royaume. Moi, je suis Aldric, dernier chevalier de la Garde d\u2019Astrelune."},{t:"Regardez cette colline. Ce visage de pierre\u2026 c\u2019est le Colosse Foudrepierre. La lumi\xE8re du phare l\u2019a affaibli : ses cristaux sont expos\xE9s."},{t:"Entrez dans l\u2019ar\xE8ne au pied de la colline quand vous serez pr\xEAt. Visez ses cristaux, esquivez ses mains et ses \xE9clairs. Que la Lune vous garde !",act:"main4Step1"}]:r("main4")?[{t:"L\u2019ar\xE8ne est juste au sud de la colline. Buvez une potion si besoin\u2026 le Colosse ne fait pas de quartier."}]:i.shades?r("shades")&&i.shades.step===1?[{t:"Six Ombres dissip\xE9es ! Prenez cette amulette, vous l\u2019avez gagn\xE9e.",act:"finishShades"}]:(r("shades")&&o.push({t:`Encore un peu de courage : ${Math.min(6,n.shadeKills||0)}/6 Ombres dissip\xE9es. Elles hantent le cimeti\xE8re, \xE0 l\u2019est du hameau.`}),a("main4")&&o.push({t:"Je n\u2019aurais jamais cru voir ce jour. Le Colosse dort pour de bon. Vous avez l\u2019\xE9toffe d\u2019un chevalier, Errant."}),o.length||o.push({t:"Le hameau tient bon, gr\xE2ce \xE0 vous."}),o):[{t:"Les Ombres r\xF4dent autour du cimeti\xE8re, toutes les nuits. Mes vieux os ne suffisent plus \xE0 les chasser."},{t:"Si vous en dissipez six, je vous donnerai l\u2019Amulette d\u2019Astrelune. Elle renforcera vos sorts.",choices:[{t:"March\xE9 conclu.",act:"startShades"},{t:"Une autre fois."}]}]}case"sentinel":return i.shards?r("shards")&&t.shards>=10?[{t:"Dix \xE9clats. La lumi\xE8re est compl\xE8te. La porte\u2026 s\u2019ouvre.",act:"finishShards"}]:r("shards")?[{t:`Vous portez ${t.shards} \xE9clat${t.shards>1?"s":""} sur 10. Cherchez encore. Les \xE9toiles ne mentent pas.`}]:[{t:"La Citadelle vous est ouverte, Porteur d\u2019\xC9toiles."}]:[{t:"HALTE. Nul ne franchit la porte d\u2019Astrelune sans la lumi\xE8re des \xE9toiles."},{t:"Dix \xC9clats d\u2019\xC9toile sont tomb\xE9s sur le royaume. Rapportez-les-moi, et la Citadelle s\u2019ouvrira \xE0 vous.",act:"startShards"}];case"villager":return[{t:ls(["Belle nuit, n\u2019est-ce pas ? Toutes les nuits sont belles, ici. Il n\u2019y a que \xE7a, des nuits.","Vous avez go\xFBt\xE9 la soupe de l\u2019auberge du Corbeau Bleu ? Moi non plus. On dit qu\u2019elle chante.","Ne vous approchez pas de la Citadelle sans raison. La Sentinelle ne plaisante pas.","Mes chandelles s\u2019\xE9teignent toutes seules quand le vortex tourne trop vite.","Bonne route, voyageur !"])}];default:return[{t:"\u2026"}]}}function ls(s){return s[Math.floor(Math.random()*s.length)]}var vh=[{id:"potion",name:"Potion de soin",desc:"Rend 60 points de vie.",price:20},{id:"ether",name:"\xC9ther bleu",desc:"Rend 60 points de magie.",price:15},{id:"staff",name:"Renforcer le b\xE2ton",desc:"+25 % de d\xE9g\xE2ts magiques (3 niveaux).",price:60,max:3},{id:"charm",name:"Talisman de fer",desc:"+25 points de vie maximum (2 niveaux).",price:50,max:2}],b0={lucien:["\u266A Sous la lune bris\xE9e\u2026 \u266A","Une chanson, l\u2019ami ?","Les \xE9toiles dansent, ce soir !","\u266A Tra-la-lune, tra-la-lanterne\u2026 \u266A"],berthe:["Petits petits petits\u2026","Ah, mes poulettes !","Bonsoir, mon petit !","Encore une plume dans ma soupe\u2026"],gaspard:["Le fer chante quand il est chaud !","Besoin d\u2019un coup de marteau ?","Hmpf. Belle \xE9tincelle, celle-l\xE0."],margot:["Sauge, ortie\u2026 ou mandragore ?","Les herbes parlent, si on les \xE9coute.","Bonsoir, jeune Errant."],zephyrin:["Ne marchez pas sur les champignons !","Hm\u2026 o\xF9 ai-je mis ma bave de crapaud ?","Les \xE9toiles murmurent\u2026"],ysolde:["La mer est si noire, ce soir\u2026","Le vent du large porte des voix."],aldric:["Halte\u2026 ah, c\u2019est vous.","Ces Ombres ne passeront pas.","Mes vieux os grincent\u2026"],tobias:["Chut\u2026 \xE7a mord !","*b\xE2ille*","La rivi\xE8re brille dr\xF4lement\u2026"],sentinel:["\u2026","Nul ne passe sans la lumi\xE8re des \xE9toiles."],villager:["Belle nuit !","Bonsoir, voyageur !","Vous avez vu le ciel ?","Brrr, il fait frais.","Encore ces lucioles\u2026","On dit qu\u2019un g\xE9ant dort sous la colline\u2026"]},S_=["*slurp*\u2026 Mmh ! Pas assez sal\xE9.","*slurp*\u2026 Un soup\xE7on de bave de crapaud\u2026","*slurp*\u2026 Parfait ! Euh\u2026 presque."];function T0(s,t){let e=t.quests;if(t.boss==="dead"){if(s==="villager")return ls(["Le Colosse dort ! Vive l\u2019Errant !","Le ciel s\u2019est calm\xE9, gr\xE2ce \xE0 vous !","Belle nuit\u2026 enfin tranquille !"]);if(s==="lucien")return"\u266A La ballade de l\u2019Errant\u2026 \u266A"}return s==="ysolde"&&e.main3&&!e.main3.done&&e.main3.step===2?"Vite, au sommet du phare !":s==="berthe"&&e.hens&&!e.hens.done?"Mes poules ! Vous les avez vues ?":ls(b0[s]||b0.villager)}var w0=()=>ls(S_);var _i=s=>document.getElementById(s),Hn=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),er=(s,t="")=>`<svg class="i" style="${t}"><use href="#i-${s}"/></svg>`,yh=class{constructor(){this.el={};for(let t of["loading","ldTxt","ldBar","title","bNew","bCont","bOptT","bFullT","tHint","hud","hpBar","hpTxt","mpBar","mpTxt","xpBar","lvl","gold","shardN","mini","region","tracker","toasts","banner","boss","bossBar","prompt","touch","dmg","dlg","panel","tabs","pbody","death","deathTxt","bRevive","ending","bEnd","fade","bMenu","bJour","bMap","tbInt","tbSpell","tbNova","potCnt","vign"])this.el[t]=_i(t);this.mctx=this.el.mini.getContext("2d"),this.dlgState=null,this.dns=[],this.bannerT=0,this.panelOpen=null,this.el.dlg.addEventListener("pointerdown",t=>{t.target.tagName!=="BUTTON"&&(t.preventDefault(),this.advance())})}loading(t,e){this.el.ldBar.style.width=Math.round(t*100)+"%",e&&(this.el.ldTxt.textContent=e)}hideLoading(){this.el.loading.classList.add("hide")}showTitle(t,e){this.el.title.classList.remove("hide"),this.el.bCont.classList.toggle("hide",!t),this.el.bNew.textContent=t?"Nouvelle partie":"Commencer l\u2019aventure",this.el.tHint.innerHTML=e?"Pouce gauche : marcher (\xE0 fond pour courir) \xB7 glisser \xE0 droite : regarder \xB7 pincer pour zoomer (\xE0 fond : vue subjective) \xB7 boutons : sorts, esquive, saut, interaction":"ZQSD / WASD : marcher \xB7 souris : regarder \xB7 clic : Trait d\u2019Astre \xB7 clic droit : Feu Astral \xB7 C : esquive \xB7 T : vue subjective \xB7 E : parler \xB7 Espace : sauter \xB7 Maj : courir"}hideTitle(){this.el.title.classList.add("hide")}hud(t,e){this.el.hud.classList.toggle("hide",!t),this.el.touch.classList.toggle("hide",!e)}stats(t){let e=this.el;e.hpBar.style.width=Math.max(0,t.hp/t.maxHp*100)+"%",e.hpTxt.textContent=`${Math.ceil(t.hp)} / ${t.maxHp}`,e.mpBar.style.width=Math.max(0,t.mp/t.maxMp*100)+"%",e.mpTxt.textContent=`${Math.floor(t.mp)} / ${t.maxMp}`,e.xpBar.style.width=Math.min(100,t.xp/(t.lvl*60)*100)+"%",e.lvl.textContent=t.lvl,e.gold.textContent=t.gold,e.shardN.textContent=t.shards,e.potCnt.textContent=t.potions,e.tbSpell.style.opacity=t.spells.astral?1:.35,e.tbNova.classList.toggle("hide",!t.spells.nova);let i=t.hp/t.maxHp;e.vign.style.boxShadow=i<.3?`inset 0 0 ${80+(.3-i)*300}px rgba(160,0,20,${.35+(.3-i)})`:"none"}region(t){this.el.region.textContent=t}banner(t,e=""){let i=this.el.banner;i.querySelector("h2").textContent=t,i.querySelector("p").textContent=e,i.classList.add("on"),this.bannerT=3.2}toast(t,e=4){let i=document.createElement("div");for(i.className="toast",i.innerHTML=t,this.el.toasts.appendChild(i);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove();setTimeout(()=>i.classList.add("out"),e*1e3),setTimeout(()=>i.remove(),e*1e3+500)}prompt(t,e="E"){let i=this.el.prompt;if(!t){i.classList.add("hide"),this.el.tbInt.classList.remove("ready"),this._prompt="";return}this._prompt!==t&&(i.innerHTML=`<kbd>${Hn(e)}</kbd>${Hn(t)}`,this._prompt=t),i.classList.remove("hide"),this.el.tbInt.classList.add("ready")}tracker(t,e,i,n){let r=this.el.tracker;if(!t){r.classList.add("hide");return}r.classList.remove("hide");let a=t+e;this._trk!==a&&(r.innerHTML=`<h3>${er("star")}${Hn(t)}</h3><div>${Hn(e)}</div><div class="dir"><svg class="i" id="trkArrow"><use href="#i-arrow"/></svg><span id="trkDist"></span></div>`,this._trk=a);let o=_i("trkArrow"),l=_i("trkDist");i==null?(o.style.visibility="hidden",l.textContent=""):(o.style.visibility="visible",o.style.transform=`rotate(${i}rad)`,l.textContent=n<8?"Tout pr\xE8s":`${Math.round(n)} m`)}boss(t,e=1){this.el.boss.classList.toggle("hide",!t),this.el.bossBar.style.width=Math.max(0,e*100)+"%"}dmg(t,e,i,n=""){let r=document.createElement("div");r.className="dn "+n,r.textContent=i,r.style.left=t+"px",r.style.top=e+"px",this.el.dmg.appendChild(r),this.dns.push({d:r,t:0,x:t,y:e,vx:(Math.random()-.5)*30}),this.dns.length>24&&(this.dns[0].d.remove(),this.dns.shift())}update(t){this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.el.banner.classList.remove("on"));for(let i=this.dns.length-1;i>=0;i--){let n=this.dns[i];n.t+=t,n.y-=t*60,n.x+=n.vx*t,n.d.style.left=n.x+"px",n.d.style.top=n.y+"px",n.d.style.opacity=Math.max(0,1-n.t/1.1),n.t>1.1&&(n.d.remove(),this.dns.splice(i,1))}let e=this.dlgState;e&&e.typing&&(e.shown=Math.min(e.full.length,e.shown+t*48),e.txtEl.textContent=e.full.slice(0,Math.floor(e.shown)),e.blip-=t,e.blip<=0&&(e.blip=.07,e.onBlip&&e.onBlip()),e.shown>=e.full.length&&this.finishTyping())}dialog(t,e,{onAct:i,onBlip:n,onEnd:r}={}){let a=this.el.dlg;a.classList.remove("hide"),document.body.classList.add("talking"),a.querySelector(".who").textContent=t,this.dlgState={queue:[...e],txtEl:a.querySelector(".txt"),chEl:a.querySelector(".ch"),nx:a.querySelector(".nx"),onAct:i,onBlip:n,onEnd:r,typing:!1,full:"",shown:0,blip:0,line:null},this.nextLine()}get inDialog(){return!!this.dlgState}nextLine(){let t=this.dlgState;if(!t)return;let e=t.queue.shift();if(!e){this.closeDialog();return}t.line=e,t.full=e.t,t.shown=0,t.typing=!0,t.chEl.innerHTML="",t.nx.style.visibility="hidden",e.act&&t.onAct&&t.onAct(e.act)}finishTyping(){let t=this.dlgState;if(!t)return;t.typing=!1,t.txtEl.textContent=t.full;let e=t.line;e.choices?(t.chEl.innerHTML="",e.choices.forEach((i,n)=>{let r=document.createElement("button");r.textContent=i.t,r.addEventListener("click",a=>{a.stopPropagation(),this.choose(n)}),t.chEl.appendChild(r)}),t.nx.style.visibility="hidden"):t.nx.style.visibility="visible"}choose(t){let e=this.dlgState;if(!e||!e.line||!e.line.choices)return;let i=e.line.choices[t];e.line={t:""},i.act&&e.onAct&&e.onAct(i.act),i.then&&e.queue.unshift(...i.then),this.nextLine()}advance(){let t=this.dlgState;if(t){if(t.typing){t.shown=t.full.length,this.finishTyping();return}t.line&&t.line.choices||this.nextLine()}}choiceKey(t){let e=this.dlgState;e&&!e.typing&&e.line&&e.line.choices&&e.line.choices[t]&&this.choose(t)}closeDialog(){let t=this.dlgState;this.el.dlg.classList.add("hide"),document.body.classList.remove("talking"),this.dlgState=null,t&&t.onEnd&&t.onEnd()}openPanel(t,e){this.panelOpen=t,this.G=e,this.el.panel.classList.remove("hide");let i=t==="shop"?[["shop","Boutique de Gaspard","coin"]]:[["journal","Journal","book"],["inventory","Sac","bag"],["map","Carte","map"],["options","Options","gear"]];this.el.tabs.innerHTML=i.map(([n,r,a])=>`<button data-tab="${n}" class="${n===t?"on":""}">${er(a)}${r}</button>`).join("")+`<button class="x" data-tab="close" aria-label="Fermer">${er("x")}</button>`,this.el.tabs.querySelectorAll("button").forEach(n=>n.addEventListener("click",()=>{e.audio.play("ui"),n.dataset.tab==="close"?e.closePanel():this.openPanel(n.dataset.tab,e)})),this.renderPanel()}closePanel(){this.el.panel.classList.add("hide"),this.panelOpen=null}renderPanel(){let t=this.G,e=t.S,i=this.el.pbody,n=this.panelOpen;if(n==="journal"){let r=Object.keys(e.quests),a=r.filter(c=>!e.quests[c].done),o=r.filter(c=>e.quests[c].done),l=c=>{let h=Is[c],d=e.quests[c];return`<div class="q ${d.done?"done":""}"><b>${Hn(h.title)}</b><span class="tag ${h.kind==="side"?"side":""}">${h.kind==="main"?"Principale":"Secondaire"}</span><p>${d.done?"Accomplie.":Hn(xh(e,c))}</p></div>`};i.innerHTML=`<h3>Qu\xEAtes en cours</h3>${a.length?a.map(l).join(""):"<p>Aucune qu\xEAte en cours. Parlez aux habitants de Brumeval.</p>"}${o.length?`<h3>Qu\xEAtes accomplies</h3>${o.map(l).join("")}`:""}`}else if(n==="inventory"){let r=[],a=(l,c,h,d,u)=>r.push(`<div class="it"><div class="ico" style="color:${c}">${er(l)}</div><div><b>${Hn(h)}</b><small>${Hn(d)}</small></div>${u||""}</div>`);a("flask","#ff8fa0",`Potions de soin \xD7 ${e.potions}`,"Rend 60 points de vie.",e.potions?'<button class="btn small act" data-use="potion">Boire</button>':""),a("drop","#7aa8ff",`\xC9thers bleus \xD7 ${e.ethers}`,"Rend 60 points de magie.",e.ethers?'<button class="btn small act" data-use="ether">Boire</button>':""),a("bolt","#bfe3ff",`B\xE2ton de l\u2019Errant +${e.staffLvl}`,`Trait d\u2019Astre : ${Math.round(t.boltDamage())} d\xE9g\xE2ts.`),e.spells.astral&&a("flame","#ffb36a","Feu Astral",`Explosion de ${Math.round(t.fireDamage())} d\xE9g\xE2ts. Co\xFBte 18 magie.`),e.spells.nova&&a("star","#cfe6ff","Nova Lunaire",`Onde de ${Math.round(t.novaDamage())} d\xE9g\xE2ts autour de vous, qui repousse les ennemis. Co\xFBte 30 magie.`),e.charmLvl&&a("heart","#ff8fa0",`Talisman de fer +${e.charmLvl}`,"Vie maximum augment\xE9e."),e.amulet&&a("amulet","#9fd2ff","Amulette d\u2019Astrelune","Sorts renforc\xE9s de 20 %."),e.elixir&&a("flask","#9dffb0","\xC9lixir de Vitalit\xE9","Vie maximum +20 (d\xE9j\xE0 bu)."),e.crown&&a("crown","#f6c770","Couronne d\u2019Astrelune","Vie +40, sorts +25 %.");let o=e.flags;if(e.quests.main2&&!e.quests.main2.done){for(let[l,c,h]of[["mushBlue","Champignon bleu","#5a9bff"],["mushPink","Champignon rose","#ff6ac0"],["mushGreen","Champignon vert","#4dff9a"]])e.picked[l]&&a("mush",h,c,"Ingr\xE9dient pour Z\xE9phyrin.");o.scale&&a("scale","#cfe6ff","\xC9caille de Lune","Elle brille comme un bout de ciel.")}o.ember&&!(e.quests.main3&&e.quests.main3.done)&&a("ember","#ff9a4a","Braise \xC9ternelle","Chaude, mais elle ne br\xFBle pas."),a("star","#bfe3ff",`\xC9clats d\u2019\xC9toile \xD7 ${e.shards}`,"La Sentinelle d\u2019Astrelune les recherche."),a("coin","#f6c770",`${e.gold} pi\xE8ces d\u2019or`,"D\xE9pensez-les \xE0 la forge de Gaspard."),i.innerHTML=`<div class="grid">${r.join("")}</div>`,i.querySelectorAll("[data-use]").forEach(l=>l.addEventListener("click",()=>{t.useItem(l.dataset.use),this.renderPanel()}))}else if(n==="map")i.innerHTML='<canvas id="bigmap" width="720" height="720"></canvas><p style="text-align:center;color:var(--mute);margin:10px 0 0">Losange dor\xE9 : objectif en cours \xB7 fl\xE8che : vous</p>',this.drawBigMap(_i("bigmap"),t);else if(n==="options"){let r=t.settings;i.innerHTML=`
        <div class="opt"><label for="oQ">Qualit\xE9 graphique</label><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="oQ"><option value="0">Basse</option><option value="1">Moyenne</option><option value="2">Haute</option></select><button class="btn small" id="oQa">Appliquer</button></div></div>
        <div class="opt"><label for="oS">Sensibilit\xE9 de la cam\xE9ra</label><input type="range" id="oS" min="0.3" max="2.2" step="0.05"></div>
        <div class="opt"><label for="oI">Inverser l\u2019axe vertical</label><select id="oI"><option value="0">Non</option><option value="1">Oui</option></select></div>
        <div class="opt"><label for="oV">Volume g\xE9n\xE9ral</label><input type="range" id="oV" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oM">Musique</label><input type="range" id="oM" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oX">Effets sonores</label><input type="range" id="oX" min="0" max="1" step="0.05"></div>
        <div class="opt"><label>\xC9cran</label><button class="btn small" id="oF">${er("full")}Plein \xE9cran</button></div>
        <h3 style="margin-top:16px">Commandes</h3>
        <div class="keys">
          <kbd>ZQSD / WASD</kbd><span>Se d\xE9placer (fl\xE8ches aussi)</span><kbd>Souris</kbd><span>Regarder (cliquez dans le jeu pour capturer la souris, glissez sinon)</span>
          <kbd>Clic gauche / F</kbd><span>Trait d\u2019Astre (vise l\u2019ennemi le plus proche)</span><kbd>Clic droit / G</kbd><span>Feu Astral (une fois appris)</span>
          <kbd>C</kbd><span>Pas d\u2019ombre : un bond magique qui esquive les coups</span><kbd>E</kbd><span>Parler, ramasser, ouvrir</span><kbd>Espace</kbd><span>Sauter</span><kbd>Maj</kbd><span>Courir</span><kbd>R</kbd><span>Boire une potion</span>
          <kbd>J / M / I</kbd><span>Journal, carte, sac</span><kbd>T</kbd><span>Vue \xE0 la premi\xE8re personne / \xE0 la troisi\xE8me personne</span><kbd>H</kbd><span>Mode photo (interface masqu\xE9e)</span><kbd>V</kbd><span>Nova Lunaire (une fois apprise)</span><kbd>\xC9chap</kbd><span>Menu</span><kbd>Manette</kbd><span>Sticks, A saut, X sort, Y feu, B parler, LT esquive, LB nova, stick droit enfonc\xE9 : vue</span>
          <kbd>Tactile</kbd><span>Pouce gauche pour marcher, glisser \xE0 droite pour regarder, pincer pour zoomer</span>
        </div>
        <div class="opt" style="border:0;margin-top:12px"><label>Partie</label><button class="btn small" id="oR">Recommencer depuis le d\xE9but</button></div>
        <p style="color:var(--mute);font-size:14px">La partie est sauvegard\xE9e automatiquement dans ce navigateur.</p>`,_i("oQ").value=String(r.quality),_i("oS").value=r.sens,_i("oI").value=r.invertY?"1":"0",_i("oV").value=r.vol.master,_i("oM").value=r.vol.music,_i("oX").value=r.vol.sfx,_i("oQa").addEventListener("click",()=>t.setQuality(Number(_i("oQ").value))),_i("oS").addEventListener("input",o=>t.setSetting("sens",Number(o.target.value))),_i("oI").addEventListener("change",o=>t.setSetting("invertY",o.target.value==="1"));for(let[o,l]of[["oV","master"],["oM","music"],["oX","sfx"]])_i(o).addEventListener("input",c=>t.setVolume(l,Number(c.target.value)));_i("oF").addEventListener("click",()=>t.fullscreen());let a=!1;_i("oR").addEventListener("click",o=>{if(!a){a=!0,o.target.textContent="Confirmer : tout effacer ?";return}t.resetGame()})}else n==="shop"&&(i.innerHTML=`<p style="margin-top:0">Votre bourse : ${er("coin","color:var(--gold)")} <b style="color:var(--gold)">${e.gold}</b> pi\xE8ces</p><div class="grid">${vh.map(r=>{let a=r.id==="staff"?e.staffLvl:r.id==="charm"?e.charmLvl:0,o=r.max&&a>=r.max,l=r.price*(r.max?a+1:1);return`<div class="it"><div class="ico" style="color:${{potion:"#ff8fa0",ether:"#7aa8ff",staff:"#bfe3ff",charm:"#ff8fa0"}[r.id]}">${er({potion:"flask",ether:"drop",staff:"bolt",charm:"heart"}[r.id])}</div><div><b>${Hn(r.name)}</b><small>${Hn(r.desc)}${r.max?` Niveau ${a}/${r.max}.`:""}</small></div>${o?'<small class="act">Maximum</small>':`<button class="btn small act" data-buy="${r.id}" ${e.gold<l?'disabled style="opacity:.45"':""}>${l} or</button>`}</div>`}).join("")}</div>`,i.querySelectorAll("[data-buy]").forEach(r=>r.addEventListener("click",()=>{t.buy(r.dataset.buy),this.renderPanel()})))}minimap(t){let e=this.mctx,i=e.canvas.width,n=i/2,r=t.mapImg;if(!r)return;let a=t.player.pos,o=t.cam.yaw,l=i/150,c=r.width/520;e.save(),e.clearRect(0,0,i,i),e.beginPath(),e.arc(n,n,n-1,0,Math.PI*2),e.clip(),e.fillStyle="#0a0c22",e.fillRect(0,0,i,i),e.translate(n,n),e.rotate(o),e.drawImage(r,-(a.x+260)*c*(l/c),-(a.z+260)*c*(l/c),r.width*(l/c),r.height*(l/c));for(let d of t.mapMarkers()){let u=(d.x-a.x)*l,f=(d.z-a.z)*l,p=Math.hypot(u,f),x=n-10,m=u,g=f;if(p>x){if(!d.edge)continue;m=u/p*x,g=f/p*x}e.save(),e.translate(m,g),e.rotate(-o),d.type==="quest"?(e.fillStyle="#f6c770",e.strokeStyle="#2a1606",e.lineWidth=2,e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.stroke()):(e.fillStyle=d.color,e.beginPath(),e.arc(0,0,d.r||4,0,Math.PI*2),e.fill()),e.restore()}e.restore();let h=t.player.yaw;e.save(),e.translate(n,n),e.rotate(o-h+Math.PI),e.fillStyle="#ffffff",e.strokeStyle="#10122e",e.lineWidth=2,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore(),e.fillStyle="#ff8a8a",e.font="700 22px Cinzel, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("N",n+Math.sin(o)*(n-16),n-Math.cos(o)*(n-16)),e.strokeStyle="rgba(180,195,255,.5)",e.lineWidth=3,e.beginPath(),e.arc(n,n,n-2,0,Math.PI*2),e.stroke()}drawBigMap(t,e){let i=t.getContext("2d"),n=t.width,r=e.mapImg;i.drawImage(r,0,0,n,n);let a=h=>(h+260)/520*n,o=h=>(h+260)/520*n;i.font="700 17px Cinzel, serif",i.textAlign="center";for(let[h,d,u]of[["Brumeval",0,-10],["Citadelle d\u2019Astrelune",0,-205],["Pointe-aux-Lunes",168,-62],["Gorge des Lueurs",-90,60],["Bois-Lumi\xE8re",60,140],["Clairi\xE8re",32,190],["Ruines de Vieille-Garde",-112,205],["Hameau-de-Pierre",-68,-78],["Cercle des Veilleurs",-128,36]])i.fillStyle="rgba(0,0,0,.65)",i.fillText(h,a(d)+1,o(u)+1),i.fillStyle="#f2eeff",i.fillText(h,a(d),o(u));for(let h of e.mapMarkers(!0)){let d=a(h.x),u=o(h.z);h.type==="quest"?(i.fillStyle="#f6c770",i.strokeStyle="#2a1606",i.lineWidth=2,i.beginPath(),i.moveTo(d,u-11),i.lineTo(d+8,u),i.lineTo(d,u+11),i.lineTo(d-8,u),i.closePath(),i.fill(),i.stroke()):(i.fillStyle=h.color,i.beginPath(),i.arc(d,u,(h.r||4)*.9,0,Math.PI*2),i.fill())}let l=e.player.pos,c=e.player.yaw;i.save(),i.translate(a(l.x),o(l.z)),i.rotate(Math.PI-c),i.fillStyle="#fff",i.strokeStyle="#10122e",i.lineWidth=2,i.beginPath(),i.moveTo(0,-12),i.lineTo(9,10),i.lineTo(0,5),i.lineTo(-9,10),i.closePath(),i.fill(),i.stroke(),i.restore()}fade(t){return this.el.fade.classList.toggle("on",t),new Promise(e=>setTimeout(e,650))}death(t,e){this.el.death.classList.toggle("hide",!t),e&&(this.el.deathTxt.textContent=e)}ending(t){this.el.ending.classList.toggle("hide",!t)}};var wo="ombrelune-settings-v1",Ao="ombrelune-save-v1",E_={id:"cave",name:"Grotte des \xC9chos",mood:"mystic",test:()=>!1},Gn={get(s){try{let t=localStorage.getItem(s);return t?JSON.parse(t):null}catch{return null}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}},del(s){try{localStorage.removeItem(s)}catch{}}},_e=(s=0,t=0,e=0)=>new D(s,t,e),Ae=_e(),Sn=_e(),Ls=_e(),A0={village:"Le village aux mille lanternes",castle:"Sous le vortex d\u2019\xE9toiles",lighthouse:"Le phare au bord du monde",gorge:"La rivi\xE8re qui brille",grove:"Champignons et sortil\xE8ges",ruins:"L\xE0 o\xF9 r\xF4dent les Ombres",hamlet:"\xC0 l\u2019ombre du Colosse",forest:"La for\xEAt qui luit",circle:"Les pierres se souviennent",west:"Le vent des braises",hills:"Collines et brumes",cave:"L\xE0 o\xF9 la lune se tait"};function _h(){return{v:1,pos:[On.x,4,On.z],yaw:Math.PI,camYaw:0,hp:100,mp:60,maxHp:100,maxMp:60,lvl:1,xp:0,gold:15,shards:0,potions:2,ethers:1,staffLvl:0,charmLvl:0,amulet:!1,elixir:!1,crown:!1,spells:{astral:!1},quests:{},flags:{},picked:{},seen:{},time:0,boss:"dormant"}}var Mh=class{constructor(){this.touch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.settings=Object.assign({quality:this.touch?1:2,sens:1,invertY:!1,fp:!1,vol:{master:.8,music:.55,sfx:.8}},Gn.get(wo)||{}),this.mode="loading",this.timers=[],this.ui=new yh,this.audio=new gh,this.audio.vol={...this.settings.vol}}async boot(){let t=document.getElementById("c");this.engine=new rh(t,this.settings.quality);let e=this.engine;this.ui.loading(.02,"Ouverture du grimoire\u2026");let i=await e.load((a,o)=>this.ui.loading(a*.9,o));this.world=i,this.A=i.anchors,this.ui.loading(.92,"Les habitants se r\xE9veillent\u2026"),await new Promise(a=>setTimeout(a,0)),_0(e.T),this.scene=e.scene,this.camera=e.camera,this.mapImg=Bp(512),this.input=new fh(t),this.input.sens=this.settings.sens,this.input.invertY=this.settings.invertY,this.buildPlayer(),this.cave=M0(this.scene,e.M),e.motes.push(this.cave.worms),this.buildNPCs(),this.buildItems(),this.buildEnemies(),this.buildBoss(),this.buildFX(),this.buildFestival(),this.buildViewmodel(),this.ui.loading(.97,"Compilation des sortil\xE8ges\u2026");try{await e.renderer.compileAsync(this.scene,this.camera)}catch{}this.ui.loading(1,"Pr\xEAt");let n=Gn.get(Ao);this.hasSave=!!(n&&n.v===1),this.S=this.hasSave?Object.assign(_h(),n):_h(),this.applyState(),this.player.char.root.visible=!1,this.bindUI(),window.addEventListener("resize",()=>e.resize()),addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.ui.hideLoading(),this.mode="title",this.ui.showTitle(this.hasSave,this.touch),this.titleT=0,this.shot=0,this.last=performance.now();let r=a=>{let o=Math.min(.05,Math.max(.001,(a-this.last)/1e3));if(this.last=a,!this.paused)try{this.frame(o)}catch(l){console.error(l)}requestAnimationFrame(r)};requestAnimationFrame(r),this.W=Ne,window.__omb=this}bindUI(){let t=this.ui.el,e=n=>{this.audio.init(),this.audio.setVolumes(this.settings.vol),this.audio.play("ui"),n&&(this.S=_h(),this.applyState(),Gn.del(Ao)),this.startPlay(n)};t.bNew.addEventListener("click",()=>e(!0)),t.bCont.addEventListener("click",()=>e(!1)),t.bOptT.addEventListener("click",()=>{this.audio.init(),this.openPanel("options")}),t.bFullT.addEventListener("click",()=>this.fullscreen());let i=document.documentElement;!i.requestFullscreen&&!i.webkitRequestFullscreen&&t.bFullT.classList.add("hide"),t.bMenu.addEventListener("click",()=>this.openPanel("journal")),t.bJour.addEventListener("click",()=>this.openPanel("journal")),t.bMap.addEventListener("click",()=>this.openPanel("map")),document.getElementById("bPhoto").addEventListener("click",()=>this.togglePhoto(!0)),document.getElementById("bView").addEventListener("click",()=>this.setFP(!this.fp)),this.setFP(!!this.settings.fp,!0),document.getElementById("bPhotoExit").addEventListener("click",()=>this.togglePhoto(!1)),t.bRevive.addEventListener("click",()=>this.revive()),t.bEnd.addEventListener("click",()=>{this.ui.ending(!1),this.mode="play",this.audio.setMood("calm")}),this.engine.canvas.addEventListener("click",()=>{this.audio.init(),this.mode==="play"&&!this.touch&&this.input.requestLock()})}async startPlay(t){await this.ui.fade(!0),this.ui.hideTitle(),this.applyState(),this.player.char.root.visible=!0,this.mode="play",this.ui.hud(!0,this.touch),this.ui.stats(this.S),this.engine.post.grade.uFade.value=0,this.ui.fade(!1),t&&(setTimeout(()=>this.ui.banner("Brumeval",A0.village),700),setTimeout(()=>this.ui.toast("Une \xE9trange nuit tombe sur le royaume\u2026 <b>Trouvez Lucien le Barde</b> pr\xE8s de la place du march\xE9.",7),2600),this.S.seen.village=!0),this.region=null,this.save()}snapshot(){let t=this.player,e=this.S;if(t&&t.inCave){let i=this.A.cave;e.pos=[i.x-4.5,this.groundAt(i.x-4.5,i.z,60),i.z]}else t&&!t.onTop?e.pos=[t.pos.x,t.pos.y,t.pos.z]:t&&t.onTop&&(e.pos=[this.A.lhDoor.x,this.A.lhDoor.y+.2,this.A.lhDoor.z]);return t&&(e.yaw=t.yaw,e.camYaw=this.cam.yaw),JSON.parse(JSON.stringify(e))}save(){this.S&&["play","dialog","panel","photo"].includes(this.mode)&&!this.bossActive&&Gn.set(Ao,this.snapshot())}recalc(){let t=this.S;t.maxHp=100+15*(t.lvl-1)+25*t.charmLvl+(t.elixir?20:0)+(t.crown?40:0),t.maxMp=60+8*(t.lvl-1),t.hp=Math.min(t.hp,t.maxHp),t.mp=Math.min(t.mp,t.maxMp)}applyState(){let t=this.S,e=this.player;e.inCave&&this.setCave(!1),this.recalc(),e.pos.set(t.pos[0],t.pos[1],t.pos[2]),e.pos.y=Math.max(e.pos.y,this.groundAt(e.pos.x,e.pos.z,e.pos.y+2)),e.vel.set(0,0,0),e.yaw=t.yaw,e.onTop=!1,e.safe.copy(e.pos),this.cam.yaw=t.camYaw??Bn(t.yaw+Math.PI),this.cam.pitch=.3,this.cam.dist=6,this.refreshWorld(),this.lightLighthouse(!!t.flags.lighthouse,!0),this.openGate(!!(t.quests.shards&&t.quests.shards.done),!0),this.calmSky=t.boss==="dead",this.engine.sky.uniforms.uCalm.value=this.calmSky?1:0,this.resetBoss(t.boss==="dead"),this.player.char.root.position.copy(e.pos),this.ui.stats(t)}buildPlayer(){let t=dh("player");this.scene.add(t.root);let e=Ve(0,0,0,9095423,1.7,7.5,0,6);e.dynamic=!0;let i=new Dt(new Oi(.09),new Ee({color:new yt(4,1.6,.3)}));i.position.set(.18,0,.1),t.hips.o.add(i),i.visible=!1,this.player={char:t,pos:_e(),vel:_e(),yaw:Math.PI,grounded:!0,onTop:!1,safe:_e(),inv:0,stepT:0,cd:0,cd2:0,hurtT:0,lastHit:99,staffLight:e,ember:i,speed:0,inWater:!1,roll:null,rollCd:0},this.cam={yaw:0,pitch:.3,dist:6,cur:6,shake:0,pos:_e(),look:_e(),idle:0}}waterLevel(t,e){return t>me.w0-4&&t<me.e0+4&&Math.abs(e-De(t))<9?ki(t):t>$i(e)-30?0:null}groundAt(t,e,i=1e9){if(i<-60)return Ue.y;let n=Ye(t,e),r=Zc(t,e,i);r&&r.y>n&&(n=r.y);let a=this.waterLevel(t,e);return a!==null&&n<a-1&&(n=a-1),n}updatePlayer(t,e){let i=this.player,n=this.S,r=i.char,a=this.mode==="play"&&!this.cutscene,o=a?e.mx:0,l=a?e.my:0,c=this.cam.yaw,h=-Math.sin(c),d=-Math.cos(c),u=Math.cos(c),f=-Math.sin(c),p=h*-l+u*o,x=d*-l+f*o,m=Math.min(1,Math.hypot(p,x)),g=e.run&&m>.3,v=m>.06?(g?7.6:4.4)*Math.max(.35,m):0;i.inWater&&(v*=.55),i.onTop&&(v=Math.min(v,2.6));let M=0,_=0;if(i.rollCd-=t,a&&e.actions.has("dodge")&&!i.roll&&i.rollCd<=0&&i.grounded&&!i.onTop&&!i.inWater){let A=Math.sin(i.yaw),O=Math.cos(i.yaw);if(m>.2){let H=Math.hypot(p,x);A=p/H,O=x/H}i.roll={t:0,dur:.38,dx:A,dz:O},i.yaw=Math.atan2(A,O),i.inv=Math.max(i.inv,.42),i.rollCd=.7,this.audio.play("dash");let V=this.engine;V.sparks.burst(i.pos.x,i.pos.y+1,i.pos.z,26,2.2,.6,.28,.5,.75,1,{up:.5}),V.smoke.burst(i.pos.x,i.pos.y+.6,i.pos.z,8,1.2,.8,.8,.08,.06,.16,{up:.5,grow:1.4,alpha:.6})}if(i.roll){let A=i.roll;A.t+=t;let O=Math.min(1,A.t/A.dur),V=13*(1-O*O*.5);i.vel.x=A.dx*V,i.vel.z=A.dz*V,r.roll=O,i.blink=O>.14&&O<.78;for(let H=0;H<3;H++)this.engine.sparks.emit(i.pos.x+(Math.random()-.5)*.5,i.pos.y+.4+Math.random()*1.2,i.pos.z+(Math.random()-.5)*.5,-A.dx*1.5,.3,-A.dz*1.5,.45,.24,.45,.7,1,{drag:2});A.t>=A.dur&&(i.roll=null,r.roll=null,i.blink=!1,this.engine.sparks.burst(i.pos.x,i.pos.y+1,i.pos.z,16,1.6,.5,.24,.5,.75,1,{up:.4}))}else{if(m>.06){let O=Math.hypot(p,x);M=p/O*v,_=x/O*v,i.yaw=Xr(i.yaw,Math.atan2(p,x),12,t)}this.fp&&this.mode!=="title"&&(i.yaw=Bn(this.cam.yaw+Math.PI));let A=i.grounded?12:2.5;i.vel.x=Be(i.vel.x,M,A,t),i.vel.z=Be(i.vel.z,_,A,t)}let E=i.pos.x,T=i.pos.z,y=E+i.vel.x*t,b=T+i.vel.z*t;if(!i.onTop){let A=this.groundAt(E,T,i.pos.y+1),O=(V,H)=>{let q=this.groundAt(V,H,i.pos.y+1),X=Math.hypot(V-E,H-T)+1e-4;return q-A>Math.max(.5,X*1.25)&&q>i.pos.y+.45};O(y,b)&&(O(y,T)?O(E,b)?(y=E,b=T):y=E:b=T)}if(i.pos.x=y,i.pos.z=b,i.onTop||_o(i.pos,.38,i.pos.y+.6),i.inCave){let A=i.pos.x-Ue.x,O=i.pos.z-Ue.z,V=Math.hypot(A,O)||1,H=Ue.R-1.3;V>H&&(i.pos.x=Ue.x+A/V*H,i.pos.z=Ue.z+O/V*H)}i.pos.x=ge(i.pos.x,-247,247),i.pos.z=ge(i.pos.z,-247,247);let N=$i(i.pos.z)+6;if(i.pos.x>N&&(i.pos.x=N),i.onTop){let A=this.A.lhTop,O=Math.hypot(i.pos.x-A.x,i.pos.z-A.z)||.001,V=ge(O,2.75,3.25);i.pos.x=A.x+(i.pos.x-A.x)/O*V,i.pos.z=A.z+(i.pos.z-A.z)/O*V}a&&e.actions.has("jump")&&i.grounded&&!i.onTop&&(i.vel.y=i.inWater?5:8.4,i.grounded=!1,this.audio.play("jump")),i.vel.y-=24*t,i.pos.y+=i.vel.y*t;let L=i.onTop?this.A.lhTop.y-1.8:this.groundAt(i.pos.x,i.pos.z,i.pos.y+.3);i.pos.y<=L?(!i.grounded&&i.vel.y<-14&&(this.audio.play("land"),this.cam.shake=Math.max(this.cam.shake,.25)),i.pos.y=L,i.vel.y=0,i.grounded=!0):i.grounded&&i.vel.y<=0&&i.pos.y-L<.55?(i.pos.y=L,i.vel.y=0):i.grounded=!1;let U=Ye(i.pos.x,i.pos.z),z=this.waterLevel(i.pos.x,i.pos.z);if(i.inWater=!i.onTop&&!i.inCave&&z!==null&&U<z-.25&&i.pos.y<z,i.grounded&&!i.inWater&&!i.onTop&&!i.inCave){let A=Ye(i.pos.x+.5,i.pos.z)-Ye(i.pos.x-.5,i.pos.z);Math.abs(A)<.6&&i.safe.copy(i.pos)}i.pos.y<-12&&!i.inCave&&this.fallen();let B=Math.hypot(i.vel.x,i.vel.z);if(i.speed=B,r.root.position.copy(i.pos),i.inWater&&(r.root.position.y=Math.max(i.pos.y,(z??0)-.85)),r.root.rotation.y=i.yaw,r.update(t,B/4.4,i.grounded),i.grounded&&B>1&&(i.stepT-=t*B/4.4,i.stepT<=0)){i.stepT=g?.3:.38;let A=!!Zc(i.pos.x,i.pos.z,i.pos.y)||Yr(i.pos.x,i.pos.z)>.4;this.audio.play("step",{stone:A,vol:.7}),i.inWater&&this.engine.smoke.burst(i.pos.x,(z??0)+.1,i.pos.z,4,1.2,.6,.5,.5,.7,1,{up:1.5,alpha:.7,grav:3})}r.staffTip.getWorldPosition(Ae),Object.assign(i.staffLight,{x:Ae.x,y:Ae.y,z:Ae.z}),i.ember.visible=!!(n.flags.ember&&!(n.quests.main3&&n.quests.main3.done)),i.lastHit+=t,n.mp=Math.min(n.maxMp,n.mp+t*5),i.lastHit>6&&(n.hp=Math.min(n.maxHp,n.hp+t*(this.bossActive?1:2.5))),i.cd-=t,i.cd2-=t,i.cd3=(i.cd3||0)-t,i.inv-=t}async fallen(){if(this._falling)return;this._falling=!0;let t=this.player;this.damagePlayer(15,!0),await this.ui.fade(!0),t.pos.copy(t.safe),t.vel.set(0,0,0),this.S.hp>0&&this.ui.toast("Vous avez chut\xE9\u2026 et \xEAtes revenu sur la terre ferme."),this.ui.fade(!1),this._falling=!1}updateCamera(t,e){let i=this.cam,n=this.player,r=this.camera;if(this.mode==="play"||this.mode==="dialog"||this.mode==="photo"){let f=this.mode==="photo";i.yaw-=e.look.dx*.0042,i.pitch=ge(i.pitch+e.look.dy*.0032,f?-.3:-.35,f?1.45:1.25),i.dist=ge(i.dist+e.zoom*(f?1.2:.6),2.6,f?30:11);let p=Math.hypot(n.vel.x,n.vel.z)>1.5;e.look.dx||e.look.dy?i.idle=0:i.idle+=t,p&&i.idle>1.6&&this.touch&&(i.yaw=Xr(i.yaw,n.yaw+Math.PI,.8,t))}if(this.mode==="play"&&(!this.fp&&e.zoom<0&&i.dist<=2.61?(this._zin=(this._zin||0)-e.zoom,this._zin>2.5&&(this._zin=0,this.setFP(!0))):e.zoom>=0&&(this._zin=0),this.fp&&e.zoom>.6&&this.setFP(!1)),this.fp&&this.mode!=="title"&&this.mode!=="photo"){this.dialogCam&&(i.yaw=Xr(i.yaw,this.dialogCam.yawFP,4,t),i.pitch=Be(i.pitch,.06,4,t)),i.pitch=ge(i.pitch,-1.2,1.2);let f=n.grounded?Math.min(1,Math.hypot(n.vel.x,n.vel.z)/4.4):0,x=(n.inWater?Math.max(n.pos.y,(this.waterLevel(n.pos.x,n.pos.z)??0)-.85):n.pos.y)+1.58+Math.abs(Math.sin(n.char.phase))*.045*f;r.position.set(n.pos.x,x,n.pos.z),i.look.set(n.pos.x,x,n.pos.z);let m=Math.cos(i.pitch),g=Math.sin(i.pitch);if(r.lookAt(n.pos.x-Math.sin(i.yaw)*m,x-g,n.pos.z-Math.cos(i.yaw)*m),i.shake>0){i.shake=Math.max(0,i.shake-t*1.6);let v=i.shake*i.shake*.12;r.rotation.x+=(Math.random()-.5)*v,r.rotation.y+=(Math.random()-.5)*v}n.char.root.visible=!1;return}if(this.bossActive&&this.mode==="play"&&i.idle>1.2&&!this.fp){let f=this.colossus.root.position;i.yaw=Xr(i.yaw,Math.atan2(n.pos.x-f.x,n.pos.z-f.z),1.3,t),i.pitch=Be(i.pitch,.05,1.3,t)}if(this.dialogCam){let f=this.dialogCam;i.yaw=Xr(i.yaw,f.yaw,3,t),i.pitch=Be(i.pitch,.12,3,t),i.dist=Be(i.dist,3.6,3,t)}let a=Ae.set(n.pos.x,(n.inWater?Math.max(n.pos.y,(this.waterLevel(n.pos.x,n.pos.z)??0)-.85):n.pos.y)+1.55+(this.bossActive?.6:0),n.pos.z);i.look.lerp(a,1-Math.exp(-14*t)),i.look.distanceTo(a)>6&&i.look.copy(a);let o=Math.cos(i.pitch),l=Math.sin(i.pitch),c=Sn.set(Math.sin(i.yaw)*o,l,Math.cos(i.yaw)*o),h=this.bossActive?Math.max(i.dist,8.5):i.dist;if(!n.onTop){let f=i.look.x+c.x*h,p=i.look.z+c.z*h,x=u0(i.look.x,i.look.z,f,p,i.look.y+c.y*h*.5);x<1&&(h=Math.max(1.2,h*x-.35));for(let m=1;m<=6;m++){let g=m/6,v=i.look.x+c.x*h*g,M=i.look.z+c.z*h*g,_=i.look.y+c.y*h*g;if(n.inCave?_>ph(v,M)-.7||Math.hypot(v-Ue.x,M-Ue.z)>Ue.R-.6:Ye(v,M)>_-.3){h=Math.max(1.2,h*(g-.17));break}}}if(!n.onTop)for(let f=0;f<7&&h>1.4&&h0(i.look.x+c.x*h,i.look.y+c.y*h,i.look.z+c.z*h);f++)h-=.6;i.cur=h<i.cur?Be(i.cur,h,20,t):Be(i.cur,h,3,t),n.char.root.visible=this.mode!=="title"&&i.cur>1.5&&!n.blink,r.position.copy(i.look).addScaledVector(c,i.cur);let d=(n.inCave?Ue.y:Ye(r.position.x,r.position.z))+.35;r.position.y<d&&!n.onTop&&(r.position.y=d),r.lookAt(i.look);let u=this.colossus;if(u&&(this.bossActive||u.state==="rising")&&!this.dialogCam){let f=u.head.getWorldPosition(Ls);r.getWorldDirection(Sn);let p=f.x-r.position.x,x=f.z-r.position.z,m=Math.hypot(Sn.x,Sn.z)*Math.hypot(p,x)||1;i.bossW=Be(i.bossW||0,.15*ge((Sn.x*p+Sn.z*x)/m,0,1),3,t)}else i.bossW=Be(i.bossW||0,0,3,t);if(i.bossW>.01&&r.lookAt(Ae.copy(i.look).lerp(u.head.getWorldPosition(Ls),i.bossW)),i.shake>0){i.shake=Math.max(0,i.shake-t*1.6);let f=i.shake*i.shake*.35;r.position.x+=(Math.random()-.5)*f,r.position.y+=(Math.random()-.5)*f,r.position.z+=(Math.random()-.5)*f}}updateTitleCam(t){let e=[[[0,6.2,46],[0,6.6,31],[0,12,-64]],[[0,16.2,-101],[0,16.8,-113],[0,26,-190]],[[47,0,68.5],[41,0,69.5],[6,2,76]],[[19,0,151],[24,0,156],[30,2,166]],[[178,0,25],[172,0,15],[168,26,-40]],[[-54,0,-82],[-61,0,-89],[-100,12,-146]]],i=8;this.titleT+=t,this.titleT>i&&(this.titleT-=i,this.shot=(this.shot+1)%e.length);let[n,r,a]=e[this.shot],o=this.titleT/i,l=o*o*(3-2*o),c=he(n[0],r[0],l),h=he(n[2],r[2],l),d=n[1]>0?n[1]:this.groundAt(n[0],n[2])+1.8,u=r[1]>0?r[1]:this.groundAt(r[0],r[2])+1.8,f=this.camera;f.position.set(c,Math.max(he(d,u,l),this.groundAt(c,h)+1.2),h),f.lookAt(a[0],a[1],a[2]);let p=Math.min(1,Math.min(this.titleT,i-this.titleT)/.8);this.engine.post.grade.uFade.value=1-p,this.player.pos.copy(f.position)}buildNPCs(){let t=this.A,e=[["lucien",t.lucien,-Math.PI/2,"lute"],["berthe",t.berthe,Math.PI/2,"feed"],["gaspard",t.gaspard,Math.PI/2,"hammer"],["margot",t.margot,0,"cane"],["zephyrin",t.zephyrin,0,"stir"],["ysolde",t.ysolde,-Math.PI/2,"lantern"],["aldric",t.aldric,Math.PI/4,"guard"],["tobias",t.tobias,0,"fish"],["sentinel",t.sentinel,0,"guard"]];this.npcs=[];for(let[n,r,a,o]of e){let l=dh(n);n==="tobias"&&(l.pose="sit");let c=a;n==="zephyrin"&&(c=Math.atan2(t.cauldron.x-r.x,t.cauldron.z-r.z)),n==="gaspard"&&(c=Math.atan2(t.anvil.x-r.x,t.anvil.z-r.z)),l.root.position.copy(r),n==="tobias"&&(l.root.position.y=this.groundAt(r.x,r.z)+.02),l.root.rotation.y=c,l.setAction(o),this.scene.add(l.root);let h={id:n,c:l,home:r.clone(),yaw0:c,act:o,pos:l.root.position,talking:!1};if(this.npcs.push(h),n==="ysolde"){let d=Ve(0,0,0,16756832,3.5,8,.15,2);d.dynamic=!0,h.light=d}}[[[-2,30],[-2,-40],[2,-40],[2,30]],[[-50,-4],[50,-4]],[[12,-10],[26,-10],[26,-22],[12,-22]],[[-8,-60],[8,-60],[0,-72]]].forEach((n,r)=>{let a=dh("villager",r+1);this.scene.add(a.root);let o=n[0];a.root.position.set(o[0],4,o[1]),this.npcs.push({id:"villager",c:a,path:n,wp:1,pos:a.root.position,home:a.root.position.clone(),yaw0:0,act:"idle",wait:0,talking:!1})})}updateNPCs(t){let e=this.player;for(let i of this.npcs){let n=i.c,r=i.pos.distanceTo(e.pos);if(n.root.visible=r<110,r>110)continue;let a=0;if(i.path&&!i.talking){if(i.wait>0)i.wait-=t;else if(r>2.2){let[o,l]=i.path[i.wp],c=o-i.pos.x,h=l-i.pos.z,d=Math.hypot(c,h);d<.6?(i.wp=(i.wp+1)%i.path.length,i.wait=1+Math.random()*3):(i.pos.x+=c/d*1.3*t,i.pos.z+=h/d*1.3*t,bn(n.root,Math.atan2(c,h),t,5),a=.32),i.pos.y=this.groundAt(i.pos.x,i.pos.z)}}if(i.path&&this.S&&this.S.boss==="dead"&&!i.talking&&r<45&&n.action==="idle"&&Math.random()<t*.12&&n.setAction("cheer"),i.path&&(r<5&&!i.waved&&!i.talking&&(i.waved=!0,n.setAction("wave"),i.waveT=1.8),r>14&&(i.waved=!1),i.waveT>0&&(i.waveT-=t,bn(n.root,Math.atan2(e.pos.x-i.pos.x,e.pos.z-i.pos.z),t,5),i.waveT<=0&&n.action==="wave"&&n.setAction("idle"))),i.id==="lucien"&&n.action==="lute"&&r<16&&this.mode!=="loading"&&(i.luteT=(i.luteT||0)-t,i.luteT<=0&&(i.luteT=Math.random()<.15?1.1:.2+Math.random()*.35,this.audio.lute(Math.pow(1-r/16,1.5)*.9))),i.id==="gaspard"&&n.action==="hammer"&&r<40){let o=Math.abs(Math.sin(n.t*2.6));if(o>.97&&!i.struck){i.struck=!0;let l=this.A.anvil;this.engine.sparks.burst(l.x,l.y+.05,l.z,12,3.2,.5,.12,1,.65,.25,{up:1.5,grav:7}),r<22&&this.audio.play("anvil",{vol:Math.pow(1-r/22,1.4)})}else o<.9&&(i.struck=!1)}if(i.id==="zephyrin"&&(n.tasting&&!i.tasted?(i.tasted=!0,r<11&&this.mode==="play"&&(!this.bub||this.bub.n!==i)&&this.say(i,w0(),3)):n.tasting||(i.tasted=!1)),i.talking)bn(n.root,Math.atan2(e.pos.x-i.pos.x,e.pos.z-i.pos.z),t,6),n.lookTarget=0;else if(!i.path)if(bn(n.root,i.yaw0,t,2),r<7){let o=Bn(Math.atan2(e.pos.x-i.pos.x,e.pos.z-i.pos.z)-n.root.rotation.y);n.lookTarget=ge(o,-1.1,1.1)}else n.lookTarget=0;n.update(t,a,!0),i.light&&(n.elbowL.o.getWorldPosition(Ae),Object.assign(i.light,{x:Ae.x,y:Ae.y-.45,z:Ae.z}))}}say(t,e,i=3.6){this.bub={n:t,t:i},this.bubbleEl.textContent=e,this.bubbleEl.classList.remove("hide"),t.bubCd=this.engine.time+24+Math.random()*12}updateBubbles(t){let e=this.player.pos,i=this.bubbleEl;if(this.bub){let a=this.bub.n;if(this.bub.t-=t,this.bub.t<=0||this.mode!=="play"||a.talking||a.pos.distanceTo(e)>14){this.bub=null,i.classList.add("hide");return}let o=this.screen(Ae.set(a.pos.x,a.pos.y+2.1*a.c.body.scale.y,a.pos.z));o?(i.style.left=o.x+"px",i.style.top=o.y+"px",i.style.visibility="visible"):i.style.visibility="hidden";return}if(this.mode!=="play"||(this._bubT=(this._bubT||0)-t,this._bubT>0))return;this._bubT=.6;let n=null,r=7;for(let a of this.npcs){if(a.talking||(a.bubCd||0)>this.engine.time)continue;let o=a.pos.distanceTo(e);o<r&&o>1.5&&(r=o,n=a)}n&&this.say(n,T0(n.id,this.S))}talk(t){if(this.ui.inDialog)return;this.mode="dialog",this.input.releaseLock(),t.talking=!0,t.c.setAction(t.id==="lucien"?"lute":"talk");let e=this.player;e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),this.dialogCam={yaw:Bn(e.yaw+Math.PI+.55),yawFP:Bn(e.yaw+Math.PI)};let i=E0(t.id,this.S,this);this.ui.dialog(fd[t.id]||"Villageois",i,{onAct:n=>this.dialogAct(n,t),onBlip:()=>this.audio.play("talk"),onEnd:()=>{t.talking=!1,t.c.setAction(t.act),this.dialogCam=null,this.mode==="dialog"&&(this.mode="play"),this.pendingShop&&(this.pendingShop=!1,this.openPanel("shop")),this.save()}})}dialogAct(t,e){let i=this.S,n=i.quests,r=o=>{n[o]||(n[o]={step:0,done:!1},this.ui.toast(`Nouvelle qu\xEAte : <b>${Is[o].title}</b>`,5),this.audio.play("quest"))},a=o=>{n[o]&&!n[o].done&&(n[o].done=!0,this.ui.banner("Qu\xEAte accomplie",Is[o].title),this.audio.play("quest"))};switch(t){case"startMain1":r("main1");break;case"startMain2":n.main1||(n.main1={step:0,done:!1}),a("main1"),r("main2"),this.updateMain2();break;case"brew":this.brewFX();break;case"finishMain2":a("main2"),i.spells.astral=!0,this.gainXP(60),this.ui.toast("Sort appris : <b>Feu Astral</b> (clic droit, G ou bouton flamme)",7),r("main3");break;case"main3Step1":n.main3&&n.main3.step===0&&(n.main3.step=1,this.audio.play("quest"));break;case"main4Step1":n.main4&&n.main4.step===0&&(n.main4.step=1,this.audio.play("quest"),this.ui.toast("Entrez dans l\u2019ar\xE8ne au pied de la colline du Colosse.",6));break;case"startHens":r("hens");break;case"finishHens":a("hens"),this.addGold(40),i.potions+=2,this.gainXP(40),this.ui.toast("+2 <b>Potions de soin</b>");break;case"startCat":r("cat");break;case"finishCat":a("cat"),i.elixir=!0,this.recalc(),i.hp=i.maxHp,this.gainXP(40),this.ui.toast("<b>\xC9lixir de Vitalit\xE9</b> : vie maximum +20");break;case"startShades":r("shades"),i.flags.shadeKills=0;break;case"finishShades":a("shades"),i.amulet=!0,this.gainXP(60),this.addGold(30),this.ui.toast("<b>Amulette d\u2019Astrelune</b> : sorts +20 %");break;case"startShards":r("shards"),i.shards>=10&&(n.shards.step=1);break;case"finishShards":a("shards"),this.openGate(!0,!1),this.gainXP(80);break;case"askTobias":i.flags.askedTobias=!0,n.main2&&n.main2.step===0&&(i.flags.mushrooms||0)>=3&&(n.main2.step=1);break;case"shop":this.pendingShop=!0;break;default:break}this.refreshWorld(),this.ui.stats(i)}refreshWorld(){for(let t of this.items)t.refresh();for(let t of this.hens)t.refresh();this.cat.refresh()}updateMain2(){let t=this.S,e=t.quests.main2;if(!e||e.done)return;let i=t.flags.mushrooms||0;e.step=i>=3&&t.flags.scale?2:i>=3?1:0}buildItems(){let t=this.A,e=this.engine.M,i=this.engine.T;this.items=[];let n=c=>new Pn({map:i.glow,color:c,blending:Ke,depthWrite:!1,transparent:!0}),r=c=>(this.items.push(c),c),a=jc();for(let[c,h,d]of[["mushBlue",4885759,"mush_blue"],["mushPink",16732080,"mush_pink"],["mushGreen",4063130,"mush_green"]]){let u=new ee;u.add(new Dt(a.stem,e.mushStem),new Dt(a.cap,e[d]));let f=new xn(n(h));f.scale.setScalar(3.2),f.position.y=1.2,u.add(f),u.scale.setScalar(1.6);let p=t[c];u.position.copy(p),this.scene.add(u);let x=Ve(p.x,p.y+1.5,p.z,h,4,9,.2,2.5);r({id:c,obj:u,pos:p,r:2.4,light:x,label:"Cueillir le champignon luminescent",visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.picked[c],use:()=>{this.S.picked[c]=!0,this.S.flags.mushrooms=(this.S.flags.mushrooms||0)+1,this.pickupFX(p,h),this.ui.toast(`Champignon cueilli (${this.S.flags.mushrooms}/3)`),this.updateMain2()}})}{let c=new ee,h=new Dt(new oi(.32,20),new Je({color:2109520,emissive:11066623,emissiveIntensity:2.6,metalness:1,roughness:.15,side:qe}));h.rotation.x=-1.2,c.add(h);let d=new xn(n(10475775));d.scale.setScalar(2.2),c.add(d);let u=t.scale.clone();u.y=Math.max(u.y,ki(u.x)-.25)+.25,c.position.copy(u),this.scene.add(c);let f=Ve(u.x,u.y+.6,u.z,10475775,3,7,.1,2);r({id:"scale",obj:c,pos:u,r:2.4,light:f,label:"Ramasser l\u2019\xC9caille de Lune",spin:h,visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.flags.scale,use:()=>{this.S.flags.scale=!0,this.pickupFX(u,10475775),this.ui.toast("<b>\xC9caille de Lune</b> trouv\xE9e !"),this.updateMain2()}})}{let c=new ee,h=new Dt(new Oi(.28),new Ee({color:new yt(4,1.4,.25)}));h.scale.y=1.5,c.add(h);let d=new xn(n(16747066));d.scale.setScalar(2.6),c.add(d);let u=t.altar.clone();u.y+=.1,c.position.copy(u),this.scene.add(c),r({id:"ember",obj:c,pos:u,r:2.8,label:"Prendre la Braise \xC9ternelle",spin:h,visible:()=>!this.S.flags.ember,use:()=>{let f=this.S.quests.main3;if(!f||f.step<1)return this.ui.toast("Une braise qui ne s\u2019\xE9teint jamais\u2026 Mieux vaut ne pas y toucher sans raison."),!1;this.S.flags.ember=!0,f.step=2,this.pickupFX(u,16747066),this.audio.play("quest"),this.ui.toast("<b>Braise \xC9ternelle</b> obtenue ! Portez-la au sommet du phare.",6),this.S.flags.guardian||this.spawnGuardian()}})}t.shards.forEach((c,h)=>{let d=new ee,u=new Dt(new Oi(.32),new Ee({color:new yt(1.6,2.4,4.2)}));u.scale.y=1.4,d.add(u);let f=new xn(n(10474239));f.scale.setScalar(2.4),d.add(f);let p=c.clone();p.y+=1.1,d.position.copy(p),this.scene.add(d),r({id:"shard"+h,obj:d,pos:p,r:1.7,auto:!0,spin:u,shard:!0,visible:()=>!this.S.picked["shard"+h],use:()=>{this.S.picked["shard"+h]=!0,this.S.shards++,this.pickupFX(p,10474239),this.audio.play("crystal"),this.ui.toast(`\xC9clat d\u2019\xC9toile (${this.S.shards}/10)`);let x=this.S.quests.shards;x&&!x.done&&this.S.shards>=10&&(x.step=1,this.ui.toast("Les 10 \xE9clats sont r\xE9unis ! Retournez voir la Sentinelle.",6))}})}),[[t.cave.x-7,t.cave.z+5.8,45,1,0],[-131,4,35,0,1],[-118,186,50,1,1],[188,36,30,1,0],[-31,-99,35,0,1],[me.w0+8,De(me.w0+8)-8,40,1,0],[55,200,30,1,0],[0,-163,120,2,2],...this.cave.chestSpots.map(([c,h])=>[c,h,70,1,2,Ue.y])].forEach(([c,h,d,u,f,p],x)=>{let m=p??(x===7?14:this.groundAt(c,h)),g=new ee,v=new Dt(new be(1,.55,.66).translate(0,.275,0),e.wood),M=new ee;M.position.set(0,.55,-.33),M.add(new Dt(new be(1.02,.24,.68).translate(0,.12,.34),e.wood));for(let T of[-.36,.36])v.add(new Dt(new be(.08,.57,.68).translate(T,.275,0),e.gold)),M.add(new Dt(new be(.08,.26,.7).translate(T,.12,.34),e.gold));g.add(v,M);let _=_e(c,m,h);g.position.copy(_),g.rotation.y=Math.atan2(-c,-h)+(x===7?Math.PI:0),x===7&&(g.rotation.y=0),p!==void 0&&(g.rotation.y=Math.atan2(Ue.x-c,Ue.z-h)),this.scene.add(g),Le(c,h,.55,{ymax:m+.9,cave:m<-60});let E=x===7;r({id:"chest"+x,obj:g,pos:_,r:2.2,lid:M,label:E?"Ouvrir le coffre royal":"Ouvrir le coffre",chest:!0,visible:()=>E?!!(this.S.quests.shards&&this.S.quests.shards.done):!0,opened:()=>!!this.S.picked["chest"+x],use:()=>{this.S.picked["chest"+x]=!0,this.audio.play("open"),this.addGold(d),this.S.potions+=u,this.S.ethers+=f,this.engine.sparks.burst(c,m+.8,h,30,4,1.2,.25,1,.8,.3,{up:3,grav:6});let T=`Coffre : <b>${d} pi\xE8ces d\u2019or</b>`;u&&(T+=` + ${u} potion${u>1?"s":""}`),f&&(T+=` + ${f} \xE9ther${f>1?"s":""}`),E&&(this.S.crown=!0,this.recalc(),this.S.hp=this.S.maxHp,T+=" + <b>Couronne d\u2019Astrelune</b> !",this.ui.banner("Couronne d\u2019Astrelune","Vie +40 \xB7 sorts +25 %")),this.ui.toast(T,5)}})});{let c=t.cave,h=this.cave;r({id:"caveIn",pos:_e(c.x-.5,c.y,c.z),r:4.6,keep:!0,label:"Entrer dans la grotte",visible:()=>!this.player.inCave,use:()=>(this.enterCave(!0),!1)}),r({id:"caveOut",pos:h.exit.clone(),r:3.4,keep:!0,label:"Sortir de la grotte",visible:()=>!!this.player.inCave,use:()=>(this.enterCave(!1),!1)}),r({id:"grimoire",pos:h.altar.clone().setY(Ue.y+1.2),r:3.2,keep:!0,label:()=>this.S.spells.nova?"Relire le Grimoire des \xC9chos":"Lire le Grimoire des \xC9chos",visible:()=>!!this.player.inCave,use:()=>(this.readGrimoire(),!1)})}r({id:"lhDoor",pos:t.lhDoor,r:2.6,label:"Monter au sommet du phare",visible:()=>!0,keep:!0,use:()=>(this.climbLighthouse(!0),!1)}),r({id:"lhLamp",pos:t.lhTop,r:4.2,keep:!0,top:!0,label:()=>this.S.flags.ember&&!this.S.flags.lighthouse?"Rallumer la Flamme du Phare":"Redescendre l\u2019escalier",visible:()=>this.player.onTop,use:()=>(this.S.flags.ember&&!this.S.flags.lighthouse?this.relightLighthouse():this.climbLighthouse(!1),!1)});for(let c of this.items)c.refresh=()=>{let h=c.visible();c.obj&&(c.obj.visible=h&&!(!c.chest&&this.S.picked[c.id]&&!c.keep)),c.light&&(c.light.on=c.obj?c.obj.visible:!1),c.chest&&c.lid&&(c.lid.rotation.x=c.opened()?-1.9:0)};this.hens=[],[[17,-13],[-1.5,-30],[2.5,20],[-6,-62],[-40,-4]].forEach(([c,h],d)=>{let u=new oh([15920352,12088378,15920352,5917242,14200944][d]);this.scene.add(u.root);let f={c:u,i:d,home:_e(c,0,h),pos:u.root.position,dir:Math.random()*6,t:0,flee:0,caught:!1,yard:!0};f.refresh=()=>{let p=this.S,x=p.quests.hens;if(f.caught=!!p.picked["hen"+d],f.yard=!x||x.done||f.caught,f.yard){let m=t.yard;f.pos.set(m.x-2+d%3*1.4,m.y,m.z-1+Math.floor(d/3)*1.5)}else f.pos.set(c,this.groundAt(c,h),h);u.root.visible=!0},this.hens.push(f)});{let c=new lh;this.scene.add(c.root);let h=t.cat,d={c,pos:c.root.position};d.refresh=()=>{let u=this.S.quests.cat;u&&(u.step>=1||u.done)?(d.pos.set(-19.2,4,-9),c.root.rotation.y=.4,d.home=!0):(d.pos.copy(h),d.pos.y=this.groundAt(h.x,h.z)+.6,c.root.rotation.y=-2.2,d.home=!1)},this.cat=d,this.items.push({id:"cat",pos:h,r:2.4,keep:!0,label:"Caresser le chat gris",visible:()=>!this.cat.home,refresh:()=>{},use:()=>{let u=this.S.quests.cat;return this.audio.play("meow"),u&&u.step===0?(u.step=1,this.ui.toast("Moustache ronronne\u2026 puis file vers Brumeval ! Retournez voir Margot.",6),this.audio.play("quest"),this.cat.refresh()):this.ui.toast("Un chat gris aux grands yeux verts. Il a l\u2019air de bouder la mer."),!1}})}}updateItems(t){let e=this.player,i=this.engine.time;for(let n of this.items)if(n.obj&&n.obj.visible){if(n.spin&&(n.spin.rotation.y+=t*1.4),(n.shard||n.id==="ember")&&(n.obj.position.y=n.pos.y+Math.sin(i*2+n.pos.x)*.15),n.id.startsWith("mush")){let r=1.6*(1+Math.sin(i*3)*.06);n.obj.scale.setScalar(r)}(n.shard||n.id==="scale")&&Math.random()<t*6&&n.pos.distanceTo(e.pos)<40&&this.engine.sparks.emit(n.pos.x+(Math.random()-.5),n.pos.y+(Math.random()-.3),n.pos.z+(Math.random()-.5),0,.8,0,1.2,.12,.6,.85,1),n.auto&&this.mode==="play"&&Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z)<n.r&&Math.abs(n.pos.y-1.1-e.pos.y)<2.2&&(n.use(),n.refresh())}for(let n of this.hens){let r=n.pos.distanceTo(e.pos),a=0;if(!n.caught&&!n.yard&&n.c.root.visible){let o=Math.hypot(e.vel.x,e.vel.z)>5.5;r<5&&o&&(n.flee=1.4),n.t-=t,n.flee>0?(n.flee-=t,n.dir=Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z),a=4.5):n.t<=0?(n.t=1+Math.random()*3,n.dir+=(Math.random()-.5)*2.5,n.walk=Math.random()<.5):n.walk&&(a=.8);let l=n.home.x-n.pos.x,c=n.home.z-n.pos.z;Math.hypot(l,c)>9&&n.flee<=0&&(n.dir=Math.atan2(l,c)),n.pos.x+=Math.sin(n.dir)*a*t,n.pos.z+=Math.cos(n.dir)*a*t,_o(n.pos,.25,n.pos.y+.3),n.pos.y=this.groundAt(n.pos.x,n.pos.z),bn(n.c.root,n.dir,t,8),n.flee>1.2&&Math.random()<.1&&this.audio.play("cluck",{vol:.6})}else n.yard&&(n.t-=t,n.t<=0&&(n.t=2+Math.random()*4,n.c.root.rotation.y=Math.random()*6.28));r<90&&n.c.update(t,a)}this.cat.c.update(t)}pickupFX(t,e){let i=new yt(e);this.engine.sparks.burst(t.x,t.y+.5,t.z,40,4,1.4,.3,i.r,i.g,i.b,{up:2.5,grav:2}),this.audio.play("pickup"),this.gainXP(10)}brewFX(){let t=this.A.cauldron;this.engine.sparks.burst(t.x,t.y+.3,t.z,80,5,2,.4,.3,1,.5,{up:4,grav:2}),this.engine.smoke.burst(t.x,t.y+.5,t.z,30,2,4,1.5,.3,.9,.5,{up:2,grow:2,alpha:.7}),this.audio.play("brew"),this.engine.post.grade.uFlash.value=.25}findInteraction(){let t=this.player,e=r=>Math.hypot(r.x-t.pos.x,r.z-t.pos.z),i=null,n=1e9;for(let r of this.npcs){let a=e(r.pos);a<3.2&&a<n&&Math.abs(r.pos.y-t.pos.y)<2.5&&(i={kind:"npc",n:r,label:`Parler \xE0 ${(fd[r.id]||"Villageois").split(",")[0]}`},n=a)}for(let r of this.items){if(r.auto||(r.top?!t.onTop:t.onTop)||!(r.obj?r.obj.visible:r.visible())||r.chest&&r.opened())continue;let o=e(r.pos);o<r.r&&o<n+.5&&Math.abs(r.pos.y-t.pos.y)<3.2&&(i={kind:"item",it:r,label:typeof r.label=="function"?r.label():r.label},n=o)}for(let r of this.hens){if(r.caught||r.yard||!r.c.root.visible)continue;let a=e(r.pos);a<1.9&&a<n&&(i={kind:"hen",h:r,label:"Attraper la poule"},n=a)}return i}interact(t){if(t){if(t.kind==="npc")this.talk(t.n);else if(t.kind==="item")t.it.use()!==!1&&t.it.refresh(),this.ui.stats(this.S),this.save();else if(t.kind==="hen"){let e=this.S;e.picked["hen"+t.h.i]=!0,e.flags.hens=(e.flags.hens||0)+1,this.audio.play("cluck"),this.pickupFX(t.h.pos,16769184),this.ui.toast(`Poule attrap\xE9e (${e.flags.hens}/5)`),e.flags.hens>=5&&e.quests.hens&&(e.quests.hens.step=1,this.ui.toast("Toutes les poules sont rattrap\xE9es ! Retournez voir Berthe.",6)),t.h.refresh(),this.save()}}}async enterCave(t){if(this._caveBusy)return;this._caveBusy=!0,await this.ui.fade(!0);let e=this.player,i=this.cave;if(this.setCave(t),t)e.pos.copy(i.entry),e.yaw=Math.PI/2,this.cam.yaw=-Math.PI/2,this.audio.play("drip");else{let n=this.A.cave;e.pos.set(n.x-4.5,0,n.z),e.pos.y=this.groundAt(e.pos.x,e.pos.z,60),e.yaw=-Math.PI/2,this.cam.yaw=Math.PI/2}e.vel.set(0,0,0),e.safe.copy(e.pos),this.cam.pitch=.22,this.cam.look.set(e.pos.x,e.pos.y+1.55,e.pos.z),this.cam.cur=this.cam.dist,this._regT=0,this.region=null,this.ui.fade(!1),this._caveBusy=!1,this.save()}setCave(t){let e=this.engine,i=this.player;i.inCave=t,this.cave.group.visible=t;for(let r of this.cave.lights)r.on=t;for(let r of[e.terrain,this.world.root,e.water.group,e.sky.mesh,e.roads])r&&(r.visible=!t);this._lightBase||(this._lightBase={moon:e.moon.intensity,hemi:e.hemi.intensity,env:e.scene.environmentIntensity,fog:e.scene.fog.density});let n=this._lightBase;e.moon.intensity=t?n.moon*.12:n.moon,e.hemi.intensity=t?n.hemi*.8:n.hemi,e.scene.environmentIntensity=t?.35:n.env,e.scene.fog.density=t?.01:n.fog,e._sorted=null}readGrimoire(){let t=this.S;if(t.spells.nova){this.ui.toast("\xAB Quand la lune se tait, sa lumi\xE8re \xE9clate. \xBB \u2014 Grimoire des \xC9chos",5);return}this.mode="dialog",this.input.releaseLock(),this.ui.dialog("Grimoire des \xC9chos",[{t:"\xAB Ici dormait la lumi\xE8re que la lune n\u2019osait plus porter. \xBB"},{t:"\xAB Que celui qui lit ces lignes la lib\xE8re : qu\u2019elle jaillisse autour de lui, et que les Ombres reculent. \xBB"},{t:"Une onde d\u2019argent vous traverse\u2026 Vous avez appris la Nova Lunaire !",act:"nova"}],{onAct:()=>{t.spells.nova=!0;let e=this.cave.book.position;this.engine.sparks.burst(e.x,e.y,e.z,90,4,1.6,.4,.6,.85,1,{up:1}),this.audio.play("levelup"),this.engine.post.grade.uFlash.value=.35,this.gainXP(80),this.ui.stats(t)},onBlip:()=>this.audio.play("talk"),onEnd:()=>{this.mode==="dialog"&&(this.mode="play"),this.ui.banner("Nova Lunaire","Une onde de lune qui repousse les ennemis"),this.tip("nova",{touch:"Touchez le nouveau bouton \xE9toile pour lancer la Nova Lunaire autour de vous.",kbm:"Appuyez sur V pour lancer la Nova Lunaire autour de vous.",pad:"Bouton LB : Nova Lunaire autour de vous."}),this.save()}})}async climbLighthouse(t){await this.ui.fade(!0);let e=this.player,i=this.A.lhTop,n=this.A.lhDoor;if(t){e.onTop=!0;let r=Math.atan2(1,.2);e.pos.set(i.x+Math.sin(r)*3.1,i.y-1.8,i.z+Math.cos(r)*3.1),e.yaw=r,this.cam.yaw=Bn(r+Math.PI)+.4,this.cam.pitch=.2}else e.onTop=!1,e.pos.set(n.x,this.groundAt(n.x,n.z),n.z);e.vel.set(0,0,0),this.ui.fade(!1)}buildLighthouseFX(){let t=this.A.lhTop,e=new ee;e.position.set(t.x,t.y+.2,t.z),this.scene.add(e);let i=new Dt(new ri(.45,16,12),new Ee({color:new yt(2.6,1.7,.7)}));e.add(i);let n=new xn(new Pn({map:this.engine.T.glow,color:new yt(1.2,.75,.3),blending:Ke,depthWrite:!1,transparent:!0}));n.scale.setScalar(4.5),e.add(n);let r=new ee;e.add(r);let a=new Ai(5,70,20,14,!0);a.rotateZ(Math.PI/2),a.translate(35,0,0);let o=a.attributes.position,l=new Float32Array(o.count*3);for(let d=0;d<o.count;d++){let u=o.getX(d),f=ge((u-4)/10,0,1)*Math.max(0,1-u/70);l[d*3]=f,l[d*3+1]=f*.82,l[d*3+2]=f*.5}a.setAttribute("color",new de(l,3));let c=new Ee({vertexColors:!0,transparent:!0,opacity:.3,blending:Ke,depthWrite:!1,side:qe,fog:!1});for(let d of[0,Math.PI]){let u=new Dt(a,c);u.rotation.y=d,r.add(u)}let h=Ve(t.x,t.y,t.z,16760944,12,40,.04,12);this.lh={g:e,beams:r,light:h}}lightLighthouse(t,e){this.lh||this.buildLighthouseFX(),this.lh.g.visible=t,this.lh.light.on=t}async relightLighthouse(){let t=this.S;t.flags.lighthouse=!0;let e=t.quests.main3;e&&(e.done=!0),this.lightLighthouse(!0),this.audio.play("bell"),this.engine.post.grade.uFlash.value=.6;let i=this.A.lhTop;this.engine.sparks.burst(i.x,i.y,i.z,120,8,2.5,.5,1,.7,.3,{up:2,grav:1}),this.ui.banner("La Flamme du Phare brille","La mer s\u2019illumine de nouveau"),this.gainXP(100),t.quests.main4||(t.quests.main4={step:0,done:!1},this.after(3.5,()=>{this.ui.toast(`Nouvelle qu\xEAte : <b>${Is.main4.title}</b>`,6),this.audio.play("quest")})),this.save()}openGate(t,e){let i=this.world.extras.gate;if(i){i.col.dead=t,i.target=t?6.4:0,e&&(i.port.position.y=i.y0+i.target,i.dark.visible=!t),t&&!e&&(this.ui.banner("La Citadelle s\u2019ouvre","Un coffre royal vous attend derri\xE8re la herse"),this.audio.play("bell"),this.cam.shake=.4);for(let n of this.items)n.id==="chest7"&&n.refresh()}}boltDamage(){let t=this.S;return 14*(1+.25*t.staffLvl)*(t.amulet?1.2:1)*(t.crown?1.25:1)*(1+(t.lvl-1)*.08)}fireDamage(){return this.boltDamage()*3.2}buildFX(){let t=this.engine.T;this.projs=[],this.projMats={bolt:new Pn({map:t.glow,color:new yt(1.6,2.4,4),blending:Ke,depthWrite:!1,transparent:!0}),fire:new Pn({map:t.glow,color:new yt(4,1.8,.5),blending:Ke,depthWrite:!1,transparent:!0}),orb:new Pn({map:t.glow,color:new yt(.8,3,1.6),blending:Ke,depthWrite:!1,transparent:!0})},this.rings=[];let e=new _s(.84,1,48);e.rotateX(-Math.PI/2);let i=new oi(1,40);i.rotateX(-Math.PI/2);for(let o=0;o<8;o++){let l=new Ee({color:16734778,transparent:!0,opacity:.8,blending:Ke,depthWrite:!1,fog:!1}),c=new Dt(e,l),h=new Dt(i,l.clone());h.material.opacity=.25;let d=new ee;d.add(c,h),d.visible=!1,this.scene.add(d),this.rings.push({g:d,ring:c,disc:h,t:0,dur:1,active:!1})}this.novaRing=new Dt(new _s(.82,1,64).rotateX(-Math.PI/2),new Ee({color:new yt(.35,.6,1.25),transparent:!0,blending:Ke,depthWrite:!1,fog:!1,side:qe})),this.novaRing.visible=!1,this.novaT=0,this.scene.add(this.novaRing);let n=new wi(.12,.2,60,6,14,!0);n.translate(0,30,0);let r=n.attributes.position;for(let o=0;o<r.count;o++){let l=r.getY(o);l>.5&&l<59.5&&(r.setX(o,r.getX(o)+Math.sin(l*1.7)*.9),r.setZ(o,r.getZ(o)+Math.cos(l*2.3)*.9))}this.boltMeshes=[];for(let o=0;o<4;o++){let l=new Dt(n,new Ee({color:new yt(.9,1.4,2.6),transparent:!0,blending:Ke,depthWrite:!1,fog:!1}));l.visible=!1,this.scene.add(l),this.boltMeshes.push({m:l,t:0})}this.bubbleEl=document.createElement("div"),this.bubbleEl.className="bubble hide",document.getElementById("hud").appendChild(this.bubbleEl),this.bub=null,this.hpBars=[];let a=document.getElementById("dmg");for(let o=0;o<6;o++){let l=document.createElement("div");l.style.cssText="position:absolute;width:56px;height:6px;margin-left:-28px;border-radius:3px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.3);display:none";let c=document.createElement("i");c.style.cssText="display:block;height:100%;background:#c86aff;border-radius:3px",l.appendChild(c),a.appendChild(l),this.hpBars.push({d:l,f:c})}}showRing(t,e,i,n,r,a){let o=this.rings.find(l=>!l.active)||this.rings[0];return o.active=!0,o.t=0,o.dur=r,o.r=n,o.g.position.set(t,e+.15,i),o.g.scale.setScalar(n),o.g.visible=!0,o.ring.material.color.set(a),o.disc.material.color.set(a),o}updateRings(t){if(this.novaT>0){this.novaT-=t;let e=1-Math.max(0,this.novaT)/.5;this.novaRing.scale.setScalar(.5+e*7.5),this.novaRing.material.opacity=Math.max(0,1-e),this.novaT<=0&&(this.novaRing.visible=!1)}for(let e of this.rings){if(!e.active)continue;e.t+=t;let i=Math.min(1,e.t/e.dur);e.disc.scale.setScalar(i),e.ring.material.opacity=.5+.4*Math.sin(e.t*18),e.t>=e.dur&&(e.active=!1,e.g.visible=!1)}for(let e of this.boltMeshes)e.m.visible&&(e.t-=t,e.m.material.opacity=Math.max(0,e.t/.3),e.t<=0&&(e.m.visible=!1))}targets(){let t=[];for(let e of this.enemies)e.alive&&e.active&&t.push({pos:e.aim,r:e.r,ent:e});if(this.bossActive)for(let e of this.colossus.crystals)e.alive&&(e.mesh.getWorldPosition(e.wp||(e.wp=_e())),t.push({pos:e.wp,r:e===this.colossus.crystals[0]?2.2:1.8,crystal:e}));return t}pickTarget(){let t=this.player;this.camera.getWorldDirection(Ls),Ls.y=0,Ls.normalize();let i=Math.hypot(t.vel.x,t.vel.z)>1?_e(Math.sin(t.yaw),0,Math.cos(t.yaw)):Ls.clone(),n=null,r=1e9;for(let a of this.targets()){Ae.subVectors(a.pos,t.pos);let o=Ae.length();Ae.y=0,Ae.normalize();let l=Ae.dot(i);if(o>(a.crystal?62:34)||l<.3&&!a.crystal&&o>12)continue;let c=o*(1.7-l)*(a.crystal?.85:1);c<r&&(r=c,n=a)}return{target:n,dir:i}}cast(t){let e=this.player,i=this.S;if(t==="fire"){if(!i.spells.astral){this.ui.toast("Vous ne connaissez pas encore le <b>Feu Astral</b>.");return}if(e.cd2>0)return;if(i.mp<18){this.ui.toast("Pas assez de magie.");return}i.mp-=18,e.cd2=1.1}else{if(e.cd>0)return;e.cd=.32}let{target:n,dir:r}=this.pickTarget();n&&(e.yaw=Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z)),e.char.root.rotation.y=e.yaw,e.char.setAction(t==="fire"?"cast2":"cast"),this.vm&&(this.vm.kick=t==="fire"?1.3:.8),e.char.root.updateMatrixWorld(!0),e.char.staffTip.getWorldPosition(Ae);let a=Ae.clone(),o=n?n.pos.clone():a.clone().addScaledVector(_e(Math.sin(e.yaw),0,Math.cos(e.yaw)),30);n||(o.y=a.y+this.camera.getWorldDirection(Sn).y*30);let l=o.clone().sub(a).normalize().multiplyScalar(t==="fire"?19:27),c=new xn(this.projMats[t==="fire"?"fire":"bolt"]);c.scale.setScalar(t==="fire"?1.5:.9),c.position.copy(a),this.scene.add(c);let h=Ve(a.x,a.y,a.z,t==="fire"?16747066:8046847,t==="fire"?6:3.5,9,0,8);h.dynamic=!0,this.projs.push({kind:t,pos:a,vel:l,target:n,sp:c,light:h,life:2.2,dmg:t==="fire"?this.fireDamage():this.boltDamage(),friendly:!0}),this.audio.play(t==="fire"?"fire":"bolt")}novaDamage(){return this.fireDamage()*.9}castNova(){let t=this.player,e=this.S;if(!e.spells.nova||t.cd3>0)return;if(e.mp<30){this.ui.toast("Pas assez de magie.");return}e.mp-=30,t.cd3=7,t.char.setAction("cast2"),this.vm&&(this.vm.kick=1.5);let i=this.engine,n=t.pos.x,r=t.pos.y,a=t.pos.z;this.novaT=.5,this.novaRing.position.set(n,r+.25,a),this.novaRing.visible=!0,i.sparks.burst(n,r+.5,a,54,11,.6,.22,.35,.55,.9,{flat:!0}),i.sparks.burst(n,r+1,a,18,2.5,.9,.25,.6,.7,.9,{up:1.6}),this.cam.shake=Math.max(this.cam.shake,.45),i.post.grade.uFlash.value=Math.max(i.post.grade.uFlash.value,.07),this.audio.play("nova");let o=this.novaDamage();for(let l of this.targets()){let c=l.pos.x-n,h=l.pos.z-a,d=Math.hypot(c,h);if(d>7.5+l.r||Math.abs(l.pos.y-r)>(l.crystal?14:6))continue;let u=Math.round(o*ge(1.15-d/9,.5,1)*(.9+Math.random()*.2));if(l.crystal){this.hitCrystal(l.crystal,u);continue}let f=l.ent;if(this.hitEnemy(f,u,null),f.alive){if(!f.elite){let p=d||1,x=3.5*Math.max(0,1-d/9);f.pos.x+=c/p*x,f.pos.z+=h/p*x}f.state="chase",f.cd=1.6}}this.ui.stats(e)}enemyShoot(t){let e=this.player,i=t.aim.clone(),n=Ae.set(e.pos.x,e.pos.y+1.2,e.pos.z).sub(i).normalize().multiplyScalar(10).clone(),r=new xn(this.projMats.orb);r.scale.setScalar(.9),r.position.copy(i),this.scene.add(r);let a=Ve(i.x,i.y,i.z,5963674,2.5,7,0,4);a.dynamic=!0,this.projs.push({kind:"orb",pos:i,vel:n,sp:r,light:a,life:3.2,dmg:9,friendly:!1}),this.audio.play("shade",{vol:.5})}updateProjectiles(t){let e=this.player;for(let i=this.projs.length-1;i>=0;i--){let n=this.projs[i];if(n.life-=t,n.friendly&&n.target){let l=n.target.pos;Ae.subVectors(l,n.pos).normalize().multiplyScalar(n.vel.length()),n.vel.lerp(Ae,1-Math.exp(-(n.kind==="fire"?5:9)*t))}else n.friendly||(Ae.set(e.pos.x,e.pos.y+1.1,e.pos.z).sub(n.pos).normalize().multiplyScalar(10),n.vel.lerp(Ae,1-Math.exp(-1.2*t)));n.pos.addScaledVector(n.vel,t),n.sp.position.copy(n.pos),Object.assign(n.light,{x:n.pos.x,y:n.pos.y,z:n.pos.z});let r=this.engine;n.kind==="fire"?r.sparks.emit(n.pos.x,n.pos.y,n.pos.z,Math.random()-.5,.5,Math.random()-.5,.45,.6,1,.5,.15,{grow:-.8}):n.kind==="bolt"?r.sparks.emit(n.pos.x,n.pos.y,n.pos.z,0,0,0,.3,.3,.5,.8,1,{grow:-.6}):r.sparks.emit(n.pos.x,n.pos.y,n.pos.z,0,.2,0,.5,.35,.4,1,.6,{grow:-.5});let a=!1,o=n.pos.y<-60?Ue.y:Ye(n.pos.x,n.pos.z);if(n.friendly){for(let l of this.targets())if(n.pos.distanceTo(l.pos)<l.r+(n.kind==="fire"?.4:.2)){a=!0;break}}else n.pos.distanceTo(Ae.set(e.pos.x,e.pos.y+1,e.pos.z))<.8&&(a=!0,this.damagePlayer(n.dmg));if(!(n.target&&n.target.crystal)&&n.pos.y<o+.1&&!Zc(n.pos.x,n.pos.z,n.pos.y+2)&&(a=!0),a||n.life<=0){n.friendly?this.explode(n):r.sparks.burst(n.pos.x,n.pos.y,n.pos.z,14,3,.5,.3,.4,1,.6),this.scene.remove(n.sp);let l=Ne.lights.indexOf(n.light);l>=0&&Ne.lights.splice(l,1),n.light.on=!1,n.light.intensity=0,this.projs.splice(i,1)}}}explode(t){let e=this.engine,i=t.kind==="fire";i?(e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,70,7,.9,.55,1,.55,.15,{up:1.5,grav:3}),e.smoke.burst(t.pos.x,t.pos.y,t.pos.z,12,2,2,1.4,.2,.12,.1,{grow:2,alpha:.6}),this.cam.shake=Math.max(this.cam.shake,.35),this.audio.play("hit",{vol:1.2})):e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,18,4,.45,.3,.6,.85,1);let n=i?4.2:0;for(let r of this.targets()){let a=t.pos.distanceTo(r.pos);if(a<r.r+.6+n){let o=Math.round(t.dmg*(i?ge(1.25-a/(n*1.6),.4,1):1)*(.9+Math.random()*.2));if(r.crystal?this.hitCrystal(r.crystal,o):this.hitEnemy(r.ent,o,t.vel),!i)break}}}screen(t){return Ae.copy(t).project(this.camera),Ae.z>1?null:{x:(Ae.x+1)/2*innerWidth,y:(1-Ae.y)/2*innerHeight}}damagePlayer(t,e){let i=this.player,n=this.S;if(i.inv>0&&!e||this.mode==="dead"){if(i.roll&&!e&&(this._dodgeT||0)<=0){this._dodgeT=.5;let a=this.screen(Sn.set(i.pos.x,i.pos.y+2,i.pos.z));a&&this.ui.dmg(a.x,a.y,"Esquive !","miss")}return}this.hitStop=Math.max(this.hitStop||0,.05),n.hp-=t,i.inv=.6,i.lastHit=0,i.char.hit(),this.audio.play("hurt"),this.cam.shake=Math.max(this.cam.shake,.4),this.engine.post.grade.uHurt.value=.7;let r=this.screen(Sn.set(i.pos.x,i.pos.y+2,i.pos.z));r&&this.ui.dmg(r.x,r.y,"-"+Math.round(t),"bad"),n.hp<=0?(n.hp=0,this.die()):n.hp<n.maxHp*.45&&n.potions>0&&this.tip("potion",{touch:"Vie basse : touchez la fiole pour boire une potion de soin.",kbm:"Vie basse : appuyez sur R pour boire une potion de soin.",pad:"Vie basse : bouton RB pour boire une potion de soin."}),this.ui.stats(n)}die(){this.mode="dead",this.input.releaseLock(),this.audio.play("die"),this.after(.9,()=>this.ui.death(!0,this.bossActive?"Le Colosse vous a terrass\xE9\u2026 Sire Aldric vous rel\xE8ve au hameau.":"Les lanternes de Brumeval vous ram\xE8nent \xE0 la vie."))}async revive(){this.ui.death(!1),await this.ui.fade(!0);let t=this.S,e=this.player,i=this.A,n=[i.well,i.lhDoor,i.aldric.clone().add(_e(2,0,2)),i.zephyrin.clone().add(_e(-2.5,0,1)),i.gate.clone().add(_e(0,0,8))],r=n[0],a=1e9;for(let o of n){let l=o.distanceTo(e.pos);l<a&&(a=l,r=o)}this.bossActive&&(r=i.aldric.clone().add(_e(2,0,2)),this.resetBoss(!1)),e.inCave&&(this.setCave(!1),r=i.cave.clone().add(_e(-4.5,0,0))),e.pos.copy(r),e.pos.y=this.groundAt(r.x,r.z,r.y+2),e.vel.set(0,0,0),e.onTop=!1,t.hp=t.maxHp,t.mp=t.maxMp,t.gold=Math.floor(t.gold*.9);for(let o of this.enemies)o.alive&&o.state!=="idle"&&(o.state="idle");this.mode="play",this.ui.stats(t),this.ui.fade(!1)}tip(t,e){let i=this.S.flags.tips||(this.S.flags.tips={});if(i[t])return;i[t]=1;let n=this.input.lastDevice==="pad"?"pad":this.touch&&this.input.lastDevice!=="kbm"?"touch":"kbm";this.ui.toast(`<b>Astuce</b> \xB7 ${e[n]}`,8)}gainXP(t){let e=this.S;for(e.xp+=t;e.xp>=e.lvl*60;){e.xp-=e.lvl*60,e.lvl++,this.recalc(),e.hp=e.maxHp,e.mp=e.maxMp,this.ui.banner(`Niveau ${e.lvl}`,"Vie et magie augment\xE9es"),this.audio.play("levelup");let i=this.player.pos;this.engine.sparks.burst(i.x,i.y+1,i.z,60,4,1.6,.3,1,.85,.4,{up:3})}this.ui.stats(e)}addGold(t){this.S.gold+=t,this.audio.play("coin"),this.ui.stats(this.S)}useItem(t){let e=this.S;if(t==="potion"){if(e.potions<=0){this.ui.toast("Plus de potions de soin. Gaspard en vend \xE0 la forge.");return}if(e.hp>=e.maxHp){this.ui.toast("Vous \xEAtes d\xE9j\xE0 en pleine forme.");return}e.potions--,e.hp=Math.min(e.maxHp,e.hp+60)}else{if(e.ethers<=0){this.ui.toast("Plus d\u2019\xE9ther bleu.");return}e.ethers--,e.mp=Math.min(e.maxMp,e.mp+60)}this.audio.play("potion");let i=this.player.pos;this.engine.sparks.burst(i.x,i.y+1,i.z,30,2,1.2,.25,t==="potion"?1:.4,t==="potion"?.4:.6,t==="potion"?.5:1,{up:2}),this.ui.stats(e)}buy(t){let e=this.S,i=vh.find(a=>a.id===t);if(!i)return;let n=t==="staff"?e.staffLvl:t==="charm"?e.charmLvl:0;if(i.max&&n>=i.max)return;let r=i.price*(i.max?n+1:1);if(e.gold<r){this.ui.toast("Pas assez d\u2019or.");return}e.gold-=r,t==="potion"?e.potions++:t==="ether"?e.ethers++:t==="staff"?e.staffLvl++:t==="charm"&&(e.charmLvl++,this.recalc(),e.hp=e.maxHp),this.audio.play("coin"),this.ui.toast(`Achet\xE9 : <b>${i.name}</b>`),this.ui.stats(e),this.save()}buildEnemies(){let t=this.A;this.enemies=[],this.spawns=[{kind:"shade",c:t.cemetery,r:10,n:3,every:10},{kind:"shade",c:_e(vi.x,0,vi.z),r:16,n:4,every:40},{kind:"wisp",c:_e(20,0,145),r:35,n:3,every:45},{kind:"wisp",c:_e(-60,0,185),r:22,n:2,every:45},{kind:"wisp",c:_e(-130,0,De(-130)),r:18,n:2,every:50},{kind:"shade",c:_e(-92,0,2),r:14,n:2,every:50},{kind:"wisp",c:_e(110,0,-20),r:18,n:2,every:60},{kind:"wisp",c:_e(Ue.x+2,Ue.y,Ue.z),r:11,n:3,every:70,color:10779391}];for(let e of this.spawns)for(let i=0;i<e.n;i++)this.enemies.push(this.makeEnemy(e.kind,e))}makeEnemy(t,e,i=!1){let n=t==="shade"?new ch(i):new hh(e.color||7012304);this.scene.add(n.root);let r={kind:t,o:n,sp:e,elite:i,alive:!1,active:!1,pos:n.root.position,aim:_e(),r:t==="shade"?i?1.3:.85:.6,hp:0,max:0,state:"idle",t:0,cd:0,respawn:Math.random()*2,home:_e(),wander:_e(),hitT:0};return n.root.visible=!1,r}spawnEnemy(t,e=!1){let i=t.sp,n=this.player.pos;for(let r=0;r<8;r++){let a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*i.r,l=i.c.x+Math.cos(a)*o,c=i.c.z+Math.sin(a)*o;if(!e&&Math.hypot(l-n.x,c-n.z)<15)continue;let h=i.c.y+2;t.home.set(l,0,c),_o(t.home,.9,this.groundAt(l,c,h)+.6),t.home.y=this.groundAt(t.home.x,t.home.z,h),t.pos.copy(t.home),t.wander.copy(t.home);let d=1+(this.S.lvl-1)*.18;if(t.max=Math.round((t.kind==="shade"?t.elite?260:42:28)*d),t.hp=t.max,t.alive=!0,t.state="idle",t.o.root.visible=!0,t.o.root.scale.setScalar(t.elite?1.6:1),t.dying=0,t.cd=1,t.pos.distanceTo(n)<60){let u=t.kind==="shade"?[.5,.3,.9]:[.3,.9,.7];this.engine.smoke.burst(t.pos.x,t.pos.y+.6,t.pos.z,14,1.2,1.6,1.2,.08,.05,.14,{up:1.2,grow:1.4,alpha:.8}),this.engine.sparks.burst(t.pos.x,t.pos.y+1,t.pos.z,18,2.5,.8,.25,u[0],u[1],u[2],{up:1.5})}return!0}return!1}spawnGuardian(){let e={c:this.A.altar.clone().add(_e(4,0,3)),r:1,n:1,every:1e9},i=this.makeEnemy("shade",e,!0);i.guardian=!0,this.enemies.push(i),this.spawnEnemy(i,!0),i.state="chase",this.ui.toast("<b>Le Gardien des Ruines</b> surgit des t\xE9n\xE8bres !",5),this.audio.play("roar",{vol:.5})}hitEnemy(t,e,i){if(!t.alive||t.dying)return;t.hp-=e,t.hitT=.15,t.state==="idle"&&(t.state="chase");let n=this.screen(Sn.copy(t.aim).add(_e(0,.6,0)));n&&this.ui.dmg(n.x,n.y,String(e),e>40?"big":""),this.audio.play("hit",{vol:.8}),i&&!t.elite&&(Ae.copy(i).setY(0).normalize(),t.pos.addScaledVector(Ae,t.kind==="wisp"?1.2:.7)),t.hp<=0&&this.killEnemy(t)}killEnemy(t){t.dying=.5,t.alive=!1,this.hitStop=Math.max(this.hitStop||0,t.elite?.12:.05);let e=this.S,i=t.kind==="shade"?[.6,.4,1]:[.4,1,.7];this.engine.sparks.burst(t.aim.x,t.aim.y,t.aim.z,t.elite?90:40,4,1.4,.4,i[0],i[1],i[2],{up:2}),this.engine.smoke.burst(t.aim.x,t.aim.y,t.aim.z,10,1.5,2,1,.1,.06,.18,{grow:1.5,alpha:.8}),this.audio.play("die",{vol:.8}),this.gainXP(t.elite?80:t.kind==="shade"?16:12);let n=t.elite?60:3+Math.floor(Math.random()*6);this.addGold(n),t.kind==="shade"&&e.quests.shades&&!e.quests.shades.done&&(e.flags.shadeKills=(e.flags.shadeKills||0)+1,e.flags.shadeKills>=6&&e.quests.shades.step===0&&(e.quests.shades.step=1,this.ui.toast("Six Ombres dissip\xE9es ! Retournez voir Sire Aldric.",6),this.audio.play("quest"))),t.guardian&&(e.flags.guardian=!0,this.ui.banner("Gardien vaincu","La braise est \xE0 vous")),t.respawn=t.sp.every}updateEnemies(t){let e=this.player,i=this.mode==="play"&&!this.cutscene,n=0;for(let r of this.enemies){let a=r.pos.distanceTo(e.pos);if(r.active=a<85,!r.alive){if(r.dying>0){r.dying-=t,r.o.root.scale.setScalar(Math.max(.01,r.dying*2)*(r.elite?1.6:1)),r.o.root.position.y+=t*1.5,r.dying<=0&&(r.o.root.visible=!1);continue}if(r.guardian)continue;r.respawn-=t,r.respawn<=0&&r.sp.c.distanceTo(e.pos)<140&&!this.spawnEnemy(r)&&(r.respawn=2);continue}if(r.o.root.visible=r.active,!r.active)continue;let o=this.groundAt(r.pos.x,r.pos.z,r.pos.y+2),l=Ae.set(e.pos.x-r.pos.x,0,e.pos.z-r.pos.z),c=l.length(),h=!1;if(i&&this.mode!=="dead"){r.t-=t,r.cd-=t;let d=r.pos.distanceTo(r.home);if(r.state==="idle"){if(c<(r.kind==="wisp"?20:15)&&!e.onTop&&(r.state="chase",r.kind==="shade"&&this.audio.play("shade",{vol:.6}),this.tip("attack",{touch:"Touchez le gros bouton \xE9clair pour lancer un Trait d\u2019Astre : il vise tout seul.",kbm:"Clic gauche ou F : Trait d\u2019Astre. Il vise tout seul l\u2019ennemi le plus proche.",pad:"Bouton X : Trait d\u2019Astre. Il vise tout seul l\u2019ennemi le plus proche."})),r.t<=0){r.t=2+Math.random()*3;let x=Math.random()*6.28;r.wander.set(r.home.x+Math.cos(x)*5,0,r.home.z+Math.sin(x)*5)}let u=r.wander.x-r.pos.x,f=r.wander.z-r.pos.z,p=Math.hypot(u,f);p>.5&&(r.pos.x+=u/p*1*t,r.pos.z+=f/p*1*t,bn(r.o.root,Math.atan2(u,f),t,3))}else if(r.state==="chase")if(d>38||e.onTop||c>30)r.state="return";else if(r.kind==="shade")if(bn(r.o.root,Math.atan2(l.x,l.z),t,8),c>1.7){let u=r.elite?3.9:3.3;r.pos.x+=l.x/c*u*t,r.pos.z+=l.z/c*u*t}else r.cd<=0&&(r.state="windup",r.t=r.elite?.65:.55,this.tip("dodge",{touch:"L\u2019Ombre va frapper : touchez le bouton \xBB pour esquiver !",kbm:"L\u2019Ombre va frapper : appuyez sur C pour esquiver !",pad:"L\u2019Ombre va frapper : g\xE2chette LT pour esquiver !"}));else{bn(r.o.root,Math.atan2(l.x,l.z),t,6);let u=c>12?1:c<6?-1:0,f=Math.sin(this.engine.time*.7+r.home.x);r.pos.x+=(l.x/c*u*3+-l.z/c*f*2)*t,r.pos.z+=(l.z/c*u*3+l.x/c*f*2)*t,r.cd<=0&&c<22&&(r.cd=2.4+Math.random(),this.enemyShoot(r))}else if(r.state==="windup")h=!0,bn(r.o.root,Math.atan2(l.x,l.z),t,10),r.t<=0&&(c<(r.elite?3:2.4)&&this.damagePlayer(r.elite?22:12),this.engine.sparks.burst(r.aim.x+l.x/c,r.aim.y,r.aim.z+l.z/c,12,3,.4,.3,.6,.4,1),r.state="chase",r.cd=r.elite?1.1:1.3);else if(r.state==="return"){let u=r.home.x-r.pos.x,f=r.home.z-r.pos.z,p=Math.hypot(u,f);p<1?r.state="idle":(r.pos.x+=u/p*3.5*t,r.pos.z+=f/p*3.5*t,bn(r.o.root,Math.atan2(u,f),t,5)),r.hp=Math.min(r.max,r.hp+t*10),c<8&&(r.state="chase")}_o(r.pos,r.r*.6,o+.6)}if(r.pos.y=Be(r.pos.y,this.groundAt(r.pos.x,r.pos.z,r.pos.y+2)+(r.kind==="wisp"?2.2+Math.sin(this.engine.time*2+r.home.z)*.4:0),8,t),r.o.update(t,h),r.kind==="shade"&&a<45&&Math.random()<t*(r.elite?16:9)){let d=r.elite?1.6:1;this.engine.smoke.emit(r.pos.x+(Math.random()-.5)*.6*d,r.pos.y+.35*d,r.pos.z+(Math.random()-.5)*.6*d,0,.5,0,1.4,.7*d,.05,.03,.09,{grow:.9,alpha:.55,drag:.5})}if(r.hitT>0&&(r.hitT-=t,r.o.root.scale.setScalar((r.elite?1.6:1)*(1+r.hitT))),r.aim.set(r.pos.x,r.pos.y+(r.kind==="shade"?1.25*(r.elite?1.6:1):0),r.pos.z),r.hp<r.max&&a<28&&n<this.hpBars.length){let d=this.screen(Sn.copy(r.aim).add(_e(0,r.kind==="shade"?1.1*(r.elite?1.6:1):.7,0)));if(d){let u=this.hpBars[n++];u.d.style.display="block",u.d.style.left=d.x+"px",u.d.style.top=d.y+"px",u.f.style.width=r.hp/r.max*100+"%"}}}for(let r=n;r<this.hpBars.length;r++)this.hpBars[r].d.style.display="none"}buildBoss(){let t=new uh,e=zi,i=Ni;t.root.position.set(e.x,Ye(e.x,e.z)-1,e.z),t.root.rotation.y=Math.atan2(i.x-e.x,i.z-e.z),this.scene.add(t.root),this.colossus=t,this.bossActive=!1,this.arena=_e(i.x,Ye(i.x,i.z),i.z);{let r=this.engine.M,a=new ee,o=Math.atan2(e.x-i.x,e.z-i.z),l=[],c=[];for(let h=0;h<16;h++){let d=o+(h+.5)/16*Math.PI*2;if(Math.abs(Bn(d-o))<.45||Math.abs(Bn(d-o-Math.PI))<.3)continue;let f=19.5,p=i.x+Math.sin(d)*f,x=i.z+Math.cos(d)*f,m=Ye(p,x)-.3,g=3.2+h*7%5*.45,v=Ct(1.3,g,.8,{tile:1.6});if(v.rotateZ((h*5%7-3)*.03),v.rotateY(d),v.translate(p,m,x),l.push(v),h%4===1){let M=Ct(3.2,.6,.9,{tile:1.6});M.rotateY(d+Math.PI/2),M.translate(p,m+g,x),c.push(M)}Le(p,x,.75)}for(let h of[...l,...c]){let d=new Dt(h,r.hamlet);d.castShadow=!0,d.receiveShadow=!0,a.add(d)}for(let h=0;h<4;h++){let d=o+Math.PI/4+h*Math.PI/2,u=i.x+Math.sin(d)*15,f=i.z+Math.cos(d)*15,p=Ye(u,f),x=new Dt(Pe(.45,.18,1.2,8),r.iron);x.position.set(u,p,f),a.add(x);let m=Ve(u,p+1.8,f,10119935,5,11,.45,1.6);Ne.fires.push({x:u,y:p+1.25,z:f,kind:"purple",light:m}),Le(u,f,.5)}this.scene.add(a)}this.crystalMax=[480,360,360];let n=Ve(e.x,t.root.position.y+8,e.z,5939455,6,30,.1,4);this.bossLight=n}resetBoss(t){let e=this.colossus;if(e){this.bossActive=!1,e.state=t?"dead":"dormant",e.slam=null,e.aim=0,e.crystals.forEach((i,n)=>{i.alive=!t,i.hp=this.crystalMax[n],i.mesh.visible=!t}),!t&&this.S&&this.S.boss!=="dead"&&(this.S.boss="dormant");for(let i of this.enemies)i.bossAdd&&i.alive&&(i.alive=!1,i.o.root.visible=!1);this.ui.boss(!1),this.boss&&this.boss.strikes&&(this.boss.strikes.length=0)}}async startBoss(){let t=this.colossus;this.bossActive=!0,this.cutscene=!0,this.boss={t:0,next:4,strikes:[],phase2:!1,adds:0},t.crystals.forEach((n,r)=>{n.alive=!0,n.hp=this.crystalMax[r],n.mesh.visible=!0}),t.state="rising",this.audio.setMood("boss"),this.audio.play("roar"),this.ui.banner("Le Colosse Foudrepierre","s\u2019\xE9veille\u2026"),this.cam.shake=1.2,this.engine.flash=.5;let e=this.player,i=t.root.position;this.cam.yaw=Math.atan2(e.pos.x-i.x,e.pos.z-i.z),this.cam.pitch=.05,this.cam.idle=2;for(let n=0;n<6;n++)this.after(n*.5,()=>{this.bossActive&&(this.cam.shake=1,this.dust(this.colossus.root.position,14,10))});this.after(3.6,()=>{this.bossActive&&(t.state="fight",this.cutscene=!1,this.ui.boss(!0,1),this.ui.toast("Visez les <b>cristaux bleus</b> : sur son front et sur ses mains ! Esquivez ses mains et ses \xE9clairs.",7))})}dust(t,e,i){for(let n=0;n<e;n++){let r=Math.random()*6.28,a=Math.random()*i;this.engine.smoke.emit(t.x+Math.cos(r)*a,this.groundAt(t.x+Math.cos(r)*a,t.z+Math.sin(r)*a)+.5,t.z+Math.sin(r)*a,0,1.5+Math.random(),0,2.5,2.2,.32,.3,.38,{grow:2.5,alpha:.8,drag:.6})}}hitCrystal(t,e){if(!t.alive||this.colossus.state!=="fight")return;t.hp-=e;let i=this.screen(t.wp);if(i&&this.ui.dmg(i.x,i.y,String(e),"big"),this.audio.play("crit",{vol:.7}),this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,16,5,.6,.35,.6,.9,1),t.hp<=0){t.alive=!1,t.mesh.visible=!1,this.hitStop=.14,this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,120,9,1.6,.5,.6,.9,1,{up:1}),this.audio.play("crystal"),this.audio.play("roar",{vol:.7}),this.cam.shake=.9,this.engine.post.grade.uFlash.value=.4,this.boss.next=Math.max(this.boss.next,2.5);let n=this.colossus.crystals.filter(r=>r.alive).length;n===0?this.bossDefeated():this.ui.toast(`Cristal bris\xE9 ! Encore ${n}.`)}this.updateBossBar()}updateBossBar(){let e=this.colossus.crystals.reduce((n,r,a)=>n+Math.max(0,r.alive?r.hp:0),0),i=this.crystalMax.reduce((n,r)=>n+r,0);this.ui.boss(this.bossActive,e/i)}async bossDefeated(){let t=this.colossus,e=this.S;t.state="dead",t.slam=null,this.bossActive=!1,e.boss="dead",e.quests.main4&&(e.quests.main4.done=!0),this.ui.boss(!1),this.audio.play("thunder"),this.audio.setMood("victory"),this.engine.post.grade.uFlash.value=1,this.cam.shake=1.4;for(let i of this.enemies)i.bossAdd&&i.alive&&this.killEnemy(i);this.boss.strikes.length=0,this.gainXP(250),this.addGold(150),this.ui.banner("Victoire !","Le Colosse Foudrepierre se rendort"),this.calmSky=!0,Gn.set(Ao,this.snapshot()),this.after(6.5,()=>{this.mode="ending",this.input.releaseLock(),this.ui.el.banner.classList.remove("on"),this.ui.ending(!0)})}updateBoss(t){let e=this.colossus,i=this.player,n=this.S;if(Ls.set(i.pos.x,i.pos.y+1.5,i.pos.z),e.update(t,this.bossActive?Ls:null),Object.assign(this.bossLight,{intensity:e.state==="dormant"?1.5:e.state==="dead"?0:7}),this.calmSky){let c=this.engine.sky.uniforms.uCalm;c.value=Math.min(1,c.value+t*.2)}let r=n.quests.main4;if(!this.bossActive&&n.boss!=="dead"&&r&&r.step===1&&this.mode==="play"&&i.pos.distanceTo(this.arena)<24&&this.startBoss(),!this.bossActive||this.cutscene||this.mode!=="play")return;if(i.pos.distanceTo(this.arena)>70){this.resetBoss(!1),this.audio.setMood("dark"),this.ui.toast("Le Colosse retombe dans sa torpeur\u2026");return}let a=this.boss;a.t+=t;let o=e.crystals.filter(c=>c.alive).length,l=o<=1;if(e.slam){let c=e.slam;c.t+=t,c.t<1.2&&(e.slamPoint(c.side,c.p),c.p.y=this.groundAt(c.p.x,c.p.z),c.ring.g.position.set(c.p.x,c.p.y+.15,c.p.z)),!c.hit&&c.t>=1.45&&(c.hit=!0,this.audio.play("slam"),this.cam.shake=1.1,this.dust(c.p,26,6),this.engine.sparks.burst(c.p.x,c.p.y+.5,c.p.z,50,8,.8,.35,.4,.7,1,{flat:!0}),i.pos.distanceTo(c.p)<5.8&&i.pos.y<c.p.y+2.2&&this.damagePlayer(28)),c.t>=2.9&&(e.slam=null,e.aim=0)}for(let c=a.strikes.length-1;c>=0;c--){let h=a.strikes[c];if(h.t-=t,h.t<=0){let d=this.boltMeshes.find(u=>!u.m.visible)||this.boltMeshes[0];d.m.position.set(h.p.x,h.p.y,h.p.z),d.m.rotation.y=Math.random()*6,d.m.visible=!0,d.t=.3,d.m.material.opacity=1,this.engine.flash=Math.max(this.engine.flash,.3),this.engine.post.grade.uFlash.value=Math.max(this.engine.post.grade.uFlash.value,.08),this.audio.play("thunder",{vol:.6}),this.engine.sparks.burst(h.p.x,h.p.y+.3,h.p.z,40,7,.6,.35,.6,.8,1,{up:2}),Math.hypot(i.pos.x-h.p.x,i.pos.z-h.p.z)<2.7&&this.damagePlayer(22),a.strikes.splice(c,1)}}if(a.next-=t,a.next<=0&&!e.slam){a.next=l?2.3:3.2;let c=Math.random();if(o<3&&a.adds<(3-o)*2&&c<.25){for(let h=0;h<2;h++){let d=Math.random()*6.28,u={c:this.arena.clone().add(_e(Math.cos(d)*14,0,Math.sin(d)*14)),r:3,n:1,every:1e9},f=this.makeEnemy("shade",u);f.bossAdd=!0,this.enemies.push(f),this.spawnEnemy(f,!0),f.state="chase",this.engine.sparks.burst(u.c.x,u.c.y+1,u.c.z,30,3,1,.4,.6,.4,1),a.adds++}this.ui.toast("Le Colosse appelle les Ombres !")}else if(c<.62){e.rise.updateMatrixWorld(!0);let d=e.rise.worldToLocal(Ae.copy(i.pos)).x>=0?1:-1;e.aim=-d*Math.atan2(8,12.9);let u=e.slamPoint(d,_e());e.slam={side:d,t:0,p:u,hit:!1,ring:this.showRing(u.x,this.groundAt(u.x,u.z),u.z,5.8,1.45,16738874)},this.audio.play("roar",{vol:.35})}else{let h=l?5:3;for(let d=0;d<h;d++){let u=Math.random()*6.28,f=d===0?0:2.5+Math.random()*5,p=i.pos.x+Math.cos(u)*f,x=i.pos.z+Math.sin(u)*f,m=this.groundAt(p,x),g=1.1+d*.18;this.showRing(p,m,x,2.7,g,6994175),a.strikes.push({p:_e(p,m,x),t:g})}}}}buildFestival(){let e=new Float32Array(330),i=new Float32Array(110);for(let o=0;o<110;o++)e[o*3]=-48+Math.random()*96,e[o*3+1]=4+1.5,e[o*3+2]=-75+Math.random()*120,i[o]=Math.random();let n=new pe;n.setAttribute("position",new de(e,3)),n.setAttribute("phase",new de(i,1));let r=new Ce({uniforms:{uTime:{value:0},uScale:{value:600},uOn:{value:0}},vertexShader:`attribute float phase; uniform float uTime, uScale, uOn; varying float vA, vF;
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
        }`,transparent:!0,depthWrite:!1,blending:Ke}),a=new vs(n,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=6,this.scene.add(a),this.fest={pts:a,mat:r,fwT:1.5},this.rockets=[]}launchFirework(){let t=Math.random()<.6,e=-40+Math.random()*80,i=t?-200+Math.random()*80:-70+Math.random()*70,n=[[1,.72,.28],[.45,.72,1],[1,.42,.78],[.5,1,.62],[.8,.55,1]];this.rockets.push({x:e,z:i,y:t?16:6,y1:t?46+Math.random()*22:30+Math.random()*16,vy:34,col:n[Math.floor(Math.random()*n.length)],col2:n[Math.floor(Math.random()*n.length)]});let r=Math.hypot(e-this.player.pos.x,i-this.player.pos.z);r<160&&this.audio.play("fwLaunch",{vol:Math.max(.15,1-r/160)})}updateFestival(t){let e=this.fest,i=e.mat.uniforms,n=!!(this.S&&this.S.boss==="dead");i.uOn.value=Be(i.uOn.value,n?1:0,.6,t),i.uTime.value=this.engine.time,i.uScale.value=(this.engine.viewH||720)/(2*Math.tan(ss.degToRad(this.camera.fov/2))),e.pts.visible=i.uOn.value>.01;let r=this.engine,a=this.player.pos;for(let o=this.rockets.length-1;o>=0;o--){let l=this.rockets[o];if(l.y+=l.vy*t,l.vy*=1-t*.4,r.sparks.emit(l.x+(Math.random()-.5)*.3,l.y,l.z+(Math.random()-.5)*.3,0,-2,0,.6,.5,1,.7,.35,{grav:2}),l.y>=l.y1||l.vy<6){let[c,h,d]=l.col,[u,f,p]=l.col2;r.sparks.burst(l.x,l.y,l.z,110,16,2.4,1.3,c,h,d,{grav:3.5,drag:.9}),r.sparks.burst(l.x,l.y,l.z,50,8,1.8,.9,u,f,p,{grav:2.5,drag:.6});let x=Math.hypot(l.x-a.x,l.z-a.z);x<200&&this.audio.play("fwBoom",{vol:Math.max(.12,1-x/200)}),this.engine.flash=Math.max(this.engine.flash,.12),this.rockets.splice(o,1)}}!n||this.mode==="title"||Math.hypot(a.x,a.z+30)>190||(e.fwT-=t,e.fwT<=0&&(e.fwT=1.4+Math.random()*2.4,this.launchFirework()))}updateRegion(t){if(this._regT=(this._regT||0)-t,this._regT>0)return;this._regT=.5;let e=this.player.pos,i=this.S,n=this.player.inCave?E_:$u.find(l=>l.test(e.x,e.z));if(n&&n!==this.region&&(this.region=n,this.ui.region(n.name),!i.seen[n.id]&&this.mode==="play"&&(i.seen[n.id]=!0,this.ui.banner(n.name,A0[n.id]||"")),!this.bossActive&&this.mode!=="ending"&&!this.calmSky?this.audio.setMood(n.mood):this.calmSky&&!this.bossActive&&this.audio.setMood(n.id==="village"?"victory":n.mood==="dark"?"mystic":n.mood)),this.player.inCave){this.audio.setEnv({water:.22,sea:0,crickets:0,fire:0,wind:.08}),Math.random()<.45&&this.audio.play("drip",{vol:.5+Math.random()*.5});return}let r=De(e.x),a=Math.abs(e.z-r),o=0;for(let l of Ne.fires){let c=Math.hypot(l.x-e.x,l.z-e.z);c<14&&(o=Math.max(o,1-c/14))}this.audio.setEnv({water:e.x>me.w0-10&&e.x<me.e0+10?ge(1-a/30,0,1):0,sea:ge(1-($i(e.z)-e.x)/70,0,1),crickets:n&&["village","grove","forest","hills","west"].includes(n.id)?.7:.15,fire:o,wind:ge(.3+(e.y-4)/40,.2,1)})}mapMarkers(t=!1){let e=[],i=this.S,n=this.questPos();n&&e.push({x:n.x,z:n.z,type:"quest",edge:!0});for(let r of this.npcs)r.id!=="villager"&&e.push({x:r.pos.x,z:r.pos.z,color:"#f6c770",r:4});if(!t)for(let r of this.enemies)r.alive&&r.active&&e.push({x:r.pos.x,z:r.pos.z,color:"#c86aff",r:3.5});for(let r of this.items)r.shard&&r.obj.visible&&(t||r.pos.distanceTo(this.player.pos)<60)&&e.push({x:r.pos.x,z:r.pos.z,color:"#9fd2ff",r:3});return i.boss!=="dead"&&e.push({x:zi.x,z:zi.z,color:"#5a9bff",r:5}),i.seen.cave&&e.push({x:this.A.cave.x,z:this.A.cave.z,color:"#a47aff",r:4}),e}questPos(){let t=this.S,e=this.player.pos,i=this.trackedQuest();if(!i)return null;if(i==="intro")return this.npcs.find(o=>o.id==="lucien").pos;let n=S0(t,i),r=this.npcs.find(o=>o.id===n);if(r)return r.pos;let a=o=>{let l=null,c=1e9;for(let h of o){let d=h.distanceTo(e);d<c&&(c=d,l=h)}return l};return n==="mushNext"?a(this.items.filter(o=>o.id.startsWith("mush")&&!t.picked[o.id]).map(o=>o.pos))||this.A.zephyrin:n==="henNext"?a(this.hens.filter(o=>!o.caught&&!o.yard).map(o=>o.pos)):n==="shardNext"?a(this.items.filter(o=>o.shard&&!t.picked[o.id]).map(o=>o.pos)):n==="lhTop"?this.player.onTop?this.A.lhTop:this.A.lhDoor:this.A[n]||null}trackedQuest(){let t=this.S.quests;if(!t.main1)return"intro";for(let e of["main1","main2","main3","main4"])if(t[e]&&!t[e].done)return e;for(let e of["hens","cat","shades","shards"])if(t[e]&&!t[e].done)return e;return null}updateTracker(){let t=this.trackedQuest();if(!t){this.ui.tracker(null);return}let e=t==="intro"?"Prologue":Is[t].title,i=t==="intro"?"Trouver Lucien le Barde pr\xE8s de la place du march\xE9":xh(this.S,t),n=this.questPos(),r=this.player.pos;if(!n){this.ui.tracker(e,i,null,0);return}let a=n.x-r.x,o=n.z-r.z,l=this.cam.yaw,c=a*Math.cos(l)-o*Math.sin(l),h=a*Math.sin(l)+o*Math.cos(l);this.ui.tracker(e,i,Math.atan2(c,-h),Math.hypot(a,o))}openPanel(t){this.ui.inDialog||(this.input.releaseLock(),this.mode==="play"&&(this.mode="panel"),this.ui.openPanel(t,this))}closePanel(){this.ui.closePanel(),this.mode==="panel"&&(this.mode="play")}setSetting(t,e){this.settings[t]=e,t==="sens"&&(this.input.sens=e),t==="invertY"&&(this.input.invertY=e),Gn.set(wo,this.settings)}setVolume(t,e){this.settings.vol[t]=e,this.audio.setVolumes(this.settings.vol),Gn.set(wo,this.settings)}setQuality(t){this.settings.quality=t,Gn.set(wo,this.settings),this.engine.setQuality(t),this.ui.toast(`Qualit\xE9 graphique : <b>${["Basse","Moyenne","Haute"][t]}</b>`)}fullscreen(){try{let t=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let e=t.requestFullscreen||t.webkitRequestFullscreen;if(!e)throw new Error("x");let i=e.call(t);i&&i.catch&&i.catch(()=>this.ui.toast("Plein \xE9cran indisponible ici."))}}catch{this.ui.toast("Plein \xE9cran indisponible ici.")}}resetGame(){Gn.del(Ao),this.S=_h(),this.calmSky=!1,this.applyState(),this.closePanel(),this.ui.toast("Nouvelle partie commenc\xE9e."),this.save()}setFP(t,e){this.fp=t,this.settings.fp!==t&&(this.settings.fp=t,Gn.set(wo,this.settings)),document.getElementById("bView").classList.toggle("on",t),this.camera.fov=t?72:62,this.camera.updateProjectionMatrix(),t?this.cam.pitch=.06:(this.cam.dist=Math.max(this.cam.dist,3.6),this.cam.pitch=.25,this.cam.cur=1.6),e||(this.ui.toast(t?"Vue \xE0 la <b>premi\xE8re personne</b>":"Vue \xE0 la <b>troisi\xE8me personne</b>",2.5),this.audio.play("ui"))}buildViewmodel(){let t=this.camera,e=new ee;this.scene.add(t);let i=(l,c,h)=>{let d=new Dt(l,c);return d.renderOrder=h,d.frustumCulled=!1,e.add(d),d},n=l=>new Je({depthTest:!1,...l}),r=n({color:5913124,roughness:.75}),a=n({color:13148240,roughness:.35,metalness:.8});i(new wi(.06,.075,.34,10).rotateX(1.25).translate(.035,-.25,.12),n({color:2831718,roughness:.9}),59),i(new wi(.016,.023,.95,8).translate(0,-.2,0),r,60),i(new Ri(.034,.009,6,16).rotateX(Math.PI/2).translate(0,.27,0),a,61);for(let l=0;l<3;l++){let c=l*2.1;i(new Ai(.011,.09,5).rotateZ(Math.cos(c)*.25).rotateX(Math.sin(c)*.25).translate(Math.cos(c)*.03,.31,Math.sin(c)*.03),r,61)}let o=i(new Oi(.036,0).scale(1,1.6,1).translate(0,.36,0),new Ee({color:new yt(.5,.85,1.4),depthTest:!1}),62);i(new ri(.052,12,9).scale(1.05,1.25,.95).translate(.004,-.12,.012),n({color:2761270,roughness:.85}),63),e.position.set(.31,-.47,-.62),e.rotation.set(-.12,0,.22),e.visible=!1,t.add(e),this.vm={g:e,crystal:o,base:e.position.clone(),kick:0}}updateViewmodel(t){let e=this.vm,i=this.player,n=this.fp&&["play","dialog","dead","panel"].includes(this.mode);if(e.g.visible=n&&!i.blink,!n)return;let r=i.grounded?Math.min(1,Math.hypot(i.vel.x,i.vel.z)/4.4):0,a=i.char.phase;e.kick=Be(e.kick,0,9,t),e.g.position.set(e.base.x+Math.cos(a)*.012*r,e.base.y+Math.abs(Math.sin(a))*.016*r-e.kick*.03,e.base.z+e.kick*.09),e.g.rotation.x=-.12-e.kick*.3,e.crystal.scale.setScalar(1+e.kick*.7)}togglePhoto(t){if(t!==(this.mode==="photo")&&!(t&&this.mode!=="play"))if(this.mode=t?"photo":"play",t&&this.fp?(this._fpPhoto=!0,this.setFP(!1,!0)):!t&&this._fpPhoto&&(this._fpPhoto=!1,this.setFP(!0,!0)),document.body.classList.toggle("photo",t),document.getElementById("photoUI").classList.toggle("hide",!t),this.input.photo=t,this.input.joyReset(),t){this.input.releaseLock(),this._photoDist=this.cam.dist;let e=document.getElementById("photoHint");e.classList.remove("fade"),clearTimeout(this._photoT),this._photoT=setTimeout(()=>e.classList.add("fade"),3500),this.audio.play("ui")}else this.cam.dist=Math.min(this._photoDist||6,11)}after(t,e){this.timers.push({t,fn:e})}runTimers(t){for(let e=this.timers.length-1;e>=0;e--){let i=this.timers[e];i.t-=t,i.t<=0&&(this.timers.splice(e,1),i.fn())}}frame(t){let e=this.engine,i=this.input.poll();this.hitStop>0&&(this.hitStop-=t,t*=.12),this._dodgeT>0&&(this._dodgeT-=t),this.runTimers(t);let n=i.actions;if(this.mode==="title")this.updateTitleCam(t);else if(this.mode!=="loading"){if(this.mode==="dialog"){(n.has("interact")||n.has("jump")||n.has("attack"))&&this.ui.advance();for(let[c,h]of[["Digit1",0],["Digit2",1],["Digit3",2]])this.input.keys.has(c)&&(this.ui.choiceKey(h),this.input.keys.delete(c))}else if(this.mode==="panel")(n.has("menu")||n.has("journal")||n.has("map")||n.has("inventory"))&&this.closePanel();else if(this.mode==="photo")(n.has("menu")||n.has("photo")||n.has("interact"))&&this.togglePhoto(!1);else if(this.mode==="play"){n.has("view")&&this.setFP(!this.fp),n.has("photo")?this.togglePhoto(!0):n.has("menu")?this.openPanel("journal"):n.has("journal")?this.openPanel("journal"):n.has("map")?this.openPanel("map"):n.has("inventory")&&this.openPanel("inventory"),!this.cutscene&&!this.player.roll&&((n.has("attack")||i.holdAttack&&this.player.cd<=0)&&this.cast("bolt"),n.has("spell")&&this.cast("fire"),n.has("nova")&&this.castNova(),n.has("potion")&&this.useItem("potion"));let c=this.findInteraction();this.curInt=c,this.ui.prompt(c?c.label:null,this.touch?"\u25C6":"E"),n.has("interact")&&c&&this.interact(c)}this.mode!=="play"&&this.ui.prompt(null),this.updatePlayer(t,i),this.updateCamera(t,i),this.updateViewmodel(t);let l=this.mode==="play"||this.mode==="dead";l?(this.updateEnemies(t),this.updateProjectiles(t),this.updateBoss(t)):(this.mode==="dialog"||this.mode==="ending")&&this.updateBoss(0),this.updateRings(l?t:0),this.updateRegion(t),this.updateTracker(),this.S.time+=t,this._saveT=(this._saveT||0)+t,this._saveT>15&&(this._saveT=0,this.save()),this._statT=(this._statT||0)+t,this._statT>.25&&(this._statT=0,this.ui.stats(this.S),this.ui.minimap(this)),e.adaptResolution(t)}if(this.updateNPCs(t),this.updateBubbles(t),this.updateFestival(this.mode==="photo"?0:t),this.updateItems(t),this.player.inCave){let l=this.cave;l.lake.uniforms.uTime.value=e.time,l.book.position.y=Ue.y+1.75+Math.sin(e.time*1.5)*.08,l.book.rotation.y+=t*.4}let r=this.world.extras.gate;r&&r.target!==void 0&&(r.port.position.y=Be(r.port.position.y,r.y0+r.target,.9,t),r.dark.visible=r.port.position.y-r.y0<3),this.lh&&this.lh.g.visible&&(this.lh.beams.rotation.y+=t*.6);let a=e.post.grade;a.uHurt.value=Math.max(0,a.uHurt.value-t*1.5),a.uFlash.value=Math.max(0,a.uFlash.value-t*1.8),e.flash=Math.max(0,e.flash-t*2);let o=this.mode==="title"?this.camera.position:this.player.pos;e.update(t,o),e.render(t),this.ui.update(t),this.audio.update(t),this.input.clearActions()}};var T_=new Mh;T_.boot().catch(s=>{console.error(s);let t=document.getElementById("ldTxt");t&&(t.textContent="Le grimoire refuse de s\u2019ouvrir : "+(s&&s.message?s.message:s)+". Essayez de recharger la page, ou de baisser la qualit\xE9 graphique.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

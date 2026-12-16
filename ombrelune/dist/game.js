(()=>{var um=Object.defineProperty;var dm=(s,t)=>{for(var e in t)um(s,e,{get:t[e],enumerable:!0})};var Cf=0,Su=1,Pf=2;var fr=1,Lf=2,aa=3,Vs=0,cn=1,ze=2,xs=0,Ws=1,Qe=2,Eu=3,wu=4,If=5;var pr=100,Df=101,Nf=102,Uf=103,Ff=104,zf=200,Of=201,Bf=202,kf=203,Tu=204,Au=205,Hf=206,Gf=207,Vf=208,Wf=209,Xf=210,qf=211,Yf=212,Zf=213,$f=214,Al=0,Rl=1,Cl=2,Xr=3,Pl=4,Ll=5,Il=6,Dl=7,Ru=0,Jf=1,Kf=2,Zi=0,yo=1,_o=2,Mo=3,mr=4,bo=5,So=6,Eo=7;var Cu=300,gr=301,oa=302,ac=303,oc=304,zs=1e3,Oi=1001,Nl=1002,Rn=1003,jf=1004;var wo=1005;var Ln=1006,lc=1007;var vs=1008;var Qn=1009,Pu=1010,Lu=1011,la=1012,cc=1013,Ci=1014,mi=1015,bn=1016,hc=1017,uc=1018,xr=1020,Iu=35902,Du=35899,Nu=1021,Uu=1022,Pi=1023,ps=1026,ys=1027,dc=1028,fc=1029,Xs=1030,pc=1031;var mc=1033,To=33776,Ao=33777,Ro=33778,Co=33779,gc=35840,xc=35841,vc=35842,yc=35843,_c=36196,Mc=37492,bc=37496,Sc=37488,Ec=37489,Po=37490,wc=37491,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Lc=37813,Ic=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,zc=37819,Oc=37820,Bc=37821,kc=36492,Hc=36494,Gc=36495,Vc=36283,Wc=36284,Lo=36285,Xc=36286;var Ba=2300,Ul=2301,wl=2302,uu=2303,du=2400,fu=2401,pu=2402;var Qf=3200;var qc=0,tp=1,Li="",rn="srgb",ka="srgb-linear",Ha="linear",Oe="srgb";var Tl=7680;var ep=519,np=512,ip=513,sp=514,Fu=515,rp=516,ap=517,zu=518,Ou=519,Bu=35044,ca=35048;var ku="300 es",pi=2e3,qr=2001;function fm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function op(){let s=Ga("canvas");return s.style.display="block",s}var Xd={},Yr=null;function Va(...s){let t="THREE."+s.shift();Yr?Yr("log",t,...s):console.log(t,...s)}function lp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=lp(s);let t="THREE."+s.shift();if(Yr)Yr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=lp(s);let t="THREE."+s.shift();if(Yr)Yr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Na(...s){let t=s.join(" ");t in Xd||(Xd[t]=!0,se(...s))}function cp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hp={[Al]:Al,[Cl]:Il,[Pl]:Pl,[Xr]:Ll,[Rl]:Rl,[Il]:Cl,[Dl]:Dl,[Ll]:Xr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Ua=Math.PI/180,Zr=180/Math.PI;function _s(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Me(s,t,e){return Math.max(t,Math.min(e,s))}function Hu(s,t){return(s%t+t)%t}function mm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function gm(s,t,e){return s!==t?(e-s)/(t-s):0}function Fa(s,t,e){return(1-e)*s+e*t}function xm(s,t,e,n){return Fa(s,t,1-Math.exp(-e*n))}function vm(s,t=1){return t-Math.abs(Hu(s,t*2)-t)}function ym(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function _m(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bm(s,t){return s+Math.random()*(t-s)}function Sm(s){return s*(.5-Math.random())}function Em(s){s!==void 0&&(qd=s);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wm(s){return s*Ua}function Tm(s){return s*Zr}function Am(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Rm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Gu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cm(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(s,t){if(t.constructor===Float32Array)return s;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Wu(s,t){if(t.constructor===Float32Array)return s;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ms={DEG2RAD:Ua,RAD2DEG:Zr,generateUUID:_s,clamp:Me,euclideanModulo:Hu,mapLinear:mm,inverseLerp:gm,lerp:Fa,damp:xm,pingpong:vm,smoothstep:ym,smootherstep:_m,randInt:Mm,randFloat:bm,randFloatSpread:Sm,seededRandom:Em,degToRad:wm,radToDeg:Tm,isPowerOfTwo:Am,ceilPowerOfTwo:Rm,floorPowerOfTwo:Gu,setQuaternionFromProperEuler:Cm,normalize:Wu,denormalize:Vu},Ju=class Ju{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ju.prototype.isVector2=!0;var ct=Ju,In=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(u!==g||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);x=Math.sin(x*v)/b,o=Math.sin(o*v)/b,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+g*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ku=class Ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ku.prototype.isVector3=!0;var O=Ku,Hh=new O,Yd=new In,ju=class ju{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],g=i[0],m=i[3],x=i[6],v=i[1],b=i[4],_=i[7],E=i[2],S=i[5],y=i[8];return r[0]=a*g+o*v+l*E,r[3]=a*m+o*b+l*S,r[6]=a*x+o*_+l*y,r[1]=c*g+h*v+u*E,r[4]=c*m+h*b+u*S,r[7]=c*x+h*_+u*y,r[2]=d*g+f*v+p*E,r[5]=d*m+f*b+p*S,r[8]=d*x+f*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return Na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return Na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ju.prototype.isMatrix3=!0;var le=ju,Gh=new le,Zd=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let s={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(i.r=Wr(i.r),i.g=Wr(i.g),i.b=Wr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Ha:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ka]:{primaries:t,whitePoint:n,transfer:Ha,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var Te=Pm();function fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Tr,Fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Ga("canvas")),Tr.width=t.width,Tr.height=t.height;let i=Tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,$r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Vh(i[a].image)):r.push(Vh(i[a]))}else r=Vh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Im=0,Wh=new O,Wn=class s extends ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Oi,i=Oi,r=Ln,a=vs,o=Pi,l=Qn,c=s.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=_s(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Cu;Wn.DEFAULT_ANISOTROPY=1;var Qu=class Qu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,E=(x+1)/2,S=(h+d)/4,y=(u+g)/4,M=(p+m)/4;return b>_&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=y/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=y/r,i=M/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qu.prototype.isVector4=!0;var tn=Qu,zl=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wa=class extends Wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rc=class rc{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,g,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d+g*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dm,t,Nm)}lookAt(t,e,n){let i=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Is.crossVectors(n,ri),Is.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Is.crossVectors(n,ri)),Is.normalize(),Ko.crossVectors(ri,Is),i[0]=Is.x,i[4]=Ko.x,i[8]=ri.x,i[1]=Is.y,i[5]=Ko.y,i[9]=ri.y,i[2]=Is.z,i[6]=Ko.z,i[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],b=n[7],_=n[11],E=n[15],S=i[0],y=i[4],M=i[8],R=i[12],w=i[1],T=i[5],C=i[9],F=i[13],L=i[2],z=i[6],B=i[10],k=i[14],V=i[3],G=i[7],Y=i[11],$=i[15];return r[0]=a*S+o*w+l*L+c*V,r[4]=a*y+o*T+l*z+c*G,r[8]=a*M+o*C+l*B+c*Y,r[12]=a*R+o*F+l*k+c*$,r[1]=h*S+u*w+d*L+f*V,r[5]=h*y+u*T+d*z+f*G,r[9]=h*M+u*C+d*B+f*Y,r[13]=h*R+u*F+d*k+f*$,r[2]=p*S+g*w+m*L+x*V,r[6]=p*y+g*T+m*z+x*G,r[10]=p*M+g*C+m*B+x*Y,r[14]=p*R+g*F+m*k+x*$,r[3]=v*S+b*w+_*L+E*V,r[7]=v*y+b*T+_*z+E*G,r[11]=v*M+b*C+_*B+E*Y,r[15]=v*R+b*F+_*k+E*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],m=t[11],x=t[15],v=l*f-c*d,b=o*f-c*u,_=o*d-l*u,E=a*f-c*h,S=a*d-l*h,y=a*u-o*h;return e*(g*v-m*b+x*_)-n*(p*v-m*E+x*S)+i*(p*b-g*E+x*y)-r*(p*_-g*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=e*o-n*a,b=e*l-i*a,_=e*c-r*a,E=n*l-i*o,S=n*c-r*o,y=i*c-r*l,M=h*g-u*p,R=h*m-d*p,w=h*x-f*p,T=u*m-d*g,C=u*x-f*g,F=d*x-f*m,L=v*F-b*C+_*T+E*w-S*R+y*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*F-l*C+c*T)*z,t[1]=(i*C-n*F-r*T)*z,t[2]=(g*y-m*S+x*E)*z,t[3]=(d*S-u*y-f*E)*z,t[4]=(l*w-a*F-c*R)*z,t[5]=(e*F-i*w+r*R)*z,t[6]=(m*_-p*y-x*b)*z,t[7]=(h*y-d*_+f*b)*z,t[8]=(a*C-o*w+c*M)*z,t[9]=(n*w-e*C-r*M)*z,t[10]=(p*S-g*_+x*v)*z,t[11]=(u*_-h*S-f*v)*z,t[12]=(o*R-a*T-l*M)*z,t[13]=(e*T-n*R+i*M)*z,t[14]=(g*b-p*E-m*v)*z,t[15]=(h*E-u*b+d*v)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,g=a*h,m=a*u,x=o*u,v=l*c,b=l*h,_=l*u,E=n.x,S=n.y,y=n.z;return i[0]=(1-(g+x))*E,i[1]=(f+_)*E,i[2]=(p-b)*E,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+x))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+b)*y,i[9]=(m-v)*y,i[10]=(1-(d+g))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ar.set(i[0],i[1],i[2]).length(),o=Ar.set(i[4],i[5],i[6]).length(),l=Ar.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===pi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===qr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rc.prototype.isMatrix4=!0;var me=rc,Ar=new O,bi=new me,Dm=new O(0,0,0),Nm=new O(1,1,1),Is=new O,Ko=new O,ri=new O,Jd=new me,Kd=new In,Ti=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,jd=new O,Rr=new In,os=new me,jo=new O,Ea=new O,Fm=new O,zm=new In,Qd=new O(1,0,0),tf=new O(0,1,0),ef=new O(0,0,1),nf={type:"added"},Om={type:"removed"},Cr={type:"childadded",child:null},Xh={type:"childremoved",child:null},pn=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Ti,n=new In,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new le}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Ea,jo,this.up):os.lookAt(jo,Ea,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),Rr.setFromRotationMatrix(os),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Om),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,Fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new O(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function qh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Te.workingColorSpace){if(t=Hu(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qh(a,r,t+1/3),this.g=qh(a,r,t),this.b=qh(a,r,t-1/3)}return Te.colorSpaceToWorking(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Te.workingToColorSpace(On.copy(this),t),Math.round(Me(On.r*255,0,255))*65536+Math.round(Me(On.g*255,0,255))*256+Math.round(Me(On.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(On.copy(this),e);let n=On.r,i=On.g,r=On.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=rn){Te.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,i=On.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Qo);let n=Fa(Ds.h,Qo.h,e),i=Fa(Ds.s,Qo.s,e),r=Fa(Ds.l,Qo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new pt;pt.NAMES=up;var qa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new O,ls=new O,Yh=new O,cs=new O,Pr=new O,Lr=new O,sf=new O,Zh=new O,$h=new O,Jh=new O,Kh=new tn,jh=new tn,Qh=new tn,ds=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Si.subVectors(t,e),i.cross(Si);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Si.subVectors(i,e),ls.subVectors(n,e),Yh.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(ls),l=Si.dot(Yh),c=ls.dot(ls),h=ls.dot(Yh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Kh.setScalar(0),jh.setScalar(0),Qh.setScalar(0),Kh.fromBufferAttribute(t,e),jh.fromBufferAttribute(t,n),Qh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Kh,r.x),a.addScaledVector(jh,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(t,e,n,i){return Si.subVectors(n,e),ls.subVectors(t,e),Si.cross(ls).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Si.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Pr.subVectors(i,n),Lr.subVectors(r,n),Zh.subVectors(t,n);let l=Pr.dot(Zh),c=Lr.dot(Zh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,i);let h=Pr.dot($h),u=Lr.dot($h);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Pr,a);Jh.subVectors(t,r);let f=Pr.dot(Jh),p=Lr.dot(Jh);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Lr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return sf.subVectors(r,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(sf,o);let x=1/(m+g+d);return a=g*x,o=d*x,e.copy(n).addScaledVector(Pr,a).addScaledVector(Lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),el.subVectors(this.max,wa),Ir.subVectors(t.a,wa),Dr.subVectors(t.b,wa),Nr.subVectors(t.c,wa),Ns.subVectors(Dr,Ir),Us.subVectors(Nr,Dr),ir.subVectors(Ir,Nr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ir.z,ir.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ir.z,0,-ir.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ir.y,ir.x,0];return!tu(e,Ir,Dr,Nr,el)||(e=[1,0,0,0,1,0,0,0,1],!tu(e,Ir,Dr,Nr,el))?!1:(nl.crossVectors(Ns,Us),e=[nl.x,nl.y,nl.z],tu(e,Ir,Dr,Nr,el))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new O,new O,new O,new O,new O,new O,new O,new O],Ei=new O,tl=new Hi,Ir=new O,Dr=new O,Nr=new O,Ns=new O,Us=new O,ir=new O,wa=new O,el=new O,nl=new O,sr=new O;function tu(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){sr.fromArray(s,r);let o=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new O,il=new ct,km=0,ue=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wu(t,this.array)}};var Ya=class extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Za=class extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hm=new Hi,Ta=new O,eu=new O,ms=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ta,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(eu)),this.expandByPoint(Ta.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gm=0,fi=new me,nu=new pn,Ur=new O,ai=new Hi,Aa=new Hi,An=new O,ge=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?Za:Ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ai.min,Aa.min),ai.expandByPoint(An),An.addVectors(ai.max,Aa.max),ai.expandByPoint(An)):(ai.expandByPoint(Aa.min),ai.expandByPoint(Aa.max))}ai.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)An.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(An));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(t,c),An.add(Ur)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new O,l[R]=new O;let h=new O,u=new O,d=new O,f=new ct,p=new ct,g=new ct,m=new O,x=new O;function v(R,w,T){c[R]=c[w]=c[T]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,T),u.sub(h),d.sub(h),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),o[R].add(m),o[w].add(m),o[T].add(m),l[R].add(x),l[w].add(x),l[T].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,w=b.length;R<w;++R){let T=b[R],C=T.start,F=T.count;for(let L=C,z=C+F;L<z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new O,E=new O,S=new O,y=new O;function M(R){S.fromBufferAttribute(i,R),y.copy(S);let w=o[R];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),E.crossVectors(y,w);let C=E.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,w=n.count;R<w;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new ue(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=_s()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Vn=new O,jr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wu(t,this.data.array)}},iu=new O,Vm=new O,Wm=new le,wi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=iu.subVectors(n,e).cross(Vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(iu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wm.getNormalMatrix(t),i=this.coplanarPoint(iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xm=0,Gi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Ws,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Au,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vi=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,Ra=new O,zr=new O,Or=new O,Br=new ct,Ca=new ct,dp=new me,sl=new O,Pa=new O,rl=new O,af=new ct,su=new ct,of=new ct,Ai=class extends pn{constructor(t=new Vi){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new jr(n,3,0,!1)),Fr.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Or.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;al(sl.set(-.5,-.5,0),Or,a,zr,i,r),al(Pa.set(.5,-.5,0),Or,a,zr,i,r),al(rl.set(.5,.5,0),Or,a,zr,i,r),af.set(0,0),su.set(1,0),of.set(1,1);let o=t.ray.intersectTriangle(sl,Pa,rl,!1,Ra);if(o===null&&(al(Pa.set(-.5,.5,0),Or,a,zr,i,r),su.set(0,1),o=t.ray.intersectTriangle(sl,rl,Pa,!1,Ra),o===null))return;let l=t.ray.origin.distanceTo(Ra);l<t.near||l>t.far||e.push({distance:l,point:Ra.clone(),uv:ds.getInterpolation(Ra,sl,Pa,rl,af,su,of,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function al(s,t,e,n,i,r){Br.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ca.x=r*Br.x-i*Br.y,Ca.y=i*Br.x+r*Br.y):Ca.copy(Br),s.copy(t),s.x+=Ca.x,s.y+=Ca.y,s.applyMatrix4(dp)}var us=new O,ru=new O,ol=new O,ll=new O,Ja=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ru.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),ll.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ru).addScaledVector(ol,d),f}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,x=n.x-a.x,v=n.y-a.y,b=n.z-a.z,_=Math.abs(l),E=Math.abs(c),S=Math.abs(h),y,M,R,w,T,C,F,L,z,B,k,V;if(_>=E&&_>=S?(R=l,C=u,z=p,V=x,l>=0?(y=c,M=h,w=d,T=f,F=g,L=m,B=v,k=b):(y=h,M=c,w=f,T=d,F=m,L=g,B=b,k=v)):E>=S?(R=c,C=d,z=g,V=v,c>=0?(y=h,M=l,w=f,T=u,F=m,L=p,B=b,k=x):(y=l,M=h,w=u,T=f,F=p,L=m,B=x,k=b)):(R=h,C=f,z=m,V=b,h>=0?(y=l,M=c,w=u,T=d,F=p,L=g,B=x,k=v):(y=c,M=l,w=d,T=u,F=g,L=p,B=v,k=x)),R===0)return null;let G=y/R,Y=M/R,$=1/R,_t=w-G*C,Pt=T-Y*C,st=F-G*z,vt=L-Y*z,zt=B-G*V,kt=k-Y*V,St=zt*vt-kt*st,Ht=_t*kt-Pt*zt,Re=st*Pt-vt*_t;if(i){if(St<0||Ht<0||Re<0)return null}else if((St<0||Ht<0||Re<0)&&(St>0||Ht>0||Re>0))return null;let Zt=St+Ht+Re;if(Zt===0)return null;let re=$*(St*C+Ht*z+Re*V);return(Zt>0?re<0:re>0)?null:this.at(re/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lf=new me,rr=new Ja,cl=new ms,cf=new O,hl=new O,ul=new O,dl=new O,au=new O,fl=new O,hf=new O,pl=new O,Et=class extends pn{constructor(t=new ge,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(au.fromBufferAttribute(u,t),a?fl.addScaledVector(au,h):fl.addScaledVector(au.sub(e),h))}e.add(fl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(cl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(cl,cf)===null||rr.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(lf.copy(r).invert(),rr.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=b;_<E;_+=3){let S=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);i=ml(this,x,t,n,c,h,u,S,y,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let v=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);i=ml(this,a,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=b;_<E;_+=3){let S=_,y=_+1,M=_+2;i=ml(this,x,t,n,c,h,u,S,y,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let v=m,b=m+1,_=m+2;i=ml(this,a,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function qm(s,t,e,n,i,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Vs,o),l===null)return null;pl.copy(o),pl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(pl);return c<e.near||c>e.far?null:{distance:c,point:pl.clone(),object:s}}function ml(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,hl),s.getVertexPosition(l,ul),s.getVertexPosition(c,dl);let h=qm(s,t,e,n,hl,ul,dl,hf);if(h){let u=new O;ds.getBarycoord(hf,hl,ul,dl,u),i&&(h.uv=ds.getInterpolatedAttribute(i,o,l,c,u,new ct)),r&&(h.uv1=ds.getInterpolatedAttribute(r,o,l,c,u,new ct)),a&&(h.normal=ds.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};ds.getNormal(hl,ul,dl,d.normal),h.face=d,h.barycoord=u}return h}var or=class extends Wn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Rn,h=Rn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new me,uf=new me,gl=[],df=new Hi,Ym=new me,La=new Et,Ia=new ms,lr=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),df.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Ia.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,kr),uf.multiplyMatrices(n,kr),La.matrixWorld=uf,La.raycast(t,gl);for(let a=0,o=gl.length;a<o;a++){let l=gl[a];l.instanceId=r,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(i*this.count),i,this.count,dc,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new ms,Zm=new ct(.5,.5),xl=new O,Os=class{constructor(t=new wi,e=new wi,n=new wi,i=new wi,r=new wi,a=new wi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],b=r[13],_=r[14],E=r[15];if(i[0].setComponents(c-a,f-h,x-p,E-v).normalize(),i[1].setComponents(c+a,f+h,x+p,E+v).normalize(),i[2].setComponents(c+o,f+u,x+g,E+b).normalize(),i[3].setComponents(c-o,f-u,x-g,E-b).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,x-m,E-_).normalize();else if(i[4].setComponents(c-l,f-d,x-m,E-_).normalize(),e===pi)i[5].setComponents(c+l,f+d,x+m,E+_).normalize();else if(e===qr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=Zm.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(xl.x=i.normal.x>0?t.max.x:t.min.x,xl.y=i.normal.y>0?t.max.y:t.min.y,xl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ff=new me,Bl=class s{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Os),n[i].setFromProjectionMatrix(ff,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var kl=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new me,mu=new Ja,vl=new ms,yl=new O,Wi=class extends pn{constructor(t=new ge,e=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(i),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;pf.copy(i).invert(),mu.copy(t.ray).applyMatrix4(pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,g=f;p<g;p++){let m=c.getX(p);yl.fromBufferAttribute(u,m),mf(yl,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,g=f;p<g;p++)yl.fromBufferAttribute(u,p),mf(yl,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mf(s,t,e,n,i,r,a){let o=mu.distanceSqToPoint(s);if(o<e){let l=new O;mu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends Wn{constructor(t=[],e=gr,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends Wn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Wn{constructor(t,e,n=Ci,i,r,a,o=Rn,l=Rn,c,h=ps,u=1){if(h!==ps&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends gs{constructor(t,e=Ci,n=gr,i,r,a=Rn,o=Rn,l,c=ps){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mn=class s extends ge{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(g,m,x,v,b,_,E,S,y,M,R){let w=_/y,T=E/M,C=_/2,F=E/2,L=S/2,z=y+1,B=M+1,k=0,V=0,G=new O;for(let Y=0;Y<B;Y++){let $=Y*T-F;for(let _t=0;_t<z;_t++){let Pt=_t*w-C;G[g]=Pt*v,G[m]=$*b,G[x]=L,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[x]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(_t/y),u.push(1-Y/M),k+=1}}for(let Y=0;Y<M;Y++)for(let $=0;$<y;$++){let _t=d+$+z*Y,Pt=d+$+z*(Y+1),st=d+($+1)+z*(Y+1),vt=d+($+1)+z*Y;l.push(_t,Pt,vt),l.push(Pt,st,vt),V+=6}o.addGroup(f,V,R),f+=V,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cr=class s extends ge{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,g=i+1,m=new O,x=new O;for(let v=0;v<=p;v++){let b=0,_=0,E=0,S=0;if(v<=n){let R=v/n,w=R*Math.PI/2;_=-h-t*Math.cos(w),E=t*Math.sin(w),S=-t*Math.cos(w),b=R*u}else if(v<=n+r){let R=(v-n)/r;_=-h+R*e,E=t,S=0,b=u+R*d}else{let R=(v-n-r)/n,w=R*Math.PI/2;_=h+t*Math.sin(w),E=t*Math.cos(w),S=t*Math.sin(w),b=u+d+R*u}let y=Math.max(0,Math.min(1,b/f)),M=0;v===0?M=.5/i:v===p&&(M=-.5/i);for(let R=0;R<=i;R++){let w=R/i,T=w*Math.PI*2,C=Math.sin(T),F=Math.cos(T);x.x=-E*F,x.y=_,x.z=E*C,o.push(x.x,x.y,x.z),m.set(-E*F,S,E*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+M,y)}if(v>0){let R=(v-1)*g;for(let w=0;w<i;w++){let T=R+w,C=R+w+1,F=v*g+w,L=v*g+w+1;a.push(T,C,F),a.push(C,L,F)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},en=class s extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class s extends ge{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],m=n/2,x=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function v(){let _=new O,E=new O,S=0,y=(e-t)/n;for(let M=0;M<=r;M++){let R=[],w=M/r,T=w*(e-t)+t;for(let C=0;C<=i;C++){let F=C/i,L=F*l+o,z=Math.sin(L),B=Math.cos(L);E.x=T*z,E.y=-w*n+m,E.z=T*B,u.push(E.x,E.y,E.z),_.set(z,y,B).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-w),R.push(p++)}g.push(R)}for(let M=0;M<i;M++)for(let R=0;R<r;R++){let w=g[R][M],T=g[R+1][M],C=g[R+1][M+1],F=g[R][M+1];(t>0||R!==0)&&(h.push(w,T,F),S+=3),(e>0||R!==r-1)&&(h.push(T,C,F),S+=3)}c.addGroup(x,S,0),x+=S}function b(_){let E=p,S=new ct,y=new O,M=0,R=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),p++;let T=p;for(let C=0;C<=i;C++){let L=C/i*l+o,z=Math.cos(L),B=Math.sin(L);y.x=R*B,y.y=m*w,y.z=R*z,u.push(y.x,y.y,y.z),d.push(0,w,0),S.x=z*.5+.5,S.y=B*.5*w+.5,f.push(S.x,S.y),p++}for(let C=0;C<i;C++){let F=E+C,L=T+C;_===!0?h.push(L,L+1,F):h.push(L+1,L,F),M+=3}c.addGroup(x,M,_===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xn=class s extends gn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class s extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new O,_=new O,E=new O;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],_),f(e[S+2],E),l(b,_,E,v)}function l(v,b,_,E){let S=E+1,y=[];for(let M=0;M<=S;M++){y[M]=[];let R=v.clone().lerp(_,M/S),w=b.clone().lerp(_,M/S),T=S-M;for(let C=0;C<=T;C++)C===0&&M===S?y[M][C]=R:y[M][C]=R.clone().lerp(w,C/T)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){let w=Math.floor(R/2);R%2===0?(d(y[M][w+1]),d(y[M+1][w]),d(y[M][w])):(d(y[M][w+1]),d(y[M+1][w+1]),d(y[M+1][w]))}}function c(v){let b=new O;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let v=new O;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=m(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],_=a[v+2],E=a[v+4],S=Math.max(b,_,E),y=Math.min(b,_,E);S>.9&&y<.1&&(b<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let v=new O,b=new O,_=new O,E=new O,S=new ct,y=new ct,M=new ct;for(let R=0,w=0;R<r.length;R+=9,w+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(a[w+0],a[w+1]),y.set(a[w+2],a[w+3]),M.set(a[w+4],a[w+5]),E.copy(v).add(b).add(_).divideScalar(3);let T=m(E);g(S,w+0,v,T),g(y,w+2,b,T),g(M,w+4,_,T)}}function g(v,b,_,E){E<0&&v.x===1&&(a[b]=v.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},to=class s extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ct:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],r=[],a=[],o=new O,l=new me;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Me(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Me(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends oi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hl=class extends ta{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var gf=new O,xf=new O,ou=new Xu,lu=new Xu,cu=new Xu,ea=class extends oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xf.subVectors(i[0],i[1]).add(i[0]),c=xf);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ou.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,g,m),lu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,g,m),cu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),lu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ou.calc(l),lu.calc(l),cu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function $m(s,t){let e=1-s;return e*e*t}function Jm(s,t){return 2*(1-s)*s*t}function Km(s,t){return s*s*t}function za(s,t,e,n){return $m(s,t)+Jm(s,e)+Km(s,n)}function jm(s,t){let e=1-s;return e*e*e*t}function Qm(s,t){let e=1-s;return 3*e*e*s*t}function tg(s,t){return 3*(1-s)*s*s*t}function eg(s,t){return s*s*s*t}function Oa(s,t,e,n,i){return jm(s,t)+Qm(s,e)+tg(s,n)+eg(s,i)}var eo=class extends oi{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,i.x,r.x,a.x,o.x),Oa(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends oi{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,i.x,r.x,a.x,o.x),Oa(t,i.y,r.y,a.y,o.y),Oa(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends oi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends oi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends oi{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(za(t,i.x,r.x,a.x),za(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends oi{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(za(t,i.x,r.x,a.x),za(t,i.y,r.y,a.y),za(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vf(o,l.x,c.x,h.x,u.x),vf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:ea,CubicBezierCurve:eo,CubicBezierCurve3:Gl,EllipseCurve:ta,LineCurve:no,LineCurve3:Vl,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),Xl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Wl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Bs=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new io(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new eo(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new ta(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class extends Bs{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Bs().fromJSON(i))}return this}};function ng(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=fp(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=og(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ao(r,a,e,o,l,c,0),a}function fp(s,t,e,n,i){let r;if(i===vg(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=yf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yf(a/n|0,s[a],s[a+1],r);return r&&na(r,r.next)&&(lo(r),r=r.next),r}function hr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(na(e,e.next)||an(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(s,t,e,n,i,r,a){if(!s)return;!a&&r&&dg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?sg(s,n,i,r):ig(s)){t.push(l.i,s.i,c.i),lo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=rg(hr(s),t),ao(s,t,e,n,i,r,2)):a===2&&ag(s,t,e,n,i,r):ao(hr(s),t,e,n,i,r,1);break}}}function ig(s){let t=s.prev,e=s,n=s.next;if(an(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Da(i,o,r,l,a,c,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sg(s,t,e,n){let i=s.prev,r=s,a=s.next;if(an(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),x=gu(f,p,t,e,n),v=gu(g,m,t,e,n),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=x&&_&&_.z<=v;){if(b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Da(o,h,l,u,c,d,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Da(o,h,l,u,c,d,_.x,_.y)&&an(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Da(o,h,l,u,c,d,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Da(o,h,l,u,c,d,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rg(s,t){let e=s;do{let n=e.prev,i=e.next.next;!na(n,i)&&mp(n,e,e.next,i)&&oo(n,i)&&oo(i,n)&&(t.push(n.i,e.i,i.i),lo(e),lo(e.next),e=s=i),e=e.next}while(e!==s);return hr(e)}function ag(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mg(a,o)){let l=gp(a,o);a=hr(a,a.next),l=hr(l,l.next),ao(a,t,e,n,i,r,0),ao(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function og(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=fp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(pg(c))}i.sort(lg);for(let r=0;r<i.length;r++)e=cg(i[r],e);return e}function lg(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function cg(s,t){let e=hg(s,t);if(!e)return t;let n=gp(e,s);return hr(n,n.next),hr(e,e.next)}function hg(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(na(s,e))return e;do{if(na(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);oo(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ug(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ug(s,t){return an(s.prev,s,t.prev)<0&&an(t.next,s,s.next)<0}function dg(s,t,e,n){let i=s;do i.z===0&&(i.z=gu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fg(i)}function fg(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function gu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function pg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function pp(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Da(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&pp(s,t,e,n,i,r,a,o)}function mg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!gg(s,t)&&(oo(s,t)&&oo(t,s)&&xg(s,t)&&(an(s.prev,s,t.prev)||an(s,t.prev,t))||na(s,t)&&an(s.prev,s,s.next)>0&&an(t.prev,t,t.next)>0)}function an(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function na(s,t){return s.x===t.x&&s.y===t.y}function mp(s,t,e,n){let i=Ml(an(s,t,e)),r=Ml(an(s,t,n)),a=Ml(an(e,n,s)),o=Ml(an(e,n,t));return!!(i!==r&&a!==o||i===0&&_l(s,e,t)||r===0&&_l(s,n,t)||a===0&&_l(e,s,n)||o===0&&_l(e,t,n))}function _l(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ml(s){return s>0?1:s<0?-1:0}function gg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function oo(s,t){return an(s.prev,s,s.next)<0?an(s,t,s.next)>=0&&an(s,s.prev,t)>=0:an(s,t,s.prev)<0||an(s,s.next,t)<0}function xg(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function gp(s,t){let e=xu(s.i,s.x,s.y),n=xu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yf(s,t,e,n){let i=xu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vg(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var vu=class{static triangulate(t,e,n=2){return ng(t,e,n)}},Bi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];_f(t),Mf(n,t);let a=t.length;e.forEach(_f);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Mf(n,e[l]);let o=vu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Mf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Xi=class s extends ge{constructor(t=new Xn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(i,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:yg,b,_=!1,E,S,y,M;if(x){b=x.getSpacedPoints(h),_=!0,d=!1;let dt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,dt),S=new O,y=new O,M=new O}d||(m=0,f=0,p=0,g=0);let R=o.extractPoints(c),w=R.shape,T=R.holes;if(!Bi.isClockWise(w)){w=w.reverse();for(let dt=0,Tt=T.length;dt<Tt;dt++){let Rt=T[dt];Bi.isClockWise(Rt)&&(T[dt]=Rt.reverse())}}function F(dt){let Rt=10000000000000001e-36,Ft=dt[0];for(let It=1;It<=dt.length;It++){let ie=It%dt.length,N=dt[ie],U=N.x-Ft.x,q=N.y-Ft.y,J=U*U+q*q,I=Math.max(Math.abs(N.x),Math.abs(N.y),Math.abs(Ft.x),Math.abs(Ft.y)),rt=Rt*I*I;if(J<=rt){dt.splice(ie,1),It--;continue}Ft=N}}F(w),T.forEach(F);let L=T.length,z=w;for(let dt=0;dt<L;dt++){let Tt=T[dt];w=w.concat(Tt)}function B(dt,Tt,Rt){return Tt||oe("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Tt,Rt)}let k=w.length;function V(dt,Tt,Rt){let Ft,It,ie,N=dt.x-Tt.x,U=dt.y-Tt.y,q=Rt.x-dt.x,J=Rt.y-dt.y,I=N*N+U*U,rt=N*J-U*q;if(Math.abs(rt)>Number.EPSILON){let it=Math.sqrt(I),gt=Math.sqrt(q*q+J*J),K=Tt.x-U/it,Mt=Tt.y+N/it,ot=Rt.x-J/gt,ft=Rt.y+q/gt,D=((ot-K)*J-(ft-Mt)*q)/(N*J-U*q);Ft=K+N*D-dt.x,It=Mt+U*D-dt.y;let A=Ft*Ft+It*It;if(A<=2)return new ct(Ft,It);ie=Math.sqrt(A/2)}else{let it=!1;N>Number.EPSILON?q>Number.EPSILON&&(it=!0):N<-Number.EPSILON?q<-Number.EPSILON&&(it=!0):Math.sign(U)===Math.sign(J)&&(it=!0),it?(Ft=-U,It=N,ie=Math.sqrt(I)):(Ft=N,It=U,ie=Math.sqrt(I/2))}return new ct(Ft/ie,It/ie)}let G=[];for(let dt=0,Tt=z.length,Rt=Tt-1,Ft=dt+1;dt<Tt;dt++,Rt++,Ft++)Rt===Tt&&(Rt=0),Ft===Tt&&(Ft=0),G[dt]=V(z[dt],z[Rt],z[Ft]);let Y=[],$,_t=G.concat();for(let dt=0,Tt=L;dt<Tt;dt++){let Rt=T[dt];$=[];for(let Ft=0,It=Rt.length,ie=It-1,N=Ft+1;Ft<It;Ft++,ie++,N++)ie===It&&(ie=0),N===It&&(N=0),$[Ft]=V(Rt[Ft],Rt[ie],Rt[N]);Y.push($),_t=_t.concat($)}let Pt;if(m===0)Pt=Bi.triangulateShape(z,T);else{let dt=[],Tt=[];for(let Rt=0;Rt<m;Rt++){let Ft=Rt/m,It=f*Math.cos(Ft*Math.PI/2),ie=p*Math.sin(Ft*Math.PI/2)+g;for(let N=0,U=z.length;N<U;N++){let q=B(z[N],G[N],ie);Ht(q.x,q.y,-It),Ft===0&&dt.push(q)}for(let N=0,U=L;N<U;N++){let q=T[N];$=Y[N];let J=[];for(let I=0,rt=q.length;I<rt;I++){let it=B(q[I],$[I],ie);Ht(it.x,it.y,-It),Ft===0&&J.push(it)}Ft===0&&Tt.push(J)}}Pt=Bi.triangulateShape(dt,Tt)}let st=Pt.length,vt=p+g;for(let dt=0;dt<k;dt++){let Tt=d?B(w[dt],_t[dt],vt):w[dt];_?(y.copy(E.normals[0]).multiplyScalar(Tt.x),S.copy(E.binormals[0]).multiplyScalar(Tt.y),M.copy(b[0]).add(y).add(S),Ht(M.x,M.y,M.z)):Ht(Tt.x,Tt.y,0)}for(let dt=1;dt<=h;dt++)for(let Tt=0;Tt<k;Tt++){let Rt=d?B(w[Tt],_t[Tt],vt):w[Tt];_?(y.copy(E.normals[dt]).multiplyScalar(Rt.x),S.copy(E.binormals[dt]).multiplyScalar(Rt.y),M.copy(b[dt]).add(y).add(S),Ht(M.x,M.y,M.z)):Ht(Rt.x,Rt.y,u/h*dt)}for(let dt=m-1;dt>=0;dt--){let Tt=dt/m,Rt=f*Math.cos(Tt*Math.PI/2),Ft=p*Math.sin(Tt*Math.PI/2)+g;for(let It=0,ie=z.length;It<ie;It++){let N=B(z[It],G[It],Ft);Ht(N.x,N.y,u+Rt)}for(let It=0,ie=T.length;It<ie;It++){let N=T[It];$=Y[It];for(let U=0,q=N.length;U<q;U++){let J=B(N[U],$[U],Ft);_?Ht(J.x,J.y+b[h-1].y,b[h-1].x+Rt):Ht(J.x,J.y,u+Rt)}}}zt(),kt();function zt(){let dt=i.length/3;if(d){let Tt=0,Rt=k*Tt;for(let Ft=0;Ft<st;Ft++){let It=Pt[Ft];Re(It[2]+Rt,It[1]+Rt,It[0]+Rt)}Tt=h+m*2,Rt=k*Tt;for(let Ft=0;Ft<st;Ft++){let It=Pt[Ft];Re(It[0]+Rt,It[1]+Rt,It[2]+Rt)}}else{for(let Tt=0;Tt<st;Tt++){let Rt=Pt[Tt];Re(Rt[2],Rt[1],Rt[0])}for(let Tt=0;Tt<st;Tt++){let Rt=Pt[Tt];Re(Rt[0]+k*h,Rt[1]+k*h,Rt[2]+k*h)}}n.addGroup(dt,i.length/3-dt,0)}function kt(){let dt=i.length/3,Tt=0;St(z,Tt),Tt+=z.length;for(let Rt=0,Ft=T.length;Rt<Ft;Rt++){let It=T[Rt];St(It,Tt),Tt+=It.length}n.addGroup(dt,i.length/3-dt,1)}function St(dt,Tt){let Rt=dt.length;for(;--Rt>=0;){let Ft=Rt,It=Rt-1;It<0&&(It=dt.length-1);for(let ie=0,N=h+m*2;ie<N;ie++){let U=k*ie,q=k*(ie+1),J=Tt+Ft+U,I=Tt+It+U,rt=Tt+It+q,it=Tt+Ft+q;Zt(J,I,rt,it)}}}function Ht(dt,Tt,Rt){l.push(dt),l.push(Tt),l.push(Rt)}function Re(dt,Tt,Rt){re(dt),re(Tt),re(Rt);let Ft=i.length/3,It=v.generateTopUV(n,i,Ft-3,Ft-2,Ft-1);ce(It[0]),ce(It[1]),ce(It[2])}function Zt(dt,Tt,Rt,Ft){re(dt),re(Tt),re(Ft),re(Tt),re(Rt),re(Ft);let It=i.length/3,ie=v.generateSideWallUV(n,i,It-6,It-3,It-2,It-1);ce(ie[0]),ce(ie[1]),ce(ie[3]),ce(ie[1]),ce(ie[2]),ce(ie[3])}function re(dt){i.push(l[dt*3+0]),i.push(l[dt*3+1]),i.push(l[dt*3+2])}function ce(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Wl[i.type]().fromJSON(i)),new s(n,t.options)}},yg={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(d,1-p),new ct(g,1-x)]:[new ct(o,1-l),new ct(h,1-u),new ct(f,1-p),new ct(m,1-x)]}};function _g(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var je=class s extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},qi=class s extends ge{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Me(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,d=new ct,f=new O,p=new O,g=new O,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*i,_=Math.sin(b),E=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),o.push(d.x,d.y);let y=l[3*S+0]*_,M=l[3*S+1],R=l[3*S+0]*E;c.push(y,M,R)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let _=b+v*t.length,E=_,S=_+t.length,y=_+t.length+1,M=_+1;r.push(E,S,M),r.push(y,M,S)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},jn=class s extends Qr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fe=class s extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-v,0),g.push(0,0,1),m.push(b/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let b=v+c*x,_=v+c*(x+1),E=v+1+c*(x+1),S=v+1+c*x;f.push(b,_,S),f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(g,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Yi=class s extends ge{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new O,p=new ct;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let v=x+m,b=v,_=v+n+1,E=v+n+2,S=v+1;o.push(b,_,S),o.push(_,E,S)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ur=class s extends ge{constructor(t=new Xn([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(i,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(a,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Bi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=p.length;m<x;m++){let v=p[m];Bi.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=Bi.triangulateShape(f,p);for(let m=0,x=p.length;m<x;m++){let v=p[m];f=f.concat(v)}for(let m=0,x=f.length;m<x;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],b=v[0]+u,_=v[1]+u,E=v[2]+u;n.push(b,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Mg(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Mg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Se=class s extends ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let v=[],b=x/n,_=a+b*o,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),y=0;x===0&&a===0?y=.5/e:x===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let R=M/e,w=i+R*r;u.x=-S*Math.cos(w),u.y=E,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(R+y,1-b),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let b=h[x][v+1],_=h[x][v],E=h[x+1][v],S=h[x+1][v+1];(x!==0||a>0)&&f.push(b,_,S),(x!==n-1||l<Math.PI)&&f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(g,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var on=class s extends ge{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new O,f=new O,p=new O;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=i;x++){let v=x/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/i),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,v=(i+1)*(g-1)+m-1,b=(i+1)*(g-1)+m,_=(i+1)*g+m;l.push(x,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var co=class s extends ge{constructor(t=new so(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ct,h=new O,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function g(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),x()}function m(b){h=t.getPointAt(b/e,h);let _=a.normals[b],E=a.binormals[b];for(let S=0;S<=i;S++){let y=S/i*Math.PI*2,M=Math.sin(y),R=-Math.cos(y);l.x=R*_.x+M*E.x,l.y=R*_.y+M*E.y,l.z=R*_.z+M*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=e;b++)for(let _=1;_<=i;_++){let E=(i+1)*(b-1)+(_-1),S=(i+1)*b+(_-1),y=(i+1)*b+_,M=(i+1)*(b-1)+_;p.push(E,S,M),p.push(S,y,M)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=i;_++)c.x=b/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(bf(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(bf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function kn(s){let t={};for(let e=0;e<s.length;e++){let n=vr(s[e]);for(let i in n)t[i]=n[i]}return t}function bf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function bg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function qu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var ci={clone:vr,merge:kn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ql=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function bl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ks=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends ks{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case fu:r=t,o=2*e-n;break;case pu:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:a=t,l=2*n-e;break;case pu:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,x=-d*m+2*d*g-d*p,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*g+.5*p,_=f*m-f*g;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+v*a[c+E]+b*a[l+E]+_*a[u+E];return r}},$l=class extends ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Jl=class extends ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends ks{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=f*d+p*2,v=u[x],b=u[x+1],_=t*d+p*2,E=h[_],S=h[_+1],y=Tg(n,e,v,E,i);r[p]=xp(y,g,b,S,m)}return r}};function xp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function wg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Tg(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=xp(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=wg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),bl(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;bl(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;bl(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&pm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,bl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Sf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ef(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Ul;var Hs=class extends li{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ba;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends li{constructor(t,e,n,i){super(t,e,n,i)}};jl.prototype.ValueTypeName="color";var Ql=class extends li{constructor(t,e,n,i){super(t,e,n,i)}};Ql.prototype.ValueTypeName="number";var tc=class extends ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},ho=class extends li{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends li{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ba;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends li{constructor(t,e,n,i){super(t,e,n,i)}};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},uo=class extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hu=new me,wf=new O,Tf=new O,fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=new O,El=new In,zi=new O,po=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,El,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,El,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sl,El,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,El,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new O,Af=new ct,Rf=new ct,Bn=class extends po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Rf),e.subVectors(Rf,Af)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yu=class extends fo{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends sa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},dr=class extends po{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends fo{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xo=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gr=-90,Vr=1,ra=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bn(Gr,Vr,t,e);i.layers=this.layers,this.add(i);let r=new Bn(Gr,Vr,t,e);r.layers=this.layers,this.add(r);let a=new Bn(Gr,Vr,t,e);a.layers=this.layers,this.add(a);let o=new Bn(Gr,Vr,t,e);o.layers=this.layers,this.add(o);let l=new Bn(Gr,Vr,t,e);l.layers=this.layers,this.add(l);let c=new Bn(Gr,Vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},vo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ag.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ag(){this._document.hidden===!1&&this.reset()}var Yu="\\[\\]\\.:\\/",Rg=new RegExp("["+Yu+"]","g"),Zu="[^"+Yu+"]",Cg="[^"+Yu.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Zu),Lg=/(WCOD+)?/.source.replace("WCOD",Cg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),Ng=new RegExp("^"+Pg+Lg+Ig+Dg+"$"),Ug=["material","materials","bones","map"],Mu=class{constructor(t,e,n){let i=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Mu;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var td=class td{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};td.prototype.isMatrix2=!0;var bu=td;function $u(s,t,e,n){let i=Fg(n);switch(e){case Nu:return s*t;case dc:return s*t/i.components*i.byteLength;case fc:return s*t/i.components*i.byteLength;case Xs:return s*t*2/i.components*i.byteLength;case pc:return s*t*2/i.components*i.byteLength;case Uu:return s*t*3/i.components*i.byteLength;case Pi:return s*t*4/i.components*i.byteLength;case mc:return s*t*4/i.components*i.byteLength;case To:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:case yc:return Math.max(s,16)*Math.max(t,8)/4;case gc:case vc:return Math.max(s,8)*Math.max(t,8)/2;case _c:case Mc:case Sc:case Ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bc:case Po:case wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kc:case Hc:case Gc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vc:case Wc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Lo:case Xc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(s){switch(s){case Qn:case Pu:return{byteLength:1,components:1};case la:case Lu:case bn:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Ci:case cc:case mi:return{byteLength:4,components:1};case Iu:case Du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hg(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`uniform sampler2D dfgLUT;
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
}`,kx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform float backgroundBlurriness;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,$1=`#define DISTANCE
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
}`,J1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Gg,alphahash_pars_fragment:Vg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:Zg,aomap_pars_fragment:$g,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:Qg,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ax,color_fragment:ox,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:vx,envmap_fragment:yx,envmap_common_pars_fragment:_x,envmap_pars_fragment:Mx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Dx,envmap_vertex:Sx,fog_vertex:Ex,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Lx,lights_pars_begin:Ix,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Fx,lights_phong_pars_fragment:zx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:kx,lights_fragment_maps:Hx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:Zx,map_pars_fragment:$x,map_particle_fragment:Jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:a1,normal_pars_fragment:o1,normal_pars_vertex:l1,normal_vertex:c1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:d1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:x1,project_vertex:v1,dithering_fragment:y1,dithering_pars_fragment:_1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:E1,shadowmap_vertex:w1,shadowmask_pars_fragment:T1,skinbase_vertex:A1,skinning_pars_vertex:R1,skinning_vertex:C1,skinnormal_vertex:P1,specularmap_fragment:L1,specularmap_pars_fragment:I1,tonemapping_fragment:D1,tonemapping_pars_fragment:N1,transmission_fragment:U1,transmission_pars_fragment:F1,uv_pars_fragment:z1,uv_pars_vertex:O1,uv_vertex:B1,worldpos_vertex:k1,background_vert:H1,background_frag:G1,backgroundCube_vert:V1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:Z1,distance_vert:$1,distance_frag:J1,equirect_vert:K1,equirect_frag:j1,linedashed_vert:Q1,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:dv,meshtoon_vert:fv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:vv,sprite_vert:yv,sprite_frag:_v},Ut={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:kn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:kn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new pt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:kn([Ut.points,Ut.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:kn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:kn([Ut.common,Ut.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:kn([Ut.sprite,Ut.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:kn([Ut.common,Ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:kn([Ut.lights,Ut.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Zc={r:0,b:0,g:0},Mv=new me,Hp=new le;Hp.set(-1,0,0,0,1,0,0,0,1);function bv(s,t,e,n,i,r){let a=new pt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function p(v){let b=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),b=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,b){let _=f(b);_&&_.isCubeTexture?(c===void 0&&(c=new Et(new mn(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:vr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hp),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Oe,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Et(new Fe(2,2),new De({name:"BackgroundMaterial",uniforms:vr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Zc,qu(s)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:g,dispose:x}}function Sv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(T,C,F,L,z){let B=!1,k=u(T,L,F,C);r!==k&&(r=k,c(r.object)),B=f(T,L,F,z),B&&p(T,L,F,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(T,C,F,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,C,F,L){let z=L.wireframe===!0,B=n[C.id];B===void 0&&(B={},n[C.id]=B);let k=T.isInstancedMesh===!0?T.id:0,V=B[k];V===void 0&&(V={},B[k]=V);let G=V[F.id];G===void 0&&(G={},V[F.id]=G);let Y=G[z];return Y===void 0&&(Y=d(l()),G[z]=Y),Y}function d(T){let C=[],F=[],L=[];for(let z=0;z<e;z++)C[z]=0,F[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:L,object:T,attributes:{},index:null}}function f(T,C,F,L){let z=r.attributes,B=C.attributes,k=0,V=F.getAttributes();for(let G in V)if(V[G].location>=0){let $=z[G],_t=B[G];if(_t===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(_t=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(_t=T.instanceColor)),$===void 0||$.attribute!==_t||_t&&$.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(T,C,F,L){let z={},B=C.attributes,k=0,V=F.getAttributes();for(let G in V)if(V[G].location>=0){let $=B[G];$===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&($=T.instanceColor));let _t={};_t.attribute=$,$&&$.data&&(_t.data=$.data),z[G]=_t,k++}r.attributes=z,r.attributesNum=k,r.index=L}function g(){let T=r.newAttributes;for(let C=0,F=T.length;C<F;C++)T[C]=0}function m(T){x(T,0)}function x(T,C){let F=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;F[T]=1,L[T]===0&&(s.enableVertexAttribArray(T),L[T]=1),z[T]!==C&&(s.vertexAttribDivisor(T,C),z[T]=C)}function v(){let T=r.newAttributes,C=r.enabledAttributes;for(let F=0,L=C.length;F<L;F++)C[F]!==T[F]&&(s.disableVertexAttribArray(F),C[F]=0)}function b(T,C,F,L,z,B,k){k===!0?s.vertexAttribIPointer(T,C,F,z,B):s.vertexAttribPointer(T,C,F,L,z,B)}function _(T,C,F,L){g();let z=L.attributes,B=F.getAttributes(),k=C.defaultAttributeValues;for(let V in B){let G=B[V];if(G.location>=0){let Y=z[V];if(Y===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let $=Y.normalized,_t=Y.itemSize,Pt=t.get(Y);if(Pt===void 0)continue;let st=Pt.buffer,vt=Pt.type,zt=Pt.bytesPerElement,kt=vt===s.INT||vt===s.UNSIGNED_INT||Y.gpuType===cc;if(Y.isInterleavedBufferAttribute){let St=Y.data,Ht=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Re=Y.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Zt=0;Zt<G.locationSize;Zt++)x(G.location+Zt,St.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Zt=0;Zt<G.locationSize;Zt++)m(G.location+Zt);s.bindBuffer(s.ARRAY_BUFFER,st);for(let Zt=0;Zt<G.locationSize;Zt++)b(G.location+Zt,_t/G.locationSize,vt,$,Ht*zt,(Re+_t/G.locationSize*Zt)*zt,kt)}else{if(Y.isInstancedBufferAttribute){for(let St=0;St<G.locationSize;St++)x(G.location+St,Y.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let St=0;St<G.locationSize;St++)m(G.location+St);s.bindBuffer(s.ARRAY_BUFFER,st);for(let St=0;St<G.locationSize;St++)b(G.location+St,_t/G.locationSize,vt,$,_t*zt,_t/G.locationSize*St*zt,kt)}}else if(k!==void 0){let $=k[V];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(G.location,$);break;case 3:s.vertexAttrib3fv(G.location,$);break;case 4:s.vertexAttrib4fv(G.location,$);break;default:s.vertexAttrib1fv(G.location,$)}}}}v()}function E(){R();for(let T in n){let C=n[T];for(let F in C){let L=C[F];for(let z in L){let B=L[z];for(let k in B)h(B[k].object),delete B[k];delete L[z]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let C=n[T.id];for(let F in C){let L=C[F];for(let z in L){let B=L[z];for(let k in B)h(B[k].object),delete B[k];delete L[z]}}delete n[T.id]}function y(T){for(let C in n){let F=n[C];for(let L in F){let z=F[L];if(z[T.id]===void 0)continue;let B=z[T.id];for(let k in B)h(B[k].object),delete B[k];delete z[T.id]}}}function M(T){for(let C in n){let F=n[C],L=T.isInstancedMesh===!0?T.id:0,z=F[L];if(z!==void 0){for(let B in z){let k=z[B];for(let V in k)h(k[V].object),delete k[V];delete z[B]}delete F[L],Object.keys(F).length===0&&delete n[C]}}}function R(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Ev(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Pi&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Qn&&y!==mi&&!M&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Tv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new wi,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,_=x.clippingState||null;l.value=_,_=h(p,d,b,f);for(let E=0;E!==b;++E)_[E]=e[E];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,_=f;b!==g;++b,_+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var No=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ka(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:xs});r.uniforms.tEquirect.value=e;let a=new Et(i,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=Ln),new ra(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},yp=256,Av=3,Rv=20,Gp=256,Vp=16,Cv=3,Pv=new O,Lv=new pt,ua=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new Et(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Pv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Lv));let m=new ra(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yp,Gu(t))}_fromTexture(t,e){t.mapping===gr||t.mapping===oa?this._setSize(t.image.length===0?yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_p(t,!1,!1),n=Math.log2(t)-Av;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_p(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gr||t.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Iv(),this._integrationMaterial=Dv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Cv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function _p(s,t,e){return new No(s,{minFilter:vs,generateMipmaps:t,type:bn,colorSpace:ka,depthBuffer:e})}function Uo(s,t,e){return new De({name:s,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:cn,blending:xs,depthTest:!1,depthWrite:!1})}function Iv(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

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
	`)}function Dv(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vp}},`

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
	`)}function Nv(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rv}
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
	`)}function Mp(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bp(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ac||f===oc)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new No(p.height);return g.fromEquirectangularTexture(s,d),t.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ac||f===oc,g=f===gr||f===oa;if(p||g){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ua(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new ua(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ac?d.mapping=gr:f===oc&&(d.mapping=oa),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Fv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Na("WebGLRenderer: "+n+" extension not supported."),i}}}function zv(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,b=m.count>=65535?Za:Ya,_=new b(Math.ceil(v/3)*6,1),E=_.array;if(g!==null){let y=g.array;x=g.version;for(let M=0,R=0;M<v;M+=3){let w=y[M+0],T=y[M+1],C=y[M+2];E[R++]=w,E[R++]=T,E[R++]=T,E[R++]=C,E[R++]=C,E[R++]=w}}else{x=m.version;for(let y=0,M=0;y<v;y+=3){let R=y+0,w=y+1,T=y+2;E[M++]=R,E[M++]=w,E[M++]=w,E[M++]=T,E[M++]=T,E[M++]=R}}_.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ov(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kv(s,t,e){let n=new WeakMap,i=new tn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),y=new Wa(S,_,E,u);y.type=mi,y.needsUpdate=!0;let M=b*4;for(let w=0;w<u;w++){let T=m[w],C=x[w],F=v[w],L=_*E*4*w;for(let z=0;z<T.count;z++){let B=z*M;f===!0&&(i.fromBufferAttribute(T,z),S[L+B+0]=i.x,S[L+B+1]=i.y,S[L+B+2]=i.z,S[L+B+3]=0),p===!0&&(i.fromBufferAttribute(C,z),S[L+B+4]=i.x,S[L+B+5]=i.y,S[L+B+6]=i.z,S[L+B+7]=0),g===!0&&(i.fromBufferAttribute(F,z),S[L+B+8]=i.x,S[L+B+9]=i.y,S[L+B+10]=i.z,S[L+B+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new ct(_,E)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Hv(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Gv={[yo]:"LINEAR_TONE_MAPPING",[_o]:"REINHARD_TONE_MAPPING",[Mo]:"CINEON_TONE_MAPPING",[mr]:"ACES_FILMIC_TONE_MAPPING",[So]:"AGX_TONE_MAPPING",[Eo]:"NEUTRAL_TONE_MAPPING",[bo]:"CUSTOM_TONE_MAPPING"};function Vv(s,t,e,n,i,r){let a=new ln(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Et(h,u),f=new dr(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,v=null,b=[],_=!1;this.setSize=function(E,S){a.setSize(E,S),o!==null&&o.setSize(E,S),l!==null&&l.setSize(E,S);for(let y=0;y<b.length;y++){let M=b[y];M.setSize&&M.setSize(E,S)}},this.setEffects=function(E){b=E,_=b.length>0&&b[0].isRenderPass===!0;let S=a.width,y=a.height;b.length>0&&o===null&&(o=new ln(S,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(S,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&b.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new gs(S,y),r===!0&&(c.format=ys,c.type=xr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<b.length;R++){let w=b[R];w.setSize&&w.setSize(S,y),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===Zi&&b.length===0)return!1;if(v=S,S!==null){let y=S.width,M=S.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return _===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Zi,!0},this.hasRenderPass=function(){return _},this.end=function(E,S){E.toneMapping=x,m=!0;let y=a,M=o;for(let R=0;R<b.length;R++){let w=b[R];w.enabled!==!1&&(w.render(E,M,y,S),w.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(p!==E.outputColorSpace||g!==E.toneMapping){p=E.outputColorSpace,g=E.toneMapping,u.defines={},Te.getTransfer(p)===Oe&&(u.defines.SRGB_TRANSFER="");let R=Gv[g];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Wp=new Wn,Xp=new gs(1,1),qp=new ja(1),Yp=new Wa,Zp=new Ol,$p=new Ka,Sp=[],Ep=[],wp=new Float32Array(16),Tp=new Float32Array(9),Ap=new Float32Array(4);function da(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sp[i];if(r===void 0&&(r=new Float32Array(i),Sp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Sn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function En(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Kc(s,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;s.uniform2fv(this.addr,t),En(e,t)}}function qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;s.uniform3fv(this.addr,t),En(e,t)}}function Yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;s.uniform4fv(this.addr,t),En(e,t)}}function Zv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;Ap.set(n),s.uniformMatrix2fv(this.addr,!1,Ap),En(e,n)}}function $v(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;Tp.set(n),s.uniformMatrix3fv(this.addr,!1,Tp),En(e,n)}}function Jv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;wp.set(n),s.uniformMatrix4fv(this.addr,!1,wp),En(e,n)}}function Kv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;s.uniform2iv(this.addr,t),En(e,t)}}function Qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;s.uniform3iv(this.addr,t),En(e,t)}}function ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;s.uniform4iv(this.addr,t),En(e,t)}}function ey(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;s.uniform2uiv(this.addr,t),En(e,t)}}function iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;s.uniform3uiv(this.addr,t),En(e,t)}}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;s.uniform4uiv(this.addr,t),En(e,t)}}function jc(s){return s.version===0&&(s.compareFunction=Ou,s.needsUpdate=!0),s}function ry(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=jc(Xp):r=Wp,e.setTexture2D(t||r,i)}function ay(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Zp,i)}function oy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jc(qp):r=$p,e.setTextureCube(t||r,i)}function ly(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yp,i)}function cy(s){switch(s){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return $v;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}function hy(s,t){s.uniform1fv(this.addr,t)}function uy(s,t){let e=da(t,this.size,2);s.uniform2fv(this.addr,e)}function dy(s,t){let e=da(t,this.size,3);s.uniform3fv(this.addr,e)}function fy(s,t){let e=da(t,this.size,4);s.uniform4fv(this.addr,e)}function py(s,t){let e=da(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function my(s,t){let e=da(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gy(s,t){let e=da(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xy(s,t){s.uniform1iv(this.addr,t)}function vy(s,t){s.uniform2iv(this.addr,t)}function yy(s,t){s.uniform3iv(this.addr,t)}function _y(s,t){s.uniform4iv(this.addr,t)}function My(s,t){s.uniform1uiv(this.addr,t)}function by(s,t){s.uniform2uiv(this.addr,t)}function Sy(s,t){s.uniform3uiv(this.addr,t)}function Ey(s,t){s.uniform4uiv(this.addr,t)}function wy(s,t,e){let n=this.cache,i=t.length,r=Kc(e,i);Sn(n,r)||(s.uniform1iv(this.addr,r),En(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=jc(Xp):a=Wp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Ty(s,t,e){let n=this.cache,i=t.length,r=Kc(e,i);Sn(n,r)||(s.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Zp,r[a])}function Ay(s,t,e){let n=this.cache,i=t.length,r=Kc(e,i);Sn(n,r)||(s.uniform1iv(this.addr,r),En(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=jc(qp):a=$p;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Ry(s,t,e){let n=this.cache,i=t.length,r=Kc(e,i);Sn(n,r)||(s.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Yp,r[a])}function Cy(s){switch(s){case 5126:return hy;case 35664:return uy;case 35665:return dy;case 35666:return fy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return vy;case 35668:case 35672:return yy;case 35669:case 35673:return _y;case 5125:return My;case 36294:return by;case 36295:return Sy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}var id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cy(e.type)}},rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;function Rp(s,t){s.seq.push(t),s.map[t.id]=t}function Py(s,t,e){let n=s.name,i=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),a=ed.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Rp(e,c===void 0?new id(o,s,t):new sd(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new rd(o),Rp(e,u)),e=u}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Py(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Cp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ly=37297,Iy=0;function Dy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pp=new le;function Ny(s){Te._getMatrix(Pp,Te.workingColorSpace,s);let t=`mat3( ${Pp.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(s)){case Ha:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Lp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dy(s.getShaderSource(t),o)}else return r}function Uy(s,t){let e=Ny(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fy={[yo]:"Linear",[_o]:"Reinhard",[Mo]:"Cineon",[mr]:"ACESFilmic",[So]:"AgX",[Eo]:"Neutral",[bo]:"Custom"};function zy(s,t){let e=Fy[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new O;function Oy(){Te.getLuminanceCoefficients($c);let s=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function ky(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Do(s){return s!==""}function Ip(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(s){return s.replace(Gy,Vy)}function Vy(s,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ad(e)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(s){return s.replace(Wy,Xy)}function Xy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Up(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var qy={[fr]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function Yy(s){return qy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[oa]:"ENVMAP_MODE_REFRACTION"};function $y(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Ky(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[s.combine]||"ENVMAP_BLENDING_NONE"}function jy(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$y(e),u=Ky(e),d=By(e),f=ky(r),p=i.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Do).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(g=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Zi?zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),Oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=ad(a),a=Ip(a,e),a=Dp(a,e),o=ad(o),o=Ip(o,e),o=Dp(o,e),a=Np(a),o=Np(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+a,b=x+m+o,_=Cp(i,i.VERTEX_SHADER,v),E=Cp(i,i.FRAGMENT_SHADER,b);i.attachShader(p,_),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(w){if(s.debug.checkShaderErrors){let T=i.getProgramInfoLog(p)||"",C=i.getShaderInfoLog(_)||"",F=i.getShaderInfoLog(E)||"",L=T.trim(),z=C.trim(),B=F.trim(),k=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,E);else{let G=Lp(i,_,"vertex"),Y=Lp(i,E,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+G+`
`+Y)}else L!==""?se("WebGLProgram: Program Info Log:",L):(z===""||B==="")&&(V=!1);V&&(w.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:g},fragmentShader:{log:B,prefix:m}})}i.deleteShader(_),i.deleteShader(E),y=new ha(i,p),M=Hy(i,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,Ly)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var Qy=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ld(t),e.set(t,n)),n}},ld=class{constructor(t){this.id=Qy++,this.code=t,this.usedTimes=0}};function t_(s){return s===Xs||s===Po||s===Lo}function e_(s,t,e,n,i,r){let a=new Xa,o=new od,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,R,w,T,C){let F=w.fog,L=T.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||z,B),V=d[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&se("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=Y!==void 0?Y.length:0,_t=0;L.morphAttributes.position!==void 0&&(_t=1),L.morphAttributes.normal!==void 0&&(_t=2),L.morphAttributes.color!==void 0&&(_t=3);let Pt,st,vt,zt;if(V){let Ot=Ji[V];Pt=Ot.vertexShader,st=Ot.fragmentShader}else{Pt=y.vertexShader,st=y.fragmentShader;let Ot=o.getVertexShaderStage(y),He=o.getFragmentShaderStage(y);o.update(y,Ot,He),vt=Ot.id,zt=He.id}let kt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Ht=T.isInstancedMesh===!0,Re=T.isBatchedMesh===!0,Zt=!!y.map,re=!!y.matcap,ce=!!k,dt=ce&&k.isPMREMTexture===!0,Tt=!!y.aoMap,Rt=!!y.lightMap,Ft=!!y.bumpMap&&y.wireframe===!1,It=!!y.normalMap,ie=!!y.displacementMap,N=!!y.emissiveMap,U=!!y.metalnessMap,q=!!y.roughnessMap,J=y.anisotropy>0,I=y.clearcoat>0,rt=y.diffuseRoughness>0,it=y.dispersion>0,gt=y.retroreflectivity>0,K=y.iridescence>0,Mt=y.sheen>0,ot=y.transmission>0,ft=J&&!!y.anisotropyMap,D=I&&!!y.clearcoatMap,A=I&&!!y.clearcoatNormalMap,W=I&&!!y.clearcoatRoughnessMap,nt=rt&&!!y.diffuseRoughnessMap,j=K&&!!y.iridescenceMap,xt=K&&!!y.iridescenceThicknessMap,bt=Mt&&!!y.sheenColorMap,Z=Mt&&!!y.sheenRoughnessMap,tt=!!y.specularMap,yt=!!y.specularColorMap,H=!!y.specularIntensityMap,ht=ot&&!!y.transmissionMap,lt=ot&&!!y.thicknessMap,Lt=!!y.gradientMap,At=!!y.alphaMap,Ct=y.alphaTest>0,qt=!!y.alphaHash,ye=!!y.extensions,wt=Zi;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(wt=s.toneMapping);let Qt=dt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,pe={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Pt,fragmentShader:st,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:zt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Re,batchingColor:Re&&T._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&T.instanceColor!==null,instancingMorph:Ht&&T.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:re,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:dt,envMapMaxLod:dt?Qt.length-1:null,envMapSize:dt?Qt[0].width:null,aoMap:Tt,lightMap:Rt,bumpMap:Ft,normalMap:It,displacementMap:ie,emissiveMap:N,normalMapObjectSpace:It&&y.normalMapType===tp,normalMapTangentSpace:It&&y.normalMapType===qc,packedNormalMap:It&&y.normalMapType===qc&&t_(y.normalMap.format),metalnessMap:U,roughnessMap:q,anisotropy:J,anisotropyMap:ft,clearcoat:I,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:rt,diffuseRoughnessMap:nt,dispersion:it,retroreflection:gt,iridescence:K,iridescenceMap:j,iridescenceThicknessMap:xt,sheen:Mt,sheenColorMap:bt,sheenRoughnessMap:Z,specularMap:tt,specularColorMap:yt,specularIntensityMap:H,transmission:ot,transmissionMap:ht,thicknessMap:lt,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:Ct,alphaHash:qt,combine:y.combine,mapUv:Zt&&f(y.map.channel),aoMapUv:Tt&&f(y.aoMap.channel),lightMapUv:Rt&&f(y.lightMap.channel),bumpMapUv:Ft&&f(y.bumpMap.channel),normalMapUv:It&&f(y.normalMap.channel),displacementMapUv:ie&&f(y.displacementMap.channel),emissiveMapUv:N&&f(y.emissiveMap.channel),metalnessMapUv:U&&f(y.metalnessMap.channel),roughnessMapUv:q&&f(y.roughnessMap.channel),anisotropyMapUv:ft&&f(y.anisotropyMap.channel),clearcoatMapUv:D&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(y.sheenRoughnessMap.channel),specularMapUv:tt&&f(y.specularMap.channel),specularColorMapUv:yt&&f(y.specularColorMap.channel),specularIntensityMapUv:H&&f(y.specularIntensityMap.channel),transmissionMapUv:ht&&f(y.transmissionMap.channel),thicknessMapUv:lt&&f(y.thicknessMap.channel),alphaMapUv:At&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(It||J),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(Zt||At),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&It===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:C.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:wt,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===Oe,decodeVideoTextureEmissive:N&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===Oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function g(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(M,y),x(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=d[y.type],R;if(M){let w=Ji[M];R=ci.clone(w.uniforms)}else R=y.uniforms;return R}function b(y,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new jy(s,M,y,i),c.push(R),h.set(M,R)),R}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function n_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function i_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Fp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,g,m,x){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=x),t++,v}function l(d,f,p,g,m,x,v){v.reversedDepth===!0&&(m=-m);let b=o(d,f,p,g,m,x);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(d,f,p,g,m,x){let v=o(d,f,p,g,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||i_),n.length>1&&n.sort(f||Fp),i.length>1&&i.sort(f||Fp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function s_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new zp,s.set(n,[a])):i>=r.length?(a=new zp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function r_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new pt};break;case"SpotLight":e={position:new O,direction:new O,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function a_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var o_=0;function l_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function c_(s){let t=new r_,e=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,r=new me,a=new me;function o(c){let h=0,u=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,p=0,g=0,m=0,x=0,v=0,b=0,_=0,E=0,S=0,y=0,M=0,R=0,w=0;c.sort(l_);for(let C=0,F=c.length;C<F;C++){let L=c[C],z=L.color,B=L.intensity,k=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xs?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*B,u+=z.g*B,d+=z.b*B;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],B);w++}else if(L.isSunLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,$=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=V;let _t=Y.getViewportCount();for(let Pt=0;Pt<_t;Pt++)n.sunShadowMatrix[g+Pt]=Y.getMatrix(Pt),n.sunShadowCascade[g+Pt]=Y._cascadeData[Pt];g+=_t,p++}n.sun[f]=G,f++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,$=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=G,m++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=k,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;let Y=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,Y.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=Y.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=V,y++}v++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=G,b++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let Y=L.shadow,$=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=L.shadow.matrix,S++}n.point[x]=G,x++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(B),G.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[_]=G,_++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==b||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==y||T.numSpotMaps!==M||T.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,T.sunLength=f,T.directionalLength=m,T.pointLength=x,T.spotLength=v,T.rectAreaLength=b,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=y,T.numSpotMaps=M,T.numLightProbes=w,n.version=o_++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(x),d++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Op(s){let t=new c_(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Op(s),t.set(i,[o])):r>=a.length?(o=new Op(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,f_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],p_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Bp=new me,Io=new O,nd=new O;function m_(s,t,e){let n=new Os,i=new ct,r=new ct,a=new tn,o=new ql,l=new Yl,c={},h=e.maxTextureSize,u={[Vs]:cn,[cn]:Vs,[ze]:ze},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ge;p.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Et(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let x=this.type;this.render=function(S,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Lf&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let R=s.getRenderTarget(),w=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),C=s.state;C.setBlending(xs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=x!==this.type;F&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=S.length;L<z;L++){let B=S[L],k=B.shadow;if(k===void 0){se("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let V=k.getFrameExtents();i.multiply(V),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,k.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===aa){if(B.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ln(i.x,i.y,{format:Xs,type:bn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new gs(i.x,i.y,mi),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=ps,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rn,k.map.depthTexture.magFilter=Rn}else B.isPointLight?(k.map=new No(i.x),k.map.depthTexture=new ja(i.x,Ci)):(k.map=new ln(i.x,i.y),k.map.depthTexture=new gs(i.x,i.y,Ci)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=ps,this.type===fr?(k.map.depthTexture.compareFunction=G?zu:Fu,k.map.depthTexture.minFilter=Ln,k.map.depthTexture.magFilter=Ln):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rn,k.map.depthTexture.magFilter=Rn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,M);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let _t=0;_t<Y;_t++){let Pt=k.getCamera(_t);if(B.isPointLight){let st=k.camera,vt=k.matrix,zt=B.distance||st.far;zt!==st.far&&(st.far=zt,st.updateProjectionMatrix()),Io.setFromMatrixPosition(B.matrixWorld),st.position.copy(Io),nd.copy(st.position),nd.add(f_[_t]),st.up.copy(p_[_t]),st.lookAt(nd),st.updateMatrixWorld(),vt.makeTranslation(-Io.x,-Io.y,-Io.z),Bp.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Bp,st.coordinateSystem,st.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(k.map),s.clear());let st=k.getViewport(_t);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),C.viewport(a)}n=k.getFrustum(_t),_(y,M,Pt,B,$,this.type)}k.isPointLightShadow!==!0&&this.type===aa&&v(k,M),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(R,w,T)};function v(S,y){let M=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(i.x,i.y,{format:Xs,type:bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,M,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,M,f,g,null)}function b(S,y,M,R){let w=null,T=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=M.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=w.uuid,F=y.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let z=L[F];z===void 0&&(z=w.clone(),L[F]=z,y.addEventListener("dispose",E)),w=z}if(w.visible=y.visible,w.wireframe=y.wireframe,R===aa?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:u[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=s.properties.get(w);C.light=M}return w}function _(S,y,M,R,w,T){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===aa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let L=t.update(S),z=S.material;if(Array.isArray(z)){let B=L.groups;for(let k=0,V=B.length;k<V;k++){let G=B[k],Y=z[G.materialIndex];if(Y&&Y.visible){let $=b(S,Y,R,T);S.onBeforeShadow(s,S,y,M,L,$,G),s.renderBufferDirect(M,null,L,$,S,G),S.onAfterShadow(s,S,y,M,L,$,G)}}}else if(z.visible){let B=b(S,z,R,T);S.onBeforeShadow(s,S,y,M,L,B,null),s.renderBufferDirect(M,null,L,B,S,null),S.onAfterShadow(s,S,y,M,L,B,null)}}let F=S.children;for(let L=0,z=F.length;L<z;L++)_(F[L],y,M,R,w,T)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let R=c[M],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function g_(s,t){function e(){let H=!1,ht=new tn,lt=null,Lt=new tn(0,0,0,0);return{setMask:function(At){lt!==At&&!H&&(s.colorMask(At,At,At,At),lt=At)},setLocked:function(At){H=At},setClear:function(At,Ct,qt,ye,wt){wt===!0&&(At*=ye,Ct*=ye,qt*=ye),ht.set(At,Ct,qt,ye),Lt.equals(ht)===!1&&(s.clearColor(At,Ct,qt,ye),Lt.copy(ht))},reset:function(){H=!1,lt=null,Lt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,lt=null,Lt=null,At=null;return{setReversed:function(Ct){if(ht!==Ct){let qt=t.get("EXT_clip_control");Ct?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ht=Ct;let ye=At;At=null,this.setClear(ye)}},getReversed:function(){return ht},setTest:function(Ct){Ct?St(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Ct){lt!==Ct&&!H&&(s.depthMask(Ct),lt=Ct)},setFunc:function(Ct){if(ht&&(Ct=hp[Ct]),Lt!==Ct){switch(Ct){case Al:s.depthFunc(s.NEVER);break;case Rl:s.depthFunc(s.ALWAYS);break;case Cl:s.depthFunc(s.LESS);break;case Xr:s.depthFunc(s.LEQUAL);break;case Pl:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case Il:s.depthFunc(s.GREATER);break;case Dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Lt=Ct}},setLocked:function(Ct){H=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,ht&&(Ct=1-Ct),s.clearDepth(Ct))},reset:function(){H=!1,lt=null,Lt=null,At=null,ht=!1}}}function i(){let H=!1,ht=null,lt=null,Lt=null,At=null,Ct=null,qt=null,ye=null,wt=null;return{setTest:function(Qt){H||(Qt?St(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(Qt){ht!==Qt&&!H&&(s.stencilMask(Qt),ht=Qt)},setFunc:function(Qt,pe,Ot){(lt!==Qt||Lt!==pe||At!==Ot)&&(s.stencilFunc(Qt,pe,Ot),lt=Qt,Lt=pe,At=Ot)},setOp:function(Qt,pe,Ot){(Ct!==Qt||qt!==pe||ye!==Ot)&&(s.stencilOp(Qt,pe,Ot),Ct=Qt,qt=pe,ye=Ot)},setLocked:function(Qt){H=Qt},setClear:function(Qt){wt!==Qt&&(s.clearStencil(Qt),wt=Qt)},reset:function(){H=!1,ht=null,lt=null,Lt=null,At=null,Ct=null,qt=null,ye=null,wt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],g=null,m=!1,x=null,v=null,b=null,_=null,E=null,S=null,y=null,M=new pt(0,0,0),R=0,w=!1,T=null,C=null,F=null,L=null,z=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=V>=2);let Y=null,$={},_t=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),st=new tn().fromArray(_t),vt=new tn().fromArray(Pt);function zt(H,ht,lt,Lt){let At=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(H,Ct),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<lt;qt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(ht+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Ct}let kt={};kt[s.TEXTURE_2D]=zt(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=zt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=zt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=zt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(s.DEPTH_TEST),a.setFunc(Xr),Ft(!1),It(Su),St(s.CULL_FACE),Tt(xs);function St(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function Ht(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Re(H,ht){return d[H]!==ht?(s.bindFramebuffer(H,ht),d[H]=ht,H===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ht),H===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function Zt(H,ht){let lt=p,Lt=!1;if(H){lt=f.get(ht),lt===void 0&&(lt=[],f.set(ht,lt));let At=H.textures;if(lt.length!==At.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,qt=At.length;Ct<qt;Ct++)lt[Ct]=s.COLOR_ATTACHMENT0+Ct;lt.length=At.length,Lt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,Lt=!0);Lt&&s.drawBuffers(lt)}function re(H){return g!==H?(s.useProgram(H),g=H,!0):!1}let ce={[pr]:s.FUNC_ADD,[Df]:s.FUNC_SUBTRACT,[Nf]:s.FUNC_REVERSE_SUBTRACT};ce[Uf]=s.MIN,ce[Ff]=s.MAX;let dt={[zf]:s.ZERO,[Of]:s.ONE,[Bf]:s.SRC_COLOR,[Tu]:s.SRC_ALPHA,[Xf]:s.SRC_ALPHA_SATURATE,[Vf]:s.DST_COLOR,[Hf]:s.DST_ALPHA,[kf]:s.ONE_MINUS_SRC_COLOR,[Au]:s.ONE_MINUS_SRC_ALPHA,[Wf]:s.ONE_MINUS_DST_COLOR,[Gf]:s.ONE_MINUS_DST_ALPHA,[qf]:s.CONSTANT_COLOR,[Yf]:s.ONE_MINUS_CONSTANT_COLOR,[Zf]:s.CONSTANT_ALPHA,[$f]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(H,ht,lt,Lt,At,Ct,qt,ye,wt,Qt){if(H===xs){m===!0&&(Ht(s.BLEND),m=!1);return}if(m===!1&&(St(s.BLEND),m=!0),H!==If){if(H!==x||Qt!==w){if((v!==pr||E!==pr)&&(s.blendEquation(s.FUNC_ADD),v=pr,E=pr),Qt)switch(H){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qe:s.blendFunc(s.ONE,s.ONE);break;case Eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",H);break}else switch(H){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Eu:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",H);break}b=null,_=null,S=null,y=null,M.set(0,0,0),R=0,x=H,w=Qt}return}At=At||ht,Ct=Ct||lt,qt=qt||Lt,(ht!==v||At!==E)&&(s.blendEquationSeparate(ce[ht],ce[At]),v=ht,E=At),(lt!==b||Lt!==_||Ct!==S||qt!==y)&&(s.blendFuncSeparate(dt[lt],dt[Lt],dt[Ct],dt[qt]),b=lt,_=Lt,S=Ct,y=qt),(ye.equals(M)===!1||wt!==R)&&(s.blendColor(ye.r,ye.g,ye.b,wt),M.copy(ye),R=wt),x=H,w=!1}function Rt(H,ht){H.side===ze?Ht(s.CULL_FACE):St(s.CULL_FACE);let lt=H.side===cn;ht&&(lt=!lt),Ft(lt),H.blending===Ws&&H.transparent===!1?Tt(xs):Tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Lt=H.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),N(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(H){T!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),T=H)}function It(H){H!==Cf?(St(s.CULL_FACE),H!==C&&(H===Su?s.cullFace(s.BACK):H===Pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),C=H}function ie(H){H!==F&&(k&&s.lineWidth(H),F=H)}function N(H,ht,lt){H?(St(s.POLYGON_OFFSET_FILL),(L!==ht||z!==lt)&&(L=ht,z=lt,a.getReversed()&&(ht=-ht,lt=-lt),s.polygonOffset(ht,lt))):Ht(s.POLYGON_OFFSET_FILL)}function U(H){H?St(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function q(H){H===void 0&&(H=s.TEXTURE0+B-1),Y!==H&&(s.activeTexture(H),Y=H)}function J(H,ht,lt){lt===void 0&&(Y===null?lt=s.TEXTURE0+B-1:lt=Y);let Lt=$[lt];Lt===void 0&&(Lt={type:void 0,texture:void 0},$[lt]=Lt),(Lt.type!==H||Lt.texture!==ht)&&(Y!==lt&&(s.activeTexture(lt),Y=lt),s.bindTexture(H,ht||kt[H]),Lt.type=H,Lt.texture=ht)}function I(){let H=$[Y];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{s.compressedTexImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function it(){try{s.compressedTexImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function gt(){try{s.texSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function K(){try{s.texSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function Mt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function ot(){try{s.compressedTexSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function ft(){try{s.texStorage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function D(){try{s.texStorage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function A(){try{s.texImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function W(){try{s.texImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function nt(H){return u[H]!==void 0?u[H]:s.getParameter(H)}function j(H,ht){u[H]!==ht&&(s.pixelStorei(H,ht),u[H]=ht)}function xt(H){st.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),st.copy(H))}function bt(H){vt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),vt.copy(H))}function Z(H,ht){let lt=c.get(ht);lt===void 0&&(lt=new WeakMap,c.set(ht,lt));let Lt=lt.get(H);Lt===void 0&&(Lt=s.getUniformBlockIndex(ht,H.name),s.uniformBlockBinding(ht,Lt,Lt),lt.set(H,Lt))}function tt(H,ht,lt){let At=c.get(ht).get(H);l[At]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,lt),l[At]=lt)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,$={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,x=null,v=null,b=null,_=null,E=null,S=null,y=null,M=new pt(0,0,0),R=0,w=!1,T=null,C=null,F=null,L=null,z=null,st.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ht,bindFramebuffer:Re,drawBuffers:Zt,useProgram:re,setBlending:Tt,setMaterial:Rt,setFlipSided:Ft,setCullFace:It,setLineWidth:ie,setPolygonOffset:N,setScissorTest:U,activeTexture:q,bindTexture:J,unbindTexture:I,compressedTexImage2D:rt,compressedTexImage3D:it,texImage2D:A,texImage3D:W,pixelStorei:j,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:tt,texStorage2D:ft,texStorage3D:D,texSubImage2D:gt,texSubImage3D:K,compressedTexSubImage2D:Mt,compressedTexSubImage3D:ot,scissor:xt,viewport:bt,reset:yt}}function x_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,A){return m?new OffscreenCanvas(D,A):Ga("canvas")}function v(D,A,W){let nt=1,j=ft(D);if((j.width>W||j.height>W)&&(nt=W/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xt=Math.floor(nt*j.width),bt=Math.floor(nt*j.height);d===void 0&&(d=x(xt,bt));let Z=A?x(xt,bt):d;return Z.width=xt,Z.height=bt,Z.getContext("2d").drawImage(D,0,0,xt,bt),se("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+xt+"x"+bt+")."),Z}else return"data"in D&&se("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),D;return D}function b(D){return D.generateMipmaps}function _(D){s.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(D,A,W,nt,j,xt=!1){if(D!==null){if(s[D]!==void 0)return s[D];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;nt&&(bt=t.get("EXT_texture_norm16"),bt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===s.RED&&(W===s.FLOAT&&(Z=s.R32F),W===s.HALF_FLOAT&&(Z=s.R16F),W===s.UNSIGNED_BYTE&&(Z=s.R8),W===s.UNSIGNED_SHORT&&bt&&(Z=bt.R16_EXT),W===s.SHORT&&bt&&(Z=bt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.R8UI),W===s.UNSIGNED_SHORT&&(Z=s.R16UI),W===s.UNSIGNED_INT&&(Z=s.R32UI),W===s.BYTE&&(Z=s.R8I),W===s.SHORT&&(Z=s.R16I),W===s.INT&&(Z=s.R32I)),A===s.RG&&(W===s.FLOAT&&(Z=s.RG32F),W===s.HALF_FLOAT&&(Z=s.RG16F),W===s.UNSIGNED_BYTE&&(Z=s.RG8),W===s.UNSIGNED_SHORT&&bt&&(Z=bt.RG16_EXT),W===s.SHORT&&bt&&(Z=bt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RG8UI),W===s.UNSIGNED_SHORT&&(Z=s.RG16UI),W===s.UNSIGNED_INT&&(Z=s.RG32UI),W===s.BYTE&&(Z=s.RG8I),W===s.SHORT&&(Z=s.RG16I),W===s.INT&&(Z=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),W===s.UNSIGNED_INT&&(Z=s.RGB32UI),W===s.BYTE&&(Z=s.RGB8I),W===s.SHORT&&(Z=s.RGB16I),W===s.INT&&(Z=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),W===s.UNSIGNED_INT&&(Z=s.RGBA32UI),W===s.BYTE&&(Z=s.RGBA8I),W===s.SHORT&&(Z=s.RGBA16I),W===s.INT&&(Z=s.RGBA32I)),A===s.RGB&&(W===s.UNSIGNED_SHORT&&bt&&(Z=bt.RGB16_EXT),W===s.SHORT&&bt&&(Z=bt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),A===s.RGBA){let tt=xt?Ha:Te.getTransfer(j);W===s.FLOAT&&(Z=s.RGBA32F),W===s.HALF_FLOAT&&(Z=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Z=tt===Oe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&bt&&(Z=bt.RGBA16_EXT),W===s.SHORT&&bt&&(Z=bt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(D,A){let W;return D?A===null||A===Ci||A===xr?W=s.DEPTH24_STENCIL8:A===mi?W=s.DEPTH32F_STENCIL8:A===la&&(W=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ci||A===xr?W=s.DEPTH_COMPONENT24:A===mi?W=s.DEPTH_COMPONENT32F:A===la&&(W=s.DEPTH_COMPONENT16),W}function M(D,A){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Rn&&D.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function R(D){let A=new WeakRef(D);n.get(D).__ref=A,p.add(A),g.register(D,A,A)}function w(D){let A=n.get(D).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function T(D){F(D.target)}function C(D){L(D.target)}function F(D){D.removeEventListener("dispose",T),w(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",C),w(D),V(D)}function z(){for(let D of p){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):F(A))}p.clear(),u.clear()}function B(D){let A=n.get(D);if(A.__webglInit===void 0)return;let W=D.source,nt=f.get(W);if(nt){let j=nt[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(D),Object.keys(nt).length===0&&f.delete(W)}n.remove(D)}function k(D){let A=n.get(D);s.deleteTexture(A.__webglTexture);let W=D.source,nt=f.get(W);delete nt[A.__cacheKey],a.memory.textures--}function V(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&F(W),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let xt=0;xt<A.__webglFramebuffer[j].length;xt++)s.deleteFramebuffer(A.__webglFramebuffer[j][xt]);else s.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)s.deleteFramebuffer(A.__webglFramebuffer[j]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let nt=D.textures;for(let j=0,xt=nt.length;j<xt;j++){let bt=n.get(nt[j]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(D)}let G=0;function Y(){G=0}function $(){return G}function _t(D){G=D}function Pt(){let D=G;return D>=i.maxTextures&&se("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,D}function st(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function vt(D,A){let W=n.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let nt=D.image;if(nt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(W,D,A);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function zt(D,A){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Rt(W,D,A);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function kt(D,A){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Rt(W,D,A);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function St(D,A){let W=n.get(D);if(D.version>0&&W.__version!==D.version){Ft(W,D,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let Ht={[zs]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Nl]:s.MIRRORED_REPEAT},Re={[Rn]:s.NEAREST,[jf]:s.NEAREST_MIPMAP_NEAREST,[wo]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[lc]:s.LINEAR_MIPMAP_NEAREST,[vs]:s.LINEAR_MIPMAP_LINEAR},Zt={[np]:s.NEVER,[Ou]:s.ALWAYS,[ip]:s.LESS,[Fu]:s.LEQUAL,[sp]:s.EQUAL,[zu]:s.GEQUAL,[rp]:s.GREATER,[ap]:s.NOTEQUAL};function re(D,A){if(A.type===mi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ln||A.magFilter===lc||A.magFilter===wo||A.magFilter===vs||A.minFilter===Ln||A.minFilter===lc||A.minFilter===wo||A.minFilter===vs)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Ht[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Ht[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Ht[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Re[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Re[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rn||A.minFilter!==wo&&A.minFilter!==vs||A.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ce(D,A){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",T),R(A));let nt=A.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let xt=st(A);if(xt!==D.__cacheKey){j[xt]===void 0&&(j[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[xt].usedTimes++;let bt=j[D.__cacheKey];bt!==void 0&&(j[D.__cacheKey].usedTimes--,bt.usedTimes===0&&k(A)),D.__cacheKey=xt,D.__webglTexture=j[xt].texture}return W}function dt(D,A,W){return Math.floor(Math.floor(D/W)/A)}function Tt(D,A,W,nt){let xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,nt,A.data);else{xt.sort((H,ht)=>H.start-ht.start);let bt=0;for(let H=1;H<xt.length;H++){let ht=xt[bt],lt=xt[H],Lt=ht.start+ht.count,At=dt(lt.start,A.width,4),Ct=dt(ht.start,A.width,4);lt.start<=Lt+1&&At===Ct&&dt(lt.start+lt.count-1,A.width,4)===At?ht.count=Math.max(ht.count,lt.start+lt.count-ht.start):(++bt,xt[bt]=lt)}xt.length=bt+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let H=0,ht=xt.length;H<ht;H++){let lt=xt[H],Lt=Math.floor(lt.start/4),At=Math.ceil(lt.count/4),Ct=Lt%A.width,qt=Math.floor(Lt/A.width),ye=At,wt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(s.TEXTURE_2D,0,Ct,qt,ye,wt,W,nt,A.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function Rt(D,A,W){let nt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=s.TEXTURE_3D);let j=ce(D,A),xt=A.source;e.bindTexture(nt,D.__webglTexture,s.TEXTURE0+W);let bt=n.get(xt);if(xt.version!==bt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let wt=Te.getPrimaries(Te.workingColorSpace),Qt=A.colorSpace===Li?null:Te.getPrimaries(A.colorSpace),pe=A.colorSpace===Li||wt===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=v(A.image,!1,i.maxTextureSize);tt=ot(A,tt);let yt=r.convert(A.format,A.colorSpace),H=r.convert(A.type),ht=S(A.internalFormat,yt,H,A.normalized,A.colorSpace,A.isVideoTexture);re(nt,A);let lt,Lt=A.mipmaps,At=A.isVideoTexture!==!0,Ct=bt.__version===void 0||j===!0,qt=xt.dataReady,ye=M(A,tt);if(A.isDepthTexture)ht=y(A.format===ys,A.type),Ct&&(At?e.texStorage2D(s.TEXTURE_2D,1,ht,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,ht,tt.width,tt.height,0,yt,H,null));else if(A.isDataTexture)if(Lt.length>0){At&&Ct&&e.texStorage2D(s.TEXTURE_2D,ye,ht,Lt[0].width,Lt[0].height);for(let wt=0,Qt=Lt.length;wt<Qt;wt++)lt=Lt[wt],At?qt&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,lt.width,lt.height,yt,H,lt.data):e.texImage2D(s.TEXTURE_2D,wt,ht,lt.width,lt.height,0,yt,H,lt.data);A.generateMipmaps=!1}else At?(Ct&&e.texStorage2D(s.TEXTURE_2D,ye,ht,tt.width,tt.height),qt&&Tt(A,tt,yt,H)):e.texImage2D(s.TEXTURE_2D,0,ht,tt.width,tt.height,0,yt,H,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){At&&Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ye,ht,Lt[0].width,Lt[0].height,tt.depth);for(let wt=0,Qt=Lt.length;wt<Qt;wt++)if(lt=Lt[wt],A.format!==Pi)if(yt!==null)if(At){if(qt)if(A.layerUpdates.size>0){let pe=$u(lt.width,lt.height,A.format,A.type);for(let Ot of A.layerUpdates){let He=lt.data.subarray(Ot*pe/lt.data.BYTES_PER_ELEMENT,(Ot+1)*pe/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,Ot,lt.width,lt.height,1,yt,He)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,0,lt.width,lt.height,tt.depth,yt,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,wt,ht,lt.width,lt.height,tt.depth,0,lt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?qt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,0,lt.width,lt.height,tt.depth,yt,H,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,wt,ht,lt.width,lt.height,tt.depth,0,yt,H,lt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{At&&Ct&&e.texStorage2D(s.TEXTURE_2D,ye,ht,Lt[0].width,Lt[0].height);for(let wt=0,Qt=Lt.length;wt<Qt;wt++)lt=Lt[wt],A.format!==Pi?yt!==null?At?qt&&e.compressedTexSubImage2D(s.TEXTURE_2D,wt,0,0,lt.width,lt.height,yt,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,wt,ht,lt.width,lt.height,0,lt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?qt&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,lt.width,lt.height,yt,H,lt.data):e.texImage2D(s.TEXTURE_2D,wt,ht,lt.width,lt.height,0,yt,H,lt.data)}else if(A.isDataArrayTexture)if(At){if(Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ye,ht,tt.width,tt.height,tt.depth),qt)if(A.layerUpdates.size>0){let wt=$u(tt.width,tt.height,A.format,A.type);for(let Qt of A.layerUpdates){let pe=tt.data.subarray(Qt*wt/tt.data.BYTES_PER_ELEMENT,(Qt+1)*wt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qt,tt.width,tt.height,1,yt,H,pe)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,yt,H,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,tt.width,tt.height,tt.depth,0,yt,H,tt.data);else if(A.isData3DTexture)At?(Ct&&e.texStorage3D(s.TEXTURE_3D,ye,ht,tt.width,tt.height,tt.depth),qt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,yt,H,tt.data)):e.texImage3D(s.TEXTURE_3D,0,ht,tt.width,tt.height,tt.depth,0,yt,H,tt.data);else if(A.isFramebufferTexture){if(Ct)if(At)e.texStorage2D(s.TEXTURE_2D,ye,ht,tt.width,tt.height);else{let wt=tt.width,Qt=tt.height;for(let pe=0;pe<ye;pe++)e.texImage2D(s.TEXTURE_2D,pe,ht,wt,Qt,0,yt,H,null),wt>>=1,Qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){let wt=s.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),tt.parentNode!==wt){wt.appendChild(tt),u.add(A),wt.onpaint=Qt=>{let pe=Qt.changedElements;for(let Ot of u)pe.includes(Ot.image)&&(Ot.needsUpdate=!0)},wt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let pe=s.RGBA,Ot=s.RGBA,He=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,pe,Ot,He,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(At&&Ct){let wt=ft(Lt[0]);e.texStorage2D(s.TEXTURE_2D,ye,ht,wt.width,wt.height)}for(let wt=0,Qt=Lt.length;wt<Qt;wt++)lt=Lt[wt],At?qt&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,yt,H,lt):e.texImage2D(s.TEXTURE_2D,wt,ht,yt,H,lt);A.generateMipmaps=!1}else if(At){if(Ct){let wt=ft(tt);e.texStorage2D(s.TEXTURE_2D,ye,ht,wt.width,wt.height)}qt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,H,tt)}else e.texImage2D(s.TEXTURE_2D,0,ht,yt,H,tt);b(A)&&A.mipmapsAutoUpdate===!0&&_(nt),bt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ft(D,A,W){if(A.image.length!==6)return;let nt=ce(D,A),j=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+W);let xt=n.get(j);if(j.version!==xt.__version||nt===!0){e.activeTexture(s.TEXTURE0+W);let bt=Te.getPrimaries(Te.workingColorSpace),Z=A.colorSpace===Li?null:Te.getPrimaries(A.colorSpace),tt=A.colorSpace===Li||bt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,ht=[];for(let Ot=0;Ot<6;Ot++)!yt&&!H?ht[Ot]=v(A.image[Ot],!0,i.maxCubemapSize):ht[Ot]=H?A.image[Ot].image:A.image[Ot],ht[Ot]=ot(A,ht[Ot]);let lt=ht[0],Lt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),Ct=S(A.internalFormat,Lt,At,A.normalized,A.colorSpace),qt=A.isVideoTexture!==!0,ye=xt.__version===void 0||nt===!0,wt=j.dataReady,Qt=M(A,lt);re(s.TEXTURE_CUBE_MAP,A);let pe;if(A.isDepthTexture){if(Ct=y(A.format===ys,A.type),ye)if(qt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ct,lt.width,lt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ct,lt.width,lt.height,0,Lt,At,null)}else if(yt){qt&&ye&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,Ct,lt.width,lt.height);for(let Ot=0;Ot<6;Ot++){pe=ht[Ot].mipmaps;for(let He=0;He<pe.length;He++){let wn=pe[He];A.format!==Pi?Lt!==null?qt?wt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He,0,0,wn.width,wn.height,Lt,wn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He,Ct,wn.width,wn.height,0,wn.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He,0,0,wn.width,wn.height,Lt,At,wn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He,Ct,wn.width,wn.height,0,Lt,At,wn.data)}}}else{if(pe=A.mipmaps,qt&&ye){pe.length>0&&Qt++;let Ot=ft(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,Ct,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(H){qt?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,ht[Ot].width,ht[Ot].height,Lt,At,ht[Ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ct,ht[Ot].width,ht[Ot].height,0,Lt,At,ht[Ot].data);for(let He=0;He<pe.length;He++){let Ps=pe[He].image[Ot].image;qt?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He+1,0,0,Ps.width,Ps.height,Lt,At,Ps.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He+1,Ct,Ps.width,Ps.height,0,Lt,At,Ps.data)}}else{qt?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Lt,At,ht[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ct,Lt,At,ht[Ot]);for(let He=0;He<pe.length;He++){let wn=pe[He];qt?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He+1,0,0,Lt,At,wn.image[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,He+1,Ct,Lt,At,wn.image[Ot])}}}b(A)&&A.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),xt.__version=j.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function It(D,A,W,nt,j,xt){let bt=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),tt=S(W.internalFormat,bt,Z,W.normalized,W.colorSpace),yt=n.get(A),H=n.get(W);if(H.__renderTarget=A,!yt.__hasExternalTextures){let ht=Math.max(1,A.width>>xt),lt=Math.max(1,A.height>>xt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,xt,tt,ht,lt,A.depth,0,bt,Z,null):e.texImage2D(j,xt,tt,ht,lt,0,bt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),K(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,j,H.__webglTexture,0,gt(A)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,j,H.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(D,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){let nt=A.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,xt=y(A.stencilBuffer,j),bt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;K(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt(A),xt,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt(A),xt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,xt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,D)}else{let nt=A.textures;for(let j=0;j<nt.length;j++){let xt=nt[j],bt=r.convert(xt.format,xt.colorSpace),Z=r.convert(xt.type),tt=S(xt.internalFormat,bt,Z,xt.normalized,xt.colorSpace);K(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt(A),tt,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt(A),tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,tt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function N(D,A,W){let nt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(A.depthTexture);j.__renderTarget=A;let xt=nt?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),nt?St(A.depthTexture,0):vt(A.depthTexture,0);let bt=j.__webglTexture,Z=gt(A),tt=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,yt=A.depthTexture.format===ys?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===ps)K(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,tt,bt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,yt,tt,bt,0);else if(A.depthTexture.format===ys)K(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,tt,bt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,yt,tt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(D){let A=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let nt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=nt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)N(A.__webglFramebuffer[nt],D,nt);else D.texture.mipmaps.length>0?N(A.__webglFramebuffer[0],D,0):N(A.__webglFramebuffer,D,0);else if(W){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=s.createRenderbuffer(),ie(A.__webglDepthbuffer[nt],D,!1);else{let j=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ie(A.__webglDepthbuffer,D,!1);else{let j=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function q(D,A,W){let nt=n.get(D);A!==void 0&&It(nt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&U(D)}function J(D){let A=D.texture,W=n.get(D),nt=n.get(A);D.addEventListener("dispose",C),R(D);let j=D.textures,xt=D.isWebGLCubeRenderTarget===!0,bt=j.length>1;if(bt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=A.version,a.memory.textures++),xt){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let tt=0;tt<A.mipmaps.length;tt++)W.__webglFramebuffer[Z][tt]=s.createFramebuffer()}else W.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)W.__webglFramebuffer[Z]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(bt)for(let Z=0,tt=j.length;Z<tt;Z++){let yt=n.get(j[Z]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&K(D)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let tt=j[Z];W.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let yt=r.convert(tt.format,tt.colorSpace),H=r.convert(tt.type),ht=S(tt.internalFormat,yt,H,tt.normalized,tt.colorSpace,D.isXRRenderTarget===!0),lt=gt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,ht,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),re(s.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)It(W.__webglFramebuffer[Z][tt],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,tt);else It(W.__webglFramebuffer[Z],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(A)?_(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let Z=0,tt=j.length;Z<tt;Z++){let yt=j[Z],H=n.get(yt),ht=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,H.__webglTexture),re(ht,yt),It(W.__webglFramebuffer,D,yt,s.COLOR_ATTACHMENT0+Z,ht,0),b(yt)&&_(ht)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Z=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),re(Z,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)It(W.__webglFramebuffer[tt],D,A,s.COLOR_ATTACHMENT0,Z,tt);else It(W.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,Z,0);b(A)?_(Z):A.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&U(D)}function I(D){let A=D.textures;for(let W=0,nt=A.length;W<nt;W++){let j=A[W];if(b(j)&&j.mipmapsAutoUpdate===!0){let xt=E(D),bt=n.get(j).__webglTexture;e.bindTexture(xt,bt),_(xt),e.unbindTexture()}}}let rt=[];function it(D){if(D.samples>0){if(K(D)===!1){let A=D.textures,W=D.width,nt=D.height,j=s.COLOR_BUFFER_BIT,xt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(D),Z=A.length>1;if(Z)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let H=n.get(A[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,W,nt,0,0,W,nt,j,s.NEAREST),l===!0&&(rt.length=0,rt.push(s.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&rt.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let H=n.get(A[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function gt(D){return Math.min(i.maxSamples,D.samples)}function K(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function ot(D,A){let W=D.colorSpace,nt=D.format,j=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==ka&&W!==Li&&(Te.getTransfer(W)===Oe?(nt!==Pi||j!==Qn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",W)),A}function ft(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=_t,this.setTexture2D=vt,this.setTexture2DArray=zt,this.setTexture3D=kt,this.setTextureCube=St,this.rebindTextures=q,this.setupRenderTarget=J,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=It,this.useMultisampledRTT=K,this.dispose=z}function v_(s,t){function e(n,i=Li){let r,a=Te.getTransfer(i);if(n===Qn)return s.UNSIGNED_BYTE;if(n===hc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return s.BYTE;if(n===Lu)return s.SHORT;if(n===la)return s.UNSIGNED_SHORT;if(n===cc)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===mi)return s.FLOAT;if(n===bn)return s.HALF_FLOAT;if(n===Nu)return s.ALPHA;if(n===Uu)return s.RGB;if(n===Pi)return s.RGBA;if(n===ps)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===dc)return s.RED;if(n===fc)return s.RED_INTEGER;if(n===Xs)return s.RG;if(n===pc)return s.RG_INTEGER;if(n===mc)return s.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===vc||n===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===Mc||n===bc||n===Sc||n===Ec||n===Po||n===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===Mc)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Nc||n===Uc||n===Fc||n===zc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Wc||n===Lo||n===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:y_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends ki{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new cd,x={},v=e.getContextAttributes(),b=null,_=null,E=[],S=[],y=new ct,M=null,R=null,w=new Bn;w.viewport=new tn;let T=new Bn;T.viewport=new tn;let C=[w,T],F=new sc,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=E[st];return vt===void 0&&(vt=new Jr,E[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=E[st];return vt===void 0&&(vt=new Jr,E[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=E[st];return vt===void 0&&(vt=new Jr,E[st]=vt),vt.getHandSpace()};function B(st){let vt=S.indexOf(st.inputSource);if(vt===-1)return;let zt=E[vt];zt!==void 0&&(zt.update(st.inputSource,st.frame,c||a),zt.dispatchEvent({type:st.type,data:st.inputSource}))}function k(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",V);for(let st=0;st<E.length;st++){let vt=S[st];vt!==null&&(S[st]=null,E[st].disconnect(vt))}L=null,z=null,m.reset();for(let st in x)delete x[st];if(t.setRenderTarget(b),f=null,d=null,u=null,i=null,_=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),R!==null){let st=R.camera;st.fov=R.fov,st.zoom=R.zoom,st.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",k),i.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,kt=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=v.stencil?ys:ps,kt=v.stencil?xr:Ci);let Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ln(d.textureWidth,d.textureHeight,{format:Pi,type:Qn,depthTexture:new gs(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let zt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,zt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ln(f.framebufferWidth,f.framebufferHeight,{format:Pi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Pt.setContext(i),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(st){for(let vt=0;vt<st.removed.length;vt++){let zt=st.removed[vt],kt=S.indexOf(zt);kt>=0&&(S[kt]=null,E[kt].disconnect(zt))}for(let vt=0;vt<st.added.length;vt++){let zt=st.added[vt],kt=S.indexOf(zt);if(kt===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=S.length){S.push(zt),kt=Ht;break}else if(S[Ht]===null){S[Ht]=zt,kt=Ht;break}if(kt===-1)break}let St=E[kt];St&&St.connect(zt)}}function G(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let vt=st.near,zt=st.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(zt=m.depthFar)),F.near=T.near=w.near=vt,F.far=T.far=w.far=zt,(L!==F.near||z!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,z=F.far),F.layers.mask=st.layers.mask|6,w.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let kt=st.parent,St=F.cameras;G(F,kt);for(let Ht=0;Ht<St.length;Ht++)G(St[Ht],kt);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&st.isPerspectiveCamera&&(R={camera:st,fov:st.fov,zoom:st.zoom}),Y(st,F,kt)};function Y(st,vt,zt){zt===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(zt.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Zr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(st){return x[st]};let $=null;function _t(st,vt){if(h=vt.getViewerPose(c||a),p=vt,h!==null){let zt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;zt.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let Zt=0;Zt<zt.length;Zt++){let re=zt[Zt],ce=null;if(f!==null)ce=f.getViewport(re);else{let Tt=u.getViewSubImage(d,re);ce=Tt.viewport,Zt===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let dt=C[Zt];dt===void 0&&(dt=new Bn,dt.layers.enable(Zt),dt.viewport=new tn,C[Zt]=dt),dt.matrix.fromArray(re.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(re.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ce.x,ce.y,ce.width,ce.height),Zt===0&&(F.matrix.copy(dt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(dt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Zt=u.getDepthInformation(zt[0]);Zt&&Zt.isValid&&Zt.texture&&m.init(Zt,i.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Zt=0;Zt<zt.length;Zt++){let re=zt[Zt].camera;if(re){let ce=x[re];ce||(ce=new Qa,x[re]=ce);let dt=u.getCameraImage(re);ce.sourceTexture=dt}}}}for(let zt=0;zt<E.length;zt++){let kt=S[zt],St=E[zt];kt!==null&&St!==void 0&&St.update(kt,vt,c||a)}$&&$(st,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),p=null}let Pt=new kp;Pt.setAnimationLoop(_t),this.setAnimationLoop=function(st){$=st},this.dispose=function(){}}},M_=new me,Jp=new le;Jp.set(-1,0,0,0,1,0,0,0,1);function b_(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,qu(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,b,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===cn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===cn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S_(s,t,e,n){let i={},r={};function a(v,b){let _=b.program;n.uniformBlockBinding(v,_,i[v.id])}function o(v,b){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=s.createBuffer(),_=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],_=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,y=_.length;S<y;S++){let M=_[S];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)h(M[R],S,R,E);else h(M,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,_,E){if(d(v,b,_,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let R=0;R<y.length;R++){let w=y[R],T=g(w,!0);u(w,v.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function d(v,b,_,E){let S=v.value,y=b+"_"+_;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let M=E[y],R=!1;for(let w=0;w<S.length;w++)f(S[w],M,w)===!0&&(R=!0);return R}return f(S,E,y)}function f(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let E=b[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let b=v.uniforms,_=0,E=16;for(let y=0,M=b.length;y<M;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let w=0,T=R.length;w<T;w++){let C=R[w],F=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(b[y])||Array.isArray(C.value),z=_;for(let k=0,V=F.length;k<V;k++){let G=F[k],Y=g(G,L),$=_%E,_t=$%Y.boundary,Pt=$+_t;_+=_t,Pt!==0&&E-Pt<Y.storage&&(_+=E-Pt),k===0&&(z=_),_+=Y.storage}let B=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new B((_-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let S=_%E;return S>0&&(_+=E-S),v.__size=_,v.__cache={},this}function g(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):se("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function w_(){return $i===null&&($i=new or(E_,16,16,Xs,bn),$i.name="DFG_LUT",$i.minFilter=Ln,$i.magFilter=Ln,$i.wrapS=Oi,$i.wrapT=Oi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Jc=class{constructor(t={}){let{canvas:e=op(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=f,m=new Set([mc,pc,fc]),x=new Set([Qn,Ci,la,xr,hc,uc]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,S=null,y=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,C=null,F=null,L=null,z=null;this._outputColorSpace=rn;let B=0,k=0,V=null,G=-1,Y=null,$=new tn,_t=new tn,Pt=null,st=new pt(0),vt=0,zt=e.width,kt=e.height,St=1,Ht=null,Re=null,Zt=new tn(0,0,zt,kt),re=new tn(0,0,zt,kt),ce=!1,dt=new Os,Tt=new Bl,Rt=!1,Ft=!1,It=new me,ie=new O,N=new tn,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function J(){return V===null?St:1}let I=n;function rt(P,X){return e.getContext(P,X)}let it,gt,K,Mt,ot,ft,D,A,W,nt,j,xt,bt,Z,tt,yt,H,ht,lt,Lt,At,Ct,qt;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),I===null){let X="webgl2";if(I=rt(X,P),I===null)throw rt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(P){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),oe("WebGLRenderer: "+P.message),P}function ye(){it=new Fv(I),it.init(),At=new v_(I,it),gt=new wv(I,it,t,At),K=new g_(I,it),gt.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),F=I.createFramebuffer(),L=I.createFramebuffer(),z=I.createFramebuffer(),Mt=new Bv(I),ot=new n_,ft=new x_(I,it,K,ot,gt,At,Mt),D=new Uv(w),A=new Hg(I),Ct=new Sv(I,A),W=new zv(I,A,Mt,Ct),nt=new Hv(I,W,A,Ct,Mt),ht=new kv(I,gt,ft),tt=new Tv(ot),j=new e_(w,D,it,gt,Ct,tt),xt=new b_(w,ot),bt=new s_,Z=new h_(it),H=new bv(w,D,K,nt,p,l),yt=new m_(w,nt,gt),qt=new S_(I,Mt,gt,K),lt=new Ev(I,it,Mt),Lt=new Ov(I,it,Mt),Mt.programs=j.programs,w.capabilities=gt,w.extensions=it,w.properties=ot,w.renderLists=bt,w.shadowMap=yt,w.state=K,w.info=Mt}g!==Qn&&(R=new Vv(g,e.width,e.height,o,i,r));let wt=new hd(w,I);this.xr=wt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=it.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=it.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(P){P!==void 0&&(St=P,this.setSize(zt,kt,!1))},this.getSize=function(P){return P.set(zt,kt)},this.setSize=function(P,X,at=!0){if(wt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=P,kt=X,e.width=Math.floor(P*St),e.height=Math.floor(X*St),at===!0&&(e.style.width=P+"px",e.style.height=X+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(zt*St,kt*St).floor()},this.setDrawingBufferSize=function(P,X,at){zt=P,kt=X,St=at,e.width=Math.floor(P*at),e.height=Math.floor(X*at),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(g===Qn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy($)},this.getViewport=function(P){return P.copy(Zt)},this.setViewport=function(P,X,at,Q){P.isVector4?Zt.set(P.x,P.y,P.z,P.w):Zt.set(P,X,at,Q),K.viewport($.copy(Zt).multiplyScalar(J()).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,X,at,Q){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,X,at,Q),K.scissor(_t.copy(re).multiplyScalar(J()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){K.setScissorTest(ce=P)},this.setOpaqueSort=function(P){Ht=P},this.setTransparentSort=function(P){Re=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,at=!0){let Q=0;if(P){let et=!1;if(V!==null){let Nt=V.texture.format;et=m.has(Nt)}if(et){let Nt=V.texture.type,Gt=x.has(Nt),Dt=H.getClearColor(),Bt=H.getClearAlpha(),$t=Dt.r,he=Dt.g,Ce=Dt.b;Gt?(v[0]=$t,v[1]=he,v[2]=Ce,v[3]=Bt,I.clearBufferuiv(I.COLOR,0,v)):(b[0]=$t,b[1]=he,b[2]=Ce,b[3]=Bt,I.clearBufferiv(I.COLOR,0,b))}else Q|=I.COLOR_BUFFER_BIT}X&&(Q|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(Q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&I.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),H.dispose(),bt.dispose(),Z.dispose(),ft.dispose(),ot.dispose(),D.dispose(),nt.dispose(),W.dispose(),Ct.dispose(),qt.dispose(),j.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ud),wt.removeEventListener("sessionend",Fd),tr.stop()};function Qt(P){P.preventDefault(),Va("WebGLRenderer: Context Lost."),T=!0}function pe(){Va("WebGLRenderer: Context Restored."),T=!1;let P=Mt.autoReset,X=yt.enabled,at=yt.autoUpdate,Q=yt.needsUpdate,et=yt.type;ye(),Mt.autoReset=P,yt.enabled=X,yt.autoUpdate=at,yt.needsUpdate=Q,yt.type=et}function Ot(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function He(P){let X=P.target;X.removeEventListener("dispose",He),wn(X)}function wn(P){Ps(P),ot.remove(P)}function Ps(P){let X=ot.get(P).programs;X!==void 0&&(X.forEach(function(at){j.releaseProgram(at)}),P.isShaderMaterial&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,at,Q,et,Nt){X===null&&(X=U);let Gt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Dt=lm(P,X,at,Q,et);K.setMaterial(Q,Gt);let Bt=at.index,$t=1;if(Q.wireframe===!0){if(Bt=W.getWireframeAttribute(at),Bt===void 0)return;$t=2}let he=at.drawRange,Ce=at.attributes.position,Vt=he.start*$t,Pe=(he.start+he.count)*$t;Nt!==null&&(Vt=Math.max(Vt,Nt.start*$t),Pe=Math.min(Pe,(Nt.start+Nt.count)*$t)),Bt!==null?(Vt=Math.max(Vt,0),Pe=Math.min(Pe,Bt.count)):Ce!=null&&(Vt=Math.max(Vt,0),Pe=Math.min(Pe,Ce.count));let dn=Pe-Vt;if(dn<0||dn===1/0)return;Ct.setup(et,Q,Dt,at,Bt);let Je,Ze=lt;if(Bt!==null&&(Je=A.get(Bt),Ze=Lt,Ze.setIndex(Je)),et.isMesh)Q.wireframe===!0?(K.setLineWidth(Q.wireframeLinewidth*J()),Ze.setMode(I.LINES)):Ze.setMode(I.TRIANGLES);else if(et.isLine){let Un=Q.linewidth;Un===void 0&&(Un=1),K.setLineWidth(Un*J()),et.isLineSegments?Ze.setMode(I.LINES):et.isLineLoop?Ze.setMode(I.LINE_LOOP):Ze.setMode(I.LINE_STRIP)}else et.isPoints?Ze.setMode(I.POINTS):et.isSprite&&Ze.setMode(I.TRIANGLES);if(et.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Ze.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Un=et._multiDrawStarts,Wt=et._multiDrawCounts,Gn=et._multiDrawCount,ke=Bt?A.get(Bt).bytesPerElement:1,er=ot.get(Q).currentProgram.getUniforms();for(let Fn=0;Fn<Gn;Fn++)er.setValue(I,"_gl_DrawID",Fn),Ze.render(Un[Fn]/ke,Wt[Fn])}else if(et.isInstancedMesh)Ze.renderInstances(Vt,dn,et.count);else if(at.isInstancedBufferGeometry){let Un=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Wt=Math.min(at.instanceCount,Un);Ze.renderInstances(Vt,dn,Wt)}else Ze.render(Vt,dn)};function Nd(P,X,at,Q){C!==null&&P.isNodeMaterial&&C.setObject(Q,P),Rt===!0&&tt.setState(P,at,!1),P.transparent===!0&&P.side===ze&&P.forceSinglePass===!1?(P.side=cn,P.needsUpdate=!0,Sa(P,X,Q),P.side=Vs,P.needsUpdate=!0,Sa(P,X,Q),P.side=ze):Sa(P,X,Q)}this.compile=function(P,X,at=null){at===null&&(at=P),C!==null&&C.renderStart(P,X,at),S=Z.get(at),S.init(X),M.push(S),at.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),P!==at&&P.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),Ft=this.localClippingEnabled,Rt=tt.init(this.clippingPlanes,Ft),Rt===!0&&tt.setGlobalState(this.clippingPlanes,X),C!==null&&yt.render(S.state.shadowsArray,at,X);let Q=new Set;return P.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Nt=et.material;if(Nt)if(Array.isArray(Nt))for(let Gt=0;Gt<Nt.length;Gt++){let Dt=Nt[Gt];Nd(Dt,at,X,et),Q.add(Dt)}else Nd(Nt,at,X,et),Q.add(Nt)}),S=M.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(P,X,at=null){let Q=this.compile(P,X,at);return new Promise(et=>{function Nt(){if(Q.forEach(function(Gt){let Bt=ot.get(Gt).currentProgram;(Bt===void 0||Bt.isReady())&&Q.delete(Gt)}),Q.size===0){et(P);return}setTimeout(Nt,10)}it.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Bh=null;function am(P){Bh&&Bh(P)}function Ud(){tr.stop()}function Fd(){tr.start()}let tr=new kp;tr.setAnimationLoop(am),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(P){Bh=P,wt.setAnimationLoop(P),P===null?tr.stop():tr.start()},wt.addEventListener("sessionstart",Ud),wt.addEventListener("sessionend",Fd),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(P,X);let at=wt.enabled===!0&&wt.isPresenting===!0,Q=R!==null&&(V===null||at)&&R.begin(w,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(X),X=wt.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,X,V),S=Z.get(P,M.length),S.init(X),S.state.textureUnits=ft.getTextureUnits(),M.push(S),It.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Tt.setFromArrayCamera(X):dt.setFromProjectionMatrix(It,pi,X.reversedDepth),Ft=this.localClippingEnabled,Rt=tt.init(this.clippingPlanes,Ft),E=bt.get(P,y.length),E.init(),y.push(E),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Gt=w.xr.getDepthSensingMesh();Gt!==null&&kh(Gt,X,-1/0,w.sortObjects)}kh(P,X,0,w.sortObjects),E.finish(),C!==null&&C.updateLights(S.state.lightsArray),w.sortObjects===!0&&E.sort(Ht,Re),q=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,q&&H.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&tt.beginShadows();let et=S.state.shadowsArray;if(yt.render(et,P,X),Rt===!0&&tt.endShadows(),(Q&&R.hasRenderPass())===!1){let Gt=E.opaque,Dt=E.transmissive;if(S.setupLights(),X.isArrayCamera){let Bt=X.cameras;if(Dt.length>0)for(let $t=0,he=Bt.length;$t<he;$t++){let Ce=Bt[$t];Od(Gt,Dt,P,Ce)}q&&H.render(P);for(let $t=0,he=Bt.length;$t<he;$t++){let Ce=Bt[$t];zd(E,P,Ce,Ce.viewport)}}else Dt.length>0&&Od(Gt,Dt,P,X),q&&H.render(P),zd(E,P,X)}V!==null&&k===0&&(ft.updateMultisampleRenderTarget(V),ft.updateRenderTargetMipmap(V)),Q&&R.end(w),P.isScene===!0&&P.onAfterRender(w,P,X),Ct.resetDefaultState(),G=-1,Y=null,M.pop(),M.length>0?(S=M[M.length-1],ft.setTextureUnits(S.state.textureUnits),Rt===!0&&tt.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,C!==null&&C.renderEnd()};function kh(P,X,at,Q){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let Gt=X.isArrayCamera?Tt:dt;if(!P.frustumCulled||P.intersectsFrustum(Gt)){Q&&N.setFromMatrixPosition(P.matrixWorld).applyMatrix4(It);let Dt=nt.update(P),Bt=P.material;Bt.visible&&E.push(P,Dt,Bt,at,N.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){let Gt=X.isArrayCamera?Tt:dt;if(!P.frustumCulled||P.intersectsFrustum(Gt)){let Dt=nt.update(P),Bt=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),N.copy(P.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),N.copy(Dt.boundingSphere.center)),N.applyMatrix4(P.matrixWorld).applyMatrix4(It)),Array.isArray(Bt)){let $t=Dt.groups;for(let he=0,Ce=$t.length;he<Ce;he++){let Vt=$t[he],Pe=Bt[Vt.materialIndex];Pe&&Pe.visible&&E.push(P,Dt,Pe,at,N.z,Vt,X)}}else Bt.visible&&E.push(P,Dt,Bt,at,N.z,null,X)}}}let Nt=P.children;for(let Gt=0,Dt=Nt.length;Gt<Dt;Gt++)kh(Nt[Gt],X,at,Q)}function zd(P,X,at,Q){let{opaque:et,transmissive:Nt,transparent:Gt}=P;S.setupLightsView(at),Rt===!0&&tt.setGlobalState(w.clippingPlanes,at),Q&&K.viewport($.copy(Q)),et.length>0&&$o(et,X,at),Nt.length>0&&$o(Nt,X,at),Gt.length>0&&$o(Gt,X,at),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Od(P,X,at,Q){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Vt=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new ln(1,1,{generateMipmaps:!0,type:Vt?bn:Qn,minFilter:vs,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Nt=S.state.transmissionRenderTarget[Q.id],Gt=Q.viewport||$;Nt.setSize(Gt.z*w.transmissionResolutionScale,Gt.w*w.transmissionResolutionScale);let Dt=w.getRenderTarget(),Bt=w.getActiveCubeFace(),$t=w.getActiveMipmapLevel();w.setRenderTarget(Nt),w.getClearColor(st),vt=w.getClearAlpha(),vt<1&&w.setClearColor(16777215,.5),w.clear(),q&&H.render(at);let he=w.toneMapping;w.toneMapping=Zi;let Ce=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),Rt===!0&&tt.setGlobalState(w.clippingPlanes,Q),$o(P,at,Q),ft.updateMultisampleRenderTarget(Nt),ft.updateRenderTargetMipmap(Nt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Pe=0,dn=X.length;Pe<dn;Pe++){let Je=X[Pe],{object:Ze,geometry:Un,material:Wt,group:Gn}=Je;if(Wt.side===ze&&Ze.layers.test(Q.layers)){let ke=Wt.side;Wt.side=cn,Wt.needsUpdate=!0,Bd(Ze,at,Q,Un,Wt,Gn),Wt.side=ke,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ft.updateMultisampleRenderTarget(Nt),ft.updateRenderTargetMipmap(Nt))}w.setRenderTarget(Dt,Bt,$t),w.setClearColor(st,vt),Ce!==void 0&&(Q.viewport=Ce),w.toneMapping=he}function $o(P,X,at){let Q=X.isScene===!0?X.overrideMaterial:null;for(let et=0,Nt=P.length;et<Nt;et++){let Gt=P[et],{object:Dt,geometry:Bt,group:$t}=Gt,he=Gt.material;he.allowOverride===!0&&Q!==null&&(he=Q),Dt.layers.test(at.layers)&&Bd(Dt,X,at,Bt,he,$t)}}function Bd(P,X,at,Q,et,Nt){C!==null&&et.isNodeMaterial&&C.setObject(P,et),P.onBeforeRender(w,X,at,Q,et,Nt),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),et.onBeforeRender(w,X,at,Q,P,Nt),et.transparent===!0&&et.side===ze&&et.forceSinglePass===!1?(et.side=cn,et.needsUpdate=!0,w.renderBufferDirect(at,X,Q,et,P,Nt),et.side=Vs,et.needsUpdate=!0,w.renderBufferDirect(at,X,Q,et,P,Nt),et.side=ze):w.renderBufferDirect(at,X,Q,et,P,Nt),P.onAfterRender(w,X,at,Q,et,Nt)}function kd(P){let X=0;for(let at of P)at.texture!==null&&X++;return X}function Sa(P,X,at){X.isScene!==!0&&(X=U);let Q=ot.get(P),et=S.state.lights,Nt=S.state.shadowsArray,Gt=et.state.version,Dt=j.getParameters(P,et.state,Nt,X,at,S.state.lightProbeGridArray),Bt=j.getProgramCacheKey(Dt),$t=Q.programs;Q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let he=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Q.envMap=D.get(P.envMap||Q.environment,he),Q.envMapRotation=Q.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,$t===void 0&&(P.addEventListener("dispose",He),$t=new Map,Q.programs=$t,Q.programVariants=new Map);let Ce=$t.get(Bt);if(Ce!==void 0){if(Q.currentProgram===Ce&&Q.lightsStateVersion===Gt)return Gd(P,Dt),Ce}else Dt.uniforms=j.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,at,Dt),P.onBeforeCompile(Dt,w),Ce=j.acquireProgram(Dt,Bt),$t.set(Bt,Ce),Q.uniforms=Dt.uniforms;let Vt=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=tt.uniform),Gd(P,Dt),Q.needsLights=hm(P),Q.lightsStateVersion=Gt,Q.needsLights&&(Vt.ambientLightColor.value=et.state.ambient,Vt.lightProbe.value=et.state.probe,Vt.sunLights.value=et.state.sun,Vt.sunLightShadows.value=et.state.sunShadow,Vt.directionalLights.value=et.state.directional,Vt.directionalLightShadows.value=et.state.directionalShadow,Vt.spotLights.value=et.state.spot,Vt.spotLightShadows.value=et.state.spotShadow,Vt.rectAreaLights.value=et.state.rectArea,Vt.ltc_1.value=et.state.rectAreaLTC1,Vt.ltc_2.value=et.state.rectAreaLTC2,Vt.pointLights.value=et.state.point,Vt.pointLightShadows.value=et.state.pointShadow,Vt.hemisphereLights.value=et.state.hemi,Vt.sunShadowMatrix.value=et.state.sunShadowMatrix,Vt.sunShadowCascade.value=et.state.sunShadowCascade,Vt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Vt.spotLightMatrix.value=et.state.spotLightMatrix,Vt.spotLightMap.value=et.state.spotLightMap,Vt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=kd(S.state.lightProbeGridArray),Q.currentProgram=Ce,Q.uniformsList=null,Ce}function om(P,X,at,Q,et){let Nt=ot.get(P),Gt=Nt.currentProgram.id+","+Q+","+et,Dt=Nt.programVariants.get(Gt);return Dt===void 0?(Dt=Sa(P,X,at),Nt.programVariants.set(Gt,Dt)):(Nt.currentProgram=Dt,Nt.uniformsList=null,Nt.outputColorSpace=Q,Nt.toneMapping=et),Dt}function Hd(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=ha.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Gd(P,X){let at=ot.get(P);at.outputColorSpace=X.outputColorSpace,at.batching=X.batching,at.batchingColor=X.batchingColor,at.instancing=X.instancing,at.instancingColor=X.instancingColor,at.instancingMorph=X.instancingMorph,at.skinning=X.skinning,at.morphTargets=X.morphTargets,at.morphNormals=X.morphNormals,at.morphColors=X.morphColors,at.morphTargetsCount=X.morphTargetsCount,at.numClippingPlanes=X.numClippingPlanes,at.numIntersection=X.numClipIntersection,at.vertexAlphas=X.vertexAlphas,at.vertexTangents=X.vertexTangents,at.toneMapping=X.toneMapping}function lm(P,X,at,Q,et){X.isScene!==!0&&(X=U),ft.resetTextureUnits();let Nt=X.fog,Gt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Dt=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Te.workingColorSpace,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,$t=D.get(Q.envMap||Gt,Bt),he=Q.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ce=!!at.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!at.morphAttributes.position,Pe=!!at.morphAttributes.normal,dn=!!at.morphAttributes.color,Je=Zi;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Je=w.toneMapping);let Ze=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Un=Ze!==void 0?Ze.length:0,Wt=ot.get(Q),Gn=S.state.lights;if(Rt===!0&&(Ft===!0||P!==Y)){let sn=P===Y&&Q.id===G;tt.setState(Q,P,sn)}let ke=!1,er=!1;Q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Gn.state.version||et.isBatchedMesh&&Wt.batching===!1||!et.isBatchedMesh&&Wt.batching===!0||et.isBatchedMesh&&Wt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Wt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Wt.instancing===!1||!et.isInstancedMesh&&Wt.instancing===!0||et.isSkinnedMesh&&Wt.skinning===!1||!et.isSkinnedMesh&&Wt.skinning===!0||et.isInstancedMesh&&Wt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Wt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Wt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Wt.instancingMorph===!1&&et.morphTexture!==null||Wt.envMap!==$t||Q.fog===!0&&Wt.fog!==Nt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==tt.numPlanes||Wt.numIntersection!==tt.numIntersection)||Wt.vertexAlphas!==he||Wt.vertexTangents!==Ce||Wt.morphTargets!==Vt||Wt.morphNormals!==Pe||Wt.morphColors!==dn||Wt.morphTargetsCount!==Un||Wt.numLightProbeGrids!==kd(S.state.lightProbeGridArray)?ke=!0:(Wt.outputColorSpace!==Dt||Wt.toneMapping!==Je)&&(er=!0):(ke=!0,Wt.__version=Q.version);let Fn=Wt.currentProgram;(ke===!0||er===!0)&&(Fn=er===!0?om(Q,X,et,Dt,Je):Sa(Q,X,et),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,Fn,Wt));let Jo=!1,Ls=!1,nr=!1,Ue=Fn.getUniforms(),Pn=Wt.uniforms;if(K.useProgram(Fn.program)&&(Jo=!0,Ls=!0,nr=!0),Q.id!==G&&(G=Q.id,Ls=!0),Jo||Y!==P){K.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ue.setValue(I,"projectionMatrix",P.projectionMatrix),Ue.setValue(I,"viewMatrix",P.matrixWorldInverse);let Tn=Ue.map.cameraPosition;Tn!==void 0&&Tn.setValue(I,ie.setFromMatrixPosition(P.matrixWorld)),gt.logarithmicDepthBuffer&&Ue.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ue.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,Ls=!0,nr=!0)}if(Wt.needsLights&&(Gn.state.sunShadowMap.length>0&&Ue.setValue(I,"sunShadowMap",Gn.state.sunShadowMap,ft),Gn.state.directionalShadowMap.length>0&&Ue.setValue(I,"directionalShadowMap",Gn.state.directionalShadowMap,ft),Gn.state.spotShadowMap.length>0&&Ue.setValue(I,"spotShadowMap",Gn.state.spotShadowMap,ft),Gn.state.pointShadowMap.length>0&&Ue.setValue(I,"pointShadowMap",Gn.state.pointShadowMap,ft)),et.isSkinnedMesh){Ue.setOptional(I,et,"bindMatrix"),Ue.setOptional(I,et,"bindMatrixInverse");let sn=et.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ue.setValue(I,"boneTexture",sn.boneTexture,ft))}et.isBatchedMesh&&(Ue.setOptional(I,et,"batchingTexture"),Ue.setValue(I,"batchingTexture",et._matricesTexture,ft),Ue.setOptional(I,et,"batchingIdTexture"),Ue.setValue(I,"batchingIdTexture",et._indirectTexture,ft),Ue.setOptional(I,et,"batchingColorTexture"),et._colorsTexture!==null&&Ue.setValue(I,"batchingColorTexture",et._colorsTexture,ft));let Mi=at.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&ht.update(et,at,Fn),(Ls||Wt.receiveShadow!==et.receiveShadow)&&(Wt.receiveShadow=et.receiveShadow,Ue.setValue(I,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(Pn.envMapIntensity.value=X.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=w_()),Ls){if(Ue.setValue(I,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&cm(Pn,nr),Nt&&Q.fog===!0&&xt.refreshFogUniforms(Pn,Nt),xt.refreshMaterialUniforms(Pn,Q,St,kt,S.state.transmissionRenderTarget[P.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let sn=_,Tn=0;for(let as of S.state.lightProbeGridArray)as.texture!==null&&(sn.textures[Tn]=as.texture,sn.min[Tn]=as.boundingBox.min,sn.max[Tn]=as.boundingBox.max,sn.resolution[Tn]=as.resolution,Tn++);for(let as in sn)sn[as].length=Tn;Pn.probesSH.value=sn.textures,Pn.probesMin.value=sn.min,Pn.probesMax.value=sn.max,Pn.probesResolution.value=sn.resolution}ha.upload(I,Hd(Wt),Pn,ft)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ha.upload(I,Hd(Wt),Pn,ft),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ue.setValue(I,"center",et.center),Ue.setValue(I,"modelViewMatrix",et.modelViewMatrix),Ue.setValue(I,"normalMatrix",et.normalMatrix),Ue.setValue(I,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let sn=Q.uniformsGroups;for(let Tn=0,as=sn.length;Tn<as;Tn++){let Wd=sn[Tn];qt.update(Wd,Fn),qt.bind(Wd,Fn)}}return Fn}function cm(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function hm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,X,at){let Q=ot.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ot.get(P.texture).__webglTexture=X,ot.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:at,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let at=ot.get(P);at.__webglFramebuffer=X,at.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,at=0){V=P,B=X,k=at;let Q=null,et=!1,Nt=!1;if(P){let Dt=ot.get(P);if(Dt.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(I.FRAMEBUFFER,Dt.__webglFramebuffer),$.copy(P.viewport),_t.copy(P.scissor),Pt=P.scissorTest,K.viewport($),K.scissor(_t),K.setScissorTest(Pt),G=-1;return}else if(Dt.__webglFramebuffer===void 0)ft.setupRenderTarget(P);else if(Dt.__hasExternalTextures)ft.rebindTextures(P,ot.get(P.texture).__webglTexture,ot.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let he=P.depthTexture;if(Dt.__boundDepthTexture!==he){if(he!==null&&ot.has(he)&&(P.width!==he.image.width||P.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(P)}}let Bt=P.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Nt=!0);let $t=ot.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($t[X])?Q=$t[X][at]:Q=$t[X],et=!0):P.samples>0&&ft.useMultisampledRTT(P)===!1?Q=ot.get(P).__webglMultisampledFramebuffer:Array.isArray($t)?Q=$t[at]:Q=$t,$.copy(P.viewport),_t.copy(P.scissor),Pt=P.scissorTest}else $.copy(Zt).multiplyScalar(St).floor(),_t.copy(re).multiplyScalar(St).floor(),Pt=ce;if(at!==0&&(Q=F),K.bindFramebuffer(I.FRAMEBUFFER,Q)&&K.drawBuffers(P,Q),K.viewport($),K.scissor(_t),K.setScissorTest(Pt),et){let Dt=ot.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,at)}else if(Nt){let Dt=X;for(let Bt=0;Bt<P.textures.length;Bt++){let $t=ot.get(P.textures[Bt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Bt,$t.__webglTexture,at,Dt)}}else if(P!==null&&at!==0){let Dt=ot.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,at)}G=-1};function Vd(P){let X=ot.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=gt.textureFormatReadable(P.format),X.__typeReadable=gt.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,at,Q,et,Nt,Gt,Dt=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Gt!==void 0&&(Bt=Bt[Gt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){K.bindFramebuffer(I.FRAMEBUFFER,Bt);try{let $t=P.textures[Dt],he=$t.format,Ce=$t.type;P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Dt);let Vt=Vd($t);if(Vt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-Q&&at>=0&&at<=P.height-et&&I.readPixels(X,at,Q,et,At.convert(he),At.convert(Ce),Nt)}finally{let $t=V!==null?ot.get(V).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(P,X,at,Q,et,Nt,Gt,Dt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Gt!==void 0&&(Bt=Bt[Gt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(X>=0&&X<=P.width-Q&&at>=0&&at<=P.height-et){K.bindFramebuffer(I.FRAMEBUFFER,Bt);let $t=P.textures[Dt],he=$t.format,Ce=$t.type;P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Dt);let Vt=Vd($t);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.bufferData(I.PIXEL_PACK_BUFFER,Nt.byteLength,I.STREAM_READ),I.readPixels(X,at,Q,et,At.convert(he),At.convert(Ce),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let dn=V!==null?ot.get(V).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,dn);let Je=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cp(I,Je,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Nt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Pe),I.deleteSync(Je),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,at=0){let Q=Math.pow(2,-at),et=Math.floor(P.image.width*Q),Nt=Math.floor(P.image.height*Q),Gt=X!==null?X.x:0,Dt=X!==null?X.y:0;ft.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,at,0,0,Gt,Dt,et,Nt),K.unbindTexture()},this.copyTextureToTexture=function(P,X,at=null,Q=null,et=0,Nt=0){let Gt,Dt,Bt,$t,he,Ce,Vt,Pe,dn,Je=P.isCompressedTexture?P.mipmaps[Nt]:P.image;if(at!==null)Gt=at.max.x-at.min.x,Dt=at.max.y-at.min.y,Bt=at.isBox3?at.max.z-at.min.z:1,$t=at.min.x,he=at.min.y,Ce=at.isBox3?at.min.z:0;else{let Ue=Math.pow(2,-et);Gt=Math.floor(Je.width*Ue),Dt=Math.floor(Je.height*Ue),P.isDataArrayTexture?Bt=Je.depth:P.isData3DTexture?Bt=Math.floor(Je.depth*Ue):Bt=1,$t=0,he=0,Ce=0}Q!==null?(Vt=Q.x,Pe=Q.y,dn=Q.z):(Vt=0,Pe=0,dn=0);let Ze=At.convert(X.format),Un=At.convert(X.type),Wt;X.isData3DTexture?(ft.setTexture3D(X,0),Wt=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ft.setTexture2DArray(X,0),Wt=I.TEXTURE_2D_ARRAY):(ft.setTexture2D(X,0),Wt=I.TEXTURE_2D),K.activeTexture(I.TEXTURE0),K.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),K.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),K.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let Gn=K.getParameter(I.UNPACK_ROW_LENGTH),ke=K.getParameter(I.UNPACK_IMAGE_HEIGHT),er=K.getParameter(I.UNPACK_SKIP_PIXELS),Fn=K.getParameter(I.UNPACK_SKIP_ROWS),Jo=K.getParameter(I.UNPACK_SKIP_IMAGES);K.pixelStorei(I.UNPACK_ROW_LENGTH,Je.width),K.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Je.height),K.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),K.pixelStorei(I.UNPACK_SKIP_ROWS,he),K.pixelStorei(I.UNPACK_SKIP_IMAGES,Ce);let Ls=P.isDataArrayTexture||P.isData3DTexture,nr=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let Ue=ot.get(P),Pn=ot.get(X),Mi=ot.get(Ue.__renderTarget),sn=ot.get(Pn.__renderTarget);K.bindFramebuffer(I.READ_FRAMEBUFFER,Mi.__webglFramebuffer),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Tn=0;Tn<Bt;Tn++)Ls&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(P).__webglTexture,et,Ce+Tn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(X).__webglTexture,Nt,dn+Tn)),I.blitFramebuffer($t,he,$t+Gt,he+Dt,Vt,Pe,Vt+Gt,Pe+Dt,I.DEPTH_BUFFER_BIT,I.NEAREST);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(et!==0||P.isRenderTargetTexture||ot.has(P)){let Ue=ot.get(P),Pn=ot.get(X);K.bindFramebuffer(I.READ_FRAMEBUFFER,L),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,z);for(let Mi=0;Mi<Bt;Mi++)Ls?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.__webglTexture,et,Ce+Mi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,et),nr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pn.__webglTexture,Nt,dn+Mi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pn.__webglTexture,Nt),et!==0?I.blitFramebuffer($t,he,$t+Gt,he+Dt,Vt,Pe,Vt+Gt,Pe+Dt,I.COLOR_BUFFER_BIT,I.NEAREST):nr?I.copyTexSubImage3D(Wt,Nt,Vt,Pe,dn+Mi,$t,he,Gt,Dt):I.copyTexSubImage2D(Wt,Nt,Vt,Pe,$t,he,Gt,Dt);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nr?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(Wt,Nt,Vt,Pe,dn,Gt,Dt,Bt,Ze,Un,Je.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(Wt,Nt,Vt,Pe,dn,Gt,Dt,Bt,Ze,Je.data):I.texSubImage3D(Wt,Nt,Vt,Pe,dn,Gt,Dt,Bt,Ze,Un,Je):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Nt,Vt,Pe,Gt,Dt,Ze,Un,Je.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Nt,Vt,Pe,Je.width,Je.height,Ze,Je.data):I.texSubImage2D(I.TEXTURE_2D,Nt,Vt,Pe,Gt,Dt,Ze,Un,Je);K.pixelStorei(I.UNPACK_ROW_LENGTH,Gn),K.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ke),K.pixelStorei(I.UNPACK_SKIP_PIXELS,er),K.pixelStorei(I.UNPACK_SKIP_ROWS,Fn),K.pixelStorei(I.UNPACK_SKIP_IMAGES,Jo),Nt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&I.generateMipmap(Wt),K.unbindTexture()},this.initRenderTarget=function(P){ot.get(P).__webglFramebuffer===void 0&&ft.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ft.setTextureCube(P,0):P.isData3DTexture?ft.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ft.setTexture2DArray(P,0):ft.setTexture2D(P,0),K.unbindTexture()},this.resetState=function(){B=0,k=0,V=null,K.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var ji={};dm(ji,{ARENA:()=>Cn,BRIDGE:()=>Es,CASTLE:()=>Le,CAULDRON:()=>Qc,CAUSEWAY:()=>Fo,COLOSSUS:()=>ni,GORGE:()=>Jt,GROVE:()=>Ii,HALF:()=>bs,HAMLET:()=>Ss,LIGHTHOUSE:()=>Hn,PLAZAS:()=>yr,REGIONS:()=>ud,RES:()=>T_,ROADS:()=>fa,RUINS:()=>vn,START:()=>Ki,STEP:()=>A_,STONECIRCLE:()=>Di,VILLAGE_Y:()=>ei,coastX:()=>hn,riverWaterY:()=>yn,riverZ:()=>fe});var bs=260,T_=261,A_=2,ei=4,Le={x:0,z:-188,rPlat:38,rChasm:66,y:14},Fo={x:0,z0:-104,z1:-151,y:14,w:9},Hn={x:170,z:-40},Ss={x:-72,z:-98},Cn={x:-90,z:-124},ni={x:-100,z:-146},Ii={x:32,z:168},Qc={x:29,z:163},vn={x:-112,z:172},Di={x:-128,z:10},Es={x:6,z0:53,z1:103,y:6,w:8},Jt={w0:-215,e0:140},Ki={x:0,z:38,yaw:0};function fe(s){return 74+7*Math.sin(s/40)+3*Math.sin(s/17+1.3)}function yn(s){return-2-(Math.min(Math.max(s,Jt.w0),Jt.e0)-Jt.w0)*.008}function hn(s){return 198+8*Math.sin(s/38)+4*Math.sin(s/11+2)}var fa=[{id:"main",type:"cobble",w:10.6,pts:[[0,46],[0,-50]]},{id:"cross",type:"cobble",w:7,pts:[[-54,-4],[54,-4]]},{id:"southgate",type:"cobble",w:6.5,pts:[[0,44,4],[2.5,49,5],[6,53.5,6]]},{id:"north",type:"cobble",w:6.5,pts:[[0,-72,4],[0,-86],[0,-104.5,14]]},{id:"east",type:"cobble",w:5,pts:[[52,-4],[70,-7],[92,-9],[112,-14],[128,-20],[139,-27],[149,-22],[157,-17],[164,-23],[166,-31]]},{id:"forest",type:"dirt",w:4.2,pts:[[6,102.5,6],[8,110],[13,124],[19,139],[25,152],[28,160]]},{id:"ruins",type:"dirt",w:3.6,pts:[[13,124],[-8,136],[-36,148],[-64,158],[-88,166],[-104,171]]},{id:"trail",type:"dirt",w:3.2,pts:[[13,55],[21,59,2.6],[29,64,.2],[37,68.4,-1.9],[50,71.2,-2.9],[62,70.5]]},{id:"hamlet",type:"dirt",w:4,pts:[[-11,-67],[-24,-74],[-42,-82],[-58,-90],[-70,-98],[-82,-109],[-90,-121]]},{id:"west",type:"dirt",w:4,pts:[[-54,-4],[-75,-2],[-100,4],[-121,9]]},{id:"beach",type:"dirt",w:3.2,pts:[[128,-20],[146,-4],[160,12],[174,24]]}],yr=[{type:"disc",x:0,z:-62,r:14},{type:"rect",x:17.5,z:-15.6,hx:12.5,hz:8.4},{type:"rect",x:0,z:-155,hx:10,hz:5,y:14}],ud=[{id:"castle",name:"Citadelle d\u2019Astrelune",mood:"mystic",test:(s,t)=>t<-100&&Math.abs(s)<70},{id:"hamlet",name:"Hameau-de-Pierre",mood:"dark",test:(s,t)=>Math.hypot(s+80,t+112)<48},{id:"village",name:"Brumeval",mood:"calm",test:(s,t)=>s>-62&&s<62&&t>-80&&t<50},{id:"lighthouse",name:"Pointe-aux-Lunes",mood:"sea",test:(s,t)=>s>135&&t<52},{id:"gorge",name:"Gorge des Lueurs",mood:"mystic",test:(s,t)=>Math.abs(t-fe(s))<26&&s>-230&&s<150},{id:"grove",name:"Clairi\xE8re de Z\xE9phyrin",mood:"grove",test:(s,t)=>Math.hypot(s-32,t-168)<30},{id:"ruins",name:"Ruines de Vieille-Garde",mood:"dark",test:(s,t)=>Math.hypot(s+112,t-172)<34},{id:"forest",name:"Bois-Lumi\xE8re",mood:"grove",test:(s,t)=>t>95},{id:"circle",name:"Cercle des Veilleurs",mood:"mystic",test:(s,t)=>Math.hypot(s+128,t-10)<22},{id:"west",name:"Landes de l\u2019Ouest",mood:"calm",test:(s,t)=>s<-62},{id:"hills",name:"Collines de Brume",mood:"calm",test:()=>!0}];var Kp=Math.PI*2,de=(s,t,e)=>s<t?t:s>e?e:s,te=(s,t,e)=>s+(t-s)*e,jt=(s,t,e)=>{let n=de((e-s)/(t-s),0,1);return n*n*(3-2*n)},Ee=(s,t,e,n)=>te(s,t,1-Math.exp(-e*n));function Qi(s){return s=(s+Math.PI)%Kp,s<0&&(s+=Kp),s-Math.PI}var pa=(s,t,e,n)=>s+Qi(t-s)*(1-Math.exp(-e*n));function Xe(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function th(s,t,e=0){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function hi(s,t,e=0){let n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=th(n,i,e),h=th(n+1,i,e),u=th(n,i+1,e),d=th(n+1,i+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+d)*o*l}function eh(s,t,e=4,n=0){let i=0,r=.5,a=0;for(let o=0;o<e;o++)i+=r*hi(s,t,n+o*17),a+=r,s*=2.03,t*=2.03,r*=.5;return i/a}function jp(s,t,e=4,n=0){let i=0,r=.5,a=0;for(let o=0;o<e;o++){let l=1-Math.abs(hi(s,t,n+o*31)*2-1);i+=r*l*l,a+=r,s*=2.1,t*=2.1,r*=.5}return i/a}var dS=Xe(20261215);var{HALF:$e,RES:Ae,STEP:ii}=ji,qn=new Float32Array(Ae*Ae),ws=new Float32Array(Ae*Ae*4),fd=new Float32Array(Ae*Ae);function Qp(s,t){let e=4.5+(eh(s*.011+10,t*.011-7,4,3)-.5)*9+(eh(s*.004+3,t*.004+9,3,7)-.5)*10,n=jt(-185,-245,t)*(1-.7*(1-jt(45,100,Math.abs(s)))),i=jt(-170,-235,s),r=jt(212,250,t),a=Math.max(n,i,r);a>.001&&(e+=a*a*(22+jp(s*.017,t*.017,4,5)*80));let o=Math.hypot(s-166,t+38);e+=21*(1-jt(12,46,o));let l=hn(t),c=jt(l-44,l-22,s)*jt(-8,6,t)*(1-jt(40,54,t));e=te(e,1.1+Math.max(0,l-s)*.035,c);let h=jt(l-14,l+6,s);return e=te(e,-9+hi(s*.05,t*.05)*2,h),e}function ma(s,t,e,n,i,r,a,o){let l=Math.hypot(t-n,e-i);return te(s,o,1-jt(r,r+a,l))}var dd={};function nh(s,t,e){return dd[s]===void 0&&(dd[s]=Qp(t,e)),dd[s]}function pd(s,t){let e=Qp(s,t),n=Math.max(Math.abs(s)-56,Math.abs(t+15)-61);e=te(e,4,1-jt(0,22,n));let i=Math.hypot(s-Le.x,t-Le.z);if(i<112){let a=14-Math.max(0,i-84)*.42;e=Math.max(e,te(e,a,jt(114,100,i)))}if(i<Le.rPlat+1)e=Le.y;else if(i<Le.rChasm+2){let a=Math.min(jt(Le.rPlat,Le.rPlat+5,i),1-jt(Le.rChasm-5,Le.rChasm+1,i));e=te(e,-26+hi(s*.1,t*.1)*4,a)}e=ma(e,s,t,Ss.x,Ss.z,22,14,8),e=ma(e,s,t,Cn.x,Cn.z,22,14,9);let r=Math.hypot(s+116,t+168);if(r<48){let a=1-jt(8,38,r);e=Math.max(e,te(e,9+30*a+hi(s*.08,t*.08)*3*a,1-jt(32,48,r)))}if(e=ma(e,s,t,Ii.x,Ii.z,16,12,nh("grove",Ii.x,Ii.z)),e=ma(e,s,t,vn.x,vn.z,20,12,nh("ruins",vn.x,vn.z)),e=ma(e,s,t,Hn.x,Hn.z,9,6,nh("lh",Hn.x,Hn.z)),e=ma(e,s,t,Di.x,Di.z,10,8,nh("sc",Di.x,Di.z)),s>Jt.w0-40&&s<Jt.e0+20){let a=fe(s),o=Math.abs(t-a),l=hi(s*.07,t*.07),c=18+l*5,h=9+l*1.5,u=5.5;if(o<c){let d=yn(s),f;if(o<u)f=d-1.7+o/u*.7;else if(o<h)f=d+.15+(o-u)/(h-u)*1.1;else{let g=(o-h)/(c-h);f=d+1.25+Math.pow(g,1.5)*(e-d-1.25)+(hi(s*.3,t*.3)-.5)*2.5*Math.sin(g*Math.PI)}let p=Math.min(jt(Jt.w0-3,Jt.w0+5,s),1-jt(Jt.e0-4,Jt.e0+3,s));e=te(e,Math.min(e,f),p)}}return e}var Mr=[];function R_(){for(let s of fa){let t=s.pts.map(r=>({x:r[0],z:r[1],h:r[2]!=null?r[2]:pd(r[0],r[1]),ex:r[2]!=null})),e=[];for(let r=0;r<t.length-1;r++){let a=t[r],o=t[r+1],l=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.ceil(l/1.5));for(let h=0;h<c;h++){let u=h/c,d=te(a.x,o.x,u),f=te(a.z,o.z,u),p=a.ex||o.ex;e.push({x:d,z:f,h:p?te(a.h,o.h,u):pd(d,f),fixed:p||h===0&&a.ex})}}let n=t[t.length-1];e.push({x:n.x,z:n.z,h:n.h,fixed:n.ex});let i=e.map(r=>r.h);for(let r=0;r<3;r++){for(let a=1;a<e.length-1;a++)e[a].fixed||(i[a]=(e[a-1].h+e[a].h*2+e[a+1].h)/4);for(let a=1;a<e.length-1;a++)e[a].fixed||(e[a].h=i[a])}s.samples=e;for(let r=0;r<e.length-1;r++){let a=e[r],o=e[r+1];Mr.push({ax:a.x,az:a.z,ah:a.h,bx:o.x,bz:o.z,bh:o.h,hw:s.w/2,type:s.type,road:s})}}}var _r=16,t0=Math.ceil($e*2/_r),ih=new Map;function C_(){Mr.forEach((s,t)=>{let e=s.hw+6,n=Math.floor((Math.min(s.ax,s.bx)-e+$e)/_r),i=Math.floor((Math.max(s.ax,s.bx)+e+$e)/_r),r=Math.floor((Math.min(s.az,s.bz)-e+$e)/_r),a=Math.floor((Math.max(s.az,s.bz)+e+$e)/_r);for(let o=n;o<=i;o++)for(let l=r;l<=a;l++){let c=l*t0+o;ih.has(c)||ih.set(c,[]),ih.get(c).push(t)}})}function gi(s,t){let e=Math.floor((s+$e)/_r),n=Math.floor((t+$e)/_r),i=ih.get(n*t0+e),r=null,a=1e9,o=0;if(!i)return null;for(let l of i){let c=Mr[l],h=c.bx-c.ax,u=c.bz-c.az,d=h*h+u*u,f=d>0?((s-c.ax)*h+(t-c.az)*u)/d:0;f=de(f,0,1);let p=Math.hypot(s-c.ax-h*f,t-c.az-u*f)-c.hw;p<a&&(a=p,r=c,o=f)}return r?{seg:r,d:a,t:o,h:te(r.ah,r.bh,o)}:null}function e0(s){R_(),C_();for(let t=0;t<Ae;t++){let e=-$e+t*ii;for(let n=0;n<Ae;n++){let i=-$e+n*ii,r=pd(i,e),a=gi(i,e),o=0;a&&a.d<5&&(o=1-jt(-.4,a.seg.type==="dirt"?3.5:4.5,a.d),r=te(r,a.h-(a.d<0?.12:0),o),a.seg.type!=="dirt"&&(o=-o)),qn[t*Ae+n]=r,fd[t*Ae+n]=o}}s&&s();for(let t=0;t<Ae;t++)for(let e=0;e<Ae;e++){let n=t*Ae+e,i=-$e+e*ii,r=-$e+t*ii,a=qn[n],o=qn[t*Ae+Math.min(Ae-1,e+1)]-qn[t*Ae+Math.max(0,e-1)],l=qn[Math.min(Ae-1,t+1)*Ae+e]-qn[Math.max(0,t-1)*Ae+e],c=Math.hypot(o,l)/(2*ii),h=jt(.55,1.05,c)+jt(26,44,a)*.7,u=hn(r),d=jt(3.2,1.2,a)*jt(u-60,u-36,i),f=fd[n],p=Math.max(0,f)*.95;if(p+=(1-jt(16,24,Math.hypot(i-Ss.x,r-Ss.z)))*.5,p+=(1-jt(14,26,Math.hypot(i-vn.x,r-vn.z)))*.6,p+=(1-jt(10,16,Math.hypot(i-Cn.x,r-Cn.z)))*.5,p+=jt(.6,.8,eh(i*.03,r*.03,3,77))*.5,i>Jt.w0&&i<Jt.e0){let m=Math.abs(r-fe(i));m<9.5?(p+=.6,h+=.3):m<32&&(h*=.45)}Math.hypot(i-Le.x,r-Le.z)<Le.rPlat&&(p+=.4),h=de(h,0,1),d=de(d,0,1)*(1-h),p=de(p,0,1)*(1-h)*(1-d);let g=Math.max(0,1-h-d-p);ws[n*4]=g,ws[n*4+1]=p,ws[n*4+2]=h,ws[n*4+3]=d}}function Xt(s,t){let e=(de(s,-$e,$e-.001)+$e)/ii,n=(de(t,-$e,$e-.001)+$e)/ii,i=Math.floor(e),r=Math.floor(n),a=e-i,o=n-r,l=qn[r*Ae+i],c=qn[r*Ae+i+1],h=qn[(r+1)*Ae+i],u=qn[(r+1)*Ae+i+1];return a+o<=1?l+(c-l)*a+(h-l)*o:u+(h-u)*(1-a)+(c-u)*(1-o)}function xi(s,t){return Math.hypot(Xt(s+1,t)-Xt(s-1,t),Xt(s,t+1)-Xt(s,t-1))/2}function ga(s,t){let e=de(Math.round((s+$e)/ii),0,Ae-1),n=de(Math.round((t+$e)/ii),0,Ae-1);return fd[n*Ae+e]}function zo(s,t){let e=de(Math.round((s+$e)/ii),0,Ae-1),i=(de(Math.round((t+$e)/ii),0,Ae-1)*Ae+e)*4;return[ws[i],ws[i+1],ws[i+2],ws[i+3]]}var P_=`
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
`,L_=`
  vec3 nG = texture2D(tGrassN, vWP.xz * 0.17).xyz;
  vec3 nR = texture2D(normalMap, vNormalMapUv).xyz;
  vec3 mapN = mix(nG, nR, clamp(vSplat.z * 1.3 + vSplat.y * 0.4, 0.0, 1.0)) * 2.0 - 1.0;
`;function n0(s){let t=new Ne({color:16777215,roughness:.92,metalness:0,normalMap:s.rock.normalMap,normalScale:new ct(1.2,1.2)});t.onBeforeCompile=r=>{Object.assign(r.uniforms,{tGrass:{value:s.grass.map},tDirt:{value:s.dirt.map},tRock:{value:s.rock.map},tSand:{value:s.sand.map},tGrassN:{value:s.grass.normalMap},tNoise:{value:s.noise}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrass, tDirt, tRock, tSand, tGrassN, tNoise;
varying vec4 vSplat;
varying vec3 vWP;`).replace("#include <map_fragment>",P_).replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",L_)};let e=new ae,n=4,i=(Ae-1)/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=i+1,l=new Float32Array(o*o*3),c=new Float32Array(o*o*3),h=new Float32Array(o*o*2),u=new Float32Array(o*o*4);for(let m=0;m<o;m++)for(let x=0;x<o;x++){let v=a*i+x,b=r*i+m,_=b*Ae+v,E=m*o+x,S=-$e+v*ii,y=-$e+b*ii;l[E*3]=S,l[E*3+1]=qn[_],l[E*3+2]=y;let M=qn[b*Ae+Math.max(0,v-1)],R=qn[b*Ae+Math.min(Ae-1,v+1)],w=qn[Math.max(0,b-1)*Ae+v],T=qn[Math.min(Ae-1,b+1)*Ae+v],C=M-R,F=2*ii,L=w-T,z=Math.hypot(C,F,L);c[E*3]=C/z,c[E*3+1]=F/z,c[E*3+2]=L/z,h[E*2]=S/10,h[E*2+1]=y/10;for(let B=0;B<4;B++)u[E*4+B]=ws[_*4+B]}let d=new Uint32Array(i*i*6),f=0;for(let m=0;m<i;m++)for(let x=0;x<i;x++){let v=m*o+x,b=v+1,_=v+o,E=_+1;d[f++]=v,d[f++]=_,d[f++]=b,d[f++]=b,d[f++]=_,d[f++]=E}let p=new ge;p.setAttribute("position",new ue(l,3)),p.setAttribute("normal",new ue(c,3)),p.setAttribute("uv",new ue(h,2)),p.setAttribute("splat",new ue(u,4)),p.setIndex(new ue(d,1)),p.computeBoundingSphere();let g=new Et(p,t);g.receiveShadow=!0,e.add(g)}return e.userData.material=t,e}function i0(s){let t=new ae;for(let e of fa){if(e.type==="dirt")continue;let n=e.samples,i=e.w/2,r=[],a=[],o=[],l=[],c=0;for(let f=0;f<n.length;f++){let p=n[Math.max(0,f-1)],g=n[Math.min(n.length-1,f+1)],m=g.x-p.x,x=g.z-p.z,v=Math.hypot(m,x)||1;m/=v,x/=v,f>0&&(c+=Math.hypot(n[f].x-n[f-1].x,n[f].z-n[f-1].z));let b=-x,_=m,E=4;for(let S=0;S<=E;S++){let y=S/E*2-1,M=n[f].x+b*i*y,R=n[f].z+_*i*y,w=Math.max(n[f].h,Xt(M,R))+.06+(e.id==="cross"?.03:0);r.push(M,w,R),o.push(0,1,0),a.push(y*i/2.5,c/2.5)}}let h=5;for(let f=0;f<n.length-1;f++)for(let p=0;p<4;p++){let g=f*h+p,m=g+1,x=g+h,v=x+1;l.push(g,m,x,m,v,x)}let u=new ge;u.setAttribute("position",new Yt(r,3)),u.setAttribute("normal",new Yt(o,3)),u.setAttribute("uv",new Yt(a,2)),u.setIndex(l),u.computeVertexNormals();let d=new Et(u,e.type==="blue"?s.cobbleBlue:s.cobble);d.receiveShadow=!0,t.add(d)}for(let e of yr){let n,i=(e.y??4)+.13;e.type==="disc"?(n=new en(e.r,40),n.rotateX(-Math.PI/2)):(n=new Fe(e.hx*2,e.hz*2,4,4),n.rotateX(-Math.PI/2)),n.translate(e.x,i,e.z);let r=n.attributes.position,a=n.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/2.5,r.getZ(l)/2.5);let o=new Et(n,s.cobble);o.receiveShadow=!0,t.add(o)}return t}function s0(s=512){let t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d"),n=e.createImageData(s,s),i=n.data;for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=-$e+(a+.5)/s*$e*2,l=-$e+(r+.5)/s*$e*2,c=Xt(o,l),h=zo(o,l),u=ga(o,l),d=30*h[0]+70*h[1]+85*h[2]+150*h[3],f=58*h[0]+55*h[1]+85*h[2]+138*h[3],p=52*h[0]+60*h[1]+105*h[2]+128*h[3],g=.75+de((Xt(o-2,l-2)-c)*.15,-.3,.35);d*=g,f*=g,p*=g,u<-.5&&(d=150,f=145,p=160),c<-.3&&o>120&&(d=18,f=36,p=92),o>Jt.w0&&o<Jt.e0&&Math.abs(l-fe(o))<6.5&&(d=60,f=150,p=255);let x=Math.hypot(o-Le.x,l-Le.z);x>Le.rPlat+3&&x<Le.rChasm-3&&(d=8,f=8,p=22);let v=(r*s+a)*4;i[v]=d,i[v+1]=f,i[v+2]=p,i[v+3]=255}return e.putImageData(n,0,0),t}var md=(s,t)=>{let e=Ms.degToRad(s),n=Ms.degToRad(t);return new O(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)).normalize()},ts={vortex:md(0,30),moon:md(82,27),ember:md(272,16)},I_=`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,D_=`
precision highp float;
varying vec3 vDir;
uniform float uTime;
uniform vec3 uVortex, uMoon, uEmber, uFog;
uniform vec3 uMetA, uMetB; uniform float uMetT;
uniform float uFlash, uCalm;
uniform float uZoneMul, uZoneCloud; uniform vec3 uZoneTint;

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
  // d\xE9grad\xE9 de base : bleu nuit profond et satur\xE9 (comme les photos)
  vec3 zen = vec3(0.004, 0.006, 0.042);
  vec3 mid = vec3(0.018, 0.024, 0.19);
  vec3 hor = vec3(0.05, 0.034, 0.27);
  vec3 col = mix(hor, mid, smoothstep(0.0, 0.3, el));
  col = mix(col, zen, smoothstep(0.32, 0.95, el));

  // rep\xE8res : vortex (nord) et braises (ouest)
  vec3 vd = normalize(uVortex);
  float ang = acos(clamp(dot(d, vd), -1.0, 1.0));
  float r = ang / 0.45;
  float env = smoothstep(1.32, 0.86, r);
  vec3 ed = normalize(uEmber);
  float ew = smoothstep(0.3, 0.9, dot(d, ed));
  // ciel propre \xE0 la zone (photos : bleu roi dans la rue, bleu clair au phare, violet au hameau)
  float zmask = (1.0 - env * 0.85) * (1.0 - ew);
  col *= mix(1.0, uZoneMul, zmask);
  col += uZoneTint * smoothstep(-0.03, 0.22, el) * (1.0 - smoothstep(0.3, 0.95, el) * 0.7) * zmask;

  // n\xE9buleuses violettes / bleues (hors vortex et braises)
  float n = fbm(d * 2.1 + vec3(0.0, 0.0, uTime * 0.004));
  float n2 = fbm(d * 4.7 + vec3(5.2, 1.3, 2.8));
  float neb = smoothstep(0.45, 0.82, n) * (0.55 + 0.7 * n2) * (1.0 - env) * (1.0 - ew);
  vec3 nebCol = mix(vec3(0.16, 0.05, 0.55), vec3(0.05, 0.14, 0.75), n2);
  col += nebCol * neb * 0.4 * smoothstep(-0.1, 0.25, el);
  // nuages violets \xE9tir\xE9s, \xE9clair\xE9s par en dessous
  float cl = fbm(vec3(d.x * 1.3, d.y * 4.6, d.z * 1.3) + vec3(uTime * 0.006, 2.0, 0.0));
  float cm = smoothstep(0.5 - 0.1 * uZoneCloud, 0.8, cl) * smoothstep(0.02, 0.14, el) * smoothstep(0.72, 0.28, el) * (1.0 - env) * (1.0 - ew);
  col = mix(col, vec3(0.13, 0.05, 0.36) * (0.6 + 0.4 * uZoneCloud), min(cm * 0.6 * uZoneCloud, 0.85));
  col += vec3(0.2, 0.05, 0.32) * pow(cm, 2.0) * 0.55 * (0.6 + n2) * uZoneCloud;
  // brume violette \xE0 l'horizon
  col += vec3(0.12, 0.05, 0.3) * smoothstep(0.35, 0.0, el) * (0.5 + n2 * 0.6) * 0.45;

  // ---- vortex astral : bras nets bleu / cyan / vert, vides noirs, poussi\xE8re d'\xE9toiles ----
  vec3 a1 = normalize(cross(vd, vec3(0.0, 1.0, 0.0)));
  vec3 a2 = cross(a1, vd);
  float th = atan(dot(d, a2), dot(d, a1));
  float vt = uTime * (0.06 - uCalm * 0.03);
  float turb = fbm(vec3(cos(th) * 2.0, sin(th) * 2.0, r * 3.0 - uTime * 0.03)) - 0.5;
  float spiral = sin(th * 2.0 - log(r + 0.02) * 11.0 + vt * 3.0 + turb * 2.0);
  float arm = smoothstep(0.05, 0.8, spiral);
  float edgeArm = smoothstep(0.6, 0.97, spiral);
  float dust = 0.3 + 0.7 * noise3(d * 110.0) * (0.55 + 0.9 * noise3(d * 30.0 + 3.0));
  vec3 vcol = mix(vec3(0.1, 0.6, 0.32), vec3(0.03, 0.34, 0.85), smoothstep(0.1, 0.32, r));
  vcol = mix(vcol, vec3(0.05, 0.11, 0.92), smoothstep(0.32, 0.7, r));
  vcol = mix(vcol, vec3(0.17, 0.06, 0.66), smoothstep(0.95, 1.25, r));
  vcol = mix(vcol, vec3(0.1, 0.5, 0.42), 0.35 * smoothstep(0.5, 1.0, sin(th * 2.0 - log(r + 0.02) * 11.0 + 1.6 + vt * 3.0)) * smoothstep(0.25, 0.7, r));
  float inner = smoothstep(0.0, 0.07, r);
  col *= mix(1.0, 0.22, env * (1.0 - arm) * inner);
  col += vcol * (arm * 0.55 + edgeArm * 0.38) * env * inner * dust;
  col += vec3(0.2, 0.75, 0.55) * exp(-r * r * 90.0) * 0.55;
  col += starLayer(d, 240.0, 0.45, 0.22, 0.0) * env * (0.6 + arm) * 1.3;
  col += starLayer(d, 48.0, 0.14, 0.07, 1.0) * env * 2.8;
  col += starLayer(d, 400.0, 0.4, 0.2, 0.0) * env * 1.1;

  // ---- n\xE9buleuse de braises (ouest) : filaments orang\xE9s sur ciel noir ----
  col *= mix(1.0, 0.3, ew);
  // filaments : bruit doux \xE0 2 octaves, d\xE9form\xE9 (tourbillons), dont on garde une isoligne fine
  vec3 wq = d * 2.2 + vec3(0.0, uTime * 0.002, 0.0);
  vec3 warp = vec3(noise3(wq), noise3(wq + 5.2), noise3(wq + 9.7)) - 0.5;
  float f1 = noise3(d * 3.4 + warp * 2.6 + 2.0) * 0.68 + noise3(d * 7.1 + warp * 1.5 + 6.0) * 0.32;
  float f2 = noise3(d * 6.8 + warp * 3.2 + 11.0) * 0.7 + noise3(d * 13.0 + 3.0) * 0.3;
  float rid1 = pow(clamp(1.0 - abs(f1 * 2.0 - 1.0) * 1.15, 0.0, 1.0), 16.0);
  float rid2 = pow(clamp(1.0 - abs(f2 * 2.0 - 1.0) * 1.1, 0.0, 1.0), 22.0);
  float broad = smoothstep(0.3, 0.62, fbm(d * 1.4 + vec3(4.0, 1.0, 2.0)));
  float grain = 0.55 + 0.45 * noise3(d * 90.0);
  col += vec3(1.0, 0.34, 0.05) * (rid1 * 0.62 + rid2 * 0.42) * broad * ew * grain;
  col += vec3(0.32, 0.08, 0.01) * rid1 * smoothstep(0.0, 0.4, broad) * ew * 0.6;
  vec3 hd = normalize(vec3(ed.x, 0.0, ed.z));
  col += vec3(0.55, 0.15, 0.02) * smoothstep(0.2, 0.0, el) * smoothstep(0.55, 0.97, dot(normalize(vec3(d.x, 0.0001, d.z)), hd)) * 0.75;
  col += starLayer(d, 300.0, 0.6, 0.25, 0.0) * vec3(1.0, 0.55, 0.2) * ew * 2.2;
  col += starLayer(d, 150.0, 0.25, 0.2, 0.0) * vec3(1.0, 0.62, 0.3) * ew * 1.6;
  col += starLayer(d, 520.0, 0.55, 0.22, 0.0) * vec3(1.0, 0.7, 0.4) * ew * 1.5;

  // \xE9toiles
  col += starLayer(d, 420.0, 0.3, 0.2, 0.0) * 0.9;
  col += starLayer(d, 170.0, 0.14, 0.17, 0.0) * 1.4;
  col += starLayer(d, 60.0, 0.07, 0.1, 0.7) * 3.0;

  // rayons de lumi\xE8re depuis l'horizon, sous la lune (au-dessus de la mer)
  vec3 md0 = normalize(uMoon);
  vec3 rd = normalize(vec3(md0.x, -0.16, md0.z));
  vec3 r1 = normalize(cross(rd, vec3(0.0, 1.0, 0.0)));
  vec3 r2 = cross(r1, rd);
  float rdist = acos(clamp(dot(d, rd), -1.0, 1.0));
  float rang = atan(dot(d, r2), dot(d, r1));
  float shafts = pow(0.5 + 0.5 * sin(rang * 23.0 + fbm(vec3(rang * 3.0, 1.0, uTime * 0.02)) * 5.0), 5.0);
  float rmask = exp(-rdist * 2.4) * smoothstep(-0.01, 0.08, el) * step(0.0, dot(d, rd));
  col += vec3(0.18, 0.26, 0.85) * shafts * rmask * 0.42;
  col += vec3(0.16, 0.12, 0.5) * exp(-rdist * 3.2) * smoothstep(-0.02, 0.1, el) * 0.55;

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
}`;function r0(s){let t={uTime:{value:0},uVortex:{value:ts.vortex.clone()},uMoon:{value:ts.moon.clone()},uEmber:{value:ts.ember.clone()},uFog:{value:s.clone()},uMetA:{value:new O(0,1,0)},uMetB:{value:new O(0,1,0)},uMetT:{value:-1},uFlash:{value:0},uCalm:{value:0},uZoneMul:{value:1},uZoneCloud:{value:1},uZoneTint:{value:new O(0,0,0)}},e=new De({uniforms:t,vertexShader:I_,fragmentShader:D_,side:cn,depthWrite:!1,depthTest:!1}),n=new Se(1e3,48,24),i=new Et(n,e);return i.frustumCulled=!1,i.renderOrder=-10,{mesh:i,uniforms:t}}var sh=class{constructor(t){this.u=t,this.t=-1,this.next=4,this.rate=1}update(t){if(this.t>=0)this.t+=t*this.speed,this.u.uMetT.value=this.t,this.t>1.4&&(this.t=-1,this.u.uMetT.value=-1);else if(this.next-=t*this.rate,this.next<=0){this.next=5+Math.random()*9;let e=Math.random()*Math.PI*2,n=.35+Math.random()*.5,i=new O(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)),r=e+(Math.random()-.5)*.6,a=n-.15-Math.random()*.2,o=new O(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a));this.u.uMetA.value.copy(i),this.u.uMetB.value.copy(o),this.t=0,this.speed=1.2+Math.random()}}};var o0=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
`,N_=`
varying vec2 vUv; varying vec3 vWP;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,a0=`
uniform float uTime; uniform float uFall;
varying vec2 vUv; varying vec3 vWP;
${o0}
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
  vec3 deep = vec3(0.0, 0.025, 0.3);
  vec3 glow = vec3(0.03, 0.27, 1.65);
  vec3 col = mix(deep, glow, smoothstep(0.28, 0.85, n1 * 0.7 + n2 * 0.5));
  col += vec3(0.6, 0.9, 2.5) * foam * 0.85;
  // rapides : tra\xEEn\xE9es d'\xE9cume \xE9tir\xE9es dans le sens du courant
  float st = fbm2(vec2(U.x * 1.25 - flow * 1.7, U.y * 7.5 + n1 * 1.8));
  float streak = pow(clamp(1.0 - abs(st * 2.0 - 1.0) * 1.1, 0.0, 1.0), 7.0);
  col += vec3(0.7, 0.95, 1.9) * streak * (0.45 + edge * 0.5) * smoothstep(0.3, 0.7, n2 + 0.2);
  col *= 0.78 + 0.35 * smoothstep(0.25, 0.75, n2);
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
}`,U_=`
uniform float uTime; uniform vec3 uMoon; uniform vec3 uSkyHor; uniform sampler2D tDepth;
varying vec2 vUv; varying vec3 vWP;
${o0}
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
}`;function F_(s,t,e,n,i){let r=[],a=[],o=[],l=0,c=0,h=null;for(let d=s;d<=t+.001;d+=e){let f=fe(d),p=fe(d+.5)-fe(d-.5),g=Math.hypot(1,p),m=-p/g,x=1/g;h&&(c+=Math.hypot(d-h[0],f-h[1])),h=[d,f];let v=i(d);if(r.push(d-m*n,v,f-x*n,d+m*n,v,f+x*n),a.push(c/10,0,c/10,1),l>0){let b=(l-1)*2;o.push(b,b+1,b+2,b+1,b+3,b+2)}l++}let u=new ge;return u.setAttribute("position",new Yt(r,3)),u.setAttribute("uv",new Yt(a,2)),u.setIndex(o),u.computeVertexNormals(),u}function l0(s,t){let e=new ae,n={uTime:{value:0}},i=(T,C={})=>new De({uniforms:ci.merge([Ut.fog,C]),vertexShader:N_,fragmentShader:T,fog:!0}),r=i(a0,{uTime:{value:0},uFall:{value:0}}),a=new Et(F_(Jt.w0-2,Jt.e0+2,1.5,7.5,T=>yn(T)),r);e.add(a);let o=i(a0,{uTime:{value:0},uFall:{value:1}}),l=Jt.w0,c=fe(l),h=Xt(l-6,c)-.5,u=new Fe(10,Math.max(6,h-yn(l)),6,12),d=u.attributes.position;for(let T=0;T<d.count;T++){let C=d.getY(T),F=C/u.parameters.height+.5;d.setZ(T,-Math.pow(1-F,2)*.5-F*2.5)}u.computeVertexNormals();let f=new Et(u,o);f.rotation.y=Math.PI/2,f.position.set(l-1.5,(h+yn(l))/2,c),e.add(f);let p=new ge,g=[],m=[],x=[];for(let T=-1400;T<=1400;T+=20)x.push(T);x.forEach((T,C)=>{let F=Math.abs(T)<=260?hn(T)-26:150;if(g.push(F,0,T,2600,0,T),C>0){let L=(C-1)*2;m.push(L,L+2,L+1,L+1,L+2,L+3)}}),p.setAttribute("position",new Yt(g,3)),p.setAttribute("uv",new Yt(new Float32Array(g.length/3*2),2)),p.setIndex(m),p.computeVertexNormals();let v=256,b=new Uint8Array(v*v*4);for(let T=0;T<v;T++)for(let C=0;C<v;C++){let F=-260+(C+.5)/v*260*2,L=-260+(T+.5)/v*260*2,z=Xt(F,L),B=Math.max(0,Math.min(1,-z/8)),k=(T*v+C)*4;b[k]=B*255,b[k+1]=b[k+2]=0,b[k+3]=255}let _=new or(b,v,v);_.magFilter=_.minFilter=Ln,_.needsUpdate=!0;let E=i(U_,{uTime:{value:0},uMoon:{value:s.moon.clone()},uSkyHor:{value:new pt(.07,.045,.22)},tDepth:{value:_}}),S=new Et(p,E);S.frustumCulled=!1,e.add(S);let y=new be({color:new pt(.015,.05,.3),transparent:!0,opacity:.6,blending:Qe,depthWrite:!1,fog:!1}),M=new Yi(Le.rPlat+2,Le.rChasm-2,64,1);M.rotateX(-Math.PI/2);let R=new Et(M,y);R.position.set(Le.x,-21,Le.z),e.add(R);let w=[r,o,E];return{group:e,fallPos:new O(l-1,yn(l),c),caveX:Jt.e0,update(T){for(let C of w)C.uniforms.uTime.value=T}}}function Ni(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=c0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let p=c0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function c0(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ue(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let g=h.getComponent(d,p);o.setComponent(d+u,p,g)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function u0(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,a=0,o=Object.keys(s.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=t*.5,f=Math.log10(1/t),p=Math.pow(10,f),g=d*p;for(let x=0;x<r;x++){let v=n?n.getX(x):x,b="";for(let _=0,E=o.length;_<E;_++){let S=o[_],y=s.getAttribute(S),M=y.itemSize;for(let R=0;R<M;R++)b+=`${Math.trunc(y[u[R]](v)*p+g)},`}b in e?h.push(e[b]):(l.push(v),e[b]=a,h.push(a),a++)}let m=s.clone();for(let x in s.attributes)m.setAttribute(x,h0(s.attributes[x],l,c));for(let x in s.morphAttributes)m.morphAttributes[x]=s.morphAttributes[x].map(v=>h0(v,l,c));return m.setIndex(h),m}function h0(s,t,e=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,a=n?e.get(i):void 0;if(a===void 0){let l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[t[c]*r+h];a=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(i.usage),n&&e.set(i,a)}let o=n?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,n||(o.gpuType=s.gpuType),o}var d0=4,f0=s=>{d0=s};function rh(s,t,e){let n=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function z_(s,t,e,n,i){let r=Math.floor(s),a=Math.floor(t),o=s-r,l=t-a,c=o*o*(3-2*o),h=l*l*(3-2*l),u=(r%e+e)%e,d=(a%n+n)%n,f=(u+1)%e,p=(d+1)%n,g=rh(u,d,i),m=rh(f,d,i),x=rh(u,p,i),v=rh(f,p,i);return g+(m-g)*c+(x-g)*h+(g-m-x+v)*c*h}function qe(s,t,e,n,i,r=e){let a=0,o=.5,l=0,c=e,h=r;for(let u=0;u<n;u++)a+=o*z_(s*c,t*h,c,h,i+u*13),l+=o,o*=.5,c*=2,h*=2;return a/l}function vi(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function yi(s,{srgb:t=!0,repeat:e=!0}={}){let n=new Kn(s);return n.colorSpace=t?rn:Li,e&&(n.wrapS=n.wrapT=zs),n.anisotropy=d0,n.needsUpdate=!0,n}function O_(s,t,e){let n=vi(t,t),i=n.getContext("2d"),r=i.createImageData(t,t),a=r.data;for(let o=0;o<t;o++){let l=(o-1+t)%t*t,c=(o+1)%t*t,h=o*t;for(let u=0;u<t;u++){let d=(u-1+t)%t,f=(u+1)%t,p=(s[h+f]-s[h+d])*e,g=(s[c+u]-s[l+u])*e,m=-p,x=g,v=1,b=Math.hypot(m,x,v),_=(h+u)*4;a[_]=(m/b*.5+.5)*255,a[_+1]=(x/b*.5+.5)*255,a[_+2]=(v/b*.5+.5)*255,a[_+3]=255}}return i.putImageData(r,0,0),n}function Ts(s,t,e,n){let i=vi(s,s),r=i.getContext("2d"),a=r.createImageData(s,s),o=a.data;for(let l=0,c=s*s;l<c;l++)o[l*4]=de(t[l*3],0,1)*255,o[l*4+1]=de(t[l*3+1],0,1)*255,o[l*4+2]=de(t[l*3+2],0,1)*255,o[l*4+3]=255;return r.putImageData(a,0,0),{map:yi(i),normalMap:yi(O_(e,s,n),{srgb:!1}),canvas:i}}function gd({size:s=512,cells:t=7,seed:e=1,tint:n=[.55,.56,.66],moss:i=.6,wet:r=0,jointMoss:a=0}={}){let o=Xe(e),l=t,c=s/l,h=new Float32Array(l*l),u=new Float32Array(l*l),d=new Float32Array(l*l*3),f=new Float32Array(l*l);for(let m=0;m<l;m++)for(let x=0;x<l;x++){let v=m*l+x;h[v]=(x+.22+o()*.56)*c,u[v]=(m+.22+o()*.56)*c;let b=.62+o()*.55,_=o();d[v*3]=n[0]*b*(_<.3?.88:_>.8?1.15:1),d[v*3+1]=n[1]*b*(_>.8?1:.97),d[v*3+2]=n[2]*b*(_<.3?1.15:_>.8?.84:1),f[v]=o()}let p=new Float32Array(s*s),g=new Float32Array(s*s*3);for(let m=0;m<s;m++)for(let x=0;x<s;x++){let v=x/s,b=m/s,_=x+(qe(v,b,8,2,e+5)-.5)*c*.45,E=m+(qe(v,b,8,2,e+9)-.5)*c*.45,S=Math.floor(_/c),y=Math.floor(E/c),M=1e9,R=1e9,w=0;for(let St=-1;St<=1;St++)for(let Ht=-1;Ht<=1;Ht++){let Re=S+Ht,Zt=y+St,re=(Re%l+l)%l,ce=(Zt%l+l)%l,dt=ce*l+re,Tt=h[dt]+(Re-re)*c,Rt=u[dt]+(Zt-ce)*c,Ft=Math.hypot(_-Tt,E-Rt);Ft<M?(R=M,M=Ft,w=dt):Ft<R&&(R=Ft)}let T=R-M,C=jt(1.2,c*.16,T),F=qe(v,b,32,3,e+3),L=1-Math.pow(M/(c*.8),2)*.45,z=m*s+x,B=jt(.42,.72,qe(v,b,4,3,e+11))*i;p[z]=C*(.55+.45*L+(f[w]-.5)*.25)+F*.18*C+(1-C)*F*.1;let k=d[w*3],V=d[w*3+1],G=d[w*3+2],Y=(.42+.58*C)*(.8+.4*F)*(.85+.25*L);k*=Y,V*=Y,G*=Y;let $=B*(1-C)*.9+B*.25;k=k*(1-$)+.1*$,V=V*(1-$)+.27*$,G=G*(1-$)+.11*$;let _t=1-C,Pt=a*(.55+.45*qe(v,b,16,2,e+21)),st=te(.05+B*.05,.045,Pt),vt=te(.055+B*.15,.2,Pt),zt=te(.07+B*.04,.06,Pt),kt=Pt*jt(.55,.15,C);k=k*(1-kt*.5)+.07*kt*.5,V=V*(1-kt*.5)+.2*kt*.5,G=G*(1-kt*.5)+.07*kt*.5,g[z*3]=k*(1-_t)+st*_t+r*.02,g[z*3+1]=V*(1-_t)+vt*_t+r*.02,g[z*3+2]=G*(1-_t)+zt*_t+r*.06}return Ts(s,g,p,5.5)}function xa({size:s=512,rows:t=8,seed:e=2,tint:n=[.5,.52,.6],mortar:i=[.1,.1,.12],moss:r=.35,minW:a=.12,maxW:o=.3,bevel:l=8,varA:c=.45}={}){let h=Xe(e),u=s/t,d=[],f=[];for(let m=0;m<t;m++){let x=h()*s,v=[x],b=x;for(;;){let E=(a+h()*(o-a))*s;if(b+E>=x+s-a*s*.6){v.push(x+s);break}b+=E,v.push(b)}d.push(v);let _=[];for(let E=0;E<v.length-1;E++){let S=1-c/2+h()*c,y=h();_.push([n[0]*S*(y<.25?.9:y>.85?1.12:1),n[1]*S,n[2]*S*(y<.25?1.1:y>.85?.85:1),h()])}f.push(_)}let p=new Float32Array(s*s),g=new Float32Array(s*s*3);for(let m=0;m<s;m++)for(let x=0;x<s;x++){let v=x/s,b=m/s,_=(qe(v,b,6,2,e+7)-.5)*10,E=(qe(v,b,6,2,e+8)-.5)*6,S=((m+E)%s+s)%s,y=Math.min(t-1,Math.floor(S/u)),M=d[y],R=x+_;for(;R<M[0];)R+=s;for(;R>=M[0]+s;)R-=s;let w=0;for(;w<M.length-2&&R>=M[w+1];)w++;let T=Math.min(R-M[w],M[w+1]-R),C=Math.min(S-y*u,(y+1)*u-S),F=Math.min(T,C),L=jt(1,l,F),z=f[y][w],B=qe(v,b,24,3,e+3),k=qe(v,b,5,3,e+21),V=m*s+x;p[V]=L*(.7+(z[3]-.5)*.3)+B*.22*L;let G=(.5+.5*L)*(.75+.5*B),Y=jt(.5,.78,k)*r,$=z[0]*G,_t=z[1]*G,Pt=z[2]*G;$=$*(1-Y)+.09*Y,_t=_t*(1-Y)+.24*Y,Pt=Pt*(1-Y)+.1*Y;let st=1-L;g[V*3]=$*(1-st)+i[0]*st,g[V*3+1]=_t*(1-st)+(i[1]+Y*.08)*st,g[V*3+2]=Pt*(1-st)+i[2]*st}return Ts(s,g,p,4)}function p0({size:s=512,seed:t=3,plaster:e=[.8,.76,.7],wood:n=[.2,.12,.075]}={}){let i=new Float32Array(s*s),r=new Float32Array(s*s*3),a=s/512,o=22*a,l=[[30,500,238,300],[274,300,482,500],[30,18,238,150],[482,18,274,150]].map(h=>h.map(u=>u*a));function c(h,u,d){let f=d[2]-d[0],p=d[3]-d[1],g=de(((h-d[0])*f+(u-d[1])*p)/(f*f+p*p),0,1);return{d:Math.hypot(h-d[0]-f*g,u-d[1]-p*g),t:g}}for(let h=0;h<s;h++)for(let u=0;u<s;u++){let d=u/s,f=h/s,p=h*s+u,g=0,m=0,x=Math.min(Math.abs(u-11*a),Math.abs(u-256*a),Math.abs(u-(s+11*a))),v=Math.min(Math.abs(h-10*a),Math.abs(h-502*a),Math.abs(h-298*a)),b=1e9;x<o/2&&(b=x,m=f*30,g=1),v<o/2&&v<b+2&&(b=Math.min(b,v),m=d*30,g=1);for(let S of l){let y=c(u,h,S);y.d<o*.42&&(b=Math.min(b,y.d),m=y.t*25,g=1)}let _=qe(d,f,16,4,t+1),E=qe(d,f,4,3,t+2);if(g){let S=.5+.5*Math.sin(m*6+_*8),y=jt(0,o*.45,o/2-b),M=(.65+.35*S)*(.8+.4*_)*(.7+.3*y);r[p*3]=n[0]*M,r[p*3+1]=n[1]*M,r[p*3+2]=n[2]*M,i[p]=.75+.25*y+S*.05}else{let S=jt(.55,1,f)*.25+jt(.55,.8,E)*.2,y=(.86+.22*_)*(1-S);r[p*3]=e[0]*y,r[p*3+1]=e[1]*y,r[p*3+2]=e[2]*y*1.02,i[p]=.3+_*.12}}return Ts(s,r,i,3)}function xd({size:s=512,rows:t=14,seed:e=4,tint:n=[.32,.25,.24],moss:i=.4,slate:r=!1}={}){let a=Xe(e),o=s/t,l=[],c=[];for(let d=0;d<t;d++){let f=d%2*.5*(r?30:44)+a()*6,p=[f],g=f;for(;;){let m=(r?26:36)+a()*(r?10:22);if(g+m>=f+s-12){p.push(f+s);break}g+=m,p.push(g)}l.push(p),c.push(p.map(()=>.65+a()*.5))}let h=new Float32Array(s*s),u=new Float32Array(s*s*3);for(let d=0;d<s;d++)for(let f=0;f<s;f++){let p=f/s,g=d/s,m=d*s+f,x=Math.floor(d/o),v=(d-x*o)/o,b=l[x],_=f;for(;_<b[0];)_+=s;for(;_>=b[0]+s;)_-=s;let E=0;for(;E<b.length-2&&_>=b[E+1];)E++;let S=Math.min(_-b[E],b[E+1]-_),y=1;if(r){let G=b[E+1]-b[E],Y=(_-b[E])/G*2-1,$=1-.38*Y*Y;v>$&&(y=0),S=Math.min(S,($-v)*o)}let M=qe(p,g,24,3,e+2),R=qe(p,g,4,3,e+6),w=jt(.5,3.5,S)*y,T=c[x][E],C=r?1:.85+.15*Math.sin(p*300+M*10),F=(.35+.65*v)*T*C*(.8+.4*M),L=jt(.52,.8,R)*i,z=n[0]*F,B=n[1]*F,k=n[2]*F;z=z*(1-L)+.08*L,B=B*(1-L)+.2*L,k=k*(1-L)+.09*L;let V=1-w;u[m*3]=z*(1-V)+.03*V,u[m*3+1]=B*(1-V)+.03*V,u[m*3+2]=k*(1-V)+.04*V,h[m]=(.2+.8*v)*w+M*.08}return Ts(s,u,h,3.2)}function m0({size:s=256,seed:t=5,tint:e=[.36,.24,.15],boards:n=5}={}){let i=new Float32Array(s*s),r=new Float32Array(s*s*3),a=Xe(t),o=Array.from({length:n},()=>.7+a()*.45);for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=c/s,u=l/s,d=l*s+c,f=s/n,p=Math.floor(c/f),g=c-p*f,m=jt(.5,3,Math.min(g,f-g)),x=qe(h,u,4,3,t+p*7,32),v=.75+.25*Math.sin(x*40+h*20),b=o[p]*v*(.45+.55*m);r[d*3]=e[0]*b,r[d*3+1]=e[1]*b,r[d*3+2]=e[2]*b,i[d]=m*(.8+.2*v)}return Ts(s,r,i,3)}function g0({size:s=256,seed:t=6,tint:e=[.26,.2,.17]}={}){let n=new Float32Array(s*s),i=new Float32Array(s*s*3);for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=a/s,l=r/s,c=r*s+a,h=qe(o,l,12,4,t,2),u=1-Math.abs(h*2-1),d=qe(o,l,16,3,t+4),f=Math.pow(u,1.5)*.8+d*.2;n[c]=f;let p=.35+.75*f;i[c*3]=e[0]*p,i[c*3+1]=e[1]*p*(.95+d*.1),i[c*3+2]=e[2]*p}return Ts(s,i,n,4)}function Oo(s,{size:t=256,seed:e=7}={}){let n=new Float32Array(t*t),i=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=a/t,l=r/t,c=r*t+a,h=qe(o,l,8,4,e),u=qe(o,l,32,3,e+3),d=qe(o,l,3,3,e+9),f,p,g,m;if(s==="grass"){let x=qe(o,l,64,2,e+5,16),v=.55+.6*x*h+.2*u;f=.075*v,p=.16*v*(.9+d*.3),g=.085*v,m=x*.7+u*.3}else if(s==="dirt"){let x=jt(.62,.7,u),v=.6+.5*h;f=.27*v+x*.12,p=.2*v+x*.11,g=.18*v+x*.13,m=h*.5+x*.6}else if(s==="rock"){let x=1-Math.abs(qe(o,l,6,3,e+11)*2-1),v=jt(.93,.985,x)*jt(.42,.62,qe(o,l,4,2,e+21)),b=.5+.5*Math.sin((l*9+h*1.6)*Math.PI*2),_=(.5+.55*h+b*.12)*(1-v*.45),E=jt(.55,.75,d)*.6;f=.36*_*(1-E)+.08*E,p=.36*_*(1-E)+.2*E,g=.42*_*(1-E)+.1*E,m=h*.7+u*.35+b*.15-v*.22}else{let x=.5+.5*Math.sin((l*22+h*3)*Math.PI*2),v=.8+.25*u+x*.08;f=.5*v,p=.45*v,g=.44*v,m=x*.4+u*.3}i[c*3]=f,i[c*3+1]=p,i[c*3+2]=g,n[c]=m}return Ts(t,i,n,s==="rock"?3.2:2.5)}function ah({arched:s=!1,w:t=64,h:e=96,warm:n=!0}={}){let i=vi(t,e),r=i.getContext("2d");r.clearRect(0,0,t,e),r.save(),r.beginPath(),s?(r.moveTo(0,e),r.lineTo(0,t/2),r.arc(t/2,t/2,t/2,Math.PI,0),r.lineTo(t,e),r.closePath()):r.rect(0,0,t,e),r.clip(),r.fillStyle="#1a0d06",r.fillRect(0,0,t,e);let a=r.createRadialGradient(t/2,e*.55,2,t/2,e*.55,e*.7);n?(a.addColorStop(0,"#fff2b8"),a.addColorStop(.45,"#ffc456"),a.addColorStop(1,"#d9661a")):(a.addColorStop(0,"#e6f6ff"),a.addColorStop(.5,"#6fc0ff"),a.addColorStop(1,"#1f55d8")),r.fillStyle=a,r.fillRect(5,5,t-10,e-10),r.strokeStyle="rgba(40,18,6,0.85)",r.lineWidth=1.2;for(let l=-e;l<t+e;l+=12)r.beginPath(),r.moveTo(l,0),r.lineTo(l+e,e),r.stroke(),r.beginPath(),r.moveTo(l,e),r.lineTo(l+e,0),r.stroke();return r.fillStyle="#21110a",r.fillRect(t/2-3,0,6,e),r.fillRect(0,e*.52,t,6),r.restore(),s?(r.lineWidth=5,r.strokeStyle="#21110a",r.beginPath(),r.moveTo(2.5,e),r.lineTo(2.5,t/2),r.arc(t/2,t/2,t/2-2.5,Math.PI,0),r.lineTo(t-2.5,e),r.stroke()):(r.lineWidth=6,r.strokeStyle="#21110a",r.strokeRect(0,0,t,e)),yi(i,{repeat:!1})}function x0(s=64,t=1){let e=vi(s,s),n=e.getContext("2d"),i=n.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25*t,"rgba(255,255,255,0.55)"),i.addColorStop(.6,"rgba(255,255,255,0.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,s,s),yi(e,{repeat:!1,srgb:!1})}function v0(s=9){let n=vi(256,128),i=n.getContext("2d"),r=vi(256,128),a=r.getContext("2d");i.fillStyle="#9a9a9a",i.fillRect(0,0,256,128),a.fillStyle="#2a2a2a",a.fillRect(0,0,256,128);let o=Xe(s);for(let c=0;c<46;c++){let h=o()*256,u=10+o()*102,d=3+o()*8*(1-u/128*.6);for(let f of[-256,0,256])i.fillStyle="#ffffff",i.beginPath(),i.ellipse(h+f,u,d*1.3,d,0,0,Math.PI*2),i.fill(),a.fillStyle="#ffffff",a.beginPath(),a.ellipse(h+f,u,d*1.3,d,0,0,Math.PI*2),a.fill()}let l=i.createLinearGradient(0,0,0,128);return l.addColorStop(0,"rgba(255,255,255,0.15)"),l.addColorStop(1,"rgba(0,0,0,0.35)"),i.fillStyle=l,i.fillRect(0,0,256,128),{map:yi(n),emissive:yi(r)}}function vd(s="grass",t=10){let n=vi(128,128),i=n.getContext("2d"),r=Xe(t);if(i.clearRect(0,0,128,128),s==="grass")for(let a=0;a<22;a++){let o=14+r()*100,l=128*(.45+r()*.5),c=(r()-.5)*50,h=2.5+r()*3,u=i.createLinearGradient(0,128,0,128-l);u.addColorStop(0,"#0d2410"),u.addColorStop(.6,"#2e6a33"),u.addColorStop(1,"#6fae5b"),i.fillStyle=u,i.beginPath(),i.moveTo(o-h,128),i.quadraticCurveTo(o+c*.3,128-l*.6,o+c,128-l),i.quadraticCurveTo(o+c*.3+h*.5,128-l*.6,o+h,128),i.fill()}else for(let a=0;a<5;a++){let o=-Math.PI/2+(a-2)*.42,l=128*(.5+r()*.4),c=128/2,h=128;i.strokeStyle="#2a5a2a",i.lineWidth=2,i.beginPath(),i.moveTo(c,h);let u=c+Math.cos(o)*l,d=h+Math.sin(o)*l;i.quadraticCurveTo(c+Math.cos(o)*l*.5,h+Math.sin(o)*l*.7,u,d),i.stroke();for(let f=1;f<12;f++){let p=f/12,g=c+(u-c)*p,m=h+(d-h)*p-Math.sin(p*Math.PI)*6,x=(1-p)*16+3;i.fillStyle=f%2?"#3f8a45":"#2f7035";for(let v of[-1,1])i.beginPath(),i.moveTo(g,m),i.lineTo(g+Math.cos(o+v*1.2)*x,m+Math.sin(o+v*1.2)*x),i.lineTo(g+Math.cos(o)*4,m+Math.sin(o)*4),i.fill()}}return yi(n,{repeat:!1})}function y0(s=256,t=12){let e=vi(s,s),n=e.getContext("2d"),i=n.createImageData(s,s),r=i.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=o/s,c=a/s,h=(a*s+o)*4;r[h]=qe(l,c,4,5,t)*255,r[h+1]=qe(l,c,16,3,t+5)*255,r[h+2]=qe(l,c,64,2,t+9)*255,r[h+3]=255}return n.putImageData(i,0,0),yi(e,{srgb:!1})}function _0(){let e=vi(128,256),n=e.getContext("2d");return n.clearRect(0,0,128,256),n.fillStyle="#16205e",n.beginPath(),n.moveTo(0,0),n.lineTo(128,0),n.lineTo(128,216),n.lineTo(128/2,256),n.lineTo(0,216),n.closePath(),n.fill(),n.strokeStyle="#d6a740",n.lineWidth=6,n.beginPath(),n.moveTo(8,4),n.lineTo(8,212),n.lineTo(128/2,246),n.lineTo(120,212),n.lineTo(120,4),n.stroke(),n.fillStyle="#f1c75a",n.beginPath(),n.arc(128/2,100,34,0,Math.PI*2),n.fill(),n.fillStyle="#16205e",n.beginPath(),n.arc(128/2+14,92,30,0,Math.PI*2),n.fill(),n.fillStyle="#f1c75a",B_(n,128/2+16,160,14,6),yi(e,{repeat:!1})}function B_(s,t,e,n,i){s.beginPath();for(let r=0;r<8;r++){let a=r*Math.PI/4-Math.PI/2,o=r%2?i:n;s.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}s.closePath(),s.fill()}function M0(s,{w:t=256,h:e=80,font:n="700 30px Cinzel, Georgia, serif",color:i="#f0d9a0",bg:r="#3a2616",arrow:a=0}={}){let o=vi(t,e),l=o.getContext("2d");l.fillStyle=r,l.fillRect(0,0,t,e);for(let h=0;h<4;h++)l.fillStyle=`rgba(0,0,0,${.08+h*.03})`,l.fillRect(0,e/4*h,t,2);l.strokeStyle="#1b1009",l.lineWidth=6,l.strokeRect(3,3,t-6,e-6),l.fillStyle=i,l.font=n,l.textAlign="center",l.textBaseline="middle";let c=s;return a===-1&&(c="\u2039 "+s),a===1&&(c=s+" \u203A"),l.fillText(c,t/2,e/2+2,t-20),yi(o,{repeat:!1})}function b0(){let t=vi(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="#2a2a30";for(let n=0;n<4;n++)e.fillRect(n*32+12,0,8,128),e.fillRect(0,n*32+12,128,8);return yi(t)}function yd(s="#7a1f2b",t="#d8c7a0"){let n=vi(128,128),i=n.getContext("2d");for(let r=0;r<8;r++)i.fillStyle=r%2?s:t,i.fillRect(r*16,0,16,128);i.fillStyle="rgba(0,0,0,0.15)";for(let r=0;r<40;r++)i.fillRect(Math.random()*128,Math.random()*128,2,6);return yi(n)}function oh(s=[.15,.18,.5],t=14,e=.7){let i=new Float32Array(49152),r=new Float32Array(16384);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=o/128,c=a/128,h=a*128+o,u=qe(l,c,6,4,t),d=qe(l,c,24,2,t+3),f=1-e*.5+e*u+d*.15;i[h*3]=s[0]*f,i[h*3+1]=s[1]*f,i[h*3+2]=s[2]*f*1.05,r[h]=u}return Ts(128,i,r,2)}function S0(s=[.85,.85,.95],t=15){let n=new Float32Array(49152),i=new Float32Array(16384);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=a/128,l=r/128,c=r*128+a,h=qe(o,l,24,3,t,2),u=.55+.6*h;n[c*3]=s[0]*u,n[c*3+1]=s[1]*u,n[c*3+2]=s[2]*u,i[c]=h}return Ts(128,n,i,3)}var ES=new O(0,1,0),w0=new me,ch=new In,hh=new Ti,T0=new O,A0=new O;function Bo(s,t=0,e=0,n=0,i=0,r=0,a=0,o=1,l=o,c=o){return hh.set(r,i,a,"YXZ"),ch.setFromEuler(hh),A0.set(t,e,n),T0.set(o,l,c),w0.compose(A0,ch,T0),s.applyMatrix4(w0)}function un(s,t,e,n=0,i=1,r=0,a=0){return hh.set(r,n,a,"YXZ"),ch.setFromEuler(hh),new me().compose(new O(s,t,e),ch.clone(),new O(i,i,i))}function mt(s,t,e,{tile:n=2,tileV:i=0,baseY:r=0,u0:a=!0}={}){let o=new mn(s,t,e);o.translate(0,t/2+r,0);let l=o.attributes.position,c=o.attributes.normal,h=o.attributes.uv,u=i||n;for(let d=0;d<l.count;d++){let f=l.getX(d),p=l.getY(d),g=l.getZ(d),m=Math.abs(c.getX(d));Math.abs(c.getY(d))>.5?h.setXY(d,f/n,g/n):m>.5?h.setXY(d,(g+(a?e/2:0))/n,(p-r)/u):h.setXY(d,(f+(a?s/2:0))/n,(p-r)/u)}return o}function Zn(s,t=2){let e=s.attributes.position,n=s.attributes.normal,i=s.attributes.uv;i||(i=new ue(new Float32Array(e.count*2),2),s.setAttribute("uv",i));for(let r=0;r<e.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=e.getX(r),h=e.getY(r),u=e.getZ(r);o>=a&&o>=l?i.setXY(r,c/t,u/t):a>=l?i.setXY(r,u/t,h/t):i.setXY(r,c/t,h/t)}return s}function ne(s,t,e,n=12,{tile:i=2,baseY:r=0,open:a=!1}={}){let o=new gn(s,t,e,n,1,a);o.translate(0,e/2+r,0);let l=o.attributes.uv,c=Math.PI*2*Math.max(s,t);for(let h=0;h<l.count;h++)l.setXY(h,l.getX(h)*c/i,l.getY(h)*e/i);return o}function Yn(s,t,e=12,{tile:n=2,baseY:i=0}={}){let r=new xn(s,t,e,3,!0);r.translate(0,t/2+i,0);let a=r.attributes.uv,o=Math.hypot(s,t);for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*Math.PI*2*s/n,a.getY(l)*o/n);return r}function _i(s,t,e,n=7,i=10){let r=new ea(s),a=new co(r,i,1,n,!1),o=a.attributes.position,l=a.attributes.normal,c=a.attributes.uv,h=r.getLength(),u=new O;for(let d=0;d<=i;d++){let f=d/i,p=te(t,e,Math.pow(f,.9));r.getPointAt(f,u);for(let g=0;g<=n;g++){let m=d*(n+1)+g;o.setXYZ(m,u.x+l.getX(m)*p,u.y+l.getY(m)*p,u.z+l.getZ(m)*p),c.setXY(m,g/n*Math.max(1,Math.round(t*6)),f*h/1.5)}}return a}function R0(s,t=!1){s.index&&(s=s.toNonIndexed());for(let e of Object.keys(s.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&!(t&&e==="color")&&s.deleteAttribute(e);return s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new ue(new Float32Array(s.attributes.position.count*2),2)),s.morphAttributes={},s.clearGroups(),s}function _n(s,t=!1){return Ni(s.map(e=>R0(e,t)),!1)}var ui=class{constructor(){this.map=new Map}add(t,e,n){n&&e.applyMatrix4(n);let i=this.map.get(t);return i||this.map.set(t,i=[]),i.push(R0(e)),e}build(t,{castShadow:e=!1,name:n=""}={}){let i=new ae;i.name=n;for(let[r,a]of this.map){if(!t[r]){console.warn("mat\xE9riau manquant",r);continue}let o=Ni(a,!1);o.computeBoundingSphere();let l=new Et(o,t[r]);l.castShadow=e&&r!=="window"&&r!=="windowArch",l.receiveShadow=!0,i.add(l)}return i}};function As(s,t=6978815,e=2.6,n=.55){let i=s.onBeforeCompile;return s.onBeforeCompile=(r,a)=>{i&&i(r,a),r.uniforms.uRimColor={value:new pt(t).multiplyScalar(n)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += uRimColor * pow(rimF, ${e.toFixed(2)}); }`)},s.customProgramCacheKey=()=>"rim"+e+(s.userData.key||""),s}function k_(s,t=.8){return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        mat3 mN = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          mN = mN * mat3(instanceMatrix);
        #endif
        vWN = normalize(mN * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <map_fragment>",`#include <map_fragment>
        float mossK = smoothstep(0.35, 0.8, vWN.y) * ${t.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.2, 0.09) * (0.7 + 0.6 * diffuseColor.g * 3.0), mossK);`)},s.customProgramCacheKey=()=>"moss"+t,s}function H_(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,34,4,32,34,40);e.addColorStop(0,"#a8d2ff"),e.addColorStop(.4,"#3f82ff"),e.addColorStop(1,"#1230c8"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="#060a1c",t.fillRect(0,0,64,5),t.fillRect(0,59,64,5),t.fillRect(0,0,5,64),t.fillRect(59,0,5,64),t.fillRect(30,0,4,64),t.fillRect(0,30,64,4);let n=new Kn(s);return n.colorSpace=rn,n}var _d={value:0};function G_(s){return s.onBeforeCompile=t=>{t.uniforms.uMatTime=_d,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCW; uniform float uMatTime;
        float cH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float cN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(cH(i), cH(i + vec2(1.0, 0.0)), f.x), mix(cH(i + vec2(0.0, 1.0)), cH(i + 1.0), f.x), f.y); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          vec2 cp = vCW.xz * 0.62; float ct = uMatTime;
          vec2 w = vec2(cN(cp * 0.6 + ct * 0.11), cN(cp * 0.6 - ct * 0.09 + 7.3)) - 0.5;
          float a = cN(cp + w * 2.2 + vec2(ct * 0.16, -ct * 0.1));
          float b = cN(cp * 1.9 - w * 1.6 + vec2(-ct * 0.2, ct * 0.13) + 3.1);
          float c1 = pow(clamp(1.0 - abs(a * 2.0 - 1.0) * 1.05, 0.0, 1.0), 3.2);
          float c2 = pow(clamp(1.0 - abs(b * 2.0 - 1.0) * 1.05, 0.0, 1.0), 5.0);
          float blot = smoothstep(0.42, 0.8, cN(cp * 0.35 + w + ct * 0.04));
          float dark = smoothstep(0.55, 0.25, cN(cp * 0.5 - w * 0.8 + 11.0));
          float k = (c1 * 0.75 + c2 * 0.6) * (0.55 + blot * 0.9);
          totalEmissiveRadiance += vec3(0.08, 0.3, 1.3) * k * 1.05 + vec3(0.5, 0.75, 1.4) * c2 * c1 * blot * 0.7;
          totalEmissiveRadiance *= 1.0 - dark * 0.7;
          diffuseColor.rgb *= 1.0 - dark * 0.7;
        }`)},s.customProgramCacheKey=()=>"caustic",s}function C0(s,t){f0(Math.min(8,s.capabilities.getMaxAnisotropy()));let e={};return{T:e,steps:[()=>{e.cobble=gd({seed:1,tint:[.52,.54,.64],jointMoss:.9})},()=>{e.cobbleBlue=gd({seed:31,cells:8,tint:[.32,.42,.85],moss:.15,wet:1})},()=>{e.stone=xa({seed:2,tint:[.52,.53,.6]})},()=>{e.castle=xa({seed:22,rows:10,tint:[.42,.47,.66],moss:.15,varA:.35})},()=>{e.bridge=xa({seed:23,rows:7,tint:[.36,.37,.4],moss:.55,mortar:[.06,.07,.07]})},()=>{e.hamlet=xa({seed:24,rows:9,tint:[.56,.56,.62],mortar:[.16,.16,.18],moss:.3,varA:.6,minW:.1,maxW:.22})},()=>{e.lhStone=xa({seed:25,rows:9,tint:[.5,.45,.5],moss:.25,varA:.55})},()=>{e.timber=p0({seed:3})},()=>{e.shingle=xd({seed:4}),e.slate=xd({seed:41,rows:18,tint:[.16,.18,.27],moss:.08,slate:!0})},()=>{e.planks=m0({seed:5}),e.bark=g0({seed:6})},()=>{e.grass=Oo("grass",{seed:7}),e.dirt=Oo("dirt",{seed:8})},()=>{e.rock=Oo("rock",{seed:9,size:512}),e.sand=Oo("sand",{seed:10})},()=>{e.window=ah({}),e.windowArch=ah({arched:!0}),e.windowBlue=ah({arched:!0,warm:!1}),e.glow=x0(64),e.mush=v0(),e.grassBlade=vd("grass"),e.fern=vd("fern",4),e.noise=y0(),e.banner=_0(),e.grid=b0(),e.stripeA=yd("#7a1f2b","#d8c7a0"),e.stripeB=yd("#1f3f7a","#d8c7a0"),e.hat=oh([.13,.15,.48],14,.9),e.robe=oh([.1,.12,.38],16,.6),e.beard=S0([.86,.86,.98]),e.moss=oh([.12,.2,.12],18,.8)}]}}function P0(s){let t=r=>new ct(r,r),e=r=>new Ne(r),n={cobble:e({map:s.cobble.map,normalMap:s.cobble.normalMap,normalScale:t(1.5),roughness:.5,metalness:.05,envMapIntensity:1.3}),cobbleBlue:e({map:s.cobbleBlue.map,normalMap:s.cobbleBlue.normalMap,normalScale:t(1.6),roughness:.3,metalness:.2,envMapIntensity:1.2,emissive:662112,emissiveIntensity:.12}),stone:e({map:s.stone.map,normalMap:s.stone.normalMap,normalScale:t(1.3),roughness:.75}),stoneFound:e({map:s.stone.map,normalMap:s.stone.normalMap,roughness:.8,color:9079446}),castle:e({map:s.castle.map,normalMap:s.castle.normalMap,normalScale:t(1.2),roughness:.7,color:12109055}),bridge:e({map:s.bridge.map,normalMap:s.bridge.normalMap,normalScale:t(1.5),roughness:.85}),hamlet:e({map:s.hamlet.map,normalMap:s.hamlet.normalMap,normalScale:t(1.5),roughness:.75}),lhStone:e({map:s.lhStone.map,normalMap:s.lhStone.normalMap,normalScale:t(1.4),roughness:.75}),plaster:e({map:s.timber.map,normalMap:s.timber.normalMap,roughness:.85}),beam:e({map:s.planks.map,color:4861984,roughness:.85}),wood:e({map:s.planks.map,normalMap:s.planks.normalMap,color:10518624,roughness:.8}),door:e({map:s.planks.map,normalMap:s.planks.normalMap,color:6965813,roughness:.75}),roof:e({map:s.shingle.map,normalMap:s.shingle.normalMap,normalScale:t(1.4),roughness:.8}),slate:e({map:s.slate.map,normalMap:s.slate.normalMap,normalScale:t(1.2),roughness:.5,metalness:.15,color:13160703}),window:e({color:0,emissive:16777215,emissiveMap:s.window,emissiveIntensity:2.4,roughness:1}),windowArch:e({map:s.windowArch,color:0,emissive:16777215,emissiveMap:s.windowArch,emissiveIntensity:2.6,alphaTest:.5,roughness:1}),windowBlue:e({map:s.windowBlue,color:0,emissive:16777215,emissiveMap:s.windowBlue,emissiveIntensity:2.2,alphaTest:.5}),windowDark:e({color:724252,roughness:.15,metalness:.7,envMapIntensity:2}),glassWarm:e({color:0,emissive:16756810,emissiveIntensity:3.4}),glassBlue:e({color:0,emissive:4884223,emissiveIntensity:2.6}),glassGreen:e({color:0,emissive:3997578,emissiveIntensity:4}),fire:e({color:0,emissive:16738842,emissiveIntensity:5}),ember:e({color:0,emissive:16734736,emissiveIntensity:3}),iron:e({color:2368812,roughness:.45,metalness:.85,envMapIntensity:1.5}),gold:e({color:14198336,roughness:.35,metalness:1}),bark:e({map:s.bark.map,normalMap:s.bark.normalMap,normalScale:t(1.6),roughness:.9,color:10128e3}),pine:e({color:1456688,roughness:.85,flatShading:!0}),leaves:e({color:1849924,roughness:.85,flatShading:!0}),leavesDark:e({color:1323050,roughness:.9,flatShading:!0}),rock:k_(e({map:s.rock.map,normalMap:s.rock.normalMap,normalScale:t(1.4),roughness:.85,color:11578040}),.85),rockBare:e({map:s.rock.map,normalMap:s.rock.normalMap,roughness:.85,color:10131112}),straw:e({color:12098136,roughness:.95,map:s.bark.map}),hay:e({color:12887136,roughness:1}),clothRed:e({map:s.stripeA,roughness:.9,side:ze}),clothBlue:e({map:s.stripeB,roughness:.9,side:ze}),banner:e({map:s.banner,roughness:.9,side:ze,alphaTest:.5}),grid:e({map:s.grid,transparent:!1,alphaTest:.5,metalness:.7,roughness:.5,side:ze}),dark:e({color:131589,roughness:1}),water:e({color:662080,roughness:.1,metalness:.3,emissive:666240,emissiveIntensity:.6}),mushStem:e({color:14209736,roughness:.6,emissive:3813205,emissiveIntensity:.8}),apple:e({color:9050650,roughness:.5}),cloth:e({color:5917290,roughness:.9}),bone:e({color:14209216,roughness:.7}),rune:e({color:1052696,emissive:5814527,emissiveIntensity:2.5})},i={purple:10112511,blue:3112447,pink:16732080,green:3014538};for(let[r,a]of Object.entries(i)){let o=new pt(a);n["mush_"+r]=e({map:s.mush.map,color:o,emissive:o.clone().lerp(new pt(1,1,1),.25),emissiveMap:s.mush.emissive,emissiveIntensity:2.2,roughness:.4})}n.lanternBlue=e({color:0,emissive:16777215,emissiveMap:H_(),emissiveIntensity:1.25,roughness:.3}),G_(n.cobbleBlue),n.flowerA=e({color:16735386,roughness:.7,emissive:5900840,emissiveIntensity:.7}),n.flowerB=e({color:16765514,roughness:.7,emissive:4861952,emissiveIntensity:.6}),n.flowerC=e({color:13154559,roughness:.7,emissive:2759258,emissiveIntensity:.6}),n.terracotta=e({color:9062958,roughness:.85}),n.rope=e({color:3812384,roughness:.9}),n.linen=e({color:14209732,roughness:.9,side:ze}),n.puddle=e({color:263692,roughness:.12,metalness:0,envMapIntensity:2.4}),n.pumpkin=e({color:14181404,roughness:.6}),n.cabbage=e({color:4880954,roughness:.8}),n.sack=e({color:8022606,roughness:.95}),n.grass=new Ne({map:s.grassBlade,alphaTest:.45,side:ze,roughness:.9,color:10137760}),n.fern=new Ne({map:s.fern,alphaTest:.45,side:ze,roughness:.9,color:9087120});for(let r of["pine","leaves","leavesDark"])As(n[r],3824895,2.2,.22);n.pine.vertexColors=!0;for(let r of["stone","castle","plaster","roof","slate","hamlet","lhStone","bridge"])n[r].userData.key=r,As(n[r],5267711,3,.18);return n}var we={colliders:[],surfaces:[],lights:[],glows:[],smokes:[],fires:[],sounds:[],anim:[],lamps:[]},br=12,L0=Math.ceil(520/br)+2,lh=new Map;function Md(s,t,e,n,i){for(let r=Math.floor((t+260)/br);r<=Math.floor((n+260)/br);r++)for(let a=Math.floor((e+260)/br);a<=Math.floor((i+260)/br);a++){let o=a*L0+r;lh.has(o)||lh.set(o,[]),lh.get(o).push(s)}}function xe(s,t,e,n={}){let i={t:"c",x:s,z:t,r:e,...n};return we.colliders.push(i),Md(i,s-e,t-e,s+e,t+e),i}function Ge(s,t,e,n,i=0,r={}){let a={t:"b",x:s,z:t,hx:e,hz:n,c:Math.cos(i),s:Math.sin(i),...r},o=Math.hypot(e,n);return we.colliders.push(a),Md(a,s-o,t-o,s+o,t+o),a}function uh(s,t,e,n,i,r=!1){let a={t:"canopy",x:s,z:t,r:e,y0:n,y1:i,cone:r};return Md(a,s-e,t-e,s+e,t+e),a}function I0(s,t,e){for(let n of qs(s,e)){if(n.t!=="canopy"||t<n.y0||t>n.y1)continue;let i=n.cone?n.r*(1-(t-n.y0)/(n.y1-n.y0))+.5:n.r;if(Math.hypot(s-n.x,e-n.z)<i)return!0}return!1}function qs(s,t){let e=Math.floor((s+260)/br),n=Math.floor((t+260)/br);return lh.get(n*L0+e)||[]}function ko(s,t,e=0){for(let n=0;n<2;n++){let i=qs(s.x,s.z),r=e<-60;for(let a of i)if(!(a.dead||a.t==="canopy"||r!==!!a.cave)&&!(a.ymax!==void 0&&e>a.ymax)&&!(a.ymin!==void 0&&e<a.ymin))if(a.t==="c"){let o=s.x-a.x,l=s.z-a.z,c=Math.hypot(o,l),h=a.r+t;c<h&&c>1e-5&&(s.x=a.x+o/c*h,s.z=a.z+l/c*h)}else{let o=s.x-a.x,l=s.z-a.z,c=o*a.c-l*a.s,h=o*a.s+l*a.c,u=Math.max(-a.hx,Math.min(a.hx,c)),d=Math.max(-a.hz,Math.min(a.hz,h)),f=c-u,p=h-d,g=Math.hypot(f,p),m=c,x=h;if(g<1e-5){let v=a.hx-Math.abs(c),b=a.hz-Math.abs(h);v<b?m=Math.sign(c||1)*(a.hx+t):x=Math.sign(h||1)*(a.hz+t)}else if(g<t)m=u+f/g*t,x=d+p/g*t;else continue;s.x=a.x+m*a.c+x*a.s,s.z=a.z-m*a.s+x*a.c}}return s}function D0(s,t,e,n,i){let r=Math.ceil(Math.hypot(e-s,n-t)/1);for(let a=1;a<=r;a++){let o=a/r,l=te(s,e,o),c=te(t,n,o);for(let h of qs(l,c))if(!(h.dead||h.low||h.t==="canopy"||i<-60!=!!h.cave)&&!(h.ymax!==void 0&&i>h.ymax)&&!(h.ymin!==void 0&&i<h.ymin))if(h.t==="c"){if(Math.hypot(l-h.x,c-h.z)<h.r)return o}else{let u=l-h.x,d=c-h.z,f=u*h.c-d*h.s,p=u*h.s+d*h.c;if(Math.abs(f)<h.hx&&Math.abs(p)<h.hz)return o}}return 1}function Ho(s,t,e,n,i,r,a=r,o="stone"){we.surfaces.push({x:s,z:t,hx:e,hz:n,c:Math.cos(i),s:Math.sin(i),y0:r,y1:a,mat:o})}function dh(s,t,e){let n=null;for(let i of we.surfaces){let r=s-i.x,a=t-i.z,o=r*i.c-a*i.s,l=r*i.s+a*i.c;if(Math.abs(o)<=i.hx&&Math.abs(l)<=i.hz){let c=te(i.y0,i.y1,(l+i.hz)/(2*i.hz));e>=c-1.6&&(!n||c>n.y)&&(n={y:c,mat:i.mat})}}return n}function Ve(s,t,e,n,i=6,r=12,a=.15,o=1){let l={x:s,y:t,z:e,color:new pt(n),intensity:i,range:r,flicker:a,prio:o,phase:Math.random()*100,on:!0};return we.lights.push(l),l}function Ys(s,t,e,n,i,r=1){we.glows.push({x:s,y:t,z:e,size:n,color:new pt(i).multiplyScalar(r)})}function fh(s,t){let e=Xe(t.seed||1),n=un(t.x,t.y,t.z,t.ry),i=(V,G)=>s.add(V,G,n),r=t.w,a=t.d,o=t.floors||2,l=t.style==="stone",c=l?t.stoneKey||"hamlet":"plaster",h=3.3,u=3;i("stoneFound",mt(r+.5,.7,a+.5,{tile:2,baseY:-.45})),i(l||t.stoneBase?l?c:"stone":"plaster",mt(r,h,a,{tile:l||t.stoneBase?2.6:3,tileV:l||t.stoneBase?2.6:h}));let d=h,f=r,p=a,g=[{y:0,w:r,d:a}];for(let V=1;V<o;V++){if(l||(p+=.7),i("beam",mt(f+.12,.3,p+.12,{baseY:d-.08})),i(c,mt(f,u,p,{tile:l?2.6:3,tileV:l?2.6:u,baseY:d})),!l)for(let G of[-1,1])for(let Y of[-1,1])i("beam",mt(.28,u,.28,{baseY:d}).translate(G*(f/2-.1),0,Y*(p/2-.1)));g.push({y:d,w:f,d:p}),d+=u}let m=t.gable==="front",x=(m?p:f)+.8,v=(m?f:p)+1,b=v/2,_=t.pitch||.92,E=b*Math.tan(_),S=b/Math.cos(_)+.12,y=[],M=mt(x,.24,S,{tile:2.2});M.translate(0,-.12,0);let R=M.clone();Bo(R,0,0,0,0,-_),R.translate(0,d+E/2+.04,-b/2);let w=R.clone().rotateY(Math.PI);y.push(["roof",R],["roof",w]);let T=new Xn([new ct(-(v-1)/2,0),new ct((v-1)/2,0),new ct(0,E*(v-1)/v)]),C=new Xi(T,{depth:x-.8,bevelEnabled:!1});C.rotateY(Math.PI/2),C.translate(-(x-.8)/2,d,0),Zn(C,3),y.push([l?c:"plaster",C]),y.push(["beam",mt(x+.1,.22,.3,{baseY:d+E-.05})]);for(let[V,G]of y)m&&G.rotateY(Math.PI/2),i(V,G);if(t.chimney!==!1&&e()<.75){let V=(e()-.5)*(m?f*.4:x*.5),G=m?0:-b*.35,Y=mt(.9,E+1.6,.9,{tile:1.6,baseY:d+E*.3});m?Y.translate(G,0,V):Y.translate(V,0,G),i("stone",Y);let $=new O(m?G:V,d+E*1.3+1.7,m?V:G).applyMatrix4(n);we.smokes.push({x:$.x,y:$.y,z:$.z})}let F=t.lit??.75,L=[],z=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]];g.forEach((V,G)=>{for(let Y=0;Y<4;Y++){let $=Y<2?V.w:V.d,_t=Y<2?V.d/2:V.w/2,Pt=Math.max(1,Math.floor($/(Y<2?2.7:3.2)));for(let st=0;st<Pt;st++){let vt=-$/2+(st+.5)*$/Pt;if(G===0&&Y===0&&Math.abs(vt-(t.doorX||0))<1.3||Y===1&&e()<.4||Y>=2&&e()<.35)continue;let zt=V.y+(G===0?1.15:.95);L.push({fIdx:Y,along:vt,wy:zt,half:_t,isLit:e()<F,shutter:e()<.45,big:G>0&&e()<.3})}}});for(let V of L){let G=z[V.fIdx],Y=V.big?1.1:.85,$=V.big?1.35:1.15,_t=Math.atan2(G[0],G[2]),Pt=G[0]!==0?G[0]*(V.half+.04):V.along,st=G[2]!==0?G[2]*(V.half+.04):V.along,vt=un(Pt,V.wy,st,_t),zt=new Fe(Y,$);zt.translate(0,$/2,0),i(V.isLit?"window":"windowDark",zt.applyMatrix4(vt));let kt=[mt(Y+.24,.14,.14,{baseY:-.12}),mt(Y+.24,.12,.12,{baseY:$}),mt(.12,$,.12).translate(-Y/2-.06,0,0),mt(.12,$,.12).translate(Y/2+.06,0,0)];kt[0].translate(0,0,.08);for(let St of kt)i("beam",St.applyMatrix4(vt));if(!l&&V.wy<7&&e()<.38){i("wood",mt(Y+.34,.26,.3,{tile:1,baseY:-.42}).translate(0,0,.2).applyMatrix4(vt));let St=["flowerA","flowerB","flowerC"][Math.floor(e()*3)],Ht=4+Math.floor(e()*3);for(let Re=0;Re<Ht;Re++){let Zt=-Y/2+(Re+.5)*Y/Ht,re=-.13+e()*.06;i("leavesDark",new je(.11,0).translate(Zt,re-.03,.22).applyMatrix4(vt)),i(St,new je(.065,0).translate(Zt+(e()-.5)*.1,re+.07,.26+(e()-.5)*.08).applyMatrix4(vt))}}if(V.shutter)for(let St of[-1,1]){let Ht=mt(Y*.55,$,.06,{tile:1});Ht.translate(St*Y*.27,0,0),Bo(Ht,St*(Y/2+.06),0,.03,St*1.9),i("door",Ht.applyMatrix4(vt))}if(V.isLit&&V.fIdx===0&&e()<.5){let St=new O(Pt,V.wy+$/2,st+1.2).applyMatrix4(n);we.lights.push({x:St.x,y:St.y,z:St.z,color:new pt(16754253),intensity:2.2,range:7,flicker:.05,prio:.6,phase:Math.random()*9,on:!0})}}let B=t.doorX||0;i("door",mt(1.3,2.3,.14,{tile:1.3}).translate(B,0,a/2+.02)),i("stone",mt(1.8,.3,.3,{tile:1}).translate(B,2.3,a/2+.08)),i("stoneFound",mt(1.8,.22,.7,{tile:1}).translate(B,0,a/2+.3)),i("iron",mt(.9,.06,.04).translate(B-.1,.6,a/2+.1)),i("iron",mt(.9,.06,.04).translate(B-.1,1.7,a/2+.1)),t.lantern!==!1&&e()<(t.lanternP??.6)&&ph(s,n,B+1.1,2.5,a/2+.05,t.lanternColor||"warm");for(let V of[-1,1]){if(e()>.42)continue;let G=B+V*1.25,Y=a/2+.38,$=.8+e()*.5;i("terracotta",ne(.2*$,.15*$,.38*$,8).translate(G,0,Y)),i("leavesDark",new je(.27*$,0).scale(1,1.15,1).translate(G,.52*$,Y)),e()<.6&&i(["flowerA","flowerB","flowerC"][Math.floor(e()*3)],new je(.08*$,0).translate(G+.1,.72*$,Y+.08))}let k=new O(0,0,0).applyMatrix4(n);return Ge(k.x,k.z,r/2+.1,a/2+.1,t.ry),{T:n,top:d+E}}function ph(s,t,e,n,i,r="warm"){let a=r==="blue"?"glassBlue":r==="green"?"glassGreen":"glassWarm",o=new me().makeTranslation(e,n,i);t&&o.premultiply(t),s.add("iron",mt(.06,.06,.5).translate(0,.35,.25),o),s.add("iron",mt(.34,.05,.34).translate(0,-.2,.5),o),s.add(a,mt(.26,.38,.26).translate(0,-.15,.5),o),s.add("iron",Yn(.26,.22,4).rotateY(Math.PI/4).translate(0,.22,.5),o);let l=new O(0,0,.5).applyMatrix4(o),c=r==="blue"?4884223:r==="green"?3997578:16752704;Ve(l.x,l.y,l.z,c,r==="warm"?5:6,10,r==="warm"?.18:.05,1.2),Ys(l.x,null,l.z,6,c,.5)}function Sr(s,t){let{x:e,y:n,z:i,r,h:a}=t,o=un(e,n,i,t.ry||0),l=(f,p)=>s.add(f,p,o),c=Xe(t.seed||7),h=r*(1-(t.taper||0));if(l(t.mat||"stone",ne(h,r,a,t.seg||18,{tile:2.4,open:!0,baseY:-.5})),l(t.mat||"stone",ne(r+.15,r+.25,.8,t.seg||18,{tile:1.5,baseY:-.5})),l(t.mat||"stone",ne(h+.35,h+.2,.7,t.seg||18,{tile:1.2,baseY:a-1.2})),t.crenel){for(let p=0;p<12;p++){let g=p/12*Math.PI*2;l(t.mat||"stone",mt(.7,.9,.5,{tile:1}).translate(0,a-.5,h+.2).rotateY(g))}l(t.mat||"stone",ne(h+.3,h+.3,.25,t.seg||18,{baseY:a-.6}))}if(t.roofH){let f=t.roofR||h+.8;l(t.roofMat||"slate",Yn(f,t.roofH,t.seg||18,{tile:2,baseY:a-.5})),l("iron",Yn(.12,1.6,6,{baseY:a-.5+t.roofH-.2}));let p=new Se(.16,8,6);p.translate(0,a-.5+t.roofH+.6,0),l("gold",p)}if(t.grid){let f=Math.max(1,Math.floor((a-4)/3.4)),p=t.grid;for(let g=0;g<f;g++)for(let m=0;m<p;m++){let x=(t.winA??0)+m/p*Math.PI*2+g%2*(Math.PI/p)+(c()-.5)*.12,v=2.4+g*3.4,b=te(r,h,v/a)+.04,_=new Fe(.62,1.15);_.translate(0,.58,0);let E=un(Math.sin(x)*b,v,Math.cos(x)*b,x);l(c()<(t.lit??.8)?"windowArch":"windowDark",_.applyMatrix4(E)),l("stone",mt(.82,.13,.22).translate(0,-.05,.05).applyMatrix4(E))}}let u=t.grid?0:t.windows??5;for(let f=0;f<u;f++){let p=(t.winA??0)+f*2.4+c()*.5,g=2.5+f/Math.max(1,u-1)*(a-5)+c(),m=te(r,h,g/a)+.04,x=new Fe(.75,1.3);x.translate(0,.65,0);let v=un(Math.sin(p)*m,g,Math.cos(p)*m,p);l(c()<(t.lit??.8)?t.blueWin?"windowBlue":"windowArch":"windowDark",x.applyMatrix4(v)),l("stone",mt(1,.15,.25).translate(0,-.05,.05).applyMatrix4(v))}if(t.door!==void 0){let f=t.door,p=un(Math.sin(f)*(r+.02),0,Math.cos(f)*(r+.02),f),g=new Xn;g.moveTo(-.75,0),g.lineTo(-.75,1.8),g.absarc(0,1.8,.75,Math.PI,0,!0),g.lineTo(.75,0),g.closePath();let m=new ur(g,8);Zn(m,1.3),l("door",m.applyMatrix4(p)),l("stone",mt(1.9,.25,.4).translate(0,2.55,.05).applyMatrix4(p))}let d=new O().applyMatrix4(o);return xe(d.x,d.z,r+.2),o}function Rs(s,t,e,n,{color:i="warm",h:r=3.3,ry:a=0,arm:o=!0}={}){let l=un(t,e,n,a);s.add("stone",mt(.5,.4,.5,{tile:1}),l.clone()),s.add("iron",ne(.07,.1,r,6),l.clone());let c=i==="blue"?"glassBlue":i==="green"?"glassGreen":"glassWarm",h=o?.55:0,u=r-(o?.15:-.25);o&&(s.add("iron",mt(.7,.06,.06).translate(.3,r-.1,0),l.clone()),s.add("iron",mt(.04,.3,.04).translate(h,r-.3,0),l.clone())),s.add("iron",mt(.38,.05,.38).translate(h,u-.55,0),l.clone()),s.add(c,mt(.3,.42,.3).translate(h,u-.5,0),l.clone());for(let p of[-1,1])for(let g of[-1,1])s.add("iron",mt(.035,.44,.035).translate(h+p*.16,u-.51,g*.16),l.clone());s.add("iron",Yn(.3,.28,4).rotateY(Math.PI/4).translate(h,u-.08,0),l.clone());let d=new O(h,u-.3,0).applyMatrix4(l),f=i==="blue"?5213439:i==="green"?3997562:16753220;we.lamps.push({x:d.x,y:d.y,z:d.z,gy:e,color:i}),Ve(d.x,d.y,d.z,f,i==="warm"?6.5:7,13,i==="warm"?.2:.05,1.4),Ys(d.x,e,d.z,9,f,.55),xe(t,n,.3)}function N0(s,t,e){let n=s.attributes.position;for(let i=0;i<n.count;i++){let r=n.getX(i),a=n.getY(i),o=n.getZ(i),l=hi(r*1.7+e,o*1.7+a*.7,e)-.5;n.setXYZ(i,r*(1+l*t),a+l*t*.5,o*(1+l*t))}return s.computeVertexNormals(),s}function U0(s=1){let t=ne(.14,.3,3.4,6,{tile:1.5}),e=[],n=7,i=10;for(let a=0;a<n;a++){let o=a/(n-1),l=te(2.9,.45,o),c=te(2.3,1.5,o),h=1.3+a*.92,u=new xn(l,c,i,1,!1).toNonIndexed(),d=u.attributes.position,f=new Float32Array(d.count*3);for(let p=0;p<d.count;p++){let g=d.getX(p),m=d.getY(p),x=d.getZ(p),v=Math.hypot(g,x);if(m<-c/2+.001&&v>.001){let E=Math.round(Math.atan2(x,g)/(Math.PI*2/i))+a&1?.78:1.12;g*=E,x*=E,m-=.35*E,d.setXYZ(p,g,m,x)}let b=.45+.55*Math.min(1,Math.max(0,(m+c/2)/c));f[p*3]=b*.9,f[p*3+1]=b,f[p*3+2]=b}u.setAttribute("color",new ue(f,3)),u.translate(0,h+c/2,0),e.push(u)}let r=N0(_n(e,!0),.14,s);return{trunk:t,fol:r}}function bd(s=2){let t=Xe(s),e=[],n=0,i=0;for(let c=0;c<6;c++)e.push(new O(n,c*1.5,i)),n+=(t()-.5)*.9,i+=(t()-.5)*.9;let r=[_i(e,.7,.25,7,7)],a=[],o=e[e.length-1];for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),u=4+t()*3,d=Math.cos(h),f=Math.sin(h),p=e[Math.min(5,Math.floor(u/1.5))],g=[p.clone(),p.clone().add(new O(d*1.5,1.2,f*1.5)),p.clone().add(new O(d*3.2,2.6+t(),f*3.2))];r.push(_i(g,.3,.08,4,4));let m=new je(1.7+t()*1.1,1);m.translate(g[2].x,g[2].y+.6,g[2].z),a.push(m.toNonIndexed())}let l=new je(2.6,1);l.translate(o.x,o.y+1.2,o.z),a.push(l.toNonIndexed());for(let c=0;c<4;c++){let h=c/4*Math.PI*2+t(),u=[new O(0,1.2,0),new O(Math.cos(h)*1,.5,Math.sin(h)*1),new O(Math.cos(h)*2,-.3,Math.sin(h)*2)];r.push(_i(u,.35,.08,4,3))}return{trunk:_n(r),fol:N0(_n(a),.25,s)}}function F0(s=3){let t=Xe(s),e=[],n=[],i=0,r=0;for(let a=0;a<5;a++)n.push(new O(i,a*1.3,r)),i+=(t()-.5)*1.2,r+=(t()-.5)*1.2;e.push(_i(n,.45,.1,6,10));for(let a=0;a<5;a++){let o=n[1+Math.floor(t()*3)],l=t()*Math.PI*2,c=[o.clone(),o.clone().add(new O(Math.cos(l)*1.2,.9,Math.sin(l)*1.2)),o.clone().add(new O(Math.cos(l+.4)*2.4,2+t(),Math.sin(l+.4)*2.4))];e.push(_i(c,.15,.03,4,5))}return _n(e)}function es(s=1,t=2){let e=new je(1,t),n=e.attributes.position;for(let r=0;r<n.count;r++){let a=n.getX(r),o=n.getY(r),l=n.getZ(r),c=.72+.55*hi(a*1.6+s*3.1,l*1.6+o*1.3,s);a*=c,o*=c,l*=c,o<-.2&&(o=-.2+(o+.2)*.3),n.setXYZ(r,a,o*.8,l)}e.computeVertexNormals();let i=e.attributes.uv;for(let r=0;r<n.count;r++)i.setXY(r,(n.getX(r)+n.getZ(r))*.5,n.getY(r)*.5);return e}function mh(){let s=new gn(.07,.1,.5,6,2,!0);s.translate(0,.25,0);let t=s.attributes.position;for(let i=0;i<t.count;i++){let r=t.getY(i);t.setX(i,t.getX(i)+Math.sin(r*3)*.03)}s.computeVertexNormals();let e=new en(.3,9);e.rotateX(Math.PI/2),e.translate(0,.5,0);let n=new Se(.32,12,4,0,Math.PI*2,0,Math.PI/2);return n.scale(1,.62,1),n.translate(0,.49,0),{stem:_n([s,e]),cap:n}}function z0(){let s=new Fe(1.1,.8);s.translate(0,.4,0);let t=s.clone().rotateY(Math.PI/2),e=s.clone().rotateY(Math.PI/4),n=_n([s,t,e]),i=n.attributes.normal;for(let r=0;r<i.count;r++)i.setXYZ(r,0,1,0);return n}function Sd(s,t=.12){return s.userData.uTime={value:0},s.onBeforeCompile=e=>{e.uniforms.uTime=s.userData.uTime,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        #else
          vec3 ip = vec3(0.0);
        #endif
        float sw = sin(uTime * 1.8 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.8);
        transformed.x += sw * ${t.toFixed(3)} * position.y;
        transformed.z += cos(uTime * 1.3 + ip.z * 0.31) * ${(t*.6).toFixed(3)} * position.y;`)},s.customProgramCacheKey=()=>"wind"+t,s}function We(s,t,e,{colors:n=null,shadow:i=!1}={}){let r=new lr(s,t,e.length);return e.forEach((a,o)=>r.setMatrixAt(o,a)),n&&n.forEach((a,o)=>r.setColorAt(o,a)),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.castShadow=i,r.receiveShadow=!0,r}var ve=(s,t,e)=>new O(s,t,e),Kt=(s,t)=>Xt(s,t);function O0(s,t,e,n=1){let i=Xe(4242),r=(N,U)=>N+(U-N)*i(),a=new ae;s.add(a);let o={},l={flowers:[],fireflies:[],animated:[],trees:[]},c=[],h=(N,U,q)=>c.push({x:N,z:U,r:q}),u=new ui,d=4,f=(N,U,q,J,I,rt,it={})=>fh(u,{x:N,y:d,z:U,ry:q,w:J,d:I,floors:rt,seed:Math.floor(r(1,1e6)),...it}),p=Math.PI/2,g=[[33.5,10,8,3,{stoneBase:!0}],[22.5,9,7,2],[12.5,9,8,2,{gable:"front"}],[3.8,6,7,2],[-13,9,8,2,{gable:"front"}],[-23.5,10,8,3],[-34,9,7,2,{lanternColor:"green",lanternP:1}],[-44,8,8,2,{gable:"front"}]];for(let[N,U,q,J,I]of g)f(-5.2-q/2,N,p,U,q,J,I);let m=[[33.5,10,8,2,{stoneBase:!0}],[22.5,9,8,3],[12.5,9,7,2,{gable:"front"}],[3.8,6,7,2],[-30,10,8,2,{gable:"front"}],[-41,9,8,3]];for(let[N,U,q,J,I]of m)f(5.2+q/2,N,-p,U,q,J,I);f(19,-29.5,0,9,8,2),f(28.5,-29.5,0,8,8,3,{gable:"front"}),f(35,-16,-p,12,8,2),f(20,5.3,Math.PI,14,10,2,{lanternP:1,chimney:!0}),f(-21,-14,0,10,9,2,{lanternP:1}),f(-22,10,Math.PI,10,8,1,{style:"stone",stoneKey:"stone",lantern:!1}),f(-36,9.5,Math.PI,8,8,2),f(-36,-15,0,8,8,2,{gable:"front"}),f(-46.5,-15,0,8,7,2),f(-36,28,p,10,8,2,{lanternP:1}),f(18,-44,0,9,8,2),f(30,-44.5,0,8,8,2,{gable:"front"}),f(-18,-32,p,9,8,2),f(-18,-46,p,8,7,2,{gable:"front"}),f(20,24,-p,9,8,2),f(20,36,-p,9,8,2,{gable:"front"}),f(32,24,-p,8,7,2),f(-18,-62,p,9,7,2),f(18,-62,-p,9,7,2,{gable:"front"}),f(-16,-76,.6,8,7,2),f(16,-76,-.6,8,7,2),f(44,8,Math.PI,8,7,2),f(44,-18,0,8,7,2),f(-46,9.5,Math.PI,8,7,2,{gable:"front"}),h(0,-15,60),Sr(u,{x:0,y:d,z:-64,r:4.6,h:21,roofH:10,roofR:5.6,mat:"stone",roofMat:"roof",windows:6,door:0,seed:11,lit:.9});let x=[[4.3,41],[-4.3,30,"green"],[4.3,19],[-4.3,8],[4.3,-12],[-4.3,-22],[4.3,-34,"green"],[-4.3,-46]];for(let[N,U,q]of x)Rs(u,N,d,U,{ry:N>0?Math.PI:0,color:q||"warm"});for(let[N,U]of[[-29,-.9],[-44,-7.1],[28.5,-.9],[44,-7.1],[9,-55],[-9,-55],[10,-70],[-10,-70],[6,-23],[29,-9],[4.4,-88],[-4.4,-100]])Rs(u,N,Kt(N,U),U,{ry:N>0?Math.PI:0});{u.add("stone",ne(1.3,1.35,.95,14,{tile:1.5}).translate(17.5,d,-15)),u.add("dark",new en(1.05,14).rotateX(-Math.PI/2).translate(17.5,d+.9,-15));for(let q of[-1,1])u.add("beam",mt(.18,2.4,.18).translate(17.5+q*1.15,d,-15));u.add("roof",mt(2.9,.12,1.3,{tile:1.5}).rotateX(.55).translate(17.5,d+2.65,-15+.45)),u.add("roof",mt(2.9,.12,1.3,{tile:1.5}).rotateX(-.55).translate(17.5,d+2.65,-15-.45)),u.add("beam",ne(.09,.09,2.3,6).rotateZ(p).translate(17.5+1.15,d+2,-15)),u.add("wood",ne(.22,.18,.35,8).translate(17.5,d+1.25,-15)),xe(17.5,-15,1.5),o.well=ve(17.5,d,-15+2.2)}let v=(N,U,q,J)=>{let I=un(N,d,U,q);u.add("wood",mt(3.2,.9,1.3,{tile:1.5}),I);for(let gt of[-1.5,1.5])for(let K of[-.6,.6])u.add("beam",mt(.12,K<0?2.6:2.2,.12).translate(gt,0,K),I);let rt=new Fe(3.4,1.7,1,1);rt.rotateX(-Math.PI/2+.25),rt.translate(0,2.42,0),u.add(J,rt,I);for(let gt=0;gt<9;gt++){let K=new Se(.11,6,5);K.translate(-1.2+gt%5*.35,1,-.3+Math.floor(gt/5)*.3),u.add("apple",K,I)}u.add("wood",mt(.6,.5,.6,{tile:.6}).translate(1,.9,.1),I);let it=ve(0,0,0).applyMatrix4(I);Ge(it.x,it.z,1.7,.75,q)};v(10,-21,.1,"clothRed"),v(25.5,-11.5,Math.PI-.15,"clothBlue");let b=(N,U,q=Kt(N,U))=>{u.add("wood",ne(.42,.36,1.05,10,{tile:1.2}).translate(N,q,U));for(let J of[.18,.85])u.add("iron",ne(.43,.43,.07,10).translate(N,q+J,U));xe(N,U,.45)},_=(N,U,q=.8,J=Kt(N,U),I=0)=>{u.add("wood",mt(q,q,q,{tile:q}).rotateY(I).translate(N,J,U)),Ge(N,U,q/2,q/2,I)};for(let[N,U]of[[-4.6,27.4],[-4.6,28.3],[4.6,17.6],[-4.6,-18.4],[12.4,-.2],[4.6,-26.6],[-13.8,1.2],[33.5,-8.6],[-15.2,2.6],[27.6,-.1]])b(N,U);for(let[N,U,q]of[[4.5,18.4,.7],[-4.6,-19.6,.7],[6,-23.6,.9],[12.4,1.5,.7],[-15.8,4.2,.8]])_(N,U,q,void 0,r(0,1));let E=(N,U,q,J,I,rt=2.2,it=.7)=>{let gt=new Ne({map:M0(N),roughness:.8,side:ze}),K=new Fe(rt,it),Mt=new Et(K,gt);return Mt.position.set(U,q,J),Mt.rotation.y=I,a.add(Mt),Mt};E("AU CORBEAU BLEU",20,d+3,-.45,Math.PI,3.4,.9),E("FORGE",-19.5,d+2.75,.3,Math.PI,1.8,.6),E("APOTHICAIRE",-4.85,d+2.95,-34,p,2.3,.6);let S=(N,U,q)=>{let J=Kt(N,U);u.add("beam",mt(.16,2.8,.16).translate(N,J,U)),q.forEach(([I,rt],it)=>E(I+" \u203A",N+Math.sin(rt)*.85,J+2.3-it*.45,U+Math.cos(rt)*.85,rt-Math.PI/2,1.7,.36)),xe(N,U,.25)};S(-4.2,47,[["Bois-Lumi\xE8re",0],["Brumeval",Math.PI]]),S(54,.5,[["Pointe-aux-Lunes",Math.PI/2],["Brumeval",-Math.PI/2]]),S(4.2,-78,[["Citadelle",Math.PI]]),S(-12,-71,[["Hameau-de-Pierre",-2.21]]),S(-55,-8.6,[["Landes de l\u2019Ouest",-Math.PI/2]]);{for(let[rt,it]of[[-4.6,-2.6],[4.6,-2.6]])u.add("beam",mt(.3,3.2,.3).translate(-22+rt,d,3.2+it)),xe(-22+rt,3.2+it,.3);u.add("roof",mt(10,.2,5,{tile:2.2}).rotateX(-.3).translate(-22,d+3.4,3.2-.4)),u.add("stone",mt(2.4,1.4,1.8,{tile:1.2}).translate(-25,d,3.2+.6)),u.add("stone",mt(1.4,4.2,1.4,{tile:1.2}).translate(-25,d+1.4,3.2+.9)),u.add("fire",mt(1.3,.55,.12).translate(-25,d+.55,3.2-.33)),u.add("ember",mt(1.8,.1,1.2).translate(-25,d+1.4,3.2+.5)),Ge(-25,3.2+.7,1.3,1);let q=Ve(-25,d+1.2,3.2-1,16742954,9,12,.5,2);we.fires.push({x:-25,y:d+1.5,z:3.2+.4,kind:"forge",light:q}),Ys(-25,d,3.2-1.5,7,16738848,.7);let J=-22+.5,I=3.2-1.2;u.add("wood",ne(.35,.4,.6,8).translate(J,d,I)),u.add("iron",mt(.9,.3,.38).translate(J,d+.6,I)),u.add("iron",Yn(.19,.5,6).rotateZ(-p).translate(J+.45,d+.75,I)),xe(J,I,.5),o.anvil=ve(J,d+.95,I),u.add("wood",ne(.5,.45,.6,10).translate(-19,d,3.2-1)),u.add("water",new en(.45,10).rotateX(-p).translate(-19,d+.55,3.2-1)),xe(-19,3.2-1,.55),u.add("wood",mt(2,.9,.8,{tile:1}).translate(-22+2.5,d,3.2+1.2)),Ge(-22+2.5,3.2+1.2,1,.4)}{let I=(gt,K,Mt,ot)=>{let ft=Math.hypot(Mt-gt,ot-K),D=Math.ceil(ft/2),A=Math.atan2(Mt-gt,ot-K);for(let W=0;W<=D;W++){let nt=W/D;u.add("beam",mt(.14,1.1,.14).translate(te(gt,Mt,nt),d,te(K,ot,nt)))}for(let W of[.45,.9])u.add("wood",mt(.07,.1,ft,{tile:2}).rotateY(A).translate((gt+Mt)/2,d+W,(K+ot)/2));Ge((gt+Mt)/2,(K+ot)/2,.1,ft/2,A,{low:!0})};I(-31,18,-25,18),I(-21,18,-15,18),I(-15,18,-15,26),I(-15,30,-15,40),I(-31,40,-15,40);let rt=-20,it=35.5;u.add("wood",mt(2.4,1.4,1.8,{tile:1.2}).translate(rt,d+.4,it)),u.add("roof",mt(2.8,.1,1.3).rotateX(.5).translate(rt,d+2.05,it+.5)),u.add("roof",mt(2.8,.1,1.3).rotateX(-.5).translate(rt,d+2.05,it-.5));for(let gt of[-1,1])for(let K of[-1,1])u.add("beam",mt(.12,.45,.12).translate(rt+gt,d,it+K*.8));u.add("wood",mt(.5,.05,1.4).rotateX(.5).translate(rt,d+.25,it-1.4)),Ge(rt,it,1.25,.95);for(let[gt,K]of[[-27,37],[-28.5,34.5],[-17,21]])u.add("hay",ne(.75,.75,1,12).rotateZ(p).translate(gt,d+.75,K)),xe(gt,K,.8);u.add("wood",mt(2,.4,.6).translate(-24,d,22)),o.yard=ve(-23,d,29)}a.add(u.build(t,{castShadow:n>1,name:"village"}));let y=new ui;{let N=Fo,U=N.y,q=N.z0-N.z1,J=(N.z0+N.z1)/2;y.add("castle",mt(N.w,1.4,q,{tile:2.4,baseY:U-1.4}).translate(0,0,J));let I=new Fe(N.w-1.2,q,2,12);I.rotateX(-p),I.translate(0,U+.03,J);let rt=I.attributes.uv,it=I.attributes.position;for(let W=0;W<rt.count;W++)rt.setXY(W,it.getX(W)/2.6,it.getZ(W)/2.6);y.add("cobbleBlue",I);let gt=new Xn;gt.moveTo(-151,-30),gt.lineTo(-119,-30),gt.lineTo(-119,U-1.4),gt.lineTo(-151,U-1.4),gt.closePath();for(let[W,nt]of[[-127,5.5],[-143,5.5]]){let j=new Bs;j.moveTo(W-nt,-29),j.lineTo(W-nt,0),j.absarc(W,0,nt,Math.PI,0,!0),j.lineTo(W+nt,-29),j.closePath(),gt.holes.push(j)}let K=new Xi(gt,{depth:N.w-1,bevelEnabled:!1,curveSegments:10});K.rotateY(-p),K.translate((N.w-1)/2,0,0),Zn(K,2.4),y.add("castle",K);for(let W of[-1,1]){let nt=W*(N.w/2-.35);y.add("castle",mt(.7,1.1,q,{tile:2}).translate(nt,U,J)),y.add("stone",mt(.9,.18,q,{tile:2}).translate(nt,U+1.1,J)),Ge(nt,J,.45,q/2,0,{ymax:U+2,ymin:U-1.5});for(let j=N.z0-1.5;j>=N.z1+1;j-=6.2){y.add("castle",mt(1.15,1.9,1.15,{tile:1.2}).translate(nt,U,j)),y.add("stone",mt(1.35,.2,1.35,{tile:1}).translate(nt,U+1.9,j)),y.add("iron",mt(.78,.1,.78).translate(nt,U+2.08,j)),y.add("lanternBlue",mt(.62,.74,.62).translate(nt,U+2.16,j));for(let xt of[-1,1])for(let bt of[-1,1])y.add("iron",mt(.07,.8,.07).translate(nt+xt*.32,U+2.13,j+bt*.32));y.add("iron",mt(.8,.08,.8).translate(nt,U+2.9,j)),y.add("iron",Yn(.6,.5,4).rotateY(Math.PI/4).translate(nt,U+2.96,j)),y.add("iron",Yn(.06,.3,4,{baseY:U+3.42}).translate(nt,0,j)),Ve(nt,U+2.4,j,5211903,4.2,10,.04,1.3),Ys(nt-W*1.6,U,j,6.5,3894271,.65)}}Ho(0,J,N.w/2,q/2,0,U,U,"stone"),o.causewayMid=ve(0,U,-128);let Mt=-158,ot=(W,nt,j,xt,bt,Z=0)=>{y.add("castle",mt(j,bt,xt,{tile:2.4}).rotateY(Z).translate(W,U,nt));let tt=Math.floor(j/1.6);for(let yt=0;yt<tt;yt++){let H=-j/2+(yt+.5)*j/tt,ht=mt(.8,.9,xt+.1,{tile:1}).translate(H,bt,0).rotateY(Z).translate(W,U,nt);yt%2===0&&y.add("castle",ht)}Ge(W,nt,j/2,xt/2,Z)};ot(-15,Mt,24,3,11),ot(15,Mt,24,3,11),y.add("castle",mt(6,4,3,{tile:2.4}).translate(0,U+7,Mt));let ft=new Et(new Fe(6,7).translate(0,3.5,0),t.dark);ft.position.set(0,U,Mt+1.2),a.add(ft);let D=new Et(new Fe(5.8,6.8).translate(0,3.4,0),t.grid);D.position.set(0,U,Mt+1.45),a.add(D),l.gate={dark:ft,port:D,col:Ge(0,Mt,3,1.5),y0:U},ot(-27,-187,58,3,10,p),ot(27,-187,58,3,10,p),ot(0,-216,54,3,10);let A=(W,nt,j,xt,bt,Z={})=>Sr(y,{x:W,y:U,z:nt,r:j,h:xt,roofH:bt,roofR:j+1.1,mat:"castle",roofMat:"slate",grid:j>3?6:4,seed:Math.floor(r(1,1e5)),lit:.9,...Z});A(-6.5,Mt+.5,3.6,17,7.5),A(6.5,Mt+.5,3.6,17,7.5),A(-27,-160,4.6,19,9),A(27,-160,4.6,19,9),A(-27,-215,4.2,18,8.5),A(27,-215,4.2,18,8.5),A(-15,-193,3.6,31,10.5),A(15,-193,3.6,31,10.5),A(-10,-208,3.1,37,11),A(10,-208,3.1,37,11),A(-20,-176,2.6,24,8),A(20,-176,2.6,24,8),y.add("castle",mt(26,17,18,{tile:2.4}).translate(0,U,-180));{let j=mt(27,.3,Math.hypot(10,8)+.3,{tile:2});j.translate(0,-.15,0);let xt=j.clone();Bo(xt,0,0,0,0,-Math.atan(8/10)),xt.translate(0,U+17+8/2,-180-10/2),y.add("slate",xt);let bt=j.clone();Bo(bt,0,0,0,0,Math.atan(8/10)),bt.translate(0,U+17+8/2,-180+10/2),y.add("slate",bt);let Z=new Xn([new ct(-9,0),new ct(9,0),new ct(0,8*.9)]),tt=new Xi(Z,{depth:26,bevelEnabled:!1});tt.rotateY(p),tt.translate(-13,U+17,-180),Zn(tt,2.4),y.add("castle",tt)}for(let W=0;W<3;W++)for(let nt=0;nt<9;nt++){let j=new Fe(1.1,2.2);j.translate(-10.4+nt*2.6,U+3+W*4.8+1.1,-170.95),y.add(i()<.85?"windowArch":"windowDark",j)}Ge(0,-180,13,9),y.add("castle",mt(12,26,12,{tile:2.4}).translate(0,U,-199)),Sr(y,{x:0,y:U+26,z:-199,r:5,h:18,roofH:20,roofR:6.4,mat:"castle",roofMat:"slate",grid:7,seed:99,lit:.95});for(let W of[-1,1])for(let nt of[-1,1])Sr(y,{x:W*6,y:U+14,z:-199+nt*6,r:1.4,h:16,roofH:5,roofR:1.9,mat:"castle",roofMat:"slate",windows:2,seed:50+W+nt*3});for(let W=0;W<4;W++)for(let nt of[-192.95])for(let j=0;j<3;j++){if(W===0&&j===1)continue;let xt=new Fe(1,2);xt.translate(-3.4+j*3.4,U+4+W*5.5+1,nt),y.add("windowArch",xt)}Ge(0,-199,6,6);for(let W of[-1,1]){let nt=new Fe(1.6,3.2);nt.translate(W*6.5,U+12,Mt+4.2),y.add("banner",nt)}ph(y,null,-3.6,U+4.2,Mt+1.5,"warm"),ph(y,null,3.6,U+4.2,Mt+1.5,"warm"),o.gate=ve(0,U,Mt+4.5),o.sentinel=ve(3.2,U,Mt+4),h(0,-188,74)}a.add(y.build(t,{castShadow:n>1,name:"castle"}));let M=new ui;{let N=Es,U=N.y,q=new Xn;q.moveTo(N.z0,-10),q.lineTo(N.z1,-10),q.lineTo(N.z1,U),q.lineTo(N.z0,U),q.closePath();let J=(ft,D,A,W)=>{let nt=new Bs;nt.moveTo(ft-D,-9.8),nt.lineTo(ft-D,A),nt.absellipse(ft,A,D,W,Math.PI,0,!0),nt.lineTo(ft+D,-9.8),nt.closePath(),q.holes.push(nt)},I=fe(N.x);J(I,10.5,-4.2,8.2),J(I-16.5,4,-.5,4.5),J(I+17,3.6,0,4);let rt=new Xi(q,{depth:N.w,bevelEnabled:!1,curveSegments:16});rt.rotateY(-p),rt.translate(N.x+N.w/2,0,0),Zn(rt,2.2),M.add("bridge",rt);let it=new Fe(N.w-1,N.z1-N.z0,2,10);it.rotateX(-p),it.translate(N.x,U+.03,(N.z0+N.z1)/2);let gt=it.attributes.uv,K=it.attributes.position;for(let ft=0;ft<gt.count;ft++)gt.setXY(ft,K.getX(ft)/3,K.getZ(ft)/3);M.add("cobble",it);let Mt=(N.z0+N.z1)/2,ot=N.z1-N.z0;for(let ft of[-1,1]){let D=N.x+ft*(N.w/2-.25);M.add("bridge",mt(.5,1,ot,{tile:2}).translate(D,U,Mt)),M.add("stone",mt(.66,.14,ot,{tile:2}).translate(D,U+1,Mt)),Ge(D,Mt,.35,ot/2,0,{ymax:U+2,ymin:U-1.5});for(let A of[N.z0+.5,N.z1-.5])M.add("bridge",mt(.9,1.7,.9,{tile:1}).translate(D,U,A)),Rs(M,D,U+1.7,A,{arm:!1,h:.6})}Ho(N.x,Mt,N.w/2,ot/2,0,U,U,"stone"),Ge(N.x,I-11.5,N.w/2,1.2,0,{ymax:U-1}),Ge(N.x,I+11.5,N.w/2,1.6,0,{ymax:U-1}),o.bridgeMid=ve(N.x,U,I),o.scale=ve(12,0,fe(12)-7),o.scale.y=Kt(o.scale.x,o.scale.z)}{let U=fe(21)-7.3;o.tobias=ve(21,Kt(21,U),U);let q=24.5,J=fe(24.5)-7.6,I=Kt(q,J);for(let it=0;it<6;it++){let gt=it/6*Math.PI*2;M.add("rockBare",new to(.22,0).translate(q+Math.cos(gt)*.55,I+.1,J+Math.sin(gt)*.55))}for(let it=0;it<3;it++)M.add("beam",ne(.07,.07,1,5).rotateZ(p).rotateY(it*1.05).translate(q,I+.15,J));let rt=Ve(q,I+.6,J,16747066,7,10,.5,2);we.fires.push({x:q,y:I+.2,z:J,kind:"camp",light:rt}),xe(q,J,.7),M.add("wood",ne(.3,.3,.45,8).translate(21-.5,o.tobias.y,U-.4))}{let N=Jt.e0-1.5,U=fe(N),q=yn(N),J=new on(7,2.4,8,14,Math.PI);J.rotateY(p),J.translate(N,q,U),M.add("rock",J);let I=new en(6.2,16,0,Math.PI);I.rotateY(-p),I.translate(N+1.5,q,U),M.add("dark",I),o.cave=ve(N,q,U)}a.add(M.build(t,{castShadow:n>1,name:"bridge"}));let R=new ui;{let{x:N,z:U}=Hn,q=Kt(N,U),J=Math.atan2(166-N,-31-U);Sr(R,{x:N,y:q,z:U,r:3.7,h:20,taper:.22,mat:"lhStone",windows:4,door:J,seed:5,lit:.7,winA:J+1});let I=2.9;R.add("stone",ne(I+.9,I+.5,.5,16).translate(N,q+19.5,U));for(let rt=0;rt<24;rt++){let it=rt/24*Math.PI*2;R.add("iron",mt(.06,.9,.06).translate(N+Math.cos(it)*(I+.75),q+20,U+Math.sin(it)*(I+.75)))}R.add("iron",new on(I+.75,.05,4,32).rotateX(p).translate(N,q+20.9,U));for(let rt=0;rt<8;rt++){let it=rt/8*Math.PI*2;R.add("lhStone",mt(.34,3.3,.34,{tile:1}).translate(N+Math.cos(it)*2.2,q+20,U+Math.sin(it)*2.2))}R.add("lhStone",ne(2.5,2.5,.3,8).translate(N,q+23.3,U)),R.add("slate",Yn(3.3,4.6,8,{baseY:q+23.5}).translate(N,0,U)),R.add("iron",Yn(.12,1.8,6,{baseY:q+27.9}).translate(N,0,U)),R.add("gold",new Se(.2,8,6).translate(N,q+29.9,U)),o.lhTop=ve(N,q+21.8,U),o.lhDoor=ve(N+Math.sin(J)*4.6,q,U+Math.cos(J)*4.6),fh(R,{x:158,y:Kt(158,-50),z:-50,ry:.9,w:7,d:6,floors:1,style:"stone",stoneKey:"lhStone",seed:77,lanternP:1}),h(N,U,14),h(158,-50,8),o.ysolde=ve(165.5,Kt(165.5,-34),-34)}a.add(R.build(t,{castShadow:n>1,name:"lighthouse"}));let w=new ui;{let{x:N,z:U}=Ii,q=Kt(N,U);h(N,U,16);let J=41,I=178,rt=Kt(J,I),it=Xe(55),gt=[];for(let Z=0;Z<8;Z++){let tt=Z*.7;gt.push(ve(J+Math.sin(tt)*1.2*(Z/7),rt-1+Z*2.3,I+Math.cos(tt)*1.2*(Z/7)))}w.add("bark",_i(gt,2.6,.9,12,24));for(let Z=0;Z<7;Z++){let tt=Z/7*Math.PI*2+it()*.4,yt=4+it()*3;w.add("bark",_i([ve(J,rt+2.5,I),ve(J+Math.cos(tt)*2.2,rt+1,I+Math.sin(tt)*2.2),ve(J+Math.cos(tt)*yt,rt-.4,I+Math.sin(tt)*yt),ve(J+Math.cos(tt+.3)*(yt+2),rt-1.2,I+Math.sin(tt+.3)*(yt+2))],1,.15,7,10))}let K=[];for(let Z=0;Z<6;Z++){let tt=Z/6*Math.PI*2+it(),yt=gt[4+Z%3],H=ve(yt.x+Math.cos(tt)*(5+it()*3),yt.y+3+it()*3,yt.z+Math.sin(tt)*(5+it()*3));w.add("bark",_i([yt.clone(),yt.clone().lerp(H,.5).add(ve(0,1.5,0)),H],.7,.2,7,8));let ht=new je(3+it()*2,1);ht.translate(H.x,H.y+1,H.z),K.push(ht)}let Mt=new je(5,1);Mt.translate(J,rt+18,I),K.push(Mt),w.add("leavesDark",_n(K)),xe(J,I,2.8);let{x:ot,z:ft}=Qc,D=Kt(ot,ft),A=[[0,.15],[.5,.12],[.88,.3],[1.06,.6],[1.1,.85],[1,1.1],[.92,1.22],[1,1.27],[1,1.33],[.9,1.33]].map(([Z,tt])=>new ct(Z,tt)),W=new qi(A,20),nt=new me().makeTranslation(ot,D,ft).multiply(new me().makeScale(.78,.78,.78)).multiply(new me().makeTranslation(-ot,-D,-ft));w.add("iron",W.translate(ot,D+.12,ft),nt);for(let Z=0;Z<3;Z++){let tt=Z/3*Math.PI*2;w.add("iron",Yn(.12,.5,5).rotateX(Math.PI).translate(ot+Math.cos(tt)*.6,D+.5,ft+Math.sin(tt)*.6),nt)}for(let Z of[-1,1])w.add("iron",new on(.22,.04,6,12).rotateY(p).translate(ot+Z*1.05,D+1.25,ft),nt);for(let Z=0;Z<5;Z++){let tt=Z/5*Math.PI*2;w.add("beam",ne(.08,.08,.9,5).rotateZ(p).rotateY(tt).translate(ot,D+.12,ft),nt)}w.add("ember",new en(.6,10).rotateX(-p).translate(ot,D+.08,ft),nt),w.add("brew",new en(.93,20).rotateX(-p).translate(ot,D+1.2,ft),nt),xe(ot,ft,1),o.cauldron=ve(ot,D+.95,ft),o.zephyrin=ve(ot+.4,D,ft+1.85);let j=Ve(ot,D+1.8,ft,9431236,3.2,10,.25,3);we.fires.push({x:ot,y:D+1.05,z:ft,kind:"cauldron",light:j}),Ys(ot,D,ft,7,2949002,.3);for(let Z=0;Z<6;Z++){let tt=1.2+i()*1.6;w.add("stone",mt(1.9,tt,.9,{tile:1.6}).translate(ot-9+Z*1.95,Kt(ot-9+Z*1.95,ft+7)-.2,ft+7+Math.sin(Z)*.4))}Ge(ot-4,ft+7,6,.6),Rs(w,ot-5,Kt(ot-5,ft+5.6),ft+5.6,{h:2.6});let xt=(Z,tt,yt,H=1)=>{let ht=Kt(Z,tt),lt=[[0,0],[.16,.02],[.2,.15],[.19,.3],[.08,.42],[.06,.6],[.07,.62],[0,.62]].map(([Ct,qt])=>new ct(Ct*H,qt*H)),Lt=new qi(lt,10).translate(Z,ht,tt),At=new qi([[0,.02],[.15,.04],[.18,.15],[.17,.26],[0,.26]].map(([Ct,qt])=>new ct(Ct*H,qt*H)),10).translate(Z,ht,tt);w.add("glass",Lt),w.add("potion_"+yt,At),w.add("wood",ne(.05*H,.06*H,.1*H,6).translate(Z,ht+.6*H,tt))},bt=[[ot-2.6,ft+1.8,"green",1.6],[ot-3.1,ft+1.2,"purple",1.2],[ot-2.2,ft+2.5,"blue",1],[ot+2.8,ft+2.4,"pink",1.4],[ot+3.3,ft+1.9,"green",1],[ot-3.5,ft-.5,"blue",1.3]];for(let Z of bt)xt(...Z);w.add("bark",ne(.7,.85,.8,10).translate(ot+3.4,Kt(ot+3.4,ft+3.4),ft+3.4)),xt(ot+3.3,ft+3.3,"purple",1.1),xe(ot+3.4,ft+3.4,.9),o.runeCircle=ve(ot,D+.06,ft)}t.brew=new Ne({color:1582108,roughness:.15,metalness:.2,emissive:1722930,emissiveIntensity:.35,envMapIntensity:1.4}),t.glass=new Ne({color:10467583,transparent:!0,opacity:.35,roughness:.05,metalness:.1,envMapIntensity:2.5,depthWrite:!1});for(let[N,U]of Object.entries({green:3997578,purple:10771711,blue:3968255,pink:16735428}))t["potion_"+N]=new Ne({color:0,emissive:U,emissiveIntensity:3});a.add(w.build(t,{name:"grove"}));let T=new ui;{let{x:N,z:U}=vn,q=Kt(N,U);h(N,U,18);let J=(K,Mt,ot,ft,D)=>{let A=Math.hypot(ot-K,ft-Mt),W=Math.ceil(A/1.6),nt=Math.atan2(ot-K,ft-Mt);for(let j=0;j<W;j++){let xt=(j+.5)/W,bt=te(K,ot,xt),Z=te(Mt,ft,xt),tt=Math.max(.4,D*(.35+.65*Math.abs(Math.sin(j*1.7+K)))*(i()<.2?.3:1));T.add("hamlet",mt(A/W+.05,tt,1,{tile:2}).rotateY(nt+p).translate(bt,Kt(bt,Z)-.3,Z))}Ge((K+ot)/2,(Mt+ft)/2,A/2,.55,nt+p)};J(N-12,U-9,N+6,U-9,4.5),J(N+10,U-9,N+12,U+8,3.5),J(N-12,U+10,N-3,U+10,5),J(N-13,U-6,N-13,U+8,4);for(let K=0;K<6;K++){let Mt=K/6*Math.PI*2,ot=N+Math.cos(Mt)*6.5,ft=U+2+Math.sin(Mt)*5,D=K%3===0?1.2:3.5+i()*2.5;T.add("hamlet",ne(.55,.62,D,10,{tile:1.5}).translate(ot,Kt(ot,ft)-.2,ft)),T.add("hamlet",mt(1.5,.4,1.5,{tile:1}).translate(ot,Kt(ot,ft)-.2,ft)),xe(ot,ft,.7)}T.add("hamlet",ne(.55,.55,5,10,{tile:1.5}).rotateZ(p).rotateY(.6).translate(N+2,q+.4,U-4));let I=N-10,rt=U+8,it=Kt(I,rt);T.add("hamlet",mt(3.4,.5,2.4,{tile:1.2}).translate(I,it-.1,rt)),T.add("hamlet",mt(2.4,1,1.6,{tile:1.2}).translate(I,it+.4,rt));let gt=new qi([[0,0],[.5,.05],[.8,.35],[.85,.45],[.75,.45]].map(([K,Mt])=>new ct(K,Mt)),14);T.add("iron",gt.translate(I,it+1.4,rt)),Ge(I,rt,1.7,1.2),o.altar=ve(I,it+1.9,rt);for(let[K,Mt]of[[N+4,U+6],[N-4,U-5],[N+6,U-4]]){let ot=Kt(K,Mt);T.add("iron",ne(.4,.15,1.1,8).translate(K,ot,Mt));let ft=Ve(K,ot+1.6,Mt,11554047,6,11,.5,1.5);we.fires.push({x:K,y:ot+1.15,z:Mt,kind:"purple",light:ft}),xe(K,Mt,.4)}for(let K=0;K<8;K++){let Mt=N+r(-9,9),ot=U+r(-7,7);T.add("bone",ne(.05,.05,.6,4).rotateZ(p).rotateY(r(0,3)).translate(Mt,Kt(Mt,ot)+.05,ot))}o.ruins=ve(N,q,U)}a.add(T.build(t,{castShadow:n>1,name:"ruins"}));let C=new ui;{let U=(it,gt,K,Mt,ot,ft,D={})=>fh(C,{x:it,y:Kt(it,gt),z:gt,ry:K,w:Mt,d:ot,floors:ft,style:"stone",stoneKey:"hamlet",seed:Math.floor(r(1,1e6)),lit:.9,...D});U(-53,-98,-.67,8,7,2),U(-63,-107,-.67,8,7,1,{lanternP:1}),U(-75,-116,-.4,7,6,2),U(-65,-83.5,2.47,8,7,2,{lanternP:1}),U(-92,-104,1.7,7,6,1),U(-58,-78,2.6,7,6,1),Sr(C,{x:-80,y:Kt(-80,-91),z:-91,r:3.6,h:15,roofH:6.5,roofR:4.4,mat:"hamlet",roofMat:"roof",windows:4,seed:3,lit:1,door:.7}),Rs(C,-68,Kt(-68,-94),-94,{ry:-.6}),Rs(C,-80,Kt(-80,-112),-112,{ry:2.4});let q=-66,J=-103,I=Kt(q,J);C.add("iron",ne(.5,.2,1.2,8).translate(q,I,J));let rt=Ve(q,I+1.8,J,16747066,7,12,.5,2);we.fires.push({x:q,y:I+1.25,z:J,kind:"camp",light:rt}),xe(q,J,.5),o.aldric=ve(-68.5,Kt(-68.5,-100.5),-100.5),h(-72,-100,22),h(Cn.x,Cn.z,24),h(ni.x,ni.z,16);for(let it=0;it<9;it++){let gt=-40+it%3*2.6+r(-.4,.4),K=-96+Math.floor(it/3)*2.8,Mt=Kt(gt,K),ot=new Xn;ot.moveTo(-.4,0),ot.lineTo(-.4,.8),ot.absarc(0,.8,.4,Math.PI,0,!0),ot.lineTo(.4,0),ot.closePath();let ft=new Xi(ot,{depth:.18,bevelEnabled:!1});Zn(ft,1),C.add("hamlet",ft.rotateZ(r(-.15,.15)).rotateY(r(-.2,.2)+.2).translate(gt,Mt-.1,K)),xe(gt,K,.45)}o.cemetery=ve(-37,Kt(-37,-93),-93)}a.add(C.build(t,{castShadow:n>1,name:"hamlet"}));let F=new ui;{let{x:N,z:U}=Di;for(let q=0;q<9;q++){let J=q/9*Math.PI*2,I=N+Math.cos(J)*8,rt=U+Math.sin(J)*8,it=Kt(I,rt),gt=3.2+i()*1.8;F.add("rockBare",mt(1.3,gt,.8,{tile:1.5}).rotateX(r(-.08,.08)).rotateY(-J+p).translate(I,it-.4,rt)),F.add("rune",mt(.12,1.2,.1).translate(0,1,.42).rotateY(-J+p+Math.PI).translate(I,it,rt)),xe(I,rt,.8)}F.add("rockBare",ne(1.6,1.8,.5,12).translate(N,Kt(N,U)-.1,U)),o.circle=ve(N,Kt(N,U)+.4,U),Ve(N,Kt(N,U)+2,U,5814527,5,12,.3,1),h(N,U,12)}a.add(F.build(t,{name:"circle"}));let L=(N,U,q=24)=>N>Jt.w0-10&&N<Jt.e0+10&&Math.abs(U-fe(N))<q,z=(N,U,q=1)=>yr.some(J=>J.type==="disc"?Math.hypot(N-J.x,U-J.z)<J.r+q:Math.abs(N-J.x)<J.hx+q&&Math.abs(U-J.z)<J.hz+q),B=(N,U,q=1)=>we.surfaces.some(J=>{let I=N-J.x,rt=U-J.z,it=I*J.c-rt*J.s,gt=I*J.s+rt*J.c;return Math.abs(it)<=J.hx+q&&Math.abs(gt)<=J.hz+q}),k=(N,U,q=3.5)=>{if(Math.abs(N)>252||Math.abs(U)>252||Kt(N,U)<1.2||xi(N,U)>.75||N>hn(U)-24||L(N,U)||B(N,U,2)||Math.hypot(N-Le.x,U-Le.z)<Le.rChasm+4||Math.abs(N)<8&&U<-95&&U>-160)return!1;for(let it of c)if(Math.hypot(N-it.x,U-it.z)<it.r)return!1;let rt=gi(N,U);if(rt&&rt.d<q)return!1;for(let it of qs(N,U))if(it.t!=="canopy"&&(it.t==="b"?Math.hypot(N-it.x,U-it.z)<Math.hypot(it.hx,it.hz)+2:Math.hypot(N-it.x,U-it.z)<it.r+1.5))return!1;return!0},V={pine:[],oak0:[],oak1:[],dead:[]},G=(N,U,q)=>{let J=0,I=0;for(;J<N&&I<N*30;){I++;let rt=U();if(!rt||!k(rt[0],rt[1]))continue;let[it,gt]=rt,K=q==="pine"?r(.8,1.5):r(.85,1.35),Mt=Kt(it,gt)-.3;V[q==="oak"?i()<.5?"oak0":"oak1":q].push(un(it,Mt,gt,r(0,6.28),K)),l.trees.push({x:it,z:gt,s:K,kind:q}),xe(it,gt,q==="pine"?.45*K:.75*K),q==="pine"?uh(it,gt,2.7*K,Mt+1*K,Mt+8.6*K,!0):q==="oak"&&uh(it,gt,3.9*K,Mt+4*K,Mt+11*K),J++}},Y=n;G(Math.round(360*(.6+Y*.2)),()=>[r(-250,250),r(98,250)],"oak"),G(Math.round(260*(.6+Y*.2)),()=>[r(-250,250),r(98,250)],"pine"),G(Math.round(330*(.6+Y*.2)),()=>{let N=r(0,6.28),U=r(62,250);return[Math.cos(N)*U,-15+Math.sin(N)*U*.9]},"pine"),G(60,()=>[r(-230,-60),r(-160,60)],"pine"),G(28,()=>{let N=r(0,6.28),U=r(4,30);return[vn.x+Math.cos(N)*U,vn.z+Math.sin(N)*U]},"dead"),G(16,()=>{let N=r(0,6.28),U=r(20,50);return[-80+Math.cos(N)*U,-115+Math.sin(N)*U]},"dead"),G(14,()=>[r(-150,-60),r(-60,40)],"dead");for(let N=0,U=0;N<400&&U<9;N++){let q=r(0,6.28),J=r(9,27),I=Hn.x+Math.cos(q)*J,rt=Hn.z+Math.sin(q)*J;if(I>hn(rt)-9||Kt(I,rt)<1.6||xi(I,rt)>.85||B(I,rt,2)||rt>Hn.z+3&&I>Hn.x-12)continue;let it=gi(I,rt);if(it&&it.d<6.5||Math.hypot(I-158,rt+50)<8||Math.hypot(I-165.5,rt+34)<3||qs(I,rt).some(Mt=>Mt.t!=="canopy"&&(Mt.t==="b"?Math.hypot(I-Mt.x,rt-Mt.z)<Math.hypot(Mt.hx,Mt.hz)+1.5:Math.hypot(I-Mt.x,rt-Mt.z)<Mt.r+1.4)))continue;let gt=r(1.1,1.65),K=Kt(I,rt)-.3;V.pine.push(un(I,K,rt,r(0,6.28),gt)),l.trees.push({x:I,z:rt,s:gt,kind:"pine"}),xe(I,rt,.45*gt),uh(I,rt,2.7*gt,K+1*gt,K+8.6*gt,!0),U++}let $=U0(1),_t=bd(2),Pt=bd(7),st=F0(3),vt=n>1;a.add(We($.trunk,t.bark,V.pine,{shadow:vt})),a.add(We($.fol,t.pine,V.pine,{shadow:vt,colors:V.pine.map(()=>new pt().setHSL(.36+i()*.12,.3,.38+i()*.25))})),a.add(We(_t.trunk,t.bark,V.oak0,{shadow:vt})),a.add(We(_t.fol,t.leaves,V.oak0,{shadow:vt,colors:V.oak0.map(()=>new pt().setHSL(.47+i()*.1,.4,.4+i()*.25))})),a.add(We(Pt.trunk,t.bark,V.oak1,{shadow:vt})),a.add(We(Pt.fol,t.leaves,V.oak1,{shadow:vt,colors:V.oak1.map(()=>new pt().setHSL(.5+i()*.1,.4,.4+i()*.25))})),a.add(We(st,t.bark,V.dead,{shadow:vt}));let zt=[[],[],[]],kt=(N,U,q,J=.3)=>{B(N,U,q*.6)||(zt[Math.floor(i()*3)].push(un(N,Kt(N,U)-q*J,U,r(0,6.28),q,r(-.3,.3),r(-.3,.3))),q>1.3&&xe(N,U,q*.75))};for(let N=Jt.w0;N<Jt.e0;N+=3.2)for(let U of[-1,1]){if(Math.abs(N-Es.x)<6||U<0&&N>8&&N<64&&i()<.6)continue;let q=fe(N),J=r(9.5,19),I=q+U*J;if(kt(N+r(-1,1),I,r(1.2,3.6)*(J>15?1.3:1),.35),i()<.5){let rt=r(6.5,9);kt(N+r(-1.5,1.5),q+U*rt,r(.5,1.2),.4)}for(let rt=0;rt<3;rt++){let it=r(8,22),gt=N+r(-1.6,1.6),K=q+U*it;l.flowers.push(gt,Kt(gt,K)+.15,K,.35,.6,1)}}for(let N=0;N<260;N++){let U=r(-250,250),q=r(-250,250),J=xi(U,q);J<.5&&i()<.7||!k(U,q,2.5)&&J<.75||Kt(U,q)<.5||L(U,q,22)||kt(U,q,r(1,4),.4)}for(let N=0;N<70;N++){let U=r(0,6.28),q=r(8,38),J=166+Math.cos(U)*q,I=-38+Math.sin(U)*q,rt=gi(J,I);rt&&rt.d<1.5||Math.hypot(J-Hn.x,I-Hn.z)<7||Kt(J,I)<-.5||kt(J,I,r(1.2,3.8),.45)}for(let N=0;N<26;N++){let U=r(-4,48),q=hn(U)-r(6,16);Math.hypot(q-184,U-28)<3||kt(q,U,r(.8,2.4),.5)}for(let N=0;N<18;N++){let U=r(0,6.28),q=r(10,22);kt(ni.x+Math.cos(U)*q,ni.z+Math.sin(U)*q,r(1,3),.4)}let St=[es(1,2),es(2,2),es(3,1)];zt.forEach((N,U)=>N.length&&a.add(We(St[U],t.rock,N,{shadow:vt})));let Ht=mh(),Re={purple:[],blue:[],pink:[],green:[]},Zt=[],re=(N,U,q,J)=>{let I=un(N,Kt(N,U)-.05,U,r(0,6.28),q,r(-.2,.2),r(-.2,.2));Re[J].push(I),Zt.push(I)},ce=["purple","blue","pink","green"];for(let N of V.oak0.concat(V.oak1,V.pine.filter(()=>i()<.25))){let U=new O().setFromMatrixPosition(N);if(U.z<95&&i()<.75||i()<.3)continue;let q=1+Math.floor(i()*3),J=ce[Math.floor(i()*4)];for(let I=0;I<q;I++){let rt=r(0,6.28),it=r(1,2.4);re(U.x+Math.cos(rt)*it,U.z+Math.sin(rt)*it,r(.6,1.6),J)}}{let{x:N,z:U}=Qc,q=[[-6.2,2,3.6,"purple"],[-7,-.6,2.6,"blue"],[-4.6,5,2.2,"pink"],[-8.2,3.6,3,"green"],[6.6,1.4,2.8,"blue"],[7.4,4,3.4,"purple"],[5.4,-4.6,2,"pink"],[-4.2,-5.6,2.4,"green"],[-9.5,-2.5,4.2,"purple"],[9.6,-1.8,3.8,"pink"],[2,7.4,2.6,"blue"],[-1.6,6.8,1.8,"green"],[8.4,6.2,2.2,"green"],[-10,5,2.8,"blue"]];for(let[J,I,rt,it]of q)re(N+J,U+I,rt,it);for(let J=0;J<34;J++){let I=r(0,6.28),rt=r(4.5,15);re(N+Math.cos(I)*rt,U+Math.sin(I)*rt,r(.5,1.4),ce[J%4])}}for(let N=0;N<30;N++){let U=r(0,6.28),q=r(3,16);re(vn.x+Math.cos(U)*q,vn.z+Math.sin(U)*q,r(.6,1.5),i()<.6?"purple":"green")}a.add(We(Ht.stem,t.mushStem,Zt));for(let N of ce)Re[N].length&&a.add(We(Ht.cap,t["mush_"+N],Re[N]));let dt=[],Tt=[],Rt=[2200,4500,8e3][Y]||4500,Ft=0;for(;dt.length+Tt.length<Rt&&Ft<Rt*12;){Ft++;let N,U,q=i();if(q<.35?(N=r(-90,90),U=r(-110,60)):q<.7?(N=r(-160,160),U=r(95,240)):(N=r(-240,200),U=r(-240,240)),zo(N,U)[0]<.55||xi(N,U)>.6||Kt(N,U)<1||B(N,U,.5)||Math.abs(ga(N,U))>.05||z(N,U,1.5))continue;let I=U>95,rt=un(N,Kt(N,U)-.05,U,r(0,6.28),r(.7,1.5)*(I?1.2:1));I&&i()<.45?Tt.push(rt):dt.push(rt)}Sd(t.grass,.14),Sd(t.fern,.08);let It=z0();a.add(We(It,t.grass,dt,{colors:dt.map(()=>new pt().setHSL(.3+i()*.12,.4,.45+i()*.3))})),a.add(We(It,t.fern,Tt,{colors:Tt.map(()=>new pt().setHSL(.33+i()*.08,.4,.5+i()*.3))})),l.grassMats=[t.grass,t.fern];for(let N=0;N<700;N++){let U=r(-120,160),q=r(95,240);if(zo(U,q)[0]<.5)continue;let J=[[1,.4,.8],[.6,.45,1],[.4,.7,1]][N%3];l.flowers.push(U,Kt(U,q)+.2,q,...J)}for(let N=0;N<260;N++){let U=r(-60,60),q=r(-80,50);Math.abs(ga(U,q))>.02||zo(U,q)[0]<.6||B(U,q,.5)||l.flowers.push(U,Kt(U,q)+.2,q,...[[1,.45,.75],[.7,.5,1]][N%2])}let ie=(N,U,q,J,I,rt=.5,it=4,gt)=>{for(let K=0;K<J;K++){let Mt=r(0,6.28),ot=Math.sqrt(i())*q,ft=N+Math.cos(Mt)*ot,D=U+Math.sin(Mt)*ot;l.fireflies.push(ft,(gt??Kt(ft,D))+r(rt,it),D,...I)}};ie(30,165,90,420,[.6,1,.5]),ie(30,168,14,120,[.5,1,.8]),ie(-110,172,30,80,[.8,.5,1]),ie(0,-10,60,90,[1,.85,.4]);for(let N=0;N<260;N++){let U=r(Jt.w0,Jt.e0),q=fe(U)+r(-7,7);l.fireflies.push(U,yn(U)+r(.4,5),q,.4,.7,1)}ie(0,-188,45,140,[.6,.8,1],2,30,14),ie(-85,-110,30,60,[.5,.7,1]),ie(170,-38,30,50,[.6,.8,1]);{let N=we.glows,U=new Fe(1,1);U.rotateX(-Math.PI/2);let q=new be({map:e.glow,transparent:!0,blending:Qe,depthWrite:!1,toneMapped:!1,fog:!0}),J=N.map(rt=>{let it=rt.y??Kt(rt.x,rt.z);if(rt.y==null){let gt=we.surfaces.find(K=>Math.abs(rt.x-K.x)<K.hx+.5&&Math.abs(rt.z-K.z)<K.hz+.5&&K.y0>it);gt&&(it=gt.y0)}return un(rt.x,it+.12,rt.z,0,rt.size)}),I=We(U,q,J,{colors:N.map(rt=>rt.color)});I.renderOrder=2,a.add(I)}{let U=[],q=[];for(let rt=0;rt<=160;rt++){let it=rt/160*Math.PI*2,gt=820,K=60+140*Math.pow(Math.abs(Math.sin(it*3.1)*.5+Math.sin(it*7.3+1)*.3+Math.sin(it*17+2)*.2),1.3)+rt%2*25,Mt=Math.cos(it)>.55?.15:1;if(U.push(Math.cos(it)*gt,-60,Math.sin(it)*gt,Math.cos(it)*gt,K*Mt,Math.sin(it)*gt),rt>0){let ot=(rt-1)*2;q.push(ot,ot+2,ot+1,ot+1,ot+2,ot+3)}}let J=new ge;J.setAttribute("position",new Yt(U,3)),J.setIndex(q);let I=new Et(J,new be({color:new pt(.018,.014,.06),fog:!1,side:ze}));I.renderOrder=-5,I.frustumCulled=!1,l.farMountains=I,s.add(I)}return Object.assign(o,{lucien:ve(13.5,d,-11.5),berthe:ve(-24,d,25.5),gaspard:ve(-20.4,d,.9),margot:ve(-19,d,-7.1),start:ve(Ki.x,d,Ki.z),mushBlue:ve(-40,Kt(-40,135),135),mushPink:ve(75,Kt(75,140),140),mushGreen:ve(10,Kt(10,210),210),cat:ve(184,Kt(184,28),28),colossus:ve(ni.x,Kt(ni.x,ni.z),ni.z),arena:ve(Cn.x,Kt(Cn.x,Cn.z),Cn.z)}),o.shards=[[22,15],[-128,10],[176,-47],[2,fe(2)+7.3],[-85,-86],[-60,200],[-101,184],[0,-128],[190,6],[45,184]].map(([N,U],q)=>{let J=Kt(N,U);return q===7&&(J=14),q===1&&(J+=.5),ve(N,J,U)}),{root:a,anchors:o,extras:l}}var va=(s=0,t=0,e=0)=>new O(s,t,e),Td=va(0,1,0),Ed=new In,B0=new In,V_=va(),W_=va(),X_=va();function Zs(s,t,e=X_){return e.set(Xt(s-.8,t)-Xt(s+.8,t),1.6,Xt(s,t-.8)-Xt(s,t+.8)).normalize()}function si(s,t,e,n=0,i=1,r=i,a=i,o=null){return Ed.setFromAxisAngle(Td,n),o&&(B0.setFromUnitVectors(Td,o),Ed.premultiply(B0)),new me().compose(W_.set(s,t,e),Ed,V_.set(i,r,a))}function $s(s,t,e=.5){for(let n of qs(s,t))if(!(n.dead||n.cave||n.t==="canopy"))if(n.t==="c"){if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!1}else{let i=s-n.x,r=t-n.z,a=i*n.c-r*n.s,o=i*n.s+r*n.c;if(Math.abs(a)<n.hx+e&&Math.abs(o)<n.hz+e)return!1}for(let n of we.surfaces){let i=s-n.x,r=t-n.z,a=i*n.c-r*n.s,o=i*n.s+r*n.c;if(Math.abs(a)<=n.hx+e&&Math.abs(o)<=n.hz+e)return!1}return!0}var wd=(s,t,e=24)=>s>Jt.w0-10&&s<Jt.e0+10&&Math.abs(t-fe(s))<e,k0=(s,t)=>Math.hypot(s-Le.x,t-Le.z)<Le.rChasm+6||Math.abs(s)<8&&t<-95&&t>-160,q_=(s,t)=>{let e=gi(s,t);return e&&e.d<.2?Math.max(e.h,Xt(s,t))+(e.seg.road.id==="cross"?.09:.06):null},Y_=(s,t)=>yr.find(e=>e.type==="disc"?Math.hypot(s-e.x,t-e.z)<e.r-.5:Math.abs(s-e.x)<e.hx-.5&&Math.abs(t-e.z)<e.hz-.5);function Z_(s){let t=new Fe(2,2);t.rotateX(-Math.PI/2);let e=new De({vertexShader:`attribute vec2 aHalf; attribute vec2 aM; varying vec2 vP, vHalf, vM; varying float vD;
      void main(){ vP = position.xz * (aHalf + aM.x); vHalf = aHalf; vM = aM;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vP, vHalf, vM; varying float vD;
      void main(){ float d = length(max(abs(vP) - vHalf, 0.0));
        float a = (1.0 - smoothstep(0.0, vM.x, d)); a = a * a * vM.y * (1.0 - smoothstep(70.0, 140.0, vD));
        gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=s.length,i=new lr(t,e,n),r=new Float32Array(n*2),a=new Float32Array(n*2);return s.forEach((o,l)=>{i.setMatrixAt(l,si(o.x,o.y,o.z,o.ry||0,o.hx+o.m,1,o.hz+o.m,o.normal||null)),r[l*2]=o.hx,r[l*2+1]=o.hz,a[l*2]=o.m,a[l*2+1]=o.a}),t.setAttribute("aHalf",new Ri(r,2)),t.setAttribute("aM",new Ri(a,2)),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.renderOrder=1,i}function $_(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=Xe(31);t.strokeStyle="#2a3a20",t.lineWidth=3,t.beginPath(),t.moveTo(32,0);for(let i=0;i<=256;i+=16)t.lineTo(32+Math.sin(i*.05)*6,i);t.stroke();for(let i=0;i<46;i++){let r=e()*250,a=32+Math.sin(r*.05)*6+(e()-.5)*28;t.fillStyle=`hsl(${105+e()*40}, ${35+e()*25}%, ${18+e()*16}%)`,t.beginPath(),t.ellipse(a,r,5+e()*4,3+e()*3,e()*3,0,Math.PI*2),t.fill()}let n=new Kn(s);return n.colorSpace=rn,n}function J_(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,30,64,64,62);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(255,255,255,0.9)"),e.addColorStop(.75,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Kn(s)}function H0(s,t,e,n=1,i={}){let r=new ae;r.name="details",s.add(r);let a=Xe(5150),o=(p,g)=>p+(g-p)*a(),l=n,c=[.55,1,1.35][l]||1,h=4,u=new ui,d=[];for(let p of we.colliders){if(p.t!=="b"||p.low||p.cave||p.dead||p.hx<1.6||p.hz<1.6||p.hx>16||p.hz>16)continue;let g=Xt(p.x,p.z);g<-1||d.push({x:p.x,y:g+.18,z:p.z,ry:Math.atan2(p.s,p.c),hx:p.hx,hz:p.hz,m:1.5,a:.62})}for(let p of i.trees||[]){if(xi(p.x,p.z)>.45||p.kind==="dead"&&a()<.5)continue;let g=(p.kind==="pine"?1.6:2.4)*p.s;d.push({x:p.x,y:Xt(p.x,p.z)+.06,z:p.z,hx:.3,hz:.3,m:g,a:.5,normal:Zs(p.x,p.z).clone()})}{let p=[],g=(v,b,_,E)=>{let S=new en(1,18),y=S.attributes.position,M=a()*10;for(let R=1;R<y.count;R++){let w=Math.atan2(y.getY(R),y.getX(R)),T=.75+.25*Math.sin(w*3+M)+.12*Math.sin(w*7+M*2);y.setXY(R,y.getX(R)*T,y.getY(R)*T)}S.rotateX(-Math.PI/2),S.scale(_,1,_*o(.55,1)),S.rotateY(o(0,6.28)),S.translate(v,E,b),p.push(S)},m=Math.round(46*c),x=0;for(let v=0;v<600&&x<m;v++){let b=a(),_,E;b<.45?(_=o(-4,4),E=o(-50,45)):b<.7?(_=o(-50,50),E=o(-6.8,-1.2)):b<.85?(_=o(6,29),E=o(-23,-9)):(_=o(-3.2,3.2),E=o(-150,-106));let S=Y_(_,E),y=E<-105&&E>-150,M=y?Fo.y+.04:S?(S.y??h)+.15:q_(_,E);M==null||!y&&!$s(_,E,.9)||(g(_,E,o(.55,1.6),M+.03),x++)}if(p.length){let v=new Et(_n(p),t.puddle);v.receiveShadow=!0,v.renderOrder=1,r.add(v)}}{let p=[];for(let g of we.lamps){let m=g.y-g.gy-.2;if(m<1.5)continue;let x=new gn(.16,1.9,m,16,4,!0),v=x.attributes.position,b=new Float32Array(v.count*3),_=g.color!=="blue";for(let E=0;E<v.count;E++){let S=(v.getY(E)+m/2)/m,y=Math.pow(de(S,0,1),1.6)*.085;b[E*3]=(_?1:.35)*y,b[E*3+1]=(_?.66:.6)*y,b[E*3+2]=(_?.3:1)*y}x.setAttribute("color",new ue(b,3)),x.translate(g.x,g.gy+.2+m/2,g.z),p.push(x)}if(p.length){let g=_n(p,!0),m=new Et(g,new be({vertexColors:!0,transparent:!0,blending:Qe,depthWrite:!1,side:ze,fog:!0}));m.renderOrder=3,r.add(m)}}{let p=[[35.2,6.1],[26.2,6],[14.6,5.9],[9.6,6.2],[-36.5,6]],g=["linen","clothRed","clothBlue","linen","flowerC"];for(let[m,x]of p){let _=h+x,E=.55,S=[];for(let M=0;M<=8;M++){let R=M/8;S.push(va(te(-5.25,5.25,R),_-Math.sin(R*Math.PI)*E,m))}for(let M=0;M<8;M++){let R=S[M],w=S[M+1],T=R.distanceTo(w),C=new gn(.012,.012,T,4).rotateZ(Math.PI/2-Math.atan2(w.y-R.y,w.x-R.x));C.translate((R.x+w.x)/2,(R.y+w.y)/2,m),u.add("rope",C)}let y=4+Math.floor(a()*3);for(let M=0;M<y;M++){let R=.12+M*.76/(y-1)+o(-.03,.03),w=te(-5.25,5.25,R),T=_-Math.sin(R*Math.PI)*E,C=o(.45,.8),F=o(.6,1),L=new Fe(C,F,1,2);L.translate(0,-F/2,0),L.rotateX(o(-.12,.12)),L.translate(w,T,m),u.add(g[Math.floor(a()*g.length)],L)}}}{let p=(S,y,M,R)=>{u.add("sack",new Se(.34,8,6).scale(1,1.25,.85).translate(0,.36,0).rotateY(R).translate(S,M,y)),u.add("rope",new on(.12,.025,4,8).rotateX(Math.PI/2).translate(S,M+.75,y))},g=(S,y,M,R)=>{u.add("straw",ne(.36,.28,.32,10).translate(S,M,y));for(let w=0;w<6;w++)u.add(R,new Se(R==="pumpkin"?.13:.1,6,5).translate(S+o(-.18,.18),M+.34,y+o(-.18,.18)))},m=(S,y,M,R)=>{let w=un(S,M,y,R);u.add("wood",mt(1.7,.08,.42).translate(0,.45,0),w),u.add("wood",mt(1.7,.36,.06).translate(0,.62,-.19),w);for(let T of[-.72,.72])u.add("beam",mt(.08,.45,.38).translate(T,0,0),w);Ge(S,y,.85,.25,R,{low:!0})},x=(S,y,M,R)=>{let w=un(S,M,y,R);for(let T=0;T<3;T++)for(let C=0;C<5-T;C++)u.add("bark",ne(.13,.13,1.1,7).rotateX(Math.PI/2).translate(-.55+T*.13+C*.27,.13+T*.23,0),w);Ge(S,y,.75,.6,R,{low:!0})},v=(S,y,M,R)=>{let w=un(S,M,y,R);u.add("wood",mt(2.2,.12,1.2).translate(0,.62,0),w);for(let T of[-.6,.6])u.add("wood",mt(2.2,.45,.07).translate(0,.7,T),w);for(let T of[-1.1,1.1])u.add("wood",mt(.07,.45,1.2).translate(T,.7,0),w);for(let T of[-.68,.68])u.add("wood",ne(.5,.5,.1,12).rotateX(Math.PI/2).translate(-.25,.5,T),w),u.add("iron",ne(.09,.09,.14,6).rotateX(Math.PI/2).translate(-.25,.5,T),w);for(let T of[-.35,.35])u.add("beam",mt(1.6,.07,.07).translate(1.85,.55,T).rotateZ(-.12),w);u.add("hay",mt(1.9,.45,1).translate(0,.72,0),w),Ge(S,y,1.4,.75,R)},b=(S,y,M,R,w)=>{let T=un(S,M,y,R);u.add("wood",mt(1.4,.45,.5,{tile:1}),T);for(let C=0;C<6;C++)u.add("leavesDark",new je(.17,0).translate(-.55+C*.22,.52,o(-.08,.08)),T),u.add(w,new je(.075,0).translate(-.55+C*.22+o(-.06,.06),.66,o(-.1,.1)),T);Ge(S,y,.7,.25,R,{low:!0})},_=(S,y,M)=>$s(S,y,M);[[-1,31],[-1,24.5],[-1,15.5],[-1,-10],[-1,-27],[-1,-38.5],[1,29],[1,21],[1,10],[1,-27],[1,-44]].forEach(([S,y],M)=>{let R=S*4.55;if(!_(R,y,.4))return;let w=h+.06;M%3===0?(p(R,y,w,o(0,6)),p(R,y+.75,w,o(0,6))):M%3===1?g(R,y,w,a()<.5?"apple":"pumpkin"):b(R,y,w,Math.PI/2,["flowerA","flowerB","flowerC"][M%3]),xe(R,y,.45,{low:!0})});for(let[S,y,M]of[[11.4,-18.6,"pumpkin"],[8.5,-18.7,"cabbage"],[24.2,-14,"apple"],[27,-14.1,"pumpkin"]])g(S,y,h+.13,M);for(let S=0;S<7;S++)u.add("pumpkin",new Se(o(.18,.3),9,6).scale(1,.75,1).translate(13+o(-.6,.6),h+.32,-19.6+o(-.4,.4)));m(15,-10.2,h+.13,Math.PI),m(20,-10.2,h+.13,Math.PI),m(-3.6,-60,h+.13,Math.PI/2),v(30.5,-21.5,h+.13,.4),v(-27,24.5,h,1.2);for(let[S,y,M]of[[-26.6,6.6,0],[-16.9,6.6,0],[26.8,-3.2,0],[-42,5.8,0]])_(S,y,.6)&&x(S,y,Xt(S,y),M);for(let[S,y]of[[-12,-1],[12.5,-7.2],[-34,-7.4],[36,-1]])_(S,y,.8)&&b(S,y,h+.09,0,["flowerA","flowerB","flowerC"][Math.floor(a()*3)]);for(let S=0;S<14;S++){let y=o(-45,45),M=o(-70,42);if(Math.abs(y)<4.5||!_(y,M,.6))continue;let R=Xt(y,M);u.add("wood",ne(.4,.34,.95,10,{tile:1.2}).translate(y,R,M)),u.add("water",new en(.33,10).rotateX(-Math.PI/2).translate(y,R+.88,M)),xe(y,M,.45)}}let f=(p,g,m=1,x=.6)=>{if(Math.abs(p)>248||Math.abs(g)>248||Xt(p,g)<.6||xi(p,g)>x||p>hn(g)-18||k0(p,g))return!1;let b=gi(p,g);return b&&b.d<1.2||Math.abs(p)<50&&g>-80&&g<46?!1:$s(p,g,m)};{let p=_n([new je(.9,0).scale(1,.75,1),new je(.65,0).scale(1,.8,1).translate(.7,-.1,.25),new je(.6,0).scale(1,.8,1).translate(-.6,-.12,-.3)]);{let w=p.attributes.position,T=Xe(8);for(let C=0;C<w.count;C++){let F=.88+T()*.24;w.setXYZ(C,w.getX(C)*F,w.getY(C)*F,w.getZ(C)*F)}p.computeVertexNormals()}let g=[],m=[],x=Math.round(520*c);for(let w=0;w<x*8&&g.length<x;w++){let T,C,F=a();if(F<.4)T=o(-240,240),C=o(95,245);else if(F<.55){let z=o(0,6.28),B=o(52,80);T=Math.cos(z)*B,C=-15+Math.sin(z)*B}else F<.75?(T=o(Jt.w0,Jt.e0),C=fe(T)+(a()<.5?-1:1)*o(13,26)):(T=o(-245,190),C=o(-245,245));if(!f(T,C,.8))continue;let L=o(.55,1.25);g.push(si(T,Xt(T,C)-.15*L,C,o(0,6.28),L,L*o(.8,1.15),L,Zs(T,C))),m.push(new pt().setHSL(.3+a()*.12,.35,.28+a()*.2)),L>.8&&d.push({x:T,y:Xt(T,C)+.05,z:C,hx:.2,hz:.2,m:1.4*L,a:.4,normal:Zs(T,C).clone()})}r.add(We(p,t.leaves,g,{colors:m}));let v=[[],[]],b=[[],[]],_=[es(11,0),es(12,0)],E=Math.round(700*c);for(let w=0;w<E*6&&v[0].length+v[1].length<E;w++){let T,C,F=a();if(F<.35){let k=Mr[Math.floor(a()*Mr.length)],V=a(),G=a()<.5?-1:1,Y=k.bx-k.ax,$=k.bz-k.az,_t=Math.hypot(Y,$)||1;T=te(k.ax,k.bx,V)+-$/_t*G*(k.hw+o(.4,2.2)),C=te(k.az,k.bz,V)+Y/_t*G*(k.hw+o(.4,2.2))}else F<.6?(T=o(Jt.w0,Jt.e0),C=fe(T)+(a()<.5?-1:1)*o(8,24)):(T=o(-245,200),C=o(-245,245));if(Math.abs(T)>248||Math.abs(C)>248||k0(T,C)||T>hn(C)-8)continue;let L=Xt(T,C);if(L<-6||Math.abs(T)<46&&C>-78&&C<44&&!(gi(T,C)?.d>.3)||!$s(T,C,.3))continue;let z=o(.12,.55),B=a()<.5?0:1;v[B].push(si(T,L-z*.25,C,o(0,6.28),z,z*o(.6,1),z*o(.8,1.2),Zs(T,C))),b[B].push(new pt().setHSL(.62,.08,.35+a()*.3))}v.forEach((w,T)=>w.length&&r.add(We(_[T],t.rock,w,{colors:b[T]})));let S=_n([ne(.32,.28,4.2,9).rotateZ(Math.PI/2).translate(2.1,.3,0),ne(.09,.05,1.1,5).rotateZ(.9).translate(1.3,.75,.2)]);Zn(S,1.5);let y=_n([ne(.42,.55,.7,10),ne(.12,.2,.5,5).rotateZ(1.3).translate(.5,.1,0)]),M=[],R=[];for(let w=0;w<900&&(M.length<40*c||R.length<46*c);w++){let T=o(-240,240),C=a()<.7?o(96,245):o(-240,90);if(!f(T,C,1.6,.35))continue;let F=Xt(T,C),L=o(0,6.28);if(M.length<40*c&&a()<.5){M.push(si(T,F-.12,C,L,o(.8,1.2),1,1,Zs(T,C)));let z=T+Math.cos(-L)*2.1,B=C+Math.sin(-L)*2.1;Ge(z,B,2.1,.35,L,{low:!0}),d.push({x:z,y:F+.05,z:B,ry:L,hx:2,hz:.25,m:.7,a:.45})}else R.length<46*c&&(R.push(si(T,F-.1,C,L,o(.7,1.2))),xe(T,C,.5),d.push({x:T,y:F+.05,z:C,hx:.3,hz:.3,m:.9,a:.45}))}r.add(We(S,t.bark,M,{shadow:l>1})),r.add(We(y,t.bark,R,{shadow:l>1}))}{let p=(()=>{let M=[];for(let T=0;T<4;T++){let C=new Fe(.5,1.8,1,3);C.translate(0,.9,0),C.rotateY(T*Math.PI/4),M.push(C)}let R=_n(M),w=R.attributes.position;for(let T=0;T<w.count;T++){let C=w.getY(T);w.setX(T,w.getX(T)+C*C*.04)}return R.computeVertexNormals(),R})(),g=[],m=[],x=[],v=[];for(let M=Jt.w0+4;M<Jt.e0-4;M+=o(1.2,2.6)){let R=yn(M);for(let w of[-1,1]){if(Math.abs(M-Es.x)<6||a()<.35)continue;let T=fe(M)+w*o(6.2,8.3),C=Xt(M,T);if(C>R+.8||C<R-1.4)continue;let F=o(.7,1.25);if(g.push(si(M+o(-.5,.5),Math.max(C,R-.6),T,o(0,6.28),F,F*o(.9,1.4),F)),m.push(new pt().setHSL(.24+a()*.08,.35,.3+a()*.15)),a()<.45){let L=fe(M)+w*o(4.6,6.4),z=o(.35,.7);x.push(si(M+o(-1,1),R+.04,L,o(0,6.28),z,1,z)),a()<.3&&v.push(si(M,R+.12,L,o(0,6.28),z))}}}r.add(We(p,t.grass,g,{colors:m}));let b=new en(1,14,.35,Math.PI*2-.35);b.rotateX(-Math.PI/2),r.add(We(b,new Ne({color:1980962,roughness:.55,side:ze}),x));let _=new xn(.16,.16,6,1,!0).rotateX(Math.PI);v.length&&r.add(We(_,new be({color:new pt(1.6,1,1.5),side:ze}),v));let E=new Ne({map:$_(),alphaTest:.4,side:ze,roughness:.9});K_(E);let S=new Fe(.9,1,1,4);S.translate(0,-.5,0);let y=[];for(let M=0;M<2500&&y.length<260*c;M++){let R=o(Jt.w0+2,Jt.e0-2),w=a()<.5?-1:1,T=fe(R)+w*o(9,22);if(Math.abs(R-Es.x)<5||xi(R,T)<.9)continue;let F=Zs(R,T).clone(),L=o(2.5,6.5),z=o(.8,1.3),B=Math.acos(de(F.y,-1,1)),k=Math.hypot(F.x,F.z)||1,G=va(F.x/k*Math.cos(B),-Math.sin(B),F.z/k*Math.cos(B)).normalize().clone().negate(),Y=new O().crossVectors(G,F).normalize(),$=new me().makeBasis(Y.multiplyScalar(z),G.multiplyScalar(L),F.clone());$.setPosition(R+F.x*.12,Xt(R,T)+F.y*.12+.05,T+F.z*.12),y.push($)}r.add(We(S,E,y))}{let g=175;for(let M=175;M<215;M+=.5)if(Xt(M,37)<1.05){g=M-.5;break}let m=18,x=1.25,v=1.15,b=g+m/2;for(let M=0;M<m/.5;M++)u.add("wood",mt(.46,.09,v*2,{tile:.5}).translate(g+.25+M*.5,x-.09,37));for(let M=0;M<=m/2.25;M++)for(let R of[-1,1]){let w=g+M*2.25,T=37+R*(v-.05),C=Math.min(Xt(w,T),-.2)-1.5;u.add("bark",ne(.13,.15,x+.5-C,7).translate(w,C,T))}for(let M of[-1,1])u.add("wood",mt(m,.08,.08).translate(b,x+.55,37+M*(v-.05)));Ho(b,37,m/2,v,0,x,x,"wood"),r.userData.pier={x0:g,x1:g+m,z:37,hz:v,y:x},Ge(b,37+v+.05,m/2,.06,0,{low:!0}),Ge(b,37-v-.05,m/2,.06,0,{low:!0}),Rs(u,g+m-.6,x,37+.7,{ry:Math.PI,h:2.6}),u.add("wood",mt(.7,.7,.7,{tile:.7}).rotateY(.3).translate(g+3,x,37-.5)),u.add("wood",mt(.55,.55,.55,{tile:.55}).rotateY(-.2).translate(g+3.1,x+.7,37-.45)),u.add("wood",ne(.36,.3,.9,10).translate(g+6,x,37+.6)),u.add("rope",new on(.3,.05,5,12).rotateX(Math.PI/2).translate(g+9.5,x+.05,37-.6)),xe(g+3,37-.5,.5,{ymin:x-.5}),xe(g+6,37+.6,.4,{ymin:x-.5});let _=new ae;{let M=new Se(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);M.scale(.85,.5,2.2);let R=M.clone();R.scale(.9,.9,.93);let w=new Et(M,t.wood);w.material=t.wood;let T=new Et(R,t.dark),C=new Et(new on(1,.05,4,28).rotateX(Math.PI/2).scale(.85,1,2.2),t.beam),F=new Et(mt(1.5,.06,.3),t.wood);F.position.y=-.2;let L=new Et(ne(.03,.03,2.4,5).rotateZ(1.35).translate(0,-.05,.4),t.wood);_.add(w,T,C,F,L),_.position.set(g+11,.12,37+2.9),_.rotation.y=.12,r.add(_)}let E=new be({map:J_(),transparent:!0,depthWrite:!1,opacity:.5,color:new pt(.7,.85,1.2),fog:!0}),S=[],y=[];for(let M=0;M<9;M++){let R=o(-80,70),w=hn(R)+o(4,30),T=o(1.4,3.6);y.push(si(w,-T*.35,R,o(0,6.28),T,T*o(.7,1.1),T*o(.8,1.2)));let C=new Et(new Fe(1,1).rotateX(-Math.PI/2),E);C.position.set(w,.06,R),C.scale.setScalar(T*2.6),C.renderOrder=2,r.add(C),S.push({m:C,s:T*2.6,ph:a()*6})}r.add(We(es(21,1),t.rock,y)),we.anim.push(M=>{_.position.y=.1+Math.sin(M*1.1)*.06,_.rotation.z=Math.sin(M*.9)*.04,_.rotation.x=Math.sin(M*.7+1)*.025;for(let R of S){let w=.5+.5*Math.sin(M*.9+R.ph);R.m.scale.setScalar(R.s*(.92+w*.16)),R.m.material.opacity=.5}});for(let M=0;M<7;M++){let R=o(-6,52),w=hn(R)-o(7,16),T=Xt(w,R);T<.2||!$s(w,R,1)||u.add("bark",ne(.14,.1,o(1.6,3.2),6).rotateZ(Math.PI/2).rotateY(o(0,6)).translate(w,T+.1,R))}}{let p=Le.y;for(let[g,m]of[[-4.6,-151.5],[4.6,-151.5],[-10,-170],[10,-170],[-10,-196],[10,-196]]){u.add("iron",ne(.5,.22,1.1,8).translate(g,p,m)),u.add("iron",ne(.08,.08,.9,6).translate(g,p-.85,m));let x=Ve(g,p+1.8,m,16747066,6,11,.45,1.6);we.fires.push({x:g,y:p+1.15,z:m,kind:"camp",light:x}),Ys(g,p+.02,m,6,16742960,.5),xe(g,m,.55)}}{let m=Xt(-52,-112);u.add("bark",ne(.07,.08,2.6,6).translate(-52,m,-112)),u.add("bark",ne(.05,.05,1.9,6).rotateZ(Math.PI/2).translate(-52,m+1.9,-112)),u.add("sack",new Se(.26,8,6).translate(-52,m+2.55,-112)),u.add("straw",Yn(.42,.45,8).translate(-52,m+2.68,-112)),u.add("cloth",mt(.7,.85,.3).translate(-52,m+1.25,-112));for(let v of[-1,1])u.add("straw",Yn(.09,.35,5).rotateZ(v*1.9).translate(-52+v*.95,m+1.9,-112));xe(-52,-112,.3);for(let[v,b]of[[-48,-118],[-56,-105],[-60,-120]]){let _=Xt(v,b);u.add("hay",ne(.8,.8,1.1,12).rotateZ(Math.PI/2).rotateY(o(0,3)).translate(v,_+.8,b)),xe(v,b,.85)}{let _=Xt(-76,-86),E=un(-76,_,-86,.7);u.add("wood",mt(2,.1,1.1).rotateZ(1.2).translate(0,.7,0),E),u.add("wood",ne(.5,.5,.1,12).rotateX(Math.PI/2).translate(.6,.5,.75),E),u.add("wood",ne(.5,.5,.1,12).rotateX(1.2).translate(-.4,.06,-.8),E),Ge(-76,-86,1.1,.8,.7)}let x=(v,b,_,E)=>{let S=Math.hypot(_-v,E-b),y=Math.ceil(S/1.6),M=Math.atan2(_-v,E-b);for(let R=0;R<=y;R++){let w=R/y,T=te(v,_,w),C=te(b,E,w);u.add("iron",mt(.06,1.2,.06).translate(T,Xt(T,C)-.05,C)),u.add("iron",Yn(.05,.14,4).translate(T,Xt(T,C)+1.15,C))}for(let R of[.35,.95]){let w=(v+_)/2,T=(b+E)/2;u.add("iron",mt(.04,.05,S).rotateY(M).translate(w,Xt(w,T)+R,T))}Ge((v+_)/2,(b+E)/2,.08,S/2,M,{low:!0})};x(-43.5,-99.5,-30.5,-99.5),x(-43.5,-99.5,-43.5,-86.5),x(-30.5,-99.5,-30.5,-93)}for(let p of Mr){let g=p.road.id;if(!["east","forest","hamlet","west","beach"].includes(g))continue;let m=p.bx-p.ax,x=p.bz-p.az,v=Math.hypot(m,x);if(v<.5)continue;let b=-x/v,_=m/v,E=Math.floor((p.ax+p.az)/23)%2?1:-1;if((Math.floor(p.ax/9+p.az/13)&3)===0)continue;let S=p.hw+.9,y=p.ax+b*S*E,M=p.az+_*S*E,R=p.bx+b*S*E,w=p.bz+_*S*E;if(Math.abs(y)<52&&M>-80&&M<48||!$s((y+R)/2,(M+w)/2,.3)||wd(y,M,14))continue;let T=Xt(y,M),C=Xt(R,w);u.add("beam",mt(.12,1.1,.12).translate(y,T-.05,M));let F=Math.atan2(R-y,w-M),L=Math.hypot(R-y,w-M),z=(y+R)/2,B=(M+w)/2,k=(T+C)/2,V=Math.atan2(C-T,L);for(let G of[.45,.85]){let Y=mt(.06,.09,L+.1);Y.rotateX(-V),Y.rotateY(F),Y.translate(z,k+G,B),u.add("wood",Y)}}{let p=[[0,42,-188,34,26],[-100,36,-146,22,12],[170,34,-40,10,6]],g=p.reduce((S,y)=>S+y[4],0),m=new Float32Array(g*3),x=new Float32Array(g*4),v=0;for(let[S,y,M,R,w]of p)for(let T=0;T<w;T++,v++)m[v*3]=S,m[v*3+1]=y+o(-6,8),m[v*3+2]=M,x[v*4]=R*o(.5,1.2),x[v*4+1]=o(.25,.6)*(a()<.5?-1:1),x[v*4+2]=o(0,6.28),x[v*4+3]=o(.8,1.3);let b=new ge;b.setAttribute("position",new ue(m,3)),b.setAttribute("par",new ue(x,4));let _=new De({uniforms:{uTime:{value:0},uScale:{value:600}},vertexShader:`attribute vec4 par; uniform float uTime, uScale; varying float vF;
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
        }`,transparent:!1}),E=new Wi(b,_);E.frustumCulled=!1,r.add(E),we.anim.push(S=>{_.uniforms.uTime.value=S}),r.userData.bats=_}{let p=(()=>{let T=[];for(let C=0;C<3;C++){let F=new Fe(1.5,1,1,1);F.translate(0,.46,0),F.rotateY(C*Math.PI/3),T.push(F)}return _n(T)})(),g=[],m=[],x=[],v=[],b=()=>a()<.78?[.28,.52,1]:a()<.6?[.4,.85,1]:[.85,.92,1],_=Math.round(1100*c);for(let T=0;T<_*8&&g.length<_;T++){let C=o(Jt.w0+3,Jt.e0-9),F=a()<.5?-1:1,L=o(7.2,25),z=fe(C)+F*L;if(Math.abs(C-Es.x)<5.5||Math.hypot(C-24.5,z-(fe(24.5)-7.6))<3)continue;let B=Xt(C,z);if(xi(C,z)>1.5||B>yn(C)+15||!$s(C,z,.35))continue;let V=gi(C,z);if(V&&V.d<1)continue;let G=o(.7,1.45),Y=Zs(C,z).clone().lerp(Td,.55).normalize();g.push(si(C,B-.06,z,o(0,6.28),G,G*o(.8,1.25),G,Y)),m.push(new pt().setHSL(.29+a()*.09,.42,.2+a()*.12));for(let $=0,_t=a()<.55?2:1;$<_t;$++){let Pt=C+o(-.7,.7),st=z+o(-.7,.7);i.flowers.push(Pt,Xt(Pt,st)+o(.2,.8)*G,st,...b())}if(a()<.3){let $=C+o(-1.2,1.2),_t=z+o(-1.2,1.2),Pt=o(.5,1.1);x.push(si($,Xt($,_t)-Pt*.35,_t,o(0,6.28),Pt*1.3,Pt*.55,Pt,Zs($,_t).clone())),v.push(new pt().setHSL(.3+a()*.06,.5,.16+a()*.08))}}r.add(We(p,t.fern,g,{colors:m})),r.add(We(new je(1,1),t.leaves,x,{colors:v}));for(let T=0,C=0;T<6e3&&C<1500*c;T++){let F=o(Jt.w0+3,Jt.e0-9),L=a()<.5?-1:1,z=fe(F)+L*o(7.5,27);if(Math.abs(F-Es.x)<4.5)continue;let B=Xt(F,z);B>yn(F)+17||(i.flowers.push(F,B+o(.08,.5),z,...b()),C++)}let E=[],S=[];for(let T=Jt.w0+10;T<Jt.e0-16;T+=o(4.5,9)/c){if(Math.abs(T-21)<4.5)continue;let C=fe(T),F=yn(T);for(let L=0,z=a()<.45?2:1;L<z;L++){let B=(a()<.5?-1:1)*(a()<.25?o(.5,3):o(3.5,7.2)),k=o(.45,1.35),V=T+o(-1.5,1.5),G=C+B,Y=gi(V,G);Y&&Y.d<1+k*1.3||(E.push(si(V,F-k*.12,G,o(0,6.28),k*o(.9,1.25),k*o(.75,1.05),k)),S.push(si(V+k*.9,F+.04,G,0,k*4.2,1,k*2.6)),k>.85&&xe(V,G,k*.75))}}r.add(We(es(33,1),t.rock,E,{colors:E.map(()=>new pt().setHSL(.62,.12,.5+a()*.15))}));let y=(()=>{let T=document.createElement("canvas");T.width=128,T.height=64;let C=T.getContext("2d"),F=Xe(91);for(let L=0;L<90;L++){let z=F(),B=22+z*100,k=32+(F()-.5)*(14+z*34),V=3+F()*7*(1-z*.5),G=C.createRadialGradient(B,k,0,B,k,V);G.addColorStop(0,`rgba(255,255,255,${.5*(1-z*.7)})`),G.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=G,C.beginPath(),C.arc(B,k,V,0,Math.PI*2),C.fill()}return new Kn(T)})(),M=new be({map:y,transparent:!0,depthWrite:!1,opacity:.9,color:new pt(1.1,1.35,2),fog:!0}),R=new Fe(1,1).rotateX(-Math.PI/2),w=We(R,M,S);w.renderOrder=2,r.add(w),we.anim.push(T=>{M.opacity=.8+.15*Math.sin(T*2.3)})}{let p=Hn,g=Math.atan2(166-p.x,-31-p.z),m=[],x=[];for(let b=0;b<500&&m.length<34;b++){let _=o(0,6.28),E=o(6.5,25),S=p.x+Math.cos(_)*E,y=p.z+Math.sin(_)*E,M=Math.atan2(S-p.x,y-p.z)-g;if(Math.abs(Math.atan2(Math.sin(M),Math.cos(M)))<.75&&E<15)continue;let R=o(1.6,3.6)*(S>hn(y)-14?1.25:1),w=gi(S,y),T=R*1.35;if(w&&w.d<T+.8||!w&&T>5.2||Math.hypot(S-158,y+50)<7.5+R||Math.hypot(S-165.5,y+34)<3+R)continue;let C=Xt(S,y);C<-1||!$s(S,y,R*1.2)||(m.push(si(S,C-R*.4,y,o(0,6.28),R*o(1,1.35),R*o(.7,1),R*o(.9,1.2))),x.push(new pt().setHSL(.97+a()*.05,.32,.62+a()*.16)),xe(S,y,R*.85))}r.add(We(es(57,2),t.rockBare,m,{colors:x,shadow:l>1}));let v=Xt(p.x,p.z);Ve(p.x-8,v+15,p.z+9,9406719,13,42,0,3),Ve(p.x+13,v+9,p.z-6,8166655,10,36,0,3)}{let p=[],g=(M,R,w,T,C,F)=>p.push([M,R,w,a()*6.283,T,C,F]);for(let M=Jt.w0+6;M<Jt.e0-4;M+=o(8,13)/c)g(M,yn(M)+o(1,1.6),fe(M)+o(-3.5,3.5),o(13,19),o(2.6,3.6),1);for(let M of["forest","ruins"]){let R=fa.find(w=>w.id===M);for(let w=0;w<R.pts.length-1;w++){let[T,C]=R.pts[w],[F,L]=R.pts[w+1],z=Math.hypot(F-T,L-C);for(let B=o(0,6);B<z;B+=o(9,14)/c){let k=B/z,V=a()<.5?-1:1,G=V*o(4,12),Y=te(T,F,k)-(L-C)/z*G,$=te(C,L,k)+(F-T)/z*G;wd(Y,$,16)||xi(Y,$)>.5||g(Y,Xt(Y,$)+o(.6,1),$,o(10,15),o(2,2.8),0)}}}let m=(i.trees||[]).filter(M=>M.z>104&&Math.hypot(M.x-Ii.x,M.z-Ii.z)>14);for(let M=0,R=0;M<600&&R<34*c&&m.length;M++){let w=m[Math.floor(a()*m.length)],T=w.x+o(-6,6),C=w.z+o(-6,6);xi(T,C)>.45||wd(T,C,16)||(g(T,Xt(T,C)+o(.7,1.1),C,o(11,16),o(2.2,3),0),R++)}let x=[[-37,-93,12,5],[Ss.x,Ss.z,20,6],[Cn.x,Cn.z,18,5],[vn.x,vn.z,22,6],[Di.x,Di.z,14,4]];for(let[M,R,w,T]of x)for(let C=0;C<Math.round(T*c);C++){let F=a()*6.283,L=Math.sqrt(a())*w,z=M+Math.cos(F)*L,B=R+Math.sin(F)*L;g(z,Xt(z,B)+o(.6,1),B,o(10,15),o(2,2.8),0)}for(let M=0;M<24;M++){let R=M/24*6.283+o(-.12,.12),w=o(Le.rPlat+7,Le.rChasm-7);g(Le.x+Math.cos(R)*w,o(-15,-7),Le.z+Math.sin(R)*w,o(18,26),o(6,9),1)}for(let M=-70;M<60;M+=o(9,14)/c){let R=hn(M)-o(2,10);g(R,Math.max(Xt(R,M),.4)+o(.8,1.3),M,o(14,20),o(2.4,3.2),0)}let v=p.length,b=new xo;b.setAttribute("position",new Yt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),b.setIndex([0,1,2,0,2,3]);let _=new Float32Array(v*4),E=new Float32Array(v*3);p.forEach((M,R)=>{_.set(M.slice(0,4),R*4),E.set(M.slice(4),R*3)}),b.setAttribute("aC",new Ri(_,4)),b.setAttribute("aS",new Ri(E,3)),b.instanceCount=v;let S=new De({uniforms:{uTime:{value:0},uAlpha:{value:.5},uMoon:{value:new pt(.16,.18,.34)},uGlow:{value:new pt(.1,.28,.8)}},vertexShader:`attribute vec4 aC; attribute vec3 aS; uniform float uTime;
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
        }`,transparent:!0,depthWrite:!1}),y=new Et(b,S);y.frustumCulled=!1,y.renderOrder=2,y.name="mist",v&&r.add(y),we.anim.push(M=>{S.uniforms.uTime.value=M}),r.userData.mist=y}return r.add(u.build(t,{castShadow:l>1,name:"details-batch"})),d.length&&r.add(Z_(d)),r}function K_(s){s.onBeforeCompile=t=>{t.uniforms.uTime={value:0},s.userData.shader=t,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway = -position.y; transformed.x += sin(uTime * 1.3 + instanceMatrix[3].x * 0.7) * 0.12 * sway * sway;`)},we.anim.push(t=>{s.userData.shader&&(s.userData.shader.uniforms.uTime.value=t)})}var j_=`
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
}`,Q_=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.4, a * vA);
}`;function Vo(s,{size:t=.16,amp:e=.6,far:n=220,seed:i=1}={}){let r=s.length/6,a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++)a[f*3]=s[f*6],a[f*3+1]=s[f*6+1],a[f*3+2]=s[f*6+2],o[f*3]=s[f*6+3],o[f*3+1]=s[f*6+4],o[f*3+2]=s[f*6+5],l[f]=Math.random(),c[f]=t*(.6+Math.random()*.8);let h=new ge;h.setAttribute("position",new ue(a,3)),h.setAttribute("color",new ue(o,3)),h.setAttribute("phase",new ue(l,1)),h.setAttribute("size",new ue(c,1));let u={uTime:{value:0},uScale:{value:500},uAmp:{value:e},uFar:{value:n}},d=new Wi(h,new De({uniforms:u,vertexShader:j_,fragmentShader:Q_,transparent:!0,depthWrite:!1,blending:Qe}));return d.frustumCulled=!1,d.renderOrder=3,{points:d,uniforms:u}}var tM=`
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
}`,eM=`
varying vec3 vCol; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(vCol * 2.0, a * vA);
}`,nM=`
varying vec3 vCol; varying float vA;
#include <fog_pars_fragment>
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(vCol, a * vA * 0.5);
  #include <fog_fragment>
}`,Go=class{constructor(t,e=!1){this.max=t,this.cursor=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let n=new ge;this.aPos=new ue(this.pos,3).setUsage(ca),this.aCol=new ue(this.col,3).setUsage(ca),this.aSize=new ue(this.size,1).setUsage(ca),this.aAlpha=new ue(this.alpha,1).setUsage(ca),n.setAttribute("position",this.aPos),n.setAttribute("color",this.aCol),n.setAttribute("size",this.aSize),n.setAttribute("alpha",this.aAlpha),this.uniforms=e?ci.merge([Ut.fog,{uScale:{value:500}}]):{uScale:{value:500}};let i=new De({uniforms:this.uniforms,vertexShader:tM,fragmentShader:e?nM:eM,transparent:!0,depthWrite:!1,blending:e?Ws:Qe,fog:e});this.points=new Wi(n,i),this.points.frustumCulled=!1,this.points.renderOrder=e?4:5,this.active=0}emit(t,e,n,i,r,a,o,l,c,h,u,d={}){let f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=n,this.vel[f*3]=i,this.vel[f*3+1]=r,this.vel[f*3+2]=a,this.col[f*3]=c,this.col[f*3+1]=h,this.col[f*3+2]=u,this.life[f]=o,this.maxLife[f]=o,this.size[f]=l,this.grav[f]=d.grav||0,this.drag[f]=d.drag||0,this.grow[f]=d.grow||0,this.a0[f]=d.alpha??1,this.alpha[f]=this.a0[f]}burst(t,e,n,i,r,a,o,l,c,h,u={}){for(let d=0;d<i;d++){let f=Math.random()*2-1,p=Math.random()*Math.PI*2,g=Math.sqrt(1-f*f),m=r*(.4+Math.random()*.6);this.emit(t,e,n,Math.cos(p)*g*m,f*m*(u.flat?.3:1)+(u.up||0),Math.sin(p)*g*m,a*(.6+Math.random()*.6),o*(.6+Math.random()*.7),l,c,h,u)}}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0){this.alpha[e]!==0&&(this.alpha[e]=0,this.size[e]=0);continue}this.life[e]-=t;let n=e*3,i=Math.max(0,1-this.drag[e]*t);this.vel[n]*=i,this.vel[n+1]=this.vel[n+1]*i-this.grav[e]*t,this.vel[n+2]*=i,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t,this.size[e]+=this.grow[e]*t;let r=this.life[e]/this.maxLife[e];this.alpha[e]=this.a0[e]*Math.min(1,r*3)*Math.min(1,(1-r)*8+.2),this.life[e]<=0&&(this.alpha[e]=0,this.size[e]=0)}this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=this.aAlpha.needsUpdate=!0}};var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iM=new dr(-1,1,1,-1,0,1),Ad=class extends ge{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},sM=new Ad,Js=class{constructor(t){this._mesh=new Et(sM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Er=class extends di{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ci.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Js(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends di{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},gh=class extends di{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Er(ya),this.copyPass.material.blending=xs,this.timer=new vo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(a instanceof Wo?n=!0:a instanceof gh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vh=class extends di{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var G0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _a=class s extends di{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ln(r,a,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new ln(r,a,{type:bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=G0;this.highPassUniforms=ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ci.clone(ya.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,premultipliedAlpha:!0,blending:Qe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new be,this._fsQuad=new Js(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new De({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_a.BlurDirectionX=new ct(1,0);_a.BlurDirectionY=new ct(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yh=class extends di{constructor(){super(),this.isOutputPass=!0,this.uniforms=ci.clone(Xo.uniforms),this.material=new ia({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new Js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===So?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var rM={name:"GradeShader",uniforms:{tDiffuse:{value:null},uRes:{value:new ct(1,1)},uTime:{value:0},uSharp:{value:1},uSat:{value:1.28},uContrast:{value:1},uVig:{value:.72},uGamma:{value:1},uFlash:{value:0},uHurt:{value:0},uFade:{value:0},uGrain:{value:.03},uCA:{value:1},uTint:{value:new O(0,0,0)},uClarity:{value:1},uClarR:{value:2.5},uSlope:{value:new O(1,1,1)},uOffset:{value:new O(0,0,0)},uPower:{value:new O(1,1,1)},uRSat:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uSharp, uSat, uContrast, uVig, uFlash, uHurt, uFade, uGrain, uCA, uGamma;
    uniform vec3 uTint;
    uniform float uClarity, uClarR, uRSat; uniform vec3 uSlope, uOffset, uPower;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 px = 1.0 / uRes; vec2 d = vUv - 0.5; float r2 = dot(d, d); vec2 off = d * r2 * 0.012 * uCA;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      vec3 n = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
             + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
      c += (c - n * 0.25) * uSharp;
      // clart\xE9 : contraste local \xE0 un rayon fixe en proportion de l'\xE9cran (430 px de r\xE9f\xE9rence)
      if (uClarity > 0.0) {
        vec2 o = vec2(uClarR / 430.0, uClarR / 430.0 * uRes.x / uRes.y);
        vec3 b = texture2D(tDiffuse, vUv + vec2(o.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(o.x, 0.0)).rgb
               + texture2D(tDiffuse, vUv + vec2(0.0, o.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, o.y)).rgb
               + texture2D(tDiffuse, vUv + o * 0.7).rgb + texture2D(tDiffuse, vUv - o * 0.7).rgb
               + texture2D(tDiffuse, vUv + vec2(o.x, -o.y) * 0.7).rgb + texture2D(tDiffuse, vUv + vec2(-o.x, o.y) * 0.7).rgb;
        float dl = dot(c - b * 0.125, vec3(0.299, 0.587, 0.114));
        c += clamp(dl, -0.25, 0.25) * uClarity;
      }
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, uSat);
      c = pow(max(c, 0.0), vec3(uGamma)); // tons moyens plus sombres, les lumi\xE8res restent vives
      c = (c - 0.5) * uContrast + 0.5;
      c += vec3(0.003, 0.0, 0.01) * (1.0 - smoothstep(0.0, 0.25, l));
      c += uTint;
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.9)) * 1.25);
      c *= mix(1.0, v, uVig);
      // \xE9talonnage de la zone (ajust\xE9 num\xE9riquement sur chaque photo de r\xE9f\xE9rence)
      c = pow(max(clamp(c, 0.0, 1.0) * uSlope + uOffset, 0.0), uPower);
      c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, uRSat);
      c = mix(c, vec3(0.6, 0.02, 0.02), uHurt * smoothstep(0.2, 0.75, length(d)));
      c += uFlash;
      c += (h(vUv * uRes + fract(uTime) * 100.0) - 0.5) * uGrain;
      c *= 1.0 - uFade;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`},aM={name:"SanitizeShader",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (c.r != c.r || c.g != c.g || c.b != c.b) c = vec4(0.0, 0.0, 0.0, 1.0);
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), 1.0); }`};function V0(s,t,e,n=0){let i=s.getDrawingBufferSize(new ct),r=new ln(i.x,i.y,{type:bn,samples:n}),a=new xh(s,r),o=new vh(t,e);a.addPass(o),a.addPass(new Er(aM));let l=new _a(new ct(i.x,i.y),1,.62,.8);a.addPass(l),a.addPass(new yh);let c=new Er(rM);a.addPass(c);let h=c.uniforms;return h.uRes.value.set(i.x,i.y),{composer:a,bloom:l,grade:h,renderPass:o,setSize(u,d,f){a.setPixelRatio(f),a.setSize(u,d),h.uRes.value.set(u*f,d*f)},render(u){h.uTime.value+=u,a.render(u)}}}var Ma={street:{slope:[.8143,.7951,1.2904],offset:[-.0353,.009,-.04],power:[1.171,1.1368,1.5],sat:1.609,clar:1},bridge:{slope:[.751,.9628,.75],offset:[-.0297,-.04,.0157],power:[1.161,1.2825,1.4753],sat:1,clar:1},castle:{slope:[1.1025,1.1213,.9725],offset:[-.04,-.0148,-.0244],power:[1.1297,1.2435,1.2387],sat:1,clar:1.6},lighthouse:{slope:[1.0586,.9552,1.308],offset:[.0211,-.0044,-.04],power:[.9118,.777,1.0823],sat:1.2468,clar:1},golem:{slope:[1.15,1.08,.94],offset:[-.02,-.03,.05],power:[.92,.72,.74],sat:1.45,clar:1.7},wizard:{slope:[.7923,.7568,.75],offset:[.0313,.03,.0252],power:[.9436,.9121,.7855],sat:1,clar:2}};Ma.base=(()=>{let s=Object.keys(Ma),t=s.length,e=(n,i)=>s.reduce((r,a)=>r+Ma[a][n][i],0)/t;return{slope:[0,1,2].map(n=>e("slope",n)),offset:[0,1,2].map(n=>e("offset",n)),power:[0,1,2].map(n=>e("power",n)),sat:s.reduce((n,i)=>n+Ma[i].sat,0)/t,clar:s.reduce((n,i)=>n+Ma[i].clar,0)/t}})();var oM={street:{hemi:1,moon:1,env:1,sky:5265608,ground:1450010,skyMul:1.9,skyTint:[.02,.03,.22],clouds:1.7},bridge:{hemi:.85,moon:.9,env:.9,sky:4214976,ground:924180,skyMul:.55,skyTint:[0,0,0],clouds:.3},castle:{hemi:1,moon:1,env:1,sky:5265608,ground:1316912,skyMul:.8,skyTint:[0,0,.02],clouds:.4},lighthouse:{hemi:4,moon:2.2,env:2.2,sky:10128639,ground:2759728,skyMul:2.6,skyTint:[.06,.12,.5],clouds:.8},golem:{hemi:4,moon:2,env:1.8,sky:9071871,ground:2758208,skyMul:2.2,skyTint:[.22,.13,.48],clouds:2.2},wizard:{hemi:2.2,moon:1.4,env:1.5,sky:6974719,ground:1579054,skyMul:1.4,skyTint:[.03,.03,.18],clouds:1},base:{hemi:1.3,moon:1.1,env:1.1,sky:6053068,ground:1450010,skyMul:1.4,skyTint:[.02,.02,.12],clouds:1.2}};function X0(s,t,e=0){if(e<-60)return{base:1};let n={};n.castle=(1-jt(-102,-86,t))*(1-jt(58,74,Math.abs(s))),n.golem=1-jt(38,60,Math.hypot(s+84,t+118)),n.lighthouse=1-jt(42,66,Math.hypot(s-168,t+36));let i=s>Jt.w0-20&&s<Jt.e0+20;n.bridge=i?1-jt(16,32,Math.abs(t-fe(s))):0,n.street=(1-jt(48,66,Math.max(Math.abs(s)*.9,Math.abs(t+12))))*(1-n.bridge*.8),n.wizard=jt(96,112,t)*(1-n.bridge),n.base=.12;let r=0;for(let a in n)r+=n[a];for(let a in n)n[a]/=r;return n}var $n={slope:[1,1,1],offset:[0,0,0],power:[1,1,1],sat:1,clar:1},Pd=!1;function q0(s,t,e,n,i){let r=X0(t,e,n),a={slope:[0,0,0],offset:[0,0,0],power:[0,0,0],sat:0,clar:0};for(let l in r){let c=Ma[l],h=r[l];for(let u=0;u<3;u++)a.slope[u]+=c.slope[u]*h,a.offset[u]+=c.offset[u]*h,a.power[u]+=c.power[u]*h;a.sat+=c.sat*h,a.clar+=c.clar*h}let o=Pd?1.6:1e3;Pd=!0;for(let l=0;l<3;l++)$n.slope[l]=Ee($n.slope[l],a.slope[l],o,i),$n.offset[l]=Ee($n.offset[l],a.offset[l],o,i),$n.power[l]=Ee($n.power[l],a.power[l],o,i);$n.sat=Ee($n.sat,a.sat,o,i),$n.clar=Ee($n.clar,a.clar,o,i),s.uSlope.value.fromArray($n.slope),s.uOffset.value.fromArray($n.offset),s.uPower.value.fromArray($n.power),s.uRSat.value=$n.sat,s.uClarity.value=$n.clar}var Jn={hemi:1,moon:1,env:1,sky:new pt(5265608),ground:new pt(1450010),skyMul:1,skyTint:[0,0,0],clouds:1},Rd=new pt,Cd=new pt,W0=new pt,Ld=!1;function Y0(s,t,e,n){let i=X0(s,t,e),r=0,a=0,o=0,l=0,c=0,h=[0,0,0];Rd.setRGB(0,0,0),Cd.setRGB(0,0,0);for(let f in i){let p=oM[f],g=i[f];r+=p.hemi*g,a+=p.moon*g,o+=p.env*g,l+=p.skyMul*g,c+=p.clouds*g;for(let m=0;m<3;m++)h[m]+=p.skyTint[m]*g;Rd.add(W0.set(p.sky).multiplyScalar(g)),Cd.add(W0.set(p.ground).multiplyScalar(g))}let u=Ld?1.2:1e3;Ld=!0,Jn.hemi=Ee(Jn.hemi,r,u,n),Jn.moon=Ee(Jn.moon,a,u,n),Jn.env=Ee(Jn.env,o,u,n),Jn.skyMul=Ee(Jn.skyMul,l,u,n),Jn.clouds=Ee(Jn.clouds,c,u,n);for(let f=0;f<3;f++)Jn.skyTint[f]=Ee(Jn.skyTint[f],h[f],u,n);let d=1-Math.exp(-u*n);return Jn.sky.lerp(Rd,d),Jn.ground.lerp(Cd,d),Jn}function Z0(){Pd=!1,Ld=!1}var _h=new pt(.035,.025,.12),ns={hemi:.24,moon:.95,env:.42,fog:.0036},lM=()=>new Promise(s=>setTimeout(s,0)),$0=[{name:"Basse",pr:.75,maxPr:1,lights:6,shadows:!1,msaa:0},{name:"Moyenne",pr:1,maxPr:1.5,lights:8,shadows:!1,msaa:2},{name:"Haute",pr:1.25,maxPr:2,lights:8,shadows:!0,msaa:4}],cM=`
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
}`,Mh=class{constructor(t,e=1){this.canvas=t,this.q=Math.max(0,Math.min(2,e)),this.Q=$0[this.q];let n=new Jc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0});n.toneMapping=mr,n.toneMappingExposure=.9,n.outputColorSpace=rn,n.shadowMap.enabled=this.Q.shadows,n.shadowMap.type=fr,this.renderer=n,this.prScale=1,this.scene=new Kr,this.scene.fog=new qa(_h.clone(),ns.fog),this.scene.background=_h.clone(),this.camera=new Bn(62,1,.3,2800),this.camera.position.set(Ki.x,8,Ki.z),this.time=0,this.frameMs=16,this.autoRes=!0,this.lightPool=[],this.flash=0}get pixelRatio(){return Math.max(.5,Math.min(this.Q.maxPr,window.devicePixelRatio||1)*this.prScale*(this.q===0?.8:1))}async load(t=()=>{}){let{renderer:e,scene:n}=this,i=0,r=22,a=async v=>{i++,t(Math.min(1,i/r),v),await lM()},{T:o,steps:l}=C0(e,t);for(let v of l)v(),await a("Peinture des pierres et des toits\u2026");let c=P0(o);this.T=o,this.M=c,await a("Pr\xE9paration des mat\xE9riaux\u2026"),e0(),await a("Sculpture des collines et de la gorge\u2026");let h=n0(o);n.add(h),this.roads=i0(c),n.add(this.roads),this.terrain=h,await a("Pavage des rues\u2026");let u=r0(_h);n.add(u.mesh),this.sky=u,this.meteors=new sh(u.uniforms);let d=l0(ts,_h);n.add(d.group),this.water=d,await a("Allumage des \xE9toiles\u2026");let f=new uo(5265608,1450010,ns.hemi);n.add(f);let p=new go(11056383,ns.moon);p.position.copy(ts.moon).multiplyScalar(160),n.add(p,p.target),p.shadow.mapSize.set(2048,2048);{let v=p.shadow.camera;v.left=-70,v.right=70,v.top=70,v.bottom=-70,v.near=10,v.far=400,p.shadow.bias=-6e-4,p.shadow.normalBias=.05}p.castShadow=this.Q.shadows,this.hemi=f,this.moon=p;{let v=new ua(e),b=new Kr,_=new Et(new Se(10,32,16),new De({side:cn,depthWrite:!1,uniforms:{uMoon:{value:ts.moon},uVortex:{value:ts.vortex},uEmber:{value:ts.ember}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:cM}));b.add(_);let E=v.fromScene(b,.02);n.environment=E.texture,n.environmentIntensity=ns.env,v.dispose()}this.fitLightPool(),await a("Pose des lanternes\u2026");let g=O0(n,c,o,this.q);this.world=g,g.details=H0(n,c,o,this.q,g.extras),await a("Construction de Brumeval\u2026");let m=Vo(g.extras.flowers,{size:.13,amp:.04,far:110}),x=Vo(g.extras.fireflies,{size:.17,amp:.9,far:170});n.add(m.points,x.points),this.motes=[m,x],this.sparks=new Go(1400,!1),this.smoke=new Go(700,!0),n.add(this.sparks.points,this.smoke.points),await a("R\xE9veil des lucioles\u2026"),this.post=V0(e,n,this.camera,this.Q.msaa),this.resize(),await a("Compilation des sortil\xE8ges\u2026");try{await e.compileAsync(n,this.camera)}catch{e.compile(n,this.camera)}return await a("Pr\xEAt"),this.ready=!0,g}fitLightPool(){for(;this.lightPool.length>this.Q.lights;)this.scene.remove(this.lightPool.pop());for(;this.lightPool.length<this.Q.lights;){let t=new mo(16755285,0,12,2);t.userData.src=null,this.scene.add(t),this.lightPool.push(t)}this._sorted=null}setQuality(t){this.q=Math.max(0,Math.min(2,t)),this.Q=$0[this.q];let e=this.renderer,n=this.Q.shadows;e.shadowMap.enabled!==n&&(e.shadowMap.enabled=n,this.moon.castShadow=n,this.scene.traverse(r=>{let a=r.material;if(a)for(let o of Array.isArray(a)?a:[a])o.needsUpdate=!0})),this.fitLightPool();let i=this.post.composer;for(let r of[i.renderTarget1,i.renderTarget2])r.samples!==this.Q.msaa&&(r.samples=this.Q.msaa,r.dispose());this.prScale=1,this.resize()}resize(){let t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),n=this.pixelRatio;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post&&this.post.setSize(t,e,n),this.viewH=e*n,this._lastPr=n}adaptResolution(t){if(!this.autoRes||(this.frameMs=this.frameMs*.95+t*1e3*.05,this._adaptT=(this._adaptT||0)+t,this._adaptT<2))return;this._adaptT=0;let e=this.prScale;this.frameMs>26&&e>.55?e-=.1:this.frameMs<15&&e<1&&(e+=.05),e=Math.round(e*100)/100,e!==this.prScale&&(this.prScale=e,this.resize())}snapLook(){Z0()}updateAmbience(t,e){let n=Y0(t.x,t.z,t.y,e),i=this.sky.uniforms;i.uZoneMul.value=n.skyMul,i.uZoneCloud.value=n.clouds,i.uZoneTint.value.fromArray(n.skyTint),!this.lightOverride&&(this.hemi.intensity=ns.hemi*n.hemi,this.moon.intensity=ns.moon*n.moon,this.scene.environmentIntensity=ns.env*n.env,this.hemi.color.copy(n.sky),this.hemi.groundColor.copy(n.ground))}updateLights(t){let e=this.lightPool,n=we.lights,i=this.time,r=t.x,a=t.y,o=t.z;if(!this._sorted||(this._sortT=(this._sortT||0)+1)%6===0){for(let u of n){let d=u.x-r,f=(u.y-a)*.6,p=u.z-o;u._d=Math.sqrt(d*d+f*f+p*p)/(u.prio||1)}this._sorted=n.filter(u=>u.on&&u._d<140).sort((u,d)=>u._d-d._d).slice(0,e.length+1)}let l=this._sorted,c=l.length>e.length?l[e.length]._d:1e9,h=new Set;for(let u of e){let d=u.userData.src;d&&l.indexOf(d)>=0&&l.indexOf(d)<e.length?h.add(d):u.userData.src=null}for(let u=0;u<Math.min(e.length,l.length);u++){let d=l[u];if(h.has(d))continue;let f=e.find(p=>!p.userData.src);if(!f)break;f.userData.src=d,h.add(d),f.position.set(d.x,d.y,d.z),f.color.copy(d.color),f.distance=d.range*1.4}for(let u of e){let d=u.userData.src;if(!d){u.intensity=0;continue}u.position.set(d.x,d.y,d.z),d.dynamic&&u.color.copy(d.color);let f=Math.min(1,Math.max(0,(c-d._d)/6)),p=d.flicker?1-d.flicker*(.5+.5*Math.sin(i*9.1+d.phase)*Math.sin(i*5.3+d.phase*1.7)):1;u.intensity=d.intensity*2.7*p*f,u.distance=d.range*1.4}}updateFires(t,e){let n=this.sparks,i=this.smoke;for(let r of we.fires){if(Math.hypot(r.x-e.x,r.z-e.z)>90||r.off)continue;r._acc=(r._acc||0)+t;let o=r.kind==="cauldron"?.1:.035;for(;r._acc>o;){r._acc-=o;let l=(Math.random()-.5)*.5,c=(Math.random()-.5)*.5;if(r.kind==="cauldron")n.emit(r.x+l*1.4,r.y,r.z+c*1.4,0,.3+Math.random()*.35,0,.7,.17,.16,.7,.32,{grow:.2}),Math.random()<.35&&i.emit(r.x+l,r.y+.2,r.z+c,0,.7,0,3.5,1.2,.12,.32,.22,{grow:.9,alpha:.5,drag:.3});else{let h=r.kind==="purple",u=h?.7:1,d=h?.3:.45+Math.random()*.2,f=h?1:.12;n.emit(r.x+l,r.y,r.z+c,l*.4,1.4+Math.random()*.8,c*.4,.55,.55,u,d,f,{grow:-.6}),Math.random()<.18&&n.emit(r.x+l,r.y+.3,r.z+c,(Math.random()-.5)*1.2,2.5+Math.random()*2,(Math.random()-.5)*1.2,1.4,.09,1,.6,.2,{drag:.5}),Math.random()<.15&&i.emit(r.x,r.y+.8,r.z,.2,1,.1,4,.9,.12,.11,.16,{grow:1.4,alpha:.7,drag:.2})}}}for(let r of we.smokes)Math.hypot(r.x-e.x,r.z-e.z)>110||(r._acc=(r._acc||Math.random())+t,r._acc>.45&&(r._acc=0,i.emit(r.x+(Math.random()-.5)*.3,r.y,r.z+(Math.random()-.5)*.3,.35,.9+Math.random()*.3,.15,6,1,.16,.16,.24,{grow:1.1,alpha:.55,drag:.1})))}update(t,e){this.time+=t;let n=this.time,i=this.camera;this.sky.mesh.position.copy(i.position),this.sky.uniforms.uTime.value=n,this.sky.uniforms.uFlash.value=this.flash,this.meteors.update(t),this.water.update(n);for(let a of this.world.extras.grassMats||[])a.userData.uTime&&(a.userData.uTime.value=n);let r=this.viewH/(2*Math.tan(Ms.degToRad(i.fov)/2));for(let a of this.motes)a.uniforms.uTime.value=n,a.uniforms.uScale.value=r;if(this.sparks.uniforms.uScale.value=r,this.smoke.uniforms.uScale.value=r,this.updateLights(e),this.updateAmbience(e,t),this.lookOn!==!1&&q0(this.post.grade,e.x,e.z,e.y,t),this.updateFires(t,e),this.sparks.update(t),this.smoke.update(t),this.Q.shadows){let a=this.moon,o=140/2048,l=Math.round(e.x/o)*o,c=Math.round(e.z/o)*o;a.target.position.set(l,e.y,c),a.position.set(l,e.y,c).addScaledVector(ts.moon,160)}_d.value=n;for(let a of we.anim)a(n,t)}render(t){this.post.render(t)}};var ee={};function j0(s){ee.cloth=As(new Ne({vertexColors:!0,roughness:.78,metalness:.04}),7373055,2.4,.42),ee.cloth.userData.key="charCloth",ee.metal=As(new Ne({vertexColors:!0,roughness:.32,metalness:.85,envMapIntensity:1.6}),8425727,2.2,.35),ee.metal.userData.key="charMetal",ee.glow=new be({vertexColors:!0}),ee.shade=new Ne({vertexColors:!0,roughness:.95,metalness:0,emissive:459534}),ee.shade.userData.key="shade",ee.shadeHull=new be({color:new pt(.3,.11,.85),side:cn});let t=i=>new ct(i,i);ee.wizRobe=As(new Ne({map:s.robe.map,normalMap:s.robe.normalMap,normalScale:t(2.2),roughness:.88,color:12108543,side:ze}),9082623,2.2,.55),ee.wizRobe.userData.key="wizRobe",ee.wizHat=As(new Ne({map:s.hat.map,normalMap:s.hat.normalMap,normalScale:t(2.6),roughness:.82,color:12897535,side:ze}),9082623,2.2,.6),ee.wizHat.userData.key="wizHat",ee.wizBeard=As(new Ne({map:s.beard.map,normalMap:s.beard.normalMap,normalScale:t(1.6),roughness:.9,color:15921919}),11056383,1.8,.7),ee.wizBeard.userData.key="wizBeard",ee.wizSkin=As(new Ne({map:hM(),roughness:.72,color:16777215}),9082623,2.6,.35),ee.wizSkin.userData.key="wizSkin",ee.wizWood=new Ne({map:s.bark.map,color:11569248,roughness:.7});let e=uM(),n=new Ne({map:s.rock.map,roughness:.9,metalness:.02,color:16777215,emissive:16777215});n.userData.uTime={value:0},n.userData.uPulse={value:.3},n.onBeforeCompile=i=>{i.uniforms.uTime=n.userData.uTime,i.uniforms.uPulse=n.userData.uPulse,i.uniforms.tVein={value:e},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTP; varying vec3 vTN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTP = position; vTN = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vTP; varying vec3 vTN; uniform float uTime, uPulse; uniform sampler2D tVein;
        vec4 triS(sampler2D t, vec3 p, vec3 w){ return texture2D(t, p.yz) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }`).replace("#include <map_fragment>",`
        vec3 tw = pow(abs(normalize(vTN)), vec3(4.0)); tw /= (tw.x + tw.y + tw.z);
        vec3 rockC = triS(map, vTP * 0.3, tw).rgb;
        diffuseColor.rgb *= rockC * 1.7;
        // plaques de mousse sombre (vert profond, reflets jaunes)
        float mossN = triS(map, vTP * 0.075 + 0.37, tw).g * 0.7 + triS(map, vTP * 0.21 + 0.11, tw).g * 0.3;
        // (valeurs lin\xE9aires de la texture : m\xE9diane \u2248 0,06)
        float mk = smoothstep(0.05, 0.06, mossN);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.025, 0.11, 0.02) * (0.6 + rockC.g * 7.0), mk * 0.95);
        float mossGlow = mk * (0.5 + rockC.g * 8.0);`).replace("#include <emissivemap_fragment>",`
        { vec3 vn = triS(tVein, vTP * 0.075, tw).rgb;
          float fl = 0.55 + 0.45 * sin(uTime * 3.0 - vTP.y * 0.9 + vTP.x * 0.4);
          vec3 em = vec3(0.02, 0.1, 0.8) * vn.g + vec3(0.18, 0.42, 1.6) * vn.r;
          totalEmissiveRadiance = em * uPulse * (0.6 + fl * 1.0) * 1.15 + vec3(0.006, 0.03, 0.004) * mossGlow * (1.0 - vn.g); }`)},n.customProgramCacheKey=()=>"golem2",ee.golem=n,ee.golemTeeth=new Ne({color:15260864,roughness:.4,emissive:3814440,emissiveIntensity:1})}function hM(){let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d"),i=Xe(21);n.fillStyle="#d8a28a",n.fillRect(0,0,512,256);for(let l=0;l<1100;l++){let c=i()*512,h=i()*256,u=2+i()*11;n.fillStyle=`rgba(${140+i()*70|0},${80+i()*45|0},${70+i()*35|0},${.05+i()*.09})`,n.beginPath(),n.arc(c,h,u,0,6.283),n.fill()}for(let l=0;l<40;l++)n.fillStyle=`rgba(120,70,50,${.1+i()*.15})`,n.beginPath(),n.arc(i()*512,i()*256*.6,1.5+i()*3,0,6.283),n.fill();n.lineCap="round";let r=(l,c,h=.55)=>{n.strokeStyle=`rgba(85,40,36,${h})`,n.lineWidth=c,n.beginPath(),n.moveTo(l[0][0],l[0][1]);for(let u=1;u<l.length;u++)n.lineTo(l[u][0],l[u][1]);n.stroke()},a=128;for(let l=0;l<5;l++){let c=66+l*7,h=[];for(let u=a-40;u<=a+40;u+=5)h.push([u,c+Math.sin(u*.16+l*1.3)*1.6+Math.abs(u-a)*.07]);r(h,1.7,.5)}for(let l of[-1,1])r([[a+l*4,104],[a+l*6,94]],1.6);for(let l of[-1,1]){for(let c=0;c<4;c++)r([[a+l*38,114+c*3],[a+l*(46+c*2),106+c*6]],1.3);r([[a+l*16,124],[a+l*29,128],[a+l*40,124]],1.8,.6),r([[a+l*18,130],[a+l*30,134],[a+l*38,131]],1.2,.4),r([[a+l*12,138],[a+l*20,156],[a+l*24,176]],2.4,.6),r([[a+l*46,140],[a+l*44,160]],1.5,.4)}let o=new Kn(e);return o.colorSpace=rn,o}function uM(){let t=Xe(77),e=(f,p,g)=>{let m=[];for(let b=0;b<f;b++)for(let _=0;_<f;_++)m.push([(_+.12+t()*.76)/f,(b+.12+t()*.76)/f]);let x=new Float32Array(512*512),v=Math.PI*2;for(let b=0;b<512;b++)for(let _=0;_<512;_++){let E=_/512,S=b/512,y=E+.03*Math.sin(v*(S*3+g))+.016*Math.sin(v*(E*5+S*2+g)),M=S+.03*Math.sin(v*(E*3+.7+g))+.016*Math.sin(v*(S*6-E*3+g)),R=Math.floor(y*f),w=Math.floor(M*f),T=9,C=9;for(let L=-1;L<=1;L++)for(let z=-1;z<=1;z++){let B=R+z,k=w+L,V=(B%f+f)%f,G=(k%f+f)%f,Y=m[G*f+V],$=Y[0]+(B-V)/f,_t=Y[1]+(k-G)/f,Pt=Math.hypot(y-$,M-_t);Pt<T?(C=T,T=Pt):Pt<C&&(C=Pt)}let F=(C-T)*512;x[b*512+_]=Math.max(0,1-F/p)}return x},n=e(7,4.4,0),i=e(15,2.6,.37),r=new Float32Array(512*512);for(let f=0;f<512*512;f++)r[f]=Math.max(n[f],i[f]*.32);let a=(f,p)=>{let g=new Float32Array(262144),m=new Float32Array(512*512),x=p*2+1;for(let v=0;v<512;v++){let b=0;for(let _=-p;_<=p;_++)b+=f[v*512+(_+512)%512];for(let _=0;_<512;_++)g[v*512+_]=b/x,b+=f[v*512+(_+p+1)%512]-f[v*512+(_-p+512)%512]}for(let v=0;v<512;v++){let b=0;for(let _=-p;_<=p;_++)b+=g[(_+512)%512*512+v];for(let _=0;_<512;_++)m[_*512+v]=b/x,b+=g[(_+p+1)%512*512+v]-g[(_-p+512)%512*512+v]}return m},o=a(a(r,5),4),l=document.createElement("canvas");l.width=l.height=512;let c=l.getContext("2d"),h=c.createImageData(512,512),u=h.data;for(let f=0;f<512*512;f++)u[f*4]=Math.min(255,Math.pow(r[f],1.6)*255),u[f*4+1]=Math.min(255,(o[f]*1.5+r[f]*.5)*255),u[f*4+2]=0,u[f*4+3]=255;c.putImageData(h,0,0);let d=new Kn(l);return d.wrapS=d.wrapT=zs,d}function ba(s,t,e,n=8,i=12){return _i(s.map(r=>new O(...r)),t,e,n,i)}function nn(s,t,e){let n=new Et(s,t);return n.castShadow=!0,e.add(n),n}function bh(s,t,e,n,i){let r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=Math.hypot(o,c);if(h<1e-4)continue;let u=Math.atan2(c,o),d=de((n-l)/(n-i),0,1),f=t*(.25+d)*(Math.sin(u*e+Math.sin(u*3+l*4)*1.4)*.7+Math.sin(u*e*2.3+1.7)*.3);r.setX(a,o*(1+f/h)),r.setZ(a,c*(1+f/h))}return s.computeVertexNormals(),s}function J0(s,t){let e=s.attributes.position;for(let n=0;n<e.count;n++){let i=e.getX(n),r=e.getY(n),a=e.getZ(n),o=t*(Math.sin(i*41+r*13)*Math.sin(a*37+r*11)+.5*Math.sin(r*57+i*23));e.setXYZ(n,i+o,r+o*.4,a-o)}return s.computeVertexNormals(),s}function dM(s){let t=s.hr,e=s.head.o;nn(new Se(t,32,20).scale(1,1.08,.98).translate(0,.19,0),ee.wizSkin,e),nn(new Se(.05,16,12).scale(.95,1.15,1.3).translate(0,.163,t*.97),ee.wizSkin,e);for(let h of[-1,1]){nn(new Se(.023,10,8).translate(h*.03,.143,t*.93),ee.wizSkin,e),nn(new Se(.052,12,10).scale(.42,1.2,.78).rotateY(h*.55).translate(h*t*1,.185,-.015),ee.wizSkin,e),nn(new Se(.03,10,8).scale(1.5,.55,.6).translate(h*.06,.19,t*.84),ee.wizSkin,e),nn(new Se(.03,10,8).scale(1.2,.75,.6).translate(h*.092,.152,t*.74),ee.wizSkin,e);let u=h*.06,d=.222,f=t*.84;s.head.add(ut.sph(.04,u,d,f,1,1.04,.74,14,10),13617858),s.head.add(ut.sph(.019,u,d-.002,f+.027,1,1,.5),8361904),s.head.add(ut.sph(.0095,u,d-.002,f+.033,1,1,.5),328968),s.head.add(ut.sph(.006,u+.008,d+.009,f+.036),16777215,"glow",2.4),nn(new Se(.046,14,8,0,Math.PI*2,0,Math.PI*.42).scale(1,.95,.78).rotateX(-.25).translate(u,d+.004,f-.002),ee.wizSkin,e);for(let p=0;p<4;p++){let g=p*.012;nn(ba([[h*(.02+g),.258+g*.3,t*.93],[h*(.07+g),.278+g*.6,t*.9],[h*(.115+g*1.4),.3+g*1.4,t*.74]],.014,.003,6,6),ee.wizBeard,e)}}for(let h of[-1,1])nn(ba([[h*.004,.134,t*1.01],[h*.055,.124,t*.99],[h*.1,.075,t*.86],[h*.115,0,t*.74]],.024,.005,8,10),ee.wizBeard,e);let n=[];for(let h=0;h<=14;h++){let u=-1.2+h/14*2.4,d=Math.abs(u),f=Math.sin(h*2.1)*.012,p=Math.sin(u)*t*.9,g=Math.cos(u)*t*.8+.012,m=.8-d*.22;n.push(ba([[p,.13-d*.04,g],[p*.98+f,0,g+.06],[p*.78-f,-.22*m/.8,.275-d*.05],[p*.52+f,-.46*m/.8,.295-d*.06],[p*.3-f,-.68*m/.8,.27-d*.05],[p*.18,-.8*m/.8,.24-d*.04]],.045-d*.01,.006,8,14))}for(let h of[-1,1])for(let u=0;u<3;u++){let d=u*.04;n.push(ba([[h*t*.93,.27-d*.3,-.02-d],[h*(.205+d*.2),.08,-.04-d],[h*(.2+d*.25),-.16,-.07-d],[h*(.18+d*.2),-.3-u*.03,-.09-d]],.038,.007,8,10))}for(let h=-2;h<=2;h++)n.push(ba([[h*.04,.3,-t*.86],[h*.06,.05,-.21],[h*.07,-.2,-.22],[h*.07,-.34,-.2]],.04,.008,8,10));nn(Ni(n.map(h=>h.toNonIndexed())),ee.wizBeard,e);let i=new ae;i.position.set(0,.065,-.01),i.rotation.set(-.1,0,.05),e.add(i);let r=ba([[0,.26,0],[0,.45,-.02],[.012,.64,-.06],[.05,.8,-.15],[.12,.88,-.3],[.2,.84,-.42],[.24,.76,-.47]],.215,.022,20,26);nn(J0(r,.011),ee.wizHat,i);{let h=new Yi(.15,.56,64,8),u=h.attributes.position;for(let f=0;f<u.count;f++){let p=u.getX(f),g=u.getY(f),m=Math.hypot(p,g),x=Math.atan2(g,p),v=de((m-.15)/.41,0,1);u.setXYZ(f,p,-.11*Math.pow(v,1.7)+.035*Math.sin(x*5+1)*v*v+.012*Math.sin(x*13)*v,g)}h.rotateX(Math.PI),h.computeVertexNormals();let d=h.attributes.position;for(let f=0;f<d.count;f++)d.setY(f,-d.getY(f));h.computeVertexNormals(),h.translate(0,.275,0),nn(J0(h,.006),ee.wizHat,i)}nn(new on(.214,.026,8,28).rotateX(Math.PI/2).translate(0,.295,0),new Ne({color:1449032,roughness:.7}),i);let a=bh(ut.lathe([[.2,.17],[.215,0],[.255,-.3],[.33,-.6],[.41,-.86],[.45,-.93]],48),.022,9,.17,-.93);nn(a,ee.wizRobe,s.hips.o);let o=bh(ut.lathe([[.065,.44],[.12,.41],[.2,.34],[.24,.2],[.245,.04],[.228,-.1],[.205,-.15]],40),.008,7,.44,-.15);nn(o,ee.wizRobe,s.chest.o),nn(new on(.085,.03,8,20).rotateX(Math.PI/2).translate(0,.43,0),ee.wizRobe,s.chest.o),s.hips.add(ut.tor(.218,.018,0,.1,0),3810326);for(let[h,u,d]of[[s.armL,s.elbowL,1],[s.armR,s.elbowR,-1]]){nn(bh(ut.lathe([[.088,.05],[.097,-.1],[.108,-.29]],20),.006,6,.05,-.29),ee.wizRobe,h.o),nn(bh(ut.lathe([[.095,.03],[.108,-.1],[.135,-.2],[.16,-.26]],24),.01,6,.03,-.26),ee.wizRobe,u.o);let f=u.o;nn(new Se(.044,12,10).scale(1.05,1.25,.55).translate(0,-.31,.012),ee.wizSkin,f);let p=d<0?1.25:.25;for(let g=0;g<4;g++){let m=-.03+g*.02,x=.052+(g===1||g===2?.01:0),v=new cr(.0105,x,3,6).translate(0,-x/2-.01,0).rotateX(p).translate(m,-.355,.012);nn(v,ee.wizSkin,f),nn(new Se(.0125,8,6).translate(m,-.352,.014),ee.wizSkin,f)}nn(new cr(.012,.045,3,6).translate(0,-.03,0).rotateZ(d*.9).rotateX(p*.6).translate(d*-.042,-.3,.025),ee.wizSkin,f)}let l=s.elbowR.o;nn(new gn(.013,.016,.56,8).translate(0,-.13,.035).rotateX(.08),ee.wizWood,l);let c=new Se(.068,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,.62,1.25);nn(c.rotateX(-Math.PI/2).translate(0,-.44,.06),ee.wizWood,l)}var Sh=new pt;function fM(s,t,e=1){let n=s.index?s.toNonIndexed():s;for(let a of Object.keys(n.attributes))a!=="position"&&a!=="normal"&&n.deleteAttribute(a);let i=n.attributes.position.count,r=new Float32Array(i*3);Sh.set(t);for(let a=0;a<i;a++)r[a*3]=Sh.r*e,r[a*3+1]=Sh.g*e,r[a*3+2]=Sh.b*e;return n.setAttribute("color",new ue(r,3)),n}var ut={sph:(s,t=0,e=0,n=0,i=1,r=1,a=1,o=12,l=9)=>new Se(s,o,l).scale(i,r,a).translate(t,e,n),cyl:(s,t,e,n=0,i=0,r=0,a=10)=>new gn(s,t,e,a).translate(n,i+e/2,r),box:(s,t,e,n=0,i=0,r=0)=>new mn(s,t,e).translate(n,i,r),cone:(s,t,e=0,n=0,i=0,r=10)=>new xn(s,t,r).translate(e,n+t/2,i),cap:(s,t,e=0,n=0,i=0)=>new cr(s,t,3,9).translate(e,n,i),lathe:(s,t=14)=>new qi((s[0][1]>s[s.length-1][1]?[...s].reverse():s).map(([e,n])=>new ct(e,n)),t),tor:(s,t,e=0,n=0,i=0,r=Math.PI*2)=>new on(s,t,6,16,r).rotateX(Math.PI/2).translate(e,n,i)},Dn=class{constructor(t,e=0,n=0,i=0){this.o=new ae,this.o.position.set(e,n,i),t.add(this.o),this.g={cloth:[],metal:[],glow:[],shade:[]}}add(t,e,n="cloth",i=1){return this.g[n].push(fM(t,e,n==="glow"?i:1)),this}build(){for(let t of Object.keys(this.g))if(this.g[t].length){let e=new Et(Ni(this.g[t]),ee[t]);if(e.castShadow=t!=="glow",this.o.add(e),t==="shade"){let n=e.geometry.clone(),i=n.attributes.position,r=n.attributes.normal;for(let a=0;a<i.count;a++)i.setXYZ(a,i.getX(a)+r.getX(a)*.024,i.getY(a)+r.getY(a)*.024,i.getZ(a)+r.getZ(a)*.024);this.o.add(new Et(n,ee.shadeHull))}}this.g=null}};function pM(s,{y:t=.2,z:e=.135,r:n=.05,spread:i=.068,iris:r=3828440,glow:a=!1}={}){for(let o of[-1,1]){let l=o*i;if(a){s.add(ut.sph(n*.7,l,t,e+n*.2,1,.7,.6),r,"glow",4);continue}s.add(ut.sph(n,l,t,e,1,1.12,.62),16184558),s.add(ut.sph(n*.64,l,t-n*.06,e+n*.36,1,1.1,.55),r),s.add(ut.sph(n*.36,l,t-n*.06,e+n*.55,1,1.1,.5),460556),s.add(ut.sph(n*.17,l+n*.26,t+n*.3,e+n*.66),16777215,"glow",2.2),s.add(ut.box(n*2.1,n*.35,n*.5,l,t+n*1.05,e+n*.1).rotateZ(o*-.08),2760728)}}var Id=class{constructor(t={}){this.root=new ae,this.body=new ae,this.body.scale.setScalar(t.scale||1),this.root.add(this.body);let e=(i,r,a,o)=>new Dn(i,r,a,o);this.hipY=t.hipY??.92,this.hips=e(this.body,0,this.hipY,0),this.legL=e(this.hips.o,.1,0,0),this.kneeL=e(this.legL.o,0,-.44,0),this.legR=e(this.hips.o,-.1,0,0),this.kneeR=e(this.legR.o,0,-.44,0),this.chest=e(this.hips.o,0,.26,0),this.head=e(this.chest.o,0,.3,0);let n=t.shoulder??.22;this.armL=e(this.chest.o,n,.2,0),this.elbowL=e(this.armL.o,0,-.28,0),this.armR=e(this.chest.o,-n,.2,0),this.elbowR=e(this.armR.o,0,-.28,0),this.cape=e(this.chest.o,0,.22,-.13),this.parts=[this.hips,this.legL,this.kneeL,this.legR,this.kneeR,this.chest,this.head,this.armL,this.elbowL,this.armR,this.elbowR,this.cape],this.t=Math.random()*10,this.phase=0,this.amp=0,this.action="idle",this.actionT=0,this.hitT=0,this.pose=t.pose||"stand",this.look=0,this.lookTarget=0}finish(){for(let t of this.parts)t.build();return this.root.traverse(t=>{t.isMesh&&(t.userData.char=this)}),this}std(t){let e=t.skin??15647648,n=t.pants??3814728,i=t.boots??2759958,r=t.shirt??5917296,a=t.sleeve??r,o=t.thick??1,l=t.belly??1;for(let[u,d]of[[this.legL,this.kneeL],[this.legR,this.kneeR]])t.noLegs||(u.add(ut.cap(.078*o,.3,0,-.21,0),n,t.legKind||"cloth"),d.add(ut.cap(.066*o,.3,0,-.2,0),n,t.legKind||"cloth")),d.add(ut.sph(.085,0,-.42,.045,.95,.6,1.45),i,t.bootKind||"cloth"),t.tallBoots&&d.add(ut.cyl(.078,.07,.24,0,-.42,0),i,t.bootKind||"cloth");t.noTorso||(this.hips.add(ut.sph(.17*o,0,.02,0,1.05*l,.7,.85*l),n,t.torsoKind||"cloth"),this.chest.add(ut.sph(.19*o,0,.08,0,1.08*l,1.35,.82*l),r,t.torsoKind||"cloth"),t.belt!==!1&&this.hips.add(ut.tor(.165*o*l,.025,0,.1,0),t.belt??4861984));for(let[u,d,f]of[[this.armL,this.elbowL,1],[this.armR,this.elbowR,-1]])u.add(ut.sph(.075*o,0,0,0),a,t.armKind||"cloth"),u.add(ut.cap(.062*o,.17,0,-.14,0),a,t.armKind||"cloth"),d.add(ut.cap(.055*o,.15,0,-.12,0),t.forearm??a,t.armKind||"cloth"),t.noHands||d.add(ut.sph(.058*(t.bigHands||1),0,-.27,.01,.9,1.1,.75),t.gloves??e,t.gloveKind||"cloth");let c=this.head,h=t.headR??.165;if(c.add(ut.cyl(.06,.07,.1,0,-.02,0),e),!t.noFace){c.add(ut.sph(h,0,.19,0,1,1.04,.98,16,12),e);for(let u of[-1,1])c.add(ut.sph(.035,u*h*.98,.18,-.005,.5,1,.8),e);c.add(ut.sph(t.noseR??.032,0,.16,h*.98,1,.9,1.15),t.noseColor??e),c.add(ut.box(.06,.012,.02,0,.09,h*.9),6957610),pM(c,{y:.215,z:h*.8,r:t.eyeR??.048,spread:t.eyeSpread??.066,iris:t.iris??3828440})}return this.hr=h,this.skin=e,this}hair(t,e="short"){let n=this.head,i=this.hr;if(e==="short")n.add(ut.sph(i*1.06,0,.23,-.02,1,.85,1.02,14,10),t);else if(e==="long")n.add(ut.sph(i*1.08,0,.22,-.03,1,.92,1.04,14,10),t),n.add(ut.cap(i*.75,.3,0,0,-.1).scale(1.15,1,.6),t);else if(e==="bun")n.add(ut.sph(i*1.05,0,.24,-.02,1,.82,1,14,10),t),n.add(ut.sph(.08,0,.36,-.1),t);else if(e==="bald")for(let r of[-1,1])n.add(ut.sph(.06,r*i*.85,.2,-.06,.5,.8,1),t);return this}beard(t,e=.18,n=.13){let i=this.head,r=this.hr;i.add(ut.cone(n,e,0,0,0,10).rotateX(Math.PI).scale(1,1,.6).translate(0,.12,r*.62),t);for(let a of[-1,1])i.add(ut.cap(.022,.07,a*.045,.125,r*.92).rotateZ(a*1.1),t);return this}setAction(t,e=0){this.action!==t&&(this.action=t,this.actionT=0,this.actionDur=e)}hit(){this.hitT=.3}update(t,e=0,n=!0){this.t+=t,this.actionT+=t;let i=this.t,r=Math.min(e,2.4);this.phase+=t*(r>.05?3.2+r*3:0),this.amp=Ee(this.amp,Math.min(1,r*1.2),10,t);let a=de(r-1,0,1),o=this.amp,l=Math.sin(this.phase),c=l*(.55+.25*a)*o,h=this.legL.o.rotation,u=this.legR.o.rotation,d=this.kneeL.o.rotation,f=this.kneeR.o.rotation,p=this.armL.o.rotation,g=this.armR.o.rotation,m=this.elbowL.o.rotation,x=this.elbowR.o.rotation,v=this.chest.o.rotation,b=this.head.o.rotation;h.set(-c,0,0),u.set(c,0,0),d.x=Math.max(0,Math.sin(this.phase-1.1))*(.9+a*.6)*o,f.x=Math.max(0,Math.sin(this.phase+Math.PI-1.1))*(.9+a*.6)*o,p.set(c*.8,0,.08),g.set(-c*.8,0,-.08),m.set(-.15-a*.9*o,0,0),x.set(-.15-a*.9*o,0,0),this.hips.o.position.y=this.hipY+Math.abs(Math.cos(this.phase))*.045*o-.03*o,v.set(.06*a*o+Math.sin(i*1.8)*.012,Math.sin(this.phase)*.08*o,0),this.chest.o.scale.set(1,1+Math.sin(i*2)*.012,1),this.look=Ee(this.look,this.lookTarget,5,t),b.set(Math.sin(i*.7)*.03,this.look+Math.sin(i*.43)*.08*(1-o),0),this.cape.o.rotation.set(.12+o*(.25+a*.35)+Math.sin(i*3+this.phase)*.04,0,0),n||(h.x=-.5,u.x=.3,d.x=.9,f.x=.6,p.z=.5,g.z=-.5);let _=this.actionT;switch(this.action){case"talk":g.x=-.55+Math.sin(i*3.1)*.25,g.z=-.25,x.x=-.7,b.x+=Math.sin(i*6)*.05;break;case"wave":g.x=-.2,g.z=-2.4+Math.sin(i*8)*.25,x.x=-.3;break;case"stir":{let E=i%9,S=jt(6.6,7,E)*(1-jt(8.3,8.7,E));g.x=te(-.95+Math.sin(i*2.4)*.15,-1.18,S),g.z=te(-.15+Math.cos(i*2.4)*.3,-.6,S),x.x=te(-.6,-1.95,S),v.x+=.12*(1-S),b.x+=.15-.32*S,p.x=-.3,m.x=-.6,this.tasting=S>.6;break}case"hammer":{let E=Math.abs(Math.sin(i*2.6));g.x=-2.4+E*1.9,x.x=-.4,v.x+=.1,p.x=-.5,m.x=-.7;break}case"lute":p.x=-.9,p.z=.5,m.x=-1.3,m.y=-.6,g.x=-.45,g.z=.35,x.x=-1+Math.sin(i*9)*.18,b.z=Math.sin(i*2)*.08;break;case"lantern":p.x=-1.15,m.x=-.3;break;case"feed":p.x=-.6,m.x=-1;{let E=i*.8%1;g.x=E<.3?-1.2*(E/.3):-1.2+(E-.3)*1.7,x.x=-.3}break;case"guard":g.x=-.35,x.x=-1.2,p.x=-.4,m.x=-.9;break;case"cane":g.x=-.35,x.x=-.45,v.x+=.2,b.x-=.15;break;case"fish":g.x=-1,p.x=-1,x.x=-.3,m.x=-.3,g.z=.2,p.z=-.2;break;case"cast":{let E=Math.min(1,_/.12),S=_>.25?Math.min(1,(_-.25)/.25):0;g.x=te(g.x,-1.6,E*(1-S)),x.x=te(x.x,-.1,E*(1-S)),v.y-=.25*E*(1-S),_>.5&&(this.action="idle");break}case"cast2":{let E=Math.min(1,_/.18),S=_>.45?Math.min(1,(_-.45)/.3):0;g.x=te(g.x,-2.6,E*(1-S)),p.x=te(p.x,-1.4,E*(1-S)),_>.75&&(this.action="idle");break}case"cheer":g.z=-2.6,p.z=2.6,x.x=-.2,m.x=-.2,_>1.5&&(this.action="idle");break;case"kneel":this.hips.o.position.y=this.hipY-.35,h.x=-1.4,d.x=1.5,u.x=.3,f.x=1.9,v.x+=.2;break;default:break}this.pose==="sit"&&(this.hips.o.position.y=this.hipY-.42,h.x=-1.45,u.x=-1.45,d.x=1.5,f.x=1.5),this.roll!=null&&(h.x=-.9,u.x=.7,d.x=1.1,f.x=.5,p.x=.9,g.x=.7,m.x=-.2,x.x=-.3,v.x+=.6,b.x-=.3,this.hips.o.position.y=this.hipY-.14),this.hitT>0&&(this.hitT-=t,v.x-=this.hitT*1.2)}};function mM(s,t=6994175){s.add(ut.cyl(.022,.028,1.55,0,-.95,.02),4861984),s.add(ut.tor(.05,.015,0,.55,.02),12095560,"metal");for(let e=0;e<3;e++)s.add(ut.cone(.025,.14,Math.cos(e*2.1)*.045,.56,.02+Math.sin(e*2.1)*.045,5).rotateZ(Math.cos(e*2.1)*.2),4861984);s.add(new jn(.075,0).scale(1,1.6,1).translate(0,.72,.02),t,"glow",2.1)}var gM={player(s){s.std({skin:15779492,pants:2894396,boots:2759700,shirt:3424362,sleeve:3029080,belt:5913120,iris:2797823,tallBoots:!0}),s.hair(2760218,"short"),s.head.add(ut.sph(s.hr*1.22,0,.21,-.035,1,1.05,1.08,14,10).translate(0,0,0),2435912),s.head.add(ut.cone(.07,.16,0,.36,-.15,8).rotateX(-.9),2435912),s.chest.add(ut.tor(.17,.05,0,.2,0),9054770),s.chest.add(ut.box(.1,.22,.04,.05,.25,.14).rotateZ(.15),9054770),s.cape.add(ut.box(.5,.95,.04,0,-.45,-.02).scale(1,1,1),2831718),s.cape.add(ut.box(.46,.92,.02,0,-.45,.01),4860490),s.cape.add(ut.box(.52,.05,.05,0,-.93,-.02),13148240,"metal");{let t=[];for(let e=0;e<=16;e++){let n=.938+4.407*e/16;t.push(new ct(Math.cos(n)*.11,Math.sin(n)*.11))}for(let e=0;e<=16;e++){let n=4.88-3.477*e/16;t.push(new ct(.05+Math.cos(n)*.09,Math.sin(n)*.09))}s.cape.add(new ur(new Xn(t)).rotateZ(.5).rotateY(Math.PI).translate(0,-.33,-.046),12569343,"glow",.95)}s.hips.add(ut.box(.1,.12,.06,.15,0,.12),5913120),mM(s.elbowR,8046847),s.staffTip=new pn,s.staffTip.position.set(0,.72,.02),s.elbowR.o.add(s.staffTip)},zephyrin(s){s.std({skin:14197386,pants:1844328,boots:2759700,shirt:2042488,sleeve:2042488,belt:4861984,noLegs:!0,noFace:!0,noHands:!0,headR:.17}),dM(s)},berthe(s){s.std({skin:15317140,pants:4872754,boots:3811352,shirt:6978110,sleeve:14207144,belt:5913122,belly:1.25,noLegs:!0,iris:5933626,noseR:.038}),s.hips.add(ut.lathe([[0,.12],[.24,.1],[.3,-.2],[.36,-.6],[.4,-.9]],14),5925428),s.hips.add(ut.box(.36,.62,.04,0,-.32,.27).rotateX(-.12),15656144),s.hair(9067060,"bun"),s.head.add(ut.sph(s.hr*1.12,0,.25,-.02,1,.72,1.05,14,8),11548728),s.head.add(ut.cone(.06,.12,0,.18,-.2,6).rotateX(-2.2),11548728),s.elbowL.add(ut.cyl(.13,.1,.13,0,-.42,.08,10),10121280),s.elbowL.add(ut.tor(.11,.012,0,-.29,.08).rotateZ(Math.PI/2),10121280),s.elbowL.add(ut.sph(.09,0,-.29,.08,1,.4,1),14205040)},gaspard(s){s.std({skin:13011558,pants:3813416,boots:2233870,shirt:6974066,sleeve:13011558,forearm:13011558,belt:2759184,thick:1.3,bigHands:1.3,iris:6965802,noseR:.042}),s.hair(3810324,"bald"),s.beard(3810324,.16,.14),s.chest.add(ut.box(.34,.62,.05,0,-.08,.2),5912608),s.hips.add(ut.box(.34,.4,.05,0,-.2,.2),5912608),s.elbowR.add(ut.cyl(.018,.02,.42,0,-.5,.05).rotateX(-.2),6965802),s.elbowR.add(ut.box(.2,.09,.09,0,-.34,.28),3158586,"metal")},lucien(s){s.std({skin:15845542,pants:13148224,boots:4860440,shirt:10103358,sleeve:11548752,belt:3809296,iris:3836522,tallBoots:!0}),s.hair(14198856,"long"),s.head.add(ut.sph(s.hr*1.1,.02,.3,0,1.15,.5,1.05),2976330),s.head.add(ut.cap(.02,.3,-.12,.42,-.05).rotateZ(.9),14170682),s.chest.add(ut.box(.4,.04,.3,0,.2,0),15259832),s.chest.add(ut.sph(.17,.02,-.08,.22,1,1.3,.45),10118192),s.chest.add(ut.box(.05,.42,.04,.13,.22,.24).rotateZ(-.6),6963232),s.chest.add(ut.sph(.04,.02,-.06,.3),1707528)},margot(s){s.std({skin:15385250,pants:3813448,boots:2760216,shirt:5913194,sleeve:5913194,belt:2760216,noLegs:!0,iris:8018592,noseR:.04}),s.hips.add(ut.lathe([[0,.12],[.2,.1],[.27,-.3],[.34,-.7],[.38,-.9]],14),3813448),s.chest.add(ut.lathe([[.1,.36],[.25,.24],[.28,.02],[.24,-.1]],12),8014474),s.hair(13158608,"bun");for(let t of[-1,1])s.head.add(new on(.048,.007,6,16).translate(t*.066,.212,s.hr*.98),13676640,"metal");s.elbowR.add(ut.cyl(.018,.02,.95,0,-1.02,.04),5913122),s.elbowR.add(ut.tor(.05,.018,0,-.06,.04,Math.PI).rotateZ(Math.PI/2),5913122)},ysolde(s){s.std({skin:15778464,pants:2765888,boots:1972760,shirt:2775662,sleeve:2775662,belt:3811866,iris:2792112,tallBoots:!0}),s.hips.add(ut.lathe([[0,.12],[.2,.1],[.24,-.25],[.3,-.55]],14),2313824),s.hair(12077604,"long");for(let t=0;t<5;t++)s.head.add(ut.sph(.045-t*.004,0,.1-t*.08,-.17-t*.01),12077604);s.head.add(ut.cyl(.17,.18,.08,0,.3,0,14),1712696),s.head.add(ut.box(.2,.02,.12,0,.31,.16),1053727),s.elbowL.add(ut.cyl(.004,.004,.1,0,-.34,.02),2236962,"metal"),s.elbowL.add(ut.box(.12,.16,.12,0,-.48,.02),16760944,"glow",3.5),s.elbowL.add(ut.cone(.1,.07,0,-.4,.02,4).rotateY(Math.PI/4),2763306,"metal")},aldric(s){s.std({skin:14198920,pants:8028302,boots:5922922,shirt:9080992,sleeve:9080992,gloves:5922922,belt:3811866,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.15,iris:6978208}),s.hair(12105920,"short"),s.head.add(ut.sph(s.hr*1.15,0,.24,-.01,1,.82,1.05,14,8),9080992,"metal"),s.head.add(ut.cap(.015,.3,0,.46,-.05).rotateX(-.8),12595258);for(let t of[-1,1])s.head.add(ut.cap(.02,.09,t*.05,.13,s.hr*.93).rotateZ(t*1.25),13684952);s.chest.add(ut.box(.34,.5,.03,0,-.02,.17),2375802),s.chest.add(ut.sph(.05,0,.1,.19,1,1,.3),15257712,"metal");for(let t of[-1,1])s.chest.add(ut.sph(.11,t*.24,.24,0,1.1,.8,1),10133680,"metal");s.elbowR.add(ut.box(.05,.95,.015,0,-.85,.04),13159640,"metal"),s.elbowR.add(ut.box(.22,.03,.04,0,-.33,.04),8018474,"metal"),s.elbowL.add(new gn(.28,.28,.04,14).rotateZ(Math.PI/2).translate(.09,-.16,.04),2375802),s.elbowL.add(new on(.28,.022,6,18).rotateY(Math.PI/2).translate(.1,-.16,.04),11580608,"metal"),s.elbowL.add(ut.sph(.06,.12,-.16,.04,.4,1,1),15257712,"metal")},tobias(s){s.std({skin:13802098,pants:3820122,boots:1973794,shirt:14200880,sleeve:14200880,belt:3811866,iris:4876938,noseR:.045}),s.beard(9079440,.08,.13),s.head.add(ut.cyl(.2,.17,.14,0,.27,0,14),14200880),s.head.add(ut.cyl(.32,.32,.02,0,.27,-.02,16).rotateX(-.12),13148200),s.elbowR.add(ut.cyl(.012,.02,2.4,0,-.3,.2).rotateX(1.1),6965802)},sentinel(s){s.std({skin:9080992,pants:6975616,boots:4870240,shirt:8028304,sleeve:8028304,gloves:4870240,belt:2763322,legKind:"metal",armKind:"metal",torsoKind:"metal",bootKind:"metal",gloveKind:"metal",thick:1.2,iris:7002367}),s.head.add(ut.sph(s.hr*1.2,0,.2,0,1,1.12,1.05,14,10),8028304,"metal"),s.head.add(ut.box(.2,.03,.04,0,.215,s.hr*1.1),7002367,"glow",4),s.head.add(ut.cone(.03,.25,0,.38,0),3828440),s.chest.add(ut.box(.38,.6,.03,0,-.1,.18),2046602),s.chest.add(ut.sph(.06,0,.08,.2,1,1,.3),10148095,"glow",2.5),s.elbowR.add(ut.cyl(.02,.02,2.4,0,-1.2,.05),5914672),s.elbowR.add(ut.cone(.05,.25,0,1.2,.05,6),13160672,"metal")},villager(s,t=0){let e=Xe(t*31+7),n=[6965818,3824234,8010314,4876858,5917306,9071162],i=[15780008,14263422,11565654,15382678];s.std({skin:i[Math.floor(e()*4)],shirt:n[Math.floor(e()*6)],pants:n[Math.floor(e()*6)],sleeve:void 0,iris:[3828440,5933626,6965802][t%3]}),s.hair([2760218,9067060,14198856,5913130][Math.floor(e()*4)],e()<.5?"short":"long"),e()<.5&&s.head.add(ut.cyl(.15,.18,.1,0,.3,0,12),5917242)}};function Ch(s,t=0,e=1){let n={scale:e};s==="zephyrin"&&(n.scale=.95),s==="sentinel"&&(n.scale=1.18),s==="margot"&&(n.scale=.9),s==="gaspard"&&(n.scale=1.08);let i=new Id(n);return gM[s](i,t),i.finish(),i.kind=s,i}var Eh=class{constructor(t=15920352){this.root=new ae;let e=new Dn(this.root,0,.3,0);e.add(ut.sph(.2,0,0,0,1,.85,1.2),t),e.add(ut.cone(.1,.2,0,.05,-.22,6).rotateX(-.7),t),this.head=new Dn(e.o,0,.16,.18),this.head.add(ut.sph(.09,0,.05,0),t),this.head.add(ut.cone(.03,.07,0,.03,.09,5).rotateX(Math.PI/2),15769632),this.head.add(ut.box(.03,.07,.09,0,.14,0),13639712),this.head.add(ut.sph(.025,0,-.03,.08),13639712);for(let n of[-1,1])this.head.add(ut.sph(.018,n*.06,.08,.05),328965),this.head.add(ut.sph(.007,n*.068,.088,.065),16777215,"glow",2);this.wings=[new Dn(e.o,.17,.02,0),new Dn(e.o,-.17,.02,0)];for(let n of this.wings)n.add(ut.sph(.12,0,-.02,-.02,.3,.7,1.1),t);this.legs=[new Dn(this.root,.07,.17,0),new Dn(this.root,-.07,.17,0)];for(let n of this.legs)n.add(ut.cyl(.012,.012,.17,0,-.17,0,5),15769632),n.add(ut.box(.08,.01,.1,0,-.17,.03),15769632);for(let n of[e,this.head,...this.wings,...this.legs])n.build();this.body=e,this.t=Math.random()*10,this.peck=0,this.flap=0}update(t,e){this.t+=t;let n=this.t;e<.1&&Math.sin(n*.9+this.t*.01)>.7?this.peck=Math.min(1,this.peck+t*6):this.peck=Math.max(0,this.peck-t*6),this.head.o.rotation.x=this.peck*1.1+Math.sin(n*7)*.05,this.head.o.position.z=.18+this.peck*.06;let i=n*(e>.1?14:0);this.legs[0].o.rotation.x=Math.sin(i)*.6*Math.min(1,e),this.legs[1].o.rotation.x=-Math.sin(i)*.6*Math.min(1,e),this.flap=Ee(this.flap,e>2?1:0,8,t),this.wings[0].o.rotation.z=-this.flap*(.6+Math.sin(n*30)*.5),this.wings[1].o.rotation.z=this.flap*(.6+Math.sin(n*30)*.5),this.body.o.position.y=.3+Math.abs(Math.sin(i))*.03}},wh=class{constructor(){this.root=new ae;let t=5920870,e=14210256,n=new Dn(this.root,0,0,0);n.add(ut.sph(.16,0,.2,-.05,1,1.15,1.25),t),n.add(ut.sph(.1,0,.19,.1,1,1.2,.6),e);for(let a of[-1,1])n.add(ut.cap(.04,.12,a*.06,.1,.14),t),n.add(ut.sph(.06,a*.1,.06,-.12,1,.6,1.4),t);this.head=new Dn(n.o,0,.42,.06);let i=this.head;i.add(ut.sph(.12,0,0,0,1.1,.95,1),t);for(let a of[-1,1]){i.add(ut.cone(.05,.09,a*.07,.06,-.01,4).rotateZ(-a*.3),t),i.add(ut.sph(.033,a*.045,.01,.1,1,1.2,.6),13166656,"glow",1.4),i.add(ut.sph(.013,a*.045,.01,.12,.5,1.4,.5),328965);for(let o of[-1,1])i.add(ut.box(.12,.004,.004,a*.08,-.03+o*.012,.1).rotateZ(a*o*.12),15658734)}i.add(ut.sph(.016,0,-.025,.115),14191258),this.tail=new Dn(n.o,0,.12,-.22);let r=[new O(0,0,0),new O(.05,.08,-.12),new O(.12,.25,-.1),new O(.1,.38,.02)];this.tail.add(_i(r,.035,.02,6,10),t);for(let a of[n,this.head,this.tail])a.build();this.t=0}update(t){this.t+=t,this.tail.o.rotation.z=Math.sin(this.t*2)*.35,this.head.o.rotation.y=Math.sin(this.t*.6)*.4}},Th=class{constructor(t=!1){this.root=new ae;let e=t?1.6:1,n=new Dn(this.root,0,0,0),i=[[0,1.52],[.2,1.48],[.3,1.1],[.38,.6],[.5,.12]];n.add(ut.lathe(i,12),1183262,"shade");let r=Xe(t?31:17);for(let o=0;o<11;o++){let l=o/11*Math.PI*2+r()*.3,c=.5+r()*.45;n.add(new xn(.085,c,4).rotateX(Math.PI).rotateZ((r()-.5)*.5).translate(Math.sin(l)*.44,.12-c/2,Math.cos(l)*.44),920088,"shade")}let a=ut.lathe([[0,2.28],[.07,2.12],[.19,1.95],[.27,1.76],[.29,1.58],[.25,1.45],[.32,1.36]],12);{let o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getY(l);c>1.85&&o.setZ(l,o.getZ(l)-(c-1.85)*.9)}a.computeVertexNormals()}n.add(a,1511974,"shade"),n.add(ut.sph(.17,0,1.67,.13,1,1.2,.55),0,"glow",1);for(let o of[-.065,.065])n.add(ut.sph(.034,o,1.7,.215,1.35,.75,.5),t?16738874:11569919,"glow",5);this.arms=[new Dn(n.o,.32,1.35,.05),new Dn(n.o,-.32,1.35,.05)];for(let[o,l]of this.arms.entries()){l.add(ut.cap(.06,.5,0,-.3,0),1446438,"shade");for(let c=0;c<3;c++)l.add(new xn(.02,.2,4).rotateX(Math.PI).rotateZ((c-1)*.25).translate((c-1)*.045,-.68,.03),10124031,"glow",1.4);l.o.rotation.z=o===0?.3:-.3}for(let o of[n,...this.arms])o.build();this.body=n,this.root.scale.setScalar(e),this.t=Math.random()*10,this.attackT=0}update(t,e){this.t+=t,this.body.o.position.y=.35+Math.sin(this.t*2.2)*.12,this.body.o.rotation.z=Math.sin(this.t*1.3)*.05,this.attackT=Ee(this.attackT,e?1:0,10,t),this.arms[0].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3)*.15,this.arms[1].o.rotation.x=-this.attackT*1.6+Math.sin(this.t*3+1)*.15}},Ah=class{constructor(t=7012304){this.root=new ae;let e=new Dn(this.root,0,0,0);e.add(ut.sph(.16,0,0,0,1,1,1,12,9),t,"glow",4),e.add(ut.sph(.26,0,0,0,1,1,1,10,8),t,"glow",.6),e.build(),this.orbs=[];for(let n=0;n<3;n++){let i=new Dn(this.root);i.add(ut.sph(.05),t,"glow",3),i.build(),this.orbs.push(i.o)}this.t=Math.random()*10,this.color=new pt(t)}update(t){this.t+=t,this.orbs.forEach((e,n)=>{let i=this.t*3+n*2.1;e.position.set(Math.cos(i)*.42,Math.sin(this.t*2+n)*.2,Math.sin(i)*.42)})}};function Ks(s,t,e){let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function K0(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),a=s-n,o=t-i,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,d)=>h+(u-h)*d;return c(c(c(Ks(n,i,r),Ks(n+1,i,r),a),c(Ks(n,i+1,r),Ks(n+1,i+1,r),a),o),c(c(Ks(n,i,r+1),Ks(n+1,i,r+1),a),c(Ks(n,i+1,r+1),Ks(n+1,i+1,r+1),a),o),l)}function Mn(s,t,e,{amp:n=.12,freq:i=1.4,seed:r=1,detail:a=3,flatTop:o=0}={}){let l=new je(1,a);l.deleteAttribute("uv"),l.deleteAttribute("normal"),l=u0(l);let c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=c.getZ(h),p=K0(u*i+r*7.13,d*i+r*1.7,f*i)-.5,g=K0(u*i*2.9+3.3,d*i*2.9+r,f*i*2.9+1.1)-.5,m=1+(p+g*.4)*n*2;o&&d>1-o&&(d=1-o+(d-(1-o))*.35),c.setXYZ(h,u*m*s,d*m*t,f*m*e)}return l.computeVertexNormals(),l.setAttribute("uv",new ue(new Float32Array(c.count*2),2)),l}var is=(s,t,e,n,i=0,r=0,a=0)=>s.rotateX(i).rotateY(r).rotateZ(a).translate(t,e,n),Rh=class{constructor(){this.root=new ae,this.rise=new ae,this.root.add(this.rise);let t=[],e=g=>t.push(g),n=new ae;n.position.set(0,8,0),this.rise.add(n),this.head=n;let i=[Mn(4.7,5.6,4.3,{amp:.07,freq:1.1,seed:3,detail:4,flatTop:.25}).translate(0,.4,-.2),is(Mn(2.7,1,1.25,{amp:.12,seed:4,detail:3}),-2,1.6,3.5,0,.18,-.32),is(Mn(2.7,1,1.25,{amp:.12,seed:5,detail:3}),2,1.6,3.5,0,-.18,.32),is(Mn(1.3,1.2,1,{amp:.1,seed:6,detail:3}),0,-.35,4.2),is(Mn(1.5,1.15,1.05,{amp:.1,seed:7,detail:2}),-2.7,-.55,2.95),is(Mn(1.5,1.15,1.05,{amp:.1,seed:8,detail:2}),2.7,-.55,2.95),is(Mn(2.7,.95,1.2,{amp:.1,seed:9,detail:3}),0,-1.7,3.55),is(Mn(3.4,1.7,2.9,{amp:.1,seed:10,detail:3}),0,-3.7,2),is(Mn(1.6,2.4,1.2,{amp:.15,seed:11,detail:2}),-4.6,.6,-.3,0,0,.15),is(Mn(1.6,2.4,1.2,{amp:.15,seed:12,detail:2}),4.6,.6,-.3,0,0,-.15)],r=new Et(Ni(i),ee.golem);r.castShadow=!0,r.receiveShadow=!0,n.add(r);let a=new be({color:new pt(2.4,2.6,3.2)}),o=new be({color:131592}),l=new be({color:1713206});this.eyes=[];for(let g of[-1,1]){let m=new Et(new Se(1.3,16,10),o);m.scale.set(1.25,.62,.5),m.rotation.z=g*.3,m.position.set(g*2.05,.72,3.85),n.add(m);let x=new Et(new Se(.8,18,12),a.clone());x.scale.set(1.25,.65,.5),x.rotation.z=g*.3,x.position.set(g*2.05,.7,4.22),n.add(x);let v=new Et(new Se(.34,12,8),l);v.position.set(-g*.12,-.04,.66),x.add(v),this.eyes.push(x)}for(let g of[-1,1]){let m=new Et(new Se(.32,10,8),o);m.scale.set(1.2,.7,.8),m.position.set(g*.55,-.95,4.85),n.add(m)}let c=new Et(new Se(1,20,10).scale(2.55,.62,.75),o);c.position.set(0,-2.55,3.85),n.add(c),this.mouth=c;let h=[];for(let g=0;g<11;g++){let m=-2.15+g*.43,x=g===2||g===8,v=x?1.15:.62+g%2*.1,b=x?.34:.24;h.push(new xn(b,v,6).rotateX(Math.PI).translate(m,-2.02-v/2,4.5-m*m*.07))}for(let g=0;g<9;g++){let m=-1.75+g*.44,x=g===1||g===7,v=x?.9:.5,b=x?.3:.22;h.push(new xn(b,v,6).translate(m,-3.1+v/2,4.42-m*m*.07))}n.add(new Et(Ni(h),ee.golemTeeth));let u=[Mn(7.8,6.6,4.8,{amp:.1,freq:.9,seed:13,detail:3}).translate(0,-3.2,-1.7),Mn(3.5,3,3.1,{amp:.1,seed:14,detail:3}).translate(0,2.4,-.7),Mn(3.7,3.3,3.5,{amp:.12,seed:15,detail:3}).translate(-9.3,1.9,-2),Mn(3.7,3.3,3.5,{amp:.12,seed:16,detail:3}).translate(9.3,1.9,-2)],d=new Et(Ni(u),ee.golem);d.castShadow=!0,this.rise.add(d),this.hands=[];for(let g of[-1,1]){let m=new ae;m.position.set(g*10.5,1.5,-1),this.rise.add(m);let x=new Et(Ni([Mn(2.05,4.9,2.05,{amp:.12,seed:20+g,detail:3}).translate(0,-4.3,0),Mn(2,2,2,{amp:.1,seed:22+g,detail:2}).translate(0,-8.4,0)]),ee.golem);x.castShadow=!0,m.add(x);let v=new ae;v.position.set(0,-8.5,0),m.add(v);let b=new Et(Mn(1.9,4.6,1.9,{amp:.12,seed:30+g,detail:3}).translate(0,-4.1,0),ee.golem);b.castShadow=!0,v.add(b);let _=new ae;_.position.set(0,-8.5,0),v.add(_);let E=new Et(Ni([Mn(2.55,1.15,2.35,{amp:.1,seed:40+g,detail:3}).translate(0,-.2,.5),is(Mn(.75,1.3,.75,{amp:.12,seed:44+g,detail:2}),g*2.35,-.45,1.1,.6,0,g*.7)]),ee.golem);E.castShadow=!0,_.add(E);let S=[];for(let y=0;y<4;y++){let M=_,R=[];for(let w=0;w<3;w++){let T=new ae;T.position.set(w===0?-1.65+y*1.1:0,w===0?0:-1.25,w===0?1.7:0),M.add(T);let C=w===2?.56:.66,F=new Et(Mn(C,.86,C,{amp:.1,seed:50+y*3+w,detail:2}).translate(0,-.6,0),ee.golem);F.castShadow=w===0,T.add(F),R.push(T),M=T}S.push(R)}this.hands.push({arm:m,fore:v,hand:_,fingers:S,side:g})}let f=new be({color:new pt(1.2,2.4,5)});this.crystals=[];let p=(g,m,x,v,b=1)=>{let _=new Et(new jn(.9*b,0),f.clone());return _.scale.set(1,1.6,1),_.position.set(m,x,v),g.add(_),this.crystals.push({mesh:_,hp:1,alive:!0}),_};p(n,0,4.6,3.4,1.2),p(this.hands[0].hand,0,1.2,0,1),p(this.hands[1].hand,0,1.2,0,1),this.state="dormant",this.t=0,this.riseK=0,this.slam=null}setCrystalsVisible(t){for(let e of this.crystals)e.mesh.visible=t&&e.alive}slamPoint(t,e=new O){return e.set(t*8,-8.5,12.9),this.rise.localToWorld(e)}update(t,e){this.t+=t;let n=this.t;ee.golem.userData.uTime.value=n;let i=this.state==="fight"||this.state==="rising",r=this.state==="dormant"?0:this.state==="dead"?.25:1;if(this.riseK=Ee(this.riseK,r,this.state==="rising"?.6:.8,t),this.rise.position.y=-4.5+this.riseK*4.5,i&&e){let a=e.clone();this.root.worldToLocal(a),this.yaw=Ee(this.yaw||0,de(Math.atan2(a.x,a.z)+(this.aim||0),-1.1,1.1),this.slam?2.2:.8,t),this.rise.rotation.y=this.yaw}this.mouth.scale.y=this.state==="rising"?2.5+Math.sin(n*20)*.5:1,ee.golem.userData.uPulse.value=this.state==="dormant"?.34+.12*Math.sin(n*.8):this.state==="dead"?Math.max(0,ee.golem.userData.uPulse.value-t*.3):.6+.25*Math.sin(n*5);for(let a of this.eyes){let o=this.state==="dormant"?.3+.08*Math.sin(n):this.state==="dead"?Math.max(0,a.userData.k-t*.4):1;a.userData.k=o,a.material.color.setRGB(1.05*o,1.15*o,1.45*o),a.scale.y=this.state==="dormant"?.24:.65}if(i&&e){let a=this.rise.worldToLocal(e.clone()),o=Math.atan2(a.x,a.z);this.head.rotation.y=Ee(this.head.rotation.y,de(o,-.6,.6),2,t),this.head.rotation.x=Ee(this.head.rotation.x,.1+Math.sin(n*.7)*.03,2,t)}this.head.position.y=8+Math.sin(n*.9)*.2;for(let a of this.hands){let o=-.55,l=-.5,c=0,h=6,u=this.state==="rising"&&a.side===-1&&!this.slam;if(u&&(o=-2.75,l=-.12,c=.3,h=2.2),this.slam&&this.slam.side===a.side){let d=this.slam.t;c=-a.side*.4,d<1.2?(o=-2.5,l=-.3,h=3):d<1.45?(o=-.95,l=-.05,h=30):d<2.9&&(o=-.95,l=-.05,h=10)}else i&&(o+=Math.sin(n*.8+a.side)*.06);a.arm.rotation.x=Ee(a.arm.rotation.x,o,h,t),a.fore.rotation.x=Ee(a.fore.rotation.x,l,h,t),a.arm.rotation.z=Ee(a.arm.rotation.z,a.side*.25+c,h,t),a.fingers.forEach((d,f)=>d.forEach(p=>{p.rotation.x=u?.06+Math.sin(n*2+f)*.04:.35+Math.sin(n*1.3+f)*.1,p.rotation.z=u?(f-1.5)*.12:0}))}for(let a of this.crystals)if(a.alive){a.mesh.rotation.y+=t*1.5;let o=1+Math.sin(n*4)*.2;a.mesh.material.color.setRGB(1.2*o,2.4*o,5*o)}}};function Ui(s,t,e,n=8){let i=t-s.rotation.y;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;s.rotation.y+=i*(1-Math.exp(-n*e))}var Ph=class{constructor(t){this.canvas=t,this.keys=new Set,this.actions=new Set,this.lookDX=0,this.lookDY=0,this.zoom=0,this.joy={x:0,y:0,active:!1,id:null,ox:0,oy:0},this.lookTouch=null,this.pinch=null,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.locked=!1,this.enabled=!0,this.sens=1,this.invertY=!1,this.drag=null,this.lastDevice=this.touchMode?"touch":"kbm",this.joyEl=document.getElementById("joy"),this.joyKnob=document.getElementById("joyKnob");let e={Space:"jump",KeyE:"interact",Enter:"interact",KeyF:"attack",KeyG:"spell",KeyR:"potion",KeyC:"dodge",KeyH:"photo",KeyV:"nova",KeyT:"view",KeyJ:"journal",KeyM:"map",KeyI:"inventory",Escape:"menu",KeyP:"menu",Tab:"journal"};addEventListener("keydown",r=>{r.target&&(r.target.tagName==="INPUT"||r.target.tagName==="SELECT")||(this.lastDevice="kbm",!r.repeat&&e[r.code]&&this.actions.add(e[r.code]),["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),this.keys.add(r.code))}),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>{this.keys.clear(),this.joyReset()}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("mousedown",r=>{if(!(this.touchMode&&r.sourceCapabilities&&r.sourceCapabilities.firesTouchEvents)&&(this.lastDevice="kbm",!!this.enabled)){if(this.locked){this.actions.add(r.button===2?"spell":"attack");return}this.drag={x:r.clientX,y:r.clientY,t:performance.now(),moved:0,button:r.button}}}),addEventListener("mousemove",r=>{if(this.locked){this.lookDX+=r.movementX,this.lookDY+=r.movementY;return}if(this.drag){let a=r.clientX-this.drag.x,o=r.clientY-this.drag.y;this.drag.moved+=Math.abs(a)+Math.abs(o),this.lookDX+=a*1.4,this.lookDY+=o*1.4,this.drag.x=r.clientX,this.drag.y=r.clientY}}),addEventListener("mouseup",r=>{this.drag&&(this.drag.moved<6&&performance.now()-this.drag.t<350&&this.enabled&&this.actions.add(r.button===2?"spell":"attack"),this.drag=null)}),t.addEventListener("wheel",r=>{this.zoom+=Math.sign(r.deltaY),r.preventDefault()},{passive:!1});let n={passive:!1};t.addEventListener("touchstart",r=>{this.touchMode=!0,this.lastDevice="touch";for(let a of r.changedTouches)a.clientX<innerWidth*.42&&!this.joy.active&&!this.photo?(this.joy={x:0,y:0,active:!0,id:a.identifier,ox:a.clientX,oy:a.clientY},this.joyEl&&(this.joyEl.style.left=a.clientX+"px",this.joyEl.style.top=a.clientY+"px",this.joyEl.classList.add("on"))):this.lookTouch?this.pinch||(this.pinch={id:a.identifier,d:Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y)}):this.lookTouch={id:a.identifier,x:a.clientX,y:a.clientY};r.preventDefault()},n),t.addEventListener("touchmove",r=>{for(let a of r.changedTouches)if(this.joy.active&&a.identifier===this.joy.id){let o=a.clientX-this.joy.ox,l=a.clientY-this.joy.oy,c=56,h=Math.hypot(o,l);h>c&&(this.joy.ox+=o*(1-c/h),this.joy.oy+=l*(1-c/h),o*=c/h,l*=c/h,this.joyEl&&(this.joyEl.style.left=this.joy.ox+"px",this.joyEl.style.top=this.joy.oy+"px")),this.joy.x=o/c,this.joy.y=l/c,this.joyKnob&&(this.joyKnob.style.transform=`translate(${o}px, ${l}px)`)}else if(this.lookTouch&&a.identifier===this.lookTouch.id){if(this.pinch){let o=[...r.touches].find(l=>l.identifier===this.pinch.id);if(o){let l=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY);this.zoom+=(this.pinch.d-l)*.03,this.pinch.d=l}}else this.lookDX+=(a.clientX-this.lookTouch.x)*2,this.lookDY+=(a.clientY-this.lookTouch.y)*2;this.lookTouch.x=a.clientX,this.lookTouch.y=a.clientY}else if(this.pinch&&a.identifier===this.pinch.id&&this.lookTouch){let o=Math.hypot(a.clientX-this.lookTouch.x,a.clientY-this.lookTouch.y);this.zoom+=(this.pinch.d-o)*.03,this.pinch.d=o}r.preventDefault()},n);let i=r=>{for(let a of r.changedTouches)this.joy.active&&a.identifier===this.joy.id&&this.joyReset(),this.lookTouch&&a.identifier===this.lookTouch.id&&(this.lookTouch=null,this.pinch=null),this.pinch&&a.identifier===this.pinch.id&&(this.pinch=null)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i),document.querySelectorAll("[data-act]").forEach(r=>{let a=r.dataset.act;r.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),a==="run"){this.runToggle=!this.runToggle,r.classList.toggle("on",this.runToggle);return}this.actions.add(a),r.classList.add("press"),a==="attack"&&(this.holdAttack=!0)});let o=()=>{r.classList.remove("press"),a==="attack"&&(this.holdAttack=!1)};r.addEventListener("pointerup",o),r.addEventListener("pointerleave",o),r.addEventListener("pointercancel",o)})}joyReset(){this.joy.active=!1,this.joy.x=this.joy.y=0,this.joy.id=null,this.joyEl&&this.joyEl.classList.remove("on"),this.joyKnob&&(this.joyKnob.style.transform="translate(0px, 0px)")}requestLock(){if(!this.touchMode)try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}poll(){let t=this.keys,e=0,n=0;(t.has("KeyW")||t.has("ArrowUp"))&&(n-=1),(t.has("KeyS")||t.has("ArrowDown"))&&(n+=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(e-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(e+=1);let i=t.has("ShiftLeft")||t.has("ShiftRight")||this.runToggle;this.joy.active&&(e=this.joy.x,n=this.joy.y,Math.hypot(e,n)>.92&&(i=!0));let r=navigator.getGamepads?navigator.getGamepads():[];for(let l of r){if(!l||!l.connected)continue;let c=g=>Math.abs(g)<.18?0:g,h=c(l.axes[0]||0),u=c(l.axes[1]||0);(h||u)&&(e=h,n=u,this.lastDevice="pad"),this.lookDX+=c(l.axes[2]||0)*14,this.lookDY+=c(l.axes[3]||0)*10;let d=this._padPrev||[],f=g=>l.buttons[g]&&l.buttons[g].pressed,p=(g,m)=>{f(g)&&!d[g]&&this.actions.add(m)};p(0,"jump"),p(2,"attack"),p(3,"spell"),p(1,"interact"),p(5,"potion"),p(9,"menu"),p(8,"journal"),p(4,"nova"),p(6,"dodge"),p(11,"view"),(f(10)||f(7))&&(i=!0),this._padPrev=l.buttons.map(g=>g.pressed);break}let a=Math.hypot(e,n);a>1&&(e/=a,n/=a);let o={mx:e,my:n,run:i,look:{dx:this.lookDX*this.sens,dy:this.lookDY*this.sens*(this.invertY?-1:1)},zoom:this.zoom,actions:this.actions,holdAttack:this.holdAttack||this.drag===null&&!1};return this.lookDX=0,this.lookDY=0,this.zoom=0,o}clearActions(){this.actions=new Set}};var Ye={x:152,z:0,y:-140,R:19,H:12.5};function Lh(s,t){let e=Math.hypot(s-Ye.x,t-Ye.z)/(Ye.R+1.5);return Ye.y+.5+Ye.H*Math.sqrt(Math.max(0,1-e*e))}function Q0(s,t){Ye.z=fe(Jt.e0-1.5);let{x:e,z:n,y:i,R:r}=Ye,a=new ae;a.visible=!1,s.add(a);let o=Xe(909),l=(F,L)=>F+(L-F)*o(),c=[],h=new je(1,4);h.index&&(h=h.toNonIndexed());{let F=h.attributes.position;for(let L=0;L<F.count;L++){let z=F.getX(L),B=F.getY(L),k=F.getZ(L),V=.88+.24*hi(z*2.6+3,k*2.6+B*2.1,7);F.setXYZ(L,e+z*(r+1.5)*V,i+.5+B*Ye.H*(.9+.2*V),n+k*(r+1.5)*V)}for(let L=0;L<F.count;L+=3){let z=F.getX(L+1),B=F.getY(L+1),k=F.getZ(L+1);F.setXYZ(L+1,F.getX(L+2),F.getY(L+2),F.getZ(L+2)),F.setXYZ(L+2,z,B,k)}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h.computeVertexNormals(),Zn(h,4)}let u=t.rockBare.clone();u.emissive=new pt(2901112),u.emissiveMap=t.rockBare.map,u.emissiveIntensity=1.6;let d=t.rock.clone();d.emissive=new pt(1455176),d.emissiveMap=t.rock.map,d.emissiveIntensity=1.3;let f=new Et(h,u);f.receiveShadow=!0,a.add(f);let p=new en(r+2.5,56);p.rotateX(-Math.PI/2),p.translate(e,i,n);{let F=p.attributes.position,L=p.attributes.uv;for(let z=0;z<F.count;z++)L.setXY(z,F.getX(z)/3.5,F.getZ(z)/3.5)}a.add(new Et(p,d));let g=[],m=[];for(let F=0;F<16;F++){let L=l(0,Math.PI*2),z=l(r-6,r-1.5),B=e+Math.cos(L)*z,k=n+Math.sin(L)*z;if(Math.abs(Math.sin(L))<.35&&Math.cos(L)<0)continue;let V=l(1.6,4.2),G=l(.5,1.1);g.push(new xn(G,V,7).translate(B,i+V/2-.1,k)),xe(B,k,G*.8,{cave:!0})}for(let F=0;F<34;F++){let L=l(0,Math.PI*2),z=l(2,r-2),B=e+Math.cos(L)*z,k=n+Math.sin(L)*z,V=l(1.2,3.6),G=Lh(B,k)+.6;m.push(new xn(l(.25,.6),V,6).rotateX(Math.PI).translate(B,G-V/2,k))}let x=_n([...g,...m]);Zn(x,2),a.add(new Et(x,u));let v={x:e+2.5,z:n+6.5,r:5.6},b=new De({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; varying vec2 vP;
      void main(){
        float r = length(vP);
        float w = 0.5 + 0.5 * sin(r * 3.2 - uTime * 1.5);
        float n = sin(vP.x * 1.7 + uTime * 0.6) * sin(vP.y * 2.1 - uTime * 0.45);
        vec3 col = mix(vec3(0.0, 0.03, 0.16), vec3(0.04, 0.32, 1.25), 0.3 + 0.35 * w * smoothstep(${v.r.toFixed(1)}, 0.8, r) + 0.15 * n);
        col += vec3(0.25, 0.6, 1.5) * smoothstep(${(v.r-.6).toFixed(1)}, ${v.r.toFixed(1)}, r) * 0.7;
        gl_FragColor = vec4(col, 1.0);
      }`}),_=new Et(new en(v.r,48),b);_.rotation.x=-Math.PI/2,_.position.set(v.x,i+.04,v.z),a.add(_),c.push(Ve(v.x,i+1.5,v.z,3837183,5,12,.06,3));let E={blue:[],purple:[]},S=[];for(let F=0;F<7;F++){let L=F/7*Math.PI*2+.6,z=r-2.2,B=e+Math.cos(L)*z,k=n+Math.sin(L)*z;if(Math.cos(L)<-.85)continue;let V=F%2?"purple":"blue";for(let G=0;G<5;G++){let Y=l(.6,1.3),$=l(1.4,3.2)*Y,_t=new jn(.45*Y,0).scale(1,$/(.9*Y),1).rotateZ(l(-.5,.5)).rotateX(l(-.5,.5)).translate(B+l(-1,1),i+$*.4,k+l(-1,1));E[V].push(_t)}S.push({x:B,z:k,col:V}),xe(B,k,1.2,{cave:!0}),c.push(Ve(B-Math.cos(L)*1.5,i+2.2,k-Math.sin(L)*1.5,V==="blue"?4890879:10514687,5,11,.05,3))}{let F=h.attributes.position,L=new O(0,1,0),z=new In,B=new O,k=0;for(let V=0;V<400&&k<26;V++){let G=Math.floor(o()*F.count),Y=F.getX(G),$=F.getY(G),_t=F.getZ(G);if($<i+1.2||$>i+11)continue;B.set(e-Y,(i+3-$)*.6,n-_t).normalize(),z.setFromUnitVectors(L,B);let Pt=k%3===0?"purple":"blue";for(let st=0;st<3;st++){let vt=l(.5,1.1);E[Pt].push(new jn(.22*vt,0).scale(1,3.2,1).translate(0,.45*vt,0).rotateX(l(-.4,.4)).rotateZ(l(-.4,.4)).applyQuaternion(z).translate(Y+l(-.5,.5),$+l(-.4,.4),_t+l(-.5,.5)))}k++}}let y={blue:new be({color:new pt(.45,1.2,2.8)}),purple:new be({color:new pt(1.3,.6,2.8)})};for(let F of["blue","purple"])E[F].length&&a.add(new Et(_n(E[F]),y[F]));let M=new O(e+r-5.5,i,n);{let F=new mn(1.8,1.1,1.2).translate(M.x,i+.55,M.z),L=new mn(2.1,.22,1.45).translate(M.x,i+1.2,M.z),z=new gn(2.4,2.6,.3,24).translate(M.x,i+.15,M.z),B=_n([F,L,z]);Zn(B,1.5),a.add(new Et(B,t.hamlet)),xe(M.x,M.z,1.2,{cave:!0})}let R=new ae;{let F=new Et(new mn(.62,.08,.46),new Ne({color:2759242,roughness:.6,emissive:1706560})),L=new Et(new mn(.56,.1,.4),new be({color:new pt(1.6,1.5,1.2)}));L.position.y=.06;let z=new Et(new on(.12,.015,6,20),new be({color:new pt(.6,1.4,3)}));z.rotation.x=-Math.PI/2,z.position.y=.12,R.add(F,L,z),R.position.set(M.x,i+1.75,M.z),a.add(R)}c.push(Ve(M.x-1,i+2.5,M.z,12572927,6,10,.04,4));let w=new O(e-r+1.2,i,n);{let F=new on(2.6,.8,8,14,Math.PI).rotateY(Math.PI/2).translate(w.x-.4,i,w.z);Zn(F,1.5),a.add(new Et(F,u));let L=new en(2.2,20,0,Math.PI).rotateY(Math.PI/2).translate(w.x-.6,i,w.z);a.add(new Et(L,new be({color:new pt(.06,.14,.4)})))}c.push(Ve(w.x+1.5,i+2,w.z,6987007,4,9,0,3));let T=[];for(let F=0;F<220;F++){let L=l(0,Math.PI*2),z=Math.sqrt(o())*(r-1),B=e+Math.cos(L)*z,k=n+Math.sin(L)*z,V=o()<.7?Lh(B,k)-l(.2,1.2):i+l(.5,4),G=o()<.6?[.35,.85,1]:[.6,.45,1];T.push(B,V,k,...G)}let C=Vo(T,{size:.11,amp:.25,far:70});a.add(C.points);for(let F of c)F.on=!1;return{group:a,lights:c,worms:C,lake:b,book:R,altar:M,exit:w,clusters:S,entry:new O(e-r+4.5,i,n),chestSpots:[[e+3,n-r+5],[e-2,n+r-4.5]]}}var Ih={title:{bpm:58,root:50,scale:[0,2,3,5,7,9,10],prog:[0,5,3,4],pad:.5,lead:"bell",density:.35,bass:!0},calm:{bpm:78,root:53,scale:[0,2,4,6,7,9,11],prog:[0,4,5,3],pad:.4,lead:"pluck",density:.55,bass:!0},mystic:{bpm:62,root:52,scale:[0,2,3,5,7,8,10],prog:[0,5,2,6],pad:.55,lead:"bell",density:.3,bass:!0},sea:{bpm:60,root:57,scale:[0,2,3,5,7,9,10],prog:[0,3,6,4],pad:.5,lead:"bell",density:.28,bass:!0},dark:{bpm:54,root:48,scale:[0,1,3,5,7,8,10],prog:[0,1,0,5],pad:.55,lead:"bell",density:.2,bass:!0},grove:{bpm:86,root:55,scale:[0,2,4,7,9],prog:[0,3,1,4],pad:.35,lead:"pluck",density:.6,bass:!0},boss:{bpm:128,root:50,scale:[0,2,3,5,7,8,11],prog:[0,0,5,4],pad:.4,lead:"saw",density:.5,bass:!0,drums:!0},victory:{bpm:92,root:48,scale:[0,2,4,5,7,9,11],prog:[0,3,4,0],pad:.5,lead:"bell",density:.6,bass:!0}},qo=s=>440*Math.pow(2,(s-69)/12),Dh=class{constructor(){this.ctx=null,this.vol={master:.8,music:.55,sfx:.8},this.mood=null,this.nextMood="title",this.env={water:0,sea:0,fire:0,crickets:0,wind:.4}}init(){if(this.ctx){this.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.vol.master;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.music=t.createGain(),this.music.gain.value=this.vol.music,this.music.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.vol.sfx,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(3.2,2.4),this.verbIn=t.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(this.verb);let n=t.createGain();n.gain.value=.55,this.verb.connect(n),n.connect(this.master),this.delay=t.createDelay(1.5),this.delay.delayTime.value=.42;let i=t.createGain();i.gain.value=.32,this.delay.connect(i),i.connect(this.delay);let r=t.createGain();r.gain.value=.35,this.delay.connect(r),r.connect(this.music),r.connect(this.verbIn),this.noiseBuf=this.noise(2),this.startAmbience(),this.nextNote=t.currentTime+.1,this.step=0,this.bar=0,this.resume()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master,e,.1),this.music.gain.setTargetAtTime(this.vol.music,e,.1),this.sfx.gain.setTargetAtTime(this.vol.sfx,e,.1)}impulse(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),r=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<i;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/i,e)}return r}noise(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;return i}noiseSrc(t=!0){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=t,e}startAmbience(){let t=this.ctx,e=(i,r,a)=>{let o=t.createBiquadFilter();return o.type=i,o.frequency.value=r,o.Q.value=a,o},n=i=>{let r=this.noiseSrc(),a=t.createGain();a.gain.value=0;let o=r;for(let l of i)o.connect(l),o=l;return o.connect(a),a.connect(this.amb),r.start(),a};this.ambWind=n([e("bandpass",380,.6)]),this.ambWater=n([e("highpass",350,.5),e("lowpass",1800,.5)]),this.ambSea=n([e("lowpass",520,.7)]),this.ambFire=n([e("bandpass",1400,.8)]),this.cricketT=0,this.fireT=0}setEnv(t){Object.assign(this.env,t)}setMood(t){Ih[t]&&(this.nextMood=t)}voice(t,e,n,i,r,a,o={}){let l=this.ctx,c=l.createGain();c.gain.value=0;let h=o.filter?(()=>{let g=l.createBiquadFilter();return g.type="lowpass",g.frequency.value=o.filter,g.Q.value=o.q||.7,c.connect(g),g})():c;h.connect(a),o.verb&&h.connect(this.verbIn),o.delay&&h.connect(this.delay);let u=[],d=o.detune?[-o.detune,o.detune]:[0];for(let g of d){let m=l.createOscillator();m.type=t,m.frequency.value=e,m.detune.value=g,m.connect(c),m.start(n),m.stop(n+i+(o.rel||.3)+.1),u.push(m)}let f=o.att??.005,p=o.rel??.3;if(o.pluck?(c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+f),c.gain.exponentialRampToValueAtTime(8e-4,n+i+p)):(c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+f),c.gain.setValueAtTime(r,n+Math.max(f,i)),c.gain.linearRampToValueAtTime(0,n+i+p)),o.glide)for(let g of u)g.frequency.exponentialRampToValueAtTime(o.glide,n+i);return u}scheduleMusic(){let t=this.ctx;if(this.nextMood!==this.mood){let i=t.currentTime;if(this.music.gain.cancelScheduledValues(i),this.music.gain.setTargetAtTime(0,i,.4),this._fadeT||(this._fadeT=i+1.4),i>=this._fadeT)this.mood=this.nextMood,this._fadeT=0,this.step=0,this.bar=0,this.nextNote=i+.05,this.music.gain.setTargetAtTime(this.vol.music,i,.8),this.seed=Math.floor(Math.random()*1e3);else return}let e=Ih[this.mood];if(!e)return;let n=60/e.bpm/2;for(;this.nextNote<t.currentTime+.35;){let i=this.nextNote,r=this.step%16,a=e.prog[this.bar%e.prog.length],o=e.scale,l=o.length,c=d=>e.root+o[(d%l+l)%l]+12*Math.floor(d/l);if(r===0){let d=n*16;for(let f of[0,2,4])this.voice("sawtooth",qo(c(a+f)-12+(f===4?12:0)),i,d*.9,.022*e.pad,this.music,{att:1.2,rel:1.5,detune:9,filter:900,verb:!0});e.bass&&this.voice("sine",qo(c(a)-24),i,d*.8,.12,this.music,{att:.3,rel:.8})}e.bass&&e.drums&&r%4===0&&this.voice("sine",qo(c(a)-24),i,n*1.5,.12,this.music,{pluck:!0,rel:.2});let h=Math.sin((this.seed+this.bar%2*7+r*13.37)*12.9898)*43758.5453,u=h-Math.floor(h);if(u<e.density&&(r%2===0||e.density>.5)){let d=a+[0,2,4,7,5,9,4,2][Math.floor(u*80)%8]+(this.bar%4===3?1:0),f=qo(c(d)+12);e.lead==="bell"?(this.voice("sine",f,i,.05,.05,this.music,{pluck:!0,rel:1.6,verb:!0,delay:!0}),this.voice("sine",f*2.76,i,.02,.012,this.music,{pluck:!0,rel:.6,verb:!0})):e.lead==="pluck"?this.voice("triangle",f,i,.03,.06,this.music,{pluck:!0,rel:.7,verb:!0,filter:2600}):this.voice("sawtooth",f,i,n*.8,.03,this.music,{att:.01,rel:.15,filter:1800,q:4,verb:!0,detune:6})}e.drums&&(r%8===0&&this.kick(i),r%8===4&&this.snare(i),r%2===1&&this.hat(i)),this.nextNote+=n,this.step++,this.step%16===0&&this.bar++}}kick(t){let e=this.ctx,n=e.createOscillator(),i=e.createGain();n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(40,t+.18),i.gain.setValueAtTime(.35,t),i.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(i),i.connect(this.music),n.start(t),n.stop(t+.35)}snare(t){let e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter(),r=e.createGain();i.type="bandpass",i.frequency.value=1800,r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(i),i.connect(r),r.connect(this.music),r.connect(this.verbIn),n.start(t,Math.random()),n.stop(t+.2)}hat(t){let e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter(),r=e.createGain();i.type="highpass",i.frequency.value=7e3,r.gain.setValueAtTime(.05,t),r.gain.exponentialRampToValueAtTime(.001,t+.05),n.connect(i),i.connect(r),r.connect(this.music),n.start(t,Math.random()),n.stop(t+.06)}lute(t=1){if(!this.ctx||this.ctx.state!=="running")return;let e=Ih[this.mood]||Ih.calm,n=e.scale,i=n.length,r=e.prog[this.bar%e.prog.length],o=qo((c=>e.root+n[(c%i+i)%i]+12*Math.floor(c/i))(r+[0,2,4,7,4,2,9][Math.floor(Math.random()*7)])+12),l=this.ctx.currentTime+.01;this.voice("triangle",o,l,.02,.075*t,this.sfx,{pluck:!0,rel:.9,verb:!0,filter:3200}),this.voice("sine",o*2,l,.01,.02*t,this.sfx,{pluck:!0,rel:.45})}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx,n=e.currentTime,i=this.env;this.scheduleMusic();let r=(a,o)=>a.gain.setTargetAtTime(o,n,.5);if(r(this.ambWind,.05+i.wind*.08*(.7+.3*Math.sin(n*.3))),r(this.ambWater,i.water*.22),r(this.ambSea,i.sea*.28*(.55+.45*Math.sin(n*.55))),r(this.ambFire,i.fire*.05),this.cricketT-=t,i.crickets>.05&&this.cricketT<=0){this.cricketT=.35+Math.random()*.9;let a=4200+Math.random()*900;for(let o=0;o<3;o++)this.voice("sine",a,n+o*.05,.015,.012*i.crickets,this.amb,{pluck:!0,rel:.03})}this.fireT-=t,i.fire>.05&&this.fireT<=0&&(this.fireT=.05+Math.random()*.25,this.burst(n,.02,2500+Math.random()*3e3,.08*i.fire))}burst(t,e,n,i,r="bandpass"){let a=this.ctx,o=this.noiseSrc(!1),l=a.createBiquadFilter(),c=a.createGain();return l.type=r,l.frequency.value=n,l.Q.value=1.2,c.gain.setValueAtTime(i,t),c.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(c),c.connect(this.sfx),o.start(t,Math.random()*1.5),o.stop(t+e+.05),c}play(t,e={}){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx,i=n.currentTime,r=e.vol??1,a=this.sfx,o=(l,c,h,u,d={})=>this.voice(l,c,i+(d.at||0),h,u*r,a,{pluck:!0,rel:d.rel??.2,glide:d.glide,verb:d.verb,filter:d.filter});switch(t){case"step":this.burst(i,.06,e.stone?1600:700,.05*r,e.stone?"bandpass":"lowpass");break;case"jump":this.burst(i,.12,900,.06*r);break;case"anvil":o("square",1320+Math.random()*80,.02,.05,{rel:.5,filter:4200,verb:!0}),o("sine",2640,.01,.03,{rel:.7}),this.burst(i,.05,3500,.08*r);break;case"fwLaunch":o("sine",500,.7,.025,{glide:1900,rel:.2}),this.burst(i,.6,3e3,.02*r);break;case"fwBoom":this.burst(i,.9,220,.32*r,"lowpass");for(let l=0;l<10;l++)this.burst(i+.15+Math.random()*.9,.03,3e3+Math.random()*3e3,.04*r);break;case"nova":o("sine",120,.4,.4,{glide:40,rel:.5}),this.burst(i,.7,900,.22*r,"lowpass"),[1318,1760,2637].forEach((l,c)=>o("sine",l,.05,.05,{at:.05+c*.06,rel:1.4,verb:!0}));break;case"drip":o("sine",1500+Math.random()*900,.01,.05,{glide:500,rel:.25,verb:!0});break;case"dash":this.burst(i,.28,2200,.09*r),o("sine",1500,.02,.035,{glide:400,rel:.25,verb:!0});break;case"land":this.burst(i,.1,400,.12*r,"lowpass");break;case"bolt":{let l=this.burst(i,.3,1200,.08*r);o("sine",900,.05,.06,{glide:2400,rel:.25,verb:!0}),o("triangle",1800,.03,.03,{at:.05,rel:.4,verb:!0});break}case"fire":this.burst(i,.5,600,.2*r,"lowpass"),o("sawtooth",220,.1,.06,{glide:70,rel:.4,filter:900}),o("sine",1400,.05,.04,{glide:3e3,rel:.5,verb:!0});break;case"hit":o("sine",220,.05,.18,{glide:60,rel:.15}),this.burst(i,.08,2e3,.1*r);break;case"crit":o("square",880,.05,.05,{glide:1760,rel:.2,filter:3e3,verb:!0});break;case"hurt":o("sawtooth",160,.12,.12,{glide:70,rel:.2,filter:700}),this.burst(i,.15,500,.15*r,"lowpass");break;case"die":for(let l=0;l<4;l++)o("triangle",520-l*90,.08,.06,{at:l*.08,rel:.3,verb:!0});this.burst(i,.6,300,.12*r,"lowpass");break;case"pickup":o("sine",1318,.05,.08,{rel:.4,verb:!0}),o("sine",1976,.05,.07,{at:.09,rel:.6,verb:!0});break;case"coin":o("square",1568,.03,.03,{rel:.1,filter:4e3}),o("square",2093,.05,.03,{at:.06,rel:.3,filter:4e3});break;case"quest":[523,659,784,1046].forEach((l,c)=>o("triangle",l,.1,.07,{at:c*.11,rel:.6,verb:!0}));break;case"levelup":[392,523,659,784,1046,1318].forEach((l,c)=>o("sine",l,.08,.07,{at:c*.07,rel:.8,verb:!0}));break;case"talk":o("square",500+Math.random()*400,.02,.012,{rel:.03,filter:2e3});break;case"ui":o("sine",880,.02,.04,{rel:.06});break;case"open":o("sawtooth",180,.3,.03,{glide:260,rel:.1,filter:800}),[784,988,1318].forEach((l,c)=>o("sine",l,.05,.05,{at:.3+c*.09,rel:.5,verb:!0}));break;case"potion":o("sine",300,.08,.1,{glide:600,rel:.1}),o("sine",400,.08,.08,{at:.12,glide:800,rel:.1}),o("sine",1500,.05,.04,{at:.25,glide:2500,rel:.6,verb:!0});break;case"cluck":o("square",700,.04,.04,{glide:1100,rel:.05,filter:2500}),o("square",650,.06,.035,{at:.09,glide:900,rel:.06,filter:2500});break;case"meow":o("sawtooth",600,.35,.05,{glide:900,rel:.25,filter:1600});break;case"thunder":this.burst(i,1.8,180,.5*r,"lowpass"),this.burst(i,.2,2500,.25*r);break;case"slam":o("sine",90,.3,.5,{glide:28,rel:.6}),this.burst(i,1,250,.45*r,"lowpass");break;case"roar":this.voice("sawtooth",70,i,2.2,.16*r,a,{att:.3,rel:1,filter:420,q:6,detune:25,glide:48}),this.burst(i,2.5,160,.3*r,"lowpass");break;case"crystal":[1760,2217,2637].forEach((l,c)=>o("sine",l,.05,.06,{at:c*.05,rel:1.2,verb:!0})),this.burst(i,.4,5e3,.12*r);break;case"bell":[523,1046,1567].forEach((l,c)=>o("sine",l,.1,.09/(c+1),{rel:3.5,verb:!0}));break;case"brew":for(let l=0;l<8;l++)o("sine",200+Math.random()*300,.04,.05,{at:l*.12,glide:500+Math.random()*400,rel:.1});break;case"shade":o("sawtooth",110,.6,.04,{glide:80,rel:.4,filter:500});break;default:break}}};var Dd={lucien:"Lucien le Barde",berthe:"Berthe la Fermi\xE8re",gaspard:"Gaspard le Forgeron",margot:"Margot l\u2019Herboriste",zephyrin:"Z\xE9phyrin le Sorcier",ysolde:"Ysolde, Gardienne du Phare",aldric:"Sire Aldric",tobias:"Tobias le P\xEAcheur",sentinel:"La Sentinelle d\u2019Astrelune",villager:"Villageois"},js={main1:{title:"L\u2019Appel du Bois-Lumi\xE8re",kind:"main",steps:["Parler \xE0 Z\xE9phyrin dans la Clairi\xE8re (au sud, apr\xE8s le pont)"]},main2:{title:"Potion de Clairvoyance",kind:"main",steps:["Cueillir les 3 champignons luminescents (bleu, rose, vert)","Trouver l\u2019\xC9caille de Lune pr\xE8s de la rivi\xE8re (demander \xE0 Tobias)","Rapporter les ingr\xE9dients \xE0 Z\xE9phyrin"]},main3:{title:"La Flamme du Phare",kind:"main",steps:["Rejoindre Ysolde \xE0 la Pointe-aux-Lunes (\xE0 l\u2019est)","R\xE9cup\xE9rer la Braise \xC9ternelle dans les Ruines de Vieille-Garde (sud-ouest)","Rallumer la lanterne au sommet du phare"]},main4:{title:"Le Colosse Foudrepierre",kind:"main",steps:["Retrouver Sire Aldric au Hameau-de-Pierre (nord-ouest)","Vaincre le Colosse Foudrepierre dans l\u2019ar\xE8ne"]},hens:{title:"Les Poules Fugueuses",kind:"side",steps:["Rattraper les 5 poules de Berthe dans le village","Retourner voir Berthe"]},cat:{title:"O\xF9 est Moustache ?",kind:"side",steps:["Retrouver le chat de Margot (pr\xE8s de la plage, \xE0 l\u2019est)","Ramener la nouvelle \xE0 Margot"]},shades:{title:"Les Ombres du Cimeti\xE8re",kind:"side",steps:["Dissiper 6 Ombres autour du Hameau-de-Pierre","Retourner voir Sire Aldric"]},shards:{title:"Les \xC9clats d\u2019\xC9toile",kind:"side",steps:["R\xE9unir les 10 \xC9clats d\u2019\xC9toile tomb\xE9s sur le royaume","Les pr\xE9senter \xE0 la Sentinelle d\u2019Astrelune"]}};function Nh(s,t){let e=s.quests[t];if(!e||e.done)return null;let n=js[t],i=n.steps[Math.min(e.step,n.steps.length-1)];return t==="main2"&&e.step===0&&(i+=` (${s.flags.mushrooms||0}/3)`),t==="hens"&&e.step===0&&(i+=` (${s.flags.hens||0}/5)`),t==="shades"&&e.step===0&&(i+=` (${Math.min(6,s.flags.shadeKills||0)}/6)`),t==="shards"&&e.step===0&&(i+=` (${s.shards}/10)`),i}function em(s,t){let e=s.quests[t];if(!e||e.done)return null;switch(t){case"main1":return"zephyrin";case"main2":return e.step===0?"mushNext":e.step===1?s.flags.askedTobias?"scale":"tobias":"zephyrin";case"main3":return e.step===0?"ysolde":e.step===1?"altar":"lhTop";case"main4":return e.step===0?"aldric":"arena";case"hens":return e.step===0?"henNext":"berthe";case"cat":return e.step===0?"cat":"margot";case"shades":return e.step===0?"cemetery":"aldric";case"shards":return e.step===0?"shardNext":"sentinel";default:return null}}function nm(s,t,e){let n=t.quests,i=t.flags,r=o=>n[o]&&!n[o].done,a=o=>n[o]&&n[o].done;switch(s){case"lucien":return n.main1?a("main4")?[{t:"Le Colosse est tomb\xE9 ! J\u2019\xE9cris d\xE9j\xE0 la ballade : \xAB L\u2019Errant et la Flamme du Phare \xBB. Vous serez c\xE9l\xE8bre dans tout le royaume !"}]:r("main1")?[{t:"Z\xE9phyrin vous attend dans la Clairi\xE8re, au sud, apr\xE8s le pont. Suivez les champignons qui brillent !"}]:a("main3")?[{t:"Le phare brille de nouveau ! \xC9coutez\u2026 m\xEAme le vent chante plus juste ce soir."}]:[{t:Cs(["On raconte qu\u2019un g\xE9ant de pierre dort sous les collines du nord-ouest. Rien qu\u2019une l\xE9gende\u2026 n\u2019est-ce pas ?","Gaspard vend d\u2019excellentes potions. Moi, je vends des chansons. Les miennes sont gratuites !","Avez-vous trouv\xE9 des \xC9clats d\u2019\xC9toile ? La Sentinelle de la Citadelle les collectionne, dit-on."])}]:[{t:"Ah ! Un voyageur ! Bienvenue \xE0 Brumeval, o\xF9 les lanternes ne s\u2019\xE9teignent jamais\u2026 enfin, presque jamais."},{t:"Vous avez vu le ciel ? Ce tourbillon d\u2019\xE9toiles grandit chaque nuit au-dessus de la Citadelle. Les anciens disent que c\u2019est mauvais signe."},{t:"Le vieux Z\xE9phyrin, le sorcier de la Clairi\xE8re, cherche quelqu\u2019un d\u2019assez brave pour l\u2019aider. Il vit au sud, apr\xE8s le pont de la Gorge des Lueurs.",choices:[{t:"J\u2019irai le voir.",act:"startMain1",then:[{t:"Formidable ! Suivez la grand-rue vers le sud, passez le pont, puis le chemin du Bois-Lumi\xE8re. Et m\xE9fiez-vous des feux follets !"}]},{t:"Joue-moi plut\xF4t un air.",then:[{t:"\u266A Sous la lune bris\xE9e, la lanterne veillait\u2026 \u266A Hum. Revenez quand vous voudrez, l\u2019aventure attendra un peu."}]}]}];case"berthe":return n.hens?r("hens")&&n.hens.step===0?[{t:`Vous en avez d\xE9j\xE0 attrap\xE9 ${i.hens||0} sur 5. Courage, elles ne sont pas bien malignes !`}]:r("hens")&&n.hens.step===1?[{t:"Toutes mes poulettes sont rentr\xE9es ! Tenez, des \u0153ufs frais\u2026 et quelques pi\xE8ces. Vous l\u2019avez bien m\xE9rit\xE9.",act:"finishHens"}]:[{t:Cs(["Mes poules pondent des \u0153ufs bleus depuis que le ciel tourbillonne. C\u2019est normal, \xE7a ?","Prenez soin de vous, mon petit. La nuit est longue \xE0 Brumeval."])}]:[{t:"Oh, mis\xE8re de mis\xE8re ! Mes cinq poules se sont \xE9chapp\xE9es pendant l\u2019orage d\u2019\xE9toiles filantes !"},{t:"Elles se sont \xE9parpill\xE9es dans tout le village. Pourriez-vous me les ramener ? Approchez-vous doucement et attrapez-les !",choices:[{t:"Je m\u2019en occupe.",act:"startHens",then:[{t:"Que les \xE9toiles vous b\xE9nissent ! Il y en a une qui adore la place du march\xE9\u2026"}]},{t:"Plus tard, peut-\xEAtre."}]}];case"gaspard":return[{t:Cs(["Bienvenue \xE0 la forge ! Le feu ne dort jamais, et moi non plus.","Besoin d\u2019\xE9quipement ? J\u2019ai ce qu\u2019il faut.","Ce b\xE2ton que vous portez\u2026 il a vu des choses. Je peux le renforcer."])},{t:"Que puis-je pour vous ?",choices:[{t:"Voir la boutique",act:"shop"},{t:"Rien, merci."}]}];case"margot":return n.cat?r("cat")&&n.cat.step===0?[{t:"Moustache\u2026 Il aime tant la plage, pr\xE8s de la Pointe-aux-Lunes. Ramenez-le-moi, je vous en prie."}]:r("cat")&&n.cat.step===1?[{t:"Il est rentr\xE9 tout seul en ronronnant ! Vous \xEAtes un ange. Prenez cet \xC9lixir de Vitalit\xE9, je l\u2019ai pr\xE9par\xE9 moi-m\xEAme.",act:"finishCat"}]:[{t:Cs(["Les champignons du Bois-Lumi\xE8re soignent bien des maux\u2026 et en causent d\u2019autres.","Moustache dort sur mes genoux. Merci encore."])}]:[{t:"Bonsoir\u2026 pardonnez mes yeux rougis. Mon chat, Moustache, n\u2019est pas rentr\xE9 depuis trois nuits."},{t:"Il adore regarder la mer. Peut-\xEAtre est-il all\xE9 vers la plage, pr\xE8s du phare, \xE0 l\u2019est ?",choices:[{t:"Je vais le chercher.",act:"startCat",then:[{t:"Merci, merci ! Il est gris, avec de grands yeux verts. Il r\xE9pond aux friandises\u2026 et \xE0 rien d\u2019autre."}]},{t:"D\xE9sol\xE9, je suis press\xE9."}]}];case"zephyrin":return!n.main1||r("main1")?[{t:"Hm ? Ah ! Enfin ! Approchez, approchez\u2026 et ne marchez pas sur les champignons, ils sont susceptibles."},{t:"Je suis Z\xE9phyrin. Je go\xFBtais ma soupe\u2026 euh, ma potion. \xC9coutez : le vortex dans le ciel s\u2019agrandit, et sous les collines, quelque chose s\u2019\xE9veille."},{t:"Pour voir ce qui se trame, il me faut une Potion de Clairvoyance. Rapportez-moi trois champignons luminescents \u2014 un bleu, un rose et un vert \u2014 ainsi qu\u2019une \xC9caille de Lune."},{t:"Les champignons poussent dans le Bois-Lumi\xE8re. Pour l\u2019\xE9caille, demandez \xE0 Tobias, le p\xEAcheur qui campe sous le pont.",act:"startMain2"}]:r("main2")&&n.main2.step<2?[{t:`Trois champignons (${i.mushrooms||0}/3) et une \xC9caille de Lune (${i.scale?"trouv\xE9e":"pas encore"}). Ma soupe\u2026 euh, ma potion refroidit !`}]:r("main2")&&n.main2.step===2?[{t:"Merveilleux ! Tout y est ! Voyons\u2026 une pinc\xE9e de bleu, un soup\xE7on de rose, le vert pour le go\xFBt\u2026 et l\u2019\xE9caille !",act:"brew"},{t:"\u2026Je vois ! Je vois ! Le Colosse Foudrepierre s\u2019\xE9veille ! Jadis, la Flamme du Phare des Lunes le gardait endormi\u2026 mais elle s\u2019est \xE9teinte."},{t:"Prenez ce savoir en \xE9change de votre aide : je vous apprends le Feu Astral ! Utilisez-le avec le bouton de sort."},{t:"Allez trouver Ysolde, la gardienne du phare, \xE0 la Pointe-aux-Lunes, tout \xE0 l\u2019est. Il faut rallumer la flamme !",act:"finishMain2"}]:r("main3")?[{t:"La Braise \xC9ternelle repose sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest. Les Ombres la gardent jalousement. Soyez prudent !"}]:r("main4")?[{t:"Le Colosse\u2026 Visez les cristaux qui brillent sur son front et ses mains. C\u2019est l\xE0 que bat son c\u0153ur de foudre."}]:a("main4")?[{t:"Le ciel s\u2019apaise enfin. Vous savez, il me reste de la soupe\u2026 euh, de la potion. Non ? Tant pis."}]:[{t:"Hm hm. Les \xE9toiles murmurent votre nom, jeune Errant."}];case"tobias":return r("main2")&&!i.scale?[{t:"Une \xC9caille de Lune ? H\xE9 h\xE9, \xE7a faisait longtemps qu\u2019on m\u2019avait pas demand\xE9 \xE7a."},{t:"Les poissons-lune en perdent parfois une dans les hauts-fonds, juste \xE0 l\u2019est du pont, c\xF4t\xE9 village. \xC7a brille comme un bout de ciel dans l\u2019eau.",act:"askTobias"}]:[{t:Cs(["La rivi\xE8re brille plus fort chaque nuit. Les poissons n\u2019aiment pas \xE7a\u2026 et moi non plus.","Chut\u2026 \xE7a mord ! Ah non. C\u2019\xE9tait une \xE9toile.","Vous avez vu la cascade, tout \xE0 l\u2019ouest ? On dit qu\u2019une grotte se cache \xE0 l\u2019autre bout de la gorge."])}];case"ysolde":return r("main3")&&n.main3.step===0?[{t:"Un visiteur ? Ici ? Le vieux Z\xE9phyrin vous envoie, n\u2019est-ce pas ?"},{t:"Depuis que la Flamme s\u2019est \xE9teinte, la mer est noire et le ciel devient fou. Seule une Braise \xC9ternelle peut la rallumer."},{t:"Il en reste une, sur l\u2019autel des Ruines de Vieille-Garde, au sud-ouest du royaume. Rapportez-la et montez au sommet du phare.",act:"main3Step1"}]:r("main3")&&n.main3.step===1?[{t:"Les Ruines de Vieille-Garde sont au sud-ouest, au-del\xE0 du Bois-Lumi\xE8re. Prenez le chemin des ruines depuis la for\xEAt."}]:r("main3")&&n.main3.step===2?[{t:"Vous l\u2019avez ! Vite, montez au sommet du phare \u2014 l\u2019escalier est \xE0 l\u2019int\xE9rieur \u2014 et d\xE9posez la braise dans la lanterne."}]:a("main3")?[{t:"Regardez la mer\u2026 elle brille de nouveau. Merci, Errant. Le Colosse est affaibli, mais il faudra l\u2019affronter. Sire Aldric vous attend au Hameau-de-Pierre."}]:[{t:"Le vent du large porte des voix, la nuit. Ne les \xE9coutez pas."}];case"aldric":{let o=[];return r("main4")&&n.main4.step===0?[{t:"Halte ! Ah\u2026 vous \xEAtes l\u2019Errant dont parle tout le royaume. Moi, je suis Aldric, dernier chevalier de la Garde d\u2019Astrelune."},{t:"Regardez cette colline. Ce visage de pierre\u2026 c\u2019est le Colosse Foudrepierre. La lumi\xE8re du phare l\u2019a affaibli : ses cristaux sont expos\xE9s."},{t:"Entrez dans l\u2019ar\xE8ne au pied de la colline quand vous serez pr\xEAt. Visez ses cristaux, esquivez ses mains et ses \xE9clairs. Que la Lune vous garde !",act:"main4Step1"}]:r("main4")?[{t:"L\u2019ar\xE8ne est juste au sud de la colline. Buvez une potion si besoin\u2026 le Colosse ne fait pas de quartier."}]:n.shades?r("shades")&&n.shades.step===1?[{t:"Six Ombres dissip\xE9es ! Prenez cette amulette, vous l\u2019avez gagn\xE9e.",act:"finishShades"}]:(r("shades")&&o.push({t:`Encore un peu de courage : ${Math.min(6,i.shadeKills||0)}/6 Ombres dissip\xE9es. Elles hantent le cimeti\xE8re, \xE0 l\u2019est du hameau.`}),a("main4")&&o.push({t:"Je n\u2019aurais jamais cru voir ce jour. Le Colosse dort pour de bon. Vous avez l\u2019\xE9toffe d\u2019un chevalier, Errant."}),o.length||o.push({t:"Le hameau tient bon, gr\xE2ce \xE0 vous."}),o):[{t:"Les Ombres r\xF4dent autour du cimeti\xE8re, toutes les nuits. Mes vieux os ne suffisent plus \xE0 les chasser."},{t:"Si vous en dissipez six, je vous donnerai l\u2019Amulette d\u2019Astrelune. Elle renforcera vos sorts.",choices:[{t:"March\xE9 conclu.",act:"startShades"},{t:"Une autre fois."}]}]}case"sentinel":return n.shards?r("shards")&&t.shards>=10?[{t:"Dix \xE9clats. La lumi\xE8re est compl\xE8te. La porte\u2026 s\u2019ouvre.",act:"finishShards"}]:r("shards")?[{t:`Vous portez ${t.shards} \xE9clat${t.shards>1?"s":""} sur 10. Cherchez encore. Les \xE9toiles ne mentent pas.`}]:[{t:"La Citadelle vous est ouverte, Porteur d\u2019\xC9toiles."}]:[{t:"HALTE. Nul ne franchit la porte d\u2019Astrelune sans la lumi\xE8re des \xE9toiles."},{t:"Dix \xC9clats d\u2019\xC9toile sont tomb\xE9s sur le royaume. Rapportez-les-moi, et la Citadelle s\u2019ouvrira \xE0 vous.",act:"startShards"}];case"villager":return[{t:Cs(["Belle nuit, n\u2019est-ce pas ? Toutes les nuits sont belles, ici. Il n\u2019y a que \xE7a, des nuits.","Vous avez go\xFBt\xE9 la soupe de l\u2019auberge du Corbeau Bleu ? Moi non plus. On dit qu\u2019elle chante.","Ne vous approchez pas de la Citadelle sans raison. La Sentinelle ne plaisante pas.","Mes chandelles s\u2019\xE9teignent toutes seules quand le vortex tourne trop vite.","Bonne route, voyageur !"])}];default:return[{t:"\u2026"}]}}function Cs(s){return s[Math.floor(Math.random()*s.length)]}var Uh=[{id:"potion",name:"Potion de soin",desc:"Rend 60 points de vie.",price:20},{id:"ether",name:"\xC9ther bleu",desc:"Rend 60 points de magie.",price:15},{id:"staff",name:"Renforcer le b\xE2ton",desc:"+25 % de d\xE9g\xE2ts magiques (3 niveaux).",price:60,max:3},{id:"charm",name:"Talisman de fer",desc:"+25 points de vie maximum (2 niveaux).",price:50,max:2}],tm={lucien:["\u266A Sous la lune bris\xE9e\u2026 \u266A","Une chanson, l\u2019ami ?","Les \xE9toiles dansent, ce soir !","\u266A Tra-la-lune, tra-la-lanterne\u2026 \u266A"],berthe:["Petits petits petits\u2026","Ah, mes poulettes !","Bonsoir, mon petit !","Encore une plume dans ma soupe\u2026"],gaspard:["Le fer chante quand il est chaud !","Besoin d\u2019un coup de marteau ?","Hmpf. Belle \xE9tincelle, celle-l\xE0."],margot:["Sauge, ortie\u2026 ou mandragore ?","Les herbes parlent, si on les \xE9coute.","Bonsoir, jeune Errant."],zephyrin:["Ne marchez pas sur les champignons !","Hm\u2026 o\xF9 ai-je mis ma bave de crapaud ?","Les \xE9toiles murmurent\u2026"],ysolde:["La mer est si noire, ce soir\u2026","Le vent du large porte des voix."],aldric:["Halte\u2026 ah, c\u2019est vous.","Ces Ombres ne passeront pas.","Mes vieux os grincent\u2026"],tobias:["Chut\u2026 \xE7a mord !","*b\xE2ille*","La rivi\xE8re brille dr\xF4lement\u2026"],sentinel:["\u2026","Nul ne passe sans la lumi\xE8re des \xE9toiles."],villager:["Belle nuit !","Bonsoir, voyageur !","Vous avez vu le ciel ?","Brrr, il fait frais.","Encore ces lucioles\u2026","On dit qu\u2019un g\xE9ant dort sous la colline\u2026"]},xM=["*slurp*\u2026 Mmh ! Pas assez sal\xE9.","*slurp*\u2026 Un soup\xE7on de bave de crapaud\u2026","*slurp*\u2026 Parfait ! Euh\u2026 presque."];function im(s,t){let e=t.quests;if(t.boss==="dead"){if(s==="villager")return Cs(["Le Colosse dort ! Vive l\u2019Errant !","Le ciel s\u2019est calm\xE9, gr\xE2ce \xE0 vous !","Belle nuit\u2026 enfin tranquille !"]);if(s==="lucien")return"\u266A La ballade de l\u2019Errant\u2026 \u266A"}return s==="ysolde"&&e.main3&&!e.main3.done&&e.main3.step===2?"Vite, au sommet du phare !":s==="berthe"&&e.hens&&!e.hens.done?"Mes poules ! Vous les avez vues ?":Cs(tm[s]||tm.villager)}var sm=()=>Cs(xM);var Nn=s=>document.getElementById(s),ss=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),wr=(s,t="")=>`<svg class="i" style="${t}"><use href="#i-${s}"/></svg>`,Fh=class{constructor(){this.el={};for(let t of["loading","ldTxt","ldBar","title","bNew","bCont","bOptT","bFullT","tHint","hud","hpBar","hpTxt","mpBar","mpTxt","xpBar","lvl","gold","shardN","mini","region","tracker","toasts","banner","boss","bossBar","prompt","touch","dmg","dlg","panel","tabs","pbody","death","deathTxt","bRevive","ending","bEnd","fade","bMenu","bJour","bMap","tbInt","tbSpell","tbNova","potCnt","vign"])this.el[t]=Nn(t);this.mctx=this.el.mini.getContext("2d"),this.dlgState=null,this.dns=[],this.bannerT=0,this.panelOpen=null,this.el.dlg.addEventListener("pointerdown",t=>{t.target.tagName!=="BUTTON"&&(t.preventDefault(),this.advance())})}loading(t,e){this.el.ldBar.style.width=Math.round(t*100)+"%",e&&(this.el.ldTxt.textContent=e)}hideLoading(){this.el.loading.classList.add("hide")}showTitle(t,e){this.el.title.classList.remove("hide"),this.el.bCont.classList.toggle("hide",!t),this.el.bNew.textContent=t?"Nouvelle partie":"Commencer l\u2019aventure",this.el.tHint.innerHTML=e?"Pouce gauche : marcher (\xE0 fond pour courir) \xB7 glisser \xE0 droite : regarder \xB7 pincer pour zoomer (\xE0 fond : vue subjective) \xB7 boutons : sorts, esquive, saut, interaction":"ZQSD / WASD : marcher \xB7 souris : regarder \xB7 clic : Trait d\u2019Astre \xB7 clic droit : Feu Astral \xB7 C : esquive \xB7 T : vue subjective \xB7 E : parler \xB7 Espace : sauter \xB7 Maj : courir"}hideTitle(){this.el.title.classList.add("hide")}hud(t,e){this.el.hud.classList.toggle("hide",!t),this.el.touch.classList.toggle("hide",!e)}stats(t){let e=this.el;e.hpBar.style.width=Math.max(0,t.hp/t.maxHp*100)+"%",e.hpTxt.textContent=`${Math.ceil(t.hp)} / ${t.maxHp}`,e.mpBar.style.width=Math.max(0,t.mp/t.maxMp*100)+"%",e.mpTxt.textContent=`${Math.floor(t.mp)} / ${t.maxMp}`,e.xpBar.style.width=Math.min(100,t.xp/(t.lvl*60)*100)+"%",e.lvl.textContent=t.lvl,e.gold.textContent=t.gold,e.shardN.textContent=t.shards,e.potCnt.textContent=t.potions,e.tbSpell.style.opacity=t.spells.astral?1:.35,e.tbNova.classList.toggle("hide",!t.spells.nova);let n=t.hp/t.maxHp;e.vign.style.boxShadow=n<.3?`inset 0 0 ${80+(.3-n)*300}px rgba(160,0,20,${.35+(.3-n)})`:"none"}region(t){this.el.region.textContent=t}banner(t,e=""){let n=this.el.banner;n.querySelector("h2").textContent=t,n.querySelector("p").textContent=e,n.classList.add("on"),this.bannerT=3.2}toast(t,e=4){let n=document.createElement("div");for(n.className="toast",n.innerHTML=t,this.el.toasts.appendChild(n);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove();setTimeout(()=>n.classList.add("out"),e*1e3),setTimeout(()=>n.remove(),e*1e3+500)}prompt(t,e="E"){let n=this.el.prompt;if(!t){n.classList.add("hide"),this.el.tbInt.classList.remove("ready"),this._prompt="";return}this._prompt!==t&&(n.innerHTML=`<kbd>${ss(e)}</kbd>${ss(t)}`,this._prompt=t),n.classList.remove("hide"),this.el.tbInt.classList.add("ready")}tracker(t,e,n,i){let r=this.el.tracker;if(!t){r.classList.add("hide");return}r.classList.remove("hide");let a=t+e;this._trk!==a&&(r.innerHTML=`<h3>${wr("star")}${ss(t)}</h3><div>${ss(e)}</div><div class="dir"><svg class="i" id="trkArrow"><use href="#i-arrow"/></svg><span id="trkDist"></span></div>`,this._trk=a);let o=Nn("trkArrow"),l=Nn("trkDist");n==null?(o.style.visibility="hidden",l.textContent=""):(o.style.visibility="visible",o.style.transform=`rotate(${n}rad)`,l.textContent=i<8?"Tout pr\xE8s":`${Math.round(i)} m`)}boss(t,e=1){this.el.boss.classList.toggle("hide",!t),this.el.bossBar.style.width=Math.max(0,e*100)+"%"}dmg(t,e,n,i=""){let r=document.createElement("div");r.className="dn "+i,r.textContent=n,r.style.left=t+"px",r.style.top=e+"px",this.el.dmg.appendChild(r),this.dns.push({d:r,t:0,x:t,y:e,vx:(Math.random()-.5)*30}),this.dns.length>24&&(this.dns[0].d.remove(),this.dns.shift())}update(t){this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.el.banner.classList.remove("on"));for(let n=this.dns.length-1;n>=0;n--){let i=this.dns[n];i.t+=t,i.y-=t*60,i.x+=i.vx*t,i.d.style.left=i.x+"px",i.d.style.top=i.y+"px",i.d.style.opacity=Math.max(0,1-i.t/1.1),i.t>1.1&&(i.d.remove(),this.dns.splice(n,1))}let e=this.dlgState;e&&e.typing&&(e.shown=Math.min(e.full.length,e.shown+t*48),e.txtEl.textContent=e.full.slice(0,Math.floor(e.shown)),e.blip-=t,e.blip<=0&&(e.blip=.07,e.onBlip&&e.onBlip()),e.shown>=e.full.length&&this.finishTyping())}dialog(t,e,{onAct:n,onBlip:i,onEnd:r}={}){let a=this.el.dlg;a.classList.remove("hide"),document.body.classList.add("talking"),a.querySelector(".who").textContent=t,this.dlgState={queue:[...e],txtEl:a.querySelector(".txt"),chEl:a.querySelector(".ch"),nx:a.querySelector(".nx"),onAct:n,onBlip:i,onEnd:r,typing:!1,full:"",shown:0,blip:0,line:null},this.nextLine()}get inDialog(){return!!this.dlgState}nextLine(){let t=this.dlgState;if(!t)return;let e=t.queue.shift();if(!e){this.closeDialog();return}t.line=e,t.full=e.t,t.shown=0,t.typing=!0,t.chEl.innerHTML="",t.nx.style.visibility="hidden",e.act&&t.onAct&&t.onAct(e.act)}finishTyping(){let t=this.dlgState;if(!t)return;t.typing=!1,t.txtEl.textContent=t.full;let e=t.line;e.choices?(t.chEl.innerHTML="",e.choices.forEach((n,i)=>{let r=document.createElement("button");r.textContent=n.t,r.addEventListener("click",a=>{a.stopPropagation(),this.choose(i)}),t.chEl.appendChild(r)}),t.nx.style.visibility="hidden"):t.nx.style.visibility="visible"}choose(t){let e=this.dlgState;if(!e||!e.line||!e.line.choices)return;let n=e.line.choices[t];e.line={t:""},n.act&&e.onAct&&e.onAct(n.act),n.then&&e.queue.unshift(...n.then),this.nextLine()}advance(){let t=this.dlgState;if(t){if(t.typing){t.shown=t.full.length,this.finishTyping();return}t.line&&t.line.choices||this.nextLine()}}choiceKey(t){let e=this.dlgState;e&&!e.typing&&e.line&&e.line.choices&&e.line.choices[t]&&this.choose(t)}closeDialog(){let t=this.dlgState;this.el.dlg.classList.add("hide"),document.body.classList.remove("talking"),this.dlgState=null,t&&t.onEnd&&t.onEnd()}openPanel(t,e){this.panelOpen=t,this.G=e,this.el.panel.classList.remove("hide");let n=t==="shop"?[["shop","Boutique de Gaspard","coin"]]:[["journal","Journal","book"],["inventory","Sac","bag"],["map","Carte","map"],["options","Options","gear"]];this.el.tabs.innerHTML=n.map(([i,r,a])=>`<button data-tab="${i}" class="${i===t?"on":""}">${wr(a)}${r}</button>`).join("")+`<button class="x" data-tab="close" aria-label="Fermer">${wr("x")}</button>`,this.el.tabs.querySelectorAll("button").forEach(i=>i.addEventListener("click",()=>{e.audio.play("ui"),i.dataset.tab==="close"?e.closePanel():this.openPanel(i.dataset.tab,e)})),this.renderPanel()}closePanel(){this.el.panel.classList.add("hide"),this.panelOpen=null}renderPanel(){let t=this.G,e=t.S,n=this.el.pbody,i=this.panelOpen;if(i==="journal"){let r=Object.keys(e.quests),a=r.filter(c=>!e.quests[c].done),o=r.filter(c=>e.quests[c].done),l=c=>{let h=js[c],u=e.quests[c];return`<div class="q ${u.done?"done":""}"><b>${ss(h.title)}</b><span class="tag ${h.kind==="side"?"side":""}">${h.kind==="main"?"Principale":"Secondaire"}</span><p>${u.done?"Accomplie.":ss(Nh(e,c))}</p></div>`};n.innerHTML=`<h3>Qu\xEAtes en cours</h3>${a.length?a.map(l).join(""):"<p>Aucune qu\xEAte en cours. Parlez aux habitants de Brumeval.</p>"}${o.length?`<h3>Qu\xEAtes accomplies</h3>${o.map(l).join("")}`:""}`}else if(i==="inventory"){let r=[],a=(l,c,h,u,d)=>r.push(`<div class="it"><div class="ico" style="color:${c}">${wr(l)}</div><div><b>${ss(h)}</b><small>${ss(u)}</small></div>${d||""}</div>`);a("flask","#ff8fa0",`Potions de soin \xD7 ${e.potions}`,"Rend 60 points de vie.",e.potions?'<button class="btn small act" data-use="potion">Boire</button>':""),a("drop","#7aa8ff",`\xC9thers bleus \xD7 ${e.ethers}`,"Rend 60 points de magie.",e.ethers?'<button class="btn small act" data-use="ether">Boire</button>':""),a("bolt","#bfe3ff",`B\xE2ton de l\u2019Errant +${e.staffLvl}`,`Trait d\u2019Astre : ${Math.round(t.boltDamage())} d\xE9g\xE2ts.`),e.spells.astral&&a("flame","#ffb36a","Feu Astral",`Explosion de ${Math.round(t.fireDamage())} d\xE9g\xE2ts. Co\xFBte 18 magie.`),e.spells.nova&&a("star","#cfe6ff","Nova Lunaire",`Onde de ${Math.round(t.novaDamage())} d\xE9g\xE2ts autour de vous, qui repousse les ennemis. Co\xFBte 30 magie.`),e.charmLvl&&a("heart","#ff8fa0",`Talisman de fer +${e.charmLvl}`,"Vie maximum augment\xE9e."),e.amulet&&a("amulet","#9fd2ff","Amulette d\u2019Astrelune","Sorts renforc\xE9s de 20 %."),e.elixir&&a("flask","#9dffb0","\xC9lixir de Vitalit\xE9","Vie maximum +20 (d\xE9j\xE0 bu)."),e.crown&&a("crown","#f6c770","Couronne d\u2019Astrelune","Vie +40, sorts +25 %.");let o=e.flags;if(e.quests.main2&&!e.quests.main2.done){for(let[l,c,h]of[["mushBlue","Champignon bleu","#5a9bff"],["mushPink","Champignon rose","#ff6ac0"],["mushGreen","Champignon vert","#4dff9a"]])e.picked[l]&&a("mush",h,c,"Ingr\xE9dient pour Z\xE9phyrin.");o.scale&&a("scale","#cfe6ff","\xC9caille de Lune","Elle brille comme un bout de ciel.")}o.ember&&!(e.quests.main3&&e.quests.main3.done)&&a("ember","#ff9a4a","Braise \xC9ternelle","Chaude, mais elle ne br\xFBle pas."),a("star","#bfe3ff",`\xC9clats d\u2019\xC9toile \xD7 ${e.shards}`,"La Sentinelle d\u2019Astrelune les recherche."),a("coin","#f6c770",`${e.gold} pi\xE8ces d\u2019or`,"D\xE9pensez-les \xE0 la forge de Gaspard."),n.innerHTML=`<div class="grid">${r.join("")}</div>`,n.querySelectorAll("[data-use]").forEach(l=>l.addEventListener("click",()=>{t.useItem(l.dataset.use),this.renderPanel()}))}else if(i==="map")n.innerHTML='<canvas id="bigmap" width="720" height="720"></canvas><p style="text-align:center;color:var(--mute);margin:10px 0 0">Losange dor\xE9 : objectif en cours \xB7 fl\xE8che : vous</p>',this.drawBigMap(Nn("bigmap"),t);else if(i==="options"){let r=t.settings;n.innerHTML=`
        <div class="opt"><label for="oQ">Qualit\xE9 graphique</label><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="oQ"><option value="0">Basse</option><option value="1">Moyenne</option><option value="2">Haute</option></select><button class="btn small" id="oQa">Appliquer</button></div></div>
        <div class="opt"><label for="oS">Sensibilit\xE9 de la cam\xE9ra</label><input type="range" id="oS" min="0.3" max="2.2" step="0.05"></div>
        <div class="opt"><label for="oI">Inverser l\u2019axe vertical</label><select id="oI"><option value="0">Non</option><option value="1">Oui</option></select></div>
        <div class="opt"><label for="oV">Volume g\xE9n\xE9ral</label><input type="range" id="oV" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oM">Musique</label><input type="range" id="oM" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oX">Effets sonores</label><input type="range" id="oX" min="0" max="1" step="0.05"></div>
        <div class="opt"><label>\xC9cran</label><button class="btn small" id="oF">${wr("full")}Plein \xE9cran</button></div>
        <h3 style="margin-top:16px">Commandes</h3>
        <div class="keys">
          <kbd>ZQSD / WASD</kbd><span>Se d\xE9placer (fl\xE8ches aussi)</span><kbd>Souris</kbd><span>Regarder (cliquez dans le jeu pour capturer la souris, glissez sinon)</span>
          <kbd>Clic gauche / F</kbd><span>Trait d\u2019Astre (vise l\u2019ennemi le plus proche)</span><kbd>Clic droit / G</kbd><span>Feu Astral (une fois appris)</span>
          <kbd>C</kbd><span>Pas d\u2019ombre : un bond magique qui esquive les coups</span><kbd>E</kbd><span>Parler, ramasser, ouvrir</span><kbd>Espace</kbd><span>Sauter</span><kbd>Maj</kbd><span>Courir</span><kbd>R</kbd><span>Boire une potion</span>
          <kbd>J / M / I</kbd><span>Journal, carte, sac</span><kbd>T</kbd><span>Vue \xE0 la premi\xE8re personne / \xE0 la troisi\xE8me personne</span><kbd>H</kbd><span>Mode photo (interface masqu\xE9e)</span><kbd>V</kbd><span>Nova Lunaire (une fois apprise)</span><kbd>\xC9chap</kbd><span>Menu</span><kbd>Manette</kbd><span>Sticks, A saut, X sort, Y feu, B parler, LT esquive, LB nova, stick droit enfonc\xE9 : vue</span>
          <kbd>Tactile</kbd><span>Pouce gauche pour marcher, glisser \xE0 droite pour regarder, pincer pour zoomer</span>
        </div>
        <div class="opt" style="border:0;margin-top:12px"><label>Partie</label><button class="btn small" id="oR">Recommencer depuis le d\xE9but</button></div>
        <p style="color:var(--mute);font-size:14px">La partie est sauvegard\xE9e automatiquement dans ce navigateur.</p>`,Nn("oQ").value=String(r.quality),Nn("oS").value=r.sens,Nn("oI").value=r.invertY?"1":"0",Nn("oV").value=r.vol.master,Nn("oM").value=r.vol.music,Nn("oX").value=r.vol.sfx,Nn("oQa").addEventListener("click",()=>t.setQuality(Number(Nn("oQ").value))),Nn("oS").addEventListener("input",o=>t.setSetting("sens",Number(o.target.value))),Nn("oI").addEventListener("change",o=>t.setSetting("invertY",o.target.value==="1"));for(let[o,l]of[["oV","master"],["oM","music"],["oX","sfx"]])Nn(o).addEventListener("input",c=>t.setVolume(l,Number(c.target.value)));Nn("oF").addEventListener("click",()=>t.fullscreen());let a=!1;Nn("oR").addEventListener("click",o=>{if(!a){a=!0,o.target.textContent="Confirmer : tout effacer ?";return}t.resetGame()})}else i==="shop"&&(n.innerHTML=`<p style="margin-top:0">Votre bourse : ${wr("coin","color:var(--gold)")} <b style="color:var(--gold)">${e.gold}</b> pi\xE8ces</p><div class="grid">${Uh.map(r=>{let a=r.id==="staff"?e.staffLvl:r.id==="charm"?e.charmLvl:0,o=r.max&&a>=r.max,l=r.price*(r.max?a+1:1);return`<div class="it"><div class="ico" style="color:${{potion:"#ff8fa0",ether:"#7aa8ff",staff:"#bfe3ff",charm:"#ff8fa0"}[r.id]}">${wr({potion:"flask",ether:"drop",staff:"bolt",charm:"heart"}[r.id])}</div><div><b>${ss(r.name)}</b><small>${ss(r.desc)}${r.max?` Niveau ${a}/${r.max}.`:""}</small></div>${o?'<small class="act">Maximum</small>':`<button class="btn small act" data-buy="${r.id}" ${e.gold<l?'disabled style="opacity:.45"':""}>${l} or</button>`}</div>`}).join("")}</div>`,n.querySelectorAll("[data-buy]").forEach(r=>r.addEventListener("click",()=>{t.buy(r.dataset.buy),this.renderPanel()})))}minimap(t){let e=this.mctx,n=e.canvas.width,i=n/2,r=t.mapImg;if(!r)return;let a=t.player.pos,o=t.cam.yaw,l=n/150,c=r.width/520;e.save(),e.clearRect(0,0,n,n),e.beginPath(),e.arc(i,i,i-1,0,Math.PI*2),e.clip(),e.fillStyle="#0a0c22",e.fillRect(0,0,n,n),e.translate(i,i),e.rotate(o),e.drawImage(r,-(a.x+260)*c*(l/c),-(a.z+260)*c*(l/c),r.width*(l/c),r.height*(l/c));for(let u of t.mapMarkers()){let d=(u.x-a.x)*l,f=(u.z-a.z)*l,p=Math.hypot(d,f),g=i-10,m=d,x=f;if(p>g){if(!u.edge)continue;m=d/p*g,x=f/p*g}e.save(),e.translate(m,x),e.rotate(-o),u.type==="quest"?(e.fillStyle="#f6c770",e.strokeStyle="#2a1606",e.lineWidth=2,e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.stroke()):(e.fillStyle=u.color,e.beginPath(),e.arc(0,0,u.r||4,0,Math.PI*2),e.fill()),e.restore()}e.restore();let h=t.player.yaw;e.save(),e.translate(i,i),e.rotate(o-h+Math.PI),e.fillStyle="#ffffff",e.strokeStyle="#10122e",e.lineWidth=2,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore(),e.fillStyle="#ff8a8a",e.font="700 22px Cinzel, serif",e.textAlign="center",e.textBaseline="middle",e.fillText("N",i+Math.sin(o)*(i-16),i-Math.cos(o)*(i-16)),e.strokeStyle="rgba(180,195,255,.5)",e.lineWidth=3,e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.stroke()}drawBigMap(t,e){let n=t.getContext("2d"),i=t.width,r=e.mapImg;n.drawImage(r,0,0,i,i);let a=h=>(h+260)/520*i,o=h=>(h+260)/520*i;n.font="700 17px Cinzel, serif",n.textAlign="center";for(let[h,u,d]of[["Brumeval",0,-10],["Citadelle d\u2019Astrelune",0,-205],["Pointe-aux-Lunes",168,-62],["Gorge des Lueurs",-90,60],["Bois-Lumi\xE8re",60,140],["Clairi\xE8re",32,190],["Ruines de Vieille-Garde",-112,205],["Hameau-de-Pierre",-68,-78],["Cercle des Veilleurs",-128,36]])n.fillStyle="rgba(0,0,0,.65)",n.fillText(h,a(u)+1,o(d)+1),n.fillStyle="#f2eeff",n.fillText(h,a(u),o(d));for(let h of e.mapMarkers(!0)){let u=a(h.x),d=o(h.z);h.type==="quest"?(n.fillStyle="#f6c770",n.strokeStyle="#2a1606",n.lineWidth=2,n.beginPath(),n.moveTo(u,d-11),n.lineTo(u+8,d),n.lineTo(u,d+11),n.lineTo(u-8,d),n.closePath(),n.fill(),n.stroke()):(n.fillStyle=h.color,n.beginPath(),n.arc(u,d,(h.r||4)*.9,0,Math.PI*2),n.fill())}let l=e.player.pos,c=e.player.yaw;n.save(),n.translate(a(l.x),o(l.z)),n.rotate(Math.PI-c),n.fillStyle="#fff",n.strokeStyle="#10122e",n.lineWidth=2,n.beginPath(),n.moveTo(0,-12),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.closePath(),n.fill(),n.stroke(),n.restore()}fade(t){return this.el.fade.classList.toggle("on",t),new Promise(e=>setTimeout(e,650))}death(t,e){this.el.death.classList.toggle("hide",!t),e&&(this.el.deathTxt.textContent=e)}ending(t){this.el.ending.classList.toggle("hide",!t)}};var Yo="ombrelune-settings-v1",Zo="ombrelune-save-v1",vM={id:"cave",name:"Grotte des \xC9chos",mood:"mystic",test:()=>!1},rs={get(s){try{let t=localStorage.getItem(s);return t?JSON.parse(t):null}catch{return null}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}},del(s){try{localStorage.removeItem(s)}catch{}}},Ie=(s=0,t=0,e=0)=>new O(s,t,e),Be=Ie(),Fi=Ie(),Qs=Ie(),rm={village:"Le village aux mille lanternes",castle:"Sous le vortex d\u2019\xE9toiles",lighthouse:"Le phare au bord du monde",gorge:"La rivi\xE8re qui brille",grove:"Champignons et sortil\xE8ges",ruins:"L\xE0 o\xF9 r\xF4dent les Ombres",hamlet:"\xC0 l\u2019ombre du Colosse",forest:"La for\xEAt qui luit",circle:"Les pierres se souviennent",west:"Le vent des braises",hills:"Collines et brumes",cave:"L\xE0 o\xF9 la lune se tait"};function zh(){return{v:1,pos:[Ki.x,4,Ki.z],yaw:Math.PI,camYaw:0,hp:100,mp:60,maxHp:100,maxMp:60,lvl:1,xp:0,gold:15,shards:0,potions:2,ethers:1,staffLvl:0,charmLvl:0,amulet:!1,elixir:!1,crown:!1,spells:{astral:!1},quests:{},flags:{},picked:{},seen:{},time:0,boss:"dormant"}}var Oh=class{constructor(){this.touch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.settings=Object.assign({quality:this.touch?1:2,sens:1,invertY:!1,fp:!1,vol:{master:.8,music:.55,sfx:.8}},rs.get(Yo)||{}),this.mode="loading",this.timers=[],this.ui=new Fh,this.audio=new Dh,this.audio.vol={...this.settings.vol}}async boot(){let t=document.getElementById("c");this.engine=new Mh(t,this.settings.quality);let e=this.engine;this.ui.loading(.02,"Ouverture du grimoire\u2026");let n=await e.load((a,o)=>this.ui.loading(a*.9,o));this.world=n,this.A=n.anchors,this.ui.loading(.92,"Les habitants se r\xE9veillent\u2026"),await new Promise(a=>setTimeout(a,0)),j0(e.T),this.scene=e.scene,this.camera=e.camera,this.mapImg=s0(512),this.input=new Ph(t),this.input.sens=this.settings.sens,this.input.invertY=this.settings.invertY,this.buildPlayer(),this.cave=Q0(this.scene,e.M),e.motes.push(this.cave.worms),this.buildNPCs(),this.buildItems(),this.buildEnemies(),this.buildBoss(),this.buildFX(),this.buildFestival(),this.buildViewmodel(),this.ui.loading(.97,"Compilation des sortil\xE8ges\u2026");try{await e.renderer.compileAsync(this.scene,this.camera)}catch{}this.ui.loading(1,"Pr\xEAt");let i=rs.get(Zo);this.hasSave=!!(i&&i.v===1),this.S=this.hasSave?Object.assign(zh(),i):zh(),this.applyState(),this.player.char.root.visible=!1,this.bindUI(),window.addEventListener("resize",()=>e.resize()),addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.ui.hideLoading(),this.mode="title",this.ui.showTitle(this.hasSave,this.touch),this.titleT=0,this.shot=0,this.last=performance.now();let r=a=>{let o=Math.min(.05,Math.max(.001,(a-this.last)/1e3));if(this.last=a,!this.paused)try{this.frame(o)}catch(l){console.error(l)}requestAnimationFrame(r)};requestAnimationFrame(r),this.W=we,window.__omb=this}bindUI(){let t=this.ui.el,e=i=>{this.audio.init(),this.audio.setVolumes(this.settings.vol),this.audio.play("ui"),i&&(this.S=zh(),this.applyState(),rs.del(Zo)),this.startPlay(i)};t.bNew.addEventListener("click",()=>e(!0)),t.bCont.addEventListener("click",()=>e(!1)),t.bOptT.addEventListener("click",()=>{this.audio.init(),this.openPanel("options")}),t.bFullT.addEventListener("click",()=>this.fullscreen());let n=document.documentElement;!n.requestFullscreen&&!n.webkitRequestFullscreen&&t.bFullT.classList.add("hide"),t.bMenu.addEventListener("click",()=>this.openPanel("journal")),t.bJour.addEventListener("click",()=>this.openPanel("journal")),t.bMap.addEventListener("click",()=>this.openPanel("map")),document.getElementById("bPhoto").addEventListener("click",()=>this.togglePhoto(!0)),document.getElementById("bView").addEventListener("click",()=>this.setFP(!this.fp)),this.setFP(!!this.settings.fp,!0),document.getElementById("bPhotoExit").addEventListener("click",()=>this.togglePhoto(!1)),t.bRevive.addEventListener("click",()=>this.revive()),t.bEnd.addEventListener("click",()=>{this.ui.ending(!1),this.mode="play",this.audio.setMood("calm")}),this.engine.canvas.addEventListener("click",()=>{this.audio.init(),this.mode==="play"&&!this.touch&&this.input.requestLock()})}async startPlay(t){await this.ui.fade(!0),this.ui.hideTitle(),this.applyState(),this.player.char.root.visible=!0,this.mode="play",this.ui.hud(!0,this.touch),this.ui.stats(this.S),this.engine.post.grade.uFade.value=0,this.ui.fade(!1),t&&(setTimeout(()=>this.ui.banner("Brumeval",rm.village),700),setTimeout(()=>this.ui.toast("Une \xE9trange nuit tombe sur le royaume\u2026 <b>Trouvez Lucien le Barde</b> pr\xE8s de la place du march\xE9.",7),2600),this.S.seen.village=!0),this.region=null,this.save()}snapshot(){let t=this.player,e=this.S;if(t&&t.inCave){let n=this.A.cave;e.pos=[n.x-4.5,this.groundAt(n.x-4.5,n.z,60),n.z]}else t&&!t.onTop?e.pos=[t.pos.x,t.pos.y,t.pos.z]:t&&t.onTop&&(e.pos=[this.A.lhDoor.x,this.A.lhDoor.y+.2,this.A.lhDoor.z]);return t&&(e.yaw=t.yaw,e.camYaw=this.cam.yaw),JSON.parse(JSON.stringify(e))}save(){this.S&&["play","dialog","panel","photo"].includes(this.mode)&&!this.bossActive&&rs.set(Zo,this.snapshot())}recalc(){let t=this.S;t.maxHp=100+15*(t.lvl-1)+25*t.charmLvl+(t.elixir?20:0)+(t.crown?40:0),t.maxMp=60+8*(t.lvl-1),t.hp=Math.min(t.hp,t.maxHp),t.mp=Math.min(t.mp,t.maxMp)}applyState(){let t=this.S,e=this.player;e.inCave&&this.setCave(!1),this.recalc(),e.pos.set(t.pos[0],t.pos[1],t.pos[2]),e.pos.y=Math.max(e.pos.y,this.groundAt(e.pos.x,e.pos.z,e.pos.y+2)),e.vel.set(0,0,0),e.yaw=t.yaw,e.onTop=!1,e.safe.copy(e.pos),this.cam.yaw=t.camYaw??Qi(t.yaw+Math.PI),this.cam.pitch=.3,this.cam.dist=6,this.refreshWorld(),this.lightLighthouse(!!t.flags.lighthouse,!0),this.openGate(!!(t.quests.shards&&t.quests.shards.done),!0),this.calmSky=t.boss==="dead",this.engine.sky.uniforms.uCalm.value=this.calmSky?1:0,this.resetBoss(t.boss==="dead"),this.player.char.root.position.copy(e.pos),this.ui.stats(t)}buildPlayer(){let t=Ch("player");this.scene.add(t.root);let e=Ve(0,0,0,9095423,1.7,7.5,0,6);e.dynamic=!0;let n=new Et(new jn(.09),new be({color:new pt(4,1.6,.3)}));n.position.set(.18,0,.1),t.hips.o.add(n),n.visible=!1,this.player={char:t,pos:Ie(),vel:Ie(),yaw:Math.PI,grounded:!0,onTop:!1,safe:Ie(),inv:0,stepT:0,cd:0,cd2:0,hurtT:0,lastHit:99,staffLight:e,ember:n,speed:0,inWater:!1,roll:null,rollCd:0},this.cam={yaw:0,pitch:.3,dist:6,cur:6,shake:0,pos:Ie(),look:Ie(),idle:0}}waterLevel(t,e){return t>Jt.w0-4&&t<Jt.e0+4&&Math.abs(e-fe(t))<9?yn(t):t>hn(e)-30?0:null}groundAt(t,e,n=1e9){if(n<-60)return Ye.y;let i=Xt(t,e),r=dh(t,e,n);r&&r.y>i&&(i=r.y);let a=this.waterLevel(t,e);return a!==null&&i<a-1&&(i=a-1),i}updatePlayer(t,e){let n=this.player,i=this.S,r=n.char,a=this.mode==="play"&&!this.cutscene,o=a?e.mx:0,l=a?e.my:0,c=this.cam.yaw,h=-Math.sin(c),u=-Math.cos(c),d=Math.cos(c),f=-Math.sin(c),p=h*-l+d*o,g=u*-l+f*o,m=Math.min(1,Math.hypot(p,g)),x=e.run&&m>.3,v=m>.06?(x?7.6:4.4)*Math.max(.35,m):0;n.inWater&&(v*=.55),n.onTop&&(v=Math.min(v,2.6));let b=0,_=0;if(n.rollCd-=t,a&&e.actions.has("dodge")&&!n.roll&&n.rollCd<=0&&n.grounded&&!n.onTop&&!n.inWater){let z=Math.sin(n.yaw),B=Math.cos(n.yaw);if(m>.2){let V=Math.hypot(p,g);z=p/V,B=g/V}n.roll={t:0,dur:.38,dx:z,dz:B},n.yaw=Math.atan2(z,B),n.inv=Math.max(n.inv,.42),n.rollCd=.7,this.audio.play("dash");let k=this.engine;k.sparks.burst(n.pos.x,n.pos.y+1,n.pos.z,26,2.2,.6,.28,.5,.75,1,{up:.5}),k.smoke.burst(n.pos.x,n.pos.y+.6,n.pos.z,8,1.2,.8,.8,.08,.06,.16,{up:.5,grow:1.4,alpha:.6})}if(n.roll){let z=n.roll;z.t+=t;let B=Math.min(1,z.t/z.dur),k=13*(1-B*B*.5);n.vel.x=z.dx*k,n.vel.z=z.dz*k,r.roll=B,n.blink=B>.14&&B<.78;for(let V=0;V<3;V++)this.engine.sparks.emit(n.pos.x+(Math.random()-.5)*.5,n.pos.y+.4+Math.random()*1.2,n.pos.z+(Math.random()-.5)*.5,-z.dx*1.5,.3,-z.dz*1.5,.45,.24,.45,.7,1,{drag:2});z.t>=z.dur&&(n.roll=null,r.roll=null,n.blink=!1,this.engine.sparks.burst(n.pos.x,n.pos.y+1,n.pos.z,16,1.6,.5,.24,.5,.75,1,{up:.4}))}else{if(m>.06){let B=Math.hypot(p,g);b=p/B*v,_=g/B*v,n.yaw=pa(n.yaw,Math.atan2(p,g),12,t)}this.fp&&this.mode!=="title"&&(n.yaw=Qi(this.cam.yaw+Math.PI));let z=n.grounded?12:2.5;n.vel.x=Ee(n.vel.x,b,z,t),n.vel.z=Ee(n.vel.z,_,z,t)}let E=n.pos.x,S=n.pos.z,y=E+n.vel.x*t,M=S+n.vel.z*t;if(!n.onTop){let z=this.groundAt(E,S,n.pos.y+1),B=(k,V)=>{let G=this.groundAt(k,V,n.pos.y+1),Y=Math.hypot(k-E,V-S)+1e-4;return G-z>Math.max(.5,Y*1.25)&&G>n.pos.y+.45};B(y,M)&&(B(y,S)?B(E,M)?(y=E,M=S):y=E:M=S)}if(n.pos.x=y,n.pos.z=M,n.onTop||ko(n.pos,.38,n.pos.y+.6),n.inCave){let z=n.pos.x-Ye.x,B=n.pos.z-Ye.z,k=Math.hypot(z,B)||1,V=Ye.R-1.3;k>V&&(n.pos.x=Ye.x+z/k*V,n.pos.z=Ye.z+B/k*V)}n.pos.x=de(n.pos.x,-247,247),n.pos.z=de(n.pos.z,-247,247);let R=hn(n.pos.z)+6,w=this.world.details&&this.world.details.userData.pier;if(n.pos.x>R&&(w&&Math.abs(n.pos.z-w.z)<w.hz+.6&&n.pos.y>w.y-.8?(n.pos.x=Math.min(n.pos.x,w.x1-.45),n.pos.z=de(n.pos.z,w.z-w.hz+.35,w.z+w.hz-.35)):n.pos.x=R),n.onTop){let z=this.A.lhTop,B=Math.hypot(n.pos.x-z.x,n.pos.z-z.z)||.001,k=de(B,2.75,3.25);n.pos.x=z.x+(n.pos.x-z.x)/B*k,n.pos.z=z.z+(n.pos.z-z.z)/B*k}a&&e.actions.has("jump")&&n.grounded&&!n.onTop&&(n.vel.y=n.inWater?5:8.4,n.grounded=!1,this.audio.play("jump")),n.vel.y-=24*t,n.pos.y+=n.vel.y*t;let T=n.onTop?this.A.lhTop.y-1.8:this.groundAt(n.pos.x,n.pos.z,n.pos.y+.3);n.pos.y<=T?(!n.grounded&&n.vel.y<-14&&(this.audio.play("land"),this.cam.shake=Math.max(this.cam.shake,.25)),n.pos.y=T,n.vel.y=0,n.grounded=!0):n.grounded&&n.vel.y<=0&&n.pos.y-T<.55?(n.pos.y=T,n.vel.y=0):n.grounded=!1;let C=Xt(n.pos.x,n.pos.z),F=this.waterLevel(n.pos.x,n.pos.z);if(n.inWater=!n.onTop&&!n.inCave&&F!==null&&C<F-.25&&n.pos.y<F,n.grounded&&!n.inWater&&!n.onTop&&!n.inCave){let z=Xt(n.pos.x+.5,n.pos.z)-Xt(n.pos.x-.5,n.pos.z);Math.abs(z)<.6&&n.safe.copy(n.pos)}n.pos.y<-12&&!n.inCave&&this.fallen();let L=Math.hypot(n.vel.x,n.vel.z);if(n.speed=L,r.root.position.copy(n.pos),n.inWater&&(r.root.position.y=Math.max(n.pos.y,(F??0)-.85)),r.root.rotation.y=n.yaw,r.update(t,L/4.4,n.grounded),n.grounded&&L>1&&(n.stepT-=t*L/4.4,n.stepT<=0)){n.stepT=x?.3:.38;let z=!!dh(n.pos.x,n.pos.z,n.pos.y)||ga(n.pos.x,n.pos.z)>.4;this.audio.play("step",{stone:z,vol:.7}),n.inWater&&this.engine.smoke.burst(n.pos.x,(F??0)+.1,n.pos.z,4,1.2,.6,.5,.5,.7,1,{up:1.5,alpha:.7,grav:3})}r.staffTip.getWorldPosition(Be),Object.assign(n.staffLight,{x:Be.x,y:Be.y,z:Be.z}),n.ember.visible=!!(i.flags.ember&&!(i.quests.main3&&i.quests.main3.done)),n.lastHit+=t,i.mp=Math.min(i.maxMp,i.mp+t*5),n.lastHit>6&&(i.hp=Math.min(i.maxHp,i.hp+t*(this.bossActive?1:2.5))),n.cd-=t,n.cd2-=t,n.cd3=(n.cd3||0)-t,n.inv-=t}async fallen(){if(this._falling)return;this._falling=!0;let t=this.player;this.damagePlayer(15,!0),await this.ui.fade(!0),t.pos.copy(t.safe),t.vel.set(0,0,0),this.S.hp>0&&this.ui.toast("Vous avez chut\xE9\u2026 et \xEAtes revenu sur la terre ferme."),this.ui.fade(!1),this._falling=!1}updateCamera(t,e){let n=this.cam,i=this.player,r=this.camera;if(this.mode==="play"||this.mode==="dialog"||this.mode==="photo"){let f=this.mode==="photo";n.yaw-=e.look.dx*.0042,n.pitch=de(n.pitch+e.look.dy*.0032,f?-.3:-.35,f?1.45:1.25),n.dist=de(n.dist+e.zoom*(f?1.2:.6),2.6,f?30:11);let p=Math.hypot(i.vel.x,i.vel.z)>1.5;e.look.dx||e.look.dy?n.idle=0:n.idle+=t,p&&n.idle>1.6&&this.touch&&(n.yaw=pa(n.yaw,i.yaw+Math.PI,.8,t))}if(this.mode==="play"&&(!this.fp&&e.zoom<0&&n.dist<=2.61?(this._zin=(this._zin||0)-e.zoom,this._zin>2.5&&(this._zin=0,this.setFP(!0))):e.zoom>=0&&(this._zin=0),this.fp&&e.zoom>.6&&this.setFP(!1)),this.fp&&this.mode!=="title"&&this.mode!=="photo"){this.dialogCam&&(n.yaw=pa(n.yaw,this.dialogCam.yawFP,4,t),n.pitch=Ee(n.pitch,.06,4,t)),n.pitch=de(n.pitch,-1.2,1.2);let f=i.grounded?Math.min(1,Math.hypot(i.vel.x,i.vel.z)/4.4):0,g=(i.inWater?Math.max(i.pos.y,(this.waterLevel(i.pos.x,i.pos.z)??0)-.85):i.pos.y)+1.58+Math.abs(Math.sin(i.char.phase))*.045*f;r.position.set(i.pos.x,g,i.pos.z),n.look.set(i.pos.x,g,i.pos.z);let m=Math.cos(n.pitch),x=Math.sin(n.pitch);if(r.lookAt(i.pos.x-Math.sin(n.yaw)*m,g-x,i.pos.z-Math.cos(n.yaw)*m),n.shake>0){n.shake=Math.max(0,n.shake-t*1.6);let v=n.shake*n.shake*.12;r.rotation.x+=(Math.random()-.5)*v,r.rotation.y+=(Math.random()-.5)*v}i.char.root.visible=!1;return}if(this.bossActive&&this.mode==="play"&&n.idle>1.2&&!this.fp){let f=this.colossus.root.position;n.yaw=pa(n.yaw,Math.atan2(i.pos.x-f.x,i.pos.z-f.z),1.3,t),n.pitch=Ee(n.pitch,.05,1.3,t)}if(this.dialogCam){let f=this.dialogCam;n.yaw=pa(n.yaw,f.yaw,3,t),n.pitch=Ee(n.pitch,.12,3,t),n.dist=Ee(n.dist,3.6,3,t)}let a=Be.set(i.pos.x,(i.inWater?Math.max(i.pos.y,(this.waterLevel(i.pos.x,i.pos.z)??0)-.85):i.pos.y)+1.55+(this.bossActive?.6:0),i.pos.z);n.look.lerp(a,1-Math.exp(-14*t)),n.look.distanceTo(a)>6&&n.look.copy(a);let o=Math.cos(n.pitch),l=Math.sin(n.pitch),c=Fi.set(Math.sin(n.yaw)*o,l,Math.cos(n.yaw)*o),h=this.bossActive?Math.max(n.dist,8.5):n.dist;if(!i.onTop){let f=n.look.x+c.x*h,p=n.look.z+c.z*h,g=D0(n.look.x,n.look.z,f,p,n.look.y+c.y*h*.5);g<1&&(h=Math.max(1.2,h*g-.35));for(let m=1;m<=6;m++){let x=m/6,v=n.look.x+c.x*h*x,b=n.look.z+c.z*h*x,_=n.look.y+c.y*h*x;if(i.inCave?_>Lh(v,b)-.7||Math.hypot(v-Ye.x,b-Ye.z)>Ye.R-.6:Xt(v,b)>_-.3){h=Math.max(1.2,h*(x-.17));break}}}if(!i.onTop)for(let f=0;f<7&&h>1.4&&I0(n.look.x+c.x*h,n.look.y+c.y*h,n.look.z+c.z*h);f++)h-=.6;n.cur=h<n.cur?Ee(n.cur,h,20,t):Ee(n.cur,h,3,t),i.char.root.visible=this.mode!=="title"&&n.cur>1.5&&!i.blink,r.position.copy(n.look).addScaledVector(c,n.cur);let u=(i.inCave?Ye.y:Xt(r.position.x,r.position.z))+.35;r.position.y<u&&!i.onTop&&(r.position.y=u),r.lookAt(n.look);let d=this.colossus;if(d&&(this.bossActive||d.state==="rising")&&!this.dialogCam){let f=d.head.getWorldPosition(Qs);r.getWorldDirection(Fi);let p=f.x-r.position.x,g=f.z-r.position.z,m=Math.hypot(Fi.x,Fi.z)*Math.hypot(p,g)||1;n.bossW=Ee(n.bossW||0,.15*de((Fi.x*p+Fi.z*g)/m,0,1),3,t)}else n.bossW=Ee(n.bossW||0,0,3,t);if(n.bossW>.01&&r.lookAt(Be.copy(n.look).lerp(d.head.getWorldPosition(Qs),n.bossW)),n.shake>0){n.shake=Math.max(0,n.shake-t*1.6);let f=n.shake*n.shake*.35;r.position.x+=(Math.random()-.5)*f,r.position.y+=(Math.random()-.5)*f,r.position.z+=(Math.random()-.5)*f}}updateTitleCam(t){let e=[[[0,6.2,46],[0,6.6,31],[0,12,-64]],[[0,16.2,-101],[0,16.8,-113],[0,26,-190]],[[47,0,68.5],[41,0,69.5],[6,2,76]],[[19,0,151],[24,0,156],[30,2,166]],[[178,0,25],[172,0,15],[168,26,-40]],[[-54,0,-82],[-61,0,-89],[-100,12,-146]]],n=8;this.titleT+=t,this.titleT>n&&(this.titleT-=n,this.shot=(this.shot+1)%e.length);let[i,r,a]=e[this.shot],o=this.titleT/n,l=o*o*(3-2*o),c=te(i[0],r[0],l),h=te(i[2],r[2],l),u=i[1]>0?i[1]:this.groundAt(i[0],i[2])+1.8,d=r[1]>0?r[1]:this.groundAt(r[0],r[2])+1.8,f=this.camera;f.position.set(c,Math.max(te(u,d,l),this.groundAt(c,h)+1.2),h),f.lookAt(a[0],a[1],a[2]);let p=Math.min(1,Math.min(this.titleT,n-this.titleT)/.8);this.engine.post.grade.uFade.value=1-p,this.player.pos.copy(f.position)}buildNPCs(){let t=this.A,e=[["lucien",t.lucien,-Math.PI/2,"lute"],["berthe",t.berthe,Math.PI/2,"feed"],["gaspard",t.gaspard,Math.PI/2,"hammer"],["margot",t.margot,0,"cane"],["zephyrin",t.zephyrin,Math.PI,"stir"],["ysolde",t.ysolde,-Math.PI/2,"lantern"],["aldric",t.aldric,Math.PI/4,"guard"],["tobias",t.tobias,0,"fish"],["sentinel",t.sentinel,0,"guard"]];this.npcs=[];for(let[i,r,a,o]of e){let l=Ch(i);i==="tobias"&&(l.pose="sit");let c=a;i==="zephyrin"&&(c=Math.atan2(t.cauldron.x-r.x,t.cauldron.z-r.z)),i==="gaspard"&&(c=Math.atan2(t.anvil.x-r.x,t.anvil.z-r.z)),l.root.position.copy(r),i==="tobias"&&(l.root.position.y=this.groundAt(r.x,r.z)+.02),l.root.rotation.y=c,l.setAction(o),this.scene.add(l.root);let h={id:i,c:l,home:r.clone(),yaw0:c,act:o,pos:l.root.position,talking:!1};if(this.npcs.push(h),i==="ysolde"){let u=Ve(0,0,0,16756832,3.5,8,.15,2);u.dynamic=!0,h.light=u}}[[[-2,30],[-2,-40],[2,-40],[2,30]],[[-50,-4],[50,-4]],[[12,-10],[26,-10],[26,-22],[12,-22]],[[-8,-60],[8,-60],[0,-72]]].forEach((i,r)=>{let a=Ch("villager",r+1);this.scene.add(a.root);let o=i[0];a.root.position.set(o[0],4,o[1]),this.npcs.push({id:"villager",c:a,path:i,wp:1,pos:a.root.position,home:a.root.position.clone(),yaw0:0,act:"idle",wait:0,talking:!1})})}updateNPCs(t){let e=this.player;for(let n of this.npcs){let i=n.c,r=n.pos.distanceTo(e.pos);if(i.root.visible=r<110,r>110)continue;let a=0;if(n.path&&!n.talking){if(n.wait>0)n.wait-=t;else if(r>2.2){let[o,l]=n.path[n.wp],c=o-n.pos.x,h=l-n.pos.z,u=Math.hypot(c,h);u<.6?(n.wp=(n.wp+1)%n.path.length,n.wait=1+Math.random()*3):(n.pos.x+=c/u*1.3*t,n.pos.z+=h/u*1.3*t,Ui(i.root,Math.atan2(c,h),t,5),a=.32),n.pos.y=this.groundAt(n.pos.x,n.pos.z)}}if(n.path&&this.S&&this.S.boss==="dead"&&!n.talking&&r<45&&i.action==="idle"&&Math.random()<t*.12&&i.setAction("cheer"),n.path&&(r<5&&!n.waved&&!n.talking&&(n.waved=!0,i.setAction("wave"),n.waveT=1.8),r>14&&(n.waved=!1),n.waveT>0&&(n.waveT-=t,Ui(i.root,Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z),t,5),n.waveT<=0&&i.action==="wave"&&i.setAction("idle"))),n.id==="lucien"&&i.action==="lute"&&r<16&&this.mode!=="loading"&&(n.luteT=(n.luteT||0)-t,n.luteT<=0&&(n.luteT=Math.random()<.15?1.1:.2+Math.random()*.35,this.audio.lute(Math.pow(1-r/16,1.5)*.9))),n.id==="gaspard"&&i.action==="hammer"&&r<40){let o=Math.abs(Math.sin(i.t*2.6));if(o>.97&&!n.struck){n.struck=!0;let l=this.A.anvil;this.engine.sparks.burst(l.x,l.y+.05,l.z,12,3.2,.5,.12,1,.65,.25,{up:1.5,grav:7}),r<22&&this.audio.play("anvil",{vol:Math.pow(1-r/22,1.4)})}else o<.9&&(n.struck=!1)}if(n.id==="zephyrin"&&(i.tasting&&!n.tasted?(n.tasted=!0,r<11&&this.mode==="play"&&(!this.bub||this.bub.n!==n)&&this.say(n,sm(),3)):i.tasting||(n.tasted=!1)),n.talking)Ui(i.root,Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z),t,6),i.lookTarget=0;else if(!n.path)if(Ui(i.root,n.yaw0,t,2),r<7){let o=Qi(Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-i.root.rotation.y);i.lookTarget=de(o,-1.1,1.1)}else i.lookTarget=0;i.update(t,a,!0),n.light&&(i.elbowL.o.getWorldPosition(Be),Object.assign(n.light,{x:Be.x,y:Be.y-.45,z:Be.z}))}}say(t,e,n=3.6){this.bub={n:t,t:n},this.bubbleEl.textContent=e,this.bubbleEl.classList.remove("hide"),t.bubCd=this.engine.time+24+Math.random()*12}updateBubbles(t){let e=this.player.pos,n=this.bubbleEl;if(this.bub){let a=this.bub.n;if(this.bub.t-=t,this.bub.t<=0||this.mode!=="play"||a.talking||a.pos.distanceTo(e)>14){this.bub=null,n.classList.add("hide");return}let o=this.screen(Be.set(a.pos.x,a.pos.y+2.1*a.c.body.scale.y,a.pos.z));o?(n.style.left=o.x+"px",n.style.top=o.y+"px",n.style.visibility="visible"):n.style.visibility="hidden";return}if(this.mode!=="play"||(this._bubT=(this._bubT||0)-t,this._bubT>0))return;this._bubT=.6;let i=null,r=7;for(let a of this.npcs){if(a.talking||(a.bubCd||0)>this.engine.time)continue;let o=a.pos.distanceTo(e);o<r&&o>1.5&&(r=o,i=a)}i&&this.say(i,im(i.id,this.S))}talk(t){if(this.ui.inDialog)return;this.mode="dialog",this.input.releaseLock(),t.talking=!0,t.c.setAction(t.id==="lucien"?"lute":"talk");let e=this.player;e.yaw=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),this.dialogCam={yaw:Qi(e.yaw+Math.PI+.55),yawFP:Qi(e.yaw+Math.PI)};let n=nm(t.id,this.S,this);this.ui.dialog(Dd[t.id]||"Villageois",n,{onAct:i=>this.dialogAct(i,t),onBlip:()=>this.audio.play("talk"),onEnd:()=>{t.talking=!1,t.c.setAction(t.act),this.dialogCam=null,this.mode==="dialog"&&(this.mode="play"),this.pendingShop&&(this.pendingShop=!1,this.openPanel("shop")),this.save()}})}dialogAct(t,e){let n=this.S,i=n.quests,r=o=>{i[o]||(i[o]={step:0,done:!1},this.ui.toast(`Nouvelle qu\xEAte : <b>${js[o].title}</b>`,5),this.audio.play("quest"))},a=o=>{i[o]&&!i[o].done&&(i[o].done=!0,this.ui.banner("Qu\xEAte accomplie",js[o].title),this.audio.play("quest"))};switch(t){case"startMain1":r("main1");break;case"startMain2":i.main1||(i.main1={step:0,done:!1}),a("main1"),r("main2"),this.updateMain2();break;case"brew":this.brewFX();break;case"finishMain2":a("main2"),n.spells.astral=!0,this.gainXP(60),this.ui.toast("Sort appris : <b>Feu Astral</b> (clic droit, G ou bouton flamme)",7),r("main3");break;case"main3Step1":i.main3&&i.main3.step===0&&(i.main3.step=1,this.audio.play("quest"));break;case"main4Step1":i.main4&&i.main4.step===0&&(i.main4.step=1,this.audio.play("quest"),this.ui.toast("Entrez dans l\u2019ar\xE8ne au pied de la colline du Colosse.",6));break;case"startHens":r("hens");break;case"finishHens":a("hens"),this.addGold(40),n.potions+=2,this.gainXP(40),this.ui.toast("+2 <b>Potions de soin</b>");break;case"startCat":r("cat");break;case"finishCat":a("cat"),n.elixir=!0,this.recalc(),n.hp=n.maxHp,this.gainXP(40),this.ui.toast("<b>\xC9lixir de Vitalit\xE9</b> : vie maximum +20");break;case"startShades":r("shades"),n.flags.shadeKills=0;break;case"finishShades":a("shades"),n.amulet=!0,this.gainXP(60),this.addGold(30),this.ui.toast("<b>Amulette d\u2019Astrelune</b> : sorts +20 %");break;case"startShards":r("shards"),n.shards>=10&&(i.shards.step=1);break;case"finishShards":a("shards"),this.openGate(!0,!1),this.gainXP(80);break;case"askTobias":n.flags.askedTobias=!0,i.main2&&i.main2.step===0&&(n.flags.mushrooms||0)>=3&&(i.main2.step=1);break;case"shop":this.pendingShop=!0;break;default:break}this.refreshWorld(),this.ui.stats(n)}refreshWorld(){for(let t of this.items)t.refresh();for(let t of this.hens)t.refresh();this.cat.refresh()}updateMain2(){let t=this.S,e=t.quests.main2;if(!e||e.done)return;let n=t.flags.mushrooms||0;e.step=n>=3&&t.flags.scale?2:n>=3?1:0}buildItems(){let t=this.A,e=this.engine.M,n=this.engine.T;this.items=[];let i=c=>new Vi({map:n.glow,color:c,blending:Qe,depthWrite:!1,transparent:!0}),r=c=>(this.items.push(c),c),a=mh();for(let[c,h,u]of[["mushBlue",4885759,"mush_blue"],["mushPink",16732080,"mush_pink"],["mushGreen",4063130,"mush_green"]]){let d=new ae;d.add(new Et(a.stem,e.mushStem),new Et(a.cap,e[u]));let f=new Ai(i(h));f.scale.setScalar(3.2),f.position.y=1.2,d.add(f),d.scale.setScalar(1.6);let p=t[c];d.position.copy(p),this.scene.add(d);let g=Ve(p.x,p.y+1.5,p.z,h,4,9,.2,2.5);r({id:c,obj:d,pos:p,r:2.4,light:g,label:"Cueillir le champignon luminescent",visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.picked[c],use:()=>{this.S.picked[c]=!0,this.S.flags.mushrooms=(this.S.flags.mushrooms||0)+1,this.pickupFX(p,h),this.ui.toast(`Champignon cueilli (${this.S.flags.mushrooms}/3)`),this.updateMain2()}})}{let c=new ae,h=new Et(new en(.32,20),new Ne({color:2109520,emissive:11066623,emissiveIntensity:2.6,metalness:1,roughness:.15,side:ze}));h.rotation.x=-1.2,c.add(h);let u=new Ai(i(10475775));u.scale.setScalar(2.2),c.add(u);let d=t.scale.clone();d.y=Math.max(d.y,yn(d.x)-.25)+.25,c.position.copy(d),this.scene.add(c);let f=Ve(d.x,d.y+.6,d.z,10475775,3,7,.1,2);r({id:"scale",obj:c,pos:d,r:2.4,light:f,label:"Ramasser l\u2019\xC9caille de Lune",spin:h,visible:()=>!!(this.S.quests.main2&&!this.S.quests.main2.done)&&!this.S.flags.scale,use:()=>{this.S.flags.scale=!0,this.pickupFX(d,10475775),this.ui.toast("<b>\xC9caille de Lune</b> trouv\xE9e !"),this.updateMain2()}})}{let c=new ae,h=new Et(new jn(.28),new be({color:new pt(4,1.4,.25)}));h.scale.y=1.5,c.add(h);let u=new Ai(i(16747066));u.scale.setScalar(2.6),c.add(u);let d=t.altar.clone();d.y+=.1,c.position.copy(d),this.scene.add(c),r({id:"ember",obj:c,pos:d,r:2.8,label:"Prendre la Braise \xC9ternelle",spin:h,visible:()=>!this.S.flags.ember,use:()=>{let f=this.S.quests.main3;if(!f||f.step<1)return this.ui.toast("Une braise qui ne s\u2019\xE9teint jamais\u2026 Mieux vaut ne pas y toucher sans raison."),!1;this.S.flags.ember=!0,f.step=2,this.pickupFX(d,16747066),this.audio.play("quest"),this.ui.toast("<b>Braise \xC9ternelle</b> obtenue ! Portez-la au sommet du phare.",6),this.S.flags.guardian||this.spawnGuardian()}})}t.shards.forEach((c,h)=>{let u=new ae,d=new Et(new jn(.32),new be({color:new pt(1.6,2.4,4.2)}));d.scale.y=1.4,u.add(d);let f=new Ai(i(10474239));f.scale.setScalar(2.4),u.add(f);let p=c.clone();p.y+=1.1,u.position.copy(p),this.scene.add(u),r({id:"shard"+h,obj:u,pos:p,r:1.7,auto:!0,spin:d,shard:!0,visible:()=>!this.S.picked["shard"+h],use:()=>{this.S.picked["shard"+h]=!0,this.S.shards++,this.pickupFX(p,10474239),this.audio.play("crystal"),this.ui.toast(`\xC9clat d\u2019\xC9toile (${this.S.shards}/10)`);let g=this.S.quests.shards;g&&!g.done&&this.S.shards>=10&&(g.step=1,this.ui.toast("Les 10 \xE9clats sont r\xE9unis ! Retournez voir la Sentinelle.",6))}})}),[[t.cave.x-7,t.cave.z+5.8,45,1,0],[-131,4,35,0,1],[-118,186,50,1,1],[188,36,30,1,0],[-31,-99,35,0,1],[Jt.w0+8,fe(Jt.w0+8)-8,40,1,0],[55,200,30,1,0],[0,-163,120,2,2],...this.cave.chestSpots.map(([c,h])=>[c,h,70,1,2,Ye.y])].forEach(([c,h,u,d,f,p],g)=>{let m=p??(g===7?14:this.groundAt(c,h)),x=new ae,v=new Et(new mn(1,.55,.66).translate(0,.275,0),e.wood),b=new ae;b.position.set(0,.55,-.33),b.add(new Et(new mn(1.02,.24,.68).translate(0,.12,.34),e.wood));for(let S of[-.36,.36])v.add(new Et(new mn(.08,.57,.68).translate(S,.275,0),e.gold)),b.add(new Et(new mn(.08,.26,.7).translate(S,.12,.34),e.gold));x.add(v,b);let _=Ie(c,m,h);x.position.copy(_),x.rotation.y=Math.atan2(-c,-h)+(g===7?Math.PI:0),g===7&&(x.rotation.y=0),p!==void 0&&(x.rotation.y=Math.atan2(Ye.x-c,Ye.z-h)),this.scene.add(x),xe(c,h,.55,{ymax:m+.9,cave:m<-60});let E=g===7;r({id:"chest"+g,obj:x,pos:_,r:2.2,lid:b,label:E?"Ouvrir le coffre royal":"Ouvrir le coffre",chest:!0,visible:()=>E?!!(this.S.quests.shards&&this.S.quests.shards.done):!0,opened:()=>!!this.S.picked["chest"+g],use:()=>{this.S.picked["chest"+g]=!0,this.audio.play("open"),this.addGold(u),this.S.potions+=d,this.S.ethers+=f,this.engine.sparks.burst(c,m+.8,h,30,4,1.2,.25,1,.8,.3,{up:3,grav:6});let S=`Coffre : <b>${u} pi\xE8ces d\u2019or</b>`;d&&(S+=` + ${d} potion${d>1?"s":""}`),f&&(S+=` + ${f} \xE9ther${f>1?"s":""}`),E&&(this.S.crown=!0,this.recalc(),this.S.hp=this.S.maxHp,S+=" + <b>Couronne d\u2019Astrelune</b> !",this.ui.banner("Couronne d\u2019Astrelune","Vie +40 \xB7 sorts +25 %")),this.ui.toast(S,5)}})});{let c=t.cave,h=this.cave;r({id:"caveIn",pos:Ie(c.x-.5,c.y,c.z),r:4.6,keep:!0,label:"Entrer dans la grotte",visible:()=>!this.player.inCave,use:()=>(this.enterCave(!0),!1)}),r({id:"caveOut",pos:h.exit.clone(),r:3.4,keep:!0,label:"Sortir de la grotte",visible:()=>!!this.player.inCave,use:()=>(this.enterCave(!1),!1)}),r({id:"grimoire",pos:h.altar.clone().setY(Ye.y+1.2),r:3.2,keep:!0,label:()=>this.S.spells.nova?"Relire le Grimoire des \xC9chos":"Lire le Grimoire des \xC9chos",visible:()=>!!this.player.inCave,use:()=>(this.readGrimoire(),!1)})}r({id:"lhDoor",pos:t.lhDoor,r:2.6,label:"Monter au sommet du phare",visible:()=>!0,keep:!0,use:()=>(this.climbLighthouse(!0),!1)}),r({id:"lhLamp",pos:t.lhTop,r:4.2,keep:!0,top:!0,label:()=>this.S.flags.ember&&!this.S.flags.lighthouse?"Rallumer la Flamme du Phare":"Redescendre l\u2019escalier",visible:()=>this.player.onTop,use:()=>(this.S.flags.ember&&!this.S.flags.lighthouse?this.relightLighthouse():this.climbLighthouse(!1),!1)});for(let c of this.items)c.refresh=()=>{let h=c.visible();c.obj&&(c.obj.visible=h&&!(!c.chest&&this.S.picked[c.id]&&!c.keep)),c.light&&(c.light.on=c.obj?c.obj.visible:!1),c.chest&&c.lid&&(c.lid.rotation.x=c.opened()?-1.9:0)};this.hens=[],[[17,-13],[-1.5,-30],[2.5,20],[-6,-62],[-40,-4]].forEach(([c,h],u)=>{let d=new Eh([15920352,12088378,15920352,5917242,14200944][u]);this.scene.add(d.root);let f={c:d,i:u,home:Ie(c,0,h),pos:d.root.position,dir:Math.random()*6,t:0,flee:0,caught:!1,yard:!0};f.refresh=()=>{let p=this.S,g=p.quests.hens;if(f.caught=!!p.picked["hen"+u],f.yard=!g||g.done||f.caught,f.yard){let m=t.yard;f.pos.set(m.x-2+u%3*1.4,m.y,m.z-1+Math.floor(u/3)*1.5)}else f.pos.set(c,this.groundAt(c,h),h);d.root.visible=!0},this.hens.push(f)});{let c=new wh;this.scene.add(c.root);let h=t.cat,u={c,pos:c.root.position};u.refresh=()=>{let d=this.S.quests.cat;d&&(d.step>=1||d.done)?(u.pos.set(-19.2,4,-9),c.root.rotation.y=.4,u.home=!0):(u.pos.copy(h),u.pos.y=this.groundAt(h.x,h.z)+.6,c.root.rotation.y=-2.2,u.home=!1)},this.cat=u,this.items.push({id:"cat",pos:h,r:2.4,keep:!0,label:"Caresser le chat gris",visible:()=>!this.cat.home,refresh:()=>{},use:()=>{let d=this.S.quests.cat;return this.audio.play("meow"),d&&d.step===0?(d.step=1,this.ui.toast("Moustache ronronne\u2026 puis file vers Brumeval ! Retournez voir Margot.",6),this.audio.play("quest"),this.cat.refresh()):this.ui.toast("Un chat gris aux grands yeux verts. Il a l\u2019air de bouder la mer."),!1}})}}updateItems(t){let e=this.player,n=this.engine.time;for(let i of this.items)if(i.obj&&i.obj.visible){if(i.spin&&(i.spin.rotation.y+=t*1.4),(i.shard||i.id==="ember")&&(i.obj.position.y=i.pos.y+Math.sin(n*2+i.pos.x)*.15),i.id.startsWith("mush")){let r=1.6*(1+Math.sin(n*3)*.06);i.obj.scale.setScalar(r)}(i.shard||i.id==="scale")&&Math.random()<t*6&&i.pos.distanceTo(e.pos)<40&&this.engine.sparks.emit(i.pos.x+(Math.random()-.5),i.pos.y+(Math.random()-.3),i.pos.z+(Math.random()-.5),0,.8,0,1.2,.12,.6,.85,1),i.auto&&this.mode==="play"&&Math.hypot(i.pos.x-e.pos.x,i.pos.z-e.pos.z)<i.r&&Math.abs(i.pos.y-1.1-e.pos.y)<2.2&&(i.use(),i.refresh())}for(let i of this.hens){let r=i.pos.distanceTo(e.pos),a=0;if(!i.caught&&!i.yard&&i.c.root.visible){let o=Math.hypot(e.vel.x,e.vel.z)>5.5;r<5&&o&&(i.flee=1.4),i.t-=t,i.flee>0?(i.flee-=t,i.dir=Math.atan2(i.pos.x-e.pos.x,i.pos.z-e.pos.z),a=4.5):i.t<=0?(i.t=1+Math.random()*3,i.dir+=(Math.random()-.5)*2.5,i.walk=Math.random()<.5):i.walk&&(a=.8);let l=i.home.x-i.pos.x,c=i.home.z-i.pos.z;Math.hypot(l,c)>9&&i.flee<=0&&(i.dir=Math.atan2(l,c)),i.pos.x+=Math.sin(i.dir)*a*t,i.pos.z+=Math.cos(i.dir)*a*t,ko(i.pos,.25,i.pos.y+.3),i.pos.y=this.groundAt(i.pos.x,i.pos.z),Ui(i.c.root,i.dir,t,8),i.flee>1.2&&Math.random()<.1&&this.audio.play("cluck",{vol:.6})}else i.yard&&(i.t-=t,i.t<=0&&(i.t=2+Math.random()*4,i.c.root.rotation.y=Math.random()*6.28));r<90&&i.c.update(t,a)}this.cat.c.update(t)}pickupFX(t,e){let n=new pt(e);this.engine.sparks.burst(t.x,t.y+.5,t.z,40,4,1.4,.3,n.r,n.g,n.b,{up:2.5,grav:2}),this.audio.play("pickup"),this.gainXP(10)}brewFX(){let t=this.A.cauldron;this.engine.sparks.burst(t.x,t.y+.3,t.z,80,5,2,.4,.3,1,.5,{up:4,grav:2}),this.engine.smoke.burst(t.x,t.y+.5,t.z,30,2,4,1.5,.3,.9,.5,{up:2,grow:2,alpha:.7}),this.audio.play("brew"),this.engine.post.grade.uFlash.value=.25}findInteraction(){let t=this.player,e=r=>Math.hypot(r.x-t.pos.x,r.z-t.pos.z),n=null,i=1e9;for(let r of this.npcs){let a=e(r.pos);a<3.2&&a<i&&Math.abs(r.pos.y-t.pos.y)<2.5&&(n={kind:"npc",n:r,label:`Parler \xE0 ${(Dd[r.id]||"Villageois").split(",")[0]}`},i=a)}for(let r of this.items){if(r.auto||(r.top?!t.onTop:t.onTop)||!(r.obj?r.obj.visible:r.visible())||r.chest&&r.opened())continue;let o=e(r.pos);o<r.r&&o<i+.5&&Math.abs(r.pos.y-t.pos.y)<3.2&&(n={kind:"item",it:r,label:typeof r.label=="function"?r.label():r.label},i=o)}for(let r of this.hens){if(r.caught||r.yard||!r.c.root.visible)continue;let a=e(r.pos);a<1.9&&a<i&&(n={kind:"hen",h:r,label:"Attraper la poule"},i=a)}return n}interact(t){if(t){if(t.kind==="npc")this.talk(t.n);else if(t.kind==="item")t.it.use()!==!1&&t.it.refresh(),this.ui.stats(this.S),this.save();else if(t.kind==="hen"){let e=this.S;e.picked["hen"+t.h.i]=!0,e.flags.hens=(e.flags.hens||0)+1,this.audio.play("cluck"),this.pickupFX(t.h.pos,16769184),this.ui.toast(`Poule attrap\xE9e (${e.flags.hens}/5)`),e.flags.hens>=5&&e.quests.hens&&(e.quests.hens.step=1,this.ui.toast("Toutes les poules sont rattrap\xE9es ! Retournez voir Berthe.",6)),t.h.refresh(),this.save()}}}async enterCave(t){if(this._caveBusy)return;this._caveBusy=!0,await this.ui.fade(!0);let e=this.player,n=this.cave;if(this.setCave(t),t)e.pos.copy(n.entry),e.yaw=Math.PI/2,this.cam.yaw=-Math.PI/2,this.audio.play("drip");else{let i=this.A.cave;e.pos.set(i.x-4.5,0,i.z),e.pos.y=this.groundAt(e.pos.x,e.pos.z,60),e.yaw=-Math.PI/2,this.cam.yaw=Math.PI/2}e.vel.set(0,0,0),e.safe.copy(e.pos),this.cam.pitch=.22,this.cam.look.set(e.pos.x,e.pos.y+1.55,e.pos.z),this.cam.cur=this.cam.dist,this._regT=0,this.region=null,this.ui.fade(!1),this._caveBusy=!1,this.save()}setCave(t){let e=this.engine,n=this.player;n.inCave=t,this.cave.group.visible=t;for(let r of this.cave.lights)r.on=t;for(let r of[e.terrain,this.world.root,e.water.group,e.sky.mesh,e.roads])r&&(r.visible=!t);this._lightBase||(this._lightBase={fog:e.scene.fog.density});let i=this._lightBase;e.lightOverride=t,t&&(e.moon.intensity=ns.moon*.12,e.hemi.intensity=ns.hemi*.8,e.scene.environmentIntensity=.35),e.scene.fog.density=t?.01:i.fog,e._sorted=null}readGrimoire(){let t=this.S;if(t.spells.nova){this.ui.toast("\xAB Quand la lune se tait, sa lumi\xE8re \xE9clate. \xBB \u2014 Grimoire des \xC9chos",5);return}this.mode="dialog",this.input.releaseLock(),this.ui.dialog("Grimoire des \xC9chos",[{t:"\xAB Ici dormait la lumi\xE8re que la lune n\u2019osait plus porter. \xBB"},{t:"\xAB Que celui qui lit ces lignes la lib\xE8re : qu\u2019elle jaillisse autour de lui, et que les Ombres reculent. \xBB"},{t:"Une onde d\u2019argent vous traverse\u2026 Vous avez appris la Nova Lunaire !",act:"nova"}],{onAct:()=>{t.spells.nova=!0;let e=this.cave.book.position;this.engine.sparks.burst(e.x,e.y,e.z,90,4,1.6,.4,.6,.85,1,{up:1}),this.audio.play("levelup"),this.engine.post.grade.uFlash.value=.35,this.gainXP(80),this.ui.stats(t)},onBlip:()=>this.audio.play("talk"),onEnd:()=>{this.mode==="dialog"&&(this.mode="play"),this.ui.banner("Nova Lunaire","Une onde de lune qui repousse les ennemis"),this.tip("nova",{touch:"Touchez le nouveau bouton \xE9toile pour lancer la Nova Lunaire autour de vous.",kbm:"Appuyez sur V pour lancer la Nova Lunaire autour de vous.",pad:"Bouton LB : Nova Lunaire autour de vous."}),this.save()}})}async climbLighthouse(t){await this.ui.fade(!0);let e=this.player,n=this.A.lhTop,i=this.A.lhDoor;if(t){e.onTop=!0;let r=Math.atan2(1,.2);e.pos.set(n.x+Math.sin(r)*3.1,n.y-1.8,n.z+Math.cos(r)*3.1),e.yaw=r,this.cam.yaw=Qi(r+Math.PI)+.4,this.cam.pitch=.2}else e.onTop=!1,e.pos.set(i.x,this.groundAt(i.x,i.z),i.z);e.vel.set(0,0,0),this.ui.fade(!1)}buildLighthouseFX(){let t=this.A.lhTop,e=new ae;e.position.set(t.x,t.y+.2,t.z),this.scene.add(e);let n=new Et(new Se(.45,16,12),new be({color:new pt(2.6,1.7,.7)}));e.add(n);let i=new Ai(new Vi({map:this.engine.T.glow,color:new pt(1.2,.75,.3),blending:Qe,depthWrite:!1,transparent:!0}));i.scale.setScalar(4.5),e.add(i);let r=new ae;e.add(r);let a=new xn(5,70,20,14,!0);a.rotateZ(Math.PI/2),a.translate(35,0,0);let o=a.attributes.position,l=new Float32Array(o.count*3);for(let u=0;u<o.count;u++){let d=o.getX(u),f=de((d-4)/10,0,1)*Math.max(0,1-d/70);l[u*3]=f,l[u*3+1]=f*.82,l[u*3+2]=f*.5}a.setAttribute("color",new ue(l,3));let c=new be({vertexColors:!0,transparent:!0,opacity:.3,blending:Qe,depthWrite:!1,side:ze,fog:!1});for(let u of[0,Math.PI]){let d=new Et(a,c);d.rotation.y=u,r.add(d)}let h=Ve(t.x,t.y,t.z,16760944,12,40,.04,12);this.lh={g:e,beams:r,light:h}}lightLighthouse(t,e){this.lh||this.buildLighthouseFX(),this.lh.g.visible=t,this.lh.light.on=t}async relightLighthouse(){let t=this.S;t.flags.lighthouse=!0;let e=t.quests.main3;e&&(e.done=!0),this.lightLighthouse(!0),this.audio.play("bell"),this.engine.post.grade.uFlash.value=.6;let n=this.A.lhTop;this.engine.sparks.burst(n.x,n.y,n.z,120,8,2.5,.5,1,.7,.3,{up:2,grav:1}),this.ui.banner("La Flamme du Phare brille","La mer s\u2019illumine de nouveau"),this.gainXP(100),t.quests.main4||(t.quests.main4={step:0,done:!1},this.after(3.5,()=>{this.ui.toast(`Nouvelle qu\xEAte : <b>${js.main4.title}</b>`,6),this.audio.play("quest")})),this.save()}openGate(t,e){let n=this.world.extras.gate;if(n){n.col.dead=t,n.target=t?6.4:0,e&&(n.port.position.y=n.y0+n.target,n.dark.visible=!t),t&&!e&&(this.ui.banner("La Citadelle s\u2019ouvre","Un coffre royal vous attend derri\xE8re la herse"),this.audio.play("bell"),this.cam.shake=.4);for(let i of this.items)i.id==="chest7"&&i.refresh()}}boltDamage(){let t=this.S;return 14*(1+.25*t.staffLvl)*(t.amulet?1.2:1)*(t.crown?1.25:1)*(1+(t.lvl-1)*.08)}fireDamage(){return this.boltDamage()*3.2}buildFX(){let t=this.engine.T;this.projs=[],this.projMats={bolt:new Vi({map:t.glow,color:new pt(1.6,2.4,4),blending:Qe,depthWrite:!1,transparent:!0}),fire:new Vi({map:t.glow,color:new pt(4,1.8,.5),blending:Qe,depthWrite:!1,transparent:!0}),orb:new Vi({map:t.glow,color:new pt(.8,3,1.6),blending:Qe,depthWrite:!1,transparent:!0})},this.rings=[];let e=new Yi(.84,1,48);e.rotateX(-Math.PI/2);let n=new en(1,40);n.rotateX(-Math.PI/2);for(let o=0;o<8;o++){let l=new be({color:16734778,transparent:!0,opacity:.8,blending:Qe,depthWrite:!1,fog:!1}),c=new Et(e,l),h=new Et(n,l.clone());h.material.opacity=.25;let u=new ae;u.add(c,h),u.visible=!1,this.scene.add(u),this.rings.push({g:u,ring:c,disc:h,t:0,dur:1,active:!1})}this.novaRing=new Et(new Yi(.82,1,64).rotateX(-Math.PI/2),new be({color:new pt(.35,.6,1.25),transparent:!0,blending:Qe,depthWrite:!1,fog:!1,side:ze})),this.novaRing.visible=!1,this.novaT=0,this.scene.add(this.novaRing);let i=new gn(.12,.2,60,6,14,!0);i.translate(0,30,0);let r=i.attributes.position;for(let o=0;o<r.count;o++){let l=r.getY(o);l>.5&&l<59.5&&(r.setX(o,r.getX(o)+Math.sin(l*1.7)*.9),r.setZ(o,r.getZ(o)+Math.cos(l*2.3)*.9))}this.boltMeshes=[];for(let o=0;o<4;o++){let l=new Et(i,new be({color:new pt(.9,1.4,2.6),transparent:!0,blending:Qe,depthWrite:!1,fog:!1}));l.visible=!1,this.scene.add(l),this.boltMeshes.push({m:l,t:0})}this.bubbleEl=document.createElement("div"),this.bubbleEl.className="bubble hide",document.getElementById("hud").appendChild(this.bubbleEl),this.bub=null,this.hpBars=[];let a=document.getElementById("dmg");for(let o=0;o<6;o++){let l=document.createElement("div");l.style.cssText="position:absolute;width:56px;height:6px;margin-left:-28px;border-radius:3px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.3);display:none";let c=document.createElement("i");c.style.cssText="display:block;height:100%;background:#c86aff;border-radius:3px",l.appendChild(c),a.appendChild(l),this.hpBars.push({d:l,f:c})}}showRing(t,e,n,i,r,a){let o=this.rings.find(l=>!l.active)||this.rings[0];return o.active=!0,o.t=0,o.dur=r,o.r=i,o.g.position.set(t,e+.15,n),o.g.scale.setScalar(i),o.g.visible=!0,o.ring.material.color.set(a),o.disc.material.color.set(a),o}updateRings(t){if(this.novaT>0){this.novaT-=t;let e=1-Math.max(0,this.novaT)/.5;this.novaRing.scale.setScalar(.5+e*7.5),this.novaRing.material.opacity=Math.max(0,1-e),this.novaT<=0&&(this.novaRing.visible=!1)}for(let e of this.rings){if(!e.active)continue;e.t+=t;let n=Math.min(1,e.t/e.dur);e.disc.scale.setScalar(n),e.ring.material.opacity=.5+.4*Math.sin(e.t*18),e.t>=e.dur&&(e.active=!1,e.g.visible=!1)}for(let e of this.boltMeshes)e.m.visible&&(e.t-=t,e.m.material.opacity=Math.max(0,e.t/.3),e.t<=0&&(e.m.visible=!1))}targets(){let t=[];for(let e of this.enemies)e.alive&&e.active&&t.push({pos:e.aim,r:e.r,ent:e});if(this.bossActive)for(let e of this.colossus.crystals)e.alive&&(e.mesh.getWorldPosition(e.wp||(e.wp=Ie())),t.push({pos:e.wp,r:e===this.colossus.crystals[0]?2.2:1.8,crystal:e}));return t}pickTarget(){let t=this.player;this.camera.getWorldDirection(Qs),Qs.y=0,Qs.normalize();let n=Math.hypot(t.vel.x,t.vel.z)>1?Ie(Math.sin(t.yaw),0,Math.cos(t.yaw)):Qs.clone(),i=null,r=1e9;for(let a of this.targets()){Be.subVectors(a.pos,t.pos);let o=Be.length();Be.y=0,Be.normalize();let l=Be.dot(n);if(o>(a.crystal?62:34)||l<.3&&!a.crystal&&o>12)continue;let c=o*(1.7-l)*(a.crystal?.85:1);c<r&&(r=c,i=a)}return{target:i,dir:n}}cast(t){let e=this.player,n=this.S;if(t==="fire"){if(!n.spells.astral){this.ui.toast("Vous ne connaissez pas encore le <b>Feu Astral</b>.");return}if(e.cd2>0)return;if(n.mp<18){this.ui.toast("Pas assez de magie.");return}n.mp-=18,e.cd2=1.1}else{if(e.cd>0)return;e.cd=.32}let{target:i,dir:r}=this.pickTarget();i&&(e.yaw=Math.atan2(i.pos.x-e.pos.x,i.pos.z-e.pos.z)),e.char.root.rotation.y=e.yaw,e.char.setAction(t==="fire"?"cast2":"cast"),this.vm&&(this.vm.kick=t==="fire"?1.3:.8),e.char.root.updateMatrixWorld(!0),e.char.staffTip.getWorldPosition(Be);let a=Be.clone(),o=i?i.pos.clone():a.clone().addScaledVector(Ie(Math.sin(e.yaw),0,Math.cos(e.yaw)),30);i||(o.y=a.y+this.camera.getWorldDirection(Fi).y*30);let l=o.clone().sub(a).normalize().multiplyScalar(t==="fire"?19:27),c=new Ai(this.projMats[t==="fire"?"fire":"bolt"]);c.scale.setScalar(t==="fire"?1.5:.9),c.position.copy(a),this.scene.add(c);let h=Ve(a.x,a.y,a.z,t==="fire"?16747066:8046847,t==="fire"?6:3.5,9,0,8);h.dynamic=!0,this.projs.push({kind:t,pos:a,vel:l,target:i,sp:c,light:h,life:2.2,dmg:t==="fire"?this.fireDamage():this.boltDamage(),friendly:!0}),this.audio.play(t==="fire"?"fire":"bolt")}novaDamage(){return this.fireDamage()*.9}castNova(){let t=this.player,e=this.S;if(!e.spells.nova||t.cd3>0)return;if(e.mp<30){this.ui.toast("Pas assez de magie.");return}e.mp-=30,t.cd3=7,t.char.setAction("cast2"),this.vm&&(this.vm.kick=1.5);let n=this.engine,i=t.pos.x,r=t.pos.y,a=t.pos.z;this.novaT=.5,this.novaRing.position.set(i,r+.25,a),this.novaRing.visible=!0,n.sparks.burst(i,r+.5,a,54,11,.6,.22,.35,.55,.9,{flat:!0}),n.sparks.burst(i,r+1,a,18,2.5,.9,.25,.6,.7,.9,{up:1.6}),this.cam.shake=Math.max(this.cam.shake,.45),n.post.grade.uFlash.value=Math.max(n.post.grade.uFlash.value,.07),this.audio.play("nova");let o=this.novaDamage();for(let l of this.targets()){let c=l.pos.x-i,h=l.pos.z-a,u=Math.hypot(c,h);if(u>7.5+l.r||Math.abs(l.pos.y-r)>(l.crystal?14:6))continue;let d=Math.round(o*de(1.15-u/9,.5,1)*(.9+Math.random()*.2));if(l.crystal){this.hitCrystal(l.crystal,d);continue}let f=l.ent;if(this.hitEnemy(f,d,null),f.alive){if(!f.elite){let p=u||1,g=3.5*Math.max(0,1-u/9);f.pos.x+=c/p*g,f.pos.z+=h/p*g}f.state="chase",f.cd=1.6}}this.ui.stats(e)}enemyShoot(t){let e=this.player,n=t.aim.clone(),i=Be.set(e.pos.x,e.pos.y+1.2,e.pos.z).sub(n).normalize().multiplyScalar(10).clone(),r=new Ai(this.projMats.orb);r.scale.setScalar(.9),r.position.copy(n),this.scene.add(r);let a=Ve(n.x,n.y,n.z,5963674,2.5,7,0,4);a.dynamic=!0,this.projs.push({kind:"orb",pos:n,vel:i,sp:r,light:a,life:3.2,dmg:9,friendly:!1}),this.audio.play("shade",{vol:.5})}updateProjectiles(t){let e=this.player;for(let n=this.projs.length-1;n>=0;n--){let i=this.projs[n];if(i.life-=t,i.friendly&&i.target){let l=i.target.pos;Be.subVectors(l,i.pos).normalize().multiplyScalar(i.vel.length()),i.vel.lerp(Be,1-Math.exp(-(i.kind==="fire"?5:9)*t))}else i.friendly||(Be.set(e.pos.x,e.pos.y+1.1,e.pos.z).sub(i.pos).normalize().multiplyScalar(10),i.vel.lerp(Be,1-Math.exp(-1.2*t)));i.pos.addScaledVector(i.vel,t),i.sp.position.copy(i.pos),Object.assign(i.light,{x:i.pos.x,y:i.pos.y,z:i.pos.z});let r=this.engine;i.kind==="fire"?r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,Math.random()-.5,.5,Math.random()-.5,.45,.6,1,.5,.15,{grow:-.8}):i.kind==="bolt"?r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,0,0,.3,.3,.5,.8,1,{grow:-.6}):r.sparks.emit(i.pos.x,i.pos.y,i.pos.z,0,.2,0,.5,.35,.4,1,.6,{grow:-.5});let a=!1,o=i.pos.y<-60?Ye.y:Xt(i.pos.x,i.pos.z);if(i.friendly){for(let l of this.targets())if(i.pos.distanceTo(l.pos)<l.r+(i.kind==="fire"?.4:.2)){a=!0;break}}else i.pos.distanceTo(Be.set(e.pos.x,e.pos.y+1,e.pos.z))<.8&&(a=!0,this.damagePlayer(i.dmg));if(!(i.target&&i.target.crystal)&&i.pos.y<o+.1&&!dh(i.pos.x,i.pos.z,i.pos.y+2)&&(a=!0),a||i.life<=0){i.friendly?this.explode(i):r.sparks.burst(i.pos.x,i.pos.y,i.pos.z,14,3,.5,.3,.4,1,.6),this.scene.remove(i.sp);let l=we.lights.indexOf(i.light);l>=0&&we.lights.splice(l,1),i.light.on=!1,i.light.intensity=0,this.projs.splice(n,1)}}}explode(t){let e=this.engine,n=t.kind==="fire";n?(e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,70,7,.9,.55,1,.55,.15,{up:1.5,grav:3}),e.smoke.burst(t.pos.x,t.pos.y,t.pos.z,12,2,2,1.4,.2,.12,.1,{grow:2,alpha:.6}),this.cam.shake=Math.max(this.cam.shake,.35),this.audio.play("hit",{vol:1.2})):e.sparks.burst(t.pos.x,t.pos.y,t.pos.z,18,4,.45,.3,.6,.85,1);let i=n?4.2:0;for(let r of this.targets()){let a=t.pos.distanceTo(r.pos);if(a<r.r+.6+i){let o=Math.round(t.dmg*(n?de(1.25-a/(i*1.6),.4,1):1)*(.9+Math.random()*.2));if(r.crystal?this.hitCrystal(r.crystal,o):this.hitEnemy(r.ent,o,t.vel),!n)break}}}screen(t){return Be.copy(t).project(this.camera),Be.z>1?null:{x:(Be.x+1)/2*innerWidth,y:(1-Be.y)/2*innerHeight}}damagePlayer(t,e){let n=this.player,i=this.S;if(n.inv>0&&!e||this.mode==="dead"){if(n.roll&&!e&&(this._dodgeT||0)<=0){this._dodgeT=.5;let a=this.screen(Fi.set(n.pos.x,n.pos.y+2,n.pos.z));a&&this.ui.dmg(a.x,a.y,"Esquive !","miss")}return}this.hitStop=Math.max(this.hitStop||0,.05),i.hp-=t,n.inv=.6,n.lastHit=0,n.char.hit(),this.audio.play("hurt"),this.cam.shake=Math.max(this.cam.shake,.4),this.engine.post.grade.uHurt.value=.7;let r=this.screen(Fi.set(n.pos.x,n.pos.y+2,n.pos.z));r&&this.ui.dmg(r.x,r.y,"-"+Math.round(t),"bad"),i.hp<=0?(i.hp=0,this.die()):i.hp<i.maxHp*.45&&i.potions>0&&this.tip("potion",{touch:"Vie basse : touchez la fiole pour boire une potion de soin.",kbm:"Vie basse : appuyez sur R pour boire une potion de soin.",pad:"Vie basse : bouton RB pour boire une potion de soin."}),this.ui.stats(i)}die(){this.mode="dead",this.input.releaseLock(),this.audio.play("die"),this.after(.9,()=>this.ui.death(!0,this.bossActive?"Le Colosse vous a terrass\xE9\u2026 Sire Aldric vous rel\xE8ve au hameau.":"Les lanternes de Brumeval vous ram\xE8nent \xE0 la vie."))}async revive(){this.ui.death(!1),await this.ui.fade(!0);let t=this.S,e=this.player,n=this.A,i=[n.well,n.lhDoor,n.aldric.clone().add(Ie(2,0,2)),n.zephyrin.clone().add(Ie(-2.5,0,1)),n.gate.clone().add(Ie(0,0,8))],r=i[0],a=1e9;for(let o of i){let l=o.distanceTo(e.pos);l<a&&(a=l,r=o)}this.bossActive&&(r=n.aldric.clone().add(Ie(2,0,2)),this.resetBoss(!1)),e.inCave&&(this.setCave(!1),r=n.cave.clone().add(Ie(-4.5,0,0))),e.pos.copy(r),e.pos.y=this.groundAt(r.x,r.z,r.y+2),e.vel.set(0,0,0),e.onTop=!1,t.hp=t.maxHp,t.mp=t.maxMp,t.gold=Math.floor(t.gold*.9);for(let o of this.enemies)o.alive&&o.state!=="idle"&&(o.state="idle");this.mode="play",this.ui.stats(t),this.ui.fade(!1)}tip(t,e){let n=this.S.flags.tips||(this.S.flags.tips={});if(n[t])return;n[t]=1;let i=this.input.lastDevice==="pad"?"pad":this.touch&&this.input.lastDevice!=="kbm"?"touch":"kbm";this.ui.toast(`<b>Astuce</b> \xB7 ${e[i]}`,8)}gainXP(t){let e=this.S;for(e.xp+=t;e.xp>=e.lvl*60;){e.xp-=e.lvl*60,e.lvl++,this.recalc(),e.hp=e.maxHp,e.mp=e.maxMp,this.ui.banner(`Niveau ${e.lvl}`,"Vie et magie augment\xE9es"),this.audio.play("levelup");let n=this.player.pos;this.engine.sparks.burst(n.x,n.y+1,n.z,60,4,1.6,.3,1,.85,.4,{up:3})}this.ui.stats(e)}addGold(t){this.S.gold+=t,this.audio.play("coin"),this.ui.stats(this.S)}useItem(t){let e=this.S;if(t==="potion"){if(e.potions<=0){this.ui.toast("Plus de potions de soin. Gaspard en vend \xE0 la forge.");return}if(e.hp>=e.maxHp){this.ui.toast("Vous \xEAtes d\xE9j\xE0 en pleine forme.");return}e.potions--,e.hp=Math.min(e.maxHp,e.hp+60)}else{if(e.ethers<=0){this.ui.toast("Plus d\u2019\xE9ther bleu.");return}e.ethers--,e.mp=Math.min(e.maxMp,e.mp+60)}this.audio.play("potion");let n=this.player.pos;this.engine.sparks.burst(n.x,n.y+1,n.z,30,2,1.2,.25,t==="potion"?1:.4,t==="potion"?.4:.6,t==="potion"?.5:1,{up:2}),this.ui.stats(e)}buy(t){let e=this.S,n=Uh.find(a=>a.id===t);if(!n)return;let i=t==="staff"?e.staffLvl:t==="charm"?e.charmLvl:0;if(n.max&&i>=n.max)return;let r=n.price*(n.max?i+1:1);if(e.gold<r){this.ui.toast("Pas assez d\u2019or.");return}e.gold-=r,t==="potion"?e.potions++:t==="ether"?e.ethers++:t==="staff"?e.staffLvl++:t==="charm"&&(e.charmLvl++,this.recalc(),e.hp=e.maxHp),this.audio.play("coin"),this.ui.toast(`Achet\xE9 : <b>${n.name}</b>`),this.ui.stats(e),this.save()}buildEnemies(){let t=this.A;this.enemies=[],this.spawns=[{kind:"shade",c:t.cemetery,r:10,n:3,every:10},{kind:"shade",c:Ie(vn.x,0,vn.z),r:16,n:4,every:40},{kind:"wisp",c:Ie(20,0,145),r:35,n:3,every:45},{kind:"wisp",c:Ie(-60,0,185),r:22,n:2,every:45},{kind:"wisp",c:Ie(-130,0,fe(-130)),r:18,n:2,every:50},{kind:"shade",c:Ie(-92,0,2),r:14,n:2,every:50},{kind:"wisp",c:Ie(110,0,-20),r:18,n:2,every:60},{kind:"wisp",c:Ie(Ye.x+2,Ye.y,Ye.z),r:11,n:3,every:70,color:10779391}];for(let e of this.spawns)for(let n=0;n<e.n;n++)this.enemies.push(this.makeEnemy(e.kind,e))}makeEnemy(t,e,n=!1){let i=t==="shade"?new Th(n):new Ah(e.color||7012304);this.scene.add(i.root);let r={kind:t,o:i,sp:e,elite:n,alive:!1,active:!1,pos:i.root.position,aim:Ie(),r:t==="shade"?n?1.3:.85:.6,hp:0,max:0,state:"idle",t:0,cd:0,respawn:Math.random()*2,home:Ie(),wander:Ie(),hitT:0};return i.root.visible=!1,r}spawnEnemy(t,e=!1){let n=t.sp,i=this.player.pos;for(let r=0;r<8;r++){let a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*n.r,l=n.c.x+Math.cos(a)*o,c=n.c.z+Math.sin(a)*o;if(!e&&Math.hypot(l-i.x,c-i.z)<15)continue;let h=n.c.y+2;t.home.set(l,0,c),ko(t.home,.9,this.groundAt(l,c,h)+.6),t.home.y=this.groundAt(t.home.x,t.home.z,h),t.pos.copy(t.home),t.wander.copy(t.home);let u=1+(this.S.lvl-1)*.18;if(t.max=Math.round((t.kind==="shade"?t.elite?260:42:28)*u),t.hp=t.max,t.alive=!0,t.state="idle",t.o.root.visible=!0,t.o.root.scale.setScalar(t.elite?1.6:1),t.dying=0,t.cd=1,t.pos.distanceTo(i)<60){let d=t.kind==="shade"?[.5,.3,.9]:[.3,.9,.7];this.engine.smoke.burst(t.pos.x,t.pos.y+.6,t.pos.z,14,1.2,1.6,1.2,.08,.05,.14,{up:1.2,grow:1.4,alpha:.8}),this.engine.sparks.burst(t.pos.x,t.pos.y+1,t.pos.z,18,2.5,.8,.25,d[0],d[1],d[2],{up:1.5})}return!0}return!1}spawnGuardian(){let e={c:this.A.altar.clone().add(Ie(4,0,3)),r:1,n:1,every:1e9},n=this.makeEnemy("shade",e,!0);n.guardian=!0,this.enemies.push(n),this.spawnEnemy(n,!0),n.state="chase",this.ui.toast("<b>Le Gardien des Ruines</b> surgit des t\xE9n\xE8bres !",5),this.audio.play("roar",{vol:.5})}hitEnemy(t,e,n){if(!t.alive||t.dying)return;t.hp-=e,t.hitT=.15,t.state==="idle"&&(t.state="chase");let i=this.screen(Fi.copy(t.aim).add(Ie(0,.6,0)));i&&this.ui.dmg(i.x,i.y,String(e),e>40?"big":""),this.audio.play("hit",{vol:.8}),n&&!t.elite&&(Be.copy(n).setY(0).normalize(),t.pos.addScaledVector(Be,t.kind==="wisp"?1.2:.7)),t.hp<=0&&this.killEnemy(t)}killEnemy(t){t.dying=.5,t.alive=!1,this.hitStop=Math.max(this.hitStop||0,t.elite?.12:.05);let e=this.S,n=t.kind==="shade"?[.6,.4,1]:[.4,1,.7];this.engine.sparks.burst(t.aim.x,t.aim.y,t.aim.z,t.elite?90:40,4,1.4,.4,n[0],n[1],n[2],{up:2}),this.engine.smoke.burst(t.aim.x,t.aim.y,t.aim.z,10,1.5,2,1,.1,.06,.18,{grow:1.5,alpha:.8}),this.audio.play("die",{vol:.8}),this.gainXP(t.elite?80:t.kind==="shade"?16:12);let i=t.elite?60:3+Math.floor(Math.random()*6);this.addGold(i),t.kind==="shade"&&e.quests.shades&&!e.quests.shades.done&&(e.flags.shadeKills=(e.flags.shadeKills||0)+1,e.flags.shadeKills>=6&&e.quests.shades.step===0&&(e.quests.shades.step=1,this.ui.toast("Six Ombres dissip\xE9es ! Retournez voir Sire Aldric.",6),this.audio.play("quest"))),t.guardian&&(e.flags.guardian=!0,this.ui.banner("Gardien vaincu","La braise est \xE0 vous")),t.respawn=t.sp.every}updateEnemies(t){let e=this.player,n=this.mode==="play"&&!this.cutscene,i=0;for(let r of this.enemies){let a=r.pos.distanceTo(e.pos);if(r.active=a<85,!r.alive){if(r.dying>0){r.dying-=t,r.o.root.scale.setScalar(Math.max(.01,r.dying*2)*(r.elite?1.6:1)),r.o.root.position.y+=t*1.5,r.dying<=0&&(r.o.root.visible=!1);continue}if(r.guardian)continue;r.respawn-=t,r.respawn<=0&&r.sp.c.distanceTo(e.pos)<140&&!this.spawnEnemy(r)&&(r.respawn=2);continue}if(r.o.root.visible=r.active,!r.active)continue;let o=this.groundAt(r.pos.x,r.pos.z,r.pos.y+2),l=Be.set(e.pos.x-r.pos.x,0,e.pos.z-r.pos.z),c=l.length(),h=!1;if(n&&this.mode!=="dead"){r.t-=t,r.cd-=t;let u=r.pos.distanceTo(r.home);if(r.state==="idle"){if(c<(r.kind==="wisp"?20:15)&&!e.onTop&&(r.state="chase",r.kind==="shade"&&this.audio.play("shade",{vol:.6}),this.tip("attack",{touch:"Touchez le gros bouton \xE9clair pour lancer un Trait d\u2019Astre : il vise tout seul.",kbm:"Clic gauche ou F : Trait d\u2019Astre. Il vise tout seul l\u2019ennemi le plus proche.",pad:"Bouton X : Trait d\u2019Astre. Il vise tout seul l\u2019ennemi le plus proche."})),r.t<=0){r.t=2+Math.random()*3;let g=Math.random()*6.28;r.wander.set(r.home.x+Math.cos(g)*5,0,r.home.z+Math.sin(g)*5)}let d=r.wander.x-r.pos.x,f=r.wander.z-r.pos.z,p=Math.hypot(d,f);p>.5&&(r.pos.x+=d/p*1*t,r.pos.z+=f/p*1*t,Ui(r.o.root,Math.atan2(d,f),t,3))}else if(r.state==="chase")if(u>38||e.onTop||c>30)r.state="return";else if(r.kind==="shade")if(Ui(r.o.root,Math.atan2(l.x,l.z),t,8),c>1.7){let d=r.elite?3.9:3.3;r.pos.x+=l.x/c*d*t,r.pos.z+=l.z/c*d*t}else r.cd<=0&&(r.state="windup",r.t=r.elite?.65:.55,this.tip("dodge",{touch:"L\u2019Ombre va frapper : touchez le bouton \xBB pour esquiver !",kbm:"L\u2019Ombre va frapper : appuyez sur C pour esquiver !",pad:"L\u2019Ombre va frapper : g\xE2chette LT pour esquiver !"}));else{Ui(r.o.root,Math.atan2(l.x,l.z),t,6);let d=c>12?1:c<6?-1:0,f=Math.sin(this.engine.time*.7+r.home.x);r.pos.x+=(l.x/c*d*3+-l.z/c*f*2)*t,r.pos.z+=(l.z/c*d*3+l.x/c*f*2)*t,r.cd<=0&&c<22&&(r.cd=2.4+Math.random(),this.enemyShoot(r))}else if(r.state==="windup")h=!0,Ui(r.o.root,Math.atan2(l.x,l.z),t,10),r.t<=0&&(c<(r.elite?3:2.4)&&this.damagePlayer(r.elite?22:12),this.engine.sparks.burst(r.aim.x+l.x/c,r.aim.y,r.aim.z+l.z/c,12,3,.4,.3,.6,.4,1),r.state="chase",r.cd=r.elite?1.1:1.3);else if(r.state==="return"){let d=r.home.x-r.pos.x,f=r.home.z-r.pos.z,p=Math.hypot(d,f);p<1?r.state="idle":(r.pos.x+=d/p*3.5*t,r.pos.z+=f/p*3.5*t,Ui(r.o.root,Math.atan2(d,f),t,5)),r.hp=Math.min(r.max,r.hp+t*10),c<8&&(r.state="chase")}ko(r.pos,r.r*.6,o+.6)}if(r.pos.y=Ee(r.pos.y,this.groundAt(r.pos.x,r.pos.z,r.pos.y+2)+(r.kind==="wisp"?2.2+Math.sin(this.engine.time*2+r.home.z)*.4:0),8,t),r.o.update(t,h),r.kind==="shade"&&a<45&&Math.random()<t*(r.elite?16:9)){let u=r.elite?1.6:1;this.engine.smoke.emit(r.pos.x+(Math.random()-.5)*.6*u,r.pos.y+.35*u,r.pos.z+(Math.random()-.5)*.6*u,0,.5,0,1.4,.7*u,.05,.03,.09,{grow:.9,alpha:.55,drag:.5})}if(r.hitT>0&&(r.hitT-=t,r.o.root.scale.setScalar((r.elite?1.6:1)*(1+r.hitT))),r.aim.set(r.pos.x,r.pos.y+(r.kind==="shade"?1.25*(r.elite?1.6:1):0),r.pos.z),r.hp<r.max&&a<28&&i<this.hpBars.length){let u=this.screen(Fi.copy(r.aim).add(Ie(0,r.kind==="shade"?1.1*(r.elite?1.6:1):.7,0)));if(u){let d=this.hpBars[i++];d.d.style.display="block",d.d.style.left=u.x+"px",d.d.style.top=u.y+"px",d.f.style.width=r.hp/r.max*100+"%"}}}for(let r=i;r<this.hpBars.length;r++)this.hpBars[r].d.style.display="none"}buildBoss(){let t=new Rh,e=ni,n=Cn;t.root.position.set(e.x,Xt(e.x,e.z)-1,e.z),t.root.rotation.y=Math.atan2(n.x-e.x,n.z-e.z),this.scene.add(t.root),this.colossus=t,this.bossActive=!1,this.arena=Ie(n.x,Xt(n.x,n.z),n.z);{let r=this.engine.M,a=new ae,o=Math.atan2(e.x-n.x,e.z-n.z),l=[],c=[];for(let h=0;h<16;h++){let u=o+(h+.5)/16*Math.PI*2;if(Math.abs(Qi(u-o))<.45||Math.abs(Qi(u-o-Math.PI))<.3)continue;let f=19.5,p=n.x+Math.sin(u)*f,g=n.z+Math.cos(u)*f,m=Xt(p,g)-.3,x=3.2+h*7%5*.45,v=mt(1.3,x,.8,{tile:1.6});if(v.rotateZ((h*5%7-3)*.03),v.rotateY(u),v.translate(p,m,g),l.push(v),h%4===1){let b=mt(3.2,.6,.9,{tile:1.6});b.rotateY(u+Math.PI/2),b.translate(p,m+x,g),c.push(b)}xe(p,g,.75)}for(let h of[...l,...c]){let u=new Et(h,r.hamlet);u.castShadow=!0,u.receiveShadow=!0,a.add(u)}for(let h=0;h<4;h++){let u=o+Math.PI/4+h*Math.PI/2,d=n.x+Math.sin(u)*15,f=n.z+Math.cos(u)*15,p=Xt(d,f),g=new Et(ne(.45,.18,1.2,8),r.iron);g.position.set(d,p,f),a.add(g);let m=Ve(d,p+1.8,f,10119935,5,11,.45,1.6);we.fires.push({x:d,y:p+1.25,z:f,kind:"purple",light:m}),xe(d,f,.5)}this.scene.add(a)}this.crystalMax=[480,360,360];let i=Ve(e.x,t.root.position.y+8,e.z,5939455,6,30,.1,4);this.bossLight=i}resetBoss(t){let e=this.colossus;if(e){this.bossActive=!1,e.state=t?"dead":"dormant",e.slam=null,e.aim=0,e.crystals.forEach((n,i)=>{n.alive=!t,n.hp=this.crystalMax[i],n.mesh.visible=!t}),!t&&this.S&&this.S.boss!=="dead"&&(this.S.boss="dormant");for(let n of this.enemies)n.bossAdd&&n.alive&&(n.alive=!1,n.o.root.visible=!1);this.ui.boss(!1),this.boss&&this.boss.strikes&&(this.boss.strikes.length=0)}}async startBoss(){let t=this.colossus;this.bossActive=!0,this.cutscene=!0,this.boss={t:0,next:4,strikes:[],phase2:!1,adds:0},t.crystals.forEach((i,r)=>{i.alive=!0,i.hp=this.crystalMax[r],i.mesh.visible=!0}),t.state="rising",this.audio.setMood("boss"),this.audio.play("roar"),this.ui.banner("Le Colosse Foudrepierre","s\u2019\xE9veille\u2026"),this.cam.shake=1.2,this.engine.flash=.5;let e=this.player,n=t.root.position;this.cam.yaw=Math.atan2(e.pos.x-n.x,e.pos.z-n.z),this.cam.pitch=.05,this.cam.idle=2;for(let i=0;i<6;i++)this.after(i*.5,()=>{this.bossActive&&(this.cam.shake=1,this.dust(this.colossus.root.position,14,10))});this.after(3.6,()=>{this.bossActive&&(t.state="fight",this.cutscene=!1,this.ui.boss(!0,1),this.ui.toast("Visez les <b>cristaux bleus</b> : sur son front et sur ses mains ! Esquivez ses mains et ses \xE9clairs.",7))})}dust(t,e,n){for(let i=0;i<e;i++){let r=Math.random()*6.28,a=Math.random()*n;this.engine.smoke.emit(t.x+Math.cos(r)*a,this.groundAt(t.x+Math.cos(r)*a,t.z+Math.sin(r)*a)+.5,t.z+Math.sin(r)*a,0,1.5+Math.random(),0,2.5,2.2,.32,.3,.38,{grow:2.5,alpha:.8,drag:.6})}}hitCrystal(t,e){if(!t.alive||this.colossus.state!=="fight")return;t.hp-=e;let n=this.screen(t.wp);if(n&&this.ui.dmg(n.x,n.y,String(e),"big"),this.audio.play("crit",{vol:.7}),this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,16,5,.6,.35,.6,.9,1),t.hp<=0){t.alive=!1,t.mesh.visible=!1,this.hitStop=.14,this.engine.sparks.burst(t.wp.x,t.wp.y,t.wp.z,120,9,1.6,.5,.6,.9,1,{up:1}),this.audio.play("crystal"),this.audio.play("roar",{vol:.7}),this.cam.shake=.9,this.engine.post.grade.uFlash.value=.4,this.boss.next=Math.max(this.boss.next,2.5);let i=this.colossus.crystals.filter(r=>r.alive).length;i===0?this.bossDefeated():this.ui.toast(`Cristal bris\xE9 ! Encore ${i}.`)}this.updateBossBar()}updateBossBar(){let e=this.colossus.crystals.reduce((i,r,a)=>i+Math.max(0,r.alive?r.hp:0),0),n=this.crystalMax.reduce((i,r)=>i+r,0);this.ui.boss(this.bossActive,e/n)}async bossDefeated(){let t=this.colossus,e=this.S;t.state="dead",t.slam=null,this.bossActive=!1,e.boss="dead",e.quests.main4&&(e.quests.main4.done=!0),this.ui.boss(!1),this.audio.play("thunder"),this.audio.setMood("victory"),this.engine.post.grade.uFlash.value=1,this.cam.shake=1.4;for(let n of this.enemies)n.bossAdd&&n.alive&&this.killEnemy(n);this.boss.strikes.length=0,this.gainXP(250),this.addGold(150),this.ui.banner("Victoire !","Le Colosse Foudrepierre se rendort"),this.calmSky=!0,rs.set(Zo,this.snapshot()),this.after(6.5,()=>{this.mode="ending",this.input.releaseLock(),this.ui.el.banner.classList.remove("on"),this.ui.ending(!0)})}updateBoss(t){let e=this.colossus,n=this.player,i=this.S;if(Qs.set(n.pos.x,n.pos.y+1.5,n.pos.z),e.update(t,this.bossActive?Qs:null),Object.assign(this.bossLight,{intensity:e.state==="dormant"?1.5:e.state==="dead"?0:7}),this.calmSky){let c=this.engine.sky.uniforms.uCalm;c.value=Math.min(1,c.value+t*.2)}let r=i.quests.main4;if(!this.bossActive&&i.boss!=="dead"&&r&&r.step===1&&this.mode==="play"&&n.pos.distanceTo(this.arena)<24&&this.startBoss(),!this.bossActive||this.cutscene||this.mode!=="play")return;if(n.pos.distanceTo(this.arena)>70){this.resetBoss(!1),this.audio.setMood("dark"),this.ui.toast("Le Colosse retombe dans sa torpeur\u2026");return}let a=this.boss;a.t+=t;let o=e.crystals.filter(c=>c.alive).length,l=o<=1;if(e.slam){let c=e.slam;c.t+=t,c.t<1.2&&(e.slamPoint(c.side,c.p),c.p.y=this.groundAt(c.p.x,c.p.z),c.ring.g.position.set(c.p.x,c.p.y+.15,c.p.z)),!c.hit&&c.t>=1.45&&(c.hit=!0,this.audio.play("slam"),this.cam.shake=1.1,this.dust(c.p,26,6),this.engine.sparks.burst(c.p.x,c.p.y+.5,c.p.z,50,8,.8,.35,.4,.7,1,{flat:!0}),n.pos.distanceTo(c.p)<5.8&&n.pos.y<c.p.y+2.2&&this.damagePlayer(28)),c.t>=2.9&&(e.slam=null,e.aim=0)}for(let c=a.strikes.length-1;c>=0;c--){let h=a.strikes[c];if(h.t-=t,h.t<=0){let u=this.boltMeshes.find(d=>!d.m.visible)||this.boltMeshes[0];u.m.position.set(h.p.x,h.p.y,h.p.z),u.m.rotation.y=Math.random()*6,u.m.visible=!0,u.t=.3,u.m.material.opacity=1,this.engine.flash=Math.max(this.engine.flash,.3),this.engine.post.grade.uFlash.value=Math.max(this.engine.post.grade.uFlash.value,.08),this.audio.play("thunder",{vol:.6}),this.engine.sparks.burst(h.p.x,h.p.y+.3,h.p.z,40,7,.6,.35,.6,.8,1,{up:2}),Math.hypot(n.pos.x-h.p.x,n.pos.z-h.p.z)<2.7&&this.damagePlayer(22),a.strikes.splice(c,1)}}if(a.next-=t,a.next<=0&&!e.slam){a.next=l?2.3:3.2;let c=Math.random();if(o<3&&a.adds<(3-o)*2&&c<.25){for(let h=0;h<2;h++){let u=Math.random()*6.28,d={c:this.arena.clone().add(Ie(Math.cos(u)*14,0,Math.sin(u)*14)),r:3,n:1,every:1e9},f=this.makeEnemy("shade",d);f.bossAdd=!0,this.enemies.push(f),this.spawnEnemy(f,!0),f.state="chase",this.engine.sparks.burst(d.c.x,d.c.y+1,d.c.z,30,3,1,.4,.6,.4,1),a.adds++}this.ui.toast("Le Colosse appelle les Ombres !")}else if(c<.62){e.rise.updateMatrixWorld(!0);let u=e.rise.worldToLocal(Be.copy(n.pos)).x>=0?1:-1;e.aim=-u*Math.atan2(8,12.9);let d=e.slamPoint(u,Ie());e.slam={side:u,t:0,p:d,hit:!1,ring:this.showRing(d.x,this.groundAt(d.x,d.z),d.z,5.8,1.45,16738874)},this.audio.play("roar",{vol:.35})}else{let h=l?5:3;for(let u=0;u<h;u++){let d=Math.random()*6.28,f=u===0?0:2.5+Math.random()*5,p=n.pos.x+Math.cos(d)*f,g=n.pos.z+Math.sin(d)*f,m=this.groundAt(p,g),x=1.1+u*.18;this.showRing(p,m,g,2.7,x,6994175),a.strikes.push({p:Ie(p,m,g),t:x})}}}}buildFestival(){let e=new Float32Array(330),n=new Float32Array(110);for(let o=0;o<110;o++)e[o*3]=-48+Math.random()*96,e[o*3+1]=4+1.5,e[o*3+2]=-75+Math.random()*120,n[o]=Math.random();let i=new ge;i.setAttribute("position",new ue(e,3)),i.setAttribute("phase",new ue(n,1));let r=new De({uniforms:{uTime:{value:0},uScale:{value:600},uOn:{value:0}},vertexShader:`attribute float phase; uniform float uTime, uScale, uOn; varying float vA, vF;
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
        }`,transparent:!0,depthWrite:!1,blending:Qe}),a=new Wi(i,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=6,this.scene.add(a),this.fest={pts:a,mat:r,fwT:1.5},this.rockets=[]}launchFirework(){let t=Math.random()<.6,e=-40+Math.random()*80,n=t?-200+Math.random()*80:-70+Math.random()*70,i=[[1,.72,.28],[.45,.72,1],[1,.42,.78],[.5,1,.62],[.8,.55,1]];this.rockets.push({x:e,z:n,y:t?16:6,y1:t?46+Math.random()*22:30+Math.random()*16,vy:34,col:i[Math.floor(Math.random()*i.length)],col2:i[Math.floor(Math.random()*i.length)]});let r=Math.hypot(e-this.player.pos.x,n-this.player.pos.z);r<160&&this.audio.play("fwLaunch",{vol:Math.max(.15,1-r/160)})}updateFestival(t){let e=this.fest,n=e.mat.uniforms,i=!!(this.S&&this.S.boss==="dead");n.uOn.value=Ee(n.uOn.value,i?1:0,.6,t),n.uTime.value=this.engine.time,n.uScale.value=(this.engine.viewH||720)/(2*Math.tan(Ms.degToRad(this.camera.fov/2))),e.pts.visible=n.uOn.value>.01;let r=this.engine,a=this.player.pos;for(let o=this.rockets.length-1;o>=0;o--){let l=this.rockets[o];if(l.y+=l.vy*t,l.vy*=1-t*.4,r.sparks.emit(l.x+(Math.random()-.5)*.3,l.y,l.z+(Math.random()-.5)*.3,0,-2,0,.6,.5,1,.7,.35,{grav:2}),l.y>=l.y1||l.vy<6){let[c,h,u]=l.col,[d,f,p]=l.col2;r.sparks.burst(l.x,l.y,l.z,110,16,2.4,1.3,c,h,u,{grav:3.5,drag:.9}),r.sparks.burst(l.x,l.y,l.z,50,8,1.8,.9,d,f,p,{grav:2.5,drag:.6});let g=Math.hypot(l.x-a.x,l.z-a.z);g<200&&this.audio.play("fwBoom",{vol:Math.max(.12,1-g/200)}),this.engine.flash=Math.max(this.engine.flash,.12),this.rockets.splice(o,1)}}!i||this.mode==="title"||Math.hypot(a.x,a.z+30)>190||(e.fwT-=t,e.fwT<=0&&(e.fwT=1.4+Math.random()*2.4,this.launchFirework()))}updateRegion(t){if(this._regT=(this._regT||0)-t,this._regT>0)return;this._regT=.5;let e=this.player.pos,n=this.S,i=this.player.inCave?vM:ud.find(l=>l.test(e.x,e.z));if(i&&i!==this.region&&(this.region=i,this.ui.region(i.name),!n.seen[i.id]&&this.mode==="play"&&(n.seen[i.id]=!0,this.ui.banner(i.name,rm[i.id]||"")),!this.bossActive&&this.mode!=="ending"&&!this.calmSky?this.audio.setMood(i.mood):this.calmSky&&!this.bossActive&&this.audio.setMood(i.id==="village"?"victory":i.mood==="dark"?"mystic":i.mood)),this.player.inCave){this.audio.setEnv({water:.22,sea:0,crickets:0,fire:0,wind:.08}),Math.random()<.45&&this.audio.play("drip",{vol:.5+Math.random()*.5});return}let r=fe(e.x),a=Math.abs(e.z-r),o=0;for(let l of we.fires){let c=Math.hypot(l.x-e.x,l.z-e.z);c<14&&(o=Math.max(o,1-c/14))}this.audio.setEnv({water:e.x>Jt.w0-10&&e.x<Jt.e0+10?de(1-a/30,0,1):0,sea:de(1-(hn(e.z)-e.x)/70,0,1),crickets:i&&["village","grove","forest","hills","west"].includes(i.id)?.7:.15,fire:o,wind:de(.3+(e.y-4)/40,.2,1)})}mapMarkers(t=!1){let e=[],n=this.S,i=this.questPos();i&&e.push({x:i.x,z:i.z,type:"quest",edge:!0});for(let r of this.npcs)r.id!=="villager"&&e.push({x:r.pos.x,z:r.pos.z,color:"#f6c770",r:4});if(!t)for(let r of this.enemies)r.alive&&r.active&&e.push({x:r.pos.x,z:r.pos.z,color:"#c86aff",r:3.5});for(let r of this.items)r.shard&&r.obj.visible&&(t||r.pos.distanceTo(this.player.pos)<60)&&e.push({x:r.pos.x,z:r.pos.z,color:"#9fd2ff",r:3});return n.boss!=="dead"&&e.push({x:ni.x,z:ni.z,color:"#5a9bff",r:5}),n.seen.cave&&e.push({x:this.A.cave.x,z:this.A.cave.z,color:"#a47aff",r:4}),e}questPos(){let t=this.S,e=this.player.pos,n=this.trackedQuest();if(!n)return null;if(n==="intro")return this.npcs.find(o=>o.id==="lucien").pos;let i=em(t,n),r=this.npcs.find(o=>o.id===i);if(r)return r.pos;let a=o=>{let l=null,c=1e9;for(let h of o){let u=h.distanceTo(e);u<c&&(c=u,l=h)}return l};return i==="mushNext"?a(this.items.filter(o=>o.id.startsWith("mush")&&!t.picked[o.id]).map(o=>o.pos))||this.A.zephyrin:i==="henNext"?a(this.hens.filter(o=>!o.caught&&!o.yard).map(o=>o.pos)):i==="shardNext"?a(this.items.filter(o=>o.shard&&!t.picked[o.id]).map(o=>o.pos)):i==="lhTop"?this.player.onTop?this.A.lhTop:this.A.lhDoor:this.A[i]||null}trackedQuest(){let t=this.S.quests;if(!t.main1)return"intro";for(let e of["main1","main2","main3","main4"])if(t[e]&&!t[e].done)return e;for(let e of["hens","cat","shades","shards"])if(t[e]&&!t[e].done)return e;return null}updateTracker(){let t=this.trackedQuest();if(!t){this.ui.tracker(null);return}let e=t==="intro"?"Prologue":js[t].title,n=t==="intro"?"Trouver Lucien le Barde pr\xE8s de la place du march\xE9":Nh(this.S,t),i=this.questPos(),r=this.player.pos;if(!i){this.ui.tracker(e,n,null,0);return}let a=i.x-r.x,o=i.z-r.z,l=this.cam.yaw,c=a*Math.cos(l)-o*Math.sin(l),h=a*Math.sin(l)+o*Math.cos(l);this.ui.tracker(e,n,Math.atan2(c,-h),Math.hypot(a,o))}openPanel(t){this.ui.inDialog||(this.input.releaseLock(),this.mode==="play"&&(this.mode="panel"),this.ui.openPanel(t,this))}closePanel(){this.ui.closePanel(),this.mode==="panel"&&(this.mode="play")}setSetting(t,e){this.settings[t]=e,t==="sens"&&(this.input.sens=e),t==="invertY"&&(this.input.invertY=e),rs.set(Yo,this.settings)}setVolume(t,e){this.settings.vol[t]=e,this.audio.setVolumes(this.settings.vol),rs.set(Yo,this.settings)}setQuality(t){this.settings.quality=t,rs.set(Yo,this.settings),this.engine.setQuality(t),this.ui.toast(`Qualit\xE9 graphique : <b>${["Basse","Moyenne","Haute"][t]}</b>`)}fullscreen(){try{let t=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let e=t.requestFullscreen||t.webkitRequestFullscreen;if(!e)throw new Error("x");let n=e.call(t);n&&n.catch&&n.catch(()=>this.ui.toast("Plein \xE9cran indisponible ici."))}}catch{this.ui.toast("Plein \xE9cran indisponible ici.")}}resetGame(){rs.del(Zo),this.S=zh(),this.calmSky=!1,this.applyState(),this.closePanel(),this.ui.toast("Nouvelle partie commenc\xE9e."),this.save()}setFP(t,e){this.fp=t,this.settings.fp!==t&&(this.settings.fp=t,rs.set(Yo,this.settings)),document.getElementById("bView").classList.toggle("on",t),this.camera.fov=t?72:62,this.camera.updateProjectionMatrix(),t?this.cam.pitch=.06:(this.cam.dist=Math.max(this.cam.dist,3.6),this.cam.pitch=.25,this.cam.cur=1.6),e||(this.ui.toast(t?"Vue \xE0 la <b>premi\xE8re personne</b>":"Vue \xE0 la <b>troisi\xE8me personne</b>",2.5),this.audio.play("ui"))}buildViewmodel(){let t=this.camera,e=new ae;this.scene.add(t);let n=(l,c,h)=>{let u=new Et(l,c);return u.renderOrder=h,u.frustumCulled=!1,e.add(u),u},i=l=>new Ne({depthTest:!1,...l}),r=i({color:5913124,roughness:.75}),a=i({color:13148240,roughness:.35,metalness:.8});n(new gn(.06,.075,.34,10).rotateX(1.25).translate(.035,-.25,.12),i({color:2831718,roughness:.9}),59),n(new gn(.016,.023,.95,8).translate(0,-.2,0),r,60),n(new on(.034,.009,6,16).rotateX(Math.PI/2).translate(0,.27,0),a,61);for(let l=0;l<3;l++){let c=l*2.1;n(new xn(.011,.09,5).rotateZ(Math.cos(c)*.25).rotateX(Math.sin(c)*.25).translate(Math.cos(c)*.03,.31,Math.sin(c)*.03),r,61)}let o=n(new jn(.036,0).scale(1,1.6,1).translate(0,.36,0),new be({color:new pt(.5,.85,1.4),depthTest:!1}),62);n(new Se(.052,12,9).scale(1.05,1.25,.95).translate(.004,-.12,.012),i({color:2761270,roughness:.85}),63),e.position.set(.31,-.47,-.62),e.rotation.set(-.12,0,.22),e.visible=!1,t.add(e),this.vm={g:e,crystal:o,base:e.position.clone(),kick:0}}updateViewmodel(t){let e=this.vm,n=this.player,i=this.fp&&["play","dialog","dead","panel"].includes(this.mode);if(e.g.visible=i&&!n.blink,!i)return;let r=n.grounded?Math.min(1,Math.hypot(n.vel.x,n.vel.z)/4.4):0,a=n.char.phase;e.kick=Ee(e.kick,0,9,t),e.g.position.set(e.base.x+Math.cos(a)*.012*r,e.base.y+Math.abs(Math.sin(a))*.016*r-e.kick*.03,e.base.z+e.kick*.09),e.g.rotation.x=-.12-e.kick*.3,e.crystal.scale.setScalar(1+e.kick*.7)}togglePhoto(t){if(t!==(this.mode==="photo")&&!(t&&this.mode!=="play"))if(this.mode=t?"photo":"play",t&&this.fp?(this._fpPhoto=!0,this.setFP(!1,!0)):!t&&this._fpPhoto&&(this._fpPhoto=!1,this.setFP(!0,!0)),document.body.classList.toggle("photo",t),document.getElementById("photoUI").classList.toggle("hide",!t),this.input.photo=t,this.input.joyReset(),t){this.input.releaseLock(),this._photoDist=this.cam.dist;let e=document.getElementById("photoHint");e.classList.remove("fade"),clearTimeout(this._photoT),this._photoT=setTimeout(()=>e.classList.add("fade"),3500),this.audio.play("ui")}else this.cam.dist=Math.min(this._photoDist||6,11)}after(t,e){this.timers.push({t,fn:e})}runTimers(t){for(let e=this.timers.length-1;e>=0;e--){let n=this.timers[e];n.t-=t,n.t<=0&&(this.timers.splice(e,1),n.fn())}}frame(t){let e=this.engine,n=this.input.poll();this.hitStop>0&&(this.hitStop-=t,t*=.12),this._dodgeT>0&&(this._dodgeT-=t),this.runTimers(t);let i=n.actions;if(this.mode==="title")this.updateTitleCam(t);else if(this.mode!=="loading"){if(this.mode==="dialog"){(i.has("interact")||i.has("jump")||i.has("attack"))&&this.ui.advance();for(let[c,h]of[["Digit1",0],["Digit2",1],["Digit3",2]])this.input.keys.has(c)&&(this.ui.choiceKey(h),this.input.keys.delete(c))}else if(this.mode==="panel")(i.has("menu")||i.has("journal")||i.has("map")||i.has("inventory"))&&this.closePanel();else if(this.mode==="photo")(i.has("menu")||i.has("photo")||i.has("interact"))&&this.togglePhoto(!1);else if(this.mode==="play"){i.has("view")&&this.setFP(!this.fp),i.has("photo")?this.togglePhoto(!0):i.has("menu")?this.openPanel("journal"):i.has("journal")?this.openPanel("journal"):i.has("map")?this.openPanel("map"):i.has("inventory")&&this.openPanel("inventory"),!this.cutscene&&!this.player.roll&&((i.has("attack")||n.holdAttack&&this.player.cd<=0)&&this.cast("bolt"),i.has("spell")&&this.cast("fire"),i.has("nova")&&this.castNova(),i.has("potion")&&this.useItem("potion"));let c=this.findInteraction();this.curInt=c,this.ui.prompt(c?c.label:null,this.touch?"\u25C6":"E"),i.has("interact")&&c&&this.interact(c)}this.mode!=="play"&&this.ui.prompt(null),this.updatePlayer(t,n),this.updateCamera(t,n),this.updateViewmodel(t);let l=this.mode==="play"||this.mode==="dead";l?(this.updateEnemies(t),this.updateProjectiles(t),this.updateBoss(t)):(this.mode==="dialog"||this.mode==="ending")&&this.updateBoss(0),this.updateRings(l?t:0),this.updateRegion(t),this.updateTracker(),this.S.time+=t,this._saveT=(this._saveT||0)+t,this._saveT>15&&(this._saveT=0,this.save()),this._statT=(this._statT||0)+t,this._statT>.25&&(this._statT=0,this.ui.stats(this.S),this.ui.minimap(this)),e.adaptResolution(t)}if(this.updateNPCs(t),this.updateBubbles(t),this.updateFestival(this.mode==="photo"?0:t),this.updateItems(t),this.player.inCave){let l=this.cave;l.lake.uniforms.uTime.value=e.time,l.book.position.y=Ye.y+1.75+Math.sin(e.time*1.5)*.08,l.book.rotation.y+=t*.4}let r=this.world.extras.gate;r&&r.target!==void 0&&(r.port.position.y=Ee(r.port.position.y,r.y0+r.target,.9,t),r.dark.visible=r.port.position.y-r.y0<3),this.lh&&this.lh.g.visible&&(this.lh.beams.rotation.y+=t*.6);let a=e.post.grade;a.uHurt.value=Math.max(0,a.uHurt.value-t*1.5),a.uFlash.value=Math.max(0,a.uFlash.value-t*1.8),e.flash=Math.max(0,e.flash-t*2);let o=this.mode==="title"?this.camera.position:this.player.pos;e.update(t,o),e.render(t),this.ui.update(t),this.audio.update(t),this.input.clearActions()}};var yM=new Oh;yM.boot().catch(s=>{console.error(s);let t=document.getElementById("ldTxt");t&&(t.textContent="Le grimoire refuse de s\u2019ouvrir : "+(s&&s.message?s.message:s)+". Essayez de recharger la page, ou de baisser la qualit\xE9 graphique.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

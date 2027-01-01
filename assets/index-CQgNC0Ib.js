(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Hc="180",Cs={ROTATE:0,DOLLY:1,PAN:2},Ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cp=0,wh=1,Pp=2,qd=1,Yd=2,ti=3,bi=0,rn=1,bn=2,yi=0,Ps=1,Os=2,bh=3,Sh=4,Lp=5,Hi=100,Ip=101,Dp=102,Up=103,Np=104,Op=200,Fp=201,kp=202,Bp=203,Cl=204,Pl=205,zp=206,Hp=207,Vp=208,Gp=209,Wp=210,Xp=211,qp=212,Yp=213,$p=214,Ll=0,Il=1,Dl=2,Fs=3,Ul=4,Nl=5,Ol=6,Fl=7,$d=0,Kp=1,jp=2,Mi=0,Zp=1,Jp=2,Qp=3,Kd=4,tm=5,em=6,nm=7,jd=300,ks=301,Bs=302,kl=303,Bl=304,Sa=306,jo=1e3,Gi=1001,zl=1002,_n=1003,im=1004,$r=1005,kn=1006,Ua=1007,Wi=1008,Vn=1009,Zd=1010,Jd=1011,Pr=1012,Vc=1013,Yi=1014,Bn=1015,Vr=1016,Gc=1017,Wc=1018,Lr=1020,Qd=35902,tf=35899,ef=1021,nf=1022,In=1023,Ir=1026,Dr=1027,Xc=1028,qc=1029,sf=1030,Yc=1031,$c=1033,Oo=33776,Fo=33777,ko=33778,Bo=33779,Hl=35840,Vl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,$l=37808,Kl=37809,jl=37810,Zl=37811,Jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,fc=36285,pc=36286,sm=3200,rm=3201,rf=0,om=1,_i="",be="srgb",zs="srgb-linear",Zo="linear",xe="srgb",ss=7680,Eh=519,am=512,lm=513,cm=514,of=515,hm=516,um=517,dm=518,fm=519,mc=35044,Ur=35048,Th="300 es",zn=2e3,Jo=2001;class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ah=1234567;const gr=Math.PI/180,Nr=180/Math.PI;function Hn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Kc(s,t){return(s%t+t)%t}function pm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function mm(s,t,e){return s!==t?(e-s)/(t-s):0}function _r(s,t,e){return(1-e)*s+e*t}function gm(s,t,e,n){return _r(s,t,1-Math.exp(-e*n))}function _m(s,t=1){return t-Math.abs(Kc(s,t*2)-t)}function vm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ym(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Mm(s,t){return s+Math.random()*(t-s)}function wm(s){return s*(.5-Math.random())}function bm(s){s!==void 0&&(Ah=s);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sm(s){return s*gr}function Em(s){return s*Nr}function Tm(s){return(s&s-1)===0&&s!==0}function Am(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cm(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const se={DEG2RAD:gr,RAD2DEG:Nr,generateUUID:Hn,clamp:Zt,euclideanModulo:Kc,mapLinear:pm,inverseLerp:mm,lerp:_r,damp:gm,pingpong:_m,smoothstep:vm,smootherstep:xm,randInt:ym,randFloat:Mm,randFloatSpread:wm,seededRandom:bm,degToRad:Sm,radToDeg:Em,isPowerOfTwo:Tm,ceilPowerOfTwo:Am,floorPowerOfTwo:Rm,setQuaternionFromProperEuler:Cm,normalize:me,denormalize:Ln};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==m){let g=1-a;const p=l*f+c*u+h*m+d*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,p*y);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}const v=a*y;if(l=l*g+f*v,c=c*g+u*v,h=h*g+m*v,d=d*g+_*v,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new E,Rh=new cn;class jt{constructor(t,e,n,i,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],_=i[0],g=i[3],p=i[6],y=i[1],x=i[4],v=i[7],T=i[2],A=i[5],C=i[8];return r[0]=o*_+a*y+l*T,r[3]=o*g+a*x+l*A,r[6]=o*p+a*v+l*C,r[1]=c*_+h*y+d*T,r[4]=c*g+h*x+d*A,r[7]=c*p+h*v+d*C,r[2]=f*_+u*y+m*T,r[5]=f*g+u*x+m*A,r[8]=f*p+u*v+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new jt;function af(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pm(){const s=Qo("canvas");return s.style.display="block",s}const Ch={};function Or(s){s in Ch||(Ch[s]=!0,console.warn(s))}function Lm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ph=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){const s={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Zo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zs]:{primaries:t,whitePoint:n,transfer:Zo,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const ce=Im();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let rs;class Dm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=Qo("canvas")),rs.width=t.width,rs.height=t.height;const i=rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Um=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Fa(i[o].image)):r.push(Fa(i[o]))}else r=Fa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nm=0;const ka=new E;class tn extends Qi{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Gi,i=Gi,r=kn,o=Wi,a=In,l=Vn,c=tn.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Hn(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jo:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jo:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=jd;tn.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(u+1)/2,T=(p+1)/2,A=(h+f)/4,C=(d+_)/4,I=(m+g)/4;return x>v&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=A/n,r=C/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=I/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Om extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new tn(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new jc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends Om{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lf extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fm extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),jr.subVectors(this.max,Ks),os.subVectors(t.a,Ks),as.subVectors(t.b,Ks),ls.subVectors(t.c,Ks),ci.subVectors(as,os),hi.subVectors(ls,as),Ri.subVectors(os,ls);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ri.y,Ri.x,0];return!Ba(e,os,as,ls,jr)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,os,as,ls,jr))?!1:(Zr.crossVectors(ci,hi),e=[Zr.x,Zr.y,Zr.z],Ba(e,os,as,ls,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new E,new E,new E,new E,new E,new E,new E,new E],An=new E,Kr=new ts,os=new E,as=new E,ls=new E,ci=new E,hi=new E,Ri=new E,Ks=new E,jr=new E,Zr=new E,Ci=new E;function Ba(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);const a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const km=new ts,js=new E,za=new E;class es{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):km.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(za)),this.expandByPoint(js.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Yn=new E,Ha=new E,Jr=new E,ui=new E,Va=new E,Qr=new E,Ga=new E;class Gr{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ha.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Jr),a=ui.dot(this.direction),l=-ui.dot(Jr),c=ui.lengthSq(),h=Math.abs(1-o*o);let d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ha).addScaledVector(Jr,f),u}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,r){Va.subVectors(e,t),Qr.subVectors(n,t),Ga.crossVectors(Va,Qr);let o=this.direction.dot(Ga),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);const l=a*this.direction.dot(Qr.crossVectors(ui,Qr));if(l<0)return null;const c=a*this.direction.dot(Va.cross(ui));if(c<0||l+c>o)return null;const h=-a*ui.dot(Ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,r,o,a,l,c,h,d,f,u,m,_,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,f,u,m,_,g)}set(t,e,n,i,r,o,a,l,c,h,d,f,u,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){const f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bm,t,zm)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),di.crossVectors(n,dn),di.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),di.crossVectors(n,dn)),di.normalize(),to.crossVectors(dn,di),i[0]=di.x,i[4]=to.x,i[8]=dn.x,i[1]=di.y,i[5]=to.y,i[9]=dn.y,i[2]=di.z,i[6]=to.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],x=n[7],v=n[11],T=n[15],A=i[0],C=i[4],I=i[8],b=i[12],M=i[1],P=i[5],D=i[9],H=i[13],X=i[2],V=i[6],W=i[10],Q=i[14],q=i[3],lt=i[7],pt=i[11],_t=i[15];return r[0]=o*A+a*M+l*X+c*q,r[4]=o*C+a*P+l*V+c*lt,r[8]=o*I+a*D+l*W+c*pt,r[12]=o*b+a*H+l*Q+c*_t,r[1]=h*A+d*M+f*X+u*q,r[5]=h*C+d*P+f*V+u*lt,r[9]=h*I+d*D+f*W+u*pt,r[13]=h*b+d*H+f*Q+u*_t,r[2]=m*A+_*M+g*X+p*q,r[6]=m*C+_*P+g*V+p*lt,r[10]=m*I+_*D+g*W+p*pt,r[14]=m*b+_*H+g*Q+p*_t,r[3]=y*A+x*M+v*X+T*q,r[7]=y*C+x*P+v*V+T*lt,r[11]=y*I+x*D+v*W+T*pt,r[15]=y*b+x*H+v*Q+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*d-i*c*d-r*a*f+n*c*f+i*a*u-n*l*u)+_*(+e*l*u-e*c*f+r*o*f-i*o*u+i*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*f+i*o*d-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=d*g*c-_*f*c+_*l*u-a*g*u-d*l*p+a*f*p,x=m*f*c-h*g*c-m*l*u+o*g*u+h*l*p-o*f*p,v=h*_*c-m*d*c+m*a*u-o*_*u-h*a*p+o*d*p,T=m*d*l-h*_*l-m*a*f+o*_*f+h*a*g-o*d*g,A=e*y+n*x+i*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=y*C,t[1]=(_*f*r-d*g*r-_*i*u+n*g*u+d*i*p-n*f*p)*C,t[2]=(a*g*r-_*l*r+_*i*c-n*g*c-a*i*p+n*l*p)*C,t[3]=(d*l*r-a*f*r-d*i*c+n*f*c+a*i*u-n*l*u)*C,t[4]=x*C,t[5]=(h*g*r-m*f*r+m*i*u-e*g*u-h*i*p+e*f*p)*C,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*C,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*u+e*l*u)*C,t[8]=v*C,t[9]=(m*d*r-h*_*r-m*n*u+e*_*u+h*n*p-e*d*p)*C,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*u-e*a*u)*C,t[12]=T*C,t[13]=(h*_*i-m*d*i+m*n*f-e*_*f-h*n*g+e*d*g)*C,t[14]=(m*a*i-o*_*i-m*n*l+e*_*l+o*n*g-e*a*g)*C,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,_=o*h,g=o*d,p=a*d,y=l*c,x=l*h,v=l*d,T=n.x,A=n.y,C=n.z;return i[0]=(1-(_+p))*T,i[1]=(u+v)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(u-v)*A,i[5]=(1-(f+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+x)*C,i[9]=(g-y)*C,i[10]=(1-(f+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=cs.set(i[0],i[1],i[2]).length();const o=cs.set(i[4],i[5],i[6]).length(),a=cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Rn.copy(this);const c=1/r,h=1/o,d=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=zn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===zn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Jo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=zn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===zn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Jo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new E,Rn=new fe,Bm=new E(0,0,0),zm=new E(1,1,1),di=new E,to=new E,dn=new E,Ih=new fe,Dh=new cn;class Gn{constructor(t=0,e=0,n=0,i=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hm=0;const Uh=new E,hs=new cn,$n=new fe,eo=new E,Zs=new E,Vm=new E,Gm=new cn,Nh=new E(1,0,0),Oh=new E(0,1,0),Fh=new E(0,0,1),kh={type:"added"},Wm={type:"removed"},us={type:"childadded",child:null},Wa={type:"childremoved",child:null};class Ie extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new E,e=new Gn,n=new cn,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Zs,eo,this.up):$n.lookAt(eo,Zs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),hs.setFromRotationMatrix($n),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new E(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new E,Kn=new E,Xa=new E,jn=new E,ds=new E,fs=new E,Bh=new E,qa=new E,Ya=new E,$a=new E,Ka=new de,ja=new de,Za=new de;class Sn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),Kn.subVectors(n,e),Xa.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(Kn),l=Cn.dot(Xa),c=Kn.dot(Kn),h=Kn.dot(Xa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ka.setScalar(0),ja.setScalar(0),Za.setScalar(0),Ka.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),Kn.subVectors(t,e),Cn.cross(Kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ds.subVectors(i,n),fs.subVectors(r,n),qa.subVectors(t,n);const l=ds.dot(qa),c=fs.dot(qa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,i);const h=ds.dot(Ya),d=fs.dot(Ya);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ds,o);$a.subVectors(t,r);const u=ds.dot($a),m=fs.dot($a);if(m>=0&&u<=m)return e.copy(r);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(fs,a);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Bh.subVectors(r,i),a=(d-h)/(d-h+(u-m)),e.copy(i).addScaledVector(Bh,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(ds,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ja(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Kc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ce.workingToColorSpace(Je.copy(this),t),Math.round(Zt(Je.r*255,0,255))*65536+Math.round(Zt(Je.g*255,0,255))*256+Math.round(Zt(Je.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Je.copy(this),e);const n=Je.r,i=Je.g,r=Je.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=be){ce.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,i=Je.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(no);const n=_r(fi.h,no.h,e),i=_r(fi.s,no.s,e),r=_r(fi.l,no.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new zt;zt.NAMES=cf;let Xm=0;class Ei extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Ps,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Pl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cl&&(n.blendSrc=this.blendSrc),this.blendDst!==Pl&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ai extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new E,io=new ot;let qm=0;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}}class hf extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uf extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ym=0;const Mn=new fe,Qa=new Ie,ps=new E,fn=new ts,Js=new ts,Ye=new E;class Ae extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?uf:hf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(fn.min,Js.min),fn.expandByPoint(Ye),Ye.addVectors(fn.max,Js.max),fn.expandByPoint(Ye)):(fn.expandByPoint(Js.min),fn.expandByPoint(Js.max))}fn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(t,c),Ye.add(ps)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new E,l[I]=new E;const c=new E,h=new E,d=new E,f=new ot,u=new ot,m=new ot,_=new E,g=new E;function p(I,b,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),d.sub(c),u.sub(f),m.sub(f);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(P),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),a[I].add(_),a[b].add(_),a[M].add(_),l[I].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,b=y.length;I<b;++I){const M=y[I],P=M.start,D=M.count;for(let H=P,X=P+D;H<X;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new E,v=new E,T=new E,A=new E;function C(I){T.fromBufferAttribute(i,I),A.copy(T);const b=a[I];x.copy(b),x.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(A,b);const P=v.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,b=y.length;I<b;++I){const M=y[I],P=M.start,D=M.count;for(let H=P,X=P+D;H<X;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,d=new E;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new We(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zh=new fe,Pi=new Gr,so=new es,Hh=new E,ro=new E,oo=new E,ao=new E,tl=new E,lo=new E,Vh=new E,co=new E;class te extends Ie{constructor(t=new Ae,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(tl.fromBufferAttribute(d,t),o?lo.addScaledVector(tl,h):lo.addScaledVector(tl.sub(e),h))}e.add(lo)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(so.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(so,Hh)===null||Pi.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),x=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,T=x;v<T;v+=3){const A=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);i=ho(this,p,t,n,c,h,d,A,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=ho(this,o,t,n,c,h,d,y,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),x=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,T=x;v<T;v+=3){const A=v,C=v+1,I=v+2;i=ho(this,p,t,n,c,h,d,A,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const y=g,x=g+1,v=g+2;i=ho(this,o,t,n,c,h,d,y,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function $m(s,t,e,n,i,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===bi,a),l===null)return null;co.copy(a),co.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:s}}function ho(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ro),s.getVertexPosition(l,oo),s.getVertexPosition(c,ao);const h=$m(s,t,e,n,ro,oo,ao,Vh);if(h){const d=new E;Sn.getBarycoord(Vh,ro,oo,ao,d),i&&(h.uv=Sn.getInterpolatedAttribute(i,a,l,c,d,new ot)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,l,c,d,new ot)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,d,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new E,materialIndex:0};Sn.getNormal(ro,oo,ao,f.normal),h.face=f,h.barycoord=d}return h}class It extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function m(_,g,p,y,x,v,T,A,C,I,b){const M=v/C,P=T/I,D=v/2,H=T/2,X=A/2,V=C+1,W=I+1;let Q=0,q=0;const lt=new E;for(let pt=0;pt<W;pt++){const _t=pt*P-H;for(let Ht=0;Ht<V;Ht++){const Qt=Ht*M-D;lt[_]=Qt*y,lt[g]=_t*x,lt[p]=X,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[g]=0,lt[p]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),d.push(Ht/C),d.push(1-pt/I),Q+=1}}for(let pt=0;pt<I;pt++)for(let _t=0;_t<C;_t++){const Ht=f+_t+V*pt,Qt=f+_t+V*(pt+1),oe=f+(_t+1)+V*(pt+1),ee=f+(_t+1)+V*pt;l.push(Ht,Qt,ee),l.push(Qt,oe,ee),q+=6}a.addGroup(u,q,b),u+=q,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function sn(s){const t={};for(let e=0;e<s.length;e++){const n=Hs(s[e]);for(const i in n)t[i]=n[i]}return t}function Km(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function df(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const jm={clone:Hs,merge:sn};var Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ff extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new E,Gh=new ot,Wh=new ot;class gn extends ff{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class Qm extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new gn(ms,gs,t,e);i.layers=this.layers,this.add(i);const r=new gn(ms,gs,t,e);r.layers=this.layers,this.add(r);const o=new gn(ms,gs,t,e);o.layers=this.layers,this.add(o);const a=new gn(ms,gs,t,e);a.layers=this.layers,this.add(a);const l=new gn(ms,gs,t,e);l.layers=this.layers,this.add(l);const c=new gn(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class pf extends tn{constructor(t=[],e=ks,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class t0 extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pf(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new It(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:yi});r.uniforms.tEquirect.value=e;const o=new te(i,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=kn),new Qm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class kt extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e0={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ta{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new ta(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class n0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class i0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new E;class ea{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ki extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _s;const Qs=new E,vs=new E,xs=new E,ys=new ot,tr=new ot,mf=new fe,uo=new E,er=new E,fo=new E,Xh=new ot,nl=new ot,qh=new ot;class Vs extends Ie{constructor(t=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new i0(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new ea(n,3,0,!1)),_s.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),mf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-xs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;po(uo.set(-.5,-.5,0),xs,o,vs,i,r),po(er.set(.5,-.5,0),xs,o,vs,i,r),po(fo.set(.5,.5,0),xs,o,vs,i,r),Xh.set(0,0),nl.set(1,0),qh.set(1,1);let a=t.ray.intersectTriangle(uo,er,fo,!1,Qs);if(a===null&&(po(er.set(-.5,.5,0),xs,o,vs,i,r),nl.set(0,1),a=t.ray.intersectTriangle(uo,fo,er,!1,Qs),a===null))return;const l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:Sn.getInterpolation(Qs,uo,er,fo,Xh,nl,qh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function po(s,t,e,n,i,r){ys.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(tr.x=r*ys.x-i*ys.y,tr.y=i*ys.x+r*ys.y):tr.copy(ys),s.copy(t),s.x+=tr.x,s.y+=tr.y,s.applyMatrix4(mf)}class s0 extends tn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=_n,h=_n,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yh extends We{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new fe,$h=new fe,mo=[],Kh=new ts,r0=new fe,nr=new te,ir=new es;class vr extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,r0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Kh.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Kh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),ir.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ms),$h.multiplyMatrices(n,Ms),nr.matrixWorld=$h,nr.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){const l=mo[o];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new s0(new Float32Array(i*this.count),i,this.count,Xc,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const il=new E,o0=new E,a0=new jt;class gi{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=il.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(il),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||a0.getNormalMatrix(t),i=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new es,l0=new ot(.5,.5),go=new E;class Jc{constructor(t=new gi,e=new gi,n=new gi,i=new gi,r=new gi,o=new gi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],x=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-o,u-h,p-m,T-y).normalize(),i[1].setComponents(c+o,u+h,p+m,T+y).normalize(),i[2].setComponents(c+a,u+d,p+_,T+x).normalize(),i[3].setComponents(c-a,u-d,p-_,T-x).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,u-f,p-g,T-v).normalize();else if(i[4].setComponents(c-l,u-f,p-g,T-v).normalize(),e===zn)i[5].setComponents(c+l,u+f,p+g,T+v).normalize();else if(e===Jo)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=l0.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(go.x=i.normal.x>0?t.max.x:t.min.x,go.y=i.normal.y>0?t.max.y:t.min.y,go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gf extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new E,ia=new E,jh=new fe,sr=new Gr,_o=new es,sl=new E,Zh=new E;class c0 extends Ie{constructor(t=new Ae,e=new gf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)na.fromBufferAttribute(e,i-1),ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;jh.copy(i).invert(),sr.copy(t.ray).applyMatrix4(jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){const p=h.getX(_),y=h.getX(_+1),x=vo(this,t,sr,l,p,y,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(u),p=vo(this,t,sr,l,_,g,m-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){const p=vo(this,t,sr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=vo(this,t,sr,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(na.fromBufferAttribute(a,i),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,sl,Zh)>n)return;sl.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(sl);if(!(c<t.near||c>t.far))return{distance:c,point:Zh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}class xr extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jh=new fe,gc=new Gr,xo=new es,yo=new E;class zo extends Ie{constructor(t=new Ae,e=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;Jh.copy(i).invert(),gc.copy(t.ray).applyMatrix4(Jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){const g=c.getX(m);yo.fromBufferAttribute(d,g),Qh(yo,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,_=u;m<_;m++)yo.fromBufferAttribute(d,m),Qh(yo,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qh(s,t,e,n,i,r,o){const a=gc.distanceSqToPoint(s);if(a<e){const l=new E;gc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $e extends tn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _f extends tn{constructor(t,e,n=Yi,i,r,o,a=_n,l=_n,c,h=Ir,d=1){if(h!==Ir&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vf extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class yr extends Ae{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,m=n*2+r,_=i+1,g=new E,p=new E;for(let y=0;y<=m;y++){let x=0,v=0,T=0,A=0;if(y<=n){const b=y/n,M=b*Math.PI/2;v=-h-t*Math.cos(M),T=t*Math.sin(M),A=-t*Math.cos(M),x=b*d}else if(y<=n+r){const b=(y-n)/r;v=-h+b*e,T=t,A=0,x=d+b*f}else{const b=(y-n-r)/n,M=b*Math.PI/2;v=h+t*Math.sin(M),T=t*Math.cos(M),A=t*Math.sin(M),x=d+f+b*d}const C=Math.max(0,Math.min(1,x/u));let I=0;y===0?I=.5/i:y===m&&(I=-.5/i);for(let b=0;b<=i;b++){const M=b/i,P=M*Math.PI*2,D=Math.sin(P),H=Math.cos(P);p.x=-T*H,p.y=v,p.z=T*D,a.push(p.x,p.y,p.z),g.set(-T*H,A,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+I,C)}if(y>0){const b=(y-1)*_;for(let M=0;M<i;M++){const P=b+M,D=b+M+1,H=y*_+M,X=y*_+M+1;o.push(P,D,H),o.push(D,X,H)}}}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ea extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new E,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Nt extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const _=[],g=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(u,2));function y(){const v=new E,T=new E;let A=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const b=[],M=I/r,P=M*(e-t)+t;for(let D=0;D<=i;D++){const H=D/i,X=H*l+a,V=Math.sin(X),W=Math.cos(X);T.x=P*V,T.y=-M*n+g,T.z=P*W,d.push(T.x,T.y,T.z),v.set(V,C,W).normalize(),f.push(v.x,v.y,v.z),u.push(H,1-M),b.push(m++)}_.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){const M=_[b][I],P=_[b+1][I],D=_[b+1][I+1],H=_[b][I+1];(t>0||b!==0)&&(h.push(M,P,H),A+=3),(e>0||b!==r-1)&&(h.push(P,D,H),A+=3)}c.addGroup(p,A,0),p+=A}function x(v){const T=m,A=new ot,C=new E;let I=0;const b=v===!0?t:e,M=v===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,g*M,0),f.push(0,M,0),u.push(.5,.5),m++;const P=m;for(let D=0;D<=i;D++){const X=D/i*l+a,V=Math.cos(X),W=Math.sin(X);C.x=b*W,C.y=g*M,C.z=b*V,d.push(C.x,C.y,C.z),f.push(0,M,0),A.x=V*.5+.5,A.y=W*.5*M+.5,u.push(A.x,A.y),m++}for(let D=0;D<i;D++){const H=T+D,X=P+D;v===!0?h.push(X,X+1,H):h.push(X+1,X,H),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Be extends Nt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wr extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new E,v=new E,T=new E;for(let A=0;A<e.length;A+=3)u(e[A+0],x),u(e[A+1],v),u(e[A+2],T),l(x,v,T,y)}function l(y,x,v,T){const A=T+1,C=[];for(let I=0;I<=A;I++){C[I]=[];const b=y.clone().lerp(v,I/A),M=x.clone().lerp(v,I/A),P=A-I;for(let D=0;D<=P;D++)D===0&&I===A?C[I][D]=b:C[I][D]=b.clone().lerp(M,D/P)}for(let I=0;I<A;I++)for(let b=0;b<2*(A-I)-1;b++){const M=Math.floor(b/2);b%2===0?(f(C[I][M+1]),f(C[I+1][M]),f(C[I][M])):(f(C[I][M+1]),f(C[I+1][M+1]),f(C[I+1][M]))}}function c(y){const x=new E;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new E;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(v,1-T)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],T=o[y+4],A=Math.max(x,v,T),C=Math.min(x,v,T);A>.9&&C<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){const y=new E,x=new E,v=new E,T=new E,A=new ot,C=new ot,I=new ot;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),A.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),T.copy(y).add(x).add(v).divideScalar(3);const P=g(T);_(A,M+0,y,P),_(C,M+2,x,P),_(I,M+4,v,P)}}function _(y,x,v,T){T<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.vertices,t.indices,t.radius,t.details)}}class Qc extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qc(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ot:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,i=[],r=[],o=[],a=new E,l=new fe;for(let u=0;u<=t;u++){const m=u/t;i[u]=this.getTangentAt(m,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Zt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class th extends Wn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class h0 extends th{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function eh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Mo=new E,rl=new eh,ol=new eh,al=new eh;class u0 extends Wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Mo.subVectors(i[0],i[1]).add(i[0]),c=Mo);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Mo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),rl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,_,g),ol.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,_,g),al.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ol.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),al.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(rl.calc(l),ol.calc(l),al.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function tu(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function d0(s,t){const e=1-s;return e*e*t}function f0(s,t){return 2*(1-s)*s*t}function p0(s,t){return s*s*t}function Mr(s,t,e,n){return d0(s,t)+f0(s,e)+p0(s,n)}function m0(s,t){const e=1-s;return e*e*e*t}function g0(s,t){const e=1-s;return 3*e*e*s*t}function _0(s,t){return 3*(1-s)*s*s*t}function v0(s,t){return s*s*s*t}function wr(s,t,e,n,i){return m0(s,t)+g0(s,e)+_0(s,n)+v0(s,i)}class xf extends Wn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,i.x,r.x,o.x,a.x),wr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class x0 extends Wn{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,i.x,r.x,o.x,a.x),wr(t,i.y,r.y,o.y,a.y),wr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yf extends Wn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class y0 extends Wn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends Wn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,i.x,r.x,o.x),Mr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class M0 extends Wn{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,i.x,r.x,o.x),Mr(t,i.y,r.y,o.y),Mr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(tu(a,l.x,c.x,h.x,d.x),tu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var _c=Object.freeze({__proto__:null,ArcCurve:h0,CatmullRomCurve3:u0,CubicBezierCurve:xf,CubicBezierCurve3:x0,EllipseCurve:th,LineCurve:yf,LineCurve3:y0,QuadraticBezierCurve:Mf,QuadraticBezierCurve3:M0,SplineCurve:wf});class w0 extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new _c[i.type]().fromJSON(i))}return this}}class eu extends w0{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yf(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Mf(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new xf(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new th(t,e,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bf extends eu{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new eu().fromJSON(i))}return this}}function b0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Sf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=R0(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<i;f+=e){const u=s[f],m=s[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Fr(r,o,e,a,l,c,0),o}function Sf(s,t,e,n,i){let r;if(i===B0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=nu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=nu(o/n|0,s[o],s[o+1],r);return r&&Gs(r,r.next)&&(Br(r),r=r.next),r}function ji(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Le(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&D0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?E0(s,n,i,r):S0(s)){t.push(l.i,s.i,c.i),Br(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=T0(ji(s),t),Fr(s,t,e,n,i,r,2)):o===2&&A0(s,t,e,n,i,r):Fr(ji(s),t,e,n,i,r,1);break}}}function S0(s){const t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),f=Math.max(i,r,o),u=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&dr(i,a,r,l,o,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function E0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Le(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),_=Math.max(a,l,c),g=Math.max(h,d,f),p=vc(u,m,t,e,n),y=vc(_,g,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&dr(a,h,l,d,c,f,x.x,x.y)&&Le(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&dr(a,h,l,d,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&dr(a,h,l,d,c,f,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&dr(a,h,l,d,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function T0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Gs(n,i)&&Tf(n,e,e.next,i)&&kr(n,i)&&kr(i,n)&&(t.push(n.i,e.i,i.i),Br(e),Br(e.next),e=s=i),e=e.next}while(e!==s);return ji(e)}function A0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O0(o,a)){let l=Af(o,a);o=ji(o,o.next),l=ji(l,l.next),Fr(o,t,e,n,i,r,0),Fr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function R0(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Sf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(N0(c))}i.sort(C0);for(let r=0;r<i.length;r++)e=P0(i[r],e);return e}function C0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function P0(s,t){const e=L0(s,t);if(!e)return t;const n=Af(e,s);return ji(n,n.next),ji(e,e.next)}function L0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Gs(s,e))return e;do{if(Gs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ef(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);kr(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&I0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function I0(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function D0(s,t,e,n){let i=s;do i.z===0&&(i.z=vc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,U0(i)}function U0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function vc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function N0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ef(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function dr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ef(s,t,e,n,i,r,o,a)}function O0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!F0(s,t)&&(kr(s,t)&&kr(t,s)&&k0(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||Gs(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Gs(s,t){return s.x===t.x&&s.y===t.y}function Tf(s,t,e,n){const i=bo(Le(s,t,e)),r=bo(Le(s,t,n)),o=bo(Le(e,n,s)),a=bo(Le(e,n,t));return!!(i!==r&&o!==a||i===0&&wo(s,e,t)||r===0&&wo(s,n,t)||o===0&&wo(e,s,n)||a===0&&wo(e,t,n))}function wo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function bo(s){return s>0?1:s<0?-1:0}function F0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function kr(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function k0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Af(s,t){const e=xc(s.i,s.x,s.y),n=xc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nu(s,t,e,n){const i=xc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class z0{static triangulate(t,e,n=2){return b0(t,e,n)}}class As{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];iu(t),su(n,t);let o=t.length;e.forEach(iu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,su(n,e[l]);const a=z0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function iu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function su(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class nh extends Ae{constructor(t=new bf([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(i,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:H0;let x,v=!1,T,A,C,I;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),A=new E,C=new E,I=new E),f||(g=0,u=0,m=0,_=0);const b=a.extractPoints(c);let M=b.shape;const P=b.holes;if(!As.isClockWise(M)){M=M.reverse();for(let O=0,B=P.length;O<B;O++){const G=P[O];As.isClockWise(G)&&(P[O]=G.reverse())}}function H(O){const G=10000000000000001e-36;let N=O[0];for(let nt=1;nt<=O.length;nt++){const tt=nt%O.length,it=O[tt],Xt=it.x-N.x,Vt=it.y-N.y,R=Xt*Xt+Vt*Vt,w=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(N.x),Math.abs(N.y)),z=G*w*w;if(R<=z){O.splice(tt,1),nt--;continue}N=it}}H(M),P.forEach(H);const X=P.length,V=M;for(let O=0;O<X;O++){const B=P[O];M=M.concat(B)}function W(O,B,G){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(B,G)}const Q=M.length;function q(O,B,G){let N,nt,tt;const it=O.x-B.x,Xt=O.y-B.y,Vt=G.x-O.x,R=G.y-O.y,w=it*it+Xt*Xt,z=it*R-Xt*Vt;if(Math.abs(z)>Number.EPSILON){const Z=Math.sqrt(w),at=Math.sqrt(Vt*Vt+R*R),J=B.x-Xt/Z,Dt=B.y+it/Z,ft=G.x-R/at,Ct=G.y+Vt/at,Pt=((ft-J)*R-(Ct-Dt)*Vt)/(it*R-Xt*Vt);N=J+it*Pt-O.x,nt=Dt+Xt*Pt-O.y;const ct=N*N+nt*nt;if(ct<=2)return new ot(N,nt);tt=Math.sqrt(ct/2)}else{let Z=!1;it>Number.EPSILON?Vt>Number.EPSILON&&(Z=!0):it<-Number.EPSILON?Vt<-Number.EPSILON&&(Z=!0):Math.sign(Xt)===Math.sign(R)&&(Z=!0),Z?(N=-Xt,nt=it,tt=Math.sqrt(w)):(N=it,nt=Xt,tt=Math.sqrt(w/2))}return new ot(N/tt,nt/tt)}const lt=[];for(let O=0,B=V.length,G=B-1,N=O+1;O<B;O++,G++,N++)G===B&&(G=0),N===B&&(N=0),lt[O]=q(V[O],V[G],V[N]);const pt=[];let _t,Ht=lt.concat();for(let O=0,B=X;O<B;O++){const G=P[O];_t=[];for(let N=0,nt=G.length,tt=nt-1,it=N+1;N<nt;N++,tt++,it++)tt===nt&&(tt=0),it===nt&&(it=0),_t[N]=q(G[N],G[tt],G[it]);pt.push(_t),Ht=Ht.concat(_t)}let Qt;if(g===0)Qt=As.triangulateShape(V,P);else{const O=[],B=[];for(let G=0;G<g;G++){const N=G/g,nt=u*Math.cos(N*Math.PI/2),tt=m*Math.sin(N*Math.PI/2)+_;for(let it=0,Xt=V.length;it<Xt;it++){const Vt=W(V[it],lt[it],tt);Rt(Vt.x,Vt.y,-nt),N===0&&O.push(Vt)}for(let it=0,Xt=X;it<Xt;it++){const Vt=P[it];_t=pt[it];const R=[];for(let w=0,z=Vt.length;w<z;w++){const Z=W(Vt[w],_t[w],tt);Rt(Z.x,Z.y,-nt),N===0&&R.push(Z)}N===0&&B.push(R)}}Qt=As.triangulateShape(O,B)}const oe=Qt.length,ee=m+_;for(let O=0;O<Q;O++){const B=f?W(M[O],Ht[O],ee):M[O];v?(C.copy(T.normals[0]).multiplyScalar(B.x),A.copy(T.binormals[0]).multiplyScalar(B.y),I.copy(x[0]).add(C).add(A),Rt(I.x,I.y,I.z)):Rt(B.x,B.y,0)}for(let O=1;O<=h;O++)for(let B=0;B<Q;B++){const G=f?W(M[B],Ht[B],ee):M[B];v?(C.copy(T.normals[O]).multiplyScalar(G.x),A.copy(T.binormals[O]).multiplyScalar(G.y),I.copy(x[O]).add(C).add(A),Rt(I.x,I.y,I.z)):Rt(G.x,G.y,d/h*O)}for(let O=g-1;O>=0;O--){const B=O/g,G=u*Math.cos(B*Math.PI/2),N=m*Math.sin(B*Math.PI/2)+_;for(let nt=0,tt=V.length;nt<tt;nt++){const it=W(V[nt],lt[nt],N);Rt(it.x,it.y,d+G)}for(let nt=0,tt=P.length;nt<tt;nt++){const it=P[nt];_t=pt[nt];for(let Xt=0,Vt=it.length;Xt<Vt;Xt++){const R=W(it[Xt],_t[Xt],N);v?Rt(R.x,R.y+x[h-1].y,x[h-1].x+G):Rt(R.x,R.y,d+G)}}}et(),rt();function et(){const O=i.length/3;if(f){let B=0,G=Q*B;for(let N=0;N<oe;N++){const nt=Qt[N];Et(nt[2]+G,nt[1]+G,nt[0]+G)}B=h+g*2,G=Q*B;for(let N=0;N<oe;N++){const nt=Qt[N];Et(nt[0]+G,nt[1]+G,nt[2]+G)}}else{for(let B=0;B<oe;B++){const G=Qt[B];Et(G[2],G[1],G[0])}for(let B=0;B<oe;B++){const G=Qt[B];Et(G[0]+Q*h,G[1]+Q*h,G[2]+Q*h)}}n.addGroup(O,i.length/3-O,0)}function rt(){const O=i.length/3;let B=0;bt(V,B),B+=V.length;for(let G=0,N=P.length;G<N;G++){const nt=P[G];bt(nt,B),B+=nt.length}n.addGroup(O,i.length/3-O,1)}function bt(O,B){let G=O.length;for(;--G>=0;){const N=G;let nt=G-1;nt<0&&(nt=O.length-1);for(let tt=0,it=h+g*2;tt<it;tt++){const Xt=Q*tt,Vt=Q*(tt+1),R=B+N+Xt,w=B+nt+Xt,z=B+nt+Vt,Z=B+N+Vt;$t(R,w,z,Z)}}}function Rt(O,B,G){l.push(O),l.push(B),l.push(G)}function Et(O,B,G){pe(O),pe(B),pe(G);const N=i.length/3,nt=y.generateTopUV(n,i,N-3,N-2,N-1);L(nt[0]),L(nt[1]),L(nt[2])}function $t(O,B,G,N){pe(O),pe(B),pe(N),pe(B),pe(G),pe(N);const nt=i.length/3,tt=y.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);L(tt[0]),L(tt[1]),L(tt[3]),L(tt[1]),L(tt[2]),L(tt[3])}function pe(O){i.push(l[O*3+0]),i.push(l[O*3+1]),i.push(l[O*3+2])}function L(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return V0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _c[i.type]().fromJSON(i)),new nh(n,t.options)}}const H0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],m=t[i*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(f,1-m),new ot(_,1-p)]:[new ot(a,1-l),new ot(h,1-d),new ot(u,1-m),new ot(g,1-p)]}};function V0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Te extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Te(t.radius,t.detail)}}class ih extends Ae{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Zt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new E,f=new ot,u=new E,m=new E,_=new E;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let y=0;y<=e;y++){const x=n+y*h*i,v=Math.sin(x),T=Math.cos(x);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*v,d.y=t[A].y,d.z=t[A].x*T,o.push(d.x,d.y,d.z),f.x=y/e,f.y=A/(t.length-1),a.push(f.x,f.y);const C=l[3*A+0]*v,I=l[3*A+1],b=l[3*A+0]*T;c.push(C,I,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const v=x+y*t.length,T=v,A=v+t.length,C=v+t.length+1,I=v+1;r.push(T,A,I),r.push(C,I,A)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.points,t.segments,t.phiStart,t.phiLength)}}class Ta extends Wr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ta(t.radius,t.detail)}}class Fe extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const y=p*f-o;for(let x=0;x<c;x++){const v=x*d-r;m.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,v=y+c*(p+1),T=y+1+c*(p+1),A=y+1+c*p;u.push(x,v,A),u.push(v,T,A)}this.setIndex(u),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ue extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new E,f=new E,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;d.x=-t*Math.cos(i+A*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+A*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(A+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],v=h[p][y],T=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&u.push(x,v,A),(p!==n-1||l<Math.PI)&&u.push(v,T,A)}this.setIndex(u),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class En extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new E,d=new E,f=new E;for(let u=0;u<=n;u++)for(let m=0;m<=i;m++){const _=m/i*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=i;m++){const _=(i+1)*u+m-1,g=(i+1)*(u-1)+m-1,p=(i+1)*(u-1)+m,y=(i+1)*u+m;o.push(_,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ze extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G0 extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W0 extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sh extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X0 extends sh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ll=new fe,ru=new E,ou=new E;class Rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const au=new fe,rr=new E,cl=new E;class q0 extends Rf{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(rr),cl.copy(n.position),cl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(cl),n.updateMatrixWorld(),i.makeTranslation(-rr.x,-rr.y,-rr.z),au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au,n.coordinateSystem,n.reversedDepth)}}class sa extends sh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new q0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cf extends ff{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Y0 extends Rf{constructor(){super(new Cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $0 extends sh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Y0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class K0 extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class j0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const lu=new fe;class Z0{constructor(t,e,n=0,i=1/0){this.ray=new Gr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(t,e=!0,n=[]){return yc(t,this,n,e),n.sort(cu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)yc(t[i],this,n,e);return n.sort(cu),n}}function cu(s,t){return s.distance-t.distance}function yc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],t,e,!0)}}class ra{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class J0 extends Qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function hu(s,t,e,n){const i=Q0(n);switch(e){case ef:return s*t;case Xc:return s*t/i.components*i.byteLength;case qc:return s*t/i.components*i.byteLength;case sf:return s*t*2/i.components*i.byteLength;case Yc:return s*t*2/i.components*i.byteLength;case nf:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case $c:return s*t*4/i.components*i.byteLength;case Oo:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(s,16)*Math.max(t,8)/4;case Hl:case Gl:return Math.max(s,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case uc:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q0(s){switch(s){case Vn:case Zd:return{byteLength:1,components:1};case Pr:case Jd:case Vr:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case Yi:case Vc:case Bn:return{byteLength:4,components:1};case Qd:case tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);function Pf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function tg(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const _=d[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var eg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,Eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,Og=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kg=`#ifdef USE_FOG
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
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Qg=`struct PhysicalMaterial {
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
}`,t_=`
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,__=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tv=`varying vec2 vUv;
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
}`,iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ov=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,_v=`#define LAMBERT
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
}`,xv=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,Lv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Jt={alphahash_fragment:eg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:ag,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:vg,clipping_planes_vertex:xg,color_fragment:yg,color_pars_fragment:Mg,color_pars_vertex:wg,color_vertex:bg,common:Sg,cube_uv_reflection_fragment:Eg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Lg,colorspace_pars_fragment:Ig,envmap_fragment:Dg,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Ng,envmap_pars_vertex:Og,envmap_physical_pars_fragment:Yg,envmap_vertex:Fg,fog_vertex:kg,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:$g,lights_toon_pars_fragment:Kg,lights_phong_fragment:jg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:t_,lights_fragment_maps:e_,lights_fragment_end:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:o_,map_fragment:a_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:h_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:d_,morphinstance_vertex:f_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:__,normal_fragment_begin:v_,normal_fragment_maps:x_,normal_pars_fragment:y_,normal_pars_vertex:M_,normal_vertex:w_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:P_,project_vertex:L_,dithering_fragment:I_,dithering_pars_fragment:D_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:O_,shadowmap_pars_vertex:F_,shadowmap_vertex:k_,shadowmask_pars_fragment:B_,skinbase_vertex:z_,skinning_pars_vertex:H_,skinning_vertex:V_,skinnormal_vertex:G_,specularmap_fragment:W_,specularmap_pars_fragment:X_,tonemapping_fragment:q_,tonemapping_pars_fragment:Y_,transmission_fragment:$_,transmission_pars_fragment:K_,uv_pars_fragment:j_,uv_pars_vertex:Z_,uv_vertex:J_,worldpos_vertex:Q_,background_vert:tv,background_frag:ev,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:ov,depth_frag:av,distanceRGBA_vert:lv,distanceRGBA_frag:cv,equirect_vert:hv,equirect_frag:uv,linedashed_vert:dv,linedashed_frag:fv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:_v,meshmatcap_vert:vv,meshmatcap_frag:xv,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:wv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:Ev,meshtoon_vert:Tv,meshtoon_frag:Av,points_vert:Rv,points_frag:Cv,shadow_vert:Pv,shadow_frag:Lv,sprite_vert:Iv,sprite_frag:Dv},gt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},On={basic:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:sn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:sn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:sn([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:sn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:sn([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:sn([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:sn([gt.common,gt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:sn([gt.lights,gt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:sn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const So={r:0,b:0,g:0},Ii=new Gn,Uv=new fe;function Nv(s,t,e,n,i,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const T=m(x);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===Sa)?(h===void 0&&(h=new te(new It(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Hs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ii.copy(v.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Ii)),h.material.toneMapped=ce.getTransfer(T.colorSpace)!==xe,(d!==T||f!==T.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new te(new Fe(2,2),new li({name:"BackgroundMaterial",uniforms:Hs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(T.colorSpace)!==xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(So,df(s)),n.buffers.color.setClear(So.r,So.g,So.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g,dispose:y}}function Ov(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,P,D,H,X){let V=!1;const W=d(H,D,P);r!==W&&(r=W,c(r.object)),V=u(M,H,D,X),V&&m(M,H,D,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(M,P,D,H),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,P,D){const H=D.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let V=X[P.id];V===void 0&&(V={},X[P.id]=V);let W=V[H];return W===void 0&&(W=f(l()),V[H]=W),W}function f(M){const P=[],D=[],H=[];for(let X=0;X<e;X++)P[X]=0,D[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:H,object:M,attributes:{},index:null}}function u(M,P,D,H){const X=r.attributes,V=P.attributes;let W=0;const Q=D.getAttributes();for(const q in Q)if(Q[q].location>=0){const pt=X[q];let _t=V[q];if(_t===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function m(M,P,D,H){const X={},V=P.attributes;let W=0;const Q=D.getAttributes();for(const q in Q)if(Q[q].location>=0){let pt=V[q];pt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),X[q]=_t,W++}r.attributes=X,r.attributesNum=W,r.index=H}function _(){const M=r.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){const D=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;D[M]=1,H[M]===0&&(s.enableVertexAttribArray(M),H[M]=1),X[M]!==P&&(s.vertexAttribDivisor(M,P),X[M]=P)}function y(){const M=r.newAttributes,P=r.enabledAttributes;for(let D=0,H=P.length;D<H;D++)P[D]!==M[D]&&(s.disableVertexAttribArray(D),P[D]=0)}function x(M,P,D,H,X,V,W){W===!0?s.vertexAttribIPointer(M,P,D,X,V):s.vertexAttribPointer(M,P,D,H,X,V)}function v(M,P,D,H){_();const X=H.attributes,V=D.getAttributes(),W=P.defaultAttributeValues;for(const Q in V){const q=V[Q];if(q.location>=0){let lt=X[Q];if(lt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const pt=lt.normalized,_t=lt.itemSize,Ht=t.get(lt);if(Ht===void 0)continue;const Qt=Ht.buffer,oe=Ht.type,ee=Ht.bytesPerElement,et=oe===s.INT||oe===s.UNSIGNED_INT||lt.gpuType===Vc;if(lt.isInterleavedBufferAttribute){const rt=lt.data,bt=rt.stride,Rt=lt.offset;if(rt.isInstancedInterleavedBuffer){for(let Et=0;Et<q.locationSize;Et++)p(q.location+Et,rt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Et=0;Et<q.locationSize;Et++)g(q.location+Et);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let Et=0;Et<q.locationSize;Et++)x(q.location+Et,_t/q.locationSize,oe,pt,bt*ee,(Rt+_t/q.locationSize*Et)*ee,et)}else{if(lt.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)p(q.location+rt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let rt=0;rt<q.locationSize;rt++)g(q.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let rt=0;rt<q.locationSize;rt++)x(q.location+rt,_t/q.locationSize,oe,pt,_t*ee,_t/q.locationSize*rt*ee,et)}}else if(W!==void 0){const pt=W[Q];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(q.location,pt);break;case 3:s.vertexAttrib3fv(q.location,pt);break;case 4:s.vertexAttrib4fv(q.location,pt);break;default:s.vertexAttrib1fv(q.location,pt)}}}}y()}function T(){I();for(const M in n){const P=n[M];for(const D in P){const H=P[D];for(const X in H)h(H[X].object),delete H[X];delete P[D]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const D in P){const H=P[D];for(const X in H)h(H[X].object),delete H[X];delete P[D]}delete n[M.id]}function C(M){for(const P in n){const D=n[P];if(D[M.id]===void 0)continue;const H=D[M.id];for(const X in H)h(H[X].object),delete H[X];delete D[M.id]}}function I(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Fv(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==In&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Vn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Bn&&!I)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function Bv(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new gi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;l.value=v,v=h(m,f,x,u);for(let T=0;T!==x;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=u+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=u;x!==_;++x,v+=4)o.copy(d[x]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function zv(s){let t=new WeakMap;function e(o,a){return a===kl?o.mapping=ks:a===Bl&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===kl||a===Bl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new t0(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Rs=4,uu=[.125,.215,.35,.446,.526,.582],Vi=20,hl=new Cf,du=new zt;let ul=null,dl=0,fl=0,pl=!1;const zi=(1+Math.sqrt(5))/2,ws=1/zi,fu=[new E(-zi,ws,0),new E(zi,ws,0),new E(-ws,0,zi),new E(ws,0,zi),new E(0,zi,-ws),new E(0,zi,ws),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Hv=new E;class pu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Hv}=r;ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Vr,format:In,colorSpace:zs,depthBuffer:!1},i=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vv(r)),this._blurMaterial=Gv(r,t,e)}return i}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,n,i,r){const l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(du),d.toneMapping=Mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const _=new ai({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new te(new It,_);let p=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(du),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const T=this._cubeSize;Eo(i,v*T,x>2?T:0,T,T),d.setRenderTarget(i),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ks||t.mapping===Bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Eo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,hl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fu[(i-r-1)%fu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new te(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Vi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Vi;g>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const p=[];let y=0;for(let C=0;C<Vi;++C){const I=C/_,b=Math.exp(-I*I/2);p.push(b),C===0?y+=b:C<g&&(y+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const v=this._sizeLods[i],T=3*v*(i>x-Rs?i-x+Rs:0),A=4*(this._cubeSize-v);Eo(e,T,A,3*v,2*v),l.setRenderTarget(e),l.render(d,hl)}}function Vv(s){const t=[],e=[],n=[];let i=s;const r=s-Rs+1+uu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Rs?l=uu[o-s+Rs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*u),x=new Float32Array(g*m*u),v=new Float32Array(p*m*u);for(let A=0;A<u;A++){const C=A%3*2/3-1,I=A>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];y.set(b,_*m*A),x.set(f,g*m*A);const M=[A,A,A,A,A,A];v.set(M,p*m*A)}const T=new Ae;T.setAttribute("position",new We(y,_)),T.setAttribute("uv",new We(x,g)),T.setAttribute("faceIndex",new We(v,p)),t.push(T),i>Rs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(s,t,e){const n=new $i(s,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Gv(s,t,e){const n=new Float32Array(Vi),i=new E(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function gu(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function _u(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function Wv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===kl||l===Bl,h=l===ks||l===Bs;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new pu(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new pu(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qv(s,t,e,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],s.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,m=d.attributes.position;let _=0;if(u!==null){const y=u.array;_=u.version;for(let x=0,v=y.length;x<v;x+=3){const T=y[x+0],A=y[x+1],C=y[x+2];f.push(T,A,A,C,C,T)}}else if(m!==void 0){const y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const T=x+0,A=x+1,C=x+2;f.push(T,A,A,C,C,T)}}else return;const g=new(af(f)?uf:hf)(f,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Yv(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,m){m!==0&&(s.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function d(f,u,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $v(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Kv(s,t,e){const n=new WeakMap,i=new de;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var u=M;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let T=a.attributes.position.count*v,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*d),I=new lf(C,T,A,d);I.type=Bn,I.needsUpdate=!0;const b=v*4;for(let P=0;P<d;P++){const D=p[P],H=y[P],X=x[P],V=T*A*4*P;for(let W=0;W<D.count;W++){const Q=W*b;m===!0&&(i.fromBufferAttribute(D,W),C[V+Q+0]=i.x,C[V+Q+1]=i.y,C[V+Q+2]=i.z,C[V+Q+3]=0),_===!0&&(i.fromBufferAttribute(H,W),C[V+Q+4]=i.x,C[V+Q+5]=i.y,C[V+Q+6]=i.z,C[V+Q+7]=0),g===!0&&(i.fromBufferAttribute(X,W),C[V+Q+8]=i.x,C[V+Q+9]=i.y,C[V+Q+10]=i.z,C[V+Q+11]=X.itemSize===4?i.w:1)}}f={count:d,texture:I,size:new ot(T,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function jv(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Lf=new tn,vu=new _f(1,1),If=new lf,Df=new Fm,Uf=new pf,xu=[],yu=[],Mu=new Float32Array(16),wu=new Float32Array(9),bu=new Float32Array(4);function Ys(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=xu[i];if(r===void 0&&(r=new Float32Array(i),xu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Aa(s,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Zv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function Qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function ex(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;bu.set(n),s.uniformMatrix2fv(this.addr,!1,bu),qe(e,n)}}function nx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;wu.set(n),s.uniformMatrix3fv(this.addr,!1,wu),qe(e,n)}}function ix(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Mu.set(n),s.uniformMatrix4fv(this.addr,!1,Mu),qe(e,n)}}function sx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function ox(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function lx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function hx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function ux(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function dx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(vu.compareFunction=of,r=vu):r=Lf,e.setTexture2D(t||r,i)}function fx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Df,i)}function px(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Uf,i)}function mx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||If,i)}function gx(s){switch(s){case 5126:return Zv;case 35664:return Jv;case 35665:return Qv;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function _x(s,t){s.uniform1fv(this.addr,t)}function vx(s,t){const e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function xx(s,t){const e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function yx(s,t){const e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function Mx(s,t){const e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wx(s,t){const e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bx(s,t){const e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sx(s,t){s.uniform1iv(this.addr,t)}function Ex(s,t){s.uniform2iv(this.addr,t)}function Tx(s,t){s.uniform3iv(this.addr,t)}function Ax(s,t){s.uniform4iv(this.addr,t)}function Rx(s,t){s.uniform1uiv(this.addr,t)}function Cx(s,t){s.uniform2uiv(this.addr,t)}function Px(s,t){s.uniform3uiv(this.addr,t)}function Lx(s,t){s.uniform4uiv(this.addr,t)}function Ix(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Lf,r[o])}function Dx(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Df,r[o])}function Ux(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Uf,r[o])}function Nx(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||If,r[o])}function Ox(s){switch(s){case 5126:return _x;case 35664:return vx;case 35665:return xx;case 35666:return yx;case 35674:return Mx;case 35675:return wx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Nx}}class Fx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}}class kx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ox(e.type)}}class Bx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ml=/(\w+)(\])?(\[|\.)?/g;function Su(s,t){s.seq.push(t),s.map[t.id]=t}function zx(s,t,e){const n=s.name,i=n.length;for(ml.lastIndex=0;;){const r=ml.exec(n),o=ml.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Su(e,c===void 0?new Fx(a,s,t):new kx(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Bx(a),Su(e,d)),e=d}}}class Ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);zx(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Eu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Hx=37297;let Vx=0;function Gx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Tu=new jt;function Wx(s){ce._getMatrix(Tu,ce.workingColorSpace,s);const t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Zo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Au(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gx(s.getShaderSource(t),a)}else return r}function Xx(s,t){const e=Wx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qx(s,t){let e;switch(t){case Zp:e="Linear";break;case Jp:e="Reinhard";break;case Qp:e="Cineon";break;case Kd:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const To=new E;function Yx(){ce.getLuminanceCoefficients(To);const s=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Kx(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jx(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fr(s){return s!==""}function Ru(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(s){return s.replace(Zx,Qx)}const Jx=new Map;function Qx(s,t){let e=Jt[t];if(e===void 0){const n=Jx.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}const ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(s){return s.replace(ty,ey)}function ey(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ny(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case Bs:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sy(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function ry(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $d:t="ENVMAP_BLENDING_MULTIPLY";break;case Kp:t="ENVMAP_BLENDING_MIX";break;case jp:t="ENVMAP_BLENDING_ADD";break}return t}function oy(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ay(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ny(e),c=iy(e),h=sy(e),d=ry(e),f=oy(e),u=$x(e),m=Kx(r),_=i.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(g=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=Mc(o),o=Ru(o,e),o=Cu(o,e),a=Mc(a),a=Ru(a,e),a=Cu(a,e),o=Pu(o),a=Pu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+o,v=y+p+a,T=Eu(i,i.VERTEX_SHADER,x),A=Eu(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",H=i.getShaderInfoLog(T)||"",X=i.getShaderInfoLog(A)||"",V=D.trim(),W=H.trim(),Q=X.trim();let q=!0,lt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,A);else{const pt=Au(i,T,"vertex"),_t=Au(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+pt+`
`+_t)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||Q==="")&&(lt=!1);lt&&(P.diagnostics={runnable:q,programLog:V,vertexShader:{log:W,prefix:g},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(T),i.deleteShader(A),I=new Ho(i,_),b=jx(i,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Hx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let ly=0;class cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hy(t),e.set(t,n)),n}}class hy{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}}function uy(s,t,e,n,i,r,o){const a=new Zc,l=new cy,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,D,H){const X=D.fog,V=H.geometry,W=b.isMeshStandardMaterial?D.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),q=Q&&Q.mapping===Sa?Q.image.height:null,lt=m[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=pt!==void 0?pt.length:0;let Ht=0;V.morphAttributes.position!==void 0&&(Ht=1),V.morphAttributes.normal!==void 0&&(Ht=2),V.morphAttributes.color!==void 0&&(Ht=3);let Qt,oe,ee,et;if(lt){const he=On[lt];Qt=he.vertexShader,oe=he.fragmentShader}else Qt=b.vertexShader,oe=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),et=l.getFragmentShaderID(b);const rt=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Rt=H.isInstancedMesh===!0,Et=H.isBatchedMesh===!0,$t=!!b.map,pe=!!b.matcap,L=!!Q,O=!!b.aoMap,B=!!b.lightMap,G=!!b.bumpMap,N=!!b.normalMap,nt=!!b.displacementMap,tt=!!b.emissiveMap,it=!!b.metalnessMap,Xt=!!b.roughnessMap,Vt=b.anisotropy>0,R=b.clearcoat>0,w=b.dispersion>0,z=b.iridescence>0,Z=b.sheen>0,at=b.transmission>0,J=Vt&&!!b.anisotropyMap,Dt=R&&!!b.clearcoatMap,ft=R&&!!b.clearcoatNormalMap,Ct=R&&!!b.clearcoatRoughnessMap,Pt=z&&!!b.iridescenceMap,ct=z&&!!b.iridescenceThicknessMap,wt=Z&&!!b.sheenColorMap,Wt=Z&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,vt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,U=at&&!!b.transmissionMap,dt=at&&!!b.thicknessMap,mt=!!b.gradientMap,Tt=!!b.alphaMap,ht=b.alphaTest>0,st=!!b.alphaHash,Lt=!!b.extensions;let Yt=Mi;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Yt=s.toneMapping);const Se={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:Qt,fragmentShader:oe,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Et,batchingColor:Et&&H._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&H.instanceColor!==null,instancingMorph:Rt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:zs,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:pe,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:q,aoMap:O,lightMap:B,bumpMap:G,normalMap:N,displacementMap:f&&nt,emissiveMap:tt,normalMapObjectSpace:N&&b.normalMapType===om,normalMapTangentSpace:N&&b.normalMapType===rf,metalnessMap:it,roughnessMap:Xt,anisotropy:Vt,anisotropyMap:J,clearcoat:R,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Ct,dispersion:w,iridescence:z,iridescenceMap:Pt,iridescenceThicknessMap:ct,sheen:Z,sheenColorMap:wt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:Kt,transmission:at,transmissionMap:U,thicknessMap:dt,gradientMap:mt,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ht,alphaHash:st,combine:b.combine,mapUv:$t&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:B&&_(b.lightMap.channel),bumpMapUv:G&&_(b.bumpMap.channel),normalMapUv:N&&_(b.normalMap.channel),displacementMapUv:nt&&_(b.displacementMap.channel),emissiveMapUv:tt&&_(b.emissiveMap.channel),metalnessMapUv:it&&_(b.metalnessMap.channel),roughnessMapUv:Xt&&_(b.roughnessMap.channel),anisotropyMapUv:J&&_(b.anisotropyMap.channel),clearcoatMapUv:Dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ut&&_(b.specularMap.channel),specularColorMapUv:vt&&_(b.specularColorMap.channel),specularIntensityMapUv:Kt&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:dt&&_(b.thicknessMap.channel),alphaMapUv:Tt&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(N||Vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&($t||Tt),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Yt,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:tt&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=m[b.type];let P;if(M){const D=On[M];P=jm.clone(D.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let D=0,H=h.length;D<H;D++){const X=h[D];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new ay(s,M,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:I}}function dy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Iu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Du(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,u,m,_,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,f,u,m,_,g){const p=o(d,f,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function l(d,f,u,m,_,g){const p=o(d,f,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||fy),n.length>1&&n.sort(f||Iu),i.length>1&&i.sort(f||Iu)}function h(){for(let d=t,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function py(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Du,s.set(n,[o])):i>=r.length?(o=new Du,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function my(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new zt};break;case"SpotLight":e={position:new E,direction:new E,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function gy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let _y=0;function vy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xy(s){const t=new my,e=gy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,r=new fe,o=new fe;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,T=0,A=0,C=0;c.sort(vy);for(let b=0,M=c.length;b<M;b++){const P=c[b],D=P.color,H=P.intensity,X=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*H,d+=D.g*H,f+=D.b*H;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],H);C++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,q=e.get(P);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=V,n.directionalShadowMatrix[u]=P.shadow.matrix,y++}n.directional[u]=W,u++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(D).multiplyScalar(H),W.distance=X,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[_]=W;const Q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=V,v++}_++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(D).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=W,g++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const Q=P.shadow,q=e.get(P);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=W,m++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(H),W.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==u||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,I.directionalLength=u,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=T,I.numLightProbes=C,n.version=_y++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(x.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Uu(s){const t=new xy(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yy(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Uu(s),t.set(i,[a])):r>=o.length?(a=new Uu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function by(s,t,e){let n=new Jc;const i=new ot,r=new ot,o=new de,a=new G0({depthPacking:rm}),l=new W0,c={},h=e.maxTextureSize,d={[bi]:rn,[rn]:bi,[bn]:bn},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:My,fragmentShader:wy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new te(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let p=this.type;this.render=function(A,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(yi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const H=p!==ti&&this.type===ti,X=p===ti&&this.type!==ti;for(let V=0,W=A.length;V<W;V++){const Q=A[V],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const lt=q.getFrameExtents();if(i.multiply(lt),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,q.mapSize.y=r.y)),q.map===null||H===!0||X===!0){const _t=this.type!==ti?{minFilter:_n,magFilter:_n}:{};q.map!==null&&q.map.dispose(),q.map=new $i(i.x,i.y,_t),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const pt=q.getViewportCount();for(let _t=0;_t<pt;_t++){const Ht=q.getViewport(_t);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),D.viewport(o),q.updateMatrices(Q,_t),n=q.getFrustum(),v(C,I,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===ti&&y(q,I),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,P)};function y(A,C){const I=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $i(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,I,f,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,I,u,_,null)}function x(A,C,I,b){let M=null;const P=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const D=M.uuid,H=C.uuid;let X=c[D];X===void 0&&(X={},c[D]=X);let V=X[H];V===void 0&&(V=M.clone(),X[H]=V,C.addEventListener("dispose",T)),M=V}if(M.visible=C.visible,M.wireframe=C.wireframe,b===ti?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=s.properties.get(M);D.light=I}return M}function v(A,C,I,b,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===ti)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const H=t.update(A),X=A.material;if(Array.isArray(X)){const V=H.groups;for(let W=0,Q=V.length;W<Q;W++){const q=V[W],lt=X[q.materialIndex];if(lt&&lt.visible){const pt=x(A,lt,b,M);A.onBeforeShadow(s,A,C,I,H,pt,q),s.renderBufferDirect(I,null,H,pt,A,q),A.onAfterShadow(s,A,C,I,H,pt,q)}}}else if(X.visible){const V=x(A,X,b,M);A.onBeforeShadow(s,A,C,I,H,V,null),s.renderBufferDirect(I,null,H,V,A,null),A.onAfterShadow(s,A,C,I,H,V,null)}}const D=A.children;for(let H=0,X=D.length;H<X;H++)v(D[H],C,I,b,M)}function T(A){A.target.removeEventListener("dispose",T);for(const I in c){const b=c[I],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Sy={[Ll]:Il,[Dl]:Ol,[Ul]:Fl,[Fs]:Nl,[Il]:Ll,[Ol]:Dl,[Fl]:Ul,[Nl]:Fs};function Ey(s,t){function e(){let U=!1;const dt=new de;let mt=null;const Tt=new de(0,0,0,0);return{setMask:function(ht){mt!==ht&&!U&&(s.colorMask(ht,ht,ht,ht),mt=ht)},setLocked:function(ht){U=ht},setClear:function(ht,st,Lt,Yt,Se){Se===!0&&(ht*=Yt,st*=Yt,Lt*=Yt),dt.set(ht,st,Lt,Yt),Tt.equals(dt)===!1&&(s.clearColor(ht,st,Lt,Yt),Tt.copy(dt))},reset:function(){U=!1,mt=null,Tt.set(-1,0,0,0)}}}function n(){let U=!1,dt=!1,mt=null,Tt=null,ht=null;return{setReversed:function(st){if(dt!==st){const Lt=t.get("EXT_clip_control");st?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),dt=st;const Yt=ht;ht=null,this.setClear(Yt)}},getReversed:function(){return dt},setTest:function(st){st?rt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(st){mt!==st&&!U&&(s.depthMask(st),mt=st)},setFunc:function(st){if(dt&&(st=Sy[st]),Tt!==st){switch(st){case Ll:s.depthFunc(s.NEVER);break;case Il:s.depthFunc(s.ALWAYS);break;case Dl:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case Ul:s.depthFunc(s.EQUAL);break;case Nl:s.depthFunc(s.GEQUAL);break;case Ol:s.depthFunc(s.GREATER);break;case Fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=st}},setLocked:function(st){U=st},setClear:function(st){ht!==st&&(dt&&(st=1-st),s.clearDepth(st),ht=st)},reset:function(){U=!1,mt=null,Tt=null,ht=null,dt=!1}}}function i(){let U=!1,dt=null,mt=null,Tt=null,ht=null,st=null,Lt=null,Yt=null,Se=null;return{setTest:function(he){U||(he?rt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(he){dt!==he&&!U&&(s.stencilMask(he),dt=he)},setFunc:function(he,Xn,Dn){(mt!==he||Tt!==Xn||ht!==Dn)&&(s.stencilFunc(he,Xn,Dn),mt=he,Tt=Xn,ht=Dn)},setOp:function(he,Xn,Dn){(st!==he||Lt!==Xn||Yt!==Dn)&&(s.stencilOp(he,Xn,Dn),st=he,Lt=Xn,Yt=Dn)},setLocked:function(he){U=he},setClear:function(he){Se!==he&&(s.clearStencil(he),Se=he)},reset:function(){U=!1,dt=null,mt=null,Tt=null,ht=null,st=null,Lt=null,Yt=null,Se=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,T=null,A=null,C=new zt(0,0,0),I=0,b=!1,M=null,P=null,D=null,H=null,X=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Q=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Q>=2);let lt=null,pt={};const _t=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),Qt=new de().fromArray(_t),oe=new de().fromArray(Ht);function ee(U,dt,mt,Tt){const ht=new Uint8Array(4),st=s.createTexture();s.bindTexture(U,st),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<mt;Lt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(dt+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return st}const et={};et[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Fs),G(!1),N(wh),rt(s.CULL_FACE),O(yi);function rt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Rt(U,dt){return d[U]!==dt?(s.bindFramebuffer(U,dt),d[U]=dt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Et(U,dt){let mt=u,Tt=!1;if(U){mt=f.get(dt),mt===void 0&&(mt=[],f.set(dt,mt));const ht=U.textures;if(mt.length!==ht.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let st=0,Lt=ht.length;st<Lt;st++)mt[st]=s.COLOR_ATTACHMENT0+st;mt.length=ht.length,Tt=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(mt)}function $t(U){return m!==U?(s.useProgram(U),m=U,!0):!1}const pe={[Hi]:s.FUNC_ADD,[Ip]:s.FUNC_SUBTRACT,[Dp]:s.FUNC_REVERSE_SUBTRACT};pe[Up]=s.MIN,pe[Np]=s.MAX;const L={[Op]:s.ZERO,[Fp]:s.ONE,[kp]:s.SRC_COLOR,[Cl]:s.SRC_ALPHA,[Wp]:s.SRC_ALPHA_SATURATE,[Vp]:s.DST_COLOR,[zp]:s.DST_ALPHA,[Bp]:s.ONE_MINUS_SRC_COLOR,[Pl]:s.ONE_MINUS_SRC_ALPHA,[Gp]:s.ONE_MINUS_DST_COLOR,[Hp]:s.ONE_MINUS_DST_ALPHA,[Xp]:s.CONSTANT_COLOR,[qp]:s.ONE_MINUS_CONSTANT_COLOR,[Yp]:s.CONSTANT_ALPHA,[$p]:s.ONE_MINUS_CONSTANT_ALPHA};function O(U,dt,mt,Tt,ht,st,Lt,Yt,Se,he){if(U===yi){_===!0&&(bt(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),U!==Lp){if(U!==g||he!==b){if((p!==Hi||v!==Hi)&&(s.blendEquation(s.FUNC_ADD),p=Hi,v=Hi),he)switch(U){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Os:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,T=null,A=null,C.set(0,0,0),I=0,g=U,b=he}return}ht=ht||dt,st=st||mt,Lt=Lt||Tt,(dt!==p||ht!==v)&&(s.blendEquationSeparate(pe[dt],pe[ht]),p=dt,v=ht),(mt!==y||Tt!==x||st!==T||Lt!==A)&&(s.blendFuncSeparate(L[mt],L[Tt],L[st],L[Lt]),y=mt,x=Tt,T=st,A=Lt),(Yt.equals(C)===!1||Se!==I)&&(s.blendColor(Yt.r,Yt.g,Yt.b,Se),C.copy(Yt),I=Se),g=U,b=!1}function B(U,dt){U.side===bn?bt(s.CULL_FACE):rt(s.CULL_FACE);let mt=U.side===rn;dt&&(mt=!mt),G(mt),U.blending===Ps&&U.transparent===!1?O(yi):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Tt=U.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function G(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function N(U){U!==Cp?(rt(s.CULL_FACE),U!==P&&(U===wh?s.cullFace(s.BACK):U===Pp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),P=U}function nt(U){U!==D&&(W&&s.lineWidth(U),D=U)}function tt(U,dt,mt){U?(rt(s.POLYGON_OFFSET_FILL),(H!==dt||X!==mt)&&(s.polygonOffset(dt,mt),H=dt,X=mt)):bt(s.POLYGON_OFFSET_FILL)}function it(U){U?rt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function Xt(U){U===void 0&&(U=s.TEXTURE0+V-1),lt!==U&&(s.activeTexture(U),lt=U)}function Vt(U,dt,mt){mt===void 0&&(lt===null?mt=s.TEXTURE0+V-1:mt=lt);let Tt=pt[mt];Tt===void 0&&(Tt={type:void 0,texture:void 0},pt[mt]=Tt),(Tt.type!==U||Tt.texture!==dt)&&(lt!==mt&&(s.activeTexture(mt),lt=mt),s.bindTexture(U,dt||et[U]),Tt.type=U,Tt.texture=dt)}function R(){const U=pt[lt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(U){Qt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Qt.copy(U))}function Wt(U){oe.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function Ut(U,dt){let mt=c.get(dt);mt===void 0&&(mt=new WeakMap,c.set(dt,mt));let Tt=mt.get(U);Tt===void 0&&(Tt=s.getUniformBlockIndex(dt,U.name),mt.set(U,Tt))}function vt(U,dt){const Tt=c.get(dt).get(U);l.get(dt)!==Tt&&(s.uniformBlockBinding(dt,Tt,U.__bindingPointIndex),l.set(dt,Tt))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},lt=null,pt={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,T=null,A=null,C=new zt(0,0,0),I=0,b=!1,M=null,P=null,D=null,H=null,X=null,Qt.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:Rt,drawBuffers:Et,useProgram:$t,setBlending:O,setMaterial:B,setFlipSided:G,setCullFace:N,setLineWidth:nt,setPolygonOffset:tt,setScissorTest:it,activeTexture:Xt,bindTexture:Vt,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:z,texImage2D:Pt,texImage3D:ct,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Ct,texSubImage2D:Z,texSubImage3D:at,compressedTexSubImage2D:J,compressedTexSubImage3D:Dt,scissor:wt,viewport:Wt,reset:Kt}}function Ty(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return u?new OffscreenCanvas(R,w):Qo("canvas")}function _(R,w,z){let Z=1;const at=Vt(R);if((at.width>z||at.height>z)&&(Z=z/Math.max(at.width,at.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(Z*at.width),Dt=Math.floor(Z*at.height);d===void 0&&(d=m(J,Dt));const ft=w?m(J,Dt):d;return ft.width=J,ft.height=Dt,ft.getContext("2d").drawImage(R,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+J+"x"+Dt+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,w,z,Z,at=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=w;if(w===s.RED&&(z===s.FLOAT&&(J=s.R32F),z===s.HALF_FLOAT&&(J=s.R16F),z===s.UNSIGNED_BYTE&&(J=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.R8UI),z===s.UNSIGNED_SHORT&&(J=s.R16UI),z===s.UNSIGNED_INT&&(J=s.R32UI),z===s.BYTE&&(J=s.R8I),z===s.SHORT&&(J=s.R16I),z===s.INT&&(J=s.R32I)),w===s.RG&&(z===s.FLOAT&&(J=s.RG32F),z===s.HALF_FLOAT&&(J=s.RG16F),z===s.UNSIGNED_BYTE&&(J=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RG8UI),z===s.UNSIGNED_SHORT&&(J=s.RG16UI),z===s.UNSIGNED_INT&&(J=s.RG32UI),z===s.BYTE&&(J=s.RG8I),z===s.SHORT&&(J=s.RG16I),z===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGB8UI),z===s.UNSIGNED_SHORT&&(J=s.RGB16UI),z===s.UNSIGNED_INT&&(J=s.RGB32UI),z===s.BYTE&&(J=s.RGB8I),z===s.SHORT&&(J=s.RGB16I),z===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),z===s.UNSIGNED_INT&&(J=s.RGBA32UI),z===s.BYTE&&(J=s.RGBA8I),z===s.SHORT&&(J=s.RGBA16I),z===s.INT&&(J=s.RGBA32I)),w===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),w===s.RGBA){const Dt=at?Zo:ce.getTransfer(Z);z===s.FLOAT&&(J=s.RGBA32F),z===s.HALF_FLOAT&&(J=s.RGBA16F),z===s.UNSIGNED_BYTE&&(J=Dt===xe?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(R,w){let z;return R?w===null||w===Yi||w===Lr?z=s.DEPTH24_STENCIL8:w===Bn?z=s.DEPTH32F_STENCIL8:w===Pr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Lr?z=s.DEPTH_COMPONENT24:w===Bn?z=s.DEPTH_COMPONENT32F:w===Pr&&(z=s.DEPTH_COMPONENT16),z}function T(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){const w=R.target;w.removeEventListener("dispose",A),I(w),w.isVideoTexture&&h.delete(w)}function C(R){const w=R.target;w.removeEventListener("dispose",C),M(w)}function I(R){const w=n.get(R);if(w.__webglInit===void 0)return;const z=R.source,Z=f.get(z);if(Z){const at=Z[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(R),Object.keys(Z).length===0&&f.delete(z)}n.remove(R)}function b(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const z=R.source,Z=f.get(z);delete Z[w.__cacheKey],o.memory.textures--}function M(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let at=0;at<w.__webglFramebuffer[Z].length;at++)s.deleteFramebuffer(w.__webglFramebuffer[Z][at]);else s.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)s.deleteFramebuffer(w.__webglFramebuffer[Z]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=R.textures;for(let Z=0,at=z.length;Z<at;Z++){const J=n.get(z[Z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(R)}let P=0;function D(){P=0}function H(){const R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function X(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function V(R,w){const z=n.get(R);if(R.isVideoTexture&&it(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function W(R,w){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){et(z,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function Q(R,w){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){et(z,R,w);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function q(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){rt(z,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}const lt={[jo]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[zl]:s.MIRRORED_REPEAT},pt={[_n]:s.NEAREST,[im]:s.NEAREST_MIPMAP_NEAREST,[$r]:s.NEAREST_MIPMAP_LINEAR,[kn]:s.LINEAR,[Ua]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},_t={[am]:s.NEVER,[fm]:s.ALWAYS,[lm]:s.LESS,[of]:s.LEQUAL,[cm]:s.EQUAL,[dm]:s.GEQUAL,[hm]:s.GREATER,[um]:s.NOTEQUAL};function Ht(R,w){if(w.type===Bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===Ua||w.magFilter===$r||w.magFilter===Wi||w.minFilter===kn||w.minFilter===Ua||w.minFilter===$r||w.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,lt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,lt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,lt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,pt[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==$r&&w.minFilter!==Wi||w.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));const Z=w.source;let at=f.get(Z);at===void 0&&(at={},f.set(Z,at));const J=X(w);if(J!==R.__cacheKey){at[J]===void 0&&(at[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),at[J].usedTimes++;const Dt=at[R.__cacheKey];Dt!==void 0&&(at[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(w)),R.__cacheKey=J,R.__webglTexture=at[J].texture}return z}function oe(R,w,z){return Math.floor(Math.floor(R/z)/w)}function ee(R,w,z,Z){const J=R.updateRanges;if(J.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,z,Z,w.data);else{J.sort((ct,wt)=>ct.start-wt.start);let Dt=0;for(let ct=1;ct<J.length;ct++){const wt=J[Dt],Wt=J[ct],Ut=wt.start+wt.count,vt=oe(Wt.start,w.width,4),Kt=oe(wt.start,w.width,4);Wt.start<=Ut+1&&vt===Kt&&oe(Wt.start+Wt.count-1,w.width,4)===vt?wt.count=Math.max(wt.count,Wt.start+Wt.count-wt.start):(++Dt,J[Dt]=Wt)}J.length=Dt+1;const ft=s.getParameter(s.UNPACK_ROW_LENGTH),Ct=s.getParameter(s.UNPACK_SKIP_PIXELS),Pt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ct=0,wt=J.length;ct<wt;ct++){const Wt=J[ct],Ut=Math.floor(Wt.start/4),vt=Math.ceil(Wt.count/4),Kt=Ut%w.width,U=Math.floor(Ut/w.width),dt=vt,mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,Kt,U,dt,mt,z,Z,w.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ft),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function et(R,w,z){let Z=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=s.TEXTURE_3D);const at=Qt(R,w),J=w.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+z);const Dt=n.get(J);if(J.version!==Dt.__version||at===!0){e.activeTexture(s.TEXTURE0+z);const ft=ce.getPrimaries(ce.workingColorSpace),Ct=w.colorSpace===_i?null:ce.getPrimaries(w.colorSpace),Pt=w.colorSpace===_i||ft===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ct=_(w.image,!1,i.maxTextureSize);ct=Xt(w,ct);const wt=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type);let Ut=x(w.internalFormat,wt,Wt,w.colorSpace,w.isVideoTexture);Ht(Z,w);let vt;const Kt=w.mipmaps,U=w.isVideoTexture!==!0,dt=Dt.__version===void 0||at===!0,mt=J.dataReady,Tt=T(w,ct);if(w.isDepthTexture)Ut=v(w.format===Dr,w.type),dt&&(U?e.texStorage2D(s.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Ut,ct.width,ct.height,0,wt,Wt,null));else if(w.isDataTexture)if(Kt.length>0){U&&dt&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,Kt[0].width,Kt[0].height);for(let ht=0,st=Kt.length;ht<st;ht++)vt=Kt[ht],U?mt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,vt.width,vt.height,wt,Wt,vt.data):e.texImage2D(s.TEXTURE_2D,ht,Ut,vt.width,vt.height,0,wt,Wt,vt.data);w.generateMipmaps=!1}else U?(dt&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,ct.width,ct.height),mt&&ee(w,ct,wt,Wt)):e.texImage2D(s.TEXTURE_2D,0,Ut,ct.width,ct.height,0,wt,Wt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ut,Kt[0].width,Kt[0].height,ct.depth);for(let ht=0,st=Kt.length;ht<st;ht++)if(vt=Kt[ht],w.format!==In)if(wt!==null)if(U){if(mt)if(w.layerUpdates.size>0){const Lt=hu(vt.width,vt.height,w.format,w.type);for(const Yt of w.layerUpdates){const Se=vt.data.subarray(Yt*Lt/vt.data.BYTES_PER_ELEMENT,(Yt+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Yt,vt.width,vt.height,1,wt,Se)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,ct.depth,wt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Ut,vt.width,vt.height,ct.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,ct.depth,wt,Wt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Ut,vt.width,vt.height,ct.depth,0,wt,Wt,vt.data)}else{U&&dt&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,Kt[0].width,Kt[0].height);for(let ht=0,st=Kt.length;ht<st;ht++)vt=Kt[ht],w.format!==In?wt!==null?U?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,vt.width,vt.height,wt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?mt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,vt.width,vt.height,wt,Wt,vt.data):e.texImage2D(s.TEXTURE_2D,ht,Ut,vt.width,vt.height,0,wt,Wt,vt.data)}else if(w.isDataArrayTexture)if(U){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ut,ct.width,ct.height,ct.depth),mt)if(w.layerUpdates.size>0){const ht=hu(ct.width,ct.height,w.format,w.type);for(const st of w.layerUpdates){const Lt=ct.data.subarray(st*ht/ct.data.BYTES_PER_ELEMENT,(st+1)*ht/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ct.width,ct.height,1,wt,Wt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,wt,Wt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,wt,Wt,ct.data);else if(w.isData3DTexture)U?(dt&&e.texStorage3D(s.TEXTURE_3D,Tt,Ut,ct.width,ct.height,ct.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,wt,Wt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,wt,Wt,ct.data);else if(w.isFramebufferTexture){if(dt)if(U)e.texStorage2D(s.TEXTURE_2D,Tt,Ut,ct.width,ct.height);else{let ht=ct.width,st=ct.height;for(let Lt=0;Lt<Tt;Lt++)e.texImage2D(s.TEXTURE_2D,Lt,Ut,ht,st,0,wt,Wt,null),ht>>=1,st>>=1}}else if(Kt.length>0){if(U&&dt){const ht=Vt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Ut,ht.width,ht.height)}for(let ht=0,st=Kt.length;ht<st;ht++)vt=Kt[ht],U?mt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,wt,Wt,vt):e.texImage2D(s.TEXTURE_2D,ht,Ut,wt,Wt,vt);w.generateMipmaps=!1}else if(U){if(dt){const ht=Vt(ct);e.texStorage2D(s.TEXTURE_2D,Tt,Ut,ht.width,ht.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Wt,ct)}else e.texImage2D(s.TEXTURE_2D,0,Ut,wt,Wt,ct);g(w)&&p(Z),Dt.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,z){if(w.image.length!==6)return;const Z=Qt(R,w),at=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const J=n.get(at);if(at.version!==J.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);const Dt=ce.getPrimaries(ce.workingColorSpace),ft=w.colorSpace===_i?null:ce.getPrimaries(w.colorSpace),Ct=w.colorSpace===_i||Dt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let st=0;st<6;st++)!Pt&&!ct?wt[st]=_(w.image[st],!0,i.maxCubemapSize):wt[st]=ct?w.image[st].image:w.image[st],wt[st]=Xt(w,wt[st]);const Wt=wt[0],Ut=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),Kt=x(w.internalFormat,Ut,vt,w.colorSpace),U=w.isVideoTexture!==!0,dt=J.__version===void 0||Z===!0,mt=at.dataReady;let Tt=T(w,Wt);Ht(s.TEXTURE_CUBE_MAP,w);let ht;if(Pt){U&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,Kt,Wt.width,Wt.height);for(let st=0;st<6;st++){ht=wt[st].mipmaps;for(let Lt=0;Lt<ht.length;Lt++){const Yt=ht[Lt];w.format!==In?Ut!==null?U?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,0,0,Yt.width,Yt.height,Ut,Yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,Kt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,0,0,Yt.width,Yt.height,Ut,vt,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,Kt,Yt.width,Yt.height,0,Ut,vt,Yt.data)}}}else{if(ht=w.mipmaps,U&&dt){ht.length>0&&Tt++;const st=Vt(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,Kt,st.width,st.height)}for(let st=0;st<6;st++)if(ct){U?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,wt[st].width,wt[st].height,Ut,vt,wt[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Kt,wt[st].width,wt[st].height,0,Ut,vt,wt[st].data);for(let Lt=0;Lt<ht.length;Lt++){const Se=ht[Lt].image[st].image;U?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,0,0,Se.width,Se.height,Ut,vt,Se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,Kt,Se.width,Se.height,0,Ut,vt,Se.data)}}else{U?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,vt,wt[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Kt,Ut,vt,wt[st]);for(let Lt=0;Lt<ht.length;Lt++){const Yt=ht[Lt];U?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,0,0,Ut,vt,Yt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,Kt,Ut,vt,Yt.image[st])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),J.__version=at.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function bt(R,w,z,Z,at,J){const Dt=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),Ct=x(z.internalFormat,Dt,ft,z.colorSpace),Pt=n.get(w),ct=n.get(z);if(ct.__renderTarget=w,!Pt.__hasExternalTextures){const wt=Math.max(1,w.width>>J),Wt=Math.max(1,w.height>>J);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,J,Ct,wt,Wt,w.depth,0,Dt,ft,null):e.texImage2D(at,J,Ct,wt,Wt,0,Dt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),tt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,at,ct.__webglTexture,0,nt(w)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,at,ct.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(R,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const Z=w.depthTexture,at=Z&&Z.isDepthTexture?Z.type:null,J=v(w.stencilBuffer,at),Dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=nt(w);tt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,J,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,R)}else{const Z=w.textures;for(let at=0;at<Z.length;at++){const J=Z[at],Dt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),Ct=x(J.internalFormat,Dt,ft,J.colorSpace),Pt=nt(w);z&&tt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,Ct,w.width,w.height):tt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt,Ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const at=Z.__webglTexture,J=nt(w);if(w.depthTexture.format===Ir)tt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(w.depthTexture.format===Dr)tt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function $t(R){const w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",at)};Z.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=Z}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Z=R.texture.mipmaps;Z&&Z.length>0?Et(w.__webglFramebuffer[0],R):Et(w.__webglFramebuffer,R)}else if(z){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=s.createRenderbuffer(),Rt(w.__webglDepthbuffer[Z],R,!1);else{const at=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,J)}}else{const Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Rt(w.__webglDepthbuffer,R,!1);else{const at=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,J)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(R,w,z){const Z=n.get(R);w!==void 0&&bt(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&$t(R)}function L(R){const w=R.texture,z=n.get(R),Z=n.get(w);R.addEventListener("dispose",C);const at=R.textures,J=R.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=w.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)z.__webglFramebuffer[ft][Ct]=s.createFramebuffer()}else z.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)z.__webglFramebuffer[ft]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let ft=0,Ct=at.length;ft<Ct;ft++){const Pt=n.get(at[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&tt(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){const Ct=at[ft];z.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const Pt=r.convert(Ct.format,Ct.colorSpace),ct=r.convert(Ct.type),wt=x(Ct.internalFormat,Pt,ct,Ct.colorSpace,R.isXRRenderTarget===!0),Wt=nt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,wt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)bt(z.__webglFramebuffer[ft][Ct],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct);else bt(z.__webglFramebuffer[ft],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,Ct=at.length;ft<Ct;ft++){const Pt=at[ft],ct=n.get(Pt);let wt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,ct.__webglTexture),Ht(wt,Pt),bt(z.__webglFramebuffer,R,Pt,s.COLOR_ATTACHMENT0+ft,wt,0),g(Pt)&&p(wt)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Ht(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)bt(z.__webglFramebuffer[Ct],R,w,s.COLOR_ATTACHMENT0,ft,Ct);else bt(z.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,ft,0);g(w)&&p(ft),e.unbindTexture()}R.depthBuffer&&$t(R)}function O(R){const w=R.textures;for(let z=0,Z=w.length;z<Z;z++){const at=w[z];if(g(at)){const J=y(R),Dt=n.get(at).__webglTexture;e.bindTexture(J,Dt),p(J),e.unbindTexture()}}}const B=[],G=[];function N(R){if(R.samples>0){if(tt(R)===!1){const w=R.textures,z=R.width,Z=R.height;let at=s.COLOR_BUFFER_BIT;const J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(R),ft=w.length>1;if(ft)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Ct=R.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const ct=n.get(w[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,at,s.NEAREST),l===!0&&(B.length=0,G.length=0,B.push(s.COLOR_ATTACHMENT0+Pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(B.push(J),G.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,B))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const ct=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function nt(R){return Math.min(i.maxSamples,R.samples)}function tt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function it(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Xt(R,w){const z=R.colorSpace,Z=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==zs&&z!==_i&&(ce.getTransfer(z)===xe?(Z!==In||at!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=pe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=tt}function Ay(s,t){function e(n,i=_i){let r;const o=ce.getTransfer(i);if(n===Vn)return s.UNSIGNED_BYTE;if(n===Gc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zd)return s.BYTE;if(n===Jd)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===Vc)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===Vr)return s.HALF_FLOAT;if(n===ef)return s.ALPHA;if(n===nf)return s.RGB;if(n===In)return s.RGBA;if(n===Ir)return s.DEPTH_COMPONENT;if(n===Dr)return s.DEPTH_STENCIL;if(n===Xc)return s.RED;if(n===qc)return s.RED_INTEGER;if(n===sf)return s.RG;if(n===Yc)return s.RG_INTEGER;if(n===$c)return s.RGBA_INTEGER;if(n===Oo||n===Fo||n===ko||n===Bo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$l||n===Kl||n===jl||n===Zl||n===Jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`;class Py{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new vf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ly extends Qi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null;const _=typeof XRWebGLBinding<"u",g=new Py,p={},y=e.getContextAttributes();let x=null,v=null;const T=[],A=[],C=new ot;let I=null;const b=new gn;b.viewport=new de;const M=new gn;M.viewport=new de;const P=[b,M],D=new K0;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let rt=T[et];return rt===void 0&&(rt=new el,T[et]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(et){let rt=T[et];return rt===void 0&&(rt=new el,T[et]=rt),rt.getGripSpace()},this.getHand=function(et){let rt=T[et];return rt===void 0&&(rt=new el,T[et]=rt),rt.getHandSpace()};function V(et){const rt=A.indexOf(et.inputSource);if(rt===-1)return;const bt=T[rt];bt!==void 0&&(bt.update(et.inputSource,et.frame,c||o),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Q);for(let et=0;et<T.length;et++){const rt=A[et];rt!==null&&(A[et]=null,T[et].disconnect(rt))}H=null,X=null,g.reset();for(const et in p)delete p[et];t.setRenderTarget(x),u=null,f=null,d=null,i=null,v=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,Et=null;y.depth&&(Et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?Dr:Ir,Rt=y.stencil?Lr:Yi);const $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer($t),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new $i(f.textureWidth,f.textureHeight,{format:In,type:Vn,depthTexture:new _f(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new $i(u.framebufferWidth,u.framebufferHeight,{format:In,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(et){for(let rt=0;rt<et.removed.length;rt++){const bt=et.removed[rt],Rt=A.indexOf(bt);Rt>=0&&(A[Rt]=null,T[Rt].disconnect(bt))}for(let rt=0;rt<et.added.length;rt++){const bt=et.added[rt];let Rt=A.indexOf(bt);if(Rt===-1){for(let $t=0;$t<T.length;$t++)if($t>=A.length){A.push(bt),Rt=$t;break}else if(A[$t]===null){A[$t]=bt,Rt=$t;break}if(Rt===-1)break}const Et=T[Rt];Et&&Et.connect(bt)}}const q=new E,lt=new E;function pt(et,rt,bt){q.setFromMatrixPosition(rt.matrixWorld),lt.setFromMatrixPosition(bt.matrixWorld);const Rt=q.distanceTo(lt),Et=rt.projectionMatrix.elements,$t=bt.projectionMatrix.elements,pe=Et[14]/(Et[10]-1),L=Et[14]/(Et[10]+1),O=(Et[9]+1)/Et[5],B=(Et[9]-1)/Et[5],G=(Et[8]-1)/Et[0],N=($t[8]+1)/$t[0],nt=pe*G,tt=pe*N,it=Rt/(-G+N),Xt=it*-G;if(rt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Xt),et.translateZ(it),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Et[10]===-1)et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Vt=pe+it,R=L+it,w=nt-Xt,z=tt+(Rt-Xt),Z=O*L/R*Vt,at=B*L/R*Vt;et.projectionMatrix.makePerspective(w,z,Z,at,Vt,R),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function _t(et,rt){rt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(rt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let rt=et.near,bt=et.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),D.near=M.near=b.near=rt,D.far=M.far=b.far=bt,(H!==D.near||X!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,X=D.far),D.layers.mask=et.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;const Rt=et.parent,Et=D.cameras;_t(D,Rt);for(let $t=0;$t<Et.length;$t++)_t(Et[$t],Rt);Et.length===2?pt(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),Ht(et,D,Rt)};function Ht(et,rt,bt){bt===null?et.matrix.copy(rt.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(rt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Nr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(et){return p[et]};let Qt=null;function oe(et,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){const bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Rt=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,Rt=!0);for(let L=0;L<bt.length;L++){const O=bt[L];let B=null;if(u!==null)B=u.getViewport(O);else{const N=d.getViewSubImage(f,O);B=N.viewport,L===0&&(t.setRenderTargetTextures(v,N.colorTexture,N.depthStencilTexture),t.setRenderTarget(v))}let G=P[L];G===void 0&&(G=new gn,G.layers.enable(L),G.viewport=new de,P[L]=G),G.matrix.fromArray(O.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(O.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(B.x,B.y,B.width,B.height),L===0&&(D.matrix.copy(G.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Rt===!0&&D.cameras.push(G)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const L=d.getDepthInformation(bt[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<bt.length;L++){const O=bt[L].camera;if(O){let B=p[O];B||(B=new vf,p[O]=B);const G=d.getCameraImage(O);B.sourceTexture=G}}}}for(let bt=0;bt<T.length;bt++){const Rt=A[bt],Et=T[bt];Rt!==null&&Et!==void 0&&Et.update(Rt,rt,c||o)}Qt&&Qt(et,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const ee=new Pf;ee.setAnimationLoop(oe),this.setAnimationLoop=function(et){Qt=et},this.dispose=function(){}}}const Di=new Gn,Iy=new fe;function Dy(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,df(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(Di)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(y,T);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){const x=d();y.__bindingPointIndex=x;const v=s.createBuffer(),T=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,C=v.length;A<C;A++){const I=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,M=I.length;b<M;b++){const P=I[b];if(u(P,A,b,T)===!0){const D=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let V=0;V<H.length;V++){const W=H[V],Q=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,D+X,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,x,v,T){const A=y.value,C=x+"_"+v;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const I=T[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(y){const x=y.uniforms;let v=0;const T=16;for(let C=0,I=x.length;C<I;C++){const b=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,P=b.length;M<P;M++){const D=b[M],H=Array.isArray(D.value)?D.value:[D.value];for(let X=0,V=H.length;X<V;X++){const W=H[X],Q=_(W),q=v%T,lt=q%Q.boundary,pt=q+lt;v+=lt,pt!==0&&T-pt<Q.storage&&(v+=T-pt),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Q.storage}}}const A=v%T;return A>0&&(v+=T-A),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Ny{constructor(t={}){const{canvas:e=Pm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=be;let A=0,C=0,I=null,b=-1,M=null;const P=new de,D=new de;let H=null;const X=new zt(0);let V=0,W=e.width,Q=e.height,q=1,lt=null,pt=null;const _t=new de(0,0,W,Q),Ht=new de(0,0,W,Q);let Qt=!1;const oe=new Jc;let ee=!1,et=!1;const rt=new fe,bt=new E,Rt=new de,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function pe(){return I===null?q:1}let L=n;function O(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hc}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),L===null){const F="webgl2";if(L=O(F,S),L===null)throw O(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let B,G,N,nt,tt,it,Xt,Vt,R,w,z,Z,at,J,Dt,ft,Ct,Pt,ct,wt,Wt,Ut,vt,Kt;function U(){B=new Xv(L),B.init(),Ut=new Ay(L,B),G=new kv(L,B,t,Ut),N=new Ey(L,B),G.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),nt=new $v(L),tt=new dy,it=new Ty(L,B,N,tt,G,Ut,nt),Xt=new zv(v),Vt=new Wv(v),R=new tg(L),vt=new Ov(L,R),w=new qv(L,R,nt,vt),z=new jv(L,w,R,nt),ct=new Kv(L,G,it),ft=new Bv(tt),Z=new uy(v,Xt,Vt,B,G,vt,ft),at=new Dy(v,tt),J=new py,Dt=new yy(B),Pt=new Nv(v,Xt,Vt,N,z,u,l),Ct=new by(v,z,G),Kt=new Uy(L,nt,G,N),wt=new Fv(L,B,nt),Wt=new Yv(L,B,nt),nt.programs=Z.programs,v.capabilities=G,v.extensions=B,v.properties=tt,v.renderLists=J,v.shadowMap=Ct,v.state=N,v.info=nt}U();const dt=new Ly(v,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=B.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=B.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(W,Q,!1))},this.getSize=function(S){return S.set(W,Q)},this.setSize=function(S,F,Y=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,Q=F,e.width=Math.floor(S*q),e.height=Math.floor(F*q),Y===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(W*q,Q*q).floor()},this.setDrawingBufferSize=function(S,F,Y){W=S,Q=F,q=Y,e.width=Math.floor(S*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,F,Y,$){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,F,Y,$),N.viewport(P.copy(_t).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,F,Y,$){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,F,Y,$),N.scissor(D.copy(Ht).multiplyScalar(q).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(S){N.setScissorTest(Qt=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Y=!0){let $=0;if(S){let k=!1;if(I!==null){const ut=I.texture.format;k=ut===$c||ut===Yc||ut===qc}if(k){const ut=I.texture.type,xt=ut===Vn||ut===Yi||ut===Pr||ut===Lr||ut===Gc||ut===Wc,At=Pt.getClearColor(),St=Pt.getClearAlpha(),Gt=At.r,qt=At.g,Ot=At.b;xt?(m[0]=Gt,m[1]=qt,m[2]=Ot,m[3]=St,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Gt,_[1]=qt,_[2]=Ot,_[3]=St,L.clearBufferiv(L.COLOR,0,_))}else $|=L.COLOR_BUFFER_BIT}F&&($|=L.DEPTH_BUFFER_BIT),Y&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Pt.dispose(),J.dispose(),Dt.dispose(),tt.dispose(),Xt.dispose(),Vt.dispose(),z.dispose(),vt.dispose(),Kt.dispose(),Z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Dn),dt.removeEventListener("sessionend",gh),Ti.stop()};function mt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=nt.autoReset,F=Ct.enabled,Y=Ct.autoUpdate,$=Ct.needsUpdate,k=Ct.type;U(),nt.autoReset=S,Ct.enabled=F,Ct.autoUpdate=Y,Ct.needsUpdate=$,Ct.type=k}function ht(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){const F=S.target;F.removeEventListener("dispose",st),Lt(F)}function Lt(S){Yt(S),tt.remove(S)}function Yt(S){const F=tt.get(S).programs;F!==void 0&&(F.forEach(function(Y){Z.releaseProgram(Y)}),S.isShaderMaterial&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Y,$,k,ut){F===null&&(F=Et);const xt=k.isMesh&&k.matrixWorld.determinant()<0,At=bp(S,F,Y,$,k);N.setMaterial($,xt);let St=Y.index,Gt=1;if($.wireframe===!0){if(St=w.getWireframeAttribute(Y),St===void 0)return;Gt=2}const qt=Y.drawRange,Ot=Y.attributes.position;let ne=qt.start*Gt,_e=(qt.start+qt.count)*Gt;ut!==null&&(ne=Math.max(ne,ut.start*Gt),_e=Math.min(_e,(ut.start+ut.count)*Gt)),St!==null?(ne=Math.max(ne,0),_e=Math.min(_e,St.count)):Ot!=null&&(ne=Math.max(ne,0),_e=Math.min(_e,Ot.count));const De=_e-ne;if(De<0||De===1/0)return;vt.setup(k,$,At,Y,St);let Re,Me=wt;if(St!==null&&(Re=R.get(St),Me=Wt,Me.setIndex(Re)),k.isMesh)$.wireframe===!0?(N.setLineWidth($.wireframeLinewidth*pe()),Me.setMode(L.LINES)):Me.setMode(L.TRIANGLES);else if(k.isLine){let Bt=$.linewidth;Bt===void 0&&(Bt=1),N.setLineWidth(Bt*pe()),k.isLineSegments?Me.setMode(L.LINES):k.isLineLoop?Me.setMode(L.LINE_LOOP):Me.setMode(L.LINE_STRIP)}else k.isPoints?Me.setMode(L.POINTS):k.isSprite&&Me.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Bt=k._multiDrawStarts,Ce=k._multiDrawCounts,ae=k._multiDrawCount,hn=St?R.get(St).bytesPerElement:1,is=tt.get($).currentProgram.getUniforms();for(let un=0;un<ae;un++)is.setValue(L,"_gl_DrawID",un),Me.render(Bt[un]/hn,Ce[un])}else if(k.isInstancedMesh)Me.renderInstances(ne,De,k.count);else if(Y.isInstancedBufferGeometry){const Bt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,Bt);Me.renderInstances(ne,De,Ce)}else Me.render(ne,De)};function Se(S,F,Y){S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,Yr(S,F,Y),S.side=bi,S.needsUpdate=!0,Yr(S,F,Y),S.side=bn):Yr(S,F,Y)}this.compile=function(S,F,Y=null){Y===null&&(Y=S),p=Dt.get(Y),p.init(F),x.push(p),Y.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==Y&&S.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const $=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ut=k.material;if(ut)if(Array.isArray(ut))for(let xt=0;xt<ut.length;xt++){const At=ut[xt];Se(At,Y,k),$.add(At)}else Se(ut,Y,k),$.add(ut)}),p=x.pop(),$},this.compileAsync=function(S,F,Y=null){const $=this.compile(S,F,Y);return new Promise(k=>{function ut(){if($.forEach(function(xt){tt.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){k(S);return}setTimeout(ut,10)}B.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let he=null;function Xn(S){he&&he(S)}function Dn(){Ti.stop()}function gh(){Ti.start()}const Ti=new Pf;Ti.setAnimationLoop(Xn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(S){he=S,dt.setAnimationLoop(S),S===null?Ti.stop():Ti.start()},dt.addEventListener("sessionstart",Dn),dt.addEventListener("sessionend",gh),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,F,I),p=Dt.get(S,x.length),p.init(F),x.push(p),rt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),oe.setFromProjectionMatrix(rt,zn,F.reversedDepth),et=this.localClippingEnabled,ee=ft.init(this.clippingPlanes,et),g=J.get(S,y.length),g.init(),y.push(g),dt.enabled===!0&&dt.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&Ia(ut,F,-1/0,v.sortObjects)}Ia(S,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(lt,pt),$t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,$t&&Pt.addToRenderList(g,S),this.info.render.frame++,ee===!0&&ft.beginShadows();const Y=p.state.shadowsArray;Ct.render(Y,S,F),ee===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ut=F.cameras;if(k.length>0)for(let xt=0,At=ut.length;xt<At;xt++){const St=ut[xt];vh($,k,S,St)}$t&&Pt.render(S);for(let xt=0,At=ut.length;xt<At;xt++){const St=ut[xt];_h(g,S,St,St.viewport)}}else k.length>0&&vh($,k,S,F),$t&&Pt.render(S),_h(g,S,F);I!==null&&C===0&&(it.updateMultisampleRenderTarget(I),it.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,F),vt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ee===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ia(S,F,Y,$){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||oe.intersectsSprite(S)){$&&Rt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(rt);const xt=z.update(S),At=S.material;At.visible&&g.push(S,xt,At,Y,Rt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||oe.intersectsObject(S))){const xt=z.update(S),At=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Rt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Rt.copy(xt.boundingSphere.center)),Rt.applyMatrix4(S.matrixWorld).applyMatrix4(rt)),Array.isArray(At)){const St=xt.groups;for(let Gt=0,qt=St.length;Gt<qt;Gt++){const Ot=St[Gt],ne=At[Ot.materialIndex];ne&&ne.visible&&g.push(S,xt,ne,Y,Rt.z,Ot)}}else At.visible&&g.push(S,xt,At,Y,Rt.z,null)}}const ut=S.children;for(let xt=0,At=ut.length;xt<At;xt++)Ia(ut[xt],F,Y,$)}function _h(S,F,Y,$){const k=S.opaque,ut=S.transmissive,xt=S.transparent;p.setupLightsView(Y),ee===!0&&ft.setGlobalState(v.clippingPlanes,Y),$&&N.viewport(P.copy($)),k.length>0&&qr(k,F,Y),ut.length>0&&qr(ut,F,Y),xt.length>0&&qr(xt,F,Y),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function vh(S,F,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new $i(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?Vr:Vn,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ut=p.state.transmissionRenderTarget[$.id],xt=$.viewport||P;ut.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);const At=v.getRenderTarget(),St=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(ut),v.getClearColor(X),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),$t&&Pt.render(Y);const qt=v.toneMapping;v.toneMapping=Mi;const Ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ee===!0&&ft.setGlobalState(v.clippingPlanes,$),qr(S,Y,$),it.updateMultisampleRenderTarget(ut),it.updateRenderTargetMipmap(ut),B.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let _e=0,De=F.length;_e<De;_e++){const Re=F[_e],Me=Re.object,Bt=Re.geometry,Ce=Re.material,ae=Re.group;if(Ce.side===bn&&Me.layers.test($.layers)){const hn=Ce.side;Ce.side=rn,Ce.needsUpdate=!0,xh(Me,Y,$,Bt,Ce,ae),Ce.side=hn,Ce.needsUpdate=!0,ne=!0}}ne===!0&&(it.updateMultisampleRenderTarget(ut),it.updateRenderTargetMipmap(ut))}v.setRenderTarget(At,St,Gt),v.setClearColor(X,V),Ot!==void 0&&($.viewport=Ot),v.toneMapping=qt}function qr(S,F,Y){const $=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ut=S.length;k<ut;k++){const xt=S[k],At=xt.object,St=xt.geometry,Gt=xt.group;let qt=xt.material;qt.allowOverride===!0&&$!==null&&(qt=$),At.layers.test(Y.layers)&&xh(At,F,Y,St,qt,Gt)}}function xh(S,F,Y,$,k,ut){S.onBeforeRender(v,F,Y,$,k,ut),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(v,F,Y,$,S,ut),k.transparent===!0&&k.side===bn&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,v.renderBufferDirect(Y,F,$,k,S,ut),k.side=bi,k.needsUpdate=!0,v.renderBufferDirect(Y,F,$,k,S,ut),k.side=bn):v.renderBufferDirect(Y,F,$,k,S,ut),S.onAfterRender(v,F,Y,$,k,ut)}function Yr(S,F,Y){F.isScene!==!0&&(F=Et);const $=tt.get(S),k=p.state.lights,ut=p.state.shadowsArray,xt=k.state.version,At=Z.getParameters(S,k.state,ut,F,Y),St=Z.getProgramCacheKey(At);let Gt=$.programs;$.environment=S.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(S.isMeshStandardMaterial?Vt:Xt).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",st),Gt=new Map,$.programs=Gt);let qt=Gt.get(St);if(qt!==void 0){if($.currentProgram===qt&&$.lightsStateVersion===xt)return Mh(S,At),qt}else At.uniforms=Z.getUniforms(S),S.onBeforeCompile(At,v),qt=Z.acquireProgram(At,St),Gt.set(St,qt),$.uniforms=At.uniforms;const Ot=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ot.clippingPlanes=ft.uniform),Mh(S,At),$.needsLights=Ep(S),$.lightsStateVersion=xt,$.needsLights&&(Ot.ambientLightColor.value=k.state.ambient,Ot.lightProbe.value=k.state.probe,Ot.directionalLights.value=k.state.directional,Ot.directionalLightShadows.value=k.state.directionalShadow,Ot.spotLights.value=k.state.spot,Ot.spotLightShadows.value=k.state.spotShadow,Ot.rectAreaLights.value=k.state.rectArea,Ot.ltc_1.value=k.state.rectAreaLTC1,Ot.ltc_2.value=k.state.rectAreaLTC2,Ot.pointLights.value=k.state.point,Ot.pointLightShadows.value=k.state.pointShadow,Ot.hemisphereLights.value=k.state.hemi,Ot.directionalShadowMap.value=k.state.directionalShadowMap,Ot.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ot.spotShadowMap.value=k.state.spotShadowMap,Ot.spotLightMatrix.value=k.state.spotLightMatrix,Ot.spotLightMap.value=k.state.spotLightMap,Ot.pointShadowMap.value=k.state.pointShadowMap,Ot.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=qt,$.uniformsList=null,qt}function yh(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Ho.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Mh(S,F){const Y=tt.get(S);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function bp(S,F,Y,$,k){F.isScene!==!0&&(F=Et),it.resetTextureUnits();const ut=F.fog,xt=$.isMeshStandardMaterial?F.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zs,St=($.isMeshStandardMaterial?Vt:Xt).get($.envMap||xt),Gt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,_e=!!Y.morphAttributes.color;let De=Mi;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(De=v.toneMapping);const Re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Me=Re!==void 0?Re.length:0,Bt=tt.get($),Ce=p.state.lights;if(ee===!0&&(et===!0||S!==M)){const en=S===M&&$.id===b;ft.setState($,S,en)}let ae=!1;$.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ce.state.version||Bt.outputColorSpace!==At||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==St||$.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ft.numPlanes||Bt.numIntersection!==ft.numIntersection)||Bt.vertexAlphas!==Gt||Bt.vertexTangents!==qt||Bt.morphTargets!==Ot||Bt.morphNormals!==ne||Bt.morphColors!==_e||Bt.toneMapping!==De||Bt.morphTargetsCount!==Me)&&(ae=!0):(ae=!0,Bt.__version=$.version);let hn=Bt.currentProgram;ae===!0&&(hn=Yr($,F,k));let is=!1,un=!1,$s=!1;const Pe=hn.getUniforms(),xn=Bt.uniforms;if(N.useProgram(hn.program)&&(is=!0,un=!0,$s=!0),$.id!==b&&(b=$.id,un=!0),is||M!==S){N.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Pe.setValue(L,"projectionMatrix",S.projectionMatrix),Pe.setValue(L,"viewMatrix",S.matrixWorldInverse);const on=Pe.map.cameraPosition;on!==void 0&&on.setValue(L,bt.setFromMatrixPosition(S.matrixWorld)),G.logarithmicDepthBuffer&&Pe.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pe.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,un=!0,$s=!0)}if(k.isSkinnedMesh){Pe.setOptional(L,k,"bindMatrix"),Pe.setOptional(L,k,"bindMatrixInverse");const en=k.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Pe.setValue(L,"boneTexture",en.boneTexture,it))}k.isBatchedMesh&&(Pe.setOptional(L,k,"batchingTexture"),Pe.setValue(L,"batchingTexture",k._matricesTexture,it),Pe.setOptional(L,k,"batchingIdTexture"),Pe.setValue(L,"batchingIdTexture",k._indirectTexture,it),Pe.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Pe.setValue(L,"batchingColorTexture",k._colorsTexture,it));const yn=Y.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ct.update(k,Y,hn),(un||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,Pe.setValue(L,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xn.envMap.value=St,xn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(xn.envMapIntensity.value=F.environmentIntensity),un&&(Pe.setValue(L,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Sp(xn,$s),ut&&$.fog===!0&&at.refreshFogUniforms(xn,ut),at.refreshMaterialUniforms(xn,$,q,Q,p.state.transmissionRenderTarget[S.id]),Ho.upload(L,yh(Bt),xn,it)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ho.upload(L,yh(Bt),xn,it),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pe.setValue(L,"center",k.center),Pe.setValue(L,"modelViewMatrix",k.modelViewMatrix),Pe.setValue(L,"normalMatrix",k.normalMatrix),Pe.setValue(L,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const en=$.uniformsGroups;for(let on=0,Da=en.length;on<Da;on++){const Ai=en[on];Kt.update(Ai,hn),Kt.bind(Ai,hn)}}return hn}function Sp(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Ep(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,F,Y){const $=tt.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),tt.get(S.texture).__webglTexture=F,tt.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const Y=tt.get(S);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0};const Tp=L.createFramebuffer();this.setRenderTarget=function(S,F=0,Y=0){I=S,A=F,C=Y;let $=!0,k=null,ut=!1,xt=!1;if(S){const St=tt.get(S);if(St.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(St.__webglFramebuffer===void 0)it.setupRenderTarget(S);else if(St.__hasExternalTextures)it.rebindTextures(S,tt.get(S.texture).__webglTexture,tt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ot=S.depthTexture;if(St.__boundDepthTexture!==Ot){if(Ot!==null&&tt.has(Ot)&&(S.width!==Ot.image.width||S.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(S)}}const Gt=S.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);const qt=tt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?k=qt[F][Y]:k=qt[F],ut=!0):S.samples>0&&it.useMultisampledRTT(S)===!1?k=tt.get(S).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[Y]:k=qt,P.copy(S.viewport),D.copy(S.scissor),H=S.scissorTest}else P.copy(_t).multiplyScalar(q).floor(),D.copy(Ht).multiplyScalar(q).floor(),H=Qt;if(Y!==0&&(k=Tp),N.bindFramebuffer(L.FRAMEBUFFER,k)&&$&&N.drawBuffers(S,k),N.viewport(P),N.scissor(D),N.setScissorTest(H),ut){const St=tt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,Y)}else if(xt){const St=F;for(let Gt=0;Gt<S.textures.length;Gt++){const qt=tt.get(S.textures[Gt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,Y,St)}}else if(S!==null&&Y!==0){const St=tt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(S,F,Y,$,k,ut,xt,At=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){N.bindFramebuffer(L.FRAMEBUFFER,St);try{const Gt=S.textures[At],qt=Gt.format,Ot=Gt.type;if(!G.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-$&&Y>=0&&Y<=S.height-k&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(F,Y,$,k,Ut.convert(qt),Ut.convert(Ot),ut))}finally{const Gt=I!==null?tt.get(I).__webglFramebuffer:null;N.bindFramebuffer(L.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,F,Y,$,k,ut,xt,At=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St)if(F>=0&&F<=S.width-$&&Y>=0&&Y<=S.height-k){N.bindFramebuffer(L.FRAMEBUFFER,St);const Gt=S.textures[At],qt=Gt.format,Ot=Gt.type;if(!G.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(F,Y,$,k,Ut.convert(qt),Ut.convert(Ot),0);const _e=I!==null?tt.get(I).__webglFramebuffer:null;N.bindFramebuffer(L.FRAMEBUFFER,_e);const De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Lm(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.deleteBuffer(ne),L.deleteSync(De),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Y=0){const $=Math.pow(2,-Y),k=Math.floor(S.image.width*$),ut=Math.floor(S.image.height*$),xt=F!==null?F.x:0,At=F!==null?F.y:0;it.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,xt,At,k,ut),N.unbindTexture()};const Ap=L.createFramebuffer(),Rp=L.createFramebuffer();this.copyTextureToTexture=function(S,F,Y=null,$=null,k=0,ut=null){ut===null&&(k!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=k,k=0):ut=0);let xt,At,St,Gt,qt,Ot,ne,_e,De;const Re=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(Y!==null)xt=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,Gt=Y.min.x,qt=Y.min.y,Ot=Y.isBox3?Y.min.z:0;else{const yn=Math.pow(2,-k);xt=Math.floor(Re.width*yn),At=Math.floor(Re.height*yn),S.isDataArrayTexture?St=Re.depth:S.isData3DTexture?St=Math.floor(Re.depth*yn):St=1,Gt=0,qt=0,Ot=0}$!==null?(ne=$.x,_e=$.y,De=$.z):(ne=0,_e=0,De=0);const Me=Ut.convert(F.format),Bt=Ut.convert(F.type);let Ce;F.isData3DTexture?(it.setTexture3D(F,0),Ce=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(it.setTexture2DArray(F,0),Ce=L.TEXTURE_2D_ARRAY):(it.setTexture2D(F,0),Ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const ae=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),is=L.getParameter(L.UNPACK_SKIP_PIXELS),un=L.getParameter(L.UNPACK_SKIP_ROWS),$s=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ot);const Pe=S.isDataArrayTexture||S.isData3DTexture,xn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const yn=tt.get(S),en=tt.get(F),on=tt.get(yn.__renderTarget),Da=tt.get(en.__renderTarget);N.bindFramebuffer(L.READ_FRAMEBUFFER,on.__webglFramebuffer),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,Da.__webglFramebuffer);for(let Ai=0;Ai<St;Ai++)Pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(S).__webglTexture,k,Ot+Ai),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(F).__webglTexture,ut,De+Ai)),L.blitFramebuffer(Gt,qt,xt,At,ne,_e,xt,At,L.DEPTH_BUFFER_BIT,L.NEAREST);N.bindFramebuffer(L.READ_FRAMEBUFFER,null),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||tt.has(S)){const yn=tt.get(S),en=tt.get(F);N.bindFramebuffer(L.READ_FRAMEBUFFER,Ap),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rp);for(let on=0;on<St;on++)Pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yn.__webglTexture,k,Ot+on):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yn.__webglTexture,k),xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,ut,De+on):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,ut),k!==0?L.blitFramebuffer(Gt,qt,xt,At,ne,_e,xt,At,L.COLOR_BUFFER_BIT,L.NEAREST):xn?L.copyTexSubImage3D(Ce,ut,ne,_e,De+on,Gt,qt,xt,At):L.copyTexSubImage2D(Ce,ut,ne,_e,Gt,qt,xt,At);N.bindFramebuffer(L.READ_FRAMEBUFFER,null),N.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xn?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Ce,ut,ne,_e,De,xt,At,St,Me,Bt,Re.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,ut,ne,_e,De,xt,At,St,Me,Re.data):L.texSubImage3D(Ce,ut,ne,_e,De,xt,At,St,Me,Bt,Re):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ut,ne,_e,xt,At,Me,Bt,Re.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ut,ne,_e,Re.width,Re.height,Me,Re.data):L.texSubImage2D(L.TEXTURE_2D,ut,ne,_e,xt,At,Me,Bt,Re);L.pixelStorei(L.UNPACK_ROW_LENGTH,ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,is),L.pixelStorei(L.UNPACK_SKIP_ROWS,un),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$s),ut===0&&F.generateMipmaps&&L.generateMipmap(Ce),N.unbindTexture()},this.initRenderTarget=function(S){tt.get(S).__webglFramebuffer===void 0&&it.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?it.setTextureCube(S,0):S.isData3DTexture?it.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?it.setTexture2DArray(S,0):it.setTexture2D(S,0),N.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,N.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Nf={value:new de(0,0,-1,0)},Of={value:new de(0,0,-1,0)};function Zi(s){return s.onBeforeCompile=t=>{t.uniforms.uHole=Nf,t.uniforms.uHole2=Of,t.uniforms.uNearFade=Ff,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform vec4 uHole;
uniform vec4 uHole2;
uniform float uNearFade;
void main() {`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uNearFade > 0.0 && vViewPosition.z < uNearFade) {
          float nn = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 3.0, vec2(0.06711056, 0.00583715))));
          if (nn > smoothstep(uNearFade * 0.45, uNearFade, vViewPosition.z)) discard;
        }
        if (uHole.w > 0.0 && vViewPosition.z < uHole.z) {
          float hd = distance(gl_FragCoord.xy, uHole.xy) / uHole.w;
          float hn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (hn > smoothstep(0.55, 1.0, hd) + 0.12) discard;
        }
        if (uHole2.w > 0.0 && vViewPosition.z < uHole2.z) {
          float hd2 = distance(gl_FragCoord.xy, uHole2.xy) / uHole2.w;
          float hn2 = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 7.0, vec2(0.06711056, 0.00583715))));
          if (hn2 > smoothstep(0.8, 1.0, hd2) + 0.3) discard;
        }`)},s}const Ff={value:0};function Oy(s){Ff.value=s}const or=new E;function Nu(s,t,e,n=1.2,i=1.2,r=!1){const o=r?Of:Nf;if(!e){o.value.w=0;return}const a=s.getDrawingBufferSize(new ot);or.copy(e).applyMatrix4(t.matrixWorldInverse);const l=-or.z;if(l<=n){o.value.w=0;return}or.copy(e).project(t);const c=a.y/2/(l*Math.tan(se.degToRad(t.fov/2)));o.value.set((or.x*.5+.5)*a.x,(or.y*.5+.5)*a.y,l-n,i*c)}const Ou={type:"change"},oh={type:"start"},kf={type:"end"},Ao=new Gr,Fu=new gi,Fy=Math.cos(70*se.DEG2RAD),He=new E,an=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gl=1e-6;class ky extends J0{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ts.ROTATE,TWO:Ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new cn,this._lastTargetPosition=new E,this._quat=new cn().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ra,this._sphericalDelta=new ra,this._scale=1,this._panOffset=new E,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new E,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zy.bind(this),this._onPointerDown=By.bind(this),this._onPointerUp=Hy.bind(this),this._onContextMenu=$y.bind(this),this._onMouseWheel=Wy.bind(this),this._onKeyDown=Xy.bind(this),this._onTouchStart=qy.bind(this),this._onTouchMove=Yy.bind(this),this._onMouseDown=Vy.bind(this),this._onMouseMove=Gy.bind(this),this._interceptControlDown=Ky.bind(this),this._interceptControlUp=jy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ou),this.update(),this.state=ye.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),i<-Math.PI?i+=an:i>Math.PI&&(i-=an),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=He.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<Fy?this.object.lookAt(this.target):(Fu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(Fu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gl||this._lastTargetPosition.distanceToSquared(this.target)>gl?(this.dispatchEvent(Ou),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;He.copy(i).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function By(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function zy(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Hy(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kf),this.state=ye.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Vy(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ye.DOLLY;break;case Cs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ye.ROTATE}break;case Cs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(oh)}function Gy(s){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Wy(s){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(s.preventDefault(),this.dispatchEvent(oh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(kf))}function Xy(s){this.enabled!==!1&&this._handleKeyDown(s)}function qy(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ts.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ye.TOUCH_ROTATE;break;case Ts.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ye.TOUCH_DOLLY_PAN;break;case Ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(oh)}function Yy(s){switch(this._trackPointer(s),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ye.NONE}}function $y(s){this.enabled!==!1&&s.preventDefault()}function Ky(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Bf=["walk","rolling","helping","decorating"];function Zy(s){const t=s.ball,e=[s.id,s.x,s.z,s.yaw,Bf.indexOf(s.mode),s.help??0,t?[t.id,+t.r.toFixed(3),+t.x.toFixed(2),+t.z.toFixed(2),+t.q[0].toFixed(3),+t.q[1].toFixed(3),+t.q[2].toFixed(3),+t.q[3].toFixed(3)]:0];return s.kite&&e.push(s.kite),e}function Jy(s,t){t.x=s[1],t.z=s[2],t.yaw=s[3],t.mode=Bf[s[4]]??"walk",t.help=s[5]||null,t.kite=s[7]??null;const e=s[6];t.ball=e?{id:e[0],r:e[1],x:e[2],z:e[3],q:[e[4],e[5],e[6],e[7]]}:null}const oa=["안녕하세요","같이 굴려요","멋져요","고마워요","여기 보세요","춥네요"],Qy=10,tM=40,Ui=s=>440*Math.pow(2,(s-69)/12),ku=[[53,57,60,64,67],[52,55,59,62,66],[50,53,57,60,64],[48,52,55,59,62]],Bu=[41,40,38,36],Ro=[72,74,76,79,81,84];class eM{ctx=null;master;bgm;sfx;amb;noise;rollGain;rollFilter;farGain;farFilter;farPan;sizzleGain;sizzlePan;nextBeat=0;beat=0;timer=0;bgmOn=!0;sfxOn=!0;start(){if(this.ctx){this.ctx.resume();return}const t=new AudioContext;this.ctx=t;const e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=3,e.connect(t.destination),this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(e),this.bgm=t.createGain(),this.bgm.gain.value=0,this.bgm.gain.linearRampToValueAtTime(this.bgmOn?.32:0,t.currentTime+3);const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2400,this.bgm.connect(n).connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxOn?1:0,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=this.sfxOn?1:0,this.amb.connect(this.master);const i=t.sampleRate*2;this.noise=t.createBuffer(1,i,t.sampleRate);const r=this.noise.getChannelData(0);for(let o=0;o<i;o++)r[o]=Math.random()*2-1;this.startWind(),this.startRoll(),this.startSizzle(),this.startCrackle(),this.nextBeat=t.currentTime+.3,this.timer=window.setInterval(()=>this.schedule(),60)}setBgm(t){this.bgmOn=t,this.ctx&&this.bgm.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.4)}setSfx(t){this.sfxOn=t,this.ctx&&(this.sfx.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.1),this.amb.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.3))}noiseSrc(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startWind(){const t=this.ctx,e=this.noiseSrc(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=380,n.Q.value=.7;const i=t.createGain();i.gain.value=.06;const r=t.createOscillator();r.frequency.value=.06;const o=t.createGain();o.gain.value=.04,r.connect(o).connect(i.gain);const a=t.createOscillator();a.frequency.value=.11;const l=t.createGain();l.gain.value=180,a.connect(l).connect(n.frequency),e.connect(n).connect(i).connect(this.amb),e.start(),r.start(),a.start()}startCrackle(){const t=this.ctx,e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()<9e-4?(Math.random()*2-1)*.9:(Math.random()*2-1)*.012;const r=t.createBufferSource();r.buffer=n,r.loop=!0;const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=1200;const a=t.createGain();a.gain.value=.18,r.connect(o).connect(a).connect(this.bgm),r.start()}startRoll(){const t=this.ctx,e=this.noiseSrc();this.rollFilter=t.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=700,this.rollFilter.Q.value=.8;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1800,this.rollGain=t.createGain(),this.rollGain.gain.value=0,e.connect(this.rollFilter).connect(n).connect(this.rollGain).connect(this.sfx),e.start();const i=this.noiseSrc();i.playbackRate.value=.83,this.farFilter=t.createBiquadFilter(),this.farFilter.type="bandpass",this.farFilter.frequency.value=600,this.farFilter.Q.value=.8;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=1300,this.farGain=t.createGain(),this.farGain.gain.value=0,this.farPan=t.createStereoPanner(),i.connect(this.farFilter).connect(r).connect(this.farGain).connect(this.farPan).connect(this.sfx),i.start()}startSizzle(){const t=this.ctx,e=t.sampleRate*4,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);let r=0;for(let u=0;u<e;u++)Math.random()<.004&&(r=.4+Math.random()*.6),r*=.9985,i[u]=(Math.random()*2-1)*(.06+r*.5);const o=t.createBufferSource();o.buffer=n,o.loop=!0;const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=3200,this.sizzleGain=t.createGain(),this.sizzleGain.gain.value=0,this.sizzlePan=t.createStereoPanner(),o.connect(a).connect(this.sizzleGain).connect(this.sizzlePan).connect(this.amb),o.start();const l=this.noiseSrc();l.playbackRate.value=.5;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=320,c.Q.value=3;const h=t.createOscillator();h.frequency.value=7;const d=t.createGain();d.gain.value=140,h.connect(d).connect(c.frequency);const f=t.createGain();f.gain.value=.5,l.connect(c).connect(f).connect(this.sizzleGain),l.start(),h.start()}sizzle(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;this.sizzleGain.gain.setTargetAtTime(t*t*.16,n,.3),this.sizzlePan.pan.setTargetAtTime(e,n,.3)}rollFar(t,e,n){if(!this.ctx)return;const i=this.ctx.currentTime;this.farGain.gain.setTargetAtTime(t*.4,i,.12),this.farFilter.frequency.setTargetAtTime(800-e*400,i,.2),this.farPan.pan.setTargetAtTime(n,i,.15)}roll(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;this.rollGain.gain.setTargetAtTime(t*.55,n,.08),this.rollFilter.frequency.setTargetAtTime(900-e*450,n,.2)}crunch(t=1,e=0){if(!this.ctx)return;const n=this.ctx,i=n.currentTime,r=this.noiseSrc(!1);r.playbackRate.value=.7+Math.random()*.6;const o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=1400+Math.random()*1400,o.Q.value=.9;const a=n.createGain();a.gain.setValueAtTime(0,i);const l=5+Math.floor(Math.random()*4);for(let c=0;c<l;c++){const h=i+c*.012+Math.random()*.006;a.gain.setValueAtTime(t*(.5+Math.random()*.6)*(1-c/l),h)}if(a.gain.exponentialRampToValueAtTime(1e-4,i+.14),e){const c=n.createStereoPanner();c.pan.value=e,r.connect(o).connect(a).connect(c).connect(this.sfx)}else r.connect(o).connect(a).connect(this.sfx);r.start(i,Math.random()*1.5,.16)}thump(t=.5){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(170-t*60,n),i.frequency.exponentialRampToValueAtTime(48,n+.3);const r=e.createGain();r.gain.setValueAtTime(.7,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.35),i.connect(r).connect(this.sfx),i.start(n),i.stop(n+.4);const o=this.noiseSrc(!1),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const l=e.createGain();l.gain.setValueAtTime(.5,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.25),o.connect(a).connect(l).connect(this.sfx),o.start(n,0,.3),this.crunch(.8)}pop(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(520+Math.random()*120,e),n.frequency.exponentialRampToValueAtTime(980,e+.06);const i=t.createGain();i.gain.setValueAtTime(.25,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.12),n.connect(i).connect(this.sfx),n.start(e),n.stop(e+.15)}chime(t="pet"){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t==="done"?[72,76,79,84]:[79+(Math.random()<.5?0:2),84]).forEach((r,o)=>{const a=e.createOscillator();a.type="triangle",a.frequency.value=Ui(r);const l=e.createGain(),c=n+o*(t==="done"?.09:.07);l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(.16,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+1.2),a.connect(l).connect(this.sfx),a.start(c),a.stop(c+1.3)})}tick(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.frequency.value=1300;const i=t.createGain();i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.04),n.connect(i).connect(this.sfx),n.start(e),n.stop(e+.05)}countBeep(t=!1){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createOscillator();i.type="triangle",i.frequency.value=Ui(t?84:76);const r=e.createGain();r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.12,n+.01),r.gain.exponentialRampToValueAtTime(1e-4,n+(t?1.4:.45)),i.connect(r).connect(this.sfx),i.start(n),i.stop(n+1.5)}twinkle(t=0,e=1){if(!this.ctx)return;const n=this.ctx,i=n.currentTime,r=Ro[t%Ro.length]+(t%12>=6?12:0);for(const[o,a]of[[1,.07],[2.01,.025]]){const l=n.createOscillator();l.type="sine",l.frequency.value=Ui(r)*o;const c=n.createGain();c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(a*e,i+.008),c.gain.exponentialRampToValueAtTime(1e-4,i+1.6),l.connect(c).connect(this.sfx),l.start(i),l.stop(i+1.7)}}schedule(){const t=this.ctx,e=60/72;for(;this.nextBeat<t.currentTime+.25;)this.playBeat(this.beat,this.nextBeat,e),this.nextBeat+=e,this.beat++}playBeat(t,e,n){const i=Math.floor(t/4)%ku.length,r=t%4,o=n*.58,a=ku[i];if(r===0&&(this.ep(a,e,n*3.2,.11),this.bass(Bu[i],e,n*1.6),this.kick(e)),r===1&&this.ep(a.slice(1,4),e+o,n*1.2,.06),r===2&&(this.bass(Bu[i]+(Math.random()<.3?7:0),e,n*1.2),this.kick(e+o*0)),(r===1||r===3)&&this.rim(e),this.hat(e+o,.5),Math.random()<.45&&this.hat(e,.25),Math.random()<.32){const l=Ro[Math.floor(Math.random()*Ro.length)];this.bell(l,e+(Math.random()<.5?0:o),n*2)}}ep(t,e,n,i){const r=this.ctx,o=(Math.random()-.5)*8;for(const a of t){const l=Ui(a),c=r.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(i,e+.015),c.gain.exponentialRampToValueAtTime(i*.35,e+.6),c.gain.exponentialRampToValueAtTime(1e-4,e+n);for(const[h,d,f]of[[1,1,"sine"],[2,.18,"sine"],[3,.05,"triangle"]]){const u=r.createOscillator();u.type=f,u.frequency.value=l*h,u.detune.value=o+(Math.random()-.5)*4;const m=r.createGain();m.gain.value=d,u.connect(m).connect(c),u.start(e),u.stop(e+n+.05)}c.connect(this.bgm)}}bass(t,e,n){const i=this.ctx,r=i.createOscillator();r.type="sine",r.frequency.value=Ui(t);const o=i.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.32,e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o).connect(this.bgm),r.start(e),r.stop(e+n+.05)}bell(t,e,n){const i=this.ctx,r=i.createOscillator();r.type="triangle",r.frequency.value=Ui(t);const o=i.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.05,e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o).connect(this.bgm),r.start(e),r.stop(e+n+.05)}kick(t){const e=this.ctx,n=e.createOscillator();n.frequency.setValueAtTime(110,t),n.frequency.exponentialRampToValueAtTime(42,t+.18);const i=e.createGain();i.gain.setValueAtTime(.42,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.28),n.connect(i).connect(this.bgm),n.start(t),n.stop(t+.3)}rim(t){const e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=1800,i.Q.value=1.2;const r=e.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.12),n.connect(i).connect(r).connect(this.bgm),n.start(t,Math.random(),.15)}hat(t,e){const n=this.ctx,i=this.noiseSrc(!1),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=7500;const o=n.createGain();o.gain.setValueAtTime(.05*e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.05),i.connect(r).connect(o).connect(this.bgm),i.start(t,Math.random(),.06)}toll(t=1){if(!this.ctx)return;const e=this.ctx,n=196,i=[[.5,.5,5],[1,.8,4],[1.2,.45,3],[1.5,.3,2.4],[2,.4,2],[2.6,.12,1.2]];for(let r=0;r<t;r++){const o=e.currentTime+.05+r*2.6;for(const[a,l,c]of i){const h=e.createOscillator();h.frequency.value=n*a;const d=e.createGain();d.gain.setValueAtTime(0,o),d.gain.linearRampToValueAtTime(l*.07,o+.012),d.gain.exponentialRampToValueAtTime(1e-4,o+c),h.connect(d).connect(this.amb),h.start(o),h.stop(o+c+.1)}}}chirp(t=1,e=0){if(!this.ctx)return;const n=this.ctx,i=n.createStereoPanner();i.pan.value=e,i.connect(this.sfx);for(let r=0;r<6;r++){const o=n.currentTime+r*.07+Math.random()*.05,a=n.createOscillator(),l=3200+Math.random()*1800;a.frequency.setValueAtTime(l,o),a.frequency.exponentialRampToValueAtTime(l*1.5,o+.03),a.frequency.exponentialRampToValueAtTime(l*.8,o+.07);const c=n.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(.13*t,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+.08),a.connect(c).connect(i),a.start(o),a.stop(o+.1)}}hello(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime;[76,81].forEach((n,i)=>{const r=t.createOscillator();r.type="sine",r.frequency.value=Ui(n);const o=t.createGain(),a=e+i*.12;o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.07,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+.9),r.connect(o).connect(this.sfx),r.start(a),r.stop(a+1)})}dispose(){clearInterval(this.timer),this.ctx?.close()}}const nM=["시발","씨발","씨빨","ㅅㅂ","ㅆㅂ","병신","ㅂㅅ","좆","존나","ㅈㄴ","개새","새끼","썅","섹스","보지","자지","꼬추","고추","불알","야동","느금","니애미","애미","애비","창녀","걸레","한남","한녀","틀딱","급식충","일베","메갈","fuck","shit","sex","dick","pussy","cock","bitch"];function zu(s){return s.replace(/\s+/g," ").trim()}function Ws(s){const t=s.toLowerCase().replace(/[\s.\-_*~!?,·ㆍ]/g,"");return nM.some(e=>t.includes(e))}const Ss=.14,aa=[.95,1.4,1.8],wc=aa[aa.length-1];function iM(s){return aa[Math.min(aa.length-1,Math.max(0,s-1))]}const zf=3,la=12,Vo=30,sM=1,rM=.4,oM=10,aM=16,Ra=6e4,Hf=60*Ra,lM=3*Hf,Vf=4*Ra,cM=24*Hf,Go=20*Ra,hM=45*Ra,uM=3,dM=160,fM=260,pM=45,Hu=pM-1.2,bc=[{id:"stone",label:"돌멩이",icon:"🪨"},{id:"coal",label:"숯",icon:"⬛"},{id:"button",label:"단추",icon:"🔴"},{id:"berry",label:"빨간 열매",icon:"🍒"},{id:"leaf",label:"나뭇잎",icon:"🍃"},{id:"tangerine",label:"귤",icon:"🍊"},{id:"pinecone",label:"솔방울",icon:"🌰"}],Gf=[{id:"carrot",label:"당근"},{id:"chili",label:"고추"},{id:"pinecone",label:"솔방울"},{id:"tangerine",label:"귤"},{id:null,label:"없음"}],Wf=[{id:"branch",label:"나뭇가지"},{id:"mitten",label:"벙어리장갑"},{id:"broom",label:"빗자루"},{id:null,label:"없음"}],mM=["내림","쫙","만세"],Sc=[{id:"beanie",label:"털모자",colorable:!0},{id:"bucket",label:"양동이",colorable:!1},{id:"santa",label:"산타모자",colorable:!1},{id:"pot",label:"냄비",colorable:!1},{id:"earmuffs",label:"귀마개",colorable:!0},{id:"crown",label:"왕관",colorable:!1},{id:"firstsnow",label:"첫눈 털모자",colorable:!1,firstSnow:!0},{id:null,label:"없음",colorable:!1}],Xf=[{id:"scarf",label:"목도리"},{id:"tie",label:"넥타이"},{id:"lanyard",label:"사원증"},{id:null,label:"없음"}],qf=[{id:"coffee",label:"커피",icon:"☕"},{id:"fishbread",label:"붕어빵",icon:"🐟"},{id:"laptop",label:"노트북",icon:"💻"},{id:"lightstick",label:"응원봉",icon:"🪄"},{id:"bouquet",label:"꽃다발",icon:"💐"},{id:"phone",label:"핸드폰",icon:"📱"},{id:null,label:"없음",icon:""}],Yf=[{id:"white",label:"하얀 눈"},{id:"dirty",label:"흙 섞인 눈"},{id:"coal",label:"연탄재 눈"}],ah=[{id:"duck",label:"오리",icon:""},{id:"bear",label:"곰",icon:""},{id:"heart",label:"하트",icon:""}],Ke=["#e0574f","#2f4a7a","#e6b33a","#3f8a5a","#f29bb3","#f3f1ea","#2a2a2a"];function lh(){return{rotY:0,tilt:0,snow:"white",stuck:[],nose:null,arms:null,armPose:1,hat:null,hatColor:Ke[0],neck:null,neckColor:Ke[1],held:null,name:"",sign:""}}function $f(s,t,e,n,i,r=Date.now()){return{...lh(),id:s,balls:[i],pos:n,maker:t,owner:e,crew:[e],pets:0,createdAt:r,meltAt:r+Go,done:!1}}function ch(s){const t=[];let e=s[0]*.86;t.push(e);for(let n=1;n<s.length;n++)e+=s[n-1]*.78+s[n]*.78,t.push(e);return t}function Kf(s,t){return t>s*sM+.001?"big":t<s*rM?"small":"ok"}const Ni=(s,t,e,n)=>{const i=typeof s=="number"&&Number.isFinite(s)?s:n;return Math.min(e,Math.max(t,i))},mi=(s,t,e)=>t.includes(s)?s:e,Oi=s=>s.map(t=>t.id),Vu=(s,t)=>Ke.includes(s)?s:t,ca=(s,t)=>(typeof s=="string"?s:"").replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,t);function gM(s,t,e){if(!s||typeof s!="object")return null;const n=s,i=Array.isArray(n.stuck)?n.stuck.slice(0,Vo):[],r=[];for(const c of i){if(!c||typeof c!="object")continue;const h=c,d=mi(h.id,Oi(bc),null);if(!d)continue;const f=Math.floor(Ni(h.b,0,t-1,0)),u=Array.isArray(h.d)?h.d:[],m=[Ni(u[0],-1,1,0),Ni(u[1],-1,1,0),Ni(u[2],-1,1,1)],_=Math.hypot(...m)||1;r.push({id:d,b:f,d:[m[0]/_,m[1]/_,m[2]/_],rot:Ni(h.rot,-20,20,0)})}let o=mi(n.hat,Oi(Sc),null);o==="firstsnow"&&!e&&(o=null);const a=ca(n.name,oM),l=ca(n.sign,aM);return{rotY:Ni(n.rotY,-100,100,0),tilt:Ni(n.tilt,-la,la,0),snow:mi(n.snow,Oi(Yf),"white"),stuck:r,nose:mi(n.nose,Oi(Gf),null),arms:mi(n.arms,Oi(Wf),null),armPose:mi(n.armPose,[0,1,2],1),hat:o,hatColor:Vu(n.hatColor,Ke[0]),neck:mi(n.neck,Oi(Xf),null),neckColor:Vu(n.neckColor,Ke[1]),held:mi(n.held,Oi(qf),null),name:Ws(a)?"":a,sign:Ws(l)?"":l}}function ha(s){const t=lh();for(const e of Object.keys(t))t[e]=s[e];return t}function Ec(s,t){return typeof s=="number"&&typeof t=="number"&&Math.abs(s)<=Hu+.5&&Math.abs(t)<=Hu+.5}const Gu=new Map;function yt(s,t){let e=Gu.get(s);return e||(e=t(),Gu.set(s,e)),e}const Wu=new Map;function j(s,t=.85,e=0,n){const i=`${s}|${t}|${e}|${n??""}`;let r=Wu.get(i);return r||(r=Zi(new ze({color:s,roughness:t,metalness:e,flatShading:!0})),n&&(r.emissive=new zt(n),r.emissiveIntensity=1.2),Wu.set(i,r)),r}function Mt(s,t){const e=new te(s,t);return e.castShadow=!0,e.receiveShadow=!0,e}function _M(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xu(s,t){return"#"+new zt(s).lerp(new zt("#ffffff"),t).getHexString()}const hh=Zi(new ze({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0}));function uh(s){return yt("snow-"+s,()=>{const t=new Te(1,2),e=t.attributes.position.count,n=new Float32Array(e*3),i=_M(s==="white"?7:s==="dirty"?13:29);for(let r=0;r<e/3;r++){const o=i();let a;if(s==="white"){const l=.9+o*.1;a=[l*.965,l*.98,l]}else if(s==="dirty")a=o<.3?[.6+o*.3,.53+o*.25,.45+o*.2]:[.88+o*.07,.86+o*.07,.82+o*.06];else{const l=.5+o*.18;a=o<.16?[.22,.21,.21]:[l,l,l*1.03]}for(let l=0;l<3;l++)n.set(a,(r*3+l)*3)}return t.setAttribute("color",new We(n,3)),t})}function vM(s){switch(s){case"stone":return Mt(yt("st-stone",()=>new Qc(.045,0)),j("#2d2d31",.7));case"coal":return Mt(yt("st-coal",()=>new It(.075,.06,.05).rotateZ(.35)),j("#17171a",.95));case"button":return Mt(yt("st-button",()=>new Nt(.042,.042,.024,10).rotateX(Math.PI/2)),j("#d9534f",.5));case"berry":return Mt(yt("st-berry",()=>new Te(.03,1)),j("#c0262d",.4));case"leaf":return Mt(yt("st-leaf",()=>new Te(1,1).scale(.1,.026,.02)),j("#5f7a32",.8));case"tangerine":return Mt(yt("st-tang",()=>new Te(.05,1).scale(1,1,.65)),j("#ff9b3d",.6));case"pinecone":return Mt(yt("st-pine",()=>new Be(.036,.085,6).rotateX(Math.PI/2).translate(0,0,.025)),j("#7a4f2a",.9))}}function xM(s){switch(s){case"carrot":return Mt(yt("n-carrot",()=>new Be(.055,.3,7).rotateX(Math.PI/2).translate(0,0,.13)),j("#f07f2a",.7));case"chili":{const t=new kt;return t.add(Mt(yt("n-chili",()=>new Be(.042,.26,6).rotateX(Math.PI/2).translate(0,0,.13)),j("#d8322b",.45))),t.add(Mt(yt("n-chili-cap",()=>new Nt(.03,.045,.04,6).rotateX(Math.PI/2)),j("#3d7a2a"))),t}case"pinecone":return Mt(yt("n-pine",()=>new Be(.065,.15,7).rotateX(Math.PI/2).translate(0,0,.06)),j("#7a4f2a",.9));case"tangerine":return Mt(yt("n-tang",()=>new Te(.075,1).translate(0,0,.03)),j("#ff9b3d",.6))}}function yM(s,t){const e=new kt,n=j("#5a3a26",.9),i=()=>{e.add(Mt(yt("a-main",()=>new Nt(.016,.03,.82,5).translate(0,.41,0)),n));const r=Mt(yt("a-twig1",()=>new Nt(.009,.015,.24,4).translate(0,.12,0)),n);r.position.y=.58,r.rotation.z=.65,e.add(r);const o=Mt(yt("a-twig2",()=>new Nt(.008,.013,.18,4).translate(0,.09,0)),n);o.position.y=.7,o.rotation.z=-.55,e.add(o)};if(s==="branch")i();else if(s==="mitten"){e.add(Mt(yt("a-main",()=>new Nt(.016,.03,.82,5).translate(0,.41,0)),n));const r=Mt(yt("a-mitt",()=>new Te(.08,1).scale(1,1.25,.75)),j("#d94a4a",.95));r.position.y=.84,e.add(r);const o=Mt(yt("a-thumb",()=>new Te(.035,0)),j("#d94a4a",.95));o.position.set(.07,.8,0),e.add(o);const a=Mt(yt("a-cuff",()=>new Nt(.07,.07,.05,8)),j("#f3f1ea",1));a.position.y=.74,e.add(a)}else if(s==="broom")if(t>0){e.add(Mt(yt("a-handle",()=>new Nt(.022,.022,1.2,6).translate(0,.6,0)),j("#c49152",.7)));const r=Mt(yt("a-bristle",()=>new Nt(.06,.17,.36,8).translate(0,.18,0)),j("#d9b25f",1));r.position.y=1.15,e.add(r);const o=Mt(yt("a-btie",()=>new Nt(.065,.065,.04,8)),j("#b33a2e",.8));o.position.y=1.2,e.add(o)}else i();return e}function MM(s,t){const e=new kt;switch(s){case"beanie":{e.add(Mt(yt("h-dome",()=>new Ue(.34,12,6,0,Math.PI*2,0,Math.PI/2)),j(t,.95)));const n=Mt(yt("h-band",()=>new Nt(.355,.36,.11,14)),j(Xu(t,.25),.95));n.position.y=.03,e.add(n);const i=Mt(yt("h-pom",()=>new Te(.09,1)),j(Xu(t,.6),1));i.position.y=.38,e.add(i),e.position.y=-.08;break}case"bucket":{const n=j("#8a9bb0",.4,.5);e.add(Mt(yt("h-bucket",()=>new Nt(.24,.31,.36,10).translate(0,.18,0)),n));const i=Mt(yt("h-rim",()=>new En(.31,.02,5,14).rotateX(Math.PI/2)),n);e.add(i),e.rotation.z=.2,e.position.y=-.04;break}case"santa":{const n=new kt;n.add(Mt(yt("h-santa",()=>new Be(.3,.62,10).translate(0,.31,0)),j("#d33a3a",.9)));const i=Mt(yt("h-pom",()=>new Te(.09,1)),j("#f7f7f2",1));i.position.y=.62,n.add(i),n.rotation.z=-.38,e.add(n),e.add(Mt(yt("h-sband",()=>new En(.3,.07,6,14).rotateX(Math.PI/2)),j("#f7f7f2",1))),e.position.y=0;break}case"pot":{const n=j("#c9ccd1",.35,.7);e.add(Mt(yt("h-pot",()=>new Nt(.3,.3,.22,14).translate(0,.11,0)),n));for(const i of[-1,1]){const r=Mt(yt("h-poth",()=>new It(.12,.04,.07)),j("#2a2a2a",.6));r.position.set(i*.35,.16,0),e.add(r)}e.position.y=-.02;break}case"earmuffs":{e.add(Mt(yt("h-muffband",()=>new En(.4,.025,5,16,Math.PI)),j("#3a3a3f",.6)));for(const n of[-1,1]){const i=Mt(yt("h-muff",()=>new Te(.12,1).scale(.7,1,1)),j(t,1));i.position.set(n*.4,0,0),e.add(i)}e.position.y=-.2;break}case"crown":{const n=j("#f2c14e",.3,.6);e.add(Mt(yt("h-crown",()=>new Nt(.22,.24,.12,8).translate(0,.06,0)),n));for(let r=0;r<8;r++){const o=r/8*Math.PI*2,a=Mt(yt("h-cspike",()=>new Be(.045,.13,4).translate(0,.065,0)),n);a.position.set(Math.cos(o)*.21,.12,Math.sin(o)*.21),e.add(a)}const i=Mt(yt("st-berry",()=>new Te(.03,1)),j("#2f6fd6",.3,.2));i.position.set(0,.06,.235),e.add(i),e.position.y=-.02;break}case"firstsnow":{e.add(Mt(yt("h-dome",()=>new Ue(.34,12,6,0,Math.PI*2,0,Math.PI/2)),j("#cfe3ff",.9)));const i=Mt(yt("h-band",()=>new Nt(.355,.36,.11,14)),j("#ffffff",.95));i.position.y=.03,e.add(i);const r=Mt(yt("h-pom",()=>new Te(.09,1)),j("#ffffff",.6,0,"#bfe0ff"));r.position.y=.38,e.add(r);const o=new kt;for(let a=0;a<3;a++){const l=Mt(yt("h-flake",()=>new It(.16,.022,.02)),j("#5b8def",.5,0,"#5b8def"));l.rotation.z=a*Math.PI/3,o.add(l)}o.position.set(0,.17,.3),o.rotation.x=-.5,e.add(o),e.position.y=-.08;break}}return e}function wM(s){const t=new kt;switch(s){case"coffee":{t.add(Mt(yt("hd-cup",()=>new Nt(.075,.058,.2,10)),j("#fbfaf6",.6)));const e=Mt(yt("hd-sleeve",()=>new Nt(.077,.068,.08,10)),j("#9b6b43",.9));t.add(e);const n=Mt(yt("hd-lid",()=>new Nt(.08,.08,.03,10)),j("#fbfaf6",.5));n.position.y=.11,t.add(n);break}case"fishbread":{t.add(Mt(yt("hd-fish",()=>new Te(1,1).scale(.17,.1,.045)),j("#d9933d",.75)));const e=Mt(yt("hd-tail",()=>new Be(.08,.12,4).rotateZ(Math.PI/2).scale(1,1,.4)),j("#c98232",.75));e.position.x=-.2,t.add(e);const n=Mt(yt("hd-feye",()=>new Te(.014,0)),j("#5a3517",.7));n.position.set(.1,.025,.045),t.add(n),t.rotation.z=.5;break}case"laptop":{const e=j("#b8bec8",.35,.5);t.add(Mt(yt("hd-lbase",()=>new It(.34,.02,.24)),e));const n=new kt;n.add(Mt(yt("hd-lscr",()=>new It(.34,.24,.015).translate(0,.12,0)),e));const i=Mt(yt("hd-lglow",()=>new Fe(.3,.2).translate(0,.12,.009)),j("#9fd0ff",.4,0,"#7fb6ee"));n.add(i),n.position.z=-.12,n.rotation.x=-.3,t.add(n),t.rotation.y=Math.PI,t.position.y=-.05;break}case"lightstick":{t.add(Mt(yt("hd-lsh",()=>new Nt(.02,.026,.24,6)),j("#2a2d36",.5)));const e=Mt(yt("hd-lsg",()=>new Te(.075,1)),j("#ffd6f3",.3,0,"#ff7ad9"));e.position.y=.17,t.add(e);break}case"bouquet":{t.add(Mt(yt("hd-wrap",()=>new Be(.11,.28,6).rotateX(Math.PI)),j("#d8c3a5",.9)));const e=["#e0574f","#f29bb3","#f2c14e","#ffffff","#e0574f"];e.forEach((n,i)=>{const r=Mt(yt("hd-flower",()=>new Te(.05,0)),j(n,.8)),o=i/e.length*Math.PI*2;r.position.set(Math.cos(o)*.06,.16+i%2*.03,Math.sin(o)*.06),t.add(r)});break}case"phone":{t.add(Mt(yt("hd-phone",()=>new It(.09,.17,.014)),j("#22252c",.4)));const e=Mt(yt("hd-pscr",()=>new Fe(.078,.15).translate(0,0,.008)),j("#cfe6ff",.4,0,"#6fa8ff"));t.add(e),t.rotation.x=-.4;break}}return t}function bM(s){const t=new kt,e=(i,r,o)=>{const a=Mt(uh("white"),hh);return a.scale.set(i,r,o),a},n=()=>Mt(yt("mold-eye",()=>new Te(.014,0)),j("#2d2d31",.7));if(s==="duck"){const i=e(.13,.1,.17);i.position.y=.09,t.add(i);const r=e(.085,.085,.085);r.position.set(0,.21,.1),t.add(r);const o=e(.04,.02,.05);o.position.set(0,.2,.19),t.add(o);const a=e(.05,.04,.05);a.position.set(0,.15,-.15),t.add(a);for(const l of[-1,1]){const c=n();c.position.set(l*.04,.235,.165),t.add(c)}}else if(s==="bear"){const i=e(.12,.1,.11);i.position.y=.09,t.add(i);const r=e(.1,.09,.09);r.position.set(0,.24,.02),t.add(r);for(const a of[-1,1]){const l=e(.035,.035,.025);l.position.set(a*.07,.32,.01),t.add(l);const c=n();c.position.set(a*.035,.26,.105),t.add(c)}const o=Mt(yt("mold-nose",()=>new Te(.016,0)),j("#2d2d31",.7));o.position.set(0,.23,.115),t.add(o)}else{const i=new bf;i.moveTo(0,-.12),i.bezierCurveTo(.02,-.07,.15,-.02,.15,.06),i.bezierCurveTo(.15,.13,.06,.15,0,.08),i.bezierCurveTo(-.06,.15,-.15,.13,-.15,.06),i.bezierCurveTo(-.15,-.02,-.02,-.07,0,-.12);const r=Mt(yt("mold-heart",()=>new nh(i,{depth:.06,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:6}).translate(0,0,-.03)),j("#f7f9fd",.95));r.position.y=.13,r.rotation.x=-.15,t.add(r)}return t}function _l(s,t,e){const n=se.clamp((e-s)/t,-.95,.95),i=Math.sqrt(1-n*n);return{pos:new E(0,e,i*t),up:new E(0,i,-n)}}function SM(s){const t=document.createElement("canvas");t.width=512,t.height=220;const e=t.getContext("2d");e.fillStyle="#3b2716",e.textAlign="center",e.textBaseline="middle";const n=l=>`800 ${l}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;let i=[s],r=84;for(e.font=n(r);e.measureText(s).width>470&&r>56;)e.font=n(r-=4);if(e.measureText(s).width>470){const l=s.indexOf(" ",Math.floor(s.length/2)-3),c=l>0&&l<s.length-1?l:Math.ceil(s.length/2);for(i=[s.slice(0,c).trim(),s.slice(c).trim()],r=70,e.font=n(r);Math.max(...i.map(h=>e.measureText(h).width))>470&&r>30;)e.font=n(r-=4)}const o=r*1.12;i.forEach((l,c)=>e.fillText(l,256,110+(c-(i.length-1)/2)*o));const a=new $e(t);return a.colorSpace=be,a.anisotropy=4,a}function EM(s){const t=new kt,e=j("#7a5535",.9);t.add(Mt(yt("sg-post",()=>new Nt(.045,.05,1.15,5).translate(0,.575,0)),e));const n=Mt(yt("sg-board",()=>new It(1.15,.5,.06)),j("#c99a64",.85));n.position.y=1.08,t.add(n);const i=Mt(yt("sg-cap",()=>new It(1.18,.06,.1)),j("#f4f7fb",1));i.position.y=1.35,t.add(i);const r=SM(s),o=new te(yt("sg-plane",()=>new Fe(1.08,.464)),new ze({map:r,transparent:!0,roughness:1}));return o.position.set(0,1.08,.032),t.add(o),{group:t,dispose(){r.dispose(),o.material.dispose()}}}const Co=new E(0,1,0),qu=new E(0,0,1);function TM(s){return Math.pow(s/.4,.6)}function Yu(s,t){const e=new kt;e.position.set(s.pos[0],0,s.pos[1]),e.rotation.y=s.rotY;const n=new kt;n.rotation.z=se.degToRad(s.tilt),e.add(n);const i=ch(s.balls),r=s.balls.map((u,m)=>{const _=Mt(uh(s.snow),hh);return _.scale.setScalar(u),_.position.y=i[m],t?.[m]&&_.quaternion.copy(t[m]),_.userData.ballIndex=m,n.add(_),_}),o=s.balls.length,a=o-1,l=s.balls[a],c=i[a],h=l/.4;let d=c+l;const f=[];for(const u of s.stuck){if(u.b>=o)continue;const m=s.balls[u.b],_=new E(...u.d).normalize(),g=vM(u.id);g.scale.setScalar(TM(m)),g.position.copy(_).multiplyScalar(m*.96),g.position.y+=i[u.b],g.quaternion.setFromUnitVectors(qu,_),g.rotateZ(u.rot),n.add(g)}if(o>=2){if(s.nose){const u=xM(s.nose),m=new E(0,-.06,1).normalize();u.scale.setScalar(h),u.position.copy(m).multiplyScalar(l*.93),u.position.y+=c,u.quaternion.setFromUnitVectors(qu,m),n.add(u)}if(s.arms){const u=o-2,m=s.balls[u],_=[-.6,.12,.95][s.armPose],g=s.arms==="broom"?-1:1;for(const p of[-1,1]){const y=yM(s.arms,p);if(y.scale.setScalar(Math.max(.75,m/.6)),y.position.set(p*m*.88,i[u]+m*.22,0),y.quaternion.setFromUnitVectors(Co,new E(p*Math.cos(_),Math.sin(_),.1).normalize()),s.held&&p===g){const x=wM(s.held);x.position.y=s.arms==="mitten"?.88:.8,x.quaternion.copy(y.quaternion).invert().multiply(x.quaternion),x.position.z=.04,y.add(x)}n.add(y)}}if(s.neck){const u=c-l*.8,m=o-2,_=s.balls[m],g=i[m];if(s.neck==="scarf"){const p=new kt;p.add(Mt(yt("nk-scarf",()=>new En(.29,.075,6,16).rotateX(Math.PI/2)),j(s.neckColor,1)));const y=Mt(yt("nk-tail",()=>new It(.13,.38,.05)),j(s.neckColor,1));y.position.set(.14,-.18,.27),y.rotation.set(-.25,0,.22),p.add(y),p.scale.setScalar(h),p.position.y=u,n.add(p)}else if(s.neck==="tie"){const p=u-.03*h,y=_l(g,_,p),x=Mt(yt("nk-knot",()=>new It(.09,.08,.05)),j(s.neckColor,.6));x.scale.setScalar(h),x.position.copy(y.pos),x.quaternion.setFromUnitVectors(Co,y.up),n.add(x);const v=p-.22*h,T=_l(g,_,v),A=Mt(yt("nk-blade",()=>new Nt(.035,.075,.36,4).rotateY(Math.PI/4).scale(1,1,.35)),j(s.neckColor,.6));A.scale.setScalar(h),A.position.copy(T.pos),A.quaternion.setFromUnitVectors(Co,T.up.clone().negate()),n.add(A)}else{const p=Mt(yt("nk-strap",()=>new En(.28,.014,4,18).rotateX(Math.PI/2)),j(s.neckColor,.7));p.scale.setScalar(h),p.position.y=u-.02,n.add(p);const y=g+_*.3,x=_l(g,_,y),v=new kt;v.add(Mt(yt("nk-card",()=>new It(.17,.23,.02)),j("#fbfbf7",.6)));const T=Mt(yt("nk-cardh",()=>new It(.17,.06,.022)),j(s.neckColor,.6));T.position.y=.085,v.add(T);const A=Mt(yt("nk-photo",()=>new It(.06,.07,.023)),j("#9fb4cc",.6));A.position.y=0,v.add(A),v.scale.setScalar(Math.max(h,_/.6)),v.position.copy(x.pos).addScaledVector(new E(0,0,1),.01),v.quaternion.setFromUnitVectors(Co,x.up),n.add(v)}}if(s.hat){const u=MM(s.hat,s.hatColor);u.scale.setScalar(h);const m=u.position.y;u.position.y=c+l*.78+m*h,n.add(u),d+=.45*h}}if(s.sign){const u=EM(s.sign);u.group.position.set(s.balls[0]+.6,0,.35),u.group.rotation.y=-.35,e.add(u.group),f.push(u.dispose)}return{root:e,body:n,balls:r,centers:i,height:d,dispose(){f.forEach(u=>u())}}}const K=s=>document.getElementById(s);let $u=0;function ue(s,t=2200,e){const n=K("toast");n.textContent=s,n.classList.toggle("wish-walk-hint",e==="wish-walk-hint"),n.classList.add("on"),clearTimeout($u),$u=window.setTimeout(()=>n.classList.remove("on"),t)}let Ku="";function AM(s,t){const e=s.map(i=>i.id+i.label).join("|");if(e===Ku)return;Ku=e;const n=K("actions");n.innerHTML="";for(const i of s){const r=document.createElement("button");r.className="act"+(i.main?" main":""),r.textContent=i.label,r.addEventListener("click",o=>{o.stopPropagation(),t(i.id)}),n.appendChild(r)}}function ju(s){const t=K("meter");s===null?t.hidden=!0:(t.hidden=!1,t.textContent=s)}const RM=[{id:"stick",label:"붙이기"},{id:"nose",label:"코"},{id:"arms",label:"팔"},{id:"held",label:"들기"},{id:"hat",label:"모자"},{id:"neck",label:"목"},{id:"snow",label:"모양"},{id:"name",label:"이름"}],Zu=Math.PI/9;class CM{constructor(t){this.game=t;const e=K("ed-tabs");for(const n of RM){const i=document.createElement("button");i.className="tab",i.textContent=n.label,i.dataset.tab=n.id,i.addEventListener("click",()=>{this.game.sound.tick(),this.tab=n.id,this.render()}),e.appendChild(i)}K("ed-close").addEventListener("click",()=>this.close()),K("ed-done").addEventListener("click",()=>this.finish())}game;ent=null;tab="stick";item="stone";signTimer=0;syncTimer=0;get isOpen(){return this.ent!==null}editingId(){return this.ent?.data.id??null}forceClose(t){this.ent&&(ue(t),this.close())}sync(t=!1){const e=this.ent;if(!e)return;clearTimeout(this.syncTimer);const n=()=>this.game.net.send({t:"deco",id:e.data.id,deco:ha(e.data)});t?n():this.syncTimer=window.setTimeout(n,250)}open(t){this.ent=t,this.game.mode="decorating",this.game.closeCard(),K("editor").hidden=!1,K("hud").hidden=!0,this.game.player.group.visible=!1,this.tab=t.data.stuck.length===0?"stick":this.tab,this.render();const e=t.built.height,n=new E(t.data.pos[0],e*.55,t.data.pos[1]),i=new E(Math.sin(t.data.rotY),0,Math.cos(t.data.rotY)),r=Math.max(3.2,e*1.5+1.8),o=n.clone().add(new E(0,-.25-e*.15,0));this.game.flyTo(n.clone().addScaledVector(i,r).add(new E(0,e*.2+.3,0)),o)}close(t){this.ent&&(t||this.sync(!0),clearTimeout(this.syncTimer),this.ent=null,K("editor").hidden=!0,K("hud").hidden=!1,this.game.player.group.visible=!0,this.game.mode="walk",t?this.game.photoPose(t):this.game.returnCamera())}finish(){const t=this.ent;if(!t)return;const e=t.data;if(e.name=zu(e.name)||`${e.maker||"익명"}의 눈사람`,e.sign=zu(e.sign),Ws(e.name)||Ws(e.sign)){ue("쓸 수 없는 말이 있어요"),this.tab="name",this.render();return}this.game.net.send({t:"finish",id:e.id,deco:ha(e)}),e.done=!0,e.createdAt=this.game.net.now(),this.game.rebuild(t),this.game.onEvent("finish"),this.game.refreshCount(),this.game.sound.chime("done");const n=new E(e.pos[0],t.built.height,e.pos[1]);this.game.fx.puff(n,30,1.6),this.game.fx.hearts(n,5),t.wobbleV=1.6,this.close(t),ue(`${e.name} 완성`,2500),this.game.openCard(t)}handleClick(t){const e=this.ent;if(!e)return;const n=t.intersectObjects(e.built.balls,!1)[0];if(!n)return;this.tab!=="stick"&&(this.tab="stick",this.render());const i=e.data;if(i.stuck.length>=Vo){ue(`${Vo}개까지 붙일 수 있어요`);return}const r=n.object.userData.ballIndex,o=e.built.body.worldToLocal(n.point.clone());o.y-=ch(i.balls)[r],o.normalize(),i.stuck.push({id:this.item,b:r,d:[o.x,o.y,o.z],rot:0}),this.game.rebuild(e),this.game.sound.pop(),this.renderStickInfo(),this.sync()}render(){for(const l of K("ed-tabs").querySelectorAll(".tab"))l.classList.toggle("on",l.dataset.tab===this.tab);const t=K("ed-body");t.innerHTML="";const e=this.ent;if(!e)return;const n=e.data,i=()=>{this.game.rebuild(e),this.game.sound.pop(),this.render(),this.sync()},r=(l,c,h)=>{const d=document.createElement("div");d.className="opts";for(const f of l){const u=document.createElement("button");u.className="opt"+(f.id===c?" on":""),u.textContent=f.label,u.addEventListener("click",()=>h(f.id)),d.appendChild(u)}return d},o=(l,c)=>{const h=document.createElement("div");h.className="row",h.innerHTML='<span class="lbl">색</span>';const d=document.createElement("div");d.className="swatches";for(const f of Ke){const u=document.createElement("button");u.className="swatch"+(f===l?" on":""),u.style.background=f,u.addEventListener("click",()=>c(f)),d.appendChild(u)}return h.appendChild(d),h},a=l=>{const c=document.createElement("p");c.className="tip",c.textContent="2단부터 달 수 있어요",t.appendChild(c)};switch(this.tab){case"stick":{t.appendChild(r(bc,this.item,f=>{this.item=f,this.render()}));const l=document.createElement("div");l.className="row";const c=(f,u)=>{const m=document.createElement("button");m.className="small-btn",m.textContent=f,m.addEventListener("click",u),l.appendChild(m)},h=()=>n.stuck[n.stuck.length-1];c("↺ 돌리기",()=>{h()&&(h().rot+=Zu,i())}),c("↻ 돌리기",()=>{h()&&(h().rot-=Zu,i())}),c("되돌리기",()=>{n.stuck.pop(),i()}),c("모두 떼기",()=>{n.stuck=[],i()}),t.appendChild(l);const d=document.createElement("p");d.className="tip",d.id="stick-info",t.appendChild(d),this.renderStickInfo();break}case"nose":if(n.balls.length<2)return a();t.appendChild(r(Gf,n.nose,l=>{n.nose=l,i()}));break;case"arms":{if(n.balls.length<2)return a();if(t.appendChild(r(Wf,n.arms,l=>{n.arms=l,i()})),n.arms){const l=document.createElement("div");l.className="row",l.innerHTML='<span class="lbl">자세</span>',l.appendChild(r(mM.map((c,h)=>({id:h,label:c})),n.armPose,c=>{n.armPose=c,i()})),t.appendChild(l)}break}case"hat":{if(n.balls.length<2)return a();const l=this.game.weather.firstSnow;t.appendChild(r(Sc.filter(c=>!c.firstSnow||l),n.hat,c=>{n.hat=c,i()})),Sc.find(c=>c.id===n.hat)?.colorable&&t.appendChild(o(n.hatColor,c=>{n.hatColor=c,i()}));break}case"held":{if(n.balls.length<2)return a();if(!n.arms){const l=document.createElement("p");l.className="tip",l.textContent="팔을 먼저 달아 주세요",t.appendChild(l);break}t.appendChild(r(qf,n.held,l=>{n.held=l,i()}));break}case"neck":if(n.balls.length<2)return a();t.appendChild(r(Xf,n.neck,l=>{n.neck=l,i()})),n.neck&&t.appendChild(o(n.neckColor,l=>{n.neckColor=l,i()}));break;case"snow":{t.appendChild(r(Yf,n.snow,u=>{n.snow=u,i()}));const l=document.createElement("div");l.className="row",l.innerHTML='<span class="lbl">기울기</span>';const c=document.createElement("input");c.type="range",c.min=String(-la),c.max=String(la),c.value=String(n.tilt),c.addEventListener("input",()=>{n.tilt=Number(c.value),e.built.body.rotation.z=se.degToRad(n.tilt)}),c.addEventListener("change",()=>{this.game.rebuild(e),this.sync()}),l.appendChild(c),t.appendChild(l);const h=document.createElement("div");h.className="row",h.innerHTML='<span class="lbl">방향</span>';const d=document.createElement("input");d.type="range",d.min="-180",d.max="180";const f=n.rotY;d.value="0",d.addEventListener("input",()=>{n.rotY=f+se.degToRad(Number(d.value)),e.built.root.rotation.y=n.rotY}),d.addEventListener("change",()=>this.sync()),h.appendChild(d),t.appendChild(h);break}case"name":{const l=(c,h,d,f,u)=>{const m=document.createElement("div");m.className="row",m.innerHTML=`<span class="lbl">${c}</span>`;const _=document.createElement("input");_.className="text-in",_.maxLength=d,_.value=h,_.placeholder=f,_.addEventListener("input",()=>u(_.value)),_.addEventListener("keydown",g=>g.stopPropagation()),m.appendChild(_),t.appendChild(m)};l("이름",n.name,10,`${n.maker||"익명"}의 눈사람`,c=>{n.name=c,this.sync()}),l("팻말",n.sign,16,"비워 둬도 돼요",c=>{n.sign=c,clearTimeout(this.signTimer),this.signTimer=window.setTimeout(()=>{this.game.rebuild(e),this.sync()},350)});break}}}renderStickInfo(){const t=document.getElementById("stick-info");if(!t||!this.ent)return;const e=bc.find(n=>n.id===this.item).label;t.textContent=`눈덩이를 눌러서 ${e} 붙이기   ${this.ent.data.stuck.length}/${Vo}`}}const jf=!1,je=s=>"snowman-town:"+s,PM=new Te(1,0),LM=new ze({color:"#ffffff",roughness:1,flatShading:!0});function IM(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d");t.font="52px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff7a8a",t.fillText("♥",32,36);const e=new $e(s);return e.colorSpace=be,e}function DM(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.5,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new $e(s)}class UM{constructor(t){this.scene=t}scene;ps=[];heartMat=new Ki({map:IM(),transparent:!0,depthWrite:!1});breathTex=DM();breath(t,e){const n=new Ki({map:this.breathTex,transparent:!0,depthWrite:!1,opacity:.5}),i=new Vs(n);i.scale.setScalar(.12),i.position.copy(t),this.scene.add(i),this.ps.push({o:i,v:e.clone().multiplyScalar(.35).setY(.22),life:0,max:1.5,grav:0,s0:.12,fade:n})}puff(t,e=14,n=1){for(let i=0;i<e;i++){const r=new te(PM,LM),o=(.04+Math.random()*.07)*n;r.scale.setScalar(o),r.position.copy(t);const a=Math.random()*Math.PI*2,l=new E(Math.cos(a),.6+Math.random()*1.2,Math.sin(a)).multiplyScalar((.8+Math.random()*1.6)*n);this.scene.add(r),this.ps.push({o:r,v:l,life:0,max:.6+Math.random()*.5,grav:5,s0:o})}}hearts(t,e=4){for(let n=0;n<e;n++){const i=new Vs(this.heartMat),r=.25+Math.random()*.15;i.scale.setScalar(r),i.position.copy(t).add(new E((Math.random()-.5)*.6,Math.random()*.3,(Math.random()-.5)*.6)),this.scene.add(i),this.ps.push({o:i,v:new E((Math.random()-.5)*.3,.9+Math.random()*.5,0),life:0,max:1.3,grav:-.2,s0:r})}}update(t){for(let e=this.ps.length-1;e>=0;e--){const n=this.ps[e];n.life+=t,n.v.y-=n.grav*t,n.o.position.addScaledVector(n.v,t),n.o.position.y<.02&&n.grav>0&&(n.o.position.y=.02,n.v.multiplyScalar(.5));const i=1-n.life/n.max;n.fade?(n.o.scale.setScalar(n.s0+(1-i)*.5),n.fade.opacity=.5*Math.max(0,i)*Math.min(1,n.life*8),n.v.multiplyScalar(1-t*1.2)):n.o.scale.setScalar(n.s0*Math.max(0,i)),n.life>=n.max&&(this.scene.remove(n.o),n.fade?.dispose(),this.ps.splice(e,1))}}}function ua(s,t={}){const e=t.size??.32,n=document.createElement("canvas"),i=n.getContext("2d"),r='700 44px "Pretendard Variable", Pretendard, system-ui, sans-serif';i.font=r;const o=Math.ceil(i.measureText(s).width)+44;n.width=o,n.height=72,i.font=r,i.fillStyle=t.bg??"rgba(30,40,56,0.6)";const a=30;i.beginPath(),i.roundRect(2,4,o-4,64,a),i.fill(),i.fillStyle=t.fg??"#ffffff",i.textAlign="center",i.textBaseline="middle",i.fillText(s,o/2,38);const l=new $e(n);l.colorSpace=be;const c=new Vs(new Ki({map:l,depthWrite:!1,transparent:!0,sizeAttenuation:!t.fixed}));return c.scale.set(e*o/72,e,1),c.renderOrder=10,c}class Zf{group=new kt;pos=new E;yaw=0;body=new kt;legL;legR;armL;armR;label=null;phase=0;push=0;onStep=()=>{};constructor(t,e){const n=j("#f2efe6",.95),i=j("#ffd9bf",.8),r=j("#2a2d36",.8),o=(g,p)=>{const y=new te(g,p);return y.castShadow=!0,y},a=o(new yr(.27,.28,4,10),n);a.position.y=.56,a.scale.set(1,1,.92),this.body.add(a);const l=o(new It(.03,.42,.02),j("#c9c3b5",.6));l.position.set(0,.56,.255),this.body.add(l);const c=o(new Te(.31,2),i);c.position.y=1.08,this.body.add(c);const h=o(new Ue(.325,12,6,0,Math.PI*2,0,Math.PI/2),j(e,.95));h.position.y=1.12,this.body.add(h);const d=o(new Nt(.33,.33,.09,14),j("#"+new zt(e).lerp(new zt("#fff"),.3).getHexString(),.95));d.position.y=1.15,this.body.add(d);const f=o(new Te(.09,1),j("#fbfaf5",1));f.position.y=1.47,this.body.add(f);for(const g of[-1,1]){const p=o(new Ue(.035,8,6),r);p.position.set(g*.1,1.05,.285),this.body.add(p);const y=o(new Ea(.05,10),j("#ff9e9e",1));y.position.set(g*.17,.99,.27),y.rotation.y=g*.45,this.body.add(y)}const u=o(new En(.2,.065,6,14).rotateX(Math.PI/2),j(e,1));u.position.y=.84,this.body.add(u);const m=new yr(.085,.14,3,8).translate(0,-.12,0);this.legL=o(m,r),this.legR=o(m,r),this.legL.position.set(-.11,.27,0),this.legR.position.set(.11,.27,0);const _=new yr(.07,.2,3,8).translate(0,-.15,0);this.armL=o(_,n),this.armR=o(_,n),this.armL.position.set(-.3,.72,0),this.armR.position.set(.3,.72,0),this.armL.rotation.z=-.25,this.armR.rotation.z=.25,this.body.add(this.legL,this.legR,this.armL,this.armR),this.group.add(this.body),this.setName(t)}setName(t){this.label&&(this.group.remove(this.label),this.label.material.map?.dispose(),this.label.material.dispose()),this.label=ua(t,{size:.042,fixed:!0}),this.label.position.y=1.85,this.group.add(this.label)}setLabelVisible(t){this.label&&(this.label.visible=t)}animate(t,e,n){if(this.push+=((n?1:0)-this.push)*Math.min(1,t*8),e>.05){const o=Math.sin(this.phase);this.phase+=t*(5+e*2.6);const a=Math.sin(this.phase);Math.sign(o)!==Math.sign(a)&&this.onStep(a>0?1:-1)}else this.phase+=(Math.round(this.phase/Math.PI)*Math.PI-this.phase)*Math.min(1,t*10);const i=Math.sin(this.phase)*Math.min(1,e/2);this.legL.rotation.x=i*.7,this.legR.rotation.x=-i*.7;const r=i*.6*(1-this.push);this.armL.rotation.x=-r-this.push*1.35,this.armR.rotation.x=r-this.push*1.35,this.body.position.y=Math.abs(Math.sin(this.phase))*.05*Math.min(1,e),this.body.rotation.x=this.push*.18,this.group.position.copy(this.pos),this.group.rotation.y=this.yaw}}class NM{constructor(t,e){this.scene=t,this.state=e,this.model=new Zf(e.name,e.hat),this.model.pos.set(e.x,0,e.z),this.model.yaw=e.yaw,this.lastPos.copy(this.model.pos),t.add(this.model.group)}scene;model;state;ball=null;ballQ=new cn;bubble=null;bubbleT=0;lastPos=new E;breathT=1+Math.random()*3;rollLevel=0;get ballPos(){return this.ball?this.ball.position:null}get ballR(){return this.state.ball?.r??0}react(t){this.clearBubble(),this.bubble=ua(t,{size:.36,bg:"rgba(255,255,255,0.94)",fg:"#1e2838"}),this.bubble.position.y=2.5,this.model.group.add(this.bubble),this.bubbleT=2.4}clearBubble(){this.bubble&&(this.model.group.remove(this.bubble),this.bubble.material.map?.dispose(),this.bubble.material.dispose(),this.bubble=null)}update(t,e){const n=this.state,i=1-Math.exp(-t*10),r=new E(n.x,0,n.z);r.distanceTo(this.model.pos)>6?this.model.pos.copy(r):this.model.pos.lerp(r,i);let o=n.yaw-this.model.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.model.yaw+=o*i;const a=this.model.pos.distanceTo(this.lastPos)/Math.max(t,1e-4);this.lastPos.copy(this.model.pos);const l=n.mode==="rolling"||n.mode==="helping";if(this.model.animate(t,a,l),n.ball){this.ball||(this.ball=new te(uh("white"),hh),this.ball.castShadow=this.ball.receiveShadow=!0,this.ball.position.set(n.ball.x,n.ball.r*.86,n.ball.z),this.ballQ.fromArray(n.ball.q),this.ball.quaternion.copy(this.ballQ),this.scene.add(this.ball));const c=this.ball.position.clone();this.ball.position.x+=(n.ball.x-this.ball.position.x)*i,this.ball.position.z+=(n.ball.z-this.ball.position.z)*i,this.ball.position.y=n.ball.r*.86;const h=this.ball.scale.x;this.ball.scale.setScalar(h+(n.ball.r-h)*i),this.ballQ.fromArray(n.ball.q),this.ball.quaternion.slerp(this.ballQ,i);const d=Math.hypot(this.ball.position.x-c.x,this.ball.position.z-c.z);this.rollLevel=Math.min(1,d/Math.max(t,1e-4)/2.5),d>.002&&e(this.ball.position.x,this.ball.position.z,n.ball.r,d)}else this.rollLevel=0,this.ball&&(this.scene.remove(this.ball),this.ball=null);this.bubble&&(this.bubbleT-=t,this.bubble.position.y=2.5+Math.max(0,.3-(2.4-this.bubbleT)),this.bubbleT<=0&&this.clearBubble())}dispose(){this.clearBubble(),this.scene.remove(this.model.group),this.ball&&this.scene.remove(this.ball)}}const Ft=45,wn=3,Is=8,Ne=384;let Ve=2048,ei=Ve/(Ft*2),Un=ei/17;function Tc(s,t){return Math.abs(s)<wn||Math.abs(t)<wn||Math.hypot(s,t)<Is}class OM{snow=new Float32Array(Ne*Ne).fill(1);mask=new Uint8Array(Ne*Ne).fill(1);texture;canvas=document.createElement("canvas");ctx;base=document.createElement("canvas");regenT=0;dirty=!1;uploadT=0;constructor(t=!1){Ve=t?1024:2048,ei=Ve/(Ft*2),Un=ei/17,this.canvas.width=this.canvas.height=Ve,this.base.width=this.base.height=Ve,this.ctx=this.canvas.getContext("2d"),this.drawBase(),this.ctx.drawImage(this.base,0,0);for(let e=0;e<Ne;e++)for(let n=0;n<Ne;n++){const i=(n+.5)/Ne*Ft*2-Ft,r=(e+.5)/Ne*Ft*2-Ft;Tc(i,r)&&(this.mask[e*Ne+n]=0,this.snow[e*Ne+n]=0)}this.texture=new $e(this.canvas),this.texture.colorSpace=be,this.texture.anisotropy=8}drawBase(){const t=this.base.getContext("2d");t.fillStyle="#f5f8fd",t.fillRect(0,0,Ve,Ve);for(let a=0;a<2e4;a++){const l=Math.random()*Ve,c=Math.random()*Ve,h=(Math.random()*3+.5)*Un;t.fillStyle=Math.random()<.5?"rgba(200,214,235,0.25)":"rgba(255,255,255,0.7)",t.beginPath(),t.arc(l,c,h,0,Math.PI*2),t.fill()}const e=document.createElement("canvas");e.width=e.height=16;const n=e.getContext("2d");n.fillStyle="#b9b3ab",n.fillRect(0,0,16,16),n.fillStyle="#c4beb5",n.fillRect(0,0,8,8),n.fillRect(8,8,8,8),n.strokeStyle="rgba(120,112,104,0.45)",n.lineWidth=1,n.strokeRect(.5,.5,8,8),n.strokeRect(8.5,8.5,8,8);const i=Ve/2,r=wn*ei,o=t.createPattern(e,"repeat");o.setTransform(new DOMMatrix().scale(Un*1.15)),t.fillStyle=o,t.fillRect(i-r,0,r*2,Ve),t.fillRect(0,i-r,Ve,r*2),t.beginPath(),t.arc(i,i,Is*ei,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(150,140,128,0.9)",t.lineWidth=5*Un,t.beginPath(),t.arc(i,i,(Is-.25)*ei,0,Math.PI*2),t.stroke(),t.lineWidth=2*Un,t.beginPath(),t.arc(i,i,4*ei,0,Math.PI*2),t.stroke();for(let a=0;a<4200;a++){const l=Math.random()*Ve,c=Math.random()<.5?-1:1,h=i+c*(r-Math.random()*Math.random()*14*Un),d=Math.random()<.5,f=d?l:h,u=d?h:l,m=(f/Ve-.5)*Ft*2,_=(u/Ve-.5)*Ft*2;Math.hypot(m,_)<Is-.4||(t.fillStyle="rgba(246,249,253,0.85)",t.beginPath(),t.arc(f,u,(Math.random()*5+2)*Un,0,Math.PI*2),t.fill())}for(let a=0;a<16e3;a++){const l=Math.random()*Ft*2-Ft,c=Math.random()*Ft*2-Ft;Tc(l,c)&&(t.fillStyle="rgba(250,252,255,0.5)",t.beginPath(),t.arc((l/(Ft*2)+.5)*Ve,(c/(Ft*2)+.5)*Ve,(Math.random()*3+.8)*Un,0,Math.PI*2),t.fill())}}cell(t,e){const n=Math.floor((t+Ft)/(Ft*2)*Ne),i=Math.floor((e+Ft)/(Ft*2)*Ne);return n<0||i<0||n>=Ne||i>=Ne?-1:i*Ne+n}sample(t,e){const n=this.cell(t,e);return n<0?0:this.snow[n]}dig(t,e,n,i){const r=Math.max(1,Math.ceil(n/(Ft*2)*Ne)),o=Math.floor((t+Ft)/(Ft*2)*Ne),a=Math.floor((e+Ft)/(Ft*2)*Ne);let l=0,c=0;for(let u=a-r;u<=a+r;u++)for(let m=o-r;m<=o+r;m++){if(m<0||u<0||m>=Ne||u>=Ne||(m-o)**2+(u-a)**2>r*r)continue;const g=u*Ne+m,p=Math.min(this.snow[g],i);this.snow[g]-=p,l+=p,c++}const[h,d]=this.toPx(t,e),f=this.ctx.createRadialGradient(h,d,0,h,d,n*ei);return f.addColorStop(0,`rgba(150,158,172,${.2*i*4})`),f.addColorStop(.7,`rgba(170,178,192,${.14*i*4})`),f.addColorStop(1,"rgba(190,198,212,0)"),this.ctx.fillStyle=f,this.ctx.beginPath(),this.ctx.arc(h,d,n*ei,0,Math.PI*2),this.ctx.fill(),this.dirty=!0,c?l/c/i:0}footprint(t,e,n,i){if(this.sample(t,e)<.2)return;const[r,o]=this.toPx(t+Math.cos(n)*.1*i,e-Math.sin(n)*.1*i);this.ctx.save(),this.ctx.translate(r,o),this.ctx.rotate(-n),this.ctx.fillStyle="rgba(160,172,192,0.35)",this.ctx.beginPath(),this.ctx.ellipse(0,0,1.6*Un,2.6*Un,0,0,Math.PI*2),this.ctx.fill(),this.ctx.restore(),this.dirty=!0}toPx(t,e){return[(t+Ft)/(Ft*2)*Ve,(e+Ft)/(Ft*2)*Ve]}update(t){if(this.regenT+=t,this.regenT>1.2){this.regenT=0,this.ctx.globalAlpha=.035,this.ctx.drawImage(this.base,0,0),this.ctx.globalAlpha=1;for(let e=0;e<this.snow.length;e++)this.mask[e]&&(this.snow[e]=Math.min(1,this.snow[e]+.035));this.dirty=!0}this.uploadT+=t,this.dirty&&this.uploadT>1/15&&(this.texture.needsUpdate=!0,this.dirty=!1,this.uploadT=0)}}const br={x:-5.2,z:24.8,reach:3.8},Jf=4,Ac=18,Ju=2.25,Qu=.38;function Qf(s){if(!Array.isArray(s)||s.length!==4)return null;const[t,e,n,i]=s;return t!=="shield"&&t!=="ray"||typeof e!="number"||!Number.isFinite(e)||e<Jf||e>Ac||typeof n!="number"||!Number.isFinite(n)||n<0||n>1||typeof i!="number"||!Number.isFinite(i)||Math.abs(i)>Math.PI?null:[t,+e.toFixed(2),+n.toFixed(2),+i.toFixed(2)]}function Wo(s,t){return Math.hypot(s-br.x,t-br.z)<=br.reach}function Rc(s){return Math.sin(s/4200)*.13+Math.sin(s/1900)*.055}function pr(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=s[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=td(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);const m=td(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function td(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new We(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+d,m,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const ns=(s,t=.91,e=.17)=>new ze({color:s,roughness:t,flatShading:!0,emissive:s,emissiveIntensity:e}),ed=ns("#e7d4ad"),nd=ns("#ad4537"),id=ns("#304765"),Cc=ns("#c99247"),sd=ns("#8d684f"),FM=ns("#bea174",.8,.1),kM=ns("#644638",.78,.06),BM=new gf({color:"#f0dabc",transparent:!0,opacity:.92}),rd=new Map,zM=new Nt(.082,.082,.17,10),HM=new Nt(.123,.123,.034,8);function da(s,t){const e=new te(s,t);return e.castShadow=e.receiveShadow=!0,e}function VM(s){const t=[[],[],[],[],[]],e=(_,g,p,y)=>t[_].push(...g,...p,...y),n=(_,g,p,y,x)=>{e(_,g,p,y),e(_,g,y,x)},r=([_,g,p])=>[_,g,p-.036],o=(_,g,p,y,x)=>{n(_,g,p,y,x),n(_,r(x),r(y),r(p),r(g))},a=[];let l;if(s==="shield"){const y=Math.atan2(.83,.69),x=Array.from({length:24},(A,C)=>C*Math.PI/12).concat(y,Math.PI-y,Math.PI+y,2*Math.PI-y).sort((A,C)=>A-C),v=(A,C)=>{const I=Math.cos(A),b=Math.sin(A),M=Math.min(.69/Math.max(.001,Math.abs(I)),.83/Math.max(.001,Math.abs(b))),P=se.lerp(.195,M,C),D=I*P,H=b*P;return[D,H+.04,.19-.19*(D/.69)**2-.055*(H/.83)**2+.018]},T=[];for(let A=0;A<x.length;A++){const C=x[A],I=x[A+1]??2*Math.PI,b=(C+I)/2,M=Math.sin(b)>0?0:Math.abs(Math.cos(b))>.84?1:Math.cos(b)>0?2:3;for(const[V,W]of[[0,.5],[.5,1]])o(M,v(C,V),v(C,W),v(I,W),v(I,V));const P=v(C,1),D=v(I,1);n(4,D,P,r(P),r(D));const H=v(C,0),X=v(I,0);n(4,H,X,r(X),r(H)),T.push([P[0],P[1],P[2]+.012])}a.push({points:[...T,T[0]],radius:.015}),a.push({points:[[0,.88,.175],[0,.25,.216]],radius:.02},{points:[[0,-.17,.216],[0,-.78,.175]],radius:.02},{points:[[-.68,.69,.015],[0,.57,.199],[.68,.69,.015]],radius:.021},{points:[[-.68,-.54,.018],[0,-.43,.203],[.68,-.54,.018]],radius:.015}),l=[ed,nd,id,Cc,sd]}else{const _=[[0,.87,.02],[-.92,.16,-.12],[0,-.73,.01],[.92,.16,-.12]],g=[0,.16,.245],p=(x,v,T)=>[se.lerp(x[0],v[0],T),se.lerp(x[1],v[1],T),se.lerp(x[2],v[2],T)];for(let x=0;x<_.length;x++){const v=_[x],T=_[(x+1)%_.length],A=p(g,v,.52),C=p(g,T,.52);A[2]+=.04,C[2]+=.04,o(x,A,v,T,C),e(x,g,A,C),e(x,r(C),r(A),r(g)),n(4,T,v,r(v),r(T))}a.push({points:[[0,.87,.043],[0,.16,.266],[0,-.73,.031]],radius:.024},{points:[[-.92,.16,-.1],[-.46,.33,.135],[0,.16,.272],[.46,.33,.135],[.92,.16,-.1]],radius:.018});const y=[[[-.055,-.67,.01],[.065,-.67,.01]],[[-.14,-.97,.12],[-.015,-1.02,.16]],[[.02,-1.27,-.03],[.14,-1.22,.03]],[[-.055,-1.6,-.14],[.045,-1.51,-.18]]];for(let x=0;x<y.length-1;x++){const[v,T]=y[x],[A,C]=y[x+1];o(x===1?0:3,A,C,T,v)}l=[Cc,id,nd,ed,sd]}const c=new Ae,h=[];for(const[_,g]of t.entries())c.addGroup(h.length/3,g.length/3,_),h.push(...g);c.setAttribute("position",new re(h,3)),c.computeVertexNormals();const d=da(c,l);d.name="kite-lit-sail";const f=a.flatMap(({points:_,radius:g})=>_.slice(1).map((p,y)=>{const x=new E(..._[y]),v=new E(...p),T=v.clone().sub(x),A=new cn().setFromUnitVectors(new E(0,1,0),T.clone().normalize()),C=new Nt(g,g,T.length()+g,6);return C.applyQuaternion(A),C.translate(...x.lerp(v,.5).toArray()),C})),u=da(pr(f),FM);f.forEach(_=>_.dispose()),u.name="kite-bamboo-spars";const m=new kt;return m.name="kite-3d-"+s,m.add(d,u),m}function Pc(s){let t=rd.get(s);return t||(t=VM(s),rd.set(s,t)),t.clone(!0)}function GM(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d");t.beginPath(),t.arc(64,53,39,Math.PI*.29,Math.PI*.71,!0),t.lineTo(64,112),t.closePath(),t.fillStyle="#23394b",t.strokeStyle="#f2dfb3",t.lineWidth=4,t.fill(),t.stroke(),t.beginPath(),t.moveTo(64,24),t.lineTo(87,48),t.lineTo(64,73),t.lineTo(41,48),t.closePath(),t.fillStyle="#ffd487",t.fill(),t.strokeStyle="#23394b",t.lineWidth=2,t.beginPath(),t.moveTo(64,26),t.lineTo(64,71),t.moveTo(43,48),t.lineTo(85,48),t.stroke(),t.beginPath(),t.moveTo(64,73),t.quadraticCurveTo(52,83,69,87),t.strokeStyle="#ffd487",t.stroke();const e=new $e(s);e.colorSpace=be;const n=new Vs(new Ki({map:e,transparent:!0,depthWrite:!1,toneMapped:!1}));return n.name="kite-shop-marker",n.position.y=4.15,n.scale.set(1.65,1.65,1),n}function WM(){const s=new kt,t=Pc("shield"),e=Pc("ray");t.position.set(-.48,1.33,.53),t.rotation.y=-.18,e.position.set(.48,1.42,.53),e.rotation.y=.19;for(const n of[t,e])n.scale.setScalar(.53),s.add(n);return s}class tp{group=new kt;tip=new E;lineGeometry=new Ae;points=new Float32Array(21);hand=new E;reel=new kt;body=null;kind=null;first=!0;constructor(t){this.lineGeometry.setAttribute("position",new We(this.points,3).setUsage(Ur));const e=new c0(this.lineGeometry,BM);e.frustumCulled=!1,this.reel.add(da(zM,Cc));for(const n of[-.095,.095]){const i=da(HM,kM);i.position.y=n,this.reel.add(i)}this.reel.rotation.z=Math.PI/2,this.group.add(this.reel,e),this.group.visible=!1,t.add(this.group)}update(t,e,n,i,r){if(this.group.visible=!!t,!t){this.first=!0;return}const[o,a,l,c]=t;o!==this.kind&&(this.body&&this.group.remove(this.body),this.body=Pc(o),this.group.add(this.body),this.kind=o,this.first=!0);const h=c+Rc(i),d=.36+l*.75,f=Math.cos(d)*a;this.hand.set(e.x+Math.cos(n)*.4,e.y+1.06,e.z-Math.sin(n)*.4),this.tip.set(this.hand.x+Math.sin(h)*f,this.hand.y+Math.sin(d)*a,this.hand.z+Math.cos(h)*f);const u=this.body;this.first?u.position.copy(this.tip):u.position.lerp(this.tip,1-Math.exp(-r*7)),this.first=!1,this.tip.copy(u.position),u.rotation.set(-.2-d*.54,h,Rc(i)*1.8),this.reel.position.copy(this.hand);for(let m=0;m<7;m++){const _=m/6;this.points[m*3]=se.lerp(this.hand.x,this.tip.x,_),this.points[m*3+1]=se.lerp(this.hand.y,this.tip.y,_)-Math.sin(_*Math.PI)*(1-l)*.31,this.points[m*3+2]=se.lerp(this.hand.z,this.tip.z,_)}this.lineGeometry.getAttribute("position").needsUpdate=!0}dispose(){this.group.removeFromParent(),this.lineGeometry.dispose()}}class XM{selecting=!1;state=null;targetLength=5;heading=Qu;visual;constructor(t){this.visual=new tp(t)}start(t,e){this.selecting=!1,this.targetLength=5,this.heading=e,this.state=[t,5,.12,Math.atan2(Math.sin(e),Math.cos(e))]}adjust(t){this.targetLength=se.clamp(this.targetLength+t,Jf,Ac)}close(){this.selecting=!1,this.state=null}update(t,e,n,i,r){const o=this.state;if(o){const a=se.smoothstep(n,.35,2.6),l=(o[1]-5)/(Ac-5),c=se.clamp(.38+l*.24+a*.52+Rc(i)*.15,.28,.97);o[2]=se.lerp(o[2],c,1-Math.exp(-r*(a?1.4:.24))),o[1]=se.lerp(o[1],this.targetLength,1-Math.exp(-r*2.8));const h=e+Math.sin(Qu-e)*.18,d=Math.atan2(Math.sin(h-this.heading),Math.cos(h-this.heading));this.heading+=d*a*(1-Math.exp(-r*2)),o[3]=Math.atan2(Math.sin(this.heading),Math.cos(this.heading))}this.visual.update(o,t,e,i,r)}}const Qe={facades:[],warm:Zi(new ze({color:"#f3d9a4",roughness:.5,emissive:"#ffb95e",emissiveIntensity:.3,flatShading:!0})),bulbs:[]},zr=()=>j("#f4f7fc",1),Pn='"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif';function Ee(s,t,e=!0){const n=new te(s,t);return n.castShadow=e,n.receiveShadow=!0,n}function Ds(s){const t=new $e(s);return t.colorSpace=be,t.anisotropy=4,t}function Us(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}const qM=["약국","화장품","환전","노래방","분식","카페","칼국수","호떡","안경","사진관","꽃집","만화방","빵집","치킨","문구","서점","떡볶이","설렁탕","당구장","양말","군밤","만두","찻집","레코드","우동","돈까스","미용실","한복","기념품","젤리"],Po=[["#d4553f","#ffffff"],["#1f3b73","#ffe9a8"],["#f2c230","#2a2118"],["#2f6b4f","#ffffff"],["#ffffff","#d4553f"],["#22252d","#ffd166"],["#e98aa6","#ffffff"],["#f08a2c","#ffffff"],["#3a8fb7","#ffffff"]],od=["#d9cfc2","#c9c4bd","#e2d6c4","#bfb8b0","#d3c3b0","#c4ccd4","#b9a898","#e6dfd4","#a9a39c"];function YM(s,t,e,n,i=qM){const r=new kt,o=26,a=Math.round(s*o),l=Math.round(t*o),[c,h]=Us(a,l),[d,f]=Us(a,l),u=od[Math.floor(n()*od.length)];h.fillStyle=u,h.fillRect(0,0,a,l),f.fillStyle="#000",f.fillRect(0,0,a,l),h.strokeStyle="rgba(0,0,0,0.06)",h.lineWidth=1;for(let D=0;D<l;D+=9)h.beginPath(),h.moveTo(0,D),h.lineTo(a,D),h.stroke();const m=D=>{D(h,!1),D(f,!0)},_=D=>l-D*o,g=3.1,p=["#ffe1a6","#ffd38a","#fff0cf","#ffe8c0"][Math.floor(n()*4)];m(D=>{D.fillStyle=p,D.fillRect(8,_(g-.3),a-16,(g-.55)*o)}),h.fillStyle="rgba(60,45,30,0.85)";const y=Math.max(2,Math.round(s/2.4));for(let D=0;D<=y;D++)h.fillRect(8+(a-16)/y*D-2,_(g-.3),4,(g-.55)*o);f.fillStyle="#000";for(let D=0;D<=y;D++)f.fillRect(8+(a-16)/y*D-2,_(g-.3),4,(g-.55)*o);h.fillStyle="rgba(120,80,40,0.35)",h.fillRect(8,_(1),a-16,.75*o),f.fillStyle="rgba(0,0,0,0.35)",f.fillRect(8,_(1),a-16,.75*o),h.fillStyle="#5a5148",h.fillRect(0,_(.25),a,.25*o);const x=(D,H,X,V=6,W=a-12)=>{const[Q,q]=Po[Math.floor(n()*Po.length)];m(lt=>{lt.fillStyle=Q,lt.fillRect(V,H,W,X),lt.fillStyle=q,lt.textAlign="center",lt.textBaseline="middle";let pt=X*.74;lt.font=`900 ${pt}px ${Pn}`;const _t=lt.measureText(D).width;_t>W*.84&&(pt*=W*.84/_t,lt.font=`900 ${pt}px ${Pn}`),lt.fillText(D,V+W/2,H+X/2+pt*.04)})},v=()=>i[Math.floor(n()*i.length)];x(v(),_(g+1.15),1.15*o);const T=Math.max(1,Math.floor((t-g-1.6)/2.9)),A=Math.max(2,Math.round(s/2.1));for(let D=0;D<T;D++){const H=g+1.6+D*2.9;if(n()<.3&&D<2){x(`${D+2}층 ${v()}`,_(H+1.9),1.5*o,10,a-20);continue}for(let X=0;X<A;X++){const V=(a-20)/A,W=10+V*X+V*.14,Q=_(H+1.9);h.fillStyle="rgba(70,88,112,0.75)",h.fillRect(W,Q,V*.72,1.5*o),h.fillStyle="rgba(255,255,255,0.5)",h.fillRect(W,Q+1.5*o,V*.72,3),n()<.5&&(f.fillStyle=n()<.75?"#ffcf86":"#d4e6ff",f.fillRect(W,Q,V*.72,1.5*o))}}const C=Zi(new ze({map:Ds(c),emissiveMap:Ds(d),emissive:"#ffffff",emissiveIntensity:.2,roughness:.85}));Qe.facades.push(C);const I=j(u,.9);r.add(Ee(new It(s,t,e).translate(0,t/2,-e/2-.02),I)),r.add(Ee(new Fe(s,t).translate(0,t/2,0),C,!1)),r.add(Ee(new It(s+.2,.3,e+.2).translate(0,t+.15,-e/2),zr(),!1));const b=j(["#b8433a","#2f5d86","#3f6b52","#c98a2b","#6b4a8a"][Math.floor(n()*5)],.9),M=Ee(new It(s-.4,.12,1.1).translate(0,0,.5),b);M.position.y=g+.05,M.rotation.x=.28,r.add(M);const P=Ee(new It(s-.5,.1,1).translate(0,.1,.48),zr(),!1);if(P.position.y=g+.05,P.rotation.x=.28,r.add(P),t>9&&n()<.75){const D=v(),H=Math.min(t-g-2.4,1+D.length*1.05),[X,V]=Us(64,Math.round(64*H/.9)),[W,Q]=Po[Math.floor(n()*Po.length)];V.fillStyle=W,V.fillRect(0,0,X.width,X.height),V.fillStyle=Q,V.textAlign="center",V.textBaseline="middle",V.font=`900 46px ${Pn}`,[...D].forEach((Ht,Qt)=>V.fillText(Ht,32,X.height/D.length*(Qt+.5)+2));const q=Ds(X),lt=Zi(new ze({map:q,emissiveMap:q,emissive:"#ffffff",emissiveIntensity:.2,roughness:.6}));Qe.facades.push(lt);const pt=j("#2c2f36",.7),_t=new kt;_t.add(Ee(new It(.2,H,.9),pt,!1));for(const Ht of[-1,1])_t.add(Ee(new Fe(.9,H).rotateY(Ht*Math.PI/2).translate(Ht*.105,0,0),lt,!1));_t.position.set((n()<.5?-1:1)*(s/2-.5),g+1.6+H/2,.62),r.add(_t)}return r}function ad(s,t,e=!0){const n=new kt,i=j("#b9bec6",.4,.5),r=j("#8a5f3e",.9);n.add(Ee(new It(2.3,.85,1.2).translate(0,.55,0),r)),n.add(Ee(new It(2.4,.08,1.3).translate(0,1,0),i));for(const u of[-.9,.9])n.add(Ee(new Nt(.2,.2,.1,10).rotateZ(Math.PI/2).translate(u,.2,.55),j("#2a2d36",.8)));for(const u of[-1.1,1.1])for(const m of[-.6,.6])n.add(Ee(new Nt(.03,.03,1.5,5).translate(u,1.75,m),i));const o=j(t,.9),a=Ee(new Be(1.95,.7,4).rotateY(Math.PI/4).scale(1,1,.68).translate(0,2.85,0),o);n.add(a),n.add(Ee(new Be(1.6,.45,4).rotateY(Math.PI/4).scale(1,1,.68).translate(0,3.08,0),zr(),!1)),n.add(Ee(new It(2.7,.35,.05).translate(0,2.4,.9),o,!1));const[l,c]=Us(256,64);c.fillStyle="#fff6e4",c.fillRect(0,0,256,64),c.fillStyle=e?"#b8332a":"#392b27",c.font=`900 44px ${Pn}`,c.textAlign="center",c.textBaseline="middle",c.fillText(s,128,34);const h=Ds(l),d=new ze({map:h,emissiveMap:h,emissive:"#ffffff",emissiveIntensity:.2,roughness:.9});Qe.facades.push(d);const f=new te(new Fe(1.5,.38),d);f.position.set(0,2.4,.93),n.add(f);for(const u of[-.7,0,.7])n.add(Ee(new Ue(.09,6,5).translate(u,2.3,.2),Qe.warm,!1));return e&&(n.add(Ee(new Nt(.32,.32,.3,10).translate(-.6,1.19,0),i)),n.add(Ee(new It(.9,.12,.6).translate(.55,1.1,0),j("#3a3d44",.6,.3)))),n}function ld(s){const t=new kt,e=j("#2f3540",.5,.4);for(const l of[-1,1])t.add(Ee(new Nt(.22,.3,5.6,8).translate(l*4.4,2.8,0),e)),t.add(Ee(new Ue(.3,8,6).translate(l*4.4,5.75,0),Qe.warm,!1));const[n,i]=Us(512,96);i.fillStyle="#b8332a",i.fillRect(0,0,512,96),i.strokeStyle="#ffe9a8",i.lineWidth=5,i.strokeRect(7,7,498,82),i.fillStyle="#fff6e4",i.font=`900 58px ${Pn}`,i.textAlign="center",i.textBaseline="middle",i.fillText(s,256,51);const r=Ds(n),o=Zi(new ze({map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.2,roughness:.7}));Qe.facades.push(o);const a=Ee(new It(8.8,1.5,.3),[e,e,e,e,o,o]);return a.position.y=5,t.add(a),t.add(Ee(new It(9,.16,.5).translate(0,5.83,0),zr(),!1)),t}class $M{group=new kt;c;x;t;flakes=[];time=0;acc=0;top=null;constructor(){const t=this.group;t.add(Ee(new It(30,21,10).translate(0,10.5,-5),j("#d8d0c4",.9))),t.add(Ee(new It(31,.8,10.6).translate(0,21.3,-5),j("#bfb6a8",.9))),t.add(Ee(new It(31.2,.3,10.8).translate(0,21.85,-5),zr(),!1));for(let n=0;n<7;n++)t.add(Ee(new It(2.6,3.4,.15).translate(-12.3+n*4.1,2.2,.03),Qe.warm,!1));[this.c,this.x]=Us(384,224),this.t=Ds(this.c);for(let n=0;n<70;n++)this.flakes.push(Math.random()*384,Math.random()*224,.6+Math.random()*1.6);const e=new te(new Fe(26,15),new ai({map:this.t,toneMapped:!1}));e.position.set(0,12.6,.08),t.add(e),t.add(Ee(new It(26.8,15.8,.2).translate(0,12.6,-.05),j("#22252d",.6))),this.draw()}update(t){this.time+=t,this.acc+=t,!(this.acc<1/12)&&(this.acc=0,this.draw())}draw(){const{x:t,c:e}=this,n=t.createLinearGradient(0,0,0,e.height);n.addColorStop(0,"#0e1a3d"),n.addColorStop(1,"#3a2a5c"),t.fillStyle=n,t.fillRect(0,0,e.width,e.height),t.fillStyle="#e9effa",t.beginPath(),t.ellipse(120,250,260,70,0,0,Math.PI*2),t.ellipse(320,262,220,70,0,0,Math.PI*2),t.fill();const i=Math.sin(this.time*1.6)*2;t.fillStyle="#ffffff",t.beginPath(),t.arc(292,172,26,0,Math.PI*2),t.arc(292,136+i,18,0,Math.PI*2),t.fill(),t.fillStyle="#f08a2c",t.fillRect(292,134+i,14,4),t.fillStyle="#22252d",t.fillRect(284,128+i,4,4),t.fillRect(296,128+i,4,4),t.textAlign="left",t.textBaseline="middle";const r=this.top&&this.time%14>7?this.top:null;if(r){t.font=`700 22px ${Pn}`,t.fillStyle="#ffd98a",t.fillText("지금 가장 멋진 눈사람",34,52),t.fillStyle="#fff6e4";let o=50;t.font=`900 ${o}px ${Pn}`;const a=t.measureText(r.name).width;a>225&&(o*=225/a,t.font=`900 ${o}px ${Pn}`),t.fillText(r.name,34,98),t.font=`700 22px ${Pn}`,t.fillStyle="rgba(255,246,228,0.85)",t.fillText(`${r.maker}  멋져요 ${r.pets}`,36,142)}else t.fillStyle="#fff6e4",t.font=`900 62px ${Pn}`,t.fillText("2027",34,84),t.font=`700 26px ${Pn}`,t.fillStyle="#ffd98a",t.fillText("보신각 새해맞이",38,134);t.fillStyle="rgba(255,255,255,0.9)";for(let o=0;o<this.flakes.length;o+=3)this.flakes[o+1]+=this.flakes[o+2]*2.2,this.flakes[o]+=Math.sin(this.time+o)*.6,this.flakes[o+1]>e.height&&(this.flakes[o+1]=-4),t.beginPath(),t.arc(this.flakes[o],this.flakes[o+1],this.flakes[o+2]*1.3,0,Math.PI*2),t.fill();this.t.needsUpdate=!0}}function KM(s,t,e,n){const i=[];for(let r=0;r<=n;r++){const o=r/n,a=s.clone().lerp(t,o);a.y-=Math.sin(o*Math.PI)*e,i.push(a)}return i}const Ji=()=>j("#f4f7fc",1);function ie(s,t,e=!0){const n=new te(s,t);return n.castShadow=e,n.receiveShadow=!0,n}function jM(){const s=new kt,t=j("#c8382e",.6);return s.add(ie(new Nt(.1,.14,.7,8).translate(0,.35,0),j("#2f3540",.6))),s.add(ie(new It(.62,.7,.5).translate(0,1.05,0),t)),s.add(ie(new Nt(.31,.31,.5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).translate(0,1.4,0),t)),s.add(ie(new It(.4,.05,.02).translate(0,1.2,.26),j("#2a1a18",.8),!1)),s.add(ie(new It(.66,.1,.54).translate(0,1.74,0),Ji(),!1)),s}function ZM(s){const t=new kt;t.add(ie(new It(1.1,1.9,.8).translate(0,.95,0),j(s,.5,.2))),t.add(ie(new It(.86,1,.05).translate(-.02,1.25,.4),Qe.warm,!1));const e=["#d4553f","#f2c230","#3a8fb7","#2f6b4f","#ffffff","#f08a2c"];for(let n=0;n<12;n++)t.add(ie(new It(.1,.2,.03).translate(-.36+n%6*.135,1.5-Math.floor(n/6)*.42,.43),j(e[n%6],.5),!1));return t.add(ie(new It(.7,.18,.05).translate(0,.35,.4),j("#22252d",.6),!1)),t.add(ie(new It(1.16,.14,.86).translate(0,1.97,0),Ji(),!1)),t}function JM(s){const t=new kt,e=j(s,.5,.3),n=j("#22252d",.8);for(const r of[-.5,.5])t.add(ie(new En(.32,.035,5,14).translate(r,.35,0),n));const i=(r,o,a,l,c=e)=>{const h=Math.hypot(a-r,l-o),d=ie(new Nt(.025,.025,h,5),c);d.position.set((r+a)/2,(o+l)/2,0),d.rotation.z=Math.atan2(l-o,a-r)-Math.PI/2,t.add(d)};return i(-.5,.35,-.15,.78),i(-.15,.78,.38,.78),i(-.5,.35,.05,.35),i(.05,.35,.38,.78),i(.05,.35,-.15,.78),i(.5,.35,.38,.95),t.add(ie(new It(.05,.04,.46).translate(.38,.97,0),n)),t.add(ie(new It(.24,.06,.12).translate(-.17,.84,0),n)),t.add(ie(new It(.26,.05,.14).translate(-.17,.9,0),Ji(),!1)),t.add(ie(new It(.32,.22,.3).translate(.62,.86,0),j("#8a6a4a",.9))),t.add(ie(new It(.3,.08,.28).translate(.62,.98,0),Ji(),!1)),t.rotation.z=.06,t}function QM(){const s=new kt;return s.add(ie(new Nt(.34,.26,.5,8).translate(0,.25,0),j("#9a6a4c",.9))),s.add(ie(new Be(.42,1,7).translate(0,1,0),j("#2d6a4a",.95))),s.add(ie(new Be(.26,.5,7).translate(0,1.32,0),Ji(),!1)),s.add(ie(new Nt(.33,.33,.06,8).translate(0,.52,0),Ji(),!1)),s}function tw(s){const t=new kt,e=document.createElement("canvas");e.width=128,e.height=192;const n=e.getContext("2d");n.fillStyle="#2c3a33",n.fillRect(0,0,128,192),n.strokeStyle="#9a6a4c",n.lineWidth=10,n.strokeRect(5,5,118,182),n.fillStyle="#f5f1e4",n.textAlign="center",n.textBaseline="middle",n.font='800 30px "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',s.split(`
`).forEach((o,a,l)=>n.fillText(o,64,96+(a-(l.length-1)/2)*40));const i=new $e(e);i.colorSpace=be;const r=new ze({map:i,roughness:.9});for(const o of[-1,1]){const a=new te(new Fe(.6,.9),r);a.position.set(0,.5,o*.14),a.rotation.x=-o*.28,o<0&&(a.rotation.y=Math.PI),a.castShadow=!0,t.add(a)}return t.add(ie(new It(.62,.05,.1).translate(0,.96,0),Ji(),!1)),t}class ew{group=new kt;head=new kt;tail;t=Math.random()*10;constructor(t="#e2964a"){const e=j(t,.95),n=j("#f6ead8",.95);this.group.add(ie(new Ue(.2,8,6).scale(1,.85,1.35).translate(0,.17,0),e)),this.group.add(ie(new Ue(.12,6,5).scale(1,.8,1).translate(0,.12,.2),n)),this.head.add(ie(new Ue(.15,8,6).scale(1.1,.95,1),e));for(const i of[-1,1])this.head.add(ie(new Be(.055,.11,4).translate(i*.09,.15,0),e)),this.head.add(ie(new Ue(.02,5,4).translate(i*.06,.02,.135),j("#22252d",.4),!1));this.head.add(ie(new Ue(.018,5,4).translate(0,-.03,.15),j("#e98aa6",.6),!1)),this.head.position.set(0,.4,.2),this.group.add(this.head),this.tail=ie(new Nt(.03,.04,.4,5).translate(0,.2,0),e),this.tail.position.set(0,.08,-.24),this.tail.rotation.x=-1.1,this.group.add(this.tail)}update(t,e){this.t+=t,this.tail.rotation.z=Math.sin(this.t*1.4)*.5;const n=this.group.worldToLocal(e.clone().setY(.4)),r=n.length()<7?se.clamp(Math.atan2(n.x,n.z),-1.3,1.3):Math.sin(this.t*.3)*.4;this.head.rotation.y+=(r-this.head.rotation.y)*Math.min(1,t*4),this.head.rotation.z=Math.sin(this.t*.7)*.05}}class nw{constructor(t,e=6){this.spots=t;const n=j("#8a6446",.95),i=j("#e9dcc6",.95),r=j("#3a2c22",.9),o=t[0];for(let a=0;a<e;a++){const l=new kt;l.add(ie(new Ue(.09,6,5).scale(1,.9,1.3).translate(0,.1,0),n)),l.add(ie(new Ue(.07,6,5).scale(1,.8,1.1).translate(0,.07,.03),i,!1)),l.add(ie(new Ue(.06,6,5).translate(0,.19,.08),n)),l.add(ie(new Be(.018,.05,4).rotateX(Math.PI/2).translate(0,.185,.15),r,!1)),l.add(ie(new It(.03,.01,.12).translate(0,.1,-.15),r,!1));const c=[-1,1].map(d=>{const f=ie(new It(.14,.012,.1).translate(d*.07,0,0),r,!1);return f.position.set(d*.05,.13,0),f.visible=!1,l.add(f),f}),h=o.clone().add(new E((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4));l.position.copy(h),l.rotation.y=Math.random()*6,this.group.add(l),this.birds.push({o:l,wings:c,home:h,t:Math.random()*3,hop:0,fly:null})}}spots;group=new kt;birds=[];onFlush=()=>{};update(t,e){let n=null;for(const i of this.birds)if(!i.fly)for(const r of e)Math.hypot(r.x-i.o.position.x,r.z-i.o.position.z)<3.2&&(n=r);if(n){let i=this.spots[0],r=-1;for(const a of this.spots){const l=Math.min(...e.map(c=>Math.hypot(c.x-a.x,c.z-a.z)));l>r&&(r=l,i=a)}let o=!1;for(const a of this.birds){if(a.fly)continue;o=!0;const l=i.clone().add(new E((Math.random()-.5)*2.6,0,(Math.random()-.5)*2.6));a.fly={from:a.o.position.clone(),to:l,t:-Math.random()*.25,dur:1.6+a.o.position.distanceTo(l)/9}}o&&this.onFlush(this.birds[0].o.position)}for(const i of this.birds){if(i.fly){const r=i.fly;r.t+=t;const o=se.clamp(r.t/r.dur,0,1),a=o*o*(3-2*o);i.o.position.lerpVectors(r.from,r.to,a),i.o.position.y=Math.sin(Math.PI*a)*(3+r.dur),i.o.rotation.y=Math.atan2(r.to.x-r.from.x,r.to.z-r.from.z);const l=Math.sin(r.t*34)*.9;i.wings[0].visible=i.wings[1].visible=!0,i.wings[0].rotation.z=l,i.wings[1].rotation.z=-l,o>=1&&(i.fly=null,i.home.copy(r.to),i.wings[0].visible=i.wings[1].visible=!1);continue}if(i.t-=t,i.t<=0){i.t=.6+Math.random()*2.4,i.hop=.22,i.o.rotation.y+=(Math.random()-.5)*2;const r=new E(Math.sin(i.o.rotation.y),0,Math.cos(i.o.rotation.y)).multiplyScalar(.18);i.o.position.clone().add(r).distanceTo(i.home)<1.6&&i.o.position.add(r)}i.hop=Math.max(0,i.hop-t),i.o.position.y=Math.sin(i.hop/.22*Math.PI)*.07,i.o.rotation.x=i.hop>0?0:Math.max(0,Math.sin(i.t*9))*.5}}}const fa=Date.UTC(2026,11,31,15,0,0),cd=Date.UTC(2026,11,24,15,0,0),Hr=(s,t)=>t>cd&&s<cd,ep=48*36e5,Lc=[1.6,4.15,6.7],Xs=7.8,iw=Xs+.5,Es=.9,vl=4.6,sw=14,Ic=4.2,rw=4.5;function Dc(s,t){const e=t>1?Math.min(.45,sw/(t-1)):0;return iw+s*e}function dh(s){return s?Dc(s-1,s)+Es+1.6:Xs+1.1}function Uc(s){return dh(s)+Ic+rw}const ow=4.5,Xi=5.65,aw=7.1,Xo=j("#aeb2bc",.95),ar=j("#874a3b",.85),mr=j("#474b53",.8),Fi=j("#38665a",.85),lr=j("#dfc6a3",.95),qo=j("#f4f7fc",1),lw=j("#a77e48",.48,.45),pa=j("#c8a45e",.65,.35),Nc=j("#6f4936",.9);function ni(s,t,e=!0){const n=new te(s,t);return n.castShadow=e,n.receiveShadow=!0,n}function ve(s,t,e,n,i,r,o,a){const l=ni(new It(i,r,o),a);return l.position.set(t,e,n),s.add(l),l}function ma(s,t,e,n,i){const r=e.clone().sub(t),o=ni(new Nt(n,n,r.length(),6),i,!1);o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new E(0,1,0),r.normalize()),s.add(o)}function hd(s,t,e,n,i){const r=[0,.18,.45,.75,1],o=12;for(let a=0;a<4;a++){const l=(h,d,f=0)=>{const u=1-h,m=e*.5*u+.8*h,_=n*.5*u+.18*h,g=d*2-1,p=a===0?g*m:a===1?m:a===2?-g*m:-m,y=a===0?_:a===1?-g*_:a===2?-_:g*_;return new E(p,t+i*(.25*h+.75*h*h)+.28*Math.pow(Math.abs(g),3)*Math.pow(1-h,3)+f,y)},c=(h,d,f)=>{const u=[],m=[d,...r.filter(p=>p>d)];for(let p=0;p<m.length-1;p++)for(let y=0;y<o;y++){const x=l(m[p],y/o,h),v=l(m[p],(y+1)/o,h),T=l(m[p+1],y/o,h),A=l(m[p+1],(y+1)/o,h);for(const C of[x,v,T,v,A,T])u.push(C.x,C.y,C.z)}const _=new Ae;_.setAttribute("position",new re(u,3)),_.computeVertexNormals();const g=ni(_,f);s.add(g)};mr.side=bn,qo.side=bn,c(0,0,mr),c(.055,.16,qo);for(let h=0;h<=o;h++)ma(s,l(0,h/o,-.01),l(.23,h/o,.012),.045,mr)}ve(s,0,t+i+.03,0,1.75,.15,.44,mr),ve(s,0,t+i+.13,0,1.55,.09,.35,qo)}function cw(s){const e=[];for(let n=0;n<12;n++){const i=n*Math.PI*2/12,r=(n+1)*Math.PI*2/12,o=Math.cos(i)*Xi,a=Math.sin(i)*Xi,l=Math.cos(r)*Xi,c=Math.sin(r)*Xi;ve(s,o,.16,a,.46,.32,.46,Xo),ve(s,o,1.62,a,.15,2.85,.15,Nc),ve(s,o,3.03,a,.34,.13,.34,mr),ve(s,o,3.12,a,.27,.07,.27,qo),ve(s,o,2.68,a,.31,.36,.31,Qe.warm),ma(s,new E(o,2.94,a),new E(l,2.94,c),.035,pa),ma(s,new E(o,2.18,a),new E(l,2.18,c),.025,pa),e.push({x:o,z:a,r:.23})}return e}function hw(){const s=new kt;s.name="bosingak",ve(s,0,.2,0,6.5,.4,5.7,Xo),ve(s,0,.46,0,6.08,.15,5.3,lr);for(let f=0;f<3;f++)ve(s,0,.08+f*.14,2.78-f*.22,2.5,.16+f*.12,.4,Xo);for(const f of[-2.66,0,2.66])for(const u of[-2.3,2.3])f===0&&u===2.3||(ve(s,f,.62,u,.48,.3,.48,Xo),ve(s,f,2.61,u,.31,3.8,.31,ar),ve(s,f,4.38,u,.48,.18,.48,Fi),ve(s,f,4.54,u,.63,.15,.63,lr));for(const f of[-2.3,2.3]){ve(s,0,4.56,f,5.8,.26,.35,ar),ve(s,0,4.78,f,6.25,.19,.45,Fi);for(let u=-5;u<=5;u++)ve(s,u*.52,4.82,f,.18,.27,.51,lr)}for(const f of[-2.66,2.66])ve(s,f,4.66,0,.38,.3,4.8,Fi);const t=new kt;t.name="bosingak-bell",t.position.set(0,2.8,0),s.add(t);const e=[[.48,1.72],[.67,1.62],[.79,1.35],[.9,.78],[1.08,.25],[1.17,.07],[1.17,0],[1.03,0]],n=ni(new ih(e.slice().reverse().map(([f,u])=>new ot(f,u)),24),lw);n.position.y=1.03-2.8,t.add(n);for(const f of[1.14,1.48,2.35]){const u=ni(new En(f<1.2?1.14:f<1.6?1.01:.74,.045,6,24),pa);u.rotation.x=Math.PI/2,u.position.y=f-2.8,t.add(u)}ve(s,0,3.55,0,.19,1.65,.19,Nc);const i=new kt;i.name="bosingak-striker",i.position.set(0,3.62,2.24),s.add(i);const r=ni(new Nt(.2,.2,2,10),Nc);r.rotation.x=Math.PI/2,r.position.set(0,-1.8,0),i.add(r);const o=ni(new Nt(.22,.22,.16,10),pa);o.rotation.x=Math.PI/2,o.position.set(0,-1.8,-.97),i.add(o);for(const f of[-.62,.62])ma(i,new E(0,0,f),new E(0,-1.8,f),.035,lr),ve(i,0,-.02,f,.23,.13,.14,Fi);ve(s,0,3.64,2.24,.38,.17,1.65,ar);const a=new sa("#ffc77b",0,4,2);a.name="bosingak-impact",a.position.set(0,1.9,1),s.add(a),hd(s,4.95,7.5,6.5,1.35),ve(s,0,6.06,0,4.65,.25,3.9,ar);for(const f of[-2.03,2.03])for(const u of[-1.67,1.67])ve(s,f,6.86,u,.25,1.5,.25,ar);for(const f of[-1.67,1.67]){ve(s,0,6.15,f,4.3,.18,.21,Fi),ve(s,0,7.45,f,4.52,.22,.33,Fi);for(let u=-4;u<=4;u++)u!==0&&ve(s,u*.43,6.53,f,.09,.58,.1,lr);ve(s,0,6.8,f,2.9,.85,.1,Qe.warm)}for(const f of[-2.03,2.03])ve(s,f,7.42,0,.33,.23,3.7,Fi);hd(s,7.55,5.35,4.6,1.6);const l=document.createElement("canvas");l.width=768,l.height=256;const c=l.getContext("2d");c.fillStyle="#18312d",c.fillRect(0,0,768,256),c.strokeStyle="#b29a68",c.lineWidth=12,c.strokeRect(16,16,736,224),c.fillStyle="#f1ddb0",c.font="bold 111px sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("보 신 각",384,128);const h=new $e(l);h.colorSpace=be;for(const f of[-2.57,2.57]){const u=ni(new Fe(2.8,.93),new ai({map:h}));u.position.set(0,4.25,f),u.rotation.y=f<0?Math.PI:0,s.add(u)}const d=ni(new Ta(.3),new ai({color:"#fce1a0"}),!1);return d.name="tree-star",d.position.y=9.46,s.add(d),s}function uw(s){let t=0,e=0,n=0;for(const i of Lc){const r=s-i;r>=-1.15&&r<-.45?t=-.23*Math.sin((r+1.15)/.7*Math.PI/2):r>=-.45&&r<0?t=-.23+.46*(.5-.5*Math.cos(Math.PI*(r+.45)/.45)):r>=0&&r<1.12&&(t=.23*Math.exp(-r*4)*Math.cos(r*8),e=.033*Math.exp(-r*4)*Math.sin(r*24),n=Math.exp(-r*10))}return{swing:t,vibration:e,flash:n}}function ud(s,t){const e=uw(t),n=s.getObjectByName("bosingak-striker"),i=s.getObjectByName("bosingak-bell"),r=s.getObjectByName("bosingak-impact");n&&(n.rotation.x=e.swing),i&&(i.rotation.x=e.vibration),r instanceof sa&&(r.intensity=e.flash*5)}const qi=j("#c9c5bf",.9),ga=j("#f4f7fc",1),xi=j("#536175",.55,.35),dd=j("#7895ad",.5,.25),dw=j("#344758",.8),Sr=j("#263f72",.8);function we(s,t,e,n,i,r,o,a,l=!0){const c=new te(new It(i,r,o),a);return c.position.set(t,e,n),c.castShadow=l,c.receiveShadow=!0,s.add(c),c}function Lo(s,t,e,n,i,r,o,a){const l=new te(new Nt(1,1,r,20),a);return l.scale.set(i/2,1,o/2),l.position.set(t,e,n),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function Ns(s,t,e,n,i,r,o,a,l="#28496e",c="#fdf8ed"){const h=document.createElement("canvas");h.width=512,h.height=160;const d=h.getContext("2d");d.fillStyle=l,d.fillRect(0,0,512,160),d.textAlign="center",d.textBaseline="middle",d.fillStyle=c,d.font="bold 60px sans-serif",d.fillText(t,256,e?58:80),e&&(d.font="bold 30px sans-serif",d.fillText(e,256,116));const f=new $e(h);f.colorSpace=be;const u=new ze({map:f,emissiveMap:f,emissive:"#ffffff",emissiveIntensity:.4,roughness:.8});Qe.facades.push(u);const m=new te(new Fe(o,a),u);return m.position.set(n,i,r),s.add(m),m}function fw(){const s=new kt;s.name="jongno-tower",we(s,0,1.6,0,22,3.2,17,qi),we(s,0,15.5,0,17,26,13,dd);for(const r of[-6.5,0,6.5])we(s,r,22.5,0,1.65,39,10.8,xi),we(s,r,22.5,6.8,1.65,39,.3,qi);const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d");e.fillStyle="#526b86",e.fillRect(0,0,256,512);for(let r=8;r<512;r+=22)for(let o=5;o<256;o+=24)e.fillStyle=(o*7+r*13)%19<6?"#d2a971":"#8098ac",e.fillRect(o,r,18,15);const n=new $e(t);n.colorSpace=be;const i=new ze({map:n,emissiveMap:n,emissive:"#ffffff",emissiveIntensity:.45,roughness:.65});Qe.facades.push(i);for(const r of[-6.6,6.6]){const o=new te(new Fe(16.8,26),i);o.position.set(0,15.5,r),o.rotation.y=r<0?Math.PI:0,s.add(o)}Lo(s,0,39.7,0,23,1.4,16,xi),Lo(s,0,41.7,0,22,2.7,15,dd),Lo(s,0,43.2,0,23.5,.65,16.2,qi),Lo(s,0,43.64,0,22.8,.24,15.5,ga);for(let r=0;r<20;r++){const o=r/20*Math.PI*2,a=we(s,Math.cos(o)*10.5,41.7,Math.sin(o)*7.2,.13,2.7,.13,xi,!1);a.rotation.y=-o}return Ns(s,"종로타워","JONGNO",0,4.2,8.6,8,1.6),s}function fd(s){const t=new kt;t.name="jonggak-entrance-"+s,we(t,0,.08,0,3.6,.16,4.3,qi),we(t,0,.19,-.25,2.8,.1,3.65,dw);for(let n=0;n<7;n++)we(t,0,.22,-1.75+n*.46,2.66,.045,.2,qi,!1);for(const n of[-1.57,1.57])we(t,n,.57,0,.16,1.05,4.1,xi),we(t,n,1.14,0,.18,.16,4.1,ga,!1),we(t,n,1.9,-1.72,.15,2.75,.15,xi),we(t,n,1.9,1.72,.15,2.75,.15,xi),we(t,n,2.98,0,.18,.13,4,xi);we(t,0,3.17,0,3.52,.2,4.15,Sr),we(t,0,3.32,0,3.45,.12,4,ga,!1),we(t,0,2.95,1.82,3.34,.7,.15,Sr),Ns(t,"① 종각역",`Jonggak  ${s}번 출구`,0,2.95,1.91,3.32,.7);const e=Ns(t,"① 종각역",`Jonggak  ${s}`,0,2.95,-1.91,3.32,.7);return e.rotation.y=Math.PI,t}function pw(){const s=new kt;return s.name="jongno-wayfinding",we(s,0,.2,0,.4,.4,.4,qi),we(s,0,1.65,0,.1,3.2,.1,xi),we(s,0,2.78,0,2.75,.52,.1,Sr),Ns(s,"광화문 ←","종로",0,2.78,.06,2.74,.52),we(s,.45,2.12,0,2.8,.52,.1,Sr),Ns(s,"인사동 →","종로2가",.45,2.12,.06,2.78,.52),we(s,0,1.46,0,2.05,.44,.1,Sr),Ns(s,"청계천 ↓","",0,1.46,.06,2.04,.44),s}function mw(s){const t=new kt;t.name="jongno-avenue";const e=j("#737883",.98),n=j("#e5e2d9",1),i=j("#e6c378",1);for(const r of[-1,1]){const o=r*(s+17);we(t,o,-.004,0,34,.012,13,e,!1);for(let a=4;a<33;a+=5)for(const l of[-3.3,3.3])we(t,r*(s+a),.012,l,2.5,.012,.1,n,!1);for(const a of[-.2,.2])we(t,o,.012,a,34,.012,.11,i,!1);for(let a=0;a<8;a++)we(t,r*(s+1.8),.013,(a-3.5)*1.34,2.4,.012,.74,n,!1);for(const a of[-6.7,6.7])we(t,o,.08,a,34,.16,.32,qi,!1),we(t,o,.18,a,34,.05,.14,ga,!1)}return t}const gw=new zt("#7fb6ee"),pd=new zt("#f6e6dc"),Io={top:"#0a1230",horizon:"#2b3564",sun:"#b4c6ff",sunI:.55,sky:"#4a5a94",ground:"#aab8dc",hemiI:.72,night:1},md={top:"#7fb6ee",horizon:"#f6e6dc",sun:"#ffe0bd",sunI:2.3,sky:"#d6e8ff",ground:"#ffffff",hemiI:1.25,night:0},Do=[{h:0,...Io},{h:5.6,...Io},{h:6.8,top:"#5d7fc4",horizon:"#ffc4a6",sun:"#ffb78a",sunI:1.1,sky:"#b9c6ee",ground:"#ffe9de",hemiI:.9,night:.35},{h:8,top:"#8fbfee",horizon:"#ffdcc8",sun:"#ffd6ae",sunI:1.9,sky:"#d6e8ff",ground:"#ffffff",hemiI:1.15,night:0},{h:10,...md},{h:15.3,...md},{h:16.6,top:"#7d9ad6",horizon:"#ffd0a8",sun:"#ffc690",sunI:2.1,sky:"#f1ebf0",ground:"#fff6ef",hemiI:1.15,night:.05},{h:17.4,top:"#4c5fa6",horizon:"#ffae86",sun:"#ffa774",sunI:1.6,sky:"#eadbe2",ground:"#fff0e8",hemiI:1,night:.4},{h:18.4,top:"#17214b",horizon:"#5d5385",sun:"#c7b4ff",sunI:.55,sky:"#56619a",ground:"#b9bfdc",hemiI:.65,night:.9},{h:19.2,...Io},{h:24,...Io}],_w=new zt,vw=new zt;function cr(s,t,e,n){return n.copy(_w.set(s)).lerp(vw.set(t),e)}function np(){const s=new URLSearchParams(location.search).get("hour");if(s!==null&&!Number.isNaN(Number(s)))return(Number(s)%24+24)%24;const t=new Date;return(t.getUTCHours()+9+t.getUTCMinutes()/60)%24}function xw(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ge(s,t,e=!0){const n=new te(s,t);return n.castShadow=e,n.receiveShadow=!0,n}const yw=["종로서점","금은방","시계수리","빈대떡","한지공방","종각다방","국밥","인쇄소","낙원악기","사진관","설렁탕","칼국수","족발","문구","오래된 책방","찻집","전통과자","안경","국수집","광화문 약방","만두","한복","레코드","종로 포차","전집","백반","수선집","도장","떡집","붕어빵"],Xr=()=>j("#f4f7fc",1);function Mw(s,t){const e=new kt;e.add(Ge(new Nt(.12,.18,.9,5).translate(0,.45,0),j("#6b4a33",.9)));const n=["#2f5e45","#376b4f","#2b5741"],i=3;for(let r=0;r<i;r++){const o=1.25-r*.32,a=1.35-r*.18,l=.7+r*.75,c=Ge(new Be(o,a,7).translate(0,a/2,0),j(n[r%3],.95));c.position.y=l,c.rotation.y=t()*3,e.add(c);const h=Ge(new Be(o*.72,a*.55,7).translate(0,a*.55/2,0),Xr());h.position.y=l+a*.48,h.rotation.y=c.rotation.y,e.add(h)}return e.scale.setScalar(s),e}function ww(s,t){const e=new kt,n=j("#5d4434",.95);e.add(Ge(new Nt(.1,.2,2.6,6).translate(0,1.3,0),n));for(let i=0;i<5;i++){const r=.9+t()*.8,o=Ge(new Nt(.03,.07,r,5).translate(0,r/2,0),n);o.position.y=1.4+t()*1.1,o.rotation.set((t()-.5)*.4,t()*Math.PI*2,.6+t()*.5,"YXZ"),e.add(o)}return e.scale.setScalar(s),e}function bw(){const s=new kt,t=j("#2f3540",.5,.4);s.add(Ge(new Nt(.06,.09,3.2,6).translate(0,1.6,0),t));const e=Ge(new Nt(.16,.26,.42,6).translate(0,3.35,0),sp);return s.add(e),s.add(Ge(new Be(.34,.25,6).translate(0,3.68,0),t)),s.add(Ge(new Be(.3,.12,6).translate(0,3.82,0),Xr(),!1)),s}function gd(){const s=new kt,t=j("#a8774e",.85),e=j("#33363d",.5,.4);for(let n=0;n<3;n++)s.add(Ge(new It(1.8,.06,.14).translate(0,.48,-.18+n*.18),t));for(let n=0;n<2;n++)s.add(Ge(new It(1.8,.14,.05).translate(0,.72+n*.18,-.3),t));for(const n of[-.75,.75])s.add(Ge(new It(.06,.5,.5).translate(n,.25,-.05),e));return s.add(Ge(new It(1.7,.05,.42).translate(0,.535,-.02),Xr(),!1)),s}const ip=[],sp=Zi(new ze({color:"#fff1c9",roughness:.4,emissive:"#ffd88a",emissiveIntensity:.6,flatShading:!0}));function Sw(s,t,e,n,i){const r=new kt,o=document.createElement("canvas");o.width=64,o.height=128;const a=o.getContext("2d"),l=document.createElement("canvas");l.width=64,l.height=128;const c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,64,128),a.fillStyle=n,a.fillRect(0,0,64,128);for(let m=6;m<128;m+=12)for(let _=4;_<64;_+=12){const g=i()<.45;a.fillStyle="rgba(80,100,130,0.55)",a.fillRect(_,m,7,6),g&&(c.fillStyle=i()<.8?"#ffd28a":"#cfe3ff",c.fillRect(_,m,7,6))}const h=[Math.max(1,Math.round(s/5)),Math.max(1,Math.round(t/10))],d=m=>{const _=new $e(m);return _.colorSpace=be,_.wrapS=_.wrapT=jo,_.repeat.set(h[0],h[1]),_},f=new ze({map:d(o),emissiveMap:d(l),emissive:"#ffffff",emissiveIntensity:0,roughness:.9});ip.push(f);const u=new te(new It(s,t,e).translate(0,t/2,0),f);return r.add(u),r.add(Ge(new It(s+.3,.35,e+.3).translate(0,t+.17,0),Xr(),!1)),r}function Ew(){const s=new kt,t=new te(new Te(1,1).scale(38,14,30),j("#5d7f6a",1));t.position.y=-2,s.add(t);const e=new te(new Te(1,1).scale(30,12.2,23),Xr());e.position.y=.4,s.add(e);const n=j("#eef0f2",.5);return s.add(Ge(new Nt(.9,1.4,16,8).translate(0,18,0),n,!1)),s.add(Ge(new Nt(3.4,2.6,3.2,10).translate(0,26.5,0),j("#d9dde3",.4))),s.add(Ge(new Nt(2.2,3.4,1.2,10).translate(0,28.7,0),n,!1)),s.add(Ge(new Nt(.25,.5,9,6).translate(0,33.5,0),j("#d0463c",.6),!1)),s}class Tw{colliders=[];stalls=[];ground;sun;kiteMarker;hemi;skyTop=gw.clone();skyBottom=pd.clone();lampLights=[];stars;media=new $M;cats=[];sparrows=[];pools;steam;steamBase=[];heavy=!1;flakeCount=1800;flakeSpeed=1;night=0;flakes;flakeData;t=0;constructor(t,e,n=!1){const i=xw(42),r=new te(new Ue(400,24,12),new li({side:rn,depthWrite:!1,fog:!1,uniforms:{top:{value:this.skyTop},bottom:{value:this.skyBottom}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bottom; varying vec3 vP;
          void main(){ float h = clamp(vP.y*1.6+0.05,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0);
          #include <colorspace_fragment>
          }`}));r.renderOrder=-1,t.add(r),t.fog=new ta(pd.clone().lerp(new zt("#ffffff"),.2),70,240),this.hemi=new X0("#d6e8ff","#ffffff",1.25),t.add(this.hemi),this.sun=new $0("#ffe0bd",2.3),this.sun.position.set(-22,20,14),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(n?1024:2048,n?1024:2048);const o=this.sun.shadow.camera;o.left=o.bottom=-Ft-2,o.right=o.top=Ft+2,o.near=1,o.far=140,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.ground=new te(new Fe(Ft*2,Ft*2).rotateX(-Math.PI/2),new ze({map:e.texture,roughness:.92})),this.ground.receiveShadow=!0,t.add(this.ground);const a=new te(new Fe(600,600).rotateX(-Math.PI/2),new ze({color:"#eef2f8",roughness:1}));a.position.y=-.02,a.receiveShadow=!0,t.add(a);const l=new ze({color:"#c2bcb3",roughness:.95});for(const[O,B,G,N]of[[0,-Ft-9,wn*2,18],[0,Ft+14,wn*2,28],[-Ft-9,0,18,wn*2],[Ft+9,0,18,wn*2]]){const nt=new te(new Fe(G,N).rotateX(-Math.PI/2),l);nt.position.set(O,-.01,B),nt.receiveShadow=!0,t.add(nt)}const c=(O,B,G,N)=>{O.position.set(B,0,G),t.add(O),N>0&&this.colliders.push({x:B,z:G,r:N})},h=(O,B,G)=>{for(let N=0;N<6.28;N+=.8)if(Tc(O+Math.cos(N)*G,B+Math.sin(N)*G))return!1;return!this.colliders.some(N=>Math.hypot(N.x-O,N.z-B)<N.r+G+.6)};c(hw(),0,0,ow);const d=new kt;t.add(d),this.colliders.push(...cw(d));for(const O of[-2.8,2.8]){const B=new sa("#ffd5a0",0,15,1.3);B.position.set(0,4,O),t.add(B),this.lampLights.push(B)}const f=[],u=wn+.7;let m=0;for(const O of[-38,-25,-12,12,25,38])for(const B of[0,1]){const G=[];for(const N of[-1,1]){const nt=B===0?N*u:O,tt=B===0?O:N*u,it=bw();it.scale.setScalar(1.3),c(it,nt,tt,.3),G.push(new E(nt,4.6,tt))}if(f.push(...KM(G[0],G[1],.45,12)),m++%(n?6:3)===0){const N=new sa("#ffcf8a",0,17,1.3);N.position.set(B===0?0:O,4.2,B===0?O:0),t.add(N),this.lampLights.push(N)}}const _=new ai({color:"#ffffff"});Qe.bulbs.push(_);const g=new vr(new Ue(.06,5,4),_,f.length),p=new Ie,y=["#ffd98a","#ffe9c2","#ffc46b"];f.forEach((O,B)=>{p.position.copy(O),p.updateMatrix(),g.setMatrixAt(B,p.matrix),g.setColorAt(B,new zt(y[B%3]))}),g.frustumCulled=!1,t.add(g);const x=[["호떡","#d4553f",-u-1.5,-19,Math.PI/2],["어묵","#e07b2c",u+1.5,-32,-Math.PI/2],["붕어빵","#d4553f",-22,u+1.4,Math.PI],["군밤","#c0482f",19,-u-1.4,0],["떡볶이","#e07b2c",-u-1.5,21,Math.PI/2],["군고구마","#c0482f",33,u+1.4,Math.PI],["닭꼬치","#d4553f",-35,-u-1.4,0]];for(const[O,B,G,N,nt]of x){const tt=ad(O,B);tt.rotation.y=nt,c(tt,G,N,1.45),this.stalls.push(new E(G,0,N));for(let it=0;it<7;it++)this.steamBase.push(G-Math.cos(nt)*.6,N+Math.sin(nt)*.6,i())}const v=ad("연 가게","#845038",!1);v.name="kite-shop",v.rotation.y=Math.PI/2,this.kiteMarker=GM(),this.kiteMarker.visible=!1,v.add(WM(),this.kiteMarker),c(v,br.x,br.z,1.35);const T=new Float32Array(this.steamBase.length/3*3),A=new Ae;A.setAttribute("position",new We(T,3));const C=document.createElement("canvas");C.width=C.height=64;const I=C.getContext("2d"),b=I.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"rgba(255,255,255,0.55)"),b.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=b,I.fillRect(0,0,64,64),this.steam=new zo(A,new xr({size:.9,map:new $e(C),transparent:!0,depthWrite:!1,opacity:.5})),this.steam.frustumCulled=!1,t.add(this.steam);for(let O=0;O<4;O++){const B=O/4*Math.PI*2+Math.PI/4,G=gd();if(G.rotation.y=Math.atan2(-Math.cos(B),-Math.sin(B)),c(G,Math.cos(B)*(Is+2.2),Math.sin(B)*(Is+2.2),1),O===0||O===2){const N=new ew(O===0?"#e2964a":"#5b5f66");N.group.position.set(.45,.56,-.02),G.add(N.group),this.cats.push(N)}}for(const[O,B,G]of[[u+1.3,-27,-Math.PI/2],[-u-1.3,33,Math.PI/2],[-30,-u-1.3,0],[26,u+1.3,Math.PI]]){const N=gd();N.rotation.y=G,c(N,O,B,1)}const M=document.createElement("canvas");M.width=M.height=64;const P=M.getContext("2d"),D=P.createRadialGradient(32,32,0,32,32,32);D.addColorStop(0,"rgba(255,214,150,1)"),D.addColorStop(1,"rgba(255,214,150,0)"),P.fillStyle=D,P.fillRect(0,0,64,64),this.pools=new ai({map:new $e(M),transparent:!0,opacity:0,depthWrite:!1,blending:Os});const H=this.colliders.filter(O=>O.r===.3),X=new vr(new Fe(1,1).rotateX(-Math.PI/2),this.pools,H.length+x.length),V=new Ie;[...H,...x.map(([,,O,B])=>({x:O,z:B}))].forEach((O,B)=>{V.position.set(O.x,.04,O.z),V.scale.setScalar(B<H.length?7.5:6),V.updateMatrix(),X.setMatrixAt(B,V.matrix)}),X.renderOrder=1,t.add(X);for(const[O,B]of[[1,1],[-1,-1],[1,-1]]){const G=[[16,20],[30,14],[22,34],[36,30]].map(([nt,tt])=>new E(nt*O,0,tt*B)),N=new nw(G,5+Math.floor(i()*3));t.add(N.group),this.sparrows.push(N)}for(let O=0;O<44;O++){const B=O%4,G=i()*Ft*2-Ft,N=Ft-1.2-i()*2.4,[nt,tt]=B===0?[G,-N]:B===1?[G,N]:B===2?[-N,G]:[N,G];if(!h(nt,tt,1.4))continue;const it=i()<.5?Mw(.8+i()*.5,i):ww(.9+i()*.5,i);it.rotation.y=i()*6,c(it,nt,tt,.45)}const W=Ft+3.2,Q=j("#f1f5fb",1);for(let O=0;O<4;O++)for(const B of[-1,1]){let G=wn+2.2;for(;G<W+2;){const N=6+i()*4,nt=7.5+i()*9,tt=B*(G+N/2),it=YM(N,nt,9,i,yw);O===0?it.position.set(tt,0,-W):O===1?(it.position.set(tt,0,W),it.rotation.y=Math.PI):O===2?(it.position.set(-W,0,tt),it.rotation.y=Math.PI/2):(it.position.set(W,0,tt),it.rotation.y=-Math.PI/2),t.add(it),G+=N+.15}for(let N=wn+4+i()*3;N<Ft-1;N+=4.5+i()*5){const nt=Math.floor(i()*9),tt=nt<3?QM():nt<5?JM(["#3a8fb7","#d4553f","#2f6b4f","#e9e4d6"][Math.floor(i()*4)]):nt<6?ZM(["#c8382e","#2a5d9c","#f1efe8"][Math.floor(i()*3)]):nt<7?jM():tw([`따뜻한
어묵`,`호빵
있어요`,"군고구마",`따끈한
코코아`,`붕어빵
3개`,`오늘은
첫눈`][Math.floor(i()*6)]),it=Ft+2.3+i()*.5,[Xt,Vt]=O===0?[B*N,-it]:O===1?[B*N,it]:O===2?[-it,B*N]:[it,B*N];tt.position.set(Xt,0,Vt),tt.rotation.y=(O===0?0:O===1?Math.PI:O===2?Math.PI/2:-Math.PI/2)+(nt>=3&&nt<5?Math.PI/2:0)+(i()-.5)*.3,t.add(tt)}for(let N=wn+3;N<Ft;N+=2.6+i()*2){const nt=.7+i()*.7,tt=Ge(new Te(1,0).scale(1.5*nt,.6*nt,1*nt),Q),it=Ft+1.2+i()*.8,[Xt,Vt]=O===0?[B*N,-it]:O===1?[B*N,it]:O===2?[-it,B*N]:[it,B*N];tt.position.set(Xt,0,Vt),tt.rotation.y=O<2?i()*.4:Math.PI/2+i()*.4,t.add(tt)}}t.add(mw(Ft));const q=fw();q.position.set(25,0,-76),t.add(q);const lt=fd(4);lt.position.set(-9,0,-16),t.add(lt);for(const O of[-1.42,0,1.42])this.colliders.push({x:-9,z:-16+O,r:1.7});const pt=fd(3);pt.position.set(10.2,0,Ft+2.7),pt.rotation.y=Math.PI,t.add(pt);const _t=pw();c(_t,wn+1,-9.4,.23),this.media.group.position.set(Ft+19,0,0),this.media.group.rotation.y=-Math.PI/2,t.add(this.media.group);const Ht=ld("종각 / 청계천");c(Ht,0,Ft+.9,0);const Qt=ld("광화문  2027");Qt.rotation.y=Math.PI/2,c(Qt,-Ft-.9,0,0);const oe=["#e9e1d6","#dfe5ec","#efe6da","#d9d4cf","#e5dccd","#cfd9e3"];for(let O=0;O<80;O++){const B=i()*Math.PI*2,G=Ft+30+i()*50,N=Math.cos(B)*G,nt=Math.sin(B)*G;if(nt<-Ft&&Math.abs(N)<22||Math.hypot(N-25,nt+76)<23||Math.abs(nt)<22&&Math.abs(N)>Ft||nt<-90&&N<-30&&N>-130||Math.abs(N)<6)continue;const tt=Sw(7+i()*11,14+i()*30,7+i()*9,oe[O%oe.length],i);tt.position.set(N,0,nt),tt.lookAt(0,0,0),t.add(tt)}const ee=Ew();ee.scale.setScalar(2.6),ee.position.set(-80,0,-190),t.add(ee);const et=4200;this.flakeData=new Float32Array(et*3);const rt=new Float32Array(et*3);for(let O=0;O<et;O++)rt[O*3]=(i()-.5)*50,rt[O*3+1]=i()*22,rt[O*3+2]=(i()-.5)*50,this.flakeData[O*3]=.6+i()*.8,this.flakeData[O*3+1]=i()*6.28,this.flakeData[O*3+2]=.3+i()*.6;const bt=new Ae;bt.setAttribute("position",new We(rt,3));const Rt=document.createElement("canvas");Rt.width=Rt.height=32;const Et=Rt.getContext("2d"),$t=Et.createRadialGradient(16,16,0,16,16,16);$t.addColorStop(0,"rgba(255,255,255,1)"),$t.addColorStop(.5,"rgba(255,255,255,0.8)"),$t.addColorStop(1,"rgba(255,255,255,0)"),Et.fillStyle=$t,Et.fillRect(0,0,32,32),this.flakes=new zo(bt,new xr({size:.13,map:new $e(Rt),transparent:!0,depthWrite:!1,fog:!0})),this.flakes.frustumCulled=!1,this.flakes.geometry.setDrawRange(0,this.flakeCount),t.add(this.flakes);const pe=[];for(let O=0;O<700;O++){const B=i()*Math.PI*2,G=Math.acos(.15+i()*.85);pe.push(Math.sin(G)*Math.cos(B)*320,Math.cos(G)*320,Math.sin(G)*Math.sin(B)*320)}const L=new Ae;L.setAttribute("position",new re(pe,3)),this.stars=new zo(L,new xr({size:1.6,sizeAttenuation:!1,color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthWrite:!1})),t.add(this.stars),this.setClock(np())}setBillboard(t){this.media.top=t}setHeavySnow(t){this.heavy=t,this.flakeCount=t?4200:1800,this.flakeSpeed=t?1.35:1,this.flakes.geometry.setDrawRange(0,this.flakeCount),this.flakes.material.size=t?.17:.13}get heavySnow(){return this.heavy}setClock(t){let e=0;for(;e<Do.length-2&&Do[e+1].h<=t;)e++;const n=Do[e],i=Do[e+1],r=se.smoothstep(t,n.h,i.h);cr(n.top,i.top,r,this.skyTop),cr(n.horizon,i.horizon,r,this.skyBottom),cr(n.sun,i.sun,r,this.sun.color),this.sun.intensity=se.lerp(n.sunI,i.sunI,r),cr(n.sky,i.sky,r,this.hemi.color),cr(n.ground,i.ground,r,this.hemi.groundColor),this.hemi.intensity=se.lerp(n.hemiI,i.hemiI,r),this.night=se.lerp(n.night,i.night,r);const o=this.sun.parent?this.sun.parent.fog:null;o instanceof ta&&o.color.copy(this.skyBottom).lerp(this.skyTop,.15);const a=se.clamp((t-7)/10,0,1),l=-.9+a*2.2,c=this.night>.6?.75:.25+Math.sin(a*Math.PI)*.45;this.sun.position.set(Math.cos(l)*Math.cos(c)*-30,Math.sin(c)*30,Math.sin(l)*Math.cos(c)*30);const h=this.night;for(const d of this.lampLights)d.intensity=h*9;sp.emissiveIntensity=.5+h*2.2;for(const d of ip)d.emissiveIntensity=h*1.1;for(const d of Qe.facades)d.emissiveIntensity=.16+h*.95;Qe.warm.emissiveIntensity=.25+h*1.9;for(const d of Qe.bulbs)d.color.setScalar(.8+h*.2);this.pools.opacity=h*.32,this.stars.material.opacity=Math.max(0,h-.3)*1.2}critters(t,e,n){for(const i of this.cats)i.update(t,e);for(const i of this.sparrows)i.update(t,n)}update(t,e){this.t+=t;const n=this.flakes.geometry.attributes.position,i=n.array;for(let o=0;o<this.flakeCount;o++){const a=this.flakeData[o*3]*this.flakeSpeed;i[o*3+1]-=a*t,i[o*3]+=Math.sin(this.t*.8+this.flakeData[o*3+1])*this.flakeData[o*3+2]*t,i[o*3+1]<0&&(i[o*3+1]+=22);for(const l of[0,2]){const c=l===0?e.x:e.z;i[o*3+l]-c>25?i[o*3+l]-=50:i[o*3+l]-c<-25&&(i[o*3+l]+=50)}}n.needsUpdate=!0,this.media.update(t);const r=this.steam.geometry.attributes.position;for(let o=0;o<r.count;o++){const a=(this.t*.35+this.steamBase[o*3+2])%1;r.setXYZ(o,this.steamBase[o*3]+Math.sin(a*5+o)*.25*a,1.3+a*2.6,this.steamBase[o*3+1]+Math.cos(a*4+o*2)*.25*a)}r.needsUpdate=!0}}const Nn=Ft-1.2,Ca=[{id:"red",label:"빨간 방울",color:"#d8433a"},{id:"gold",label:"금색 방울",color:"#e8b440"},{id:"blue",label:"파란 방울",color:"#3d82c4"},{id:"pink",label:"분홍 방울",color:"#ef8fae"},{id:"white",label:"하얀 방울",color:"#f4f1ea"},{id:"star",label:"별",color:"#ffd45c"},{id:"bell",label:"종",color:"#d9a43a"},{id:"sock",label:"복주머니",color:"#c8362f"},{id:"flake",label:"눈꽃",color:"#cfe8ff"}],Yo=40,pn=160,Aw=10*6e4,Rw=3,Cw=3,Pw=5e3,rp="익명",Lw=/(https?:|www\.|\.(com|net|org|kr|io|me|ly|gg|xyz|co|shop|site|link)\b|open\.?kakao|오픈\s*채팅|오픈톡|t\.me|discord|텔레그램|텔레|카톡\s*아이디|카카오\s*아이디|닷컴)/i;function Iw(s){const t=ca(s,Yo);return t.length<2?{ok:!1,why:"empty"}:Ws(t)?{ok:!1,why:"bad"}:Lw.test(t)?{ok:!1,why:"link"}:t.replace(/[\s\-.()]/g,"").match(/\d{7,}/)?{ok:!1,why:"number"}:{ok:!0,text:t}}const _d={empty:"소원을 두 글자 이상 적어 주세요",bad:"쓸 수 없는 말이 들어 있어요",link:"링크나 연락처는 걸 수 없어요",number:"긴 숫자는 걸 수 없어요",wait:"소원은 10분에 하나씩 걸 수 있어요",day:"오늘은 소원을 다 걸었어요"};function hr(s){return{id:s.id,n:s.n,text:s.text,orn:s.orn,name:s.name,cheers:s.cheers,createdAt:s.createdAt}}const Dw="modulepreload",Uw=function(s){return"/snowman/"+s},vd={},Nw=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};var o=c;document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=c(e.map(h=>{if(h=Uw(h),h in vd)return;vd[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":Dw,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((m,_)=>{u.addEventListener("load",m),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})},xd="phc_LxlxkRPR9GLVWjdOY0cStbiQgEOMXT9TuI1itugRnMv",yd="https://us.i.posthog.com";let _a=null;const Oc=[],Ow=new URLSearchParams(location.search).has("qa"),Fw=new Set(["enter","wish_hint_view","wish_open","wish_hang"]);function kw(s){!s||!xd||!yd||Nw(async()=>{const{default:t}=await import("./module-CO5oNKJj.js");return{default:t}},[]).then(({default:t})=>{t.init(xd,{api_host:yd,person_profiles:"identified_only",autocapture:!1,capture_pageview:!0,capture_pageleave:!0,disable_session_recording:!0,advanced_disable_flags:!0}),t.register({app:"snowman-town"}),new URLSearchParams(location.search).has("qa")&&t.register({qa:!0}),_a=t;for(const[e,n]of Oc.splice(0))_a.capture(e,n)})}function ge(s,t={}){Fw.has(s)&&(t={...t,wish_entry:"walk_guide_v1"}),Ow&&(window.__events??=[]).push([s,t]),_a?_a.capture(s,t):Oc.length<50&&Oc.push([s,t])}const bs={red:"ball",gold:"ball",blue:"ball",pink:"ball",white:"ball",star:"star",bell:"bell",sock:"sock",flake:"flake"},xl=Object.fromEntries(Ca.map(s=>[s.id,s.color]));function Bw(){const s=pr([new Ue(.15,9,6).scale(1,.89,.65).translate(0,-.035,0),new Nt(.075,.105,.11,6).translate(0,.11,0),new En(.074,.022,5,10).rotateX(Math.PI/2).translate(0,.07,0)]),t=()=>new It(.36,.045,.03),e=pr([t(),t().rotateZ(Math.PI/3),t().rotateZ(-Math.PI/3)]),n=pr([new Nt(.05,.17,.26,12).translate(0,0,0),new Ue(.05,8,6).translate(0,-.14,0),new En(.035,.012,6,10).translate(0,.15,0)]),r={ball:pr([new Ue(.19,14,10),new Nt(.05,.05,.06,8).translate(0,.2,0)]),star:new Ta(.24,0).scale(1,1.25,.45),bell:n,sock:s,flake:e};for(const o of Object.values(r))o.scale(.82,.82,.82);return r}function zw(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,240,190,0.95)"),e.addColorStop(.35,"rgba(255,214,120,0.45)"),e.addColorStop(1,"rgba(255,200,90,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new $e(s);return n.colorSpace=be,n}function Hw(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d");t.lineJoin=t.lineCap="round",t.beginPath(),t.moveTo(32,4),t.lineTo(60,21),t.lineTo(60,60),t.lineTo(4,60),t.lineTo(4,21),t.closePath(),t.fillStyle="#fff4d7",t.fill(),t.strokeStyle="#342716",t.lineWidth=5,t.stroke(),t.beginPath(),t.arc(32,22,3,0,Math.PI*2),t.fillStyle=t.strokeStyle,t.fill(),t.beginPath(),t.moveTo(16,36),t.lineTo(48,36),t.moveTo(16,47),t.lineTo(39,47),t.stroke();const e=new $e(s);return e.colorSpace=be,e}function Vw(){const s=[];for(let n=0;n<4;n++)for(let i=0;i<pn/4;i++){const r=(i+n%2*.5)/(pn/4)*Math.PI*2,o=Xi+(n<2?.09:-.09),a=n<2?2.78-n*.39:2.03-(n-2)*.38;s.push({pos:new E(Math.cos(r)*o,a,Math.sin(r)*o),yaw:Math.atan2(Math.cos(r),Math.sin(r))})}let t=7;const e=()=>((t=t*16807%2147483647)-1)/2147483646;for(let n=s.length-1;n>0;n--){const i=Math.floor(e()*(n+1));[s[n],s[i]]=[s[i],s[n]]}return s}class Gw{group=new kt;geo=Bw();mats;meshes;paperTags;pickMesh;pickIds=[];slotList=Vw();wishes=new Map;landed=[];slotOf=new Map;flying=[];highlightId=null;time=0;o=new Ie;c=new zt;halo;constructor(t){const e=(n,i)=>{const r=new ze({color:"#ffffff",roughness:n,metalness:i});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.38;`)},r};this.mats={ball:e(.25,.35),star:e(.3,.4),bell:e(.3,.6),sock:e(.85,0),flake:e(.4,.1)},this.meshes={};for(const n of Object.keys(this.geo)){const i=new vr(this.geo[n],this.mats[n],pn);i.count=0,i.frustumCulled=!1,i.instanceMatrix.setUsage(Ur),this.meshes[n]=i,this.group.add(i)}this.pickMesh=new vr(new Ue(.42,6,4),new ai({visible:!1}),pn),this.pickMesh.count=0,this.pickMesh.frustumCulled=!1,this.group.add(this.pickMesh),this.paperTags=new vr(new Fe(.35,.42).translate(.11,-.17,.2),new ai({map:Hw(),alphaTest:.5,side:bn,toneMapped:!1}),pn),this.paperTags.name="wish-paper-tags",this.paperTags.count=0,this.paperTags.visible=!1,this.paperTags.frustumCulled=!1,this.paperTags.instanceMatrix.setUsage(Ur),this.group.add(this.paperTags),this.halo=new Vs(new Ki({map:zw(),blending:Os,transparent:!0,depthWrite:!1,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=5,this.group.add(this.halo),t.add(this.group)}get size(){return this.wishes.size}showPaperTags(t){this.paperTags.visible=t&&this.paperTags.count>0}has(t){return this.wishes.has(t)}getWish(t){return this.wishes.get(t)}list(){return[...this.wishes.values()]}readable(){return this.landed}set(t){this.wishes.clear();for(const e of t)this.wishes.set(e.id,e);this.trim(),this.assign(),this.rebuild()}makeMesh(t){const e=new te(this.geo[bs[t]],this.mats[bs[t]].clone());return e.material.color.set(xl[t]),e}add(t,e){if(!this.wishes.has(t.id)){if(this.wishes.set(t.id,t),this.trim(),this.assign(),e){const n=new te(this.geo[bs[t.orn]],this.mats[bs[t.orn]].clone());n.material.color.set(xl[t.orn]),n.position.copy(e),this.group.parent?.add(n),this.flying.push({w:t,mesh:n,from:e.clone(),t:0})}this.rebuild()}}remove(t){this.wishes.delete(t)&&(this.slotOf.delete(t),this.rebuild())}update(t,e){const n=this.wishes.get(t);n&&Object.assign(n,e)}trim(){if(this.wishes.size<=pn)return;const t=[...this.wishes.values()].sort((e,n)=>e.n-n.n);for(const e of t.slice(0,this.wishes.size-pn))this.wishes.delete(e.id),this.slotOf.delete(e.id)}assign(){const t=new Set;for(const[e,n]of this.slotOf)this.wishes.has(e)&&t.add(n);for(const e of[...this.wishes.values()].sort((n,i)=>n.n-i.n)){if(this.slotOf.has(e.id))continue;let n=e.n%pn;for(;t.has(n);)n=(n+1)%pn;t.add(n),this.slotOf.set(e.id,n)}}slotsFor(t){const e=new Set;for(const i of t){const r=this.slotOf.get(i.id);r!==void 0&&e.add(r)}const n=[];for(const i of[...t].sort((r,o)=>r.n-o.n)){let r=this.slotOf.get(i.id);if(r===void 0){for(r=i.n%pn;e.has(r);)r=(r+1)%pn;e.add(r)}n[t.indexOf(i)]=this.slotList[r].pos.clone()}return n}slotWorld(t){const e=this.slotOf.get(t);return e===void 0?null:this.slotList[e].pos.clone()}flyingIds(){return new Set(this.flying.map(t=>t.w.id))}rebuild(){const t=this.flyingIds();this.landed=[...this.wishes.values()].filter(r=>!t.has(r.id));const e={ball:0,star:0,bell:0,sock:0,flake:0};this.pickIds=[];let n=0,i=0;for(const r of this.wishes.values()){const o=this.slotOf.get(r.id);if(o===void 0)continue;const a=this.slotList[o];if(this.o.position.copy(a.pos),this.o.rotation.set(0,a.yaw,0),this.o.scale.setScalar(1),this.o.updateMatrix(),this.pickMesh.setMatrixAt(n++,this.o.matrix),this.pickIds.push(r.id),t.has(r.id))continue;this.paperTags.setMatrixAt(i++,this.o.matrix);const l=bs[r.orn],c=this.meshes[l],h=e[l]++;c.setMatrixAt(h,this.o.matrix),c.setColorAt(h,this.c.set(xl[r.orn])),(c.userData.ids??=[])[h]=r.id}for(const r of Object.keys(e)){const o=this.meshes[r];o.count=e[r],o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}this.pickMesh.count=n,this.paperTags.count=i,this.paperTags.instanceMatrix.needsUpdate=!0,this.pickMesh.instanceMatrix.needsUpdate=!0,this.pickMesh.computeBoundingSphere()}pick(t){if(!this.pickMesh.count)return null;const e=t.intersectObject(this.pickMesh,!1)[0];return e?.instanceId!==void 0?this.pickIds[e.instanceId]??null:null}highlight(t){this.highlightId!==t&&(this.highlightId=t,this.rebuild())}tick(t){this.time+=t;for(let n=this.flying.length-1;n>=0;n--){const i=this.flying[n];i.t=Math.min(1,i.t+t/1.3);const r=this.slotWorld(i.w.id);if(!r){i.mesh.removeFromParent(),this.flying.splice(n,1);continue}const o=1-Math.pow(1-i.t,3);i.mesh.position.lerpVectors(i.from,r,o),i.mesh.position.y+=Math.sin(i.t*Math.PI)*2.2,i.mesh.rotation.y+=t*6,i.t>=1&&(i.mesh.removeFromParent(),i.mesh.material.dispose(),this.flying.splice(n,1),this.rebuild(),this.onLanded(i.w,r))}const e=this.highlightId&&!this.flyingIds().has(this.highlightId)?this.slotWorld(this.highlightId):null;if(this.halo.visible=!!e,e&&(this.halo.position.copy(e),this.halo.scale.setScalar(1.1+Math.sin(this.time*4)*.18)),this.highlightId){const n=this.wishes.get(this.highlightId),i=this.slotOf.get(this.highlightId);if(n&&i!==void 0&&!this.flyingIds().has(n.id)){const r=this.meshes[bs[n.orn]],o=r.userData.ids?.indexOf(n.id)??-1;if(o>=0&&o<r.count){const a=this.slotList[i];this.o.position.copy(a.pos),this.o.rotation.set(0,a.yaw+this.time*1.5,0),this.o.scale.setScalar(1.35+Math.sin(this.time*5)*.2),this.o.updateMatrix(),r.setMatrixAt(o,this.o.matrix),r.instanceMatrix.needsUpdate=!0}}}}onLanded=()=>{}}const Ww="/snowman/target.json",Xw="https://64.176.242.188",qw=/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/;let ur,Uo;async function op(s=!1){return ur||(!s&&Uo&&Uo.expires>Date.now()?Uo.urls:(ur=(async()=>{const t=await fetch(`${Ww}?t=${Date.now()}`,{cache:"no-store",credentials:"omit",redirect:"error",signal:AbortSignal.timeout(2500)});if(!t.ok)return[];const e=await t.json(),n=Array.isArray(e?.urls)?[...e.urls,e.url]:[e?.url],i=[...new Set(n.filter(a=>typeof a=="string"&&(a===Xw||qw.test(a))))].slice(0,4),r=Math.floor(Math.random()*i.length),o=i.slice(r).concat(i.slice(0,r));return o.length&&(Uo={expires:Date.now()+5e3,urls:o}),o})().catch(()=>[]).finally(()=>{ur=void 0}),ur))}const Md=!0;async function Yw(s=!1){return(await op(s)).map(t=>"wss:"+t.slice(6)+"/ws")}async function ap(s,t){const e=(await op()).map(n=>n+"/api");for(const n of e)try{const i=await fetch(`${n}/${s}`,{signal:AbortSignal.timeout(Md?1600:2500),...Md&&{credentials:"omit",redirect:"error"}});if(!i.ok)continue;const r=await i.json();if(t(r))return r}catch{}return null}const wd=je("eve-seen"),lp=Object.fromEntries(Ca.map(s=>[s.id,s.color])),va=new URLSearchParams(location.search),xa=va.has("rec"),cp=!!(va.get("w")||va.get("s")),$o=!xa&&!cp&&va.get("replay")==="1",le={info:{at:fa,until:fa+ep,clear:!0},offset:0,roomClock:!1,vbase:null,vacc:0,now(){return xa?(this.vbase===null&&(this.vbase=Date.now()+this.offset,this.vacc=0),this.vbase+this.vacc):Date.now()+this.offset},advance(s){xa&&this.vbase!==null&&(this.vacc+=s*1e3)},resync(){this.vbase=null},left(){return this.info.at-this.now()},replayOpen(){const s=this.now();return s>=this.info.at&&s<this.info.until}};async function $w(){try{const s=Date.now(),t=await ap("event",n=>Number.isFinite(n?.at)&&Number.isFinite(n.until)&&Number.isFinite(n.now)&&typeof n.clear=="boolean");if(!t)return;const e=Date.now();if(typeof t.at!="number")return;le.info={at:t.at,until:t.until,clear:t.clear},le.offset=t.now-(s+e)/2,le.roomClock=!0}catch{}}const yl=s=>String(s).padStart(2,"0");function hp(s){const t=Math.max(0,Math.ceil(s/1e3)),e=Math.floor(t/86400),n=Math.floor(t%86400/3600);return e>=1?`${e}일 ${n}시간`:`${yl(n)}:${yl(Math.floor(t%3600/60))}:${yl(t%60)}`}const bd=new Set;function up(s,t,e=s){bd.has(e)||(bd.add(e),ge(s,t))}let Ml=-1,No=0;function Kw(s,t,e,n){le.advance(s);const i=le.now(),r=le.info.at-i,o=K("eve-big"),a=r>0&&r<=1e4?Math.ceil(r/1e3):0;if(o.hidden=a===0,a&&a!==Ml&&(o.textContent=String(a),o.classList.remove("beat"),o.offsetWidth,o.classList.add("beat"),t.countBeep(!1)),!a&&Ml>0&&r<=0&&t.countBeep(!0),Ml=a,!e){const l=K("eve"),c=i>=le.info.at;l.hidden=i>=le.info.until,l.hidden||(K("eve-msg").textContent=c?"새해의 종이 울리고 소원이 하늘로 올라갔어요":"1월 1일 0시, 보신각 새해의 종이 울려요",K("eve-left").textContent=c?"들어가면 그 장면을 다시 볼 수 있어요":`${hp(r)} 남았어요`,c||up("event_countdown_view",{where:"entry",left_h:Math.round(r/36e5)},"cd-entry")),c&&i-le.info.at<6e3&&No===0&&(No=le.info.at+6e3)}n||Fc(No&&i<No?"새해 복 많이 받으세요":"")}let Sd="";function Fc(s){if(s===Sd)return;Sd=s;const t=K("eve-cap");t.classList.toggle("on",!!s),s&&(t.textContent=s)}function jw(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new $e(s);return n.colorSpace=be,n}let Zw=null;const dp=()=>Zw??=jw();function kc(s,t){const e=new Ae;e.setAttribute("position",new We(new Float32Array(s*3),3).setUsage(Ur)),e.setAttribute("color",new We(new Float32Array(s*3),3).setUsage(Ur));const n=new xr({size:t,map:dp(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Os,fog:!1}),i=new zo(e,n);return i.frustumCulled=!1,i.renderOrder=4,i}function fp(s){const t=i=>{const r=Math.sin(s*12.9898+i*78.233)*43758.5453;return r-Math.floor(r)},e=s*2.39996+t(1)*.4,n=3+Math.sqrt(t(2))*11;return new E(Math.cos(e)*n,Jw+t(3)*8,Math.sin(e)*n)}const Jw=14,wl=22,Bc=s=>{const t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)};class pp{pts;base=[];t=0;constructor(t,e){this.pts=kc(Math.max(1,e.length),3);const n=this.pts.geometry.getAttribute("position");e.forEach((i,r)=>{const o=fp(i.n);n.setXYZ(r,o.x,o.y,o.z),this.base.push(new zt(lp[i.orn]??"#ffffff").lerp(new zt("#ffffff"),.45))}),this.pts.geometry.setDrawRange(0,e.length),n.needsUpdate=!0,t.add(this.pts),this.tick(0,1,1)}tick(t,e,n){this.t+=t;const i=this.pts.geometry.getAttribute("color"),r=e*(.45+.55*n);this.base.forEach((o,a)=>{const l=.75+.25*Math.sin(this.t*(1.3+a%7*.31)+a);i.setXYZ(a,o.r*r*l,o.g*r*l,o.b*r*l)}),i.needsUpdate=!0}dispose(){this.pts.removeFromParent(),this.pts.geometry.dispose()}}class Qw{constructor(t,e,n){this.game=t,this.list=e,this.mode=n;const i=e.length;this.len=Uc(i);const r=t.scene;this.from=t.wish.tree.slotsFor(e),this.to=e.map(o=>fp(o.n));for(const[o,a]of e.entries()){const l=t.wish.tree.makeMesh(a.orn);l.position.copy(this.from[o]),l.renderOrder=3,r.add(l),this.meshes.push(l)}this.halos=kc(Math.max(1,i),2.4),this.trail=kc(900,.8),r.add(this.halos,this.trail),this.flash=new Vs(new Ki({map:dp(),color:"#fff1c4",blending:Os,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1})),this.flash.visible=!1,this.flash.renderOrder=6,r.add(this.flash),this.treeStar=r.getObjectByName("tree-star")??null,this.treeStar?.getWorldPosition(this.starHome),this.sky=new pp(r,e),t.wish.tree.group.visible=!1}game;list;mode;len;t=0;meshes=[];from;to;halos;trail;trailI=0;flyStar=null;flash;treeStar;starHome=new E(0,8.37,0);lastT=-1;lastTw=-9;v=new E;c=new zt;sky;step(t,e,n){const i=this.lastT;this.lastT=t,this.t=t;const r=this.list.length,o=this.game,a=x=>n&&i<x&&t>=x&&t-x<.5;ud(o.scene,t);for(const x of Lc)a(x)&&o.sound.toll(1);const l=this.halos.geometry.getAttribute("position"),c=this.halos.geometry.getAttribute("color"),h=this.trail.geometry.getAttribute("position"),d=this.trail.geometry.getAttribute("color"),f=Math.exp(-e*2.4);for(let x=0;x<d.count*3;x++)d.array[x]*=f;for(let x=0;x<r;x++){const v=Dc(x,r),T=this.meshes[x],A=this.c.set(lp[this.list[x].orn]??"#ffffff"),C=this.from[x],I=this.to[x];let b=0;if(t<v)T.visible=!0,T.position.copy(C),T.scale.setScalar(1);else if(t<v+Es){const M=(t-v)/Es;T.visible=!0,T.position.copy(C),T.scale.setScalar(1+Math.sin(M*Math.PI)*.45+M*.15),b=M,a(v)&&t-this.lastTw>.11&&(this.lastTw=t,o.sound.twinkle(x,r>40?.7:1))}else if(t<v+Es+vl){const M=(t-v-Es)/vl,P=Bc(M),D=Math.hypot(C.x,C.z),H=Math.hypot(I.x,I.z),X=Math.atan2(C.z,C.x);let V=Math.atan2(I.z,I.x);for(;V<X+Math.PI*1.2;)V+=Math.PI*2;const W=X+(V-X)*P,Q=D+(H-D)*P+Math.sin(M*Math.PI)*1.5;T.visible=!0,T.position.set(Math.cos(W)*Q,C.y+(I.y-C.y)*(M*M*(2-M)),Math.sin(W)*Q),T.rotation.y+=e*5,T.scale.setScalar(1.15*(1-M*.6)),b=1;for(let q=0;q<2;q++){const lt=this.trailI++%h.count;this.v.copy(T.position).add(new E((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),h.setXYZ(lt,this.v.x,this.v.y,this.v.z),d.setXYZ(lt,A.r*.9+.1,A.g*.9+.1,A.b*.9+.1)}}else T.visible=!1;if(b>0&&T.visible){l.setXYZ(x,T.position.x,T.position.y,T.position.z);const M=.35+b*.75;c.setXYZ(x,(A.r*.6+.4)*M,(A.g*.6+.4)*M,(A.b*.6+.4)*M)}else c.setXYZ(x,0,0,0)}this.halos.geometry.setDrawRange(0,r),l.needsUpdate=c.needsUpdate=h.needsUpdate=d.needsUpdate=!0;const u=dh(r),m=u+Ic;if(t>=u&&t<m){!this.flyStar&&this.treeStar&&(this.flyStar=this.treeStar.clone(),this.flyStar.renderOrder=5,o.scene.add(this.flyStar));const x=(t-u)/Ic,v=x*x*(3-2*x);this.flyStar&&(this.flyStar.visible=!0,this.flyStar.position.set(this.starHome.x,this.starHome.y+(wl-this.starHome.y)*v,this.starHome.z),this.flyStar.rotation.y+=e*3,this.flyStar.scale.setScalar(.85*(1+x*1.6)),this.trailPoint(h,d,this.flyStar.position,1,.9,.55)),this.flash.visible=!0,this.flash.position.set(this.starHome.x,this.starHome.y+(wl-this.starHome.y)*v,this.starHome.z),this.flash.scale.setScalar(3+x*3),this.flash.material.opacity=.9,a(u)&&o.sound.twinkle(3,1.2)}else if(t>=m){this.flyStar&&(this.flyStar.visible=!1);const x=(t-m)/1.6;this.flash.visible=x<1,this.flash.position.set(this.starHome.x,wl,this.starHome.z),this.flash.scale.setScalar(6+x*26),this.flash.material.opacity=Math.max(0,1-x)*.95,a(m)&&o.sound.chime("done")}else this.flash.visible=!1;if(this.treeStar){const x=(t-m-1.2)/1.4;this.treeStar.visible=t<u||x>0,this.treeStar.scale.setScalar(t<u?1:Bc(x))}const _=this.game.world.night,g=t>=m?1+Math.max(0,1-(t-m)/2)*.8:1;this.sky.tick(e,1,_);const p=this.sky.pts.geometry.getAttribute("color");for(let x=0;x<r;x++){const v=Dc(x,r)+Es+vl,T=Math.min(1,Math.max(0,(t-v)/.5))*g;p.setXYZ(x,p.getX(x)*T,p.getY(x)*T,p.getZ(x)*T)}p.needsUpdate=!0;let y="";t<Lc[0]?y="새해의 종이 울립니다":t<Xs?y="2027년, 새해 복 많이 받으세요":r&&t<Xs+9.5?y=`소원 ${r}개가 하늘로 올라가요`:!r&&t>u-.3&&t<m?y="새해의 별이 하늘로 올라가요":t>m+.4&&(y=r?"소원이 하늘의 별이 되었어요":"새해 복 많이 받으세요"),Fc(y)}trailPoint(t,e,n,i,r,o){for(let a=0;a<3;a++){const l=this.trailI++%t.count;t.setXYZ(l,n.x+(Math.random()-.5)*.6,n.y-Math.random()*.6,n.z+(Math.random()-.5)*.6),e.setXYZ(l,i,r,o)}}dispose(t){ud(this.game.scene,-10);for(const e of this.meshes)e.removeFromParent(),e.material.dispose();this.halos.removeFromParent(),this.trail.removeFromParent(),this.halos.geometry.dispose(),this.trail.geometry.dispose(),this.flash.removeFromParent(),this.flyStar?.removeFromParent(),this.treeStar&&(this.treeStar.visible=!0,this.treeStar.scale.setScalar(1)),t||this.sky.dispose(),this.game.wish.tree.group.visible=!0,Fc("")}}class tb{constructor(t,e){this.game=t,this.wish=e,K("eve-chip").addEventListener("click",()=>{this.canReplay()&&(ge("event_replay_click"),this.replay(!1))}),K("eve-skip").addEventListener("click",()=>{this.show&&(ge("event_skip",{mode:this.show.mode,t:Math.round(this.show.t)}),this.finish())})}game;wish;show=null;risen=null;sky=null;welcomed=!1;camOn=!1;camera=!0;chipKey="";autoT=0;previewShow=!1;get showing(){return!!this.show}onWelcome(t){t&&(le.info={at:t.at,until:t.until,clear:t.clear}),le.offset=this.game.net.offset,t?.risen&&(this.risen=t.risen);const e=!this.welcomed;this.welcomed=!0;const n=le.now(),i=le.info.at;if(n<i||this.show)return;const r=this.risen??[];if($o&&!this.game.net.offline&&t?.risen&&le.replayOpen()){this.ensureSky(r),e&&(this.autoT=.1);return}const o=(n-i)/1e3;if(o<Uc(r.length)){this.start("live",r,o);return}this.ensureSky(r),e&&!$o&&le.replayOpen()&&!this.seen()&&!cp&&!xa&&(this.autoT=2.5)}keepOnTree(t){return!Hr(t.createdAt,le.info.at)&&!(le.info.clear&&le.now()>=le.info.at&&t.createdAt<le.info.at)}seen(){try{return localStorage.getItem(wd)===String(le.info.at)}catch{return!1}}canReplay(){return!this.show&&le.replayOpen()&&!($o&&this.game.net.offline)}replay(t){this.start("replay",this.risen??[],0,t)}start(t,e,n,i=!1){this.show&&this.finish(),this.sky?.dispose(),this.sky=null,this.wish.closeCard(),this.show=new Qw(this.game,e,t),document.body.classList.add("bell-show"),this.show.t=n;try{this.previewShow||localStorage.setItem(wd,String(le.info.at))}catch{}ge("event_view",{mode:t,auto:i,n:e.length,late:Math.round(n)}),K("eve-skip").hidden=!1,K("eve-skip").textContent=t==="replay"?"다시 보기 닫기":"건너뛰기",this.camera&&this.game.mode!=="decorating"&&this.camStart(n)}finish(){const t=this.show;if(t){if(this.show=null,document.body.classList.remove("bell-show"),t.dispose(!this.previewShow),this.sky=this.previewShow?null:t.sky,K("eve-skip").hidden=!0,le.info.clear&&!this.previewShow)for(const e of t.list)this.wish.tree.remove(e.id);this.previewShow=!1,this.camOn&&(this.camOn=!1,this.game.director=!1,this.game.returnCamera(1.4,!0))}}ensureSky(t){this.sky||!t.length||(this.sky=new pp(this.game.scene,t))}camStart(t){const e=this.game,n=Math.PI/4.4,{dist:i,y:r,cameraY:o}=this.camAt(t);e.director=!0,this.camOn=!0,e.flyTo(new E(Math.sin(n)*i,o,Math.cos(n)*i),new E(0,r,0),t>.5?.45:.85)}camAt(t){const e=this.show?.list.length??0,n=this.game.camera.aspect<.9,i=Bc((t-Xs)/Math.max(3,dh(e)-Xs+1.5)),r=n?13.5:10.8;return{dist:r+((n?33:29)-r)*i,y:2.7+9.8*i,cameraY:3.25-1.45*i}}camFollow(){const t=this.game;if(!this.show||!this.camOn||t.cameraBusy)return;const{dist:e,y:n,cameraY:i}=this.camAt(this.show.t),r=Math.atan2(t.camera.position.x,t.camera.position.z);t.camera.position.set(Math.sin(r)*e,i,Math.cos(r)*e),t.controls.target.set(0,n,0)}update(t){const e=le.now(),n=le.info.at;if(!this.show&&this.welcomed&&e>=n&&this.risen===null){const r=(e-n)/1e3,o=this.wish.tree.list().filter(a=>!Hr(a.createdAt,n)&&a.createdAt<n).sort((a,l)=>a.n-l.n);this.risen=o,r<Uc(o.length)?this.start("live",o,r):this.ensureSky(o)}this.autoT>0&&(this.autoT-=t,this.autoT<=0&&this.canReplay()&&!this.wish.viewing&&!this.wish.composing&&this.replay(!0));const i=this.show;if(i){const r=i.mode==="live"?(e-n)/1e3:i.t+t;i.step(r,t,!0),this.camFollow(),r>=i.len&&this.finish()}else this.sky&&this.sky.tick(t,1,this.game.world.night);this.renderChip(e)}renderChip(t){const e=K("eve-chip"),n=le.info.at-t;let i="",r="";this.show?i="off":n>0&&n<24*36e5?(r=`새해 타종까지 ${hp(n)}`,i="cd",up("event_countdown_view",{where:"hud",left_h:Math.round(n/36e5)},"cd-hud")):this.canReplay()&&(r="새해 타종 다시 보기",i="replay"),e.hidden=!r,document.body.classList.toggle("eve-on",!!r),r&&e.textContent!==r&&(e.textContent=r),i!==this.chipKey&&(this.chipKey=i,e.classList.toggle("btn",i==="replay"),e.disabled=i!=="replay")}}const eb=aw,Ed=je("my-wishes"),Td=je("hidden-wishes"),Ad=je("cheered-wishes"),Rd="이 소원 응원하기",Cd=s=>`${s.id}:${s.createdAt}`;class nb{constructor(t){this.game=t,this.tree=new Gw(t.scene),this.midnight=new tb(t,this),this.tree.onLanded=(e,n)=>{t.fx.hearts(n.clone().add(new E(0,.2,0)),3),t.sound.chime("done"),e.id===this.openOnLand&&this.openHung(e.id)};try{this.mine=new Set(JSON.parse(localStorage.getItem(Ed)??"[]")),this.hidden=new Set(JSON.parse(localStorage.getItem(Td)??"[]")),this.cheered=new Set(JSON.parse(localStorage.getItem(Ad)??"[]"))}catch{}this.buildCompose(),this.readButton.addEventListener("click",()=>{const e=this.canReadNearby()&&this.readable()[0];e&&this.openCard(e,!0)}),this.prevButton.addEventListener("click",()=>this.pageBy(-1)),this.nextButton.addEventListener("click",()=>this.pageBy(1)),K("wish-card").querySelector("[data-close]").addEventListener("click",()=>this.closeCard()),K("wish-cheer").addEventListener("click",()=>this.viewing&&this.cheer(this.viewing)),K("wish-share").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),K("wish-ask").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),K("wish-own").addEventListener("click",()=>{ge("wish_own_click"),this.openCompose()}),K("wish-photo").addEventListener("click",()=>this.viewing&&this.onPhoto(this.viewing)),K("wish-report").addEventListener("click",()=>this.viewing&&this.report(this.viewing))}game;tree;midnight;total=0;viewing=null;mine=new Set;hidden=new Set;cheered=new Set;justHung=null;openOnLand=null;afterHangId=null;arrivedId=null;orn="red";sending=!1;awaiting=null;extra=new Map;readButton=K("wish-read");readCount=K("wish-read-count");prevButton=K("wish-prev");nextButton=K("wish-next");browsing=!1;landed;ordered=[];onPhoto=()=>{};onServer(t){switch(t.t){case"welcome":this.total=t.wishTotal,this.tree.set(t.wishes.filter(e=>!this.hidden.has(e.id)&&!Hr(e.createdAt,t.event?.at??fa))),this.viewing&&!this.find(this.viewing.id)&&this.closeCard(),this.midnight.onWelcome(t.event);return;case"wish":{if(this.total=t.total,this.hidden.has(t.w.id))return;if(t.only||!this.midnight.keepOnTree(t.w))this.extra.set(t.w.id,t.w);else{const e=t.w.id===this.justHung,n=this.game.player.pos,i=e?new E(n.x,1.6,n.z):this.nearTree(16)?new E(0,11,0):void 0;if(this.tree.add(t.w,i),e){this.openOnLand=t.w.id;const r=t.w.id;setTimeout(()=>this.openOnLand===r&&this.openHung(r),3e3)}!e&&this.nearTree(14)&&ue(`${t.w.name===rp?"누군가":t.w.name+" 님이"} 보신각에 소원을 걸었어요`)}this.awaiting===t.w.id&&(this.awaiting=null,this.openArrived(t.w));return}case"wishGone":this.tree.remove(t.id),this.extra.delete(t.id),this.viewing?.id===t.id&&this.closeCard();return;case"wishCheer":{this.tree.update(t.id,{cheers:t.n});const e=this.extra.get(t.id);e&&(e.cheers=t.n),this.viewing?.id===t.id&&(this.viewing.cheers=t.n,this.renderCard());return}case"wishRes":this.sending=!1,K("wish-send").disabled=!1,t.ok?(this.justHung=t.id,this.mine.add(t.id),this.saveSet(Ed,this.mine),K("wish-text").value="",this.closeCompose(),ue("보신각에 소원을 걸었어요"),ge("wish_hang",{orn:this.orn,anon:K("wish-anon").checked})):(K("wish-err").textContent=_d[t.why],ge("wish_reject",{why:t.why}));return}}openHung(t){this.openOnLand=null;const e=this.find(t);!e||this.composing||this.midnight.showing||(this.openCard(e),this.afterHangId=t,this.renderCard())}find(t){return this.hidden.has(t)?null:this.tree.getWish(t)??this.extra.get(t)??null}nearTree(t=eb){const e=this.game.player.pos;return Math.hypot(e.x,e.z)<t}canReadNearby(){return this.game.mode==="walk"&&!this.midnight.showing&&!this.composing&&!this.viewing&&this.nearTree()}readable(){const t=this.tree.readable();if(t!==this.landed){this.landed=t,this.ordered=[...t.filter(n=>!this.mine.has(n.id)),...t.filter(n=>this.mine.has(n.id))];const e=`${t.length}개`;this.readCount.textContent!==e&&(this.readCount.textContent=e),this.readButton.disabled=t.length===0}return this.ordered}buildCompose(){const t=K("wish-orns");for(const i of Ca){const r=document.createElement("button");r.className="orn"+(i.id===this.orn?" on":""),r.dataset.id=i.id,r.title=i.label,r.setAttribute("aria-label",i.label),r.innerHTML=`<i class="orn-${i.id}" style="--c:${i.color}"></i>`,r.addEventListener("click",()=>{this.orn=i.id;for(const o of t.children)o.classList.toggle("on",o.dataset.id===i.id)}),t.appendChild(r)}const e=K("wish-text");e.maxLength=Yo;const n=K("wish-count");e.addEventListener("input",()=>{n.textContent=`${e.value.length}/${Yo}`,K("wish-err").textContent=""}),e.addEventListener("keydown",i=>{i.key==="Enter"&&!i.isComposing&&this.send(),i.key==="Escape"&&this.closeCompose()}),K("wish-cancel").addEventListener("click",()=>this.closeCompose()),K("wish-send").addEventListener("click",()=>this.send()),K("wish-modal").addEventListener("click",i=>{i.target===K("wish-modal")&&this.closeCompose()})}get composing(){return!K("wish-modal").hidden}openCompose(){this.closeCard(),this.game.closeCard();const t=K("wish-text");K("wish-err").textContent="",K("wish-count").textContent=`${t.value.length}/${Yo}`,K("wish-modal").hidden=!1,setTimeout(()=>t.focus(),50),ge("wish_open",{total:this.total})}closeCompose(){K("wish-modal").hidden=!0,K("wish-text").blur()}send(){if(this.sending)return;const e=K("wish-text").value.trim();if(e.length<2){K("wish-err").textContent=_d.empty;return}this.sending=!0,K("wish-send").disabled=!0,this.game.net.send({t:"wish",text:e,orn:this.orn,anon:K("wish-anon").checked}),setTimeout(()=>{this.sending&&(this.sending=!1,K("wish-send").disabled=!1,K("wish-err").textContent="연결이 불안정해요. 다시 눌러 주세요")},6e3)}click(t){if(this.midnight.showing)return!1;const e=this.tree.pick(t);if(!e)return!1;const n=this.tree.getWish(e);return n?(this.openCard(n),!0):!1}openCard(t,e=!1){this.game.closeCard(),this.viewing?.id!==t.id&&(K("wish-copied").hidden=!0,this.afterHangId=null,this.arrivedId=null),this.browsing=e,this.viewing=t,this.tree.highlight(t.id),this.renderCard(),K("wish-card").hidden=!1,this.game.sound.tick(),ge("wish_view",{mine:this.mine.has(t.id)})}closeCard(){this.viewing&&(this.viewing=null,this.browsing=!1,this.afterHangId=null,this.arrivedId=null,this.tree.highlight(null),K("wish-card").hidden=!0)}pageBy(t){if(!this.browsing||!this.viewing)return;const e=this.readable(),n=e.findIndex(i=>i.id===this.viewing?.id);n>=0&&e[n+t]&&this.openCard(e[n+t],!0)}renderPager(){const t=this.browsing?this.readable():[],e=t.findIndex(a=>a.id===this.viewing?.id);if(K("wish-pager").hidden=e<0,e<0)return;const n=K("wish-position"),i=`${e+1}/${t.length}`;n.textContent!==i&&(n.textContent=i);const r=document.activeElement,o=t.length<2;this.prevButton.hidden=this.nextButton.hidden=o,this.prevButton.disabled=e===0,this.nextButton.disabled=e===t.length-1,o&&(r===this.prevButton||r===this.nextButton)?K("wish-card").querySelector("[data-close]")?.focus({preventScroll:!0}):r===this.prevButton&&this.prevButton.disabled?this.nextButton.focus({preventScroll:!0}):r===this.nextButton&&this.nextButton.disabled&&this.prevButton.focus({preventScroll:!0})}renderCard(){const t=this.viewing;if(!t)return;K("wish-card-text").textContent=t.text,K("wish-card-meta").textContent=`${t.name}  ${ib(t.createdAt)}`;const e=K("wish-cheer-count"),n=`응원 ${t.cheers}명`;e.textContent!==n&&(e.textContent=n);const i=this.cheered.has(Cd(t)),r=K("wish-cheer"),o=i?"응원했어요":Rd;r.textContent!==o&&(r.textContent=o),r.disabled=i;const a=this.mine.has(t.id);K("wish-report").hidden=a,K("wish-card-head").hidden=this.afterHangId!==t.id,K("wish-ask-row").hidden=!a,K("wish-cheer-row").hidden=a,K("wish-share").hidden=a,K("wish-own-slot").hidden=a||this.arrivedId!==t.id,K("wish-own").disabled=!i,this.renderPager()}cheer(t){const e=Cd(t);if(this.mine.has(t.id)||this.cheered.has(e))return;if(!this.game.net.send({t:"cheer",id:t.id})){ue("연결이 불안정해요. 다시 눌러 주세요");return}this.cheered.add(e),this.saveSet(Ad,this.cheered),this.renderCard();const n=this.tree.slotWorld(t.id);n&&this.game.fx.hearts(n,2),this.game.sound.chime("pet"),ge("wish_cheer")}report(t){confirm("이 소원을 신고할까요?")&&(this.game.net.send({t:"wishReport",id:t.id}),this.hidden.add(t.id),this.saveSet(Td,this.hidden),this.closeCard(),this.tree.remove(t.id),this.extra.delete(t.id),ue("신고했어요"),ge("wish_report"))}shareUrl(t){const e=document.querySelector('meta[name="share-base"]')?.content??"",n=new URL(e.startsWith("https://")?e+"/":location.href);return n.search="",n.hash="",n.searchParams.set("w",t.id),n.toString()}async share(t){const e=this.shareUrl(t),n=this.mine.has(t.id),r=`${n?"보신각 소원등에 소원을 걸었어요.":"보신각 소원등에 걸린 소원이에요."} ‘${Rd}’를 눌러 줄래요?`,o={mine:n,after_hang:this.afterHangId===t.id};if(navigator.share)try{await navigator.share({title:"눈사람 동네",text:r,url:e}),ge("wish_share",{...o,method:"share"});return}catch(a){if(a?.name==="AbortError"){ge("wish_share",{...o,method:"share_cancel"});return}}try{await navigator.clipboard.writeText(`${r}
${e}`),ge("wish_share",{...o,method:"clipboard"}),this.viewing?.id===t.id?(K("wish-copied").hidden=!1,ue("링크를 복사했어요")):ue("링크를 복사했어요. 대화방에 붙여 넣어 주세요",4e3)}catch{ge("wish_share",{...o,method:"prompt"}),prompt("아래 글을 복사해서 대화방에 붙여 넣어 주세요",`${r} ${e}`)}}isMine(t){return this.mine.has(t)}arrive(t){ge("wish_link_enter");const e=this.find(t);if(e)return this.openArrived(e);this.awaiting=t,this.game.net.send({t:"wishGet",id:t}),this.poseAt(null,1.6),setTimeout(()=>{this.awaiting===t&&(this.awaiting=null,ue("소원등에서 내려간 소원이에요",3500))},4e3)}openArrived(t){this.poseAt(t.id,1.6),this.openCard(t),this.arrivedId=t.id,this.renderCard()}poseAt(t,e=.9){const n=t&&this.tree.slotWorld(t)||new E(0,2.4,Xi),i=new E(n.x,0,n.z);i.lengthSq()<.01&&i.set(0,0,1),i.normalize();const r=new E(i.z,0,-i.x),o=i.clone().multiplyScalar(Xi+1).addScaledVector(r,-1.1);this.game.teleport(o,Math.atan2(-i.x,-i.z));const a=this.game.camera.aspect<.9?7.5:5.5,l=new E(n.x,Math.max(2.4,n.y),n.z),c=l.clone().addScaledVector(i,a).addScaledVector(r,-.6);c.y=Math.max(2.2,l.y+.5),this.game.flyTo(c,l,e)}update(t,e){if(this.tree.tick(t),this.midnight.update(t),this.tree.showPaperTags(this.nearTree()&&!this.midnight.showing&&!e),this.landed!==this.tree.readable()){const i=this.readable();this.browsing&&(i.some(r=>r.id===this.viewing?.id)?this.renderPager():this.closeCard())}const n=e||!this.canReadNearby();this.readButton.hidden!==n&&(this.readButton.hidden=n)}saveSet(t,e){try{localStorage.setItem(t,JSON.stringify([...e].slice(-300)))}catch{}}}function ib(s){const t=new Date(s);return`${t.getMonth()+1}월 ${t.getDate()}일`}const Pd=3.4,sb=.35,Ld=2.1,ki=.75,rb=.04,Id=20*6e4,ob=new Ea(1,20).rotateX(-Math.PI/2),ab=new ze({color:"#a9c6e8",roughness:.15,metalness:.1,transparent:!0,opacity:0,depthWrite:!1});class lb{constructor(t,e,n,i,r,o,a,l,c){this.scene=t,this.camera=e,this.controls=n,this.world=i,this.field=r,this.player=o,this.sound=a,this.net=l,this.stick=c,this.fx=new UM(t),this.wish=new nb(this),this.kite=new XM(t),t.add(o.group),o.pos.set((Math.random()<.5?-1:1)*(4.2+Math.random()*1.5),0,27.5+Math.random()*3),o.yaw=Math.PI,o.onStep=h=>{const d=r.sample(o.pos.x,o.pos.z)>.2;a.crunch(d?.55:.18),r.footprint(o.pos.x,o.pos.z,o.yaw,h)};try{this.hidden=new Set(JSON.parse(localStorage.getItem(je("hidden"))??"[]"))}catch{}n.addEventListener("start",()=>this.dragging=!0),n.addEventListener("end",()=>{this.dragging=!1,this.dragEndT=0}),l.onMessage=h=>this.onServer(h);for(const h of i.sparrows)h.onFlush=d=>{const{near:f,pan:u}=this.hear(d,20);f>0&&this.sound.chirp(f,u)};window.addEventListener("keydown",h=>{if(h.target.tagName==="INPUT"||h.code==="Space"&&(this.kite.state||this.kite.selecting)&&h.target.closest("#actions button"))return;if(this.kite.state&&!h.repeat&&["KeyR","KeyF","KeyX"].includes(h.code)){h.preventDefault(),this.act(h.code==="KeyR"?"kite-out":h.code==="KeyF"?"kite-in":"kite-stop");return}if(h.code==="Space"&&h.target.closest("#wish-read, #wish-card button"))return;if(this.keys.add(h.code),h.code==="Space"){h.preventDefault();const f=this.currentActions()[0];f&&this.act(f.id)}h.code==="Escape"&&(this.closeKite(),this.closeCard(),this.wish.closeCard());const d=Number(h.key);d>=1&&d<=oa.length&&this.mode!=="decorating"&&this.react(oa[d-1])}),window.addEventListener("keyup",h=>this.keys.delete(h.code)),window.addEventListener("blur",()=>this.keys.clear()),K("card").querySelector("[data-close]").addEventListener("click",()=>this.closeCard()),K("pet").addEventListener("click",()=>this.viewing&&this.pet(this.viewing)),K("share").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),K("photo").addEventListener("click",()=>this.viewing&&this.onPhoto(this.viewing)),K("report").addEventListener("click",()=>this.viewing&&this.report(this.viewing))}scene;camera;controls;world;field;player;sound;net;stick;ents=new Map;remotes=new Map;ducks=new Map;fx;mode="walk";editor=null;weather={snowing:!1,temp:null,code:null,firstSnow:!1,updatedAt:0};onEvent=()=>{};onAction=()=>{};onWeather=()=>{};onPhoto=()=>{};mold="duck";rolling=null;helping=null;moveTarget=null;keys=new Set;ray=new Z0;camTween=null;stackTween=null;pending=new Map;melting=[];dragging=!1;dragEndT=99;vel=new E;breathT=2;lastMove=null;camYawVel=0;followMode=!0;director=!1;camPushing=!1;camSettle=0;viewOff=0;sentKey="";sentT=0;lastKiteSent=0;lastKiteFrame=0;kiteWasSent=!1;boardT=1;lead=0;sph=new ra;bumpCooldown=0;capToastT=0;viewing=null;idSeq=0;stateT=0;cardT=0;welcomed=!1;grewOnce=!1;myBubble=null;myBubbleT=0;hidden=new Set;capturing=!1;wish;kite;kiteSupported=!1;remoteKites=new Map;kiteView=null;kiteAxis=new E;kiteRight=new E;kiteUp=new E;kiteRelative=new E;kiteRecover=!1;get you(){return this.net.you}isMine(t){return t.crew.includes(this.you)}onServer(t){switch((t.t==="welcome"||t.t.startsWith("wish"))&&this.wish.onServer(t),t.t){case"welcome":{this.kiteSupported=t.kiteVersion===1,this.world.kiteMarker.visible=this.kiteSupported,this.kiteSupported||this.closeKite();for(const e of[...this.ents.values()])e!==this.rolling&&this.removeEnt(e);for(const e of this.remotes.values())e.dispose();this.remotes.clear();for(const e of this.remoteKites.values())e.dispose();this.remoteKites.clear();for(const e of this.ducks.values())this.scene.remove(e.obj);this.ducks.clear();for(const e of t.snowmen)this.hidden.has(e.id)||this.addEnt(e);for(const e of t.players)this.addRemote(e);for(const e of t.ducks)this.addDuck(e);this.setWeather(t.weather),this.refreshCount(),this.refreshPresence(),this.welcomed||(this.welcomed=!0,setTimeout(()=>{this.wish.midnight.showing||this.sound.toll(1)},2600),this.arriveFromLink());return}case"join":t.p.id!==this.you&&this.addRemote(t.p),this.refreshPresence();return;case"leave":{this.remoteKites.get(t.id)?.dispose(),this.remoteKites.delete(t.id);const e=this.remotes.get(t.id);e&&(this.helping===e&&this.stopHelping("같이 밀던 사람이 동네를 떠났어요"),e.dispose(),this.remotes.delete(t.id)),this.refreshPresence();return}case"st":for(const e of t.ps){const n=e[0]===this.you?void 0:this.remotes.get(e[0]);n&&Jy(e,n.state)}return;case"snowman":return this.upsert(t.s);case"remove":{const e=this.ents.get(t.id);if(!e||e===this.rolling)return;this.editor?.editingId()===t.id&&this.editor.forceClose(t.why==="melt"?"눈사람이 녹았어요":"눈사람이 사라졌어요"),this.viewing===e&&this.closeCard(),t.why==="melt"?this.meltAway(e):t.why!=="pick"&&t.why!=="stack"?(this.fx.puff(new E(e.data.pos[0],e.built.height*.5,e.data.pos[1]),22,1.2),this.removeEnt(e)):this.removeEnt(e),this.refreshCount();return}case"duck":this.addDuck(t.d);return;case"duckRemove":{const e=this.ducks.get(t.id);e&&(this.fx.puff(e.obj.position.clone().setY(.15),6,.4),this.scene.remove(e.obj),this.ducks.delete(t.id));return}case"react":t.id===this.you?this.showMyBubble(t.e):this.remotes.get(t.id)?.react(t.e);return;case"weather":this.setWeather(t.w);return;case"notice":ue(t.msg);return;case"full":this.onAction("full"),ue("채널이 가득 찼어요",4e3);return}}setWeather(t){const e=this.weather.snowing;this.weather=t,this.world.setHeavySnow(t.snowing),this.onWeather(t),t.snowing&&!e&&this.welcomed&&ue("보신각에 눈이 오기 시작했어요",4e3)}addRemote(t){if(this.remotes.has(t.id))return;const e=new NM(this.scene,t);this.remotes.set(t.id,e),e.model.onStep=n=>{const{near:i,pan:r}=this.hear(e.model.pos,16);if(i<=0)return;const o=this.field.sample(e.model.pos.x,e.model.pos.z)>.2;this.sound.crunch((o?.5:.16)*Math.pow(i,1.5),r||.001),this.field.footprint(e.model.pos.x,e.model.pos.z,e.model.yaw,n)},this.welcomed&&this.sound.hello()}hear(t,e){const n=t.x-this.player.pos.x,i=t.z-this.player.pos.z,r=Math.hypot(n,i),o=this.camera.getWorldDirection(new E),a=r<.3?0:se.clamp((n*-o.z+i*o.x)/r*.8,-1,1);return{near:Math.max(0,1-r/e),pan:a}}ambience(t){const e=(l,c)=>{const h=new E(Math.sin(c),0,Math.cos(c));this.fx.breath(l.clone().addScaledVector(h,.34).setY(.98),h)};this.breathT-=t,this.breathT<=0&&this.mode!=="decorating"&&(this.breathT=2.4+Math.random()*1.4,e(this.player.pos,this.player.yaw));let n=0,i=.5,r=0;for(const l of this.remotes.values())if(l.breathT-=t,l.breathT<=0&&(l.breathT=2.4+Math.random()*1.6,l.model.group.visible&&l.model.pos.distanceTo(this.player.pos)<22&&e(l.model.pos,l.model.yaw)),l.rollLevel>.05&&l.ballPos){const{near:c,pan:h}=this.hear(l.ballPos,18),d=l.rollLevel*Math.pow(c,1.5);d>n&&(n=d,i=l.ballR,r=h)}this.sound.rollFar(n,i,r);let o=0,a=0;for(const l of this.world.stalls){const{near:c,pan:h}=this.hear(l,11);c>o&&(o=c,a=h)}this.sound.sizzle(o,a)}refreshPresence(){K("channel").textContent=this.net.offline?"혼자":`${this.net.channel}채널`,K("presence").textContent=`${this.remotes.size+1}명`}upsert(t){if(this.hidden.has(t.id))return;const e=this.ents.get(t.id);if(e===this.rolling&&this.rolling)return;if(this.stackTween?.target.data.id===t.id){this.pending.set(t.id,t);return}if(!e){this.addEnt(t),this.refreshCount();return}const n=Dd(e.data);for(this.editor?.editingId()===t.id&&!t.done?Object.assign(e.data,{...t,...ha(e.data)}):e.data=t;e.quats.length<e.data.balls.length;)e.quats.push(new cn().random());Dd(e.data)!==n&&(this.rebuild(e),t.done&&!n.includes('"done":true')&&(e.wobbleV=1.4)),this.viewing===e&&this.renderCard(e),this.refreshCount()}newId(){return`u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}${(this.idSeq++).toString(36)}`}addEnt(t){const e=t.balls.map(()=>new cn().random()),n=Yu(t,e);this.scene.add(n.root);const i={data:t,built:n,quats:e,label:null,wobble:0,wobbleV:0,puddle:null};return this.ents.set(t.id,i),this.refreshLabel(i),i}rebuild(t){this.scene.remove(t.built.root),t.built.dispose(),t.built=Yu(t.data,t.quats),this.scene.add(t.built.root),this.refreshLabel(t)}removeEnt(t){this.scene.remove(t.built.root),t.built.dispose(),this.disposeLabel(t),t.puddle&&this.scene.remove(t.puddle),this.ents.delete(t.data.id)}meltAway(t){this.ents.delete(t.data.id),this.disposeLabel(t);const e=t.built.root,n=t.puddle;this.melting.push({root:e,t:0,dispose:()=>{this.scene.remove(e),t.built.dispose(),n&&this.scene.remove(n)}})}disposeLabel(t){t.label&&(this.scene.remove(t.label),t.label.material.map?.dispose(),t.label.material.dispose(),t.label=null)}refreshLabel(t){this.disposeLabel(t),!(!t.data.done||!t.data.name)&&(t.label=ua(t.data.name,{size:.038,bg:"rgba(255,255,255,0.85)",fg:"#1e2838",fixed:!0}),t.label.position.set(t.data.pos[0],t.built.height+.45,t.data.pos[1]),this.scene.add(t.label))}refreshCount(){}addDuck(t){if(this.ducks.has(t.id))return;const e=bM(t.mold);e.position.set(t.pos[0],0,t.pos[1]),e.rotation.y=t.rotY,this.scene.add(e),this.ducks.set(t.id,{data:t,obj:e})}click(t){if(this.ray.setFromCamera(t,this.camera),this.mode==="decorating"){this.editor?.handleClick(this.ray);return}if(this.mode==="stacking"||this.mode==="helping"||this.wish.click(this.ray))return;const e=[...this.ents.values()].filter(o=>o!==this.rolling).map(o=>o.built.root),n=this.ray.intersectObjects(e,!0)[0];if(n){const o=this.entOf(n.object);if(o?.data.done){this.openCard(o);return}}const r=this.ray.intersectObject(this.world.ground,!1)[0]?.point??n?.point;r&&(this.moveTarget=new E(se.clamp(r.x,-Nn,Nn),0,se.clamp(r.z,-Nn,Nn)))}entOf(t){for(;t;){for(const e of this.ents.values())if(e.built.root===t)return e;t=t.parent}}nearest(t=Ld){let e=null,n=1/0;for(const i of this.ents.values()){if(i===this.rolling)continue;const r=Math.hypot(i.data.pos[0]-this.player.pos.x,i.data.pos[1]-this.player.pos.z)-i.data.balls[0];r<t&&r<n&&(n=r,e=i)}return e}nearRollingRemote(){for(const t of this.remotes.values()){const e=t.ballPos;if(!(!e||t.state.mode!=="rolling")&&Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)<t.ballR+1.8)return t}return null}stackTarget(){if(!this.rolling)return null;const t=this.rolling.data.balls[0],[e,n]=this.rolling.data.pos;let i=null,r=1/0;for(const o of this.ents.values()){if(o===this.rolling||o.data.done||o.data.balls.length>=zf)continue;const a=Math.hypot(o.data.pos[0]-e,o.data.pos[1]-n)-o.data.balls[0]-t;a<.9&&a<r&&(r=a,i=o)}return i}pushers(){let t=1;for(const e of this.remotes.values())e.state.mode==="helping"&&e.state.help===this.you&&t++;return t}currentActions(){if(this.mode==="rolling"){const o=[];return this.stackTarget()&&o.push({id:"stack",label:"위에 올리기",main:!0}),o.push({id:"release",label:"놓기",main:o.length===0}),o}if(this.mode==="helping")return[{id:"unhelp",label:"그만 밀기",main:!0}];if(this.mode!=="walk")return[];if(this.kite.state)return[{id:"kite-out",label:"줄 풀기",main:!0},{id:"kite-in",label:"줄 감기"},{id:"kite-stop",label:"연 접기"}];if(this.kite.selecting)return[{id:"kite-shield",label:"방패연",main:!0},{id:"kite-ray",label:"가오리연"},{id:"kite-stop",label:"취소"}];const t=[];this.nearRollingRemote()&&t.push({id:"help",label:"같이 밀기",main:!0});const n=this.nearest(),i=this.decoTarget(n);if(!n&&i&&t.push({id:"decorate",label:"꾸미기",main:!t.length}),n&&!n.data.done){const o=this.isMine(n.data);o&&n.data.balls.length>=2&&t.push({id:"decorate",label:"꾸미기",main:!t.length}),o&&n.data.balls.length===1&&t.push({id:"resume",label:"다시 굴리기",main:!t.length}),n.data.owner===this.you&&t.push({id:"destroy",label:"허물기"})}else n&&n.data.done&&(t.push({id:"view",label:"구경하기",main:!t.length}),t.push({id:"pet",label:"멋져요"}));this.kiteSupported&&!this.wish.midnight.showing&&Wo(this.player.pos.x,this.player.pos.z)&&t.push({id:"kite",label:"연 날리기",main:t.length===0}),this.wish.nearTree()&&t.push({id:"wish",label:"소원 걸기",main:t.length===0}),t.push({id:"make",label:"눈덩이 만들기",main:t.length===0});const r=ah.find(o=>o.id===this.mold);return t.push({id:"mold",label:`${r.label} 찍기`}),t}decoTarget(t){const e=t??this.nearest(Ld+1.8);return e&&!e.data.done&&this.isMine(e.data)&&e.data.balls.length>=2?e:null}closeKite(){this.kite.state&&(this.kiteRecover=!0),this.kite.close()}act(t){if(t.startsWith("kite")){if(t==="kite-stop")return this.closeKite();if(!this.kiteSupported||this.mode!=="walk"||this.wish.midnight.showing)return;if(this.sound.tick(),this.kite.state){(t==="kite-out"||t==="kite-in")&&this.kite.adjust(t==="kite-out"?Ju:-Ju);return}if(!Wo(this.player.pos.x,this.player.pos.z))return;if(t==="kite"&&(this.kite.selecting=!0),this.kite.selecting&&(t==="kite-shield"||t==="kite-ray")){const n=this.camera.position.clone().sub(this.controls.target),i=new ra().setFromVector3(n);this.kiteView??={phi:i.phi,radius:i.radius,maxDistance:this.controls.maxDistance},this.controls.maxDistance=50,this.kiteRecover=!1,this.kite.start(t==="kite-shield"?"shield":"ray",Math.atan2(-n.x,-n.z)),this.closeCard(),this.wish.closeCard()}return}this.onAction(t),this.sound.tick();const e=t==="decorate"?this.decoTarget(this.nearest()):this.nearest();switch(t){case"make":return this.makeBall();case"release":return this.release();case"stack":return this.stack();case"resume":e&&this.resume(e);return;case"decorate":e&&this.editor&&(this.editor.open(e),this.onEvent("decorate"));return;case"destroy":e&&(this.fx.puff(new E(e.data.pos[0],e.built.height*.5,e.data.pos[1]),26,1.4),this.sound.thump(.3),this.net.send({t:"destroy",id:e.data.id}),this.removeEnt(e));return;case"view":e&&this.openCard(e);return;case"pet":e&&this.pet(e);return;case"help":{const n=this.nearRollingRemote();n&&(this.helping=n,this.mode="helping",this.moveTarget=null,this.sound.crunch(.6),ue(`${n.state.name} 님과 같이 미는 중`));return}case"unhelp":return this.stopHelping();case"mold":return this.stampMold();case"wish":return this.wish.openCompose()}}stopHelping(t){this.helping=null,this.mode="walk",t&&ue(t)}forward(){return new E(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw))}makeBall(){const t=this.forward(),e=this.player.pos.clone().addScaledVector(t,Ss+ki);if(this.field.sample(e.x,e.z)<.2){ue("눈이 있는 곳에서 만들 수 있어요");return}if(this.blocked(e,Ss,null)){ue("조금 넓은 곳에서 만들어요");return}const n=$f(this.newId(),this.player.group.name,this.you,[e.x,e.z],Ss,this.net.now()),i=this.addEnt(n);this.rolling=i,this.mode="rolling",this.moveTarget=null,this.grewOnce=!1,this.sound.crunch(.9),this.fx.puff(e,6,.5),this.returnCamera(.6),this.onEvent("make")}resume(t){const e=t.data.balls[0],n=new E(t.data.pos[0]-this.player.pos.x,0,t.data.pos[1]-this.player.pos.z).normalize();this.player.yaw=Math.atan2(n.x,n.z),this.player.pos.set(t.data.pos[0],0,t.data.pos[1]).addScaledVector(n,-(e+ki)),this.rolling=t,this.mode="rolling",this.moveTarget=null,this.net.send({t:"pick",id:t.data.id}),this.returnCamera(.6)}ballState(t){const e=t.built.balls[0].quaternion;return{id:t.data.id,r:t.data.balls[0],x:t.data.pos[0],z:t.data.pos[1],q:[e.x,e.y,e.z,e.w]}}release(){if(!this.rolling)return;this.lastMove=null;const t=this.rolling;this.net.send({t:"place",ball:this.ballState(t)}),this.rolling=null,this.mode="walk",this.sound.roll(0,t.data.balls[0]),this.sound.crunch(.6),this.onEvent("release")}stack(){const t=this.stackTarget(),e=this.rolling;if(!t||!e)return;const n=e.data.balls[0],i=Kf(t.data.balls[t.data.balls.length-1],n);if(i==="big")return ue("아래 눈덩이보다 커요");if(i==="small")return ue("조금 더 키워야 올릴 수 있어요");this.net.send({t:"stack",ball:this.ballState(e),target:t.data.id}),t.data.balls.length===1&&(t.data.rotY=Math.atan2(this.player.pos.x-t.data.pos[0],this.player.pos.z-t.data.pos[1]),this.rebuild(t));const r=e.built.balls[0],o=new E;r.getWorldPosition(o);const a=ch([...t.data.balls,n]),l=new E(t.data.pos[0],a[a.length-1],t.data.pos[1]),c=r.getWorldQuaternion(new cn);this.scene.remove(e.built.root),this.ents.delete(e.data.id),r.removeFromParent(),r.position.copy(o),r.quaternion.copy(c),this.scene.add(r),this.stackTween={ball:r,from:o,to:l,target:t,r:n,quat:c,prevLen:t.data.balls.length,t:0},this.rolling=null,this.mode="stacking",this.sound.roll(0,n)}finishStack(){const t=this.stackTween;this.scene.remove(t.ball);const e=t.target,n=e.built.root.getWorldQuaternion(new cn).invert();e.quats[t.prevLen]=n.multiply(t.quat),this.stackTween=null;const i=this.pending.get(e.data.id);this.pending.delete(e.data.id),i?e.data=i:e.data.balls.length===t.prevLen&&(e.data.balls.push(t.r),e.data.crew.includes(this.you)||e.data.crew.push(this.you)),this.rebuild(e),e.wobbleV=2.2,this.sound.thump(t.r),this.fx.puff(new E(e.data.pos[0],t.to.y-t.r*.7,e.data.pos[1]),18,.9),this.mode="walk",this.onEvent("stack"),e.data.balls.length===2&&ue("이제 꾸밀 수 있어요")}stampMold(){const t=this.forward(),e=this.player.pos.clone().addScaledVector(t,.7);if(this.field.sample(e.x,e.z)<.2)return ue("눈이 있는 곳에서 찍을 수 있어요");this.field.dig(e.x,e.z,.25,.6),this.net.send({t:"duck",mold:this.mold,x:e.x,z:e.z,rotY:this.player.yaw+(Math.random()-.5)*.4}),this.sound.crunch(.8),this.sound.pop()}pet(t){t.data.done&&(this.net.send({t:"pet",id:t.data.id}),t.data.pets++,t.data.meltAt+=Vf,t.wobbleV=.9,this.fx.hearts(new E(t.data.pos[0],t.built.height+.1,t.data.pos[1]),3),this.sound.chime("pet"),this.viewing===t&&this.renderCard(t))}react(t){this.net.send({t:"react",e:t})}showMyBubble(t){this.myBubble&&(this.player.group.remove(this.myBubble),this.myBubble.material.map?.dispose(),this.myBubble.material.dispose()),this.myBubble=ua(t,{size:.36,bg:"rgba(255,255,255,0.94)",fg:"#1e2838"}),this.myBubble.position.y=2.5,this.player.group.add(this.myBubble),this.myBubbleT=2.4}report(t){if(!this.isMine(t.data)&&confirm("이 눈사람을 신고할까요?")){this.net.send({t:"report",id:t.data.id}),this.hidden.add(t.data.id);try{localStorage.setItem(je("hidden"),JSON.stringify([...this.hidden].slice(-300)))}catch{}this.closeCard(),this.removeEnt(t),this.refreshCount(),ue("신고했어요")}}shareUrl(t){const e=document.querySelector('meta[name="share-base"]')?.content??"",n=new URL(e.startsWith("https://")?e+"/":location.href);return n.search="",n.hash="",this.net.offline||n.searchParams.set("c",String(this.net.channel)),n.searchParams.set("s",t.data.id),n.toString()}async share(t){const e=this.shareUrl(t),n=`${t.data.name} 보러 와 줘`;this.onEvent("share");try{if(navigator.share){await navigator.share({title:"눈사람 동네",text:n,url:e});return}}catch{}try{await navigator.clipboard.writeText(`${n}
${e}`),ue("링크를 복사했어요")}catch{prompt("링크",e)}}arriveFromLink(){const t=new URLSearchParams(location.search).get("w");if(t&&/^[\w-]{1,48}$/.test(t))return this.wish.arrive(t);const e=new URLSearchParams(location.search).get("s");if(!e)return;const n=this.ents.get(e);if(!n){ue("이미 녹은 눈사람이에요",3500);return}this.photoPose(n,1.6),this.openCard(n)}openCard(t){this.wish.closeCard(),this.viewing=t,this.renderCard(t),K("card").hidden=!1}closeCard(){this.viewing=null,K("card").hidden=!0}renderCard(t){const e=t.data;K("card-name").textContent=e.name||"이름 없는 눈사람",K("card-sign").textContent=e.sign;const n=Math.max(0,e.meltAt-this.net.now()),i=this.isMine(e);K("card-meta").innerHTML=`${hb(e.maker||"익명")}${e.crew.length>1?` 외 ${e.crew.length-1}명`:""}`;const r=K("card-melt");r.textContent=n>300*24*36e5?"":`${cb(n)} 뒤에 녹아요`,r.classList.toggle("warn",n<Id),K("pet-count").textContent=`${e.pets}`,K("report").hidden=i||e.owner==="park"}flyTo(t,e,n=.7){this.camTween={p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:t,t1:e,t:0,dur:n}}get cameraBusy(){return this.camTween!==null}portrait(){return this.camera.aspect<.9?1.3:1}camWant(){const t=this.mode==="rolling"||this.mode==="helping",e=this.rolling?.data.balls[0]??this.helping?.ballR??0;return t?{h:1.1,lead:(e+ki)*.7,off:.5,dist:(7+e*3)*this.portrait(),phi:1.17}:{h:1.4,lead:0,off:0,dist:7*this.portrait(),phi:1.4}}camTarget(t,e){return new E(this.player.pos.x+Math.sin(this.player.yaw)*t,e,this.player.pos.z+Math.cos(this.player.yaw)*t)}inputFrame=null;inputForward(){const t=this.dragging||this.keys.has("KeyQ")||this.keys.has("KeyE");if(!this.inputFrame||t){const e=this.camera.position.clone().sub(this.controls.target),n=Math.atan2(e.x,e.z)+Math.PI-this.viewOff;this.inputFrame=new E(Math.sin(n),0,Math.cos(n))}return this.inputFrame.clone()}returnCamera(t=.7,e=!1){const n=this.camWant(),i=this.camera.position.clone().sub(this.controls.target),r=(e||i.x*i.x+i.z*i.z<.01?this.player.yaw+Math.PI:Math.atan2(i.x,i.z)-this.viewOff)+n.off;this.viewOff=n.off,this.lead=n.lead;const o=this.camTarget(n.lead,n.h);this.flyTo(o.clone().add(new E().setFromSphericalCoords(n.dist,n.phi,r)),o,t)}followCam(t){const e=this.camWant(),n=this.camera.position.clone().sub(this.controls.target);this.sph.setFromVector3(n);const i=!this.dragging&&this.dragEndT>1.2,r=this.mode==="decorating"?0:(this.keys.has("KeyQ")?1:0)-(this.keys.has("KeyE")?1:0);let o=r*1.9;if((this.mode==="rolling"||this.mode==="helping")&&!r&&i){const f=this.player.yaw-(this.sph.theta-this.viewOff)-Math.PI,u=Math.atan2(Math.sin(f),Math.cos(f));o=se.clamp(u*2,-2.4,2.4)}else if(this.followMode&&!r&&this.lastMove&&i){const f=Math.atan2(this.lastMove.x,this.lastMove.z)-(this.sph.theta-this.viewOff)-Math.PI;o=Math.sin(f)*se.smoothstep(Math.cos(f),-.9,-.2)*1.4}this.camYawVel+=(o-this.camYawVel)*Math.min(1,t*(r||Math.abs(o)<Math.abs(this.camYawVel)?10:6));const l=1-Math.exp(-t*3),c=(e.off-this.viewOff)*l;this.viewOff+=c,this.sph.theta+=this.camYawVel*t+c;const h=this.mode==="rolling"||this.mode==="helping";h!==this.camPushing&&(this.camPushing=h,this.camSettle=1.4),this.camSettle>0?(this.camSettle-=t,this.sph.phi+=(e.phi-this.sph.phi)*l*1.6,this.sph.radius+=(e.dist-this.sph.radius)*l*1.6):i&&this.lastMove&&(this.sph.phi+=(e.phi-this.sph.phi)*(1-Math.exp(-t*1.2)),h&&this.sph.radius<e.dist&&(this.sph.radius+=(e.dist-this.sph.radius)*l)),this.lead+=(e.lead-this.lead)*l;const d=this.camTarget(this.lead,e.h);if(this.kite.state){d.lerp(this.kite.visual.tip,.49),this.sph.phi+=(1.48-this.sph.phi)*l;const f=this.controls.target.lerp(d,1-Math.exp(-t*10)),u=this.kiteAxis.setFromSpherical(this.sph).normalize(),m=this.kiteRight.set(Math.cos(this.sph.theta),0,-Math.sin(this.sph.theta)),_=this.kiteUp.crossVectors(u,m),g=Math.tan(se.degToRad(this.camera.fov/2))*.78,p=g*this.camera.aspect,y=Math.max(10.8,this.kiteFrameDistance(this.player.pos,.85,1.13,f,u,m,_,p,g),this.kiteFrameDistance(this.kite.visual.tip,0,1.38,f,u,m,_,p,g)),x=y>this.sph.radius?1-Math.exp(-t*8):l;this.sph.radius+=(Math.min(this.controls.maxDistance,y)-this.sph.radius)*x}else this.kiteRecover&&this.kiteView&&(this.sph.phi+=(this.kiteView.phi-this.sph.phi)*l,this.sph.radius+=(this.kiteView.radius-this.sph.radius)*l,Math.abs(this.kiteView.radius-this.sph.radius)<.08&&Math.abs(this.kiteView.phi-this.sph.phi)<.03&&(this.controls.maxDistance=this.kiteView.maxDistance,this.kiteView=null,this.kiteRecover=!1));this.kite.state||this.controls.target.lerp(d,1-Math.exp(-t*14)),n.setFromSpherical(this.sph),this.camera.position.copy(this.controls.target).add(n)}kiteFrameDistance(t,e,n,i,r,o,a,l,c){const h=this.kiteRelative.subVectors(t,i);return h.y+=e,h.dot(r)+n+Math.max((Math.abs(h.dot(o))+n)/l,(Math.abs(h.dot(a))+n)/c)}holeTarget(){if(this.mode==="decorating"||this.capturing)return null;let t=null;if(this.mode==="rolling"&&this.rolling){const e=this.rolling.data;t={p:new E(e.pos[0],e.balls[0]*.86,e.pos[1]),r:e.balls[0]}}else if(this.mode==="helping"&&this.helping?.ballPos){const e=this.helping.ballPos;t={p:new E(e.x,this.helping.ballR*.86,e.z),r:this.helping.ballR}}return{p:this.player.pos.clone().setY(.75),near:1.2+(t?t.r*2+ki:0),ball:t}}setCapture(t){this.player.setLabelVisible(!t);for(const e of this.remotes.values())e.model.setLabelVisible(!t);for(const e of this.ents.values())e.label&&(e.label.visible=!t);this.capturing=t}teleport(t,e){this.player.pos.copy(t),this.player.yaw=e}photoPose(t,e=.9){const[n,i]=t.data.pos,r=new E(Math.sin(t.data.rotY),0,Math.cos(t.data.rotY)),o=new E(r.z,0,-r.x),a=t.data.balls[0],l=new E(n,0,i).addScaledVector(r,a*.4).addScaledVector(o,-(a+.75));this.teleport(l,t.data.rotY);const c=t.built.height,h=new E(n,c*.5,i).addScaledVector(o,-.4),d=Math.max(3.2,c*1.2+1.9);this.flyTo(h.clone().addScaledVector(r,d).addScaledVector(o,1).add(new E(0,c*.12+.3,0)),h,e)}update(t){this.bumpCooldown-=t,this.capToastT-=t,this.wish.update(t,this.capturing);let e=0;this.lastMove=null,this.mode==="walk"||this.mode==="rolling"?e=this.move(t):this.mode==="helping"?(e=this.followHelp(t),e>.5&&(this.lastMove=this.forward())):this.sound.roll(0,.3);const n=this.mode==="rolling"||this.mode==="helping";if((this.mode!=="walk"||this.wish.midnight.showing)&&this.closeKite(),this.kite.selecting&&!Wo(this.player.pos.x,this.player.pos.z)&&(this.kite.selecting=!1),this.kite.update(this.player.pos,this.player.yaw,e,this.net.now(),t),this.player.animate(t,e,n),this.player.setLabelVisible(!n&&!this.capturing),this.dragEndT+=t,this.mode!=="decorating"&&!this.camTween&&!this.director&&this.followCam(t),this.camTween){const u=this.camTween;u.t=Math.min(1,u.t+t/u.dur);const m=1-Math.pow(1-u.t,3);this.camera.position.lerpVectors(u.p0,u.p1,m),this.controls.target.lerpVectors(u.t0,u.t1,m),u.t>=1&&(this.camTween=null)}if(this.stackTween){const u=this.stackTween;u.t=Math.min(1,u.t+t/.5);const m=u.t<.5?2*u.t*u.t:1-Math.pow(-2*u.t+2,2)/2;u.ball.position.lerpVectors(u.from,u.to,m),u.ball.position.y+=Math.sin(Math.PI*m)*.9,u.t>=1&&this.finishStack()}const i=this.net.now();for(const u of this.ents.values())this.updateEnt(u,t,i);for(let u=this.melting.length-1;u>=0;u--){const m=this.melting[u];m.t+=t/2.2,m.root.scale.set(1+m.t*.6,Math.max(.001,1-m.t),1+m.t*.6),m.t>=1&&(m.dispose(),this.melting.splice(u,1))}for(const u of this.ducks.values()){const m=u.data.meltAt-i,_=m<5*6e4?Math.max(.3,m/(5*6e4)):1;u.obj.scale.set(1,_,1)}const r=this.mode==="decorating"?this.ents.get(this.editor?.editingId()??""):void 0,o=r?Math.hypot(this.camera.position.x-r.data.pos[0],this.camera.position.z-r.data.pos[1]):0;for(const u of this.remotes.values()){u.update(t,(g,p,y,x)=>this.field.dig(g,p,y*.7,Math.min(1,x*2.2)));const m=u.model.pos;let _=this.remoteKites.get(u.state.id);u.state.kite&&!_&&(_=new tp(this.scene),this.remoteKites.set(u.state.id,_)),_?.update(r||this.wish.midnight.showing?null:u.state.kite,m,u.model.yaw,i,t),u.model.group.visible=!r||Math.hypot(this.camera.position.x-m.x,this.camera.position.z-m.z)>o-.3,this.capturing&&u.model.setLabelVisible(!1)}if(this.myBubble&&(this.myBubbleT-=t,this.myBubbleT<=0&&(this.player.group.remove(this.myBubble),this.myBubble=null)),this.ambience(t),this.world.critters(t,this.player.pos,[this.player.pos,...[...this.remotes.values()].map(u=>u.model.pos)]),this.boardT-=t,this.boardT<=0){this.boardT=4;let u=null;for(const m of this.ents.values())m.data.done&&m.data.owner!=="park"&&m.data.pets>0&&m.data.pets>(u?.pets??0)&&(u=m.data);this.world.setBillboard(u?{name:u.name||"이름 없는 눈사람",maker:u.maker||"익명",pets:u.pets}:null)}this.fx.update(t),this.field.update(t),this.viewing&&(Math.hypot(this.viewing.data.pos[0]-this.player.pos.x,this.viewing.data.pos[1]-this.player.pos.z)>25&&this.closeCard(),this.cardT+=t,this.cardT>1&&(this.cardT=0,this.renderCard(this.viewing))),this.stateT+=t;const a=performance.now(),l=this.kiteSupported?Qf(this.kite.state):null,c=l!==null||this.kiteWasSent;if(c?a-this.lastKiteFrame>=100:this.stateT>=.1){this.stateT=0,c&&(this.lastKiteFrame=a);const u=this.player,m={t:"state",x:+u.pos.x.toFixed(2),z:+u.pos.z.toFixed(2),yaw:+u.yaw.toFixed(2),mode:this.mode==="stacking"?"walk":this.mode,ball:this.rolling&&this.mode==="rolling"?this.ballState(this.rolling):null,help:this.helping?.state.id??null,...this.kiteSupported&&{kite:l}},_=JSON.stringify(m);this.sentT+=.1;const g=c?a-this.lastKiteSent>2e3:this.sentT>2;(_!==this.sentKey||g)&&this.net.send(m)&&(this.sentKey=_,this.sentT=0,this.kiteWasSent=l!==null,c&&(this.lastKiteSent=a))}AM(this.currentActions(),u=>this.act(u)),K("molds").hidden=this.mode!=="walk"||!!this.kite.state||this.kite.selecting;const d=K("kite-hud"),f=this.kite.state;if(d.hidden=!f,document.body.classList.toggle("kite-flying",!!f||this.kite.selecting),f){const u=f[2]<.48?"눈길을 걸으면 연이 올라가요":"연날리기";K("kite-caption").textContent=u,K("kite-line").textContent=`${this.kite.targetLength.toFixed(1)}m`}}updateEnt(t,e,n){let i=1;if(t!==this.rolling){const o=t.data.meltAt-n,a=t.data.done?Id:5*6e4;if(o<a){const l=Math.max(0,o/a);i=.78+.22*l,t.puddle||(t.puddle=new te(ob,ab.clone()),t.puddle.position.set(t.data.pos[0],.015,t.data.pos[1]),t.puddle.receiveShadow=!0,this.scene.add(t.puddle)),t.puddle.scale.setScalar(t.data.balls[0]*(1.2+(1-l)*.9)),t.puddle.material.opacity=.15+(1-l)*.45}else t.puddle&&(this.scene.remove(t.puddle),t.puddle=null)}(t.wobble!==0||t.wobbleV!==0)&&(t.wobbleV+=(-90*t.wobble-9*t.wobbleV)*e,t.wobble+=t.wobbleV*e,Math.abs(t.wobble)<5e-4&&Math.abs(t.wobbleV)<.005&&(t.wobble=t.wobbleV=0));const r=1+(1-i)*.45;if(t.built.body.scale.set((1+t.wobble*.5)*r,(1-t.wobble)*i,(1+t.wobble*.5)*r),t.label){const o=Math.hypot(t.data.pos[0]-this.player.pos.x,t.data.pos[1]-this.player.pos.z);t.label.visible=!this.capturing&&(o<13||t===this.viewing),t.label.position.y=t.built.height*i+.45}}followHelp(t){const e=this.helping,n=e.ballPos;if(!n||e.state.mode!=="rolling")return this.stopHelping("공 주인이 손을 뗐어요"),0;const r=[...this.remotes.values()].filter(m=>m.state.mode==="helping"&&m.state.help===e.state.id).map(m=>m.state.id).concat(this.you).sort().indexOf(this.you),o=e.state.yaw,a=new E(Math.sin(o),0,Math.cos(o)),l=new E(-a.z,0,a.x),c=e.ballR,h=[1,-1,1.8,-1.8][r%4]*(.45+c*.55),d=new E(n.x,0,n.z).addScaledVector(a,-(c+ki*.7)).addScaledVector(l,h),f=this.player.pos.clone();this.player.pos.lerp(d,1-Math.exp(-t*8));let u=o-this.player.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;return this.player.yaw+=u*(1-Math.exp(-t*8)),this.player.pos.distanceTo(f)/Math.max(t,1e-4)}move(t){const e=this.player,n=new E,i=this.keys;let r=(i.has("KeyW")||i.has("ArrowUp")?1:0)-(i.has("KeyS")||i.has("ArrowDown")?1:0),o=(i.has("KeyD")||i.has("ArrowRight")?1:0)-(i.has("KeyA")||i.has("ArrowLeft")?1:0);this.stick.active&&(r=Math.abs(this.stick.y)>.2?this.stick.y:0,o=Math.abs(this.stick.x)>.2?this.stick.x:0);const a=this.rolling,l=a?a.data.balls[0]:0,c=a?this.pushers():1,h=iM(c);ju(a?`지름 ${(l*2).toFixed(1)}m${c>1?`, ${c}명이 미는 중`:""}`:null);const d=3.4-l*1.3,f=e.yaw;let u=0;const m=v=>Math.atan2(Math.sin(v),Math.cos(v));if(!r&&!o&&(this.inputFrame=null),r||o){this.moveTarget=null;const v=this.inputForward(),T=new E(-v.z,0,v.x);n.addScaledVector(v,r).addScaledVector(T,o);const A=Math.min(1,n.length());n.normalize().multiplyScalar(this.stick.active?A:1)}else if(this.moveTarget){n.subVectors(this.moveTarget,e.pos),n.y=0;const v=n.length();v<(a?.05:.12)?(this.moveTarget=null,n.set(0,0,0)):n.normalize().multiplyScalar(a?1:Math.min(1,.25+v/.8))}const _=(l-Ss)/(wc-Ss),g=a?Pd*Math.max(.3,1-_*(c>1?.35:.75))*(1+.15*(c-1)):Pd;let p;if(a){if(this.vel.set(0,0,0),n.lengthSq()===0)return this.sound.roll(0,l),0;const v=m(Math.atan2(n.x,n.z)-e.yaw);e.yaw+=se.clamp(v,-d*t,d*t),u=Math.max(0,Math.cos(v))*Math.min(1,n.length()),p=this.forward().multiplyScalar(u)}else{if(this.vel.lerp(n,Math.min(1,t*(n.lengthSq()>this.vel.lengthSq()?12:16))),this.vel.lengthSq()<6e-4)return this.vel.set(0,0,0),0;n.lengthSq()>0&&(e.yaw+=m(Math.atan2(this.vel.x,this.vel.z)-e.yaw)*(1-Math.exp(-t*12))),p=this.vel}this.lastMove=p.lengthSq()>.04?p.clone().normalize():null;const y=e.pos.clone().addScaledVector(p,g*t);if(this.resolve(y,sb),y.x=se.clamp(y.x,-Nn,Nn),y.z=se.clamp(y.z,-Nn,Nn),a){const v=this.forward(),T=y.clone().addScaledVector(v,l+ki);if(this.blocked(T,l,a)||Math.abs(T.x)>Nn||Math.abs(T.z)>Nn){this.bumpCooldown<=0&&(this.bumpCooldown=1.5,this.sound.crunch(.4)),this.moveTarget=null,this.sound.roll(0,l);const I=e.pos.clone().addScaledVector(v,l+ki),b=new E(a.data.pos[0],0,a.data.pos[1]);return this.blocked(I,l,a)?this.blocked(b,l,a)||(e.yaw=f):this.placeRolling(I,0,h),0}const A=new E(a.data.pos[0],0,a.data.pos[1]),C=T.distanceTo(A);return e.pos.copy(y),this.placeRolling(T,C,h),l>=h-.001&&c===1&&h<wc&&this.capToastT<=0&&(this.capToastT=12,ue("더 키우려면 같이 밀 사람이 필요해요")),g*u+(e.yaw!==f?1:0)}const x=y.distanceTo(e.pos);return e.pos.copy(y),x/Math.max(t,1e-4)}placeRolling(t,e,n){const i=this.rolling;let r=i.data.balls[0];const o=new E(i.data.pos[0],0,i.data.pos[1]),a=t.clone().sub(o);i.data.pos=[t.x,t.z];const l=i.built.balls[0];if(e>1e-5){const c=new E(a.z,0,-a.x).normalize(),h=new cn().setFromAxisAngle(c,e/r);l.quaternion.premultiply(h),i.quats[0].copy(l.quaternion);const d=t.clone().addScaledVector(a.clone().normalize(),r*.75),f=this.field.sample(d.x,d.z);f>.05&&r<n&&(r=Math.min(n,Math.sqrt(r*r+rb*e*f)),i.data.balls[0]=r,!this.grewOnce&&r>=.45&&(this.grewOnce=!0,this.onEvent("grow"))),this.field.dig(t.x,t.z,r*.7,Math.min(1,e*2.2)),this.sound.roll(Math.min(1,e/.05)*(f>.05?1:.35),r)}else this.sound.roll(0,r);i.built.root.position.set(t.x,0,t.z),l.scale.setScalar(r),l.position.y=r*.86}blocked(t,e,n){for(const i of this.world.colliders)if(Math.hypot(i.x-t.x,i.z-t.z)<i.r+e*.9)return!0;for(const i of this.ents.values())if(i!==n&&Math.hypot(i.data.pos[0]-t.x,i.data.pos[1]-t.z)<i.data.balls[0]+e*.95)return!0;return!1}resolve(t,e){const n=(i,r,o)=>{const a=t.x-i,l=t.z-r,c=Math.hypot(a,l),h=o+e;c<h&&c>1e-4&&(t.x=i+a/c*h,t.z=r+l/c*h)};for(const i of this.world.colliders)n(i.x,i.z,i.r);for(const i of this.ents.values())i!==this.rolling&&n(i.data.pos[0],i.data.pos[1],i.data.balls[0]*.95)}}function Dd(s){return JSON.stringify({...ha(s),balls:s.balls,done:s.done,pos:s.pos})}function cb(s){const t=Math.ceil(s/6e4);return t<60?`${t}분`:`${Math.floor(t/60)}시간 ${t%60}분`}function hb(s){return s.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}class ub{x=0;y=0;active=!1;enabled;base;knob;id=null;R=46;constructor(){if(this.base=document.getElementById("stick"),this.knob=this.base.querySelector(".knob"),this.enabled=matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).has("touch"),this.base.hidden=!this.enabled,!this.enabled)return;const t=n=>{if(n.pointerId!==this.id)return;const i=this.base.getBoundingClientRect();let r=n.clientX-(i.left+i.width/2),o=n.clientY-(i.top+i.height/2);const a=Math.hypot(r,o);a>this.R&&(r=r/a*this.R,o=o/a*this.R),this.knob.style.transform=`translate(${r}px, ${o}px)`,this.x=r/this.R,this.y=-o/this.R};this.base.addEventListener("pointerdown",n=>{this.id=n.pointerId,this.active=!0,this.base.setPointerCapture(n.pointerId),t(n),n.preventDefault()}),this.base.addEventListener("pointermove",t);const e=n=>{n.pointerId===this.id&&(this.id=null,this.active=!1,this.x=this.y=0,this.knob.style.transform="")};this.base.addEventListener("pointerup",e),this.base.addEventListener("pointercancel",e)}show(t){this.enabled&&(this.base.hidden=!t)}}const Si=(s,t,e=1)=>{const n=Math.hypot(s,t,e);return[s/n,t/n,e/n]},Zn=(s,t,e=.34,n=.24,i=0)=>[{id:s,b:t,d:Si(-e,n),rot:i},{id:s,b:t,d:Si(e,n),rot:-i}],Jn=(s,t,e,n=5,i=.36,r=-.26)=>Array.from({length:n},(o,a)=>{const l=n===1?0:a/(n-1)*2-1;return{id:s,b:t,d:Si(l*i,r+e*(l*l-.5)),rot:0}}),bl=(s,t,e=.5)=>[{id:"leaf",b:s,d:Si(-.32,e),rot:t},{id:"leaf",b:s,d:Si(.32,e),rot:-t}],Ud=(s,t,e=[.38,.08,-.22])=>e.map(n=>({id:s,b:t,d:Si(0,n),rot:0})),Sl=s=>[{id:"tangerine",b:s,d:Si(-.5,-.08),rot:0},{id:"tangerine",b:s,d:Si(.5,-.08),rot:0}],Nd=36e5,Qn=(s,t,e,n,i)=>({...lh(),id:s,balls:n,pos:[t,e],rotY:Math.atan2(-t,-e)+(Math.random()-.5)*.5,nose:"carrot",arms:"branch",armPose:0,maker:"",owner:"park",crew:[],pets:0,createdAt:Date.now()-Math.random()*6*Nd,meltAt:Date.now()+365*24*Nd,done:!0,...i});function db(s=""){return fb().map(t=>({...t,id:t.id+s}))}function fb(){return[Qn("seed-daeri",11,-12,[.72,.55,.4],{name:"김대리",maker:"느린 발걸음",tilt:-7,stuck:[...Zn("stone",2,.32,.14),...bl(2,.45,.42),...Jn("berry",2,-.08,3,.18,-.34)],neck:"lanyard",neckColor:Ke[1],armPose:0,held:"coffee",sign:"월요일 출근 중",pets:41}),Qn("seed-bear",-12,8,[.7,.5,.38],{name:"하락장 버티는 중",maker:"파란 차트",snow:"dirty",stuck:[...Zn("coal",2,.32,.2),...Jn("stone",2,-.14,5),...bl(2,.5,.48)],nose:"pinecone",armPose:1,hat:"bucket",neck:"scarf",neckColor:Ke[1],held:"phone",sign:"-32.7% 존버",pets:128}),Qn("seed-hooray",7,13.5,[.8,.6,.45],{name:"첫눈 만세",maker:"작은 솔잎",stuck:[...Zn("stone",2),...Jn("stone",2,.16,6,.38),...Sl(2),...Ud("button",1)],arms:"mitten",armPose:2,hat:"beanie",hatColor:Ke[0],neck:"scarf",neckColor:Ke[2],sign:"첫눈 왔다!!",pets:77}),Qn("seed-kid",9.2,14.8,[.34,.25],{name:"꼬마",maker:"작은 솔잎",stuck:[...Zn("stone",1,.3,.2),...Jn("berry",1,.1,3,.18)],arms:null,hat:"beanie",hatColor:Ke[3],pets:52}),Qn("seed-santa",-9,-14,[.85,.62,.42],{name:"새해 첫 방문객",maker:"고요한 구름",stuck:[...Zn("coal",2),...Jn("berry",2,.12,5),...Sl(2),...Ud("coal",1)],arms:"broom",armPose:0,hat:"beanie",neck:"scarf",neckColor:Ke[5],sign:"새해 복 많이 받아요",pets:33}),Qn("seed-tang",16,-8,[.62,.46],{name:"귤 대장",maker:"다정한 이끼",stuck:[...Zn("tangerine",1,.34,.22),...Jn("stone",1,.1,4,.26,-.3)],nose:"tangerine",arms:"branch",armPose:1,hat:"crown",neck:"tie",neckColor:Ke[0],pets:19}),Qn("seed-pot",28,12,[.72,.52,.37],{name:"냄비 장군",maker:"바람 소리",tilt:5,stuck:[...Zn("coal",2,.3,.2),...bl(2,-.5,.44),...Jn("stone",2,-.04,4,.28)],nose:"chili",arms:"broom",armPose:1,hat:"pot",sign:"눈 치우는 중",pets:25}),Qn("seed-coal",-26,-14,[.66,.48,.34],{name:"연탄재 눈사람",maker:"따뜻한 아랫목",snow:"coal",stuck:[...Zn("stone",2,.32,.2),...Jn("berry",2,.12,5,.3)],nose:"tangerine",armPose:0,hat:"earmuffs",hatColor:Ke[4],sign:"따뜻한 겨울 되세요",pets:64}),Qn("seed-quit",12,29,[.72,.54,.38],{name:"퇴사 D-30",maker:"느린 발걸음",tilt:-4,stuck:[...Zn("leaf",2,.32,.2,0),...Jn("stone",2,.18,6,.36),...Sl(2)],arms:"branch",armPose:2,neck:"tie",neckColor:Ke[1],held:"bouquet",sign:"퇴사 D-30",pets:203})]}class Od{tokens;last=Date.now();rate;burst;constructor(t,e){this.rate=t,this.burst=e,this.tokens=e}take(){const t=Date.now();return this.tokens=Math.min(this.burst,this.tokens+(t-this.last)/1e3*this.rate),this.last=t,this.tokens<1?!1:(this.tokens-=1,!0)}}const pb=["walk","rolling","helping","decorating"],ya=s=>typeof s=="number"&&Number.isFinite(s),mp=s=>typeof s=="string"&&/^[\w-]{1,48}$/.test(s)?s:null;function El(s){if(!s||typeof s!="object")return null;const t=s,e=mp(t.id);if(!e||!ya(t.r)||!Ec(t.x,t.z))return null;const n=Array.isArray(t.q)&&t.q.length===4&&t.q.every(ya)?t.q:[0,0,0,1],i=Math.hypot(...n)||1;return{id:e,r:Math.min(wc,Math.max(Ss,t.r)),x:t.x,z:t.z,q:[n[0]/i,n[1]/i,n[2]/i,n[3]/i]}}class mb{id;clients=new Map;snowmen=new Map;ducks=new Map;reports=new Map;store;weather;dirty=!1;saveT=0;meltT=0;seq=0;wishes;constructor(t,e,n,i=null){this.id=t,this.wishes=i,this.store=e,this.weather=n;const r=e.load(t),o=r?.snowmen??db(`-c${t}`);for(const a of o)this.snowmen.set(a.id,a);for(const a of r?.ducks??[])this.ducks.set(a.id,a)}get count(){return this.clients.size}join(t,e,n){if(this.clients.size>=tM){t.send({t:"full",why:"channel"}),t.close();return}for(const[a,l]of this.clients)l.pid===n&&this.leave(a);let i=ca(e.name,8);(!i||Ws(i))&&(i="익명의 눈송이");const r={id:n,name:i,hat:/^#[0-9a-f]{6}$/i.test(e.hat)?e.hat:"#e0574f",x:0,z:6,yaw:Math.PI,mode:"walk",ball:null,help:null},o={conn:t,pid:n,state:r,dirty:!1,ops:new Od(6,14),moves:new Od(25,40),lastReact:0,lastDuck:0,petAt:new Map};this.clients.set(t,o),t.send({t:"welcome",you:n,channel:this.id,now:Date.now(),players:[...this.clients.values()].filter(a=>a!==o).map(a=>a.state),kiteVersion:1,snowmen:[...this.snowmen.values()],ducks:[...this.ducks.values()],weather:this.weather(),wishes:this.wishes?.shown()??[],wishTotal:this.wishes?.total()??0,event:this.wishes?.eventInfo()}),this.broadcast({t:"join",p:r},t)}leave(t){const e=this.clients.get(t);e&&(this.clients.delete(t),e.state.ball&&this.place(e,e.state.ball),this.broadcast({t:"leave",id:e.pid}))}handle(t,e){const n=this.clients.get(t);if(!n||!e||typeof e!="object")return;if(e.t==="state"){if(!n.moves.take()||!Ec(e.x,e.z)||!ya(e.yaw))return;n.state.x=e.x,n.state.z=e.z,n.state.yaw=e.yaw,n.state.mode=pb.includes(e.mode)?e.mode:"walk",n.state.ball=n.state.mode==="rolling"?El(e.ball):null,n.state.help=n.state.mode==="helping"?mp(e.help):null;const r=n.state.mode==="walk"?Qf(e.kite):null;n.state.kite=r&&(n.state.kite||Wo(e.x,e.z))?r:null,n.state.kite&&(n.kiteSeen=Date.now()),n.dirty=!0;return}if(!n.ops.take())return;const i=Date.now();switch(e.t){case"place":{const r=El(e.ball);r&&this.place(n,r);return}case"pick":{const r=this.snowmen.get(String(e.id));if(!r||r.done||r.balls.length!==1||!r.crew.includes(n.pid))return;this.remove(r.id,"pick");return}case"stack":{const r=El(e.ball),o=this.snowmen.get(String(e.target));if(!r||!o||o.done||o.balls.length>=zf||Math.hypot(o.pos[0]-r.x,o.pos[1]-r.z)>o.balls[0]+r.r+2||Kf(o.balls[o.balls.length-1],r.r)!=="ok")return;this.snowmen.has(r.id)&&this.remove(r.id,"stack"),o.balls.push(r.r),o.crew.includes(n.pid)||o.crew.push(n.pid),o.balls.length===2&&(o.rotY=Math.atan2(n.state.x-o.pos[0],n.state.z-o.pos[1])),o.meltAt=i+Go,this.upsert(o);return}case"deco":case"finish":{const r=this.snowmen.get(String(e.id));if(!r||r.done||!r.crew.includes(n.pid))return;const o=gM(e.deco,r.balls.length,this.weather().firstSnow);if(!o)return;if(Object.assign(r,o),r.meltAt=i+Go,e.t==="finish"){if(r.balls.length<2)return;r.name||(r.name=`${r.maker}의 눈사람`.slice(0,14)),r.done=!0,r.createdAt=i,r.meltAt=i+lM}this.upsert(r);return}case"destroy":{const r=this.snowmen.get(String(e.id));if(!r||r.done||r.owner!==n.pid)return;this.remove(r.id,"destroy");return}case"pet":{const r=this.snowmen.get(String(e.id));if(!r||!r.done||i-(n.petAt.get(r.id)??0)<1200)return;n.petAt.set(r.id,i),r.pets++,r.meltAt=Math.min(i+cM,r.meltAt+Vf),this.upsert(r);return}case"report":{const r=this.snowmen.get(String(e.id));if(!r||r.crew.includes(n.pid))return;const o=this.reports.get(r.id)??new Set;o.add(n.pid),this.reports.set(r.id,o),o.size>=uM&&this.remove(r.id,"report");return}case"duck":{if(i-n.lastDuck<600||!Ec(e.x,e.z)||!ah.some(o=>o.id===e.mold))return;if(n.lastDuck=i,this.ducks.size>=fM){const o=[...this.ducks.values()].sort((a,l)=>a.meltAt-l.meltAt)[0];this.ducks.delete(o.id),this.broadcast({t:"duckRemove",id:o.id})}const r={id:`d${this.id}-${i.toString(36)}-${(this.seq++).toString(36)}`,mold:e.mold,pos:[e.x,e.z],rotY:ya(e.rotY)?e.rotY:0,owner:n.pid,createdAt:i,meltAt:i+hM};this.ducks.set(r.id,r),this.dirty=!0,this.broadcast({t:"duck",d:r});return}case"wish":{if(!this.wishes)return;this.wishes.hang(n.pid,n.state.name,e,r=>n.conn.send(r),i);return}case"cheer":this.wishes?.cheer(n.pid,String(e.id));return;case"wishReport":this.wishes?.report(n.pid,String(e.id));return;case"wishGet":{const r=this.wishes?.get(String(e.id));r&&n.conn.send({t:"wish",w:r,total:this.wishes.total(),only:!0});return}case"react":{if(i-n.lastReact<600||!oa.includes(e.e))return;n.lastReact=i,this.broadcast({t:"react",id:n.pid,e:e.e});return}}}place(t,e){const n=this.snowmen.get(e.id);if(n&&(n.done||!n.crew.includes(t.pid)))return;if(!n&&this.snowmen.size>=dM){const r=[...this.snowmen.values()].filter(o=>o.owner!=="park").sort((o,a)=>o.meltAt-a.meltAt)[0];r&&this.remove(r.id,"melt")}const i=n??$f(e.id,t.state.name,t.pid,[e.x,e.z],e.r);i.balls[0]=e.r,i.pos=[e.x,e.z],i.meltAt=Date.now()+Go,this.upsert(i)}upsert(t){this.snowmen.set(t.id,t),this.dirty=!0,this.broadcast({t:"snowman",s:t})}remove(t,e){this.snowmen.delete(t)&&(this.reports.delete(t),this.dirty=!0,this.broadcast({t:"remove",id:t,why:e}))}broadcast(t,e){for(const[n]of this.clients)n!==e&&n.send(t)}tick(t){const e=[];for(const n of this.clients.values())n.state.kite&&t-(n.kiteSeen??0)>8e3&&(n.state.kite=null,n.dirty=!0),n.dirty&&(e.push(Zy(n.state)),n.dirty=!1);if(e.length&&this.broadcast({t:"st",ps:e}),t-this.meltT>1e3){this.meltT=t;for(const n of[...this.snowmen.values()])n.meltAt<t&&this.remove(n.id,"melt");for(const n of[...this.ducks.values()])n.meltAt<t&&(this.ducks.delete(n.id),this.dirty=!0,this.broadcast({t:"duckRemove",id:n.id}))}this.dirty&&t-this.saveT>5e3&&this.flush(t)}flush(t=Date.now()){this.saveT=t,this.dirty=!1,this.store.save(this.id,{snowmen:[...this.snowmen.values()],ducks:[...this.ducks.values()]})}}const gb=24*36e5;class _b{list=[];byId=new Map;seq=0;dirty=!1;saveT=0;recent=new Map;modHidden=new Set;store;broadcast=()=>{};event={at:fa,clear:!0};now=()=>Date.now();constructor(t){this.store=t;for(const e of t.load()??[])!e||typeof e.id!="string"||(this.list.push(e),this.byId.set(e.id,e),this.seq=Math.max(this.seq,e.n+1));this.list.sort((e,n)=>e.n-n.n)}visible(t){return!t.hidden&&!this.modHidden.has(t.id)}shown(){const t=this.now(),e=[];for(let n=this.list.length-1;n>=0&&e.length<pn;n--){const i=this.list[n];this.visible(i)&&!this.risenNow(i,t)&&e.push(hr(i))}return e.reverse()}risenNow(t,e=this.now()){return Hr(t.createdAt,this.event.at)||this.event.clear&&e>=this.event.at&&t.createdAt<this.event.at}risen(){const t=[];for(let e=this.list.length-1;e>=0&&t.length<pn;e--){const n=this.list[e];this.visible(n)&&!Hr(n.createdAt,this.event.at)&&n.createdAt<this.event.at&&t.push(hr(n))}return t.reverse()}eventInfo(){const{at:t,clear:e}=this.event,n={at:t,until:t+ep,clear:e};return this.now()>=t&&(n.risen=this.risen()),n}total(){let t=0;for(const e of this.list)this.visible(e)&&t++;return t}get(t){const e=this.byId.get(t);return e&&this.visible(e)?hr(e):null}hang(t,e,n,i,r=Date.now()){const o=(this.recent.get(t)??[]).filter(d=>d>r-gb);if(o.length&&r-o[o.length-1]<Aw)return i({t:"wishRes",ok:!1,why:"wait"});if(o.length>=Rw)return i({t:"wishRes",ok:!1,why:"day"});const a=Iw(n.text);if(!a.ok)return i({t:"wishRes",ok:!1,why:a.why});const l=Ca.some(d=>d.id===n.orn)?n.orn:"red",c=this.seq++,h={id:`w${r.toString(36)}${c.toString(36)}`,n:c,text:a.text,orn:l,name:n.anon===!0?rp:e,cheers:0,createdAt:r,owner:t,cheerBy:[],reportBy:[],hidden:!1};if(o.push(r),this.recent.set(t,o),this.list.push(h),this.byId.set(h.id,h),this.list.length>Pw){const d=this.list.shift();this.byId.delete(d.id)}this.dirty=!0,i({t:"wishRes",ok:!0,id:h.id}),this.broadcast({t:"wish",w:hr(h),total:this.total()})}cheer(t,e){const n=this.byId.get(e);!n||!this.visible(n)||n.cheerBy.includes(t)||(n.cheerBy.push(t),n.cheers=n.cheerBy.length,this.dirty=!0,this.broadcast({t:"wishCheer",id:e,n:n.cheers}))}report(t,e){const n=this.byId.get(e);!n||n.owner===t||n.reportBy.includes(t)||(n.reportBy.push(t),this.dirty=!0,n.reportBy.length>=Cw&&!n.hidden&&(n.hidden=!0,this.broadcast({t:"wishGone",id:e})))}setModHidden(t){const e=new Set(t);for(const i of e)!this.modHidden.has(i)&&this.byId.has(i)&&this.broadcast({t:"wishGone",id:i});const n=[...this.modHidden].filter(i=>!e.has(i));this.modHidden=e;for(const i of n){const r=this.byId.get(i);r&&this.visible(r)&&!this.risenNow(r)&&this.broadcast({t:"wish",w:hr(r),total:this.total()})}}tick(t){this.dirty&&t-this.saveT>5e3&&this.flush(t)}flush(t=Date.now()){this.saveT=t,this.dirty=!1,this.store.save(this.list)}}async function vb(){return null}async function xb(s){}const Fd=je("key"),kd=je("offline");function yb(){try{let s=localStorage.getItem(Fd);return s||(s=Array.from(crypto.getRandomValues(new Uint8Array(18)),t=>t.toString(36).padStart(2,"0")).join(""),localStorage.setItem(Fd,s)),s}catch{return"tmp-"+Math.random().toString(36).slice(2)}}function gp(){return ap("channels",s=>Array.isArray(s)&&s.length>0&&s.every(t=>Number.isInteger(t?.id)&&Number.isInteger(t.n)&&Number.isInteger(t.cap)))}class Mb{offline=!1;you="";channel=1;offset=0;ws=null;local=null;localConn=null;localTimer=0;hello;retry=0;generation=0;retryTimer=0;onMessage=()=>{};onStatus=()=>{};constructor(t,e,n){this.hello={t:"hello",key:yb(),name:t,hat:e,channel:n},this.channel=n}now(){return Date.now()+this.offset}start(t){return t&&(this.hello={...this.hello,channel:t}),new Promise(e=>{this.connect(()=>e("online"),()=>e("full"),()=>{this.goOffline(),e("offline")})})}goSolo(){this.disconnect(),this.goOffline()}async connect(t,e,n){this.disconnect();const i=this.generation,r=await Yw(!t);let o=!1;const a=()=>{if(this.generation!==i||this.offline)return;const l=r.shift();l?this.open(l,t,c=>{o||=c,a()}):o&&e?e():n?n():this.reconnect()};a()}reconnect(){this.onStatus("reconnecting");const t=Math.min(8e3,1e3*2**this.retry++)*(.6+Math.random()*.8);this.retryTimer=window.setTimeout(()=>{this.connect()},t)}disconnect(){this.generation++,clearTimeout(this.retryTimer);const t=this.ws;this.ws=null,t?.close()}open(t,e,n){let i;try{i=new WebSocket(t)}catch{n(!1);return}this.ws=i;let r=!1;const o=l=>{this.ws!==i||r||(clearTimeout(a),this.ws=null,i.close(),n(l))},a=setTimeout(()=>o(!1),2200);i.onopen=()=>{this.ws===i&&i.send(JSON.stringify(this.hello))},i.onmessage=l=>{if(this.ws!==i)return;let c;try{c=JSON.parse(String(l.data))}catch{return}if(c.t==="full"&&!r){o(!0);return}c.t==="welcome"&&!r&&(clearTimeout(a),r=!0,this.retry=0,this.you=c.you,this.channel=c.channel,this.offset=c.now-Date.now(),xb(this.hello.key),this.onStatus("online"),e?.()),this.onMessage(c)},i.onclose=()=>{if(!(this.ws!==i||this.offline)){if(!r)return o(!1);this.ws=null,this.reconnect()}}}goOffline(){this.offline=!0;const t={load(){try{const o=localStorage.getItem(kd);return o?JSON.parse(o):null}catch{return null}},save(o,a){try{localStorage.setItem(kd,JSON.stringify(a))}catch{}}},e={snowing:!1,temp:null,code:null,firstSnow:!0,updatedAt:Date.now()},n=je("offline-wishes"),i=new _b({load(){try{return JSON.parse(localStorage.getItem(n)??"null")}catch{return null}},save(o){try{localStorage.setItem(n,JSON.stringify(o.slice(-200)))}catch{}}});i.broadcast=o=>this.local?.broadcast(o),this.local=new mb(1,t,()=>e,i),this.localConn={send:o=>queueMicrotask(()=>this.onMessage(structuredClone(o))),close(){}};const r="p"+this.hello.key.slice(0,11);this.you=r,this.channel=1,this.local.join(this.localConn,this.hello,r),this.localTimer=window.setInterval(()=>{this.local?.tick(Date.now()),i.tick(Date.now())},100),window.addEventListener("pagehide",()=>{this.local?.flush(),i.flush()}),this.onStatus("offline")}send(t){if(this.local&&this.localConn){const e=structuredClone(t);return queueMicrotask(()=>this.local.handle(this.localConn,e)),!0}return this.ws?.readyState!==WebSocket.OPEN?!1:(this.ws.send(JSON.stringify(t)),!0)}dispose(){clearInterval(this.localTimer),this.disconnect()}}async function wb(s,t,e,n){const i=new Image;i.src=s,await i.decode();const r=1080,o=1350,a=250,l=document.createElement("canvas");l.width=r,l.height=o;const c=l.getContext("2d");c.fillStyle="#f6f8fc",c.fillRect(0,0,r,o);const h=o-a,d=Math.max(r/i.width,h/i.height),f=r/d,u=h/d;c.drawImage(i,(i.width-f)/2,(i.height-u)/2,f,u,0,0,r,h),c.fillStyle="#ffffff",c.fillRect(0,h,r,a);const m=(_,g)=>`${_} ${g}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;if(c.fillStyle="#1e2838",c.font=m(800,64),c.textBaseline="alphabetic",c.fillText(Er(c,t.name||"눈사람",760),60,h+100),c.font=m(600,34),c.fillStyle="#677184",c.fillText(Er(c,`${t.maker}${t.crew.length>1?` 외 ${t.crew.length-1}명`:""}`,760),60,h+156),zc(c,60,h+208,r-60,"눈사람 동네"),t.sign){c.save(),c.translate(r-70,70),c.rotate(.06),c.font=m(800,46);const _=Math.min(560,c.measureText(t.sign).width);c.fillStyle="#efe7dc",vp(c,-_-60,0,_+60,92,14),c.fill(),c.fillStyle="#4a3b2c",c.textAlign="right",c.fillText(Er(c,t.sign,560),-30,62),c.restore()}return new Promise(_=>l.toBlob(g=>_(g),"image/jpeg",.92))}const bb=location.host,ii=(s,t)=>`${s} ${t}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;function zc(s,t,e,n,i){s.textAlign="left",s.font=ii(600,28),s.fillStyle="#9aa3b2",s.fillText(i,t,e);const r=s.measureText(i+"   ").width;s.font=ii(800,28),s.fillStyle="#1e2838",s.fillText(bb,t+r,e),s.font=ii(600,28),s.fillStyle="#9aa3b2",s.textAlign="right",s.fillText("@make.curious",n,e),s.textAlign="left"}function Bd(s,t,e,n,i,r){const o=Math.max(i/t.width,r/t.height),a=i/o,l=r/o;s.drawImage(t,(t.width-a)/2,(t.height-l)/2,a,l,e,n,i,r)}async function _p(s,t,e="feed"){const n=new Image;n.src=s,await n.decode();const i=1080,r=e==="story"?1920:1350,o=document.createElement("canvas");o.width=i,o.height=r;const a=o.getContext("2d");if(a.textBaseline="alphabetic",e==="feed"){const c=r-330;Bd(a,n,0,0,i,c),a.fillStyle="#ffffff",a.fillRect(0,c,i,330),a.fillStyle="#1e2838",a.font=ii(800,54);const h=zd(a,t.text,i-120,2);h.forEach((d,f)=>a.fillText(d,60,c+92+f*70)),a.font=ii(600,32),a.fillStyle="#677184",a.fillText(Er(a,t.name,760),60,c+92+h.length*70+8),zc(a,60,r-40,i-60,"보신각 새해 소원등")}else{Bd(a,n,0,0,i,r);const l=a.createLinearGradient(0,r*.45,0,r);l.addColorStop(0,"rgba(20,24,40,0)"),l.addColorStop(1,"rgba(20,24,40,0.45)"),a.fillStyle=l,a.fillRect(0,0,i,r);const c=60,h=i-c*2,d=56;a.font=ii(800,60);const f=zd(a,t.text,h-d*2,3),u=124+f.length*80+52+40+62+52,_=r-300-u;a.fillStyle="rgba(255,255,255,0.96)",vp(a,c,_,h,u,36),a.fill();let g=_+56+30;a.font=ii(700,32),a.fillStyle="#d4553f",a.fillText("보신각 새해 소원",c+d,g),g+=114,a.font=ii(800,60),a.fillStyle="#1e2838",f.forEach((p,y)=>a.fillText(p,c+d,g+y*80)),g+=(f.length-1)*80+60,a.font=ii(600,34),a.fillStyle="#677184",a.fillText(Er(a,t.name,h-d*2),c+d,g),g+=40,a.fillStyle="rgba(30,40,56,0.09)",a.fillRect(c+d,g,h-d*2,2),zc(a,c+d,g+62,c+h-d,"눈사람 동네")}return new Promise(l=>o.toBlob(c=>l(c),"image/jpeg",.92))}function zd(s,t,e,n){const i=[];let r="";for(const o of t)if(s.measureText(r+o).width>e){if(i.push(r),r=o.trimStart(),i.length===n)return i}else r+=o;return r&&i.push(r),i.slice(0,n)}function Er(s,t,e){if(s.measureText(t).width<=e)return t;let n=t;for(;n.length>1&&s.measureText(n).width>e;)n=n.slice(0,-1);return n}function vp(s,t,e,n,i,r){s.beginPath(),s.roundRect(t,e,n,i,r)}const Bi=[{text:()=>"눈 위에서 눈덩이를 만들어 보세요",until:"make"},{text:s=>s?"스틱을 밀면 굴러가면서 커져요":"방향키로 밀면 굴러가면서 커져요",until:"grow"},{text:()=>"충분히 커지면 내려놓아요",until:"release"},{text:()=>"작은 눈덩이를 하나 더 굴려서 위에 올려요",until:"stack"},{text:()=>"꾸미기에서 얼굴과 이름을 정해요",until:"finish"}],Hd=je("tutorial");class Sb{step=0;el=document.getElementById("tip");touch;constructor(t){this.touch=t;try{this.step=Number(localStorage.getItem(Hd)??0)||0}catch{}this.el.querySelector("button").addEventListener("click",()=>this.finish()),this.render()}on(t){if(this.step>=Bi.length)return;const e=Bi.findIndex(n=>n.until===t);e<this.step||(this.step=e+1,this.save(),this.render(),this.step===Bi.length-1&&setTimeout(()=>this.step===Bi.length-1&&this.finish(),9e3))}finish(){this.step=Bi.length,this.save(),this.render()}save(){try{localStorage.setItem(Hd,String(this.step))}catch{}}render(){const t=Bi[this.step];this.el.hidden=!t,t&&(this.el.querySelector("span").textContent=t.text(this.touch))}hide(t){this.step<Bi.length&&(this.el.hidden=t)}}const Eb=je("key"),Tb=je("name");function Ab(s){const t=document.querySelector('meta[name="identity-move-origin"]')?.content;if(!t||t===location.origin||window.top!==window||location.protocol!=="https:")return;function e(){try{const o=localStorage.getItem(Eb),a=localStorage.getItem(Tb);if(o&&/^(?:[0-7][0-9a-z]){18}$/.test(o)&&a?.trim()&&a.length<=8)return{key:o,name:a}}catch{}return null}if(!e())return;const n=document.createElement("button");n.type="button",n.className="small-btn identity-move",n.textContent="기존 닉네임 옮기기";const i=document.createElement("p");i.role="status",i.hidden=!0,s.after(n,i);function r(o){i.textContent=o,i.hidden=!1}n.onclick=()=>{const o=e();if(!o){r("이 주소에서 저장된 닉네임을 찾지 못했어요.");return}const a=new URL(t==="https://hv6kyh.github.io"?"/snowman/move-nickname.html":"/move-nickname",t);a.searchParams.set("from",location.origin);const l=window.open(a,"_blank","popup"),c=t==="https://hv6kyh.github.io"?vb():Promise.resolve(null);if(!l){r("새 창이 막혔어요. 새 창을 허용한 뒤 다시 눌러 주세요.");return}n.disabled=!0,r("새 창에서 닉네임을 옮기는 중이에요.");let h=!1;function d(m){window.removeEventListener("message",f),clearTimeout(u),n.disabled=!1,r(m)}function f(m){if(!(m.origin!==t||m.source!==l))if(!h&&m.data==="snowman-move:ready"){h=!0;let _;const g=new Promise(p=>{_=setTimeout(()=>p(null),250)});Promise.race([c,g]).then(p=>{clearTimeout(_),l.postMessage({type:"snowman-move:identity",...o,attempt:p},t)})}else h&&m.data==="snowman-move:saved"?d("닉네임을 옮겼어요. 새 창에서 계속할 수 있어요."):h&&m.data==="snowman-move:conflict"?d("새 주소에 다른 기록이 있어요. 두 기록 모두 그대로 뒀어요."):m.data==="snowman-move:failed"&&d("닉네임을 옮기지 못했어요. 기존 기록은 그대로예요.")}const u=setTimeout(()=>{d("닉네임을 옮겼는지 확인하지 못했어요. 새 창을 확인하거나 다시 눌러 주세요.")},2e4);window.addEventListener("message",f)}}K("maker-preview").hidden=!jf;K("maker-live").hidden=jf;{const s=document.createElement("link");s.rel="stylesheet",s.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(s)}const ke=(()=>{try{return new Ny({antialias:!0,powerPreference:"high-performance"})}catch(s){const t=document.querySelector("#entry .entry-panel");if(t){const e=document.createElement("p");e.textContent="이 브라우저에서는 3D 그래픽(WebGL 2)을 시작할 수 없어요. 그래픽 가속을 지원하는 Chrome 또는 Safari에서 열어 주세요.",e.setAttribute("role","alert"),t.appendChild(e);const n=t.querySelector("#enter");n&&(n.disabled=!0)}throw s}})(),fh=matchMedia("(pointer: coarse)").matches;ke.setPixelRatio(new URLSearchParams(location.search).has("rec")?window.devicePixelRatio:Math.min(window.devicePixelRatio,fh?1.5:2));ke.setSize(window.innerWidth,window.innerHeight);ke.shadowMap.enabled=!0;ke.shadowMap.type=Yd;ke.toneMapping=Kd;ke.toneMappingExposure=1;ke.outputColorSpace=be;K("app").appendChild(ke.domElement);const Pa=new n0,ln=new gn(55,window.innerWidth/window.innerHeight,.1,600);ln.position.set(0,9,26);const Tn=new ky(ln,ke.domElement);Tn.enableDamping=!0;Tn.dampingFactor=.08;Tn.enablePan=!1;Tn.minDistance=4;Tn.maxDistance=34;Tn.maxPolarAngle=1.72;Tn.target.set(0,1,0);Tn.enabled=!1;const ph=new OM(fh),Tr=new Tw(Pa,ph,fh),vn=new eM,Ar=new ub;Ar.show(!1);const Fn=new URLSearchParams(location.search);kw(!Fn.has("rec"));Fn.get("w")&&(K("enter").textContent="친구 소원 보러 가기");const Ko=K("enter"),Rb=Ko.textContent;document.querySelectorAll(".maker a").forEach(s=>s.addEventListener("click",()=>ge("maker_click",{to:s.textContent?.trim()})));let mn=null;$w();const Cb=["포근한","느린","작은","조용한","따뜻한","하얀","동그란","졸린","반짝이는","수줍은","말랑한","꼬마"],Pb=["눈송이","펭귄","솔방울","붕어빵","털장갑","귤","눈오리","호빵","목도리","고드름","군고구마","썰매"],Vd=s=>s[Math.floor(Math.random()*s.length)],La=K("nick");try{La.value=localStorage.getItem(je("name"))??""}catch{}const xp=()=>La.value=`${Vd(Cb)} ${Vd(Pb)}`;La.value||xp();K("dice").addEventListener("click",xp);Ab(K("enter"));let Ma=Ke[0];const Gd=K("hat-colors");for(const s of Ke.slice(0,6)){const t=document.createElement("button");t.className="swatch"+(s===Ma?" on":""),t.style.background=s,t.addEventListener("click",()=>{Ma=s,Gd.querySelectorAll(".swatch").forEach(e=>e.classList.toggle("on",e===t))}),Gd.appendChild(t)}let wi=Math.min(Qy,Math.max(1,Number(Fn.get("c"))||0))||0;gp().then(s=>{s&&(wi||(wi=yp(s)),Mp(s),K("channel-wrap").hidden=!1)});function yp(s){const t=s.filter(e=>e.n<e.cap*.8);return t.sort((e,n)=>n.n-e.n),(t[0]??s[0]).id}function Mp(s){const t=K("channels");t.innerHTML="";const e=Math.max(...s.map(r=>r.n)),n=Math.max(0,...s.filter(r=>r.n>0).map(r=>r.id)),i=Math.max(3,n+1,wi);for(const r of s.filter(o=>o.id<=i)){const o=document.createElement("button");o.className="ch"+(r.id===wi?" on":"")+(r.n>0&&r.n===e?" hot":""),o.innerHTML=r.n>0?`${r.id}<small>${r.n}명</small>`:`${r.id}`,o.disabled=r.n>=r.cap,o.addEventListener("click",()=>{wi=r.id,Mp(s)}),t.appendChild(o)}}K("enter").addEventListener("click",async()=>{const s=K("enter");if(s.disabled)return;s.disabled=!0,s.textContent="들어가는 중";const t=La.value.trim().slice(0,8)||"익명의 눈송이";try{localStorage.setItem(je("name"),t)}catch{}vn.start();const e=new Mb(t,Ma,wi||1),n=new Zf(t,Ma);n.group.name=t;const i=new lb(Pa,ln,Tn,Tr,ph,n,vn,e,Ar);i.followMode=si,e.onStatus=c=>{c==="offline"&&ue("지금은 혼자 노는 중이에요",3e3),c==="reconnecting"&&(i.closeKite(),ue("다시 연결하는 중",3e3))};let r=await e.start(wi||1);r==="full"&&(r=await Lb(e)),ge("enter",{channel:e.channel,offline:e.offline,from_link:Fn.has("s"),from_wish:Fn.has("w"),touch:Ar.enabled}),mn=i,i.editor=new CM(i);const o=new Sb(Ar.enabled),a=new Set;i.onEvent=c=>{o.on(c),c==="grow"?(a.has("grow")||ge("grow_first"),a.add("grow")):ge(c==="finish"?"snowman_finish":c)},i.onAction=c=>{c!=="make"&&c!=="release"&&c!=="stack"&&c!=="decorate"&&ge("action",{id:c})},i.onWeather=Wd,Wd(i.weather),i.onPhoto=c=>{Db(i,c)},i.wish.onPhoto=c=>{Ub(i,c)},!Fn.get("s")&&!Fn.get("w")&&i.returnCamera(1.4,!0),Tn.enabled=!0,K("entry").hidden=!0,K("hud").hidden=!1,wp(i),Ib(i);const l=je("wish-walk-hint");!Fn.has("w")&&!Fn.has("s")&&!localStorage.getItem(l)&&window.setTimeout(()=>{i.mode!=="walk"||i.wish.midnight.showing||i.wish.nearTree()||(localStorage.setItem(l,"1"),ue("마음이 가는 곳으로 자유롭게 걸어 보세요. 보신각 소원등에 새해 소원을 걸 수 있어요.",5200,"wish-walk-hint"),ge("wish_hint_view"))},1600)});async function Lb(s){const t=K("queue"),e=K("queue-time"),n=K("enter");t.hidden=!1,n.textContent="자리 기다리는 중";const i=Date.now();ge("queue_wait");let r=!1,o=()=>{};K("queue-solo").onclick=()=>{r=!0,o()};const a=window.setInterval(()=>{const h=Math.floor((Date.now()-i)/1e3);e.textContent=`기다린 시간 ${Math.floor(h/60)}:${String(h%60).padStart(2,"0")}`},1e3);let l=0,c="offline";for(;!r;){const h=Math.min(2e4,6e3+l*2e3)*(.7+Math.random()*.6);if(await new Promise(_=>{o=_,setTimeout(_,h)}),r)break;l++;const f=(await gp())?.filter(_=>_.n<_.cap),u=f?.length?yp(f):wi||1,m=await s.start(u);if(m!=="full"){c=m;break}}return r&&s.goSolo(),clearInterval(a),t.hidden=!0,ge("queue_exit",{result:r?"solo":c,secs:Math.round((Date.now()-i)/1e3),tries:l}),r?"offline":c}function Wd(s){const t=K("weather-chip");t.textContent=s.snowing?"보신각에 눈이 와요":"",t.hidden=!t.textContent}function wp(s){const t=K("molds");t.innerHTML="";for(const e of ah){const n=document.createElement("button");n.textContent=e.label,n.className=e.id===s.mold?"on":"",n.addEventListener("click",()=>{s.mold=e.id,vn.tick(),wp(s)}),t.appendChild(n)}}function Ib(s){const t=K("reacts");t.innerHTML="";const e=document.createElement("div");e.className="say-list",e.hidden=!0;for(const i of oa){const r=document.createElement("button");r.textContent=i,r.addEventListener("click",()=>{s.react(i),ge("react"),e.hidden=!0}),e.appendChild(r)}const n=document.createElement("button");n.className="say",n.setAttribute("aria-label","말하기"),n.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20l1.2-5.1A8.4 8.4 0 1 1 21 11.5z" /></svg>',n.addEventListener("click",()=>e.hidden=!e.hidden),t.append(e,n)}let Rr=null,oi=null,wa="snowman",qs="feed",Cr=null;function mh(s){K("photo-ratio").hidden=!s;for(const t of K("photo-ratio").querySelectorAll("button"))t.classList.toggle("on",t.dataset.ratio===qs)}for(const s of K("photo-ratio").querySelectorAll("button"))s.addEventListener("click",async()=>{const t=s.dataset.ratio;!Cr||t===qs||(qs=t,mh(!0),oi=await _p(Cr.shot,Cr.w,t),K("photo-img").src=URL.createObjectURL(oi),ge("wish_photo_ratio",{ratio:t}))});async function Db(s,t){s.closeCard(),s.photoPose(t,.8),await new Promise(n=>setTimeout(n,1e3)),document.body.classList.add("capturing"),s.setCapture(!0);const e=await new Promise(n=>Rr=n);s.setCapture(!1),document.body.classList.remove("capturing"),oi=await wb(e,t.data,s.shareUrl(t),s.net.offline?null:s.net.channel),wa="snowman",Cr=null,mh(!1),K("photo-img").src=URL.createObjectURL(oi),K("photo-modal").hidden=!1,vn.chime("pet"),ge("photo")}async function Ub(s,t){s.wish.closeCard(),s.wish.tree.highlight(t.id),s.wish.poseAt(t.id,.8),await new Promise(n=>setTimeout(n,1e3)),document.body.classList.add("capturing"),s.setCapture(!0);const e=await new Promise(n=>Rr=n);s.setCapture(!1),document.body.classList.remove("capturing"),s.wish.tree.highlight(null),wa="wish",Cr={shot:e,w:t},oi=await _p(e,t,qs),mh(!0),K("photo-img").src=URL.createObjectURL(oi),K("photo-modal").hidden=!1,vn.chime("pet"),ge("wish_photo",{mine:s.wish.isMine(t.id),ratio:qs})}K("photo-close").addEventListener("click",()=>K("photo-modal").hidden=!0);K("photo-save").addEventListener("click",async()=>{if(!oi)return;ge("photo_save",{kind:wa,...wa==="wish"?{ratio:qs}:{}});const s=new File([oi],"snowman.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[s]})){await navigator.share({files:[s],title:"눈사람 동네"});return}}catch{}const t=document.createElement("a");t.href=URL.createObjectURL(oi),t.download="snowman.jpg",t.click()});K("bgm").addEventListener("click",()=>{vn.setBgm(!vn.bgmOn),K("bgm").classList.toggle("off",!vn.bgmOn)});let si=!0;try{si=localStorage.getItem(je("follow"))!=="0"}catch{}K("follow").classList.toggle("off",!si);K("follow").addEventListener("click",()=>{si=!si,mn&&(mn.followMode=si),K("follow").classList.toggle("off",!si),ue(si?"시점이 걷는 방향을 따라와요":"시점을 고정했어요");try{localStorage.setItem(je("follow"),si?"1":"0")}catch{}});K("sfx").addEventListener("click",()=>{vn.setSfx(!vn.sfxOn),K("sfx").classList.toggle("off",!vn.sfxOn)});let vi=null,ba=null;ke.domElement.addEventListener("pointerdown",s=>{ba=null,vi={id:s.pointerId,x:s.clientX,y:s.clientY,t:performance.now()}});ke.domElement.addEventListener("pointercancel",s=>{vi?.id===s.pointerId&&(vi=null)});ke.domElement.addEventListener("pointerup",s=>{if(vi?.id!==s.pointerId)return;Math.hypot(s.clientX-vi.x,s.clientY-vi.y)<8&&performance.now()-vi.t<450&&(ba=new ot(s.clientX/window.innerWidth*2-1,-(s.clientY/window.innerHeight)*2+1)),vi=null});ke.domElement.addEventListener("click",()=>{const s=ba;ba=null,s&&mn?.click(s)});window.addEventListener("resize",()=>{ln.aspect=window.innerWidth/window.innerHeight,ln.updateProjectionMatrix(),ke.setSize(window.innerWidth,window.innerHeight)});const Nb=new j0;let Tl=0,Al=0,Rl=-1;function Xd(s){if(Al-=s,Al<=0){Al=10;const e=np();Tr.setClock(e);const n=Math.floor(e),i=n===0&&Math.abs(le.left())<36e5;mn&&Rl>=0&&n!==Rl&&!i&&!mn.wish.midnight.showing&&vn.toll(Math.min(3,n%12||12)),Rl=n,document.body.classList.toggle("night",Tr.night>.6)}if(mn)mn.update(s),Ar.show(mn.mode!=="decorating");else{if($o&&!Ko.disabled){const e=le.roomClock&&le.replayOpen()?"새해 장면 다시 보기":Rb;Ko.textContent!==e&&(Ko.textContent=e)}Tl+=s*.05,ln.position.set(Math.sin(Tl)*37,8,Math.cos(Tl)*37),ln.lookAt(0,4.5,0),ph.update(s)}Tr.update(s,ln.position),Kw(s,vn,!!mn,!!mn?.wish.midnight.showing),Tn.enabled&&Tn.update();const t=mn?.holeTarget()??null;if(ln.updateMatrixWorld(),Nu(ke,ln,t?.p??null,t?.near),Oy(t?Math.min(5,ln.position.distanceTo(t.p)*.5):0),Nu(ke,ln,t?.ball?.p??null,(t?.ball?.r??0)+.05,(t?.ball?.r??0)*1.05,!0),ke.render(Pa,ln),Rr){const e=Rr;Rr=null,e(ke.domElement.toDataURL("image/jpeg",.92))}}if(Fn.has("rec")){let s=0,t=1;const e=new Map,n=window;n.setTimeout=(i,r=0)=>{const o=t++;return e.set(o,{at:s+r,fn:i}),o},n.clearTimeout=i=>{e.delete(i)},n.__rec={step(i=1,r=1/30){for(let o=0;o<i;o++){s+=r*1e3;for(const[a,l]of[...e].sort((c,h)=>c[1].at-h[1].at))l.at>s||(e.delete(a),l.fn());Xd(r)}}}}else ke.setAnimationLoop(()=>Xd(Math.min(Nb.getDelta(),1/20)));window.__park={get game(){return mn},scene:Pa,camera:ln,world:Tr,renderer:ke,ev:le};

(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Lc="180",Ts={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lp=0,ph=1,cp=2,Rd=1,Cd=2,ti=3,bi=0,rn=1,bn=2,yi=0,As=1,Ds=2,mh=3,gh=4,hp=5,zi=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,_p=202,vp=203,yl=204,Ml=205,xp=206,yp=207,Mp=208,wp=209,bp=210,Sp=211,Ep=212,Tp=213,Ap=214,wl=0,bl=1,Sl=2,Us=3,El=4,Tl=5,Al=6,Rl=7,Pd=0,Rp=1,Cp=2,Mi=0,Pp=1,Lp=2,Ip=3,Ld=4,Dp=5,Up=6,Np=7,Id=300,Ns=301,Os=302,Cl=303,Pl=304,pa=306,Go=1e3,Vi=1001,Ll=1002,_n=1003,Op=1004,Gr=1005,kn=1006,Ea=1007,Gi=1008,Vn=1009,Dd=1010,Ud=1011,Tr=1012,Ic=1013,qi=1014,Bn=1015,kr=1016,Dc=1017,Uc=1018,Ar=1020,Nd=35902,Od=35899,Fd=1021,kd=1022,In=1023,Rr=1026,Cr=1027,Nc=1028,Oc=1029,Bd=1030,Fc=1031,kc=1033,Po=33776,Lo=33777,Io=33778,Do=33779,Il=35840,Dl=35841,Ul=35842,Nl=35843,Ol=36196,Fl=37492,kl=37496,Bl=37808,zl=37809,Hl=37810,Vl=37811,Gl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,$l=37817,jl=37818,Kl=37819,Zl=37820,Jl=37821,Ql=36492,tc=36494,ec=36495,nc=36283,ic=36284,sc=36285,rc=36286,Fp=3200,kp=3201,zd=0,Bp=1,_i="",Se="srgb",Fs="srgb-linear",Wo="linear",ve="srgb",es=7680,_h=519,zp=512,Hp=513,Vp=514,Hd=515,Gp=516,Wp=517,Xp=518,qp=519,oc=35044,Xo=35048,vh="300 es",zn=2e3,qo=2001;class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xh=1234567;const fr=Math.PI/180,Pr=180/Math.PI;function Hn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Bc(i,t){return(i%t+t)%t}function Yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $p(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function jp(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function Kp(i,t=1){return t-Math.abs(Bc(i,t*2)-t)}function Zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tm(i,t){return i+Math.random()*(t-i)}function em(i){return i*(.5-Math.random())}function nm(i){i!==void 0&&(xh=i);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function im(i){return i*fr}function sm(i){return i*Pr}function rm(i){return(i&i-1)===0&&i!==0}function om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function am(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lm(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:fr,RAD2DEG:Pr,generateUUID:Hn,clamp:Kt,euclideanModulo:Bc,mapLinear:Yp,inverseLerp:$p,lerp:pr,damp:jp,pingpong:Kp,smoothstep:Zp,smootherstep:Jp,randInt:Qp,randFloat:tm,randFloatSpread:em,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:am,setQuaternionFromProperEuler:lm,normalize:fe,denormalize:Ln};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),C=Math.atan2(R,p*w);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const v=a*w;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new T,yh=new gn;class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],w=s[1],x=s[4],v=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*_+a*w+l*R,r[3]=o*m+a*x+l*C,r[6]=o*p+a*v+l*P,r[1]=c*_+h*w+u*R,r[4]=c*m+h*x+u*C,r[7]=c*p+h*v+u*P,r[2]=f*_+d*w+g*R,r[5]=f*m+d*x+g*C,r[8]=f*p+d*v+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new jt;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){const i=Yo("canvas");return i.style.display="block",i}const Mh={};function Lr(i){i in Mh||(Mh[i]=!0,console.warn(i))}function hm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const wh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){const i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Wo,toXYZ:wh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:wh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}const ae=um();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ns;class dm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Yo("canvas")),ns.width=t.width,ns.height=t.height;const s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fm=0;class zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pm=0;const Ca=new T;class tn extends Zi{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Vi,s=Vi,r=kn,o=Gi,a=In,l=Vn,c=tn.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Hn(),this.name="",this.source=new zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Id;tn.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,R=(p+1)/2,C=(h+f)/4,P=(u+_)/4,I=(g+m)/4;return x>v&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=P/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=I/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mm extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new tn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new zc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends mm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gd extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gm extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Xr.subVectors(this.max,Ys),is.subVectors(t.a,Ys),ss.subVectors(t.b,Ys),rs.subVectors(t.c,Ys),ci.subVectors(ss,is),hi.subVectors(rs,ss),Ai.subVectors(is,rs);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ai.z,Ai.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ai.z,0,-Ai.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ai.y,Ai.x,0];return!Pa(e,is,ss,rs,Xr)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,is,ss,rs,Xr))?!1:(qr.crossVectors(ci,hi),e=[qr.x,qr.y,qr.z],Pa(e,is,ss,rs,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new T,new T,new T,new T,new T,new T,new T,new T],An=new T,Wr=new Ji,is=new T,ss=new T,rs=new T,ci=new T,hi=new T,Ai=new T,Ys=new T,Xr=new T,qr=new T,Ri=new T;function Pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);const a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const _m=new Ji,$s=new T,La=new T;class Ws{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(La)),this.expandByPoint($s.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Yn=new T,Ia=new T,Yr=new T,ui=new T,Da=new T,$r=new T,Ua=new T;class ma{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ia.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Ia);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Yr),a=ui.dot(this.direction),l=-ui.dot(Yr),c=ui.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ia).addScaledVector(Yr,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Da.subVectors(e,t),$r.subVectors(n,t),Ua.crossVectors(Da,$r);let o=this.direction.dot(Ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);const l=a*this.direction.dot($r.crossVectors(ui,$r));if(l<0)return null;const c=a*this.direction.dot(Da.cross(ui));if(c<0||l+c>o)return null;const h=-a*ui.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,xm)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),di.crossVectors(n,un),di.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),di.crossVectors(n,un)),di.normalize(),jr.crossVectors(un,di),s[0]=di.x,s[4]=jr.x,s[8]=un.x,s[1]=di.y,s[5]=jr.y,s[9]=un.y,s[2]=di.z,s[6]=jr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],x=n[7],v=n[11],R=n[15],C=s[0],P=s[4],I=s[8],b=s[12],M=s[1],L=s[5],D=s[9],H=s[13],W=s[2],z=s[6],$=s[10],Q=s[14],X=s[3],at=s[7],pt=s[11],_t=s[15];return r[0]=o*C+a*M+l*W+c*X,r[4]=o*P+a*L+l*z+c*at,r[8]=o*I+a*D+l*$+c*pt,r[12]=o*b+a*H+l*Q+c*_t,r[1]=h*C+u*M+f*W+d*X,r[5]=h*P+u*L+f*z+d*at,r[9]=h*I+u*D+f*$+d*pt,r[13]=h*b+u*H+f*Q+d*_t,r[2]=g*C+_*M+m*W+p*X,r[6]=g*P+_*L+m*z+p*at,r[10]=g*I+_*D+m*$+p*pt,r[14]=g*b+_*H+m*Q+p*_t,r[3]=w*C+x*M+v*W+R*X,r[7]=w*P+x*L+v*z+R*at,r[11]=w*I+x*D+v*$+R*pt,r[15]=w*b+x*H+v*Q+R*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,C=e*w+n*x+s*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=w*P,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*P,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*P,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*P,t[4]=x*P,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=v*P,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*P,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*P,t[12]=R*P,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*P,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,w=l*c,x=l*h,v=l*u,R=n.x,C=n.y,P=n.z;return s[0]=(1-(_+p))*R,s[1]=(d+v)*R,s[2]=(g-x)*R,s[3]=0,s[4]=(d-v)*C,s[5]=(1-(f+p))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+x)*P,s[9]=(m-w)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);const c=1/r,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===qo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===zn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===qo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new T,Rn=new me,vm=new T(0,0,0),xm=new T(1,1,1),di=new T,jr=new T,un=new T,Sh=new me,Eh=new gn;class Gn{constructor(t=0,e=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ym=0;const Th=new T,as=new gn,$n=new me,Kr=new T,js=new T,Mm=new T,wm=new gn,Ah=new T(1,0,0),Rh=new T(0,1,0),Ch=new T(0,0,1),Ph={type:"added"},bm={type:"removed"},ls={type:"childadded",child:null},Na={type:"childremoved",child:null};class De extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new T,e=new Gn,n=new gn,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(js,Kr,this.up):$n.lookAt(Kr,js,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),as.setFromRotationMatrix($n),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bm),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new T(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new T,jn=new T,Oa=new T,Kn=new T,cs=new T,hs=new T,Lh=new T,Fa=new T,ka=new T,Ba=new T,za=new ue,Ha=new ue,Va=new ue;class Sn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),jn.subVectors(n,e),Oa.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(jn),l=Cn.dot(Oa),c=jn.dot(jn),h=jn.dot(Oa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return za.setScalar(0),Ha.setScalar(0),Va.setScalar(0),za.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Va.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),jn.subVectors(t,e),Cn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Cn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;cs.subVectors(s,n),hs.subVectors(r,n),Fa.subVectors(t,n);const l=cs.dot(Fa),c=hs.dot(Fa);if(l<=0&&c<=0)return e.copy(n);ka.subVectors(t,s);const h=cs.dot(ka),u=hs.dot(ka);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(cs,o);Ba.subVectors(t,r);const d=cs.dot(Ba),g=hs.dot(Ba);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(hs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Lh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Lh,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Bc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ga(o,r,t+1/3),this.g=Ga(o,r,t),this.b=Ga(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ae.workingToColorSpace(Je.copy(this),t),Math.round(Kt(Je.r*255,0,255))*65536+Math.round(Kt(Je.g*255,0,255))*256+Math.round(Kt(Je.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Se){ae.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Zr);const n=pr(fi.h,Zr.h,e),s=pr(fi.s,Zr.s,e),r=pr(fi.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new zt;zt.NAMES=Wd;let Sm=0;class Qi extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=As,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ml,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ai extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new T,Jr=new st;let Em=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}}class Xd extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qd extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tm=0;const Mn=new me,Wa=new De,us=new T,dn=new Ji,Ks=new Ji,Ye=new T;class Pe extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?qd:Xd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(dn.min,Ks.min),dn.expandByPoint(Ye),Ye.addVectors(dn.max,Ks.max),dn.expandByPoint(Ye)):(dn.expandByPoint(Ks.min),dn.expandByPoint(Ks.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(t,c),Ye.add(us)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new T,l[I]=new T;const c=new T,h=new T,u=new T,f=new st,d=new st,g=new st,_=new T,m=new T;function p(I,b,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(_),a[b].add(_),a[M].add(_),l[I].add(m),l[b].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,b=w.length;I<b;++I){const M=w[I],L=M.start,D=M.count;for(let H=L,W=L+D;H<W;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new T,v=new T,R=new T,C=new T;function P(I){R.fromBufferAttribute(s,I),C.copy(R);const b=a[I];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(C,b);const L=v.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,b=w.length;I<b;++I){const M=w[I],L=M.start,D=M.count;for(let H=L,W=L+D;H<W;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new me,Ci=new ma,Qr=new Ws,Dh=new T,to=new T,eo=new T,no=new T,Xa=new T,io=new T,Uh=new T,so=new T;class ee extends De{constructor(t=new Pe,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Xa.fromBufferAttribute(u,t),o?io.addScaledVector(Xa,h):io.addScaledVector(Xa.sub(e),h))}e.add(io)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Qr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Qr,Dh)===null||Ci.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,R=x;v<R;v+=3){const C=a.getX(v),P=a.getX(v+1),I=a.getX(v+2);s=ro(this,p,t,n,c,h,u,C,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=ro(this,o,t,n,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,R=x;v<R;v+=3){const C=v,P=v+1,I=v+2;s=ro(this,p,t,n,c,h,u,C,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=m,x=m+1,v=m+2;s=ro(this,o,t,n,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Am(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;so.copy(a),so.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:i}}function ro(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,to),i.getVertexPosition(l,eo),i.getVertexPosition(c,no);const h=Am(i,t,e,n,to,eo,no,Uh);if(h){const u=new T;Sn.getBarycoord(Uh,to,eo,no,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,a,l,c,u,new st)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,l,c,u,new st)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new T,materialIndex:0};Sn.getNormal(to,eo,no,f.normal),h.face=f,h.barycoord=u}return h}class Lt extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(_,m,p,w,x,v,R,C,P,I,b){const M=v/P,L=R/I,D=v/2,H=R/2,W=C/2,z=P+1,$=I+1;let Q=0,X=0;const at=new T;for(let pt=0;pt<$;pt++){const _t=pt*L-H;for(let Bt=0;Bt<z;Bt++){const Jt=Bt*M-D;at[_]=Jt*w,at[m]=_t*x,at[p]=W,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=C>0?1:-1,h.push(at.x,at.y,at.z),u.push(Bt/P),u.push(1-pt/I),Q+=1}}for(let pt=0;pt<I;pt++)for(let _t=0;_t<P;_t++){const Bt=f+_t+z*pt,Jt=f+_t+z*(pt+1),se=f+(_t+1)+z*(pt+1),te=f+(_t+1)+z*pt;l.push(Bt,Jt,te),l.push(Jt,se,te),X+=6}a.addGroup(d,X,b),d+=X,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function Rm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Cm={clone:ks,merge:sn};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $d extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new T,Nh=new st,Oh=new st;class mn extends $d{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Oh),e.subVectors(Oh,Nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,fs=1;class Im extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(ds,fs,t,e);s.layers=this.layers,this.add(s);const r=new mn(ds,fs,t,e);r.layers=this.layers,this.add(r);const o=new mn(ds,fs,t,e);o.layers=this.layers,this.add(o);const a=new mn(ds,fs,t,e);a.layers=this.layers,this.add(a);const l=new mn(ds,fs,t,e);l.layers=this.layers,this.add(l);const c=new mn(ds,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jd extends tn{constructor(t=[],e=Ns,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dm extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:yi});r.uniforms.tEquirect.value=e;const o=new ee(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=kn),new Im(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Gt extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $o{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new $o(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nm extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Om{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new T;class jo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bs extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const Zs=new T,ms=new T,gs=new T,_s=new st,Js=new st,Kd=new me,oo=new T,Qs=new T,ao=new T,Fh=new st,Ya=new st,kh=new st;class Ir extends De{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Om(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new jo(n,3,0,!1)),ps.setAttribute("uv",new jo(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new st(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;lo(oo.set(-.5,-.5,0),gs,o,ms,s,r),lo(Qs.set(.5,-.5,0),gs,o,ms,s,r),lo(ao.set(.5,.5,0),gs,o,ms,s,r),Fh.set(0,0),Ya.set(1,0),kh.set(1,1);let a=t.ray.intersectTriangle(oo,Qs,ao,!1,Zs);if(a===null&&(lo(Qs.set(-.5,.5,0),gs,o,ms,s,r),Ya.set(0,1),a=t.ray.intersectTriangle(oo,ao,Qs,!1,Zs),a===null))return;const l=t.ray.origin.distanceTo(Zs);l<t.near||l>t.far||e.push({distance:l,point:Zs.clone(),uv:Sn.getInterpolation(Zs,oo,Qs,ao,Fh,Ya,kh,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lo(i,t,e,n,s,r){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Js.x=r*_s.x-s*_s.y,Js.y=s*_s.x+r*_s.y):Js.copy(_s),i.copy(t),i.x+=Js.x,i.y+=Js.y,i.applyMatrix4(Kd)}class Fm extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_n,h=_n,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bh extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new me,zh=new me,co=[],Hh=new Ji,km=new me,tr=new ee,er=new Ws;class mr extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Hh.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Hh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),er.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),zh.multiplyMatrices(n,vs),tr.matrixWorld=zh,tr.raycast(t,co);for(let o=0,a=co.length;o<a;o++){const l=co[o];l.instanceId=r,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fm(new Float32Array(s*this.count),s,this.count,Nc,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $a=new T,Bm=new T,zm=new jt;class gi{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$a.subVectors(n,e).cross(Bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zm.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Ws,Hm=new st(.5,.5),ho=new T;class Vc{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],w=r[12],x=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,p-g,R-w).normalize(),s[1].setComponents(c+o,d+h,p+g,R+w).normalize(),s[2].setComponents(c+a,d+u,p+_,R+x).normalize(),s[3].setComponents(c-a,d-u,p-_,R-x).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,R-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,R-v).normalize(),e===zn)s[5].setComponents(c+l,d+f,p+m,R+v).normalize();else if(e===qo)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);const e=Hm.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gr extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vh=new me,ac=new ma,uo=new Ws,fo=new T;class Uo extends De{constructor(t=new Pe,e=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;Vh.copy(s).invert(),ac.copy(t.ray).applyMatrix4(Vh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);fo.fromBufferAttribute(u,m),Gh(fo,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)fo.fromBufferAttribute(u,g),Gh(fo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gh(i,t,e,n,s,r,o){const a=ac.distanceSqToPoint(i);if(a<e){const l=new T;ac.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ke extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zd extends tn{constructor(t,e,n=qi,s,r,o,a=_n,l=_n,c,h=Rr,u=1){if(h!==Rr&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Jd extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _r extends Pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,_=s+1,m=new T,p=new T;for(let w=0;w<=g;w++){let x=0,v=0,R=0,C=0;if(w<=n){const b=w/n,M=b*Math.PI/2;v=-h-t*Math.cos(M),R=t*Math.sin(M),C=-t*Math.cos(M),x=b*u}else if(w<=n+r){const b=(w-n)/r;v=-h+b*e,R=t,C=0,x=u+b*f}else{const b=(w-n-r)/n,M=b*Math.PI/2;v=h+t*Math.sin(M),R=t*Math.cos(M),C=t*Math.sin(M),x=u+f+b*u}const P=Math.max(0,Math.min(1,x/d));let I=0;w===0?I=.5/s:w===g&&(I=-.5/s);for(let b=0;b<=s;b++){const M=b/s,L=M*Math.PI*2,D=Math.sin(L),H=Math.cos(L);p.x=-R*H,p.y=v,p.z=R*D,a.push(p.x,p.y,p.z),m.set(-R*H,C,R*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+I,P)}if(w>0){const b=(w-1)*_;for(let M=0;M<s;M++){const L=b+M,D=b+M+1,H=w*_+M,W=w*_+M+1;o.push(L,D,H),o.push(D,W,H)}}}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ga extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new T,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class kt extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function w(){const v=new T,R=new T;let C=0;const P=(e-t)/n;for(let I=0;I<=r;I++){const b=[],M=I/r,L=M*(e-t)+t;for(let D=0;D<=s;D++){const H=D/s,W=H*l+a,z=Math.sin(W),$=Math.cos(W);R.x=L*z,R.y=-M*n+m,R.z=L*$,u.push(R.x,R.y,R.z),v.set(z,P,$).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-M),b.push(g++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const M=_[b][I],L=_[b+1][I],D=_[b+1][I+1],H=_[b][I+1];(t>0||b!==0)&&(h.push(M,L,H),C+=3),(e>0||b!==r-1)&&(h.push(L,D,H),C+=3)}c.addGroup(p,C,0),p+=C}function x(v){const R=g,C=new st,P=new T;let I=0;const b=v===!0?t:e,M=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const L=g;for(let D=0;D<=s;D++){const W=D/s*l+a,z=Math.cos(W),$=Math.sin(W);P.x=b*$,P.y=m*M,P.z=b*z,u.push(P.x,P.y,P.z),f.push(0,M,0),C.x=z*.5+.5,C.y=$*.5*M+.5,d.push(C.x,C.y),g++}for(let D=0;D<s;D++){const H=R+D,W=L+D;v===!0?h.push(W,W+1,H):h.push(W+1,W,H),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Be extends kt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Br extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new T,v=new T,R=new T;for(let C=0;C<e.length;C+=3)d(e[C+0],x),d(e[C+1],v),d(e[C+2],R),l(x,v,R,w)}function l(w,x,v,R){const C=R+1,P=[];for(let I=0;I<=C;I++){P[I]=[];const b=w.clone().lerp(v,I/C),M=x.clone().lerp(v,I/C),L=C-I;for(let D=0;D<=L;D++)D===0&&I===C?P[I][D]=b:P[I][D]=b.clone().lerp(M,D/L)}for(let I=0;I<C;I++)for(let b=0;b<2*(C-I)-1;b++){const M=Math.floor(b/2);b%2===0?(f(P[I][M+1]),f(P[I+1][M]),f(P[I][M])):(f(P[I][M+1]),f(P[I+1][M+1]),f(P[I+1][M]))}}function c(w){const x=new T;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(w),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const w=new T;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];const v=m(w)/2/Math.PI+.5,R=p(w)/Math.PI+.5;o.push(v,1-R)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){const x=o[w+0],v=o[w+2],R=o[w+4],C=Math.max(x,v,R),P=Math.min(x,v,R);C>.9&&P<.1&&(x<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),R<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,x){const v=w*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const w=new T,x=new T,v=new T,R=new T,C=new st,P=new st,I=new st;for(let b=0,M=0;b<r.length;b+=9,M+=6){w.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),C.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),R.copy(w).add(x).add(v).divideScalar(3);const L=m(R);_(C,M+0,w,L),_(P,M+2,x,L),_(I,M+4,v,L)}}function _(w,x,v,R){R<0&&w.x===1&&(o[x]=w.x-1),v.x===0&&v.z===0&&(o[x]=R/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.vertices,t.indices,t.radius,t.details)}}class Gc extends Br{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gc(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new st:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new T,s=[],r=[],o=[],a=new T,l=new me;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wc extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vm extends Wc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const po=new T,ja=new Xc,Ka=new Xc,Za=new Xc;class Gm extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(po.subVectors(s[0],s[1]).add(s[0]),c=po);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Ka.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Za.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ka.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(l),Ka.calc(l),Za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Wm(i,t){const e=1-i;return e*e*t}function Xm(i,t){return 2*(1-i)*i*t}function qm(i,t){return i*i*t}function vr(i,t,e,n){return Wm(i,t)+Xm(i,e)+qm(i,n)}function Ym(i,t){const e=1-i;return e*e*e*t}function $m(i,t){const e=1-i;return 3*e*e*i*t}function jm(i,t){return 3*(1-i)*i*i*t}function Km(i,t){return i*i*i*t}function xr(i,t,e,n,s){return Ym(i,t)+$m(i,e)+jm(i,n)+Km(i,s)}class Qd extends Wn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zm extends Wn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y),xr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tf extends Wn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jm extends Wn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends Wn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qm extends Wn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y),vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Wh(a,l.x,c.x,h.x,u.x),Wh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new st().fromArray(s))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:Vm,CatmullRomCurve3:Gm,CubicBezierCurve:Qd,CubicBezierCurve3:Zm,EllipseCurve:Wc,LineCurve:tf,LineCurve3:Jm,QuadraticBezierCurve:ef,QuadraticBezierCurve3:Qm,SplineCurve:nf});class t0 extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new lc[s.type]().fromJSON(s))}return this}}class Xh extends t0{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tf(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ef(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Qd(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Wc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sf extends Xh{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xh().fromJSON(s))}return this}}function e0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=rf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=o0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Dr(r,o,e,a,l,c,0),o}function rf(i,t,e,n,s){let r;if(s===_0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qh(o/n|0,i[o],i[o+1],r);return r&&zs(r,r.next)&&(Nr(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&u0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?i0(i,n,s,r):n0(i)){t.push(l.i,i.i,c.i),Nr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=s0($i(i),t),Dr(i,t,e,n,s,r,2)):o===2&&r0(i,t,e,n,s,r):Dr($i(i),t,e,n,s,r,1);break}}}function n0(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&hr(s,a,r,l,o,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function i0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),p=cc(d,g,t,e,n),w=cc(_,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=w;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&hr(a,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hr(a,h,l,u,c,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&hr(a,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hr(a,h,l,u,c,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function s0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!zs(n,s)&&af(n,e,e.next,s)&&Ur(n,s)&&Ur(s,n)&&(t.push(n.i,e.i,s.i),Nr(e),Nr(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function r0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p0(o,a)){let l=lf(o,a);o=$i(o,o.next),l=$i(l,l.next),Dr(o,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function o0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=rf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(f0(c))}s.sort(a0);for(let r=0;r<s.length;r++)e=l0(s[r],e);return e}function a0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function l0(i,t){const e=c0(i,t);if(!e)return t;const n=lf(e,i);return $i(n,n.next),$i(e,e.next)}function c0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(zs(i,e))return e;do{if(zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&of(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Ur(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&h0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function h0(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function u0(i,t,e,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function f0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function of(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&of(i,t,e,n,s,r,o,a)}function p0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!m0(i,t)&&(Ur(i,t)&&Ur(t,i)&&g0(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||zs(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zs(i,t){return i.x===t.x&&i.y===t.y}function af(i,t,e,n){const s=go(Ce(i,t,e)),r=go(Ce(i,t,n)),o=go(Ce(e,n,i)),a=go(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&mo(i,e,t)||r===0&&mo(i,n,t)||o===0&&mo(e,i,n)||a===0&&mo(e,t,n))}function mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function go(i){return i>0?1:i<0?-1:0}function m0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function g0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lf(i,t){const e=hc(i.i,i.x,i.y),n=hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qh(i,t,e,n){const s=hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class v0{static triangulate(t,e,n=2){return e0(t,e,n)}}class Ss{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ss.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Yh(t),$h(n,t);let o=t.length;e.forEach(Yh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$h(n,e[l]);const a=v0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qc extends Pe{constructor(t=new sf([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:x0;let x,v=!1,R,C,P,I;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,R=p.computeFrenetFrames(h,!1),C=new T,P=new T,I=new T),f||(m=0,d=0,g=0,_=0);const b=a.extractPoints(c);let M=b.shape;const L=b.holes;if(!Ss.isClockWise(M)){M=M.reverse();for(let B=0,V=L.length;B<V;B++){const N=L[B];Ss.isClockWise(N)&&(L[B]=N.reverse())}}function H(B){const N=10000000000000001e-36;let G=B[0];for(let nt=1;nt<=B.length;nt++){const tt=nt%B.length,dt=B[tt],Wt=dt.x-G.x,qt=dt.y-G.y,A=Wt*Wt+qt*qt,y=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(G.x),Math.abs(G.y)),k=N*y*y;if(A<=k){B.splice(tt,1),nt--;continue}G=dt}}H(M),L.forEach(H);const W=L.length,z=M;for(let B=0;B<W;B++){const V=L[B];M=M.concat(V)}function $(B,V,N){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(V,N)}const Q=M.length;function X(B,V,N){let G,nt,tt;const dt=B.x-V.x,Wt=B.y-V.y,qt=N.x-B.x,A=N.y-B.y,y=dt*dt+Wt*Wt,k=dt*A-Wt*qt;if(Math.abs(k)>Number.EPSILON){const Z=Math.sqrt(y),ot=Math.sqrt(qt*qt+A*A),J=V.x-Wt/Z,Dt=V.y+dt/Z,ft=N.x-A/ot,Rt=N.y+qt/ot,Ct=((ft-J)*A-(Rt-Dt)*qt)/(dt*A-Wt*qt);G=J+dt*Ct-B.x,nt=Dt+Wt*Ct-B.y;const lt=G*G+nt*nt;if(lt<=2)return new st(G,nt);tt=Math.sqrt(lt/2)}else{let Z=!1;dt>Number.EPSILON?qt>Number.EPSILON&&(Z=!0):dt<-Number.EPSILON?qt<-Number.EPSILON&&(Z=!0):Math.sign(Wt)===Math.sign(A)&&(Z=!0),Z?(G=-Wt,nt=dt,tt=Math.sqrt(y)):(G=dt,nt=Wt,tt=Math.sqrt(y/2))}return new st(G/tt,nt/tt)}const at=[];for(let B=0,V=z.length,N=V-1,G=B+1;B<V;B++,N++,G++)N===V&&(N=0),G===V&&(G=0),at[B]=X(z[B],z[N],z[G]);const pt=[];let _t,Bt=at.concat();for(let B=0,V=W;B<V;B++){const N=L[B];_t=[];for(let G=0,nt=N.length,tt=nt-1,dt=G+1;G<nt;G++,tt++,dt++)tt===nt&&(tt=0),dt===nt&&(dt=0),_t[G]=X(N[G],N[tt],N[dt]);pt.push(_t),Bt=Bt.concat(_t)}let Jt;if(m===0)Jt=Ss.triangulateShape(z,L);else{const B=[],V=[];for(let N=0;N<m;N++){const G=N/m,nt=d*Math.cos(G*Math.PI/2),tt=g*Math.sin(G*Math.PI/2)+_;for(let dt=0,Wt=z.length;dt<Wt;dt++){const qt=$(z[dt],at[dt],tt);It(qt.x,qt.y,-nt),G===0&&B.push(qt)}for(let dt=0,Wt=W;dt<Wt;dt++){const qt=L[dt];_t=pt[dt];const A=[];for(let y=0,k=qt.length;y<k;y++){const Z=$(qt[y],_t[y],tt);It(Z.x,Z.y,-nt),G===0&&A.push(Z)}G===0&&V.push(A)}}Jt=Ss.triangulateShape(B,V)}const se=Jt.length,te=g+_;for(let B=0;B<Q;B++){const V=f?$(M[B],Bt[B],te):M[B];v?(P.copy(R.normals[0]).multiplyScalar(V.x),C.copy(R.binormals[0]).multiplyScalar(V.y),I.copy(x[0]).add(P).add(C),It(I.x,I.y,I.z)):It(V.x,V.y,0)}for(let B=1;B<=h;B++)for(let V=0;V<Q;V++){const N=f?$(M[V],Bt[V],te):M[V];v?(P.copy(R.normals[B]).multiplyScalar(N.x),C.copy(R.binormals[B]).multiplyScalar(N.y),I.copy(x[B]).add(P).add(C),It(I.x,I.y,I.z)):It(N.x,N.y,u/h*B)}for(let B=m-1;B>=0;B--){const V=B/m,N=d*Math.cos(V*Math.PI/2),G=g*Math.sin(V*Math.PI/2)+_;for(let nt=0,tt=z.length;nt<tt;nt++){const dt=$(z[nt],at[nt],G);It(dt.x,dt.y,u+N)}for(let nt=0,tt=L.length;nt<tt;nt++){const dt=L[nt];_t=pt[nt];for(let Wt=0,qt=dt.length;Wt<qt;Wt++){const A=$(dt[Wt],_t[Wt],G);v?It(A.x,A.y+x[h-1].y,x[h-1].x+N):It(A.x,A.y,u+N)}}}et(),rt();function et(){const B=s.length/3;if(f){let V=0,N=Q*V;for(let G=0;G<se;G++){const nt=Jt[G];St(nt[2]+N,nt[1]+N,nt[0]+N)}V=h+m*2,N=Q*V;for(let G=0;G<se;G++){const nt=Jt[G];St(nt[0]+N,nt[1]+N,nt[2]+N)}}else{for(let V=0;V<se;V++){const N=Jt[V];St(N[2],N[1],N[0])}for(let V=0;V<se;V++){const N=Jt[V];St(N[0]+Q*h,N[1]+Q*h,N[2]+Q*h)}}n.addGroup(B,s.length/3-B,0)}function rt(){const B=s.length/3;let V=0;bt(z,V),V+=z.length;for(let N=0,G=L.length;N<G;N++){const nt=L[N];bt(nt,V),V+=nt.length}n.addGroup(B,s.length/3-B,1)}function bt(B,V){let N=B.length;for(;--N>=0;){const G=N;let nt=N-1;nt<0&&(nt=B.length-1);for(let tt=0,dt=h+m*2;tt<dt;tt++){const Wt=Q*tt,qt=Q*(tt+1),A=V+G+Wt,y=V+nt+Wt,k=V+nt+qt,Z=V+G+qt;Qt(A,y,k,Z)}}}function It(B,V,N){l.push(B),l.push(V),l.push(N)}function St(B,V,N){de(B),de(V),de(N);const G=s.length/3,nt=w.generateTopUV(n,s,G-3,G-2,G-1);E(nt[0]),E(nt[1]),E(nt[2])}function Qt(B,V,N,G){de(B),de(V),de(G),de(V),de(N),de(G);const nt=s.length/3,tt=w.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);E(tt[0]),E(tt[1]),E(tt[3]),E(tt[1]),E(tt[2]),E(tt[3])}function de(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function E(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lc[s.type]().fromJSON(s)),new qc(n,t.options)}}const x0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(f,1-g),new st(_,1-p)]:[new st(a,1-l),new st(h,1-u),new st(d,1-g),new st(m,1-p)]}};function y0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ee extends Br{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ee(t.radius,t.detail)}}class Yc extends Pe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new T,f=new st,d=new T,g=new T,_=new T;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*s,v=Math.sin(x),R=Math.cos(x);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*R,o.push(u.x,u.y,u.z),f.x=w/e,f.y=C/(t.length-1),a.push(f.x,f.y);const P=l[3*C+0]*v,I=l[3*C+1],b=l[3*C+0]*R;c.push(P,I,b)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const v=x+w*t.length,R=v,C=v+t.length,P=v+t.length+1,I=v+1;r.push(R,C,I),r.push(P,I,C)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.points,t.segments,t.phiStart,t.phiLength)}}class _a extends Br{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _a(t.radius,t.detail)}}class Fe extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*f-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,v=w+c*(p+1),R=w+1+c*(p+1),C=w+1+c*p;d.push(x,v,C),d.push(v,R,C)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ie extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new T,f=new T,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const C=R/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+v,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],v=h[p][w],R=h[p+1][w],C=h[p+1][w+1];(p!==0||o>0)&&d.push(x,v,C),(p!==n-1||l<Math.PI)&&d.push(v,R,C)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class En extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new T,u=new T,f=new T;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;o.push(_,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class We extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zd,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class M0 extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class w0 extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $c extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class b0 extends $c{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new me,jh=new T,Kh=new T;class cf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vc,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zh=new me,nr=new T,Qa=new T;class S0 extends cf{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh,n.coordinateSystem,n.reversedDepth)}}class Ko extends $c{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hf extends $d{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class E0 extends cf{constructor(){super(new hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class T0 extends $c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new E0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class A0 extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class R0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Jh=new me;class C0{constructor(t,e,n=0,s=1/0){this.ray=new ma(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(Qh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,n,e);return n.sort(Qh),n}}function Qh(i,t){return i.distance-t.distance}function uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)uc(r[o],t,e,!0)}}class dc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class P0 extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function tu(i,t,e,n){const s=L0(n);switch(e){case Fd:return i*t;case Nc:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case Bd:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case kd:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ql:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(i){switch(i){case Vn:case Dd:return{byteLength:1,components:1};case Tr:case Ud:case kr:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case qi:case Ic:case Bn:return{byteLength:4,components:1};case Nd:case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);function uf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,K_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:O0,alphatest_fragment:F0,alphatest_pars_fragment:k0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:H0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:Q0,color_pars_vertex:tg,color_vertex:eg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:ug,envmap_common_pars_fragment:dg,envmap_pars_fragment:fg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Eg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:_g,fog_fragment:vg,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Mg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:bg,lights_pars_begin:Sg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Ig,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:kg,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:Hg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:$g,morphtarget_vertex:jg,normal_fragment_begin:Kg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:Qg,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:o_,packing:a_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:__,skinbase_vertex:v_,skinning_pars_vertex:x_,skinning_vertex:y_,skinnormal_vertex:M_,specularmap_fragment:w_,specularmap_pars_fragment:b_,tonemapping_fragment:S_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:P_,worldpos_vertex:L_,background_vert:I_,background_frag:D_,backgroundCube_vert:U_,backgroundCube_frag:N_,cube_vert:O_,cube_frag:F_,depth_vert:k_,depth_frag:B_,distanceRGBA_vert:z_,distanceRGBA_frag:H_,equirect_vert:V_,equirect_frag:G_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:Y_,meshlambert_vert:$_,meshlambert_frag:j_,meshmatcap_vert:K_,meshmatcap_frag:Z_,meshnormal_vert:J_,meshnormal_frag:Q_,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},gt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},On={basic:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:sn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:sn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:sn([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:sn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:sn([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:sn([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:sn([gt.common,gt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:sn([gt.lights,gt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};On.physical={uniforms:sn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const _o={r:0,b:0,g:0},Li=new Gn,dv=new me;function fv(i,t,e,n,s,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const R=g(x);R===null?p(a,l):R&&R.isColor&&(p(R,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===pa)?(h===void 0&&(h=new ee(new Lt(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ks(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(Li)),h.material.toneMapped=ae.getTransfer(R.colorSpace)!==ve,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ee(new Fe(2,2),new li({name:"BackgroundMaterial",uniforms:ks(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(R.colorSpace)!==ve,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(_o,Yd(i)),n.buffers.color.setClear(_o.r,_o.g,_o.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:w}}function pv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,L,D,H,W){let z=!1;const $=u(H,D,L);r!==$&&(r=$,c(r.object)),z=d(M,H,D,W),z&&g(M,H,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(M,L,D,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,D){const H=D.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let z=W[L.id];z===void 0&&(z={},W[L.id]=z);let $=z[H];return $===void 0&&($=f(l()),z[H]=$),$}function f(M){const L=[],D=[],H=[];for(let W=0;W<e;W++)L[W]=0,D[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,L,D,H){const W=r.attributes,z=L.attributes;let $=0;const Q=D.getAttributes();for(const X in Q)if(Q[X].location>=0){const pt=W[X];let _t=z[X];if(_t===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;$++}return r.attributesNum!==$||r.index!==H}function g(M,L,D,H){const W={},z=L.attributes;let $=0;const Q=D.getAttributes();for(const X in Q)if(Q[X].location>=0){let pt=z[X];pt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),W[X]=_t,$++}r.attributes=W,r.attributesNum=$,r.index=H}function _(){const M=r.newAttributes;for(let L=0,D=M.length;L<D;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const D=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;D[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),W[M]!==L&&(i.vertexAttribDivisor(M,L),W[M]=L)}function w(){const M=r.newAttributes,L=r.enabledAttributes;for(let D=0,H=L.length;D<H;D++)L[D]!==M[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function x(M,L,D,H,W,z,$){$===!0?i.vertexAttribIPointer(M,L,D,W,z):i.vertexAttribPointer(M,L,D,H,W,z)}function v(M,L,D,H){_();const W=H.attributes,z=D.getAttributes(),$=L.defaultAttributeValues;for(const Q in z){const X=z[Q];if(X.location>=0){let at=W[Q];if(at===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){const pt=at.normalized,_t=at.itemSize,Bt=t.get(at);if(Bt===void 0)continue;const Jt=Bt.buffer,se=Bt.type,te=Bt.bytesPerElement,et=se===i.INT||se===i.UNSIGNED_INT||at.gpuType===Ic;if(at.isInterleavedBufferAttribute){const rt=at.data,bt=rt.stride,It=at.offset;if(rt.isInstancedInterleavedBuffer){for(let St=0;St<X.locationSize;St++)p(X.location+St,rt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let St=0;St<X.locationSize;St++)m(X.location+St);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let St=0;St<X.locationSize;St++)x(X.location+St,_t/X.locationSize,se,pt,bt*te,(It+_t/X.locationSize*St)*te,et)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)p(X.location+rt,at.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let rt=0;rt<X.locationSize;rt++)x(X.location+rt,_t/X.locationSize,se,pt,_t*te,_t/X.locationSize*rt*te,et)}}else if($!==void 0){const pt=$[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}w()}function R(){I();for(const M in n){const L=n[M];for(const D in L){const H=L[D];for(const W in H)h(H[W].object),delete H[W];delete L[D]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const D in L){const H=L[D];for(const W in H)h(H[W].object),delete H[W];delete L[D]}delete n[M.id]}function P(M){for(const L in n){const D=n[L];if(D[M.id]===void 0)continue;const H=D[M.id];for(const W in H)h(H[W].object),delete H[W];delete D[M.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function mv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==In&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Bn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function _v(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new gi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,x=w*4;let v=p.clippingState||null;l.value=v,v=h(g,f,x,d);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function vv(i){let t=new WeakMap;function e(o,a){return a===Cl?o.mapping=Ns:a===Pl&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Cl||a===Pl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Dm(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Es=4,eu=[.125,.215,.35,.446,.526,.582],Hi=20,tl=new hf,nu=new zt;let el=null,nl=0,il=0,sl=!1;const Bi=(1+Math.sqrt(5))/2,xs=1/Bi,iu=[new T(-Bi,xs,0),new T(Bi,xs,0),new T(-xs,0,Bi),new T(xs,0,Bi),new T(0,Bi,-xs),new T(0,Bi,xs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],xv=new T;class su{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=xv}=r;el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:kr,format:In,colorSpace:Fs,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=Mv(r,t,e)}return s}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,s,r){const l=new mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(nu),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new ai({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new ee(new Lt,_);let p=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,p=!0):(_.color.copy(nu),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const R=this._cubeSize;vo(s,v*R,x>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ns||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,tl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=iu[(s-r-1)%iu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);const p=[];let w=0;for(let P=0;P<Hi;++P){const I=P/_,b=Math.exp(-I*I/2);p.push(b),P===0?w+=b:P<m&&(w+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const v=this._sizeLods[s],R=3*v*(s>x-Es?s-x+Es:0),C=4*(this._cubeSize-v);vo(e,R,C,3*v,2*v),l.setRenderTarget(e),l.render(u,tl)}}function yv(i){const t=[],e=[],n=[];let s=i;const r=i-Es+1+eu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Es?l=eu[o-i+Es-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let C=0;C<d;C++){const P=C%3*2/3-1,I=C>2?0:-1,b=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];w.set(b,_*g*C),x.set(f,m*g*C);const M=[C,C,C,C,C,C];v.set(M,p*g*C)}const R=new Pe;R.setAttribute("position",new $e(w,_)),R.setAttribute("uv",new $e(x,m)),R.setAttribute("faceIndex",new $e(v,p)),t.push(R),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){const n=new Yi(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mv(i,t,e){const n=new Float32Array(Hi),s=new T(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ou(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function au(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function wv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Cl||l===Pl,h=l===Ns||l===Os;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new su(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new su(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let x=0,v=w.length;x<v;x+=3){const R=w[x+0],C=w[x+1],P=w[x+2];f.push(R,C,C,P,P,R)}}else if(g!==void 0){const w=g.array;_=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const R=x+0,C=x+1,P=x+2;f.push(R,C,C,P,P,R)}}else return;const m=new(Vd(f)?qd:Xd)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ev(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,t,e){const n=new WeakMap,s=new ue;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const P=new Float32Array(R*C*4*u),I=new Gd(P,R,C,u);I.type=Bn,I.needsUpdate=!0;const b=v*4;for(let L=0;L<u;L++){const D=p[L],H=w[L],W=x[L],z=R*C*4*L;for(let $=0;$<D.count;$++){const Q=$*b;g===!0&&(s.fromBufferAttribute(D,$),P[z+Q+0]=s.x,P[z+Q+1]=s.y,P[z+Q+2]=s.z,P[z+Q+3]=0),_===!0&&(s.fromBufferAttribute(H,$),P[z+Q+4]=s.x,P[z+Q+5]=s.y,P[z+Q+6]=s.z,P[z+Q+7]=0),m===!0&&(s.fromBufferAttribute(W,$),P[z+Q+8]=s.x,P[z+Q+9]=s.y,P[z+Q+10]=s.z,P[z+Q+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new st(R,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const df=new tn,lu=new Zd(1,1),ff=new Gd,pf=new gm,mf=new jd,cu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function va(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Dv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),qe(e,n)}}function Uv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),qe(e,n)}}function Nv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),qe(e,n)}}function Ov(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Wv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lu.compareFunction=Hd,r=lu):r=df,e.setTexture2D(t||r,s)}function Xv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function qv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mf,s)}function Yv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function $v(i){switch(i){case 5126:return Cv;case 35664:return Pv;case 35665:return Lv;case 35666:return Iv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return Ov;case 35667:case 35671:return Fv;case 35668:case 35672:return kv;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return Hv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function jv(i,t){i.uniform1fv(this.addr,t)}function Kv(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Zv(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Jv(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Qv(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function cx(i,t){i.uniform4uiv(this.addr,t)}function hx(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||df,r[o])}function ux(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pf,r[o])}function dx(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mf,r[o])}function fx(i,t,e){const n=this.cache,s=t.length,r=va(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ff,r[o])}function px(i){switch(i){case 5126:return jv;case 35664:return Kv;case 35665:return Zv;case 35666:return Jv;case 35674:return Qv;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}class mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}}class gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}}class _x{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function vx(i,t,e){const n=i.name,s=n.length;for(rl.lastIndex=0;;){const r=rl.exec(n),o=rl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pu(e,c===void 0?new mx(a,i,t):new gx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _x(a),pu(e,u)),e=u}}}class No{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);vx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function mu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const xx=37297;let yx=0;function Mx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const gu=new jt;function wx(i){ae._getMatrix(gu,ae.workingColorSpace,i);const t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Mx(i.getShaderSource(t),a)}else return r}function bx(i,t){const e=wx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sx(i,t){let e;switch(t){case Pp:e="Linear";break;case Lp:e="Reinhard";break;case Ip:e="Cineon";break;case Ld:e="ACESFilmic";break;case Up:e="AgX";break;case Np:e="Neutral";break;case Dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xo=new T;function Ex(){ae.getLuminanceCoefficients(xo);const i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Ax(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function vu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Cx,Lx)}const Px=new Map;function Lx(i,t){let e=Zt[t];if(e===void 0){const n=Px.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}const Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(Ix,Dx)}function Dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ux(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Nx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ox(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function Fx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Cp:t="ENVMAP_BLENDING_ADD";break}return t}function kx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ux(e),c=Nx(e),h=Ox(e),u=Fx(e),f=kx(e),d=Tx(e),g=Ax(r),_=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(m=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=fc(o),o=vu(o,e),o=xu(o,e),a=fc(a),a=vu(a,e),a=xu(a,e),o=yu(o),a=yu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+o,v=w+p+a,R=mu(s,s.VERTEX_SHADER,x),C=mu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(L){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(C)||"",z=D.trim(),$=H.trim(),Q=W.trim();let X=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,C);else{const pt=_u(s,R,"vertex"),_t=_u(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+pt+`
`+_t)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):($===""||Q==="")&&(at=!1);at&&(L.diagnostics={runnable:X,programLog:z,vertexShader:{log:$,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(R),s.deleteShader(C),I=new No(s,_),b=Rx(s,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,xx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let zx=0;class Hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vx(t),e.set(t,n)),n}}class Vx{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}}function Gx(i,t,e,n,s,r,o){const a=new Hc,l=new Hx,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,D,H){const W=D.fog,z=H.geometry,$=b.isMeshStandardMaterial?D.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),X=Q&&Q.mapping===pa?Q.image.height:null,at=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=pt!==void 0?pt.length:0;let Bt=0;z.morphAttributes.position!==void 0&&(Bt=1),z.morphAttributes.normal!==void 0&&(Bt=2),z.morphAttributes.color!==void 0&&(Bt=3);let Jt,se,te,et;if(at){const ce=On[at];Jt=ce.vertexShader,se=ce.fragmentShader}else Jt=b.vertexShader,se=b.fragmentShader,l.update(b),te=l.getVertexShaderID(b),et=l.getFragmentShaderID(b);const rt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),It=H.isInstancedMesh===!0,St=H.isBatchedMesh===!0,Qt=!!b.map,de=!!b.matcap,E=!!Q,B=!!b.aoMap,V=!!b.lightMap,N=!!b.bumpMap,G=!!b.normalMap,nt=!!b.displacementMap,tt=!!b.emissiveMap,dt=!!b.metalnessMap,Wt=!!b.roughnessMap,qt=b.anisotropy>0,A=b.clearcoat>0,y=b.dispersion>0,k=b.iridescence>0,Z=b.sheen>0,ot=b.transmission>0,J=qt&&!!b.anisotropyMap,Dt=A&&!!b.clearcoatMap,ft=A&&!!b.clearcoatNormalMap,Rt=A&&!!b.clearcoatRoughnessMap,Ct=k&&!!b.iridescenceMap,lt=k&&!!b.iridescenceThicknessMap,wt=Z&&!!b.sheenColorMap,Vt=Z&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,vt=!!b.specularColorMap,$t=!!b.specularIntensityMap,U=ot&&!!b.transmissionMap,ut=ot&&!!b.thicknessMap,mt=!!b.gradientMap,Tt=!!b.alphaMap,ct=b.alphaTest>0,it=!!b.alphaHash,Pt=!!b.extensions;let Yt=Mi;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const we={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:Jt,fragmentShader:se,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:St,batchingColor:St&&H._colorsTexture!==null,instancing:It,instancingColor:It&&H.instanceColor!==null,instancingMorph:It&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Fs,alphaToCoverage:!!b.alphaToCoverage,map:Qt,matcap:de,envMap:E,envMapMode:E&&Q.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:V,bumpMap:N,normalMap:G,displacementMap:f&&nt,emissiveMap:tt,normalMapObjectSpace:G&&b.normalMapType===Bp,normalMapTangentSpace:G&&b.normalMapType===zd,metalnessMap:dt,roughnessMap:Wt,anisotropy:qt,anisotropyMap:J,clearcoat:A,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Rt,dispersion:y,iridescence:k,iridescenceMap:Ct,iridescenceThicknessMap:lt,sheen:Z,sheenColorMap:wt,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:$t,transmission:ot,transmissionMap:U,thicknessMap:ut,gradientMap:mt,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ct,alphaHash:it,combine:b.combine,mapUv:Qt&&_(b.map.channel),aoMapUv:B&&_(b.aoMap.channel),lightMapUv:V&&_(b.lightMap.channel),bumpMapUv:N&&_(b.bumpMap.channel),normalMapUv:G&&_(b.normalMap.channel),displacementMapUv:nt&&_(b.displacementMap.channel),emissiveMapUv:tt&&_(b.emissiveMap.channel),metalnessMapUv:dt&&_(b.metalnessMap.channel),roughnessMapUv:Wt&&_(b.roughnessMap.channel),anisotropyMapUv:J&&_(b.anisotropyMap.channel),clearcoatMapUv:Dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ut&&_(b.specularMap.channel),specularColorMapUv:vt&&_(b.specularColorMap.channel),specularIntensityMapUv:$t&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:ut&&_(b.thicknessMap.channel),alphaMapUv:Tt&&_(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(G||qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(Qt||Tt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Qt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:tt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(w(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=g[b.type];let L;if(M){const D=On[M];L=Cm.clone(D.uniforms)}else L=b.uniforms;return L}function R(b,M){let L;for(let D=0,H=h.length;D<H;D++){const W=h[D];if(W.cacheKey===M){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Bx(i,M,b,r),h.push(L)),L}function C(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:I}}function Wx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Xx),n.length>1&&n.sort(f||wu),s.length>1&&s.sort(f||wu)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new bu,i.set(n,[o])):s>=r.length?(o=new bu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new zt};break;case"SpotLight":e={position:new T,direction:new T,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function $x(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let jx=0;function Kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zx(i){const t=new Yx,e=$x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const s=new T,r=new me,o=new me;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,x=0,v=0,R=0,C=0,P=0;c.sort(Kx);for(let b=0,M=c.length;b<M;b++){const L=c[b],D=L.color,H=L.intensity,W=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*H,u+=D.g*H,f+=D.b*H;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],H);P++}else if(L.isDirectionalLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,X=e.get(L);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=L.shadow.matrix,w++}n.directional[d]=$,d++}else if(L.isSpotLight){const $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(D).multiplyScalar(H),$.distance=W,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;const Q=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,Q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=Q.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=z,v++}_++}else if(L.isRectAreaLight){const $=t.get(L);$.color.copy(D).multiplyScalar(H),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=$,m++}else if(L.isPointLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const Q=L.shadow,X=e.get(L);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(H),$.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=P,n.version=jx++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Su(i){const t=new Zx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Su(i),t.set(s,[a])):r>=o.length?(a=new Su(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`;function ey(i,t,e){let n=new Vc;const s=new st,r=new st,o=new ue,a=new M0({depthPacking:kp}),l=new w0,c={},h=e.maxTextureSize,u={[bi]:rn,[rn]:bi,[bn]:bn},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Qx,fragmentShader:ty}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let p=this.type;this.render=function(C,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(yi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const H=p!==ti&&this.type===ti,W=p===ti&&this.type!==ti;for(let z=0,$=C.length;z<$;z++){const Q=C[z],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const at=X.getFrameExtents();if(s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y)),X.map===null||H===!0||W===!0){const _t=this.type!==ti?{minFilter:_n,magFilter:_n}:{};X.map!==null&&X.map.dispose(),X.map=new Yi(s.x,s.y,_t),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const pt=X.getViewportCount();for(let _t=0;_t<pt;_t++){const Bt=X.getViewport(_t);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),D.viewport(o),X.updateMatrices(Q,_t),n=X.getFrustum(),v(P,I,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===ti&&w(X,I),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,L)};function w(C,P){const I=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Yi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,I,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,I,d,_,null)}function x(C,P,I,b){let M=null;const L=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const D=M.uuid,H=P.uuid;let W=c[D];W===void 0&&(W={},c[D]=W);let z=W[H];z===void 0&&(z=M.clone(),W[H]=z,P.addEventListener("dispose",R)),M=z}if(M.visible=P.visible,M.wireframe=P.wireframe,b===ti?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=i.properties.get(M);D.light=I}return M}function v(C,P,I,b,M){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ti)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const H=t.update(C),W=C.material;if(Array.isArray(W)){const z=H.groups;for(let $=0,Q=z.length;$<Q;$++){const X=z[$],at=W[X.materialIndex];if(at&&at.visible){const pt=x(C,at,b,M);C.onBeforeShadow(i,C,P,I,H,pt,X),i.renderBufferDirect(I,null,H,pt,C,X),C.onAfterShadow(i,C,P,I,H,pt,X)}}}else if(W.visible){const z=x(C,W,b,M);C.onBeforeShadow(i,C,P,I,H,z,null),i.renderBufferDirect(I,null,H,z,C,null),C.onAfterShadow(i,C,P,I,H,z,null)}}const D=C.children;for(let H=0,W=D.length;H<W;H++)v(D[H],P,I,b,M)}function R(C){C.target.removeEventListener("dispose",R);for(const I in c){const b=c[I],M=C.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const ny={[wl]:bl,[Sl]:Al,[El]:Rl,[Us]:Tl,[bl]:wl,[Al]:Sl,[Rl]:El,[Tl]:Us};function iy(i,t){function e(){let U=!1;const ut=new ue;let mt=null;const Tt=new ue(0,0,0,0);return{setMask:function(ct){mt!==ct&&!U&&(i.colorMask(ct,ct,ct,ct),mt=ct)},setLocked:function(ct){U=ct},setClear:function(ct,it,Pt,Yt,we){we===!0&&(ct*=Yt,it*=Yt,Pt*=Yt),ut.set(ct,it,Pt,Yt),Tt.equals(ut)===!1&&(i.clearColor(ct,it,Pt,Yt),Tt.copy(ut))},reset:function(){U=!1,mt=null,Tt.set(-1,0,0,0)}}}function n(){let U=!1,ut=!1,mt=null,Tt=null,ct=null;return{setReversed:function(it){if(ut!==it){const Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ut=it;const Yt=ct;ct=null,this.setClear(Yt)}},getReversed:function(){return ut},setTest:function(it){it?rt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(it){mt!==it&&!U&&(i.depthMask(it),mt=it)},setFunc:function(it){if(ut&&(it=ny[it]),Tt!==it){switch(it){case wl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=it}},setLocked:function(it){U=it},setClear:function(it){ct!==it&&(ut&&(it=1-it),i.clearDepth(it),ct=it)},reset:function(){U=!1,mt=null,Tt=null,ct=null,ut=!1}}}function s(){let U=!1,ut=null,mt=null,Tt=null,ct=null,it=null,Pt=null,Yt=null,we=null;return{setTest:function(ce){U||(ce?rt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(ce){ut!==ce&&!U&&(i.stencilMask(ce),ut=ce)},setFunc:function(ce,Xn,Dn){(mt!==ce||Tt!==Xn||ct!==Dn)&&(i.stencilFunc(ce,Xn,Dn),mt=ce,Tt=Xn,ct=Dn)},setOp:function(ce,Xn,Dn){(it!==ce||Pt!==Xn||Yt!==Dn)&&(i.stencilOp(ce,Xn,Dn),it=ce,Pt=Xn,Yt=Dn)},setLocked:function(ce){U=ce},setClear:function(ce){we!==ce&&(i.clearStencil(ce),we=ce)},reset:function(){U=!1,ut=null,mt=null,Tt=null,ct=null,it=null,Pt=null,Yt=null,we=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,x=null,v=null,R=null,C=null,P=new zt(0,0,0),I=0,b=!1,M=null,L=null,D=null,H=null,W=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=Q>=2);let at=null,pt={};const _t=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Jt=new ue().fromArray(_t),se=new ue().fromArray(Bt);function te(U,ut,mt,Tt){const ct=new Uint8Array(4),it=i.createTexture();i.bindTexture(U,it),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<mt;Pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(ut+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return it}const et={};et[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Us),N(!1),G(ph),rt(i.CULL_FACE),B(yi);function rt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function It(U,ut){return u[U]!==ut?(i.bindFramebuffer(U,ut),u[U]=ut,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function St(U,ut){let mt=d,Tt=!1;if(U){mt=f.get(ut),mt===void 0&&(mt=[],f.set(ut,mt));const ct=U.textures;if(mt.length!==ct.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Pt=ct.length;it<Pt;it++)mt[it]=i.COLOR_ATTACHMENT0+it;mt.length=ct.length,Tt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(mt)}function Qt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const de={[zi]:i.FUNC_ADD,[up]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};de[fp]=i.MIN,de[pp]=i.MAX;const E={[mp]:i.ZERO,[gp]:i.ONE,[_p]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[Sp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function B(U,ut,mt,Tt,ct,it,Pt,Yt,we,ce){if(U===yi){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),U!==hp){if(U!==m||ce!==b){if((p!==zi||v!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,v=zi),ce)switch(U){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,x=null,R=null,C=null,P.set(0,0,0),I=0,m=U,b=ce}return}ct=ct||ut,it=it||mt,Pt=Pt||Tt,(ut!==p||ct!==v)&&(i.blendEquationSeparate(de[ut],de[ct]),p=ut,v=ct),(mt!==w||Tt!==x||it!==R||Pt!==C)&&(i.blendFuncSeparate(E[mt],E[Tt],E[it],E[Pt]),w=mt,x=Tt,R=it,C=Pt),(Yt.equals(P)===!1||we!==I)&&(i.blendColor(Yt.r,Yt.g,Yt.b,we),P.copy(Yt),I=we),m=U,b=!1}function V(U,ut){U.side===bn?bt(i.CULL_FACE):rt(i.CULL_FACE);let mt=U.side===rn;ut&&(mt=!mt),N(mt),U.blending===As&&U.transparent===!1?B(yi):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Tt=U.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function N(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function G(U){U!==lp?(rt(i.CULL_FACE),U!==L&&(U===ph?i.cullFace(i.BACK):U===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),L=U}function nt(U){U!==D&&($&&i.lineWidth(U),D=U)}function tt(U,ut,mt){U?(rt(i.POLYGON_OFFSET_FILL),(H!==ut||W!==mt)&&(i.polygonOffset(ut,mt),H=ut,W=mt)):bt(i.POLYGON_OFFSET_FILL)}function dt(U){U?rt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=i.TEXTURE0+z-1),at!==U&&(i.activeTexture(U),at=U)}function qt(U,ut,mt){mt===void 0&&(at===null?mt=i.TEXTURE0+z-1:mt=at);let Tt=pt[mt];Tt===void 0&&(Tt={type:void 0,texture:void 0},pt[mt]=Tt),(Tt.type!==U||Tt.texture!==ut)&&(at!==mt&&(i.activeTexture(mt),at=mt),i.bindTexture(U,ut||et[U]),Tt.type=U,Tt.texture=ut)}function A(){const U=pt[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(U){Jt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function Vt(U){se.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function Ut(U,ut){let mt=c.get(ut);mt===void 0&&(mt=new WeakMap,c.set(ut,mt));let Tt=mt.get(U);Tt===void 0&&(Tt=i.getUniformBlockIndex(ut,U.name),mt.set(U,Tt))}function vt(U,ut){const Tt=c.get(ut).get(U);l.get(ut)!==Tt&&(i.uniformBlockBinding(ut,Tt,U.__bindingPointIndex),l.set(ut,Tt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,pt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,x=null,v=null,R=null,C=null,P=new zt(0,0,0),I=0,b=!1,M=null,L=null,D=null,H=null,W=null,Jt.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:It,drawBuffers:St,useProgram:Qt,setBlending:B,setMaterial:V,setFlipSided:N,setCullFace:G,setLineWidth:nt,setPolygonOffset:tt,setScissorTest:dt,activeTexture:Wt,bindTexture:qt,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:Ct,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Rt,texSubImage2D:Z,texSubImage3D:ot,compressedTexSubImage2D:J,compressedTexSubImage3D:Dt,scissor:wt,viewport:Vt,reset:$t}}function sy(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return d?new OffscreenCanvas(A,y):Yo("canvas")}function _(A,y,k){let Z=1;const ot=qt(A);if((ot.width>k||ot.height>k)&&(Z=k/Math.max(ot.width,ot.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const J=Math.floor(Z*ot.width),Dt=Math.floor(Z*ot.height);u===void 0&&(u=g(J,Dt));const ft=y?g(J,Dt):u;return ft.width=J,ft.height=Dt,ft.getContext("2d").drawImage(A,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+Dt+")."),ft}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,y,k,Z,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=y;if(y===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),y===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){const Dt=ot?Wo:ae.getTransfer(Z);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Dt===ve?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(A,y){let k;return A?y===null||y===qi||y===Ar?k=i.DEPTH24_STENCIL8:y===Bn?k=i.DEPTH32F_STENCIL8:y===Tr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qi||y===Ar?k=i.DEPTH_COMPONENT24:y===Bn?k=i.DEPTH_COMPONENT32F:y===Tr&&(k=i.DEPTH_COMPONENT16),k}function R(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==kn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function C(A){const y=A.target;y.removeEventListener("dispose",C),I(y),y.isVideoTexture&&h.delete(y)}function P(A){const y=A.target;y.removeEventListener("dispose",P),M(y)}function I(A){const y=n.get(A);if(y.__webglInit===void 0)return;const k=A.source,Z=f.get(k);if(Z){const ot=Z[y.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(A),Object.keys(Z).length===0&&f.delete(k)}n.remove(A)}function b(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const k=A.source,Z=f.get(k);delete Z[y.__cacheKey],o.memory.textures--}function M(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let ot=0;ot<y.__webglFramebuffer[Z].length;ot++)i.deleteFramebuffer(y.__webglFramebuffer[Z][ot]);else i.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[Z]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const k=A.textures;for(let Z=0,ot=k.length;Z<ot;Z++){const J=n.get(k[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(A)}let L=0;function D(){L=0}function H(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function W(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function z(A,y){const k=n.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function $(A,y){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){et(k,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function Q(A,y){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){et(k,A,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function X(A,y){const k=n.get(A);if(A.version>0&&k.__version!==A.version){rt(k,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}const at={[Go]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},pt={[_n]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},_t={[zp]:i.NEVER,[qp]:i.ALWAYS,[Hp]:i.LESS,[Hd]:i.LEQUAL,[Vp]:i.EQUAL,[Xp]:i.GEQUAL,[Gp]:i.GREATER,[Wp]:i.NOTEQUAL};function Bt(A,y){if(y.type===Bn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===kn||y.magFilter===Ea||y.magFilter===Gr||y.magFilter===Gi||y.minFilter===kn||y.minFilter===Ea||y.minFilter===Gr||y.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,at[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,at[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,at[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===_n||y.minFilter!==Gr&&y.minFilter!==Gi||y.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Jt(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",C));const Z=y.source;let ot=f.get(Z);ot===void 0&&(ot={},f.set(Z,ot));const J=W(y);if(J!==A.__cacheKey){ot[J]===void 0&&(ot[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ot[J].usedTimes++;const Dt=ot[A.__cacheKey];Dt!==void 0&&(ot[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(y)),A.__cacheKey=J,A.__webglTexture=ot[J].texture}return k}function se(A,y,k){return Math.floor(Math.floor(A/k)/y)}function te(A,y,k,Z){const J=A.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,Z,y.data);else{J.sort((lt,wt)=>lt.start-wt.start);let Dt=0;for(let lt=1;lt<J.length;lt++){const wt=J[Dt],Vt=J[lt],Ut=wt.start+wt.count,vt=se(Vt.start,y.width,4),$t=se(wt.start,y.width,4);Vt.start<=Ut+1&&vt===$t&&se(Vt.start+Vt.count-1,y.width,4)===vt?wt.count=Math.max(wt.count,Vt.start+Vt.count-wt.start):(++Dt,J[Dt]=Vt)}J.length=Dt+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let lt=0,wt=J.length;lt<wt;lt++){const Vt=J[lt],Ut=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),$t=Ut%y.width,U=Math.floor(Ut/y.width),ut=vt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,$t,U,ut,mt,k,Z,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function et(A,y,k){let Z=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=i.TEXTURE_3D);const ot=Jt(A,y),J=y.source;e.bindTexture(Z,A.__webglTexture,i.TEXTURE0+k);const Dt=n.get(J);if(J.version!==Dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+k);const ft=ae.getPrimaries(ae.workingColorSpace),Rt=y.colorSpace===_i?null:ae.getPrimaries(y.colorSpace),Ct=y.colorSpace===_i||ft===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let lt=_(y.image,!1,s.maxTextureSize);lt=Wt(y,lt);const wt=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type);let Ut=x(y.internalFormat,wt,Vt,y.colorSpace,y.isVideoTexture);Bt(Z,y);let vt;const $t=y.mipmaps,U=y.isVideoTexture!==!0,ut=Dt.__version===void 0||ot===!0,mt=J.dataReady,Tt=R(y,lt);if(y.isDepthTexture)Ut=v(y.format===Cr,y.type),ut&&(U?e.texStorage2D(i.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,wt,Vt,null));else if(y.isDataTexture)if($t.length>0){U&&ut&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,$t[0].width,$t[0].height);for(let ct=0,it=$t.length;ct<it;ct++)vt=$t[ct],U?mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt.width,vt.height,wt,Vt,vt.data):e.texImage2D(i.TEXTURE_2D,ct,Ut,vt.width,vt.height,0,wt,Vt,vt.data);y.generateMipmaps=!1}else U?(ut&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,lt.width,lt.height),mt&&te(y,lt,wt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,wt,Vt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ut,$t[0].width,$t[0].height,lt.depth);for(let ct=0,it=$t.length;ct<it;ct++)if(vt=$t[ct],y.format!==In)if(wt!==null)if(U){if(mt)if(y.layerUpdates.size>0){const Pt=tu(vt.width,vt.height,y.format,y.type);for(const Yt of y.layerUpdates){const we=vt.data.subarray(Yt*Pt/vt.data.BYTES_PER_ELEMENT,(Yt+1)*Pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Yt,vt.width,vt.height,1,wt,we)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,wt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Ut,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,wt,Vt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Ut,vt.width,vt.height,lt.depth,0,wt,Vt,vt.data)}else{U&&ut&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,$t[0].width,$t[0].height);for(let ct=0,it=$t.length;ct<it;ct++)vt=$t[ct],y.format!==In?wt!==null?U?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,vt.width,vt.height,wt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt.width,vt.height,wt,Vt,vt.data):e.texImage2D(i.TEXTURE_2D,ct,Ut,vt.width,vt.height,0,wt,Vt,vt.data)}else if(y.isDataArrayTexture)if(U){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ut,lt.width,lt.height,lt.depth),mt)if(y.layerUpdates.size>0){const ct=tu(lt.width,lt.height,y.format,y.type);for(const it of y.layerUpdates){const Pt=lt.data.subarray(it*ct/lt.data.BYTES_PER_ELEMENT,(it+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,wt,Vt,Pt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,Vt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,wt,Vt,lt.data);else if(y.isData3DTexture)U?(ut&&e.texStorage3D(i.TEXTURE_3D,Tt,Ut,lt.width,lt.height,lt.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,Vt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,wt,Vt,lt.data);else if(y.isFramebufferTexture){if(ut)if(U)e.texStorage2D(i.TEXTURE_2D,Tt,Ut,lt.width,lt.height);else{let ct=lt.width,it=lt.height;for(let Pt=0;Pt<Tt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Ut,ct,it,0,wt,Vt,null),ct>>=1,it>>=1}}else if($t.length>0){if(U&&ut){const ct=qt($t[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ct.width,ct.height)}for(let ct=0,it=$t.length;ct<it;ct++)vt=$t[ct],U?mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,wt,Vt,vt):e.texImage2D(i.TEXTURE_2D,ct,Ut,wt,Vt,vt);y.generateMipmaps=!1}else if(U){if(ut){const ct=qt(lt);e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ct.width,ct.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Vt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,wt,Vt,lt);m(y)&&p(Z),Dt.__version=J.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function rt(A,y,k){if(y.image.length!==6)return;const Z=Jt(A,y),ot=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);const J=n.get(ot);if(ot.version!==J.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);const Dt=ae.getPrimaries(ae.workingColorSpace),ft=y.colorSpace===_i?null:ae.getPrimaries(y.colorSpace),Rt=y.colorSpace===_i||Dt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let it=0;it<6;it++)!Ct&&!lt?wt[it]=_(y.image[it],!0,s.maxCubemapSize):wt[it]=lt?y.image[it].image:y.image[it],wt[it]=Wt(y,wt[it]);const Vt=wt[0],Ut=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),$t=x(y.internalFormat,Ut,vt,y.colorSpace),U=y.isVideoTexture!==!0,ut=J.__version===void 0||Z===!0,mt=ot.dataReady;let Tt=R(y,Vt);Bt(i.TEXTURE_CUBE_MAP,y);let ct;if(Ct){U&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,$t,Vt.width,Vt.height);for(let it=0;it<6;it++){ct=wt[it].mipmaps;for(let Pt=0;Pt<ct.length;Pt++){const Yt=ct[Pt];y.format!==In?Ut!==null?U?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Yt.width,Yt.height,Ut,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,$t,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Yt.width,Yt.height,Ut,vt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,$t,Yt.width,Yt.height,0,Ut,vt,Yt.data)}}}else{if(ct=y.mipmaps,U&&ut){ct.length>0&&Tt++;const it=qt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,$t,it.width,it.height)}for(let it=0;it<6;it++)if(lt){U?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,wt[it].width,wt[it].height,Ut,vt,wt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,wt[it].width,wt[it].height,0,Ut,vt,wt[it].data);for(let Pt=0;Pt<ct.length;Pt++){const we=ct[Pt].image[it].image;U?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,we.width,we.height,Ut,vt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,$t,we.width,we.height,0,Ut,vt,we.data)}}else{U?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,vt,wt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,Ut,vt,wt[it]);for(let Pt=0;Pt<ct.length;Pt++){const Yt=ct[Pt];U?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,Ut,vt,Yt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,$t,Ut,vt,Yt.image[it])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),J.__version=ot.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function bt(A,y,k,Z,ot,J){const Dt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),Rt=x(k.internalFormat,Dt,ft,k.colorSpace),Ct=n.get(y),lt=n.get(k);if(lt.__renderTarget=y,!Ct.__hasExternalTextures){const wt=Math.max(1,y.width>>J),Vt=Math.max(1,y.height>>J);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,Rt,wt,Vt,y.depth,0,Dt,ft,null):e.texImage2D(ot,J,Rt,wt,Vt,0,Dt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ot,lt.__webglTexture,0,nt(y)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ot,lt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(A,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const Z=y.depthTexture,ot=Z&&Z.isDepthTexture?Z.type:null,J=v(y.stencilBuffer,ot),Dt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=nt(y);tt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,J,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,A)}else{const Z=y.textures;for(let ot=0;ot<Z.length;ot++){const J=Z[ot],Dt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),Rt=x(J.internalFormat,Dt,ft,J.colorSpace),Ct=nt(y);k&&tt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Rt,y.width,y.height):tt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);const ot=Z.__webglTexture,J=nt(y);if(y.depthTexture.format===Rr)tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(y.depthTexture.format===Cr)tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Qt(A){const y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){const ot=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",ot)};Z.addEventListener("dispose",ot),y.__depthDisposeCallback=ot}y.__boundDepthTexture=Z}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Z=A.texture.mipmaps;Z&&Z.length>0?St(y.__webglFramebuffer[0],A):St(y.__webglFramebuffer,A)}else if(k){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=i.createRenderbuffer(),It(y.__webglDepthbuffer[Z],A,!1);else{const ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}else{const Z=A.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),It(y.__webglDepthbuffer,A,!1);else{const ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,y,k){const Z=n.get(A);y!==void 0&&bt(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Qt(A)}function E(A){const y=A.texture,k=n.get(A),Z=n.get(y);A.addEventListener("dispose",P);const ot=A.textures,J=A.isWebGLCubeRenderTarget===!0,Dt=ot.length>1;if(Dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=y.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)k.__webglFramebuffer[ft][Rt]=i.createFramebuffer()}else k.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<y.mipmaps.length;ft++)k.__webglFramebuffer[ft]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ft=0,Rt=ot.length;ft<Rt;ft++){const Ct=n.get(ot[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&tt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<ot.length;ft++){const Rt=ot[ft];k.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);const Ct=r.convert(Rt.format,Rt.colorSpace),lt=r.convert(Rt.type),wt=x(Rt.internalFormat,Ct,lt,Rt.colorSpace,A.isXRRenderTarget===!0),Vt=nt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,wt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),It(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,y);for(let ft=0;ft<6;ft++)if(y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)bt(k.__webglFramebuffer[ft][Rt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt);else bt(k.__webglFramebuffer[ft],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,Rt=ot.length;ft<Rt;ft++){const Ct=ot[ft],lt=n.get(Ct);let wt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(wt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,lt.__webglTexture),Bt(wt,Ct),bt(k.__webglFramebuffer,A,Ct,i.COLOR_ATTACHMENT0+ft,wt,0),m(Ct)&&p(wt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Bt(ft,y),y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)bt(k.__webglFramebuffer[Rt],A,y,i.COLOR_ATTACHMENT0,ft,Rt);else bt(k.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ft,0);m(y)&&p(ft),e.unbindTexture()}A.depthBuffer&&Qt(A)}function B(A){const y=A.textures;for(let k=0,Z=y.length;k<Z;k++){const ot=y[k];if(m(ot)){const J=w(A),Dt=n.get(ot).__webglTexture;e.bindTexture(J,Dt),p(J),e.unbindTexture()}}}const V=[],N=[];function G(A){if(A.samples>0){if(tt(A)===!1){const y=A.textures,k=A.width,Z=A.height;let ot=i.COLOR_BUFFER_BIT;const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(A),ft=y.length>1;if(ft)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Rt=A.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const lt=n.get(y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,ot,i.NEAREST),l===!0&&(V.length=0,N.length=0,V.push(i.COLOR_ATTACHMENT0+Ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&(V.push(J),N.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const lt=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function nt(A){return Math.min(s.maxSamples,A.samples)}function tt(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(A){const y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Wt(A,y){const k=A.colorSpace,Z=A.format,ot=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Fs&&k!==_i&&(ae.getTransfer(k)===ve?(Z!==In||ot!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function qt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=de,this.setupRenderTarget=E,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=tt}function ry(i,t){function e(n,s=_i){let r;const o=ae.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===Fd)return i.ALPHA;if(n===kd)return i.RGB;if(n===In)return i.RGBA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Bd)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===Io||n===Do)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Dl||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Fl||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Fl)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===jl||n===Kl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`;class ly{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Jd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:oy,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cy extends Zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new ly,p={},w=e.getContextAttributes();let x=null,v=null;const R=[],C=[],P=new st;let I=null;const b=new mn;b.viewport=new ue;const M=new mn;M.viewport=new ue;const L=[b,M],D=new A0;let H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let rt=R[et];return rt===void 0&&(rt=new qa,R[et]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(et){let rt=R[et];return rt===void 0&&(rt=new qa,R[et]=rt),rt.getGripSpace()},this.getHand=function(et){let rt=R[et];return rt===void 0&&(rt=new qa,R[et]=rt),rt.getHandSpace()};function z(et){const rt=C.indexOf(et.inputSource);if(rt===-1)return;const bt=R[rt];bt!==void 0&&(bt.update(et.inputSource,et.frame,c||o),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function $(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Q);for(let et=0;et<R.length;et++){const rt=C[et];rt!==null&&(C[et]=null,R[et].disconnect(rt))}H=null,W=null,m.reset();for(const et in p)delete p[et];t.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,St=null;w.depth&&(St=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=w.stencil?Cr:Rr,It=w.stencil?Ar:qi);const Qt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Yi(f.textureWidth,f.textureHeight,{format:In,type:Vn,depthTexture:new Zd(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const bt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yi(d.framebufferWidth,d.framebufferHeight,{format:In,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(et){for(let rt=0;rt<et.removed.length;rt++){const bt=et.removed[rt],It=C.indexOf(bt);It>=0&&(C[It]=null,R[It].disconnect(bt))}for(let rt=0;rt<et.added.length;rt++){const bt=et.added[rt];let It=C.indexOf(bt);if(It===-1){for(let Qt=0;Qt<R.length;Qt++)if(Qt>=C.length){C.push(bt),It=Qt;break}else if(C[Qt]===null){C[Qt]=bt,It=Qt;break}if(It===-1)break}const St=R[It];St&&St.connect(bt)}}const X=new T,at=new T;function pt(et,rt,bt){X.setFromMatrixPosition(rt.matrixWorld),at.setFromMatrixPosition(bt.matrixWorld);const It=X.distanceTo(at),St=rt.projectionMatrix.elements,Qt=bt.projectionMatrix.elements,de=St[14]/(St[10]-1),E=St[14]/(St[10]+1),B=(St[9]+1)/St[5],V=(St[9]-1)/St[5],N=(St[8]-1)/St[0],G=(Qt[8]+1)/Qt[0],nt=de*N,tt=de*G,dt=It/(-N+G),Wt=dt*-N;if(rt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Wt),et.translateZ(dt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),St[10]===-1)et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const qt=de+dt,A=E+dt,y=nt-Wt,k=tt+(It-Wt),Z=B*E/A*qt,ot=V*E/A*qt;et.projectionMatrix.makePerspective(y,k,Z,ot,qt,A),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function _t(et,rt){rt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(rt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let rt=et.near,bt=et.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),D.near=M.near=b.near=rt,D.far=M.far=b.far=bt,(H!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,W=D.far),D.layers.mask=et.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;const It=et.parent,St=D.cameras;_t(D,It);for(let Qt=0;Qt<St.length;Qt++)_t(St[Qt],It);St.length===2?pt(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),Bt(et,D,It)};function Bt(et,rt,bt){bt===null?et.matrix.copy(rt.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(rt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Pr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(et){return p[et]};let Jt=null;function se(et,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){const bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let It=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let E=0;E<bt.length;E++){const B=bt[E];let V=null;if(d!==null)V=d.getViewport(B);else{const G=u.getViewSubImage(f,B);V=G.viewport,E===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let N=L[E];N===void 0&&(N=new mn,N.layers.enable(E),N.viewport=new ue,L[E]=N),N.matrix.fromArray(B.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(B.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(V.x,V.y,V.width,V.height),E===0&&(D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(N)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const E=u.getDepthInformation(bt[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let E=0;E<bt.length;E++){const B=bt[E].camera;if(B){let V=p[B];V||(V=new Jd,p[B]=V);const N=u.getCameraImage(B);V.sourceTexture=N}}}}for(let bt=0;bt<R.length;bt++){const It=C[bt],St=R[bt];It!==null&&St!==void 0&&St.update(It,rt,c||o)}Jt&&Jt(et,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const te=new uf;te.setAnimationLoop(se),this.setAnimationLoop=function(et){Jt=et},this.dispose=function(){}}}const Ii=new Gn,hy=new me;function uy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,v=w.envMapRotation;x&&(m.envMap.value=x,Ii.copy(v),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Ii)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dy(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;n.uniformBlockBinding(w,v)}function c(w,x){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));const R=x.program;n.updateUBOMapping(w,R);const C=t.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){const x=u();w.__bindingPointIndex=x;const v=i.createBuffer(),R=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=s[w.id],v=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,P=v.length;C<P;C++){const I=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,M=I.length;b<M;b++){const L=I[b];if(d(L,C,b,R)===!0){const D=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let z=0;z<H.length;z++){const $=H[z],Q=_($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,D+W,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,x,v,R){const C=w.value,P=x+"_"+v;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const I=R[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(w){const x=w.uniforms;let v=0;const R=16;for(let P=0,I=x.length;P<I;P++){const b=Array.isArray(x[P])?x[P]:[x[P]];for(let M=0,L=b.length;M<L;M++){const D=b[M],H=Array.isArray(D.value)?D.value:[D.value];for(let W=0,z=H.length;W<z;W++){const $=H[W],Q=_($),X=v%R,at=X%Q.boundary,pt=X+at;v+=at,pt!==0&&R-pt<Q.storage&&(v+=R-pt),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Q.storage}}}const C=v%R;return C>0&&(v+=R-C),w.__size=v,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class fy{constructor(t={}){const{canvas:e=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Se;let C=0,P=0,I=null,b=-1,M=null;const L=new ue,D=new ue;let H=null;const W=new zt(0);let z=0,$=e.width,Q=e.height,X=1,at=null,pt=null;const _t=new ue(0,0,$,Q),Bt=new ue(0,0,$,Q);let Jt=!1;const se=new Vc;let te=!1,et=!1;const rt=new me,bt=new T,It=new ue,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function de(){return I===null?X:1}let E=n;function B(S,O){return e.getContext(S,O)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),E===null){const O="webgl2";if(E=B(O,S),E===null)throw B(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let V,N,G,nt,tt,dt,Wt,qt,A,y,k,Z,ot,J,Dt,ft,Rt,Ct,lt,wt,Vt,Ut,vt,$t;function U(){V=new bv(E),V.init(),Ut=new ry(E,V),N=new gv(E,V,t,Ut),G=new iy(E,V),N.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),nt=new Tv(E),tt=new Wx,dt=new sy(E,V,G,tt,N,Ut,nt),Wt=new vv(v),qt=new wv(v),A=new I0(E),vt=new pv(E,A),y=new Sv(E,A,nt,vt),k=new Rv(E,y,A,nt),lt=new Av(E,N,dt),ft=new _v(tt),Z=new Gx(v,Wt,qt,V,N,vt,ft),ot=new uy(v,tt),J=new qx,Dt=new Jx(V),Ct=new fv(v,Wt,qt,G,k,d,l),Rt=new ey(v,k,N),$t=new dy(E,nt,N,G),wt=new mv(E,V,nt),Vt=new Ev(E,V,nt),nt.programs=Z.programs,v.capabilities=N,v.extensions=V,v.properties=tt,v.renderLists=J,v.shadowMap=Rt,v.state=G,v.info=nt}U();const ut=new cy(v,E);this.xr=ut,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const S=V.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=V.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize($,Q,!1))},this.getSize=function(S){return S.set($,Q)},this.setSize=function(S,O,q=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,Q=O,e.width=Math.floor(S*X),e.height=Math.floor(O*X),q===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set($*X,Q*X).floor()},this.setDrawingBufferSize=function(S,O,q){$=S,Q=O,X=q,e.width=Math.floor(S*q),e.height=Math.floor(O*q),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,O,q,Y){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,O,q,Y),G.viewport(L.copy(_t).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Bt)},this.setScissor=function(S,O,q,Y){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,O,q,Y),G.scissor(D.copy(Bt).multiplyScalar(X).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(S){G.setScissorTest(Jt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,q=!0){let Y=0;if(S){let F=!1;if(I!==null){const ht=I.texture.format;F=ht===kc||ht===Fc||ht===Oc}if(F){const ht=I.texture.type,xt=ht===Vn||ht===qi||ht===Tr||ht===Ar||ht===Dc||ht===Uc,At=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ht=At.r,Xt=At.g,Nt=At.b;xt?(g[0]=Ht,g[1]=Xt,g[2]=Nt,g[3]=Et,E.clearBufferuiv(E.COLOR,0,g)):(_[0]=Ht,_[1]=Xt,_[2]=Nt,_[3]=Et,E.clearBufferiv(E.COLOR,0,_))}else Y|=E.COLOR_BUFFER_BIT}O&&(Y|=E.DEPTH_BUFFER_BIT),q&&(Y|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ct.dispose(),J.dispose(),Dt.dispose(),tt.dispose(),Wt.dispose(),qt.dispose(),k.dispose(),vt.dispose(),$t.dispose(),Z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Dn),ut.removeEventListener("sessionend",lh),Ei.stop()};function mt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=nt.autoReset,O=Rt.enabled,q=Rt.autoUpdate,Y=Rt.needsUpdate,F=Rt.type;U(),nt.autoReset=S,Rt.enabled=O,Rt.autoUpdate=q,Rt.needsUpdate=Y,Rt.type=F}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function it(S){const O=S.target;O.removeEventListener("dispose",it),Pt(O)}function Pt(S){Yt(S),tt.remove(S)}function Yt(S){const O=tt.get(S).programs;O!==void 0&&(O.forEach(function(q){Z.releaseProgram(q)}),S.isShaderMaterial&&Z.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,q,Y,F,ht){O===null&&(O=St);const xt=F.isMesh&&F.matrixWorld.determinant()<0,At=np(S,O,q,Y,F);G.setMaterial(Y,xt);let Et=q.index,Ht=1;if(Y.wireframe===!0){if(Et=y.getWireframeAttribute(q),Et===void 0)return;Ht=2}const Xt=q.drawRange,Nt=q.attributes.position;let ne=Xt.start*Ht,ge=(Xt.start+Xt.count)*Ht;ht!==null&&(ne=Math.max(ne,ht.start*Ht),ge=Math.min(ge,(ht.start+ht.count)*Ht)),Et!==null?(ne=Math.max(ne,0),ge=Math.min(ge,Et.count)):Nt!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,Nt.count));const Le=ge-ne;if(Le<0||Le===1/0)return;vt.setup(F,Y,At,q,Et);let Te,ye=wt;if(Et!==null&&(Te=A.get(Et),ye=Vt,ye.setIndex(Te)),F.isMesh)Y.wireframe===!0?(G.setLineWidth(Y.wireframeLinewidth*de()),ye.setMode(E.LINES)):ye.setMode(E.TRIANGLES);else if(F.isLine){let Ft=Y.linewidth;Ft===void 0&&(Ft=1),G.setLineWidth(Ft*de()),F.isLineSegments?ye.setMode(E.LINES):F.isLineLoop?ye.setMode(E.LINE_LOOP):ye.setMode(E.LINE_STRIP)}else F.isPoints?ye.setMode(E.POINTS):F.isSprite&&ye.setMode(E.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))ye.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ft=F._multiDrawStarts,Ae=F._multiDrawCounts,re=F._multiDrawCount,cn=Et?A.get(Et).bytesPerElement:1,ts=tt.get(Y).currentProgram.getUniforms();for(let hn=0;hn<re;hn++)ts.setValue(E,"_gl_DrawID",hn),ye.render(Ft[hn]/cn,Ae[hn])}else if(F.isInstancedMesh)ye.renderInstances(ne,Le,F.count);else if(q.isInstancedBufferGeometry){const Ft=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,Ft);ye.renderInstances(ne,Le,Ae)}else ye.render(ne,Le)};function we(S,O,q){S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,Vr(S,O,q),S.side=bi,S.needsUpdate=!0,Vr(S,O,q),S.side=bn):Vr(S,O,q)}this.compile=function(S,O,q=null){q===null&&(q=S),p=Dt.get(q),p.init(O),x.push(p),q.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==q&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const Y=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ht=F.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){const At=ht[xt];we(At,q,F),Y.add(At)}else we(ht,q,F),Y.add(ht)}),p=x.pop(),Y},this.compileAsync=function(S,O,q=null){const Y=this.compile(S,O,q);return new Promise(F=>{function ht(){if(Y.forEach(function(xt){tt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){F(S);return}setTimeout(ht,10)}V.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ce=null;function Xn(S){ce&&ce(S)}function Dn(){Ei.stop()}function lh(){Ei.start()}const Ei=new uf;Ei.setAnimationLoop(Xn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(S){ce=S,ut.setAnimationLoop(S),S===null?Ei.stop():Ei.start()},ut.addEventListener("sessionstart",Dn),ut.addEventListener("sessionend",lh),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,I),p=Dt.get(S,x.length),p.init(O),x.push(p),rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),se.setFromProjectionMatrix(rt,zn,O.reversedDepth),et=this.localClippingEnabled,te=ft.init(this.clippingPlanes,et),m=J.get(S,w.length),m.init(),w.push(m),ut.enabled===!0&&ut.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&ba(ht,O,-1/0,v.sortObjects)}ba(S,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(at,pt),Qt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Qt&&Ct.addToRenderList(m,S),this.info.render.frame++,te===!0&&ft.beginShadows();const q=p.state.shadowsArray;Rt.render(q,S,O),te===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,F=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ht=O.cameras;if(F.length>0)for(let xt=0,At=ht.length;xt<At;xt++){const Et=ht[xt];hh(Y,F,S,Et)}Qt&&Ct.render(S);for(let xt=0,At=ht.length;xt<At;xt++){const Et=ht[xt];ch(m,S,Et,Et.viewport)}}else F.length>0&&hh(Y,F,S,O),Qt&&Ct.render(S),ch(m,S,O);I!==null&&P===0&&(dt.updateMultisampleRenderTarget(I),dt.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,O),vt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],te===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ba(S,O,q,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||se.intersectsSprite(S)){Y&&It.setFromMatrixPosition(S.matrixWorld).applyMatrix4(rt);const xt=k.update(S),At=S.material;At.visible&&m.push(S,xt,At,q,It.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||se.intersectsObject(S))){const xt=k.update(S),At=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),It.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),It.copy(xt.boundingSphere.center)),It.applyMatrix4(S.matrixWorld).applyMatrix4(rt)),Array.isArray(At)){const Et=xt.groups;for(let Ht=0,Xt=Et.length;Ht<Xt;Ht++){const Nt=Et[Ht],ne=At[Nt.materialIndex];ne&&ne.visible&&m.push(S,xt,ne,q,It.z,Nt)}}else At.visible&&m.push(S,xt,At,q,It.z,null)}}const ht=S.children;for(let xt=0,At=ht.length;xt<At;xt++)ba(ht[xt],O,q,Y)}function ch(S,O,q,Y){const F=S.opaque,ht=S.transmissive,xt=S.transparent;p.setupLightsView(q),te===!0&&ft.setGlobalState(v.clippingPlanes,q),Y&&G.viewport(L.copy(Y)),F.length>0&&Hr(F,O,q),ht.length>0&&Hr(ht,O,q),xt.length>0&&Hr(xt,O,q),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function hh(S,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Yi(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?kr:Vn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ht=p.state.transmissionRenderTarget[Y.id],xt=Y.viewport||L;ht.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);const At=v.getRenderTarget(),Et=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(W),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Qt&&Ct.render(q);const Xt=v.toneMapping;v.toneMapping=Mi;const Nt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),te===!0&&ft.setGlobalState(v.clippingPlanes,Y),Hr(S,q,Y),dt.updateMultisampleRenderTarget(ht),dt.updateRenderTargetMipmap(ht),V.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ge=0,Le=O.length;ge<Le;ge++){const Te=O[ge],ye=Te.object,Ft=Te.geometry,Ae=Te.material,re=Te.group;if(Ae.side===bn&&ye.layers.test(Y.layers)){const cn=Ae.side;Ae.side=rn,Ae.needsUpdate=!0,uh(ye,q,Y,Ft,Ae,re),Ae.side=cn,Ae.needsUpdate=!0,ne=!0}}ne===!0&&(dt.updateMultisampleRenderTarget(ht),dt.updateRenderTargetMipmap(ht))}v.setRenderTarget(At,Et,Ht),v.setClearColor(W,z),Nt!==void 0&&(Y.viewport=Nt),v.toneMapping=Xt}function Hr(S,O,q){const Y=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ht=S.length;F<ht;F++){const xt=S[F],At=xt.object,Et=xt.geometry,Ht=xt.group;let Xt=xt.material;Xt.allowOverride===!0&&Y!==null&&(Xt=Y),At.layers.test(q.layers)&&uh(At,O,q,Et,Xt,Ht)}}function uh(S,O,q,Y,F,ht){S.onBeforeRender(v,O,q,Y,F,ht),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,O,q,Y,S,ht),F.transparent===!0&&F.side===bn&&F.forceSinglePass===!1?(F.side=rn,F.needsUpdate=!0,v.renderBufferDirect(q,O,Y,F,S,ht),F.side=bi,F.needsUpdate=!0,v.renderBufferDirect(q,O,Y,F,S,ht),F.side=bn):v.renderBufferDirect(q,O,Y,F,S,ht),S.onAfterRender(v,O,q,Y,F,ht)}function Vr(S,O,q){O.isScene!==!0&&(O=St);const Y=tt.get(S),F=p.state.lights,ht=p.state.shadowsArray,xt=F.state.version,At=Z.getParameters(S,F.state,ht,O,q),Et=Z.getProgramCacheKey(At);let Ht=Y.programs;Y.environment=S.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(S.isMeshStandardMaterial?qt:Wt).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",it),Ht=new Map,Y.programs=Ht);let Xt=Ht.get(Et);if(Xt!==void 0){if(Y.currentProgram===Xt&&Y.lightsStateVersion===xt)return fh(S,At),Xt}else At.uniforms=Z.getUniforms(S),S.onBeforeCompile(At,v),Xt=Z.acquireProgram(At,Et),Ht.set(Et,Xt),Y.uniforms=At.uniforms;const Nt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Nt.clippingPlanes=ft.uniform),fh(S,At),Y.needsLights=sp(S),Y.lightsStateVersion=xt,Y.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Xt,Y.uniformsList=null,Xt}function dh(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=No.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function fh(S,O){const q=tt.get(S);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function np(S,O,q,Y,F){O.isScene!==!0&&(O=St),dt.resetTextureUnits();const ht=O.fog,xt=Y.isMeshStandardMaterial?O.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Fs,Et=(Y.isMeshStandardMaterial?qt:Wt).get(Y.envMap||xt),Ht=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,ge=!!q.morphAttributes.color;let Le=Mi;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Le=v.toneMapping);const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=Te!==void 0?Te.length:0,Ft=tt.get(Y),Ae=p.state.lights;if(te===!0&&(et===!0||S!==M)){const en=S===M&&Y.id===b;ft.setState(Y,S,en)}let re=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ae.state.version||Ft.outputColorSpace!==At||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==Et||Y.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ft.numPlanes||Ft.numIntersection!==ft.numIntersection)||Ft.vertexAlphas!==Ht||Ft.vertexTangents!==Xt||Ft.morphTargets!==Nt||Ft.morphNormals!==ne||Ft.morphColors!==ge||Ft.toneMapping!==Le||Ft.morphTargetsCount!==ye)&&(re=!0):(re=!0,Ft.__version=Y.version);let cn=Ft.currentProgram;re===!0&&(cn=Vr(Y,O,F));let ts=!1,hn=!1,qs=!1;const Re=cn.getUniforms(),xn=Ft.uniforms;if(G.useProgram(cn.program)&&(ts=!0,hn=!0,qs=!0),Y.id!==b&&(b=Y.id,hn=!0),ts||M!==S){G.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Re.setValue(E,"projectionMatrix",S.projectionMatrix),Re.setValue(E,"viewMatrix",S.matrixWorldInverse);const on=Re.map.cameraPosition;on!==void 0&&on.setValue(E,bt.setFromMatrixPosition(S.matrixWorld)),N.logarithmicDepthBuffer&&Re.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,hn=!0,qs=!0)}if(F.isSkinnedMesh){Re.setOptional(E,F,"bindMatrix"),Re.setOptional(E,F,"bindMatrixInverse");const en=F.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Re.setValue(E,"boneTexture",en.boneTexture,dt))}F.isBatchedMesh&&(Re.setOptional(E,F,"batchingTexture"),Re.setValue(E,"batchingTexture",F._matricesTexture,dt),Re.setOptional(E,F,"batchingIdTexture"),Re.setValue(E,"batchingIdTexture",F._indirectTexture,dt),Re.setOptional(E,F,"batchingColorTexture"),F._colorsTexture!==null&&Re.setValue(E,"batchingColorTexture",F._colorsTexture,dt));const yn=q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&lt.update(F,q,cn),(hn||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,Re.setValue(E,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xn.envMap.value=Et,xn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),hn&&(Re.setValue(E,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&ip(xn,qs),ht&&Y.fog===!0&&ot.refreshFogUniforms(xn,ht),ot.refreshMaterialUniforms(xn,Y,X,Q,p.state.transmissionRenderTarget[S.id]),No.upload(E,dh(Ft),xn,dt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(No.upload(E,dh(Ft),xn,dt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(E,"center",F.center),Re.setValue(E,"modelViewMatrix",F.modelViewMatrix),Re.setValue(E,"normalMatrix",F.normalMatrix),Re.setValue(E,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const en=Y.uniformsGroups;for(let on=0,Sa=en.length;on<Sa;on++){const Ti=en[on];$t.update(Ti,cn),$t.bind(Ti,cn)}}return cn}function ip(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function sp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,q){const Y=tt.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),tt.get(S.texture).__webglTexture=O,tt.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){const q=tt.get(S);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const rp=E.createFramebuffer();this.setRenderTarget=function(S,O=0,q=0){I=S,C=O,P=q;let Y=!0,F=null,ht=!1,xt=!1;if(S){const Et=tt.get(S);if(Et.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(E.FRAMEBUFFER,null),Y=!1;else if(Et.__webglFramebuffer===void 0)dt.setupRenderTarget(S);else if(Et.__hasExternalTextures)dt.rebindTextures(S,tt.get(S.texture).__webglTexture,tt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Nt=S.depthTexture;if(Et.__boundDepthTexture!==Nt){if(Nt!==null&&tt.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(S)}}const Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);const Xt=tt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?F=Xt[O][q]:F=Xt[O],ht=!0):S.samples>0&&dt.useMultisampledRTT(S)===!1?F=tt.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?F=Xt[q]:F=Xt,L.copy(S.viewport),D.copy(S.scissor),H=S.scissorTest}else L.copy(_t).multiplyScalar(X).floor(),D.copy(Bt).multiplyScalar(X).floor(),H=Jt;if(q!==0&&(F=rp),G.bindFramebuffer(E.FRAMEBUFFER,F)&&Y&&G.drawBuffers(S,F),G.viewport(L),G.scissor(D),G.setScissorTest(H),ht){const Et=tt.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,q)}else if(xt){const Et=O;for(let Ht=0;Ht<S.textures.length;Ht++){const Xt=tt.get(S.textures[Ht]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,q,Et)}}else if(S!==null&&q!==0){const Et=tt.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Et.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(S,O,q,Y,F,ht,xt,At=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){G.bindFramebuffer(E.FRAMEBUFFER,Et);try{const Ht=S.textures[At],Xt=Ht.format,Nt=Ht.type;if(!N.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&q>=0&&q<=S.height-F&&(S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+At),E.readPixels(O,q,Y,F,Ut.convert(Xt),Ut.convert(Nt),ht))}finally{const Ht=I!==null?tt.get(I).__webglFramebuffer:null;G.bindFramebuffer(E.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(S,O,q,Y,F,ht,xt,At=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et)if(O>=0&&O<=S.width-Y&&q>=0&&q<=S.height-F){G.bindFramebuffer(E.FRAMEBUFFER,Et);const Ht=S.textures[At],Xt=Ht.format,Nt=Ht.type;if(!N.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ne),E.bufferData(E.PIXEL_PACK_BUFFER,ht.byteLength,E.STREAM_READ),S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+At),E.readPixels(O,q,Y,F,Ut.convert(Xt),Ut.convert(Nt),0);const ge=I!==null?tt.get(I).__webglFramebuffer:null;G.bindFramebuffer(E.FRAMEBUFFER,ge);const Le=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await hm(E,Le,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ne),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ht),E.deleteBuffer(ne),E.deleteSync(Le),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,q=0){const Y=Math.pow(2,-q),F=Math.floor(S.image.width*Y),ht=Math.floor(S.image.height*Y),xt=O!==null?O.x:0,At=O!==null?O.y:0;dt.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,q,0,0,xt,At,F,ht),G.unbindTexture()};const op=E.createFramebuffer(),ap=E.createFramebuffer();this.copyTextureToTexture=function(S,O,q=null,Y=null,F=0,ht=null){ht===null&&(F!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=F,F=0):ht=0);let xt,At,Et,Ht,Xt,Nt,ne,ge,Le;const Te=S.isCompressedTexture?S.mipmaps[ht]:S.image;if(q!==null)xt=q.max.x-q.min.x,At=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,Xt=q.min.y,Nt=q.isBox3?q.min.z:0;else{const yn=Math.pow(2,-F);xt=Math.floor(Te.width*yn),At=Math.floor(Te.height*yn),S.isDataArrayTexture?Et=Te.depth:S.isData3DTexture?Et=Math.floor(Te.depth*yn):Et=1,Ht=0,Xt=0,Nt=0}Y!==null?(ne=Y.x,ge=Y.y,Le=Y.z):(ne=0,ge=0,Le=0);const ye=Ut.convert(O.format),Ft=Ut.convert(O.type);let Ae;O.isData3DTexture?(dt.setTexture3D(O,0),Ae=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),Ae=E.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),Ae=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);const re=E.getParameter(E.UNPACK_ROW_LENGTH),cn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ts=E.getParameter(E.UNPACK_SKIP_PIXELS),hn=E.getParameter(E.UNPACK_SKIP_ROWS),qs=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Te.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Te.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ht),E.pixelStorei(E.UNPACK_SKIP_ROWS,Xt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Nt);const Re=S.isDataArrayTexture||S.isData3DTexture,xn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const yn=tt.get(S),en=tt.get(O),on=tt.get(yn.__renderTarget),Sa=tt.get(en.__renderTarget);G.bindFramebuffer(E.READ_FRAMEBUFFER,on.__webglFramebuffer),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let Ti=0;Ti<Et;Ti++)Re&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,tt.get(S).__webglTexture,F,Nt+Ti),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,tt.get(O).__webglTexture,ht,Le+Ti)),E.blitFramebuffer(Ht,Xt,xt,At,ne,ge,xt,At,E.DEPTH_BUFFER_BIT,E.NEAREST);G.bindFramebuffer(E.READ_FRAMEBUFFER,null),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||tt.has(S)){const yn=tt.get(S),en=tt.get(O);G.bindFramebuffer(E.READ_FRAMEBUFFER,op),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,ap);for(let on=0;on<Et;on++)Re?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,yn.__webglTexture,F,Nt+on):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,yn.__webglTexture,F),xn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,en.__webglTexture,ht,Le+on):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,en.__webglTexture,ht),F!==0?E.blitFramebuffer(Ht,Xt,xt,At,ne,ge,xt,At,E.COLOR_BUFFER_BIT,E.NEAREST):xn?E.copyTexSubImage3D(Ae,ht,ne,ge,Le+on,Ht,Xt,xt,At):E.copyTexSubImage2D(Ae,ht,ne,ge,Ht,Xt,xt,At);G.bindFramebuffer(E.READ_FRAMEBUFFER,null),G.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else xn?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(Ae,ht,ne,ge,Le,xt,At,Et,ye,Ft,Te.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Ae,ht,ne,ge,Le,xt,At,Et,ye,Te.data):E.texSubImage3D(Ae,ht,ne,ge,Le,xt,At,Et,ye,Ft,Te):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ht,ne,ge,xt,At,ye,Ft,Te.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ht,ne,ge,Te.width,Te.height,ye,Te.data):E.texSubImage2D(E.TEXTURE_2D,ht,ne,ge,xt,At,ye,Ft,Te);E.pixelStorei(E.UNPACK_ROW_LENGTH,re),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,cn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ts),E.pixelStorei(E.UNPACK_SKIP_ROWS,hn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,qs),ht===0&&O.generateMipmaps&&E.generateMipmap(Ae),G.unbindTexture()},this.initRenderTarget=function(S){tt.get(S).__webglFramebuffer===void 0&&dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?dt.setTextureCube(S,0):S.isData3DTexture?dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?dt.setTexture2DArray(S,0):dt.setTexture2D(S,0),G.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,G.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const gf={value:new ue(0,0,-1,0)},_f={value:new ue(0,0,-1,0)};function ji(i){return i.onBeforeCompile=t=>{t.uniforms.uHole=gf,t.uniforms.uHole2=_f,t.uniforms.uNearFade=vf,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform vec4 uHole;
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
        }`)},i}const vf={value:0};function py(i){vf.value=i}const ir=new T;function Eu(i,t,e,n=1.2,s=1.2,r=!1){const o=r?_f:gf;if(!e){o.value.w=0;return}const a=i.getDrawingBufferSize(new st);ir.copy(e).applyMatrix4(t.matrixWorldInverse);const l=-ir.z;if(l<=n){o.value.w=0;return}ir.copy(e).project(t);const c=a.y/2/(l*Math.tan(Ne.degToRad(t.fov/2)));o.value.set((ir.x*.5+.5)*a.x,(ir.y*.5+.5)*a.y,l-n,s*c)}const Tu={type:"change"},Kc={type:"start"},xf={type:"end"},yo=new ma,Au=new gi,my=Math.cos(70*Ne.DEG2RAD),He=new T,an=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ol=1e-6;class gy extends P0{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ts.ROTATE,MIDDLE:Ts.DOLLY,RIGHT:Ts.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new gn,this._lastTargetPosition=new T,this._quat=new gn().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dc,this._sphericalDelta=new dc,this._scale=1,this._panOffset=new T,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new T,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vy.bind(this),this._onPointerDown=_y.bind(this),this._onPointerUp=xy.bind(this),this._onContextMenu=Ty.bind(this),this._onMouseWheel=wy.bind(this),this._onKeyDown=by.bind(this),this._onTouchStart=Sy.bind(this),this._onTouchMove=Ey.bind(this),this._onMouseDown=yy.bind(this),this._onMouseMove=My.bind(this),this._interceptControlDown=Ay.bind(this),this._interceptControlUp=Ry.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tu),this.update(),this.state=xe.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=He.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(yo.origin.copy(this.object.position),yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yo.direction))<my?this.object.lookAt(this.target):(Au.setFromNormalAndCoplanarPoint(this.object.up,this.target),yo.intersectPlane(Au,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ol||this._lastTargetPosition.distanceToSquared(this.target)>ol?(this.dispatchEvent(Tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function _y(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function vy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xf),this.state=xe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case Ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case Ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Kc)}function My(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wy(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(Kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xf))}function by(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Kc)}function Ey(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function Ty(i){this.enabled!==!1&&i.preventDefault()}function Ay(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ry(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const yf=["walk","rolling","helping","decorating"];function Cy(i){const t=i.ball;return[i.id,i.x,i.z,i.yaw,yf.indexOf(i.mode),i.help??0,t?[t.id,+t.r.toFixed(3),+t.x.toFixed(2),+t.z.toFixed(2),+t.q[0].toFixed(3),+t.q[1].toFixed(3),+t.q[2].toFixed(3),+t.q[3].toFixed(3)]:0]}function Py(i,t){t.x=i[1],t.z=i[2],t.yaw=i[3],t.mode=yf[i[4]]??"walk",t.help=i[5]||null;const e=i[6];t.ball=e?{id:e[0],r:e[1],x:e[2],z:e[3],q:[e[4],e[5],e[6],e[7]]}:null}const Zo=["안녕하세요","같이 굴려요","멋져요","고마워요","여기 보세요","춥네요"],Ly=10,Iy=40,Di=i=>440*Math.pow(2,(i-69)/12),Ru=[[53,57,60,64,67],[52,55,59,62,66],[50,53,57,60,64],[48,52,55,59,62]],Cu=[41,40,38,36],Mo=[72,74,76,79,81,84];class Dy{ctx=null;master;bgm;sfx;amb;noise;rollGain;rollFilter;farGain;farFilter;farPan;sizzleGain;sizzlePan;nextBeat=0;beat=0;timer=0;bgmOn=!0;sfxOn=!0;start(){if(this.ctx){this.ctx.resume();return}const t=new AudioContext;this.ctx=t;const e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=3,e.connect(t.destination),this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(e),this.bgm=t.createGain(),this.bgm.gain.value=0,this.bgm.gain.linearRampToValueAtTime(this.bgmOn?.32:0,t.currentTime+3);const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2400,this.bgm.connect(n).connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxOn?1:0,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=this.sfxOn?1:0,this.amb.connect(this.master);const s=t.sampleRate*2;this.noise=t.createBuffer(1,s,t.sampleRate);const r=this.noise.getChannelData(0);for(let o=0;o<s;o++)r[o]=Math.random()*2-1;this.startWind(),this.startRoll(),this.startSizzle(),this.startCrackle(),this.nextBeat=t.currentTime+.3,this.timer=window.setInterval(()=>this.schedule(),60)}setBgm(t){this.bgmOn=t,this.ctx&&this.bgm.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.4)}setSfx(t){this.sfxOn=t,this.ctx&&(this.sfx.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.1),this.amb.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.3))}noiseSrc(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startWind(){const t=this.ctx,e=this.noiseSrc(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=380,n.Q.value=.7;const s=t.createGain();s.gain.value=.06;const r=t.createOscillator();r.frequency.value=.06;const o=t.createGain();o.gain.value=.04,r.connect(o).connect(s.gain);const a=t.createOscillator();a.frequency.value=.11;const l=t.createGain();l.gain.value=180,a.connect(l).connect(n.frequency),e.connect(n).connect(s).connect(this.amb),e.start(),r.start(),a.start()}startCrackle(){const t=this.ctx,e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let l=0;l<e;l++)s[l]=Math.random()<9e-4?(Math.random()*2-1)*.9:(Math.random()*2-1)*.012;const r=t.createBufferSource();r.buffer=n,r.loop=!0;const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=1200;const a=t.createGain();a.gain.value=.18,r.connect(o).connect(a).connect(this.bgm),r.start()}startRoll(){const t=this.ctx,e=this.noiseSrc();this.rollFilter=t.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=700,this.rollFilter.Q.value=.8;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1800,this.rollGain=t.createGain(),this.rollGain.gain.value=0,e.connect(this.rollFilter).connect(n).connect(this.rollGain).connect(this.sfx),e.start();const s=this.noiseSrc();s.playbackRate.value=.83,this.farFilter=t.createBiquadFilter(),this.farFilter.type="bandpass",this.farFilter.frequency.value=600,this.farFilter.Q.value=.8;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=1300,this.farGain=t.createGain(),this.farGain.gain.value=0,this.farPan=t.createStereoPanner(),s.connect(this.farFilter).connect(r).connect(this.farGain).connect(this.farPan).connect(this.sfx),s.start()}startSizzle(){const t=this.ctx,e=t.sampleRate*4,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);let r=0;for(let d=0;d<e;d++)Math.random()<.004&&(r=.4+Math.random()*.6),r*=.9985,s[d]=(Math.random()*2-1)*(.06+r*.5);const o=t.createBufferSource();o.buffer=n,o.loop=!0;const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=3200,this.sizzleGain=t.createGain(),this.sizzleGain.gain.value=0,this.sizzlePan=t.createStereoPanner(),o.connect(a).connect(this.sizzleGain).connect(this.sizzlePan).connect(this.amb),o.start();const l=this.noiseSrc();l.playbackRate.value=.5;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=320,c.Q.value=3;const h=t.createOscillator();h.frequency.value=7;const u=t.createGain();u.gain.value=140,h.connect(u).connect(c.frequency);const f=t.createGain();f.gain.value=.5,l.connect(c).connect(f).connect(this.sizzleGain),l.start(),h.start()}sizzle(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;this.sizzleGain.gain.setTargetAtTime(t*t*.16,n,.3),this.sizzlePan.pan.setTargetAtTime(e,n,.3)}rollFar(t,e,n){if(!this.ctx)return;const s=this.ctx.currentTime;this.farGain.gain.setTargetAtTime(t*.4,s,.12),this.farFilter.frequency.setTargetAtTime(800-e*400,s,.2),this.farPan.pan.setTargetAtTime(n,s,.15)}roll(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;this.rollGain.gain.setTargetAtTime(t*.55,n,.08),this.rollFilter.frequency.setTargetAtTime(900-e*450,n,.2)}crunch(t=1,e=0){if(!this.ctx)return;const n=this.ctx,s=n.currentTime,r=this.noiseSrc(!1);r.playbackRate.value=.7+Math.random()*.6;const o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=1400+Math.random()*1400,o.Q.value=.9;const a=n.createGain();a.gain.setValueAtTime(0,s);const l=5+Math.floor(Math.random()*4);for(let c=0;c<l;c++){const h=s+c*.012+Math.random()*.006;a.gain.setValueAtTime(t*(.5+Math.random()*.6)*(1-c/l),h)}if(a.gain.exponentialRampToValueAtTime(1e-4,s+.14),e){const c=n.createStereoPanner();c.pan.value=e,r.connect(o).connect(a).connect(c).connect(this.sfx)}else r.connect(o).connect(a).connect(this.sfx);r.start(s,Math.random()*1.5,.16)}thump(t=.5){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(170-t*60,n),s.frequency.exponentialRampToValueAtTime(48,n+.3);const r=e.createGain();r.gain.setValueAtTime(.7,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.35),s.connect(r).connect(this.sfx),s.start(n),s.stop(n+.4);const o=this.noiseSrc(!1),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const l=e.createGain();l.gain.setValueAtTime(.5,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.25),o.connect(a).connect(l).connect(this.sfx),o.start(n,0,.3),this.crunch(.8)}pop(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(520+Math.random()*120,e),n.frequency.exponentialRampToValueAtTime(980,e+.06);const s=t.createGain();s.gain.setValueAtTime(.25,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.12),n.connect(s).connect(this.sfx),n.start(e),n.stop(e+.15)}chime(t="pet"){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t==="done"?[72,76,79,84]:[79+(Math.random()<.5?0:2),84]).forEach((r,o)=>{const a=e.createOscillator();a.type="triangle",a.frequency.value=Di(r);const l=e.createGain(),c=n+o*(t==="done"?.09:.07);l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(.16,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+1.2),a.connect(l).connect(this.sfx),a.start(c),a.stop(c+1.3)})}tick(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.frequency.value=1300;const s=t.createGain();s.gain.setValueAtTime(.06,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.04),n.connect(s).connect(this.sfx),n.start(e),n.stop(e+.05)}countBeep(t=!1){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,s=e.createOscillator();s.type="triangle",s.frequency.value=Di(t?84:76);const r=e.createGain();r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.12,n+.01),r.gain.exponentialRampToValueAtTime(1e-4,n+(t?1.4:.45)),s.connect(r).connect(this.sfx),s.start(n),s.stop(n+1.5)}twinkle(t=0,e=1){if(!this.ctx)return;const n=this.ctx,s=n.currentTime,r=Mo[t%Mo.length]+(t%12>=6?12:0);for(const[o,a]of[[1,.07],[2.01,.025]]){const l=n.createOscillator();l.type="sine",l.frequency.value=Di(r)*o;const c=n.createGain();c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(a*e,s+.008),c.gain.exponentialRampToValueAtTime(1e-4,s+1.6),l.connect(c).connect(this.sfx),l.start(s),l.stop(s+1.7)}}schedule(){const t=this.ctx,e=60/72;for(;this.nextBeat<t.currentTime+.25;)this.playBeat(this.beat,this.nextBeat,e),this.nextBeat+=e,this.beat++}playBeat(t,e,n){const s=Math.floor(t/4)%Ru.length,r=t%4,o=n*.58,a=Ru[s];if(r===0&&(this.ep(a,e,n*3.2,.11),this.bass(Cu[s],e,n*1.6),this.kick(e)),r===1&&this.ep(a.slice(1,4),e+o,n*1.2,.06),r===2&&(this.bass(Cu[s]+(Math.random()<.3?7:0),e,n*1.2),this.kick(e+o*0)),(r===1||r===3)&&this.rim(e),this.hat(e+o,.5),Math.random()<.45&&this.hat(e,.25),Math.random()<.32){const l=Mo[Math.floor(Math.random()*Mo.length)];this.bell(l,e+(Math.random()<.5?0:o),n*2)}}ep(t,e,n,s){const r=this.ctx,o=(Math.random()-.5)*8;for(const a of t){const l=Di(a),c=r.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+.015),c.gain.exponentialRampToValueAtTime(s*.35,e+.6),c.gain.exponentialRampToValueAtTime(1e-4,e+n);for(const[h,u,f]of[[1,1,"sine"],[2,.18,"sine"],[3,.05,"triangle"]]){const d=r.createOscillator();d.type=f,d.frequency.value=l*h,d.detune.value=o+(Math.random()-.5)*4;const g=r.createGain();g.gain.value=u,d.connect(g).connect(c),d.start(e),d.stop(e+n+.05)}c.connect(this.bgm)}}bass(t,e,n){const s=this.ctx,r=s.createOscillator();r.type="sine",r.frequency.value=Di(t);const o=s.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.32,e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o).connect(this.bgm),r.start(e),r.stop(e+n+.05)}bell(t,e,n){const s=this.ctx,r=s.createOscillator();r.type="triangle",r.frequency.value=Di(t);const o=s.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.05,e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o).connect(this.bgm),r.start(e),r.stop(e+n+.05)}kick(t){const e=this.ctx,n=e.createOscillator();n.frequency.setValueAtTime(110,t),n.frequency.exponentialRampToValueAtTime(42,t+.18);const s=e.createGain();s.gain.setValueAtTime(.42,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.28),n.connect(s).connect(this.bgm),n.start(t),n.stop(t+.3)}rim(t){const e=this.ctx,n=this.noiseSrc(!1),s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=1800,s.Q.value=1.2;const r=e.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.12),n.connect(s).connect(r).connect(this.bgm),n.start(t,Math.random(),.15)}hat(t,e){const n=this.ctx,s=this.noiseSrc(!1),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=7500;const o=n.createGain();o.gain.setValueAtTime(.05*e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.05),s.connect(r).connect(o).connect(this.bgm),s.start(t,Math.random(),.06)}toll(t=1){if(!this.ctx)return;const e=this.ctx,n=196,s=[[.5,.5,5],[1,.8,4],[1.2,.45,3],[1.5,.3,2.4],[2,.4,2],[2.6,.12,1.2]];for(let r=0;r<t;r++){const o=e.currentTime+.05+r*2.6;for(const[a,l,c]of s){const h=e.createOscillator();h.frequency.value=n*a;const u=e.createGain();u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(l*.07,o+.012),u.gain.exponentialRampToValueAtTime(1e-4,o+c),h.connect(u).connect(this.amb),h.start(o),h.stop(o+c+.1)}}}chirp(t=1,e=0){if(!this.ctx)return;const n=this.ctx,s=n.createStereoPanner();s.pan.value=e,s.connect(this.sfx);for(let r=0;r<6;r++){const o=n.currentTime+r*.07+Math.random()*.05,a=n.createOscillator(),l=3200+Math.random()*1800;a.frequency.setValueAtTime(l,o),a.frequency.exponentialRampToValueAtTime(l*1.5,o+.03),a.frequency.exponentialRampToValueAtTime(l*.8,o+.07);const c=n.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(.13*t,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+.08),a.connect(c).connect(s),a.start(o),a.stop(o+.1)}}hello(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime;[76,81].forEach((n,s)=>{const r=t.createOscillator();r.type="sine",r.frequency.value=Di(n);const o=t.createGain(),a=e+s*.12;o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.07,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+.9),r.connect(o).connect(this.sfx),r.start(a),r.stop(a+1)})}dispose(){clearInterval(this.timer),this.ctx?.close()}}const Uy=["시발","씨발","씨빨","ㅅㅂ","ㅆㅂ","병신","ㅂㅅ","좆","존나","ㅈㄴ","개새","새끼","썅","섹스","보지","자지","꼬추","고추","불알","야동","느금","니애미","애미","애비","창녀","걸레","한남","한녀","틀딱","급식충","일베","메갈","fuck","shit","sex","dick","pussy","cock","bitch"];function Pu(i){return i.replace(/\s+/g," ").trim()}function Hs(i){const t=i.toLowerCase().replace(/[\s.\-_*~!?,·ㆍ]/g,"");return Uy.some(e=>t.includes(e))}const Ms=.14,Jo=[.95,1.4,1.8],pc=Jo[Jo.length-1];function Ny(i){return Jo[Math.min(Jo.length-1,Math.max(0,i-1))]}const Mf=3,Qo=12,Oo=30,Oy=1,Fy=.4,ky=10,By=16,xa=6e4,wf=60*xa,zy=3*wf,bf=4*xa,Hy=24*wf,Fo=20*xa,Vy=45*xa,Gy=3,Wy=160,Xy=260,qy=45,Lu=qy-1.2,mc=[{id:"stone",label:"돌멩이",icon:"🪨"},{id:"coal",label:"숯",icon:"⬛"},{id:"button",label:"단추",icon:"🔴"},{id:"berry",label:"빨간 열매",icon:"🍒"},{id:"leaf",label:"나뭇잎",icon:"🍃"},{id:"tangerine",label:"귤",icon:"🍊"},{id:"pinecone",label:"솔방울",icon:"🌰"}],Sf=[{id:"carrot",label:"당근"},{id:"chili",label:"고추"},{id:"pinecone",label:"솔방울"},{id:"tangerine",label:"귤"},{id:null,label:"없음"}],Ef=[{id:"branch",label:"나뭇가지"},{id:"mitten",label:"벙어리장갑"},{id:"broom",label:"빗자루"},{id:null,label:"없음"}],Yy=["내림","쫙","만세"],gc=[{id:"beanie",label:"털모자",colorable:!0},{id:"bucket",label:"양동이",colorable:!1},{id:"santa",label:"산타모자",colorable:!1},{id:"pot",label:"냄비",colorable:!1},{id:"earmuffs",label:"귀마개",colorable:!0},{id:"crown",label:"왕관",colorable:!1},{id:"firstsnow",label:"첫눈 털모자",colorable:!1,firstSnow:!0},{id:null,label:"없음",colorable:!1}],Tf=[{id:"scarf",label:"목도리"},{id:"tie",label:"넥타이"},{id:"lanyard",label:"사원증"},{id:null,label:"없음"}],Af=[{id:"coffee",label:"커피",icon:"☕"},{id:"fishbread",label:"붕어빵",icon:"🐟"},{id:"laptop",label:"노트북",icon:"💻"},{id:"lightstick",label:"응원봉",icon:"🪄"},{id:"bouquet",label:"꽃다발",icon:"💐"},{id:"phone",label:"핸드폰",icon:"📱"},{id:null,label:"없음",icon:""}],Rf=[{id:"white",label:"하얀 눈"},{id:"dirty",label:"흙 섞인 눈"},{id:"coal",label:"연탄재 눈"}],Zc=[{id:"duck",label:"오리",icon:""},{id:"bear",label:"곰",icon:""},{id:"heart",label:"하트",icon:""}],je=["#e0574f","#2f4a7a","#e6b33a","#3f8a5a","#f29bb3","#f3f1ea","#2a2a2a"];function Jc(){return{rotY:0,tilt:0,snow:"white",stuck:[],nose:null,arms:null,armPose:1,hat:null,hatColor:je[0],neck:null,neckColor:je[1],held:null,name:"",sign:""}}function Cf(i,t,e,n,s,r=Date.now()){return{...Jc(),id:i,balls:[s],pos:n,maker:t,owner:e,crew:[e],pets:0,createdAt:r,meltAt:r+Fo,done:!1}}function Qc(i){const t=[];let e=i[0]*.86;t.push(e);for(let n=1;n<i.length;n++)e+=i[n-1]*.78+i[n]*.78,t.push(e);return t}function Pf(i,t){return t>i*Oy+.001?"big":t<i*Fy?"small":"ok"}const Ui=(i,t,e,n)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:n;return Math.min(e,Math.max(t,s))},mi=(i,t,e)=>t.includes(i)?i:e,Ni=i=>i.map(t=>t.id),Iu=(i,t)=>je.includes(i)?i:t,ta=(i,t)=>(typeof i=="string"?i:"").replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,t);function $y(i,t,e){if(!i||typeof i!="object")return null;const n=i,s=Array.isArray(n.stuck)?n.stuck.slice(0,Oo):[],r=[];for(const c of s){if(!c||typeof c!="object")continue;const h=c,u=mi(h.id,Ni(mc),null);if(!u)continue;const f=Math.floor(Ui(h.b,0,t-1,0)),d=Array.isArray(h.d)?h.d:[],g=[Ui(d[0],-1,1,0),Ui(d[1],-1,1,0),Ui(d[2],-1,1,1)],_=Math.hypot(...g)||1;r.push({id:u,b:f,d:[g[0]/_,g[1]/_,g[2]/_],rot:Ui(h.rot,-20,20,0)})}let o=mi(n.hat,Ni(gc),null);o==="firstsnow"&&!e&&(o=null);const a=ta(n.name,ky),l=ta(n.sign,By);return{rotY:Ui(n.rotY,-100,100,0),tilt:Ui(n.tilt,-Qo,Qo,0),snow:mi(n.snow,Ni(Rf),"white"),stuck:r,nose:mi(n.nose,Ni(Sf),null),arms:mi(n.arms,Ni(Ef),null),armPose:mi(n.armPose,[0,1,2],1),hat:o,hatColor:Iu(n.hatColor,je[0]),neck:mi(n.neck,Ni(Tf),null),neckColor:Iu(n.neckColor,je[1]),held:mi(n.held,Ni(Af),null),name:Hs(a)?"":a,sign:Hs(l)?"":l}}function ea(i){const t=Jc();for(const e of Object.keys(t))t[e]=i[e];return t}function _c(i,t){return typeof i=="number"&&typeof t=="number"&&Math.abs(i)<=Lu+.5&&Math.abs(t)<=Lu+.5}const Du=new Map;function yt(i,t){let e=Du.get(i);return e||(e=t(),Du.set(i,e)),e}const Uu=new Map;function j(i,t=.85,e=0,n){const s=`${i}|${t}|${e}|${n??""}`;let r=Uu.get(s);return r||(r=ji(new We({color:i,roughness:t,metalness:e,flatShading:!0})),n&&(r.emissive=new zt(n),r.emissiveIntensity=1.2),Uu.set(s,r)),r}function Mt(i,t){const e=new ee(i,t);return e.castShadow=!0,e.receiveShadow=!0,e}function jy(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Nu(i,t){return"#"+new zt(i).lerp(new zt("#ffffff"),t).getHexString()}const th=ji(new We({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0}));function eh(i){return yt("snow-"+i,()=>{const t=new Ee(1,2),e=t.attributes.position.count,n=new Float32Array(e*3),s=jy(i==="white"?7:i==="dirty"?13:29);for(let r=0;r<e/3;r++){const o=s();let a;if(i==="white"){const l=.9+o*.1;a=[l*.965,l*.98,l]}else if(i==="dirty")a=o<.3?[.6+o*.3,.53+o*.25,.45+o*.2]:[.88+o*.07,.86+o*.07,.82+o*.06];else{const l=.5+o*.18;a=o<.16?[.22,.21,.21]:[l,l,l*1.03]}for(let l=0;l<3;l++)n.set(a,(r*3+l)*3)}return t.setAttribute("color",new $e(n,3)),t})}function Ky(i){switch(i){case"stone":return Mt(yt("st-stone",()=>new Gc(.045,0)),j("#2d2d31",.7));case"coal":return Mt(yt("st-coal",()=>new Lt(.075,.06,.05).rotateZ(.35)),j("#17171a",.95));case"button":return Mt(yt("st-button",()=>new kt(.042,.042,.024,10).rotateX(Math.PI/2)),j("#d9534f",.5));case"berry":return Mt(yt("st-berry",()=>new Ee(.03,1)),j("#c0262d",.4));case"leaf":return Mt(yt("st-leaf",()=>new Ee(1,1).scale(.1,.026,.02)),j("#5f7a32",.8));case"tangerine":return Mt(yt("st-tang",()=>new Ee(.05,1).scale(1,1,.65)),j("#ff9b3d",.6));case"pinecone":return Mt(yt("st-pine",()=>new Be(.036,.085,6).rotateX(Math.PI/2).translate(0,0,.025)),j("#7a4f2a",.9))}}function Zy(i){switch(i){case"carrot":return Mt(yt("n-carrot",()=>new Be(.055,.3,7).rotateX(Math.PI/2).translate(0,0,.13)),j("#f07f2a",.7));case"chili":{const t=new Gt;return t.add(Mt(yt("n-chili",()=>new Be(.042,.26,6).rotateX(Math.PI/2).translate(0,0,.13)),j("#d8322b",.45))),t.add(Mt(yt("n-chili-cap",()=>new kt(.03,.045,.04,6).rotateX(Math.PI/2)),j("#3d7a2a"))),t}case"pinecone":return Mt(yt("n-pine",()=>new Be(.065,.15,7).rotateX(Math.PI/2).translate(0,0,.06)),j("#7a4f2a",.9));case"tangerine":return Mt(yt("n-tang",()=>new Ee(.075,1).translate(0,0,.03)),j("#ff9b3d",.6))}}function Jy(i,t){const e=new Gt,n=j("#5a3a26",.9),s=()=>{e.add(Mt(yt("a-main",()=>new kt(.016,.03,.82,5).translate(0,.41,0)),n));const r=Mt(yt("a-twig1",()=>new kt(.009,.015,.24,4).translate(0,.12,0)),n);r.position.y=.58,r.rotation.z=.65,e.add(r);const o=Mt(yt("a-twig2",()=>new kt(.008,.013,.18,4).translate(0,.09,0)),n);o.position.y=.7,o.rotation.z=-.55,e.add(o)};if(i==="branch")s();else if(i==="mitten"){e.add(Mt(yt("a-main",()=>new kt(.016,.03,.82,5).translate(0,.41,0)),n));const r=Mt(yt("a-mitt",()=>new Ee(.08,1).scale(1,1.25,.75)),j("#d94a4a",.95));r.position.y=.84,e.add(r);const o=Mt(yt("a-thumb",()=>new Ee(.035,0)),j("#d94a4a",.95));o.position.set(.07,.8,0),e.add(o);const a=Mt(yt("a-cuff",()=>new kt(.07,.07,.05,8)),j("#f3f1ea",1));a.position.y=.74,e.add(a)}else if(i==="broom")if(t>0){e.add(Mt(yt("a-handle",()=>new kt(.022,.022,1.2,6).translate(0,.6,0)),j("#c49152",.7)));const r=Mt(yt("a-bristle",()=>new kt(.06,.17,.36,8).translate(0,.18,0)),j("#d9b25f",1));r.position.y=1.15,e.add(r);const o=Mt(yt("a-btie",()=>new kt(.065,.065,.04,8)),j("#b33a2e",.8));o.position.y=1.2,e.add(o)}else s();return e}function Qy(i,t){const e=new Gt;switch(i){case"beanie":{e.add(Mt(yt("h-dome",()=>new Ie(.34,12,6,0,Math.PI*2,0,Math.PI/2)),j(t,.95)));const n=Mt(yt("h-band",()=>new kt(.355,.36,.11,14)),j(Nu(t,.25),.95));n.position.y=.03,e.add(n);const s=Mt(yt("h-pom",()=>new Ee(.09,1)),j(Nu(t,.6),1));s.position.y=.38,e.add(s),e.position.y=-.08;break}case"bucket":{const n=j("#8a9bb0",.4,.5);e.add(Mt(yt("h-bucket",()=>new kt(.24,.31,.36,10).translate(0,.18,0)),n));const s=Mt(yt("h-rim",()=>new En(.31,.02,5,14).rotateX(Math.PI/2)),n);e.add(s),e.rotation.z=.2,e.position.y=-.04;break}case"santa":{const n=new Gt;n.add(Mt(yt("h-santa",()=>new Be(.3,.62,10).translate(0,.31,0)),j("#d33a3a",.9)));const s=Mt(yt("h-pom",()=>new Ee(.09,1)),j("#f7f7f2",1));s.position.y=.62,n.add(s),n.rotation.z=-.38,e.add(n),e.add(Mt(yt("h-sband",()=>new En(.3,.07,6,14).rotateX(Math.PI/2)),j("#f7f7f2",1))),e.position.y=0;break}case"pot":{const n=j("#c9ccd1",.35,.7);e.add(Mt(yt("h-pot",()=>new kt(.3,.3,.22,14).translate(0,.11,0)),n));for(const s of[-1,1]){const r=Mt(yt("h-poth",()=>new Lt(.12,.04,.07)),j("#2a2a2a",.6));r.position.set(s*.35,.16,0),e.add(r)}e.position.y=-.02;break}case"earmuffs":{e.add(Mt(yt("h-muffband",()=>new En(.4,.025,5,16,Math.PI)),j("#3a3a3f",.6)));for(const n of[-1,1]){const s=Mt(yt("h-muff",()=>new Ee(.12,1).scale(.7,1,1)),j(t,1));s.position.set(n*.4,0,0),e.add(s)}e.position.y=-.2;break}case"crown":{const n=j("#f2c14e",.3,.6);e.add(Mt(yt("h-crown",()=>new kt(.22,.24,.12,8).translate(0,.06,0)),n));for(let r=0;r<8;r++){const o=r/8*Math.PI*2,a=Mt(yt("h-cspike",()=>new Be(.045,.13,4).translate(0,.065,0)),n);a.position.set(Math.cos(o)*.21,.12,Math.sin(o)*.21),e.add(a)}const s=Mt(yt("st-berry",()=>new Ee(.03,1)),j("#2f6fd6",.3,.2));s.position.set(0,.06,.235),e.add(s),e.position.y=-.02;break}case"firstsnow":{e.add(Mt(yt("h-dome",()=>new Ie(.34,12,6,0,Math.PI*2,0,Math.PI/2)),j("#cfe3ff",.9)));const s=Mt(yt("h-band",()=>new kt(.355,.36,.11,14)),j("#ffffff",.95));s.position.y=.03,e.add(s);const r=Mt(yt("h-pom",()=>new Ee(.09,1)),j("#ffffff",.6,0,"#bfe0ff"));r.position.y=.38,e.add(r);const o=new Gt;for(let a=0;a<3;a++){const l=Mt(yt("h-flake",()=>new Lt(.16,.022,.02)),j("#5b8def",.5,0,"#5b8def"));l.rotation.z=a*Math.PI/3,o.add(l)}o.position.set(0,.17,.3),o.rotation.x=-.5,e.add(o),e.position.y=-.08;break}}return e}function tM(i){const t=new Gt;switch(i){case"coffee":{t.add(Mt(yt("hd-cup",()=>new kt(.075,.058,.2,10)),j("#fbfaf6",.6)));const e=Mt(yt("hd-sleeve",()=>new kt(.077,.068,.08,10)),j("#9b6b43",.9));t.add(e);const n=Mt(yt("hd-lid",()=>new kt(.08,.08,.03,10)),j("#fbfaf6",.5));n.position.y=.11,t.add(n);break}case"fishbread":{t.add(Mt(yt("hd-fish",()=>new Ee(1,1).scale(.17,.1,.045)),j("#d9933d",.75)));const e=Mt(yt("hd-tail",()=>new Be(.08,.12,4).rotateZ(Math.PI/2).scale(1,1,.4)),j("#c98232",.75));e.position.x=-.2,t.add(e);const n=Mt(yt("hd-feye",()=>new Ee(.014,0)),j("#5a3517",.7));n.position.set(.1,.025,.045),t.add(n),t.rotation.z=.5;break}case"laptop":{const e=j("#b8bec8",.35,.5);t.add(Mt(yt("hd-lbase",()=>new Lt(.34,.02,.24)),e));const n=new Gt;n.add(Mt(yt("hd-lscr",()=>new Lt(.34,.24,.015).translate(0,.12,0)),e));const s=Mt(yt("hd-lglow",()=>new Fe(.3,.2).translate(0,.12,.009)),j("#9fd0ff",.4,0,"#7fb6ee"));n.add(s),n.position.z=-.12,n.rotation.x=-.3,t.add(n),t.rotation.y=Math.PI,t.position.y=-.05;break}case"lightstick":{t.add(Mt(yt("hd-lsh",()=>new kt(.02,.026,.24,6)),j("#2a2d36",.5)));const e=Mt(yt("hd-lsg",()=>new Ee(.075,1)),j("#ffd6f3",.3,0,"#ff7ad9"));e.position.y=.17,t.add(e);break}case"bouquet":{t.add(Mt(yt("hd-wrap",()=>new Be(.11,.28,6).rotateX(Math.PI)),j("#d8c3a5",.9)));const e=["#e0574f","#f29bb3","#f2c14e","#ffffff","#e0574f"];e.forEach((n,s)=>{const r=Mt(yt("hd-flower",()=>new Ee(.05,0)),j(n,.8)),o=s/e.length*Math.PI*2;r.position.set(Math.cos(o)*.06,.16+s%2*.03,Math.sin(o)*.06),t.add(r)});break}case"phone":{t.add(Mt(yt("hd-phone",()=>new Lt(.09,.17,.014)),j("#22252c",.4)));const e=Mt(yt("hd-pscr",()=>new Fe(.078,.15).translate(0,0,.008)),j("#cfe6ff",.4,0,"#6fa8ff"));t.add(e),t.rotation.x=-.4;break}}return t}function eM(i){const t=new Gt,e=(s,r,o)=>{const a=Mt(eh("white"),th);return a.scale.set(s,r,o),a},n=()=>Mt(yt("mold-eye",()=>new Ee(.014,0)),j("#2d2d31",.7));if(i==="duck"){const s=e(.13,.1,.17);s.position.y=.09,t.add(s);const r=e(.085,.085,.085);r.position.set(0,.21,.1),t.add(r);const o=e(.04,.02,.05);o.position.set(0,.2,.19),t.add(o);const a=e(.05,.04,.05);a.position.set(0,.15,-.15),t.add(a);for(const l of[-1,1]){const c=n();c.position.set(l*.04,.235,.165),t.add(c)}}else if(i==="bear"){const s=e(.12,.1,.11);s.position.y=.09,t.add(s);const r=e(.1,.09,.09);r.position.set(0,.24,.02),t.add(r);for(const a of[-1,1]){const l=e(.035,.035,.025);l.position.set(a*.07,.32,.01),t.add(l);const c=n();c.position.set(a*.035,.26,.105),t.add(c)}const o=Mt(yt("mold-nose",()=>new Ee(.016,0)),j("#2d2d31",.7));o.position.set(0,.23,.115),t.add(o)}else{const s=new sf;s.moveTo(0,-.12),s.bezierCurveTo(.02,-.07,.15,-.02,.15,.06),s.bezierCurveTo(.15,.13,.06,.15,0,.08),s.bezierCurveTo(-.06,.15,-.15,.13,-.15,.06),s.bezierCurveTo(-.15,-.02,-.02,-.07,0,-.12);const r=Mt(yt("mold-heart",()=>new qc(s,{depth:.06,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:6}).translate(0,0,-.03)),j("#f7f9fd",.95));r.position.y=.13,r.rotation.x=-.15,t.add(r)}return t}function al(i,t,e){const n=Ne.clamp((e-i)/t,-.95,.95),s=Math.sqrt(1-n*n);return{pos:new T(0,e,s*t),up:new T(0,s,-n)}}function nM(i){const t=document.createElement("canvas");t.width=512,t.height=220;const e=t.getContext("2d");e.fillStyle="#3b2716",e.textAlign="center",e.textBaseline="middle";const n=l=>`800 ${l}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;let s=[i],r=84;for(e.font=n(r);e.measureText(i).width>470&&r>56;)e.font=n(r-=4);if(e.measureText(i).width>470){const l=i.indexOf(" ",Math.floor(i.length/2)-3),c=l>0&&l<i.length-1?l:Math.ceil(i.length/2);for(s=[i.slice(0,c).trim(),i.slice(c).trim()],r=70,e.font=n(r);Math.max(...s.map(h=>e.measureText(h).width))>470&&r>30;)e.font=n(r-=4)}const o=r*1.12;s.forEach((l,c)=>e.fillText(l,256,110+(c-(s.length-1)/2)*o));const a=new Ke(t);return a.colorSpace=Se,a.anisotropy=4,a}function iM(i){const t=new Gt,e=j("#7a5535",.9);t.add(Mt(yt("sg-post",()=>new kt(.045,.05,1.15,5).translate(0,.575,0)),e));const n=Mt(yt("sg-board",()=>new Lt(1.15,.5,.06)),j("#c99a64",.85));n.position.y=1.08,t.add(n);const s=Mt(yt("sg-cap",()=>new Lt(1.18,.06,.1)),j("#f4f7fb",1));s.position.y=1.35,t.add(s);const r=nM(i),o=new ee(yt("sg-plane",()=>new Fe(1.08,.464)),new We({map:r,transparent:!0,roughness:1}));return o.position.set(0,1.08,.032),t.add(o),{group:t,dispose(){r.dispose(),o.material.dispose()}}}const wo=new T(0,1,0),Ou=new T(0,0,1);function sM(i){return Math.pow(i/.4,.6)}function Fu(i,t){const e=new Gt;e.position.set(i.pos[0],0,i.pos[1]),e.rotation.y=i.rotY;const n=new Gt;n.rotation.z=Ne.degToRad(i.tilt),e.add(n);const s=Qc(i.balls),r=i.balls.map((d,g)=>{const _=Mt(eh(i.snow),th);return _.scale.setScalar(d),_.position.y=s[g],t?.[g]&&_.quaternion.copy(t[g]),_.userData.ballIndex=g,n.add(_),_}),o=i.balls.length,a=o-1,l=i.balls[a],c=s[a],h=l/.4;let u=c+l;const f=[];for(const d of i.stuck){if(d.b>=o)continue;const g=i.balls[d.b],_=new T(...d.d).normalize(),m=Ky(d.id);m.scale.setScalar(sM(g)),m.position.copy(_).multiplyScalar(g*.96),m.position.y+=s[d.b],m.quaternion.setFromUnitVectors(Ou,_),m.rotateZ(d.rot),n.add(m)}if(o>=2){if(i.nose){const d=Zy(i.nose),g=new T(0,-.06,1).normalize();d.scale.setScalar(h),d.position.copy(g).multiplyScalar(l*.93),d.position.y+=c,d.quaternion.setFromUnitVectors(Ou,g),n.add(d)}if(i.arms){const d=o-2,g=i.balls[d],_=[-.6,.12,.95][i.armPose],m=i.arms==="broom"?-1:1;for(const p of[-1,1]){const w=Jy(i.arms,p);if(w.scale.setScalar(Math.max(.75,g/.6)),w.position.set(p*g*.88,s[d]+g*.22,0),w.quaternion.setFromUnitVectors(wo,new T(p*Math.cos(_),Math.sin(_),.1).normalize()),i.held&&p===m){const x=tM(i.held);x.position.y=i.arms==="mitten"?.88:.8,x.quaternion.copy(w.quaternion).invert().multiply(x.quaternion),x.position.z=.04,w.add(x)}n.add(w)}}if(i.neck){const d=c-l*.8,g=o-2,_=i.balls[g],m=s[g];if(i.neck==="scarf"){const p=new Gt;p.add(Mt(yt("nk-scarf",()=>new En(.29,.075,6,16).rotateX(Math.PI/2)),j(i.neckColor,1)));const w=Mt(yt("nk-tail",()=>new Lt(.13,.38,.05)),j(i.neckColor,1));w.position.set(.14,-.18,.27),w.rotation.set(-.25,0,.22),p.add(w),p.scale.setScalar(h),p.position.y=d,n.add(p)}else if(i.neck==="tie"){const p=d-.03*h,w=al(m,_,p),x=Mt(yt("nk-knot",()=>new Lt(.09,.08,.05)),j(i.neckColor,.6));x.scale.setScalar(h),x.position.copy(w.pos),x.quaternion.setFromUnitVectors(wo,w.up),n.add(x);const v=p-.22*h,R=al(m,_,v),C=Mt(yt("nk-blade",()=>new kt(.035,.075,.36,4).rotateY(Math.PI/4).scale(1,1,.35)),j(i.neckColor,.6));C.scale.setScalar(h),C.position.copy(R.pos),C.quaternion.setFromUnitVectors(wo,R.up.clone().negate()),n.add(C)}else{const p=Mt(yt("nk-strap",()=>new En(.28,.014,4,18).rotateX(Math.PI/2)),j(i.neckColor,.7));p.scale.setScalar(h),p.position.y=d-.02,n.add(p);const w=m+_*.3,x=al(m,_,w),v=new Gt;v.add(Mt(yt("nk-card",()=>new Lt(.17,.23,.02)),j("#fbfbf7",.6)));const R=Mt(yt("nk-cardh",()=>new Lt(.17,.06,.022)),j(i.neckColor,.6));R.position.y=.085,v.add(R);const C=Mt(yt("nk-photo",()=>new Lt(.06,.07,.023)),j("#9fb4cc",.6));C.position.y=0,v.add(C),v.scale.setScalar(Math.max(h,_/.6)),v.position.copy(x.pos).addScaledVector(new T(0,0,1),.01),v.quaternion.setFromUnitVectors(wo,x.up),n.add(v)}}if(i.hat){const d=Qy(i.hat,i.hatColor);d.scale.setScalar(h);const g=d.position.y;d.position.y=c+l*.78+g*h,n.add(d),u+=.45*h}}if(i.sign){const d=iM(i.sign);d.group.position.set(i.balls[0]+.6,0,.35),d.group.rotation.y=-.35,e.add(d.group),f.push(d.dispose)}return{root:e,body:n,balls:r,centers:s,height:u,dispose(){f.forEach(d=>d())}}}const K=i=>document.getElementById(i);let ku=0;function he(i,t=2200,e){const n=K("toast");n.textContent=i,n.classList.toggle("wish-walk-hint",e==="wish-walk-hint"),n.classList.add("on"),clearTimeout(ku),ku=window.setTimeout(()=>n.classList.remove("on"),t)}let Bu="";function rM(i,t){const e=i.map(s=>s.id+s.label).join("|");if(e===Bu)return;Bu=e;const n=K("actions");n.innerHTML="";for(const s of i){const r=document.createElement("button");r.className="act"+(s.main?" main":""),r.textContent=s.label,r.addEventListener("click",o=>{o.stopPropagation(),t(s.id)}),n.appendChild(r)}}function zu(i){const t=K("meter");i===null?t.hidden=!0:(t.hidden=!1,t.textContent=i)}const oM=[{id:"stick",label:"붙이기"},{id:"nose",label:"코"},{id:"arms",label:"팔"},{id:"held",label:"들기"},{id:"hat",label:"모자"},{id:"neck",label:"목"},{id:"snow",label:"모양"},{id:"name",label:"이름"}],Hu=Math.PI/9;class aM{constructor(t){this.game=t;const e=K("ed-tabs");for(const n of oM){const s=document.createElement("button");s.className="tab",s.textContent=n.label,s.dataset.tab=n.id,s.addEventListener("click",()=>{this.game.sound.tick(),this.tab=n.id,this.render()}),e.appendChild(s)}K("ed-close").addEventListener("click",()=>this.close()),K("ed-done").addEventListener("click",()=>this.finish())}game;ent=null;tab="stick";item="stone";signTimer=0;syncTimer=0;get isOpen(){return this.ent!==null}editingId(){return this.ent?.data.id??null}forceClose(t){this.ent&&(he(t),this.close())}sync(t=!1){const e=this.ent;if(!e)return;clearTimeout(this.syncTimer);const n=()=>this.game.net.send({t:"deco",id:e.data.id,deco:ea(e.data)});t?n():this.syncTimer=window.setTimeout(n,250)}open(t){this.ent=t,this.game.mode="decorating",this.game.closeCard(),K("editor").hidden=!1,K("hud").hidden=!0,this.game.player.group.visible=!1,this.tab=t.data.stuck.length===0?"stick":this.tab,this.render();const e=t.built.height,n=new T(t.data.pos[0],e*.55,t.data.pos[1]),s=new T(Math.sin(t.data.rotY),0,Math.cos(t.data.rotY)),r=Math.max(3.2,e*1.5+1.8),o=n.clone().add(new T(0,-.25-e*.15,0));this.game.flyTo(n.clone().addScaledVector(s,r).add(new T(0,e*.2+.3,0)),o)}close(t){this.ent&&(t||this.sync(!0),clearTimeout(this.syncTimer),this.ent=null,K("editor").hidden=!0,K("hud").hidden=!1,this.game.player.group.visible=!0,this.game.mode="walk",t?this.game.photoPose(t):this.game.returnCamera())}finish(){const t=this.ent;if(!t)return;const e=t.data;if(e.name=Pu(e.name)||`${e.maker||"익명"}의 눈사람`,e.sign=Pu(e.sign),Hs(e.name)||Hs(e.sign)){he("쓸 수 없는 말이 있어요"),this.tab="name",this.render();return}this.game.net.send({t:"finish",id:e.id,deco:ea(e)}),e.done=!0,e.createdAt=this.game.net.now(),this.game.rebuild(t),this.game.onEvent("finish"),this.game.refreshCount(),this.game.sound.chime("done");const n=new T(e.pos[0],t.built.height,e.pos[1]);this.game.fx.puff(n,30,1.6),this.game.fx.hearts(n,5),t.wobbleV=1.6,this.close(t),he(`${e.name} 완성`,2500),this.game.openCard(t)}handleClick(t){const e=this.ent;if(!e)return;const n=t.intersectObjects(e.built.balls,!1)[0];if(!n)return;this.tab!=="stick"&&(this.tab="stick",this.render());const s=e.data;if(s.stuck.length>=Oo){he(`${Oo}개까지 붙일 수 있어요`);return}const r=n.object.userData.ballIndex,o=e.built.body.worldToLocal(n.point.clone());o.y-=Qc(s.balls)[r],o.normalize(),s.stuck.push({id:this.item,b:r,d:[o.x,o.y,o.z],rot:0}),this.game.rebuild(e),this.game.sound.pop(),this.renderStickInfo(),this.sync()}render(){for(const l of K("ed-tabs").querySelectorAll(".tab"))l.classList.toggle("on",l.dataset.tab===this.tab);const t=K("ed-body");t.innerHTML="";const e=this.ent;if(!e)return;const n=e.data,s=()=>{this.game.rebuild(e),this.game.sound.pop(),this.render(),this.sync()},r=(l,c,h)=>{const u=document.createElement("div");u.className="opts";for(const f of l){const d=document.createElement("button");d.className="opt"+(f.id===c?" on":""),d.textContent=f.label,d.addEventListener("click",()=>h(f.id)),u.appendChild(d)}return u},o=(l,c)=>{const h=document.createElement("div");h.className="row",h.innerHTML='<span class="lbl">색</span>';const u=document.createElement("div");u.className="swatches";for(const f of je){const d=document.createElement("button");d.className="swatch"+(f===l?" on":""),d.style.background=f,d.addEventListener("click",()=>c(f)),u.appendChild(d)}return h.appendChild(u),h},a=l=>{const c=document.createElement("p");c.className="tip",c.textContent="2단부터 달 수 있어요",t.appendChild(c)};switch(this.tab){case"stick":{t.appendChild(r(mc,this.item,f=>{this.item=f,this.render()}));const l=document.createElement("div");l.className="row";const c=(f,d)=>{const g=document.createElement("button");g.className="small-btn",g.textContent=f,g.addEventListener("click",d),l.appendChild(g)},h=()=>n.stuck[n.stuck.length-1];c("↺ 돌리기",()=>{h()&&(h().rot+=Hu,s())}),c("↻ 돌리기",()=>{h()&&(h().rot-=Hu,s())}),c("되돌리기",()=>{n.stuck.pop(),s()}),c("모두 떼기",()=>{n.stuck=[],s()}),t.appendChild(l);const u=document.createElement("p");u.className="tip",u.id="stick-info",t.appendChild(u),this.renderStickInfo();break}case"nose":if(n.balls.length<2)return a();t.appendChild(r(Sf,n.nose,l=>{n.nose=l,s()}));break;case"arms":{if(n.balls.length<2)return a();if(t.appendChild(r(Ef,n.arms,l=>{n.arms=l,s()})),n.arms){const l=document.createElement("div");l.className="row",l.innerHTML='<span class="lbl">자세</span>',l.appendChild(r(Yy.map((c,h)=>({id:h,label:c})),n.armPose,c=>{n.armPose=c,s()})),t.appendChild(l)}break}case"hat":{if(n.balls.length<2)return a();const l=this.game.weather.firstSnow;t.appendChild(r(gc.filter(c=>!c.firstSnow||l),n.hat,c=>{n.hat=c,s()})),gc.find(c=>c.id===n.hat)?.colorable&&t.appendChild(o(n.hatColor,c=>{n.hatColor=c,s()}));break}case"held":{if(n.balls.length<2)return a();if(!n.arms){const l=document.createElement("p");l.className="tip",l.textContent="팔을 먼저 달아 주세요",t.appendChild(l);break}t.appendChild(r(Af,n.held,l=>{n.held=l,s()}));break}case"neck":if(n.balls.length<2)return a();t.appendChild(r(Tf,n.neck,l=>{n.neck=l,s()})),n.neck&&t.appendChild(o(n.neckColor,l=>{n.neckColor=l,s()}));break;case"snow":{t.appendChild(r(Rf,n.snow,d=>{n.snow=d,s()}));const l=document.createElement("div");l.className="row",l.innerHTML='<span class="lbl">기울기</span>';const c=document.createElement("input");c.type="range",c.min=String(-Qo),c.max=String(Qo),c.value=String(n.tilt),c.addEventListener("input",()=>{n.tilt=Number(c.value),e.built.body.rotation.z=Ne.degToRad(n.tilt)}),c.addEventListener("change",()=>{this.game.rebuild(e),this.sync()}),l.appendChild(c),t.appendChild(l);const h=document.createElement("div");h.className="row",h.innerHTML='<span class="lbl">방향</span>';const u=document.createElement("input");u.type="range",u.min="-180",u.max="180";const f=n.rotY;u.value="0",u.addEventListener("input",()=>{n.rotY=f+Ne.degToRad(Number(u.value)),e.built.root.rotation.y=n.rotY}),u.addEventListener("change",()=>this.sync()),h.appendChild(u),t.appendChild(h);break}case"name":{const l=(c,h,u,f,d)=>{const g=document.createElement("div");g.className="row",g.innerHTML=`<span class="lbl">${c}</span>`;const _=document.createElement("input");_.className="text-in",_.maxLength=u,_.value=h,_.placeholder=f,_.addEventListener("input",()=>d(_.value)),_.addEventListener("keydown",m=>m.stopPropagation()),g.appendChild(_),t.appendChild(g)};l("이름",n.name,10,`${n.maker||"익명"}의 눈사람`,c=>{n.name=c,this.sync()}),l("팻말",n.sign,16,"비워 둬도 돼요",c=>{n.sign=c,clearTimeout(this.signTimer),this.signTimer=window.setTimeout(()=>{this.game.rebuild(e),this.sync()},350)});break}}}renderStickInfo(){const t=document.getElementById("stick-info");if(!t||!this.ent)return;const e=mc.find(n=>n.id===this.item).label;t.textContent=`눈덩이를 눌러서 ${e} 붙이기   ${this.ent.data.stuck.length}/${Oo}`}}const Lf=!1,ze=i=>"snowman-town:"+i,lM=new Ee(1,0),cM=new We({color:"#ffffff",roughness:1,flatShading:!0});function hM(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d");t.font="52px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff7a8a",t.fillText("♥",32,36);const e=new Ke(i);return e.colorSpace=Se,e}function uM(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.5,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ke(i)}class dM{constructor(t){this.scene=t}scene;ps=[];heartMat=new Bs({map:hM(),transparent:!0,depthWrite:!1});breathTex=uM();breath(t,e){const n=new Bs({map:this.breathTex,transparent:!0,depthWrite:!1,opacity:.5}),s=new Ir(n);s.scale.setScalar(.12),s.position.copy(t),this.scene.add(s),this.ps.push({o:s,v:e.clone().multiplyScalar(.35).setY(.22),life:0,max:1.5,grav:0,s0:.12,fade:n})}puff(t,e=14,n=1){for(let s=0;s<e;s++){const r=new ee(lM,cM),o=(.04+Math.random()*.07)*n;r.scale.setScalar(o),r.position.copy(t);const a=Math.random()*Math.PI*2,l=new T(Math.cos(a),.6+Math.random()*1.2,Math.sin(a)).multiplyScalar((.8+Math.random()*1.6)*n);this.scene.add(r),this.ps.push({o:r,v:l,life:0,max:.6+Math.random()*.5,grav:5,s0:o})}}hearts(t,e=4){for(let n=0;n<e;n++){const s=new Ir(this.heartMat),r=.25+Math.random()*.15;s.scale.setScalar(r),s.position.copy(t).add(new T((Math.random()-.5)*.6,Math.random()*.3,(Math.random()-.5)*.6)),this.scene.add(s),this.ps.push({o:s,v:new T((Math.random()-.5)*.3,.9+Math.random()*.5,0),life:0,max:1.3,grav:-.2,s0:r})}}update(t){for(let e=this.ps.length-1;e>=0;e--){const n=this.ps[e];n.life+=t,n.v.y-=n.grav*t,n.o.position.addScaledVector(n.v,t),n.o.position.y<.02&&n.grav>0&&(n.o.position.y=.02,n.v.multiplyScalar(.5));const s=1-n.life/n.max;n.fade?(n.o.scale.setScalar(n.s0+(1-s)*.5),n.fade.opacity=.5*Math.max(0,s)*Math.min(1,n.life*8),n.v.multiplyScalar(1-t*1.2)):n.o.scale.setScalar(n.s0*Math.max(0,s)),n.life>=n.max&&(this.scene.remove(n.o),n.fade?.dispose(),this.ps.splice(e,1))}}}function na(i,t={}){const e=t.size??.32,n=document.createElement("canvas"),s=n.getContext("2d"),r='700 44px "Pretendard Variable", Pretendard, system-ui, sans-serif';s.font=r;const o=Math.ceil(s.measureText(i).width)+44;n.width=o,n.height=72,s.font=r,s.fillStyle=t.bg??"rgba(30,40,56,0.6)";const a=30;s.beginPath(),s.roundRect(2,4,o-4,64,a),s.fill(),s.fillStyle=t.fg??"#ffffff",s.textAlign="center",s.textBaseline="middle",s.fillText(i,o/2,38);const l=new Ke(n);l.colorSpace=Se;const c=new Ir(new Bs({map:l,depthWrite:!1,transparent:!0,sizeAttenuation:!t.fixed}));return c.scale.set(e*o/72,e,1),c.renderOrder=10,c}class If{group=new Gt;pos=new T;yaw=0;body=new Gt;legL;legR;armL;armR;label=null;phase=0;push=0;onStep=()=>{};constructor(t,e){const n=j("#f2efe6",.95),s=j("#ffd9bf",.8),r=j("#2a2d36",.8),o=(m,p)=>{const w=new ee(m,p);return w.castShadow=!0,w},a=o(new _r(.27,.28,4,10),n);a.position.y=.56,a.scale.set(1,1,.92),this.body.add(a);const l=o(new Lt(.03,.42,.02),j("#c9c3b5",.6));l.position.set(0,.56,.255),this.body.add(l);const c=o(new Ee(.31,2),s);c.position.y=1.08,this.body.add(c);const h=o(new Ie(.325,12,6,0,Math.PI*2,0,Math.PI/2),j(e,.95));h.position.y=1.12,this.body.add(h);const u=o(new kt(.33,.33,.09,14),j("#"+new zt(e).lerp(new zt("#fff"),.3).getHexString(),.95));u.position.y=1.15,this.body.add(u);const f=o(new Ee(.09,1),j("#fbfaf5",1));f.position.y=1.47,this.body.add(f);for(const m of[-1,1]){const p=o(new Ie(.035,8,6),r);p.position.set(m*.1,1.05,.285),this.body.add(p);const w=o(new ga(.05,10),j("#ff9e9e",1));w.position.set(m*.17,.99,.27),w.rotation.y=m*.45,this.body.add(w)}const d=o(new En(.2,.065,6,14).rotateX(Math.PI/2),j(e,1));d.position.y=.84,this.body.add(d);const g=new _r(.085,.14,3,8).translate(0,-.12,0);this.legL=o(g,r),this.legR=o(g,r),this.legL.position.set(-.11,.27,0),this.legR.position.set(.11,.27,0);const _=new _r(.07,.2,3,8).translate(0,-.15,0);this.armL=o(_,n),this.armR=o(_,n),this.armL.position.set(-.3,.72,0),this.armR.position.set(.3,.72,0),this.armL.rotation.z=-.25,this.armR.rotation.z=.25,this.body.add(this.legL,this.legR,this.armL,this.armR),this.group.add(this.body),this.setName(t)}setName(t){this.label&&(this.group.remove(this.label),this.label.material.map?.dispose(),this.label.material.dispose()),this.label=na(t,{size:.042,fixed:!0}),this.label.position.y=1.85,this.group.add(this.label)}setLabelVisible(t){this.label&&(this.label.visible=t)}animate(t,e,n){if(this.push+=((n?1:0)-this.push)*Math.min(1,t*8),e>.05){const o=Math.sin(this.phase);this.phase+=t*(5+e*2.6);const a=Math.sin(this.phase);Math.sign(o)!==Math.sign(a)&&this.onStep(a>0?1:-1)}else this.phase+=(Math.round(this.phase/Math.PI)*Math.PI-this.phase)*Math.min(1,t*10);const s=Math.sin(this.phase)*Math.min(1,e/2);this.legL.rotation.x=s*.7,this.legR.rotation.x=-s*.7;const r=s*.6*(1-this.push);this.armL.rotation.x=-r-this.push*1.35,this.armR.rotation.x=r-this.push*1.35,this.body.position.y=Math.abs(Math.sin(this.phase))*.05*Math.min(1,e),this.body.rotation.x=this.push*.18,this.group.position.copy(this.pos),this.group.rotation.y=this.yaw}}class fM{constructor(t,e){this.scene=t,this.state=e,this.model=new If(e.name,e.hat),this.model.pos.set(e.x,0,e.z),this.model.yaw=e.yaw,this.lastPos.copy(this.model.pos),t.add(this.model.group)}scene;model;state;ball=null;ballQ=new gn;bubble=null;bubbleT=0;lastPos=new T;breathT=1+Math.random()*3;rollLevel=0;get ballPos(){return this.ball?this.ball.position:null}get ballR(){return this.state.ball?.r??0}react(t){this.clearBubble(),this.bubble=na(t,{size:.36,bg:"rgba(255,255,255,0.94)",fg:"#1e2838"}),this.bubble.position.y=2.5,this.model.group.add(this.bubble),this.bubbleT=2.4}clearBubble(){this.bubble&&(this.model.group.remove(this.bubble),this.bubble.material.map?.dispose(),this.bubble.material.dispose(),this.bubble=null)}update(t,e){const n=this.state,s=1-Math.exp(-t*10),r=new T(n.x,0,n.z);r.distanceTo(this.model.pos)>6?this.model.pos.copy(r):this.model.pos.lerp(r,s);let o=n.yaw-this.model.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.model.yaw+=o*s;const a=this.model.pos.distanceTo(this.lastPos)/Math.max(t,1e-4);this.lastPos.copy(this.model.pos);const l=n.mode==="rolling"||n.mode==="helping";if(this.model.animate(t,a,l),n.ball){this.ball||(this.ball=new ee(eh("white"),th),this.ball.castShadow=this.ball.receiveShadow=!0,this.ball.position.set(n.ball.x,n.ball.r*.86,n.ball.z),this.ballQ.fromArray(n.ball.q),this.ball.quaternion.copy(this.ballQ),this.scene.add(this.ball));const c=this.ball.position.clone();this.ball.position.x+=(n.ball.x-this.ball.position.x)*s,this.ball.position.z+=(n.ball.z-this.ball.position.z)*s,this.ball.position.y=n.ball.r*.86;const h=this.ball.scale.x;this.ball.scale.setScalar(h+(n.ball.r-h)*s),this.ballQ.fromArray(n.ball.q),this.ball.quaternion.slerp(this.ballQ,s);const u=Math.hypot(this.ball.position.x-c.x,this.ball.position.z-c.z);this.rollLevel=Math.min(1,u/Math.max(t,1e-4)/2.5),u>.002&&e(this.ball.position.x,this.ball.position.z,n.ball.r,u)}else this.rollLevel=0,this.ball&&(this.scene.remove(this.ball),this.ball=null);this.bubble&&(this.bubbleT-=t,this.bubble.position.y=2.5+Math.max(0,.3-(2.4-this.bubbleT)),this.bubbleT<=0&&this.clearBubble())}dispose(){this.clearBubble(),this.scene.remove(this.model.group),this.ball&&this.scene.remove(this.ball)}}const Ot=45,wn=3,Cs=8,Ue=384;let Ve=2048,ei=Ve/(Ot*2),Un=ei/17;function vc(i,t){return Math.abs(i)<wn||Math.abs(t)<wn||Math.hypot(i,t)<Cs}class pM{snow=new Float32Array(Ue*Ue).fill(1);mask=new Uint8Array(Ue*Ue).fill(1);texture;canvas=document.createElement("canvas");ctx;base=document.createElement("canvas");regenT=0;dirty=!1;uploadT=0;constructor(t=!1){Ve=t?1024:2048,ei=Ve/(Ot*2),Un=ei/17,this.canvas.width=this.canvas.height=Ve,this.base.width=this.base.height=Ve,this.ctx=this.canvas.getContext("2d"),this.drawBase(),this.ctx.drawImage(this.base,0,0);for(let e=0;e<Ue;e++)for(let n=0;n<Ue;n++){const s=(n+.5)/Ue*Ot*2-Ot,r=(e+.5)/Ue*Ot*2-Ot;vc(s,r)&&(this.mask[e*Ue+n]=0,this.snow[e*Ue+n]=0)}this.texture=new Ke(this.canvas),this.texture.colorSpace=Se,this.texture.anisotropy=8}drawBase(){const t=this.base.getContext("2d");t.fillStyle="#f5f8fd",t.fillRect(0,0,Ve,Ve);for(let a=0;a<2e4;a++){const l=Math.random()*Ve,c=Math.random()*Ve,h=(Math.random()*3+.5)*Un;t.fillStyle=Math.random()<.5?"rgba(200,214,235,0.25)":"rgba(255,255,255,0.7)",t.beginPath(),t.arc(l,c,h,0,Math.PI*2),t.fill()}const e=document.createElement("canvas");e.width=e.height=16;const n=e.getContext("2d");n.fillStyle="#b9b3ab",n.fillRect(0,0,16,16),n.fillStyle="#c4beb5",n.fillRect(0,0,8,8),n.fillRect(8,8,8,8),n.strokeStyle="rgba(120,112,104,0.45)",n.lineWidth=1,n.strokeRect(.5,.5,8,8),n.strokeRect(8.5,8.5,8,8);const s=Ve/2,r=wn*ei,o=t.createPattern(e,"repeat");o.setTransform(new DOMMatrix().scale(Un*1.15)),t.fillStyle=o,t.fillRect(s-r,0,r*2,Ve),t.fillRect(0,s-r,Ve,r*2),t.beginPath(),t.arc(s,s,Cs*ei,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(150,140,128,0.9)",t.lineWidth=5*Un,t.beginPath(),t.arc(s,s,(Cs-.25)*ei,0,Math.PI*2),t.stroke(),t.lineWidth=2*Un,t.beginPath(),t.arc(s,s,4*ei,0,Math.PI*2),t.stroke();for(let a=0;a<4200;a++){const l=Math.random()*Ve,c=Math.random()<.5?-1:1,h=s+c*(r-Math.random()*Math.random()*14*Un),u=Math.random()<.5,f=u?l:h,d=u?h:l,g=(f/Ve-.5)*Ot*2,_=(d/Ve-.5)*Ot*2;Math.hypot(g,_)<Cs-.4||(t.fillStyle="rgba(246,249,253,0.85)",t.beginPath(),t.arc(f,d,(Math.random()*5+2)*Un,0,Math.PI*2),t.fill())}for(let a=0;a<16e3;a++){const l=Math.random()*Ot*2-Ot,c=Math.random()*Ot*2-Ot;vc(l,c)&&(t.fillStyle="rgba(250,252,255,0.5)",t.beginPath(),t.arc((l/(Ot*2)+.5)*Ve,(c/(Ot*2)+.5)*Ve,(Math.random()*3+.8)*Un,0,Math.PI*2),t.fill())}}cell(t,e){const n=Math.floor((t+Ot)/(Ot*2)*Ue),s=Math.floor((e+Ot)/(Ot*2)*Ue);return n<0||s<0||n>=Ue||s>=Ue?-1:s*Ue+n}sample(t,e){const n=this.cell(t,e);return n<0?0:this.snow[n]}dig(t,e,n,s){const r=Math.max(1,Math.ceil(n/(Ot*2)*Ue)),o=Math.floor((t+Ot)/(Ot*2)*Ue),a=Math.floor((e+Ot)/(Ot*2)*Ue);let l=0,c=0;for(let d=a-r;d<=a+r;d++)for(let g=o-r;g<=o+r;g++){if(g<0||d<0||g>=Ue||d>=Ue||(g-o)**2+(d-a)**2>r*r)continue;const m=d*Ue+g,p=Math.min(this.snow[m],s);this.snow[m]-=p,l+=p,c++}const[h,u]=this.toPx(t,e),f=this.ctx.createRadialGradient(h,u,0,h,u,n*ei);return f.addColorStop(0,`rgba(150,158,172,${.2*s*4})`),f.addColorStop(.7,`rgba(170,178,192,${.14*s*4})`),f.addColorStop(1,"rgba(190,198,212,0)"),this.ctx.fillStyle=f,this.ctx.beginPath(),this.ctx.arc(h,u,n*ei,0,Math.PI*2),this.ctx.fill(),this.dirty=!0,c?l/c/s:0}footprint(t,e,n,s){if(this.sample(t,e)<.2)return;const[r,o]=this.toPx(t+Math.cos(n)*.1*s,e-Math.sin(n)*.1*s);this.ctx.save(),this.ctx.translate(r,o),this.ctx.rotate(-n),this.ctx.fillStyle="rgba(160,172,192,0.35)",this.ctx.beginPath(),this.ctx.ellipse(0,0,1.6*Un,2.6*Un,0,0,Math.PI*2),this.ctx.fill(),this.ctx.restore(),this.dirty=!0}toPx(t,e){return[(t+Ot)/(Ot*2)*Ve,(e+Ot)/(Ot*2)*Ve]}update(t){if(this.regenT+=t,this.regenT>1.2){this.regenT=0,this.ctx.globalAlpha=.035,this.ctx.drawImage(this.base,0,0),this.ctx.globalAlpha=1;for(let e=0;e<this.snow.length;e++)this.mask[e]&&(this.snow[e]=Math.min(1,this.snow[e]+.035));this.dirty=!0}this.uploadT+=t,this.dirty&&this.uploadT>1/15&&(this.texture.needsUpdate=!0,this.dirty=!1,this.uploadT=0)}}const Qe={facades:[],warm:ji(new We({color:"#f3d9a4",roughness:.5,emissive:"#ffb95e",emissiveIntensity:.3,flatShading:!0})),bulbs:[]},Or=()=>j("#f4f7fc",1),Pn='"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif';function be(i,t,e=!0){const n=new ee(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function Ps(i){const t=new Ke(i);return t.colorSpace=Se,t.anisotropy=4,t}function Ls(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}const mM=["약국","화장품","환전","노래방","분식","카페","칼국수","호떡","안경","사진관","꽃집","만화방","빵집","치킨","문구","서점","떡볶이","설렁탕","당구장","양말","군밤","만두","찻집","레코드","우동","돈까스","미용실","한복","기념품","젤리"],bo=[["#d4553f","#ffffff"],["#1f3b73","#ffe9a8"],["#f2c230","#2a2118"],["#2f6b4f","#ffffff"],["#ffffff","#d4553f"],["#22252d","#ffd166"],["#e98aa6","#ffffff"],["#f08a2c","#ffffff"],["#3a8fb7","#ffffff"]],Vu=["#d9cfc2","#c9c4bd","#e2d6c4","#bfb8b0","#d3c3b0","#c4ccd4","#b9a898","#e6dfd4","#a9a39c"];function gM(i,t,e,n,s=mM){const r=new Gt,o=26,a=Math.round(i*o),l=Math.round(t*o),[c,h]=Ls(a,l),[u,f]=Ls(a,l),d=Vu[Math.floor(n()*Vu.length)];h.fillStyle=d,h.fillRect(0,0,a,l),f.fillStyle="#000",f.fillRect(0,0,a,l),h.strokeStyle="rgba(0,0,0,0.06)",h.lineWidth=1;for(let D=0;D<l;D+=9)h.beginPath(),h.moveTo(0,D),h.lineTo(a,D),h.stroke();const g=D=>{D(h,!1),D(f,!0)},_=D=>l-D*o,m=3.1,p=["#ffe1a6","#ffd38a","#fff0cf","#ffe8c0"][Math.floor(n()*4)];g(D=>{D.fillStyle=p,D.fillRect(8,_(m-.3),a-16,(m-.55)*o)}),h.fillStyle="rgba(60,45,30,0.85)";const w=Math.max(2,Math.round(i/2.4));for(let D=0;D<=w;D++)h.fillRect(8+(a-16)/w*D-2,_(m-.3),4,(m-.55)*o);f.fillStyle="#000";for(let D=0;D<=w;D++)f.fillRect(8+(a-16)/w*D-2,_(m-.3),4,(m-.55)*o);h.fillStyle="rgba(120,80,40,0.35)",h.fillRect(8,_(1),a-16,.75*o),f.fillStyle="rgba(0,0,0,0.35)",f.fillRect(8,_(1),a-16,.75*o),h.fillStyle="#5a5148",h.fillRect(0,_(.25),a,.25*o);const x=(D,H,W,z=6,$=a-12)=>{const[Q,X]=bo[Math.floor(n()*bo.length)];g(at=>{at.fillStyle=Q,at.fillRect(z,H,$,W),at.fillStyle=X,at.textAlign="center",at.textBaseline="middle";let pt=W*.74;at.font=`900 ${pt}px ${Pn}`;const _t=at.measureText(D).width;_t>$*.84&&(pt*=$*.84/_t,at.font=`900 ${pt}px ${Pn}`),at.fillText(D,z+$/2,H+W/2+pt*.04)})},v=()=>s[Math.floor(n()*s.length)];x(v(),_(m+1.15),1.15*o);const R=Math.max(1,Math.floor((t-m-1.6)/2.9)),C=Math.max(2,Math.round(i/2.1));for(let D=0;D<R;D++){const H=m+1.6+D*2.9;if(n()<.3&&D<2){x(`${D+2}층 ${v()}`,_(H+1.9),1.5*o,10,a-20);continue}for(let W=0;W<C;W++){const z=(a-20)/C,$=10+z*W+z*.14,Q=_(H+1.9);h.fillStyle="rgba(70,88,112,0.75)",h.fillRect($,Q,z*.72,1.5*o),h.fillStyle="rgba(255,255,255,0.5)",h.fillRect($,Q+1.5*o,z*.72,3),n()<.5&&(f.fillStyle=n()<.75?"#ffcf86":"#d4e6ff",f.fillRect($,Q,z*.72,1.5*o))}}const P=ji(new We({map:Ps(c),emissiveMap:Ps(u),emissive:"#ffffff",emissiveIntensity:.2,roughness:.85}));Qe.facades.push(P);const I=j(d,.9);r.add(be(new Lt(i,t,e).translate(0,t/2,-e/2-.02),I)),r.add(be(new Fe(i,t).translate(0,t/2,0),P,!1)),r.add(be(new Lt(i+.2,.3,e+.2).translate(0,t+.15,-e/2),Or(),!1));const b=j(["#b8433a","#2f5d86","#3f6b52","#c98a2b","#6b4a8a"][Math.floor(n()*5)],.9),M=be(new Lt(i-.4,.12,1.1).translate(0,0,.5),b);M.position.y=m+.05,M.rotation.x=.28,r.add(M);const L=be(new Lt(i-.5,.1,1).translate(0,.1,.48),Or(),!1);if(L.position.y=m+.05,L.rotation.x=.28,r.add(L),t>9&&n()<.75){const D=v(),H=Math.min(t-m-2.4,1+D.length*1.05),[W,z]=Ls(64,Math.round(64*H/.9)),[$,Q]=bo[Math.floor(n()*bo.length)];z.fillStyle=$,z.fillRect(0,0,W.width,W.height),z.fillStyle=Q,z.textAlign="center",z.textBaseline="middle",z.font=`900 46px ${Pn}`,[...D].forEach((Bt,Jt)=>z.fillText(Bt,32,W.height/D.length*(Jt+.5)+2));const X=Ps(W),at=ji(new We({map:X,emissiveMap:X,emissive:"#ffffff",emissiveIntensity:.2,roughness:.6}));Qe.facades.push(at);const pt=j("#2c2f36",.7),_t=new Gt;_t.add(be(new Lt(.2,H,.9),pt,!1));for(const Bt of[-1,1])_t.add(be(new Fe(.9,H).rotateY(Bt*Math.PI/2).translate(Bt*.105,0,0),at,!1));_t.position.set((n()<.5?-1:1)*(i/2-.5),m+1.6+H/2,.62),r.add(_t)}return r}function _M(i,t){const e=new Gt,n=j("#b9bec6",.4,.5),s=j("#8a5f3e",.9);e.add(be(new Lt(2.3,.85,1.2).translate(0,.55,0),s)),e.add(be(new Lt(2.4,.08,1.3).translate(0,1,0),n));for(const f of[-.9,.9])e.add(be(new kt(.2,.2,.1,10).rotateZ(Math.PI/2).translate(f,.2,.55),j("#2a2d36",.8)));for(const f of[-1.1,1.1])for(const d of[-.6,.6])e.add(be(new kt(.03,.03,1.5,5).translate(f,1.75,d),n));const r=j(t,.9),o=be(new Be(1.95,.7,4).rotateY(Math.PI/4).scale(1,1,.68).translate(0,2.85,0),r);e.add(o),e.add(be(new Be(1.6,.45,4).rotateY(Math.PI/4).scale(1,1,.68).translate(0,3.08,0),Or(),!1)),e.add(be(new Lt(2.7,.35,.05).translate(0,2.4,.9),r,!1));const[a,l]=Ls(256,64);l.fillStyle="#fff6e4",l.fillRect(0,0,256,64),l.fillStyle="#b8332a",l.font=`900 44px ${Pn}`,l.textAlign="center",l.textBaseline="middle",l.fillText(i,128,34);const c=Ps(a),h=new We({map:c,emissiveMap:c,emissive:"#ffffff",emissiveIntensity:.2,roughness:.9});Qe.facades.push(h);const u=new ee(new Fe(1.5,.38),h);u.position.set(0,2.4,.93),e.add(u);for(const f of[-.7,0,.7])e.add(be(new Ie(.09,6,5).translate(f,2.3,.2),Qe.warm,!1));return e.add(be(new kt(.32,.32,.3,10).translate(-.6,1.19,0),n)),e.add(be(new Lt(.9,.12,.6).translate(.55,1.1,0),j("#3a3d44",.6,.3))),e}function Gu(i){const t=new Gt,e=j("#2f3540",.5,.4);for(const l of[-1,1])t.add(be(new kt(.22,.3,5.6,8).translate(l*4.4,2.8,0),e)),t.add(be(new Ie(.3,8,6).translate(l*4.4,5.75,0),Qe.warm,!1));const[n,s]=Ls(512,96);s.fillStyle="#b8332a",s.fillRect(0,0,512,96),s.strokeStyle="#ffe9a8",s.lineWidth=5,s.strokeRect(7,7,498,82),s.fillStyle="#fff6e4",s.font=`900 58px ${Pn}`,s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,51);const r=Ps(n),o=ji(new We({map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.2,roughness:.7}));Qe.facades.push(o);const a=be(new Lt(8.8,1.5,.3),[e,e,e,e,o,o]);return a.position.y=5,t.add(a),t.add(be(new Lt(9,.16,.5).translate(0,5.83,0),Or(),!1)),t}class vM{group=new Gt;c;x;t;flakes=[];time=0;acc=0;top=null;constructor(){const t=this.group;t.add(be(new Lt(30,21,10).translate(0,10.5,-5),j("#d8d0c4",.9))),t.add(be(new Lt(31,.8,10.6).translate(0,21.3,-5),j("#bfb6a8",.9))),t.add(be(new Lt(31.2,.3,10.8).translate(0,21.85,-5),Or(),!1));for(let n=0;n<7;n++)t.add(be(new Lt(2.6,3.4,.15).translate(-12.3+n*4.1,2.2,.03),Qe.warm,!1));[this.c,this.x]=Ls(384,224),this.t=Ps(this.c);for(let n=0;n<70;n++)this.flakes.push(Math.random()*384,Math.random()*224,.6+Math.random()*1.6);const e=new ee(new Fe(26,15),new ai({map:this.t,toneMapped:!1}));e.position.set(0,12.6,.08),t.add(e),t.add(be(new Lt(26.8,15.8,.2).translate(0,12.6,-.05),j("#22252d",.6))),this.draw()}update(t){this.time+=t,this.acc+=t,!(this.acc<1/12)&&(this.acc=0,this.draw())}draw(){const{x:t,c:e}=this,n=t.createLinearGradient(0,0,0,e.height);n.addColorStop(0,"#0e1a3d"),n.addColorStop(1,"#3a2a5c"),t.fillStyle=n,t.fillRect(0,0,e.width,e.height),t.fillStyle="#e9effa",t.beginPath(),t.ellipse(120,250,260,70,0,0,Math.PI*2),t.ellipse(320,262,220,70,0,0,Math.PI*2),t.fill();const s=Math.sin(this.time*1.6)*2;t.fillStyle="#ffffff",t.beginPath(),t.arc(292,172,26,0,Math.PI*2),t.arc(292,136+s,18,0,Math.PI*2),t.fill(),t.fillStyle="#f08a2c",t.fillRect(292,134+s,14,4),t.fillStyle="#22252d",t.fillRect(284,128+s,4,4),t.fillRect(296,128+s,4,4),t.textAlign="left",t.textBaseline="middle";const r=this.top&&this.time%14>7?this.top:null;if(r){t.font=`700 22px ${Pn}`,t.fillStyle="#ffd98a",t.fillText("지금 가장 멋진 눈사람",34,52),t.fillStyle="#fff6e4";let o=50;t.font=`900 ${o}px ${Pn}`;const a=t.measureText(r.name).width;a>225&&(o*=225/a,t.font=`900 ${o}px ${Pn}`),t.fillText(r.name,34,98),t.font=`700 22px ${Pn}`,t.fillStyle="rgba(255,246,228,0.85)",t.fillText(`${r.maker}  멋져요 ${r.pets}`,36,142)}else t.fillStyle="#fff6e4",t.font=`900 62px ${Pn}`,t.fillText("2027",34,84),t.font=`700 26px ${Pn}`,t.fillStyle="#ffd98a",t.fillText("보신각 새해맞이",38,134);t.fillStyle="rgba(255,255,255,0.9)";for(let o=0;o<this.flakes.length;o+=3)this.flakes[o+1]+=this.flakes[o+2]*2.2,this.flakes[o]+=Math.sin(this.time+o)*.6,this.flakes[o+1]>e.height&&(this.flakes[o+1]=-4),t.beginPath(),t.arc(this.flakes[o],this.flakes[o+1],this.flakes[o+2]*1.3,0,Math.PI*2),t.fill();this.t.needsUpdate=!0}}function xM(i,t,e,n){const s=[];for(let r=0;r<=n;r++){const o=r/n,a=i.clone().lerp(t,o);a.y-=Math.sin(o*Math.PI)*e,s.push(a)}return s}const Ki=()=>j("#f4f7fc",1);function ie(i,t,e=!0){const n=new ee(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function yM(){const i=new Gt,t=j("#c8382e",.6);return i.add(ie(new kt(.1,.14,.7,8).translate(0,.35,0),j("#2f3540",.6))),i.add(ie(new Lt(.62,.7,.5).translate(0,1.05,0),t)),i.add(ie(new kt(.31,.31,.5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).translate(0,1.4,0),t)),i.add(ie(new Lt(.4,.05,.02).translate(0,1.2,.26),j("#2a1a18",.8),!1)),i.add(ie(new Lt(.66,.1,.54).translate(0,1.74,0),Ki(),!1)),i}function MM(i){const t=new Gt;t.add(ie(new Lt(1.1,1.9,.8).translate(0,.95,0),j(i,.5,.2))),t.add(ie(new Lt(.86,1,.05).translate(-.02,1.25,.4),Qe.warm,!1));const e=["#d4553f","#f2c230","#3a8fb7","#2f6b4f","#ffffff","#f08a2c"];for(let n=0;n<12;n++)t.add(ie(new Lt(.1,.2,.03).translate(-.36+n%6*.135,1.5-Math.floor(n/6)*.42,.43),j(e[n%6],.5),!1));return t.add(ie(new Lt(.7,.18,.05).translate(0,.35,.4),j("#22252d",.6),!1)),t.add(ie(new Lt(1.16,.14,.86).translate(0,1.97,0),Ki(),!1)),t}function wM(i){const t=new Gt,e=j(i,.5,.3),n=j("#22252d",.8);for(const r of[-.5,.5])t.add(ie(new En(.32,.035,5,14).translate(r,.35,0),n));const s=(r,o,a,l,c=e)=>{const h=Math.hypot(a-r,l-o),u=ie(new kt(.025,.025,h,5),c);u.position.set((r+a)/2,(o+l)/2,0),u.rotation.z=Math.atan2(l-o,a-r)-Math.PI/2,t.add(u)};return s(-.5,.35,-.15,.78),s(-.15,.78,.38,.78),s(-.5,.35,.05,.35),s(.05,.35,.38,.78),s(.05,.35,-.15,.78),s(.5,.35,.38,.95),t.add(ie(new Lt(.05,.04,.46).translate(.38,.97,0),n)),t.add(ie(new Lt(.24,.06,.12).translate(-.17,.84,0),n)),t.add(ie(new Lt(.26,.05,.14).translate(-.17,.9,0),Ki(),!1)),t.add(ie(new Lt(.32,.22,.3).translate(.62,.86,0),j("#8a6a4a",.9))),t.add(ie(new Lt(.3,.08,.28).translate(.62,.98,0),Ki(),!1)),t.rotation.z=.06,t}function bM(){const i=new Gt;return i.add(ie(new kt(.34,.26,.5,8).translate(0,.25,0),j("#9a6a4c",.9))),i.add(ie(new Be(.42,1,7).translate(0,1,0),j("#2d6a4a",.95))),i.add(ie(new Be(.26,.5,7).translate(0,1.32,0),Ki(),!1)),i.add(ie(new kt(.33,.33,.06,8).translate(0,.52,0),Ki(),!1)),i}function SM(i){const t=new Gt,e=document.createElement("canvas");e.width=128,e.height=192;const n=e.getContext("2d");n.fillStyle="#2c3a33",n.fillRect(0,0,128,192),n.strokeStyle="#9a6a4c",n.lineWidth=10,n.strokeRect(5,5,118,182),n.fillStyle="#f5f1e4",n.textAlign="center",n.textBaseline="middle",n.font='800 30px "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',i.split(`
`).forEach((o,a,l)=>n.fillText(o,64,96+(a-(l.length-1)/2)*40));const s=new Ke(e);s.colorSpace=Se;const r=new We({map:s,roughness:.9});for(const o of[-1,1]){const a=new ee(new Fe(.6,.9),r);a.position.set(0,.5,o*.14),a.rotation.x=-o*.28,o<0&&(a.rotation.y=Math.PI),a.castShadow=!0,t.add(a)}return t.add(ie(new Lt(.62,.05,.1).translate(0,.96,0),Ki(),!1)),t}class EM{group=new Gt;head=new Gt;tail;t=Math.random()*10;constructor(t="#e2964a"){const e=j(t,.95),n=j("#f6ead8",.95);this.group.add(ie(new Ie(.2,8,6).scale(1,.85,1.35).translate(0,.17,0),e)),this.group.add(ie(new Ie(.12,6,5).scale(1,.8,1).translate(0,.12,.2),n)),this.head.add(ie(new Ie(.15,8,6).scale(1.1,.95,1),e));for(const s of[-1,1])this.head.add(ie(new Be(.055,.11,4).translate(s*.09,.15,0),e)),this.head.add(ie(new Ie(.02,5,4).translate(s*.06,.02,.135),j("#22252d",.4),!1));this.head.add(ie(new Ie(.018,5,4).translate(0,-.03,.15),j("#e98aa6",.6),!1)),this.head.position.set(0,.4,.2),this.group.add(this.head),this.tail=ie(new kt(.03,.04,.4,5).translate(0,.2,0),e),this.tail.position.set(0,.08,-.24),this.tail.rotation.x=-1.1,this.group.add(this.tail)}update(t,e){this.t+=t,this.tail.rotation.z=Math.sin(this.t*1.4)*.5;const n=this.group.worldToLocal(e.clone().setY(.4)),r=n.length()<7?Ne.clamp(Math.atan2(n.x,n.z),-1.3,1.3):Math.sin(this.t*.3)*.4;this.head.rotation.y+=(r-this.head.rotation.y)*Math.min(1,t*4),this.head.rotation.z=Math.sin(this.t*.7)*.05}}class TM{constructor(t,e=6){this.spots=t;const n=j("#8a6446",.95),s=j("#e9dcc6",.95),r=j("#3a2c22",.9),o=t[0];for(let a=0;a<e;a++){const l=new Gt;l.add(ie(new Ie(.09,6,5).scale(1,.9,1.3).translate(0,.1,0),n)),l.add(ie(new Ie(.07,6,5).scale(1,.8,1.1).translate(0,.07,.03),s,!1)),l.add(ie(new Ie(.06,6,5).translate(0,.19,.08),n)),l.add(ie(new Be(.018,.05,4).rotateX(Math.PI/2).translate(0,.185,.15),r,!1)),l.add(ie(new Lt(.03,.01,.12).translate(0,.1,-.15),r,!1));const c=[-1,1].map(u=>{const f=ie(new Lt(.14,.012,.1).translate(u*.07,0,0),r,!1);return f.position.set(u*.05,.13,0),f.visible=!1,l.add(f),f}),h=o.clone().add(new T((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4));l.position.copy(h),l.rotation.y=Math.random()*6,this.group.add(l),this.birds.push({o:l,wings:c,home:h,t:Math.random()*3,hop:0,fly:null})}}spots;group=new Gt;birds=[];onFlush=()=>{};update(t,e){let n=null;for(const s of this.birds)if(!s.fly)for(const r of e)Math.hypot(r.x-s.o.position.x,r.z-s.o.position.z)<3.2&&(n=r);if(n){let s=this.spots[0],r=-1;for(const a of this.spots){const l=Math.min(...e.map(c=>Math.hypot(c.x-a.x,c.z-a.z)));l>r&&(r=l,s=a)}let o=!1;for(const a of this.birds){if(a.fly)continue;o=!0;const l=s.clone().add(new T((Math.random()-.5)*2.6,0,(Math.random()-.5)*2.6));a.fly={from:a.o.position.clone(),to:l,t:-Math.random()*.25,dur:1.6+a.o.position.distanceTo(l)/9}}o&&this.onFlush(this.birds[0].o.position)}for(const s of this.birds){if(s.fly){const r=s.fly;r.t+=t;const o=Ne.clamp(r.t/r.dur,0,1),a=o*o*(3-2*o);s.o.position.lerpVectors(r.from,r.to,a),s.o.position.y=Math.sin(Math.PI*a)*(3+r.dur),s.o.rotation.y=Math.atan2(r.to.x-r.from.x,r.to.z-r.from.z);const l=Math.sin(r.t*34)*.9;s.wings[0].visible=s.wings[1].visible=!0,s.wings[0].rotation.z=l,s.wings[1].rotation.z=-l,o>=1&&(s.fly=null,s.home.copy(r.to),s.wings[0].visible=s.wings[1].visible=!1);continue}if(s.t-=t,s.t<=0){s.t=.6+Math.random()*2.4,s.hop=.22,s.o.rotation.y+=(Math.random()-.5)*2;const r=new T(Math.sin(s.o.rotation.y),0,Math.cos(s.o.rotation.y)).multiplyScalar(.18);s.o.position.clone().add(r).distanceTo(s.home)<1.6&&s.o.position.add(r)}s.hop=Math.max(0,s.hop-t),s.o.position.y=Math.sin(s.hop/.22*Math.PI)*.07,s.o.rotation.x=s.hop>0?0:Math.max(0,Math.sin(s.t*9))*.5}}}const ia=Date.UTC(2026,11,31,15,0,0),Wu=Date.UTC(2026,11,24,15,0,0),Fr=(i,t)=>t>Wu&&i<Wu,Df=48*36e5,xc=[1.6,4.15,6.7],Vs=7.8,AM=Vs+.5,ws=.9,ll=4.6,RM=14,yc=4.2,CM=4.5;function Mc(i,t){const e=t>1?Math.min(.45,RM/(t-1)):0;return AM+i*e}function nh(i){return i?Mc(i-1,i)+ws+1.6:Vs+1.1}function wc(i){return nh(i)+yc+CM}const PM=4.5,Wi=5.65,LM=7.1,ko=j("#aeb2bc",.95),sr=j("#874a3b",.85),dr=j("#474b53",.8),Oi=j("#38665a",.85),rr=j("#dfc6a3",.95),Bo=j("#f4f7fc",1),IM=j("#a77e48",.48,.45),sa=j("#c8a45e",.65,.35),bc=j("#6f4936",.9);function ni(i,t,e=!0){const n=new ee(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function _e(i,t,e,n,s,r,o,a){const l=ni(new Lt(s,r,o),a);return l.position.set(t,e,n),i.add(l),l}function ra(i,t,e,n,s){const r=e.clone().sub(t),o=ni(new kt(n,n,r.length(),6),s,!1);o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new T(0,1,0),r.normalize()),i.add(o)}function Xu(i,t,e,n,s){const r=[0,.18,.45,.75,1],o=12;for(let a=0;a<4;a++){const l=(h,u,f=0)=>{const d=1-h,g=e*.5*d+.8*h,_=n*.5*d+.18*h,m=u*2-1,p=a===0?m*g:a===1?g:a===2?-m*g:-g,w=a===0?_:a===1?-m*_:a===2?-_:m*_;return new T(p,t+s*(.25*h+.75*h*h)+.28*Math.pow(Math.abs(m),3)*Math.pow(1-h,3)+f,w)},c=(h,u,f)=>{const d=[],g=[u,...r.filter(p=>p>u)];for(let p=0;p<g.length-1;p++)for(let w=0;w<o;w++){const x=l(g[p],w/o,h),v=l(g[p],(w+1)/o,h),R=l(g[p+1],w/o,h),C=l(g[p+1],(w+1)/o,h);for(const P of[x,v,R,v,C,R])d.push(P.x,P.y,P.z)}const _=new Pe;_.setAttribute("position",new le(d,3)),_.computeVertexNormals();const m=ni(_,f);i.add(m)};dr.side=bn,Bo.side=bn,c(0,0,dr),c(.055,.16,Bo);for(let h=0;h<=o;h++)ra(i,l(0,h/o,-.01),l(.23,h/o,.012),.045,dr)}_e(i,0,t+s+.03,0,1.75,.15,.44,dr),_e(i,0,t+s+.13,0,1.55,.09,.35,Bo)}function DM(i){const e=[];for(let n=0;n<12;n++){const s=n*Math.PI*2/12,r=(n+1)*Math.PI*2/12,o=Math.cos(s)*Wi,a=Math.sin(s)*Wi,l=Math.cos(r)*Wi,c=Math.sin(r)*Wi;_e(i,o,.16,a,.46,.32,.46,ko),_e(i,o,1.62,a,.15,2.85,.15,bc),_e(i,o,3.03,a,.34,.13,.34,dr),_e(i,o,3.12,a,.27,.07,.27,Bo),_e(i,o,2.68,a,.31,.36,.31,Qe.warm),ra(i,new T(o,2.94,a),new T(l,2.94,c),.035,sa),ra(i,new T(o,2.18,a),new T(l,2.18,c),.025,sa),e.push({x:o,z:a,r:.23})}return e}function UM(){const i=new Gt;i.name="bosingak",_e(i,0,.2,0,6.5,.4,5.7,ko),_e(i,0,.46,0,6.08,.15,5.3,rr);for(let f=0;f<3;f++)_e(i,0,.08+f*.14,2.78-f*.22,2.5,.16+f*.12,.4,ko);for(const f of[-2.66,0,2.66])for(const d of[-2.3,2.3])f===0&&d===2.3||(_e(i,f,.62,d,.48,.3,.48,ko),_e(i,f,2.61,d,.31,3.8,.31,sr),_e(i,f,4.38,d,.48,.18,.48,Oi),_e(i,f,4.54,d,.63,.15,.63,rr));for(const f of[-2.3,2.3]){_e(i,0,4.56,f,5.8,.26,.35,sr),_e(i,0,4.78,f,6.25,.19,.45,Oi);for(let d=-5;d<=5;d++)_e(i,d*.52,4.82,f,.18,.27,.51,rr)}for(const f of[-2.66,2.66])_e(i,f,4.66,0,.38,.3,4.8,Oi);const t=new Gt;t.name="bosingak-bell",t.position.set(0,2.8,0),i.add(t);const e=[[.48,1.72],[.67,1.62],[.79,1.35],[.9,.78],[1.08,.25],[1.17,.07],[1.17,0],[1.03,0]],n=ni(new Yc(e.slice().reverse().map(([f,d])=>new st(f,d)),24),IM);n.position.y=1.03-2.8,t.add(n);for(const f of[1.14,1.48,2.35]){const d=ni(new En(f<1.2?1.14:f<1.6?1.01:.74,.045,6,24),sa);d.rotation.x=Math.PI/2,d.position.y=f-2.8,t.add(d)}_e(i,0,3.55,0,.19,1.65,.19,bc);const s=new Gt;s.name="bosingak-striker",s.position.set(0,3.62,2.24),i.add(s);const r=ni(new kt(.2,.2,2,10),bc);r.rotation.x=Math.PI/2,r.position.set(0,-1.8,0),s.add(r);const o=ni(new kt(.22,.22,.16,10),sa);o.rotation.x=Math.PI/2,o.position.set(0,-1.8,-.97),s.add(o);for(const f of[-.62,.62])ra(s,new T(0,0,f),new T(0,-1.8,f),.035,rr),_e(s,0,-.02,f,.23,.13,.14,Oi);_e(i,0,3.64,2.24,.38,.17,1.65,sr);const a=new Ko("#ffc77b",0,4,2);a.name="bosingak-impact",a.position.set(0,1.9,1),i.add(a),Xu(i,4.95,7.5,6.5,1.35),_e(i,0,6.06,0,4.65,.25,3.9,sr);for(const f of[-2.03,2.03])for(const d of[-1.67,1.67])_e(i,f,6.86,d,.25,1.5,.25,sr);for(const f of[-1.67,1.67]){_e(i,0,6.15,f,4.3,.18,.21,Oi),_e(i,0,7.45,f,4.52,.22,.33,Oi);for(let d=-4;d<=4;d++)d!==0&&_e(i,d*.43,6.53,f,.09,.58,.1,rr);_e(i,0,6.8,f,2.9,.85,.1,Qe.warm)}for(const f of[-2.03,2.03])_e(i,f,7.42,0,.33,.23,3.7,Oi);Xu(i,7.55,5.35,4.6,1.6);const l=document.createElement("canvas");l.width=768,l.height=256;const c=l.getContext("2d");c.fillStyle="#18312d",c.fillRect(0,0,768,256),c.strokeStyle="#b29a68",c.lineWidth=12,c.strokeRect(16,16,736,224),c.fillStyle="#f1ddb0",c.font="bold 111px sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("보 신 각",384,128);const h=new Ke(l);h.colorSpace=Se;for(const f of[-2.57,2.57]){const d=ni(new Fe(2.8,.93),new ai({map:h}));d.position.set(0,4.25,f),d.rotation.y=f<0?Math.PI:0,i.add(d)}const u=ni(new _a(.3),new ai({color:"#fce1a0"}),!1);return u.name="tree-star",u.position.y=9.46,i.add(u),i}function NM(i){let t=0,e=0,n=0;for(const s of xc){const r=i-s;r>=-1.15&&r<-.45?t=-.23*Math.sin((r+1.15)/.7*Math.PI/2):r>=-.45&&r<0?t=-.23+.46*(.5-.5*Math.cos(Math.PI*(r+.45)/.45)):r>=0&&r<1.12&&(t=.23*Math.exp(-r*4)*Math.cos(r*8),e=.033*Math.exp(-r*4)*Math.sin(r*24),n=Math.exp(-r*10))}return{swing:t,vibration:e,flash:n}}function qu(i,t){const e=NM(t),n=i.getObjectByName("bosingak-striker"),s=i.getObjectByName("bosingak-bell"),r=i.getObjectByName("bosingak-impact");n&&(n.rotation.x=e.swing),s&&(s.rotation.x=e.vibration),r instanceof Ko&&(r.intensity=e.flash*5)}const Xi=j("#c9c5bf",.9),oa=j("#f4f7fc",1),xi=j("#536175",.55,.35),Yu=j("#7895ad",.5,.25),OM=j("#344758",.8),yr=j("#263f72",.8);function Me(i,t,e,n,s,r,o,a,l=!0){const c=new ee(new Lt(s,r,o),a);return c.position.set(t,e,n),c.castShadow=l,c.receiveShadow=!0,i.add(c),c}function So(i,t,e,n,s,r,o,a){const l=new ee(new kt(1,1,r,20),a);return l.scale.set(s/2,1,o/2),l.position.set(t,e,n),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Is(i,t,e,n,s,r,o,a,l="#28496e",c="#fdf8ed"){const h=document.createElement("canvas");h.width=512,h.height=160;const u=h.getContext("2d");u.fillStyle=l,u.fillRect(0,0,512,160),u.textAlign="center",u.textBaseline="middle",u.fillStyle=c,u.font="bold 60px sans-serif",u.fillText(t,256,e?58:80),e&&(u.font="bold 30px sans-serif",u.fillText(e,256,116));const f=new Ke(h);f.colorSpace=Se;const d=new We({map:f,emissiveMap:f,emissive:"#ffffff",emissiveIntensity:.4,roughness:.8});Qe.facades.push(d);const g=new ee(new Fe(o,a),d);return g.position.set(n,s,r),i.add(g),g}function FM(){const i=new Gt;i.name="jongno-tower",Me(i,0,1.6,0,22,3.2,17,Xi),Me(i,0,15.5,0,17,26,13,Yu);for(const r of[-6.5,0,6.5])Me(i,r,22.5,0,1.65,39,10.8,xi),Me(i,r,22.5,6.8,1.65,39,.3,Xi);const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d");e.fillStyle="#526b86",e.fillRect(0,0,256,512);for(let r=8;r<512;r+=22)for(let o=5;o<256;o+=24)e.fillStyle=(o*7+r*13)%19<6?"#d2a971":"#8098ac",e.fillRect(o,r,18,15);const n=new Ke(t);n.colorSpace=Se;const s=new We({map:n,emissiveMap:n,emissive:"#ffffff",emissiveIntensity:.45,roughness:.65});Qe.facades.push(s);for(const r of[-6.6,6.6]){const o=new ee(new Fe(16.8,26),s);o.position.set(0,15.5,r),o.rotation.y=r<0?Math.PI:0,i.add(o)}So(i,0,39.7,0,23,1.4,16,xi),So(i,0,41.7,0,22,2.7,15,Yu),So(i,0,43.2,0,23.5,.65,16.2,Xi),So(i,0,43.64,0,22.8,.24,15.5,oa);for(let r=0;r<20;r++){const o=r/20*Math.PI*2,a=Me(i,Math.cos(o)*10.5,41.7,Math.sin(o)*7.2,.13,2.7,.13,xi,!1);a.rotation.y=-o}return Is(i,"종로타워","JONGNO",0,4.2,8.6,8,1.6),i}function $u(i){const t=new Gt;t.name="jonggak-entrance-"+i,Me(t,0,.08,0,3.6,.16,4.3,Xi),Me(t,0,.19,-.25,2.8,.1,3.65,OM);for(let n=0;n<7;n++)Me(t,0,.22,-1.75+n*.46,2.66,.045,.2,Xi,!1);for(const n of[-1.57,1.57])Me(t,n,.57,0,.16,1.05,4.1,xi),Me(t,n,1.14,0,.18,.16,4.1,oa,!1),Me(t,n,1.9,-1.72,.15,2.75,.15,xi),Me(t,n,1.9,1.72,.15,2.75,.15,xi),Me(t,n,2.98,0,.18,.13,4,xi);Me(t,0,3.17,0,3.52,.2,4.15,yr),Me(t,0,3.32,0,3.45,.12,4,oa,!1),Me(t,0,2.95,1.82,3.34,.7,.15,yr),Is(t,"① 종각역",`Jonggak  ${i}번 출구`,0,2.95,1.91,3.32,.7);const e=Is(t,"① 종각역",`Jonggak  ${i}`,0,2.95,-1.91,3.32,.7);return e.rotation.y=Math.PI,t}function kM(){const i=new Gt;return i.name="jongno-wayfinding",Me(i,0,.2,0,.4,.4,.4,Xi),Me(i,0,1.65,0,.1,3.2,.1,xi),Me(i,0,2.78,0,2.75,.52,.1,yr),Is(i,"광화문 ←","종로",0,2.78,.06,2.74,.52),Me(i,.45,2.12,0,2.8,.52,.1,yr),Is(i,"인사동 →","종로2가",.45,2.12,.06,2.78,.52),Me(i,0,1.46,0,2.05,.44,.1,yr),Is(i,"청계천 ↓","",0,1.46,.06,2.04,.44),i}function BM(i){const t=new Gt;t.name="jongno-avenue";const e=j("#737883",.98),n=j("#e5e2d9",1),s=j("#e6c378",1);for(const r of[-1,1]){const o=r*(i+17);Me(t,o,-.004,0,34,.012,13,e,!1);for(let a=4;a<33;a+=5)for(const l of[-3.3,3.3])Me(t,r*(i+a),.012,l,2.5,.012,.1,n,!1);for(const a of[-.2,.2])Me(t,o,.012,a,34,.012,.11,s,!1);for(let a=0;a<8;a++)Me(t,r*(i+1.8),.013,(a-3.5)*1.34,2.4,.012,.74,n,!1);for(const a of[-6.7,6.7])Me(t,o,.08,a,34,.16,.32,Xi,!1),Me(t,o,.18,a,34,.05,.14,oa,!1)}return t}const zM=new zt("#7fb6ee"),ju=new zt("#f6e6dc"),Eo={top:"#0a1230",horizon:"#2b3564",sun:"#b4c6ff",sunI:.55,sky:"#4a5a94",ground:"#aab8dc",hemiI:.72,night:1},Ku={top:"#7fb6ee",horizon:"#f6e6dc",sun:"#ffe0bd",sunI:2.3,sky:"#d6e8ff",ground:"#ffffff",hemiI:1.25,night:0},To=[{h:0,...Eo},{h:5.6,...Eo},{h:6.8,top:"#5d7fc4",horizon:"#ffc4a6",sun:"#ffb78a",sunI:1.1,sky:"#b9c6ee",ground:"#ffe9de",hemiI:.9,night:.35},{h:8,top:"#8fbfee",horizon:"#ffdcc8",sun:"#ffd6ae",sunI:1.9,sky:"#d6e8ff",ground:"#ffffff",hemiI:1.15,night:0},{h:10,...Ku},{h:15.3,...Ku},{h:16.6,top:"#7d9ad6",horizon:"#ffd0a8",sun:"#ffc690",sunI:2.1,sky:"#f1ebf0",ground:"#fff6ef",hemiI:1.15,night:.05},{h:17.4,top:"#4c5fa6",horizon:"#ffae86",sun:"#ffa774",sunI:1.6,sky:"#eadbe2",ground:"#fff0e8",hemiI:1,night:.4},{h:18.4,top:"#17214b",horizon:"#5d5385",sun:"#c7b4ff",sunI:.55,sky:"#56619a",ground:"#b9bfdc",hemiI:.65,night:.9},{h:19.2,...Eo},{h:24,...Eo}],HM=new zt,VM=new zt;function or(i,t,e,n){return n.copy(HM.set(i)).lerp(VM.set(t),e)}function Uf(){const i=new URLSearchParams(location.search).get("hour");if(i!==null&&!Number.isNaN(Number(i)))return(Number(i)%24+24)%24;const t=new Date;return(t.getUTCHours()+9+t.getUTCMinutes()/60)%24}function GM(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ge(i,t,e=!0){const n=new ee(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const WM=["종로서점","금은방","시계수리","빈대떡","한지공방","종각다방","국밥","인쇄소","낙원악기","사진관","설렁탕","칼국수","족발","문구","오래된 책방","찻집","전통과자","안경","국수집","광화문 약방","만두","한복","레코드","종로 포차","전집","백반","수선집","도장","떡집","붕어빵"],zr=()=>j("#f4f7fc",1);function XM(i,t){const e=new Gt;e.add(Ge(new kt(.12,.18,.9,5).translate(0,.45,0),j("#6b4a33",.9)));const n=["#2f5e45","#376b4f","#2b5741"],s=3;for(let r=0;r<s;r++){const o=1.25-r*.32,a=1.35-r*.18,l=.7+r*.75,c=Ge(new Be(o,a,7).translate(0,a/2,0),j(n[r%3],.95));c.position.y=l,c.rotation.y=t()*3,e.add(c);const h=Ge(new Be(o*.72,a*.55,7).translate(0,a*.55/2,0),zr());h.position.y=l+a*.48,h.rotation.y=c.rotation.y,e.add(h)}return e.scale.setScalar(i),e}function qM(i,t){const e=new Gt,n=j("#5d4434",.95);e.add(Ge(new kt(.1,.2,2.6,6).translate(0,1.3,0),n));for(let s=0;s<5;s++){const r=.9+t()*.8,o=Ge(new kt(.03,.07,r,5).translate(0,r/2,0),n);o.position.y=1.4+t()*1.1,o.rotation.set((t()-.5)*.4,t()*Math.PI*2,.6+t()*.5,"YXZ"),e.add(o)}return e.scale.setScalar(i),e}function YM(){const i=new Gt,t=j("#2f3540",.5,.4);i.add(Ge(new kt(.06,.09,3.2,6).translate(0,1.6,0),t));const e=Ge(new kt(.16,.26,.42,6).translate(0,3.35,0),Of);return i.add(e),i.add(Ge(new Be(.34,.25,6).translate(0,3.68,0),t)),i.add(Ge(new Be(.3,.12,6).translate(0,3.82,0),zr(),!1)),i}function Zu(){const i=new Gt,t=j("#a8774e",.85),e=j("#33363d",.5,.4);for(let n=0;n<3;n++)i.add(Ge(new Lt(1.8,.06,.14).translate(0,.48,-.18+n*.18),t));for(let n=0;n<2;n++)i.add(Ge(new Lt(1.8,.14,.05).translate(0,.72+n*.18,-.3),t));for(const n of[-.75,.75])i.add(Ge(new Lt(.06,.5,.5).translate(n,.25,-.05),e));return i.add(Ge(new Lt(1.7,.05,.42).translate(0,.535,-.02),zr(),!1)),i}const Nf=[],Of=ji(new We({color:"#fff1c9",roughness:.4,emissive:"#ffd88a",emissiveIntensity:.6,flatShading:!0}));function $M(i,t,e,n,s){const r=new Gt,o=document.createElement("canvas");o.width=64,o.height=128;const a=o.getContext("2d"),l=document.createElement("canvas");l.width=64,l.height=128;const c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,64,128),a.fillStyle=n,a.fillRect(0,0,64,128);for(let g=6;g<128;g+=12)for(let _=4;_<64;_+=12){const m=s()<.45;a.fillStyle="rgba(80,100,130,0.55)",a.fillRect(_,g,7,6),m&&(c.fillStyle=s()<.8?"#ffd28a":"#cfe3ff",c.fillRect(_,g,7,6))}const h=[Math.max(1,Math.round(i/5)),Math.max(1,Math.round(t/10))],u=g=>{const _=new Ke(g);return _.colorSpace=Se,_.wrapS=_.wrapT=Go,_.repeat.set(h[0],h[1]),_},f=new We({map:u(o),emissiveMap:u(l),emissive:"#ffffff",emissiveIntensity:0,roughness:.9});Nf.push(f);const d=new ee(new Lt(i,t,e).translate(0,t/2,0),f);return r.add(d),r.add(Ge(new Lt(i+.3,.35,e+.3).translate(0,t+.17,0),zr(),!1)),r}function jM(){const i=new Gt,t=new ee(new Ee(1,1).scale(38,14,30),j("#5d7f6a",1));t.position.y=-2,i.add(t);const e=new ee(new Ee(1,1).scale(30,12.2,23),zr());e.position.y=.4,i.add(e);const n=j("#eef0f2",.5);return i.add(Ge(new kt(.9,1.4,16,8).translate(0,18,0),n,!1)),i.add(Ge(new kt(3.4,2.6,3.2,10).translate(0,26.5,0),j("#d9dde3",.4))),i.add(Ge(new kt(2.2,3.4,1.2,10).translate(0,28.7,0),n,!1)),i.add(Ge(new kt(.25,.5,9,6).translate(0,33.5,0),j("#d0463c",.6),!1)),i}class KM{colliders=[];stalls=[];ground;sun;hemi;skyTop=zM.clone();skyBottom=ju.clone();lampLights=[];stars;media=new vM;cats=[];sparrows=[];pools;steam;steamBase=[];heavy=!1;flakeCount=1800;flakeSpeed=1;night=0;flakes;flakeData;t=0;constructor(t,e,n=!1){const s=GM(42),r=new ee(new Ie(400,24,12),new li({side:rn,depthWrite:!1,fog:!1,uniforms:{top:{value:this.skyTop},bottom:{value:this.skyBottom}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bottom; varying vec3 vP;
          void main(){ float h = clamp(vP.y*1.6+0.05,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0);
          #include <colorspace_fragment>
          }`}));r.renderOrder=-1,t.add(r),t.fog=new $o(ju.clone().lerp(new zt("#ffffff"),.2),70,240),this.hemi=new b0("#d6e8ff","#ffffff",1.25),t.add(this.hemi),this.sun=new T0("#ffe0bd",2.3),this.sun.position.set(-22,20,14),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(n?1024:2048,n?1024:2048);const o=this.sun.shadow.camera;o.left=o.bottom=-Ot-2,o.right=o.top=Ot+2,o.near=1,o.far=140,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.ground=new ee(new Fe(Ot*2,Ot*2).rotateX(-Math.PI/2),new We({map:e.texture,roughness:.92})),this.ground.receiveShadow=!0,t.add(this.ground);const a=new ee(new Fe(600,600).rotateX(-Math.PI/2),new We({color:"#eef2f8",roughness:1}));a.position.y=-.02,a.receiveShadow=!0,t.add(a);const l=new We({color:"#c2bcb3",roughness:.95});for(const[E,B,V,N]of[[0,-Ot-9,wn*2,18],[0,Ot+14,wn*2,28],[-Ot-9,0,18,wn*2],[Ot+9,0,18,wn*2]]){const G=new ee(new Fe(V,N).rotateX(-Math.PI/2),l);G.position.set(E,-.01,B),G.receiveShadow=!0,t.add(G)}const c=(E,B,V,N)=>{E.position.set(B,0,V),t.add(E),N>0&&this.colliders.push({x:B,z:V,r:N})},h=(E,B,V)=>{for(let N=0;N<6.28;N+=.8)if(vc(E+Math.cos(N)*V,B+Math.sin(N)*V))return!1;return!this.colliders.some(N=>Math.hypot(N.x-E,N.z-B)<N.r+V+.6)};c(UM(),0,0,PM);const u=new Gt;t.add(u),this.colliders.push(...DM(u));for(const E of[-2.8,2.8]){const B=new Ko("#ffd5a0",0,15,1.3);B.position.set(0,4,E),t.add(B),this.lampLights.push(B)}const f=[],d=wn+.7;let g=0;for(const E of[-38,-25,-12,12,25,38])for(const B of[0,1]){const V=[];for(const N of[-1,1]){const G=B===0?N*d:E,nt=B===0?E:N*d,tt=YM();tt.scale.setScalar(1.3),c(tt,G,nt,.3),V.push(new T(G,4.6,nt))}if(f.push(...xM(V[0],V[1],.45,12)),g++%(n?6:3)===0){const N=new Ko("#ffcf8a",0,17,1.3);N.position.set(B===0?0:E,4.2,B===0?E:0),t.add(N),this.lampLights.push(N)}}const _=new ai({color:"#ffffff"});Qe.bulbs.push(_);const m=new mr(new Ie(.06,5,4),_,f.length),p=new De,w=["#ffd98a","#ffe9c2","#ffc46b"];f.forEach((E,B)=>{p.position.copy(E),p.updateMatrix(),m.setMatrixAt(B,p.matrix),m.setColorAt(B,new zt(w[B%3]))}),m.frustumCulled=!1,t.add(m);const x=[["호떡","#d4553f",-d-1.5,-19,Math.PI/2],["어묵","#e07b2c",d+1.5,-32,-Math.PI/2],["붕어빵","#d4553f",-22,d+1.4,Math.PI],["군밤","#c0482f",19,-d-1.4,0],["떡볶이","#e07b2c",-d-1.5,21,Math.PI/2],["군고구마","#c0482f",33,d+1.4,Math.PI],["닭꼬치","#d4553f",-35,-d-1.4,0]];for(const[E,B,V,N,G]of x){const nt=_M(E,B);nt.rotation.y=G,c(nt,V,N,1.45),this.stalls.push(new T(V,0,N));for(let tt=0;tt<7;tt++)this.steamBase.push(V-Math.cos(G)*.6,N+Math.sin(G)*.6,s())}const v=new Float32Array(this.steamBase.length/3*3),R=new Pe;R.setAttribute("position",new $e(v,3));const C=document.createElement("canvas");C.width=C.height=64;const P=C.getContext("2d"),I=P.createRadialGradient(32,32,0,32,32,32);I.addColorStop(0,"rgba(255,255,255,0.55)"),I.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=I,P.fillRect(0,0,64,64),this.steam=new Uo(R,new gr({size:.9,map:new Ke(C),transparent:!0,depthWrite:!1,opacity:.5})),this.steam.frustumCulled=!1,t.add(this.steam);for(let E=0;E<4;E++){const B=E/4*Math.PI*2+Math.PI/4,V=Zu();if(V.rotation.y=Math.atan2(-Math.cos(B),-Math.sin(B)),c(V,Math.cos(B)*(Cs+2.2),Math.sin(B)*(Cs+2.2),1),E===0||E===2){const N=new EM(E===0?"#e2964a":"#5b5f66");N.group.position.set(.45,.56,-.02),V.add(N.group),this.cats.push(N)}}for(const[E,B,V]of[[d+1.3,-27,-Math.PI/2],[-d-1.3,33,Math.PI/2],[-30,-d-1.3,0],[26,d+1.3,Math.PI]]){const N=Zu();N.rotation.y=V,c(N,E,B,1)}const b=document.createElement("canvas");b.width=b.height=64;const M=b.getContext("2d"),L=M.createRadialGradient(32,32,0,32,32,32);L.addColorStop(0,"rgba(255,214,150,1)"),L.addColorStop(1,"rgba(255,214,150,0)"),M.fillStyle=L,M.fillRect(0,0,64,64),this.pools=new ai({map:new Ke(b),transparent:!0,opacity:0,depthWrite:!1,blending:Ds});const D=this.colliders.filter(E=>E.r===.3),H=new mr(new Fe(1,1).rotateX(-Math.PI/2),this.pools,D.length+x.length),W=new De;[...D,...x.map(([,,E,B])=>({x:E,z:B}))].forEach((E,B)=>{W.position.set(E.x,.04,E.z),W.scale.setScalar(B<D.length?7.5:6),W.updateMatrix(),H.setMatrixAt(B,W.matrix)}),H.renderOrder=1,t.add(H);for(const[E,B]of[[1,1],[-1,-1],[1,-1]]){const V=[[16,20],[30,14],[22,34],[36,30]].map(([G,nt])=>new T(G*E,0,nt*B)),N=new TM(V,5+Math.floor(s()*3));t.add(N.group),this.sparrows.push(N)}for(let E=0;E<44;E++){const B=E%4,V=s()*Ot*2-Ot,N=Ot-1.2-s()*2.4,[G,nt]=B===0?[V,-N]:B===1?[V,N]:B===2?[-N,V]:[N,V];if(!h(G,nt,1.4))continue;const tt=s()<.5?XM(.8+s()*.5,s):qM(.9+s()*.5,s);tt.rotation.y=s()*6,c(tt,G,nt,.45)}const z=Ot+3.2,$=j("#f1f5fb",1);for(let E=0;E<4;E++)for(const B of[-1,1]){let V=wn+2.2;for(;V<z+2;){const N=6+s()*4,G=7.5+s()*9,nt=B*(V+N/2),tt=gM(N,G,9,s,WM);E===0?tt.position.set(nt,0,-z):E===1?(tt.position.set(nt,0,z),tt.rotation.y=Math.PI):E===2?(tt.position.set(-z,0,nt),tt.rotation.y=Math.PI/2):(tt.position.set(z,0,nt),tt.rotation.y=-Math.PI/2),t.add(tt),V+=N+.15}for(let N=wn+4+s()*3;N<Ot-1;N+=4.5+s()*5){const G=Math.floor(s()*9),nt=G<3?bM():G<5?wM(["#3a8fb7","#d4553f","#2f6b4f","#e9e4d6"][Math.floor(s()*4)]):G<6?MM(["#c8382e","#2a5d9c","#f1efe8"][Math.floor(s()*3)]):G<7?yM():SM([`따뜻한
어묵`,`호빵
있어요`,"군고구마",`따끈한
코코아`,`붕어빵
3개`,`오늘은
첫눈`][Math.floor(s()*6)]),tt=Ot+2.3+s()*.5,[dt,Wt]=E===0?[B*N,-tt]:E===1?[B*N,tt]:E===2?[-tt,B*N]:[tt,B*N];nt.position.set(dt,0,Wt),nt.rotation.y=(E===0?0:E===1?Math.PI:E===2?Math.PI/2:-Math.PI/2)+(G>=3&&G<5?Math.PI/2:0)+(s()-.5)*.3,t.add(nt)}for(let N=wn+3;N<Ot;N+=2.6+s()*2){const G=.7+s()*.7,nt=Ge(new Ee(1,0).scale(1.5*G,.6*G,1*G),$),tt=Ot+1.2+s()*.8,[dt,Wt]=E===0?[B*N,-tt]:E===1?[B*N,tt]:E===2?[-tt,B*N]:[tt,B*N];nt.position.set(dt,0,Wt),nt.rotation.y=E<2?s()*.4:Math.PI/2+s()*.4,t.add(nt)}}t.add(BM(Ot));const Q=FM();Q.position.set(25,0,-76),t.add(Q);const X=$u(4);X.position.set(-9,0,-16),t.add(X);for(const E of[-1.42,0,1.42])this.colliders.push({x:-9,z:-16+E,r:1.7});const at=$u(3);at.position.set(10.2,0,Ot+2.7),at.rotation.y=Math.PI,t.add(at);const pt=kM();c(pt,wn+1,-9.4,.23),this.media.group.position.set(Ot+19,0,0),this.media.group.rotation.y=-Math.PI/2,t.add(this.media.group);const _t=Gu("종각 / 청계천");c(_t,0,Ot+.9,0);const Bt=Gu("광화문  2027");Bt.rotation.y=Math.PI/2,c(Bt,-Ot-.9,0,0);const Jt=["#e9e1d6","#dfe5ec","#efe6da","#d9d4cf","#e5dccd","#cfd9e3"];for(let E=0;E<80;E++){const B=s()*Math.PI*2,V=Ot+30+s()*50,N=Math.cos(B)*V,G=Math.sin(B)*V;if(G<-Ot&&Math.abs(N)<22||Math.hypot(N-25,G+76)<23||Math.abs(G)<22&&Math.abs(N)>Ot||G<-90&&N<-30&&N>-130||Math.abs(N)<6)continue;const nt=$M(7+s()*11,14+s()*30,7+s()*9,Jt[E%Jt.length],s);nt.position.set(N,0,G),nt.lookAt(0,0,0),t.add(nt)}const se=jM();se.scale.setScalar(2.6),se.position.set(-80,0,-190),t.add(se);const te=4200;this.flakeData=new Float32Array(te*3);const et=new Float32Array(te*3);for(let E=0;E<te;E++)et[E*3]=(s()-.5)*50,et[E*3+1]=s()*22,et[E*3+2]=(s()-.5)*50,this.flakeData[E*3]=.6+s()*.8,this.flakeData[E*3+1]=s()*6.28,this.flakeData[E*3+2]=.3+s()*.6;const rt=new Pe;rt.setAttribute("position",new $e(et,3));const bt=document.createElement("canvas");bt.width=bt.height=32;const It=bt.getContext("2d"),St=It.createRadialGradient(16,16,0,16,16,16);St.addColorStop(0,"rgba(255,255,255,1)"),St.addColorStop(.5,"rgba(255,255,255,0.8)"),St.addColorStop(1,"rgba(255,255,255,0)"),It.fillStyle=St,It.fillRect(0,0,32,32),this.flakes=new Uo(rt,new gr({size:.13,map:new Ke(bt),transparent:!0,depthWrite:!1,fog:!0})),this.flakes.frustumCulled=!1,this.flakes.geometry.setDrawRange(0,this.flakeCount),t.add(this.flakes);const Qt=[];for(let E=0;E<700;E++){const B=s()*Math.PI*2,V=Math.acos(.15+s()*.85);Qt.push(Math.sin(V)*Math.cos(B)*320,Math.cos(V)*320,Math.sin(V)*Math.sin(B)*320)}const de=new Pe;de.setAttribute("position",new le(Qt,3)),this.stars=new Uo(de,new gr({size:1.6,sizeAttenuation:!1,color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthWrite:!1})),t.add(this.stars),this.setClock(Uf())}setBillboard(t){this.media.top=t}setHeavySnow(t){this.heavy=t,this.flakeCount=t?4200:1800,this.flakeSpeed=t?1.35:1,this.flakes.geometry.setDrawRange(0,this.flakeCount),this.flakes.material.size=t?.17:.13}get heavySnow(){return this.heavy}setClock(t){let e=0;for(;e<To.length-2&&To[e+1].h<=t;)e++;const n=To[e],s=To[e+1],r=Ne.smoothstep(t,n.h,s.h);or(n.top,s.top,r,this.skyTop),or(n.horizon,s.horizon,r,this.skyBottom),or(n.sun,s.sun,r,this.sun.color),this.sun.intensity=Ne.lerp(n.sunI,s.sunI,r),or(n.sky,s.sky,r,this.hemi.color),or(n.ground,s.ground,r,this.hemi.groundColor),this.hemi.intensity=Ne.lerp(n.hemiI,s.hemiI,r),this.night=Ne.lerp(n.night,s.night,r);const o=this.sun.parent?this.sun.parent.fog:null;o instanceof $o&&o.color.copy(this.skyBottom).lerp(this.skyTop,.15);const a=Ne.clamp((t-7)/10,0,1),l=-.9+a*2.2,c=this.night>.6?.75:.25+Math.sin(a*Math.PI)*.45;this.sun.position.set(Math.cos(l)*Math.cos(c)*-30,Math.sin(c)*30,Math.sin(l)*Math.cos(c)*30);const h=this.night;for(const u of this.lampLights)u.intensity=h*9;Of.emissiveIntensity=.5+h*2.2;for(const u of Nf)u.emissiveIntensity=h*1.1;for(const u of Qe.facades)u.emissiveIntensity=.16+h*.95;Qe.warm.emissiveIntensity=.25+h*1.9;for(const u of Qe.bulbs)u.color.setScalar(.8+h*.2);this.pools.opacity=h*.32,this.stars.material.opacity=Math.max(0,h-.3)*1.2}critters(t,e,n){for(const s of this.cats)s.update(t,e);for(const s of this.sparrows)s.update(t,n)}update(t,e){this.t+=t;const n=this.flakes.geometry.attributes.position,s=n.array;for(let o=0;o<this.flakeCount;o++){const a=this.flakeData[o*3]*this.flakeSpeed;s[o*3+1]-=a*t,s[o*3]+=Math.sin(this.t*.8+this.flakeData[o*3+1])*this.flakeData[o*3+2]*t,s[o*3+1]<0&&(s[o*3+1]+=22);for(const l of[0,2]){const c=l===0?e.x:e.z;s[o*3+l]-c>25?s[o*3+l]-=50:s[o*3+l]-c<-25&&(s[o*3+l]+=50)}}n.needsUpdate=!0,this.media.update(t);const r=this.steam.geometry.attributes.position;for(let o=0;o<r.count;o++){const a=(this.t*.35+this.steamBase[o*3+2])%1;r.setXYZ(o,this.steamBase[o*3]+Math.sin(a*5+o)*.25*a,1.3+a*2.6,this.steamBase[o*3+1]+Math.cos(a*4+o*2)*.25*a)}r.needsUpdate=!0}}const Nn=Ot-1.2,ya=[{id:"red",label:"빨간 방울",color:"#d8433a"},{id:"gold",label:"금색 방울",color:"#e8b440"},{id:"blue",label:"파란 방울",color:"#3d82c4"},{id:"pink",label:"분홍 방울",color:"#ef8fae"},{id:"white",label:"하얀 방울",color:"#f4f1ea"},{id:"star",label:"별",color:"#ffd45c"},{id:"bell",label:"종",color:"#d9a43a"},{id:"sock",label:"복주머니",color:"#c8362f"},{id:"flake",label:"눈꽃",color:"#cfe8ff"}],zo=40,fn=160,ZM=10*6e4,JM=3,QM=3,tw=5e3,Ff="익명",ew=/(https?:|www\.|\.(com|net|org|kr|io|me|ly|gg|xyz|co|shop|site|link)\b|open\.?kakao|오픈\s*채팅|오픈톡|t\.me|discord|텔레그램|텔레|카톡\s*아이디|카카오\s*아이디|닷컴)/i;function nw(i){const t=ta(i,zo);return t.length<2?{ok:!1,why:"empty"}:Hs(t)?{ok:!1,why:"bad"}:ew.test(t)?{ok:!1,why:"link"}:t.replace(/[\s\-.()]/g,"").match(/\d{7,}/)?{ok:!1,why:"number"}:{ok:!0,text:t}}const Ju={empty:"소원을 두 글자 이상 적어 주세요",bad:"쓸 수 없는 말이 들어 있어요",link:"링크나 연락처는 걸 수 없어요",number:"긴 숫자는 걸 수 없어요",wait:"소원은 10분에 하나씩 걸 수 있어요",day:"오늘은 소원을 다 걸었어요"};function ar(i){return{id:i.id,n:i.n,text:i.text,orn:i.orn,name:i.name,cheers:i.cheers,createdAt:i.createdAt}}const iw="modulepreload",sw=function(i){return"/snowman/"+i},Qu={},rw=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};var o=c;document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(e.map(h=>{if(h=sw(h),h in Qu)return;Qu[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":iw,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((g,_)=>{d.addEventListener("load",g),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})},td="phc_LxlxkRPR9GLVWjdOY0cStbiQgEOMXT9TuI1itugRnMv",ed="https://us.i.posthog.com";let aa=null;const Sc=[],ow=new URLSearchParams(location.search).has("qa"),aw=new Set(["enter","wish_hint_view","wish_open","wish_hang"]);function lw(i){!i||!td||!ed||rw(async()=>{const{default:t}=await import("./module-CO5oNKJj.js");return{default:t}},[]).then(({default:t})=>{t.init(td,{api_host:ed,person_profiles:"identified_only",autocapture:!1,capture_pageview:!0,capture_pageleave:!0,disable_session_recording:!0,advanced_disable_flags:!0}),t.register({app:"snowman-town"}),new URLSearchParams(location.search).has("qa")&&t.register({qa:!0}),aa=t;for(const[e,n]of Sc.splice(0))aa.capture(e,n)})}function pe(i,t={}){aw.has(i)&&(t={...t,wish_entry:"walk_guide_v1"}),ow&&(window.__events??=[]).push([i,t]),aa?aa.capture(i,t):Sc.length<50&&Sc.push([i,t])}function Ao(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pe;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=nd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function nd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new $e(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ys={red:"ball",gold:"ball",blue:"ball",pink:"ball",white:"ball",star:"star",bell:"bell",sock:"sock",flake:"flake"},cl=Object.fromEntries(ya.map(i=>[i.id,i.color]));function cw(){const i=Ao([new Ie(.15,9,6).scale(1,.89,.65).translate(0,-.035,0),new kt(.075,.105,.11,6).translate(0,.11,0),new En(.074,.022,5,10).rotateX(Math.PI/2).translate(0,.07,0)]),t=()=>new Lt(.36,.045,.03),e=Ao([t(),t().rotateZ(Math.PI/3),t().rotateZ(-Math.PI/3)]),n=Ao([new kt(.05,.17,.26,12).translate(0,0,0),new Ie(.05,8,6).translate(0,-.14,0),new En(.035,.012,6,10).translate(0,.15,0)]),r={ball:Ao([new Ie(.19,14,10),new kt(.05,.05,.06,8).translate(0,.2,0)]),star:new _a(.24,0).scale(1,1.25,.45),bell:n,sock:i,flake:e};for(const o of Object.values(r))o.scale(.82,.82,.82);return r}function hw(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,240,190,0.95)"),e.addColorStop(.35,"rgba(255,214,120,0.45)"),e.addColorStop(1,"rgba(255,200,90,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Ke(i);return n.colorSpace=Se,n}function uw(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d");t.lineJoin=t.lineCap="round",t.beginPath(),t.moveTo(32,4),t.lineTo(60,21),t.lineTo(60,60),t.lineTo(4,60),t.lineTo(4,21),t.closePath(),t.fillStyle="#fff4d7",t.fill(),t.strokeStyle="#342716",t.lineWidth=5,t.stroke(),t.beginPath(),t.arc(32,22,3,0,Math.PI*2),t.fillStyle=t.strokeStyle,t.fill(),t.beginPath(),t.moveTo(16,36),t.lineTo(48,36),t.moveTo(16,47),t.lineTo(39,47),t.stroke();const e=new Ke(i);return e.colorSpace=Se,e}function dw(){const i=[];for(let n=0;n<4;n++)for(let s=0;s<fn/4;s++){const r=(s+n%2*.5)/(fn/4)*Math.PI*2,o=Wi+(n<2?.09:-.09),a=n<2?2.78-n*.39:2.03-(n-2)*.38;i.push({pos:new T(Math.cos(r)*o,a,Math.sin(r)*o),yaw:Math.atan2(Math.cos(r),Math.sin(r))})}let t=7;const e=()=>((t=t*16807%2147483647)-1)/2147483646;for(let n=i.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[i[n],i[s]]=[i[s],i[n]]}return i}class fw{group=new Gt;geo=cw();mats;meshes;paperTags;pickMesh;pickIds=[];slotList=dw();wishes=new Map;landed=[];slotOf=new Map;flying=[];highlightId=null;time=0;o=new De;c=new zt;halo;constructor(t){const e=(n,s)=>{const r=new We({color:"#ffffff",roughness:n,metalness:s});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.38;`)},r};this.mats={ball:e(.25,.35),star:e(.3,.4),bell:e(.3,.6),sock:e(.85,0),flake:e(.4,.1)},this.meshes={};for(const n of Object.keys(this.geo)){const s=new mr(this.geo[n],this.mats[n],fn);s.count=0,s.frustumCulled=!1,s.instanceMatrix.setUsage(Xo),this.meshes[n]=s,this.group.add(s)}this.pickMesh=new mr(new Ie(.42,6,4),new ai({visible:!1}),fn),this.pickMesh.count=0,this.pickMesh.frustumCulled=!1,this.group.add(this.pickMesh),this.paperTags=new mr(new Fe(.35,.42).translate(.11,-.17,.2),new ai({map:uw(),alphaTest:.5,side:bn,toneMapped:!1}),fn),this.paperTags.name="wish-paper-tags",this.paperTags.count=0,this.paperTags.visible=!1,this.paperTags.frustumCulled=!1,this.paperTags.instanceMatrix.setUsage(Xo),this.group.add(this.paperTags),this.halo=new Ir(new Bs({map:hw(),blending:Ds,transparent:!0,depthWrite:!1,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=5,this.group.add(this.halo),t.add(this.group)}get size(){return this.wishes.size}showPaperTags(t){this.paperTags.visible=t&&this.paperTags.count>0}has(t){return this.wishes.has(t)}getWish(t){return this.wishes.get(t)}list(){return[...this.wishes.values()]}readable(){return this.landed}set(t){this.wishes.clear();for(const e of t)this.wishes.set(e.id,e);this.trim(),this.assign(),this.rebuild()}makeMesh(t){const e=new ee(this.geo[ys[t]],this.mats[ys[t]].clone());return e.material.color.set(cl[t]),e}add(t,e){if(!this.wishes.has(t.id)){if(this.wishes.set(t.id,t),this.trim(),this.assign(),e){const n=new ee(this.geo[ys[t.orn]],this.mats[ys[t.orn]].clone());n.material.color.set(cl[t.orn]),n.position.copy(e),this.group.parent?.add(n),this.flying.push({w:t,mesh:n,from:e.clone(),t:0})}this.rebuild()}}remove(t){this.wishes.delete(t)&&(this.slotOf.delete(t),this.rebuild())}update(t,e){const n=this.wishes.get(t);n&&Object.assign(n,e)}trim(){if(this.wishes.size<=fn)return;const t=[...this.wishes.values()].sort((e,n)=>e.n-n.n);for(const e of t.slice(0,this.wishes.size-fn))this.wishes.delete(e.id),this.slotOf.delete(e.id)}assign(){const t=new Set;for(const[e,n]of this.slotOf)this.wishes.has(e)&&t.add(n);for(const e of[...this.wishes.values()].sort((n,s)=>n.n-s.n)){if(this.slotOf.has(e.id))continue;let n=e.n%fn;for(;t.has(n);)n=(n+1)%fn;t.add(n),this.slotOf.set(e.id,n)}}slotsFor(t){const e=new Set;for(const s of t){const r=this.slotOf.get(s.id);r!==void 0&&e.add(r)}const n=[];for(const s of[...t].sort((r,o)=>r.n-o.n)){let r=this.slotOf.get(s.id);if(r===void 0){for(r=s.n%fn;e.has(r);)r=(r+1)%fn;e.add(r)}n[t.indexOf(s)]=this.slotList[r].pos.clone()}return n}slotWorld(t){const e=this.slotOf.get(t);return e===void 0?null:this.slotList[e].pos.clone()}flyingIds(){return new Set(this.flying.map(t=>t.w.id))}rebuild(){const t=this.flyingIds();this.landed=[...this.wishes.values()].filter(r=>!t.has(r.id));const e={ball:0,star:0,bell:0,sock:0,flake:0};this.pickIds=[];let n=0,s=0;for(const r of this.wishes.values()){const o=this.slotOf.get(r.id);if(o===void 0)continue;const a=this.slotList[o];if(this.o.position.copy(a.pos),this.o.rotation.set(0,a.yaw,0),this.o.scale.setScalar(1),this.o.updateMatrix(),this.pickMesh.setMatrixAt(n++,this.o.matrix),this.pickIds.push(r.id),t.has(r.id))continue;this.paperTags.setMatrixAt(s++,this.o.matrix);const l=ys[r.orn],c=this.meshes[l],h=e[l]++;c.setMatrixAt(h,this.o.matrix),c.setColorAt(h,this.c.set(cl[r.orn])),(c.userData.ids??=[])[h]=r.id}for(const r of Object.keys(e)){const o=this.meshes[r];o.count=e[r],o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}this.pickMesh.count=n,this.paperTags.count=s,this.paperTags.instanceMatrix.needsUpdate=!0,this.pickMesh.instanceMatrix.needsUpdate=!0,this.pickMesh.computeBoundingSphere()}pick(t){if(!this.pickMesh.count)return null;const e=t.intersectObject(this.pickMesh,!1)[0];return e?.instanceId!==void 0?this.pickIds[e.instanceId]??null:null}highlight(t){this.highlightId!==t&&(this.highlightId=t,this.rebuild())}tick(t){this.time+=t;for(let n=this.flying.length-1;n>=0;n--){const s=this.flying[n];s.t=Math.min(1,s.t+t/1.3);const r=this.slotWorld(s.w.id);if(!r){s.mesh.removeFromParent(),this.flying.splice(n,1);continue}const o=1-Math.pow(1-s.t,3);s.mesh.position.lerpVectors(s.from,r,o),s.mesh.position.y+=Math.sin(s.t*Math.PI)*2.2,s.mesh.rotation.y+=t*6,s.t>=1&&(s.mesh.removeFromParent(),s.mesh.material.dispose(),this.flying.splice(n,1),this.rebuild(),this.onLanded(s.w,r))}const e=this.highlightId&&!this.flyingIds().has(this.highlightId)?this.slotWorld(this.highlightId):null;if(this.halo.visible=!!e,e&&(this.halo.position.copy(e),this.halo.scale.setScalar(1.1+Math.sin(this.time*4)*.18)),this.highlightId){const n=this.wishes.get(this.highlightId),s=this.slotOf.get(this.highlightId);if(n&&s!==void 0&&!this.flyingIds().has(n.id)){const r=this.meshes[ys[n.orn]],o=r.userData.ids?.indexOf(n.id)??-1;if(o>=0&&o<r.count){const a=this.slotList[s];this.o.position.copy(a.pos),this.o.rotation.set(0,a.yaw+this.time*1.5,0),this.o.scale.setScalar(1.35+Math.sin(this.time*5)*.2),this.o.updateMatrix(),r.setMatrixAt(o,this.o.matrix),r.instanceMatrix.needsUpdate=!0}}}}onLanded=()=>{}}const pw="/snowman/target.json",mw=/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/;let lr,Ro;async function ih(i=!1){return lr||(!i&&Ro&&Ro.expires>Date.now()?Ro.urls:(lr=(async()=>{const t=await fetch(`${pw}?t=${Date.now()}`,{cache:"no-store",credentials:"omit",redirect:"error",signal:AbortSignal.timeout(2500)});if(!t.ok)return[];const e=await t.json(),n=Array.isArray(e?.urls)?[...e.urls,e.url]:[e?.url],s=[...new Set(n.filter(a=>typeof a=="string"&&(a==="https://64.176.242.188"||mw.test(a))))].slice(0,4),r=Math.floor(Math.random()*s.length),o=s.slice(r).concat(s.slice(0,r));return o.length&&(Ro={expires:Date.now()+5e3,urls:o}),o})().catch(()=>[]).finally(()=>{lr=void 0}),lr))}const id=!0;async function gw(i=!1){return(await ih(i)).map(t=>"wss:"+t.slice(6)+"/ws")}async function kf(i,t){const e=(await ih()).map(n=>n+"/api");for(const n of e)try{const s=await fetch(`${n}/${i}`,{signal:AbortSignal.timeout(id?1600:2500),...id&&{credentials:"omit",redirect:"error"}});if(!s.ok)continue;const r=await s.json();if(t(r))return r}catch{}return null}const sd=ze("eve-seen"),Bf=Object.fromEntries(ya.map(i=>[i.id,i.color])),la=new URLSearchParams(location.search),ca=la.has("rec"),zf=!!(la.get("w")||la.get("s")),Ho=!ca&&!zf&&la.get("replay")==="1",oe={info:{at:ia,until:ia+Df,clear:!0},offset:0,roomClock:!1,vbase:null,vacc:0,now(){return ca?(this.vbase===null&&(this.vbase=Date.now()+this.offset,this.vacc=0),this.vbase+this.vacc):Date.now()+this.offset},advance(i){ca&&this.vbase!==null&&(this.vacc+=i*1e3)},resync(){this.vbase=null},left(){return this.info.at-this.now()},replayOpen(){const i=this.now();return i>=this.info.at&&i<this.info.until}};async function _w(){try{const i=Date.now(),t=await kf("event",n=>Number.isFinite(n?.at)&&Number.isFinite(n.until)&&Number.isFinite(n.now)&&typeof n.clear=="boolean");if(!t)return;const e=Date.now();if(typeof t.at!="number")return;oe.info={at:t.at,until:t.until,clear:t.clear},oe.offset=t.now-(i+e)/2,oe.roomClock=!0}catch{}}const hl=i=>String(i).padStart(2,"0");function Hf(i){const t=Math.max(0,Math.ceil(i/1e3)),e=Math.floor(t/86400),n=Math.floor(t%86400/3600);return e>=1?`${e}일 ${n}시간`:`${hl(n)}:${hl(Math.floor(t%3600/60))}:${hl(t%60)}`}const rd=new Set;function Vf(i,t,e=i){rd.has(e)||(rd.add(e),pe(i,t))}let ul=-1,Co=0;function vw(i,t,e,n){oe.advance(i);const s=oe.now(),r=oe.info.at-s,o=K("eve-big"),a=r>0&&r<=1e4?Math.ceil(r/1e3):0;if(o.hidden=a===0,a&&a!==ul&&(o.textContent=String(a),o.classList.remove("beat"),o.offsetWidth,o.classList.add("beat"),t.countBeep(!1)),!a&&ul>0&&r<=0&&t.countBeep(!0),ul=a,!e){const l=K("eve"),c=s>=oe.info.at;l.hidden=s>=oe.info.until,l.hidden||(K("eve-msg").textContent=c?"새해의 종이 울리고 소원이 하늘로 올라갔어요":"1월 1일 0시, 보신각 새해의 종이 울려요",K("eve-left").textContent=c?"들어가면 그 장면을 다시 볼 수 있어요":`${Hf(r)} 남았어요`,c||Vf("event_countdown_view",{where:"entry",left_h:Math.round(r/36e5)},"cd-entry")),c&&s-oe.info.at<6e3&&Co===0&&(Co=oe.info.at+6e3)}n||Ec(Co&&s<Co?"새해 복 많이 받으세요":"")}let od="";function Ec(i){if(i===od)return;od=i;const t=K("eve-cap");t.classList.toggle("on",!!i),i&&(t.textContent=i)}function xw(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Ke(i);return n.colorSpace=Se,n}let yw=null;const Gf=()=>yw??=xw();function Tc(i,t){const e=new Pe;e.setAttribute("position",new $e(new Float32Array(i*3),3).setUsage(Xo)),e.setAttribute("color",new $e(new Float32Array(i*3),3).setUsage(Xo));const n=new gr({size:t,map:Gf(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ds,fog:!1}),s=new Uo(e,n);return s.frustumCulled=!1,s.renderOrder=4,s}function Wf(i){const t=s=>{const r=Math.sin(i*12.9898+s*78.233)*43758.5453;return r-Math.floor(r)},e=i*2.39996+t(1)*.4,n=3+Math.sqrt(t(2))*11;return new T(Math.cos(e)*n,Mw+t(3)*8,Math.sin(e)*n)}const Mw=14,dl=22,Ac=i=>{const t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};class Xf{pts;base=[];t=0;constructor(t,e){this.pts=Tc(Math.max(1,e.length),3);const n=this.pts.geometry.getAttribute("position");e.forEach((s,r)=>{const o=Wf(s.n);n.setXYZ(r,o.x,o.y,o.z),this.base.push(new zt(Bf[s.orn]??"#ffffff").lerp(new zt("#ffffff"),.45))}),this.pts.geometry.setDrawRange(0,e.length),n.needsUpdate=!0,t.add(this.pts),this.tick(0,1,1)}tick(t,e,n){this.t+=t;const s=this.pts.geometry.getAttribute("color"),r=e*(.45+.55*n);this.base.forEach((o,a)=>{const l=.75+.25*Math.sin(this.t*(1.3+a%7*.31)+a);s.setXYZ(a,o.r*r*l,o.g*r*l,o.b*r*l)}),s.needsUpdate=!0}dispose(){this.pts.removeFromParent(),this.pts.geometry.dispose()}}class ww{constructor(t,e,n){this.game=t,this.list=e,this.mode=n;const s=e.length;this.len=wc(s);const r=t.scene;this.from=t.wish.tree.slotsFor(e),this.to=e.map(o=>Wf(o.n));for(const[o,a]of e.entries()){const l=t.wish.tree.makeMesh(a.orn);l.position.copy(this.from[o]),l.renderOrder=3,r.add(l),this.meshes.push(l)}this.halos=Tc(Math.max(1,s),2.4),this.trail=Tc(900,.8),r.add(this.halos,this.trail),this.flash=new Ir(new Bs({map:Gf(),color:"#fff1c4",blending:Ds,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1})),this.flash.visible=!1,this.flash.renderOrder=6,r.add(this.flash),this.treeStar=r.getObjectByName("tree-star")??null,this.treeStar?.getWorldPosition(this.starHome),this.sky=new Xf(r,e),t.wish.tree.group.visible=!1}game;list;mode;len;t=0;meshes=[];from;to;halos;trail;trailI=0;flyStar=null;flash;treeStar;starHome=new T(0,8.37,0);lastT=-1;lastTw=-9;v=new T;c=new zt;sky;step(t,e,n){const s=this.lastT;this.lastT=t,this.t=t;const r=this.list.length,o=this.game,a=x=>n&&s<x&&t>=x&&t-x<.5;qu(o.scene,t);for(const x of xc)a(x)&&o.sound.toll(1);const l=this.halos.geometry.getAttribute("position"),c=this.halos.geometry.getAttribute("color"),h=this.trail.geometry.getAttribute("position"),u=this.trail.geometry.getAttribute("color"),f=Math.exp(-e*2.4);for(let x=0;x<u.count*3;x++)u.array[x]*=f;for(let x=0;x<r;x++){const v=Mc(x,r),R=this.meshes[x],C=this.c.set(Bf[this.list[x].orn]??"#ffffff"),P=this.from[x],I=this.to[x];let b=0;if(t<v)R.visible=!0,R.position.copy(P),R.scale.setScalar(1);else if(t<v+ws){const M=(t-v)/ws;R.visible=!0,R.position.copy(P),R.scale.setScalar(1+Math.sin(M*Math.PI)*.45+M*.15),b=M,a(v)&&t-this.lastTw>.11&&(this.lastTw=t,o.sound.twinkle(x,r>40?.7:1))}else if(t<v+ws+ll){const M=(t-v-ws)/ll,L=Ac(M),D=Math.hypot(P.x,P.z),H=Math.hypot(I.x,I.z),W=Math.atan2(P.z,P.x);let z=Math.atan2(I.z,I.x);for(;z<W+Math.PI*1.2;)z+=Math.PI*2;const $=W+(z-W)*L,Q=D+(H-D)*L+Math.sin(M*Math.PI)*1.5;R.visible=!0,R.position.set(Math.cos($)*Q,P.y+(I.y-P.y)*(M*M*(2-M)),Math.sin($)*Q),R.rotation.y+=e*5,R.scale.setScalar(1.15*(1-M*.6)),b=1;for(let X=0;X<2;X++){const at=this.trailI++%h.count;this.v.copy(R.position).add(new T((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),h.setXYZ(at,this.v.x,this.v.y,this.v.z),u.setXYZ(at,C.r*.9+.1,C.g*.9+.1,C.b*.9+.1)}}else R.visible=!1;if(b>0&&R.visible){l.setXYZ(x,R.position.x,R.position.y,R.position.z);const M=.35+b*.75;c.setXYZ(x,(C.r*.6+.4)*M,(C.g*.6+.4)*M,(C.b*.6+.4)*M)}else c.setXYZ(x,0,0,0)}this.halos.geometry.setDrawRange(0,r),l.needsUpdate=c.needsUpdate=h.needsUpdate=u.needsUpdate=!0;const d=nh(r),g=d+yc;if(t>=d&&t<g){!this.flyStar&&this.treeStar&&(this.flyStar=this.treeStar.clone(),this.flyStar.renderOrder=5,o.scene.add(this.flyStar));const x=(t-d)/yc,v=x*x*(3-2*x);this.flyStar&&(this.flyStar.visible=!0,this.flyStar.position.set(this.starHome.x,this.starHome.y+(dl-this.starHome.y)*v,this.starHome.z),this.flyStar.rotation.y+=e*3,this.flyStar.scale.setScalar(.85*(1+x*1.6)),this.trailPoint(h,u,this.flyStar.position,1,.9,.55)),this.flash.visible=!0,this.flash.position.set(this.starHome.x,this.starHome.y+(dl-this.starHome.y)*v,this.starHome.z),this.flash.scale.setScalar(3+x*3),this.flash.material.opacity=.9,a(d)&&o.sound.twinkle(3,1.2)}else if(t>=g){this.flyStar&&(this.flyStar.visible=!1);const x=(t-g)/1.6;this.flash.visible=x<1,this.flash.position.set(this.starHome.x,dl,this.starHome.z),this.flash.scale.setScalar(6+x*26),this.flash.material.opacity=Math.max(0,1-x)*.95,a(g)&&o.sound.chime("done")}else this.flash.visible=!1;if(this.treeStar){const x=(t-g-1.2)/1.4;this.treeStar.visible=t<d||x>0,this.treeStar.scale.setScalar(t<d?1:Ac(x))}const _=this.game.world.night,m=t>=g?1+Math.max(0,1-(t-g)/2)*.8:1;this.sky.tick(e,1,_);const p=this.sky.pts.geometry.getAttribute("color");for(let x=0;x<r;x++){const v=Mc(x,r)+ws+ll,R=Math.min(1,Math.max(0,(t-v)/.5))*m;p.setXYZ(x,p.getX(x)*R,p.getY(x)*R,p.getZ(x)*R)}p.needsUpdate=!0;let w="";t<xc[0]?w="새해의 종이 울립니다":t<Vs?w="2027년, 새해 복 많이 받으세요":r&&t<Vs+9.5?w=`소원 ${r}개가 하늘로 올라가요`:!r&&t>d-.3&&t<g?w="새해의 별이 하늘로 올라가요":t>g+.4&&(w=r?"소원이 하늘의 별이 되었어요":"새해 복 많이 받으세요"),Ec(w)}trailPoint(t,e,n,s,r,o){for(let a=0;a<3;a++){const l=this.trailI++%t.count;t.setXYZ(l,n.x+(Math.random()-.5)*.6,n.y-Math.random()*.6,n.z+(Math.random()-.5)*.6),e.setXYZ(l,s,r,o)}}dispose(t){qu(this.game.scene,-10);for(const e of this.meshes)e.removeFromParent(),e.material.dispose();this.halos.removeFromParent(),this.trail.removeFromParent(),this.halos.geometry.dispose(),this.trail.geometry.dispose(),this.flash.removeFromParent(),this.flyStar?.removeFromParent(),this.treeStar&&(this.treeStar.visible=!0,this.treeStar.scale.setScalar(1)),t||this.sky.dispose(),this.game.wish.tree.group.visible=!0,Ec("")}}class bw{constructor(t,e){this.game=t,this.wish=e,K("eve-chip").addEventListener("click",()=>{this.canReplay()&&(pe("event_replay_click"),this.replay(!1))}),K("eve-skip").addEventListener("click",()=>{this.show&&(pe("event_skip",{mode:this.show.mode,t:Math.round(this.show.t)}),this.finish())})}game;wish;show=null;risen=null;sky=null;welcomed=!1;camOn=!1;camera=!0;chipKey="";autoT=0;previewShow=!1;get showing(){return!!this.show}onWelcome(t){t&&(oe.info={at:t.at,until:t.until,clear:t.clear}),oe.offset=this.game.net.offset,t?.risen&&(this.risen=t.risen);const e=!this.welcomed;this.welcomed=!0;const n=oe.now(),s=oe.info.at;if(n<s||this.show)return;const r=this.risen??[];if(Ho&&!this.game.net.offline&&t?.risen&&oe.replayOpen()){this.ensureSky(r),e&&(this.autoT=.1);return}const o=(n-s)/1e3;if(o<wc(r.length)){this.start("live",r,o);return}this.ensureSky(r),e&&!Ho&&oe.replayOpen()&&!this.seen()&&!zf&&!ca&&(this.autoT=2.5)}keepOnTree(t){return!Fr(t.createdAt,oe.info.at)&&!(oe.info.clear&&oe.now()>=oe.info.at&&t.createdAt<oe.info.at)}seen(){try{return localStorage.getItem(sd)===String(oe.info.at)}catch{return!1}}canReplay(){return!this.show&&oe.replayOpen()&&!(Ho&&this.game.net.offline)}replay(t){this.start("replay",this.risen??[],0,t)}start(t,e,n,s=!1){this.show&&this.finish(),this.sky?.dispose(),this.sky=null,this.wish.closeCard(),this.show=new ww(this.game,e,t),document.body.classList.add("bell-show"),this.show.t=n;try{this.previewShow||localStorage.setItem(sd,String(oe.info.at))}catch{}pe("event_view",{mode:t,auto:s,n:e.length,late:Math.round(n)}),K("eve-skip").hidden=!1,K("eve-skip").textContent=t==="replay"?"다시 보기 닫기":"건너뛰기",this.camera&&this.game.mode!=="decorating"&&this.camStart(n)}finish(){const t=this.show;if(t){if(this.show=null,document.body.classList.remove("bell-show"),t.dispose(!this.previewShow),this.sky=this.previewShow?null:t.sky,K("eve-skip").hidden=!0,oe.info.clear&&!this.previewShow)for(const e of t.list)this.wish.tree.remove(e.id);this.previewShow=!1,this.camOn&&(this.camOn=!1,this.game.director=!1,this.game.returnCamera(1.4,!0))}}ensureSky(t){this.sky||!t.length||(this.sky=new Xf(this.game.scene,t))}camStart(t){const e=this.game,n=Math.PI/4.4,{dist:s,y:r,cameraY:o}=this.camAt(t);e.director=!0,this.camOn=!0,e.flyTo(new T(Math.sin(n)*s,o,Math.cos(n)*s),new T(0,r,0),t>.5?.45:.85)}camAt(t){const e=this.show?.list.length??0,n=this.game.camera.aspect<.9,s=Ac((t-Vs)/Math.max(3,nh(e)-Vs+1.5)),r=n?13.5:10.8;return{dist:r+((n?33:29)-r)*s,y:2.7+9.8*s,cameraY:3.25-1.45*s}}camFollow(){const t=this.game;if(!this.show||!this.camOn||t.cameraBusy)return;const{dist:e,y:n,cameraY:s}=this.camAt(this.show.t),r=Math.atan2(t.camera.position.x,t.camera.position.z);t.camera.position.set(Math.sin(r)*e,s,Math.cos(r)*e),t.controls.target.set(0,n,0)}update(t){const e=oe.now(),n=oe.info.at;if(!this.show&&this.welcomed&&e>=n&&this.risen===null){const r=(e-n)/1e3,o=this.wish.tree.list().filter(a=>!Fr(a.createdAt,n)&&a.createdAt<n).sort((a,l)=>a.n-l.n);this.risen=o,r<wc(o.length)?this.start("live",o,r):this.ensureSky(o)}this.autoT>0&&(this.autoT-=t,this.autoT<=0&&this.canReplay()&&!this.wish.viewing&&!this.wish.composing&&this.replay(!0));const s=this.show;if(s){const r=s.mode==="live"?(e-n)/1e3:s.t+t;s.step(r,t,!0),this.camFollow(),r>=s.len&&this.finish()}else this.sky&&this.sky.tick(t,1,this.game.world.night);this.renderChip(e)}renderChip(t){const e=K("eve-chip"),n=oe.info.at-t;let s="",r="";this.show?s="off":n>0&&n<24*36e5?(r=`새해 타종까지 ${Hf(n)}`,s="cd",Vf("event_countdown_view",{where:"hud",left_h:Math.round(n/36e5)},"cd-hud")):this.canReplay()&&(r="새해 타종 다시 보기",s="replay"),e.hidden=!r,document.body.classList.toggle("eve-on",!!r),r&&e.textContent!==r&&(e.textContent=r),s!==this.chipKey&&(this.chipKey=s,e.classList.toggle("btn",s==="replay"),e.disabled=s!=="replay")}}const Sw=LM,ad=ze("my-wishes"),ld=ze("hidden-wishes"),cd=ze("cheered-wishes"),hd="이 소원 응원하기",ud=i=>`${i.id}:${i.createdAt}`;class Ew{constructor(t){this.game=t,this.tree=new fw(t.scene),this.midnight=new bw(t,this),this.tree.onLanded=(e,n)=>{t.fx.hearts(n.clone().add(new T(0,.2,0)),3),t.sound.chime("done"),e.id===this.openOnLand&&this.openHung(e.id)};try{this.mine=new Set(JSON.parse(localStorage.getItem(ad)??"[]")),this.hidden=new Set(JSON.parse(localStorage.getItem(ld)??"[]")),this.cheered=new Set(JSON.parse(localStorage.getItem(cd)??"[]"))}catch{}this.buildCompose(),this.readButton.addEventListener("click",()=>{const e=this.canReadNearby()&&this.readable()[0];e&&this.openCard(e,!0)}),this.prevButton.addEventListener("click",()=>this.pageBy(-1)),this.nextButton.addEventListener("click",()=>this.pageBy(1)),K("wish-card").querySelector("[data-close]").addEventListener("click",()=>this.closeCard()),K("wish-cheer").addEventListener("click",()=>this.viewing&&this.cheer(this.viewing)),K("wish-share").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),K("wish-ask").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),K("wish-own").addEventListener("click",()=>{pe("wish_own_click"),this.openCompose()}),K("wish-photo").addEventListener("click",()=>this.viewing&&this.onPhoto(this.viewing)),K("wish-report").addEventListener("click",()=>this.viewing&&this.report(this.viewing))}game;tree;midnight;total=0;viewing=null;mine=new Set;hidden=new Set;cheered=new Set;justHung=null;openOnLand=null;afterHangId=null;arrivedId=null;orn="red";sending=!1;awaiting=null;extra=new Map;readButton=K("wish-read");readCount=K("wish-read-count");prevButton=K("wish-prev");nextButton=K("wish-next");browsing=!1;landed;ordered=[];onPhoto=()=>{};onServer(t){switch(t.t){case"welcome":this.total=t.wishTotal,this.tree.set(t.wishes.filter(e=>!this.hidden.has(e.id)&&!Fr(e.createdAt,t.event?.at??ia))),this.viewing&&!this.find(this.viewing.id)&&this.closeCard(),this.midnight.onWelcome(t.event);return;case"wish":{if(this.total=t.total,this.hidden.has(t.w.id))return;if(t.only||!this.midnight.keepOnTree(t.w))this.extra.set(t.w.id,t.w);else{const e=t.w.id===this.justHung,n=this.game.player.pos,s=e?new T(n.x,1.6,n.z):this.nearTree(16)?new T(0,11,0):void 0;if(this.tree.add(t.w,s),e){this.openOnLand=t.w.id;const r=t.w.id;setTimeout(()=>this.openOnLand===r&&this.openHung(r),3e3)}!e&&this.nearTree(14)&&he(`${t.w.name===Ff?"누군가":t.w.name+" 님이"} 보신각에 소원을 걸었어요`)}this.awaiting===t.w.id&&(this.awaiting=null,this.openArrived(t.w));return}case"wishGone":this.tree.remove(t.id),this.extra.delete(t.id),this.viewing?.id===t.id&&this.closeCard();return;case"wishCheer":{this.tree.update(t.id,{cheers:t.n});const e=this.extra.get(t.id);e&&(e.cheers=t.n),this.viewing?.id===t.id&&(this.viewing.cheers=t.n,this.renderCard());return}case"wishRes":this.sending=!1,K("wish-send").disabled=!1,t.ok?(this.justHung=t.id,this.mine.add(t.id),this.saveSet(ad,this.mine),K("wish-text").value="",this.closeCompose(),he("보신각에 소원을 걸었어요"),pe("wish_hang",{orn:this.orn,anon:K("wish-anon").checked})):(K("wish-err").textContent=Ju[t.why],pe("wish_reject",{why:t.why}));return}}openHung(t){this.openOnLand=null;const e=this.find(t);!e||this.composing||this.midnight.showing||(this.openCard(e),this.afterHangId=t,this.renderCard())}find(t){return this.hidden.has(t)?null:this.tree.getWish(t)??this.extra.get(t)??null}nearTree(t=Sw){const e=this.game.player.pos;return Math.hypot(e.x,e.z)<t}canReadNearby(){return this.game.mode==="walk"&&!this.midnight.showing&&!this.composing&&!this.viewing&&this.nearTree()}readable(){const t=this.tree.readable();if(t!==this.landed){this.landed=t,this.ordered=[...t.filter(n=>!this.mine.has(n.id)),...t.filter(n=>this.mine.has(n.id))];const e=`${t.length}개`;this.readCount.textContent!==e&&(this.readCount.textContent=e),this.readButton.disabled=t.length===0}return this.ordered}buildCompose(){const t=K("wish-orns");for(const s of ya){const r=document.createElement("button");r.className="orn"+(s.id===this.orn?" on":""),r.dataset.id=s.id,r.title=s.label,r.setAttribute("aria-label",s.label),r.innerHTML=`<i class="orn-${s.id}" style="--c:${s.color}"></i>`,r.addEventListener("click",()=>{this.orn=s.id;for(const o of t.children)o.classList.toggle("on",o.dataset.id===s.id)}),t.appendChild(r)}const e=K("wish-text");e.maxLength=zo;const n=K("wish-count");e.addEventListener("input",()=>{n.textContent=`${e.value.length}/${zo}`,K("wish-err").textContent=""}),e.addEventListener("keydown",s=>{s.key==="Enter"&&!s.isComposing&&this.send(),s.key==="Escape"&&this.closeCompose()}),K("wish-cancel").addEventListener("click",()=>this.closeCompose()),K("wish-send").addEventListener("click",()=>this.send()),K("wish-modal").addEventListener("click",s=>{s.target===K("wish-modal")&&this.closeCompose()})}get composing(){return!K("wish-modal").hidden}openCompose(){this.closeCard(),this.game.closeCard();const t=K("wish-text");K("wish-err").textContent="",K("wish-count").textContent=`${t.value.length}/${zo}`,K("wish-modal").hidden=!1,setTimeout(()=>t.focus(),50),pe("wish_open",{total:this.total})}closeCompose(){K("wish-modal").hidden=!0,K("wish-text").blur()}send(){if(this.sending)return;const e=K("wish-text").value.trim();if(e.length<2){K("wish-err").textContent=Ju.empty;return}this.sending=!0,K("wish-send").disabled=!0,this.game.net.send({t:"wish",text:e,orn:this.orn,anon:K("wish-anon").checked}),setTimeout(()=>{this.sending&&(this.sending=!1,K("wish-send").disabled=!1,K("wish-err").textContent="연결이 불안정해요. 다시 눌러 주세요")},6e3)}click(t){if(this.midnight.showing)return!1;const e=this.tree.pick(t);if(!e)return!1;const n=this.tree.getWish(e);return n?(this.openCard(n),!0):!1}openCard(t,e=!1){this.game.closeCard(),this.viewing?.id!==t.id&&(K("wish-copied").hidden=!0,this.afterHangId=null,this.arrivedId=null),this.browsing=e,this.viewing=t,this.tree.highlight(t.id),this.renderCard(),K("wish-card").hidden=!1,this.game.sound.tick(),pe("wish_view",{mine:this.mine.has(t.id)})}closeCard(){this.viewing&&(this.viewing=null,this.browsing=!1,this.afterHangId=null,this.arrivedId=null,this.tree.highlight(null),K("wish-card").hidden=!0)}pageBy(t){if(!this.browsing||!this.viewing)return;const e=this.readable(),n=e.findIndex(s=>s.id===this.viewing?.id);n>=0&&e[n+t]&&this.openCard(e[n+t],!0)}renderPager(){const t=this.browsing?this.readable():[],e=t.findIndex(a=>a.id===this.viewing?.id);if(K("wish-pager").hidden=e<0,e<0)return;const n=K("wish-position"),s=`${e+1}/${t.length}`;n.textContent!==s&&(n.textContent=s);const r=document.activeElement,o=t.length<2;this.prevButton.hidden=this.nextButton.hidden=o,this.prevButton.disabled=e===0,this.nextButton.disabled=e===t.length-1,o&&(r===this.prevButton||r===this.nextButton)?K("wish-card").querySelector("[data-close]")?.focus({preventScroll:!0}):r===this.prevButton&&this.prevButton.disabled?this.nextButton.focus({preventScroll:!0}):r===this.nextButton&&this.nextButton.disabled&&this.prevButton.focus({preventScroll:!0})}renderCard(){const t=this.viewing;if(!t)return;K("wish-card-text").textContent=t.text,K("wish-card-meta").textContent=`${t.name}  ${Tw(t.createdAt)}`;const e=K("wish-cheer-count"),n=`응원 ${t.cheers}명`;e.textContent!==n&&(e.textContent=n);const s=this.cheered.has(ud(t)),r=K("wish-cheer"),o=s?"응원했어요":hd;r.textContent!==o&&(r.textContent=o),r.disabled=s;const a=this.mine.has(t.id);K("wish-report").hidden=a,K("wish-card-head").hidden=this.afterHangId!==t.id,K("wish-ask-row").hidden=!a,K("wish-cheer-row").hidden=a,K("wish-share").hidden=a,K("wish-own-slot").hidden=a||this.arrivedId!==t.id,K("wish-own").disabled=!s,this.renderPager()}cheer(t){const e=ud(t);if(this.mine.has(t.id)||this.cheered.has(e))return;if(!this.game.net.send({t:"cheer",id:t.id})){he("연결이 불안정해요. 다시 눌러 주세요");return}this.cheered.add(e),this.saveSet(cd,this.cheered),this.renderCard();const n=this.tree.slotWorld(t.id);n&&this.game.fx.hearts(n,2),this.game.sound.chime("pet"),pe("wish_cheer")}report(t){confirm("이 소원을 신고할까요?")&&(this.game.net.send({t:"wishReport",id:t.id}),this.hidden.add(t.id),this.saveSet(ld,this.hidden),this.closeCard(),this.tree.remove(t.id),this.extra.delete(t.id),he("신고했어요"),pe("wish_report"))}shareUrl(t){const e=document.querySelector('meta[name="share-base"]')?.content??"",n=new URL(e.startsWith("https://")?e+"/":location.href);return n.search="",n.hash="",n.searchParams.set("w",t.id),n.toString()}async share(t){const e=this.shareUrl(t),n=this.mine.has(t.id),r=`${n?"보신각 소원등에 소원을 걸었어요.":"보신각 소원등에 걸린 소원이에요."} ‘${hd}’를 눌러 줄래요?`,o={mine:n,after_hang:this.afterHangId===t.id};if(navigator.share)try{await navigator.share({title:"눈사람 동네",text:r,url:e}),pe("wish_share",{...o,method:"share"});return}catch(a){if(a?.name==="AbortError"){pe("wish_share",{...o,method:"share_cancel"});return}}try{await navigator.clipboard.writeText(`${r}
${e}`),pe("wish_share",{...o,method:"clipboard"}),this.viewing?.id===t.id?(K("wish-copied").hidden=!1,he("링크를 복사했어요")):he("링크를 복사했어요. 대화방에 붙여 넣어 주세요",4e3)}catch{pe("wish_share",{...o,method:"prompt"}),prompt("아래 글을 복사해서 대화방에 붙여 넣어 주세요",`${r} ${e}`)}}isMine(t){return this.mine.has(t)}arrive(t){pe("wish_link_enter");const e=this.find(t);if(e)return this.openArrived(e);this.awaiting=t,this.game.net.send({t:"wishGet",id:t}),this.poseAt(null,1.6),setTimeout(()=>{this.awaiting===t&&(this.awaiting=null,he("소원등에서 내려간 소원이에요",3500))},4e3)}openArrived(t){this.poseAt(t.id,1.6),this.openCard(t),this.arrivedId=t.id,this.renderCard()}poseAt(t,e=.9){const n=t&&this.tree.slotWorld(t)||new T(0,2.4,Wi),s=new T(n.x,0,n.z);s.lengthSq()<.01&&s.set(0,0,1),s.normalize();const r=new T(s.z,0,-s.x),o=s.clone().multiplyScalar(Wi+1).addScaledVector(r,-1.1);this.game.teleport(o,Math.atan2(-s.x,-s.z));const a=this.game.camera.aspect<.9?7.5:5.5,l=new T(n.x,Math.max(2.4,n.y),n.z),c=l.clone().addScaledVector(s,a).addScaledVector(r,-.6);c.y=Math.max(2.2,l.y+.5),this.game.flyTo(c,l,e)}update(t,e){if(this.tree.tick(t),this.midnight.update(t),this.tree.showPaperTags(this.nearTree()&&!this.midnight.showing&&!e),this.landed!==this.tree.readable()){const s=this.readable();this.browsing&&(s.some(r=>r.id===this.viewing?.id)?this.renderPager():this.closeCard())}const n=e||!this.canReadNearby();this.readButton.hidden!==n&&(this.readButton.hidden=n)}saveSet(t,e){try{localStorage.setItem(t,JSON.stringify([...e].slice(-300)))}catch{}}}function Tw(i){const t=new Date(i);return`${t.getMonth()+1}월 ${t.getDate()}일`}const dd=3.4,Aw=.35,fd=2.1,Fi=.75,Rw=.04,pd=20*6e4,Cw=new ga(1,20).rotateX(-Math.PI/2),Pw=new We({color:"#a9c6e8",roughness:.15,metalness:.1,transparent:!0,opacity:0,depthWrite:!1});class Lw{constructor(t,e,n,s,r,o,a,l,c){this.scene=t,this.camera=e,this.controls=n,this.world=s,this.field=r,this.player=o,this.sound=a,this.net=l,this.stick=c,this.fx=new dM(t),this.wish=new Ew(this),t.add(o.group),o.pos.set((Math.random()<.5?-1:1)*(4.2+Math.random()*1.5),0,27.5+Math.random()*3),o.yaw=Math.PI,o.onStep=h=>{const u=r.sample(o.pos.x,o.pos.z)>.2;a.crunch(u?.55:.18),r.footprint(o.pos.x,o.pos.z,o.yaw,h)};try{this.hidden=new Set(JSON.parse(localStorage.getItem(ze("hidden"))??"[]"))}catch{}n.addEventListener("start",()=>this.dragging=!0),n.addEventListener("end",()=>{this.dragging=!1,this.dragEndT=0}),l.onMessage=h=>this.onServer(h);for(const h of s.sparrows)h.onFlush=u=>{const{near:f,pan:d}=this.hear(u,20);f>0&&this.sound.chirp(f,d)};window.addEventListener("keydown",h=>{if(h.target.tagName==="INPUT"||h.code==="Space"&&h.target.closest("#wish-read, #wish-card button"))return;if(this.keys.add(h.code),h.code==="Space"){h.preventDefault();const f=this.currentActions()[0];f&&this.act(f.id)}h.code==="Escape"&&(this.closeCard(),this.wish.closeCard());const u=Number(h.key);u>=1&&u<=Zo.length&&this.mode!=="decorating"&&this.react(Zo[u-1])}),window.addEventListener("keyup",h=>this.keys.delete(h.code)),window.addEventListener("blur",()=>this.keys.clear()),K("card").querySelector("[data-close]").addEventListener("click",()=>this.closeCard()),K("pet").addEventListener("click",()=>this.viewing&&this.pet(this.viewing)),K("share").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),K("photo").addEventListener("click",()=>this.viewing&&this.onPhoto(this.viewing)),K("report").addEventListener("click",()=>this.viewing&&this.report(this.viewing))}scene;camera;controls;world;field;player;sound;net;stick;ents=new Map;remotes=new Map;ducks=new Map;fx;mode="walk";editor=null;weather={snowing:!1,temp:null,code:null,firstSnow:!1,updatedAt:0};onEvent=()=>{};onAction=()=>{};onWeather=()=>{};onPhoto=()=>{};mold="duck";rolling=null;helping=null;moveTarget=null;keys=new Set;ray=new C0;camTween=null;stackTween=null;pending=new Map;melting=[];dragging=!1;dragEndT=99;vel=new T;breathT=2;lastMove=null;camYawVel=0;followMode=!0;director=!1;camPushing=!1;camSettle=0;viewOff=0;sentKey="";sentT=0;boardT=1;lead=0;sph=new dc;bumpCooldown=0;capToastT=0;viewing=null;idSeq=0;stateT=0;cardT=0;welcomed=!1;grewOnce=!1;myBubble=null;myBubbleT=0;hidden=new Set;capturing=!1;wish;get you(){return this.net.you}isMine(t){return t.crew.includes(this.you)}onServer(t){switch((t.t==="welcome"||t.t.startsWith("wish"))&&this.wish.onServer(t),t.t){case"welcome":{for(const e of[...this.ents.values()])e!==this.rolling&&this.removeEnt(e);for(const e of this.remotes.values())e.dispose();this.remotes.clear();for(const e of this.ducks.values())this.scene.remove(e.obj);this.ducks.clear();for(const e of t.snowmen)this.hidden.has(e.id)||this.addEnt(e);for(const e of t.players)this.addRemote(e);for(const e of t.ducks)this.addDuck(e);this.setWeather(t.weather),this.refreshCount(),this.refreshPresence(),this.welcomed||(this.welcomed=!0,setTimeout(()=>{this.wish.midnight.showing||this.sound.toll(1)},2600),this.arriveFromLink());return}case"join":t.p.id!==this.you&&this.addRemote(t.p),this.refreshPresence();return;case"leave":{const e=this.remotes.get(t.id);e&&(this.helping===e&&this.stopHelping("같이 밀던 사람이 동네를 떠났어요"),e.dispose(),this.remotes.delete(t.id)),this.refreshPresence();return}case"st":for(const e of t.ps){const n=e[0]===this.you?void 0:this.remotes.get(e[0]);n&&Py(e,n.state)}return;case"snowman":return this.upsert(t.s);case"remove":{const e=this.ents.get(t.id);if(!e||e===this.rolling)return;this.editor?.editingId()===t.id&&this.editor.forceClose(t.why==="melt"?"눈사람이 녹았어요":"눈사람이 사라졌어요"),this.viewing===e&&this.closeCard(),t.why==="melt"?this.meltAway(e):t.why!=="pick"&&t.why!=="stack"?(this.fx.puff(new T(e.data.pos[0],e.built.height*.5,e.data.pos[1]),22,1.2),this.removeEnt(e)):this.removeEnt(e),this.refreshCount();return}case"duck":this.addDuck(t.d);return;case"duckRemove":{const e=this.ducks.get(t.id);e&&(this.fx.puff(e.obj.position.clone().setY(.15),6,.4),this.scene.remove(e.obj),this.ducks.delete(t.id));return}case"react":t.id===this.you?this.showMyBubble(t.e):this.remotes.get(t.id)?.react(t.e);return;case"weather":this.setWeather(t.w);return;case"notice":he(t.msg);return;case"full":this.onAction("full"),he("채널이 가득 찼어요",4e3);return}}setWeather(t){const e=this.weather.snowing;this.weather=t,this.world.setHeavySnow(t.snowing),this.onWeather(t),t.snowing&&!e&&this.welcomed&&he("보신각에 눈이 오기 시작했어요",4e3)}addRemote(t){if(this.remotes.has(t.id))return;const e=new fM(this.scene,t);this.remotes.set(t.id,e),e.model.onStep=n=>{const{near:s,pan:r}=this.hear(e.model.pos,16);if(s<=0)return;const o=this.field.sample(e.model.pos.x,e.model.pos.z)>.2;this.sound.crunch((o?.5:.16)*Math.pow(s,1.5),r||.001),this.field.footprint(e.model.pos.x,e.model.pos.z,e.model.yaw,n)},this.welcomed&&this.sound.hello()}hear(t,e){const n=t.x-this.player.pos.x,s=t.z-this.player.pos.z,r=Math.hypot(n,s),o=this.camera.getWorldDirection(new T),a=r<.3?0:Ne.clamp((n*-o.z+s*o.x)/r*.8,-1,1);return{near:Math.max(0,1-r/e),pan:a}}ambience(t){const e=(l,c)=>{const h=new T(Math.sin(c),0,Math.cos(c));this.fx.breath(l.clone().addScaledVector(h,.34).setY(.98),h)};this.breathT-=t,this.breathT<=0&&this.mode!=="decorating"&&(this.breathT=2.4+Math.random()*1.4,e(this.player.pos,this.player.yaw));let n=0,s=.5,r=0;for(const l of this.remotes.values())if(l.breathT-=t,l.breathT<=0&&(l.breathT=2.4+Math.random()*1.6,l.model.group.visible&&l.model.pos.distanceTo(this.player.pos)<22&&e(l.model.pos,l.model.yaw)),l.rollLevel>.05&&l.ballPos){const{near:c,pan:h}=this.hear(l.ballPos,18),u=l.rollLevel*Math.pow(c,1.5);u>n&&(n=u,s=l.ballR,r=h)}this.sound.rollFar(n,s,r);let o=0,a=0;for(const l of this.world.stalls){const{near:c,pan:h}=this.hear(l,11);c>o&&(o=c,a=h)}this.sound.sizzle(o,a)}refreshPresence(){K("channel").textContent=this.net.offline?"혼자":`${this.net.channel}채널`,K("presence").textContent=`${this.remotes.size+1}명`}upsert(t){if(this.hidden.has(t.id))return;const e=this.ents.get(t.id);if(e===this.rolling&&this.rolling)return;if(this.stackTween?.target.data.id===t.id){this.pending.set(t.id,t);return}if(!e){this.addEnt(t),this.refreshCount();return}const n=md(e.data);for(this.editor?.editingId()===t.id&&!t.done?Object.assign(e.data,{...t,...ea(e.data)}):e.data=t;e.quats.length<e.data.balls.length;)e.quats.push(new gn().random());md(e.data)!==n&&(this.rebuild(e),t.done&&!n.includes('"done":true')&&(e.wobbleV=1.4)),this.viewing===e&&this.renderCard(e),this.refreshCount()}newId(){return`u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}${(this.idSeq++).toString(36)}`}addEnt(t){const e=t.balls.map(()=>new gn().random()),n=Fu(t,e);this.scene.add(n.root);const s={data:t,built:n,quats:e,label:null,wobble:0,wobbleV:0,puddle:null};return this.ents.set(t.id,s),this.refreshLabel(s),s}rebuild(t){this.scene.remove(t.built.root),t.built.dispose(),t.built=Fu(t.data,t.quats),this.scene.add(t.built.root),this.refreshLabel(t)}removeEnt(t){this.scene.remove(t.built.root),t.built.dispose(),this.disposeLabel(t),t.puddle&&this.scene.remove(t.puddle),this.ents.delete(t.data.id)}meltAway(t){this.ents.delete(t.data.id),this.disposeLabel(t);const e=t.built.root,n=t.puddle;this.melting.push({root:e,t:0,dispose:()=>{this.scene.remove(e),t.built.dispose(),n&&this.scene.remove(n)}})}disposeLabel(t){t.label&&(this.scene.remove(t.label),t.label.material.map?.dispose(),t.label.material.dispose(),t.label=null)}refreshLabel(t){this.disposeLabel(t),!(!t.data.done||!t.data.name)&&(t.label=na(t.data.name,{size:.038,bg:"rgba(255,255,255,0.85)",fg:"#1e2838",fixed:!0}),t.label.position.set(t.data.pos[0],t.built.height+.45,t.data.pos[1]),this.scene.add(t.label))}refreshCount(){}addDuck(t){if(this.ducks.has(t.id))return;const e=eM(t.mold);e.position.set(t.pos[0],0,t.pos[1]),e.rotation.y=t.rotY,this.scene.add(e),this.ducks.set(t.id,{data:t,obj:e})}click(t){if(this.ray.setFromCamera(t,this.camera),this.mode==="decorating"){this.editor?.handleClick(this.ray);return}if(this.mode==="stacking"||this.mode==="helping"||this.wish.click(this.ray))return;const e=[...this.ents.values()].filter(o=>o!==this.rolling).map(o=>o.built.root),n=this.ray.intersectObjects(e,!0)[0];if(n){const o=this.entOf(n.object);if(o?.data.done){this.openCard(o);return}}const r=this.ray.intersectObject(this.world.ground,!1)[0]?.point??n?.point;r&&(this.moveTarget=new T(Ne.clamp(r.x,-Nn,Nn),0,Ne.clamp(r.z,-Nn,Nn)))}entOf(t){for(;t;){for(const e of this.ents.values())if(e.built.root===t)return e;t=t.parent}}nearest(t=fd){let e=null,n=1/0;for(const s of this.ents.values()){if(s===this.rolling)continue;const r=Math.hypot(s.data.pos[0]-this.player.pos.x,s.data.pos[1]-this.player.pos.z)-s.data.balls[0];r<t&&r<n&&(n=r,e=s)}return e}nearRollingRemote(){for(const t of this.remotes.values()){const e=t.ballPos;if(!(!e||t.state.mode!=="rolling")&&Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)<t.ballR+1.8)return t}return null}stackTarget(){if(!this.rolling)return null;const t=this.rolling.data.balls[0],[e,n]=this.rolling.data.pos;let s=null,r=1/0;for(const o of this.ents.values()){if(o===this.rolling||o.data.done||o.data.balls.length>=Mf)continue;const a=Math.hypot(o.data.pos[0]-e,o.data.pos[1]-n)-o.data.balls[0]-t;a<.9&&a<r&&(r=a,s=o)}return s}pushers(){let t=1;for(const e of this.remotes.values())e.state.mode==="helping"&&e.state.help===this.you&&t++;return t}currentActions(){if(this.mode==="rolling"){const o=[];return this.stackTarget()&&o.push({id:"stack",label:"위에 올리기",main:!0}),o.push({id:"release",label:"놓기",main:o.length===0}),o}if(this.mode==="helping")return[{id:"unhelp",label:"그만 밀기",main:!0}];if(this.mode!=="walk")return[];const t=[];this.nearRollingRemote()&&t.push({id:"help",label:"같이 밀기",main:!0});const n=this.nearest(),s=this.decoTarget(n);if(!n&&s&&t.push({id:"decorate",label:"꾸미기",main:!t.length}),n&&!n.data.done){const o=this.isMine(n.data);o&&n.data.balls.length>=2&&t.push({id:"decorate",label:"꾸미기",main:!t.length}),o&&n.data.balls.length===1&&t.push({id:"resume",label:"다시 굴리기",main:!t.length}),n.data.owner===this.you&&t.push({id:"destroy",label:"허물기"})}else n&&n.data.done&&(t.push({id:"view",label:"구경하기",main:!t.length}),t.push({id:"pet",label:"멋져요"}));this.wish.nearTree()&&t.push({id:"wish",label:"소원 걸기",main:t.length===0}),t.push({id:"make",label:"눈덩이 만들기",main:t.length===0});const r=Zc.find(o=>o.id===this.mold);return t.push({id:"mold",label:`${r.label} 찍기`}),t}decoTarget(t){const e=t??this.nearest(fd+1.8);return e&&!e.data.done&&this.isMine(e.data)&&e.data.balls.length>=2?e:null}act(t){this.onAction(t),this.sound.tick();const e=t==="decorate"?this.decoTarget(this.nearest()):this.nearest();switch(t){case"make":return this.makeBall();case"release":return this.release();case"stack":return this.stack();case"resume":e&&this.resume(e);return;case"decorate":e&&this.editor&&(this.editor.open(e),this.onEvent("decorate"));return;case"destroy":e&&(this.fx.puff(new T(e.data.pos[0],e.built.height*.5,e.data.pos[1]),26,1.4),this.sound.thump(.3),this.net.send({t:"destroy",id:e.data.id}),this.removeEnt(e));return;case"view":e&&this.openCard(e);return;case"pet":e&&this.pet(e);return;case"help":{const n=this.nearRollingRemote();n&&(this.helping=n,this.mode="helping",this.moveTarget=null,this.sound.crunch(.6),he(`${n.state.name} 님과 같이 미는 중`));return}case"unhelp":return this.stopHelping();case"mold":return this.stampMold();case"wish":return this.wish.openCompose()}}stopHelping(t){this.helping=null,this.mode="walk",t&&he(t)}forward(){return new T(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw))}makeBall(){const t=this.forward(),e=this.player.pos.clone().addScaledVector(t,Ms+Fi);if(this.field.sample(e.x,e.z)<.2){he("눈이 있는 곳에서 만들 수 있어요");return}if(this.blocked(e,Ms,null)){he("조금 넓은 곳에서 만들어요");return}const n=Cf(this.newId(),this.player.group.name,this.you,[e.x,e.z],Ms,this.net.now()),s=this.addEnt(n);this.rolling=s,this.mode="rolling",this.moveTarget=null,this.grewOnce=!1,this.sound.crunch(.9),this.fx.puff(e,6,.5),this.returnCamera(.6),this.onEvent("make")}resume(t){const e=t.data.balls[0],n=new T(t.data.pos[0]-this.player.pos.x,0,t.data.pos[1]-this.player.pos.z).normalize();this.player.yaw=Math.atan2(n.x,n.z),this.player.pos.set(t.data.pos[0],0,t.data.pos[1]).addScaledVector(n,-(e+Fi)),this.rolling=t,this.mode="rolling",this.moveTarget=null,this.net.send({t:"pick",id:t.data.id}),this.returnCamera(.6)}ballState(t){const e=t.built.balls[0].quaternion;return{id:t.data.id,r:t.data.balls[0],x:t.data.pos[0],z:t.data.pos[1],q:[e.x,e.y,e.z,e.w]}}release(){if(!this.rolling)return;this.lastMove=null;const t=this.rolling;this.net.send({t:"place",ball:this.ballState(t)}),this.rolling=null,this.mode="walk",this.sound.roll(0,t.data.balls[0]),this.sound.crunch(.6),this.onEvent("release")}stack(){const t=this.stackTarget(),e=this.rolling;if(!t||!e)return;const n=e.data.balls[0],s=Pf(t.data.balls[t.data.balls.length-1],n);if(s==="big")return he("아래 눈덩이보다 커요");if(s==="small")return he("조금 더 키워야 올릴 수 있어요");this.net.send({t:"stack",ball:this.ballState(e),target:t.data.id}),t.data.balls.length===1&&(t.data.rotY=Math.atan2(this.player.pos.x-t.data.pos[0],this.player.pos.z-t.data.pos[1]),this.rebuild(t));const r=e.built.balls[0],o=new T;r.getWorldPosition(o);const a=Qc([...t.data.balls,n]),l=new T(t.data.pos[0],a[a.length-1],t.data.pos[1]),c=r.getWorldQuaternion(new gn);this.scene.remove(e.built.root),this.ents.delete(e.data.id),r.removeFromParent(),r.position.copy(o),r.quaternion.copy(c),this.scene.add(r),this.stackTween={ball:r,from:o,to:l,target:t,r:n,quat:c,prevLen:t.data.balls.length,t:0},this.rolling=null,this.mode="stacking",this.sound.roll(0,n)}finishStack(){const t=this.stackTween;this.scene.remove(t.ball);const e=t.target,n=e.built.root.getWorldQuaternion(new gn).invert();e.quats[t.prevLen]=n.multiply(t.quat),this.stackTween=null;const s=this.pending.get(e.data.id);this.pending.delete(e.data.id),s?e.data=s:e.data.balls.length===t.prevLen&&(e.data.balls.push(t.r),e.data.crew.includes(this.you)||e.data.crew.push(this.you)),this.rebuild(e),e.wobbleV=2.2,this.sound.thump(t.r),this.fx.puff(new T(e.data.pos[0],t.to.y-t.r*.7,e.data.pos[1]),18,.9),this.mode="walk",this.onEvent("stack"),e.data.balls.length===2&&he("이제 꾸밀 수 있어요")}stampMold(){const t=this.forward(),e=this.player.pos.clone().addScaledVector(t,.7);if(this.field.sample(e.x,e.z)<.2)return he("눈이 있는 곳에서 찍을 수 있어요");this.field.dig(e.x,e.z,.25,.6),this.net.send({t:"duck",mold:this.mold,x:e.x,z:e.z,rotY:this.player.yaw+(Math.random()-.5)*.4}),this.sound.crunch(.8),this.sound.pop()}pet(t){t.data.done&&(this.net.send({t:"pet",id:t.data.id}),t.data.pets++,t.data.meltAt+=bf,t.wobbleV=.9,this.fx.hearts(new T(t.data.pos[0],t.built.height+.1,t.data.pos[1]),3),this.sound.chime("pet"),this.viewing===t&&this.renderCard(t))}react(t){this.net.send({t:"react",e:t})}showMyBubble(t){this.myBubble&&(this.player.group.remove(this.myBubble),this.myBubble.material.map?.dispose(),this.myBubble.material.dispose()),this.myBubble=na(t,{size:.36,bg:"rgba(255,255,255,0.94)",fg:"#1e2838"}),this.myBubble.position.y=2.5,this.player.group.add(this.myBubble),this.myBubbleT=2.4}report(t){if(!this.isMine(t.data)&&confirm("이 눈사람을 신고할까요?")){this.net.send({t:"report",id:t.data.id}),this.hidden.add(t.data.id);try{localStorage.setItem(ze("hidden"),JSON.stringify([...this.hidden].slice(-300)))}catch{}this.closeCard(),this.removeEnt(t),this.refreshCount(),he("신고했어요")}}shareUrl(t){const e=document.querySelector('meta[name="share-base"]')?.content??"",n=new URL(e.startsWith("https://")?e+"/":location.href);return n.search="",n.hash="",this.net.offline||n.searchParams.set("c",String(this.net.channel)),n.searchParams.set("s",t.data.id),n.toString()}async share(t){const e=this.shareUrl(t),n=`${t.data.name} 보러 와 줘`;this.onEvent("share");try{if(navigator.share){await navigator.share({title:"눈사람 동네",text:n,url:e});return}}catch{}try{await navigator.clipboard.writeText(`${n}
${e}`),he("링크를 복사했어요")}catch{prompt("링크",e)}}arriveFromLink(){const t=new URLSearchParams(location.search).get("w");if(t&&/^[\w-]{1,48}$/.test(t))return this.wish.arrive(t);const e=new URLSearchParams(location.search).get("s");if(!e)return;const n=this.ents.get(e);if(!n){he("이미 녹은 눈사람이에요",3500);return}this.photoPose(n,1.6),this.openCard(n)}openCard(t){this.wish.closeCard(),this.viewing=t,this.renderCard(t),K("card").hidden=!1}closeCard(){this.viewing=null,K("card").hidden=!0}renderCard(t){const e=t.data;K("card-name").textContent=e.name||"이름 없는 눈사람",K("card-sign").textContent=e.sign;const n=Math.max(0,e.meltAt-this.net.now()),s=this.isMine(e);K("card-meta").innerHTML=`${Dw(e.maker||"익명")}${e.crew.length>1?` 외 ${e.crew.length-1}명`:""}`;const r=K("card-melt");r.textContent=n>300*24*36e5?"":`${Iw(n)} 뒤에 녹아요`,r.classList.toggle("warn",n<pd),K("pet-count").textContent=`${e.pets}`,K("report").hidden=s||e.owner==="park"}flyTo(t,e,n=.7){this.camTween={p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:t,t1:e,t:0,dur:n}}get cameraBusy(){return this.camTween!==null}portrait(){return this.camera.aspect<.9?1.3:1}camWant(){const t=this.mode==="rolling"||this.mode==="helping",e=this.rolling?.data.balls[0]??this.helping?.ballR??0;return t?{h:1.1,lead:(e+Fi)*.7,off:.5,dist:(7+e*3)*this.portrait(),phi:1.17}:{h:1.4,lead:0,off:0,dist:7*this.portrait(),phi:1.4}}camTarget(t,e){return new T(this.player.pos.x+Math.sin(this.player.yaw)*t,e,this.player.pos.z+Math.cos(this.player.yaw)*t)}inputFrame=null;inputForward(){const t=this.dragging||this.keys.has("KeyQ")||this.keys.has("KeyE");if(!this.inputFrame||t){const e=this.camera.position.clone().sub(this.controls.target),n=Math.atan2(e.x,e.z)+Math.PI-this.viewOff;this.inputFrame=new T(Math.sin(n),0,Math.cos(n))}return this.inputFrame.clone()}returnCamera(t=.7,e=!1){const n=this.camWant(),s=this.camera.position.clone().sub(this.controls.target),r=(e||s.x*s.x+s.z*s.z<.01?this.player.yaw+Math.PI:Math.atan2(s.x,s.z)-this.viewOff)+n.off;this.viewOff=n.off,this.lead=n.lead;const o=this.camTarget(n.lead,n.h);this.flyTo(o.clone().add(new T().setFromSphericalCoords(n.dist,n.phi,r)),o,t)}followCam(t){const e=this.camWant(),n=this.camera.position.clone().sub(this.controls.target);this.sph.setFromVector3(n);const s=!this.dragging&&this.dragEndT>1.2,r=this.mode==="decorating"?0:(this.keys.has("KeyQ")?1:0)-(this.keys.has("KeyE")?1:0);let o=r*1.9;if((this.mode==="rolling"||this.mode==="helping")&&!r&&s){const u=this.player.yaw-(this.sph.theta-this.viewOff)-Math.PI,f=Math.atan2(Math.sin(u),Math.cos(u));o=Ne.clamp(f*2,-2.4,2.4)}else if(this.followMode&&!r&&this.lastMove&&s){const u=Math.atan2(this.lastMove.x,this.lastMove.z)-(this.sph.theta-this.viewOff)-Math.PI;o=Math.sin(u)*Ne.smoothstep(Math.cos(u),-.9,-.2)*1.4}this.camYawVel+=(o-this.camYawVel)*Math.min(1,t*(r||Math.abs(o)<Math.abs(this.camYawVel)?10:6));const l=1-Math.exp(-t*3),c=(e.off-this.viewOff)*l;this.viewOff+=c,this.sph.theta+=this.camYawVel*t+c;const h=this.mode==="rolling"||this.mode==="helping";h!==this.camPushing&&(this.camPushing=h,this.camSettle=1.4),this.camSettle>0?(this.camSettle-=t,this.sph.phi+=(e.phi-this.sph.phi)*l*1.6,this.sph.radius+=(e.dist-this.sph.radius)*l*1.6):s&&this.lastMove&&(this.sph.phi+=(e.phi-this.sph.phi)*(1-Math.exp(-t*1.2)),h&&this.sph.radius<e.dist&&(this.sph.radius+=(e.dist-this.sph.radius)*l)),this.lead+=(e.lead-this.lead)*l,this.controls.target.lerp(this.camTarget(this.lead,e.h),1-Math.exp(-t*14)),n.setFromSpherical(this.sph),this.camera.position.copy(this.controls.target).add(n)}holeTarget(){if(this.mode==="decorating"||this.capturing)return null;let t=null;if(this.mode==="rolling"&&this.rolling){const e=this.rolling.data;t={p:new T(e.pos[0],e.balls[0]*.86,e.pos[1]),r:e.balls[0]}}else if(this.mode==="helping"&&this.helping?.ballPos){const e=this.helping.ballPos;t={p:new T(e.x,this.helping.ballR*.86,e.z),r:this.helping.ballR}}return{p:this.player.pos.clone().setY(.75),near:1.2+(t?t.r*2+Fi:0),ball:t}}setCapture(t){this.player.setLabelVisible(!t);for(const e of this.remotes.values())e.model.setLabelVisible(!t);for(const e of this.ents.values())e.label&&(e.label.visible=!t);this.capturing=t}teleport(t,e){this.player.pos.copy(t),this.player.yaw=e}photoPose(t,e=.9){const[n,s]=t.data.pos,r=new T(Math.sin(t.data.rotY),0,Math.cos(t.data.rotY)),o=new T(r.z,0,-r.x),a=t.data.balls[0],l=new T(n,0,s).addScaledVector(r,a*.4).addScaledVector(o,-(a+.75));this.teleport(l,t.data.rotY);const c=t.built.height,h=new T(n,c*.5,s).addScaledVector(o,-.4),u=Math.max(3.2,c*1.2+1.9);this.flyTo(h.clone().addScaledVector(r,u).addScaledVector(o,1).add(new T(0,c*.12+.3,0)),h,e)}update(t){this.bumpCooldown-=t,this.capToastT-=t,this.wish.update(t,this.capturing);let e=0;this.lastMove=null,this.mode==="walk"||this.mode==="rolling"?e=this.move(t):this.mode==="helping"?(e=this.followHelp(t),e>.5&&(this.lastMove=this.forward())):this.sound.roll(0,.3);const n=this.mode==="rolling"||this.mode==="helping";if(this.player.animate(t,e,n),this.player.setLabelVisible(!n&&!this.capturing),this.dragEndT+=t,this.mode!=="decorating"&&!this.camTween&&!this.director&&this.followCam(t),this.camTween){const a=this.camTween;a.t=Math.min(1,a.t+t/a.dur);const l=1-Math.pow(1-a.t,3);this.camera.position.lerpVectors(a.p0,a.p1,l),this.controls.target.lerpVectors(a.t0,a.t1,l),a.t>=1&&(this.camTween=null)}if(this.stackTween){const a=this.stackTween;a.t=Math.min(1,a.t+t/.5);const l=a.t<.5?2*a.t*a.t:1-Math.pow(-2*a.t+2,2)/2;a.ball.position.lerpVectors(a.from,a.to,l),a.ball.position.y+=Math.sin(Math.PI*l)*.9,a.t>=1&&this.finishStack()}const s=this.net.now();for(const a of this.ents.values())this.updateEnt(a,t,s);for(let a=this.melting.length-1;a>=0;a--){const l=this.melting[a];l.t+=t/2.2,l.root.scale.set(1+l.t*.6,Math.max(.001,1-l.t),1+l.t*.6),l.t>=1&&(l.dispose(),this.melting.splice(a,1))}for(const a of this.ducks.values()){const l=a.data.meltAt-s,c=l<5*6e4?Math.max(.3,l/(5*6e4)):1;a.obj.scale.set(1,c,1)}const r=this.mode==="decorating"?this.ents.get(this.editor?.editingId()??""):void 0,o=r?Math.hypot(this.camera.position.x-r.data.pos[0],this.camera.position.z-r.data.pos[1]):0;for(const a of this.remotes.values()){a.update(t,(c,h,u,f)=>this.field.dig(c,h,u*.7,Math.min(1,f*2.2)));const l=a.model.pos;a.model.group.visible=!r||Math.hypot(this.camera.position.x-l.x,this.camera.position.z-l.z)>o-.3,this.capturing&&a.model.setLabelVisible(!1)}if(this.myBubble&&(this.myBubbleT-=t,this.myBubbleT<=0&&(this.player.group.remove(this.myBubble),this.myBubble=null)),this.ambience(t),this.world.critters(t,this.player.pos,[this.player.pos,...[...this.remotes.values()].map(a=>a.model.pos)]),this.boardT-=t,this.boardT<=0){this.boardT=4;let a=null;for(const l of this.ents.values())l.data.done&&l.data.owner!=="park"&&l.data.pets>0&&l.data.pets>(a?.pets??0)&&(a=l.data);this.world.setBillboard(a?{name:a.name||"이름 없는 눈사람",maker:a.maker||"익명",pets:a.pets}:null)}if(this.fx.update(t),this.field.update(t),this.viewing&&(Math.hypot(this.viewing.data.pos[0]-this.player.pos.x,this.viewing.data.pos[1]-this.player.pos.z)>25&&this.closeCard(),this.cardT+=t,this.cardT>1&&(this.cardT=0,this.renderCard(this.viewing))),this.stateT+=t,this.stateT>=.1){this.stateT=0;const a=this.player,l={t:"state",x:+a.pos.x.toFixed(2),z:+a.pos.z.toFixed(2),yaw:+a.yaw.toFixed(2),mode:this.mode==="stacking"?"walk":this.mode,ball:this.rolling&&this.mode==="rolling"?this.ballState(this.rolling):null,help:this.helping?.state.id??null},c=JSON.stringify(l);this.sentT+=.1,(c!==this.sentKey||this.sentT>2)&&(this.sentKey=c,this.sentT=0,this.net.send(l))}rM(this.currentActions(),a=>this.act(a)),K("molds").hidden=this.mode!=="walk"}updateEnt(t,e,n){let s=1;if(t!==this.rolling){const o=t.data.meltAt-n,a=t.data.done?pd:5*6e4;if(o<a){const l=Math.max(0,o/a);s=.78+.22*l,t.puddle||(t.puddle=new ee(Cw,Pw.clone()),t.puddle.position.set(t.data.pos[0],.015,t.data.pos[1]),t.puddle.receiveShadow=!0,this.scene.add(t.puddle)),t.puddle.scale.setScalar(t.data.balls[0]*(1.2+(1-l)*.9)),t.puddle.material.opacity=.15+(1-l)*.45}else t.puddle&&(this.scene.remove(t.puddle),t.puddle=null)}(t.wobble!==0||t.wobbleV!==0)&&(t.wobbleV+=(-90*t.wobble-9*t.wobbleV)*e,t.wobble+=t.wobbleV*e,Math.abs(t.wobble)<5e-4&&Math.abs(t.wobbleV)<.005&&(t.wobble=t.wobbleV=0));const r=1+(1-s)*.45;if(t.built.body.scale.set((1+t.wobble*.5)*r,(1-t.wobble)*s,(1+t.wobble*.5)*r),t.label){const o=Math.hypot(t.data.pos[0]-this.player.pos.x,t.data.pos[1]-this.player.pos.z);t.label.visible=!this.capturing&&(o<13||t===this.viewing),t.label.position.y=t.built.height*s+.45}}followHelp(t){const e=this.helping,n=e.ballPos;if(!n||e.state.mode!=="rolling")return this.stopHelping("공 주인이 손을 뗐어요"),0;const r=[...this.remotes.values()].filter(g=>g.state.mode==="helping"&&g.state.help===e.state.id).map(g=>g.state.id).concat(this.you).sort().indexOf(this.you),o=e.state.yaw,a=new T(Math.sin(o),0,Math.cos(o)),l=new T(-a.z,0,a.x),c=e.ballR,h=[1,-1,1.8,-1.8][r%4]*(.45+c*.55),u=new T(n.x,0,n.z).addScaledVector(a,-(c+Fi*.7)).addScaledVector(l,h),f=this.player.pos.clone();this.player.pos.lerp(u,1-Math.exp(-t*8));let d=o-this.player.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;return this.player.yaw+=d*(1-Math.exp(-t*8)),this.player.pos.distanceTo(f)/Math.max(t,1e-4)}move(t){const e=this.player,n=new T,s=this.keys;let r=(s.has("KeyW")||s.has("ArrowUp")?1:0)-(s.has("KeyS")||s.has("ArrowDown")?1:0),o=(s.has("KeyD")||s.has("ArrowRight")?1:0)-(s.has("KeyA")||s.has("ArrowLeft")?1:0);this.stick.active&&(r=Math.abs(this.stick.y)>.2?this.stick.y:0,o=Math.abs(this.stick.x)>.2?this.stick.x:0);const a=this.rolling,l=a?a.data.balls[0]:0,c=a?this.pushers():1,h=Ny(c);zu(a?`지름 ${(l*2).toFixed(1)}m${c>1?`, ${c}명이 미는 중`:""}`:null);const u=3.4-l*1.3,f=e.yaw;let d=0;const g=v=>Math.atan2(Math.sin(v),Math.cos(v));if(!r&&!o&&(this.inputFrame=null),r||o){this.moveTarget=null;const v=this.inputForward(),R=new T(-v.z,0,v.x);n.addScaledVector(v,r).addScaledVector(R,o);const C=Math.min(1,n.length());n.normalize().multiplyScalar(this.stick.active?C:1)}else if(this.moveTarget){n.subVectors(this.moveTarget,e.pos),n.y=0;const v=n.length();v<(a?.05:.12)?(this.moveTarget=null,n.set(0,0,0)):n.normalize().multiplyScalar(a?1:Math.min(1,.25+v/.8))}const _=(l-Ms)/(pc-Ms),m=a?dd*Math.max(.3,1-_*(c>1?.35:.75))*(1+.15*(c-1)):dd;let p;if(a){if(this.vel.set(0,0,0),n.lengthSq()===0)return this.sound.roll(0,l),0;const v=g(Math.atan2(n.x,n.z)-e.yaw);e.yaw+=Ne.clamp(v,-u*t,u*t),d=Math.max(0,Math.cos(v))*Math.min(1,n.length()),p=this.forward().multiplyScalar(d)}else{if(this.vel.lerp(n,Math.min(1,t*(n.lengthSq()>this.vel.lengthSq()?12:16))),this.vel.lengthSq()<6e-4)return this.vel.set(0,0,0),0;n.lengthSq()>0&&(e.yaw+=g(Math.atan2(this.vel.x,this.vel.z)-e.yaw)*(1-Math.exp(-t*12))),p=this.vel}this.lastMove=p.lengthSq()>.04?p.clone().normalize():null;const w=e.pos.clone().addScaledVector(p,m*t);if(this.resolve(w,Aw),w.x=Ne.clamp(w.x,-Nn,Nn),w.z=Ne.clamp(w.z,-Nn,Nn),a){const v=this.forward(),R=w.clone().addScaledVector(v,l+Fi);if(this.blocked(R,l,a)||Math.abs(R.x)>Nn||Math.abs(R.z)>Nn){this.bumpCooldown<=0&&(this.bumpCooldown=1.5,this.sound.crunch(.4)),this.moveTarget=null,this.sound.roll(0,l);const I=e.pos.clone().addScaledVector(v,l+Fi),b=new T(a.data.pos[0],0,a.data.pos[1]);return this.blocked(I,l,a)?this.blocked(b,l,a)||(e.yaw=f):this.placeRolling(I,0,h),0}const C=new T(a.data.pos[0],0,a.data.pos[1]),P=R.distanceTo(C);return e.pos.copy(w),this.placeRolling(R,P,h),l>=h-.001&&c===1&&h<pc&&this.capToastT<=0&&(this.capToastT=12,he("더 키우려면 같이 밀 사람이 필요해요")),m*d+(e.yaw!==f?1:0)}const x=w.distanceTo(e.pos);return e.pos.copy(w),x/Math.max(t,1e-4)}placeRolling(t,e,n){const s=this.rolling;let r=s.data.balls[0];const o=new T(s.data.pos[0],0,s.data.pos[1]),a=t.clone().sub(o);s.data.pos=[t.x,t.z];const l=s.built.balls[0];if(e>1e-5){const c=new T(a.z,0,-a.x).normalize(),h=new gn().setFromAxisAngle(c,e/r);l.quaternion.premultiply(h),s.quats[0].copy(l.quaternion);const u=t.clone().addScaledVector(a.clone().normalize(),r*.75),f=this.field.sample(u.x,u.z);f>.05&&r<n&&(r=Math.min(n,Math.sqrt(r*r+Rw*e*f)),s.data.balls[0]=r,!this.grewOnce&&r>=.45&&(this.grewOnce=!0,this.onEvent("grow"))),this.field.dig(t.x,t.z,r*.7,Math.min(1,e*2.2)),this.sound.roll(Math.min(1,e/.05)*(f>.05?1:.35),r)}else this.sound.roll(0,r);s.built.root.position.set(t.x,0,t.z),l.scale.setScalar(r),l.position.y=r*.86}blocked(t,e,n){for(const s of this.world.colliders)if(Math.hypot(s.x-t.x,s.z-t.z)<s.r+e*.9)return!0;for(const s of this.ents.values())if(s!==n&&Math.hypot(s.data.pos[0]-t.x,s.data.pos[1]-t.z)<s.data.balls[0]+e*.95)return!0;return!1}resolve(t,e){const n=(s,r,o)=>{const a=t.x-s,l=t.z-r,c=Math.hypot(a,l),h=o+e;c<h&&c>1e-4&&(t.x=s+a/c*h,t.z=r+l/c*h)};for(const s of this.world.colliders)n(s.x,s.z,s.r);for(const s of this.ents.values())s!==this.rolling&&n(s.data.pos[0],s.data.pos[1],s.data.balls[0]*.95)}}function md(i){return JSON.stringify({...ea(i),balls:i.balls,done:i.done,pos:i.pos})}function Iw(i){const t=Math.ceil(i/6e4);return t<60?`${t}분`:`${Math.floor(t/60)}시간 ${t%60}분`}function Dw(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}class Uw{x=0;y=0;active=!1;enabled;base;knob;id=null;R=46;constructor(){if(this.base=document.getElementById("stick"),this.knob=this.base.querySelector(".knob"),this.enabled=matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).has("touch"),this.base.hidden=!this.enabled,!this.enabled)return;const t=n=>{if(n.pointerId!==this.id)return;const s=this.base.getBoundingClientRect();let r=n.clientX-(s.left+s.width/2),o=n.clientY-(s.top+s.height/2);const a=Math.hypot(r,o);a>this.R&&(r=r/a*this.R,o=o/a*this.R),this.knob.style.transform=`translate(${r}px, ${o}px)`,this.x=r/this.R,this.y=-o/this.R};this.base.addEventListener("pointerdown",n=>{this.id=n.pointerId,this.active=!0,this.base.setPointerCapture(n.pointerId),t(n),n.preventDefault()}),this.base.addEventListener("pointermove",t);const e=n=>{n.pointerId===this.id&&(this.id=null,this.active=!1,this.x=this.y=0,this.knob.style.transform="")};this.base.addEventListener("pointerup",e),this.base.addEventListener("pointercancel",e)}show(t){this.enabled&&(this.base.hidden=!t)}}const Si=(i,t,e=1)=>{const n=Math.hypot(i,t,e);return[i/n,t/n,e/n]},Zn=(i,t,e=.34,n=.24,s=0)=>[{id:i,b:t,d:Si(-e,n),rot:s},{id:i,b:t,d:Si(e,n),rot:-s}],Jn=(i,t,e,n=5,s=.36,r=-.26)=>Array.from({length:n},(o,a)=>{const l=n===1?0:a/(n-1)*2-1;return{id:i,b:t,d:Si(l*s,r+e*(l*l-.5)),rot:0}}),fl=(i,t,e=.5)=>[{id:"leaf",b:i,d:Si(-.32,e),rot:t},{id:"leaf",b:i,d:Si(.32,e),rot:-t}],gd=(i,t,e=[.38,.08,-.22])=>e.map(n=>({id:i,b:t,d:Si(0,n),rot:0})),pl=i=>[{id:"tangerine",b:i,d:Si(-.5,-.08),rot:0},{id:"tangerine",b:i,d:Si(.5,-.08),rot:0}],_d=36e5,Qn=(i,t,e,n,s)=>({...Jc(),id:i,balls:n,pos:[t,e],rotY:Math.atan2(-t,-e)+(Math.random()-.5)*.5,nose:"carrot",arms:"branch",armPose:0,maker:"",owner:"park",crew:[],pets:0,createdAt:Date.now()-Math.random()*6*_d,meltAt:Date.now()+365*24*_d,done:!0,...s});function Nw(i=""){return Ow().map(t=>({...t,id:t.id+i}))}function Ow(){return[Qn("seed-daeri",11,-12,[.72,.55,.4],{name:"김대리",maker:"느린 발걸음",tilt:-7,stuck:[...Zn("stone",2,.32,.14),...fl(2,.45,.42),...Jn("berry",2,-.08,3,.18,-.34)],neck:"lanyard",neckColor:je[1],armPose:0,held:"coffee",sign:"월요일 출근 중",pets:41}),Qn("seed-bear",-12,8,[.7,.5,.38],{name:"하락장 버티는 중",maker:"파란 차트",snow:"dirty",stuck:[...Zn("coal",2,.32,.2),...Jn("stone",2,-.14,5),...fl(2,.5,.48)],nose:"pinecone",armPose:1,hat:"bucket",neck:"scarf",neckColor:je[1],held:"phone",sign:"-32.7% 존버",pets:128}),Qn("seed-hooray",7,13.5,[.8,.6,.45],{name:"첫눈 만세",maker:"작은 솔잎",stuck:[...Zn("stone",2),...Jn("stone",2,.16,6,.38),...pl(2),...gd("button",1)],arms:"mitten",armPose:2,hat:"beanie",hatColor:je[0],neck:"scarf",neckColor:je[2],sign:"첫눈 왔다!!",pets:77}),Qn("seed-kid",9.2,14.8,[.34,.25],{name:"꼬마",maker:"작은 솔잎",stuck:[...Zn("stone",1,.3,.2),...Jn("berry",1,.1,3,.18)],arms:null,hat:"beanie",hatColor:je[3],pets:52}),Qn("seed-santa",-9,-14,[.85,.62,.42],{name:"새해 첫 방문객",maker:"고요한 구름",stuck:[...Zn("coal",2),...Jn("berry",2,.12,5),...pl(2),...gd("coal",1)],arms:"broom",armPose:0,hat:"beanie",neck:"scarf",neckColor:je[5],sign:"새해 복 많이 받아요",pets:33}),Qn("seed-tang",16,-8,[.62,.46],{name:"귤 대장",maker:"다정한 이끼",stuck:[...Zn("tangerine",1,.34,.22),...Jn("stone",1,.1,4,.26,-.3)],nose:"tangerine",arms:"branch",armPose:1,hat:"crown",neck:"tie",neckColor:je[0],pets:19}),Qn("seed-pot",28,12,[.72,.52,.37],{name:"냄비 장군",maker:"바람 소리",tilt:5,stuck:[...Zn("coal",2,.3,.2),...fl(2,-.5,.44),...Jn("stone",2,-.04,4,.28)],nose:"chili",arms:"broom",armPose:1,hat:"pot",sign:"눈 치우는 중",pets:25}),Qn("seed-coal",-26,-14,[.66,.48,.34],{name:"연탄재 눈사람",maker:"따뜻한 아랫목",snow:"coal",stuck:[...Zn("stone",2,.32,.2),...Jn("berry",2,.12,5,.3)],nose:"tangerine",armPose:0,hat:"earmuffs",hatColor:je[4],sign:"따뜻한 겨울 되세요",pets:64}),Qn("seed-quit",12,29,[.72,.54,.38],{name:"퇴사 D-30",maker:"느린 발걸음",tilt:-4,stuck:[...Zn("leaf",2,.32,.2,0),...Jn("stone",2,.18,6,.36),...pl(2)],arms:"branch",armPose:2,neck:"tie",neckColor:je[1],held:"bouquet",sign:"퇴사 D-30",pets:203})]}class vd{tokens;last=Date.now();rate;burst;constructor(t,e){this.rate=t,this.burst=e,this.tokens=e}take(){const t=Date.now();return this.tokens=Math.min(this.burst,this.tokens+(t-this.last)/1e3*this.rate),this.last=t,this.tokens<1?!1:(this.tokens-=1,!0)}}const Fw=["walk","rolling","helping","decorating"],ha=i=>typeof i=="number"&&Number.isFinite(i),qf=i=>typeof i=="string"&&/^[\w-]{1,48}$/.test(i)?i:null;function ml(i){if(!i||typeof i!="object")return null;const t=i,e=qf(t.id);if(!e||!ha(t.r)||!_c(t.x,t.z))return null;const n=Array.isArray(t.q)&&t.q.length===4&&t.q.every(ha)?t.q:[0,0,0,1],s=Math.hypot(...n)||1;return{id:e,r:Math.min(pc,Math.max(Ms,t.r)),x:t.x,z:t.z,q:[n[0]/s,n[1]/s,n[2]/s,n[3]/s]}}class kw{id;clients=new Map;snowmen=new Map;ducks=new Map;reports=new Map;store;weather;dirty=!1;saveT=0;meltT=0;seq=0;wishes;constructor(t,e,n,s=null){this.id=t,this.wishes=s,this.store=e,this.weather=n;const r=e.load(t),o=r?.snowmen??Nw(`-c${t}`);for(const a of o)this.snowmen.set(a.id,a);for(const a of r?.ducks??[])this.ducks.set(a.id,a)}get count(){return this.clients.size}join(t,e,n){if(this.clients.size>=Iy){t.send({t:"full",why:"channel"}),t.close();return}for(const[a,l]of this.clients)l.pid===n&&this.leave(a);let s=ta(e.name,8);(!s||Hs(s))&&(s="익명의 눈송이");const r={id:n,name:s,hat:/^#[0-9a-f]{6}$/i.test(e.hat)?e.hat:"#e0574f",x:0,z:6,yaw:Math.PI,mode:"walk",ball:null,help:null},o={conn:t,pid:n,state:r,dirty:!1,ops:new vd(6,14),moves:new vd(25,40),lastReact:0,lastDuck:0,petAt:new Map};this.clients.set(t,o),t.send({t:"welcome",you:n,channel:this.id,now:Date.now(),players:[...this.clients.values()].filter(a=>a!==o).map(a=>a.state),snowmen:[...this.snowmen.values()],ducks:[...this.ducks.values()],weather:this.weather(),wishes:this.wishes?.shown()??[],wishTotal:this.wishes?.total()??0,event:this.wishes?.eventInfo()}),this.broadcast({t:"join",p:r},t)}leave(t){const e=this.clients.get(t);e&&(this.clients.delete(t),e.state.ball&&this.place(e,e.state.ball),this.broadcast({t:"leave",id:e.pid}))}handle(t,e){const n=this.clients.get(t);if(!n||!e||typeof e!="object")return;if(e.t==="state"){if(!n.moves.take()||!_c(e.x,e.z)||!ha(e.yaw))return;n.state.x=e.x,n.state.z=e.z,n.state.yaw=e.yaw,n.state.mode=Fw.includes(e.mode)?e.mode:"walk",n.state.ball=n.state.mode==="rolling"?ml(e.ball):null,n.state.help=n.state.mode==="helping"?qf(e.help):null,n.dirty=!0;return}if(!n.ops.take())return;const s=Date.now();switch(e.t){case"place":{const r=ml(e.ball);r&&this.place(n,r);return}case"pick":{const r=this.snowmen.get(String(e.id));if(!r||r.done||r.balls.length!==1||!r.crew.includes(n.pid))return;this.remove(r.id,"pick");return}case"stack":{const r=ml(e.ball),o=this.snowmen.get(String(e.target));if(!r||!o||o.done||o.balls.length>=Mf||Math.hypot(o.pos[0]-r.x,o.pos[1]-r.z)>o.balls[0]+r.r+2||Pf(o.balls[o.balls.length-1],r.r)!=="ok")return;this.snowmen.has(r.id)&&this.remove(r.id,"stack"),o.balls.push(r.r),o.crew.includes(n.pid)||o.crew.push(n.pid),o.balls.length===2&&(o.rotY=Math.atan2(n.state.x-o.pos[0],n.state.z-o.pos[1])),o.meltAt=s+Fo,this.upsert(o);return}case"deco":case"finish":{const r=this.snowmen.get(String(e.id));if(!r||r.done||!r.crew.includes(n.pid))return;const o=$y(e.deco,r.balls.length,this.weather().firstSnow);if(!o)return;if(Object.assign(r,o),r.meltAt=s+Fo,e.t==="finish"){if(r.balls.length<2)return;r.name||(r.name=`${r.maker}의 눈사람`.slice(0,14)),r.done=!0,r.createdAt=s,r.meltAt=s+zy}this.upsert(r);return}case"destroy":{const r=this.snowmen.get(String(e.id));if(!r||r.done||r.owner!==n.pid)return;this.remove(r.id,"destroy");return}case"pet":{const r=this.snowmen.get(String(e.id));if(!r||!r.done||s-(n.petAt.get(r.id)??0)<1200)return;n.petAt.set(r.id,s),r.pets++,r.meltAt=Math.min(s+Hy,r.meltAt+bf),this.upsert(r);return}case"report":{const r=this.snowmen.get(String(e.id));if(!r||r.crew.includes(n.pid))return;const o=this.reports.get(r.id)??new Set;o.add(n.pid),this.reports.set(r.id,o),o.size>=Gy&&this.remove(r.id,"report");return}case"duck":{if(s-n.lastDuck<600||!_c(e.x,e.z)||!Zc.some(o=>o.id===e.mold))return;if(n.lastDuck=s,this.ducks.size>=Xy){const o=[...this.ducks.values()].sort((a,l)=>a.meltAt-l.meltAt)[0];this.ducks.delete(o.id),this.broadcast({t:"duckRemove",id:o.id})}const r={id:`d${this.id}-${s.toString(36)}-${(this.seq++).toString(36)}`,mold:e.mold,pos:[e.x,e.z],rotY:ha(e.rotY)?e.rotY:0,owner:n.pid,createdAt:s,meltAt:s+Vy};this.ducks.set(r.id,r),this.dirty=!0,this.broadcast({t:"duck",d:r});return}case"wish":{if(!this.wishes)return;this.wishes.hang(n.pid,n.state.name,e,r=>n.conn.send(r),s);return}case"cheer":this.wishes?.cheer(n.pid,String(e.id));return;case"wishReport":this.wishes?.report(n.pid,String(e.id));return;case"wishGet":{const r=this.wishes?.get(String(e.id));r&&n.conn.send({t:"wish",w:r,total:this.wishes.total(),only:!0});return}case"react":{if(s-n.lastReact<600||!Zo.includes(e.e))return;n.lastReact=s,this.broadcast({t:"react",id:n.pid,e:e.e});return}}}place(t,e){const n=this.snowmen.get(e.id);if(n&&(n.done||!n.crew.includes(t.pid)))return;if(!n&&this.snowmen.size>=Wy){const r=[...this.snowmen.values()].filter(o=>o.owner!=="park").sort((o,a)=>o.meltAt-a.meltAt)[0];r&&this.remove(r.id,"melt")}const s=n??Cf(e.id,t.state.name,t.pid,[e.x,e.z],e.r);s.balls[0]=e.r,s.pos=[e.x,e.z],s.meltAt=Date.now()+Fo,this.upsert(s)}upsert(t){this.snowmen.set(t.id,t),this.dirty=!0,this.broadcast({t:"snowman",s:t})}remove(t,e){this.snowmen.delete(t)&&(this.reports.delete(t),this.dirty=!0,this.broadcast({t:"remove",id:t,why:e}))}broadcast(t,e){for(const[n]of this.clients)n!==e&&n.send(t)}tick(t){const e=[];for(const n of this.clients.values())n.dirty&&(e.push(Cy(n.state)),n.dirty=!1);if(e.length&&this.broadcast({t:"st",ps:e}),t-this.meltT>1e3){this.meltT=t;for(const n of[...this.snowmen.values()])n.meltAt<t&&this.remove(n.id,"melt");for(const n of[...this.ducks.values()])n.meltAt<t&&(this.ducks.delete(n.id),this.dirty=!0,this.broadcast({t:"duckRemove",id:n.id}))}this.dirty&&t-this.saveT>5e3&&this.flush(t)}flush(t=Date.now()){this.saveT=t,this.dirty=!1,this.store.save(this.id,{snowmen:[...this.snowmen.values()],ducks:[...this.ducks.values()]})}}const Bw=24*36e5;class zw{list=[];byId=new Map;seq=0;dirty=!1;saveT=0;recent=new Map;modHidden=new Set;store;broadcast=()=>{};event={at:ia,clear:!0};now=()=>Date.now();constructor(t){this.store=t;for(const e of t.load()??[])!e||typeof e.id!="string"||(this.list.push(e),this.byId.set(e.id,e),this.seq=Math.max(this.seq,e.n+1));this.list.sort((e,n)=>e.n-n.n)}visible(t){return!t.hidden&&!this.modHidden.has(t.id)}shown(){const t=this.now(),e=[];for(let n=this.list.length-1;n>=0&&e.length<fn;n--){const s=this.list[n];this.visible(s)&&!this.risenNow(s,t)&&e.push(ar(s))}return e.reverse()}risenNow(t,e=this.now()){return Fr(t.createdAt,this.event.at)||this.event.clear&&e>=this.event.at&&t.createdAt<this.event.at}risen(){const t=[];for(let e=this.list.length-1;e>=0&&t.length<fn;e--){const n=this.list[e];this.visible(n)&&!Fr(n.createdAt,this.event.at)&&n.createdAt<this.event.at&&t.push(ar(n))}return t.reverse()}eventInfo(){const{at:t,clear:e}=this.event,n={at:t,until:t+Df,clear:e};return this.now()>=t&&(n.risen=this.risen()),n}total(){let t=0;for(const e of this.list)this.visible(e)&&t++;return t}get(t){const e=this.byId.get(t);return e&&this.visible(e)?ar(e):null}hang(t,e,n,s,r=Date.now()){const o=(this.recent.get(t)??[]).filter(u=>u>r-Bw);if(o.length&&r-o[o.length-1]<ZM)return s({t:"wishRes",ok:!1,why:"wait"});if(o.length>=JM)return s({t:"wishRes",ok:!1,why:"day"});const a=nw(n.text);if(!a.ok)return s({t:"wishRes",ok:!1,why:a.why});const l=ya.some(u=>u.id===n.orn)?n.orn:"red",c=this.seq++,h={id:`w${r.toString(36)}${c.toString(36)}`,n:c,text:a.text,orn:l,name:n.anon===!0?Ff:e,cheers:0,createdAt:r,owner:t,cheerBy:[],reportBy:[],hidden:!1};if(o.push(r),this.recent.set(t,o),this.list.push(h),this.byId.set(h.id,h),this.list.length>tw){const u=this.list.shift();this.byId.delete(u.id)}this.dirty=!0,s({t:"wishRes",ok:!0,id:h.id}),this.broadcast({t:"wish",w:ar(h),total:this.total()})}cheer(t,e){const n=this.byId.get(e);!n||!this.visible(n)||n.cheerBy.includes(t)||(n.cheerBy.push(t),n.cheers=n.cheerBy.length,this.dirty=!0,this.broadcast({t:"wishCheer",id:e,n:n.cheers}))}report(t,e){const n=this.byId.get(e);!n||n.owner===t||n.reportBy.includes(t)||(n.reportBy.push(t),this.dirty=!0,n.reportBy.length>=QM&&!n.hidden&&(n.hidden=!0,this.broadcast({t:"wishGone",id:e})))}setModHidden(t){const e=new Set(t);for(const s of e)!this.modHidden.has(s)&&this.byId.has(s)&&this.broadcast({t:"wishGone",id:s});const n=[...this.modHidden].filter(s=>!e.has(s));this.modHidden=e;for(const s of n){const r=this.byId.get(s);r&&this.visible(r)&&!this.risenNow(r)&&this.broadcast({t:"wish",w:ar(r),total:this.total()})}}tick(t){this.dirty&&t-this.saveT>5e3&&this.flush(t)}flush(t=Date.now()){this.saveT=t,this.dirty=!1,this.store.save(this.list)}}const Hw=!0,Yf="https://hv6kyh.github.io",gl=ze("move-attempt-v1"),cr=ze("move-marker-v1"),Vw=864e5;function Rc(){return new URLSearchParams(location.search).has("qa")}function Cc(i){return JSON.parse(localStorage.getItem(i)??"null")}function sh(i){if(!i||typeof i!="object")return!1;const{id:t,at:e,qa:n}=i,s=Date.now()-e;return typeof t=="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(t)&&Number.isSafeInteger(e)&&s>=0&&s<Vw&&typeof n=="boolean"}async function $f(i,t){try{if(!Hw||!sh(t)||(i==="started"?!/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/.test(location.origin):location.origin!==Yf))return!1;const e=JSON.stringify({id:t.id,stage:i,...t.qa||Rc()?{qa:!0}:{}}),n=i==="started"?[""]:await ih();for(const s of n)for(const r of[0,300,900]){r&&await new Promise(o=>setTimeout(o,r));try{const o=await fetch(`${s}/api/nickname-move`,{method:"POST",body:e,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:!0,signal:AbortSignal.timeout(1600)});if(o.status===204)return!0;if(o.status!==409)break}catch{break}}}catch{}return!1}async function Gw(){function i(){const t=Cc(gl),e=sh(t)?{...t,qa:t.qa||Rc()}:{id:crypto.randomUUID(),at:Date.now(),qa:Rc()};return localStorage.setItem(gl,JSON.stringify(e)),$f("started",e),e}try{return navigator.locks?await navigator.locks.request(gl,i):i()}catch{return null}}async function Ww(i){if(location.origin!==Yf||location.pathname!=="/snowman/play.html"||window.top!==window)return;async function t(){const e=Cc(cr);if(e){if(!sh(e.attempt)){localStorage.removeItem(cr);return}e.key!==i||localStorage.getItem(ze("key"))!==i||await $f("joined",e.attempt)&&Cc(cr)?.attempt?.id===e.attempt.id&&localStorage.removeItem(cr)}}try{navigator.locks?await navigator.locks.request(cr,t):await t()}catch{}}const xd=ze("key"),yd=ze("offline");function Xw(){try{let i=localStorage.getItem(xd);return i||(i=Array.from(crypto.getRandomValues(new Uint8Array(18)),t=>t.toString(36).padStart(2,"0")).join(""),localStorage.setItem(xd,i)),i}catch{return"tmp-"+Math.random().toString(36).slice(2)}}function jf(){return kf("channels",i=>Array.isArray(i)&&i.length>0&&i.every(t=>Number.isInteger(t?.id)&&Number.isInteger(t.n)&&Number.isInteger(t.cap)))}class qw{offline=!1;you="";channel=1;offset=0;ws=null;local=null;localConn=null;localTimer=0;hello;retry=0;generation=0;retryTimer=0;onMessage=()=>{};onStatus=()=>{};constructor(t,e,n){this.hello={t:"hello",key:Xw(),name:t,hat:e,channel:n},this.channel=n}now(){return Date.now()+this.offset}start(t){return t&&(this.hello={...this.hello,channel:t}),new Promise(e=>{this.connect(()=>e("online"),()=>e("full"),()=>{this.goOffline(),e("offline")})})}goSolo(){this.disconnect(),this.goOffline()}async connect(t,e,n){this.disconnect();const s=this.generation,r=await gw(!t);let o=!1;const a=()=>{if(this.generation!==s||this.offline)return;const l=r.shift();l?this.open(l,t,c=>{o||=c,a()}):o&&e?e():n?n():this.reconnect()};a()}reconnect(){this.onStatus("reconnecting");const t=Math.min(8e3,1e3*2**this.retry++)*(.6+Math.random()*.8);this.retryTimer=window.setTimeout(()=>{this.connect()},t)}disconnect(){this.generation++,clearTimeout(this.retryTimer);const t=this.ws;this.ws=null,t?.close()}open(t,e,n){let s;try{s=new WebSocket(t)}catch{n(!1);return}this.ws=s;let r=!1;const o=l=>{this.ws!==s||r||(clearTimeout(a),this.ws=null,s.close(),n(l))},a=setTimeout(()=>o(!1),2200);s.onopen=()=>{this.ws===s&&s.send(JSON.stringify(this.hello))},s.onmessage=l=>{if(this.ws!==s)return;let c;try{c=JSON.parse(String(l.data))}catch{return}if(c.t==="full"&&!r){o(!0);return}c.t==="welcome"&&!r&&(clearTimeout(a),r=!0,this.retry=0,this.you=c.you,this.channel=c.channel,this.offset=c.now-Date.now(),Ww(this.hello.key),this.onStatus("online"),e?.()),this.onMessage(c)},s.onclose=()=>{if(!(this.ws!==s||this.offline)){if(!r)return o(!1);this.ws=null,this.reconnect()}}}goOffline(){this.offline=!0;const t={load(){try{const o=localStorage.getItem(yd);return o?JSON.parse(o):null}catch{return null}},save(o,a){try{localStorage.setItem(yd,JSON.stringify(a))}catch{}}},e={snowing:!1,temp:null,code:null,firstSnow:!0,updatedAt:Date.now()},n=ze("offline-wishes"),s=new zw({load(){try{return JSON.parse(localStorage.getItem(n)??"null")}catch{return null}},save(o){try{localStorage.setItem(n,JSON.stringify(o.slice(-200)))}catch{}}});s.broadcast=o=>this.local?.broadcast(o),this.local=new kw(1,t,()=>e,s),this.localConn={send:o=>queueMicrotask(()=>this.onMessage(structuredClone(o))),close(){}};const r="p"+this.hello.key.slice(0,11);this.you=r,this.channel=1,this.local.join(this.localConn,this.hello,r),this.localTimer=window.setInterval(()=>{this.local?.tick(Date.now()),s.tick(Date.now())},100),window.addEventListener("pagehide",()=>{this.local?.flush(),s.flush()}),this.onStatus("offline")}send(t){if(this.local&&this.localConn){const e=structuredClone(t);return queueMicrotask(()=>this.local.handle(this.localConn,e)),!0}return this.ws?.readyState!==WebSocket.OPEN?!1:(this.ws.send(JSON.stringify(t)),!0)}dispose(){clearInterval(this.localTimer),this.disconnect()}}async function Yw(i,t,e,n){const s=new Image;s.src=i,await s.decode();const r=1080,o=1350,a=250,l=document.createElement("canvas");l.width=r,l.height=o;const c=l.getContext("2d");c.fillStyle="#f6f8fc",c.fillRect(0,0,r,o);const h=o-a,u=Math.max(r/s.width,h/s.height),f=r/u,d=h/u;c.drawImage(s,(s.width-f)/2,(s.height-d)/2,f,d,0,0,r,h),c.fillStyle="#ffffff",c.fillRect(0,h,r,a);const g=(_,m)=>`${_} ${m}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;if(c.fillStyle="#1e2838",c.font=g(800,64),c.textBaseline="alphabetic",c.fillText(Mr(c,t.name||"눈사람",760),60,h+100),c.font=g(600,34),c.fillStyle="#677184",c.fillText(Mr(c,`${t.maker}${t.crew.length>1?` 외 ${t.crew.length-1}명`:""}`,760),60,h+156),Pc(c,60,h+208,r-60,"눈사람 동네"),t.sign){c.save(),c.translate(r-70,70),c.rotate(.06),c.font=g(800,46);const _=Math.min(560,c.measureText(t.sign).width);c.fillStyle="#efe7dc",Zf(c,-_-60,0,_+60,92,14),c.fill(),c.fillStyle="#4a3b2c",c.textAlign="right",c.fillText(Mr(c,t.sign,560),-30,62),c.restore()}return new Promise(_=>l.toBlob(m=>_(m),"image/jpeg",.92))}const $w=location.host,ii=(i,t)=>`${i} ${t}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;function Pc(i,t,e,n,s){i.textAlign="left",i.font=ii(600,28),i.fillStyle="#9aa3b2",i.fillText(s,t,e);const r=i.measureText(s+"   ").width;i.font=ii(800,28),i.fillStyle="#1e2838",i.fillText($w,t+r,e),i.font=ii(600,28),i.fillStyle="#9aa3b2",i.textAlign="right",i.fillText("@make.curious",n,e),i.textAlign="left"}function Md(i,t,e,n,s,r){const o=Math.max(s/t.width,r/t.height),a=s/o,l=r/o;i.drawImage(t,(t.width-a)/2,(t.height-l)/2,a,l,e,n,s,r)}async function Kf(i,t,e="feed"){const n=new Image;n.src=i,await n.decode();const s=1080,r=e==="story"?1920:1350,o=document.createElement("canvas");o.width=s,o.height=r;const a=o.getContext("2d");if(a.textBaseline="alphabetic",e==="feed"){const c=r-330;Md(a,n,0,0,s,c),a.fillStyle="#ffffff",a.fillRect(0,c,s,330),a.fillStyle="#1e2838",a.font=ii(800,54);const h=wd(a,t.text,s-120,2);h.forEach((u,f)=>a.fillText(u,60,c+92+f*70)),a.font=ii(600,32),a.fillStyle="#677184",a.fillText(Mr(a,t.name,760),60,c+92+h.length*70+8),Pc(a,60,r-40,s-60,"보신각 새해 소원등")}else{Md(a,n,0,0,s,r);const l=a.createLinearGradient(0,r*.45,0,r);l.addColorStop(0,"rgba(20,24,40,0)"),l.addColorStop(1,"rgba(20,24,40,0.45)"),a.fillStyle=l,a.fillRect(0,0,s,r);const c=60,h=s-c*2,u=56;a.font=ii(800,60);const f=wd(a,t.text,h-u*2,3),d=124+f.length*80+52+40+62+52,_=r-300-d;a.fillStyle="rgba(255,255,255,0.96)",Zf(a,c,_,h,d,36),a.fill();let m=_+56+30;a.font=ii(700,32),a.fillStyle="#d4553f",a.fillText("보신각 새해 소원",c+u,m),m+=114,a.font=ii(800,60),a.fillStyle="#1e2838",f.forEach((p,w)=>a.fillText(p,c+u,m+w*80)),m+=(f.length-1)*80+60,a.font=ii(600,34),a.fillStyle="#677184",a.fillText(Mr(a,t.name,h-u*2),c+u,m),m+=40,a.fillStyle="rgba(30,40,56,0.09)",a.fillRect(c+u,m,h-u*2,2),Pc(a,c+u,m+62,c+h-u,"눈사람 동네")}return new Promise(l=>o.toBlob(c=>l(c),"image/jpeg",.92))}function wd(i,t,e,n){const s=[];let r="";for(const o of t)if(i.measureText(r+o).width>e){if(s.push(r),r=o.trimStart(),s.length===n)return s}else r+=o;return r&&s.push(r),s.slice(0,n)}function Mr(i,t,e){if(i.measureText(t).width<=e)return t;let n=t;for(;n.length>1&&i.measureText(n).width>e;)n=n.slice(0,-1);return n}function Zf(i,t,e,n,s,r){i.beginPath(),i.roundRect(t,e,n,s,r)}const ki=[{text:()=>"눈 위에서 눈덩이를 만들어 보세요",until:"make"},{text:i=>i?"스틱을 밀면 굴러가면서 커져요":"방향키로 밀면 굴러가면서 커져요",until:"grow"},{text:()=>"충분히 커지면 내려놓아요",until:"release"},{text:()=>"작은 눈덩이를 하나 더 굴려서 위에 올려요",until:"stack"},{text:()=>"꾸미기에서 얼굴과 이름을 정해요",until:"finish"}],bd=ze("tutorial");class jw{step=0;el=document.getElementById("tip");touch;constructor(t){this.touch=t;try{this.step=Number(localStorage.getItem(bd)??0)||0}catch{}this.el.querySelector("button").addEventListener("click",()=>this.finish()),this.render()}on(t){if(this.step>=ki.length)return;const e=ki.findIndex(n=>n.until===t);e<this.step||(this.step=e+1,this.save(),this.render(),this.step===ki.length-1&&setTimeout(()=>this.step===ki.length-1&&this.finish(),9e3))}finish(){this.step=ki.length,this.save(),this.render()}save(){try{localStorage.setItem(bd,String(this.step))}catch{}}render(){const t=ki[this.step];this.el.hidden=!t,t&&(this.el.querySelector("span").textContent=t.text(this.touch))}hide(t){this.step<ki.length&&(this.el.hidden=t)}}const Kw=ze("key"),Zw=ze("name");function Jw(i){const t=document.querySelector('meta[name="identity-move-origin"]')?.content;if(!t||t===location.origin||window.top!==window||location.protocol!=="https:")return;function e(){try{const o=localStorage.getItem(Kw),a=localStorage.getItem(Zw);if(o&&/^(?:[0-7][0-9a-z]){18}$/.test(o)&&a?.trim()&&a.length<=8)return{key:o,name:a}}catch{}return null}if(!e())return;const n=document.createElement("button");n.type="button",n.className="small-btn identity-move",n.textContent="기존 닉네임 옮기기";const s=document.createElement("p");s.role="status",s.hidden=!0,i.after(n,s);function r(o){s.textContent=o,s.hidden=!1}n.onclick=()=>{const o=e();if(!o){r("이 주소에서 저장된 닉네임을 찾지 못했어요.");return}const a=new URL(t==="https://hv6kyh.github.io"?"/snowman/move-nickname.html":"/move-nickname",t);a.searchParams.set("from",location.origin);const l=window.open(a,"_blank","popup"),c=t==="https://hv6kyh.github.io"?Gw():Promise.resolve(null);if(!l){r("새 창이 막혔어요. 새 창을 허용한 뒤 다시 눌러 주세요.");return}n.disabled=!0,r("새 창에서 닉네임을 옮기는 중이에요.");let h=!1;function u(g){window.removeEventListener("message",f),clearTimeout(d),n.disabled=!1,r(g)}function f(g){if(!(g.origin!==t||g.source!==l))if(!h&&g.data==="snowman-move:ready"){h=!0;let _;const m=new Promise(p=>{_=setTimeout(()=>p(null),250)});Promise.race([c,m]).then(p=>{clearTimeout(_),l.postMessage({type:"snowman-move:identity",...o,attempt:p},t)})}else h&&g.data==="snowman-move:saved"?u("닉네임을 옮겼어요. 새 창에서 계속할 수 있어요."):h&&g.data==="snowman-move:conflict"?u("새 주소에 다른 기록이 있어요. 두 기록 모두 그대로 뒀어요."):g.data==="snowman-move:failed"&&u("닉네임을 옮기지 못했어요. 기존 기록은 그대로예요.")}const d=setTimeout(()=>{u("닉네임을 옮겼는지 확인하지 못했어요. 새 창을 확인하거나 다시 눌러 주세요.")},2e4);window.addEventListener("message",f)}}K("maker-preview").hidden=!Lf;K("maker-live").hidden=Lf;{const i=document.createElement("link");i.rel="stylesheet",i.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css",document.head.appendChild(i)}const ke=(()=>{try{return new fy({antialias:!0,powerPreference:"high-performance"})}catch(i){const t=document.querySelector("#entry .entry-panel");if(t){const e=document.createElement("p");e.textContent="이 브라우저에서는 3D 그래픽(WebGL 2)을 시작할 수 없어요. 그래픽 가속을 지원하는 Chrome 또는 Safari에서 열어 주세요.",e.setAttribute("role","alert"),t.appendChild(e);const n=t.querySelector("#enter");n&&(n.disabled=!0)}throw i}})(),rh=matchMedia("(pointer: coarse)").matches;ke.setPixelRatio(new URLSearchParams(location.search).has("rec")?window.devicePixelRatio:Math.min(window.devicePixelRatio,rh?1.5:2));ke.setSize(window.innerWidth,window.innerHeight);ke.shadowMap.enabled=!0;ke.shadowMap.type=Cd;ke.toneMapping=Ld;ke.toneMappingExposure=1;ke.outputColorSpace=Se;K("app").appendChild(ke.domElement);const Ma=new Nm,ln=new mn(55,window.innerWidth/window.innerHeight,.1,600);ln.position.set(0,9,26);const Tn=new gy(ln,ke.domElement);Tn.enableDamping=!0;Tn.dampingFactor=.08;Tn.enablePan=!1;Tn.minDistance=4;Tn.maxDistance=34;Tn.maxPolarAngle=1.72;Tn.target.set(0,1,0);Tn.enabled=!1;const oh=new pM(rh),wr=new KM(Ma,oh,rh),vn=new Dy,br=new Uw;br.show(!1);const Fn=new URLSearchParams(location.search);lw(!Fn.has("rec"));Fn.get("w")&&(K("enter").textContent="친구 소원 보러 가기");const Vo=K("enter"),Qw=Vo.textContent;document.querySelectorAll(".maker a").forEach(i=>i.addEventListener("click",()=>pe("maker_click",{to:i.textContent?.trim()})));let pn=null;_w();const tb=["포근한","느린","작은","조용한","따뜻한","하얀","동그란","졸린","반짝이는","수줍은","말랑한","꼬마"],eb=["눈송이","펭귄","솔방울","붕어빵","털장갑","귤","눈오리","호빵","목도리","고드름","군고구마","썰매"],Sd=i=>i[Math.floor(Math.random()*i.length)],wa=K("nick");try{wa.value=localStorage.getItem(ze("name"))??""}catch{}const Jf=()=>wa.value=`${Sd(tb)} ${Sd(eb)}`;wa.value||Jf();K("dice").addEventListener("click",Jf);Jw(K("enter"));let ua=je[0];const Ed=K("hat-colors");for(const i of je.slice(0,6)){const t=document.createElement("button");t.className="swatch"+(i===ua?" on":""),t.style.background=i,t.addEventListener("click",()=>{ua=i,Ed.querySelectorAll(".swatch").forEach(e=>e.classList.toggle("on",e===t))}),Ed.appendChild(t)}let wi=Math.min(Ly,Math.max(1,Number(Fn.get("c"))||0))||0;jf().then(i=>{i&&(wi||(wi=Qf(i)),tp(i),K("channel-wrap").hidden=!1)});function Qf(i){const t=i.filter(e=>e.n<e.cap*.8);return t.sort((e,n)=>n.n-e.n),(t[0]??i[0]).id}function tp(i){const t=K("channels");t.innerHTML="";const e=Math.max(...i.map(r=>r.n)),n=Math.max(0,...i.filter(r=>r.n>0).map(r=>r.id)),s=Math.max(3,n+1,wi);for(const r of i.filter(o=>o.id<=s)){const o=document.createElement("button");o.className="ch"+(r.id===wi?" on":"")+(r.n>0&&r.n===e?" hot":""),o.innerHTML=r.n>0?`${r.id}<small>${r.n}명</small>`:`${r.id}`,o.disabled=r.n>=r.cap,o.addEventListener("click",()=>{wi=r.id,tp(i)}),t.appendChild(o)}}K("enter").addEventListener("click",async()=>{const i=K("enter");if(i.disabled)return;i.disabled=!0,i.textContent="들어가는 중";const t=wa.value.trim().slice(0,8)||"익명의 눈송이";try{localStorage.setItem(ze("name"),t)}catch{}vn.start();const e=new qw(t,ua,wi||1),n=new If(t,ua);n.group.name=t;const s=new Lw(Ma,ln,Tn,wr,oh,n,vn,e,br);s.followMode=si,e.onStatus=c=>{c==="offline"&&he("지금은 혼자 노는 중이에요",3e3),c==="reconnecting"&&he("다시 연결하는 중",3e3)};let r=await e.start(wi||1);r==="full"&&(r=await nb(e)),pe("enter",{channel:e.channel,offline:e.offline,from_link:Fn.has("s"),from_wish:Fn.has("w"),touch:br.enabled}),pn=s,s.editor=new aM(s);const o=new jw(br.enabled),a=new Set;s.onEvent=c=>{o.on(c),c==="grow"?(a.has("grow")||pe("grow_first"),a.add("grow")):pe(c==="finish"?"snowman_finish":c)},s.onAction=c=>{c!=="make"&&c!=="release"&&c!=="stack"&&c!=="decorate"&&pe("action",{id:c})},s.onWeather=Td,Td(s.weather),s.onPhoto=c=>{sb(s,c)},s.wish.onPhoto=c=>{rb(s,c)},!Fn.get("s")&&!Fn.get("w")&&s.returnCamera(1.4,!0),Tn.enabled=!0,K("entry").hidden=!0,K("hud").hidden=!1,ep(s),ib(s);const l=ze("wish-walk-hint");!Fn.has("w")&&!Fn.has("s")&&!localStorage.getItem(l)&&window.setTimeout(()=>{s.mode!=="walk"||s.wish.midnight.showing||s.wish.nearTree()||(localStorage.setItem(l,"1"),he("마음이 가는 곳으로 자유롭게 걸어 보세요. 보신각 소원등에 새해 소원을 걸 수 있어요.",5200,"wish-walk-hint"),pe("wish_hint_view"))},1600)});async function nb(i){const t=K("queue"),e=K("queue-time"),n=K("enter");t.hidden=!1,n.textContent="자리 기다리는 중";const s=Date.now();pe("queue_wait");let r=!1,o=()=>{};K("queue-solo").onclick=()=>{r=!0,o()};const a=window.setInterval(()=>{const h=Math.floor((Date.now()-s)/1e3);e.textContent=`기다린 시간 ${Math.floor(h/60)}:${String(h%60).padStart(2,"0")}`},1e3);let l=0,c="offline";for(;!r;){const h=Math.min(2e4,6e3+l*2e3)*(.7+Math.random()*.6);if(await new Promise(_=>{o=_,setTimeout(_,h)}),r)break;l++;const f=(await jf())?.filter(_=>_.n<_.cap),d=f?.length?Qf(f):wi||1,g=await i.start(d);if(g!=="full"){c=g;break}}return r&&i.goSolo(),clearInterval(a),t.hidden=!0,pe("queue_exit",{result:r?"solo":c,secs:Math.round((Date.now()-s)/1e3),tries:l}),r?"offline":c}function Td(i){const t=K("weather-chip");t.textContent=i.snowing?"보신각에 눈이 와요":"",t.hidden=!t.textContent}function ep(i){const t=K("molds");t.innerHTML="";for(const e of Zc){const n=document.createElement("button");n.textContent=e.label,n.className=e.id===i.mold?"on":"",n.addEventListener("click",()=>{i.mold=e.id,vn.tick(),ep(i)}),t.appendChild(n)}}function ib(i){const t=K("reacts");t.innerHTML="";const e=document.createElement("div");e.className="say-list",e.hidden=!0;for(const s of Zo){const r=document.createElement("button");r.textContent=s,r.addEventListener("click",()=>{i.react(s),pe("react"),e.hidden=!0}),e.appendChild(r)}const n=document.createElement("button");n.className="say",n.setAttribute("aria-label","말하기"),n.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20l1.2-5.1A8.4 8.4 0 1 1 21 11.5z" /></svg>',n.addEventListener("click",()=>e.hidden=!e.hidden),t.append(e,n)}let Sr=null,oi=null,da="snowman",Gs="feed",Er=null;function ah(i){K("photo-ratio").hidden=!i;for(const t of K("photo-ratio").querySelectorAll("button"))t.classList.toggle("on",t.dataset.ratio===Gs)}for(const i of K("photo-ratio").querySelectorAll("button"))i.addEventListener("click",async()=>{const t=i.dataset.ratio;!Er||t===Gs||(Gs=t,ah(!0),oi=await Kf(Er.shot,Er.w,t),K("photo-img").src=URL.createObjectURL(oi),pe("wish_photo_ratio",{ratio:t}))});async function sb(i,t){i.closeCard(),i.photoPose(t,.8),await new Promise(n=>setTimeout(n,1e3)),document.body.classList.add("capturing"),i.setCapture(!0);const e=await new Promise(n=>Sr=n);i.setCapture(!1),document.body.classList.remove("capturing"),oi=await Yw(e,t.data,i.shareUrl(t),i.net.offline?null:i.net.channel),da="snowman",Er=null,ah(!1),K("photo-img").src=URL.createObjectURL(oi),K("photo-modal").hidden=!1,vn.chime("pet"),pe("photo")}async function rb(i,t){i.wish.closeCard(),i.wish.tree.highlight(t.id),i.wish.poseAt(t.id,.8),await new Promise(n=>setTimeout(n,1e3)),document.body.classList.add("capturing"),i.setCapture(!0);const e=await new Promise(n=>Sr=n);i.setCapture(!1),document.body.classList.remove("capturing"),i.wish.tree.highlight(null),da="wish",Er={shot:e,w:t},oi=await Kf(e,t,Gs),ah(!0),K("photo-img").src=URL.createObjectURL(oi),K("photo-modal").hidden=!1,vn.chime("pet"),pe("wish_photo",{mine:i.wish.isMine(t.id),ratio:Gs})}K("photo-close").addEventListener("click",()=>K("photo-modal").hidden=!0);K("photo-save").addEventListener("click",async()=>{if(!oi)return;pe("photo_save",{kind:da,...da==="wish"?{ratio:Gs}:{}});const i=new File([oi],"snowman.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[i]})){await navigator.share({files:[i],title:"눈사람 동네"});return}}catch{}const t=document.createElement("a");t.href=URL.createObjectURL(oi),t.download="snowman.jpg",t.click()});K("bgm").addEventListener("click",()=>{vn.setBgm(!vn.bgmOn),K("bgm").classList.toggle("off",!vn.bgmOn)});let si=!0;try{si=localStorage.getItem(ze("follow"))!=="0"}catch{}K("follow").classList.toggle("off",!si);K("follow").addEventListener("click",()=>{si=!si,pn&&(pn.followMode=si),K("follow").classList.toggle("off",!si),he(si?"시점이 걷는 방향을 따라와요":"시점을 고정했어요");try{localStorage.setItem(ze("follow"),si?"1":"0")}catch{}});K("sfx").addEventListener("click",()=>{vn.setSfx(!vn.sfxOn),K("sfx").classList.toggle("off",!vn.sfxOn)});let vi=null,fa=null;ke.domElement.addEventListener("pointerdown",i=>{fa=null,vi={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now()}});ke.domElement.addEventListener("pointercancel",i=>{vi?.id===i.pointerId&&(vi=null)});ke.domElement.addEventListener("pointerup",i=>{if(vi?.id!==i.pointerId)return;Math.hypot(i.clientX-vi.x,i.clientY-vi.y)<8&&performance.now()-vi.t<450&&(fa=new st(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1)),vi=null});ke.domElement.addEventListener("click",()=>{const i=fa;fa=null,i&&pn?.click(i)});window.addEventListener("resize",()=>{ln.aspect=window.innerWidth/window.innerHeight,ln.updateProjectionMatrix(),ke.setSize(window.innerWidth,window.innerHeight)});const ob=new R0;let _l=0,vl=0,xl=-1;function Ad(i){if(vl-=i,vl<=0){vl=10;const e=Uf();wr.setClock(e);const n=Math.floor(e),s=n===0&&Math.abs(oe.left())<36e5;pn&&xl>=0&&n!==xl&&!s&&!pn.wish.midnight.showing&&vn.toll(Math.min(3,n%12||12)),xl=n,document.body.classList.toggle("night",wr.night>.6)}if(pn)pn.update(i),br.show(pn.mode!=="decorating");else{if(Ho&&!Vo.disabled){const e=oe.roomClock&&oe.replayOpen()?"새해 장면 다시 보기":Qw;Vo.textContent!==e&&(Vo.textContent=e)}_l+=i*.05,ln.position.set(Math.sin(_l)*37,8,Math.cos(_l)*37),ln.lookAt(0,4.5,0),oh.update(i)}wr.update(i,ln.position),vw(i,vn,!!pn,!!pn?.wish.midnight.showing),Tn.enabled&&Tn.update();const t=pn?.holeTarget()??null;if(ln.updateMatrixWorld(),Eu(ke,ln,t?.p??null,t?.near),py(t?Math.min(5,ln.position.distanceTo(t.p)*.5):0),Eu(ke,ln,t?.ball?.p??null,(t?.ball?.r??0)+.05,(t?.ball?.r??0)*1.05,!0),ke.render(Ma,ln),Sr){const e=Sr;Sr=null,e(ke.domElement.toDataURL("image/jpeg",.92))}}if(Fn.has("rec")){let i=0,t=1;const e=new Map,n=window;n.setTimeout=(s,r=0)=>{const o=t++;return e.set(o,{at:i+r,fn:s}),o},n.clearTimeout=s=>{e.delete(s)},n.__rec={step(s=1,r=1/30){for(let o=0;o<s;o++){i+=r*1e3;for(const[a,l]of[...e].sort((c,h)=>c[1].at-h[1].at))l.at>i||(e.delete(a),l.fn());Ad(r)}}}}else ke.setAnimationLoop(()=>Ad(Math.min(ob.getDelta(),1/20)));window.__park={get game(){return pn},scene:Ma,camera:ln,world:wr,renderer:ke,ev:oe};

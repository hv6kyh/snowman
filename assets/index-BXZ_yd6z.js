(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const ac="180",xs={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,Vc=1,Lf=2,Qu=1,td=2,Jn=3,xi=0,tn=1,Nn=2,gi=0,ys=1,Ts=2,Gc=3,Wc=4,If=5,Ni=100,Df=101,Uf=102,Nf=103,Of=104,Ff=200,kf=201,Bf=202,zf=203,jo=204,Ko=205,Hf=206,Vf=207,Gf=208,Wf=209,Xf=210,qf=211,Yf=212,$f=213,jf=214,Zo=0,Jo=1,Qo=2,As=3,tl=4,el=5,nl=6,il=7,ed=0,Kf=1,Zf=2,_i=0,Jf=1,Qf=2,tp=3,nd=4,ep=5,np=6,ip=7,id=300,Rs=301,Cs=302,sl=303,rl=304,Ha=306,ba=1e3,Fi=1001,al=1002,fn=1003,sp=1004,Cr=1005,On=1006,Qa=1007,ki=1008,zn=1009,sd=1010,rd=1011,pr=1012,oc=1013,Bi=1014,Fn=1015,Sr=1016,lc=1017,cc=1018,mr=1020,ad=35902,od=35899,ld=1021,cd=1022,Rn=1023,gr=1026,_r=1027,hc=1028,uc=1029,hd=1030,dc=1031,fc=1033,pa=33776,ma=33777,ga=33778,_a=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37808,ml=37809,gl=37810,_l=37811,vl=37812,xl=37813,yl=37814,Ml=37815,wl=37816,bl=37817,Sl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Ll=36283,Il=36284,Dl=36285,Ul=36286,rp=3200,ap=3201,ud=0,op=1,pi="",Ae="srgb",Ps="srgb-linear",Sa="linear",ge="srgb",$i=7680,Xc=519,lp=512,cp=513,hp=514,dd=515,up=516,dp=517,fp=518,pp=519,Nl=35044,Ea=35048,qc="300 es",kn=2e3,Ta=2001;class Wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const ir=Math.PI/180,vr=180/Math.PI;function Bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function pc(s,t){return(s%t+t)%t}function mp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function gp(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function _p(s,t,e,n){return sr(s,t,1-Math.exp(-e*n))}function vp(s,t=1){return t-Math.abs(pc(s,t*2)-t)}function xp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function yp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wp(s,t){return s+Math.random()*(t-s)}function bp(s){return s*(.5-Math.random())}function Sp(s){s!==void 0&&(Yc=s);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ep(s){return s*ir}function Tp(s){return s*vr}function Ap(s){return(s&s-1)===0&&s!==0}function Rp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pp(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const De={DEG2RAD:ir,RAD2DEG:vr,generateUUID:Bn,clamp:Qt,euclideanModulo:pc,mapLinear:mp,inverseLerp:gp,lerp:sr,damp:_p,pingpong:vp,smoothstep:xp,smootherstep:yp,randInt:Mp,randFloat:wp,randFloatSpread:bp,seededRandom:Sp,degToRad:Ep,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Pp,normalize:de,denormalize:An};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==m){let g=1-o;const p=l*f+c*d+h*m+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),P=Math.atan2(R,p*b);g=Math.sin(g*P)/R,o=Math.sin(o*P)/R}const v=o*b;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+_*v,g===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new E,$c=new dn;class Zt{constructor(t,e,n,i,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],b=i[1],M=i[4],v=i[7],R=i[2],P=i[5],L=i[8];return r[0]=a*_+o*b+l*R,r[3]=a*g+o*M+l*P,r[6]=a*p+o*v+l*L,r[1]=c*_+h*b+u*R,r[4]=c*g+h*M+u*P,r[7]=c*p+h*v+u*L,r[2]=f*_+d*b+m*R,r[5]=f*g+d*M+m*P,r[8]=f*p+d*v+m*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Zt;function fd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lp(){const s=Aa("canvas");return s.style.display="block",s}const jc={};function xr(s){s in jc||(jc[s]=!0,console.warn(s))}function Ip(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Kc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){const s={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ps]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),s}const le=Dp();function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ji;class Up{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=Aa("canvas")),ji.width=t.width,ji.height=t.height;const i=ji.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Aa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Np=0;class mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(no(i[a].image)):r.push(no(i[a]))}else r=no(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function no(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Up.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Op=0;const io=new E;class Ke extends Wi{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Fi,i=Fi,r=On,a=ki,o=Rn,l=zn,c=Ke.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Bn(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=id;Ke.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,R=(p+1)/2,P=(h+f)/4,L=(u+_)/4,I=(m+g)/4;return M>v&&M>R?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=P/n,r=L/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=P/i,r=I/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=L/r,i=I/r),this.set(n,i,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fp extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ke(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new mc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends Fp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pd extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kp extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Lr.subVectors(this.max,Bs),Ki.subVectors(t.a,Bs),Zi.subVectors(t.b,Bs),Ji.subVectors(t.c,Bs),ai.subVectors(Zi,Ki),oi.subVectors(Ji,Zi),bi.subVectors(Ki,Ji);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-bi.z,bi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,bi.z,0,-bi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-bi.y,bi.x,0];return!so(e,Ki,Zi,Ji,Lr)||(e=[1,0,0,0,1,0,0,0,1],!so(e,Ki,Zi,Ji,Lr))?!1:(Ir.crossVectors(ai,oi),e=[Ir.x,Ir.y,Ir.z],so(e,Ki,Zi,Ji,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new E,new E,new E,new E,new E,new E,new E,new E],wn=new E,Pr=new Xi,Ki=new E,Zi=new E,Ji=new E,ai=new E,oi=new E,bi=new E,Bs=new E,Lr=new E,Ir=new E,Si=new E;function so(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Si.fromArray(s,r);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bp=new Xi,zs=new E,ro=new E;class Os{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(ro)),this.expandByPoint(zs.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new E,ao=new E,Dr=new E,li=new E,oo=new E,Ur=new E,lo=new E;class Va{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ao.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(ao);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Dr),o=li.dot(this.direction),l=-li.dot(Dr),c=li.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ao).addScaledVector(Dr,f),d}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,r){oo.subVectors(e,t),Ur.subVectors(n,t),lo.crossVectors(oo,Ur);let a=this.direction.dot(lo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,t);const l=o*this.direction.dot(Ur.crossVectors(li,Ur));if(l<0)return null;const c=o*this.direction.dot(oo.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(lo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,m,_,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,_,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Hp)}lookAt(t,e,n){const i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ci.crossVectors(n,ln),ci.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ci.crossVectors(n,ln)),ci.normalize(),Nr.crossVectors(ln,ci),i[0]=ci.x,i[4]=Nr.x,i[8]=ln.x,i[1]=ci.y,i[5]=Nr.y,i[9]=ln.y,i[2]=ci.z,i[6]=Nr.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],M=n[7],v=n[11],R=n[15],P=i[0],L=i[4],I=i[8],w=i[12],y=i[1],C=i[5],U=i[9],B=i[13],G=i[2],z=i[6],Y=i[10],Q=i[14],H=i[3],lt=i[7],gt=i[11],bt=i[15];return r[0]=a*P+o*y+l*G+c*H,r[4]=a*L+o*C+l*z+c*lt,r[8]=a*I+o*U+l*Y+c*gt,r[12]=a*w+o*B+l*Q+c*bt,r[1]=h*P+u*y+f*G+d*H,r[5]=h*L+u*C+f*z+d*lt,r[9]=h*I+u*U+f*Y+d*gt,r[13]=h*w+u*B+f*Q+d*bt,r[2]=m*P+_*y+g*G+p*H,r[6]=m*L+_*C+g*z+p*lt,r[10]=m*I+_*U+g*Y+p*gt,r[14]=m*w+_*B+g*Q+p*bt,r[3]=b*P+M*y+v*G+R*H,r[7]=b*L+M*C+v*z+R*lt,r[11]=b*I+M*U+v*Y+R*gt,r[15]=b*w+M*B+v*Q+R*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+_*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=u*g*c-_*f*c+_*l*d-o*g*d-u*l*p+o*f*p,M=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,v=h*_*c-m*u*c+m*o*d-a*_*d-h*o*p+a*u*p,R=m*u*l-h*_*l-m*o*f+a*_*f+h*o*g-a*u*g,P=e*b+n*M+i*v+r*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=b*L,t[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*p-n*f*p)*L,t[2]=(o*g*r-_*l*r+_*i*c-n*g*c-o*i*p+n*l*p)*L,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*L,t[4]=M*L,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*L,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*L,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*L,t[8]=v*L,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*L,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*p+e*o*p)*L,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*L,t[12]=R*L,t[13]=(h*_*i-m*u*i+m*n*f-e*_*f-h*n*g+e*u*g)*L,t[14]=(m*o*i-a*_*i-m*n*l+e*_*l+a*n*g-e*o*g)*L,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*L,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,_=a*h,g=a*u,p=o*u,b=l*c,M=l*h,v=l*u,R=n.x,P=n.y,L=n.z;return i[0]=(1-(_+p))*R,i[1]=(d+v)*R,i[2]=(m-M)*R,i[3]=0,i[4]=(d-v)*P,i[5]=(1-(f+p))*P,i[6]=(g+b)*P,i[7]=0,i[8]=(m+M)*L,i[9]=(g-b)*L,i[10]=(1-(f+_))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Qi.set(i[0],i[1],i[2]).length();const a=Qi.set(i[4],i[5],i[6]).length(),o=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const c=1/r,h=1/a,u=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=kn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===kn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ta)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=kn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===kn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ta)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qi=new E,bn=new pe,zp=new E(0,0,0),Hp=new E(1,1,1),ci=new E,Nr=new E,ln=new E,Jc=new pe,Qc=new dn;class Hn{constructor(t=0,e=0,n=0,i=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vp=0;const th=new E,ts=new dn,qn=new pe,Or=new E,Hs=new E,Gp=new E,Wp=new dn,eh=new E(1,0,0),nh=new E(0,1,0),ih=new E(0,0,1),sh={type:"added"},Xp={type:"removed"},es={type:"childadded",child:null},co={type:"childremoved",child:null};class Ce extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new E,e=new Hn,n=new dn,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Zt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Hs,Or,this.up):qn.lookAt(Or,Hs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(qn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ce.DEFAULT_UP=new E(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new E,Yn=new E,ho=new E,$n=new E,ns=new E,is=new E,rh=new E,uo=new E,fo=new E,po=new E,mo=new ue,go=new ue,_o=new ue;class xn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Yn.subVectors(n,e),ho.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Yn),l=Sn.dot(ho),c=Yn.dot(Yn),h=Yn.dot(ho),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Yn.subVectors(t,e),Sn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ns.subVectors(i,n),is.subVectors(r,n),uo.subVectors(t,n);const l=ns.dot(uo),c=is.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,i);const h=ns.dot(fo),u=is.dot(fo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ns,a);po.subVectors(t,r);const d=ns.dot(po),m=is.dot(po);if(m>=0&&d<=m)return e.copy(r);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(is,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return rh.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(rh,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function vo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=pc(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vo(a,r,t+1/3),this.g=vo(a,r,t),this.b=vo(a,r,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return le.workingToColorSpace($e.copy(this),t),Math.round(Qt($e.r*255,0,255))*65536+Math.round(Qt($e.g*255,0,255))*256+Math.round(Qt($e.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace($e.copy(this),e);const n=$e.r,i=$e.g,r=$e.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ae){le.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,i=$e.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Fr);const n=sr(hi.h,Fr.h,e),i=sr(hi.s,Fr.s,e),r=sr(hi.l,Fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Ht;Ht.NAMES=md;let qp=0;class qi extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=ys,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Ko,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class si extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new E,kr=new rt;let Yp=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}}class gd extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _d extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $p=0;const _n=new pe,xo=new Ce,ss=new E,cn=new Xi,Vs=new Xi,Ve=new E;class Ue extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?_d:gd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(cn.min,Vs.min),cn.expandByPoint(Ve),Ve.addVectors(cn.max,Vs.max),cn.expandByPoint(Ve)):(cn.expandByPoint(Vs.min),cn.expandByPoint(Vs.max))}cn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(t,c),Ve.add(ss)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new E,l[I]=new E;const c=new E,h=new E,u=new E,f=new rt,d=new rt,m=new rt,_=new E,g=new E;function p(I,w,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),o[I].add(_),o[w].add(_),o[y].add(_),l[I].add(g),l[w].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,w=b.length;I<w;++I){const y=b[I],C=y.start,U=y.count;for(let B=C,G=C+U;B<G;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new E,v=new E,R=new E,P=new E;function L(I){R.fromBufferAttribute(i,I),P.copy(R);const w=o[I];M.copy(w),M.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(P,w);const C=v.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,C)}for(let I=0,w=b.length;I<w;++I){const y=b[I],C=y.start,U=y.count;for(let B=C,G=C+U;B<G;B+=3)L(t.getX(B+0)),L(t.getX(B+1)),L(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new E,r=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new pe,Ei=new Va,Br=new Os,oh=new E,zr=new E,Hr=new E,Vr=new E,yo=new E,Gr=new E,lh=new E,Wr=new E;class ae extends Ce{constructor(t=new Ue,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(yo.fromBufferAttribute(u,t),a?Gr.addScaledVector(yo,h):Gr.addScaledVector(yo.sub(e),h))}e.add(Gr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Br.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Br,oh)===null||Ei.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(ah.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,R=M;v<R;v+=3){const P=o.getX(v),L=o.getX(v+1),I=o.getX(v+2);i=Xr(this,p,t,n,c,h,u,P,L,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const b=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);i=Xr(this,a,t,n,c,h,u,b,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,R=M;v<R;v+=3){const P=v,L=v+1,I=v+2;i=Xr(this,p,t,n,c,h,u,P,L,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const b=g,M=g+1,v=g+2;i=Xr(this,a,t,n,c,h,u,b,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function jp(s,t,e,n,i,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===xi,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:s}}function Xr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,zr),s.getVertexPosition(l,Hr),s.getVertexPosition(c,Vr);const h=jp(s,t,e,n,zr,Hr,Vr,lh);if(h){const u=new E;xn.getBarycoord(lh,zr,Hr,Vr,u),i&&(h.uv=xn.getInterpolatedAttribute(i,o,l,c,u,new rt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new E,materialIndex:0};xn.getNormal(zr,Hr,Vr,f.normal),h.face=f,h.barycoord=u}return h}class ft extends Ue{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function m(_,g,p,b,M,v,R,P,L,I,w){const y=v/L,C=R/I,U=v/2,B=R/2,G=P/2,z=L+1,Y=I+1;let Q=0,H=0;const lt=new E;for(let gt=0;gt<Y;gt++){const bt=gt*C-B;for(let Wt=0;Wt<z;Wt++){const ee=Wt*y-U;lt[_]=ee*b,lt[g]=bt*M,lt[p]=G,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[g]=0,lt[p]=P>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Wt/L),u.push(1-gt/I),Q+=1}}for(let gt=0;gt<I;gt++)for(let bt=0;bt<L;bt++){const Wt=f+bt+z*gt,ee=f+bt+z*(gt+1),re=f+(bt+1)+z*(gt+1),ne=f+(bt+1)+z*gt;l.push(Wt,ee,ne),l.push(ee,re,ne),H+=6}o.addGroup(d,H,w),d+=H,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qe(s){const t={};for(let e=0;e<s.length;e++){const n=Ls(s[e]);for(const i in n)t[i]=n[i]}return t}function Kp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Zp={clone:Ls,merge:Qe};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xd extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new E,ch=new rt,hh=new rt;class un extends xd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,ch,hh),e.subVectors(hh,ch)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,as=1;class tm extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(rs,as,t,e);i.layers=this.layers,this.add(i);const r=new un(rs,as,t,e);r.layers=this.layers,this.add(r);const a=new un(rs,as,t,e);a.layers=this.layers,this.add(a);const o=new un(rs,as,t,e);o.layers=this.layers,this.add(o);const l=new un(rs,as,t,e);l.layers=this.layers,this.add(l);const c=new un(rs,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class yd extends Ke{constructor(t=[],e=Rs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class em extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new yd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ft(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:gi});r.uniforms.tEquirect.value=e;const a=new ae(i,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=On),new tm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class jt extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nm={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ra{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Ra(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class im extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new E;class Ca{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Is extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const Gs=new E,ls=new E,cs=new E,hs=new rt,Ws=new rt,Md=new pe,qr=new E,Xs=new E,Yr=new E,uh=new rt,wo=new rt,dh=new rt;class yr extends Ce{constructor(t=new Is){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sm(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new Ca(n,3,0,!1)),os.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=os,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;$r(qr.set(-.5,-.5,0),cs,a,ls,i,r),$r(Xs.set(.5,-.5,0),cs,a,ls,i,r),$r(Yr.set(.5,.5,0),cs,a,ls,i,r),uh.set(0,0),wo.set(1,0),dh.set(1,1);let o=t.ray.intersectTriangle(qr,Xs,Yr,!1,Gs);if(o===null&&($r(Xs.set(-.5,.5,0),cs,a,ls,i,r),wo.set(0,1),o=t.ray.intersectTriangle(qr,Yr,Xs,!1,Gs),o===null))return;const l=t.ray.origin.distanceTo(Gs);l<t.near||l>t.far||e.push({distance:l,point:Gs.clone(),uv:xn.getInterpolation(Gs,qr,Xs,Yr,uh,wo,dh,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $r(s,t,e,n,i,r){hs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ws.x=r*hs.x-i*hs.y,Ws.y=i*hs.x+r*hs.y):Ws.copy(hs),s.copy(t),s.x+=Ws.x,s.y+=Ws.y,s.applyMatrix4(Md)}class rm extends Ke{constructor(t=null,e=1,n=1,i,r,a,o,l,c=fn,h=fn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fh extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const us=new pe,ph=new pe,jr=[],mh=new Xi,am=new pe,qs=new ae,Ys=new Os;class ws extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,am)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),mh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Ys.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),ph.multiplyMatrices(n,us),qs.matrixWorld=ph,qs.raycast(t,jr);for(let a=0,o=jr.length;a<o;a++){const l=jr[a];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rm(new Float32Array(i*this.count),i,this.count,hc,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bo=new E,om=new E,lm=new Zt;class fi{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=bo.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lm.getNormalMatrix(t),i=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Os,cm=new rt(.5,.5),Kr=new E;class _c{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],M=r[13],v=r[14],R=r[15];if(i[0].setComponents(c-a,d-h,p-m,R-b).normalize(),i[1].setComponents(c+a,d+h,p+m,R+b).normalize(),i[2].setComponents(c+o,d+u,p+_,R+M).normalize(),i[3].setComponents(c-o,d-u,p-_,R-M).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,p-g,R-v).normalize();else if(i[4].setComponents(c-l,d-f,p-g,R-v).normalize(),e===kn)i[5].setComponents(c+l,d+f,p+g,R+v).normalize();else if(e===Ta)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);const e=cm.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Kr.x=i.normal.x>0?t.max.x:t.min.x,Kr.y=i.normal.y>0?t.max.y:t.min.y,Kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rr extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gh=new pe,Ol=new Va,Zr=new Os,Jr=new E;class va extends Ce{constructor(t=new Ue,e=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;gh.copy(i).invert(),Ol.copy(t.ray).applyMatrix4(gh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Jr.fromBufferAttribute(u,g),_h(Jr,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Jr.fromBufferAttribute(u,m),_h(Jr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _h(s,t,e,n,i,r,a){const o=Ol.distanceSqToPoint(s);if(o<e){const l=new E;Ol.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rn extends Ke{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wd extends Ke{constructor(t,e,n=Bi,i,r,a,o=fn,l=fn,c,h=gr,u=1){if(h!==gr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bd extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ar extends Ue{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,_=i+1,g=new E,p=new E;for(let b=0;b<=m;b++){let M=0,v=0,R=0,P=0;if(b<=n){const w=b/n,y=w*Math.PI/2;v=-h-t*Math.cos(y),R=t*Math.sin(y),P=-t*Math.cos(y),M=w*u}else if(b<=n+r){const w=(b-n)/r;v=-h+w*e,R=t,P=0,M=u+w*f}else{const w=(b-n-r)/n,y=w*Math.PI/2;v=h+t*Math.sin(y),R=t*Math.cos(y),P=t*Math.sin(y),M=u+f+w*u}const L=Math.max(0,Math.min(1,M/d));let I=0;b===0?I=.5/i:b===m&&(I=-.5/i);for(let w=0;w<=i;w++){const y=w/i,C=y*Math.PI*2,U=Math.sin(C),B=Math.cos(C);p.x=-R*B,p.y=v,p.z=R*U,o.push(p.x,p.y,p.z),g.set(-R*B,P,R*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(y+I,L)}if(b>0){const w=(b-1)*_;for(let y=0;y<i;y++){const C=w+y,U=w+y+1,B=b*_+y,G=b*_+y+1;a.push(C,U,B),a.push(U,G,B)}}}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ga extends Ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new E,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zt extends Ue{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function b(){const v=new E,R=new E;let P=0;const L=(e-t)/n;for(let I=0;I<=r;I++){const w=[],y=I/r,C=y*(e-t)+t;for(let U=0;U<=i;U++){const B=U/i,G=B*l+o,z=Math.sin(G),Y=Math.cos(G);R.x=C*z,R.y=-y*n+g,R.z=C*Y,u.push(R.x,R.y,R.z),v.set(z,L,Y).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),w.push(m++)}_.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){const y=_[w][I],C=_[w+1][I],U=_[w+1][I+1],B=_[w][I+1];(t>0||w!==0)&&(h.push(y,C,B),P+=3),(e>0||w!==r-1)&&(h.push(C,U,B),P+=3)}c.addGroup(p,P,0),p+=P}function M(v){const R=m,P=new rt,L=new E;let I=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const C=m;for(let U=0;U<=i;U++){const G=U/i*l+o,z=Math.cos(G),Y=Math.sin(G);L.x=w*Y,L.y=g*y,L.z=w*z,u.push(L.x,L.y,L.z),f.push(0,y,0),P.x=z*.5+.5,P.y=Y*.5*y+.5,d.push(P.x,P.y),m++}for(let U=0;U<i;U++){const B=R+U,G=C+U;v===!0?h.push(G,G+1,B):h.push(G+1,G,B),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class be extends zt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Er extends Ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new E,v=new E,R=new E;for(let P=0;P<e.length;P+=3)d(e[P+0],M),d(e[P+1],v),d(e[P+2],R),l(M,v,R,b)}function l(b,M,v,R){const P=R+1,L=[];for(let I=0;I<=P;I++){L[I]=[];const w=b.clone().lerp(v,I/P),y=M.clone().lerp(v,I/P),C=P-I;for(let U=0;U<=C;U++)U===0&&I===P?L[I][U]=w:L[I][U]=w.clone().lerp(y,U/C)}for(let I=0;I<P;I++)for(let w=0;w<2*(P-I)-1;w++){const y=Math.floor(w/2);w%2===0?(f(L[I][y+1]),f(L[I+1][y]),f(L[I][y])):(f(L[I][y+1]),f(L[I+1][y+1]),f(L[I+1][y]))}}function c(b){const M=new E;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const b=new E;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const v=g(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;a.push(v,1-R)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){const M=a[b+0],v=a[b+2],R=a[b+4],P=Math.max(M,v,R),L=Math.min(M,v,R);P>.9&&L<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){const v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const b=new E,M=new E,v=new E,R=new E,P=new rt,L=new rt,I=new rt;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),P.set(a[y+0],a[y+1]),L.set(a[y+2],a[y+3]),I.set(a[y+4],a[y+5]),R.copy(b).add(M).add(v).divideScalar(3);const C=g(R);_(P,y+0,b,C),_(L,y+2,M,C),_(I,y+4,v,C)}}function _(b,M,v,R){R<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=R/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.vertices,t.indices,t.radius,t.details)}}class vc extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vc(t.radius,t.detail)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new rt:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,i=[],r=[],a=[],o=new E,l=new pe;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new E)}r[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Qt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xc extends Vn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hm extends xc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Qr=new E,So=new yc,Eo=new yc,To=new yc;class um extends Vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Qr.subVectors(i[0],i[1]).add(i[0]),c=Qr);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Qr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),So.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),Eo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),To.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(So.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Eo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),To.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(So.calc(l),Eo.calc(l),To.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vh(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function dm(s,t){const e=1-s;return e*e*t}function fm(s,t){return 2*(1-s)*s*t}function pm(s,t){return s*s*t}function or(s,t,e,n){return dm(s,t)+fm(s,e)+pm(s,n)}function mm(s,t){const e=1-s;return e*e*e*t}function gm(s,t){const e=1-s;return 3*e*e*s*t}function _m(s,t){return 3*(1-s)*s*s*t}function vm(s,t){return s*s*s*t}function lr(s,t,e,n,i){return mm(s,t)+gm(s,e)+_m(s,n)+vm(s,i)}class Sd extends Vn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lr(t,i.x,r.x,a.x,o.x),lr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xm extends Vn{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lr(t,i.x,r.x,a.x,o.x),lr(t,i.y,r.y,a.y,o.y),lr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends Vn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ym extends Vn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends Vn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(or(t,i.x,r.x,a.x),or(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mm extends Vn{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(or(t,i.x,r.x,a.x),or(t,i.y,r.y,a.y),or(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vh(o,l.x,c.x,h.x,u.x),vh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Fl=Object.freeze({__proto__:null,ArcCurve:hm,CatmullRomCurve3:um,CubicBezierCurve:Sd,CubicBezierCurve3:xm,EllipseCurve:xc,LineCurve:Ed,LineCurve3:ym,QuadraticBezierCurve:Td,QuadraticBezierCurve3:Mm,SplineCurve:Ad});class wm extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Fl[i.type]().fromJSON(i))}return this}}class xh extends wm{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ed(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Td(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Sd(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ad(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new xc(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Mc extends xh{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new xh().fromJSON(i))}return this}}function bm(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Rd(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rm(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],m=s[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Mr(r,a,e,o,l,c,0),a}function Rd(s,t,e,n,i){let r;if(i===Bm(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=yh(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yh(a/n|0,s[a],s[a+1],r);return r&&Ds(r,r.next)&&(br(r),r=r.next),r}function Hi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||Re(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Dm(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Em(s,n,i,r):Sm(s)){t.push(l.i,s.i,c.i),br(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Tm(Hi(s),t),Mr(s,t,e,n,i,r,2)):a===2&&Am(s,t,e,n,i,r):Mr(Hi(s),t,e,n,i,r,1);break}}}function Sm(s){const t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&er(i,o,r,l,a,c,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Em(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Re(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),_=Math.max(o,l,c),g=Math.max(h,u,f),p=kl(d,m,t,e,n),b=kl(_,g,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&er(o,h,l,u,c,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&er(o,h,l,u,c,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&er(o,h,l,u,c,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&er(o,h,l,u,c,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tm(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Ds(n,i)&&Pd(n,e,e.next,i)&&wr(n,i)&&wr(i,n)&&(t.push(n.i,e.i,i.i),br(e),br(e.next),e=s=i),e=e.next}while(e!==s);return Hi(e)}function Am(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Om(a,o)){let l=Ld(a,o);a=Hi(a,a.next),l=Hi(l,l.next),Mr(a,t,e,n,i,r,0),Mr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Rm(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Rd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Nm(c))}i.sort(Cm);for(let r=0;r<i.length;r++)e=Pm(i[r],e);return e}function Cm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Pm(s,t){const e=Lm(s,t);if(!e)return t;const n=Ld(e,s);return Hi(n,n.next),Hi(e,e.next)}function Lm(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(Ds(s,e))return e;do{if(Ds(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);wr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Im(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Im(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Dm(s,t,e,n){let i=s;do i.z===0&&(i.z=kl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Um(i)}function Um(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function kl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Nm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cd(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function er(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Cd(s,t,e,n,i,r,a,o)}function Om(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Fm(s,t)&&(wr(s,t)&&wr(t,s)&&km(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Ds(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ds(s,t){return s.x===t.x&&s.y===t.y}function Pd(s,t,e,n){const i=ea(Re(s,t,e)),r=ea(Re(s,t,n)),a=ea(Re(e,n,s)),o=ea(Re(e,n,t));return!!(i!==r&&a!==o||i===0&&ta(s,e,t)||r===0&&ta(s,n,t)||a===0&&ta(e,s,n)||o===0&&ta(e,t,n))}function ta(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ea(s){return s>0?1:s<0?-1:0}function Fm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Pd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function km(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ld(s,t){const e=Bl(s.i,s.x,s.y),n=Bl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yh(s,t,e,n){const i=Bl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class zm{static triangulate(t,e,n=2){return bm(t,e,n)}}class _s{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return _s.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Mh(t),wh(n,t);let a=t.length;e.forEach(Mh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,wh(n,e[l]);const o=zm.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Mh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Wa extends Ue{constructor(t=new Mc([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Hm;let M,v=!1,R,P,L,I;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,R=p.computeFrenetFrames(h,!1),P=new E,L=new E,I=new E),f||(g=0,d=0,m=0,_=0);const w=o.extractPoints(c);let y=w.shape;const C=w.holes;if(!_s.isClockWise(y)){y=y.reverse();for(let W=0,N=C.length;W<N;W++){const V=C[W];_s.isClockWise(V)&&(C[W]=V.reverse())}}function B(W){const V=10000000000000001e-36;let X=W[0];for(let et=1;et<=W.length;et++){const ot=et%W.length,pt=W[ot],Yt=pt.x-X.x,qt=pt.y-X.y,A=Yt*Yt+qt*qt,x=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(X.x),Math.abs(X.y)),k=V*x*x;if(A<=k){W.splice(ot,1),et--;continue}X=pt}}B(y),C.forEach(B);const G=C.length,z=y;for(let W=0;W<G;W++){const N=C[W];y=y.concat(N)}function Y(W,N,V){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(N,V)}const Q=y.length;function H(W,N,V){let X,et,ot;const pt=W.x-N.x,Yt=W.y-N.y,qt=V.x-W.x,A=V.y-W.y,x=pt*pt+Yt*Yt,k=pt*A-Yt*qt;if(Math.abs(k)>Number.EPSILON){const K=Math.sqrt(x),st=Math.sqrt(qt*qt+A*A),J=N.x-Yt/K,Nt=N.y+pt/K,mt=V.x-A/st,It=V.y+qt/st,Dt=((mt-J)*A-(It-Nt)*qt)/(pt*A-Yt*qt);X=J+pt*Dt-W.x,et=Nt+Yt*Dt-W.y;const ct=X*X+et*et;if(ct<=2)return new rt(X,et);ot=Math.sqrt(ct/2)}else{let K=!1;pt>Number.EPSILON?qt>Number.EPSILON&&(K=!0):pt<-Number.EPSILON?qt<-Number.EPSILON&&(K=!0):Math.sign(Yt)===Math.sign(A)&&(K=!0),K?(X=-Yt,et=pt,ot=Math.sqrt(x)):(X=pt,et=Yt,ot=Math.sqrt(x/2))}return new rt(X/ot,et/ot)}const lt=[];for(let W=0,N=z.length,V=N-1,X=W+1;W<N;W++,V++,X++)V===N&&(V=0),X===N&&(X=0),lt[W]=H(z[W],z[V],z[X]);const gt=[];let bt,Wt=lt.concat();for(let W=0,N=G;W<N;W++){const V=C[W];bt=[];for(let X=0,et=V.length,ot=et-1,pt=X+1;X<et;X++,ot++,pt++)ot===et&&(ot=0),pt===et&&(pt=0),bt[X]=H(V[X],V[ot],V[pt]);gt.push(bt),Wt=Wt.concat(bt)}let ee;if(g===0)ee=_s.triangulateShape(z,C);else{const W=[],N=[];for(let V=0;V<g;V++){const X=V/g,et=d*Math.cos(X*Math.PI/2),ot=m*Math.sin(X*Math.PI/2)+_;for(let pt=0,Yt=z.length;pt<Yt;pt++){const qt=Y(z[pt],lt[pt],ot);Lt(qt.x,qt.y,-et),X===0&&W.push(qt)}for(let pt=0,Yt=G;pt<Yt;pt++){const qt=C[pt];bt=gt[pt];const A=[];for(let x=0,k=qt.length;x<k;x++){const K=Y(qt[x],bt[x],ot);Lt(K.x,K.y,-et),X===0&&A.push(K)}X===0&&N.push(A)}}ee=_s.triangulateShape(W,N)}const re=ee.length,ne=m+_;for(let W=0;W<Q;W++){const N=f?Y(y[W],Wt[W],ne):y[W];v?(L.copy(R.normals[0]).multiplyScalar(N.x),P.copy(R.binormals[0]).multiplyScalar(N.y),I.copy(M[0]).add(L).add(P),Lt(I.x,I.y,I.z)):Lt(N.x,N.y,0)}for(let W=1;W<=h;W++)for(let N=0;N<Q;N++){const V=f?Y(y[N],Wt[N],ne):y[N];v?(L.copy(R.normals[W]).multiplyScalar(V.x),P.copy(R.binormals[W]).multiplyScalar(V.y),I.copy(M[W]).add(L).add(P),Lt(I.x,I.y,I.z)):Lt(V.x,V.y,u/h*W)}for(let W=g-1;W>=0;W--){const N=W/g,V=d*Math.cos(N*Math.PI/2),X=m*Math.sin(N*Math.PI/2)+_;for(let et=0,ot=z.length;et<ot;et++){const pt=Y(z[et],lt[et],X);Lt(pt.x,pt.y,u+V)}for(let et=0,ot=C.length;et<ot;et++){const pt=C[et];bt=gt[et];for(let Yt=0,qt=pt.length;Yt<qt;Yt++){const A=Y(pt[Yt],bt[Yt],X);v?Lt(A.x,A.y+M[h-1].y,M[h-1].x+V):Lt(A.x,A.y,u+V)}}}tt(),it();function tt(){const W=i.length/3;if(f){let N=0,V=Q*N;for(let X=0;X<re;X++){const et=ee[X];Rt(et[2]+V,et[1]+V,et[0]+V)}N=h+g*2,V=Q*N;for(let X=0;X<re;X++){const et=ee[X];Rt(et[0]+V,et[1]+V,et[2]+V)}}else{for(let N=0;N<re;N++){const V=ee[N];Rt(V[2],V[1],V[0])}for(let N=0;N<re;N++){const V=ee[N];Rt(V[0]+Q*h,V[1]+Q*h,V[2]+Q*h)}}n.addGroup(W,i.length/3-W,0)}function it(){const W=i.length/3;let N=0;Et(z,N),N+=z.length;for(let V=0,X=C.length;V<X;V++){const et=C[V];Et(et,N),N+=et.length}n.addGroup(W,i.length/3-W,1)}function Et(W,N){let V=W.length;for(;--V>=0;){const X=V;let et=V-1;et<0&&(et=W.length-1);for(let ot=0,pt=h+g*2;ot<pt;ot++){const Yt=Q*ot,qt=Q*(ot+1),A=N+X+Yt,x=N+et+Yt,k=N+et+qt,K=N+X+qt;te(A,x,k,K)}}}function Lt(W,N,V){l.push(W),l.push(N),l.push(V)}function Rt(W,N,V){at(W),at(N),at(V);const X=i.length/3,et=b.generateTopUV(n,i,X-3,X-2,X-1);T(et[0]),T(et[1]),T(et[2])}function te(W,N,V,X){at(W),at(N),at(X),at(N),at(V),at(X);const et=i.length/3,ot=b.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);T(ot[0]),T(ot[1]),T(ot[3]),T(ot[1]),T(ot[2]),T(ot[3])}function at(W){i.push(l[W*3+0]),i.push(l[W*3+1]),i.push(l[W*3+2])}function T(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fl[i.type]().fromJSON(i)),new Wa(n,t.options)}}const Hm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(f,1-m),new rt(_,1-p)]:[new rt(o,1-l),new rt(h,1-u),new rt(d,1-m),new rt(g,1-p)]}};function Vm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class we extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new we(t.radius,t.detail)}}class Xa extends Er{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xa(t.radius,t.detail)}}class Xe extends Ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const b=p*f-a;for(let M=0;M<c;M++){const v=M*u-r;m.push(v,-b,0),_.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const M=b+c*p,v=b+c*(p+1),R=b+1+c*(p+1),P=b+1+c*p;d.push(M,v,P),d.push(v,R,P)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Le extends Ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new E,f=new E,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const b=[],M=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const P=R/e;u.x=-t*Math.cos(i+P*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+P*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(P+v,1-M),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const M=h[p][b+1],v=h[p][b],R=h[p+1][b],P=h[p+1][b+1];(p!==0||a>0)&&d.push(M,v,P),(p!==n-1||l<Math.PI)&&d.push(v,R,P)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cn extends Ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new E,u=new E,f=new E;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,b=(i+1)*d+m;a.push(_,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qe extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gm extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wm extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wc extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xm extends wc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ao=new pe,bh=new E,Sh=new E;class Id{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(bh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),Ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Eh=new pe,$s=new E,Ro=new E;class qm extends Id{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),Ro.copy(n.position),Ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ro),n.updateMatrixWorld(),i.makeTranslation(-$s.x,-$s.y,-$s.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,n.coordinateSystem,n.reversedDepth)}}class Th extends wc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dd extends xd{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ym extends Id{constructor(){super(new Dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $m extends wc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ym}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jm extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Km{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ah=new pe;class Zm{constructor(t,e,n=0,i=1/0){this.ray=new Va(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ah.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(t,e=!0,n=[]){return zl(t,this,n,e),n.sort(Rh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)zl(t[i],this,n,e);return n.sort(Rh),n}}function Rh(s,t){return s.distance-t.distance}function zl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)zl(r[a],t,e,!0)}}class Hl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jm extends Wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ch(s,t,e,n){const i=Qm(n);switch(e){case ld:return s*t;case hc:return s*t/i.components*i.byteLength;case uc:return s*t/i.components*i.byteLength;case hd:return s*t*2/i.components*i.byteLength;case dc:return s*t*2/i.components*i.byteLength;case cd:return s*t*3/i.components*i.byteLength;case Rn:return s*t*4/i.components*i.byteLength;case fc:return s*t*4/i.components*i.byteLength;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(s,8)*Math.max(t,8)/2;case ul:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ll:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Dl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(s){switch(s){case zn:case sd:return{byteLength:1,components:1};case pr:case rd:case Sr:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Bi:case oc:case Fn:return{byteLength:4,components:1};case ad:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);function Ud(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function t0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,I_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:e0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:w0,color_vertex:b0,common:S0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:I0,envmap_fragment:D0,envmap_common_pars_fragment:U0,envmap_pars_fragment:N0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Y0,envmap_vertex:F0,fog_vertex:k0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:H0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:G0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:$0,lights_toon_pars_fragment:j0,lights_phong_fragment:K0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:Q0,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:_g,normal_fragment_begin:vg,normal_fragment_maps:xg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:wg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Lg,dithering_fragment:Ig,dithering_pars_fragment:Dg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Fg,shadowmap_vertex:kg,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:$g,transmission_pars_fragment:jg,uv_pars_fragment:Kg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Qg,background_vert:t_,background_frag:e_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:r_,depth_vert:a_,depth_frag:o_,distanceRGBA_vert:l_,distanceRGBA_frag:c_,equirect_vert:h_,equirect_frag:u_,linedashed_vert:d_,linedashed_frag:f_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:__,meshmatcap_vert:v_,meshmatcap_frag:x_,meshnormal_vert:y_,meshnormal_frag:M_,meshphong_vert:w_,meshphong_frag:b_,meshphysical_vert:S_,meshphysical_frag:E_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:R_,points_frag:C_,shadow_vert:P_,shadow_frag:L_,sprite_vert:I_,sprite_frag:D_},vt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Dn={basic:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Qe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Qe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Qe([vt.points,vt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Qe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Qe([vt.common,vt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Qe([vt.sprite,vt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Qe([vt.common,vt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Qe([vt.lights,vt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:Qe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const na={r:0,b:0,g:0},Ai=new Hn,U_=new pe;function N_(s,t,e,n,i,r,a){const o=new Ht(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const R=m(M);R===null?p(o,l):R&&R.isColor&&(p(R,1),v=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const R=m(v);R&&(R.isCubeTexture||R.mapping===Ha)?(h===void 0&&(h=new ae(new ft(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ls(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ai.copy(v.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(Ai)),h.material.toneMapped=le.getTransfer(R.colorSpace)!==ge,(u!==R||f!==R.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ae(new Xe(2,2),new ri({name:"BackgroundMaterial",uniforms:Ls(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(R.colorSpace)!==ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(na,vd(s)),n.buffers.color.setClear(na.r,na.g,na.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:g,dispose:b}}function O_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,C,U,B,G){let z=!1;const Y=u(B,U,C);r!==Y&&(r=Y,c(r.object)),z=d(y,B,U,G),z&&m(y,B,U,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(y,C,U,B),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,C,U){const B=U.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let z=G[C.id];z===void 0&&(z={},G[C.id]=z);let Y=z[B];return Y===void 0&&(Y=f(l()),z[B]=Y),Y}function f(y){const C=[],U=[],B=[];for(let G=0;G<e;G++)C[G]=0,U[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,C,U,B){const G=r.attributes,z=C.attributes;let Y=0;const Q=U.getAttributes();for(const H in Q)if(Q[H].location>=0){const gt=G[H];let bt=z[H];if(bt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),gt===void 0||gt.attribute!==bt||bt&&gt.data!==bt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function m(y,C,U,B){const G={},z=C.attributes;let Y=0;const Q=U.getAttributes();for(const H in Q)if(Q[H].location>=0){let gt=z[H];gt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor));const bt={};bt.attribute=gt,gt&&gt.data&&(bt.data=gt.data),G[H]=bt,Y++}r.attributes=G,r.attributesNum=Y,r.index=B}function _(){const y=r.newAttributes;for(let C=0,U=y.length;C<U;C++)y[C]=0}function g(y){p(y,0)}function p(y,C){const U=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;U[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),G[y]!==C&&(s.vertexAttribDivisor(y,C),G[y]=C)}function b(){const y=r.newAttributes,C=r.enabledAttributes;for(let U=0,B=C.length;U<B;U++)C[U]!==y[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function M(y,C,U,B,G,z,Y){Y===!0?s.vertexAttribIPointer(y,C,U,G,z):s.vertexAttribPointer(y,C,U,B,G,z)}function v(y,C,U,B){_();const G=B.attributes,z=U.getAttributes(),Y=C.defaultAttributeValues;for(const Q in z){const H=z[Q];if(H.location>=0){let lt=G[Q];if(lt===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),lt!==void 0){const gt=lt.normalized,bt=lt.itemSize,Wt=t.get(lt);if(Wt===void 0)continue;const ee=Wt.buffer,re=Wt.type,ne=Wt.bytesPerElement,tt=re===s.INT||re===s.UNSIGNED_INT||lt.gpuType===oc;if(lt.isInterleavedBufferAttribute){const it=lt.data,Et=it.stride,Lt=lt.offset;if(it.isInstancedInterleavedBuffer){for(let Rt=0;Rt<H.locationSize;Rt++)p(H.location+Rt,it.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)g(H.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Rt=0;Rt<H.locationSize;Rt++)M(H.location+Rt,bt/H.locationSize,re,gt,Et*ne,(Lt+bt/H.locationSize*Rt)*ne,tt)}else{if(lt.isInstancedBufferAttribute){for(let it=0;it<H.locationSize;it++)p(H.location+it,lt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let it=0;it<H.locationSize;it++)g(H.location+it);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let it=0;it<H.locationSize;it++)M(H.location+it,bt/H.locationSize,re,gt,bt*ne,bt/H.locationSize*it*ne,tt)}}else if(Y!==void 0){const gt=Y[Q];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(H.location,gt);break;case 3:s.vertexAttrib3fv(H.location,gt);break;case 4:s.vertexAttrib4fv(H.location,gt);break;default:s.vertexAttrib1fv(H.location,gt)}}}}b()}function R(){I();for(const y in n){const C=n[y];for(const U in C){const B=C[U];for(const G in B)h(B[G].object),delete B[G];delete C[U]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const U in C){const B=C[U];for(const G in B)h(B[G].object),delete B[G];delete C[U]}delete n[y.id]}function L(y){for(const C in n){const U=n[C];if(U[y.id]===void 0)continue;const B=U[y.id];for(const G in B)h(B[G].object),delete B[G];delete U[y.id]}}function I(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function F_(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function k_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(L){return!(L!==Rn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const I=L===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==zn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Fn&&!I)}function l(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:R,maxSamples:P}}function B_(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new fi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const b=r?0:n,M=b*4;let v=p.clippingState||null;l.value=v,v=h(m,f,M,d);for(let R=0;R!==M;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function z_(s){let t=new WeakMap;function e(a,o){return o===sl?a.mapping=Rs:o===rl&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===sl||o===rl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new em(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const vs=4,Ph=[.125,.215,.35,.446,.526,.582],Oi=20,Co=new Dd,Lh=new Ht;let Po=null,Lo=0,Io=0,Do=!1;const Ui=(1+Math.sqrt(5))/2,ds=1/Ui,Ih=[new E(-Ui,ds,0),new E(Ui,ds,0),new E(-ds,0,Ui),new E(ds,0,Ui),new E(0,Ui,-ds),new E(0,Ui,ds),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],H_=new E;class Dh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=H_}=r;Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Po,Lo,Io),this._renderer.xr.enabled=Do,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Sr,format:Rn,colorSpace:Ps,depthBuffer:!1},i=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(r)),this._blurMaterial=G_(r,t,e)}return i}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Co)}_sceneToCubeUV(t,e,n,i,r){const l=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Lh),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new si({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new ae(new ft,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Lh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const R=this._cubeSize;ia(i,v*R,M>2?R:0,R,R),u.setRenderTarget(i),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Rs||t.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ia(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Co)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ih[(i-r-1)%Ih.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);const p=[];let b=0;for(let L=0;L<Oi;++L){const I=L/_,w=Math.exp(-I*I/2);p.push(w),L===0?b+=w:L<g&&(b+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const v=this._sizeLods[i],R=3*v*(i>M-vs?i-M+vs:0),P=4*(this._cubeSize-v);ia(e,R,P,3*v,2*v),l.setRenderTarget(e),l.render(u,Co)}}function V_(s){const t=[],e=[],n=[];let i=s;const r=s-vs+1+Ph.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-vs?l=Ph[a-s+vs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*d),M=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let P=0;P<d;P++){const L=P%3*2/3-1,I=P>2?0:-1,w=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];b.set(w,_*m*P),M.set(f,g*m*P);const y=[P,P,P,P,P,P];v.set(y,p*m*P)}const R=new Ue;R.setAttribute("position",new Ge(b,_)),R.setAttribute("uv",new Ge(M,g)),R.setAttribute("faceIndex",new Ge(v,p)),t.push(R),i>vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(s,t,e){const n=new zi(s,t,e);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function G_(s,t,e){const n=new Float32Array(Oi),i=new E(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Nh(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Oh(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function W_(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===sl||l===rl,h=l===Rs||l===Cs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Dh(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Dh(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function X_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function q_(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let M=0,v=b.length;M<v;M+=3){const R=b[M+0],P=b[M+1],L=b[M+2];f.push(R,P,P,L,L,R)}}else if(m!==void 0){const b=m.array;_=m.version;for(let M=0,v=b.length/3-1;M<v;M+=3){const R=M+0,P=M+1,L=M+2;f.push(R,P,P,L,L,R)}}else return;const g=new(fd(f)?_d:gd)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Y_(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*_[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function j_(s,t,e){const n=new WeakMap,i=new ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let R=o.attributes.position.count*v,P=1;R>t.maxTextureSize&&(P=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const L=new Float32Array(R*P*4*u),I=new pd(L,R,P,u);I.type=Fn,I.needsUpdate=!0;const w=v*4;for(let C=0;C<u;C++){const U=p[C],B=b[C],G=M[C],z=R*P*4*C;for(let Y=0;Y<U.count;Y++){const Q=Y*w;m===!0&&(i.fromBufferAttribute(U,Y),L[z+Q+0]=i.x,L[z+Q+1]=i.y,L[z+Q+2]=i.z,L[z+Q+3]=0),_===!0&&(i.fromBufferAttribute(B,Y),L[z+Q+4]=i.x,L[z+Q+5]=i.y,L[z+Q+6]=i.z,L[z+Q+7]=0),g===!0&&(i.fromBufferAttribute(G,Y),L[z+Q+8]=i.x,L[z+Q+9]=i.y,L[z+Q+10]=i.z,L[z+Q+11]=G.itemSize===4?i.w:1)}}f={count:u,texture:I,size:new rt(R,P)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function K_(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Nd=new Ke,Fh=new wd(1,1),Od=new pd,Fd=new kp,kd=new yd,kh=[],Bh=[],zh=new Float32Array(16),Hh=new Float32Array(9),Vh=new Float32Array(4);function Fs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=kh[i];if(r===void 0&&(r=new Float32Array(i),kh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qa(s,t){let e=Bh[t];e===void 0&&(e=new Int32Array(t),Bh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Z_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function J_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Q_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function tv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function ev(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Vh.set(n),s.uniformMatrix2fv(this.addr,!1,Vh),He(e,n)}}function nv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Hh.set(n),s.uniformMatrix3fv(this.addr,!1,Hh),He(e,n)}}function iv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;zh.set(n),s.uniformMatrix4fv(this.addr,!1,zh),He(e,n)}}function sv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function lv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function hv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function uv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function dv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fh.compareFunction=dd,r=Fh):r=Nd,e.setTexture2D(t||r,i)}function fv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fd,i)}function pv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||kd,i)}function mv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Od,i)}function gv(s){switch(s){case 5126:return Z_;case 35664:return J_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(s,t){s.uniform1fv(this.addr,t)}function vv(s,t){const e=Fs(t,this.size,2);s.uniform2fv(this.addr,e)}function xv(s,t){const e=Fs(t,this.size,3);s.uniform3fv(this.addr,e)}function yv(s,t){const e=Fs(t,this.size,4);s.uniform4fv(this.addr,e)}function Mv(s,t){const e=Fs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wv(s,t){const e=Fs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bv(s,t){const e=Fs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sv(s,t){s.uniform1iv(this.addr,t)}function Ev(s,t){s.uniform2iv(this.addr,t)}function Tv(s,t){s.uniform3iv(this.addr,t)}function Av(s,t){s.uniform4iv(this.addr,t)}function Rv(s,t){s.uniform1uiv(this.addr,t)}function Cv(s,t){s.uniform2uiv(this.addr,t)}function Pv(s,t){s.uniform3uiv(this.addr,t)}function Lv(s,t){s.uniform4uiv(this.addr,t)}function Iv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Nd,r[a])}function Dv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Fd,r[a])}function Uv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||kd,r[a])}function Nv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Od,r[a])}function Ov(s){switch(s){case 5126:return _v;case 35664:return vv;case 35665:return xv;case 35666:return yv;case 35674:return Mv;case 35675:return wv;case 35676:return bv;case 5124:case 35670:return Sv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}class Fv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}}class kv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ov(e.type)}}class Bv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Gh(s,t){s.seq.push(t),s.map[t.id]=t}function zv(s,t,e){const n=s.name,i=n.length;for(Uo.lastIndex=0;;){const r=Uo.exec(n),a=Uo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gh(e,c===void 0?new Fv(o,s,t):new kv(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Bv(o),Gh(e,u)),e=u}}}class xa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);zv(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Wh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Hv=37297;let Vv=0;function Gv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Xh=new Zt;function Wv(s){le._getMatrix(Xh,le.workingColorSpace,s);const t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case Sa:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gv(s.getShaderSource(t),o)}else return r}function Xv(s,t){const e=Wv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qv(s,t){let e;switch(t){case Jf:e="Linear";break;case Qf:e="Reinhard";break;case tp:e="Cineon";break;case nd:e="ACESFilmic";break;case np:e="AgX";break;case ip:e="Neutral";break;case ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sa=new E;function Yv(){le.getLuminanceCoefficients(sa);const s=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function jv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function nr(s){return s!==""}function Yh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(s){return s.replace(Zv,Qv)}const Jv=new Map;function Qv(s,t){let e=Jt[t];if(e===void 0){const n=Jv.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(s){return s.replace(tx,ex)}function ex(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function nx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===td?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function ix(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function rx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ed:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case Zf:t="ENVMAP_BLENDING_ADD";break}return t}function ax(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ox(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=nx(e),c=ix(e),h=sx(e),u=rx(e),f=ax(e),d=$v(e),m=jv(r),_=i.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(g=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Jt.tonemapping_pars_fragment:"",e.toneMapping!==_i?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Xv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=Vl(a),a=Yh(a,e),a=$h(a,e),o=Vl(o),o=Yh(o,e),o=$h(o,e),a=jh(a),o=jh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+g+a,v=b+p+o,R=Wh(i,i.VERTEX_SHADER,M),P=Wh(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,P),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function L(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(R)||"",G=i.getShaderInfoLog(P)||"",z=U.trim(),Y=B.trim(),Q=G.trim();let H=!0,lt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,P);else{const gt=qh(i,R,"vertex"),bt=qh(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+gt+`
`+bt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(Y===""||Q==="")&&(lt=!1);lt&&(C.diagnostics={runnable:H,programLog:z,vertexShader:{log:Y,prefix:g},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(R),i.deleteShader(P),I=new xa(i,_),w=Kv(i,_)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Hv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=P,this}let lx=0;class cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hx(t),e.set(t,n)),n}}class hx{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}}function ux(s,t,e,n,i,r,a){const o=new gc,l=new cx,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,C,U,B){const G=U.fog,z=B.geometry,Y=w.isMeshStandardMaterial?U.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),H=Q&&Q.mapping===Ha?Q.image.height:null,lt=m[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const gt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,bt=gt!==void 0?gt.length:0;let Wt=0;z.morphAttributes.position!==void 0&&(Wt=1),z.morphAttributes.normal!==void 0&&(Wt=2),z.morphAttributes.color!==void 0&&(Wt=3);let ee,re,ne,tt;if(lt){const ce=Dn[lt];ee=ce.vertexShader,re=ce.fragmentShader}else ee=w.vertexShader,re=w.fragmentShader,l.update(w),ne=l.getVertexShaderID(w),tt=l.getFragmentShaderID(w);const it=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,Rt=B.isBatchedMesh===!0,te=!!w.map,at=!!w.matcap,T=!!Q,W=!!w.aoMap,N=!!w.lightMap,V=!!w.bumpMap,X=!!w.normalMap,et=!!w.displacementMap,ot=!!w.emissiveMap,pt=!!w.metalnessMap,Yt=!!w.roughnessMap,qt=w.anisotropy>0,A=w.clearcoat>0,x=w.dispersion>0,k=w.iridescence>0,K=w.sheen>0,st=w.transmission>0,J=qt&&!!w.anisotropyMap,Nt=A&&!!w.clearcoatMap,mt=A&&!!w.clearcoatNormalMap,It=A&&!!w.clearcoatRoughnessMap,Dt=k&&!!w.iridescenceMap,ct=k&&!!w.iridescenceThicknessMap,St=K&&!!w.sheenColorMap,Gt=K&&!!w.sheenRoughnessMap,Ot=!!w.specularMap,xt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,D=st&&!!w.transmissionMap,dt=st&&!!w.thicknessMap,_t=!!w.gradientMap,Ct=!!w.alphaMap,ht=w.alphaTest>0,nt=!!w.alphaHash,Ut=!!w.extensions;let $t=_i;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&($t=s.toneMapping);const Me={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:re,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ps,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:at,envMap:T,envMapMode:T&&Q.mapping,envMapCubeUVHeight:H,aoMap:W,lightMap:N,bumpMap:V,normalMap:X,displacementMap:f&&et,emissiveMap:ot,normalMapObjectSpace:X&&w.normalMapType===op,normalMapTangentSpace:X&&w.normalMapType===ud,metalnessMap:pt,roughnessMap:Yt,anisotropy:qt,anisotropyMap:J,clearcoat:A,clearcoatMap:Nt,clearcoatNormalMap:mt,clearcoatRoughnessMap:It,dispersion:x,iridescence:k,iridescenceMap:Dt,iridescenceThicknessMap:ct,sheen:K,sheenColorMap:St,sheenRoughnessMap:Gt,specularMap:Ot,specularColorMap:xt,specularIntensityMap:Kt,transmission:st,transmissionMap:D,thicknessMap:dt,gradientMap:_t,opaque:w.transparent===!1&&w.blending===ys&&w.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ht,alphaHash:nt,combine:w.combine,mapUv:te&&_(w.map.channel),aoMapUv:W&&_(w.aoMap.channel),lightMapUv:N&&_(w.lightMap.channel),bumpMapUv:V&&_(w.bumpMap.channel),normalMapUv:X&&_(w.normalMap.channel),displacementMapUv:et&&_(w.displacementMap.channel),emissiveMapUv:ot&&_(w.emissiveMap.channel),metalnessMapUv:pt&&_(w.metalnessMap.channel),roughnessMapUv:Yt&&_(w.roughnessMap.channel),anisotropyMapUv:J&&_(w.anisotropyMap.channel),clearcoatMapUv:Nt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(w.sheenRoughnessMap.channel),specularMapUv:Ot&&_(w.specularMap.channel),specularColorMapUv:xt&&_(w.specularColorMap.channel),specularIntensityMapUv:Kt&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:dt&&_(w.thicknessMap.channel),alphaMapUv:Ct&&_(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(X||qt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(te||Ct),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:$t,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&le.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&le.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Nn,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(b(y,w),M(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const y=m[w.type];let C;if(y){const U=Dn[y];C=Zp.clone(U.uniforms)}else C=w.uniforms;return C}function R(w,y){let C;for(let U=0,B=h.length;U<B;U++){const G=h[U];if(G.cacheKey===y){C=G,++C.usedTimes;break}}return C===void 0&&(C=new ox(s,y,w,r),h.push(C)),C}function P(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function L(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:I}}function dx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Zh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,_,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||fx),n.length>1&&n.sort(f||Zh),i.length>1&&i.sort(f||Zh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function px(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Jh,s.set(n,[a])):i>=r.length?(a=new Jh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Ht};break;case"SpotLight":e={position:new E,direction:new E,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function gx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let _x=0;function vx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xx(s){const t=new mx,e=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,r=new pe,a=new pe;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,b=0,M=0,v=0,R=0,P=0,L=0;c.sort(vx);for(let w=0,y=c.length;w<y;w++){const C=c[w],U=C.color,B=C.intensity,G=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],B);L++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,H=e.get(C);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=Y,d++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(U).multiplyScalar(B),Y.distance=G,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[_]=Y;const Q=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,Q.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[_]=Q.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=z,v++}_++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(U).multiplyScalar(B),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=Y,g++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const Q=C.shadow,H=e.get(C);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=Y,m++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(B),Y.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=Y,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+R-P,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,I.directionalLength=d,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=L,n.version=_x++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Qh(s){const t=new xx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function yx(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Qh(s),t.set(i,[o])):r>=a.length?(o=new Qh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function bx(s,t,e){let n=new _c;const i=new rt,r=new rt,a=new ue,o=new Gm({depthPacking:ap}),l=new Wm,c={},h=e.maxTextureSize,u={[xi]:tn,[tn]:xi,[Nn]:Nn},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Mx,fragmentShader:wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ue;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let p=this.type;this.render=function(P,L,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=p!==Jn&&this.type===Jn,G=p===Jn&&this.type!==Jn;for(let z=0,Y=P.length;z<Y;z++){const Q=P[z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const lt=H.getFrameExtents();if(i.multiply(lt),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,H.mapSize.y=r.y)),H.map===null||B===!0||G===!0){const bt=this.type!==Jn?{minFilter:fn,magFilter:fn}:{};H.map!==null&&H.map.dispose(),H.map=new zi(i.x,i.y,bt),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const gt=H.getViewportCount();for(let bt=0;bt<gt;bt++){const Wt=H.getViewport(bt);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),U.viewport(a),H.updateMatrices(Q,bt),n=H.getFrustum(),v(L,I,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Jn&&b(H,I),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,y,C)};function b(P,L){const I=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new zi(i.x,i.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(L,null,I,f,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(L,null,I,d,_,null)}function M(P,L,I,w){let y=null;const C=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:o,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const U=y.uuid,B=L.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let z=G[B];z===void 0&&(z=y.clone(),G[B]=z,L.addEventListener("dispose",R)),y=z}if(y.visible=L.visible,y.wireframe=L.wireframe,w===Jn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=I}return y}function v(P,L,I,w,y){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Jn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);const B=t.update(P),G=P.material;if(Array.isArray(G)){const z=B.groups;for(let Y=0,Q=z.length;Y<Q;Y++){const H=z[Y],lt=G[H.materialIndex];if(lt&&lt.visible){const gt=M(P,lt,w,y);P.onBeforeShadow(s,P,L,I,B,gt,H),s.renderBufferDirect(I,null,B,gt,P,H),P.onAfterShadow(s,P,L,I,B,gt,H)}}}else if(G.visible){const z=M(P,G,w,y);P.onBeforeShadow(s,P,L,I,B,z,null),s.renderBufferDirect(I,null,B,z,P,null),P.onAfterShadow(s,P,L,I,B,z,null)}}const U=P.children;for(let B=0,G=U.length;B<G;B++)v(U[B],L,I,w,y)}function R(P){P.target.removeEventListener("dispose",R);for(const I in c){const w=c[I],y=P.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Sx={[Zo]:Jo,[Qo]:nl,[tl]:il,[As]:el,[Jo]:Zo,[nl]:Qo,[il]:tl,[el]:As};function Ex(s,t){function e(){let D=!1;const dt=new ue;let _t=null;const Ct=new ue(0,0,0,0);return{setMask:function(ht){_t!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),_t=ht)},setLocked:function(ht){D=ht},setClear:function(ht,nt,Ut,$t,Me){Me===!0&&(ht*=$t,nt*=$t,Ut*=$t),dt.set(ht,nt,Ut,$t),Ct.equals(dt)===!1&&(s.clearColor(ht,nt,Ut,$t),Ct.copy(dt))},reset:function(){D=!1,_t=null,Ct.set(-1,0,0,0)}}}function n(){let D=!1,dt=!1,_t=null,Ct=null,ht=null;return{setReversed:function(nt){if(dt!==nt){const Ut=t.get("EXT_clip_control");nt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;const $t=ht;ht=null,this.setClear($t)}},getReversed:function(){return dt},setTest:function(nt){nt?it(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(nt){_t!==nt&&!D&&(s.depthMask(nt),_t=nt)},setFunc:function(nt){if(dt&&(nt=Sx[nt]),Ct!==nt){switch(nt){case Zo:s.depthFunc(s.NEVER);break;case Jo:s.depthFunc(s.ALWAYS);break;case Qo:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case tl:s.depthFunc(s.EQUAL);break;case el:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case il:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=nt}},setLocked:function(nt){D=nt},setClear:function(nt){ht!==nt&&(dt&&(nt=1-nt),s.clearDepth(nt),ht=nt)},reset:function(){D=!1,_t=null,Ct=null,ht=null,dt=!1}}}function i(){let D=!1,dt=null,_t=null,Ct=null,ht=null,nt=null,Ut=null,$t=null,Me=null;return{setTest:function(ce){D||(ce?it(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(ce){dt!==ce&&!D&&(s.stencilMask(ce),dt=ce)},setFunc:function(ce,Gn,Pn){(_t!==ce||Ct!==Gn||ht!==Pn)&&(s.stencilFunc(ce,Gn,Pn),_t=ce,Ct=Gn,ht=Pn)},setOp:function(ce,Gn,Pn){(nt!==ce||Ut!==Gn||$t!==Pn)&&(s.stencilOp(ce,Gn,Pn),nt=ce,Ut=Gn,$t=Pn)},setLocked:function(ce){D=ce},setClear:function(ce){Me!==ce&&(s.clearStencil(ce),Me=ce)},reset:function(){D=!1,dt=null,_t=null,Ct=null,ht=null,nt=null,Ut=null,$t=null,Me=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,b=null,M=null,v=null,R=null,P=null,L=new Ht(0,0,0),I=0,w=!1,y=null,C=null,U=null,B=null,G=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=Q>=2);let lt=null,gt={};const bt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),ee=new ue().fromArray(bt),re=new ue().fromArray(Wt);function ne(D,dt,_t,Ct){const ht=new Uint8Array(4),nt=s.createTexture();s.bindTexture(D,nt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<_t;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(dt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return nt}const tt={};tt[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(s.DEPTH_TEST),a.setFunc(As),V(!1),X(Vc),it(s.CULL_FACE),W(gi);function it(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Lt(D,dt){return u[D]!==dt?(s.bindFramebuffer(D,dt),u[D]=dt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Rt(D,dt){let _t=d,Ct=!1;if(D){_t=f.get(dt),_t===void 0&&(_t=[],f.set(dt,_t));const ht=D.textures;if(_t.length!==ht.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,Ut=ht.length;nt<Ut;nt++)_t[nt]=s.COLOR_ATTACHMENT0+nt;_t.length=ht.length,Ct=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(_t)}function te(D){return m!==D?(s.useProgram(D),m=D,!0):!1}const at={[Ni]:s.FUNC_ADD,[Df]:s.FUNC_SUBTRACT,[Uf]:s.FUNC_REVERSE_SUBTRACT};at[Nf]=s.MIN,at[Of]=s.MAX;const T={[Ff]:s.ZERO,[kf]:s.ONE,[Bf]:s.SRC_COLOR,[jo]:s.SRC_ALPHA,[Xf]:s.SRC_ALPHA_SATURATE,[Gf]:s.DST_COLOR,[Hf]:s.DST_ALPHA,[zf]:s.ONE_MINUS_SRC_COLOR,[Ko]:s.ONE_MINUS_SRC_ALPHA,[Wf]:s.ONE_MINUS_DST_COLOR,[Vf]:s.ONE_MINUS_DST_ALPHA,[qf]:s.CONSTANT_COLOR,[Yf]:s.ONE_MINUS_CONSTANT_COLOR,[$f]:s.CONSTANT_ALPHA,[jf]:s.ONE_MINUS_CONSTANT_ALPHA};function W(D,dt,_t,Ct,ht,nt,Ut,$t,Me,ce){if(D===gi){_===!0&&(Et(s.BLEND),_=!1);return}if(_===!1&&(it(s.BLEND),_=!0),D!==If){if(D!==g||ce!==w){if((p!==Ni||v!==Ni)&&(s.blendEquation(s.FUNC_ADD),p=Ni,v=Ni),ce)switch(D){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ts:s.blendFunc(s.ONE,s.ONE);break;case Gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,M=null,R=null,P=null,L.set(0,0,0),I=0,g=D,w=ce}return}ht=ht||dt,nt=nt||_t,Ut=Ut||Ct,(dt!==p||ht!==v)&&(s.blendEquationSeparate(at[dt],at[ht]),p=dt,v=ht),(_t!==b||Ct!==M||nt!==R||Ut!==P)&&(s.blendFuncSeparate(T[_t],T[Ct],T[nt],T[Ut]),b=_t,M=Ct,R=nt,P=Ut),($t.equals(L)===!1||Me!==I)&&(s.blendColor($t.r,$t.g,$t.b,Me),L.copy($t),I=Me),g=D,w=!1}function N(D,dt){D.side===Nn?Et(s.CULL_FACE):it(s.CULL_FACE);let _t=D.side===tn;dt&&(_t=!_t),V(_t),D.blending===ys&&D.transparent===!1?W(gi):W(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Ct=D.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function X(D){D!==Pf?(it(s.CULL_FACE),D!==C&&(D===Vc?s.cullFace(s.BACK):D===Lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),C=D}function et(D){D!==U&&(Y&&s.lineWidth(D),U=D)}function ot(D,dt,_t){D?(it(s.POLYGON_OFFSET_FILL),(B!==dt||G!==_t)&&(s.polygonOffset(dt,_t),B=dt,G=_t)):Et(s.POLYGON_OFFSET_FILL)}function pt(D){D?it(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function Yt(D){D===void 0&&(D=s.TEXTURE0+z-1),lt!==D&&(s.activeTexture(D),lt=D)}function qt(D,dt,_t){_t===void 0&&(lt===null?_t=s.TEXTURE0+z-1:_t=lt);let Ct=gt[_t];Ct===void 0&&(Ct={type:void 0,texture:void 0},gt[_t]=Ct),(Ct.type!==D||Ct.texture!==dt)&&(lt!==_t&&(s.activeTexture(_t),lt=_t),s.bindTexture(D,dt||tt[D]),Ct.type=D,Ct.texture=dt)}function A(){const D=gt[lt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(D){ee.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function Gt(D){re.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function Ot(D,dt){let _t=c.get(dt);_t===void 0&&(_t=new WeakMap,c.set(dt,_t));let Ct=_t.get(D);Ct===void 0&&(Ct=s.getUniformBlockIndex(dt,D.name),_t.set(D,Ct))}function xt(D,dt){const Ct=c.get(dt).get(D);l.get(dt)!==Ct&&(s.uniformBlockBinding(dt,Ct,D.__bindingPointIndex),l.set(dt,Ct))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},lt=null,gt={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,b=null,M=null,v=null,R=null,P=null,L=new Ht(0,0,0),I=0,w=!1,y=null,C=null,U=null,B=null,G=null,ee.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Et,bindFramebuffer:Lt,drawBuffers:Rt,useProgram:te,setBlending:W,setMaterial:N,setFlipSided:V,setCullFace:X,setLineWidth:et,setPolygonOffset:ot,setScissorTest:pt,activeTexture:Yt,bindTexture:qt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Dt,texImage3D:ct,updateUBOMapping:Ot,uniformBlockBinding:xt,texStorage2D:mt,texStorage3D:It,texSubImage2D:K,texSubImage3D:st,compressedTexSubImage2D:J,compressedTexSubImage3D:Nt,scissor:St,viewport:Gt,reset:Kt}}function Tx(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,x){return d?new OffscreenCanvas(A,x):Aa("canvas")}function _(A,x,k){let K=1;const st=qt(A);if((st.width>k||st.height>k)&&(K=k/Math.max(st.width,st.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const J=Math.floor(K*st.width),Nt=Math.floor(K*st.height);u===void 0&&(u=m(J,Nt));const mt=x?m(J,Nt):u;return mt.width=J,mt.height=Nt,mt.getContext("2d").drawImage(A,0,0,J,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+Nt+")."),mt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,x,k,K,st=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=x;if(x===s.RED&&(k===s.FLOAT&&(J=s.R32F),k===s.HALF_FLOAT&&(J=s.R16F),k===s.UNSIGNED_BYTE&&(J=s.R8)),x===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.R8UI),k===s.UNSIGNED_SHORT&&(J=s.R16UI),k===s.UNSIGNED_INT&&(J=s.R32UI),k===s.BYTE&&(J=s.R8I),k===s.SHORT&&(J=s.R16I),k===s.INT&&(J=s.R32I)),x===s.RG&&(k===s.FLOAT&&(J=s.RG32F),k===s.HALF_FLOAT&&(J=s.RG16F),k===s.UNSIGNED_BYTE&&(J=s.RG8)),x===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RG8UI),k===s.UNSIGNED_SHORT&&(J=s.RG16UI),k===s.UNSIGNED_INT&&(J=s.RG32UI),k===s.BYTE&&(J=s.RG8I),k===s.SHORT&&(J=s.RG16I),k===s.INT&&(J=s.RG32I)),x===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGB8UI),k===s.UNSIGNED_SHORT&&(J=s.RGB16UI),k===s.UNSIGNED_INT&&(J=s.RGB32UI),k===s.BYTE&&(J=s.RGB8I),k===s.SHORT&&(J=s.RGB16I),k===s.INT&&(J=s.RGB32I)),x===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),k===s.UNSIGNED_INT&&(J=s.RGBA32UI),k===s.BYTE&&(J=s.RGBA8I),k===s.SHORT&&(J=s.RGBA16I),k===s.INT&&(J=s.RGBA32I)),x===s.RGB&&(k===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),x===s.RGBA){const Nt=st?Sa:le.getTransfer(K);k===s.FLOAT&&(J=s.RGBA32F),k===s.HALF_FLOAT&&(J=s.RGBA16F),k===s.UNSIGNED_BYTE&&(J=Nt===ge?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(A,x){let k;return A?x===null||x===Bi||x===mr?k=s.DEPTH24_STENCIL8:x===Fn?k=s.DEPTH32F_STENCIL8:x===pr&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bi||x===mr?k=s.DEPTH_COMPONENT24:x===Fn?k=s.DEPTH_COMPONENT32F:x===pr&&(k=s.DEPTH_COMPONENT16),k}function R(A,x){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==On?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function P(A){const x=A.target;x.removeEventListener("dispose",P),I(x),x.isVideoTexture&&h.delete(x)}function L(A){const x=A.target;x.removeEventListener("dispose",L),y(x)}function I(A){const x=n.get(A);if(x.__webglInit===void 0)return;const k=A.source,K=f.get(k);if(K){const st=K[x.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(A),Object.keys(K).length===0&&f.delete(k)}n.remove(A)}function w(A){const x=n.get(A);s.deleteTexture(x.__webglTexture);const k=A.source,K=f.get(k);delete K[x.__cacheKey],a.memory.textures--}function y(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let st=0;st<x.__webglFramebuffer[K].length;st++)s.deleteFramebuffer(x.__webglFramebuffer[K][st]);else s.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)s.deleteFramebuffer(x.__webglFramebuffer[K]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=A.textures;for(let K=0,st=k.length;K<st;K++){const J=n.get(k[K]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[K])}n.remove(A)}let C=0;function U(){C=0}function B(){const A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function G(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function z(A,x){const k=n.get(A);if(A.isVideoTexture&&pt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+x)}function Y(A,x){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){tt(k,A,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+x)}function Q(A,x){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){tt(k,A,x);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+x)}function H(A,x){const k=n.get(A);if(A.version>0&&k.__version!==A.version){it(k,A,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+x)}const lt={[ba]:s.REPEAT,[Fi]:s.CLAMP_TO_EDGE,[al]:s.MIRRORED_REPEAT},gt={[fn]:s.NEAREST,[sp]:s.NEAREST_MIPMAP_NEAREST,[Cr]:s.NEAREST_MIPMAP_LINEAR,[On]:s.LINEAR,[Qa]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},bt={[lp]:s.NEVER,[pp]:s.ALWAYS,[cp]:s.LESS,[dd]:s.LEQUAL,[hp]:s.EQUAL,[fp]:s.GEQUAL,[up]:s.GREATER,[dp]:s.NOTEQUAL};function Wt(A,x){if(x.type===Fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===On||x.magFilter===Qa||x.magFilter===Cr||x.magFilter===ki||x.minFilter===On||x.minFilter===Qa||x.minFilter===Cr||x.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,lt[x.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,lt[x.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,lt[x.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,gt[x.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,gt[x.minFilter]),x.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fn||x.minFilter!==Cr&&x.minFilter!==ki||x.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",P));const K=x.source;let st=f.get(K);st===void 0&&(st={},f.set(K,st));const J=G(x);if(J!==A.__cacheKey){st[J]===void 0&&(st[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),st[J].usedTimes++;const Nt=st[A.__cacheKey];Nt!==void 0&&(st[A.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(x)),A.__cacheKey=J,A.__webglTexture=st[J].texture}return k}function re(A,x,k){return Math.floor(Math.floor(A/k)/x)}function ne(A,x,k,K){const J=A.updateRanges;if(J.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,k,K,x.data);else{J.sort((ct,St)=>ct.start-St.start);let Nt=0;for(let ct=1;ct<J.length;ct++){const St=J[Nt],Gt=J[ct],Ot=St.start+St.count,xt=re(Gt.start,x.width,4),Kt=re(St.start,x.width,4);Gt.start<=Ot+1&&xt===Kt&&re(Gt.start+Gt.count-1,x.width,4)===xt?St.count=Math.max(St.count,Gt.start+Gt.count-St.start):(++Nt,J[Nt]=Gt)}J.length=Nt+1;const mt=s.getParameter(s.UNPACK_ROW_LENGTH),It=s.getParameter(s.UNPACK_SKIP_PIXELS),Dt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let ct=0,St=J.length;ct<St;ct++){const Gt=J[ct],Ot=Math.floor(Gt.start/4),xt=Math.ceil(Gt.count/4),Kt=Ot%x.width,D=Math.floor(Ot/x.width),dt=xt,_t=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),e.texSubImage2D(s.TEXTURE_2D,0,Kt,D,dt,_t,k,K,x.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,mt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,It),s.pixelStorei(s.UNPACK_SKIP_ROWS,Dt)}}function tt(A,x,k){let K=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=s.TEXTURE_3D);const st=ee(A,x),J=x.source;e.bindTexture(K,A.__webglTexture,s.TEXTURE0+k);const Nt=n.get(J);if(J.version!==Nt.__version||st===!0){e.activeTexture(s.TEXTURE0+k);const mt=le.getPrimaries(le.workingColorSpace),It=x.colorSpace===pi?null:le.getPrimaries(x.colorSpace),Dt=x.colorSpace===pi||mt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ct=_(x.image,!1,i.maxTextureSize);ct=Yt(x,ct);const St=r.convert(x.format,x.colorSpace),Gt=r.convert(x.type);let Ot=M(x.internalFormat,St,Gt,x.colorSpace,x.isVideoTexture);Wt(K,x);let xt;const Kt=x.mipmaps,D=x.isVideoTexture!==!0,dt=Nt.__version===void 0||st===!0,_t=J.dataReady,Ct=R(x,ct);if(x.isDepthTexture)Ot=v(x.format===_r,x.type),dt&&(D?e.texStorage2D(s.TEXTURE_2D,1,Ot,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Ot,ct.width,ct.height,0,St,Gt,null));else if(x.isDataTexture)if(Kt.length>0){D&&dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Ot,Kt[0].width,Kt[0].height);for(let ht=0,nt=Kt.length;ht<nt;ht++)xt=Kt[ht],D?_t&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,St,Gt,xt.data):e.texImage2D(s.TEXTURE_2D,ht,Ot,xt.width,xt.height,0,St,Gt,xt.data);x.generateMipmaps=!1}else D?(dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Ot,ct.width,ct.height),_t&&ne(x,ct,St,Gt)):e.texImage2D(s.TEXTURE_2D,0,Ot,ct.width,ct.height,0,St,Gt,ct.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Ot,Kt[0].width,Kt[0].height,ct.depth);for(let ht=0,nt=Kt.length;ht<nt;ht++)if(xt=Kt[ht],x.format!==Rn)if(St!==null)if(D){if(_t)if(x.layerUpdates.size>0){const Ut=Ch(xt.width,xt.height,x.format,x.type);for(const $t of x.layerUpdates){const Me=xt.data.subarray($t*Ut/xt.data.BYTES_PER_ELEMENT,($t+1)*Ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,$t,xt.width,xt.height,1,St,Me)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,ct.depth,St,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Ot,xt.width,xt.height,ct.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,ct.depth,St,Gt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Ot,xt.width,xt.height,ct.depth,0,St,Gt,xt.data)}else{D&&dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Ot,Kt[0].width,Kt[0].height);for(let ht=0,nt=Kt.length;ht<nt;ht++)xt=Kt[ht],x.format!==Rn?St!==null?D?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,St,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Ot,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?_t&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,St,Gt,xt.data):e.texImage2D(s.TEXTURE_2D,ht,Ot,xt.width,xt.height,0,St,Gt,xt.data)}else if(x.isDataArrayTexture)if(D){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Ot,ct.width,ct.height,ct.depth),_t)if(x.layerUpdates.size>0){const ht=Ch(ct.width,ct.height,x.format,x.type);for(const nt of x.layerUpdates){const Ut=ct.data.subarray(nt*ht/ct.data.BYTES_PER_ELEMENT,(nt+1)*ht/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,St,Gt,Ut)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,Gt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,ct.width,ct.height,ct.depth,0,St,Gt,ct.data);else if(x.isData3DTexture)D?(dt&&e.texStorage3D(s.TEXTURE_3D,Ct,Ot,ct.width,ct.height,ct.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,Gt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,ct.width,ct.height,ct.depth,0,St,Gt,ct.data);else if(x.isFramebufferTexture){if(dt)if(D)e.texStorage2D(s.TEXTURE_2D,Ct,Ot,ct.width,ct.height);else{let ht=ct.width,nt=ct.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,Ot,ht,nt,0,St,Gt,null),ht>>=1,nt>>=1}}else if(Kt.length>0){if(D&&dt){const ht=qt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Ot,ht.width,ht.height)}for(let ht=0,nt=Kt.length;ht<nt;ht++)xt=Kt[ht],D?_t&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,St,Gt,xt):e.texImage2D(s.TEXTURE_2D,ht,Ot,St,Gt,xt);x.generateMipmaps=!1}else if(D){if(dt){const ht=qt(ct);e.texStorage2D(s.TEXTURE_2D,Ct,Ot,ht.width,ht.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Gt,ct)}else e.texImage2D(s.TEXTURE_2D,0,Ot,St,Gt,ct);g(x)&&p(K),Nt.__version=J.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function it(A,x,k){if(x.image.length!==6)return;const K=ee(A,x),st=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const J=n.get(st);if(st.version!==J.__version||K===!0){e.activeTexture(s.TEXTURE0+k);const Nt=le.getPrimaries(le.workingColorSpace),mt=x.colorSpace===pi?null:le.getPrimaries(x.colorSpace),It=x.colorSpace===pi||Nt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=x.isCompressedTexture||x.image[0].isCompressedTexture,ct=x.image[0]&&x.image[0].isDataTexture,St=[];for(let nt=0;nt<6;nt++)!Dt&&!ct?St[nt]=_(x.image[nt],!0,i.maxCubemapSize):St[nt]=ct?x.image[nt].image:x.image[nt],St[nt]=Yt(x,St[nt]);const Gt=St[0],Ot=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),Kt=M(x.internalFormat,Ot,xt,x.colorSpace),D=x.isVideoTexture!==!0,dt=J.__version===void 0||K===!0,_t=st.dataReady;let Ct=R(x,Gt);Wt(s.TEXTURE_CUBE_MAP,x);let ht;if(Dt){D&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Kt,Gt.width,Gt.height);for(let nt=0;nt<6;nt++){ht=St[nt].mipmaps;for(let Ut=0;Ut<ht.length;Ut++){const $t=ht[Ut];x.format!==Rn?Ot!==null?D?_t&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,$t.width,$t.height,Ot,$t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,Kt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,$t.width,$t.height,Ot,xt,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,Kt,$t.width,$t.height,0,Ot,xt,$t.data)}}}else{if(ht=x.mipmaps,D&&dt){ht.length>0&&Ct++;const nt=qt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){D?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St[nt].width,St[nt].height,Ot,xt,St[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,St[nt].width,St[nt].height,0,Ot,xt,St[nt].data);for(let Ut=0;Ut<ht.length;Ut++){const Me=ht[Ut].image[nt].image;D?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,Me.width,Me.height,Ot,xt,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,Kt,Me.width,Me.height,0,Ot,xt,Me.data)}}else{D?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,xt,St[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Ot,xt,St[nt]);for(let Ut=0;Ut<ht.length;Ut++){const $t=ht[Ut];D?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,Ot,xt,$t.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,Kt,Ot,xt,$t.image[nt])}}}g(x)&&p(s.TEXTURE_CUBE_MAP),J.__version=st.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Et(A,x,k,K,st,J){const Nt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),It=M(k.internalFormat,Nt,mt,k.colorSpace),Dt=n.get(x),ct=n.get(k);if(ct.__renderTarget=x,!Dt.__hasExternalTextures){const St=Math.max(1,x.width>>J),Gt=Math.max(1,x.height>>J);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,J,It,St,Gt,x.depth,0,Nt,mt,null):e.texImage2D(st,J,It,St,Gt,0,Nt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ot(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,st,ct.__webglTexture,0,et(x)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,st,ct.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(A,x,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),x.depthBuffer){const K=x.depthTexture,st=K&&K.isDepthTexture?K.type:null,J=v(x.stencilBuffer,st),Nt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=et(x);ot(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,J,x.width,x.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,J,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,J,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,A)}else{const K=x.textures;for(let st=0;st<K.length;st++){const J=K[st],Nt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),It=M(J.internalFormat,Nt,mt,J.colorSpace),Dt=et(x);k&&ot(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,It,x.width,x.height):ot(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt,It,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,It,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);const st=K.__webglTexture,J=et(x);if(x.depthTexture.format===gr)ot(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(x.depthTexture.format===_r)ot(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function te(A){const x=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const st=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",st)};K.addEventListener("dispose",st),x.__depthDisposeCallback=st}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?Rt(x.__webglFramebuffer[0],A):Rt(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=s.createRenderbuffer(),Lt(x.__webglDepthbuffer[K],A,!1);else{const st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,J)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),Lt(x.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,J)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(A,x,k){const K=n.get(A);x!==void 0&&Et(K.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&te(A)}function T(A){const x=A.texture,k=n.get(A),K=n.get(x);A.addEventListener("dispose",L);const st=A.textures,J=A.isWebGLCubeRenderTarget===!0,Nt=st.length>1;if(Nt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=x.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let It=0;It<x.mipmaps.length;It++)k.__webglFramebuffer[mt][It]=s.createFramebuffer()}else k.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<x.mipmaps.length;mt++)k.__webglFramebuffer[mt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let mt=0,It=st.length;mt<It;mt++){const Dt=n.get(st[mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){const It=st[mt];k.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);const Dt=r.convert(It.format,It.colorSpace),ct=r.convert(It.type),St=M(It.internalFormat,Dt,ct,It.colorSpace,A.isXRRenderTarget===!0),Gt=et(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,St,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,x);for(let mt=0;mt<6;mt++)if(x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)Et(k.__webglFramebuffer[mt][It],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,It);else Et(k.__webglFramebuffer[mt],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let mt=0,It=st.length;mt<It;mt++){const Dt=st[mt],ct=n.get(Dt);let St=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(St=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),Wt(St,Dt),Et(k.__webglFramebuffer,A,Dt,s.COLOR_ATTACHMENT0+mt,St,0),g(Dt)&&p(St)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(mt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),Wt(mt,x),x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)Et(k.__webglFramebuffer[It],A,x,s.COLOR_ATTACHMENT0,mt,It);else Et(k.__webglFramebuffer,A,x,s.COLOR_ATTACHMENT0,mt,0);g(x)&&p(mt),e.unbindTexture()}A.depthBuffer&&te(A)}function W(A){const x=A.textures;for(let k=0,K=x.length;k<K;k++){const st=x[k];if(g(st)){const J=b(A),Nt=n.get(st).__webglTexture;e.bindTexture(J,Nt),p(J),e.unbindTexture()}}}const N=[],V=[];function X(A){if(A.samples>0){if(ot(A)===!1){const x=A.textures,k=A.width,K=A.height;let st=s.COLOR_BUFFER_BIT;const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=n.get(A),mt=x.length>1;if(mt)for(let Dt=0;Dt<x.length;Dt++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const It=A.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<x.length;Dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);const ct=n.get(x[Dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,k,K,0,0,k,K,st,s.NEAREST),l===!0&&(N.length=0,V.length=0,N.push(s.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(N.push(J),V.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,N))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Dt=0;Dt<x.length;Dt++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);const ct=n.get(x[Dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function et(A){return Math.min(i.maxSamples,A.samples)}function ot(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pt(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Yt(A,x){const k=A.colorSpace,K=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ps&&k!==pi&&(le.getTransfer(k)===ge?(K!==Rn||st!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function qt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=at,this.setupRenderTarget=T,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ot}function Ax(s,t){function e(n,i=pi){let r;const a=le.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===lc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===sd)return s.BYTE;if(n===rd)return s.SHORT;if(n===pr)return s.UNSIGNED_SHORT;if(n===oc)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===Sr)return s.HALF_FLOAT;if(n===ld)return s.ALPHA;if(n===cd)return s.RGB;if(n===Rn)return s.RGBA;if(n===gr)return s.DEPTH_COMPONENT;if(n===_r)return s.DEPTH_STENCIL;if(n===hc)return s.RED;if(n===uc)return s.RED_INTEGER;if(n===hd)return s.RG;if(n===dc)return s.RG_INTEGER;if(n===fc)return s.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Ml||n===wl||n===bl||n===Sl||n===El||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Il||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`;class Px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new bd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lx extends Wi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new Px,p={},b=e.getContextAttributes();let M=null,v=null;const R=[],P=[],L=new rt;let I=null;const w=new un;w.viewport=new ue;const y=new un;y.viewport=new ue;const C=[w,y],U=new jm;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=R[tt];return it===void 0&&(it=new Mo,R[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=R[tt];return it===void 0&&(it=new Mo,R[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=R[tt];return it===void 0&&(it=new Mo,R[tt]=it),it.getHandSpace()};function z(tt){const it=P.indexOf(tt.inputSource);if(it===-1)return;const Et=R[it];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,c||a),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Q);for(let tt=0;tt<R.length;tt++){const it=P[tt];it!==null&&(P[tt]=null,R[tt].disconnect(it))}B=null,G=null,g.reset();for(const tt in p)delete p[tt];t.setRenderTarget(M),d=null,f=null,u=null,i=null,v=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,Rt=null;b.depth&&(Rt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?_r:gr,Lt=b.stencil?mr:Bi);const te={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new zi(f.textureWidth,f.textureHeight,{format:Rn,type:zn,depthTexture:new wd(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new zi(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(tt){for(let it=0;it<tt.removed.length;it++){const Et=tt.removed[it],Lt=P.indexOf(Et);Lt>=0&&(P[Lt]=null,R[Lt].disconnect(Et))}for(let it=0;it<tt.added.length;it++){const Et=tt.added[it];let Lt=P.indexOf(Et);if(Lt===-1){for(let te=0;te<R.length;te++)if(te>=P.length){P.push(Et),Lt=te;break}else if(P[te]===null){P[te]=Et,Lt=te;break}if(Lt===-1)break}const Rt=R[Lt];Rt&&Rt.connect(Et)}}const H=new E,lt=new E;function gt(tt,it,Et){H.setFromMatrixPosition(it.matrixWorld),lt.setFromMatrixPosition(Et.matrixWorld);const Lt=H.distanceTo(lt),Rt=it.projectionMatrix.elements,te=Et.projectionMatrix.elements,at=Rt[14]/(Rt[10]-1),T=Rt[14]/(Rt[10]+1),W=(Rt[9]+1)/Rt[5],N=(Rt[9]-1)/Rt[5],V=(Rt[8]-1)/Rt[0],X=(te[8]+1)/te[0],et=at*V,ot=at*X,pt=Lt/(-V+X),Yt=pt*-V;if(it.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Yt),tt.translateZ(pt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Rt[10]===-1)tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const qt=at+pt,A=T+pt,x=et-Yt,k=ot+(Lt-Yt),K=W*T/A*qt,st=N*T/A*qt;tt.projectionMatrix.makePerspective(x,k,K,st,qt,A),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function bt(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let it=tt.near,Et=tt.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),U.near=y.near=w.near=it,U.far=y.far=w.far=Et,(B!==U.near||G!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,G=U.far),U.layers.mask=tt.layers.mask|6,w.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const Lt=tt.parent,Rt=U.cameras;bt(U,Lt);for(let te=0;te<Rt.length;te++)bt(Rt[te],Lt);Rt.length===2?gt(U,w,y):U.projectionMatrix.copy(w.projectionMatrix),Wt(tt,U,Lt)};function Wt(tt,it,Et){Et===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=vr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(tt){return p[tt]};let ee=null;function re(tt,it){if(h=it.getViewerPose(c||a),m=it,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;Et.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let T=0;T<Et.length;T++){const W=Et[T];let N=null;if(d!==null)N=d.getViewport(W);else{const X=u.getViewSubImage(f,W);N=X.viewport,T===0&&(t.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(v))}let V=C[T];V===void 0&&(V=new un,V.layers.enable(T),V.viewport=new ue,C[T]=V),V.matrix.fromArray(W.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(W.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(N.x,N.y,N.width,N.height),T===0&&(U.matrix.copy(V.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(V)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const T=u.getDepthInformation(Et[0]);T&&T.isValid&&T.texture&&g.init(T,i.renderState)}if(Rt&&Rt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let T=0;T<Et.length;T++){const W=Et[T].camera;if(W){let N=p[W];N||(N=new bd,p[W]=N);const V=u.getCameraImage(W);N.sourceTexture=V}}}}for(let Et=0;Et<R.length;Et++){const Lt=P[Et],Rt=R[Et];Lt!==null&&Rt!==void 0&&Rt.update(Lt,it,c||a)}ee&&ee(tt,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}const ne=new Ud;ne.setAnimationLoop(re),this.setAnimationLoop=function(tt){ee=tt},this.dispose=function(){}}}const Ri=new Hn,Ix=new pe;function Dx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,vd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,v=b.envMapRotation;M&&(g.envMap.value=M,Ri.copy(v),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),g.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Ri)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ux(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=i[b.id];v===void 0&&(m(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",g));const R=M.program;n.updateUBOMapping(b,R);const P=t.render.frame;r[b.id]!==P&&(f(b),r[b.id]=P)}function h(b){const M=u();b.__bindingPointIndex=M;const v=s.createBuffer(),R=b.__size,P=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=i[b.id],v=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let P=0,L=v.length;P<L;P++){const I=Array.isArray(v[P])?v[P]:[v[P]];for(let w=0,y=I.length;w<y;w++){const C=I[w];if(d(C,P,w,R)===!0){const U=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let z=0;z<B.length;z++){const Y=B[z],Q=_(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,U+G,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,M,v,R){const P=b.value,L=M+"_"+v;if(R[L]===void 0)return typeof P=="number"||typeof P=="boolean"?R[L]=P:R[L]=P.clone(),!0;{const I=R[L];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return R[L]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function m(b){const M=b.uniforms;let v=0;const R=16;for(let L=0,I=M.length;L<I;L++){const w=Array.isArray(M[L])?M[L]:[M[L]];for(let y=0,C=w.length;y<C;y++){const U=w[y],B=Array.isArray(U.value)?U.value:[U.value];for(let G=0,z=B.length;G<z;G++){const Y=B[G],Q=_(Y),H=v%R,lt=H%Q.boundary,gt=H+lt;v+=lt,gt!==0&&R-gt<Q.storage&&(v+=R-gt),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Q.storage}}}const P=v%R;return P>0&&(v+=R-P),b.__size=v,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){const M=b.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Nx{constructor(t={}){const{canvas:e=Lp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Ae;let P=0,L=0,I=null,w=-1,y=null;const C=new ue,U=new ue;let B=null;const G=new Ht(0);let z=0,Y=e.width,Q=e.height,H=1,lt=null,gt=null;const bt=new ue(0,0,Y,Q),Wt=new ue(0,0,Y,Q);let ee=!1;const re=new _c;let ne=!1,tt=!1;const it=new pe,Et=new E,Lt=new ue,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function at(){return I===null?H:1}let T=n;function W(S,O){return e.getContext(S,O)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ht,!1),T===null){const O="webgl2";if(T=W(O,S),T===null)throw W(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let N,V,X,et,ot,pt,Yt,qt,A,x,k,K,st,J,Nt,mt,It,Dt,ct,St,Gt,Ot,xt,Kt;function D(){N=new X_(T),N.init(),Ot=new Ax(T,N),V=new k_(T,N,t,Ot),X=new Ex(T,N),V.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),et=new $_(T),ot=new dx,pt=new Tx(T,N,X,ot,V,Ot,et),Yt=new z_(v),qt=new W_(v),A=new t0(T),xt=new O_(T,A),x=new q_(T,A,et,xt),k=new K_(T,x,A,et),ct=new j_(T,V,pt),mt=new B_(ot),K=new ux(v,Yt,qt,N,V,xt,mt),st=new Dx(v,ot),J=new px,Nt=new yx(N),Dt=new N_(v,Yt,qt,X,k,d,l),It=new bx(v,k,V),Kt=new Ux(T,et,V,X),St=new F_(T,N,et),Gt=new Y_(T,N,et),et.programs=K.programs,v.capabilities=V,v.extensions=N,v.properties=ot,v.renderLists=J,v.shadowMap=It,v.state=X,v.info=et}D();const dt=new Lx(v,T);this.xr=dt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const S=N.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=N.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(Y,Q,!1))},this.getSize=function(S){return S.set(Y,Q)},this.setSize=function(S,O,q=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=S,Q=O,e.width=Math.floor(S*H),e.height=Math.floor(O*H),q===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Y*H,Q*H).floor()},this.setDrawingBufferSize=function(S,O,q){Y=S,Q=O,H=q,e.width=Math.floor(S*q),e.height=Math.floor(O*q),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(bt)},this.setViewport=function(S,O,q,$){S.isVector4?bt.set(S.x,S.y,S.z,S.w):bt.set(S,O,q,$),X.viewport(C.copy(bt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,O,q,$){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,O,q,$),X.scissor(U.copy(Wt).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){X.setScissorTest(ee=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,q=!0){let $=0;if(S){let F=!1;if(I!==null){const ut=I.texture.format;F=ut===fc||ut===dc||ut===uc}if(F){const ut=I.texture.type,yt=ut===zn||ut===Bi||ut===pr||ut===mr||ut===lc||ut===cc,Pt=Dt.getClearColor(),At=Dt.getClearAlpha(),Vt=Pt.r,Xt=Pt.g,Ft=Pt.b;yt?(m[0]=Vt,m[1]=Xt,m[2]=Ft,m[3]=At,T.clearBufferuiv(T.COLOR,0,m)):(_[0]=Vt,_[1]=Xt,_[2]=Ft,_[3]=At,T.clearBufferiv(T.COLOR,0,_))}else $|=T.COLOR_BUFFER_BIT}O&&($|=T.DEPTH_BUFFER_BIT),q&&($|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Dt.dispose(),J.dispose(),Nt.dispose(),ot.dispose(),Yt.dispose(),qt.dispose(),k.dispose(),xt.dispose(),Kt.dispose(),K.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Pn),dt.removeEventListener("sessionend",Oc),Mi.stop()};function _t(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=et.autoReset,O=It.enabled,q=It.autoUpdate,$=It.needsUpdate,F=It.type;D(),et.autoReset=S,It.enabled=O,It.autoUpdate=q,It.needsUpdate=$,It.type=F}function ht(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){const O=S.target;O.removeEventListener("dispose",nt),Ut(O)}function Ut(S){$t(S),ot.remove(S)}function $t(S){const O=ot.get(S).programs;O!==void 0&&(O.forEach(function(q){K.releaseProgram(q)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,q,$,F,ut){O===null&&(O=Rt);const yt=F.isMesh&&F.matrixWorld.determinant()<0,Pt=Sf(S,O,q,$,F);X.setMaterial($,yt);let At=q.index,Vt=1;if($.wireframe===!0){if(At=x.getWireframeAttribute(q),At===void 0)return;Vt=2}const Xt=q.drawRange,Ft=q.attributes.position;let ie=Xt.start*Vt,me=(Xt.start+Xt.count)*Vt;ut!==null&&(ie=Math.max(ie,ut.start*Vt),me=Math.min(me,(ut.start+ut.count)*Vt)),At!==null?(ie=Math.max(ie,0),me=Math.min(me,At.count)):Ft!=null&&(ie=Math.max(ie,0),me=Math.min(me,Ft.count));const Pe=me-ie;if(Pe<0||Pe===1/0)return;xt.setup(F,$,Pt,q,At);let Se,ye=St;if(At!==null&&(Se=A.get(At),ye=Gt,ye.setIndex(Se)),F.isMesh)$.wireframe===!0?(X.setLineWidth($.wireframeLinewidth*at()),ye.setMode(T.LINES)):ye.setMode(T.TRIANGLES);else if(F.isLine){let Bt=$.linewidth;Bt===void 0&&(Bt=1),X.setLineWidth(Bt*at()),F.isLineSegments?ye.setMode(T.LINES):F.isLineLoop?ye.setMode(T.LINE_LOOP):ye.setMode(T.LINE_STRIP)}else F.isPoints?ye.setMode(T.POINTS):F.isSprite&&ye.setMode(T.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))ye.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Bt=F._multiDrawStarts,Ee=F._multiDrawCounts,oe=F._multiDrawCount,an=At?A.get(At).bytesPerElement:1,Yi=ot.get($).currentProgram.getUniforms();for(let on=0;on<oe;on++)Yi.setValue(T,"_gl_DrawID",on),ye.render(Bt[on]/an,Ee[on])}else if(F.isInstancedMesh)ye.renderInstances(ie,Pe,F.count);else if(q.isInstancedBufferGeometry){const Bt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Bt);ye.renderInstances(ie,Pe,Ee)}else ye.render(ie,Pe)};function Me(S,O,q){S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,Rr(S,O,q),S.side=xi,S.needsUpdate=!0,Rr(S,O,q),S.side=Nn):Rr(S,O,q)}this.compile=function(S,O,q=null){q===null&&(q=S),p=Nt.get(q),p.init(O),M.push(p),q.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==q&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const $=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ut=F.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){const Pt=ut[yt];Me(Pt,q,F),$.add(Pt)}else Me(ut,q,F),$.add(ut)}),p=M.pop(),$},this.compileAsync=function(S,O,q=null){const $=this.compile(S,O,q);return new Promise(F=>{function ut(){if($.forEach(function(yt){ot.get(yt).currentProgram.isReady()&&$.delete(yt)}),$.size===0){F(S);return}setTimeout(ut,10)}N.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ce=null;function Gn(S){ce&&ce(S)}function Pn(){Mi.stop()}function Oc(){Mi.start()}const Mi=new Ud;Mi.setAnimationLoop(Gn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(S){ce=S,dt.setAnimationLoop(S),S===null?Mi.stop():Mi.start()},dt.addEventListener("sessionstart",Pn),dt.addEventListener("sessionend",Oc),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,I),p=Nt.get(S,M.length),p.init(O),M.push(p),it.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),re.setFromProjectionMatrix(it,kn,O.reversedDepth),tt=this.localClippingEnabled,ne=mt.init(this.clippingPlanes,tt),g=J.get(S,b.length),g.init(),b.push(g),dt.enabled===!0&&dt.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&Za(ut,O,-1/0,v.sortObjects)}Za(S,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(lt,gt),te=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,te&&Dt.addToRenderList(g,S),this.info.render.frame++,ne===!0&&mt.beginShadows();const q=p.state.shadowsArray;It.render(q,S,O),ne===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){const ut=O.cameras;if(F.length>0)for(let yt=0,Pt=ut.length;yt<Pt;yt++){const At=ut[yt];kc($,F,S,At)}te&&Dt.render(S);for(let yt=0,Pt=ut.length;yt<Pt;yt++){const At=ut[yt];Fc(g,S,At,At.viewport)}}else F.length>0&&kc($,F,S,O),te&&Dt.render(S),Fc(g,S,O);I!==null&&L===0&&(pt.updateMultisampleRenderTarget(I),pt.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,O),xt.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ne===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Za(S,O,q,$){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||re.intersectsSprite(S)){$&&Lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(it);const yt=k.update(S),Pt=S.material;Pt.visible&&g.push(S,yt,Pt,q,Lt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||re.intersectsObject(S))){const yt=k.update(S),Pt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Lt.copy(S.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(S.matrixWorld).applyMatrix4(it)),Array.isArray(Pt)){const At=yt.groups;for(let Vt=0,Xt=At.length;Vt<Xt;Vt++){const Ft=At[Vt],ie=Pt[Ft.materialIndex];ie&&ie.visible&&g.push(S,yt,ie,q,Lt.z,Ft)}}else Pt.visible&&g.push(S,yt,Pt,q,Lt.z,null)}}const ut=S.children;for(let yt=0,Pt=ut.length;yt<Pt;yt++)Za(ut[yt],O,q,$)}function Fc(S,O,q,$){const F=S.opaque,ut=S.transmissive,yt=S.transparent;p.setupLightsView(q),ne===!0&&mt.setGlobalState(v.clippingPlanes,q),$&&X.viewport(C.copy($)),F.length>0&&Ar(F,O,q),ut.length>0&&Ar(ut,O,q),yt.length>0&&Ar(yt,O,q),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function kc(S,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new zi(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?Sr:zn,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ut=p.state.transmissionRenderTarget[$.id],yt=$.viewport||C;ut.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget(),At=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(ut),v.getClearColor(G),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),te&&Dt.render(q);const Xt=v.toneMapping;v.toneMapping=_i;const Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ne===!0&&mt.setGlobalState(v.clippingPlanes,$),Ar(S,q,$),pt.updateMultisampleRenderTarget(ut),pt.updateRenderTargetMipmap(ut),N.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let me=0,Pe=O.length;me<Pe;me++){const Se=O[me],ye=Se.object,Bt=Se.geometry,Ee=Se.material,oe=Se.group;if(Ee.side===Nn&&ye.layers.test($.layers)){const an=Ee.side;Ee.side=tn,Ee.needsUpdate=!0,Bc(ye,q,$,Bt,Ee,oe),Ee.side=an,Ee.needsUpdate=!0,ie=!0}}ie===!0&&(pt.updateMultisampleRenderTarget(ut),pt.updateRenderTargetMipmap(ut))}v.setRenderTarget(Pt,At,Vt),v.setClearColor(G,z),Ft!==void 0&&($.viewport=Ft),v.toneMapping=Xt}function Ar(S,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ut=S.length;F<ut;F++){const yt=S[F],Pt=yt.object,At=yt.geometry,Vt=yt.group;let Xt=yt.material;Xt.allowOverride===!0&&$!==null&&(Xt=$),Pt.layers.test(q.layers)&&Bc(Pt,O,q,At,Xt,Vt)}}function Bc(S,O,q,$,F,ut){S.onBeforeRender(v,O,q,$,F,ut),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,O,q,$,S,ut),F.transparent===!0&&F.side===Nn&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,v.renderBufferDirect(q,O,$,F,S,ut),F.side=xi,F.needsUpdate=!0,v.renderBufferDirect(q,O,$,F,S,ut),F.side=Nn):v.renderBufferDirect(q,O,$,F,S,ut),S.onAfterRender(v,O,q,$,F,ut)}function Rr(S,O,q){O.isScene!==!0&&(O=Rt);const $=ot.get(S),F=p.state.lights,ut=p.state.shadowsArray,yt=F.state.version,Pt=K.getParameters(S,F.state,ut,O,q),At=K.getProgramCacheKey(Pt);let Vt=$.programs;$.environment=S.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(S.isMeshStandardMaterial?qt:Yt).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Vt===void 0&&(S.addEventListener("dispose",nt),Vt=new Map,$.programs=Vt);let Xt=Vt.get(At);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===yt)return Hc(S,Pt),Xt}else Pt.uniforms=K.getUniforms(S),S.onBeforeCompile(Pt,v),Xt=K.acquireProgram(Pt,At),Vt.set(At,Xt),$.uniforms=Pt.uniforms;const Ft=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=mt.uniform),Hc(S,Pt),$.needsLights=Tf(S),$.lightsStateVersion=yt,$.needsLights&&(Ft.ambientLightColor.value=F.state.ambient,Ft.lightProbe.value=F.state.probe,Ft.directionalLights.value=F.state.directional,Ft.directionalLightShadows.value=F.state.directionalShadow,Ft.spotLights.value=F.state.spot,Ft.spotLightShadows.value=F.state.spotShadow,Ft.rectAreaLights.value=F.state.rectArea,Ft.ltc_1.value=F.state.rectAreaLTC1,Ft.ltc_2.value=F.state.rectAreaLTC2,Ft.pointLights.value=F.state.point,Ft.pointLightShadows.value=F.state.pointShadow,Ft.hemisphereLights.value=F.state.hemi,Ft.directionalShadowMap.value=F.state.directionalShadowMap,Ft.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ft.spotShadowMap.value=F.state.spotShadowMap,Ft.spotLightMatrix.value=F.state.spotLightMatrix,Ft.spotLightMap.value=F.state.spotLightMap,Ft.pointShadowMap.value=F.state.pointShadowMap,Ft.pointShadowMatrix.value=F.state.pointShadowMatrix),$.currentProgram=Xt,$.uniformsList=null,Xt}function zc(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=xa.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Hc(S,O){const q=ot.get(S);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Sf(S,O,q,$,F){O.isScene!==!0&&(O=Rt),pt.resetTextureUnits();const ut=O.fog,yt=$.isMeshStandardMaterial?O.environment:null,Pt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ps,At=($.isMeshStandardMaterial?qt:Yt).get($.envMap||yt),Vt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,me=!!q.morphAttributes.color;let Pe=_i;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pe=v.toneMapping);const Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=Se!==void 0?Se.length:0,Bt=ot.get($),Ee=p.state.lights;if(ne===!0&&(tt===!0||S!==y)){const Ze=S===y&&$.id===w;mt.setState($,S,Ze)}let oe=!1;$.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ee.state.version||Bt.outputColorSpace!==Pt||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==At||$.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==mt.numPlanes||Bt.numIntersection!==mt.numIntersection)||Bt.vertexAlphas!==Vt||Bt.vertexTangents!==Xt||Bt.morphTargets!==Ft||Bt.morphNormals!==ie||Bt.morphColors!==me||Bt.toneMapping!==Pe||Bt.morphTargetsCount!==ye)&&(oe=!0):(oe=!0,Bt.__version=$.version);let an=Bt.currentProgram;oe===!0&&(an=Rr($,O,F));let Yi=!1,on=!1,ks=!1;const Te=an.getUniforms(),mn=Bt.uniforms;if(X.useProgram(an.program)&&(Yi=!0,on=!0,ks=!0),$.id!==w&&(w=$.id,on=!0),Yi||y!==S){X.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Te.setValue(T,"projectionMatrix",S.projectionMatrix),Te.setValue(T,"viewMatrix",S.matrixWorldInverse);const en=Te.map.cameraPosition;en!==void 0&&en.setValue(T,Et.setFromMatrixPosition(S.matrixWorld)),V.logarithmicDepthBuffer&&Te.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Te.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,on=!0,ks=!0)}if(F.isSkinnedMesh){Te.setOptional(T,F,"bindMatrix"),Te.setOptional(T,F,"bindMatrixInverse");const Ze=F.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Te.setValue(T,"boneTexture",Ze.boneTexture,pt))}F.isBatchedMesh&&(Te.setOptional(T,F,"batchingTexture"),Te.setValue(T,"batchingTexture",F._matricesTexture,pt),Te.setOptional(T,F,"batchingIdTexture"),Te.setValue(T,"batchingIdTexture",F._indirectTexture,pt),Te.setOptional(T,F,"batchingColorTexture"),F._colorsTexture!==null&&Te.setValue(T,"batchingColorTexture",F._colorsTexture,pt));const gn=q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ct.update(F,q,an),(on||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,Te.setValue(T,"receiveShadow",F.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(mn.envMap.value=At,mn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),on&&(Te.setValue(T,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Ef(mn,ks),ut&&$.fog===!0&&st.refreshFogUniforms(mn,ut),st.refreshMaterialUniforms(mn,$,H,Q,p.state.transmissionRenderTarget[S.id]),xa.upload(T,zc(Bt),mn,pt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(xa.upload(T,zc(Bt),mn,pt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Te.setValue(T,"center",F.center),Te.setValue(T,"modelViewMatrix",F.modelViewMatrix),Te.setValue(T,"normalMatrix",F.normalMatrix),Te.setValue(T,"modelMatrix",F.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ze=$.uniformsGroups;for(let en=0,Ja=Ze.length;en<Ja;en++){const wi=Ze[en];Kt.update(wi,an),Kt.bind(wi,an)}}return an}function Ef(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Tf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,q){const $=ot.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ot.get(S.texture).__webglTexture=O,ot.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){const q=ot.get(S);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const Af=T.createFramebuffer();this.setRenderTarget=function(S,O=0,q=0){I=S,P=O,L=q;let $=!0,F=null,ut=!1,yt=!1;if(S){const At=ot.get(S);if(At.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(T.FRAMEBUFFER,null),$=!1;else if(At.__webglFramebuffer===void 0)pt.setupRenderTarget(S);else if(At.__hasExternalTextures)pt.rebindTextures(S,ot.get(S.texture).__webglTexture,ot.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ft=S.depthTexture;if(At.__boundDepthTexture!==Ft){if(Ft!==null&&ot.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(S)}}const Vt=S.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(yt=!0);const Xt=ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?F=Xt[O][q]:F=Xt[O],ut=!0):S.samples>0&&pt.useMultisampledRTT(S)===!1?F=ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?F=Xt[q]:F=Xt,C.copy(S.viewport),U.copy(S.scissor),B=S.scissorTest}else C.copy(bt).multiplyScalar(H).floor(),U.copy(Wt).multiplyScalar(H).floor(),B=ee;if(q!==0&&(F=Af),X.bindFramebuffer(T.FRAMEBUFFER,F)&&$&&X.drawBuffers(S,F),X.viewport(C),X.scissor(U),X.setScissorTest(B),ut){const At=ot.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,q)}else if(yt){const At=O;for(let Vt=0;Vt<S.textures.length;Vt++){const Xt=ot.get(S.textures[Vt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Vt,Xt.__webglTexture,q,At)}}else if(S!==null&&q!==0){const At=ot.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,At.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(S,O,q,$,F,ut,yt,Pt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){X.bindFramebuffer(T.FRAMEBUFFER,At);try{const Vt=S.textures[Pt],Xt=Vt.format,Ft=Vt.type;if(!V.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-$&&q>=0&&q<=S.height-F&&(S.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(O,q,$,F,Ot.convert(Xt),Ot.convert(Ft),ut))}finally{const Vt=I!==null?ot.get(I).__webglFramebuffer:null;X.bindFramebuffer(T.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(S,O,q,$,F,ut,yt,Pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At)if(O>=0&&O<=S.width-$&&q>=0&&q<=S.height-F){X.bindFramebuffer(T.FRAMEBUFFER,At);const Vt=S.textures[Pt],Xt=Vt.format,Ft=Vt.type;if(!V.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ie),T.bufferData(T.PIXEL_PACK_BUFFER,ut.byteLength,T.STREAM_READ),S.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(O,q,$,F,Ot.convert(Xt),Ot.convert(Ft),0);const me=I!==null?ot.get(I).__webglFramebuffer:null;X.bindFramebuffer(T.FRAMEBUFFER,me);const Pe=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Ip(T,Pe,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ie),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ut),T.deleteBuffer(ie),T.deleteSync(Pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,q=0){const $=Math.pow(2,-q),F=Math.floor(S.image.width*$),ut=Math.floor(S.image.height*$),yt=O!==null?O.x:0,Pt=O!==null?O.y:0;pt.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,q,0,0,yt,Pt,F,ut),X.unbindTexture()};const Rf=T.createFramebuffer(),Cf=T.createFramebuffer();this.copyTextureToTexture=function(S,O,q=null,$=null,F=0,ut=null){ut===null&&(F!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=F,F=0):ut=0);let yt,Pt,At,Vt,Xt,Ft,ie,me,Pe;const Se=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(q!==null)yt=q.max.x-q.min.x,Pt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,Xt=q.min.y,Ft=q.isBox3?q.min.z:0;else{const gn=Math.pow(2,-F);yt=Math.floor(Se.width*gn),Pt=Math.floor(Se.height*gn),S.isDataArrayTexture?At=Se.depth:S.isData3DTexture?At=Math.floor(Se.depth*gn):At=1,Vt=0,Xt=0,Ft=0}$!==null?(ie=$.x,me=$.y,Pe=$.z):(ie=0,me=0,Pe=0);const ye=Ot.convert(O.format),Bt=Ot.convert(O.type);let Ee;O.isData3DTexture?(pt.setTexture3D(O,0),Ee=T.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(pt.setTexture2DArray(O,0),Ee=T.TEXTURE_2D_ARRAY):(pt.setTexture2D(O,0),Ee=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,O.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,O.unpackAlignment);const oe=T.getParameter(T.UNPACK_ROW_LENGTH),an=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Yi=T.getParameter(T.UNPACK_SKIP_PIXELS),on=T.getParameter(T.UNPACK_SKIP_ROWS),ks=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Se.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Se.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Vt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Xt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ft);const Te=S.isDataArrayTexture||S.isData3DTexture,mn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const gn=ot.get(S),Ze=ot.get(O),en=ot.get(gn.__renderTarget),Ja=ot.get(Ze.__renderTarget);X.bindFramebuffer(T.READ_FRAMEBUFFER,en.__webglFramebuffer),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let wi=0;wi<At;wi++)Te&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.get(S).__webglTexture,F,Ft+wi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.get(O).__webglTexture,ut,Pe+wi)),T.blitFramebuffer(Vt,Xt,yt,Pt,ie,me,yt,Pt,T.DEPTH_BUFFER_BIT,T.NEAREST);X.bindFramebuffer(T.READ_FRAMEBUFFER,null),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||ot.has(S)){const gn=ot.get(S),Ze=ot.get(O);X.bindFramebuffer(T.READ_FRAMEBUFFER,Rf),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,Cf);for(let en=0;en<At;en++)Te?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,gn.__webglTexture,F,Ft+en):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,gn.__webglTexture,F),mn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ze.__webglTexture,ut,Pe+en):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ze.__webglTexture,ut),F!==0?T.blitFramebuffer(Vt,Xt,yt,Pt,ie,me,yt,Pt,T.COLOR_BUFFER_BIT,T.NEAREST):mn?T.copyTexSubImage3D(Ee,ut,ie,me,Pe+en,Vt,Xt,yt,Pt):T.copyTexSubImage2D(Ee,ut,ie,me,Vt,Xt,yt,Pt);X.bindFramebuffer(T.READ_FRAMEBUFFER,null),X.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else mn?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(Ee,ut,ie,me,Pe,yt,Pt,At,ye,Bt,Se.data):O.isCompressedArrayTexture?T.compressedTexSubImage3D(Ee,ut,ie,me,Pe,yt,Pt,At,ye,Se.data):T.texSubImage3D(Ee,ut,ie,me,Pe,yt,Pt,At,ye,Bt,Se):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ut,ie,me,yt,Pt,ye,Bt,Se.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ut,ie,me,Se.width,Se.height,ye,Se.data):T.texSubImage2D(T.TEXTURE_2D,ut,ie,me,yt,Pt,ye,Bt,Se);T.pixelStorei(T.UNPACK_ROW_LENGTH,oe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,an),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Yi),T.pixelStorei(T.UNPACK_SKIP_ROWS,on),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ks),ut===0&&O.generateMipmaps&&T.generateMipmap(Ee),X.unbindTexture()},this.initRenderTarget=function(S){ot.get(S).__webglFramebuffer===void 0&&pt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?pt.setTextureCube(S,0):S.isData3DTexture?pt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?pt.setTexture2DArray(S,0):pt.setTexture2D(S,0),X.unbindTexture()},this.resetState=function(){P=0,L=0,I=null,X.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const Bd={value:new ue(0,0,-1,0)},zd={value:new ue(0,0,-1,0)};function Vi(s){return s.onBeforeCompile=t=>{t.uniforms.uHole=Bd,t.uniforms.uHole2=zd,t.uniforms.uNearFade=Hd,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform vec4 uHole;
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
        }`)},s}const Hd={value:0};function Ox(s){Hd.value=s}const js=new E;function tu(s,t,e,n=1.2,i=1.2,r=!1){const a=r?zd:Bd;if(!e){a.value.w=0;return}const o=s.getDrawingBufferSize(new rt);js.copy(e).applyMatrix4(t.matrixWorldInverse);const l=-js.z;if(l<=n){a.value.w=0;return}js.copy(e).project(t);const c=o.y/2/(l*Math.tan(De.degToRad(t.fov/2)));a.value.set((js.x*.5+.5)*o.x,(js.y*.5+.5)*o.y,l-n,i*c)}const eu={type:"change"},Sc={type:"start"},Vd={type:"end"},ra=new Va,nu=new fi,Fx=Math.cos(70*De.DEG2RAD),Fe=new E,nn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},No=1e-6;class kx extends Jm{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new dn,this._lastTargetPosition=new E,this._quat=new dn().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hl,this._sphericalDelta=new Hl,this._scale=1,this._panOffset=new E,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new E,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zx.bind(this),this._onPointerDown=Bx.bind(this),this._onPointerUp=Hx.bind(this),this._onContextMenu=$x.bind(this),this._onMouseWheel=Wx.bind(this),this._onKeyDown=Xx.bind(this),this._onTouchStart=qx.bind(this),this._onTouchMove=Yx.bind(this),this._onMouseDown=Vx.bind(this),this._onMouseMove=Gx.bind(this),this._interceptControlDown=jx.bind(this),this._interceptControlUp=Kx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eu),this.update(),this.state=ve.NONE}update(t=null){const e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),i<-Math.PI?i+=nn:i>Math.PI&&(i-=nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Fe.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new E(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ra.origin.copy(this.object.position),ra.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ra.direction))<Fx?this.object.lookAt(this.target):(nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ra.intersectPlane(nu,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>No||8*(1-this._lastQuaternion.dot(this.object.quaternion))>No||this._lastTargetPosition.distanceToSquared(this.target)>No?(this.dispatchEvent(eu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Fe.copy(i).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Bx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function zx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Hx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vd),this.state=ve.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Vx(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ve.DOLLY;break;case xs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}break;case xs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Sc)}function Gx(s){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Wx(s){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(s.preventDefault(),this.dispatchEvent(Sc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Vd))}function Xx(s){this.enabled!==!1&&this._handleKeyDown(s)}function qx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ve.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ve.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Sc)}function Yx(s){switch(this._trackPointer(s),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ve.NONE}}function $x(s){this.enabled!==!1&&s.preventDefault()}function jx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Gd=["walk","rolling","helping","decorating"];function Zx(s){const t=s.ball;return[s.id,s.x,s.z,s.yaw,Gd.indexOf(s.mode),s.help??0,t?[t.id,+t.r.toFixed(3),+t.x.toFixed(2),+t.z.toFixed(2),+t.q[0].toFixed(3),+t.q[1].toFixed(3),+t.q[2].toFixed(3),+t.q[3].toFixed(3)]:0]}function Jx(s,t){t.x=s[1],t.z=s[2],t.yaw=s[3],t.mode=Gd[s[4]]??"walk",t.help=s[5]||null;const e=s[6];t.ball=e?{id:e[0],r:e[1],x:e[2],z:e[3],q:[e[4],e[5],e[6],e[7]]}:null}const Pa=["안녕하세요","같이 굴려요","멋져요","고마워요","여기 보세요","춥네요"],Qx=10,ty=40,Ci=s=>440*Math.pow(2,(s-69)/12),iu=[[53,57,60,64,67],[52,55,59,62,66],[50,53,57,60,64],[48,52,55,59,62]],su=[41,40,38,36],aa=[72,74,76,79,81,84];class ey{ctx=null;master;bgm;sfx;amb;noise;rollGain;rollFilter;farGain;farFilter;farPan;sizzleGain;sizzlePan;nextBeat=0;beat=0;timer=0;bgmOn=!0;sfxOn=!0;start(){if(this.ctx){this.ctx.resume();return}const t=new AudioContext;this.ctx=t;const e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=3,e.connect(t.destination),this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(e),this.bgm=t.createGain(),this.bgm.gain.value=0,this.bgm.gain.linearRampToValueAtTime(this.bgmOn?.32:0,t.currentTime+3);const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2400,this.bgm.connect(n).connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxOn?1:0,this.sfx.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=this.sfxOn?1:0,this.amb.connect(this.master);const i=t.sampleRate*2;this.noise=t.createBuffer(1,i,t.sampleRate);const r=this.noise.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;this.startWind(),this.startRoll(),this.startSizzle(),this.startCrackle(),this.nextBeat=t.currentTime+.3,this.timer=window.setInterval(()=>this.schedule(),60)}setBgm(t){this.bgmOn=t,this.ctx&&this.bgm.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.4)}setSfx(t){this.sfxOn=t,this.ctx&&(this.sfx.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.1),this.amb.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.3))}noiseSrc(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startWind(){const t=this.ctx,e=this.noiseSrc(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=380,n.Q.value=.7;const i=t.createGain();i.gain.value=.06;const r=t.createOscillator();r.frequency.value=.06;const a=t.createGain();a.gain.value=.04,r.connect(a).connect(i.gain);const o=t.createOscillator();o.frequency.value=.11;const l=t.createGain();l.gain.value=180,o.connect(l).connect(n.frequency),e.connect(n).connect(i).connect(this.amb),e.start(),r.start(),o.start()}startCrackle(){const t=this.ctx,e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()<9e-4?(Math.random()*2-1)*.9:(Math.random()*2-1)*.012;const r=t.createBufferSource();r.buffer=n,r.loop=!0;const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=1200;const o=t.createGain();o.gain.value=.18,r.connect(a).connect(o).connect(this.bgm),r.start()}startRoll(){const t=this.ctx,e=this.noiseSrc();this.rollFilter=t.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=700,this.rollFilter.Q.value=.8;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=1800,this.rollGain=t.createGain(),this.rollGain.gain.value=0,e.connect(this.rollFilter).connect(n).connect(this.rollGain).connect(this.sfx),e.start();const i=this.noiseSrc();i.playbackRate.value=.83,this.farFilter=t.createBiquadFilter(),this.farFilter.type="bandpass",this.farFilter.frequency.value=600,this.farFilter.Q.value=.8;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=1300,this.farGain=t.createGain(),this.farGain.gain.value=0,this.farPan=t.createStereoPanner(),i.connect(this.farFilter).connect(r).connect(this.farGain).connect(this.farPan).connect(this.sfx),i.start()}startSizzle(){const t=this.ctx,e=t.sampleRate*4,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);let r=0;for(let d=0;d<e;d++)Math.random()<.004&&(r=.4+Math.random()*.6),r*=.9985,i[d]=(Math.random()*2-1)*(.06+r*.5);const a=t.createBufferSource();a.buffer=n,a.loop=!0;const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=3200,this.sizzleGain=t.createGain(),this.sizzleGain.gain.value=0,this.sizzlePan=t.createStereoPanner(),a.connect(o).connect(this.sizzleGain).connect(this.sizzlePan).connect(this.amb),a.start();const l=this.noiseSrc();l.playbackRate.value=.5;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=320,c.Q.value=3;const h=t.createOscillator();h.frequency.value=7;const u=t.createGain();u.gain.value=140,h.connect(u).connect(c.frequency);const f=t.createGain();f.gain.value=.5,l.connect(c).connect(f).connect(this.sizzleGain),l.start(),h.start()}sizzle(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;this.sizzleGain.gain.setTargetAtTime(t*t*.16,n,.3),this.sizzlePan.pan.setTargetAtTime(e,n,.3)}rollFar(t,e,n){if(!this.ctx)return;const i=this.ctx.currentTime;this.farGain.gain.setTargetAtTime(t*.4,i,.12),this.farFilter.frequency.setTargetAtTime(800-e*400,i,.2),this.farPan.pan.setTargetAtTime(n,i,.15)}roll(t,e){if(!this.ctx)return;const n=this.ctx.currentTime;this.rollGain.gain.setTargetAtTime(t*.55,n,.08),this.rollFilter.frequency.setTargetAtTime(900-e*450,n,.2)}crunch(t=1,e=0){if(!this.ctx)return;const n=this.ctx,i=n.currentTime,r=this.noiseSrc(!1);r.playbackRate.value=.7+Math.random()*.6;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1400+Math.random()*1400,a.Q.value=.9;const o=n.createGain();o.gain.setValueAtTime(0,i);const l=5+Math.floor(Math.random()*4);for(let c=0;c<l;c++){const h=i+c*.012+Math.random()*.006;o.gain.setValueAtTime(t*(.5+Math.random()*.6)*(1-c/l),h)}if(o.gain.exponentialRampToValueAtTime(1e-4,i+.14),e){const c=n.createStereoPanner();c.pan.value=e,r.connect(a).connect(o).connect(c).connect(this.sfx)}else r.connect(a).connect(o).connect(this.sfx);r.start(i,Math.random()*1.5,.16)}thump(t=.5){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(170-t*60,n),i.frequency.exponentialRampToValueAtTime(48,n+.3);const r=e.createGain();r.gain.setValueAtTime(.7,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.35),i.connect(r).connect(this.sfx),i.start(n),i.stop(n+.4);const a=this.noiseSrc(!1),o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=900;const l=e.createGain();l.gain.setValueAtTime(.5,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.25),a.connect(o).connect(l).connect(this.sfx),a.start(n,0,.3),this.crunch(.8)}pop(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(520+Math.random()*120,e),n.frequency.exponentialRampToValueAtTime(980,e+.06);const i=t.createGain();i.gain.setValueAtTime(.25,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.12),n.connect(i).connect(this.sfx),n.start(e),n.stop(e+.15)}chime(t="pet"){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t==="done"?[72,76,79,84]:[79+(Math.random()<.5?0:2),84]).forEach((r,a)=>{const o=e.createOscillator();o.type="triangle",o.frequency.value=Ci(r);const l=e.createGain(),c=n+a*(t==="done"?.09:.07);l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(.16,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+1.2),o.connect(l).connect(this.sfx),o.start(c),o.stop(c+1.3)})}tick(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.frequency.value=1300;const i=t.createGain();i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.04),n.connect(i).connect(this.sfx),n.start(e),n.stop(e+.05)}countBeep(t=!1){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createOscillator();i.type="triangle",i.frequency.value=Ci(t?84:76);const r=e.createGain();r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.12,n+.01),r.gain.exponentialRampToValueAtTime(1e-4,n+(t?1.4:.45)),i.connect(r).connect(this.sfx),i.start(n),i.stop(n+1.5)}twinkle(t=0,e=1){if(!this.ctx)return;const n=this.ctx,i=n.currentTime,r=aa[t%aa.length]+(t%12>=6?12:0);for(const[a,o]of[[1,.07],[2.01,.025]]){const l=n.createOscillator();l.type="sine",l.frequency.value=Ci(r)*a;const c=n.createGain();c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(o*e,i+.008),c.gain.exponentialRampToValueAtTime(1e-4,i+1.6),l.connect(c).connect(this.sfx),l.start(i),l.stop(i+1.7)}}schedule(){const t=this.ctx,e=60/72;for(;this.nextBeat<t.currentTime+.25;)this.playBeat(this.beat,this.nextBeat,e),this.nextBeat+=e,this.beat++}playBeat(t,e,n){const i=Math.floor(t/4)%iu.length,r=t%4,a=n*.58,o=iu[i];if(r===0&&(this.ep(o,e,n*3.2,.11),this.bass(su[i],e,n*1.6),this.kick(e)),r===1&&this.ep(o.slice(1,4),e+a,n*1.2,.06),r===2&&(this.bass(su[i]+(Math.random()<.3?7:0),e,n*1.2),this.kick(e+a*0)),(r===1||r===3)&&this.rim(e),this.hat(e+a,.5),Math.random()<.45&&this.hat(e,.25),Math.random()<.32){const l=aa[Math.floor(Math.random()*aa.length)];this.bell(l,e+(Math.random()<.5?0:a),n*2)}}ep(t,e,n,i){const r=this.ctx,a=(Math.random()-.5)*8;for(const o of t){const l=Ci(o),c=r.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(i,e+.015),c.gain.exponentialRampToValueAtTime(i*.35,e+.6),c.gain.exponentialRampToValueAtTime(1e-4,e+n);for(const[h,u,f]of[[1,1,"sine"],[2,.18,"sine"],[3,.05,"triangle"]]){const d=r.createOscillator();d.type=f,d.frequency.value=l*h,d.detune.value=a+(Math.random()-.5)*4;const m=r.createGain();m.gain.value=u,d.connect(m).connect(c),d.start(e),d.stop(e+n+.05)}c.connect(this.bgm)}}bass(t,e,n){const i=this.ctx,r=i.createOscillator();r.type="sine",r.frequency.value=Ci(t);const a=i.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.32,e+.02),a.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a).connect(this.bgm),r.start(e),r.stop(e+n+.05)}bell(t,e,n){const i=this.ctx,r=i.createOscillator();r.type="triangle",r.frequency.value=Ci(t);const a=i.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.05,e+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a).connect(this.bgm),r.start(e),r.stop(e+n+.05)}kick(t){const e=this.ctx,n=e.createOscillator();n.frequency.setValueAtTime(110,t),n.frequency.exponentialRampToValueAtTime(42,t+.18);const i=e.createGain();i.gain.setValueAtTime(.42,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.28),n.connect(i).connect(this.bgm),n.start(t),n.stop(t+.3)}rim(t){const e=this.ctx,n=this.noiseSrc(!1),i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=1800,i.Q.value=1.2;const r=e.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.12),n.connect(i).connect(r).connect(this.bgm),n.start(t,Math.random(),.15)}hat(t,e){const n=this.ctx,i=this.noiseSrc(!1),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=7500;const a=n.createGain();a.gain.setValueAtTime(.05*e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.05),i.connect(r).connect(a).connect(this.bgm),i.start(t,Math.random(),.06)}toll(t=1){if(!this.ctx)return;const e=this.ctx,n=196,i=[[.5,.5,5],[1,.8,4],[1.2,.45,3],[1.5,.3,2.4],[2,.4,2],[2.6,.12,1.2]];for(let r=0;r<t;r++){const a=e.currentTime+.05+r*2.6;for(const[o,l,c]of i){const h=e.createOscillator();h.frequency.value=n*o;const u=e.createGain();u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(l*.07,a+.012),u.gain.exponentialRampToValueAtTime(1e-4,a+c),h.connect(u).connect(this.amb),h.start(a),h.stop(a+c+.1)}}}chirp(t=1,e=0){if(!this.ctx)return;const n=this.ctx,i=n.createStereoPanner();i.pan.value=e,i.connect(this.sfx);for(let r=0;r<6;r++){const a=n.currentTime+r*.07+Math.random()*.05,o=n.createOscillator(),l=3200+Math.random()*1800;o.frequency.setValueAtTime(l,a),o.frequency.exponentialRampToValueAtTime(l*1.5,a+.03),o.frequency.exponentialRampToValueAtTime(l*.8,a+.07);const c=n.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.13*t,a+.008),c.gain.exponentialRampToValueAtTime(1e-4,a+.08),o.connect(c).connect(i),o.start(a),o.stop(a+.1)}}hello(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime;[76,81].forEach((n,i)=>{const r=t.createOscillator();r.type="sine",r.frequency.value=Ci(n);const a=t.createGain(),o=e+i*.12;a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.07,o+.02),a.gain.exponentialRampToValueAtTime(1e-4,o+.9),r.connect(a).connect(this.sfx),r.start(o),r.stop(o+1)})}dispose(){clearInterval(this.timer),this.ctx?.close()}}const ny=["시발","씨발","씨빨","ㅅㅂ","ㅆㅂ","병신","ㅂㅅ","좆","존나","ㅈㄴ","개새","새끼","썅","섹스","보지","자지","꼬추","고추","불알","야동","느금","니애미","애미","애비","창녀","걸레","한남","한녀","틀딱","급식충","일베","메갈","fuck","shit","sex","dick","pussy","cock","bitch"];function ru(s){return s.replace(/\s+/g," ").trim()}function Us(s){const t=s.toLowerCase().replace(/[\s.\-_*~!?,·ㆍ]/g,"");return ny.some(e=>t.includes(e))}const ps=.14,La=[.95,1.4,1.8],Gl=La[La.length-1];function iy(s){return La[Math.min(La.length-1,Math.max(0,s-1))]}const Wd=3,Ia=12,ya=30,sy=1,ry=.4,ay=10,oy=16,Ya=6e4,Xd=60*Ya,ly=3*Xd,qd=4*Ya,cy=24*Xd,Ma=20*Ya,hy=45*Ya,uy=3,dy=160,fy=260,py=45,au=py-1.2,Wl=[{id:"stone",label:"돌멩이",icon:"🪨"},{id:"coal",label:"숯",icon:"⬛"},{id:"button",label:"단추",icon:"🔴"},{id:"berry",label:"빨간 열매",icon:"🍒"},{id:"leaf",label:"나뭇잎",icon:"🍃"},{id:"tangerine",label:"귤",icon:"🍊"},{id:"pinecone",label:"솔방울",icon:"🌰"}],Yd=[{id:"carrot",label:"당근"},{id:"chili",label:"고추"},{id:"pinecone",label:"솔방울"},{id:"tangerine",label:"귤"},{id:null,label:"없음"}],$d=[{id:"branch",label:"나뭇가지"},{id:"mitten",label:"벙어리장갑"},{id:"broom",label:"빗자루"},{id:null,label:"없음"}],my=["내림","쫙","만세"],Xl=[{id:"beanie",label:"털모자",colorable:!0},{id:"bucket",label:"양동이",colorable:!1},{id:"santa",label:"산타모자",colorable:!1},{id:"pot",label:"냄비",colorable:!1},{id:"earmuffs",label:"귀마개",colorable:!0},{id:"crown",label:"왕관",colorable:!1},{id:"firstsnow",label:"첫눈 털모자",colorable:!1,firstSnow:!0},{id:null,label:"없음",colorable:!1}],jd=[{id:"scarf",label:"목도리"},{id:"tie",label:"넥타이"},{id:"lanyard",label:"사원증"},{id:null,label:"없음"}],Kd=[{id:"coffee",label:"커피",icon:"☕"},{id:"fishbread",label:"붕어빵",icon:"🐟"},{id:"laptop",label:"노트북",icon:"💻"},{id:"lightstick",label:"응원봉",icon:"🪄"},{id:"bouquet",label:"꽃다발",icon:"💐"},{id:"phone",label:"핸드폰",icon:"📱"},{id:null,label:"없음",icon:""}],Zd=[{id:"white",label:"하얀 눈"},{id:"dirty",label:"흙 섞인 눈"},{id:"coal",label:"연탄재 눈"}],Ec=[{id:"duck",label:"오리",icon:""},{id:"bear",label:"곰",icon:""},{id:"heart",label:"하트",icon:""}],We=["#e0574f","#2f4a7a","#e6b33a","#3f8a5a","#f29bb3","#f3f1ea","#2a2a2a"];function Tc(){return{rotY:0,tilt:0,snow:"white",stuck:[],nose:null,arms:null,armPose:1,hat:null,hatColor:We[0],neck:null,neckColor:We[1],held:null,name:"",sign:""}}function Jd(s,t,e,n,i,r=Date.now()){return{...Tc(),id:s,balls:[i],pos:n,maker:t,owner:e,crew:[e],pets:0,createdAt:r,meltAt:r+Ma,done:!1}}function Ac(s){const t=[];let e=s[0]*.86;t.push(e);for(let n=1;n<s.length;n++)e+=s[n-1]*.78+s[n]*.78,t.push(e);return t}function Qd(s,t){return t>s*sy+.001?"big":t<s*ry?"small":"ok"}const Pi=(s,t,e,n)=>{const i=typeof s=="number"&&Number.isFinite(s)?s:n;return Math.min(e,Math.max(t,i))},di=(s,t,e)=>t.includes(s)?s:e,Li=s=>s.map(t=>t.id),ou=(s,t)=>We.includes(s)?s:t,Da=(s,t)=>(typeof s=="string"?s:"").replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,t);function gy(s,t,e){if(!s||typeof s!="object")return null;const n=s,i=Array.isArray(n.stuck)?n.stuck.slice(0,ya):[],r=[];for(const c of i){if(!c||typeof c!="object")continue;const h=c,u=di(h.id,Li(Wl),null);if(!u)continue;const f=Math.floor(Pi(h.b,0,t-1,0)),d=Array.isArray(h.d)?h.d:[],m=[Pi(d[0],-1,1,0),Pi(d[1],-1,1,0),Pi(d[2],-1,1,1)],_=Math.hypot(...m)||1;r.push({id:u,b:f,d:[m[0]/_,m[1]/_,m[2]/_],rot:Pi(h.rot,-20,20,0)})}let a=di(n.hat,Li(Xl),null);a==="firstsnow"&&!e&&(a=null);const o=Da(n.name,ay),l=Da(n.sign,oy);return{rotY:Pi(n.rotY,-100,100,0),tilt:Pi(n.tilt,-Ia,Ia,0),snow:di(n.snow,Li(Zd),"white"),stuck:r,nose:di(n.nose,Li(Yd),null),arms:di(n.arms,Li($d),null),armPose:di(n.armPose,[0,1,2],1),hat:a,hatColor:ou(n.hatColor,We[0]),neck:di(n.neck,Li(jd),null),neckColor:ou(n.neckColor,We[1]),held:di(n.held,Li(Kd),null),name:Us(o)?"":o,sign:Us(l)?"":l}}function Ua(s){const t=Tc();for(const e of Object.keys(t))t[e]=s[e];return t}function ql(s,t){return typeof s=="number"&&typeof t=="number"&&Math.abs(s)<=au+.5&&Math.abs(t)<=au+.5}const lu=new Map;function Mt(s,t){let e=lu.get(s);return e||(e=t(),lu.set(s,e)),e}const cu=new Map;function j(s,t=.85,e=0,n){const i=`${s}|${t}|${e}|${n??""}`;let r=cu.get(i);return r||(r=Vi(new qe({color:s,roughness:t,metalness:e,flatShading:!0})),n&&(r.emissive=new Ht(n),r.emissiveIntensity=1.2),cu.set(i,r)),r}function wt(s,t){const e=new ae(s,t);return e.castShadow=!0,e.receiveShadow=!0,e}function _y(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function hu(s,t){return"#"+new Ht(s).lerp(new Ht("#ffffff"),t).getHexString()}const Rc=Vi(new qe({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0}));function Cc(s){return Mt("snow-"+s,()=>{const t=new we(1,2),e=t.attributes.position.count,n=new Float32Array(e*3),i=_y(s==="white"?7:s==="dirty"?13:29);for(let r=0;r<e/3;r++){const a=i();let o;if(s==="white"){const l=.9+a*.1;o=[l*.965,l*.98,l]}else if(s==="dirty")o=a<.3?[.6+a*.3,.53+a*.25,.45+a*.2]:[.88+a*.07,.86+a*.07,.82+a*.06];else{const l=.5+a*.18;o=a<.16?[.22,.21,.21]:[l,l,l*1.03]}for(let l=0;l<3;l++)n.set(o,(r*3+l)*3)}return t.setAttribute("color",new Ge(n,3)),t})}function vy(s){switch(s){case"stone":return wt(Mt("st-stone",()=>new vc(.045,0)),j("#2d2d31",.7));case"coal":return wt(Mt("st-coal",()=>new ft(.075,.06,.05).rotateZ(.35)),j("#17171a",.95));case"button":return wt(Mt("st-button",()=>new zt(.042,.042,.024,10).rotateX(Math.PI/2)),j("#d9534f",.5));case"berry":return wt(Mt("st-berry",()=>new we(.03,1)),j("#c0262d",.4));case"leaf":return wt(Mt("st-leaf",()=>new we(1,1).scale(.1,.026,.02)),j("#5f7a32",.8));case"tangerine":return wt(Mt("st-tang",()=>new we(.05,1).scale(1,1,.65)),j("#ff9b3d",.6));case"pinecone":return wt(Mt("st-pine",()=>new be(.036,.085,6).rotateX(Math.PI/2).translate(0,0,.025)),j("#7a4f2a",.9))}}function xy(s){switch(s){case"carrot":return wt(Mt("n-carrot",()=>new be(.055,.3,7).rotateX(Math.PI/2).translate(0,0,.13)),j("#f07f2a",.7));case"chili":{const t=new jt;return t.add(wt(Mt("n-chili",()=>new be(.042,.26,6).rotateX(Math.PI/2).translate(0,0,.13)),j("#d8322b",.45))),t.add(wt(Mt("n-chili-cap",()=>new zt(.03,.045,.04,6).rotateX(Math.PI/2)),j("#3d7a2a"))),t}case"pinecone":return wt(Mt("n-pine",()=>new be(.065,.15,7).rotateX(Math.PI/2).translate(0,0,.06)),j("#7a4f2a",.9));case"tangerine":return wt(Mt("n-tang",()=>new we(.075,1).translate(0,0,.03)),j("#ff9b3d",.6))}}function yy(s,t){const e=new jt,n=j("#5a3a26",.9),i=()=>{e.add(wt(Mt("a-main",()=>new zt(.016,.03,.82,5).translate(0,.41,0)),n));const r=wt(Mt("a-twig1",()=>new zt(.009,.015,.24,4).translate(0,.12,0)),n);r.position.y=.58,r.rotation.z=.65,e.add(r);const a=wt(Mt("a-twig2",()=>new zt(.008,.013,.18,4).translate(0,.09,0)),n);a.position.y=.7,a.rotation.z=-.55,e.add(a)};if(s==="branch")i();else if(s==="mitten"){e.add(wt(Mt("a-main",()=>new zt(.016,.03,.82,5).translate(0,.41,0)),n));const r=wt(Mt("a-mitt",()=>new we(.08,1).scale(1,1.25,.75)),j("#d94a4a",.95));r.position.y=.84,e.add(r);const a=wt(Mt("a-thumb",()=>new we(.035,0)),j("#d94a4a",.95));a.position.set(.07,.8,0),e.add(a);const o=wt(Mt("a-cuff",()=>new zt(.07,.07,.05,8)),j("#f3f1ea",1));o.position.y=.74,e.add(o)}else if(s==="broom")if(t>0){e.add(wt(Mt("a-handle",()=>new zt(.022,.022,1.2,6).translate(0,.6,0)),j("#c49152",.7)));const r=wt(Mt("a-bristle",()=>new zt(.06,.17,.36,8).translate(0,.18,0)),j("#d9b25f",1));r.position.y=1.15,e.add(r);const a=wt(Mt("a-btie",()=>new zt(.065,.065,.04,8)),j("#b33a2e",.8));a.position.y=1.2,e.add(a)}else i();return e}function My(s,t){const e=new jt;switch(s){case"beanie":{e.add(wt(Mt("h-dome",()=>new Le(.34,12,6,0,Math.PI*2,0,Math.PI/2)),j(t,.95)));const n=wt(Mt("h-band",()=>new zt(.355,.36,.11,14)),j(hu(t,.25),.95));n.position.y=.03,e.add(n);const i=wt(Mt("h-pom",()=>new we(.09,1)),j(hu(t,.6),1));i.position.y=.38,e.add(i),e.position.y=-.08;break}case"bucket":{const n=j("#8a9bb0",.4,.5);e.add(wt(Mt("h-bucket",()=>new zt(.24,.31,.36,10).translate(0,.18,0)),n));const i=wt(Mt("h-rim",()=>new Cn(.31,.02,5,14).rotateX(Math.PI/2)),n);e.add(i),e.rotation.z=.2,e.position.y=-.04;break}case"santa":{const n=new jt;n.add(wt(Mt("h-santa",()=>new be(.3,.62,10).translate(0,.31,0)),j("#d33a3a",.9)));const i=wt(Mt("h-pom",()=>new we(.09,1)),j("#f7f7f2",1));i.position.y=.62,n.add(i),n.rotation.z=-.38,e.add(n),e.add(wt(Mt("h-sband",()=>new Cn(.3,.07,6,14).rotateX(Math.PI/2)),j("#f7f7f2",1))),e.position.y=0;break}case"pot":{const n=j("#c9ccd1",.35,.7);e.add(wt(Mt("h-pot",()=>new zt(.3,.3,.22,14).translate(0,.11,0)),n));for(const i of[-1,1]){const r=wt(Mt("h-poth",()=>new ft(.12,.04,.07)),j("#2a2a2a",.6));r.position.set(i*.35,.16,0),e.add(r)}e.position.y=-.02;break}case"earmuffs":{e.add(wt(Mt("h-muffband",()=>new Cn(.4,.025,5,16,Math.PI)),j("#3a3a3f",.6)));for(const n of[-1,1]){const i=wt(Mt("h-muff",()=>new we(.12,1).scale(.7,1,1)),j(t,1));i.position.set(n*.4,0,0),e.add(i)}e.position.y=-.2;break}case"crown":{const n=j("#f2c14e",.3,.6);e.add(wt(Mt("h-crown",()=>new zt(.22,.24,.12,8).translate(0,.06,0)),n));for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=wt(Mt("h-cspike",()=>new be(.045,.13,4).translate(0,.065,0)),n);o.position.set(Math.cos(a)*.21,.12,Math.sin(a)*.21),e.add(o)}const i=wt(Mt("st-berry",()=>new we(.03,1)),j("#2f6fd6",.3,.2));i.position.set(0,.06,.235),e.add(i),e.position.y=-.02;break}case"firstsnow":{e.add(wt(Mt("h-dome",()=>new Le(.34,12,6,0,Math.PI*2,0,Math.PI/2)),j("#cfe3ff",.9)));const i=wt(Mt("h-band",()=>new zt(.355,.36,.11,14)),j("#ffffff",.95));i.position.y=.03,e.add(i);const r=wt(Mt("h-pom",()=>new we(.09,1)),j("#ffffff",.6,0,"#bfe0ff"));r.position.y=.38,e.add(r);const a=new jt;for(let o=0;o<3;o++){const l=wt(Mt("h-flake",()=>new ft(.16,.022,.02)),j("#5b8def",.5,0,"#5b8def"));l.rotation.z=o*Math.PI/3,a.add(l)}a.position.set(0,.17,.3),a.rotation.x=-.5,e.add(a),e.position.y=-.08;break}}return e}function wy(s){const t=new jt;switch(s){case"coffee":{t.add(wt(Mt("hd-cup",()=>new zt(.075,.058,.2,10)),j("#fbfaf6",.6)));const e=wt(Mt("hd-sleeve",()=>new zt(.077,.068,.08,10)),j("#9b6b43",.9));t.add(e);const n=wt(Mt("hd-lid",()=>new zt(.08,.08,.03,10)),j("#fbfaf6",.5));n.position.y=.11,t.add(n);break}case"fishbread":{t.add(wt(Mt("hd-fish",()=>new we(1,1).scale(.17,.1,.045)),j("#d9933d",.75)));const e=wt(Mt("hd-tail",()=>new be(.08,.12,4).rotateZ(Math.PI/2).scale(1,1,.4)),j("#c98232",.75));e.position.x=-.2,t.add(e);const n=wt(Mt("hd-feye",()=>new we(.014,0)),j("#5a3517",.7));n.position.set(.1,.025,.045),t.add(n),t.rotation.z=.5;break}case"laptop":{const e=j("#b8bec8",.35,.5);t.add(wt(Mt("hd-lbase",()=>new ft(.34,.02,.24)),e));const n=new jt;n.add(wt(Mt("hd-lscr",()=>new ft(.34,.24,.015).translate(0,.12,0)),e));const i=wt(Mt("hd-lglow",()=>new Xe(.3,.2).translate(0,.12,.009)),j("#9fd0ff",.4,0,"#7fb6ee"));n.add(i),n.position.z=-.12,n.rotation.x=-.3,t.add(n),t.rotation.y=Math.PI,t.position.y=-.05;break}case"lightstick":{t.add(wt(Mt("hd-lsh",()=>new zt(.02,.026,.24,6)),j("#2a2d36",.5)));const e=wt(Mt("hd-lsg",()=>new we(.075,1)),j("#ffd6f3",.3,0,"#ff7ad9"));e.position.y=.17,t.add(e);break}case"bouquet":{t.add(wt(Mt("hd-wrap",()=>new be(.11,.28,6).rotateX(Math.PI)),j("#d8c3a5",.9)));const e=["#e0574f","#f29bb3","#f2c14e","#ffffff","#e0574f"];e.forEach((n,i)=>{const r=wt(Mt("hd-flower",()=>new we(.05,0)),j(n,.8)),a=i/e.length*Math.PI*2;r.position.set(Math.cos(a)*.06,.16+i%2*.03,Math.sin(a)*.06),t.add(r)});break}case"phone":{t.add(wt(Mt("hd-phone",()=>new ft(.09,.17,.014)),j("#22252c",.4)));const e=wt(Mt("hd-pscr",()=>new Xe(.078,.15).translate(0,0,.008)),j("#cfe6ff",.4,0,"#6fa8ff"));t.add(e),t.rotation.x=-.4;break}}return t}function by(s){const t=new jt,e=(i,r,a)=>{const o=wt(Cc("white"),Rc);return o.scale.set(i,r,a),o},n=()=>wt(Mt("mold-eye",()=>new we(.014,0)),j("#2d2d31",.7));if(s==="duck"){const i=e(.13,.1,.17);i.position.y=.09,t.add(i);const r=e(.085,.085,.085);r.position.set(0,.21,.1),t.add(r);const a=e(.04,.02,.05);a.position.set(0,.2,.19),t.add(a);const o=e(.05,.04,.05);o.position.set(0,.15,-.15),t.add(o);for(const l of[-1,1]){const c=n();c.position.set(l*.04,.235,.165),t.add(c)}}else if(s==="bear"){const i=e(.12,.1,.11);i.position.y=.09,t.add(i);const r=e(.1,.09,.09);r.position.set(0,.24,.02),t.add(r);for(const o of[-1,1]){const l=e(.035,.035,.025);l.position.set(o*.07,.32,.01),t.add(l);const c=n();c.position.set(o*.035,.26,.105),t.add(c)}const a=wt(Mt("mold-nose",()=>new we(.016,0)),j("#2d2d31",.7));a.position.set(0,.23,.115),t.add(a)}else{const i=new Mc;i.moveTo(0,-.12),i.bezierCurveTo(.02,-.07,.15,-.02,.15,.06),i.bezierCurveTo(.15,.13,.06,.15,0,.08),i.bezierCurveTo(-.06,.15,-.15,.13,-.15,.06),i.bezierCurveTo(-.15,-.02,-.02,-.07,0,-.12);const r=wt(Mt("mold-heart",()=>new Wa(i,{depth:.06,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:6}).translate(0,0,-.03)),j("#f7f9fd",.95));r.position.y=.13,r.rotation.x=-.15,t.add(r)}return t}function Oo(s,t,e){const n=De.clamp((e-s)/t,-.95,.95),i=Math.sqrt(1-n*n);return{pos:new E(0,e,i*t),up:new E(0,i,-n)}}function Sy(s){const t=document.createElement("canvas");t.width=512,t.height=220;const e=t.getContext("2d");e.fillStyle="#3b2716",e.textAlign="center",e.textBaseline="middle";const n=l=>`800 ${l}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;let i=[s],r=84;for(e.font=n(r);e.measureText(s).width>470&&r>56;)e.font=n(r-=4);if(e.measureText(s).width>470){const l=s.indexOf(" ",Math.floor(s.length/2)-3),c=l>0&&l<s.length-1?l:Math.ceil(s.length/2);for(i=[s.slice(0,c).trim(),s.slice(c).trim()],r=70,e.font=n(r);Math.max(...i.map(h=>e.measureText(h).width))>470&&r>30;)e.font=n(r-=4)}const a=r*1.12;i.forEach((l,c)=>e.fillText(l,256,110+(c-(i.length-1)/2)*a));const o=new rn(t);return o.colorSpace=Ae,o.anisotropy=4,o}function Ey(s){const t=new jt,e=j("#7a5535",.9);t.add(wt(Mt("sg-post",()=>new zt(.045,.05,1.15,5).translate(0,.575,0)),e));const n=wt(Mt("sg-board",()=>new ft(1.15,.5,.06)),j("#c99a64",.85));n.position.y=1.08,t.add(n);const i=wt(Mt("sg-cap",()=>new ft(1.18,.06,.1)),j("#f4f7fb",1));i.position.y=1.35,t.add(i);const r=Sy(s),a=new ae(Mt("sg-plane",()=>new Xe(1.08,.464)),new qe({map:r,transparent:!0,roughness:1}));return a.position.set(0,1.08,.032),t.add(a),{group:t,dispose(){r.dispose(),a.material.dispose()}}}const oa=new E(0,1,0),uu=new E(0,0,1);function Ty(s){return Math.pow(s/.4,.6)}function du(s,t){const e=new jt;e.position.set(s.pos[0],0,s.pos[1]),e.rotation.y=s.rotY;const n=new jt;n.rotation.z=De.degToRad(s.tilt),e.add(n);const i=Ac(s.balls),r=s.balls.map((d,m)=>{const _=wt(Cc(s.snow),Rc);return _.scale.setScalar(d),_.position.y=i[m],t?.[m]&&_.quaternion.copy(t[m]),_.userData.ballIndex=m,n.add(_),_}),a=s.balls.length,o=a-1,l=s.balls[o],c=i[o],h=l/.4;let u=c+l;const f=[];for(const d of s.stuck){if(d.b>=a)continue;const m=s.balls[d.b],_=new E(...d.d).normalize(),g=vy(d.id);g.scale.setScalar(Ty(m)),g.position.copy(_).multiplyScalar(m*.96),g.position.y+=i[d.b],g.quaternion.setFromUnitVectors(uu,_),g.rotateZ(d.rot),n.add(g)}if(a>=2){if(s.nose){const d=xy(s.nose),m=new E(0,-.06,1).normalize();d.scale.setScalar(h),d.position.copy(m).multiplyScalar(l*.93),d.position.y+=c,d.quaternion.setFromUnitVectors(uu,m),n.add(d)}if(s.arms){const d=a-2,m=s.balls[d],_=[-.6,.12,.95][s.armPose],g=s.arms==="broom"?-1:1;for(const p of[-1,1]){const b=yy(s.arms,p);if(b.scale.setScalar(Math.max(.75,m/.6)),b.position.set(p*m*.88,i[d]+m*.22,0),b.quaternion.setFromUnitVectors(oa,new E(p*Math.cos(_),Math.sin(_),.1).normalize()),s.held&&p===g){const M=wy(s.held);M.position.y=s.arms==="mitten"?.88:.8,M.quaternion.copy(b.quaternion).invert().multiply(M.quaternion),M.position.z=.04,b.add(M)}n.add(b)}}if(s.neck){const d=c-l*.8,m=a-2,_=s.balls[m],g=i[m];if(s.neck==="scarf"){const p=new jt;p.add(wt(Mt("nk-scarf",()=>new Cn(.29,.075,6,16).rotateX(Math.PI/2)),j(s.neckColor,1)));const b=wt(Mt("nk-tail",()=>new ft(.13,.38,.05)),j(s.neckColor,1));b.position.set(.14,-.18,.27),b.rotation.set(-.25,0,.22),p.add(b),p.scale.setScalar(h),p.position.y=d,n.add(p)}else if(s.neck==="tie"){const p=d-.03*h,b=Oo(g,_,p),M=wt(Mt("nk-knot",()=>new ft(.09,.08,.05)),j(s.neckColor,.6));M.scale.setScalar(h),M.position.copy(b.pos),M.quaternion.setFromUnitVectors(oa,b.up),n.add(M);const v=p-.22*h,R=Oo(g,_,v),P=wt(Mt("nk-blade",()=>new zt(.035,.075,.36,4).rotateY(Math.PI/4).scale(1,1,.35)),j(s.neckColor,.6));P.scale.setScalar(h),P.position.copy(R.pos),P.quaternion.setFromUnitVectors(oa,R.up.clone().negate()),n.add(P)}else{const p=wt(Mt("nk-strap",()=>new Cn(.28,.014,4,18).rotateX(Math.PI/2)),j(s.neckColor,.7));p.scale.setScalar(h),p.position.y=d-.02,n.add(p);const b=g+_*.3,M=Oo(g,_,b),v=new jt;v.add(wt(Mt("nk-card",()=>new ft(.17,.23,.02)),j("#fbfbf7",.6)));const R=wt(Mt("nk-cardh",()=>new ft(.17,.06,.022)),j(s.neckColor,.6));R.position.y=.085,v.add(R);const P=wt(Mt("nk-photo",()=>new ft(.06,.07,.023)),j("#9fb4cc",.6));P.position.y=0,v.add(P),v.scale.setScalar(Math.max(h,_/.6)),v.position.copy(M.pos).addScaledVector(new E(0,0,1),.01),v.quaternion.setFromUnitVectors(oa,M.up),n.add(v)}}if(s.hat){const d=My(s.hat,s.hatColor);d.scale.setScalar(h);const m=d.position.y;d.position.y=c+l*.78+m*h,n.add(d),u+=.45*h}}if(s.sign){const d=Ey(s.sign);d.group.position.set(s.balls[0]+.6,0,.35),d.group.rotation.y=-.35,e.add(d.group),f.push(d.dispose)}return{root:e,body:n,balls:r,centers:i,height:u,dispose(){f.forEach(d=>d())}}}const Z=s=>document.getElementById(s);let fu=0;function he(s,t=2200,e){const n=Z("toast");n.textContent=s,n.classList.toggle("wish-walk-hint",e==="wish-walk-hint"),n.classList.add("on"),clearTimeout(fu),fu=window.setTimeout(()=>n.classList.remove("on"),t)}let pu="";function Ay(s,t){const e=s.map(i=>i.id+i.label).join("|");if(e===pu)return;pu=e;const n=Z("actions");n.innerHTML="";for(const i of s){const r=document.createElement("button");r.className="act"+(i.main?" main":""),r.textContent=i.label,r.addEventListener("click",a=>{a.stopPropagation(),t(i.id)}),n.appendChild(r)}}function mu(s){const t=Z("meter");s===null?t.hidden=!0:(t.hidden=!1,t.textContent=s)}const Ry=[{id:"stick",label:"붙이기"},{id:"nose",label:"코"},{id:"arms",label:"팔"},{id:"held",label:"들기"},{id:"hat",label:"모자"},{id:"neck",label:"목"},{id:"snow",label:"모양"},{id:"name",label:"이름"}],gu=Math.PI/9;class Cy{constructor(t){this.game=t;const e=Z("ed-tabs");for(const n of Ry){const i=document.createElement("button");i.className="tab",i.textContent=n.label,i.dataset.tab=n.id,i.addEventListener("click",()=>{this.game.sound.tick(),this.tab=n.id,this.render()}),e.appendChild(i)}Z("ed-close").addEventListener("click",()=>this.close()),Z("ed-done").addEventListener("click",()=>this.finish())}game;ent=null;tab="stick";item="stone";signTimer=0;syncTimer=0;get isOpen(){return this.ent!==null}editingId(){return this.ent?.data.id??null}forceClose(t){this.ent&&(he(t),this.close())}sync(t=!1){const e=this.ent;if(!e)return;clearTimeout(this.syncTimer);const n=()=>this.game.net.send({t:"deco",id:e.data.id,deco:Ua(e.data)});t?n():this.syncTimer=window.setTimeout(n,250)}open(t){this.ent=t,this.game.mode="decorating",this.game.closeCard(),Z("editor").hidden=!1,Z("hud").hidden=!0,this.game.player.group.visible=!1,this.tab=t.data.stuck.length===0?"stick":this.tab,this.render();const e=t.built.height,n=new E(t.data.pos[0],e*.55,t.data.pos[1]),i=new E(Math.sin(t.data.rotY),0,Math.cos(t.data.rotY)),r=Math.max(3.2,e*1.5+1.8),a=n.clone().add(new E(0,-.25-e*.15,0));this.game.flyTo(n.clone().addScaledVector(i,r).add(new E(0,e*.2+.3,0)),a)}close(t){this.ent&&(t||this.sync(!0),clearTimeout(this.syncTimer),this.ent=null,Z("editor").hidden=!0,Z("hud").hidden=!1,this.game.player.group.visible=!0,this.game.mode="walk",t?this.game.photoPose(t):this.game.returnCamera())}finish(){const t=this.ent;if(!t)return;const e=t.data;if(e.name=ru(e.name)||`${e.maker||"익명"}의 눈사람`,e.sign=ru(e.sign),Us(e.name)||Us(e.sign)){he("쓸 수 없는 말이 있어요"),this.tab="name",this.render();return}this.game.net.send({t:"finish",id:e.id,deco:Ua(e)}),e.done=!0,e.createdAt=this.game.net.now(),this.game.rebuild(t),this.game.onEvent("finish"),this.game.refreshCount(),this.game.sound.chime("done");const n=new E(e.pos[0],t.built.height,e.pos[1]);this.game.fx.puff(n,30,1.6),this.game.fx.hearts(n,5),t.wobbleV=1.6,this.close(t),he(`${e.name} 완성`,2500),this.game.openCard(t)}handleClick(t){const e=this.ent;if(!e)return;const n=t.intersectObjects(e.built.balls,!1)[0];if(!n)return;this.tab!=="stick"&&(this.tab="stick",this.render());const i=e.data;if(i.stuck.length>=ya){he(`${ya}개까지 붙일 수 있어요`);return}const r=n.object.userData.ballIndex,a=e.built.body.worldToLocal(n.point.clone());a.y-=Ac(i.balls)[r],a.normalize(),i.stuck.push({id:this.item,b:r,d:[a.x,a.y,a.z],rot:0}),this.game.rebuild(e),this.game.sound.pop(),this.renderStickInfo(),this.sync()}render(){for(const l of Z("ed-tabs").querySelectorAll(".tab"))l.classList.toggle("on",l.dataset.tab===this.tab);const t=Z("ed-body");t.innerHTML="";const e=this.ent;if(!e)return;const n=e.data,i=()=>{this.game.rebuild(e),this.game.sound.pop(),this.render(),this.sync()},r=(l,c,h)=>{const u=document.createElement("div");u.className="opts";for(const f of l){const d=document.createElement("button");d.className="opt"+(f.id===c?" on":""),d.textContent=f.label,d.addEventListener("click",()=>h(f.id)),u.appendChild(d)}return u},a=(l,c)=>{const h=document.createElement("div");h.className="row",h.innerHTML='<span class="lbl">색</span>';const u=document.createElement("div");u.className="swatches";for(const f of We){const d=document.createElement("button");d.className="swatch"+(f===l?" on":""),d.style.background=f,d.addEventListener("click",()=>c(f)),u.appendChild(d)}return h.appendChild(u),h},o=l=>{const c=document.createElement("p");c.className="tip",c.textContent="2단부터 달 수 있어요",t.appendChild(c)};switch(this.tab){case"stick":{t.appendChild(r(Wl,this.item,f=>{this.item=f,this.render()}));const l=document.createElement("div");l.className="row";const c=(f,d)=>{const m=document.createElement("button");m.className="small-btn",m.textContent=f,m.addEventListener("click",d),l.appendChild(m)},h=()=>n.stuck[n.stuck.length-1];c("↺ 돌리기",()=>{h()&&(h().rot+=gu,i())}),c("↻ 돌리기",()=>{h()&&(h().rot-=gu,i())}),c("되돌리기",()=>{n.stuck.pop(),i()}),c("모두 떼기",()=>{n.stuck=[],i()}),t.appendChild(l);const u=document.createElement("p");u.className="tip",u.id="stick-info",t.appendChild(u),this.renderStickInfo();break}case"nose":if(n.balls.length<2)return o();t.appendChild(r(Yd,n.nose,l=>{n.nose=l,i()}));break;case"arms":{if(n.balls.length<2)return o();if(t.appendChild(r($d,n.arms,l=>{n.arms=l,i()})),n.arms){const l=document.createElement("div");l.className="row",l.innerHTML='<span class="lbl">자세</span>',l.appendChild(r(my.map((c,h)=>({id:h,label:c})),n.armPose,c=>{n.armPose=c,i()})),t.appendChild(l)}break}case"hat":{if(n.balls.length<2)return o();const l=this.game.weather.firstSnow;t.appendChild(r(Xl.filter(c=>!c.firstSnow||l),n.hat,c=>{n.hat=c,i()})),Xl.find(c=>c.id===n.hat)?.colorable&&t.appendChild(a(n.hatColor,c=>{n.hatColor=c,i()}));break}case"held":{if(n.balls.length<2)return o();if(!n.arms){const l=document.createElement("p");l.className="tip",l.textContent="팔을 먼저 달아 주세요",t.appendChild(l);break}t.appendChild(r(Kd,n.held,l=>{n.held=l,i()}));break}case"neck":if(n.balls.length<2)return o();t.appendChild(r(jd,n.neck,l=>{n.neck=l,i()})),n.neck&&t.appendChild(a(n.neckColor,l=>{n.neckColor=l,i()}));break;case"snow":{t.appendChild(r(Zd,n.snow,d=>{n.snow=d,i()}));const l=document.createElement("div");l.className="row",l.innerHTML='<span class="lbl">기울기</span>';const c=document.createElement("input");c.type="range",c.min=String(-Ia),c.max=String(Ia),c.value=String(n.tilt),c.addEventListener("input",()=>{n.tilt=Number(c.value),e.built.body.rotation.z=De.degToRad(n.tilt)}),c.addEventListener("change",()=>{this.game.rebuild(e),this.sync()}),l.appendChild(c),t.appendChild(l);const h=document.createElement("div");h.className="row",h.innerHTML='<span class="lbl">방향</span>';const u=document.createElement("input");u.type="range",u.min="-180",u.max="180";const f=n.rotY;u.value="0",u.addEventListener("input",()=>{n.rotY=f+De.degToRad(Number(u.value)),e.built.root.rotation.y=n.rotY}),u.addEventListener("change",()=>this.sync()),h.appendChild(u),t.appendChild(h);break}case"name":{const l=(c,h,u,f,d)=>{const m=document.createElement("div");m.className="row",m.innerHTML=`<span class="lbl">${c}</span>`;const _=document.createElement("input");_.className="text-in",_.maxLength=u,_.value=h,_.placeholder=f,_.addEventListener("input",()=>d(_.value)),_.addEventListener("keydown",g=>g.stopPropagation()),m.appendChild(_),t.appendChild(m)};l("이름",n.name,10,`${n.maker||"익명"}의 눈사람`,c=>{n.name=c,this.sync()}),l("팻말",n.sign,16,"비워 둬도 돼요",c=>{n.sign=c,clearTimeout(this.signTimer),this.signTimer=window.setTimeout(()=>{this.game.rebuild(e),this.sync()},350)});break}}}renderStickInfo(){const t=document.getElementById("stick-info");if(!t||!this.ent)return;const e=Wl.find(n=>n.id===this.item).label;t.textContent=`눈덩이를 눌러서 ${e} 붙이기   ${this.ent.data.stuck.length}/${ya}`}}const Py=new we(1,0),Ly=new qe({color:"#ffffff",roughness:1,flatShading:!0});function Iy(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d");t.font="52px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff7a8a",t.fillText("♥",32,36);const e=new rn(s);return e.colorSpace=Ae,e}function Dy(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.5,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new rn(s)}class Uy{constructor(t){this.scene=t}scene;ps=[];heartMat=new Is({map:Iy(),transparent:!0,depthWrite:!1});breathTex=Dy();breath(t,e){const n=new Is({map:this.breathTex,transparent:!0,depthWrite:!1,opacity:.5}),i=new yr(n);i.scale.setScalar(.12),i.position.copy(t),this.scene.add(i),this.ps.push({o:i,v:e.clone().multiplyScalar(.35).setY(.22),life:0,max:1.5,grav:0,s0:.12,fade:n})}puff(t,e=14,n=1){for(let i=0;i<e;i++){const r=new ae(Py,Ly),a=(.04+Math.random()*.07)*n;r.scale.setScalar(a),r.position.copy(t);const o=Math.random()*Math.PI*2,l=new E(Math.cos(o),.6+Math.random()*1.2,Math.sin(o)).multiplyScalar((.8+Math.random()*1.6)*n);this.scene.add(r),this.ps.push({o:r,v:l,life:0,max:.6+Math.random()*.5,grav:5,s0:a})}}hearts(t,e=4){for(let n=0;n<e;n++){const i=new yr(this.heartMat),r=.25+Math.random()*.15;i.scale.setScalar(r),i.position.copy(t).add(new E((Math.random()-.5)*.6,Math.random()*.3,(Math.random()-.5)*.6)),this.scene.add(i),this.ps.push({o:i,v:new E((Math.random()-.5)*.3,.9+Math.random()*.5,0),life:0,max:1.3,grav:-.2,s0:r})}}update(t){for(let e=this.ps.length-1;e>=0;e--){const n=this.ps[e];n.life+=t,n.v.y-=n.grav*t,n.o.position.addScaledVector(n.v,t),n.o.position.y<.02&&n.grav>0&&(n.o.position.y=.02,n.v.multiplyScalar(.5));const i=1-n.life/n.max;n.fade?(n.o.scale.setScalar(n.s0+(1-i)*.5),n.fade.opacity=.5*Math.max(0,i)*Math.min(1,n.life*8),n.v.multiplyScalar(1-t*1.2)):n.o.scale.setScalar(n.s0*Math.max(0,i)),n.life>=n.max&&(this.scene.remove(n.o),n.fade?.dispose(),this.ps.splice(e,1))}}}function Na(s,t={}){const e=t.size??.32,n=document.createElement("canvas"),i=n.getContext("2d"),r='700 44px "Pretendard Variable", Pretendard, system-ui, sans-serif';i.font=r;const a=Math.ceil(i.measureText(s).width)+44;n.width=a,n.height=72,i.font=r,i.fillStyle=t.bg??"rgba(30,40,56,0.6)";const o=30;i.beginPath(),i.roundRect(2,4,a-4,64,o),i.fill(),i.fillStyle=t.fg??"#ffffff",i.textAlign="center",i.textBaseline="middle",i.fillText(s,a/2,38);const l=new rn(n);l.colorSpace=Ae;const c=new yr(new Is({map:l,depthWrite:!1,transparent:!0,sizeAttenuation:!t.fixed}));return c.scale.set(e*a/72,e,1),c.renderOrder=10,c}class tf{group=new jt;pos=new E;yaw=0;body=new jt;legL;legR;armL;armR;label=null;phase=0;push=0;onStep=()=>{};constructor(t,e){const n=j("#f2efe6",.95),i=j("#ffd9bf",.8),r=j("#2a2d36",.8),a=(g,p)=>{const b=new ae(g,p);return b.castShadow=!0,b},o=a(new ar(.27,.28,4,10),n);o.position.y=.56,o.scale.set(1,1,.92),this.body.add(o);const l=a(new ft(.03,.42,.02),j("#c9c3b5",.6));l.position.set(0,.56,.255),this.body.add(l);const c=a(new we(.31,2),i);c.position.y=1.08,this.body.add(c);const h=a(new Le(.325,12,6,0,Math.PI*2,0,Math.PI/2),j(e,.95));h.position.y=1.12,this.body.add(h);const u=a(new zt(.33,.33,.09,14),j("#"+new Ht(e).lerp(new Ht("#fff"),.3).getHexString(),.95));u.position.y=1.15,this.body.add(u);const f=a(new we(.09,1),j("#fbfaf5",1));f.position.y=1.47,this.body.add(f);for(const g of[-1,1]){const p=a(new Le(.035,8,6),r);p.position.set(g*.1,1.05,.285),this.body.add(p);const b=a(new Ga(.05,10),j("#ff9e9e",1));b.position.set(g*.17,.99,.27),b.rotation.y=g*.45,this.body.add(b)}const d=a(new Cn(.2,.065,6,14).rotateX(Math.PI/2),j(e,1));d.position.y=.84,this.body.add(d);const m=new ar(.085,.14,3,8).translate(0,-.12,0);this.legL=a(m,r),this.legR=a(m,r),this.legL.position.set(-.11,.27,0),this.legR.position.set(.11,.27,0);const _=new ar(.07,.2,3,8).translate(0,-.15,0);this.armL=a(_,n),this.armR=a(_,n),this.armL.position.set(-.3,.72,0),this.armR.position.set(.3,.72,0),this.armL.rotation.z=-.25,this.armR.rotation.z=.25,this.body.add(this.legL,this.legR,this.armL,this.armR),this.group.add(this.body),this.setName(t)}setName(t){this.label&&(this.group.remove(this.label),this.label.material.map?.dispose(),this.label.material.dispose()),this.label=Na(t,{size:.042,fixed:!0}),this.label.position.y=1.85,this.group.add(this.label)}setLabelVisible(t){this.label&&(this.label.visible=t)}animate(t,e,n){if(this.push+=((n?1:0)-this.push)*Math.min(1,t*8),e>.05){const a=Math.sin(this.phase);this.phase+=t*(5+e*2.6);const o=Math.sin(this.phase);Math.sign(a)!==Math.sign(o)&&this.onStep(o>0?1:-1)}else this.phase+=(Math.round(this.phase/Math.PI)*Math.PI-this.phase)*Math.min(1,t*10);const i=Math.sin(this.phase)*Math.min(1,e/2);this.legL.rotation.x=i*.7,this.legR.rotation.x=-i*.7;const r=i*.6*(1-this.push);this.armL.rotation.x=-r-this.push*1.35,this.armR.rotation.x=r-this.push*1.35,this.body.position.y=Math.abs(Math.sin(this.phase))*.05*Math.min(1,e),this.body.rotation.x=this.push*.18,this.group.position.copy(this.pos),this.group.rotation.y=this.yaw}}class Ny{constructor(t,e){this.scene=t,this.state=e,this.model=new tf(e.name,e.hat),this.model.pos.set(e.x,0,e.z),this.model.yaw=e.yaw,this.lastPos.copy(this.model.pos),t.add(this.model.group)}scene;model;state;ball=null;ballQ=new dn;bubble=null;bubbleT=0;lastPos=new E;breathT=1+Math.random()*3;rollLevel=0;get ballPos(){return this.ball?this.ball.position:null}get ballR(){return this.state.ball?.r??0}react(t){this.clearBubble(),this.bubble=Na(t,{size:.36,bg:"rgba(255,255,255,0.94)",fg:"#1e2838"}),this.bubble.position.y=2.5,this.model.group.add(this.bubble),this.bubbleT=2.4}clearBubble(){this.bubble&&(this.model.group.remove(this.bubble),this.bubble.material.map?.dispose(),this.bubble.material.dispose(),this.bubble=null)}update(t,e){const n=this.state,i=1-Math.exp(-t*10),r=new E(n.x,0,n.z);r.distanceTo(this.model.pos)>6?this.model.pos.copy(r):this.model.pos.lerp(r,i);let a=n.yaw-this.model.yaw;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;this.model.yaw+=a*i;const o=this.model.pos.distanceTo(this.lastPos)/Math.max(t,1e-4);this.lastPos.copy(this.model.pos);const l=n.mode==="rolling"||n.mode==="helping";if(this.model.animate(t,o,l),n.ball){this.ball||(this.ball=new ae(Cc("white"),Rc),this.ball.castShadow=this.ball.receiveShadow=!0,this.ball.position.set(n.ball.x,n.ball.r*.86,n.ball.z),this.ballQ.fromArray(n.ball.q),this.ball.quaternion.copy(this.ballQ),this.scene.add(this.ball));const c=this.ball.position.clone();this.ball.position.x+=(n.ball.x-this.ball.position.x)*i,this.ball.position.z+=(n.ball.z-this.ball.position.z)*i,this.ball.position.y=n.ball.r*.86;const h=this.ball.scale.x;this.ball.scale.setScalar(h+(n.ball.r-h)*i),this.ballQ.fromArray(n.ball.q),this.ball.quaternion.slerp(this.ballQ,i);const u=Math.hypot(this.ball.position.x-c.x,this.ball.position.z-c.z);this.rollLevel=Math.min(1,u/Math.max(t,1e-4)/2.5),u>.002&&e(this.ball.position.x,this.ball.position.z,n.ball.r,u)}else this.rollLevel=0,this.ball&&(this.scene.remove(this.ball),this.ball=null);this.bubble&&(this.bubbleT-=t,this.bubble.position.y=2.5+Math.max(0,.3-(2.4-this.bubbleT)),this.bubbleT<=0&&this.clearBubble())}dispose(){this.clearBubble(),this.scene.remove(this.model.group),this.ball&&this.scene.remove(this.ball)}}const kt=45,En=3,bs=8,Ie=384;let ke=2048,Qn=ke/(kt*2),Ln=Qn/17;function Yl(s,t){return Math.abs(s)<En||Math.abs(t)<En||Math.hypot(s,t)<bs}class Oy{snow=new Float32Array(Ie*Ie).fill(1);mask=new Uint8Array(Ie*Ie).fill(1);texture;canvas=document.createElement("canvas");ctx;base=document.createElement("canvas");regenT=0;dirty=!1;uploadT=0;constructor(t=!1){ke=t?1024:2048,Qn=ke/(kt*2),Ln=Qn/17,this.canvas.width=this.canvas.height=ke,this.base.width=this.base.height=ke,this.ctx=this.canvas.getContext("2d"),this.drawBase(),this.ctx.drawImage(this.base,0,0);for(let e=0;e<Ie;e++)for(let n=0;n<Ie;n++){const i=(n+.5)/Ie*kt*2-kt,r=(e+.5)/Ie*kt*2-kt;Yl(i,r)&&(this.mask[e*Ie+n]=0,this.snow[e*Ie+n]=0)}this.texture=new rn(this.canvas),this.texture.colorSpace=Ae,this.texture.anisotropy=8}drawBase(){const t=this.base.getContext("2d");t.fillStyle="#f5f8fd",t.fillRect(0,0,ke,ke);for(let o=0;o<2e4;o++){const l=Math.random()*ke,c=Math.random()*ke,h=(Math.random()*3+.5)*Ln;t.fillStyle=Math.random()<.5?"rgba(200,214,235,0.25)":"rgba(255,255,255,0.7)",t.beginPath(),t.arc(l,c,h,0,Math.PI*2),t.fill()}const e=document.createElement("canvas");e.width=e.height=16;const n=e.getContext("2d");n.fillStyle="#b9b3ab",n.fillRect(0,0,16,16),n.fillStyle="#c4beb5",n.fillRect(0,0,8,8),n.fillRect(8,8,8,8),n.strokeStyle="rgba(120,112,104,0.45)",n.lineWidth=1,n.strokeRect(.5,.5,8,8),n.strokeRect(8.5,8.5,8,8);const i=ke/2,r=En*Qn,a=t.createPattern(e,"repeat");a.setTransform(new DOMMatrix().scale(Ln*1.15)),t.fillStyle=a,t.fillRect(i-r,0,r*2,ke),t.fillRect(0,i-r,ke,r*2),t.beginPath(),t.arc(i,i,bs*Qn,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(150,140,128,0.9)",t.lineWidth=5*Ln,t.beginPath(),t.arc(i,i,(bs-.25)*Qn,0,Math.PI*2),t.stroke(),t.lineWidth=2*Ln,t.beginPath(),t.arc(i,i,4*Qn,0,Math.PI*2),t.stroke();for(let o=0;o<4200;o++){const l=Math.random()*ke,c=Math.random()<.5?-1:1,h=i+c*(r-Math.random()*Math.random()*14*Ln),u=Math.random()<.5,f=u?l:h,d=u?h:l,m=(f/ke-.5)*kt*2,_=(d/ke-.5)*kt*2;Math.hypot(m,_)<bs-.4||(t.fillStyle="rgba(246,249,253,0.85)",t.beginPath(),t.arc(f,d,(Math.random()*5+2)*Ln,0,Math.PI*2),t.fill())}for(let o=0;o<16e3;o++){const l=Math.random()*kt*2-kt,c=Math.random()*kt*2-kt;Yl(l,c)&&(t.fillStyle="rgba(250,252,255,0.5)",t.beginPath(),t.arc((l/(kt*2)+.5)*ke,(c/(kt*2)+.5)*ke,(Math.random()*3+.8)*Ln,0,Math.PI*2),t.fill())}}cell(t,e){const n=Math.floor((t+kt)/(kt*2)*Ie),i=Math.floor((e+kt)/(kt*2)*Ie);return n<0||i<0||n>=Ie||i>=Ie?-1:i*Ie+n}sample(t,e){const n=this.cell(t,e);return n<0?0:this.snow[n]}dig(t,e,n,i){const r=Math.max(1,Math.ceil(n/(kt*2)*Ie)),a=Math.floor((t+kt)/(kt*2)*Ie),o=Math.floor((e+kt)/(kt*2)*Ie);let l=0,c=0;for(let d=o-r;d<=o+r;d++)for(let m=a-r;m<=a+r;m++){if(m<0||d<0||m>=Ie||d>=Ie||(m-a)**2+(d-o)**2>r*r)continue;const g=d*Ie+m,p=Math.min(this.snow[g],i);this.snow[g]-=p,l+=p,c++}const[h,u]=this.toPx(t,e),f=this.ctx.createRadialGradient(h,u,0,h,u,n*Qn);return f.addColorStop(0,`rgba(150,158,172,${.2*i*4})`),f.addColorStop(.7,`rgba(170,178,192,${.14*i*4})`),f.addColorStop(1,"rgba(190,198,212,0)"),this.ctx.fillStyle=f,this.ctx.beginPath(),this.ctx.arc(h,u,n*Qn,0,Math.PI*2),this.ctx.fill(),this.dirty=!0,c?l/c/i:0}footprint(t,e,n,i){if(this.sample(t,e)<.2)return;const[r,a]=this.toPx(t+Math.cos(n)*.1*i,e-Math.sin(n)*.1*i);this.ctx.save(),this.ctx.translate(r,a),this.ctx.rotate(-n),this.ctx.fillStyle="rgba(160,172,192,0.35)",this.ctx.beginPath(),this.ctx.ellipse(0,0,1.6*Ln,2.6*Ln,0,0,Math.PI*2),this.ctx.fill(),this.ctx.restore(),this.dirty=!0}toPx(t,e){return[(t+kt)/(kt*2)*ke,(e+kt)/(kt*2)*ke]}update(t){if(this.regenT+=t,this.regenT>1.2){this.regenT=0,this.ctx.globalAlpha=.035,this.ctx.drawImage(this.base,0,0),this.ctx.globalAlpha=1;for(let e=0;e<this.snow.length;e++)this.mask[e]&&(this.snow[e]=Math.min(1,this.snow[e]+.035));this.dirty=!0}this.uploadT+=t,this.dirty&&this.uploadT>1/15&&(this.texture.needsUpdate=!0,this.dirty=!1,this.uploadT=0)}}const je={facades:[],warm:Vi(new qe({color:"#f3d9a4",roughness:.5,emissive:"#ffb95e",emissiveIntensity:.3,flatShading:!0})),bulbs:[]},yn=()=>j("#f4f7fc",1),Tn='"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif';function Tt(s,t,e=!0){const n=new ae(s,t);return n.castShadow=e,n.receiveShadow=!0,n}function Ss(s){const t=new rn(s);return t.colorSpace=Ae,t.anisotropy=4,t}function Es(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}const _u=["약국","화장품","환전","노래방","분식","카페","칼국수","호떡","안경","사진관","꽃집","만화방","빵집","치킨","문구","서점","떡볶이","설렁탕","당구장","양말","군밤","만두","찻집","레코드","우동","돈까스","미용실","한복","기념품","젤리"],la=[["#d4553f","#ffffff"],["#1f3b73","#ffe9a8"],["#f2c230","#2a2118"],["#2f6b4f","#ffffff"],["#ffffff","#d4553f"],["#22252d","#ffd166"],["#e98aa6","#ffffff"],["#f08a2c","#ffffff"],["#3a8fb7","#ffffff"]],vu=["#d9cfc2","#c9c4bd","#e2d6c4","#bfb8b0","#d3c3b0","#c4ccd4","#b9a898","#e6dfd4","#a9a39c"];function Fy(s,t,e,n){const i=new jt,r=26,a=Math.round(s*r),o=Math.round(t*r),[l,c]=Es(a,o),[h,u]=Es(a,o),f=vu[Math.floor(n()*vu.length)];c.fillStyle=f,c.fillRect(0,0,a,o),u.fillStyle="#000",u.fillRect(0,0,a,o),c.strokeStyle="rgba(0,0,0,0.06)",c.lineWidth=1;for(let C=0;C<o;C+=9)c.beginPath(),c.moveTo(0,C),c.lineTo(a,C),c.stroke();const d=C=>{C(c,!1),C(u,!0)},m=C=>o-C*r,_=3.1,g=["#ffe1a6","#ffd38a","#fff0cf","#ffe8c0"][Math.floor(n()*4)];d(C=>{C.fillStyle=g,C.fillRect(8,m(_-.3),a-16,(_-.55)*r)}),c.fillStyle="rgba(60,45,30,0.85)";const p=Math.max(2,Math.round(s/2.4));for(let C=0;C<=p;C++)c.fillRect(8+(a-16)/p*C-2,m(_-.3),4,(_-.55)*r);u.fillStyle="#000";for(let C=0;C<=p;C++)u.fillRect(8+(a-16)/p*C-2,m(_-.3),4,(_-.55)*r);c.fillStyle="rgba(120,80,40,0.35)",c.fillRect(8,m(1),a-16,.75*r),u.fillStyle="rgba(0,0,0,0.35)",u.fillRect(8,m(1),a-16,.75*r),c.fillStyle="#5a5148",c.fillRect(0,m(.25),a,.25*r);const b=(C,U,B,G=6,z=a-12)=>{const[Y,Q]=la[Math.floor(n()*la.length)];d(H=>{H.fillStyle=Y,H.fillRect(G,U,z,B),H.fillStyle=Q,H.textAlign="center",H.textBaseline="middle";let lt=B*.74;H.font=`900 ${lt}px ${Tn}`;const gt=H.measureText(C).width;gt>z*.84&&(lt*=z*.84/gt,H.font=`900 ${lt}px ${Tn}`),H.fillText(C,G+z/2,U+B/2+lt*.04)})},M=()=>_u[Math.floor(n()*_u.length)];b(M(),m(_+1.15),1.15*r);const v=Math.max(1,Math.floor((t-_-1.6)/2.9)),R=Math.max(2,Math.round(s/2.1));for(let C=0;C<v;C++){const U=_+1.6+C*2.9;if(n()<.3&&C<2){b(`${C+2}층 ${M()}`,m(U+1.9),1.5*r,10,a-20);continue}for(let B=0;B<R;B++){const G=(a-20)/R,z=10+G*B+G*.14,Y=m(U+1.9);c.fillStyle="rgba(70,88,112,0.75)",c.fillRect(z,Y,G*.72,1.5*r),c.fillStyle="rgba(255,255,255,0.5)",c.fillRect(z,Y+1.5*r,G*.72,3),n()<.5&&(u.fillStyle=n()<.75?"#ffcf86":"#d4e6ff",u.fillRect(z,Y,G*.72,1.5*r))}}const P=Vi(new qe({map:Ss(l),emissiveMap:Ss(h),emissive:"#ffffff",emissiveIntensity:.2,roughness:.85}));je.facades.push(P);const L=j(f,.9);i.add(Tt(new ft(s,t,e).translate(0,t/2,-e/2-.02),L)),i.add(Tt(new Xe(s,t).translate(0,t/2,0),P,!1)),i.add(Tt(new ft(s+.2,.3,e+.2).translate(0,t+.15,-e/2),yn(),!1));const I=j(["#b8433a","#2f5d86","#3f6b52","#c98a2b","#6b4a8a"][Math.floor(n()*5)],.9),w=Tt(new ft(s-.4,.12,1.1).translate(0,0,.5),I);w.position.y=_+.05,w.rotation.x=.28,i.add(w);const y=Tt(new ft(s-.5,.1,1).translate(0,.1,.48),yn(),!1);if(y.position.y=_+.05,y.rotation.x=.28,i.add(y),t>9&&n()<.75){const C=M(),U=Math.min(t-_-2.4,1+C.length*1.05),[B,G]=Es(64,Math.round(64*U/.9)),[z,Y]=la[Math.floor(n()*la.length)];G.fillStyle=z,G.fillRect(0,0,B.width,B.height),G.fillStyle=Y,G.textAlign="center",G.textBaseline="middle",G.font=`900 46px ${Tn}`,[...C].forEach((bt,Wt)=>G.fillText(bt,32,B.height/C.length*(Wt+.5)+2));const Q=Ss(B),H=Vi(new qe({map:Q,emissiveMap:Q,emissive:"#ffffff",emissiveIntensity:.2,roughness:.6}));je.facades.push(H);const lt=j("#2c2f36",.7),gt=new jt;gt.add(Tt(new ft(.2,U,.9),lt,!1));for(const bt of[-1,1])gt.add(Tt(new Xe(.9,U).rotateY(bt*Math.PI/2).translate(bt*.105,0,0),H,!1));gt.position.set((n()<.5?-1:1)*(s/2-.5),_+1.6+U/2,.62),i.add(gt)}return i}function ky(s,t){const e=new jt,n=j("#b9bec6",.4,.5),i=j("#8a5f3e",.9);e.add(Tt(new ft(2.3,.85,1.2).translate(0,.55,0),i)),e.add(Tt(new ft(2.4,.08,1.3).translate(0,1,0),n));for(const f of[-.9,.9])e.add(Tt(new zt(.2,.2,.1,10).rotateZ(Math.PI/2).translate(f,.2,.55),j("#2a2d36",.8)));for(const f of[-1.1,1.1])for(const d of[-.6,.6])e.add(Tt(new zt(.03,.03,1.5,5).translate(f,1.75,d),n));const r=j(t,.9),a=Tt(new be(1.95,.7,4).rotateY(Math.PI/4).scale(1,1,.68).translate(0,2.85,0),r);e.add(a),e.add(Tt(new be(1.6,.45,4).rotateY(Math.PI/4).scale(1,1,.68).translate(0,3.08,0),yn(),!1)),e.add(Tt(new ft(2.7,.35,.05).translate(0,2.4,.9),r,!1));const[o,l]=Es(256,64);l.fillStyle="#fff6e4",l.fillRect(0,0,256,64),l.fillStyle="#b8332a",l.font=`900 44px ${Tn}`,l.textAlign="center",l.textBaseline="middle",l.fillText(s,128,34);const c=Ss(o),h=new qe({map:c,emissiveMap:c,emissive:"#ffffff",emissiveIntensity:.2,roughness:.9});je.facades.push(h);const u=new ae(new Xe(1.5,.38),h);u.position.set(0,2.4,.93),e.add(u);for(const f of[-.7,0,.7])e.add(Tt(new Le(.09,6,5).translate(f,2.3,.2),je.warm,!1));return e.add(Tt(new zt(.32,.32,.3,10).translate(-.6,1.19,0),n)),e.add(Tt(new ft(.9,.12,.6).translate(.55,1.1,0),j("#3a3d44",.6,.3))),e}function By(s){const t=new jt;t.add(Tt(new zt(1.5,1.7,.7,10).translate(0,.35,0),j("#8c2f2a",.8))),t.add(Tt(new zt(1.55,1.55,.12,10).translate(0,.76,0),yn(),!1)),t.add(Tt(new zt(.3,.4,1.4,6).translate(0,1.3,0),j("#6b4a33",.9)));const e=["#255a40","#2d6a4a","#225238"],n=6,i=[];for(let u=0;u<n;u++){const f=u/(n-1),d=3.3-f*2.5,m=2.4-f*.7,_=1.6+u*1.25,g=Tt(new be(d,m,9).translate(0,m/2,0),j(e[u%3],.95));g.position.y=_,g.rotation.y=s()*3,t.add(g);const p=Tt(new be(d*.62,m*.5,9).translate(0,m*.5/2,0),yn(),!1);p.position.y=_+m*.52,p.rotation.y=g.rotation.y,t.add(p);const b=Math.round(d*5);for(let M=0;M<b;M++){const v=M/b*Math.PI*2+u,R=.12+s()*.3;i.push([Math.cos(v)*d*(1-R)*1.02,_+m*R,Math.sin(v)*d*(1-R)*1.02])}}const r=["#ffd27a","#ff6f61","#7fd0ff","#fff2c9","#ffd27a"],a=new si({color:"#ffffff"});je.bulbs.push(a);const o=new ws(new Le(.11,6,5),a,i.length),l=new Ce;i.forEach((u,f)=>{l.position.set(u[0],u[1],u[2]),l.updateMatrix(),o.setMatrixAt(f,l.matrix),o.setColorAt(f,new Ht(r[f%r.length]))}),t.add(o);const c=new ae(new Xa(.5,0).scale(1,1.3,.5),new si({color:"#ffe27a"}));c.position.y=1.6+(n-1)*1.25+2,c.name="tree-star",t.add(c);const h=["#d4553f","#2f6b4f","#f2c230","#3a8fb7","#e98aa6"];for(let u=0;u<7;u++){const f=u/7*Math.PI*2+.3,d=.35+s()*.3,m=Tt(new ft(d,d*.8,d).translate(0,d*.4,0),j(h[u%h.length],.8));m.position.set(Math.cos(f)*1.15,.78,Math.sin(f)*1.15),m.rotation.y=s()*3,t.add(m)}return t}function zy(){const s=new jt,t=j("#a8573f",.95),e=j("#8f4936",.95),n=j("#bdb5aa",.9),i=j("#565c66",.8),r=je.warm,a=(h,u,f)=>{const d=new Mc;return d.moveTo(-h/2,0),d.lineTo(h/2,0),d.lineTo(0,u),d.closePath(),new Wa(d,{depth:f,bevelEnabled:!1})};s.add(Tt(new ft(17,.8,30).translate(0,.4,-6),n)),s.add(Tt(new ft(11,.4,3).translate(0,.2,10.2),n)),s.add(Tt(new ft(7.6,11,22).translate(0,6.3,-8),t));const o=Tt(a(8.4,3.6,22.4),i);o.position.set(0,11.8,-19.2),s.add(o);const l=Tt(a(7.2,3.1,22.6),yn(),!1);l.position.set(0,12.5,-19.3),s.add(l);for(const h of[-1,1]){s.add(Tt(new ft(3.4,5.6,20).translate(h*5.4,3.6,-8),e));const u=Tt(new ft(3.8,.3,20.4),yn(),!1);u.position.set(h*5.5,6.75,-8),u.rotation.z=-h*.38,s.add(u);for(let f=0;f<6;f++){const d=-16.5+f*3.3;s.add(Tt(new ft(.12,2.4,.9).translate(h*7.13,3.7,d),r,!1)),s.add(Tt(new ft(.12,2.6,1).translate(h*3.83,9.2,d),r,!1)),s.add(Tt(new ft(.7,6.4,.7).translate(h*7.3,3.6,d+1.65),t))}}s.add(Tt(new ft(5,17,5).translate(0,9.3,5.4),t));for(const h of[-1,1])for(const u of[-1,1])s.add(Tt(new ft(.8,18.4,.8).translate(h*2.4,10,5.4+u*2.4),e));s.add(Tt(new ft(5.3,.4,5.3).translate(0,12.2,5.4),n)),s.add(Tt(new ft(5.3,.4,5.3).translate(0,17.8,5.4),n)),s.add(Tt(new ft(2.2,3.6,.2).translate(0,2.6,7.95),j("#3a2a22",.8))),s.add(Tt(new be(1.35,1.3,4).rotateY(Math.PI/4).scale(1,1,.1).translate(0,5,7.95),j("#3a2a22",.8))),s.add(Tt(new zt(1.25,1.25,.15,12).rotateX(Math.PI/2).translate(0,8.4,7.95),r,!1)),s.add(Tt(new Cn(1.3,.14,5,12).translate(0,8.4,7.98),n)),s.add(Tt(new zt(.85,.85,.12,14).rotateX(Math.PI/2).translate(0,15,7.95),j("#f5f1e6",.6)));for(const[h,u,f]of[[0,7.95,0],[0,2.85,0],[2.55,5.4,Math.PI/2],[-2.55,5.4,Math.PI/2]])for(const d of[-.8,.8]){const m=Tt(new ft(.9,2.6,.12),r,!1);m.position.set(h+(f?0:d),20,u+(f?d:0)),m.rotation.y=f,s.add(m)}s.add(Tt(new ft(5,4.2,5).translate(0,20,5.4),t)),s.add(Tt(new ft(5.4,.4,5.4).translate(0,22.2,5.4),n));for(const h of[-1,1])for(const u of[-1,1])s.add(Tt(new be(.55,2.6,5).translate(h*2.3,23.7,5.4+u*2.3),i));s.add(Tt(new be(2.7,11,8).translate(0,27.9,5.4),j("#66736f",.7))),s.add(Tt(new be(1.5,5,8).translate(0,31.2,5.4),yn(),!1));const c=j("#e9e4d6",.5,.3);return s.add(Tt(new ft(.16,2.2,.16).translate(0,34.6,5.4),c,!1)),s.add(Tt(new ft(1.1,.16,.16).translate(0,34.9,5.4),c,!1)),s}function xu(s){const t=new jt,e=j("#2f3540",.5,.4);for(const l of[-1,1])t.add(Tt(new zt(.22,.3,5.6,8).translate(l*4.4,2.8,0),e)),t.add(Tt(new Le(.3,8,6).translate(l*4.4,5.75,0),je.warm,!1));const[n,i]=Es(512,96);i.fillStyle="#b8332a",i.fillRect(0,0,512,96),i.strokeStyle="#ffe9a8",i.lineWidth=5,i.strokeRect(7,7,498,82),i.fillStyle="#fff6e4",i.font=`900 58px ${Tn}`,i.textAlign="center",i.textBaseline="middle",i.fillText(s,256,51);const r=Ss(n),a=Vi(new qe({map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.2,roughness:.7}));je.facades.push(a);const o=Tt(new ft(8.8,1.5,.3),[e,e,e,e,a,a]);return o.position.y=5,t.add(o),t.add(Tt(new ft(9,.16,.5).translate(0,5.83,0),yn(),!1)),t}function Hy(){const s=new jt,t=j("#e3d8c4",.9),e=j("#cfc4b0",.9);s.add(Tt(new ft(20,11,9).translate(0,5.5,-4.5),t)),s.add(Tt(new ft(21,.7,9.6).translate(0,11.2,-4.5),e)),s.add(Tt(new ft(21.2,.3,9.8).translate(0,11.7,-4.5),yn(),!1));for(let n=0;n<6;n++){const i=-8.5+n*3.4;s.add(Tt(new ft(.9,9.6,.5).translate(i,5.2,.2),e)),n<5&&(s.add(Tt(new ft(1.7,4.2,.12).translate(i+1.7,6.6,.05),je.warm,!1)),s.add(Tt(new ft(1.7,2.6,.12).translate(i+1.7,1.6,.05),n===2?j("#3a2a22",.8):je.warm,!1)))}return s.add(Tt(new ft(6,.25,2.2).translate(0,3.3,1.2),j("#7a2f2a",.8))),s.add(Tt(new ft(6.1,.14,2.3).translate(0,3.5,1.2),yn(),!1)),s}class Vy{group=new jt;c;x;t;flakes=[];time=0;acc=0;top=null;constructor(){const t=this.group;t.add(Tt(new ft(30,21,10).translate(0,10.5,-5),j("#d8d0c4",.9))),t.add(Tt(new ft(31,.8,10.6).translate(0,21.3,-5),j("#bfb6a8",.9))),t.add(Tt(new ft(31.2,.3,10.8).translate(0,21.85,-5),yn(),!1));for(let n=0;n<7;n++)t.add(Tt(new ft(2.6,3.4,.15).translate(-12.3+n*4.1,2.2,.03),je.warm,!1));[this.c,this.x]=Es(384,224),this.t=Ss(this.c);for(let n=0;n<70;n++)this.flakes.push(Math.random()*384,Math.random()*224,.6+Math.random()*1.6);const e=new ae(new Xe(26,15),new si({map:this.t,toneMapped:!1}));e.position.set(0,12.6,.08),t.add(e),t.add(Tt(new ft(26.8,15.8,.2).translate(0,12.6,-.05),j("#22252d",.6))),this.draw()}update(t){this.time+=t,this.acc+=t,!(this.acc<1/12)&&(this.acc=0,this.draw())}draw(){const{x:t,c:e}=this,n=t.createLinearGradient(0,0,0,e.height);n.addColorStop(0,"#0e1a3d"),n.addColorStop(1,"#3a2a5c"),t.fillStyle=n,t.fillRect(0,0,e.width,e.height),t.fillStyle="#e9effa",t.beginPath(),t.ellipse(120,250,260,70,0,0,Math.PI*2),t.ellipse(320,262,220,70,0,0,Math.PI*2),t.fill();const i=Math.sin(this.time*1.6)*2;t.fillStyle="#ffffff",t.beginPath(),t.arc(292,172,26,0,Math.PI*2),t.arc(292,136+i,18,0,Math.PI*2),t.fill(),t.fillStyle="#f08a2c",t.fillRect(292,134+i,14,4),t.fillStyle="#22252d",t.fillRect(284,128+i,4,4),t.fillRect(296,128+i,4,4),t.textAlign="left",t.textBaseline="middle";const r=this.top&&this.time%14>7?this.top:null;if(r){t.font=`700 22px ${Tn}`,t.fillStyle="#ffd98a",t.fillText("지금 가장 멋진 눈사람",34,52),t.fillStyle="#fff6e4";let a=50;t.font=`900 ${a}px ${Tn}`;const o=t.measureText(r.name).width;o>225&&(a*=225/o,t.font=`900 ${a}px ${Tn}`),t.fillText(r.name,34,98),t.font=`700 22px ${Tn}`,t.fillStyle="rgba(255,246,228,0.85)",t.fillText(`${r.maker}  멋져요 ${r.pets}`,36,142)}else t.fillStyle="#fff6e4",t.font=`900 62px ${Tn}`,t.fillText("첫눈",34,84),t.font=`700 26px ${Tn}`,t.fillStyle="#ffd98a",t.fillText("오는 날, 명동",38,134);t.fillStyle="rgba(255,255,255,0.9)";for(let a=0;a<this.flakes.length;a+=3)this.flakes[a+1]+=this.flakes[a+2]*2.2,this.flakes[a]+=Math.sin(this.time+a)*.6,this.flakes[a+1]>e.height&&(this.flakes[a+1]=-4),t.beginPath(),t.arc(this.flakes[a],this.flakes[a+1],this.flakes[a+2]*1.3,0,Math.PI*2),t.fill();this.t.needsUpdate=!0}}function Gy(s,t,e,n){const i=[];for(let r=0;r<=n;r++){const a=r/n,o=s.clone().lerp(t,a);o.y-=Math.sin(a*Math.PI)*e,i.push(o)}return i}const Gi=()=>j("#f4f7fc",1);function se(s,t,e=!0){const n=new ae(s,t);return n.castShadow=e,n.receiveShadow=!0,n}function Wy(){const s=new jt,t=j("#c8382e",.6);return s.add(se(new zt(.1,.14,.7,8).translate(0,.35,0),j("#2f3540",.6))),s.add(se(new ft(.62,.7,.5).translate(0,1.05,0),t)),s.add(se(new zt(.31,.31,.5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).translate(0,1.4,0),t)),s.add(se(new ft(.4,.05,.02).translate(0,1.2,.26),j("#2a1a18",.8),!1)),s.add(se(new ft(.66,.1,.54).translate(0,1.74,0),Gi(),!1)),s}function Xy(s){const t=new jt;t.add(se(new ft(1.1,1.9,.8).translate(0,.95,0),j(s,.5,.2))),t.add(se(new ft(.86,1,.05).translate(-.02,1.25,.4),je.warm,!1));const e=["#d4553f","#f2c230","#3a8fb7","#2f6b4f","#ffffff","#f08a2c"];for(let n=0;n<12;n++)t.add(se(new ft(.1,.2,.03).translate(-.36+n%6*.135,1.5-Math.floor(n/6)*.42,.43),j(e[n%6],.5),!1));return t.add(se(new ft(.7,.18,.05).translate(0,.35,.4),j("#22252d",.6),!1)),t.add(se(new ft(1.16,.14,.86).translate(0,1.97,0),Gi(),!1)),t}function qy(s){const t=new jt,e=j(s,.5,.3),n=j("#22252d",.8);for(const r of[-.5,.5])t.add(se(new Cn(.32,.035,5,14).translate(r,.35,0),n));const i=(r,a,o,l,c=e)=>{const h=Math.hypot(o-r,l-a),u=se(new zt(.025,.025,h,5),c);u.position.set((r+o)/2,(a+l)/2,0),u.rotation.z=Math.atan2(l-a,o-r)-Math.PI/2,t.add(u)};return i(-.5,.35,-.15,.78),i(-.15,.78,.38,.78),i(-.5,.35,.05,.35),i(.05,.35,.38,.78),i(.05,.35,-.15,.78),i(.5,.35,.38,.95),t.add(se(new ft(.05,.04,.46).translate(.38,.97,0),n)),t.add(se(new ft(.24,.06,.12).translate(-.17,.84,0),n)),t.add(se(new ft(.26,.05,.14).translate(-.17,.9,0),Gi(),!1)),t.add(se(new ft(.32,.22,.3).translate(.62,.86,0),j("#8a6a4a",.9))),t.add(se(new ft(.3,.08,.28).translate(.62,.98,0),Gi(),!1)),t.rotation.z=.06,t}function Yy(){const s=new jt;return s.add(se(new zt(.34,.26,.5,8).translate(0,.25,0),j("#9a6a4c",.9))),s.add(se(new be(.42,1,7).translate(0,1,0),j("#2d6a4a",.95))),s.add(se(new be(.26,.5,7).translate(0,1.32,0),Gi(),!1)),s.add(se(new zt(.33,.33,.06,8).translate(0,.52,0),Gi(),!1)),s}function $y(s){const t=new jt,e=document.createElement("canvas");e.width=128,e.height=192;const n=e.getContext("2d");n.fillStyle="#2c3a33",n.fillRect(0,0,128,192),n.strokeStyle="#9a6a4c",n.lineWidth=10,n.strokeRect(5,5,118,182),n.fillStyle="#f5f1e4",n.textAlign="center",n.textBaseline="middle",n.font='800 30px "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif',s.split(`
`).forEach((a,o,l)=>n.fillText(a,64,96+(o-(l.length-1)/2)*40));const i=new rn(e);i.colorSpace=Ae;const r=new qe({map:i,roughness:.9});for(const a of[-1,1]){const o=new ae(new Xe(.6,.9),r);o.position.set(0,.5,a*.14),o.rotation.x=-a*.28,a<0&&(o.rotation.y=Math.PI),o.castShadow=!0,t.add(o)}return t.add(se(new ft(.62,.05,.1).translate(0,.96,0),Gi(),!1)),t}class jy{group=new jt;head=new jt;tail;t=Math.random()*10;constructor(t="#e2964a"){const e=j(t,.95),n=j("#f6ead8",.95);this.group.add(se(new Le(.2,8,6).scale(1,.85,1.35).translate(0,.17,0),e)),this.group.add(se(new Le(.12,6,5).scale(1,.8,1).translate(0,.12,.2),n)),this.head.add(se(new Le(.15,8,6).scale(1.1,.95,1),e));for(const i of[-1,1])this.head.add(se(new be(.055,.11,4).translate(i*.09,.15,0),e)),this.head.add(se(new Le(.02,5,4).translate(i*.06,.02,.135),j("#22252d",.4),!1));this.head.add(se(new Le(.018,5,4).translate(0,-.03,.15),j("#e98aa6",.6),!1)),this.head.position.set(0,.4,.2),this.group.add(this.head),this.tail=se(new zt(.03,.04,.4,5).translate(0,.2,0),e),this.tail.position.set(0,.08,-.24),this.tail.rotation.x=-1.1,this.group.add(this.tail)}update(t,e){this.t+=t,this.tail.rotation.z=Math.sin(this.t*1.4)*.5;const n=this.group.worldToLocal(e.clone().setY(.4)),r=n.length()<7?De.clamp(Math.atan2(n.x,n.z),-1.3,1.3):Math.sin(this.t*.3)*.4;this.head.rotation.y+=(r-this.head.rotation.y)*Math.min(1,t*4),this.head.rotation.z=Math.sin(this.t*.7)*.05}}class Ky{constructor(t,e=6){this.spots=t;const n=j("#8a6446",.95),i=j("#e9dcc6",.95),r=j("#3a2c22",.9),a=t[0];for(let o=0;o<e;o++){const l=new jt;l.add(se(new Le(.09,6,5).scale(1,.9,1.3).translate(0,.1,0),n)),l.add(se(new Le(.07,6,5).scale(1,.8,1.1).translate(0,.07,.03),i,!1)),l.add(se(new Le(.06,6,5).translate(0,.19,.08),n)),l.add(se(new be(.018,.05,4).rotateX(Math.PI/2).translate(0,.185,.15),r,!1)),l.add(se(new ft(.03,.01,.12).translate(0,.1,-.15),r,!1));const c=[-1,1].map(u=>{const f=se(new ft(.14,.012,.1).translate(u*.07,0,0),r,!1);return f.position.set(u*.05,.13,0),f.visible=!1,l.add(f),f}),h=a.clone().add(new E((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4));l.position.copy(h),l.rotation.y=Math.random()*6,this.group.add(l),this.birds.push({o:l,wings:c,home:h,t:Math.random()*3,hop:0,fly:null})}}spots;group=new jt;birds=[];onFlush=()=>{};update(t,e){let n=null;for(const i of this.birds)if(!i.fly)for(const r of e)Math.hypot(r.x-i.o.position.x,r.z-i.o.position.z)<3.2&&(n=r);if(n){let i=this.spots[0],r=-1;for(const o of this.spots){const l=Math.min(...e.map(c=>Math.hypot(c.x-o.x,c.z-o.z)));l>r&&(r=l,i=o)}let a=!1;for(const o of this.birds){if(o.fly)continue;a=!0;const l=i.clone().add(new E((Math.random()-.5)*2.6,0,(Math.random()-.5)*2.6));o.fly={from:o.o.position.clone(),to:l,t:-Math.random()*.25,dur:1.6+o.o.position.distanceTo(l)/9}}a&&this.onFlush(this.birds[0].o.position)}for(const i of this.birds){if(i.fly){const r=i.fly;r.t+=t;const a=De.clamp(r.t/r.dur,0,1),o=a*a*(3-2*a);i.o.position.lerpVectors(r.from,r.to,o),i.o.position.y=Math.sin(Math.PI*o)*(3+r.dur),i.o.rotation.y=Math.atan2(r.to.x-r.from.x,r.to.z-r.from.z);const l=Math.sin(r.t*34)*.9;i.wings[0].visible=i.wings[1].visible=!0,i.wings[0].rotation.z=l,i.wings[1].rotation.z=-l,a>=1&&(i.fly=null,i.home.copy(r.to),i.wings[0].visible=i.wings[1].visible=!1);continue}if(i.t-=t,i.t<=0){i.t=.6+Math.random()*2.4,i.hop=.22,i.o.rotation.y+=(Math.random()-.5)*2;const r=new E(Math.sin(i.o.rotation.y),0,Math.cos(i.o.rotation.y)).multiplyScalar(.18);i.o.position.clone().add(r).distanceTo(i.home)<1.6&&i.o.position.add(r)}i.hop=Math.max(0,i.hop-t),i.o.position.y=Math.sin(i.hop/.22*Math.PI)*.07,i.o.rotation.x=i.hop>0?0:Math.max(0,Math.sin(i.t*9))*.5}}}const Zy=new Ht("#7fb6ee"),yu=new Ht("#f6e6dc"),ca={top:"#0a1230",horizon:"#2b3564",sun:"#b4c6ff",sunI:.55,sky:"#4a5a94",ground:"#aab8dc",hemiI:.72,night:1},Mu={top:"#7fb6ee",horizon:"#f6e6dc",sun:"#ffe0bd",sunI:2.3,sky:"#d6e8ff",ground:"#ffffff",hemiI:1.25,night:0},ha=[{h:0,...ca},{h:5.6,...ca},{h:6.8,top:"#5d7fc4",horizon:"#ffc4a6",sun:"#ffb78a",sunI:1.1,sky:"#b9c6ee",ground:"#ffe9de",hemiI:.9,night:.35},{h:8,top:"#8fbfee",horizon:"#ffdcc8",sun:"#ffd6ae",sunI:1.9,sky:"#d6e8ff",ground:"#ffffff",hemiI:1.15,night:0},{h:10,...Mu},{h:15.3,...Mu},{h:16.6,top:"#7d9ad6",horizon:"#ffd0a8",sun:"#ffc690",sunI:2.1,sky:"#f1ebf0",ground:"#fff6ef",hemiI:1.15,night:.05},{h:17.4,top:"#4c5fa6",horizon:"#ffae86",sun:"#ffa774",sunI:1.6,sky:"#eadbe2",ground:"#fff0e8",hemiI:1,night:.4},{h:18.4,top:"#17214b",horizon:"#5d5385",sun:"#c7b4ff",sunI:.55,sky:"#56619a",ground:"#b9bfdc",hemiI:.65,night:.9},{h:19.2,...ca},{h:24,...ca}],Jy=new Ht,Qy=new Ht;function Ks(s,t,e,n){return n.copy(Jy.set(s)).lerp(Qy.set(t),e)}function ef(){const s=new URLSearchParams(location.search).get("hour");if(s!==null&&!Number.isNaN(Number(s)))return(Number(s)%24+24)%24;const t=new Date;return(t.getUTCHours()+9+t.getUTCMinutes()/60)%24}function tM(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Be(s,t,e=!0){const n=new ae(s,t);return n.castShadow=e,n.receiveShadow=!0,n}const Tr=()=>j("#f4f7fc",1);function eM(s,t){const e=new jt;e.add(Be(new zt(.12,.18,.9,5).translate(0,.45,0),j("#6b4a33",.9)));const n=["#2f5e45","#376b4f","#2b5741"],i=3;for(let r=0;r<i;r++){const a=1.25-r*.32,o=1.35-r*.18,l=.7+r*.75,c=Be(new be(a,o,7).translate(0,o/2,0),j(n[r%3],.95));c.position.y=l,c.rotation.y=t()*3,e.add(c);const h=Be(new be(a*.72,o*.55,7).translate(0,o*.55/2,0),Tr());h.position.y=l+o*.48,h.rotation.y=c.rotation.y,e.add(h)}return e.scale.setScalar(s),e}function nM(s,t){const e=new jt,n=j("#5d4434",.95);e.add(Be(new zt(.1,.2,2.6,6).translate(0,1.3,0),n));for(let i=0;i<5;i++){const r=.9+t()*.8,a=Be(new zt(.03,.07,r,5).translate(0,r/2,0),n);a.position.y=1.4+t()*1.1,a.rotation.set((t()-.5)*.4,t()*Math.PI*2,.6+t()*.5,"YXZ"),e.add(a)}return e.scale.setScalar(s),e}function iM(){const s=new jt,t=j("#2f3540",.5,.4);s.add(Be(new zt(.06,.09,3.2,6).translate(0,1.6,0),t));const e=Be(new zt(.16,.26,.42,6).translate(0,3.35,0),sf);return s.add(e),s.add(Be(new be(.34,.25,6).translate(0,3.68,0),t)),s.add(Be(new be(.3,.12,6).translate(0,3.82,0),Tr(),!1)),s}function wu(){const s=new jt,t=j("#a8774e",.85),e=j("#33363d",.5,.4);for(let n=0;n<3;n++)s.add(Be(new ft(1.8,.06,.14).translate(0,.48,-.18+n*.18),t));for(let n=0;n<2;n++)s.add(Be(new ft(1.8,.14,.05).translate(0,.72+n*.18,-.3),t));for(const n of[-.75,.75])s.add(Be(new ft(.06,.5,.5).translate(n,.25,-.05),e));return s.add(Be(new ft(1.7,.05,.42).translate(0,.535,-.02),Tr(),!1)),s}const nf=[],sf=Vi(new qe({color:"#fff1c9",roughness:.4,emissive:"#ffd88a",emissiveIntensity:.6,flatShading:!0}));function sM(s,t,e,n,i){const r=new jt,a=document.createElement("canvas");a.width=64,a.height=128;const o=a.getContext("2d"),l=document.createElement("canvas");l.width=64,l.height=128;const c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,64,128),o.fillStyle=n,o.fillRect(0,0,64,128);for(let m=6;m<128;m+=12)for(let _=4;_<64;_+=12){const g=i()<.45;o.fillStyle="rgba(80,100,130,0.55)",o.fillRect(_,m,7,6),g&&(c.fillStyle=i()<.8?"#ffd28a":"#cfe3ff",c.fillRect(_,m,7,6))}const h=[Math.max(1,Math.round(s/5)),Math.max(1,Math.round(t/10))],u=m=>{const _=new rn(m);return _.colorSpace=Ae,_.wrapS=_.wrapT=ba,_.repeat.set(h[0],h[1]),_},f=new qe({map:u(a),emissiveMap:u(l),emissive:"#ffffff",emissiveIntensity:0,roughness:.9});nf.push(f);const d=new ae(new ft(s,t,e).translate(0,t/2,0),f);return r.add(d),r.add(Be(new ft(s+.3,.35,e+.3).translate(0,t+.17,0),Tr(),!1)),r}function rM(){const s=new jt,t=new ae(new we(1,1).scale(38,14,30),j("#5d7f6a",1));t.position.y=-2,s.add(t);const e=new ae(new we(1,1).scale(30,12.2,23),Tr());e.position.y=.4,s.add(e);const n=j("#eef0f2",.5);return s.add(Be(new zt(.9,1.4,16,8).translate(0,18,0),n,!1)),s.add(Be(new zt(3.4,2.6,3.2,10).translate(0,26.5,0),j("#d9dde3",.4))),s.add(Be(new zt(2.2,3.4,1.2,10).translate(0,28.7,0),n,!1)),s.add(Be(new zt(.25,.5,9,6).translate(0,33.5,0),j("#d0463c",.6),!1)),s}class aM{colliders=[];stalls=[];ground;sun;hemi;skyTop=Zy.clone();skyBottom=yu.clone();lampLights=[];stars;media=new Vy;cats=[];sparrows=[];pools;steam;steamBase=[];heavy=!1;flakeCount=1800;flakeSpeed=1;night=0;flakes;flakeData;t=0;constructor(t,e,n=!1){const i=tM(42),r=new ae(new Le(400,24,12),new ri({side:tn,depthWrite:!1,fog:!1,uniforms:{top:{value:this.skyTop},bottom:{value:this.skyBottom}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bottom; varying vec3 vP;
          void main(){ float h = clamp(vP.y*1.6+0.05,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0);
          #include <colorspace_fragment>
          }`}));r.renderOrder=-1,t.add(r),t.fog=new Ra(yu.clone().lerp(new Ht("#ffffff"),.2),70,240),this.hemi=new Xm("#d6e8ff","#ffffff",1.25),t.add(this.hemi),this.sun=new $m("#ffe0bd",2.3),this.sun.position.set(-22,20,14),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(n?1024:2048,n?1024:2048);const a=this.sun.shadow.camera;a.left=a.bottom=-kt-2,a.right=a.top=kt+2,a.near=1,a.far=140,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,t.add(this.sun),t.add(this.sun.target),this.ground=new ae(new Xe(kt*2,kt*2).rotateX(-Math.PI/2),new qe({map:e.texture,roughness:.92})),this.ground.receiveShadow=!0,t.add(this.ground);const o=new ae(new Xe(600,600).rotateX(-Math.PI/2),new qe({color:"#eef2f8",roughness:1}));o.position.y=-.02,o.receiveShadow=!0,t.add(o);const l=new qe({color:"#c2bcb3",roughness:.95});for(const[at,T,W,N]of[[0,-kt-9,En*2,18],[0,kt+14,En*2,28],[-kt-9,0,18,En*2],[kt+9,0,18,En*2]]){const V=new ae(new Xe(W,N).rotateX(-Math.PI/2),l);V.position.set(at,-.01,T),V.receiveShadow=!0,t.add(V)}const c=(at,T,W,N)=>{at.position.set(T,0,W),t.add(at),N>0&&this.colliders.push({x:T,z:W,r:N})},h=(at,T,W)=>{for(let N=0;N<6.28;N+=.8)if(Yl(at+Math.cos(N)*W,T+Math.sin(N)*W))return!1;return!this.colliders.some(N=>Math.hypot(N.x-at,N.z-T)<N.r+W+.6)},u=By(i);u.scale.setScalar(.85),c(u,0,0,1.7);const f=new Th("#ffd9a0",0,16,1.3);f.position.set(0,4.5,3.2),t.add(f),this.lampLights.push(f);const d=[],m=En+.7;let _=0;for(const at of[-38,-25,-12,12,25,38])for(const T of[0,1]){const W=[];for(const N of[-1,1]){const V=T===0?N*m:at,X=T===0?at:N*m,et=iM();et.scale.setScalar(1.3),c(et,V,X,.3),W.push(new E(V,4.6,X))}if(d.push(...Gy(W[0],W[1],.45,12)),_++%(n?6:3)===0){const N=new Th("#ffcf8a",0,17,1.3);N.position.set(T===0?0:at,4.2,T===0?at:0),t.add(N),this.lampLights.push(N)}}const g=new si({color:"#ffffff"});je.bulbs.push(g);const p=new ws(new Le(.06,5,4),g,d.length),b=new Ce,M=["#ffd98a","#ffe9c2","#ffc46b"];d.forEach((at,T)=>{b.position.copy(at),b.updateMatrix(),p.setMatrixAt(T,b.matrix),p.setColorAt(T,new Ht(M[T%3]))}),p.frustumCulled=!1,t.add(p);const v=[["호떡","#d4553f",-m-1.5,-19,Math.PI/2],["어묵","#e07b2c",m+1.5,-32,-Math.PI/2],["붕어빵","#d4553f",-22,m+1.4,Math.PI],["군밤","#c0482f",19,-m-1.4,0],["떡볶이","#e07b2c",-m-1.5,21,Math.PI/2],["군고구마","#c0482f",33,m+1.4,Math.PI],["닭꼬치","#d4553f",-35,-m-1.4,0]];for(const[at,T,W,N,V]of v){const X=ky(at,T);X.rotation.y=V,c(X,W,N,1.45),this.stalls.push(new E(W,0,N));for(let et=0;et<7;et++)this.steamBase.push(W-Math.cos(V)*.6,N+Math.sin(V)*.6,i())}const R=new Float32Array(this.steamBase.length/3*3),P=new Ue;P.setAttribute("position",new Ge(R,3));const L=document.createElement("canvas");L.width=L.height=64;const I=L.getContext("2d"),w=I.createRadialGradient(32,32,0,32,32,32);w.addColorStop(0,"rgba(255,255,255,0.55)"),w.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=w,I.fillRect(0,0,64,64),this.steam=new va(P,new rr({size:.9,map:new rn(L),transparent:!0,depthWrite:!1,opacity:.5})),this.steam.frustumCulled=!1,t.add(this.steam);for(let at=0;at<4;at++){const T=at/4*Math.PI*2+Math.PI/4,W=wu();if(W.rotation.y=Math.atan2(-Math.cos(T),-Math.sin(T)),c(W,Math.cos(T)*(bs+2.2),Math.sin(T)*(bs+2.2),1),at===0||at===2){const N=new jy(at===0?"#e2964a":"#5b5f66");N.group.position.set(.45,.56,-.02),W.add(N.group),this.cats.push(N)}}for(const[at,T,W]of[[m+1.3,-27,-Math.PI/2],[-m-1.3,33,Math.PI/2],[-30,-m-1.3,0],[26,m+1.3,Math.PI]]){const N=wu();N.rotation.y=W,c(N,at,T,1)}const y=document.createElement("canvas");y.width=y.height=64;const C=y.getContext("2d"),U=C.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,"rgba(255,214,150,1)"),U.addColorStop(1,"rgba(255,214,150,0)"),C.fillStyle=U,C.fillRect(0,0,64,64),this.pools=new si({map:new rn(y),transparent:!0,opacity:0,depthWrite:!1,blending:Ts});const B=this.colliders.filter(at=>at.r===.3),G=new ws(new Xe(1,1).rotateX(-Math.PI/2),this.pools,B.length+v.length),z=new Ce;[...B,...v.map(([,,at,T])=>({x:at,z:T}))].forEach((at,T)=>{z.position.set(at.x,.04,at.z),z.scale.setScalar(T<B.length?7.5:6),z.updateMatrix(),G.setMatrixAt(T,z.matrix)}),G.renderOrder=1,t.add(G);for(const[at,T]of[[1,1],[-1,-1],[1,-1]]){const W=[[16,20],[30,14],[22,34],[36,30]].map(([V,X])=>new E(V*at,0,X*T)),N=new Ky(W,5+Math.floor(i()*3));t.add(N.group),this.sparrows.push(N)}for(let at=0;at<44;at++){const T=at%4,W=i()*kt*2-kt,N=kt-1.2-i()*2.4,[V,X]=T===0?[W,-N]:T===1?[W,N]:T===2?[-N,W]:[N,W];if(!h(V,X,1.4))continue;const et=i()<.5?eM(.8+i()*.5,i):nM(.9+i()*.5,i);et.rotation.y=i()*6,c(et,V,X,.45)}const Y=kt+3.2,Q=j("#f1f5fb",1);for(let at=0;at<4;at++)for(const T of[-1,1]){let W=En+2.2;for(;W<Y+2;){const N=6+i()*4,V=7.5+i()*9,X=T*(W+N/2),et=Fy(N,V,9,i);at===0?et.position.set(X,0,-Y):at===1?(et.position.set(X,0,Y),et.rotation.y=Math.PI):at===2?(et.position.set(-Y,0,X),et.rotation.y=Math.PI/2):(et.position.set(Y,0,X),et.rotation.y=-Math.PI/2),t.add(et),W+=N+.15}for(let N=En+4+i()*3;N<kt-1;N+=4.5+i()*5){const V=Math.floor(i()*9),X=V<3?Yy():V<5?qy(["#3a8fb7","#d4553f","#2f6b4f","#e9e4d6"][Math.floor(i()*4)]):V<6?Xy(["#c8382e","#2a5d9c","#f1efe8"][Math.floor(i()*3)]):V<7?Wy():$y([`따뜻한
어묵`,`호빵
있어요`,"군고구마",`따끈한
코코아`,`붕어빵
3개`,`오늘은
첫눈`][Math.floor(i()*6)]),et=kt+2.3+i()*.5,[ot,pt]=at===0?[T*N,-et]:at===1?[T*N,et]:at===2?[-et,T*N]:[et,T*N];X.position.set(ot,0,pt),X.rotation.y=(at===0?0:at===1?Math.PI:at===2?Math.PI/2:-Math.PI/2)+(V>=3&&V<5?Math.PI/2:0)+(i()-.5)*.3,t.add(X)}for(let N=En+3;N<kt;N+=2.6+i()*2){const V=.7+i()*.7,X=Be(new we(1,0).scale(1.5*V,.6*V,1*V),Q),et=kt+1.2+i()*.8,[ot,pt]=at===0?[T*N,-et]:at===1?[T*N,et]:at===2?[-et,T*N]:[et,T*N];X.position.set(ot,0,pt),X.rotation.y=at<2?i()*.4:Math.PI/2+i()*.4,t.add(X)}}const H=zy();H.position.set(0,0,-kt-30),t.add(H),this.media.group.position.set(kt+19,0,0),this.media.group.rotation.y=-Math.PI/2,t.add(this.media.group);const lt=Hy();lt.position.set(-kt-19,0,0),lt.rotation.y=Math.PI/2,t.add(lt);const gt=xu("명동");c(gt,0,kt+.9,0);const bt=xu("명동길");bt.rotation.y=Math.PI/2,c(bt,-kt-.9,0,0);const Wt=["#e9e1d6","#dfe5ec","#efe6da","#d9d4cf","#e5dccd","#cfd9e3"];for(let at=0;at<80;at++){const T=i()*Math.PI*2,W=kt+30+i()*50,N=Math.cos(T)*W,V=Math.sin(T)*W;if(V<-kt&&Math.abs(N)<22||Math.abs(V)<22&&Math.abs(N)>kt||V<-90&&N<-30&&N>-130||Math.abs(N)<6)continue;const X=sM(7+i()*11,14+i()*30,7+i()*9,Wt[at%Wt.length],i);X.position.set(N,0,V),X.lookAt(0,0,0),t.add(X)}const ee=rM();ee.scale.setScalar(2.6),ee.position.set(-80,0,-190),t.add(ee);const re=4200;this.flakeData=new Float32Array(re*3);const ne=new Float32Array(re*3);for(let at=0;at<re;at++)ne[at*3]=(i()-.5)*50,ne[at*3+1]=i()*22,ne[at*3+2]=(i()-.5)*50,this.flakeData[at*3]=.6+i()*.8,this.flakeData[at*3+1]=i()*6.28,this.flakeData[at*3+2]=.3+i()*.6;const tt=new Ue;tt.setAttribute("position",new Ge(ne,3));const it=document.createElement("canvas");it.width=it.height=32;const Et=it.getContext("2d"),Lt=Et.createRadialGradient(16,16,0,16,16,16);Lt.addColorStop(0,"rgba(255,255,255,1)"),Lt.addColorStop(.5,"rgba(255,255,255,0.8)"),Lt.addColorStop(1,"rgba(255,255,255,0)"),Et.fillStyle=Lt,Et.fillRect(0,0,32,32),this.flakes=new va(tt,new rr({size:.13,map:new rn(it),transparent:!0,depthWrite:!1,fog:!0})),this.flakes.frustumCulled=!1,this.flakes.geometry.setDrawRange(0,this.flakeCount),t.add(this.flakes);const Rt=[];for(let at=0;at<700;at++){const T=i()*Math.PI*2,W=Math.acos(.15+i()*.85);Rt.push(Math.sin(W)*Math.cos(T)*320,Math.cos(W)*320,Math.sin(W)*Math.sin(T)*320)}const te=new Ue;te.setAttribute("position",new xe(Rt,3)),this.stars=new va(te,new rr({size:1.6,sizeAttenuation:!1,color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthWrite:!1})),t.add(this.stars),this.setClock(ef())}setBillboard(t){this.media.top=t}setHeavySnow(t){this.heavy=t,this.flakeCount=t?4200:1800,this.flakeSpeed=t?1.35:1,this.flakes.geometry.setDrawRange(0,this.flakeCount),this.flakes.material.size=t?.17:.13}get heavySnow(){return this.heavy}setClock(t){let e=0;for(;e<ha.length-2&&ha[e+1].h<=t;)e++;const n=ha[e],i=ha[e+1],r=De.smoothstep(t,n.h,i.h);Ks(n.top,i.top,r,this.skyTop),Ks(n.horizon,i.horizon,r,this.skyBottom),Ks(n.sun,i.sun,r,this.sun.color),this.sun.intensity=De.lerp(n.sunI,i.sunI,r),Ks(n.sky,i.sky,r,this.hemi.color),Ks(n.ground,i.ground,r,this.hemi.groundColor),this.hemi.intensity=De.lerp(n.hemiI,i.hemiI,r),this.night=De.lerp(n.night,i.night,r);const a=this.sun.parent?this.sun.parent.fog:null;a instanceof Ra&&a.color.copy(this.skyBottom).lerp(this.skyTop,.15);const o=De.clamp((t-7)/10,0,1),l=-.9+o*2.2,c=this.night>.6?.75:.25+Math.sin(o*Math.PI)*.45;this.sun.position.set(Math.cos(l)*Math.cos(c)*-30,Math.sin(c)*30,Math.sin(l)*Math.cos(c)*30);const h=this.night;for(const u of this.lampLights)u.intensity=h*9;sf.emissiveIntensity=.5+h*2.2;for(const u of nf)u.emissiveIntensity=h*1.1;for(const u of je.facades)u.emissiveIntensity=.16+h*.95;je.warm.emissiveIntensity=.25+h*1.9;for(const u of je.bulbs)u.color.setScalar(.8+h*.2);this.pools.opacity=h*.32,this.stars.material.opacity=Math.max(0,h-.3)*1.2}critters(t,e,n){for(const i of this.cats)i.update(t,e);for(const i of this.sparrows)i.update(t,n)}update(t,e){this.t+=t;const n=this.flakes.geometry.attributes.position,i=n.array;for(let a=0;a<this.flakeCount;a++){const o=this.flakeData[a*3]*this.flakeSpeed;i[a*3+1]-=o*t,i[a*3]+=Math.sin(this.t*.8+this.flakeData[a*3+1])*this.flakeData[a*3+2]*t,i[a*3+1]<0&&(i[a*3+1]+=22);for(const l of[0,2]){const c=l===0?e.x:e.z;i[a*3+l]-c>25?i[a*3+l]-=50:i[a*3+l]-c<-25&&(i[a*3+l]+=50)}}n.needsUpdate=!0,this.media.update(t);const r=this.steam.geometry.attributes.position;for(let a=0;a<r.count;a++){const o=(this.t*.35+this.steamBase[a*3+2])%1;r.setXYZ(a,this.steamBase[a*3]+Math.sin(o*5+a)*.25*o,1.3+o*2.6,this.steamBase[a*3+1]+Math.cos(o*4+a*2)*.25*o)}r.needsUpdate=!0}}const In=kt-1.2,$a=[{id:"red",label:"빨간 방울",color:"#d8433a"},{id:"gold",label:"금색 방울",color:"#e8b440"},{id:"blue",label:"파란 방울",color:"#3d82c4"},{id:"pink",label:"분홍 방울",color:"#ef8fae"},{id:"white",label:"하얀 방울",color:"#f4f1ea"},{id:"star",label:"별",color:"#ffd45c"},{id:"bell",label:"종",color:"#d9a43a"},{id:"sock",label:"양말",color:"#c8362f"},{id:"flake",label:"눈꽃",color:"#cfe8ff"}],wa=40,hn=160,oM=10*6e4,lM=3,cM=3,hM=5e3,rf="익명",uM=/(https?:|www\.|\.(com|net|org|kr|io|me|ly|gg|xyz|co|shop|site|link)\b|open\.?kakao|오픈\s*채팅|오픈톡|t\.me|discord|텔레그램|텔레|카톡\s*아이디|카카오\s*아이디|닷컴)/i;function dM(s){const t=Da(s,wa);return t.length<2?{ok:!1,why:"empty"}:Us(t)?{ok:!1,why:"bad"}:uM.test(t)?{ok:!1,why:"link"}:t.replace(/[\s\-.()]/g,"").match(/\d{7,}/)?{ok:!1,why:"number"}:{ok:!0,text:t}}const bu={empty:"소원을 두 글자 이상 적어 주세요",bad:"쓸 수 없는 말이 들어 있어요",link:"링크나 연락처는 걸 수 없어요",number:"긴 숫자는 걸 수 없어요",wait:"소원은 10분에 하나씩 걸 수 있어요",day:"오늘은 소원을 다 걸었어요"};function Zs(s){return{id:s.id,n:s.n,text:s.text,orn:s.orn,name:s.name,cheers:s.cheers,createdAt:s.createdAt}}const fM="modulepreload",pM=function(s){return"/snowman/"+s},Su={},mM=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};var a=c;document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");i=c(e.map(h=>{if(h=pM(h),h in Su)return;Su[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":fM,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((m,_)=>{d.addEventListener("load",m),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return i.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})},Eu="phc_LxlxkRPR9GLVWjdOY0cStbiQgEOMXT9TuI1itugRnMv",Tu="https://us.i.posthog.com";let Oa=null;const $l=[],gM=new URLSearchParams(location.search).has("qa"),_M=new Set(["enter","wish_hint_view","wish_open","wish_hang"]);function vM(s){!s||!Eu||!Tu||mM(async()=>{const{default:t}=await import("./module-CO5oNKJj.js");return{default:t}},[]).then(({default:t})=>{t.init(Eu,{api_host:Tu,person_profiles:"identified_only",autocapture:!1,capture_pageview:!0,capture_pageleave:!0,disable_session_recording:!0,advanced_disable_flags:!0}),t.register({app:"snowman-town"}),new URLSearchParams(location.search).has("qa")&&t.register({qa:!0}),Oa=t;for(const[e,n]of $l.splice(0))Oa.capture(e,n)})}function fe(s,t={}){_M.has(s)&&(t={...t,wish_entry:"walk_guide_v1"}),gM&&(window.__events??=[]).push([s,t]),Oa?Oa.capture(s,t):$l.length<50&&$l.push([s,t])}function ua(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ue;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Au(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const m=Au(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Au(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ge(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);o.setComponent(f+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const xM=.85,Js=6,fs={red:"ball",gold:"ball",blue:"ball",pink:"ball",white:"ball",star:"star",bell:"bell",sock:"sock",flake:"flake"},Fo=Object.fromEntries($a.map(s=>[s.id,s.color]));function yM(){const s=ua([new ft(.15,.28,.09).translate(0,.02,0),new ft(.24,.12,.09).translate(.045,-.12,0),new ft(.19,.07,.11).translate(0,.17,0)]),t=()=>new ft(.36,.045,.03),e=ua([t(),t().rotateZ(Math.PI/3),t().rotateZ(-Math.PI/3)]),n=ua([new zt(.05,.17,.26,12).translate(0,0,0),new Le(.05,8,6).translate(0,-.14,0),new Cn(.035,.012,6,10).translate(0,.15,0)]),r={ball:ua([new Le(.19,14,10),new zt(.05,.05,.06,8).translate(0,.2,0)]),star:new Xa(.24,0).scale(1,1.25,.45),bell:n,sock:s,flake:e};for(const a of Object.values(r))a.scale(.82,.82,.82);return r}function MM(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,240,190,0.95)"),e.addColorStop(.35,"rgba(255,214,120,0.45)"),e.addColorStop(1,"rgba(255,200,90,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new rn(s);return n.colorSpace=Ae,n}function wM(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d");t.lineJoin=t.lineCap="round",t.beginPath(),t.moveTo(32,4),t.lineTo(60,21),t.lineTo(60,60),t.lineTo(4,60),t.lineTo(4,21),t.closePath(),t.fillStyle="#fff4d7",t.fill(),t.strokeStyle="#342716",t.lineWidth=5,t.stroke(),t.beginPath(),t.arc(32,22,3,0,Math.PI*2),t.fillStyle=t.strokeStyle,t.fill(),t.beginPath(),t.moveTo(16,36),t.lineTo(48,36),t.moveTo(16,47),t.lineTo(39,47),t.stroke();const e=new rn(s);return e.colorSpace=Ae,e}function bM(){const s=[],t=Array.from({length:Js},(a,o)=>3.3-o/(Js-1)*2.5),e=t.reduce((a,o)=>a+o,0);let n=hn;for(let a=0;a<Js;a++){const o=a/(Js-1),l=t[a],c=2.4-o*.7,h=1.6+a*1.25,u=a===Js-1?n:Math.round(hn*l/e);n-=u;for(let f=0;f<u;f++){const d=f%2,m=d?.42:.16,_=f/u*Math.PI*2+a*.7+d*(Math.PI/u),g=l*(1-m)+.1;s.push({pos:new E(Math.cos(_)*g,h+c*m-.12,Math.sin(_)*g).multiplyScalar(xM),yaw:Math.atan2(Math.cos(_),Math.sin(_))})}}let i=7;const r=()=>((i=i*16807%2147483647)-1)/2147483646;for(let a=s.length-1;a>0;a--){const o=Math.floor(r()*(a+1));[s[a],s[o]]=[s[o],s[a]]}return s}class SM{group=new jt;geo=yM();mats;meshes;paperTags;pickMesh;pickIds=[];slotList=bM();wishes=new Map;landed=[];slotOf=new Map;flying=[];highlightId=null;time=0;o=new Ce;c=new Ht;halo;constructor(t){const e=(n,i)=>{const r=new qe({color:"#ffffff",roughness:n,metalness:i});return r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.38;`)},r};this.mats={ball:e(.25,.35),star:e(.3,.4),bell:e(.3,.6),sock:e(.85,0),flake:e(.4,.1)},this.meshes={};for(const n of Object.keys(this.geo)){const i=new ws(this.geo[n],this.mats[n],hn);i.count=0,i.frustumCulled=!1,i.instanceMatrix.setUsage(Ea),this.meshes[n]=i,this.group.add(i)}this.pickMesh=new ws(new Le(.42,6,4),new si({visible:!1}),hn),this.pickMesh.count=0,this.pickMesh.frustumCulled=!1,this.group.add(this.pickMesh),this.paperTags=new ws(new Xe(.35,.42).translate(.11,-.17,.2),new si({map:wM(),alphaTest:.5,side:Nn,toneMapped:!1}),hn),this.paperTags.name="wish-paper-tags",this.paperTags.count=0,this.paperTags.visible=!1,this.paperTags.frustumCulled=!1,this.paperTags.instanceMatrix.setUsage(Ea),this.group.add(this.paperTags),this.halo=new yr(new Is({map:MM(),blending:Ts,transparent:!0,depthWrite:!1,depthTest:!1})),this.halo.visible=!1,this.halo.renderOrder=5,this.group.add(this.halo),t.add(this.group)}get size(){return this.wishes.size}showPaperTags(t){this.paperTags.visible=t&&this.paperTags.count>0}has(t){return this.wishes.has(t)}getWish(t){return this.wishes.get(t)}list(){return[...this.wishes.values()]}readable(){return this.landed}set(t){this.wishes.clear();for(const e of t)this.wishes.set(e.id,e);this.trim(),this.assign(),this.rebuild()}makeMesh(t){const e=new ae(this.geo[fs[t]],this.mats[fs[t]].clone());return e.material.color.set(Fo[t]),e}add(t,e){if(!this.wishes.has(t.id)){if(this.wishes.set(t.id,t),this.trim(),this.assign(),e){const n=new ae(this.geo[fs[t.orn]],this.mats[fs[t.orn]].clone());n.material.color.set(Fo[t.orn]),n.position.copy(e),this.group.parent?.add(n),this.flying.push({w:t,mesh:n,from:e.clone(),t:0})}this.rebuild()}}remove(t){this.wishes.delete(t)&&(this.slotOf.delete(t),this.rebuild())}update(t,e){const n=this.wishes.get(t);n&&Object.assign(n,e)}trim(){if(this.wishes.size<=hn)return;const t=[...this.wishes.values()].sort((e,n)=>e.n-n.n);for(const e of t.slice(0,this.wishes.size-hn))this.wishes.delete(e.id),this.slotOf.delete(e.id)}assign(){const t=new Set;for(const[e,n]of this.slotOf)this.wishes.has(e)&&t.add(n);for(const e of[...this.wishes.values()].sort((n,i)=>n.n-i.n)){if(this.slotOf.has(e.id))continue;let n=e.n%hn;for(;t.has(n);)n=(n+1)%hn;t.add(n),this.slotOf.set(e.id,n)}}slotsFor(t){const e=new Set;for(const i of t){const r=this.slotOf.get(i.id);r!==void 0&&e.add(r)}const n=[];for(const i of[...t].sort((r,a)=>r.n-a.n)){let r=this.slotOf.get(i.id);if(r===void 0){for(r=i.n%hn;e.has(r);)r=(r+1)%hn;e.add(r)}n[t.indexOf(i)]=this.slotList[r].pos.clone()}return n}slotWorld(t){const e=this.slotOf.get(t);return e===void 0?null:this.slotList[e].pos.clone()}flyingIds(){return new Set(this.flying.map(t=>t.w.id))}rebuild(){const t=this.flyingIds();this.landed=[...this.wishes.values()].filter(r=>!t.has(r.id));const e={ball:0,star:0,bell:0,sock:0,flake:0};this.pickIds=[];let n=0,i=0;for(const r of this.wishes.values()){const a=this.slotOf.get(r.id);if(a===void 0)continue;const o=this.slotList[a];if(this.o.position.copy(o.pos),this.o.rotation.set(0,o.yaw,0),this.o.scale.setScalar(1),this.o.updateMatrix(),this.pickMesh.setMatrixAt(n++,this.o.matrix),this.pickIds.push(r.id),t.has(r.id))continue;this.paperTags.setMatrixAt(i++,this.o.matrix);const l=fs[r.orn],c=this.meshes[l],h=e[l]++;c.setMatrixAt(h,this.o.matrix),c.setColorAt(h,this.c.set(Fo[r.orn])),(c.userData.ids??=[])[h]=r.id}for(const r of Object.keys(e)){const a=this.meshes[r];a.count=e[r],a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}this.pickMesh.count=n,this.paperTags.count=i,this.paperTags.instanceMatrix.needsUpdate=!0,this.pickMesh.instanceMatrix.needsUpdate=!0,this.pickMesh.computeBoundingSphere()}pick(t){if(!this.pickMesh.count)return null;const e=t.intersectObject(this.pickMesh,!1)[0];return e?.instanceId!==void 0?this.pickIds[e.instanceId]??null:null}highlight(t){this.highlightId!==t&&(this.highlightId=t,this.rebuild())}tick(t){this.time+=t;for(let n=this.flying.length-1;n>=0;n--){const i=this.flying[n];i.t=Math.min(1,i.t+t/1.3);const r=this.slotWorld(i.w.id);if(!r){i.mesh.removeFromParent(),this.flying.splice(n,1);continue}const a=1-Math.pow(1-i.t,3);i.mesh.position.lerpVectors(i.from,r,a),i.mesh.position.y+=Math.sin(i.t*Math.PI)*2.2,i.mesh.rotation.y+=t*6,i.t>=1&&(i.mesh.removeFromParent(),i.mesh.material.dispose(),this.flying.splice(n,1),this.rebuild(),this.onLanded(i.w,r))}const e=this.highlightId&&!this.flyingIds().has(this.highlightId)?this.slotWorld(this.highlightId):null;if(this.halo.visible=!!e,e&&(this.halo.position.copy(e),this.halo.scale.setScalar(1.1+Math.sin(this.time*4)*.18)),this.highlightId){const n=this.wishes.get(this.highlightId),i=this.slotOf.get(this.highlightId);if(n&&i!==void 0&&!this.flyingIds().has(n.id)){const r=this.meshes[fs[n.orn]],a=r.userData.ids?.indexOf(n.id)??-1;if(a>=0&&a<r.count){const o=this.slotList[i];this.o.position.copy(o.pos),this.o.rotation.set(0,o.yaw+this.time*1.5,0),this.o.scale.setScalar(1.35+Math.sin(this.time*5)*.2),this.o.updateMatrix(),r.setMatrixAt(a,this.o.matrix),r.instanceMatrix.needsUpdate=!0}}}}onLanded=()=>{}}const jl=Date.UTC(2026,11,24,15,0,0),af=48*36e5,EM=2.2,ms=.9,ko=4.6,TM=14,Kl=4.2,AM=4.5;function Zl(s,t){const e=t>1?Math.min(.45,TM/(t-1)):0;return EM+s*e}function Pc(s){return s?Zl(s-1,s)+ms+1.6:3.2}function Jl(s){return Pc(s)+Kl+AM}const RM="/snowman/target.json",CM=/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/;let Qs,da;async function Lc(s=!1){return Qs||(!s&&da&&da.expires>Date.now()?da.urls:(Qs=(async()=>{const t=await fetch(`${RM}?t=${Date.now()}`,{cache:"no-store",credentials:"omit",redirect:"error",signal:AbortSignal.timeout(2500)});if(!t.ok)return[];const e=await t.json(),n=Array.isArray(e?.urls)?[...e.urls,e.url]:[e?.url],i=[...new Set(n.filter(o=>typeof o=="string"&&CM.test(o)))].slice(0,4),r=Math.floor(Math.random()*i.length),a=i.slice(r).concat(i.slice(0,r));return a.length&&(da={expires:Date.now()+5e3,urls:a}),a})().catch(()=>[]).finally(()=>{Qs=void 0}),Qs))}const Ru=!0;async function PM(s=!1){return(await Lc(s)).map(t=>"wss:"+t.slice(6)+"/ws")}async function of(s,t){const e=(await Lc()).map(n=>n+"/api");for(const n of e)try{const i=await fetch(`${n}/${s}`,{signal:AbortSignal.timeout(Ru?1600:2500),...Ru&&{credentials:"omit",redirect:"error"}});if(!i.ok)continue;const r=await i.json();if(t(r))return r}catch{}return null}const Cu="snowman-town:eve-seen",lf=Object.fromEntries($a.map(s=>[s.id,s.color])),Ql=new URLSearchParams(location.search).has("rec"),_e={info:{at:jl,until:jl+af,clear:!0},offset:0,vbase:null,vacc:0,now(){return Ql?(this.vbase===null&&(this.vbase=Date.now()+this.offset,this.vacc=0),this.vbase+this.vacc):Date.now()+this.offset},advance(s){Ql&&this.vbase!==null&&(this.vacc+=s*1e3)},resync(){this.vbase=null},left(){return this.info.at-this.now()}};async function LM(){try{const s=Date.now(),t=await of("event",n=>Number.isFinite(n?.at)&&Number.isFinite(n.until)&&Number.isFinite(n.now)&&typeof n.clear=="boolean");if(!t)return;const e=Date.now();if(typeof t.at!="number")return;_e.info={at:t.at,until:t.until,clear:t.clear},_e.offset=t.now-(s+e)/2}catch{}}const Bo=s=>String(s).padStart(2,"0");function cf(s){const t=Math.max(0,Math.ceil(s/1e3)),e=Math.floor(t/86400),n=Math.floor(t%86400/3600);return e>=1?`${e}일 ${n}시간`:`${Bo(n)}:${Bo(Math.floor(t%3600/60))}:${Bo(t%60)}`}const Pu=new Set;function hf(s,t,e=s){Pu.has(e)||(Pu.add(e),fe(s,t))}let zo=-1,fa=0;function IM(s,t,e,n){_e.advance(s);const i=_e.now(),r=_e.info.at-i,a=Z("eve-big"),o=r>0&&r<=1e4?Math.ceil(r/1e3):0;if(a.hidden=o===0,o&&o!==zo&&(a.textContent=String(o),a.classList.remove("beat"),a.offsetWidth,a.classList.add("beat"),t.countBeep(!1)),!o&&zo>0&&r<=0&&t.countBeep(!0),zo=o,!e){const l=Z("eve"),c=i>=_e.info.at;l.hidden=i>=_e.info.until,l.hidden||(Z("eve-msg").textContent=c?"자정에 트리의 소원이 하늘로 올라갔어요":"12월 24일 자정, 트리의 소원이 하늘로 올라가요",Z("eve-left").textContent=c?"들어가면 그 장면을 다시 볼 수 있어요":`${cf(r)} 남았어요`,c||hf("event_countdown_view",{where:"entry",left_h:Math.round(r/36e5)},"cd-entry")),c&&i-_e.info.at<6e3&&fa===0&&(fa=_e.info.at+6e3)}n||tc(fa&&i<fa?"메리 크리스마스":"")}let Lu="";function tc(s){if(s===Lu)return;Lu=s;const t=Z("eve-cap");t.classList.toggle("on",!!s),s&&(t.textContent=s)}function DM(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new rn(s);return n.colorSpace=Ae,n}let UM=null;const uf=()=>UM??=DM();function ec(s,t){const e=new Ue;e.setAttribute("position",new Ge(new Float32Array(s*3),3).setUsage(Ea)),e.setAttribute("color",new Ge(new Float32Array(s*3),3).setUsage(Ea));const n=new rr({size:t,map:uf(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ts,fog:!1}),i=new va(e,n);return i.frustumCulled=!1,i.renderOrder=4,i}function df(s){const t=i=>{const r=Math.sin(s*12.9898+i*78.233)*43758.5453;return r-Math.floor(r)},e=s*2.39996+t(1)*.4,n=3+Math.sqrt(t(2))*11;return new E(Math.cos(e)*n,NM+t(3)*8,Math.sin(e)*n)}const NM=14,Ho=22,nc=s=>{const t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)};class ff{pts;base=[];t=0;constructor(t,e){this.pts=ec(Math.max(1,e.length),3);const n=this.pts.geometry.getAttribute("position");e.forEach((i,r)=>{const a=df(i.n);n.setXYZ(r,a.x,a.y,a.z),this.base.push(new Ht(lf[i.orn]??"#ffffff").lerp(new Ht("#ffffff"),.45))}),this.pts.geometry.setDrawRange(0,e.length),n.needsUpdate=!0,t.add(this.pts),this.tick(0,1,1)}tick(t,e,n){this.t+=t;const i=this.pts.geometry.getAttribute("color"),r=e*(.45+.55*n);this.base.forEach((a,o)=>{const l=.75+.25*Math.sin(this.t*(1.3+o%7*.31)+o);i.setXYZ(o,a.r*r*l,a.g*r*l,a.b*r*l)}),i.needsUpdate=!0}dispose(){this.pts.removeFromParent(),this.pts.geometry.dispose()}}class OM{constructor(t,e,n){this.game=t,this.list=e,this.mode=n;const i=e.length;this.len=Jl(i);const r=t.scene;this.from=t.wish.tree.slotsFor(e),this.to=e.map(a=>df(a.n));for(const[a,o]of e.entries()){const l=t.wish.tree.makeMesh(o.orn);l.position.copy(this.from[a]),l.renderOrder=3,r.add(l),this.meshes.push(l)}this.halos=ec(Math.max(1,i),2.4),this.trail=ec(900,.8),r.add(this.halos,this.trail),this.flash=new yr(new Is({map:uf(),color:"#fff1c4",blending:Ts,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1})),this.flash.visible=!1,this.flash.renderOrder=6,r.add(this.flash),this.treeStar=r.getObjectByName("tree-star")??null,this.treeStar?.getWorldPosition(this.starHome),this.sky=new ff(r,e),t.wish.tree.group.visible=!1}game;list;mode;len;t=0;meshes=[];from;to;halos;trail;trailI=0;flyStar=null;flash;treeStar;starHome=new E(0,8.37,0);lastT=-1;lastTw=-9;v=new E;c=new Ht;sky;step(t,e,n){const i=this.lastT;this.lastT=t,this.t=t;const r=this.list.length,a=this.game,o=M=>n&&i<M&&t>=M&&t-M<.5;o(0)&&(a.sound.toll(2),a.sound.chime("done"));const l=this.halos.geometry.getAttribute("position"),c=this.halos.geometry.getAttribute("color"),h=this.trail.geometry.getAttribute("position"),u=this.trail.geometry.getAttribute("color"),f=Math.exp(-e*2.4);for(let M=0;M<u.count*3;M++)u.array[M]*=f;for(let M=0;M<r;M++){const v=Zl(M,r),R=this.meshes[M],P=this.c.set(lf[this.list[M].orn]??"#ffffff"),L=this.from[M],I=this.to[M];let w=0;if(t<v)R.visible=!0,R.position.copy(L),R.scale.setScalar(1);else if(t<v+ms){const y=(t-v)/ms;R.visible=!0,R.position.copy(L),R.scale.setScalar(1+Math.sin(y*Math.PI)*.45+y*.15),w=y,o(v)&&t-this.lastTw>.11&&(this.lastTw=t,a.sound.twinkle(M,r>40?.7:1))}else if(t<v+ms+ko){const y=(t-v-ms)/ko,C=nc(y),U=Math.hypot(L.x,L.z),B=Math.hypot(I.x,I.z),G=Math.atan2(L.z,L.x);let z=Math.atan2(I.z,I.x);for(;z<G+Math.PI*1.2;)z+=Math.PI*2;const Y=G+(z-G)*C,Q=U+(B-U)*C+Math.sin(y*Math.PI)*1.5;R.visible=!0,R.position.set(Math.cos(Y)*Q,L.y+(I.y-L.y)*(y*y*(2-y)),Math.sin(Y)*Q),R.rotation.y+=e*5,R.scale.setScalar(1.15*(1-y*.6)),w=1;for(let H=0;H<2;H++){const lt=this.trailI++%h.count;this.v.copy(R.position).add(new E((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),h.setXYZ(lt,this.v.x,this.v.y,this.v.z),u.setXYZ(lt,P.r*.9+.1,P.g*.9+.1,P.b*.9+.1)}}else R.visible=!1;if(w>0&&R.visible){l.setXYZ(M,R.position.x,R.position.y,R.position.z);const y=.35+w*.75;c.setXYZ(M,(P.r*.6+.4)*y,(P.g*.6+.4)*y,(P.b*.6+.4)*y)}else c.setXYZ(M,0,0,0)}this.halos.geometry.setDrawRange(0,r),l.needsUpdate=c.needsUpdate=h.needsUpdate=u.needsUpdate=!0;const d=Pc(r),m=d+Kl;if(t>=d&&t<m){!this.flyStar&&this.treeStar&&(this.flyStar=this.treeStar.clone(),this.flyStar.renderOrder=5,a.scene.add(this.flyStar));const M=(t-d)/Kl,v=M*M*(3-2*M);this.flyStar&&(this.flyStar.visible=!0,this.flyStar.position.set(this.starHome.x,this.starHome.y+(Ho-this.starHome.y)*v,this.starHome.z),this.flyStar.rotation.y+=e*3,this.flyStar.scale.setScalar(.85*(1+M*1.6)),this.trailPoint(h,u,this.flyStar.position,1,.9,.55)),this.flash.visible=!0,this.flash.position.set(this.starHome.x,this.starHome.y+(Ho-this.starHome.y)*v,this.starHome.z),this.flash.scale.setScalar(3+M*3),this.flash.material.opacity=.9,o(d)&&a.sound.twinkle(3,1.2)}else if(t>=m){this.flyStar&&(this.flyStar.visible=!1);const M=(t-m)/1.6;this.flash.visible=M<1,this.flash.position.set(this.starHome.x,Ho,this.starHome.z),this.flash.scale.setScalar(6+M*26),this.flash.material.opacity=Math.max(0,1-M)*.95,o(m)&&(a.sound.chime("done"),a.sound.toll(1))}else this.flash.visible=!1;if(this.treeStar){const M=(t-m-1.2)/1.4;this.treeStar.visible=t<d||M>0,this.treeStar.scale.setScalar(t<d?1:nc(M))}const _=this.game.world.night,g=t>=m?1+Math.max(0,1-(t-m)/2)*.8:1;this.sky.tick(e,1,_);const p=this.sky.pts.geometry.getAttribute("color");for(let M=0;M<r;M++){const v=Zl(M,r)+ms+ko,R=Math.min(1,Math.max(0,(t-v)/.5))*g;p.setXYZ(M,p.getX(M)*R,p.getY(M)*R,p.getZ(M)*R)}p.needsUpdate=!0;let b="";t<4.6?b="메리 크리스마스":r&&t<9.5?b=`소원 ${r}개가 하늘로 올라가요`:!r&&t>d-.3&&t<m?b="트리 꼭대기 별이 하늘로 올라가요":t>m+.4&&(b=r?"소원이 하늘의 별이 되었어요":"메리 크리스마스"),tc(b)}trailPoint(t,e,n,i,r,a){for(let o=0;o<3;o++){const l=this.trailI++%t.count;t.setXYZ(l,n.x+(Math.random()-.5)*.6,n.y-Math.random()*.6,n.z+(Math.random()-.5)*.6),e.setXYZ(l,i,r,a)}}dispose(t){for(const e of this.meshes)e.removeFromParent(),e.material.dispose();this.halos.removeFromParent(),this.trail.removeFromParent(),this.halos.geometry.dispose(),this.trail.geometry.dispose(),this.flash.removeFromParent(),this.flyStar?.removeFromParent(),this.treeStar&&(this.treeStar.visible=!0,this.treeStar.scale.setScalar(1)),t||this.sky.dispose(),this.game.wish.tree.group.visible=!0,tc("")}}class FM{constructor(t,e){this.game=t,this.wish=e,Z("eve-chip").addEventListener("click",()=>{this.canReplay()&&(fe("event_replay_click"),this.replay(!1))}),Z("eve-skip").addEventListener("click",()=>{this.show&&(fe("event_skip",{mode:this.show.mode,t:Math.round(this.show.t)}),this.finish())})}game;wish;show=null;risen=null;sky=null;welcomed=!1;camOn=!1;camera=!0;chipKey="";autoT=0;get showing(){return!!this.show}onWelcome(t){t&&(_e.info={at:t.at,until:t.until,clear:t.clear}),_e.offset=this.game.net.offset,t?.risen&&(this.risen=t.risen);const e=!this.welcomed;this.welcomed=!0;const n=_e.now(),i=_e.info.at;if(n<i||this.show)return;const r=this.risen??[],a=(n-i)/1e3;if(a<Jl(r.length)){this.start("live",r,a);return}this.ensureSky(r);const o=new URLSearchParams(location.search);e&&n<_e.info.until&&!this.seen()&&!o.get("w")&&!o.get("s")&&!Ql&&(this.autoT=2.5)}keepOnTree(t){return!(_e.info.clear&&_e.now()>=_e.info.at&&t.createdAt<_e.info.at)}seen(){try{return localStorage.getItem(Cu)===String(_e.info.at)}catch{return!1}}canReplay(){const t=_e.now();return!this.show&&t>=_e.info.at&&t<_e.info.until}replay(t){this.start("replay",this.risen??[],0,t)}start(t,e,n,i=!1){this.show&&this.finish(),this.sky?.dispose(),this.sky=null,this.wish.closeCard(),this.show=new OM(this.game,e,t),this.show.t=n;try{localStorage.setItem(Cu,String(_e.info.at))}catch{}fe("event_view",{mode:t,auto:i,n:e.length,late:Math.round(n)}),Z("eve-skip").hidden=!1,Z("eve-skip").textContent=t==="replay"?"다시 보기 닫기":"건너뛰기",this.camera&&this.game.mode!=="decorating"&&this.camStart(n)}finish(){const t=this.show;if(t){if(this.show=null,t.dispose(!0),this.sky=t.sky,Z("eve-skip").hidden=!0,_e.info.clear)for(const e of t.list)this.wish.tree.remove(e.id);this.camOn&&(this.camOn=!1,this.game.director=!1,this.game.returnCamera(1.4,!0))}}ensureSky(t){this.sky||!t.length||(this.sky=new ff(this.game.scene,t))}camStart(t){const e=this.game,n=Math.atan2(e.camera.position.x,e.camera.position.z),i=Math.round((n-Math.PI/4)/(Math.PI/2))*(Math.PI/2)+Math.PI/4,{dist:r,y:a}=this.camAt(t);e.director=!0,this.camOn=!0,e.flyTo(new E(Math.sin(i)*r,1.8,Math.cos(i)*r),new E(0,a,0),t>.5?.6:1.8)}camAt(t){const e=this.show?.list.length??0,n=this.game.camera.aspect<.9,i=nc((t-1.5)/Math.max(3,Pc(e)+1.5-1.5)),r=n?17:14;return{dist:r+((n?30:26)-r)*i,y:5.5+6*i}}camFollow(){const t=this.game;if(!this.show||!this.camOn||t.cameraBusy)return;const{dist:e,y:n}=this.camAt(this.show.t),i=Math.atan2(t.camera.position.x,t.camera.position.z);t.camera.position.set(Math.sin(i)*e,1.8,Math.cos(i)*e),t.controls.target.set(0,n,0)}update(t){const e=_e.now(),n=_e.info.at;if(!this.show&&this.welcomed&&e>=n&&this.risen===null){const r=(e-n)/1e3,a=this.wish.tree.list().filter(o=>o.createdAt<n).sort((o,l)=>o.n-l.n);this.risen=a,r<Jl(a.length)?this.start("live",a,r):this.ensureSky(a)}this.autoT>0&&(this.autoT-=t,this.autoT<=0&&this.canReplay()&&!this.wish.viewing&&!this.wish.composing&&this.replay(!0));const i=this.show;if(i){const r=i.mode==="live"?(e-n)/1e3:i.t+t;i.step(r,t,!0),this.camFollow(),r>=i.len&&this.finish()}else this.sky&&this.sky.tick(t,1,this.game.world.night);this.renderChip(e)}renderChip(t){const e=Z("eve-chip"),n=_e.info.at-t;let i="",r="";this.show?i="off":n>0&&n<24*36e5?(r=`소원이 하늘로 가기까지 ${cf(n)}`,i="cd",hf("event_countdown_view",{where:"hud",left_h:Math.round(n/36e5)},"cd-hud")):this.canReplay()&&(r="자정 장면 다시 보기",i="replay"),e.hidden=!r,document.body.classList.toggle("eve-on",!!r),r&&e.textContent!==r&&(e.textContent=r),i!==this.chipKey&&(this.chipKey=i,e.classList.toggle("btn",i==="replay"),e.disabled=i!=="replay")}}const kM=4.8,Iu="snowman-town:my-wishes",Du="snowman-town:hidden-wishes",Uu="snowman-town:cheered-wishes",Nu="이 소원 응원하기",Ou=s=>`${s.id}:${s.createdAt}`;class BM{constructor(t){this.game=t,this.tree=new SM(t.scene),this.midnight=new FM(t,this),this.tree.onLanded=(e,n)=>{t.fx.hearts(n.clone().add(new E(0,.2,0)),3),t.sound.chime("done"),e.id===this.openOnLand&&this.openHung(e.id)};try{this.mine=new Set(JSON.parse(localStorage.getItem(Iu)??"[]")),this.hidden=new Set(JSON.parse(localStorage.getItem(Du)??"[]")),this.cheered=new Set(JSON.parse(localStorage.getItem(Uu)??"[]"))}catch{}this.buildCompose(),this.readButton.addEventListener("click",()=>{const e=this.canReadNearby()&&this.readable()[0];e&&this.openCard(e,!0)}),this.prevButton.addEventListener("click",()=>this.pageBy(-1)),this.nextButton.addEventListener("click",()=>this.pageBy(1)),Z("wish-card").querySelector("[data-close]").addEventListener("click",()=>this.closeCard()),Z("wish-cheer").addEventListener("click",()=>this.viewing&&this.cheer(this.viewing)),Z("wish-share").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),Z("wish-ask").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),Z("wish-own").addEventListener("click",()=>{fe("wish_own_click"),this.openCompose()}),Z("wish-photo").addEventListener("click",()=>this.viewing&&this.onPhoto(this.viewing)),Z("wish-report").addEventListener("click",()=>this.viewing&&this.report(this.viewing))}game;tree;midnight;total=0;viewing=null;mine=new Set;hidden=new Set;cheered=new Set;justHung=null;openOnLand=null;afterHangId=null;arrivedId=null;orn="red";sending=!1;awaiting=null;extra=new Map;readButton=Z("wish-read");readCount=Z("wish-read-count");prevButton=Z("wish-prev");nextButton=Z("wish-next");browsing=!1;landed;ordered=[];onPhoto=()=>{};onServer(t){switch(t.t){case"welcome":this.total=t.wishTotal,this.tree.set(t.wishes.filter(e=>!this.hidden.has(e.id))),this.viewing&&!this.find(this.viewing.id)&&this.closeCard(),this.midnight.onWelcome(t.event);return;case"wish":{if(this.total=t.total,this.hidden.has(t.w.id))return;if(t.only||!this.midnight.keepOnTree(t.w))this.extra.set(t.w.id,t.w);else{const e=t.w.id===this.justHung,n=this.game.player.pos,i=e?new E(n.x,1.6,n.z):this.nearTree(16)?new E(0,11,0):void 0;if(this.tree.add(t.w,i),e){this.openOnLand=t.w.id;const r=t.w.id;setTimeout(()=>this.openOnLand===r&&this.openHung(r),3e3)}!e&&this.nearTree(14)&&he(`${t.w.name===rf?"누군가":t.w.name+" 님이"} 트리에 소원을 걸었어요`)}this.awaiting===t.w.id&&(this.awaiting=null,this.openArrived(t.w));return}case"wishGone":this.tree.remove(t.id),this.extra.delete(t.id),this.viewing?.id===t.id&&this.closeCard();return;case"wishCheer":{this.tree.update(t.id,{cheers:t.n});const e=this.extra.get(t.id);e&&(e.cheers=t.n),this.viewing?.id===t.id&&(this.viewing.cheers=t.n,this.renderCard());return}case"wishRes":this.sending=!1,Z("wish-send").disabled=!1,t.ok?(this.justHung=t.id,this.mine.add(t.id),this.saveSet(Iu,this.mine),Z("wish-text").value="",this.closeCompose(),he("트리에 소원을 걸었어요"),fe("wish_hang",{orn:this.orn,anon:Z("wish-anon").checked})):(Z("wish-err").textContent=bu[t.why],fe("wish_reject",{why:t.why}));return}}openHung(t){this.openOnLand=null;const e=this.find(t);!e||this.composing||(this.openCard(e),this.afterHangId=t,this.renderCard())}find(t){return this.hidden.has(t)?null:this.tree.getWish(t)??this.extra.get(t)??null}nearTree(t=kM){const e=this.game.player.pos;return Math.hypot(e.x,e.z)<t}canReadNearby(){return this.game.mode==="walk"&&!this.midnight.showing&&!this.composing&&!this.viewing&&this.nearTree()}readable(){const t=this.tree.readable();if(t!==this.landed){this.landed=t,this.ordered=[...t.filter(n=>!this.mine.has(n.id)),...t.filter(n=>this.mine.has(n.id))];const e=`${t.length}개`;this.readCount.textContent!==e&&(this.readCount.textContent=e),this.readButton.disabled=t.length===0}return this.ordered}buildCompose(){const t=Z("wish-orns");for(const i of $a){const r=document.createElement("button");r.className="orn"+(i.id===this.orn?" on":""),r.dataset.id=i.id,r.title=i.label,r.setAttribute("aria-label",i.label),r.innerHTML=`<i class="orn-${i.id}" style="--c:${i.color}"></i>`,r.addEventListener("click",()=>{this.orn=i.id;for(const a of t.children)a.classList.toggle("on",a.dataset.id===i.id)}),t.appendChild(r)}const e=Z("wish-text");e.maxLength=wa;const n=Z("wish-count");e.addEventListener("input",()=>{n.textContent=`${e.value.length}/${wa}`,Z("wish-err").textContent=""}),e.addEventListener("keydown",i=>{i.key==="Enter"&&!i.isComposing&&this.send(),i.key==="Escape"&&this.closeCompose()}),Z("wish-cancel").addEventListener("click",()=>this.closeCompose()),Z("wish-send").addEventListener("click",()=>this.send()),Z("wish-modal").addEventListener("click",i=>{i.target===Z("wish-modal")&&this.closeCompose()})}get composing(){return!Z("wish-modal").hidden}openCompose(){this.closeCard(),this.game.closeCard();const t=Z("wish-text");Z("wish-err").textContent="",Z("wish-count").textContent=`${t.value.length}/${wa}`,Z("wish-modal").hidden=!1,setTimeout(()=>t.focus(),50),fe("wish_open",{total:this.total})}closeCompose(){Z("wish-modal").hidden=!0,Z("wish-text").blur()}send(){if(this.sending)return;const e=Z("wish-text").value.trim();if(e.length<2){Z("wish-err").textContent=bu.empty;return}this.sending=!0,Z("wish-send").disabled=!0,this.game.net.send({t:"wish",text:e,orn:this.orn,anon:Z("wish-anon").checked}),setTimeout(()=>{this.sending&&(this.sending=!1,Z("wish-send").disabled=!1,Z("wish-err").textContent="연결이 불안정해요. 다시 눌러 주세요")},6e3)}click(t){if(this.midnight.showing)return!1;const e=this.tree.pick(t);if(!e)return!1;const n=this.tree.getWish(e);return n?(this.openCard(n),!0):!1}openCard(t,e=!1){this.game.closeCard(),this.viewing?.id!==t.id&&(Z("wish-copied").hidden=!0,this.afterHangId=null,this.arrivedId=null),this.browsing=e,this.viewing=t,this.tree.highlight(t.id),this.renderCard(),Z("wish-card").hidden=!1,this.game.sound.tick(),fe("wish_view",{mine:this.mine.has(t.id)})}closeCard(){this.viewing&&(this.viewing=null,this.browsing=!1,this.afterHangId=null,this.arrivedId=null,this.tree.highlight(null),Z("wish-card").hidden=!0)}pageBy(t){if(!this.browsing||!this.viewing)return;const e=this.readable(),n=e.findIndex(i=>i.id===this.viewing?.id);n>=0&&e[n+t]&&this.openCard(e[n+t],!0)}renderPager(){const t=this.browsing?this.readable():[],e=t.findIndex(o=>o.id===this.viewing?.id);if(Z("wish-pager").hidden=e<0,e<0)return;const n=Z("wish-position"),i=`${e+1}/${t.length}`;n.textContent!==i&&(n.textContent=i);const r=document.activeElement,a=t.length<2;this.prevButton.hidden=this.nextButton.hidden=a,this.prevButton.disabled=e===0,this.nextButton.disabled=e===t.length-1,a&&(r===this.prevButton||r===this.nextButton)?Z("wish-card").querySelector("[data-close]")?.focus({preventScroll:!0}):r===this.prevButton&&this.prevButton.disabled?this.nextButton.focus({preventScroll:!0}):r===this.nextButton&&this.nextButton.disabled&&this.prevButton.focus({preventScroll:!0})}renderCard(){const t=this.viewing;if(!t)return;Z("wish-card-text").textContent=t.text,Z("wish-card-meta").textContent=`${t.name}  ${zM(t.createdAt)}`;const e=Z("wish-cheer-count"),n=`응원 ${t.cheers}명`;e.textContent!==n&&(e.textContent=n);const i=this.cheered.has(Ou(t)),r=Z("wish-cheer"),a=i?"응원했어요":Nu;r.textContent!==a&&(r.textContent=a),r.disabled=i;const o=this.mine.has(t.id);Z("wish-report").hidden=o,Z("wish-card-head").hidden=this.afterHangId!==t.id,Z("wish-ask-row").hidden=!o,Z("wish-cheer-row").hidden=o,Z("wish-share").hidden=o,Z("wish-own-slot").hidden=o||this.arrivedId!==t.id,Z("wish-own").disabled=!i,this.renderPager()}cheer(t){const e=Ou(t);if(this.mine.has(t.id)||this.cheered.has(e))return;if(!this.game.net.send({t:"cheer",id:t.id})){he("연결이 불안정해요. 다시 눌러 주세요");return}this.cheered.add(e),this.saveSet(Uu,this.cheered),this.renderCard();const n=this.tree.slotWorld(t.id);n&&this.game.fx.hearts(n,2),this.game.sound.chime("pet"),fe("wish_cheer")}report(t){confirm("이 소원을 신고할까요?")&&(this.game.net.send({t:"wishReport",id:t.id}),this.hidden.add(t.id),this.saveSet(Du,this.hidden),this.closeCard(),this.tree.remove(t.id),this.extra.delete(t.id),he("신고했어요"),fe("wish_report"))}shareUrl(t){const e=document.querySelector('meta[name="share-base"]')?.content??"",n=new URL(e.startsWith("https://")?e+"/":location.href);return n.search="",n.hash="",n.searchParams.set("w",t.id),n.toString()}async share(t){const e=this.shareUrl(t),n=this.mine.has(t.id),r=`${n?"명동 트리에 소원을 걸었어요.":"명동 트리에 걸린 소원이에요."} ‘${Nu}’를 눌러 줄래요?`,a={mine:n,after_hang:this.afterHangId===t.id};if(navigator.share)try{await navigator.share({title:"눈사람 동네",text:r,url:e}),fe("wish_share",{...a,method:"share"});return}catch(o){if(o?.name==="AbortError"){fe("wish_share",{...a,method:"share_cancel"});return}}try{await navigator.clipboard.writeText(`${r}
${e}`),fe("wish_share",{...a,method:"clipboard"}),this.viewing?.id===t.id?(Z("wish-copied").hidden=!1,he("링크를 복사했어요")):he("링크를 복사했어요. 대화방에 붙여 넣어 주세요",4e3)}catch{fe("wish_share",{...a,method:"prompt"}),prompt("아래 글을 복사해서 대화방에 붙여 넣어 주세요",`${r} ${e}`)}}isMine(t){return this.mine.has(t)}arrive(t){fe("wish_link_enter");const e=this.find(t);if(e)return this.openArrived(e);this.awaiting=t,this.game.net.send({t:"wishGet",id:t}),this.poseAt(null,1.6),setTimeout(()=>{this.awaiting===t&&(this.awaiting=null,he("트리에서 내려간 소원이에요",3500))},4e3)}openArrived(t){this.poseAt(t.id,1.6),this.openCard(t),this.arrivedId=t.id,this.renderCard()}poseAt(t,e=.9){const n=t&&this.tree.slotWorld(t)||new E(0,4,3),i=new E(n.x,0,n.z);i.lengthSq()<.01&&i.set(0,0,1),i.normalize();const r=new E(i.z,0,-i.x),a=i.clone().multiplyScalar(4.2).addScaledVector(r,-1.9);this.game.teleport(a,Math.atan2(-i.x,-i.z));const o=this.game.camera.aspect<.9?7.5:5.5,l=new E(n.x,Math.max(2.4,n.y),n.z),c=l.clone().addScaledVector(i,o).addScaledVector(r,-.6);c.y=Math.max(2.2,l.y+.5),this.game.flyTo(c,l,e)}update(t,e){if(this.tree.tick(t),this.midnight.update(t),this.tree.showPaperTags(this.nearTree()&&!this.midnight.showing&&!e),this.landed!==this.tree.readable()){const i=this.readable();this.browsing&&(i.some(r=>r.id===this.viewing?.id)?this.renderPager():this.closeCard())}const n=e||!this.canReadNearby();this.readButton.hidden!==n&&(this.readButton.hidden=n)}saveSet(t,e){try{localStorage.setItem(t,JSON.stringify([...e].slice(-300)))}catch{}}}function zM(s){const t=new Date(s);return`${t.getMonth()+1}월 ${t.getDate()}일`}const Fu=3.4,HM=.35,ku=2.1,Ii=.75,VM=.04,Bu=20*6e4,GM=new Ga(1,20).rotateX(-Math.PI/2),WM=new qe({color:"#a9c6e8",roughness:.15,metalness:.1,transparent:!0,opacity:0,depthWrite:!1});class XM{constructor(t,e,n,i,r,a,o,l,c){this.scene=t,this.camera=e,this.controls=n,this.world=i,this.field=r,this.player=a,this.sound=o,this.net=l,this.stick=c,this.fx=new Uy(t),this.wish=new BM(this),t.add(a.group),a.pos.set((Math.random()<.5?-1:1)*(4.2+Math.random()*1.5),0,27.5+Math.random()*3),a.yaw=Math.PI,a.onStep=h=>{const u=r.sample(a.pos.x,a.pos.z)>.2;o.crunch(u?.55:.18),r.footprint(a.pos.x,a.pos.z,a.yaw,h)};try{this.hidden=new Set(JSON.parse(localStorage.getItem("snowman-town:hidden")??"[]"))}catch{}n.addEventListener("start",()=>this.dragging=!0),n.addEventListener("end",()=>{this.dragging=!1,this.dragEndT=0}),l.onMessage=h=>this.onServer(h);for(const h of i.sparrows)h.onFlush=u=>{const{near:f,pan:d}=this.hear(u,20);f>0&&this.sound.chirp(f,d)};window.addEventListener("keydown",h=>{if(h.target.tagName==="INPUT"||h.code==="Space"&&h.target.closest("#wish-read, #wish-card button"))return;if(this.keys.add(h.code),h.code==="Space"){h.preventDefault();const f=this.currentActions()[0];f&&this.act(f.id)}h.code==="Escape"&&(this.closeCard(),this.wish.closeCard());const u=Number(h.key);u>=1&&u<=Pa.length&&this.mode!=="decorating"&&this.react(Pa[u-1])}),window.addEventListener("keyup",h=>this.keys.delete(h.code)),window.addEventListener("blur",()=>this.keys.clear()),Z("card").querySelector("[data-close]").addEventListener("click",()=>this.closeCard()),Z("pet").addEventListener("click",()=>this.viewing&&this.pet(this.viewing)),Z("share").addEventListener("click",()=>this.viewing&&void this.share(this.viewing)),Z("photo").addEventListener("click",()=>this.viewing&&this.onPhoto(this.viewing)),Z("report").addEventListener("click",()=>this.viewing&&this.report(this.viewing))}scene;camera;controls;world;field;player;sound;net;stick;ents=new Map;remotes=new Map;ducks=new Map;fx;mode="walk";editor=null;weather={snowing:!1,temp:null,code:null,firstSnow:!1,updatedAt:0};onEvent=()=>{};onAction=()=>{};onWeather=()=>{};onPhoto=()=>{};mold="duck";rolling=null;helping=null;moveTarget=null;keys=new Set;ray=new Zm;camTween=null;stackTween=null;pending=new Map;melting=[];dragging=!1;dragEndT=99;vel=new E;breathT=2;lastMove=null;camYawVel=0;followMode=!0;director=!1;camPushing=!1;camSettle=0;viewOff=0;sentKey="";sentT=0;boardT=1;lead=0;sph=new Hl;bumpCooldown=0;capToastT=0;viewing=null;idSeq=0;stateT=0;cardT=0;welcomed=!1;grewOnce=!1;myBubble=null;myBubbleT=0;hidden=new Set;capturing=!1;wish;get you(){return this.net.you}isMine(t){return t.crew.includes(this.you)}onServer(t){switch((t.t==="welcome"||t.t.startsWith("wish"))&&this.wish.onServer(t),t.t){case"welcome":{for(const e of[...this.ents.values()])e!==this.rolling&&this.removeEnt(e);for(const e of this.remotes.values())e.dispose();this.remotes.clear();for(const e of this.ducks.values())this.scene.remove(e.obj);this.ducks.clear();for(const e of t.snowmen)this.hidden.has(e.id)||this.addEnt(e);for(const e of t.players)this.addRemote(e);for(const e of t.ducks)this.addDuck(e);this.setWeather(t.weather),this.refreshCount(),this.refreshPresence(),this.welcomed||(this.welcomed=!0,setTimeout(()=>this.sound.toll(1),2600),this.arriveFromLink());return}case"join":t.p.id!==this.you&&this.addRemote(t.p),this.refreshPresence();return;case"leave":{const e=this.remotes.get(t.id);e&&(this.helping===e&&this.stopHelping("같이 밀던 사람이 동네를 떠났어요"),e.dispose(),this.remotes.delete(t.id)),this.refreshPresence();return}case"st":for(const e of t.ps){const n=e[0]===this.you?void 0:this.remotes.get(e[0]);n&&Jx(e,n.state)}return;case"snowman":return this.upsert(t.s);case"remove":{const e=this.ents.get(t.id);if(!e||e===this.rolling)return;this.editor?.editingId()===t.id&&this.editor.forceClose(t.why==="melt"?"눈사람이 녹았어요":"눈사람이 사라졌어요"),this.viewing===e&&this.closeCard(),t.why==="melt"?this.meltAway(e):t.why!=="pick"&&t.why!=="stack"?(this.fx.puff(new E(e.data.pos[0],e.built.height*.5,e.data.pos[1]),22,1.2),this.removeEnt(e)):this.removeEnt(e),this.refreshCount();return}case"duck":this.addDuck(t.d);return;case"duckRemove":{const e=this.ducks.get(t.id);e&&(this.fx.puff(e.obj.position.clone().setY(.15),6,.4),this.scene.remove(e.obj),this.ducks.delete(t.id));return}case"react":t.id===this.you?this.showMyBubble(t.e):this.remotes.get(t.id)?.react(t.e);return;case"weather":this.setWeather(t.w);return;case"notice":he(t.msg);return;case"full":this.onAction("full"),he("채널이 가득 찼어요",4e3);return}}setWeather(t){const e=this.weather.snowing;this.weather=t,this.world.setHeavySnow(t.snowing),this.onWeather(t),t.snowing&&!e&&this.welcomed&&he("서울에 눈이 오기 시작했어요",4e3)}addRemote(t){if(this.remotes.has(t.id))return;const e=new Ny(this.scene,t);this.remotes.set(t.id,e),e.model.onStep=n=>{const{near:i,pan:r}=this.hear(e.model.pos,16);if(i<=0)return;const a=this.field.sample(e.model.pos.x,e.model.pos.z)>.2;this.sound.crunch((a?.5:.16)*Math.pow(i,1.5),r||.001),this.field.footprint(e.model.pos.x,e.model.pos.z,e.model.yaw,n)},this.welcomed&&this.sound.hello()}hear(t,e){const n=t.x-this.player.pos.x,i=t.z-this.player.pos.z,r=Math.hypot(n,i),a=this.camera.getWorldDirection(new E),o=r<.3?0:De.clamp((n*-a.z+i*a.x)/r*.8,-1,1);return{near:Math.max(0,1-r/e),pan:o}}ambience(t){const e=(l,c)=>{const h=new E(Math.sin(c),0,Math.cos(c));this.fx.breath(l.clone().addScaledVector(h,.34).setY(.98),h)};this.breathT-=t,this.breathT<=0&&this.mode!=="decorating"&&(this.breathT=2.4+Math.random()*1.4,e(this.player.pos,this.player.yaw));let n=0,i=.5,r=0;for(const l of this.remotes.values())if(l.breathT-=t,l.breathT<=0&&(l.breathT=2.4+Math.random()*1.6,l.model.group.visible&&l.model.pos.distanceTo(this.player.pos)<22&&e(l.model.pos,l.model.yaw)),l.rollLevel>.05&&l.ballPos){const{near:c,pan:h}=this.hear(l.ballPos,18),u=l.rollLevel*Math.pow(c,1.5);u>n&&(n=u,i=l.ballR,r=h)}this.sound.rollFar(n,i,r);let a=0,o=0;for(const l of this.world.stalls){const{near:c,pan:h}=this.hear(l,11);c>a&&(a=c,o=h)}this.sound.sizzle(a,o)}refreshPresence(){Z("channel").textContent=this.net.offline?"혼자":`${this.net.channel}채널`,Z("presence").textContent=`${this.remotes.size+1}명`}upsert(t){if(this.hidden.has(t.id))return;const e=this.ents.get(t.id);if(e===this.rolling&&this.rolling)return;if(this.stackTween?.target.data.id===t.id){this.pending.set(t.id,t);return}if(!e){this.addEnt(t),this.refreshCount();return}const n=zu(e.data);for(this.editor?.editingId()===t.id&&!t.done?Object.assign(e.data,{...t,...Ua(e.data)}):e.data=t;e.quats.length<e.data.balls.length;)e.quats.push(new dn().random());zu(e.data)!==n&&(this.rebuild(e),t.done&&!n.includes('"done":true')&&(e.wobbleV=1.4)),this.viewing===e&&this.renderCard(e),this.refreshCount()}newId(){return`u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}${(this.idSeq++).toString(36)}`}addEnt(t){const e=t.balls.map(()=>new dn().random()),n=du(t,e);this.scene.add(n.root);const i={data:t,built:n,quats:e,label:null,wobble:0,wobbleV:0,puddle:null};return this.ents.set(t.id,i),this.refreshLabel(i),i}rebuild(t){this.scene.remove(t.built.root),t.built.dispose(),t.built=du(t.data,t.quats),this.scene.add(t.built.root),this.refreshLabel(t)}removeEnt(t){this.scene.remove(t.built.root),t.built.dispose(),this.disposeLabel(t),t.puddle&&this.scene.remove(t.puddle),this.ents.delete(t.data.id)}meltAway(t){this.ents.delete(t.data.id),this.disposeLabel(t);const e=t.built.root,n=t.puddle;this.melting.push({root:e,t:0,dispose:()=>{this.scene.remove(e),t.built.dispose(),n&&this.scene.remove(n)}})}disposeLabel(t){t.label&&(this.scene.remove(t.label),t.label.material.map?.dispose(),t.label.material.dispose(),t.label=null)}refreshLabel(t){this.disposeLabel(t),!(!t.data.done||!t.data.name)&&(t.label=Na(t.data.name,{size:.038,bg:"rgba(255,255,255,0.85)",fg:"#1e2838",fixed:!0}),t.label.position.set(t.data.pos[0],t.built.height+.45,t.data.pos[1]),this.scene.add(t.label))}refreshCount(){}addDuck(t){if(this.ducks.has(t.id))return;const e=by(t.mold);e.position.set(t.pos[0],0,t.pos[1]),e.rotation.y=t.rotY,this.scene.add(e),this.ducks.set(t.id,{data:t,obj:e})}click(t){if(this.ray.setFromCamera(t,this.camera),this.mode==="decorating"){this.editor?.handleClick(this.ray);return}if(this.mode==="stacking"||this.mode==="helping"||this.wish.click(this.ray))return;const e=[...this.ents.values()].filter(a=>a!==this.rolling).map(a=>a.built.root),n=this.ray.intersectObjects(e,!0)[0];if(n){const a=this.entOf(n.object);if(a?.data.done){this.openCard(a);return}}const r=this.ray.intersectObject(this.world.ground,!1)[0]?.point??n?.point;r&&(this.moveTarget=new E(De.clamp(r.x,-In,In),0,De.clamp(r.z,-In,In)))}entOf(t){for(;t;){for(const e of this.ents.values())if(e.built.root===t)return e;t=t.parent}}nearest(t=ku){let e=null,n=1/0;for(const i of this.ents.values()){if(i===this.rolling)continue;const r=Math.hypot(i.data.pos[0]-this.player.pos.x,i.data.pos[1]-this.player.pos.z)-i.data.balls[0];r<t&&r<n&&(n=r,e=i)}return e}nearRollingRemote(){for(const t of this.remotes.values()){const e=t.ballPos;if(!(!e||t.state.mode!=="rolling")&&Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)<t.ballR+1.8)return t}return null}stackTarget(){if(!this.rolling)return null;const t=this.rolling.data.balls[0],[e,n]=this.rolling.data.pos;let i=null,r=1/0;for(const a of this.ents.values()){if(a===this.rolling||a.data.done||a.data.balls.length>=Wd)continue;const o=Math.hypot(a.data.pos[0]-e,a.data.pos[1]-n)-a.data.balls[0]-t;o<.9&&o<r&&(r=o,i=a)}return i}pushers(){let t=1;for(const e of this.remotes.values())e.state.mode==="helping"&&e.state.help===this.you&&t++;return t}currentActions(){if(this.mode==="rolling"){const a=[];return this.stackTarget()&&a.push({id:"stack",label:"위에 올리기",main:!0}),a.push({id:"release",label:"놓기",main:a.length===0}),a}if(this.mode==="helping")return[{id:"unhelp",label:"그만 밀기",main:!0}];if(this.mode!=="walk")return[];const t=[];this.nearRollingRemote()&&t.push({id:"help",label:"같이 밀기",main:!0});const n=this.nearest(),i=this.decoTarget(n);if(!n&&i&&t.push({id:"decorate",label:"꾸미기",main:!t.length}),n&&!n.data.done){const a=this.isMine(n.data);a&&n.data.balls.length>=2&&t.push({id:"decorate",label:"꾸미기",main:!t.length}),a&&n.data.balls.length===1&&t.push({id:"resume",label:"다시 굴리기",main:!t.length}),n.data.owner===this.you&&t.push({id:"destroy",label:"허물기"})}else n&&n.data.done&&(t.push({id:"view",label:"구경하기",main:!t.length}),t.push({id:"pet",label:"멋져요"}));this.wish.nearTree()&&t.push({id:"wish",label:"소원 걸기",main:t.length===0}),t.push({id:"make",label:"눈덩이 만들기",main:t.length===0});const r=Ec.find(a=>a.id===this.mold);return t.push({id:"mold",label:`${r.label} 찍기`}),t}decoTarget(t){const e=t??this.nearest(ku+1.8);return e&&!e.data.done&&this.isMine(e.data)&&e.data.balls.length>=2?e:null}act(t){this.onAction(t),this.sound.tick();const e=t==="decorate"?this.decoTarget(this.nearest()):this.nearest();switch(t){case"make":return this.makeBall();case"release":return this.release();case"stack":return this.stack();case"resume":e&&this.resume(e);return;case"decorate":e&&this.editor&&(this.editor.open(e),this.onEvent("decorate"));return;case"destroy":e&&(this.fx.puff(new E(e.data.pos[0],e.built.height*.5,e.data.pos[1]),26,1.4),this.sound.thump(.3),this.net.send({t:"destroy",id:e.data.id}),this.removeEnt(e));return;case"view":e&&this.openCard(e);return;case"pet":e&&this.pet(e);return;case"help":{const n=this.nearRollingRemote();n&&(this.helping=n,this.mode="helping",this.moveTarget=null,this.sound.crunch(.6),he(`${n.state.name} 님과 같이 미는 중`));return}case"unhelp":return this.stopHelping();case"mold":return this.stampMold();case"wish":return this.wish.openCompose()}}stopHelping(t){this.helping=null,this.mode="walk",t&&he(t)}forward(){return new E(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw))}makeBall(){const t=this.forward(),e=this.player.pos.clone().addScaledVector(t,ps+Ii);if(this.field.sample(e.x,e.z)<.2){he("눈이 있는 곳에서 만들 수 있어요");return}if(this.blocked(e,ps,null)){he("조금 넓은 곳에서 만들어요");return}const n=Jd(this.newId(),this.player.group.name,this.you,[e.x,e.z],ps,this.net.now()),i=this.addEnt(n);this.rolling=i,this.mode="rolling",this.moveTarget=null,this.grewOnce=!1,this.sound.crunch(.9),this.fx.puff(e,6,.5),this.returnCamera(.6),this.onEvent("make")}resume(t){const e=t.data.balls[0],n=new E(t.data.pos[0]-this.player.pos.x,0,t.data.pos[1]-this.player.pos.z).normalize();this.player.yaw=Math.atan2(n.x,n.z),this.player.pos.set(t.data.pos[0],0,t.data.pos[1]).addScaledVector(n,-(e+Ii)),this.rolling=t,this.mode="rolling",this.moveTarget=null,this.net.send({t:"pick",id:t.data.id}),this.returnCamera(.6)}ballState(t){const e=t.built.balls[0].quaternion;return{id:t.data.id,r:t.data.balls[0],x:t.data.pos[0],z:t.data.pos[1],q:[e.x,e.y,e.z,e.w]}}release(){if(!this.rolling)return;this.lastMove=null;const t=this.rolling;this.net.send({t:"place",ball:this.ballState(t)}),this.rolling=null,this.mode="walk",this.sound.roll(0,t.data.balls[0]),this.sound.crunch(.6),this.onEvent("release")}stack(){const t=this.stackTarget(),e=this.rolling;if(!t||!e)return;const n=e.data.balls[0],i=Qd(t.data.balls[t.data.balls.length-1],n);if(i==="big")return he("아래 눈덩이보다 커요");if(i==="small")return he("조금 더 키워야 올릴 수 있어요");this.net.send({t:"stack",ball:this.ballState(e),target:t.data.id}),t.data.balls.length===1&&(t.data.rotY=Math.atan2(this.player.pos.x-t.data.pos[0],this.player.pos.z-t.data.pos[1]),this.rebuild(t));const r=e.built.balls[0],a=new E;r.getWorldPosition(a);const o=Ac([...t.data.balls,n]),l=new E(t.data.pos[0],o[o.length-1],t.data.pos[1]),c=r.getWorldQuaternion(new dn);this.scene.remove(e.built.root),this.ents.delete(e.data.id),r.removeFromParent(),r.position.copy(a),r.quaternion.copy(c),this.scene.add(r),this.stackTween={ball:r,from:a,to:l,target:t,r:n,quat:c,prevLen:t.data.balls.length,t:0},this.rolling=null,this.mode="stacking",this.sound.roll(0,n)}finishStack(){const t=this.stackTween;this.scene.remove(t.ball);const e=t.target,n=e.built.root.getWorldQuaternion(new dn).invert();e.quats[t.prevLen]=n.multiply(t.quat),this.stackTween=null;const i=this.pending.get(e.data.id);this.pending.delete(e.data.id),i?e.data=i:e.data.balls.length===t.prevLen&&(e.data.balls.push(t.r),e.data.crew.includes(this.you)||e.data.crew.push(this.you)),this.rebuild(e),e.wobbleV=2.2,this.sound.thump(t.r),this.fx.puff(new E(e.data.pos[0],t.to.y-t.r*.7,e.data.pos[1]),18,.9),this.mode="walk",this.onEvent("stack"),e.data.balls.length===2&&he("이제 꾸밀 수 있어요")}stampMold(){const t=this.forward(),e=this.player.pos.clone().addScaledVector(t,.7);if(this.field.sample(e.x,e.z)<.2)return he("눈이 있는 곳에서 찍을 수 있어요");this.field.dig(e.x,e.z,.25,.6),this.net.send({t:"duck",mold:this.mold,x:e.x,z:e.z,rotY:this.player.yaw+(Math.random()-.5)*.4}),this.sound.crunch(.8),this.sound.pop()}pet(t){t.data.done&&(this.net.send({t:"pet",id:t.data.id}),t.data.pets++,t.data.meltAt+=qd,t.wobbleV=.9,this.fx.hearts(new E(t.data.pos[0],t.built.height+.1,t.data.pos[1]),3),this.sound.chime("pet"),this.viewing===t&&this.renderCard(t))}react(t){this.net.send({t:"react",e:t})}showMyBubble(t){this.myBubble&&(this.player.group.remove(this.myBubble),this.myBubble.material.map?.dispose(),this.myBubble.material.dispose()),this.myBubble=Na(t,{size:.36,bg:"rgba(255,255,255,0.94)",fg:"#1e2838"}),this.myBubble.position.y=2.5,this.player.group.add(this.myBubble),this.myBubbleT=2.4}report(t){if(!this.isMine(t.data)&&confirm("이 눈사람을 신고할까요?")){this.net.send({t:"report",id:t.data.id}),this.hidden.add(t.data.id);try{localStorage.setItem("snowman-town:hidden",JSON.stringify([...this.hidden].slice(-300)))}catch{}this.closeCard(),this.removeEnt(t),this.refreshCount(),he("신고했어요")}}shareUrl(t){const e=document.querySelector('meta[name="share-base"]')?.content??"",n=new URL(e.startsWith("https://")?e+"/":location.href);return n.search="",n.hash="",this.net.offline||n.searchParams.set("c",String(this.net.channel)),n.searchParams.set("s",t.data.id),n.toString()}async share(t){const e=this.shareUrl(t),n=`${t.data.name} 보러 와 줘`;this.onEvent("share");try{if(navigator.share){await navigator.share({title:"눈사람 동네",text:n,url:e});return}}catch{}try{await navigator.clipboard.writeText(`${n}
${e}`),he("링크를 복사했어요")}catch{prompt("링크",e)}}arriveFromLink(){const t=new URLSearchParams(location.search).get("w");if(t&&/^[\w-]{1,48}$/.test(t))return this.wish.arrive(t);const e=new URLSearchParams(location.search).get("s");if(!e)return;const n=this.ents.get(e);if(!n){he("이미 녹은 눈사람이에요",3500);return}this.photoPose(n,1.6),this.openCard(n)}openCard(t){this.wish.closeCard(),this.viewing=t,this.renderCard(t),Z("card").hidden=!1}closeCard(){this.viewing=null,Z("card").hidden=!0}renderCard(t){const e=t.data;Z("card-name").textContent=e.name||"이름 없는 눈사람",Z("card-sign").textContent=e.sign;const n=Math.max(0,e.meltAt-this.net.now()),i=this.isMine(e);Z("card-meta").innerHTML=`${YM(e.maker||"익명")}${e.crew.length>1?` 외 ${e.crew.length-1}명`:""}`;const r=Z("card-melt");r.textContent=n>300*24*36e5?"":`${qM(n)} 뒤에 녹아요`,r.classList.toggle("warn",n<Bu),Z("pet-count").textContent=`${e.pets}`,Z("report").hidden=i||e.owner==="park"}flyTo(t,e,n=.7){this.camTween={p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:t,t1:e,t:0,dur:n}}get cameraBusy(){return this.camTween!==null}portrait(){return this.camera.aspect<.9?1.3:1}camWant(){const t=this.mode==="rolling"||this.mode==="helping",e=this.rolling?.data.balls[0]??this.helping?.ballR??0;return t?{h:1.1,lead:(e+Ii)*.7,off:.5,dist:(7+e*3)*this.portrait(),phi:1.17}:{h:1.4,lead:0,off:0,dist:7*this.portrait(),phi:1.4}}camTarget(t,e){return new E(this.player.pos.x+Math.sin(this.player.yaw)*t,e,this.player.pos.z+Math.cos(this.player.yaw)*t)}inputFrame=null;inputForward(){const t=this.dragging||this.keys.has("KeyQ")||this.keys.has("KeyE");if(!this.inputFrame||t){const e=this.camera.position.clone().sub(this.controls.target),n=Math.atan2(e.x,e.z)+Math.PI-this.viewOff;this.inputFrame=new E(Math.sin(n),0,Math.cos(n))}return this.inputFrame.clone()}returnCamera(t=.7,e=!1){const n=this.camWant(),i=this.camera.position.clone().sub(this.controls.target),r=(e||i.x*i.x+i.z*i.z<.01?this.player.yaw+Math.PI:Math.atan2(i.x,i.z)-this.viewOff)+n.off;this.viewOff=n.off,this.lead=n.lead;const a=this.camTarget(n.lead,n.h);this.flyTo(a.clone().add(new E().setFromSphericalCoords(n.dist,n.phi,r)),a,t)}followCam(t){const e=this.camWant(),n=this.camera.position.clone().sub(this.controls.target);this.sph.setFromVector3(n);const i=!this.dragging&&this.dragEndT>1.2,r=this.mode==="decorating"?0:(this.keys.has("KeyQ")?1:0)-(this.keys.has("KeyE")?1:0);let a=r*1.9;if((this.mode==="rolling"||this.mode==="helping")&&!r&&i){const u=this.player.yaw-(this.sph.theta-this.viewOff)-Math.PI,f=Math.atan2(Math.sin(u),Math.cos(u));a=De.clamp(f*2,-2.4,2.4)}else if(this.followMode&&!r&&this.lastMove&&i){const u=Math.atan2(this.lastMove.x,this.lastMove.z)-(this.sph.theta-this.viewOff)-Math.PI;a=Math.sin(u)*De.smoothstep(Math.cos(u),-.9,-.2)*1.4}this.camYawVel+=(a-this.camYawVel)*Math.min(1,t*(r||Math.abs(a)<Math.abs(this.camYawVel)?10:6));const l=1-Math.exp(-t*3),c=(e.off-this.viewOff)*l;this.viewOff+=c,this.sph.theta+=this.camYawVel*t+c;const h=this.mode==="rolling"||this.mode==="helping";h!==this.camPushing&&(this.camPushing=h,this.camSettle=1.4),this.camSettle>0?(this.camSettle-=t,this.sph.phi+=(e.phi-this.sph.phi)*l*1.6,this.sph.radius+=(e.dist-this.sph.radius)*l*1.6):i&&this.lastMove&&(this.sph.phi+=(e.phi-this.sph.phi)*(1-Math.exp(-t*1.2)),h&&this.sph.radius<e.dist&&(this.sph.radius+=(e.dist-this.sph.radius)*l)),this.lead+=(e.lead-this.lead)*l,this.controls.target.lerp(this.camTarget(this.lead,e.h),1-Math.exp(-t*14)),n.setFromSpherical(this.sph),this.camera.position.copy(this.controls.target).add(n)}holeTarget(){if(this.mode==="decorating"||this.capturing)return null;let t=null;if(this.mode==="rolling"&&this.rolling){const e=this.rolling.data;t={p:new E(e.pos[0],e.balls[0]*.86,e.pos[1]),r:e.balls[0]}}else if(this.mode==="helping"&&this.helping?.ballPos){const e=this.helping.ballPos;t={p:new E(e.x,this.helping.ballR*.86,e.z),r:this.helping.ballR}}return{p:this.player.pos.clone().setY(.75),near:1.2+(t?t.r*2+Ii:0),ball:t}}setCapture(t){this.player.setLabelVisible(!t);for(const e of this.remotes.values())e.model.setLabelVisible(!t);for(const e of this.ents.values())e.label&&(e.label.visible=!t);this.capturing=t}teleport(t,e){this.player.pos.copy(t),this.player.yaw=e}photoPose(t,e=.9){const[n,i]=t.data.pos,r=new E(Math.sin(t.data.rotY),0,Math.cos(t.data.rotY)),a=new E(r.z,0,-r.x),o=t.data.balls[0],l=new E(n,0,i).addScaledVector(r,o*.4).addScaledVector(a,-(o+.75));this.teleport(l,t.data.rotY);const c=t.built.height,h=new E(n,c*.5,i).addScaledVector(a,-.4),u=Math.max(3.2,c*1.2+1.9);this.flyTo(h.clone().addScaledVector(r,u).addScaledVector(a,1).add(new E(0,c*.12+.3,0)),h,e)}update(t){this.bumpCooldown-=t,this.capToastT-=t,this.wish.update(t,this.capturing);let e=0;this.lastMove=null,this.mode==="walk"||this.mode==="rolling"?e=this.move(t):this.mode==="helping"?(e=this.followHelp(t),e>.5&&(this.lastMove=this.forward())):this.sound.roll(0,.3);const n=this.mode==="rolling"||this.mode==="helping";if(this.player.animate(t,e,n),this.player.setLabelVisible(!n&&!this.capturing),this.dragEndT+=t,this.mode!=="decorating"&&!this.camTween&&!this.director&&this.followCam(t),this.camTween){const o=this.camTween;o.t=Math.min(1,o.t+t/o.dur);const l=1-Math.pow(1-o.t,3);this.camera.position.lerpVectors(o.p0,o.p1,l),this.controls.target.lerpVectors(o.t0,o.t1,l),o.t>=1&&(this.camTween=null)}if(this.stackTween){const o=this.stackTween;o.t=Math.min(1,o.t+t/.5);const l=o.t<.5?2*o.t*o.t:1-Math.pow(-2*o.t+2,2)/2;o.ball.position.lerpVectors(o.from,o.to,l),o.ball.position.y+=Math.sin(Math.PI*l)*.9,o.t>=1&&this.finishStack()}const i=this.net.now();for(const o of this.ents.values())this.updateEnt(o,t,i);for(let o=this.melting.length-1;o>=0;o--){const l=this.melting[o];l.t+=t/2.2,l.root.scale.set(1+l.t*.6,Math.max(.001,1-l.t),1+l.t*.6),l.t>=1&&(l.dispose(),this.melting.splice(o,1))}for(const o of this.ducks.values()){const l=o.data.meltAt-i,c=l<5*6e4?Math.max(.3,l/(5*6e4)):1;o.obj.scale.set(1,c,1)}const r=this.mode==="decorating"?this.ents.get(this.editor?.editingId()??""):void 0,a=r?Math.hypot(this.camera.position.x-r.data.pos[0],this.camera.position.z-r.data.pos[1]):0;for(const o of this.remotes.values()){o.update(t,(c,h,u,f)=>this.field.dig(c,h,u*.7,Math.min(1,f*2.2)));const l=o.model.pos;o.model.group.visible=!r||Math.hypot(this.camera.position.x-l.x,this.camera.position.z-l.z)>a-.3,this.capturing&&o.model.setLabelVisible(!1)}if(this.myBubble&&(this.myBubbleT-=t,this.myBubbleT<=0&&(this.player.group.remove(this.myBubble),this.myBubble=null)),this.ambience(t),this.world.critters(t,this.player.pos,[this.player.pos,...[...this.remotes.values()].map(o=>o.model.pos)]),this.boardT-=t,this.boardT<=0){this.boardT=4;let o=null;for(const l of this.ents.values())l.data.done&&l.data.owner!=="park"&&l.data.pets>0&&l.data.pets>(o?.pets??0)&&(o=l.data);this.world.setBillboard(o?{name:o.name||"이름 없는 눈사람",maker:o.maker||"익명",pets:o.pets}:null)}if(this.fx.update(t),this.field.update(t),this.viewing&&(Math.hypot(this.viewing.data.pos[0]-this.player.pos.x,this.viewing.data.pos[1]-this.player.pos.z)>25&&this.closeCard(),this.cardT+=t,this.cardT>1&&(this.cardT=0,this.renderCard(this.viewing))),this.stateT+=t,this.stateT>=.1){this.stateT=0;const o=this.player,l={t:"state",x:+o.pos.x.toFixed(2),z:+o.pos.z.toFixed(2),yaw:+o.yaw.toFixed(2),mode:this.mode==="stacking"?"walk":this.mode,ball:this.rolling&&this.mode==="rolling"?this.ballState(this.rolling):null,help:this.helping?.state.id??null},c=JSON.stringify(l);this.sentT+=.1,(c!==this.sentKey||this.sentT>2)&&(this.sentKey=c,this.sentT=0,this.net.send(l))}Ay(this.currentActions(),o=>this.act(o)),Z("molds").hidden=this.mode!=="walk"}updateEnt(t,e,n){let i=1;if(t!==this.rolling){const a=t.data.meltAt-n,o=t.data.done?Bu:5*6e4;if(a<o){const l=Math.max(0,a/o);i=.78+.22*l,t.puddle||(t.puddle=new ae(GM,WM.clone()),t.puddle.position.set(t.data.pos[0],.015,t.data.pos[1]),t.puddle.receiveShadow=!0,this.scene.add(t.puddle)),t.puddle.scale.setScalar(t.data.balls[0]*(1.2+(1-l)*.9)),t.puddle.material.opacity=.15+(1-l)*.45}else t.puddle&&(this.scene.remove(t.puddle),t.puddle=null)}(t.wobble!==0||t.wobbleV!==0)&&(t.wobbleV+=(-90*t.wobble-9*t.wobbleV)*e,t.wobble+=t.wobbleV*e,Math.abs(t.wobble)<5e-4&&Math.abs(t.wobbleV)<.005&&(t.wobble=t.wobbleV=0));const r=1+(1-i)*.45;if(t.built.body.scale.set((1+t.wobble*.5)*r,(1-t.wobble)*i,(1+t.wobble*.5)*r),t.label){const a=Math.hypot(t.data.pos[0]-this.player.pos.x,t.data.pos[1]-this.player.pos.z);t.label.visible=!this.capturing&&(a<13||t===this.viewing),t.label.position.y=t.built.height*i+.45}}followHelp(t){const e=this.helping,n=e.ballPos;if(!n||e.state.mode!=="rolling")return this.stopHelping("공 주인이 손을 뗐어요"),0;const r=[...this.remotes.values()].filter(m=>m.state.mode==="helping"&&m.state.help===e.state.id).map(m=>m.state.id).concat(this.you).sort().indexOf(this.you),a=e.state.yaw,o=new E(Math.sin(a),0,Math.cos(a)),l=new E(-o.z,0,o.x),c=e.ballR,h=[1,-1,1.8,-1.8][r%4]*(.45+c*.55),u=new E(n.x,0,n.z).addScaledVector(o,-(c+Ii*.7)).addScaledVector(l,h),f=this.player.pos.clone();this.player.pos.lerp(u,1-Math.exp(-t*8));let d=a-this.player.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;return this.player.yaw+=d*(1-Math.exp(-t*8)),this.player.pos.distanceTo(f)/Math.max(t,1e-4)}move(t){const e=this.player,n=new E,i=this.keys;let r=(i.has("KeyW")||i.has("ArrowUp")?1:0)-(i.has("KeyS")||i.has("ArrowDown")?1:0),a=(i.has("KeyD")||i.has("ArrowRight")?1:0)-(i.has("KeyA")||i.has("ArrowLeft")?1:0);this.stick.active&&(r=Math.abs(this.stick.y)>.2?this.stick.y:0,a=Math.abs(this.stick.x)>.2?this.stick.x:0);const o=this.rolling,l=o?o.data.balls[0]:0,c=o?this.pushers():1,h=iy(c);mu(o?`지름 ${(l*2).toFixed(1)}m${c>1?`, ${c}명이 미는 중`:""}`:null);const u=3.4-l*1.3,f=e.yaw;let d=0;const m=v=>Math.atan2(Math.sin(v),Math.cos(v));if(!r&&!a&&(this.inputFrame=null),r||a){this.moveTarget=null;const v=this.inputForward(),R=new E(-v.z,0,v.x);n.addScaledVector(v,r).addScaledVector(R,a);const P=Math.min(1,n.length());n.normalize().multiplyScalar(this.stick.active?P:1)}else if(this.moveTarget){n.subVectors(this.moveTarget,e.pos),n.y=0;const v=n.length();v<(o?.05:.12)?(this.moveTarget=null,n.set(0,0,0)):n.normalize().multiplyScalar(o?1:Math.min(1,.25+v/.8))}const _=(l-ps)/(Gl-ps),g=o?Fu*Math.max(.3,1-_*(c>1?.35:.75))*(1+.15*(c-1)):Fu;let p;if(o){if(this.vel.set(0,0,0),n.lengthSq()===0)return this.sound.roll(0,l),0;const v=m(Math.atan2(n.x,n.z)-e.yaw);e.yaw+=De.clamp(v,-u*t,u*t),d=Math.max(0,Math.cos(v))*Math.min(1,n.length()),p=this.forward().multiplyScalar(d)}else{if(this.vel.lerp(n,Math.min(1,t*(n.lengthSq()>this.vel.lengthSq()?12:16))),this.vel.lengthSq()<6e-4)return this.vel.set(0,0,0),0;n.lengthSq()>0&&(e.yaw+=m(Math.atan2(this.vel.x,this.vel.z)-e.yaw)*(1-Math.exp(-t*12))),p=this.vel}this.lastMove=p.lengthSq()>.04?p.clone().normalize():null;const b=e.pos.clone().addScaledVector(p,g*t);if(this.resolve(b,HM),b.x=De.clamp(b.x,-In,In),b.z=De.clamp(b.z,-In,In),o){const v=this.forward(),R=b.clone().addScaledVector(v,l+Ii);if(this.blocked(R,l,o)||Math.abs(R.x)>In||Math.abs(R.z)>In){this.bumpCooldown<=0&&(this.bumpCooldown=1.5,this.sound.crunch(.4)),this.moveTarget=null,this.sound.roll(0,l);const I=e.pos.clone().addScaledVector(v,l+Ii),w=new E(o.data.pos[0],0,o.data.pos[1]);return this.blocked(I,l,o)?this.blocked(w,l,o)||(e.yaw=f):this.placeRolling(I,0,h),0}const P=new E(o.data.pos[0],0,o.data.pos[1]),L=R.distanceTo(P);return e.pos.copy(b),this.placeRolling(R,L,h),l>=h-.001&&c===1&&h<Gl&&this.capToastT<=0&&(this.capToastT=12,he("더 키우려면 같이 밀 사람이 필요해요")),g*d+(e.yaw!==f?1:0)}const M=b.distanceTo(e.pos);return e.pos.copy(b),M/Math.max(t,1e-4)}placeRolling(t,e,n){const i=this.rolling;let r=i.data.balls[0];const a=new E(i.data.pos[0],0,i.data.pos[1]),o=t.clone().sub(a);i.data.pos=[t.x,t.z];const l=i.built.balls[0];if(e>1e-5){const c=new E(o.z,0,-o.x).normalize(),h=new dn().setFromAxisAngle(c,e/r);l.quaternion.premultiply(h),i.quats[0].copy(l.quaternion);const u=t.clone().addScaledVector(o.clone().normalize(),r*.75),f=this.field.sample(u.x,u.z);f>.05&&r<n&&(r=Math.min(n,Math.sqrt(r*r+VM*e*f)),i.data.balls[0]=r,!this.grewOnce&&r>=.45&&(this.grewOnce=!0,this.onEvent("grow"))),this.field.dig(t.x,t.z,r*.7,Math.min(1,e*2.2)),this.sound.roll(Math.min(1,e/.05)*(f>.05?1:.35),r)}else this.sound.roll(0,r);i.built.root.position.set(t.x,0,t.z),l.scale.setScalar(r),l.position.y=r*.86}blocked(t,e,n){for(const i of this.world.colliders)if(Math.hypot(i.x-t.x,i.z-t.z)<i.r+e*.9)return!0;for(const i of this.ents.values())if(i!==n&&Math.hypot(i.data.pos[0]-t.x,i.data.pos[1]-t.z)<i.data.balls[0]+e*.95)return!0;return!1}resolve(t,e){const n=(i,r,a)=>{const o=t.x-i,l=t.z-r,c=Math.hypot(o,l),h=a+e;c<h&&c>1e-4&&(t.x=i+o/c*h,t.z=r+l/c*h)};for(const i of this.world.colliders)n(i.x,i.z,i.r);for(const i of this.ents.values())i!==this.rolling&&n(i.data.pos[0],i.data.pos[1],i.data.balls[0]*.95)}}function zu(s){return JSON.stringify({...Ua(s),balls:s.balls,done:s.done,pos:s.pos})}function qM(s){const t=Math.ceil(s/6e4);return t<60?`${t}분`:`${Math.floor(t/60)}시간 ${t%60}분`}function YM(s){return s.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}class $M{x=0;y=0;active=!1;enabled;base;knob;id=null;R=46;constructor(){if(this.base=document.getElementById("stick"),this.knob=this.base.querySelector(".knob"),this.enabled=matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).has("touch"),this.base.hidden=!this.enabled,!this.enabled)return;const t=n=>{if(n.pointerId!==this.id)return;const i=this.base.getBoundingClientRect();let r=n.clientX-(i.left+i.width/2),a=n.clientY-(i.top+i.height/2);const o=Math.hypot(r,a);o>this.R&&(r=r/o*this.R,a=a/o*this.R),this.knob.style.transform=`translate(${r}px, ${a}px)`,this.x=r/this.R,this.y=-a/this.R};this.base.addEventListener("pointerdown",n=>{this.id=n.pointerId,this.active=!0,this.base.setPointerCapture(n.pointerId),t(n),n.preventDefault()}),this.base.addEventListener("pointermove",t);const e=n=>{n.pointerId===this.id&&(this.id=null,this.active=!1,this.x=this.y=0,this.knob.style.transform="")};this.base.addEventListener("pointerup",e),this.base.addEventListener("pointercancel",e)}show(t){this.enabled&&(this.base.hidden=!t)}}const yi=(s,t,e=1)=>{const n=Math.hypot(s,t,e);return[s/n,t/n,e/n]},jn=(s,t,e=.34,n=.24,i=0)=>[{id:s,b:t,d:yi(-e,n),rot:i},{id:s,b:t,d:yi(e,n),rot:-i}],Kn=(s,t,e,n=5,i=.36,r=-.26)=>Array.from({length:n},(a,o)=>{const l=n===1?0:o/(n-1)*2-1;return{id:s,b:t,d:yi(l*i,r+e*(l*l-.5)),rot:0}}),Vo=(s,t,e=.5)=>[{id:"leaf",b:s,d:yi(-.32,e),rot:t},{id:"leaf",b:s,d:yi(.32,e),rot:-t}],Hu=(s,t,e=[.38,.08,-.22])=>e.map(n=>({id:s,b:t,d:yi(0,n),rot:0})),Go=s=>[{id:"tangerine",b:s,d:yi(-.5,-.08),rot:0},{id:"tangerine",b:s,d:yi(.5,-.08),rot:0}],Vu=36e5,Zn=(s,t,e,n,i)=>({...Tc(),id:s,balls:n,pos:[t,e],rotY:Math.atan2(-t,-e)+(Math.random()-.5)*.5,nose:"carrot",arms:"branch",armPose:0,maker:"",owner:"park",crew:[],pets:0,createdAt:Date.now()-Math.random()*6*Vu,meltAt:Date.now()+365*24*Vu,done:!0,...i});function jM(s=""){return KM().map(t=>({...t,id:t.id+s}))}function KM(){return[Zn("seed-daeri",11,-12,[.72,.55,.4],{name:"김대리",maker:"느린 발걸음",tilt:-7,stuck:[...jn("stone",2,.32,.14),...Vo(2,.45,.42),...Kn("berry",2,-.08,3,.18,-.34)],neck:"lanyard",neckColor:We[1],armPose:0,held:"coffee",sign:"월요일 출근 중",pets:41}),Zn("seed-bear",-12,8,[.7,.5,.38],{name:"하락장 버티는 중",maker:"파란 차트",snow:"dirty",stuck:[...jn("coal",2,.32,.2),...Kn("stone",2,-.14,5),...Vo(2,.5,.48)],nose:"pinecone",armPose:1,hat:"bucket",neck:"scarf",neckColor:We[1],held:"phone",sign:"-32.7% 존버",pets:128}),Zn("seed-hooray",7,13.5,[.8,.6,.45],{name:"첫눈 만세",maker:"작은 솔잎",stuck:[...jn("stone",2),...Kn("stone",2,.16,6,.38),...Go(2),...Hu("button",1)],arms:"mitten",armPose:2,hat:"beanie",hatColor:We[0],neck:"scarf",neckColor:We[2],sign:"첫눈 왔다!!",pets:77}),Zn("seed-kid",9.2,14.8,[.34,.25],{name:"꼬마",maker:"작은 솔잎",stuck:[...jn("stone",1,.3,.2),...Kn("berry",1,.1,3,.18)],arms:null,hat:"beanie",hatColor:We[3],pets:52}),Zn("seed-santa",-9,-14,[.85,.62,.42],{name:"산타 (수습)",maker:"고요한 구름",stuck:[...jn("coal",2),...Kn("berry",2,.12,5),...Go(2),...Hu("coal",1)],arms:"broom",armPose:0,hat:"santa",neck:"scarf",neckColor:We[5],sign:"선물은 아직 준비 중",pets:33}),Zn("seed-tang",16,-8,[.62,.46],{name:"귤 대장",maker:"다정한 이끼",stuck:[...jn("tangerine",1,.34,.22),...Kn("stone",1,.1,4,.26,-.3)],nose:"tangerine",arms:"branch",armPose:1,hat:"crown",neck:"tie",neckColor:We[0],pets:19}),Zn("seed-pot",28,12,[.72,.52,.37],{name:"냄비 장군",maker:"바람 소리",tilt:5,stuck:[...jn("coal",2,.3,.2),...Vo(2,-.5,.44),...Kn("stone",2,-.04,4,.28)],nose:"chili",arms:"broom",armPose:1,hat:"pot",sign:"눈 치우는 중",pets:25}),Zn("seed-coal",-26,-14,[.66,.48,.34],{name:"연탄재 눈사람",maker:"따뜻한 아랫목",snow:"coal",stuck:[...jn("stone",2,.32,.2),...Kn("berry",2,.12,5,.3)],nose:"tangerine",armPose:0,hat:"earmuffs",hatColor:We[4],sign:"따뜻한 겨울 되세요",pets:64}),Zn("seed-quit",12,29,[.72,.54,.38],{name:"퇴사 D-30",maker:"느린 발걸음",tilt:-4,stuck:[...jn("leaf",2,.32,.2,0),...Kn("stone",2,.18,6,.36),...Go(2)],arms:"branch",armPose:2,neck:"tie",neckColor:We[1],held:"bouquet",sign:"퇴사 D-30",pets:203})]}class Gu{tokens;last=Date.now();rate;burst;constructor(t,e){this.rate=t,this.burst=e,this.tokens=e}take(){const t=Date.now();return this.tokens=Math.min(this.burst,this.tokens+(t-this.last)/1e3*this.rate),this.last=t,this.tokens<1?!1:(this.tokens-=1,!0)}}const ZM=["walk","rolling","helping","decorating"],Fa=s=>typeof s=="number"&&Number.isFinite(s),pf=s=>typeof s=="string"&&/^[\w-]{1,48}$/.test(s)?s:null;function Wo(s){if(!s||typeof s!="object")return null;const t=s,e=pf(t.id);if(!e||!Fa(t.r)||!ql(t.x,t.z))return null;const n=Array.isArray(t.q)&&t.q.length===4&&t.q.every(Fa)?t.q:[0,0,0,1],i=Math.hypot(...n)||1;return{id:e,r:Math.min(Gl,Math.max(ps,t.r)),x:t.x,z:t.z,q:[n[0]/i,n[1]/i,n[2]/i,n[3]/i]}}class JM{id;clients=new Map;snowmen=new Map;ducks=new Map;reports=new Map;store;weather;dirty=!1;saveT=0;meltT=0;seq=0;wishes;constructor(t,e,n,i=null){this.id=t,this.wishes=i,this.store=e,this.weather=n;const r=e.load(t),a=r?.snowmen??jM(`-c${t}`);for(const o of a)this.snowmen.set(o.id,o);for(const o of r?.ducks??[])this.ducks.set(o.id,o)}get count(){return this.clients.size}join(t,e,n){if(this.clients.size>=ty){t.send({t:"full",why:"channel"}),t.close();return}for(const[o,l]of this.clients)l.pid===n&&this.leave(o);let i=Da(e.name,8);(!i||Us(i))&&(i="익명의 눈송이");const r={id:n,name:i,hat:/^#[0-9a-f]{6}$/i.test(e.hat)?e.hat:"#e0574f",x:0,z:6,yaw:Math.PI,mode:"walk",ball:null,help:null},a={conn:t,pid:n,state:r,dirty:!1,ops:new Gu(6,14),moves:new Gu(25,40),lastReact:0,lastDuck:0,petAt:new Map};this.clients.set(t,a),t.send({t:"welcome",you:n,channel:this.id,now:Date.now(),players:[...this.clients.values()].filter(o=>o!==a).map(o=>o.state),snowmen:[...this.snowmen.values()],ducks:[...this.ducks.values()],weather:this.weather(),wishes:this.wishes?.shown()??[],wishTotal:this.wishes?.total()??0,event:this.wishes?.eventInfo()}),this.broadcast({t:"join",p:r},t)}leave(t){const e=this.clients.get(t);e&&(this.clients.delete(t),e.state.ball&&this.place(e,e.state.ball),this.broadcast({t:"leave",id:e.pid}))}handle(t,e){const n=this.clients.get(t);if(!n||!e||typeof e!="object")return;if(e.t==="state"){if(!n.moves.take()||!ql(e.x,e.z)||!Fa(e.yaw))return;n.state.x=e.x,n.state.z=e.z,n.state.yaw=e.yaw,n.state.mode=ZM.includes(e.mode)?e.mode:"walk",n.state.ball=n.state.mode==="rolling"?Wo(e.ball):null,n.state.help=n.state.mode==="helping"?pf(e.help):null,n.dirty=!0;return}if(!n.ops.take())return;const i=Date.now();switch(e.t){case"place":{const r=Wo(e.ball);r&&this.place(n,r);return}case"pick":{const r=this.snowmen.get(String(e.id));if(!r||r.done||r.balls.length!==1||!r.crew.includes(n.pid))return;this.remove(r.id,"pick");return}case"stack":{const r=Wo(e.ball),a=this.snowmen.get(String(e.target));if(!r||!a||a.done||a.balls.length>=Wd||Math.hypot(a.pos[0]-r.x,a.pos[1]-r.z)>a.balls[0]+r.r+2||Qd(a.balls[a.balls.length-1],r.r)!=="ok")return;this.snowmen.has(r.id)&&this.remove(r.id,"stack"),a.balls.push(r.r),a.crew.includes(n.pid)||a.crew.push(n.pid),a.balls.length===2&&(a.rotY=Math.atan2(n.state.x-a.pos[0],n.state.z-a.pos[1])),a.meltAt=i+Ma,this.upsert(a);return}case"deco":case"finish":{const r=this.snowmen.get(String(e.id));if(!r||r.done||!r.crew.includes(n.pid))return;const a=gy(e.deco,r.balls.length,this.weather().firstSnow);if(!a)return;if(Object.assign(r,a),r.meltAt=i+Ma,e.t==="finish"){if(r.balls.length<2)return;r.name||(r.name=`${r.maker}의 눈사람`.slice(0,14)),r.done=!0,r.createdAt=i,r.meltAt=i+ly}this.upsert(r);return}case"destroy":{const r=this.snowmen.get(String(e.id));if(!r||r.done||r.owner!==n.pid)return;this.remove(r.id,"destroy");return}case"pet":{const r=this.snowmen.get(String(e.id));if(!r||!r.done||i-(n.petAt.get(r.id)??0)<1200)return;n.petAt.set(r.id,i),r.pets++,r.meltAt=Math.min(i+cy,r.meltAt+qd),this.upsert(r);return}case"report":{const r=this.snowmen.get(String(e.id));if(!r||r.crew.includes(n.pid))return;const a=this.reports.get(r.id)??new Set;a.add(n.pid),this.reports.set(r.id,a),a.size>=uy&&this.remove(r.id,"report");return}case"duck":{if(i-n.lastDuck<600||!ql(e.x,e.z)||!Ec.some(a=>a.id===e.mold))return;if(n.lastDuck=i,this.ducks.size>=fy){const a=[...this.ducks.values()].sort((o,l)=>o.meltAt-l.meltAt)[0];this.ducks.delete(a.id),this.broadcast({t:"duckRemove",id:a.id})}const r={id:`d${this.id}-${i.toString(36)}-${(this.seq++).toString(36)}`,mold:e.mold,pos:[e.x,e.z],rotY:Fa(e.rotY)?e.rotY:0,owner:n.pid,createdAt:i,meltAt:i+hy};this.ducks.set(r.id,r),this.dirty=!0,this.broadcast({t:"duck",d:r});return}case"wish":{if(!this.wishes)return;this.wishes.hang(n.pid,n.state.name,e,r=>n.conn.send(r),i);return}case"cheer":this.wishes?.cheer(n.pid,String(e.id));return;case"wishReport":this.wishes?.report(n.pid,String(e.id));return;case"wishGet":{const r=this.wishes?.get(String(e.id));r&&n.conn.send({t:"wish",w:r,total:this.wishes.total(),only:!0});return}case"react":{if(i-n.lastReact<600||!Pa.includes(e.e))return;n.lastReact=i,this.broadcast({t:"react",id:n.pid,e:e.e});return}}}place(t,e){const n=this.snowmen.get(e.id);if(n&&(n.done||!n.crew.includes(t.pid)))return;if(!n&&this.snowmen.size>=dy){const r=[...this.snowmen.values()].filter(a=>a.owner!=="park").sort((a,o)=>a.meltAt-o.meltAt)[0];r&&this.remove(r.id,"melt")}const i=n??Jd(e.id,t.state.name,t.pid,[e.x,e.z],e.r);i.balls[0]=e.r,i.pos=[e.x,e.z],i.meltAt=Date.now()+Ma,this.upsert(i)}upsert(t){this.snowmen.set(t.id,t),this.dirty=!0,this.broadcast({t:"snowman",s:t})}remove(t,e){this.snowmen.delete(t)&&(this.reports.delete(t),this.dirty=!0,this.broadcast({t:"remove",id:t,why:e}))}broadcast(t,e){for(const[n]of this.clients)n!==e&&n.send(t)}tick(t){const e=[];for(const n of this.clients.values())n.dirty&&(e.push(Zx(n.state)),n.dirty=!1);if(e.length&&this.broadcast({t:"st",ps:e}),t-this.meltT>1e3){this.meltT=t;for(const n of[...this.snowmen.values()])n.meltAt<t&&this.remove(n.id,"melt");for(const n of[...this.ducks.values()])n.meltAt<t&&(this.ducks.delete(n.id),this.dirty=!0,this.broadcast({t:"duckRemove",id:n.id}))}this.dirty&&t-this.saveT>5e3&&this.flush(t)}flush(t=Date.now()){this.saveT=t,this.dirty=!1,this.store.save(this.id,{snowmen:[...this.snowmen.values()],ducks:[...this.ducks.values()]})}}const QM=24*36e5;class tw{list=[];byId=new Map;seq=0;dirty=!1;saveT=0;recent=new Map;modHidden=new Set;store;broadcast=()=>{};event={at:jl,clear:!0};now=()=>Date.now();constructor(t){this.store=t;for(const e of t.load()??[])!e||typeof e.id!="string"||(this.list.push(e),this.byId.set(e.id,e),this.seq=Math.max(this.seq,e.n+1));this.list.sort((e,n)=>e.n-n.n)}visible(t){return!t.hidden&&!this.modHidden.has(t.id)}shown(){const t=this.now(),e=[];for(let n=this.list.length-1;n>=0&&e.length<hn;n--){const i=this.list[n];this.visible(i)&&!this.risenNow(i,t)&&e.push(Zs(i))}return e.reverse()}risenNow(t,e=this.now()){return this.event.clear&&e>=this.event.at&&t.createdAt<this.event.at}risen(){const t=[];for(let e=this.list.length-1;e>=0&&t.length<hn;e--){const n=this.list[e];this.visible(n)&&n.createdAt<this.event.at&&t.push(Zs(n))}return t.reverse()}eventInfo(){const{at:t,clear:e}=this.event,n={at:t,until:t+af,clear:e};return this.now()>=t&&(n.risen=this.risen()),n}total(){let t=0;for(const e of this.list)this.visible(e)&&t++;return t}get(t){const e=this.byId.get(t);return e&&this.visible(e)?Zs(e):null}hang(t,e,n,i,r=Date.now()){const a=(this.recent.get(t)??[]).filter(u=>u>r-QM);if(a.length&&r-a[a.length-1]<oM)return i({t:"wishRes",ok:!1,why:"wait"});if(a.length>=lM)return i({t:"wishRes",ok:!1,why:"day"});const o=dM(n.text);if(!o.ok)return i({t:"wishRes",ok:!1,why:o.why});const l=$a.some(u=>u.id===n.orn)?n.orn:"red",c=this.seq++,h={id:`w${r.toString(36)}${c.toString(36)}`,n:c,text:o.text,orn:l,name:n.anon===!0?rf:e,cheers:0,createdAt:r,owner:t,cheerBy:[],reportBy:[],hidden:!1};if(a.push(r),this.recent.set(t,a),this.list.push(h),this.byId.set(h.id,h),this.list.length>hM){const u=this.list.shift();this.byId.delete(u.id)}this.dirty=!0,i({t:"wishRes",ok:!0,id:h.id}),this.broadcast({t:"wish",w:Zs(h),total:this.total()})}cheer(t,e){const n=this.byId.get(e);!n||!this.visible(n)||n.cheerBy.includes(t)||(n.cheerBy.push(t),n.cheers=n.cheerBy.length,this.dirty=!0,this.broadcast({t:"wishCheer",id:e,n:n.cheers}))}report(t,e){const n=this.byId.get(e);!n||n.owner===t||n.reportBy.includes(t)||(n.reportBy.push(t),this.dirty=!0,n.reportBy.length>=cM&&!n.hidden&&(n.hidden=!0,this.broadcast({t:"wishGone",id:e})))}setModHidden(t){const e=new Set(t);for(const i of e)!this.modHidden.has(i)&&this.byId.has(i)&&this.broadcast({t:"wishGone",id:i});const n=[...this.modHidden].filter(i=>!e.has(i));this.modHidden=e;for(const i of n){const r=this.byId.get(i);r&&this.visible(r)&&!this.risenNow(r)&&this.broadcast({t:"wish",w:Zs(r),total:this.total()})}}tick(t){this.dirty&&t-this.saveT>5e3&&this.flush(t)}flush(t=Date.now()){this.saveT=t,this.dirty=!1,this.store.save(this.list)}}const ew=!0,mf="https://hv6kyh.github.io",Xo="snowman-town:move-attempt-v1",tr="snowman-town:move-marker-v1",nw=864e5;function ic(){return new URLSearchParams(location.search).has("qa")}function sc(s){return JSON.parse(localStorage.getItem(s)??"null")}function Ic(s){if(!s||typeof s!="object")return!1;const{id:t,at:e,qa:n}=s,i=Date.now()-e;return typeof t=="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(t)&&Number.isSafeInteger(e)&&i>=0&&i<nw&&typeof n=="boolean"}async function gf(s,t){try{if(!ew||!Ic(t)||(s==="started"?!/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/.test(location.origin):location.origin!==mf))return!1;const e=JSON.stringify({id:t.id,stage:s,...t.qa||ic()?{qa:!0}:{}}),n=s==="started"?[""]:await Lc();for(const i of n)for(const r of[0,300,900]){r&&await new Promise(a=>setTimeout(a,r));try{const a=await fetch(`${i}/api/nickname-move`,{method:"POST",body:e,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:!0,signal:AbortSignal.timeout(1600)});if(a.status===204)return!0;if(a.status!==409)break}catch{break}}}catch{}return!1}async function iw(){function s(){const t=sc(Xo),e=Ic(t)?{...t,qa:t.qa||ic()}:{id:crypto.randomUUID(),at:Date.now(),qa:ic()};return localStorage.setItem(Xo,JSON.stringify(e)),gf("started",e),e}try{return navigator.locks?await navigator.locks.request(Xo,s):s()}catch{return null}}async function sw(s){if(location.origin!==mf||location.pathname!=="/snowman/play.html"||window.top!==window)return;async function t(){const e=sc(tr);if(e){if(!Ic(e.attempt)){localStorage.removeItem(tr);return}e.key!==s||localStorage.getItem("snowman-town:key")!==s||await gf("joined",e.attempt)&&sc(tr)?.attempt?.id===e.attempt.id&&localStorage.removeItem(tr)}}try{navigator.locks?await navigator.locks.request(tr,t):await t()}catch{}}const Wu="snowman-town:key",Xu="snowman-town:offline";function rw(){try{let s=localStorage.getItem(Wu);return s||(s=Array.from(crypto.getRandomValues(new Uint8Array(18)),t=>t.toString(36).padStart(2,"0")).join(""),localStorage.setItem(Wu,s)),s}catch{return"tmp-"+Math.random().toString(36).slice(2)}}function _f(){return of("channels",s=>Array.isArray(s)&&s.length>0&&s.every(t=>Number.isInteger(t?.id)&&Number.isInteger(t.n)&&Number.isInteger(t.cap)))}class aw{offline=!1;you="";channel=1;offset=0;ws=null;local=null;localConn=null;localTimer=0;hello;retry=0;generation=0;retryTimer=0;onMessage=()=>{};onStatus=()=>{};constructor(t,e,n){this.hello={t:"hello",key:rw(),name:t,hat:e,channel:n},this.channel=n}now(){return Date.now()+this.offset}start(t){return t&&(this.hello={...this.hello,channel:t}),new Promise(e=>{this.connect(()=>e("online"),()=>e("full"),()=>{this.goOffline(),e("offline")})})}goSolo(){this.disconnect(),this.goOffline()}async connect(t,e,n){this.disconnect();const i=this.generation,r=await PM(!t);let a=!1;const o=()=>{if(this.generation!==i||this.offline)return;const l=r.shift();l?this.open(l,t,c=>{a||=c,o()}):a&&e?e():n?n():this.reconnect()};o()}reconnect(){this.onStatus("reconnecting");const t=Math.min(8e3,1e3*2**this.retry++)*(.6+Math.random()*.8);this.retryTimer=window.setTimeout(()=>{this.connect()},t)}disconnect(){this.generation++,clearTimeout(this.retryTimer);const t=this.ws;this.ws=null,t?.close()}open(t,e,n){let i;try{i=new WebSocket(t)}catch{n(!1);return}this.ws=i;let r=!1;const a=l=>{this.ws!==i||r||(clearTimeout(o),this.ws=null,i.close(),n(l))},o=setTimeout(()=>a(!1),2200);i.onopen=()=>{this.ws===i&&i.send(JSON.stringify(this.hello))},i.onmessage=l=>{if(this.ws!==i)return;let c;try{c=JSON.parse(String(l.data))}catch{return}if(c.t==="full"&&!r){a(!0);return}c.t==="welcome"&&!r&&(clearTimeout(o),r=!0,this.retry=0,this.you=c.you,this.channel=c.channel,this.offset=c.now-Date.now(),sw(this.hello.key),this.onStatus("online"),e?.()),this.onMessage(c)},i.onclose=()=>{if(!(this.ws!==i||this.offline)){if(!r)return a(!1);this.ws=null,this.reconnect()}}}goOffline(){this.offline=!0;const t={load(){try{const a=localStorage.getItem(Xu);return a?JSON.parse(a):null}catch{return null}},save(a,o){try{localStorage.setItem(Xu,JSON.stringify(o))}catch{}}},e={snowing:!1,temp:null,code:null,firstSnow:!1,updatedAt:Date.now()},n="snowman-town:offline-wishes",i=new tw({load(){try{return JSON.parse(localStorage.getItem(n)??"null")}catch{return null}},save(a){try{localStorage.setItem(n,JSON.stringify(a.slice(-200)))}catch{}}});i.broadcast=a=>this.local?.broadcast(a),this.local=new JM(1,t,()=>e,i),this.localConn={send:a=>queueMicrotask(()=>this.onMessage(structuredClone(a))),close(){}};const r="p"+this.hello.key.slice(0,11);this.you=r,this.channel=1,this.local.join(this.localConn,this.hello,r),this.localTimer=window.setInterval(()=>{this.local?.tick(Date.now()),i.tick(Date.now())},100),window.addEventListener("pagehide",()=>{this.local?.flush(),i.flush()}),this.onStatus("offline")}send(t){if(this.local&&this.localConn){const e=structuredClone(t);return queueMicrotask(()=>this.local.handle(this.localConn,e)),!0}return this.ws?.readyState!==WebSocket.OPEN?!1:(this.ws.send(JSON.stringify(t)),!0)}dispose(){clearInterval(this.localTimer),this.disconnect()}}async function ow(s,t,e,n){const i=new Image;i.src=s,await i.decode();const r=1080,a=1350,o=250,l=document.createElement("canvas");l.width=r,l.height=a;const c=l.getContext("2d");c.fillStyle="#f6f8fc",c.fillRect(0,0,r,a);const h=a-o,u=Math.max(r/i.width,h/i.height),f=r/u,d=h/u;c.drawImage(i,(i.width-f)/2,(i.height-d)/2,f,d,0,0,r,h),c.fillStyle="#ffffff",c.fillRect(0,h,r,o);const m=(_,g)=>`${_} ${g}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;if(c.fillStyle="#1e2838",c.font=m(800,64),c.textBaseline="alphabetic",c.fillText(cr(c,t.name||"눈사람",760),60,h+100),c.font=m(600,34),c.fillStyle="#677184",c.fillText(cr(c,`${t.maker}${t.crew.length>1?` 외 ${t.crew.length-1}명`:""}`,760),60,h+156),rc(c,60,h+208,r-60,"눈사람 동네"),t.sign){c.save(),c.translate(r-70,70),c.rotate(.06),c.font=m(800,46);const _=Math.min(560,c.measureText(t.sign).width);c.fillStyle="#efe7dc",xf(c,-_-60,0,_+60,92,14),c.fill(),c.fillStyle="#4a3b2c",c.textAlign="right",c.fillText(cr(c,t.sign,560),-30,62),c.restore()}return new Promise(_=>l.toBlob(g=>_(g),"image/jpeg",.92))}const lw="hv6kyh.github.io/snowman",ti=(s,t)=>`${s} ${t}px "Pretendard Variable", Pretendard, system-ui, sans-serif`;function rc(s,t,e,n,i){s.textAlign="left",s.font=ti(600,28),s.fillStyle="#9aa3b2",s.fillText(i,t,e);const r=s.measureText(i+"   ").width;s.font=ti(800,28),s.fillStyle="#1e2838",s.fillText(lw,t+r,e),s.font=ti(600,28),s.fillStyle="#9aa3b2",s.textAlign="right",s.fillText("@make.curious",n,e),s.textAlign="left"}function qu(s,t,e,n,i,r){const a=Math.max(i/t.width,r/t.height),o=i/a,l=r/a;s.drawImage(t,(t.width-o)/2,(t.height-l)/2,o,l,e,n,i,r)}async function vf(s,t,e="feed"){const n=new Image;n.src=s,await n.decode();const i=1080,r=e==="story"?1920:1350,a=document.createElement("canvas");a.width=i,a.height=r;const o=a.getContext("2d");if(o.textBaseline="alphabetic",e==="feed"){const c=r-330;qu(o,n,0,0,i,c),o.fillStyle="#ffffff",o.fillRect(0,c,i,330),o.fillStyle="#1e2838",o.font=ti(800,54);const h=Yu(o,t.text,i-120,2);h.forEach((u,f)=>o.fillText(u,60,c+92+f*70)),o.font=ti(600,32),o.fillStyle="#677184",o.fillText(cr(o,t.name,760),60,c+92+h.length*70+8),rc(o,60,r-40,i-60,"눈사람 동네 명동 트리")}else{qu(o,n,0,0,i,r);const l=o.createLinearGradient(0,r*.45,0,r);l.addColorStop(0,"rgba(20,24,40,0)"),l.addColorStop(1,"rgba(20,24,40,0.45)"),o.fillStyle=l,o.fillRect(0,0,i,r);const c=60,h=i-c*2,u=56;o.font=ti(800,60);const f=Yu(o,t.text,h-u*2,3),d=124+f.length*80+52+40+62+52,_=r-300-d;o.fillStyle="rgba(255,255,255,0.96)",xf(o,c,_,h,d,36),o.fill();let g=_+56+30;o.font=ti(700,32),o.fillStyle="#d4553f",o.fillText("명동 트리에 건 소원",c+u,g),g+=114,o.font=ti(800,60),o.fillStyle="#1e2838",f.forEach((p,b)=>o.fillText(p,c+u,g+b*80)),g+=(f.length-1)*80+60,o.font=ti(600,34),o.fillStyle="#677184",o.fillText(cr(o,t.name,h-u*2),c+u,g),g+=40,o.fillStyle="rgba(30,40,56,0.09)",o.fillRect(c+u,g,h-u*2,2),rc(o,c+u,g+62,c+h-u,"눈사람 동네")}return new Promise(l=>a.toBlob(c=>l(c),"image/jpeg",.92))}function Yu(s,t,e,n){const i=[];let r="";for(const a of t)if(s.measureText(r+a).width>e){if(i.push(r),r=a.trimStart(),i.length===n)return i}else r+=a;return r&&i.push(r),i.slice(0,n)}function cr(s,t,e){if(s.measureText(t).width<=e)return t;let n=t;for(;n.length>1&&s.measureText(n).width>e;)n=n.slice(0,-1);return n}function xf(s,t,e,n,i,r){s.beginPath(),s.roundRect(t,e,n,i,r)}const Di=[{text:()=>"눈 위에서 눈덩이를 만들어 보세요",until:"make"},{text:s=>s?"스틱을 밀면 굴러가면서 커져요":"방향키로 밀면 굴러가면서 커져요",until:"grow"},{text:()=>"충분히 커지면 내려놓아요",until:"release"},{text:()=>"작은 눈덩이를 하나 더 굴려서 위에 올려요",until:"stack"},{text:()=>"꾸미기에서 얼굴과 이름을 정해요",until:"finish"}],$u="snowman-town:tutorial";class cw{step=0;el=document.getElementById("tip");touch;constructor(t){this.touch=t;try{this.step=Number(localStorage.getItem($u)??0)||0}catch{}this.el.querySelector("button").addEventListener("click",()=>this.finish()),this.render()}on(t){if(this.step>=Di.length)return;const e=Di.findIndex(n=>n.until===t);e<this.step||(this.step=e+1,this.save(),this.render(),this.step===Di.length-1&&setTimeout(()=>this.step===Di.length-1&&this.finish(),9e3))}finish(){this.step=Di.length,this.save(),this.render()}save(){try{localStorage.setItem($u,String(this.step))}catch{}}render(){const t=Di[this.step];this.el.hidden=!t,t&&(this.el.querySelector("span").textContent=t.text(this.touch))}hide(t){this.step<Di.length&&(this.el.hidden=t)}}const hw="snowman-town:key",uw="snowman-town:name";function dw(s){const t=document.querySelector('meta[name="identity-move-origin"]')?.content;if(!t||t===location.origin||window.top!==window||location.protocol!=="https:")return;function e(){try{const a=localStorage.getItem(hw),o=localStorage.getItem(uw);if(a&&/^(?:[0-7][0-9a-z]){18}$/.test(a)&&o?.trim()&&o.length<=8)return{key:a,name:o}}catch{}return null}if(!e())return;const n=document.createElement("button");n.type="button",n.className="small-btn identity-move",n.textContent="기존 닉네임 옮기기";const i=document.createElement("p");i.role="status",i.hidden=!0,s.after(n,i);function r(a){i.textContent=a,i.hidden=!1}n.onclick=()=>{const a=e();if(!a){r("이 주소에서 저장된 닉네임을 찾지 못했어요.");return}const o=new URL(t==="https://hv6kyh.github.io"?"/snowman/move-nickname.html":"/move-nickname",t);o.searchParams.set("from",location.origin);const l=window.open(o,"_blank","popup"),c=t==="https://hv6kyh.github.io"?iw():Promise.resolve(null);if(!l){r("새 창이 막혔어요. 새 창을 허용한 뒤 다시 눌러 주세요.");return}n.disabled=!0,r("새 창에서 닉네임을 옮기는 중이에요.");let h=!1;function u(m){window.removeEventListener("message",f),clearTimeout(d),n.disabled=!1,r(m)}function f(m){if(!(m.origin!==t||m.source!==l))if(!h&&m.data==="snowman-move:ready"){h=!0;let _;const g=new Promise(p=>{_=setTimeout(()=>p(null),250)});Promise.race([c,g]).then(p=>{clearTimeout(_),l.postMessage({type:"snowman-move:identity",...a,attempt:p},t)})}else h&&m.data==="snowman-move:saved"?u("닉네임을 옮겼어요. 새 창에서 계속할 수 있어요."):h&&m.data==="snowman-move:conflict"?u("새 주소에 다른 기록이 있어요. 두 기록 모두 그대로 뒀어요."):m.data==="snowman-move:failed"&&u("닉네임을 옮기지 못했어요. 기존 기록은 그대로예요.")}const d=setTimeout(()=>{u("닉네임을 옮겼는지 확인하지 못했어요. 새 창을 확인하거나 다시 눌러 주세요.")},2e4);window.addEventListener("message",f)}}const Oe=new Nx({antialias:!0,powerPreference:"high-performance"}),Dc=matchMedia("(pointer: coarse)").matches;Oe.setPixelRatio(new URLSearchParams(location.search).has("rec")?window.devicePixelRatio:Math.min(window.devicePixelRatio,Dc?1.5:2));Oe.setSize(window.innerWidth,window.innerHeight);Oe.shadowMap.enabled=!0;Oe.shadowMap.type=td;Oe.toneMapping=nd;Oe.toneMappingExposure=1;Oe.outputColorSpace=Ae;Z("app").appendChild(Oe.domElement);const ja=new im,sn=new un(55,window.innerWidth/window.innerHeight,.1,600);sn.position.set(0,9,26);const Mn=new kx(sn,Oe.domElement);Mn.enableDamping=!0;Mn.dampingFactor=.08;Mn.enablePan=!1;Mn.minDistance=4;Mn.maxDistance=34;Mn.maxPolarAngle=1.72;Mn.target.set(0,1,0);Mn.enabled=!1;const Uc=new Oy(Dc),hr=new aM(ja,Uc,Dc),pn=new ey,ur=new $M;ur.show(!1);const Un=new URLSearchParams(location.search);vM(!Un.has("rec"));Un.get("w")&&(Z("enter").textContent="친구 소원 보러 가기");document.querySelectorAll(".maker a").forEach(s=>s.addEventListener("click",()=>fe("maker_click",{to:s.textContent?.trim()})));let vn=null;LM();const fw=["포근한","느린","작은","조용한","따뜻한","하얀","동그란","졸린","반짝이는","수줍은","말랑한","꼬마"],pw=["눈송이","펭귄","솔방울","붕어빵","털장갑","귤","눈오리","호빵","목도리","고드름","군고구마","썰매"],ju=s=>s[Math.floor(Math.random()*s.length)],Ka=Z("nick");try{Ka.value=localStorage.getItem("snowman-town:name")??""}catch{}const yf=()=>Ka.value=`${ju(fw)} ${ju(pw)}`;Ka.value||yf();Z("dice").addEventListener("click",yf);dw(Z("enter"));let ka=We[0];const Ku=Z("hat-colors");for(const s of We.slice(0,6)){const t=document.createElement("button");t.className="swatch"+(s===ka?" on":""),t.style.background=s,t.addEventListener("click",()=>{ka=s,Ku.querySelectorAll(".swatch").forEach(e=>e.classList.toggle("on",e===t))}),Ku.appendChild(t)}let vi=Math.min(Qx,Math.max(1,Number(Un.get("c"))||0))||0;_f().then(s=>{s&&(vi||(vi=Mf(s)),wf(s),Z("channel-wrap").hidden=!1)});function Mf(s){const t=s.filter(e=>e.n<e.cap*.8);return t.sort((e,n)=>n.n-e.n),(t[0]??s[0]).id}function wf(s){const t=Z("channels");t.innerHTML="";const e=Math.max(...s.map(r=>r.n)),n=Math.max(0,...s.filter(r=>r.n>0).map(r=>r.id)),i=Math.max(3,n+1,vi);for(const r of s.filter(a=>a.id<=i)){const a=document.createElement("button");a.className="ch"+(r.id===vi?" on":"")+(r.n>0&&r.n===e?" hot":""),a.innerHTML=r.n>0?`${r.id}<small>${r.n}명</small>`:`${r.id}`,a.disabled=r.n>=r.cap,a.addEventListener("click",()=>{vi=r.id,wf(s)}),t.appendChild(a)}}Z("enter").addEventListener("click",async()=>{const s=Z("enter");if(s.disabled)return;s.disabled=!0,s.textContent="들어가는 중";const t=Ka.value.trim().slice(0,8)||"익명의 눈송이";try{localStorage.setItem("snowman-town:name",t)}catch{}pn.start();const e=new aw(t,ka,vi||1),n=new tf(t,ka);n.group.name=t;const i=new XM(ja,sn,Mn,hr,Uc,n,pn,e,ur);i.followMode=ei,e.onStatus=c=>{c==="offline"&&he("지금은 혼자 노는 중이에요",3e3),c==="reconnecting"&&he("다시 연결하는 중",3e3)};let r=await e.start(vi||1);r==="full"&&(r=await mw(e)),fe("enter",{channel:e.channel,offline:e.offline,from_link:Un.has("s"),from_wish:Un.has("w"),touch:ur.enabled}),vn=i,i.editor=new Cy(i);const a=new cw(ur.enabled),o=new Set;i.onEvent=c=>{a.on(c),c==="grow"?(o.has("grow")||fe("grow_first"),o.add("grow")):fe(c==="finish"?"snowman_finish":c)},i.onAction=c=>{c!=="make"&&c!=="release"&&c!=="stack"&&c!=="decorate"&&fe("action",{id:c})},i.onWeather=Zu,Zu(i.weather),i.onPhoto=c=>{_w(i,c)},i.wish.onPhoto=c=>{vw(i,c)},!Un.get("s")&&!Un.get("w")&&i.returnCamera(1.4,!0),Mn.enabled=!0,Z("entry").hidden=!0,Z("hud").hidden=!1,bf(i),gw(i);const l="snowman-town:wish-walk-hint";!Un.has("w")&&!Un.has("s")&&!localStorage.getItem(l)&&window.setTimeout(()=>{i.mode!=="walk"||i.wish.midnight.showing||i.wish.nearTree()||(localStorage.setItem(l,"1"),he("큰길을 따라 광장 트리까지 걸어가 소원을 걸어 보세요.",5200,"wish-walk-hint"),fe("wish_hint_view"))},1600)});async function mw(s){const t=Z("queue"),e=Z("queue-time"),n=Z("enter");t.hidden=!1,n.textContent="자리 기다리는 중";const i=Date.now();fe("queue_wait");let r=!1,a=()=>{};Z("queue-solo").onclick=()=>{r=!0,a()};const o=window.setInterval(()=>{const h=Math.floor((Date.now()-i)/1e3);e.textContent=`기다린 시간 ${Math.floor(h/60)}:${String(h%60).padStart(2,"0")}`},1e3);let l=0,c="offline";for(;!r;){const h=Math.min(2e4,6e3+l*2e3)*(.7+Math.random()*.6);if(await new Promise(_=>{a=_,setTimeout(_,h)}),r)break;l++;const f=(await _f())?.filter(_=>_.n<_.cap),d=f?.length?Mf(f):vi||1,m=await s.start(d);if(m!=="full"){c=m;break}}return r&&s.goSolo(),clearInterval(o),t.hidden=!0,fe("queue_exit",{result:r?"solo":c,secs:Math.round((Date.now()-i)/1e3),tries:l}),r?"offline":c}function Zu(s){const t=Z("weather-chip");t.textContent=s.snowing?"서울에 눈이 와요":"",t.hidden=!t.textContent}function bf(s){const t=Z("molds");t.innerHTML="";for(const e of Ec){const n=document.createElement("button");n.textContent=e.label,n.className=e.id===s.mold?"on":"",n.addEventListener("click",()=>{s.mold=e.id,pn.tick(),bf(s)}),t.appendChild(n)}}function gw(s){const t=Z("reacts");t.innerHTML="";const e=document.createElement("div");e.className="say-list",e.hidden=!0;for(const i of Pa){const r=document.createElement("button");r.textContent=i,r.addEventListener("click",()=>{s.react(i),fe("react"),e.hidden=!0}),e.appendChild(r)}const n=document.createElement("button");n.className="say",n.setAttribute("aria-label","말하기"),n.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20l1.2-5.1A8.4 8.4 0 1 1 21 11.5z" /></svg>',n.addEventListener("click",()=>e.hidden=!e.hidden),t.append(e,n)}let dr=null,ii=null,Ba="snowman",Ns="feed",fr=null;function Nc(s){Z("photo-ratio").hidden=!s;for(const t of Z("photo-ratio").querySelectorAll("button"))t.classList.toggle("on",t.dataset.ratio===Ns)}for(const s of Z("photo-ratio").querySelectorAll("button"))s.addEventListener("click",async()=>{const t=s.dataset.ratio;!fr||t===Ns||(Ns=t,Nc(!0),ii=await vf(fr.shot,fr.w,t),Z("photo-img").src=URL.createObjectURL(ii),fe("wish_photo_ratio",{ratio:t}))});async function _w(s,t){s.closeCard(),s.photoPose(t,.8),await new Promise(n=>setTimeout(n,1e3)),document.body.classList.add("capturing"),s.setCapture(!0);const e=await new Promise(n=>dr=n);s.setCapture(!1),document.body.classList.remove("capturing"),ii=await ow(e,t.data,s.shareUrl(t),s.net.offline?null:s.net.channel),Ba="snowman",fr=null,Nc(!1),Z("photo-img").src=URL.createObjectURL(ii),Z("photo-modal").hidden=!1,pn.chime("pet"),fe("photo")}async function vw(s,t){s.wish.closeCard(),s.wish.tree.highlight(t.id),s.wish.poseAt(t.id,.8),await new Promise(n=>setTimeout(n,1e3)),document.body.classList.add("capturing"),s.setCapture(!0);const e=await new Promise(n=>dr=n);s.setCapture(!1),document.body.classList.remove("capturing"),s.wish.tree.highlight(null),Ba="wish",fr={shot:e,w:t},ii=await vf(e,t,Ns),Nc(!0),Z("photo-img").src=URL.createObjectURL(ii),Z("photo-modal").hidden=!1,pn.chime("pet"),fe("wish_photo",{mine:s.wish.isMine(t.id),ratio:Ns})}Z("photo-close").addEventListener("click",()=>Z("photo-modal").hidden=!0);Z("photo-save").addEventListener("click",async()=>{if(!ii)return;fe("photo_save",{kind:Ba,...Ba==="wish"?{ratio:Ns}:{}});const s=new File([ii],"snowman.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[s]})){await navigator.share({files:[s],title:"눈사람 동네"});return}}catch{}const t=document.createElement("a");t.href=URL.createObjectURL(ii),t.download="snowman.jpg",t.click()});Z("bgm").addEventListener("click",()=>{pn.setBgm(!pn.bgmOn),Z("bgm").classList.toggle("off",!pn.bgmOn)});let ei=!0;try{ei=localStorage.getItem("snowman-town:follow")!=="0"}catch{}Z("follow").classList.toggle("off",!ei);Z("follow").addEventListener("click",()=>{ei=!ei,vn&&(vn.followMode=ei),Z("follow").classList.toggle("off",!ei),he(ei?"시점이 걷는 방향을 따라와요":"시점을 고정했어요");try{localStorage.setItem("snowman-town:follow",ei?"1":"0")}catch{}});Z("sfx").addEventListener("click",()=>{pn.setSfx(!pn.sfxOn),Z("sfx").classList.toggle("off",!pn.sfxOn)});let mi=null,za=null;Oe.domElement.addEventListener("pointerdown",s=>{za=null,mi={id:s.pointerId,x:s.clientX,y:s.clientY,t:performance.now()}});Oe.domElement.addEventListener("pointercancel",s=>{mi?.id===s.pointerId&&(mi=null)});Oe.domElement.addEventListener("pointerup",s=>{if(mi?.id!==s.pointerId)return;Math.hypot(s.clientX-mi.x,s.clientY-mi.y)<8&&performance.now()-mi.t<450&&(za=new rt(s.clientX/window.innerWidth*2-1,-(s.clientY/window.innerHeight)*2+1)),mi=null});Oe.domElement.addEventListener("click",()=>{const s=za;za=null,s&&vn?.click(s)});window.addEventListener("resize",()=>{sn.aspect=window.innerWidth/window.innerHeight,sn.updateProjectionMatrix(),Oe.setSize(window.innerWidth,window.innerHeight)});const xw=new Km;let qo=0,Yo=0,$o=-1;function Ju(s){if(Yo-=s,Yo<=0){Yo=10;const e=ef();hr.setClock(e);const n=Math.floor(e);vn&&$o>=0&&n!==$o&&pn.toll(Math.min(3,n%12||12)),$o=n,document.body.classList.toggle("night",hr.night>.6)}vn?(vn.update(s),ur.show(vn.mode!=="decorating")):(qo+=s*.05,sn.position.set(Math.sin(qo)*37,8,Math.cos(qo)*37),sn.lookAt(0,4.5,0),Uc.update(s)),hr.update(s,sn.position),IM(s,pn,!!vn,!!vn?.wish.midnight.showing),Mn.enabled&&Mn.update();const t=vn?.holeTarget()??null;if(sn.updateMatrixWorld(),tu(Oe,sn,t?.p??null,t?.near),Ox(t?Math.min(5,sn.position.distanceTo(t.p)*.5):0),tu(Oe,sn,t?.ball?.p??null,(t?.ball?.r??0)+.05,(t?.ball?.r??0)*1.05,!0),Oe.render(ja,sn),dr){const e=dr;dr=null,e(Oe.domElement.toDataURL("image/jpeg",.92))}}if(Un.has("rec")){let s=0,t=1;const e=new Map,n=window;n.setTimeout=(i,r=0)=>{const a=t++;return e.set(a,{at:s+r,fn:i}),a},n.clearTimeout=i=>{e.delete(i)},n.__rec={step(i=1,r=1/30){for(let a=0;a<i;a++){s+=r*1e3;for(const[o,l]of[...e].sort((c,h)=>c[1].at-h[1].at))l.at>s||(e.delete(o),l.fn());Ju(r)}}}}else Oe.setAnimationLoop(()=>Ju(Math.min(xw.getDelta(),1/20)));window.__park={get game(){return vn},scene:ja,camera:sn,world:hr,renderer:Oe,ev:_e};
